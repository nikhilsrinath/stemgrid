var Dm=Object.defineProperty;var Nm=(i,e)=>{for(var t in e)Dm(i,t,{get:e[t],enumerable:!0})};var xf=0,hu=1,_f=2;var hr=1,yf=2,no=3,ks=0,In=1,jt=2,ur=0,io=1,di=2,uu=3,du=4,vf=5;var dr=100,Mf=101,Ef=102,Sf=103,bf=104,Tf=200,wf=201,Rf=202,Af=203,fu=204,pu=205,Cf=206,Pf=207,If=208,Lf=209,Df=210,Nf=211,Uf=212,Ff=213,Of=214,Pl=0,Il=1,Ll=2,zr=3,Dl=4,Nl=5,Ul=6,Fl=7,rc=0,Bf=1,Hf=2,Wi=0,mu=1,gu=2,xu=3,_u=4,yu=5,vu=6,ya=7,Jh="attached",zf="detached",Mu=300,fr=301,so=302,oc=303,ac=304,nr=1e3,Bi=1001,Ol=1002,yn=1003,kf=1004;var va=1005;var Rn=1006,lc=1007;var ps=1008;var ii=1009,Eu=1010,Su=1011,ro=1012,cc=1013,Ii=1014,fi=1015,Li=1016,hc=1017,uc=1018,pr=1020,bu=35902,Tu=35899,wu=1021,Ru=1022,vi=1023,ls=1026,ms=1027,dc=1028,fc=1029,Gs=1030,pc=1031;var mc=1033,Ma=33776,Ea=33777,Sa=33778,ba=33779,gc=35840,xc=35841,_c=35842,yc=35843,vc=36196,Mc=37492,Ec=37496,Sc=37488,bc=37489,Ta=37490,Tc=37491,wc=37808,Rc=37809,Ac=37810,Cc=37811,Pc=37812,Ic=37813,Lc=37814,Dc=37815,Nc=37816,Uc=37817,Fc=37818,Oc=37819,Bc=37820,Hc=37821,zc=36492,kc=36494,Gc=36495,Vc=36283,Wc=36284,wa=36285,Xc=36286;var Go=2300,Bl=2301,Al=2302,Kh=2303,jh=2400,Qh=2401,eu=2402,Gf=2500;var Vf=3200;var Ra=0,Wf=1,gs="",qt="srgb",Vo="srgb-linear",Wo="linear",Ht="srgb";var Cl=7680;var Xf=519,qf=512,Yf=513,Zf=514,Au=515,$f=516,Jf=517,Cu=518,Pu=519,Iu=35044,qc=35048;var Lu="300 es",xi=2e3,kr=2001;function Um(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kf(){let i=Xo("canvas");return i.style.display="block",i}var Td={},Gr=null;function qo(...i){let e="THREE."+i.shift();Gr?Gr("log",e,...i):console.log(e,...i)}function jf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=jf(i);let e="THREE."+i.shift();if(Gr)Gr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=jf(i);let e="THREE."+i.shift();if(Gr)Gr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function tr(...i){let e=i.join(" ");e in Td||(Td[e]=!0,rt(...i))}function Qf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ep={[Pl]:Pl,[Ll]:Ul,[Dl]:Dl,[zr]:Nl,[Il]:Il,[Ul]:Ll,[Fl]:Fl,[Nl]:zr},zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,Bo=Math.PI/180,Vr=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function Du(i,e){return(i%e+e)%e}function Om(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Bm(i,e,t){return i!==e?(t-i)/(e-i):0}function Ho(i,e,t){return(1-t)*i+t*e}function Hm(i,e,t,n){return Ho(i,e,1-Math.exp(-t*n))}function zm(i,e=1){return e-Math.abs(Du(i,e*2)-e)}function km(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Vm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Wm(i,e){return i+Math.random()*(e-i)}function Xm(i){return i*(.5-Math.random())}function qm(i){i!==void 0&&(wd=i);let e=wd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ym(i){return i*Bo}function Zm(i){return i*Vr}function $m(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Km(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,e){if(e.constructor===Float32Array)return i;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fu(i,e){if(e.constructor===Float32Array)return i;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var oo={DEG2RAD:Bo,RAD2DEG:Vr,generateUUID:Di,clamp:Mt,euclideanModulo:Du,mapLinear:Om,inverseLerp:Bm,lerp:Ho,damp:Hm,pingpong:zm,smoothstep:km,smootherstep:Gm,randInt:Vm,randFloat:Wm,randFloatSpread:Xm,seededRandom:qm,degToRad:Ym,radToDeg:Zm,isPowerOfTwo:$m,ceilPowerOfTwo:Jm,floorPowerOfTwo:Nu,setQuaternionFromProperEuler:Km,normalize:Fu,denormalize:Uu},Re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*v;p<0&&(d=-d,f=-f,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),T=Math.sin(_);m=Math.sin(m*_)/T,a=Math.sin(a*_)/T,l=l*m+d*a,c=c*m+f*a,h=h*m+g*a,u=u*m+v*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+g*a,u=u*m+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bh.copy(this).projectOnVector(e),this.sub(bh)}reflect(e){return this.sub(bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bh=new L,Rd=new Vt,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],_=s[1],T=s[4],M=s[7],A=s[2],E=s[5],x=s[8];return r[0]=o*v+a*_+l*A,r[3]=o*p+a*T+l*E,r[6]=o*m+a*M+l*x,r[1]=c*v+h*_+u*A,r[4]=c*p+h*T+u*E,r[7]=c*m+h*M+u*x,r[2]=d*v+f*_+g*A,r[5]=d*p+f*T+g*E,r[8]=d*m+f*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(e,t)),this}rotate(e){return tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-e)),this}translate(e,t){return tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Th=new mt,Ad=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jm(){let i={enabled:!0,workingColorSpace:Vo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ht&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ht&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vo]:{primaries:e,whitePoint:n,transfer:Wo,toXYZ:Ad,fromXYZ:Cd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:Ht,toXYZ:Ad,fromXYZ:Cd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var wt=jm();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,Hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Er===void 0&&(Er=Xo("canvas")),Er.width=e.width,Er.height=e.height;let s=Er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(as(t[n]/255)*255):t[n]=as(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qm=0,Wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wh(s[o].image)):r.push(wh(s[o]))}else r=wh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var e0=0,Rh=new L,An=class i extends zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=Rn,o=ps,a=vi,l=ii,c=i.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Di(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nr:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case Ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nr:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case Ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Mu;An.DEFAULT_ANISOTROPY=1;var Gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(f+1)/2,A=(m+1)/2,E=(h+d)/4,x=(u+v)/4,w=(g+p)/4;return T>M&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=x/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zl=class extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends zl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yo=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,v,p)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),o=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t0,e,n0)}lookAt(e,t,n){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Cs.crossVectors(n,ai),Cs.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Cs.crossVectors(n,ai)),Cs.normalize(),el.crossVectors(ai,Cs),s[0]=Cs.x,s[4]=el.x,s[8]=ai.x,s[1]=Cs.y,s[5]=el.y,s[9]=ai.y,s[2]=Cs.z,s[6]=el.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],_=n[3],T=n[7],M=n[11],A=n[15],E=s[0],x=s[4],w=s[8],D=s[12],C=s[1],F=s[5],G=s[9],B=s[13],I=s[2],V=s[6],oe=s[10],J=s[14],he=s[3],j=s[7],me=s[11],ge=s[15];return r[0]=o*E+a*C+l*I+c*he,r[4]=o*x+a*F+l*V+c*j,r[8]=o*w+a*G+l*oe+c*me,r[12]=o*D+a*B+l*J+c*ge,r[1]=h*E+u*C+d*I+f*he,r[5]=h*x+u*F+d*V+f*j,r[9]=h*w+u*G+d*oe+f*me,r[13]=h*D+u*B+d*J+f*ge,r[2]=g*E+v*C+p*I+m*he,r[6]=g*x+v*F+p*V+m*j,r[10]=g*w+v*G+p*oe+m*me,r[14]=g*D+v*B+p*J+m*ge,r[3]=_*E+T*C+M*I+A*he,r[7]=_*x+T*F+M*V+A*j,r[11]=_*w+T*G+M*oe+A*me,r[15]=_*D+T*B+M*J+A*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],_=l*f-c*d,T=a*f-c*u,M=a*d-l*u,A=o*f-c*h,E=o*d-l*h,x=o*u-a*h;return t*(v*_-p*T+m*M)-n*(g*_-p*A+m*E)+s*(g*T-v*A+m*x)-r*(g*M-v*E+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],_=t*a-n*o,T=t*l-s*o,M=t*c-r*o,A=n*l-s*a,E=n*c-r*a,x=s*c-r*l,w=h*v-u*g,D=h*p-d*g,C=h*m-f*g,F=u*p-d*v,G=u*m-f*v,B=d*m-f*p,I=_*B-T*G+M*F+A*C-E*D+x*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return e[0]=(a*B-l*G+c*F)*V,e[1]=(s*G-n*B-r*F)*V,e[2]=(v*x-p*E+m*A)*V,e[3]=(d*E-u*x-f*A)*V,e[4]=(l*C-o*B-c*D)*V,e[5]=(t*B-s*C+r*D)*V,e[6]=(p*M-g*x-m*T)*V,e[7]=(h*x-d*M+f*T)*V,e[8]=(o*G-a*C+c*w)*V,e[9]=(n*C-t*G-r*w)*V,e[10]=(g*E-v*M+m*_)*V,e[11]=(u*M-h*E-f*_)*V,e[12]=(a*D-o*F-l*w)*V,e[13]=(t*F-n*D+s*w)*V,e[14]=(v*T-g*A-p*_)*V,e[15]=(h*A-u*T+d*_)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,p=o*u,m=a*u,_=l*c,T=l*h,M=l*u,A=n.x,E=n.y,x=n.z;return s[0]=(1-(v+m))*A,s[1]=(f+M)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+m))*E,s[6]=(p+_)*E,s[7]=0,s[8]=(g+T)*x,s[9]=(p-_)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Sr.set(s[0],s[1],s[2]).length(),a=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ai.copy(this);let c=1/o,h=1/a,u=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,t.setFromRotationMatrix(Ai),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=xi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===xi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===kr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=xi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===xi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===kr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sr=new L,Ai=new pt,t0=new L(0,0,0),n0=new L(1,1,1),Cs=new L,el=new L,ai=new L,Pd=new pt,Id=new Vt,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Id.setFromEuler(this),this.setFromQuaternion(Id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i0=0,Ld=new L,br=new Vt,ts=new pt,tl=new L,wo=new L,s0=new L,r0=new Vt,Dd=new L(1,0,0),Nd=new L(0,1,0),Ud=new L(0,0,1),Fd={type:"added"},o0={type:"removed"},Tr={type:"childadded",child:null},Ah={type:"childremoved",child:null},Lt=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new ei,n=new Vt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new mt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Dd,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(Ud,e)}translateOnAxis(e,t){return Ld.copy(e).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dd,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(Ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tl.copy(e):tl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(wo,tl,this.up):ts.lookAt(tl,wo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),br.setFromRotationMatrix(ts),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fd),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o0),Ah.child=e,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fd),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,s0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,r0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Lt.DEFAULT_UP=new L(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ge=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},a0={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},nl={h:0,s:0,l:0};function Ch(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=Du(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ch(o,r,e+1/3),this.g=Ch(o,r,e),this.b=Ch(o,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=tp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return wt.workingToColorSpace(Un.copy(this),e),Math.round(Mt(Un.r*255,0,255))*65536+Math.round(Mt(Un.g*255,0,255))*256+Math.round(Mt(Un.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=qt){wt.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ps),this.setHSL(Ps.h+e,Ps.s+t,Ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ps),e.getHSL(nl);let n=Ho(Ps.h,nl.h,t),s=Ho(Ps.s,nl.s,t),r=Ho(Ps.l,nl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Ve;Ve.NAMES=tp;var vn=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new L,ns=new L,Ph=new L,is=new L,wr=new L,Rr=new L,Od=new L,Ih=new L,Lh=new L,Dh=new L,Nh=new Gt,Uh=new Gt,Fh=new Gt,os=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ci.subVectors(e,t),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ci.subVectors(s,t),ns.subVectors(n,t),Ph.subVectors(e,t);let o=Ci.dot(Ci),a=Ci.dot(ns),l=Ci.dot(Ph),c=ns.dot(ns),h=ns.dot(Ph),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(o,is.y),l.addScaledVector(a,is.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Nh.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Nh.fromBufferAttribute(e,t),Uh.fromBufferAttribute(e,n),Fh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Nh,r.x),o.addScaledVector(Uh,r.y),o.addScaledVector(Fh,r.z),o}static isFrontFacing(e,t,n,s){return Ci.subVectors(n,t),ns.subVectors(e,t),Ci.cross(ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ci.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,n),Rr.subVectors(r,n),Ih.subVectors(e,n);let l=wr.dot(Ih),c=Rr.dot(Ih);if(l<=0&&c<=0)return t.copy(n);Lh.subVectors(e,s);let h=wr.dot(Lh),u=Rr.dot(Lh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(wr,o);Dh.subVectors(e,r);let f=wr.dot(Dh),g=Rr.dot(Dh);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Rr,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Od.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Od,a);let m=1/(p+v+d);return o=v*m,a=d*m,t.copy(n).addScaledVector(wr,o).addScaledVector(Rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),sl.subVectors(this.max,Ro),Ar.subVectors(e.a,Ro),Cr.subVectors(e.b,Ro),Pr.subVectors(e.c,Ro),Is.subVectors(Cr,Ar),Ls.subVectors(Pr,Cr),Ks.subVectors(Ar,Pr);let t=[0,-Is.z,Is.y,0,-Ls.z,Ls.y,0,-Ks.z,Ks.y,Is.z,0,-Is.x,Ls.z,0,-Ls.x,Ks.z,0,-Ks.x,-Is.y,Is.x,0,-Ls.y,Ls.x,0,-Ks.y,Ks.x,0];return!Oh(t,Ar,Cr,Pr,sl)||(t=[1,0,0,0,1,0,0,0,1],!Oh(t,Ar,Cr,Pr,sl))?!1:(rl.crossVectors(Is,Ls),t=[rl.x,rl.y,rl.z],Oh(t,Ar,Cr,Pr,sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new L,new L,new L,new L,new L,new L,new L,new L],Pi=new L,il=new Xn,Ar=new L,Cr=new L,Pr=new L,Is=new L,Ls=new L,Ks=new L,Ro=new L,sl=new L,rl=new L,js=new L;function Oh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){js.fromArray(i,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=e.dot(js),c=t.dot(js),h=n.dot(js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var on=new L,ol=new Re,l0=0,an=class extends zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:l0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=e!==void 0?Yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.array)}};var ir=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zo=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},c0=new Xn,Ao=new L,Bh=new L,ui=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):c0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Bh)),this.expandByPoint(Ao.copy(e.center).sub(Bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},h0=0,gi=new pt,Hh=new Lt,Ir=new L,li=new Xn,Co=new Xn,_n=new L,Ct=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Um(e)?Zo:ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,n){return gi.makeTranslation(e,t,n),this.applyMatrix4(gi),this}scale(e,t,n){return gi.makeScale(e,t,n),this.applyMatrix4(gi),this}lookAt(e){return Hh.lookAt(e),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(li.min,Co.min),li.expandByPoint(_n),_n.addVectors(li.max,Co.max),li.expandByPoint(_n)):(li.expandByPoint(Co.min),li.expandByPoint(Co.max))}li.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)_n.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_n));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_n.fromBufferAttribute(a,c),l&&(Ir.fromBufferAttribute(e,c),_n.add(Ir)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new L,l[D]=new L;let h=new L,u=new L,d=new L,f=new Re,g=new Re,v=new Re,p=new L,m=new L;function _(D,C,F){c[D]=c[C]=c[F]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,F),u.sub(h),d.sub(h),g.sub(f),v.sub(f);let G=1/(g.x*v.y-v.x*g.y);isFinite(G)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(G),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(G),a[D].add(p),a[C].add(p),a[F].add(p),l[D].add(m),l[C].add(m),l[F].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,C=T.length;D<C;++D){let F=T[D],G=F.start,B=F.count;for(let I=G,V=G+B;I<V;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new L,A=new L,E=new L,x=new L;function w(D){E.fromBufferAttribute(s,D),x.copy(E);let C=a[D];M.copy(C),M.sub(E.multiplyScalar(E.dot(C))).normalize(),A.crossVectors(x,C);let G=A.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,G)}for(let D=0,C=n.count;D<C;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new an(d,h,u)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new L,$o=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Yc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.data.array)}},zh=new L,u0=new L,d0=new mt,ci=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zh.subVectors(n,t).cross(u0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||d0.getNormalMatrix(e),s=this.coplanarPoint(zh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},f0=0,_i=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=io,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=pu,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cl,this.stencilZFail=Cl,this.stencilZPass=Cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cn=class extends _i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,Po=new L,Dr=new L,Nr=new L,Ur=new Re,Io=new Re,np=new pt,al=new L,Lo=new L,ll=new L,Hd=new Re,kh=new Re,zd=new Re,Mn=class extends Lt{constructor(e=new Cn){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gl(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new $o(n,3,0,!1)),Lr.setAttribute("uv",new $o(n,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),np.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;cl(al.set(-.5,-.5,0),Nr,o,Dr,s,r),cl(Lo.set(.5,-.5,0),Nr,o,Dr,s,r),cl(ll.set(.5,.5,0),Nr,o,Dr,s,r),Hd.set(0,0),kh.set(1,0),zd.set(1,1);let a=e.ray.intersectTriangle(al,Lo,ll,!1,Po);if(a===null&&(cl(Lo.set(-.5,.5,0),Nr,o,Dr,s,r),kh.set(0,1),a=e.ray.intersectTriangle(al,ll,Lo,!1,Po),a===null))return;let l=e.ray.origin.distanceTo(Po);l<e.near||l>e.far||t.push({distance:l,point:Po.clone(),uv:os.getInterpolation(Po,al,Lo,ll,Hd,kh,zd,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function cl(i,e,t,n,s,r){Ur.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Io.x=r*Ur.x-s*Ur.y,Io.y=s*Ur.x+r*Ur.y):Io.copy(Ur),i.copy(e),i.x+=Io.x,i.y+=Io.y,i.applyMatrix4(np)}var rs=new L,Gh=new L,hl=new L,ul=new L,sr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gh.copy(e).add(t).multiplyScalar(.5),hl.copy(t).sub(e).normalize(),ul.copy(this.origin).sub(Gh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(hl),a=ul.dot(this.direction),l=-ul.dot(hl),c=ul.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gh).addScaledVector(hl,d),f}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=n.x-o.x,_=n.y-o.y,T=n.z-o.z,M=Math.abs(l),A=Math.abs(c),E=Math.abs(h),x,w,D,C,F,G,B,I,V,oe,J,he;if(M>=A&&M>=E?(D=l,G=u,V=g,he=m,l>=0?(x=c,w=h,C=d,F=f,B=v,I=p,oe=_,J=T):(x=h,w=c,C=f,F=d,B=p,I=v,oe=T,J=_)):A>=E?(D=c,G=d,V=v,he=_,c>=0?(x=h,w=l,C=f,F=u,B=p,I=g,oe=T,J=m):(x=l,w=h,C=u,F=f,B=g,I=p,oe=m,J=T)):(D=h,G=f,V=p,he=T,h>=0?(x=l,w=c,C=u,F=d,B=g,I=v,oe=m,J=_):(x=c,w=l,C=d,F=u,B=v,I=g,oe=_,J=m)),D===0)return null;let j=x/D,me=w/D,ge=1/D,He=C-j*G,Ke=F-me*G,ce=B-j*V,Le=I-me*V,Oe=oe-j*he,Ue=J-me*he,Ae=Oe*Le-Ue*ce,We=He*Ue-Ke*Oe,gt=ce*Ke-Le*He;if(s){if(Ae<0||We<0||gt<0)return null}else if((Ae<0||We<0||gt<0)&&(Ae>0||We>0||gt>0))return null;let De=Ae+We+gt;if(De===0)return null;let Fe=ge*(Ae*G+We*V+gt*he);return(De>0?Fe<0:Fe>0)?null:this.at(Fe/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kd=new pt,Qs=new sr,dl=new ui,Gd=new L,fl=new L,pl=new L,ml=new L,Vh=new L,gl=new L,Vd=new L,xl=new L,Se=class extends Lt{constructor(e=new Ct,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){gl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Vh.fromBufferAttribute(u,e),o?gl.addScaledVector(Vh,h):gl.addScaledVector(Vh.sub(t),h))}t.add(gl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(dl.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(dl,Gd)===null||Qs.origin.distanceToSquared(Gd)>(e.far-e.near)**2))&&(kd.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(kd),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=o[p.materialIndex],_=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,A=T;M<A;M+=3){let E=a.getX(M),x=a.getX(M+1),w=a.getX(M+2);s=_l(this,m,e,n,c,h,u,E,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let _=a.getX(p),T=a.getX(p+1),M=a.getX(p+2);s=_l(this,o,e,n,c,h,u,_,T,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=o[p.materialIndex],_=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,A=T;M<A;M+=3){let E=M,x=M+1,w=M+2;s=_l(this,m,e,n,c,h,u,E,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let _=p,T=p+1,M=p+2;s=_l(this,o,e,n,c,h,u,_,T,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function p0(i,e,t,n,s,r,o,a){let l;if(e.side===In?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ks,a),l===null)return null;xl.copy(a),xl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xl);return c<t.near||c>t.far?null:{distance:c,point:xl.clone(),object:i}}function _l(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,fl),i.getVertexPosition(l,pl),i.getVertexPosition(c,ml);let h=p0(i,e,t,n,fl,pl,ml,Vd);if(h){let u=new L;os.getBarycoord(Vd,fl,pl,ml,u),s&&(h.uv=os.getInterpolatedAttribute(s,a,l,c,u,new Re)),r&&(h.uv1=os.getInterpolatedAttribute(r,a,l,c,u,new Re)),o&&(h.normal=os.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};os.getNormal(fl,pl,ml,d.normal),h.face=d,h.barycoord=u}return h}var Do=new Gt,Wd=new Gt,Xd=new Gt,m0=new Gt,qd=new pt,yl=new L,Wh=new ui,Yd=new pt,Xh=new sr,Jo=class extends Se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jh,this.bindMatrix=new pt,this.bindMatrixInverse=new pt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yl),this.boundingBox.expandByPoint(yl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yl),this.boundingSphere.expandByPoint(yl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wh.copy(this.boundingSphere),Wh.applyMatrix4(s),e.ray.intersectsSphere(Wh)!==!1&&(Yd.copy(s).invert(),Xh.copy(e.ray).applyMatrix4(Yd),!(this.boundingBox!==null&&Xh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zf?this.bindMatrixInverse.copy(this.bindMatrix).invert():rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Wd.fromBufferAttribute(s.attributes.skinIndex,e),Xd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Do.copy(t),t.set(0,0,0,0)):(Do.set(t.x,t.y,t.z,1),t.set(0,0,0)),Do.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Xd.getComponent(r);if(o!==0){let a=Wd.getComponent(r);qd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(m0.copy(Do).applyMatrix4(qd),o)}}return t.isVector4&&(t.w=Do.w),t.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zr=class extends An{constructor(e=null,t=1,n=1,s,r,o,a,l,c=yn,h=yn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zd=new pt,g0=new pt,Ko=class i{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new pt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new pt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:g0;Zd.multiplyMatrices(a,t[r]),Zd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zr(t,e,e,vi,fi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(rt("Skeleton: No bone found with UUID:",r),o=new Yr),this.bones.push(o),this.boneInverses.push(new pt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},jo=class extends an{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new pt,$d=new pt,vl=[],Jd=new Xn,x0=new pt,No=new Se,Uo=new ui,Fn=class extends Se{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,x0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Jd.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Uo.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),e.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),$d.multiplyMatrices(n,Fr),No.matrixWorld=$d,No.raycast(e,vl);for(let o=0,a=vl.length;o<a;o++){let l=vl[o];l.instanceId=r,l.object=this,t.push(l)}vl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new jo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,dc,fi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},er=new ui,_0=new Re(.5,.5),Ml=new L,Us=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],_=r[12],T=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,m-g,A-_).normalize(),s[1].setComponents(c+o,f+h,m+g,A+_).normalize(),s[2].setComponents(c+a,f+u,m+v,A+T).normalize(),s[3].setComponents(c-a,f-u,m-v,A-T).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,m-p,A-M).normalize();else if(s[4].setComponents(c-l,f-d,m-p,A-M).normalize(),t===xi)s[5].setComponents(c+l,f+d,m+p,A+M).normalize();else if(t===kr)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=_0.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ml.x=s.normal.x>0?e.max.x:e.min.x,Ml.y=s.normal.y>0?e.max.y:e.min.y,Ml.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kd=new pt,Vl=class i{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(Kd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fs=class extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jd=new pt,tu=new sr,El=new ui,Sl=new L,rr=class extends Lt{constructor(e=new Ct,t=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(s),El.radius+=r,e.ray.intersectsSphere(El)===!1)return;jd.copy(s).invert(),tu.copy(e.ray).applyMatrix4(jd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let p=c.getX(g);Sl.fromBufferAttribute(u,p),Qd(Sl,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Sl.fromBufferAttribute(u,g),Qd(Sl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qd(i,e,t,n,s,r,o){let a=tu.distanceSqToPoint(i);if(a<t){let l=new L;tu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Qo=class extends An{constructor(e=[],t=fr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},en=class extends An{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cs=class extends An{constructor(e,t,n=Ii,s,r,o,a=yn,l=yn,c,h=ls,u=1){if(h!==ls&&h!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ea=class extends cs{constructor(e,t=Ii,n=fr,s,r,o=yn,a=yn,l,c=ls){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ta=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pt=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function g(v,p,m,_,T,M,A,E,x,w,D){let C=M/x,F=A/w,G=M/2,B=A/2,I=E/2,V=x+1,oe=w+1,J=0,he=0,j=new L;for(let me=0;me<oe;me++){let ge=me*F-B;for(let He=0;He<V;He++){let Ke=He*C-G;j[v]=Ke*_,j[p]=ge*T,j[m]=I,c.push(j.x,j.y,j.z),j[v]=0,j[p]=0,j[m]=E>0?1:-1,h.push(j.x,j.y,j.z),u.push(He/x),u.push(1-me/w),J+=1}}for(let me=0;me<w;me++)for(let ge=0;ge<x;ge++){let He=d+ge+V*me,Ke=d+ge+V*(me+1),ce=d+(ge+1)+V*(me+1),Le=d+(ge+1)+V*me;l.push(He,Ke,Le),l.push(Ke,ce,Le),he+=6}a.addGroup(f,he,D),f+=he,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ki=class i extends Ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=n*2+r,v=s+1,p=new L,m=new L;for(let _=0;_<=g;_++){let T=0,M=0,A=0,E=0;if(_<=n){let D=_/n,C=D*Math.PI/2;M=-h-e*Math.cos(C),A=e*Math.sin(C),E=-e*Math.cos(C),T=D*u}else if(_<=n+r){let D=(_-n)/r;M=-h+D*t,A=e,E=0,T=u+D*d}else{let D=(_-n-r)/n,C=D*Math.PI/2;M=h+e*Math.sin(C),A=e*Math.cos(C),E=e*Math.sin(C),T=u+d+D*u}let x=Math.max(0,Math.min(1,T/f)),w=0;_===0?w=.5/s:_===g&&(w=-.5/s);for(let D=0;D<=s;D++){let C=D/s,F=C*Math.PI*2,G=Math.sin(F),B=Math.cos(F);m.x=-A*B,m.y=M,m.z=A*G,a.push(m.x,m.y,m.z),p.set(-A*B,E,A*G),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+w,x)}if(_>0){let D=(_-1)*v;for(let C=0;C<s;C++){let F=D+C,G=D+C+1,B=_*v+C,I=_*v+C+1;o.push(F,G,B),o.push(G,I,B)}}}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},na=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new Re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],p=n/2,m=0;_(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function _(){let M=new L,A=new L,E=0,x=(t-e)/n;for(let w=0;w<=r;w++){let D=[],C=w/r,F=C*(t-e)+e;for(let G=0;G<=s;G++){let B=G/s,I=B*l+a,V=Math.sin(I),oe=Math.cos(I);A.x=F*V,A.y=-C*n+p,A.z=F*oe,u.push(A.x,A.y,A.z),M.set(V,x,oe).normalize(),d.push(M.x,M.y,M.z),f.push(B,1-C),D.push(g++)}v.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){let C=v[D][w],F=v[D+1][w],G=v[D+1][w+1],B=v[D][w+1];(e>0||D!==0)&&(h.push(C,F,B),E+=3),(t>0||D!==r-1)&&(h.push(F,G,B),E+=3)}c.addGroup(m,E,0),m+=E}function T(M){let A=g,E=new Re,x=new L,w=0,D=M===!0?e:t,C=M===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,p*C,0),d.push(0,C,0),f.push(.5,.5),g++;let F=g;for(let G=0;G<=s;G++){let I=G/s*l+a,V=Math.cos(I),oe=Math.sin(I);x.x=D*oe,x.y=p*C,x.z=D*V,u.push(x.x,x.y,x.z),d.push(0,C,0),E.x=V*.5+.5,E.y=oe*.5*C+.5,f.push(E.x,E.y),g++}for(let G=0;G<s;G++){let B=A+G,I=F+G;M===!0?h.push(I,I+1,B):h.push(I+1,I,B),w+=3}c.addGroup(m,w,M===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ia=class i extends $t{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wl=class i extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let T=new L,M=new L,A=new L;for(let E=0;E<t.length;E+=3)f(t[E+0],T),f(t[E+1],M),f(t[E+2],A),l(T,M,A,_)}function l(_,T,M,A){let E=A+1,x=[];for(let w=0;w<=E;w++){x[w]=[];let D=_.clone().lerp(M,w/E),C=T.clone().lerp(M,w/E),F=E-w;for(let G=0;G<=F;G++)G===0&&w===E?x[w][G]=D:x[w][G]=D.clone().lerp(C,G/F)}for(let w=0;w<E;w++)for(let D=0;D<2*(E-w)-1;D++){let C=Math.floor(D/2);D%2===0?(d(x[w][C+1]),d(x[w+1][C]),d(x[w][C])):(d(x[w][C+1]),d(x[w+1][C+1]),d(x[w+1][C]))}}function c(_){let T=new L;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(_),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function h(){let _=new L;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let M=p(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;o.push(M,1-A)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let T=o[_+0],M=o[_+2],A=o[_+4],E=Math.max(T,M,A),x=Math.min(T,M,A);E>.9&&x<.1&&(T<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,T){let M=_*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function g(){let _=new L,T=new L,M=new L,A=new L,E=new Re,x=new Re,w=new Re;for(let D=0,C=0;D<r.length;D+=9,C+=6){_.set(r[D+0],r[D+1],r[D+2]),T.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),E.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),w.set(o[C+4],o[C+5]),A.copy(_).add(T).add(M).divideScalar(3);let F=p(A);v(E,C+0,_,F),v(x,C+2,T,F),v(w,C+4,M,F)}}function v(_,T,M,A){A<0&&_.x===1&&(o[T]=_.x-1),M.x===0&&M.z===0&&(o[T]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Re:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new pt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Mt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Mt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends qn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xl=class extends $r{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ef=new L,tf=new L,qh=new Ou,Yh=new Ou,Zh=new Ou,Pn=class extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(tf.subVectors(s[0],s[1]).add(s[0]),c=tf);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ef.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ef),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),qh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,p),Yh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,p),Zh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Yh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Zh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(qh.calc(l),Yh.calc(l),Zh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function y0(i,e){let t=1-i;return t*t*e}function v0(i,e){return 2*(1-i)*i*e}function M0(i,e){return i*i*e}function zo(i,e,t,n){return y0(i,e)+v0(i,t)+M0(i,n)}function E0(i,e){let t=1-i;return t*t*t*e}function S0(i,e){let t=1-i;return 3*t*t*i*e}function b0(i,e){return 3*(1-i)*i*i*e}function T0(i,e){return i*i*i*e}function ko(i,e,t,n,s){return E0(i,e)+S0(i,t)+b0(i,n)+T0(i,s)}var sa=class extends qn{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ko(e,s.x,r.x,o.x,a.x),ko(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ql=class extends qn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ko(e,s.x,r.x,o.x,a.x),ko(e,s.y,r.y,o.y,a.y),ko(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ra=class extends qn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},or=class extends qn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends qn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(zo(e,s.x,r.x,o.x),zo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hs=class extends qn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(zo(e,s.x,r.x,o.x),zo(e,s.y,r.y,o.y),zo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(nf(a,l.x,c.x,h.x,u.x),nf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},Yl=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:Pn,CubicBezierCurve:sa,CubicBezierCurve3:ql,EllipseCurve:$r,LineCurve:ra,LineCurve3:or,QuadraticBezierCurve:oa,QuadraticBezierCurve3:hs,SplineCurve:aa}),Jr=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Yl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},la=class extends Jr{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ra(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new oa(this.currentPoint.clone(),new Re(e,t),new Re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new sa(this.currentPoint.clone(),new Re(e,t),new Re(n,s),new Re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new $r(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yn=class extends la{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new la().fromJSON(s))}return this}};function w0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ip(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=I0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ca(r,o,t,a,l,c,0),o}function ip(i,e,t,n,s){let r;if(s===G0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=sf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=sf(o/n|0,i[o],i[o+1],r);return r&&Kr(r,r.next)&&(ua(r),r=r.next),r}function ar(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Kr(t,t.next)||Kt(t.prev,t,t.next)===0)){if(ua(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ca(i,e,t,n,s,r,o){if(!i)return;!o&&r&&F0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?A0(i,n,s,r):R0(i)){e.push(l.i,i.i,c.i),ua(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=C0(ar(i),e),ca(i,e,t,n,s,r,2)):o===2&&P0(i,e,t,n,s,r):ca(ar(i),e,t,n,s,r,1);break}}}function R0(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Fo(s,a,r,l,o,c,g.x,g.y)&&Kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function A0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Kt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),v=Math.max(a,l,c),p=Math.max(h,u,d),m=nu(f,g,e,t,n),_=nu(v,p,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=m&&M&&M.z<=_;){if(T.x>=f&&T.x<=v&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&Fo(a,h,l,u,c,d,T.x,T.y)&&Kt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Fo(a,h,l,u,c,d,M.x,M.y)&&Kt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=v&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&Fo(a,h,l,u,c,d,T.x,T.y)&&Kt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Fo(a,h,l,u,c,d,M.x,M.y)&&Kt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function C0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Kr(n,s)&&rp(n,t,t.next,s)&&ha(n,s)&&ha(s,n)&&(e.push(n.i,t.i,s.i),ua(t),ua(t.next),t=i=s),t=t.next}while(t!==i);return ar(t)}function P0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&H0(o,a)){let l=op(o,a);o=ar(o,o.next),l=ar(l,l.next),ca(o,e,t,n,s,r,0),ca(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function I0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=ip(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(B0(c))}s.sort(L0);for(let r=0;r<s.length;r++)t=D0(s[r],t);return t}function L0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function D0(i,e){let t=N0(i,e);if(!t)return e;let n=op(t,i);return ar(n,n.next),ar(t,t.next)}function N0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Kr(i,t))return t;do{if(Kr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&sp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ha(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&U0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function U0(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function F0(i,e,t,n){let s=i;do s.z===0&&(s.z=nu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,O0(s)}function O0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function nu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function B0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Fo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&sp(i,e,t,n,s,r,o,a)}function H0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!z0(i,e)&&(ha(i,e)&&ha(e,i)&&k0(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||Kr(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Kr(i,e){return i.x===e.x&&i.y===e.y}function rp(i,e,t,n){let s=Tl(Kt(i,e,t)),r=Tl(Kt(i,e,n)),o=Tl(Kt(t,n,i)),a=Tl(Kt(t,n,e));return!!(s!==r&&o!==a||s===0&&bl(i,t,e)||r===0&&bl(i,n,e)||o===0&&bl(t,i,n)||a===0&&bl(t,e,n))}function bl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Tl(i){return i>0?1:i<0?-1:0}function z0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ha(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function k0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function op(i,e){let t=iu(i.i,i.x,i.y),n=iu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function sf(i,e,t,n){let s=iu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function iu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var su=class{static triangulate(e,t,n=2){return w0(e,t,n)}},Hi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];rf(e),of(n,e);let o=e.length;t.forEach(rf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,of(n,t[l]);let a=su.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function rf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function of(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Gi=class i extends Ct{constructor(e=new Yn([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:V0,T,M=!1,A,E,x,w;if(m){T=m.getSpacedPoints(h),M=!0,d=!1;let pe=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,pe),E=new L,x=new L,w=new L}d||(p=0,f=0,g=0,v=0);let D=a.extractPoints(c),C=D.shape,F=D.holes;if(!Hi.isClockWise(C)){C=C.reverse();for(let pe=0,Ee=F.length;pe<Ee;pe++){let be=F[pe];Hi.isClockWise(be)&&(F[pe]=be.reverse())}}function B(pe){let be=10000000000000001e-36,Ie=pe[0];for(let Te=1;Te<=pe.length;Te++){let je=Te%pe.length,ke=pe[je],et=ke.x-Ie.x,at=ke.y-Ie.y,qe=et*et+at*at,H=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Ie.x),Math.abs(Ie.y)),bt=be*H*H;if(qe<=bt){pe.splice(je,1),Te--;continue}Ie=ke}}B(C),F.forEach(B);let I=F.length,V=C;for(let pe=0;pe<I;pe++){let Ee=F[pe];C=C.concat(Ee)}function oe(pe,Ee,be){return Ee||ut("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(Ee,be)}let J=C.length;function he(pe,Ee,be){let Ie,Te,je,ke=pe.x-Ee.x,et=pe.y-Ee.y,at=be.x-pe.x,qe=be.y-pe.y,H=ke*ke+et*et,bt=ke*qe-et*at;if(Math.abs(bt)>Number.EPSILON){let st=Math.sqrt(H),nt=Math.sqrt(at*at+qe*qe),Me=Ee.x-et/st,W=Ee.y+ke/st,X=be.x-qe/nt,Z=be.y+at/nt,b=((X-Me)*qe-(Z-W)*at)/(ke*qe-et*at);Ie=Me+ke*b-pe.x,Te=W+et*b-pe.y;let y=Ie*Ie+Te*Te;if(y<=2)return new Re(Ie,Te);je=Math.sqrt(y/2)}else{let st=!1;ke>Number.EPSILON?at>Number.EPSILON&&(st=!0):ke<-Number.EPSILON?at<-Number.EPSILON&&(st=!0):Math.sign(et)===Math.sign(qe)&&(st=!0),st?(Ie=-et,Te=ke,je=Math.sqrt(H)):(Ie=ke,Te=et,je=Math.sqrt(H/2))}return new Re(Ie/je,Te/je)}let j=[];for(let pe=0,Ee=V.length,be=Ee-1,Ie=pe+1;pe<Ee;pe++,be++,Ie++)be===Ee&&(be=0),Ie===Ee&&(Ie=0),j[pe]=he(V[pe],V[be],V[Ie]);let me=[],ge,He=j.concat();for(let pe=0,Ee=I;pe<Ee;pe++){let be=F[pe];ge=[];for(let Ie=0,Te=be.length,je=Te-1,ke=Ie+1;Ie<Te;Ie++,je++,ke++)je===Te&&(je=0),ke===Te&&(ke=0),ge[Ie]=he(be[Ie],be[je],be[ke]);me.push(ge),He=He.concat(ge)}let Ke;if(p===0)Ke=Hi.triangulateShape(V,F);else{let pe=[],Ee=[];for(let be=0;be<p;be++){let Ie=be/p,Te=f*Math.cos(Ie*Math.PI/2),je=g*Math.sin(Ie*Math.PI/2)+v;for(let ke=0,et=V.length;ke<et;ke++){let at=oe(V[ke],j[ke],je);We(at.x,at.y,-Te),Ie===0&&pe.push(at)}for(let ke=0,et=I;ke<et;ke++){let at=F[ke];ge=me[ke];let qe=[];for(let H=0,bt=at.length;H<bt;H++){let st=oe(at[H],ge[H],je);We(st.x,st.y,-Te),Ie===0&&qe.push(st)}Ie===0&&Ee.push(qe)}}Ke=Hi.triangulateShape(pe,Ee)}let ce=Ke.length,Le=g+v;for(let pe=0;pe<J;pe++){let Ee=d?oe(C[pe],He[pe],Le):C[pe];M?(x.copy(A.normals[0]).multiplyScalar(Ee.x),E.copy(A.binormals[0]).multiplyScalar(Ee.y),w.copy(T[0]).add(x).add(E),We(w.x,w.y,w.z)):We(Ee.x,Ee.y,0)}for(let pe=1;pe<=h;pe++)for(let Ee=0;Ee<J;Ee++){let be=d?oe(C[Ee],He[Ee],Le):C[Ee];M?(x.copy(A.normals[pe]).multiplyScalar(be.x),E.copy(A.binormals[pe]).multiplyScalar(be.y),w.copy(T[pe]).add(x).add(E),We(w.x,w.y,w.z)):We(be.x,be.y,u/h*pe)}for(let pe=p-1;pe>=0;pe--){let Ee=pe/p,be=f*Math.cos(Ee*Math.PI/2),Ie=g*Math.sin(Ee*Math.PI/2)+v;for(let Te=0,je=V.length;Te<je;Te++){let ke=oe(V[Te],j[Te],Ie);We(ke.x,ke.y,u+be)}for(let Te=0,je=F.length;Te<je;Te++){let ke=F[Te];ge=me[Te];for(let et=0,at=ke.length;et<at;et++){let qe=oe(ke[et],ge[et],Ie);M?We(qe.x,qe.y+T[h-1].y,T[h-1].x+be):We(qe.x,qe.y,u+be)}}}Oe(),Ue();function Oe(){let pe=s.length/3;if(d){let Ee=0,be=J*Ee;for(let Ie=0;Ie<ce;Ie++){let Te=Ke[Ie];gt(Te[2]+be,Te[1]+be,Te[0]+be)}Ee=h+p*2,be=J*Ee;for(let Ie=0;Ie<ce;Ie++){let Te=Ke[Ie];gt(Te[0]+be,Te[1]+be,Te[2]+be)}}else{for(let Ee=0;Ee<ce;Ee++){let be=Ke[Ee];gt(be[2],be[1],be[0])}for(let Ee=0;Ee<ce;Ee++){let be=Ke[Ee];gt(be[0]+J*h,be[1]+J*h,be[2]+J*h)}}n.addGroup(pe,s.length/3-pe,0)}function Ue(){let pe=s.length/3,Ee=0;Ae(V,Ee),Ee+=V.length;for(let be=0,Ie=F.length;be<Ie;be++){let Te=F[be];Ae(Te,Ee),Ee+=Te.length}n.addGroup(pe,s.length/3-pe,1)}function Ae(pe,Ee){let be=pe.length;for(;--be>=0;){let Ie=be,Te=be-1;Te<0&&(Te=pe.length-1);for(let je=0,ke=h+p*2;je<ke;je++){let et=J*je,at=J*(je+1),qe=Ee+Ie+et,H=Ee+Te+et,bt=Ee+Te+at,st=Ee+Ie+at;De(qe,H,bt,st)}}}function We(pe,Ee,be){l.push(pe),l.push(Ee),l.push(be)}function gt(pe,Ee,be){Fe(pe),Fe(Ee),Fe(be);let Ie=s.length/3,Te=_.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);Xe(Te[0]),Xe(Te[1]),Xe(Te[2])}function De(pe,Ee,be,Ie){Fe(pe),Fe(Ee),Fe(Ie),Fe(Ee),Fe(be),Fe(Ie);let Te=s.length/3,je=_.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);Xe(je[0]),Xe(je[1]),Xe(je[3]),Xe(je[1]),Xe(je[2]),Xe(je[3])}function Fe(pe){s.push(l[pe*3+0]),s.push(l[pe*3+1]),s.push(l[pe*3+2])}function Xe(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return W0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yl[s.type]().fromJSON(s)),new i(n,e.options)}},V0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Re(r,o),new Re(a,l),new Re(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Re(o,1-l),new Re(c,1-u),new Re(d,1-g),new Re(v,1-m)]:[new Re(a,1-l),new Re(h,1-u),new Re(f,1-g),new Re(p,1-m)]}};function W0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var jr=class i extends Wl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},us=class i extends Ct{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Mt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,d=new Re,f=new L,g=new L,v=new L,p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=t;_++){let T=n+_*h*s,M=Math.sin(T),A=Math.cos(T);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*M,u.y=e[E].y,u.z=e[E].x*A,o.push(u.x,u.y,u.z),d.x=_/t,d.y=E/(e.length-1),a.push(d.x,d.y);let x=l[3*E+0]*M,w=l[3*E+1],D=l[3*E+0]*A;c.push(x,w,D)}}for(let _=0;_<t;_++)for(let T=0;T<e.length-1;T++){let M=T+_*e.length,A=M,E=M+e.length,x=M+e.length+1,w=M+1;r.push(A,E,w),r.push(x,w,E)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var tn=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let _=m*d-o;for(let T=0;T<c;T++){let M=T*u-r;g.push(M,-_,0),v.push(0,0,1),p.push(T/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let T=_+c*m,M=_+c*(m+1),A=_+1+c*(m+1),E=_+1+c*m;f.push(T,M,E),f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},lr=class i extends Ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new L,g=new Re;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let p=v*(n+1);for(let m=0;m<n;m++){let _=m+p,T=_,M=_+n+1,A=_+n+2,E=_+1;a.push(T,M,E),a.push(M,A,E)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},yi=class i extends Ct{constructor(e=new Yn([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(r,3)),this.setAttribute("uv",new ct(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;Hi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];Hi.isClockWise(_)===!0&&(g[p]=_.reverse())}let v=Hi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];f=f.concat(_)}for(let p=0,m=f.length;p<m;p++){let _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=v.length;p<m;p++){let _=v[p],T=_[0]+u,M=_[1]+u,A=_[2]+u;n.push(T,M,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return X0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function X0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var nn=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let _=[],T=m/n,M=o+T*a,A=e*Math.cos(M),E=Math.sqrt(e*e-A*A),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let D=w/t,C=s+D*r;u.x=-E*Math.cos(C),u.y=A,u.z=E*Math.sin(C),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(D+x,1-T),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let T=h[m][_+1],M=h[m][_],A=h[m+1][_],E=h[m+1][_+1];(m!==0||o>0)&&f.push(T,M,E),(m!==n-1||l<Math.PI)&&f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ti=class i extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new L,f=new L,g=new L;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,T=(s+1)*(v-1)+p,M=(s+1)*v+p;l.push(m,_,M),l.push(_,T,M)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var On=class i extends Ct{constructor(e=new hs(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new Re,h=new L,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function v(){for(let T=0;T<t;T++)p(T);p(r===!1?t:0),_(),m()}function p(T){h=e.getPointAt(T/t,h);let M=o.normals[T],A=o.binormals[T];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,w=Math.sin(x),D=-Math.cos(x);l.x=D*M.x+w*A.x,l.y=D*M.y+w*A.y,l.z=D*M.z+w*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let T=1;T<=t;T++)for(let M=1;M<=s;M++){let A=(s+1)*(T-1)+(M-1),E=(s+1)*T+(M-1),x=(s+1)*T+M,w=(s+1)*(T-1)+M;g.push(A,E,w),g.push(E,x,w)}}function _(){for(let T=0;T<=t;T++)for(let M=0;M<=s;M++)c.x=T/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var da=class extends _i{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ve(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(af(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(af(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=mr(i[t]);for(let s in n)e[s]=n[s]}return e}function af(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function q0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var ap={clone:mr,merge:Hn},Y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zl=class extends Vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tt=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yt=class extends Tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return tr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){tr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fa=class extends _i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$l=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jl=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function $0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function lf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function J0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kl=class extends Os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:r=e,a=2*t-n;break;case eu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:o=e,l=2*n-t;break;case eu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,_=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,T=(-1-f)*p+(1.5+f)*v+.5*g,M=f*p-f*v;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+_*o[c+A]+T*o[l+A]+M*o[u+A];return r}},jl=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ql=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ec=class extends Os{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let v=o[c+g],p=o[l+g],m=f*d+g*2,_=u[m],T=u[m+1],M=e*d+g*2,A=h[M],E=h[M+1],x=j0(n,t,_,A,s);r[g]=lp(x,v,T,E,p)}return r}};function lp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function K0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function j0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=lp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=K0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ni=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oo(e.settings)&&(n.settings={inTangents:Ns(e.settings.inTangents,Array),outTangents:Ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Go:t=this.InterpolantFactoryMethodDiscrete;break;case Bl:t=this.InterpolantFactoryMethodLinear;break;case Al:t=this.InterpolantFactoryMethodSmooth;break;case Kh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return Bl;case this.InterpolantFactoryMethodSmooth:return Al;case this.InterpolantFactoryMethodBezier:return Kh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oo(this.settings)&&(cf(this.settings.inTangents,e),cf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oo(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ut("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Fm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ut("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Al,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Bl;var ds=class extends ni{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Go;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="color";var Qr=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};Qr.prototype.ValueTypeName="number";var tc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Vt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bs=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends ni{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Go;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};Hs.prototype.ValueTypeName="vector";var ma=class{constructor(e="",t=-1,n=[],s=Gf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(eg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ni.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=$0(l);l=lf(l,1,h),c=lf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Qr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Q0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qr;case"vector":case"vector2":case"vector3":case"vector4":return Hs;case"color":return pa;case"quaternion":return Bs;case"bool":case"boolean":return ds;case"string":return fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function eg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Q0(i.type);if(i.times===void 0){let n=[],s=[];J0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Oo(i.settings)&&(t.settings={inTangents:Ns(i.settings.inTangents,Float32Array),outTangents:Ns(i.settings.outTangents,Float32Array)}),t}var nc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cp=new nc,ic=class{constructor(e){this.manager=e!==void 0?e:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Bn=class extends eo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$h=new pt,uf=new L,df=new L,ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){$h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($h,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===kr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply($h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wl=new L,Rl=new Vt,Oi=new L,xa=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,Rl,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Rl,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wl,Rl,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Rl,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ds=new L,ff=new Re,pf=new Re,kt=class extends xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,ff,pf),t.subVectors(pf,ff)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ru=class extends ga{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0}},zs=class extends eo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_a=class extends xa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=class extends ga{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sn=class extends eo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Or=-90,Br=1,to=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(Or,Br,e,t);s.layers=this.layers,this.add(s);let r=new kt(Or,Br,e,t);r.layers=this.layers,this.add(r);let o=new kt(Or,Br,e,t);o.layers=this.layers,this.add(o);let a=new kt(Or,Br,e,t);a.layers=this.layers,this.add(a);let l=new kt(Or,Br,e,t);l.layers=this.layers,this.add(l);let c=new kt(Or,Br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},sc=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hu="\\[\\]\\.:\\/",tg=new RegExp("["+Hu+"]","g"),zu="[^"+Hu+"]",ng="[^"+Hu.replace("\\.","")+"]",ig=/((?:WC+[\/:])*)/.source.replace("WC",zu),sg=/(WCOD+)?/.source.replace("WCOD",ng),rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),ag=new RegExp("^"+ig+sg+rg+og+"$"),lg=["material","materials","bones","map"],au=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tg,"")}static parseTrackName(e){let t=ag.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=au;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aE=new Float32Array(1);var mf=new pt,cr=class{constructor(e,t,n=0,s=1/0){this.ray=new sr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ut("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mf),this}intersectObject(e,t=!0,n=[]){return lu(e,this,n,t),n.sort(gf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)lu(e[s],this,n,t);return n.sort(gf),n}};function gf(i,e){return i.distance-e.distance}function lu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)lu(r[o],e,t,!0)}}var cu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ku(i,e,t,n){let s=cg(n);switch(t){case wu:return i*e;case dc:return i*e/s.components*s.byteLength;case fc:return i*e/s.components*s.byteLength;case Gs:return i*e*2/s.components*s.byteLength;case pc:return i*e*2/s.components*s.byteLength;case Ru:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case mc:return i*e*4/s.components*s.byteLength;case Ma:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:case yc:return Math.max(i,16)*Math.max(e,8)/4;case gc:case _c:return Math.max(i,8)*Math.max(e,8)/2;case vc:case Mc:case Sc:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Ta:case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zc:case kc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vc:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wa:case Xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cg(i){switch(i){case ii:case Eu:return{byteLength:1,components:1};case ro:case Su:case Li:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case Ii:case cc:case fi:return{byteLength:4,components:1};case bu:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ip(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ug(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fg=`#ifdef USE_ALPHAHASH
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
#endif`,pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_g=`#ifdef USE_AOMAP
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
#endif`,yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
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
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tg=`#ifdef USE_IRIDESCENCE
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
#endif`,wg=`#ifdef USE_BUMPMAP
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ug=`#define PI 3.141592653589793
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
} // validated`,Fg=`vec3 transformedNormal = objectNormal;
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
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jg=`#ifdef USE_GRADIENTMAP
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
}`,Qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lx=`PhysicalMaterial material;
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
#endif`,cx=`uniform sampler2D dfgLUT;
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
}`,hx=`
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mx=`#if defined( USE_POINTS_UV )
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
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tx=`#if defined( USE_MORPHCOLORS )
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
#endif`,wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nx=`#ifdef USE_NORMALMAP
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
#endif`,Ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jx=`float getShadowMask() {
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
}`,Kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,Qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,t_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d_=`uniform sampler2D t2D;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform float backgroundBlurriness;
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`#include <common>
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
}`,__=`#if DEPTH_PACKING == 3200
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
}`,y_=`#define DISTANCE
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
}`,v_=`#define DISTANCE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,R_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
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
}`,C_=`#define MATCAP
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
}`,P_=`#define MATCAP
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
}`,I_=`#define NORMAL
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
}`,L_=`#define NORMAL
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
}`,D_=`#define PHONG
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
}`,N_=`#define PHONG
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
}`,U_=`#define STANDARD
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
}`,F_=`#define STANDARD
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
}`,O_=`#define TOON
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
}`,B_=`#define TOON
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
}`,H_=`uniform float size;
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
}`,z_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,G_=`uniform vec3 color;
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
}`,V_=`uniform float rotation;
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
}`,W_=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:dg,alphahash_pars_fragment:fg,alphamap_fragment:pg,alphamap_pars_fragment:mg,alphatest_fragment:gg,alphatest_pars_fragment:xg,aomap_fragment:_g,aomap_pars_fragment:yg,batching_pars_vertex:vg,batching_vertex:Mg,begin_vertex:Eg,beginnormal_vertex:Sg,bsdfs:bg,iridescence_fragment:Tg,bumpmap_pars_fragment:wg,clipping_planes_fragment:Rg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Cg,clipping_planes_vertex:Pg,color_fragment:Ig,color_pars_fragment:Lg,color_pars_vertex:Dg,color_vertex:Ng,common:Ug,defaultnormal_vertex:Fg,displacementmap_pars_vertex:Og,displacementmap_vertex:Bg,emissivemap_fragment:Hg,emissivemap_pars_fragment:zg,colorspace_fragment:kg,colorspace_pars_fragment:Gg,envmap_fragment:Vg,envmap_common_pars_fragment:Wg,envmap_pars_fragment:Xg,envmap_pars_vertex:qg,envmap_physical_pars_fragment:ix,envmap_vertex:Yg,fog_vertex:Zg,fog_pars_vertex:$g,fog_fragment:Jg,fog_pars_fragment:Kg,gradientmap_pars_fragment:jg,lightmap_pars_fragment:Qg,lights_lambert_fragment:ex,lights_lambert_pars_fragment:tx,lights_pars_begin:nx,lights_toon_fragment:sx,lights_toon_pars_fragment:rx,lights_phong_fragment:ox,lights_phong_pars_fragment:ax,lights_physical_fragment:lx,lights_physical_pars_fragment:cx,lights_fragment_begin:hx,lights_fragment_maps:ux,lights_fragment_end:dx,lightprobes_pars_fragment:fx,logdepthbuf_fragment:px,logdepthbuf_pars_fragment:mx,logdepthbuf_pars_vertex:gx,logdepthbuf_vertex:xx,map_fragment:_x,map_pars_fragment:yx,map_particle_fragment:vx,map_particle_pars_fragment:Mx,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:Sx,morphinstance_vertex:bx,morphcolor_vertex:Tx,morphnormal_vertex:wx,morphtarget_pars_vertex:Rx,morphtarget_vertex:Ax,normal_fragment_begin:Cx,normal_fragment_maps:Px,normal_pars_fragment:Ix,normal_pars_vertex:Lx,normal_vertex:Dx,normalmap_pars_fragment:Nx,clearcoat_normal_fragment_begin:Ux,clearcoat_normal_fragment_maps:Fx,clearcoat_pars_fragment:Ox,iridescence_pars_fragment:Bx,opaque_fragment:Hx,packing:zx,premultiplied_alpha_fragment:kx,project_vertex:Gx,dithering_fragment:Vx,dithering_pars_fragment:Wx,roughnessmap_fragment:Xx,roughnessmap_pars_fragment:qx,shadowmap_pars_fragment:Yx,shadowmap_pars_vertex:Zx,shadowmap_vertex:$x,shadowmask_pars_fragment:Jx,skinbase_vertex:Kx,skinning_pars_vertex:jx,skinning_vertex:Qx,skinnormal_vertex:e_,specularmap_fragment:t_,specularmap_pars_fragment:n_,tonemapping_fragment:i_,tonemapping_pars_fragment:s_,transmission_fragment:r_,transmission_pars_fragment:o_,uv_pars_fragment:a_,uv_pars_vertex:l_,uv_vertex:c_,worldpos_vertex:h_,background_vert:u_,background_frag:d_,backgroundCube_vert:f_,backgroundCube_frag:p_,cube_vert:m_,cube_frag:g_,depth_vert:x_,depth_frag:__,distance_vert:y_,distance_frag:v_,equirect_vert:M_,equirect_frag:E_,linedashed_vert:S_,linedashed_frag:b_,meshbasic_vert:T_,meshbasic_frag:w_,meshlambert_vert:R_,meshlambert_frag:A_,meshmatcap_vert:C_,meshmatcap_frag:P_,meshnormal_vert:I_,meshnormal_frag:L_,meshphong_vert:D_,meshphong_frag:N_,meshphysical_vert:U_,meshphysical_frag:F_,meshtoon_vert:O_,meshtoon_frag:B_,points_vert:H_,points_frag:z_,shadow_vert:k_,shadow_frag:G_,sprite_vert:V_,sprite_frag:W_},Je={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},qi={basic:{uniforms:Hn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Hn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Hn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Hn([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Hn([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Hn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Hn([Je.points,Je.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Hn([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Hn([Je.common,Je.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Hn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Hn([Je.sprite,Je.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:Hn([Je.common,Je.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:Hn([Je.lights,Je.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};qi.physical={uniforms:Hn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var Zc={r:0,b:0,g:0},X_=new pt,Lp=new mt;Lp.set(-1,0,0,0,1,0,0,0,1);function q_(i,e,t,n,s,r){let o=new Ve(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let T=_.isScene===!0?_.background:null;if(T&&T.isTexture){let M=_.backgroundBlurriness>0;T=e.get(T,M)}return T}function g(_){let T=!1,M=f(_);M===null?p(o,a):M&&M.isColor&&(p(M,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,T){let M=f(T);M&&M.isCubeTexture?(c===void 0&&(c=new Se(new Pt(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:mr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X_.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lp),c.material.toneMapped=wt.getTransfer(M.colorSpace)!==Ht,(h!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Se(new tn(2,2),new Vi({name:"BackgroundMaterial",uniforms:mr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=wt.getTransfer(M.colorSpace)!==Ht,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,T){_.getRGB(Zc,Bu(i)),t.buffers.color.setClear(Zc.r,Zc.g,Zc.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,T=1){o.set(_),a=T,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:v,dispose:m}}function Y_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(F,G,B,I,V){let oe=!1,J=u(F,I,B,G);r!==J&&(r=J,c(r.object)),oe=f(F,I,B,V),oe&&g(F,I,B,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,M(F,G,B,I),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,G,B,I){let V=I.wireframe===!0,oe=n[G.id];oe===void 0&&(oe={},n[G.id]=oe);let J=F.isInstancedMesh===!0?F.id:0,he=oe[J];he===void 0&&(he={},oe[J]=he);let j=he[B.id];j===void 0&&(j={},he[B.id]=j);let me=j[V];return me===void 0&&(me=d(l()),j[V]=me),me}function d(F){let G=[],B=[],I=[];for(let V=0;V<t;V++)G[V]=0,B[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:B,attributeDivisors:I,object:F,attributes:{},index:null}}function f(F,G,B,I){let V=r.attributes,oe=G.attributes,J=0,he=B.getAttributes();for(let j in he)if(he[j].location>=0){let ge=V[j],He=oe[j];if(He===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(He=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(He=F.instanceColor)),ge===void 0||ge.attribute!==He||He&&ge.data!==He.data)return!0;J++}return r.attributesNum!==J||r.index!==I}function g(F,G,B,I){let V={},oe=G.attributes,J=0,he=B.getAttributes();for(let j in he)if(he[j].location>=0){let ge=oe[j];ge===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(ge=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(ge=F.instanceColor));let He={};He.attribute=ge,ge&&ge.data&&(He.data=ge.data),V[j]=He,J++}r.attributes=V,r.attributesNum=J,r.index=I}function v(){let F=r.newAttributes;for(let G=0,B=F.length;G<B;G++)F[G]=0}function p(F){m(F,0)}function m(F,G){let B=r.newAttributes,I=r.enabledAttributes,V=r.attributeDivisors;B[F]=1,I[F]===0&&(i.enableVertexAttribArray(F),I[F]=1),V[F]!==G&&(i.vertexAttribDivisor(F,G),V[F]=G)}function _(){let F=r.newAttributes,G=r.enabledAttributes;for(let B=0,I=G.length;B<I;B++)G[B]!==F[B]&&(i.disableVertexAttribArray(B),G[B]=0)}function T(F,G,B,I,V,oe,J){J===!0?i.vertexAttribIPointer(F,G,B,V,oe):i.vertexAttribPointer(F,G,B,I,V,oe)}function M(F,G,B,I){v();let V=I.attributes,oe=B.getAttributes(),J=G.defaultAttributeValues;for(let he in oe){let j=oe[he];if(j.location>=0){let me=V[he];if(me===void 0&&(he==="instanceMatrix"&&F.instanceMatrix&&(me=F.instanceMatrix),he==="instanceColor"&&F.instanceColor&&(me=F.instanceColor)),me!==void 0){let ge=me.normalized,He=me.itemSize,Ke=e.get(me);if(Ke===void 0)continue;let ce=Ke.buffer,Le=Ke.type,Oe=Ke.bytesPerElement,Ue=Le===i.INT||Le===i.UNSIGNED_INT||me.gpuType===cc;if(me.isInterleavedBufferAttribute){let Ae=me.data,We=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,gt=me.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let De=0;De<j.locationSize;De++)m(j.location+De,Ae.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let De=0;De<j.locationSize;De++)p(j.location+De);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let De=0;De<j.locationSize;De++)T(j.location+De,He/j.locationSize,Le,ge,We*Oe,(gt+He/j.locationSize*De)*Oe,Ue)}else{if(me.isInstancedBufferAttribute){for(let Ae=0;Ae<j.locationSize;Ae++)m(j.location+Ae,me.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ae=0;Ae<j.locationSize;Ae++)p(j.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Ae=0;Ae<j.locationSize;Ae++)T(j.location+Ae,He/j.locationSize,Le,ge,He*Oe,He/j.locationSize*Ae*Oe,Ue)}}else if(J!==void 0){let ge=J[he];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(j.location,ge);break;case 3:i.vertexAttrib3fv(j.location,ge);break;case 4:i.vertexAttrib4fv(j.location,ge);break;default:i.vertexAttrib1fv(j.location,ge)}}}}_()}function A(){D();for(let F in n){let G=n[F];for(let B in G){let I=G[B];for(let V in I){let oe=I[V];for(let J in oe)h(oe[J].object),delete oe[J];delete I[V]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let G=n[F.id];for(let B in G){let I=G[B];for(let V in I){let oe=I[V];for(let J in oe)h(oe[J].object),delete oe[J];delete I[V]}}delete n[F.id]}function x(F){for(let G in n){let B=n[G];for(let I in B){let V=B[I];if(V[F.id]===void 0)continue;let oe=V[F.id];for(let J in oe)h(oe[J].object),delete oe[J];delete V[F.id]}}}function w(F){for(let G in n){let B=n[G],I=F.isInstancedMesh===!0?F.id:0,V=B[I];if(V!==void 0){for(let oe in V){let J=V[oe];for(let he in J)h(J[he].object),delete J[he];delete V[oe]}delete B[I],Object.keys(B).length===0&&delete n[G]}}}function D(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Z_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function $_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==vi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ii&&x!==fi&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:M,maxSamples:A,samples:E}}function J_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ci,a=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,T=_*4,M=m.clippingState||null;l.value=M,M=h(g,d,T,f);for(let A=0;A!==T;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,M=f;T!==v;++T,M+=4)o.copy(u[T]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Pa=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pt(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:ur});r.uniforms.tEquirect.value=t;let o=new Se(s,r),a=t.minFilter;return t.minFilter===ps&&(t.minFilter=Rn),new to(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},hp=256,K_=3,j_=20,Dp=256,Np=16,Q_=3,ey=new L,ty=new Ve,lo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new to(1,10,null),this._boxMesh=new Se(new Pt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ey}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(ty));let p=new to(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hp,Nu(e))}_fromTexture(e,t){e.mapping===fr||e.mapping===so?this._setSize(e.image.length===0?hp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=up(e,!1,!1),n=Math.log2(e)-K_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=up(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fr||e.mapping===so?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ny(),this._integrationMaterial=iy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Np);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Q_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Dp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function up(i,e,t){return new Pa(i,{minFilter:ps,generateMipmaps:e,type:Li,colorSpace:Vo,depthBuffer:t})}function Ia(i,e,t){return new Vi({name:i,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:In,blending:ur,depthTest:!1,depthWrite:!1})}function ny(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dp}u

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
	`)}function iy(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Np}},`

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
	`)}function sy(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j_}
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
	`)}function dp(){return Ia("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fp(){return Ia("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ry(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===oc||f===ac)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Pa(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===oc||f===ac,v=f===fr||f===so;if(g||v){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new lo(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new lo(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===oc?d.mapping=fr:f===ac&&(d.mapping=so),d}function l(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function oy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&tr("WebGLRenderer: "+n+" extension not supported."),s}}}function ay(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,T=p.count>=65535?Zo:ir,M=new T(Math.ceil(_/3)*6,1),A=M.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,D=0;w<_;w+=3){let C=x[w+0],F=x[w+1],G=x[w+2];A[D++]=C,A[D++]=F,A[D++]=F,A[D++]=G,A[D++]=G,A[D++]=C}}else{m=p.version;for(let x=0,w=0;x<_;x+=3){let D=x+0,C=x+1,F=x+2;A[w++]=D,A[w++]=C,A[w++]=C,A[w++]=F,A[w++]=F,A[w++]=D}}M.version=m;let E=r.get(g);E&&e.remove(E),r.set(g,M)}function d(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function ly(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function cy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hy(i,e,t){let n=new WeakMap,s=new Gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let M=a.attributes.position.count*T,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*A*4*u),x=new Yo(E,M,A,u);x.type=fi,x.needsUpdate=!0;let w=T*4;for(let C=0;C<u;C++){let F=p[C],G=m[C],B=_[C],I=M*A*4*C;for(let V=0;V<F.count;V++){let oe=V*w;f===!0&&(s.fromBufferAttribute(F,V),E[I+oe+0]=s.x,E[I+oe+1]=s.y,E[I+oe+2]=s.z,E[I+oe+3]=0),g===!0&&(s.fromBufferAttribute(G,V),E[I+oe+4]=s.x,E[I+oe+5]=s.y,E[I+oe+6]=s.z,E[I+oe+7]=0),v===!0&&(s.fromBufferAttribute(B,V),E[I+oe+8]=s.x,E[I+oe+9]=s.y,E[I+oe+10]=s.z,E[I+oe+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Re(M,A)},n.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function uy(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var dy={[mu]:"LINEAR_TONE_MAPPING",[gu]:"REINHARD_TONE_MAPPING",[xu]:"CINEON_TONE_MAPPING",[_u]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[ya]:"NEUTRAL_TONE_MAPPING",[yu]:"CUSTOM_TONE_MAPPING"};function fy(i,e,t,n,s,r){let o=new hi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ct;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let u=new Zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Se(h,u),f=new _a(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,_=null,T=[],M=!1;this.setSize=function(A,E){o.setSize(A,E),a!==null&&a.setSize(A,E),l!==null&&l.setSize(A,E);for(let x=0;x<T.length;x++){let w=T[x];w.setSize&&w.setSize(A,E)}},this.setEffects=function(A){T=A,M=T.length>0&&T[0].isRenderPass===!0;let E=o.width,x=o.height;T.length>0&&a===null&&(a=new hi(E,x,{type:Li,depthBuffer:!1,stencilBuffer:!1}),l=new hi(E,x,{type:Li,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&T.some(D=>D.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new cs(E,x),r===!0&&(c.format=ms,c.type=pr)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let D=0;D<T.length;D++){let C=T[D];C.setSize&&C.setSize(E,x),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,E){if(p||A.toneMapping===Wi&&T.length===0)return!1;if(_=E,E!==null){let x=E.width,w=E.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return M===!1&&A.setRenderTarget(o),m=A.toneMapping,A.toneMapping=Wi,!0},this.hasRenderPass=function(){return M},this.end=function(A,E){A.toneMapping=m,p=!0;let x=o,w=a;for(let D=0;D<T.length;D++){let C=T[D];C.enabled!==!1&&(C.render(A,w,x,E),C.needsSwap!==!1&&(x=w,w=w===a?l:a))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,u.defines={},wt.getTransfer(g)===Ht&&(u.defines.SRGB_TRANSFER="");let D=dy[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(_),A.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Up=new An,Fp=new cs(1,1),Op=new ea(1),Bp=new Yo,Hp=new kl,zp=new Qo,pp=[],mp=[],gp=new Float32Array(16),xp=new Float32Array(9),_p=new Float32Array(4);function co(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kc(i,e){let t=mp[e];t===void 0&&(t=new Int32Array(e),mp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function py(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function _y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;_p.set(n),i.uniformMatrix2fv(this.addr,!1,_p),fn(t,n)}}function yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;xp.set(n),i.uniformMatrix3fv(this.addr,!1,xp),fn(t,n)}}function vy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;gp.set(n),i.uniformMatrix4fv(this.addr,!1,gp),fn(t,n)}}function My(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function Ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function jc(i){return i.version===0&&(i.compareFunction=Pu,i.needsUpdate=!0),i}function Cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jc(Fp):r=Up,t.setTexture2D(e||r,s)}function Py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hp,s)}function Iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jc(Op):r=zp,t.setTextureCube(e||r,s)}function Ly(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bp,s)}function Dy(i){switch(i){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return xy;case 35674:return _y;case 35675:return yy;case 35676:return vy;case 5124:case 35670:return My;case 35667:case 35671:return Ey;case 35668:case 35672:return Sy;case 35669:case 35673:return by;case 5125:return Ty;case 36294:return wy;case 36295:return Ry;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Ly}}function Ny(i,e){i.uniform1fv(this.addr,e)}function Uy(i,e){let t=co(e,this.size,2);i.uniform2fv(this.addr,t)}function Fy(i,e){let t=co(e,this.size,3);i.uniform3fv(this.addr,t)}function Oy(i,e){let t=co(e,this.size,4);i.uniform4fv(this.addr,t)}function By(i,e){let t=co(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hy(i,e){let t=co(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zy(i,e){let t=co(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ky(i,e){i.uniform1iv(this.addr,e)}function Gy(i,e){i.uniform2iv(this.addr,e)}function Vy(i,e){i.uniform3iv(this.addr,e)}function Wy(i,e){i.uniform4iv(this.addr,e)}function Xy(i,e){i.uniform1uiv(this.addr,e)}function qy(i,e){i.uniform2uiv(this.addr,e)}function Yy(i,e){i.uniform3uiv(this.addr,e)}function Zy(i,e){i.uniform4uiv(this.addr,e)}function $y(i,e,t){let n=this.cache,s=e.length,r=Kc(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=jc(Fp):o=Up;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Jy(i,e,t){let n=this.cache,s=e.length,r=Kc(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hp,r[o])}function Ky(i,e,t){let n=this.cache,s=e.length,r=Kc(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=jc(Op):o=zp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function jy(i,e,t){let n=this.cache,s=e.length,r=Kc(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Bp,r[o])}function Qy(i){switch(i){case 5126:return Ny;case 35664:return Uy;case 35665:return Fy;case 35666:return Oy;case 35674:return By;case 35675:return Hy;case 35676:return zy;case 5124:case 35670:return ky;case 35667:case 35671:return Gy;case 35668:case 35672:return Vy;case 35669:case 35673:return Wy;case 5125:return Xy;case 36294:return qy;case 36295:return Yy;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return Jy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return jy}}var Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dy(t.type)}},Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qy(t.type)}},qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function yp(i,e){i.seq.push(e),i.map[e.id]=e}function ev(i,e,t){let n=i.name,s=n.length;for(Gu.lastIndex=0;;){let r=Gu.exec(n),o=Gu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yp(t,c===void 0?new Wu(a,i,e):new Xu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new qu(a),yp(t,u)),t=u}}}var ao=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ev(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tv=37297,nv=0;function iv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Mp=new mt;function sv(i){wt._getMatrix(Mp,wt.workingColorSpace,i);let e=`mat3( ${Mp.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case Wo:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ep(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+iv(i.getShaderSource(e),a)}else return r}function rv(i,e){let t=sv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ov={[mu]:"Linear",[gu]:"Reinhard",[xu]:"Cineon",[_u]:"ACESFilmic",[vu]:"AgX",[ya]:"Neutral",[yu]:"Custom"};function av(i,e){let t=ov[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $c=new L;function lv(){wt.getLuminanceCoefficients($c);let i=$c.x.toFixed(4),e=$c.y.toFixed(4),t=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function hv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ca(i){return i!==""}function Sp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(i){return i.replace(dv,fv)}function fv(i,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(t)}var pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(i){return i.replace(pv,mv)}function mv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var gv={[hr]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function xv(i){return gv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _v={[so]:"ENVMAP_MODE_REFRACTION"};function yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_v[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vv={[rc]:"ENVMAP_BLENDING_MULTIPLY",[Bf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function Mv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vv[i.combine]||"ENVMAP_BLENDING_NONE"}function Ev(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=xv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yv(t),u=Mv(t),d=cv(t),f=hv(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ca).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ca).join(`
`),p.length>0&&(p+=`
`)):(v=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),p=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?Et.tonemapping_pars_fragment:"",t.toneMapping!==Wi?av("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,rv("linearToOutputTexel",t.outputColorSpace),lv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),o=Yu(o),o=Sp(o,t),o=bp(o,t),a=Yu(a),a=Sp(a,t),a=bp(a,t),o=Tp(o),a=Tp(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+v+o,T=m+p+a,M=vp(s,s.VERTEX_SHADER,_),A=vp(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(A)||"",I=F.trim(),V=G.trim(),oe=B.trim(),J=!0,he=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{let j=Ep(s,M,"vertex"),me=Ep(s,A,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+j+`
`+me)}else I!==""?rt("WebGLProgram: Program Info Log:",I):(V===""||oe==="")&&(he=!1);he&&(C.diagnostics={runnable:J,programLog:I,vertexShader:{log:V,prefix:v},fragmentShader:{log:oe,prefix:p}})}s.deleteShader(M),s.deleteShader(A),x=new ao(s,g),w=uv(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,tv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var Sv=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $u(e),t.set(e,n)),n}},$u=class{constructor(e){this.id=Sv++,this.code=e,this.usedTimes=0}};function bv(i){return i===Gs||i===Ta||i===wa}function Tv(i,e,t,n,s,r){let o=new Xr,a=new Zu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,D,C,F,G){let B=C.fog,I=F.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,oe=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=e.get(x.envMap||V,oe),he=d[x.type],j=n.precision;x.precision!==null&&(j=n.getMaxPrecision(x.precision),j!==x.precision&&rt("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let me=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ge=me!==void 0?me.length:0,He=0;I.morphAttributes.position!==void 0&&(He=1),I.morphAttributes.normal!==void 0&&(He=2),I.morphAttributes.color!==void 0&&(He=3);let Ke,ce,Le,Oe;if(he){let ee=qi[he];Ke=ee.vertexShader,ce=ee.fragmentShader}else{Ke=x.vertexShader,ce=x.fragmentShader;let ee=a.getVertexShaderStage(x),Be=a.getFragmentShaderStage(x);a.update(x,ee,Be),Le=ee.id,Oe=Be.id}let Ue=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),We=F.isInstancedMesh===!0,gt=F.isBatchedMesh===!0,De=!!x.map,Fe=!!x.matcap,Xe=!!J,pe=Xe&&J.isPMREMTexture===!0,Ee=!!x.aoMap,be=!!x.lightMap,Ie=!!x.bumpMap&&x.wireframe===!1,Te=!!x.normalMap,je=!!x.displacementMap,ke=!!x.emissiveMap,et=!!x.metalnessMap,at=!!x.roughnessMap,qe=x.anisotropy>0,H=x.clearcoat>0,bt=x.diffuseRoughness>0,st=x.dispersion>0,nt=x.retroreflectivity>0,Me=x.iridescence>0,W=x.sheen>0,X=x.transmission>0,Z=qe&&!!x.anisotropyMap,b=H&&!!x.clearcoatMap,y=H&&!!x.clearcoatNormalMap,U=H&&!!x.clearcoatRoughnessMap,de=bt&&!!x.diffuseRoughnessMap,K=Me&&!!x.iridescenceMap,fe=Me&&!!x.iridescenceThicknessMap,ue=W&&!!x.sheenColorMap,N=W&&!!x.sheenRoughnessMap,k=!!x.specularMap,ie=!!x.specularColorMap,P=!!x.specularIntensityMap,Q=X&&!!x.transmissionMap,te=X&&!!x.thicknessMap,_e=!!x.gradientMap,Ce=!!x.alphaMap,we=x.alphaTest>0,Ye=!!x.alphaHash,le=!!x.extensions,z=Wi;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(z=i.toneMapping);let re=pe?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,$={shaderID:he,shaderType:x.type,shaderName:x.name,vertexShader:Ke,fragmentShader:ce,defines:x.defines,customVertexShaderID:Le,customFragmentShaderID:Oe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:gt,batchingColor:gt&&F._colorsTexture!==null,instancing:We,instancingColor:We&&F.instanceColor!==null,instancingMorph:We&&F.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:De,matcap:Fe,envMap:Xe,envMapMode:Xe&&J.mapping,envMapPMREM:pe,envMapMaxLod:pe?re.length-1:null,envMapSize:pe?re[0].width:null,aoMap:Ee,lightMap:be,bumpMap:Ie,normalMap:Te,displacementMap:je,emissiveMap:ke,normalMapObjectSpace:Te&&x.normalMapType===Wf,normalMapTangentSpace:Te&&x.normalMapType===Ra,packedNormalMap:Te&&x.normalMapType===Ra&&bv(x.normalMap.format),metalnessMap:et,roughnessMap:at,anisotropy:qe,anisotropyMap:Z,clearcoat:H,clearcoatMap:b,clearcoatNormalMap:y,clearcoatRoughnessMap:U,diffuseRoughness:bt,diffuseRoughnessMap:de,dispersion:st,retroreflection:nt,iridescence:Me,iridescenceMap:K,iridescenceThicknessMap:fe,sheen:W,sheenColorMap:ue,sheenRoughnessMap:N,specularMap:k,specularColorMap:ie,specularIntensityMap:P,transmission:X,transmissionMap:Q,thicknessMap:te,gradientMap:_e,opaque:x.transparent===!1&&x.blending===io&&x.alphaToCoverage===!1,alphaMap:Ce,alphaTest:we,alphaHash:Ye,combine:x.combine,mapUv:De&&f(x.map.channel),aoMapUv:Ee&&f(x.aoMap.channel),lightMapUv:be&&f(x.lightMap.channel),bumpMapUv:Ie&&f(x.bumpMap.channel),normalMapUv:Te&&f(x.normalMap.channel),displacementMapUv:je&&f(x.displacementMap.channel),emissiveMapUv:ke&&f(x.emissiveMap.channel),metalnessMapUv:et&&f(x.metalnessMap.channel),roughnessMapUv:at&&f(x.roughnessMap.channel),anisotropyMapUv:Z&&f(x.anisotropyMap.channel),clearcoatMapUv:b&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:N&&f(x.sheenRoughnessMap.channel),specularMapUv:k&&f(x.specularMap.channel),specularColorMapUv:ie&&f(x.specularColorMap.channel),specularIntensityMapUv:P&&f(x.specularIntensityMap.channel),transmissionMapUv:Q&&f(x.transmissionMap.channel),thicknessMapUv:te&&f(x.thicknessMap.channel),alphaMapUv:Ce&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Te||qe),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(De||Ce),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ae,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:He,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:G.filter(ee=>ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:z,decodeVideoTexture:De&&x.map.isVideoTexture===!0&&wt.getTransfer(x.map.colorSpace)===Ht,decodeVideoTextureEmissive:ke&&x.emissiveMap.isVideoTexture===!0&&wt.getTransfer(x.emissiveMap.colorSpace)===Ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===jt,flipSided:x.side===In,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:le&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&x.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $.vertexUv1s=l.has(1),$.vertexUv2s=l.has(2),$.vertexUv3s=l.has(3),l.clear(),$}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)w.push(D),w.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=d[x.type],D;if(w){let C=qi[w];D=ap.clone(C.uniforms)}else D=x.uniforms;return D}function T(x,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new Ev(i,w,x,s),c.push(D),h.set(w,D)),D}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:E}}function wv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Rv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Rp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ap(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,v,p,m){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=o(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=p,_.group=m),e++,_}function l(d,f,g,v,p,m,_){_.reversedDepth===!0&&(p=-p);let T=a(d,f,g,v,p,m);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(d,f,g,v,p,m){let _=a(d,f,g,v,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||Rv),n.length>1&&n.sort(f||Rp),s.length>1&&s.sort(f||Rp)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Av(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ap,i.set(n,[o])):s>=r.length?(o=new Ap,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ve};break;case"SpotLight":t={position:new L,direction:new L,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Pv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Iv=0;function Lv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dv(i){let e=new Cv,t=Pv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new pt,o=new pt;function a(c){let h=0,u=0,d=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,_=0,T=0,M=0,A=0,E=0,x=0,w=0,D=0,C=0;c.sort(Lv);for(let G=0,B=c.length;G<B;G++){let I=c[G],V=I.color,oe=I.intensity,J=I.distance,he=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Gs?he=I.shadow.map.texture:he=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=V.r*oe,u+=V.g*oe,d+=V.b*oe;else if(I.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(I.sh.coefficients[j],oe);C++}else if(I.isSunLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let me=I.shadow,ge=t.get(I);ge.shadowIntensity=me.intensity,ge.shadowBias=me.bias,ge.shadowNormalBias=me.normalBias,ge.shadowRadius=me.radius,ge.shadowMapSize.copy(me.mapSize).multiply(me.getFrameExtents()),n.sunShadow[g]=ge,n.sunShadowMap[g]=he;let He=me.getViewportCount();for(let Ke=0;Ke<He;Ke++)n.sunShadowMatrix[v+Ke]=me.getMatrix(Ke),n.sunShadowCascade[v+Ke]=me._cascadeData[Ke];v+=He,g++}n.sun[f]=j,f++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let me=I.shadow,ge=t.get(I);ge.shadowIntensity=me.intensity,ge.shadowBias=me.bias,ge.shadowNormalBias=me.normalBias,ge.shadowRadius=me.radius,ge.shadowMapSize=me.mapSize,n.directionalShadow[p]=ge,n.directionalShadowMap[p]=he,n.directionalShadowMatrix[p]=I.shadow.matrix,A++}n.directional[p]=j,p++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(V).multiplyScalar(oe),j.distance=J,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[_]=j;let me=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,me.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[_]=me.matrix,I.castShadow){let ge=t.get(I);ge.shadowIntensity=me.intensity,ge.shadowBias=me.bias,ge.shadowNormalBias=me.normalBias,ge.shadowRadius=me.radius,ge.shadowMapSize=me.mapSize,n.spotShadow[_]=ge,n.spotShadowMap[_]=he,x++}_++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(V).multiplyScalar(oe),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=j,T++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let me=I.shadow,ge=t.get(I);ge.shadowIntensity=me.intensity,ge.shadowBias=me.bias,ge.shadowNormalBias=me.normalBias,ge.shadowRadius=me.radius,ge.shadowMapSize=me.mapSize,ge.shadowCameraNear=me.camera.near,ge.shadowCameraFar=me.camera.far,n.pointShadow[m]=ge,n.pointShadowMap[m]=he,n.pointShadowMatrix[m]=I.shadow.matrix,E++}n.point[m]=j,m++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(oe),j.groundColor.copy(I.groundColor).multiplyScalar(oe),n.hemi[M]=j,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==m||F.spotLength!==_||F.rectAreaLength!==T||F.hemiLength!==M||F.numSunShadows!==g||F.numDirectionalShadows!==A||F.numPointShadows!==E||F.numSpotShadows!==x||F.numSpotMaps!==w||F.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=T,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,F.sunLength=f,F.directionalLength=p,F.pointLength=m,F.spotLength=_,F.rectAreaLength=T,F.hemiLength=M,F.numSunShadows=g,F.numDirectionalShadows=A,F.numPointShadows=E,F.numSpotShadows=x,F.numSpotMaps=w,F.numLightProbes=C,n.version=Iv++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let M=c[_];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Cp(i){let e=new Dv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Nv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cp(i),e.set(s,[a])):r>=o.length?(a=new Cp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fv=`uniform sampler2D shadow_pass;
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
}`,Ov=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Bv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Pp=new pt,Aa=new L,Vu=new L;function Hv(i,e,t){let n=new Us,s=new Re,r=new Re,o=new Gt,a=new $l,l=new Jl,c={},h=t.maxTextureSize,u={[ks]:In,[In]:ks,[jt]:jt},d=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Uv,fragmentShader:Fv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Se(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let m=this.type;this.render=function(E,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===yf&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),G=i.state;G.setBlending(ur),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=m!==this.type;B&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=E.length;I<V;I++){let oe=E[I],J=oe.shadow;if(J===void 0){rt("WebGLShadowMap:",oe,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let he=J.getFrameExtents();s.multiply(he),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,J.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=j,J.map===null||B===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===no){if(oe.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new hi(s.x,s.y,{format:Gs,type:Li,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),J.map.texture.name=oe.name+".shadowMap",J.map.depthTexture=new cs(s.x,s.y,fi),J.map.depthTexture.name=oe.name+".shadowMapDepth",J.map.depthTexture.format=ls,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=yn,J.map.depthTexture.magFilter=yn}else oe.isPointLight?(J.map=new Pa(s.x),J.map.depthTexture=new ea(s.x,Ii)):(J.map=new hi(s.x,s.y),J.map.depthTexture=new cs(s.x,s.y,Ii)),J.map.depthTexture.name=oe.name+".shadowMap",J.map.depthTexture.format=ls,this.type===hr?(J.map.depthTexture.compareFunction=j?Cu:Au,J.map.depthTexture.minFilter=Rn,J.map.depthTexture.magFilter=Rn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=yn,J.map.depthTexture.magFilter=yn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let me=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();oe.isPointLight!==!0&&J.updateMatrices(oe,w);let ge=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:w.layers;for(let He=0;He<me;He++){let Ke=J.getCamera(He);if(oe.isPointLight){let ce=J.camera,Le=J.matrix,Oe=oe.distance||ce.far;Oe!==ce.far&&(ce.far=Oe,ce.updateProjectionMatrix()),Aa.setFromMatrixPosition(oe.matrixWorld),ce.position.copy(Aa),Vu.copy(ce.position),Vu.add(Ov[He]),ce.up.copy(Bv[He]),ce.lookAt(Vu),ce.updateMatrixWorld(),Le.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Pp.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Pp,ce.coordinateSystem,ce.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,He),i.clear();else{He===0&&(i.setRenderTarget(J.map),i.clear());let ce=J.getViewport(He);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),G.viewport(o)}n=J.getFrustum(He),M(x,w,Ke,oe,ge,this.type)}J.isPointLightShadow!==!0&&this.type===no&&_(J,w),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(D,C,F)};function _(E,x){let w=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new hi(s.x,s.y,{format:Gs,type:Li}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,w,f,v,null)}function T(E,x,w,D){let C=null,F=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)C=F;else if(C=w.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let G=C.uuid,B=x.uuid,I=c[G];I===void 0&&(I={},c[G]=I);let V=I[B];V===void 0&&(V=C.clone(),I[B]=V,x.addEventListener("dispose",A)),C=V}if(C.visible=x.visible,C.wireframe=x.wireframe,D===no?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let G=i.properties.get(C);G.light=w}return C}function M(E,x,w,D,C,F){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===no)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let I=e.update(E),V=E.material;if(Array.isArray(V)){let oe=I.groups;for(let J=0,he=oe.length;J<he;J++){let j=oe[J],me=V[j.materialIndex];if(me&&me.visible){let ge=T(E,me,D,F);E.onBeforeShadow(i,E,x,w,I,ge,j),i.renderBufferDirect(w,null,I,ge,E,j),E.onAfterShadow(i,E,x,w,I,ge,j)}}}else if(V.visible){let oe=T(E,V,D,F);E.onBeforeShadow(i,E,x,w,I,oe,null),i.renderBufferDirect(w,null,I,oe,E,null),E.onAfterShadow(i,E,x,w,I,oe,null)}}let B=E.children;for(let I=0,V=B.length;I<V;I++)M(B[I],x,w,D,C,F)}function A(E){E.target.removeEventListener("dispose",A);for(let w in c){let D=c[w],C=E.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function zv(i,e){function t(){let P=!1,Q=new Gt,te=null,_e=new Gt(0,0,0,0);return{setMask:function(Ce){te!==Ce&&!P&&(i.colorMask(Ce,Ce,Ce,Ce),te=Ce)},setLocked:function(Ce){P=Ce},setClear:function(Ce,we,Ye,le,z){z===!0&&(Ce*=le,we*=le,Ye*=le),Q.set(Ce,we,Ye,le),_e.equals(Q)===!1&&(i.clearColor(Ce,we,Ye,le),_e.copy(Q))},reset:function(){P=!1,te=null,_e.set(-1,0,0,0)}}}function n(){let P=!1,Q=!1,te=null,_e=null,Ce=null;return{setReversed:function(we){if(Q!==we){let Ye=e.get("EXT_clip_control");we?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),Q=we;let le=Ce;Ce=null,this.setClear(le)}},getReversed:function(){return Q},setTest:function(we){we?Ae(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(we){te!==we&&!P&&(i.depthMask(we),te=we)},setFunc:function(we){if(Q&&(we=ep[we]),_e!==we){switch(we){case Pl:i.depthFunc(i.NEVER);break;case Il:i.depthFunc(i.ALWAYS);break;case Ll:i.depthFunc(i.LESS);break;case zr:i.depthFunc(i.LEQUAL);break;case Dl:i.depthFunc(i.EQUAL);break;case Nl:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case Fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=we}},setLocked:function(we){P=we},setClear:function(we){Ce!==we&&(Ce=we,Q&&(we=1-we),i.clearDepth(we))},reset:function(){P=!1,te=null,_e=null,Ce=null,Q=!1}}}function s(){let P=!1,Q=null,te=null,_e=null,Ce=null,we=null,Ye=null,le=null,z=null;return{setTest:function(re){P||(re?Ae(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(re){Q!==re&&!P&&(i.stencilMask(re),Q=re)},setFunc:function(re,$,ee){(te!==re||_e!==$||Ce!==ee)&&(i.stencilFunc(re,$,ee),te=re,_e=$,Ce=ee)},setOp:function(re,$,ee){(we!==re||Ye!==$||le!==ee)&&(i.stencilOp(re,$,ee),we=re,Ye=$,le=ee)},setLocked:function(re){P=re},setClear:function(re){z!==re&&(i.clearStencil(re),z=re)},reset:function(){P=!1,Q=null,te=null,_e=null,Ce=null,we=null,Ye=null,le=null,z=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,_=null,T=null,M=null,A=null,E=null,x=null,w=new Ve(0,0,0),D=0,C=!1,F=null,G=null,B=null,I=null,V=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,he=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=he>=1):j.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=he>=2);let me=null,ge={},He=i.getParameter(i.SCISSOR_BOX),Ke=i.getParameter(i.VIEWPORT),ce=new Gt().fromArray(He),Le=new Gt().fromArray(Ke);function Oe(P,Q,te,_e){let Ce=new Uint8Array(4),we=i.createTexture();i.bindTexture(P,we),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<te;Ye++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(Q+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return we}let Ue={};Ue[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ae(i.DEPTH_TEST),o.setFunc(zr),Ie(!1),Te(hu),Ae(i.CULL_FACE),Ee(ur);function Ae(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function We(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function gt(P,Q){return d[P]!==Q?(i.bindFramebuffer(P,Q),d[P]=Q,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Q),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function De(P,Q){let te=g,_e=!1;if(P){te=f.get(Q),te===void 0&&(te=[],f.set(Q,te));let Ce=P.textures;if(te.length!==Ce.length||te[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Ye=Ce.length;we<Ye;we++)te[we]=i.COLOR_ATTACHMENT0+we;te.length=Ce.length,_e=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,_e=!0);_e&&i.drawBuffers(te)}function Fe(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let Xe={[dr]:i.FUNC_ADD,[Mf]:i.FUNC_SUBTRACT,[Ef]:i.FUNC_REVERSE_SUBTRACT};Xe[Sf]=i.MIN,Xe[bf]=i.MAX;let pe={[Tf]:i.ZERO,[wf]:i.ONE,[Rf]:i.SRC_COLOR,[fu]:i.SRC_ALPHA,[Df]:i.SRC_ALPHA_SATURATE,[If]:i.DST_COLOR,[Cf]:i.DST_ALPHA,[Af]:i.ONE_MINUS_SRC_COLOR,[pu]:i.ONE_MINUS_SRC_ALPHA,[Lf]:i.ONE_MINUS_DST_COLOR,[Pf]:i.ONE_MINUS_DST_ALPHA,[Nf]:i.CONSTANT_COLOR,[Uf]:i.ONE_MINUS_CONSTANT_COLOR,[Ff]:i.CONSTANT_ALPHA,[Of]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(P,Q,te,_e,Ce,we,Ye,le,z,re){if(P===ur){p===!0&&(We(i.BLEND),p=!1);return}if(p===!1&&(Ae(i.BLEND),p=!0),P!==vf){if(P!==m||re!==C){if((_!==dr||A!==dr)&&(i.blendEquation(i.FUNC_ADD),_=dr,A=dr),re)switch(P){case io:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",P);break}else switch(P){case io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",P);break}T=null,M=null,E=null,x=null,w.set(0,0,0),D=0,m=P,C=re}return}Ce=Ce||Q,we=we||te,Ye=Ye||_e,(Q!==_||Ce!==A)&&(i.blendEquationSeparate(Xe[Q],Xe[Ce]),_=Q,A=Ce),(te!==T||_e!==M||we!==E||Ye!==x)&&(i.blendFuncSeparate(pe[te],pe[_e],pe[we],pe[Ye]),T=te,M=_e,E=we,x=Ye),(le.equals(w)===!1||z!==D)&&(i.blendColor(le.r,le.g,le.b,z),w.copy(le),D=z),m=P,C=!1}function be(P,Q){P.side===jt?We(i.CULL_FACE):Ae(i.CULL_FACE);let te=P.side===In;Q&&(te=!te),Ie(te),P.blending===io&&P.transparent===!1?Ee(ur):Ee(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let _e=P.stencilWrite;a.setTest(_e),_e&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ke(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(P){F!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),F=P)}function Te(P){P!==xf?(Ae(i.CULL_FACE),P!==G&&(P===hu?i.cullFace(i.BACK):P===_f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),G=P}function je(P){P!==B&&(J&&i.lineWidth(P),B=P)}function ke(P,Q,te){P?(Ae(i.POLYGON_OFFSET_FILL),(I!==Q||V!==te)&&(I=Q,V=te,o.getReversed()&&(Q=-Q,te=-te),i.polygonOffset(Q,te))):We(i.POLYGON_OFFSET_FILL)}function et(P){P?Ae(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function at(P){P===void 0&&(P=i.TEXTURE0+oe-1),me!==P&&(i.activeTexture(P),me=P)}function qe(P,Q,te){te===void 0&&(me===null?te=i.TEXTURE0+oe-1:te=me);let _e=ge[te];_e===void 0&&(_e={type:void 0,texture:void 0},ge[te]=_e),(_e.type!==P||_e.texture!==Q)&&(me!==te&&(i.activeTexture(te),me=te),i.bindTexture(P,Q||Ue[P]),_e.type=P,_e.texture=Q)}function H(){let P=ge[me];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(P){ut("WebGLState:",P)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(P){ut("WebGLState:",P)}}function nt(){try{i.texSubImage2D(...arguments)}catch(P){ut("WebGLState:",P)}}function Me(){try{i.texSubImage3D(...arguments)}catch(P){ut("WebGLState:",P)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ut("WebGLState:",P)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ut("WebGLState:",P)}}function Z(){try{i.texStorage2D(...arguments)}catch(P){ut("WebGLState:",P)}}function b(){try{i.texStorage3D(...arguments)}catch(P){ut("WebGLState:",P)}}function y(){try{i.texImage2D(...arguments)}catch(P){ut("WebGLState:",P)}}function U(){try{i.texImage3D(...arguments)}catch(P){ut("WebGLState:",P)}}function de(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function K(P,Q){u[P]!==Q&&(i.pixelStorei(P,Q),u[P]=Q)}function fe(P){ce.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ce.copy(P))}function ue(P){Le.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Le.copy(P))}function N(P,Q){let te=c.get(Q);te===void 0&&(te=new WeakMap,c.set(Q,te));let _e=te.get(P);_e===void 0&&(_e=i.getUniformBlockIndex(Q,P.name),i.uniformBlockBinding(Q,_e,_e),te.set(P,_e))}function k(P,Q,te){let Ce=c.get(Q).get(P);l[Ce]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,te),l[Ce]=te)}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},me=null,ge={},d={},l={},f=new WeakMap,g=[],v=null,p=!1,m=null,_=null,T=null,M=null,A=null,E=null,x=null,w=new Ve(0,0,0),D=0,C=!1,F=null,G=null,B=null,I=null,V=null,ce.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ae,disable:We,bindFramebuffer:gt,drawBuffers:De,useProgram:Fe,setBlending:Ee,setMaterial:be,setFlipSided:Ie,setCullFace:Te,setLineWidth:je,setPolygonOffset:ke,setScissorTest:et,activeTexture:at,bindTexture:qe,unbindTexture:H,compressedTexImage2D:bt,compressedTexImage3D:st,texImage2D:y,texImage3D:U,pixelStorei:K,getParameter:de,updateUBOMapping:N,uniformBlockBinding:k,texStorage2D:Z,texStorage3D:b,texSubImage2D:nt,texSubImage3D:Me,compressedTexSubImage2D:W,compressedTexSubImage3D:X,scissor:fe,viewport:ue,reset:ie}}function kv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,v=new FinalizationRegistry(b=>g.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,y){return p?new OffscreenCanvas(b,y):Xo("canvas")}function _(b,y,U){let de=1,K=Z(b);if((K.width>U||K.height>U)&&(de=U/Math.max(K.width,K.height)),de<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let fe=Math.floor(de*K.width),ue=Math.floor(de*K.height);d===void 0&&(d=m(fe,ue));let N=y?m(fe,ue):d;return N.width=fe,N.height=ue,N.getContext("2d").drawImage(b,0,0,fe,ue),rt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+fe+"x"+ue+")."),N}else return"data"in b&&rt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function T(b){return b.generateMipmaps}function M(b){i.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(b,y,U,de,K,fe=!1){if(b!==null){if(i[b]!==void 0)return i[b];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ue;de&&(ue=e.get("EXT_texture_norm16"),ue||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=y;if(y===i.RED&&(U===i.FLOAT&&(N=i.R32F),U===i.HALF_FLOAT&&(N=i.R16F),U===i.UNSIGNED_BYTE&&(N=i.R8),U===i.UNSIGNED_SHORT&&ue&&(N=ue.R16_EXT),U===i.SHORT&&ue&&(N=ue.R16_SNORM_EXT)),y===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(N=i.R8UI),U===i.UNSIGNED_SHORT&&(N=i.R16UI),U===i.UNSIGNED_INT&&(N=i.R32UI),U===i.BYTE&&(N=i.R8I),U===i.SHORT&&(N=i.R16I),U===i.INT&&(N=i.R32I)),y===i.RG&&(U===i.FLOAT&&(N=i.RG32F),U===i.HALF_FLOAT&&(N=i.RG16F),U===i.UNSIGNED_BYTE&&(N=i.RG8),U===i.UNSIGNED_SHORT&&ue&&(N=ue.RG16_EXT),U===i.SHORT&&ue&&(N=ue.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(N=i.RG8UI),U===i.UNSIGNED_SHORT&&(N=i.RG16UI),U===i.UNSIGNED_INT&&(N=i.RG32UI),U===i.BYTE&&(N=i.RG8I),U===i.SHORT&&(N=i.RG16I),U===i.INT&&(N=i.RG32I)),y===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(N=i.RGB8UI),U===i.UNSIGNED_SHORT&&(N=i.RGB16UI),U===i.UNSIGNED_INT&&(N=i.RGB32UI),U===i.BYTE&&(N=i.RGB8I),U===i.SHORT&&(N=i.RGB16I),U===i.INT&&(N=i.RGB32I)),y===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),U===i.UNSIGNED_INT&&(N=i.RGBA32UI),U===i.BYTE&&(N=i.RGBA8I),U===i.SHORT&&(N=i.RGBA16I),U===i.INT&&(N=i.RGBA32I)),y===i.RGB&&(U===i.UNSIGNED_SHORT&&ue&&(N=ue.RGB16_EXT),U===i.SHORT&&ue&&(N=ue.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),y===i.RGBA){let k=fe?Wo:wt.getTransfer(K);U===i.FLOAT&&(N=i.RGBA32F),U===i.HALF_FLOAT&&(N=i.RGBA16F),U===i.UNSIGNED_BYTE&&(N=k===Ht?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&ue&&(N=ue.RGBA16_EXT),U===i.SHORT&&ue&&(N=ue.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return(N===i.R16F||N===i.R32F||N===i.RG16F||N===i.RG32F||N===i.RGBA16F||N===i.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function x(b,y){let U;return b?y===null||y===Ii||y===pr?U=i.DEPTH24_STENCIL8:y===fi?U=i.DEPTH32F_STENCIL8:y===ro&&(U=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ii||y===pr?U=i.DEPTH_COMPONENT24:y===fi?U=i.DEPTH_COMPONENT32F:y===ro&&(U=i.DEPTH_COMPONENT16),U}function w(b,y){return T(b)===!0||b.isFramebufferTexture&&b.minFilter!==yn&&b.minFilter!==Rn?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function D(b){let y=new WeakRef(b);n.get(b).__ref=y,g.add(y),v.register(b,y,y)}function C(b){let y=n.get(b).__ref;y!==void 0&&(g.delete(y),v.unregister(y))}function F(b){B(b.target)}function G(b){I(b.target)}function B(b){b.removeEventListener("dispose",F),C(b),oe(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&u.delete(b)}function I(b){b.removeEventListener("dispose",G),C(b),he(b)}function V(){for(let b of g){let y=b.deref();y!==void 0&&(y.isRenderTarget===!0?I(y):B(y))}g.clear(),u.clear()}function oe(b){let y=n.get(b);if(y.__webglInit===void 0)return;let U=b.source,de=f.get(U);if(de){let K=de[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&J(b),Object.keys(de).length===0&&f.delete(U)}n.remove(b)}function J(b){let y=n.get(b);i.deleteTexture(y.__webglTexture);let U=b.source,de=f.get(U);delete de[y.__cacheKey],o.memory.textures--}function he(b){let y=n.get(b);y.__depthDisposeCallback&&y.__depthDisposeCallback();let U=b.depthTexture;if(U&&U.renderTarget===b&&B(U),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let fe=0;fe<y.__webglFramebuffer[K].length;fe++)i.deleteFramebuffer(y.__webglFramebuffer[K][fe]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let de=b.textures;for(let K=0,fe=de.length;K<fe;K++){let ue=n.get(de[K]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(de[K])}n.remove(b)}let j=0;function me(){j=0}function ge(){return j}function He(b){j=b}function Ke(){let b=j;return b>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,b}function ce(b){let y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.mipmapsAutoUpdate),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function Le(b,y){let U=n.get(b);if(b.isVideoTexture&&W(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let de=b.image;if(de===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(U,b,y);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+y)}function Oe(b,y){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){be(U,b,y);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+y)}function Ue(b,y){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){be(U,b,y);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+y)}function Ae(b,y){let U=n.get(b);if(b.version>0&&U.__version!==b.version){Ie(U,b,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+y)}let We={[nr]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[Ol]:i.MIRRORED_REPEAT},gt={[yn]:i.NEAREST,[kf]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[lc]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},De={[qf]:i.NEVER,[Pu]:i.ALWAYS,[Yf]:i.LESS,[Au]:i.LEQUAL,[Zf]:i.EQUAL,[Cu]:i.GEQUAL,[$f]:i.GREATER,[Jf]:i.NOTEQUAL};function Fe(b,y){if(y.type===fi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Rn||y.magFilter===lc||y.magFilter===va||y.magFilter===ps||y.minFilter===Rn||y.minFilter===lc||y.minFilter===va||y.minFilter===ps)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,We[y.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,We[y.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,We[y.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,gt[y.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,gt[y.minFilter]),y.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,De[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===yn||y.minFilter!==va&&y.minFilter!==ps||y.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Xe(b,y){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",F),D(y));let de=y.source,K=f.get(de);K===void 0&&(K={},f.set(de,K));let fe=ce(y);if(fe!==b.__cacheKey){K[fe]===void 0&&(K[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),K[fe].usedTimes++;let ue=K[b.__cacheKey];ue!==void 0&&(K[b.__cacheKey].usedTimes--,ue.usedTimes===0&&J(y)),b.__cacheKey=fe,b.__webglTexture=K[fe].texture}return U}function pe(b,y,U){return Math.floor(Math.floor(b/U)/y)}function Ee(b,y,U,de){let fe=b.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,U,de,y.data);else{fe.sort((P,Q)=>P.start-Q.start);let ue=0;for(let P=1;P<fe.length;P++){let Q=fe[ue],te=fe[P],_e=Q.start+Q.count,Ce=pe(te.start,y.width,4),we=pe(Q.start,y.width,4);te.start<=_e+1&&Ce===we&&pe(te.start+te.count-1,y.width,4)===Ce?Q.count=Math.max(Q.count,te.start+te.count-Q.start):(++ue,fe[ue]=te)}fe.length=ue+1;let N=t.getParameter(i.UNPACK_ROW_LENGTH),k=t.getParameter(i.UNPACK_SKIP_PIXELS),ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let P=0,Q=fe.length;P<Q;P++){let te=fe[P],_e=Math.floor(te.start/4),Ce=Math.ceil(te.count/4),we=_e%y.width,Ye=Math.floor(_e/y.width),le=Ce,z=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,we,Ye,le,z,U,de,y.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,N),t.pixelStorei(i.UNPACK_SKIP_PIXELS,k),t.pixelStorei(i.UNPACK_SKIP_ROWS,ie)}}function be(b,y,U){let de=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(de=i.TEXTURE_3D);let K=Xe(b,y),fe=y.source;t.bindTexture(de,b.__webglTexture,i.TEXTURE0+U);let ue=n.get(fe);if(fe.version!==ue.__version||K===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let z=wt.getPrimaries(wt.workingColorSpace),re=y.colorSpace===gs?null:wt.getPrimaries(y.colorSpace),$=y.colorSpace===gs||z===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let k=_(y.image,!1,s.maxTextureSize);k=X(y,k);let ie=r.convert(y.format,y.colorSpace),P=r.convert(y.type),Q=E(y.internalFormat,ie,P,y.normalized,y.colorSpace,y.isVideoTexture);Fe(de,y);let te,_e=y.mipmaps,Ce=y.isVideoTexture!==!0,we=ue.__version===void 0||K===!0,Ye=fe.dataReady,le=w(y,k);if(y.isDepthTexture)Q=x(y.format===ms,y.type),we&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,Q,k.width,k.height):t.texImage2D(i.TEXTURE_2D,0,Q,k.width,k.height,0,ie,P,null));else if(y.isDataTexture)if(_e.length>0){Ce&&we&&t.texStorage2D(i.TEXTURE_2D,le,Q,_e[0].width,_e[0].height);for(let z=0,re=_e.length;z<re;z++)te=_e[z],Ce?Ye&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,te.width,te.height,ie,P,te.data):t.texImage2D(i.TEXTURE_2D,z,Q,te.width,te.height,0,ie,P,te.data);y.generateMipmaps=!1}else Ce?(we&&t.texStorage2D(i.TEXTURE_2D,le,Q,k.width,k.height),Ye&&Ee(y,k,ie,P)):t.texImage2D(i.TEXTURE_2D,0,Q,k.width,k.height,0,ie,P,k.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ce&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Q,_e[0].width,_e[0].height,k.depth);for(let z=0,re=_e.length;z<re;z++)if(te=_e[z],y.format!==vi)if(ie!==null)if(Ce){if(Ye)if(y.layerUpdates.size>0){let $=ku(te.width,te.height,y.format,y.type);for(let ee of y.layerUpdates){let Be=te.data.subarray(ee*$/te.data.BYTES_PER_ELEMENT,(ee+1)*$/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,ee,te.width,te.height,1,ie,Be)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,te.width,te.height,k.depth,ie,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,Q,te.width,te.height,k.depth,0,te.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,te.width,te.height,k.depth,ie,P,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,z,Q,te.width,te.height,k.depth,0,ie,P,te.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ce&&we&&t.texStorage2D(i.TEXTURE_2D,le,Q,_e[0].width,_e[0].height);for(let z=0,re=_e.length;z<re;z++)te=_e[z],y.format!==vi?ie!==null?Ce?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,te.width,te.height,ie,te.data):t.compressedTexImage2D(i.TEXTURE_2D,z,Q,te.width,te.height,0,te.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?Ye&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,te.width,te.height,ie,P,te.data):t.texImage2D(i.TEXTURE_2D,z,Q,te.width,te.height,0,ie,P,te.data)}else if(y.isDataArrayTexture)if(Ce){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Q,k.width,k.height,k.depth),Ye)if(y.layerUpdates.size>0){let z=ku(k.width,k.height,y.format,y.type);for(let re of y.layerUpdates){let $=k.data.subarray(re*z/k.data.BYTES_PER_ELEMENT,(re+1)*z/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,k.width,k.height,1,ie,P,$)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,ie,P,k.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,k.width,k.height,k.depth,0,ie,P,k.data);else if(y.isData3DTexture)Ce?(we&&t.texStorage3D(i.TEXTURE_3D,le,Q,k.width,k.height,k.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,ie,P,k.data)):t.texImage3D(i.TEXTURE_3D,0,Q,k.width,k.height,k.depth,0,ie,P,k.data);else if(y.isFramebufferTexture){if(we)if(Ce)t.texStorage2D(i.TEXTURE_2D,le,Q,k.width,k.height);else{let z=k.width,re=k.height;for(let $=0;$<le;$++)t.texImage2D(i.TEXTURE_2D,$,Q,z,re,0,ie,P,null),z>>=1,re>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let z=i.canvas;if(z.hasAttribute("layoutsubtree")||z.setAttribute("layoutsubtree","true"),k.parentNode!==z){z.appendChild(k),u.add(y),z.onpaint=re=>{let $=re.changedElements;for(let ee of u)$.includes(ee.image)&&(ee.needsUpdate=!0)},z.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,k);else{let $=i.RGBA,ee=i.RGBA,Be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$,ee,Be,k)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Ce&&we){let z=Z(_e[0]);t.texStorage2D(i.TEXTURE_2D,le,Q,z.width,z.height)}for(let z=0,re=_e.length;z<re;z++)te=_e[z],Ce?Ye&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,ie,P,te):t.texImage2D(i.TEXTURE_2D,z,Q,ie,P,te);y.generateMipmaps=!1}else if(Ce){if(we){let z=Z(k);t.texStorage2D(i.TEXTURE_2D,le,Q,z.width,z.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,P,k)}else t.texImage2D(i.TEXTURE_2D,0,Q,ie,P,k);T(y)&&y.mipmapsAutoUpdate===!0&&M(de),ue.__version=fe.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function Ie(b,y,U){if(y.image.length!==6)return;let de=Xe(b,y),K=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);let fe=n.get(K);if(K.version!==fe.__version||de===!0){t.activeTexture(i.TEXTURE0+U);let ue=wt.getPrimaries(wt.workingColorSpace),N=y.colorSpace===gs?null:wt.getPrimaries(y.colorSpace),k=y.colorSpace===gs||ue===N?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let ie=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,Q=[];for(let ee=0;ee<6;ee++)!ie&&!P?Q[ee]=_(y.image[ee],!0,s.maxCubemapSize):Q[ee]=P?y.image[ee].image:y.image[ee],Q[ee]=X(y,Q[ee]);let te=Q[0],_e=r.convert(y.format,y.colorSpace),Ce=r.convert(y.type),we=E(y.internalFormat,_e,Ce,y.normalized,y.colorSpace),Ye=y.isVideoTexture!==!0,le=fe.__version===void 0||de===!0,z=K.dataReady,re=w(y,te);Fe(i.TEXTURE_CUBE_MAP,y);let $;if(y.isDepthTexture){if(we=x(y.format===ms,y.type),le)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,te.width,te.height);else for(let ee=0;ee<6;ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,we,te.width,te.height,0,_e,Ce,null)}else if(ie){Ye&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,re,we,te.width,te.height);for(let ee=0;ee<6;ee++){$=Q[ee].mipmaps;for(let Be=0;Be<$.length;Be++){let it=$[Be];y.format!==vi?_e!==null?Ye?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Be,0,0,it.width,it.height,_e,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Be,we,it.width,it.height,0,it.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Be,0,0,it.width,it.height,_e,Ce,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Be,we,it.width,it.height,0,_e,Ce,it.data)}}}else{if($=y.mipmaps,Ye&&le){$.length>0&&re++;let ee=Z(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,re,we,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(P){Ye?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Q[ee].width,Q[ee].height,_e,Ce,Q[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,we,Q[ee].width,Q[ee].height,0,_e,Ce,Q[ee].data);for(let Be=0;Be<$.length;Be++){let _t=$[Be].image[ee].image;Ye?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Be+1,0,0,_t.width,_t.height,_e,Ce,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Be+1,we,_t.width,_t.height,0,_e,Ce,_t.data)}}else{Ye?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,_e,Ce,Q[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,we,_e,Ce,Q[ee]);for(let Be=0;Be<$.length;Be++){let it=$[Be];Ye?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Be+1,0,0,_e,Ce,it.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Be+1,we,_e,Ce,it.image[ee])}}}T(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),fe.__version=K.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function Te(b,y,U,de,K,fe){let ue=r.convert(U.format,U.colorSpace),N=r.convert(U.type),k=E(U.internalFormat,ue,N,U.normalized,U.colorSpace),ie=n.get(y),P=n.get(U);if(P.__renderTarget=y,!ie.__hasExternalTextures){let Q=Math.max(1,y.width>>fe),te=Math.max(1,y.height>>fe);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,fe,k,Q,te,y.depth,0,ue,N,null):t.texImage2D(K,fe,k,Q,te,0,ue,N,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),Me(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,K,P.__webglTexture,0,nt(y)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,K,P.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(b,y,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),y.depthBuffer){let de=y.depthTexture,K=de&&de.isDepthTexture?de.type:null,fe=x(y.stencilBuffer,K),ue=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(y),fe,y.width,y.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(y),fe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,fe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,b)}else{let de=y.textures;for(let K=0;K<de.length;K++){let fe=de[K],ue=r.convert(fe.format,fe.colorSpace),N=r.convert(fe.type),k=E(fe.internalFormat,ue,N,fe.normalized,fe.colorSpace);Me(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(y),k,y.width,y.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(y),k,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,k,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(b,y,U){let de=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(y.depthTexture);K.__renderTarget=y;let fe=de?y.depthTexture.image[0]:y.depthTexture.image;(!K.__webglTexture||fe.width!==y.width||fe.height!==y.height)&&(fe.width=y.width,fe.height=y.height,y.depthTexture.needsUpdate=!0),de?Ae(y.depthTexture,0):Le(y.depthTexture,0);let ue=K.__webglTexture,N=nt(y),k=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,ie=y.depthTexture.format===ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ls)Me(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,k,ue,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,ie,k,ue,0);else if(y.depthTexture.format===ms)Me(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,k,ue,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,ie,k,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(b){let y=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==b.depthTexture){let de=b.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),de){let K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,de.removeEventListener("dispose",K)};de.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=de}if(b.depthTexture&&!y.__autoAllocateDepthBuffer)if(U)for(let de=0;de<6;de++)ke(y.__webglFramebuffer[de],b,de);else b.texture.mipmaps.length>0?ke(y.__webglFramebuffer[0],b,0):ke(y.__webglFramebuffer,b,0);else if(U){y.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[de]),y.__webglDepthbuffer[de]===void 0)y.__webglDepthbuffer[de]=i.createRenderbuffer(),je(y.__webglDepthbuffer[de],b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=y.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,fe)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),je(y.__webglDepthbuffer,b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(b,y,U){let de=n.get(b);y!==void 0&&Te(de.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&et(b)}function qe(b){let y=b.texture,U=n.get(b),de=n.get(y);b.addEventListener("dispose",G),D(b);let K=b.textures,fe=b.isWebGLCubeRenderTarget===!0,ue=K.length>1;if(ue||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=y.version,o.memory.textures++),fe){U.__webglFramebuffer=[];for(let N=0;N<6;N++)if(y.mipmaps.length>0){U.__webglFramebuffer[N]=[];for(let k=0;k<y.mipmaps.length;k++)U.__webglFramebuffer[N][k]=i.createFramebuffer()}else U.__webglFramebuffer[N]=i.createFramebuffer()}else{if(y.mipmaps.length>0){U.__webglFramebuffer=[];for(let N=0;N<y.mipmaps.length;N++)U.__webglFramebuffer[N]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ue)for(let N=0,k=K.length;N<k;N++){let ie=n.get(K[N]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&Me(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let N=0;N<K.length;N++){let k=K[N];U.__webglColorRenderbuffer[N]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[N]);let ie=r.convert(k.format,k.colorSpace),P=r.convert(k.type),Q=E(k.internalFormat,ie,P,k.normalized,k.colorSpace,b.isXRRenderTarget===!0),te=nt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,U.__webglColorRenderbuffer[N])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),je(U.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,y);for(let N=0;N<6;N++)if(y.mipmaps.length>0)for(let k=0;k<y.mipmaps.length;k++)Te(U.__webglFramebuffer[N][k],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,k);else Te(U.__webglFramebuffer[N],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);T(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let N=0,k=K.length;N<k;N++){let ie=K[N],P=n.get(ie),Q=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,P.__webglTexture),Fe(Q,ie),Te(U.__webglFramebuffer,b,ie,i.COLOR_ATTACHMENT0+N,Q,0),T(ie)&&M(Q)}t.unbindTexture()}else{let N=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(N=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,de.__webglTexture),Fe(N,y),y.mipmaps.length>0)for(let k=0;k<y.mipmaps.length;k++)Te(U.__webglFramebuffer[k],b,y,i.COLOR_ATTACHMENT0,N,k);else Te(U.__webglFramebuffer,b,y,i.COLOR_ATTACHMENT0,N,0);T(y)?M(N):y.mipmaps.length>0&&i.texParameteri(N,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&et(b)}function H(b){let y=b.textures;for(let U=0,de=y.length;U<de;U++){let K=y[U];if(T(K)&&K.mipmapsAutoUpdate===!0){let fe=A(b),ue=n.get(K).__webglTexture;t.bindTexture(fe,ue),M(fe),t.unbindTexture()}}}let bt=[];function st(b){if(b.samples>0){if(Me(b)===!1){let y=b.textures,U=b.width,de=b.height,K=i.COLOR_BUFFER_BIT,fe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(b),N=y.length>1;if(N)for(let ie=0;ie<y.length;ie++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ie=0;ie<y.length;ie++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),N){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ie]);let P=n.get(y[ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,U,de,0,0,U,de,K,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+ie),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&bt.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),N)for(let ie=0;ie<y.length;ie++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ie]);let P=n.get(y[ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function nt(b){return Math.min(s.maxSamples,b.samples)}function Me(b){let y=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function W(b){let y=o.render.frame;h.get(b)!==y&&(h.set(b,y),b.update())}function X(b,y){let U=b.colorSpace,de=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==Vo&&U!==gs&&(wt.getTransfer(U)===Ht?(de!==vi||K!==ii)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",U)),y}function Z(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Ke,this.resetTextureUnits=me,this.getTextureUnits=ge,this.setTextureUnits=He,this.setTexture2D=Le,this.setTexture2DArray=Oe,this.setTexture3D=Ue,this.setTextureCube=Ae,this.rebindTextures=at,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Me,this.dispose=V}function Gv(i,e){function t(n,s=gs){let r,o=wt.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eu)return i.BYTE;if(n===Su)return i.SHORT;if(n===ro)return i.UNSIGNED_SHORT;if(n===cc)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===Li)return i.HALF_FLOAT;if(n===wu)return i.ALPHA;if(n===Ru)return i.RGB;if(n===vi)return i.RGBA;if(n===ls)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===dc)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===Gs)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===Ma||n===Ea||n===Sa||n===ba)if(o===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===xc||n===_c||n===yc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===Mc||n===Ec||n===Sc||n===bc||n===Ta||n===Tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===Mc)return o===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ec)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sc)return r.COMPRESSED_R11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===Tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wc||n===Rc||n===Ac||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===Hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zc||n===kc||n===Gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zc)return o===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===Wc||n===wa||n===Xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wv=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vi({vertexShader:Vv,fragmentShader:Wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Se(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends zi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new Ju,m={},_=t.getContextAttributes(),T=null,M=null,A=[],E=[],x=new Re,w=null,D=null,C=new kt;C.viewport=new Gt;let F=new kt;F.viewport=new Gt;let G=[C,F],B=new sc,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Le=A[ce];return Le===void 0&&(Le=new qr,A[ce]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(ce){let Le=A[ce];return Le===void 0&&(Le=new qr,A[ce]=Le),Le.getGripSpace()},this.getHand=function(ce){let Le=A[ce];return Le===void 0&&(Le=new qr,A[ce]=Le),Le.getHandSpace()};function oe(ce){let Le=E.indexOf(ce.inputSource);if(Le===-1)return;let Oe=A[Le];Oe!==void 0&&(Oe.update(ce.inputSource,ce.frame,c||o),Oe.dispatchEvent({type:ce.type,data:ce.inputSource}))}function J(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",he);for(let ce=0;ce<A.length;ce++){let Le=E[ce];Le!==null&&(E[ce]=null,A[ce].disconnect(Le))}I=null,V=null,p.reset();for(let ce in m)delete m[ce];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,M=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),D!==null){let ce=D.camera;ce.fov=D.fov,ce.zoom=D.zoom,ce.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",J),s.addEventListener("inputsourceschange",he),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Ue=null,Ae=null;_.depth&&(Ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=_.stencil?ms:ls,Ue=_.stencil?pr:Ii);let We={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new hi(d.textureWidth,d.textureHeight,{format:vi,type:ii,depthTexture:new cs(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new hi(f.framebufferWidth,f.framebufferHeight,{format:vi,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function he(ce){for(let Le=0;Le<ce.removed.length;Le++){let Oe=ce.removed[Le],Ue=E.indexOf(Oe);Ue>=0&&(E[Ue]=null,A[Ue].disconnect(Oe))}for(let Le=0;Le<ce.added.length;Le++){let Oe=ce.added[Le],Ue=E.indexOf(Oe);if(Ue===-1){for(let We=0;We<A.length;We++)if(We>=E.length){E.push(Oe),Ue=We;break}else if(E[We]===null){E[We]=Oe,Ue=We;break}if(Ue===-1)break}let Ae=A[Ue];Ae&&Ae.connect(Oe)}}function j(ce,Le){Le===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Le.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let Le=ce.near,Oe=ce.far;p.texture!==null&&(p.depthNear>0&&(Le=p.depthNear),p.depthFar>0&&(Oe=p.depthFar)),B.near=F.near=C.near=Le,B.far=F.far=C.far=Oe,(I!==B.near||V!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,V=B.far),B.layers.mask=ce.layers.mask|6,C.layers.mask=B.layers.mask&-5,F.layers.mask=B.layers.mask&-3;let Ue=ce.parent,Ae=B.cameras;j(B,Ue);for(let We=0;We<Ae.length;We++)j(Ae[We],Ue);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&ce.isPerspectiveCamera&&(D={camera:ce,fov:ce.fov,zoom:ce.zoom}),me(ce,B,Ue)};function me(ce,Le,Oe){Oe===null?ce.matrix.copy(Le.matrixWorld):(ce.matrix.copy(Oe.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Le.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Le.projectionMatrix),ce.projectionMatrixInverse.copy(Le.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Vr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ce){l=ce,d!==null&&(d.fixedFoveation=ce),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ce)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(ce){return m[ce]};let ge=null;function He(ce,Le){if(h=Le.getViewerPose(c||o),g=Le,h!==null){let Oe=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ue=!1;Oe.length!==B.cameras.length&&(B.cameras.length=0,Ue=!0);for(let De=0;De<Oe.length;De++){let Fe=Oe[De],Xe=null;if(f!==null)Xe=f.getViewport(Fe);else{let Ee=u.getViewSubImage(d,Fe);Xe=Ee.viewport,De===0&&(e.setRenderTargetTextures(M,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(M))}let pe=G[De];pe===void 0&&(pe=new kt,pe.layers.enable(De),pe.viewport=new Gt,G[De]=pe),pe.matrix.fromArray(Fe.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Fe.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),De===0&&(B.matrix.copy(pe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ue===!0&&B.cameras.push(pe)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let De=u.getDepthInformation(Oe[0]);De&&De.isValid&&De.texture&&p.init(De,s.renderState)}if(Ae&&Ae.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let De=0;De<Oe.length;De++){let Fe=Oe[De].camera;if(Fe){let Xe=m[Fe];Xe||(Xe=new ta,m[Fe]=Xe);let pe=u.getCameraImage(Fe);Xe.sourceTexture=pe}}}}for(let Oe=0;Oe<A.length;Oe++){let Ue=E[Oe],Ae=A[Oe];Ue!==null&&Ae!==void 0&&Ae.update(Ue,Le,c||o)}ge&&ge(ce,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),g=null}let Ke=new Ip;Ke.setAnimationLoop(He),this.setAnimationLoop=function(ce){ge=ce},this.dispose=function(){}}},Xv=new pt,kp=new mt;kp.set(-1,0,0,0,1,0,0,0,1);function qv(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Bu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===In&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===In&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),T=_.envMap,M=_.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(kp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===In&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yv(i,e,t,n){let s={},r={};function o(_,T){let M=T.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,T){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let A=T.program;n.updateUBOMapping(_,A);let E=e.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let T=i.createBuffer(),M=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],M=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,x=M.length;E<x;E++){let w=M[E];if(Array.isArray(w))for(let D=0,C=w.length;D<C;D++)h(w[D],E,D,A);else h(w,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,T,M,A){if(d(_,T,M,A)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let D=0;D<x.length;D++){let C=x[D],F=v(C,!0);u(C,_.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function u(_,T,M){typeof _=="number"||typeof _=="boolean"?T[M]=_:_.isMatrix3?(T[M]=_.elements[0],T[M+1]=_.elements[1],T[M+2]=_.elements[2],T[M+3]=0,T[M+4]=_.elements[3],T[M+5]=_.elements[4],T[M+6]=_.elements[5],T[M+7]=0,T[M+8]=_.elements[6],T[M+9]=_.elements[7],T[M+10]=_.elements[8],T[M+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-M),M):_.toArray(T,M)}function d(_,T,M,A){let E=_.value,x=T+"_"+M;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let w=A[x],D=!1;for(let C=0;C<E.length;C++)f(E[C],w,C)===!0&&(D=!0);return D}return f(E,A,x)}function f(_,T,M){if(T[M]===void 0)return typeof _=="number"||typeof _=="boolean"?T[M]=_:ArrayBuffer.isView(_)?T[M]=_.slice():T[M]=_.clone(),!0;{let A=T[M];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return T[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let T=_.uniforms,M=0,A=16;for(let x=0,w=T.length;x<w;x++){let D=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,F=D.length;C<F;C++){let G=D[C],B=Array.isArray(G.value)?G.value:[G.value],I=Array.isArray(T[x])||Array.isArray(G.value),V=M;for(let J=0,he=B.length;J<he;J++){let j=B[J],me=v(j,I),ge=M%A,He=ge%me.boundary,Ke=ge+He;M+=He,Ke!==0&&A-Ke<me.storage&&(M+=A-Ke),J===0&&(V=M),M+=me.storage}let oe=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new oe((M-V)/Float32Array.BYTES_PER_ELEMENT),G.__offset=V}}let E=M%A;return E>0&&(M+=A-E),_.__size=M,_.__cache={},this}function v(_,T){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let T=_.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var Zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function $v(){return Xi===null&&(Xi=new Zr(Zv,16,16,Gs,Li),Xi.name="DFG_LUT",Xi.minFilter=Rn,Xi.magFilter=Rn,Xi.wrapS=Bi,Xi.wrapT=Bi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Jc=class{constructor(e={}){let{canvas:t=Kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ii}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=f,p=new Set([mc,pc,fc]),m=new Set([ii,Ii,ro,pr,hc,uc]),_=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,E=null,x=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,G=null,B=null,I=null,V=null;this._outputColorSpace=qt;let oe=0,J=0,he=null,j=-1,me=null,ge=new Gt,He=new Gt,Ke=null,ce=new Ve(0),Le=0,Oe=t.width,Ue=t.height,Ae=1,We=null,gt=null,De=new Gt(0,0,Oe,Ue),Fe=new Gt(0,0,Oe,Ue),Xe=!1,pe=new Us,Ee=new Vl,be=!1,Ie=!1,Te=new pt,je=new L,ke=new Gt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function qe(){return he===null?Ae:1}let H=n;function bt(S,O){return t.getContext(S,O)}let st,nt,Me,W,X,Z,b,y,U,de,K,fe,ue,N,k,ie,P,Q,te,_e,Ce,we,Ye;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",ee,!1),H===null){let O="webgl2";if(H=bt(O,S),H===null)throw bt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(S){throw t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),ut("WebGLRenderer: "+S.message),S}function le(){st=new oy(H),st.init(),Ce=new Gv(H,st),nt=new $_(H,st,e,Ce),Me=new zv(H,st),nt.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),B=H.createFramebuffer(),I=H.createFramebuffer(),V=H.createFramebuffer(),W=new cy(H),X=new wv,Z=new kv(H,st,Me,X,nt,Ce,W),b=new ry(C),y=new ug(H),we=new Y_(H,y),U=new ay(H,y,W,we),de=new uy(H,U,y,we,W),Q=new hy(H,nt,Z),k=new J_(X),K=new Tv(C,b,st,nt,we,k),fe=new qv(C,X),ue=new Av,N=new Nv(st),P=new q_(C,b,Me,de,g,l),ie=new Hv(C,de,nt),Ye=new Yv(H,W,nt,Me),te=new Z_(H,st,W),_e=new ly(H,st,W),W.programs=K.programs,C.capabilities=nt,C.extensions=st,C.properties=X,C.renderLists=ue,C.shadowMap=ie,C.state=Me,C.info=W}v!==ii&&(D=new fy(v,t.width,t.height,a,s,r));let z=new Ku(C,H);this.xr=z,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let S=st.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=st.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(S){S!==void 0&&(Ae=S,this.setSize(Oe,Ue,!1))},this.getSize=function(S){return S.set(Oe,Ue)},this.setSize=function(S,O,se=!0){if(z.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=S,Ue=O,t.width=Math.floor(S*Ae),t.height=Math.floor(O*Ae),se===!0&&(t.style.width=S+"px",t.style.height=O+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Oe*Ae,Ue*Ae).floor()},this.setDrawingBufferSize=function(S,O,se){Oe=S,Ue=O,Ae=se,t.width=Math.floor(S*se),t.height=Math.floor(O*se),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(v===ii){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ge)},this.getViewport=function(S){return S.copy(De)},this.setViewport=function(S,O,se,Y){S.isVector4?De.set(S.x,S.y,S.z,S.w):De.set(S,O,se,Y),Me.viewport(ge.copy(De).multiplyScalar(qe()).round())},this.getScissor=function(S){return S.copy(Fe)},this.setScissor=function(S,O,se,Y){S.isVector4?Fe.set(S.x,S.y,S.z,S.w):Fe.set(S,O,se,Y),Me.scissor(He.copy(Fe).multiplyScalar(qe()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(S){Me.setScissorTest(Xe=S)},this.setOpaqueSort=function(S){We=S},this.setTransparentSort=function(S){gt=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,se=!0){let Y=0;if(S){let R=!1;if(he!==null){let q=he.texture.format;R=p.has(q)}if(R){let q=he.texture.type,xe=m.has(q),ae=P.getClearColor(),ye=P.getClearAlpha(),Pe=ae.r,ze=ae.g,Ne=ae.b;xe?(_[0]=Pe,_[1]=ze,_[2]=Ne,_[3]=ye,H.clearBufferuiv(H.COLOR,0,_)):(T[0]=Pe,T[1]=ze,T[2]=Ne,T[3]=ye,H.clearBufferiv(H.COLOR,0,T))}else Y|=H.COLOR_BUFFER_BIT}O&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),G=S},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),P.dispose(),ue.dispose(),N.dispose(),Z.dispose(),X.dispose(),b.dispose(),de.dispose(),U.dispose(),we.dispose(),Ye.dispose(),K.dispose(),z.dispose(),z.removeEventListener("sessionstart",un),z.removeEventListener("sessionend",Tn),ne.stop()};function re(S){S.preventDefault(),qo("WebGLRenderer: Context Lost."),F=!0}function $(){qo("WebGLRenderer: Context Restored."),F=!1;let S=W.autoReset,O=ie.enabled,se=ie.autoUpdate,Y=ie.needsUpdate,R=ie.type;le(),W.autoReset=S,ie.enabled=O,ie.autoUpdate=se,ie.needsUpdate=Y,ie.type=R}function ee(S){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Be(S){let O=S.target;O.removeEventListener("dispose",Be),it(O)}function it(S){_t(S),X.remove(S)}function _t(S){let O=X.get(S).programs;O!==void 0&&(O.forEach(function(se){K.releaseProgram(se)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,se,Y,R,q){O===null&&(O=et);let xe=R.isMesh&&R.matrixWorld.determinantAffine()<0,ae=Rs(S,O,se,Y,R);Me.setMaterial(Y,xe);let ye=se.index,Pe=1;if(Y.wireframe===!0){if(ye=U.getWireframeAttribute(se),ye===void 0)return;Pe=2}let ze=se.drawRange,Ne=se.attributes.position,$e=ze.start*Pe,lt=(ze.start+ze.count)*Pe;q!==null&&($e=Math.max($e,q.start*Pe),lt=Math.min(lt,(q.start+q.count)*Pe)),ye!==null?($e=Math.max($e,0),lt=Math.min(lt,ye.count)):Ne!=null&&($e=Math.max($e,0),lt=Math.min(lt,Ne.count));let Ut=lt-$e;if(Ut<0||Ut===1/0)return;we.setup(R,Y,ae,se,ye);let Bt,It=te;if(ye!==null&&(Bt=y.get(ye),It=_e,It.setIndex(Bt)),R.isMesh)Y.wireframe===!0?(Me.setLineWidth(Y.wireframeLinewidth*qe()),It.setMode(H.LINES)):It.setMode(H.TRIANGLES);else if(R.isLine){let rn=Y.linewidth;rn===void 0&&(rn=1),Me.setLineWidth(rn*qe()),R.isLineSegments?It.setMode(H.LINES):R.isLineLoop?It.setMode(H.LINE_LOOP):It.setMode(H.LINE_STRIP)}else R.isPoints?It.setMode(H.POINTS):R.isSprite&&It.setMode(H.TRIANGLES);if(R.isBatchedMesh)if(st.get("WEBGL_multi_draw"))It.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let rn=R._multiDrawStarts,tt=R._multiDrawCounts,Vn=R._multiDrawCount,Ft=ye?y.get(ye).bytesPerElement:1,$s=X.get(Y).currentProgram.getUniforms();for(let Dn=0;Dn<Vn;Dn++)$s.setValue(H,"_gl_DrawID",Dn),It.render(rn[Dn]/Ft,tt[Dn])}else if(R.isInstancedMesh)It.renderInstances($e,Ut,R.count);else if(se.isInstancedBufferGeometry){let rn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,tt=Math.min(se.instanceCount,rn);It.renderInstances($e,Ut,tt)}else It.render($e,Ut)};function Rt(S,O,se,Y){G!==null&&S.isNodeMaterial&&G.setObject(Y,S),be===!0&&k.setState(S,se,!1),S.transparent===!0&&S.side===jt&&S.forceSinglePass===!1?(S.side=In,S.needsUpdate=!0,gn(S,O,Y),S.side=ks,S.needsUpdate=!0,gn(S,O,Y),S.side=jt):gn(S,O,Y)}this.compile=function(S,O,se=null){se===null&&(se=S),G!==null&&G.renderStart(S,O,se),E=N.get(se),E.init(O),w.push(E),se.traverseVisible(function(R){R.isLight&&R.layers.test(O.layers)&&(E.pushLight(R),R.castShadow&&E.pushShadow(R))}),S!==se&&S.traverseVisible(function(R){R.isLight&&R.layers.test(O.layers)&&(E.pushLight(R),R.castShadow&&E.pushShadow(R))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),Ie=this.localClippingEnabled,be=k.init(this.clippingPlanes,Ie),be===!0&&k.setGlobalState(this.clippingPlanes,O),G!==null&&ie.render(E.state.shadowsArray,se,O);let Y=new Set;return S.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let q=R.material;if(q)if(Array.isArray(q))for(let xe=0;xe<q.length;xe++){let ae=q[xe];Rt(ae,se,O,R),Y.add(ae)}else Rt(q,se,O,R),Y.add(q)}),E=w.pop(),G!==null&&G.renderEnd(),Y},this.compileAsync=function(S,O,se=null){let Y=this.compile(S,O,se);return new Promise(R=>{function q(){if(Y.forEach(function(xe){let ye=X.get(xe).currentProgram;(ye===void 0||ye.isReady())&&Y.delete(xe)}),Y.size===0){R(S);return}setTimeout(q,10)}st.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let Dt=null;function hn(S){Dt&&Dt(S)}function un(){ne.stop()}function Tn(){ne.start()}let ne=new Ip;ne.setAnimationLoop(hn),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(S){Dt=S,z.setAnimationLoop(S),S===null?ne.stop():ne.start()},z.addEventListener("sessionstart",un),z.addEventListener("sessionend",Tn),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;G!==null&&G.renderStart(S,O);let se=z.enabled===!0&&z.isPresenting===!0,Y=D!==null&&(he===null||se)&&D.begin(C,he);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(O),O=z.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,O,he),E=N.get(S,w.length),E.init(O),E.state.textureUnits=Z.getTextureUnits(),w.push(E),Te.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ee.setFromArrayCamera(O):pe.setFromProjectionMatrix(Te,xi,O.reversedDepth),Ie=this.localClippingEnabled,be=k.init(this.clippingPlanes,Ie),A=ue.get(S,x.length),A.init(),x.push(A),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let xe=C.xr.getDepthSensingMesh();xe!==null&&ve(xe,O,-1/0,C.sortObjects)}ve(S,O,0,C.sortObjects),A.finish(),G!==null&&G.updateLights(E.state.lightsArray),C.sortObjects===!0&&A.sort(We,gt),at=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,at&&P.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),be===!0&&k.beginShadows();let R=E.state.shadowsArray;if(ie.render(R,S,O),be===!0&&k.endShadows(),(Y&&D.hasRenderPass())===!1){let xe=A.opaque,ae=A.transmissive;if(E.setupLights(),O.isArrayCamera){let ye=O.cameras;if(ae.length>0)for(let Pe=0,ze=ye.length;Pe<ze;Pe++){let Ne=ye[Pe];ht(xe,ae,S,Ne)}at&&P.render(S);for(let Pe=0,ze=ye.length;Pe<ze;Pe++){let Ne=ye[Pe];Ze(A,S,Ne,Ne.viewport)}}else ae.length>0&&ht(xe,ae,S,O),at&&P.render(S),Ze(A,S,O)}he!==null&&J===0&&(Z.updateMultisampleRenderTarget(he),Z.updateRenderTargetMipmap(he)),Y&&D.end(C),S.isScene===!0&&S.onAfterRender(C,S,O),we.resetDefaultState(),j=-1,me=null,w.pop(),w.length>0?(E=w[w.length-1],Z.setTextureUnits(E.state.textureUnits),be===!0&&k.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,G!==null&&G.renderEnd()};function ve(S,O,se,Y){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)se=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let xe=O.isArrayCamera?Ee:pe;if(!S.frustumCulled||S.intersectsFrustum(xe)){Y&&ke.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Te);let ae=de.update(S),ye=S.material;ye.visible&&A.push(S,ae,ye,se,ke.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let xe=O.isArrayCamera?Ee:pe;if(!S.frustumCulled||S.intersectsFrustum(xe)){let ae=de.update(S),ye=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ke.copy(S.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),ke.copy(ae.boundingSphere.center)),ke.applyMatrix4(S.matrixWorld).applyMatrix4(Te)),Array.isArray(ye)){let Pe=ae.groups;for(let ze=0,Ne=Pe.length;ze<Ne;ze++){let $e=Pe[ze],lt=ye[$e.materialIndex];lt&&lt.visible&&A.push(S,ae,lt,se,ke.z,$e,O)}}else ye.visible&&A.push(S,ae,ye,se,ke.z,null,O)}}}let q=S.children;for(let xe=0,ae=q.length;xe<ae;xe++)ve(q[xe],O,se,Y)}function Ze(S,O,se,Y){let{opaque:R,transmissive:q,transparent:xe}=S;E.setupLightsView(se),be===!0&&k.setGlobalState(C.clippingPlanes,se),Y&&Me.viewport(ge.copy(Y)),R.length>0&&ft(R,O,se),q.length>0&&ft(q,O,se),xe.length>0&&ft(xe,O,se),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function ht(S,O,se,Y){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){let $e=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new hi(1,1,{generateMipmaps:!0,type:$e?Li:ii,minFilter:ps,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let q=E.state.transmissionRenderTarget[Y.id],xe=Y.viewport||ge;q.setSize(xe.z*C.transmissionResolutionScale,xe.w*C.transmissionResolutionScale);let ae=C.getRenderTarget(),ye=C.getActiveCubeFace(),Pe=C.getActiveMipmapLevel();C.setRenderTarget(q),C.getClearColor(ce),Le=C.getClearAlpha(),Le<1&&C.setClearColor(16777215,.5),C.clear(),at&&P.render(se);let ze=C.toneMapping;C.toneMapping=Wi;let Ne=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),be===!0&&k.setGlobalState(C.clippingPlanes,Y),ft(S,se,Y),Z.updateMultisampleRenderTarget(q),Z.updateRenderTargetMipmap(q),st.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let lt=0,Ut=O.length;lt<Ut;lt++){let Bt=O[lt],{object:It,geometry:rn,material:tt,group:Vn}=Bt;if(tt.side===jt&&It.layers.test(Y.layers)){let Ft=tt.side;tt.side=In,tt.needsUpdate=!0,Qe(It,se,Y,rn,tt,Vn),tt.side=Ft,tt.needsUpdate=!0,$e=!0}}$e===!0&&(Z.updateMultisampleRenderTarget(q),Z.updateRenderTargetMipmap(q))}C.setRenderTarget(ae,ye,Pe),C.setClearColor(ce,Le),Ne!==void 0&&(Y.viewport=Ne),C.toneMapping=ze}function ft(S,O,se){let Y=O.isScene===!0?O.overrideMaterial:null;for(let R=0,q=S.length;R<q;R++){let xe=S[R],{object:ae,geometry:ye,group:Pe}=xe,ze=xe.material;ze.allowOverride===!0&&Y!==null&&(ze=Y),ae.layers.test(se.layers)&&Qe(ae,O,se,ye,ze,Pe)}}function Qe(S,O,se,Y,R,q){G!==null&&R.isNodeMaterial&&G.setObject(S,R),S.onBeforeRender(C,O,se,Y,R,q),S.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),R.onBeforeRender(C,O,se,Y,S,q),R.transparent===!0&&R.side===jt&&R.forceSinglePass===!1?(R.side=In,R.needsUpdate=!0,C.renderBufferDirect(se,O,Y,R,S,q),R.side=ks,R.needsUpdate=!0,C.renderBufferDirect(se,O,Y,R,S,q),R.side=jt):C.renderBufferDirect(se,O,Y,R,S,q),S.onAfterRender(C,O,se,Y,R,q)}function Nt(S){let O=0;for(let se of S)se.texture!==null&&O++;return O}function gn(S,O,se){O.isScene!==!0&&(O=et);let Y=X.get(S),R=E.state.lights,q=E.state.shadowsArray,xe=R.state.version,ae=K.getParameters(S,R.state,q,O,se,E.state.lightProbeGridArray),ye=K.getProgramCacheKey(ae),Pe=Y.programs;Y.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,Y.fog=O.fog;let ze=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Y.envMap=b.get(S.envMap||Y.environment,ze),Y.envMapRotation=Y.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Pe===void 0&&(S.addEventListener("dispose",Be),Pe=new Map,Y.programs=Pe,Y.programVariants=new Map);let Ne=Pe.get(ye);if(Ne!==void 0){if(Y.currentProgram===Ne&&Y.lightsStateVersion===xe)return wi(S,ae),Ne}else ae.uniforms=K.getUniforms(S),G!==null&&S.isNodeMaterial&&G.build(S,se,ae),S.onBeforeCompile(ae,C),Ne=K.acquireProgram(ae,ye),Pe.set(ye,Ne),Y.uniforms=ae.uniforms;let $e=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&($e.clippingPlanes=k.uniform),wi(S,ae),Y.needsLights=ji(S),Y.lightsStateVersion=xe,Y.needsLights&&($e.ambientLightColor.value=R.state.ambient,$e.lightProbe.value=R.state.probe,$e.sunLights.value=R.state.sun,$e.sunLightShadows.value=R.state.sunShadow,$e.directionalLights.value=R.state.directional,$e.directionalLightShadows.value=R.state.directionalShadow,$e.spotLights.value=R.state.spot,$e.spotLightShadows.value=R.state.spotShadow,$e.rectAreaLights.value=R.state.rectArea,$e.ltc_1.value=R.state.rectAreaLTC1,$e.ltc_2.value=R.state.rectAreaLTC2,$e.pointLights.value=R.state.point,$e.pointLightShadows.value=R.state.pointShadow,$e.hemisphereLights.value=R.state.hemi,$e.sunShadowMatrix.value=R.state.sunShadowMatrix,$e.sunShadowCascade.value=R.state.sunShadowCascade,$e.directionalShadowMatrix.value=R.state.directionalShadowMatrix,$e.spotLightMatrix.value=R.state.spotLightMatrix,$e.spotLightMap.value=R.state.spotLightMap,$e.pointShadowMatrix.value=R.state.pointShadowMatrix),Y.numLightProbeGrids=Nt(E.state.lightProbeGridArray),Y.currentProgram=Ne,Y.uniformsList=null,Ne}function Qn(S,O,se,Y,R){let q=X.get(S),xe=q.currentProgram.id+","+Y+","+R,ae=q.programVariants.get(xe);return ae===void 0?(ae=gn(S,O,se),q.programVariants.set(xe,ae)):(q.currentProgram=ae,q.uniformsList=null,q.outputColorSpace=Y,q.toneMapping=R),ae}function Fi(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=ao.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function wi(S,O){let se=X.get(S);se.outputColorSpace=O.outputColorSpace,se.batching=O.batching,se.batchingColor=O.batchingColor,se.instancing=O.instancing,se.instancingColor=O.instancingColor,se.instancingMorph=O.instancingMorph,se.skinning=O.skinning,se.morphTargets=O.morphTargets,se.morphNormals=O.morphNormals,se.morphColors=O.morphColors,se.morphTargetsCount=O.morphTargetsCount,se.numClippingPlanes=O.numClippingPlanes,se.numIntersection=O.numClipIntersection,se.vertexAlphas=O.vertexAlphas,se.vertexTangents=O.vertexTangents,se.toneMapping=O.toneMapping}function Rs(S,O,se,Y,R){O.isScene!==!0&&(O=et),Z.resetTextureUnits();let q=O.fog,xe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?O.environment:null,ae=he===null?C.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:wt.workingColorSpace,ye=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Pe=b.get(Y.envMap||xe,ye),ze=Y.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ne=!!se.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),$e=!!se.morphAttributes.position,lt=!!se.morphAttributes.normal,Ut=!!se.morphAttributes.color,Bt=Wi;Y.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Bt=C.toneMapping);let It=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,rn=It!==void 0?It.length:0,tt=X.get(Y),Vn=E.state.lights;if(be===!0&&(Ie===!0||S!==me)){let Jt=S===me&&Y.id===j;k.setState(Y,S,Jt)}let Ft=!1,$s=!1;Y.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==Vn.state.version||R.isBatchedMesh&&tt.batching===!1||!R.isBatchedMesh&&tt.batching===!0||R.isBatchedMesh&&tt.batchingColor===!0&&R._colorsTexture===null||R.isBatchedMesh&&tt.batchingColor===!1&&R._colorsTexture!==null||R.isInstancedMesh&&tt.instancing===!1||!R.isInstancedMesh&&tt.instancing===!0||R.isSkinnedMesh&&tt.skinning===!1||!R.isSkinnedMesh&&tt.skinning===!0||R.isInstancedMesh&&tt.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&tt.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&tt.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&tt.instancingMorph===!1&&R.morphTexture!==null||tt.envMap!==Pe||Y.fog===!0&&tt.fog!==q||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==k.numPlanes||tt.numIntersection!==k.numIntersection)||tt.vertexAlphas!==ze||tt.vertexTangents!==Ne||tt.morphTargets!==$e||tt.morphNormals!==lt||tt.morphColors!==Ut||tt.morphTargetsCount!==rn||tt.numLightProbeGrids!==Nt(E.state.lightProbeGridArray)?Ft=!0:(tt.outputColorSpace!==ae||tt.toneMapping!==Bt)&&($s=!0):(Ft=!0,tt.__version=Y.version);let Dn=tt.currentProgram;(Ft===!0||$s===!0)&&(Dn=$s===!0?Qn(Y,O,R,ae,Bt):gn(Y,O,R),G&&Y.isNodeMaterial&&G.onUpdateProgram(Y,Dn,tt));let Qa=!1,As=!1,Js=!1,At=Dn.getUniforms(),wn=tt.uniforms;if(Me.useProgram(Dn.program)&&(Qa=!0,As=!0,Js=!0),Y.id!==j&&(j=Y.id,As=!0),Qa||me!==S){Me.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),At.setValue(H,"projectionMatrix",S.projectionMatrix),At.setValue(H,"viewMatrix",S.matrixWorldInverse);let xn=At.map.cameraPosition;xn!==void 0&&xn.setValue(H,je.setFromMatrixPosition(S.matrixWorld)),nt.logarithmicDepthBuffer&&At.setValue(H,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&At.setValue(H,"isOrthographic",S.isOrthographicCamera===!0),me!==S&&(me=S,As=!0,Js=!0)}if(tt.needsLights&&(Vn.state.sunShadowMap.length>0&&At.setValue(H,"sunShadowMap",Vn.state.sunShadowMap,Z),Vn.state.directionalShadowMap.length>0&&At.setValue(H,"directionalShadowMap",Vn.state.directionalShadowMap,Z),Vn.state.spotShadowMap.length>0&&At.setValue(H,"spotShadowMap",Vn.state.spotShadowMap,Z),Vn.state.pointShadowMap.length>0&&At.setValue(H,"pointShadowMap",Vn.state.pointShadowMap,Z)),R.isSkinnedMesh){At.setOptional(H,R,"bindMatrix"),At.setOptional(H,R,"bindMatrixInverse");let Jt=R.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),At.setValue(H,"boneTexture",Jt.boneTexture,Z))}R.isBatchedMesh&&(At.setOptional(H,R,"batchingTexture"),At.setValue(H,"batchingTexture",R._matricesTexture,Z),At.setOptional(H,R,"batchingIdTexture"),At.setValue(H,"batchingIdTexture",R._indirectTexture,Z),At.setOptional(H,R,"batchingColorTexture"),R._colorsTexture!==null&&At.setValue(H,"batchingColorTexture",R._colorsTexture,Z));let Ri=se.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&Q.update(R,se,Dn),(As||tt.receiveShadow!==R.receiveShadow)&&(tt.receiveShadow=R.receiveShadow,At.setValue(H,"receiveShadow",R.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&O.environment!==null&&(wn.envMapIntensity.value=O.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=$v()),As){if(At.setValue(H,"toneMappingExposure",C.toneMappingExposure),tt.needsLights&&Ki(wn,Js),q&&Y.fog===!0&&fe.refreshFogUniforms(wn,q),fe.refreshMaterialUniforms(wn,Y,Ae,Ue,E.state.transmissionRenderTarget[S.id]),tt.needsLights&&tt.numLightProbeGrids>0){let Jt=M,xn=0;for(let es of E.state.lightProbeGridArray)es.texture!==null&&(Jt.textures[xn]=es.texture,Jt.min[xn]=es.boundingBox.min,Jt.max[xn]=es.boundingBox.max,Jt.resolution[xn]=es.resolution,xn++);for(let es in Jt)Jt[es].length=xn;wn.probesSH.value=Jt.textures,wn.probesMin.value=Jt.min,wn.probesMax.value=Jt.max,wn.probesResolution.value=Jt.resolution}ao.upload(H,Fi(tt),wn,Z)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ao.upload(H,Fi(tt),wn,Z),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&At.setValue(H,"center",R.center),At.setValue(H,"modelViewMatrix",R.modelViewMatrix),At.setValue(H,"normalMatrix",R.normalMatrix),At.setValue(H,"modelMatrix",R.matrixWorld),Y.uniformsGroups!==void 0){let Jt=Y.uniformsGroups;for(let xn=0,es=Jt.length;xn<es;xn++){let bd=Jt[xn];Ye.update(bd,Dn),Ye.bind(bd,Dn)}}return Dn}function Ki(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function ji(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(S,O,se){let Y=X.get(S);Y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),X.get(S.texture).__webglTexture=O,X.get(S.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:se,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let se=X.get(S);se.__webglFramebuffer=O,se.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,se=0){he=S,oe=O,J=se;let Y=null,R=!1,q=!1;if(S){let ae=X.get(S);if(ae.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(H.FRAMEBUFFER,ae.__webglFramebuffer),ge.copy(S.viewport),He.copy(S.scissor),Ke=S.scissorTest,Me.viewport(ge),Me.scissor(He),Me.setScissorTest(Ke),j=-1;return}else if(ae.__webglFramebuffer===void 0)Z.setupRenderTarget(S);else if(ae.__hasExternalTextures)Z.rebindTextures(S,X.get(S.texture).__webglTexture,X.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ze=S.depthTexture;if(ae.__boundDepthTexture!==ze){if(ze!==null&&X.has(ze)&&(S.width!==ze.image.width||S.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(S)}}let ye=S.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(q=!0);let Pe=X.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pe[O])?Y=Pe[O][se]:Y=Pe[O],R=!0):S.samples>0&&Z.useMultisampledRTT(S)===!1?Y=X.get(S).__webglMultisampledFramebuffer:Array.isArray(Pe)?Y=Pe[se]:Y=Pe,ge.copy(S.viewport),He.copy(S.scissor),Ke=S.scissorTest}else ge.copy(De).multiplyScalar(Ae).floor(),He.copy(Fe).multiplyScalar(Ae).floor(),Ke=Xe;if(se!==0&&(Y=B),Me.bindFramebuffer(H.FRAMEBUFFER,Y)&&Me.drawBuffers(S,Y),Me.viewport(ge),Me.scissor(He),Me.setScissorTest(Ke),R){let ae=X.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,ae.__webglTexture,se)}else if(q){let ae=O;for(let ye=0;ye<S.textures.length;ye++){let Pe=X.get(S.textures[ye]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ye,Pe.__webglTexture,se,ae)}}else if(S!==null&&se!==0){let ae=X.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ae.__webglTexture,se)}j=-1};function Qi(S){let O=X.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=nt.textureFormatReadable(S.format),O.__typeReadable=nt.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,se,Y,R,q,xe,ae=0){if(!(S&&S.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=X.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(ye=ye[xe],Array.isArray(ye)&&(ye=ye[0])),ye){Me.bindFramebuffer(H.FRAMEBUFFER,ye);try{let Pe=S.textures[ae],ze=Pe.format,Ne=Pe.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ae);let $e=Qi(Pe);if($e.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-Y&&se>=0&&se<=S.height-R&&H.readPixels(O,se,Y,R,Ce.convert(ze),Ce.convert(Ne),q)}finally{let Pe=he!==null?X.get(he).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(S,O,se,Y,R,q,xe,ae=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=X.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(ye=ye[xe],Array.isArray(ye)&&(ye=ye[0])),ye)if(O>=0&&O<=S.width-Y&&se>=0&&se<=S.height-R){Me.bindFramebuffer(H.FRAMEBUFFER,ye);let Pe=S.textures[ae],ze=Pe.format,Ne=Pe.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ae);let $e=Qi(Pe);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.bufferData(H.PIXEL_PACK_BUFFER,q.byteLength,H.STREAM_READ),H.readPixels(O,se,Y,R,Ce.convert(ze),Ce.convert(Ne),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Ut=he!==null?X.get(he).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,Ut);let Bt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Qf(H,Bt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,q),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(lt),H.deleteSync(Bt),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,se=0){let Y=Math.pow(2,-se),R=Math.floor(S.image.width*Y),q=Math.floor(S.image.height*Y),xe=O!==null?O.x:0,ae=O!==null?O.y:0;Z.setTexture2D(S,0),H.copyTexSubImage2D(H.TEXTURE_2D,se,0,0,xe,ae,R,q),Me.unbindTexture()},this.copyTextureToTexture=function(S,O,se=null,Y=null,R=0,q=0){let xe,ae,ye,Pe,ze,Ne,$e,lt,Ut,Bt=S.isCompressedTexture?S.mipmaps[q]:S.image;if(se!==null)xe=se.max.x-se.min.x,ae=se.max.y-se.min.y,ye=se.isBox3?se.max.z-se.min.z:1,Pe=se.min.x,ze=se.min.y,Ne=se.isBox3?se.min.z:0;else{let At=Math.pow(2,-R);xe=Math.floor(Bt.width*At),ae=Math.floor(Bt.height*At),S.isDataArrayTexture?ye=Bt.depth:S.isData3DTexture?ye=Math.floor(Bt.depth*At):ye=1,Pe=0,ze=0,Ne=0}Y!==null?($e=Y.x,lt=Y.y,Ut=Y.z):($e=0,lt=0,Ut=0);let It=Ce.convert(O.format),rn=Ce.convert(O.type),tt;O.isData3DTexture?(Z.setTexture3D(O,0),tt=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Z.setTexture2DArray(O,0),tt=H.TEXTURE_2D_ARRAY):(Z.setTexture2D(O,0),tt=H.TEXTURE_2D),Me.activeTexture(H.TEXTURE0),Me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),Me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Me.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let Vn=Me.getParameter(H.UNPACK_ROW_LENGTH),Ft=Me.getParameter(H.UNPACK_IMAGE_HEIGHT),$s=Me.getParameter(H.UNPACK_SKIP_PIXELS),Dn=Me.getParameter(H.UNPACK_SKIP_ROWS),Qa=Me.getParameter(H.UNPACK_SKIP_IMAGES);Me.pixelStorei(H.UNPACK_ROW_LENGTH,Bt.width),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Bt.height),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,Pe),Me.pixelStorei(H.UNPACK_SKIP_ROWS,ze),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,Ne);let As=S.isDataArrayTexture||S.isData3DTexture,Js=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let At=X.get(S),wn=X.get(O),Ri=X.get(At.__renderTarget),Jt=X.get(wn.__renderTarget);Me.bindFramebuffer(H.READ_FRAMEBUFFER,Ri.__webglFramebuffer),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let xn=0;xn<ye;xn++)As&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,X.get(S).__webglTexture,R,Ne+xn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,X.get(O).__webglTexture,q,Ut+xn)),H.blitFramebuffer(Pe,ze,Pe+xe,ze+ae,$e,lt,$e+xe,lt+ae,H.DEPTH_BUFFER_BIT,H.NEAREST);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(R!==0||S.isRenderTargetTexture||X.has(S)){let At=X.get(S),wn=X.get(O);Me.bindFramebuffer(H.READ_FRAMEBUFFER,I),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,V);for(let Ri=0;Ri<ye;Ri++)As?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,At.__webglTexture,R,Ne+Ri):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,At.__webglTexture,R),Js?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,wn.__webglTexture,q,Ut+Ri):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wn.__webglTexture,q),R!==0?H.blitFramebuffer(Pe,ze,Pe+xe,ze+ae,$e,lt,$e+xe,lt+ae,H.COLOR_BUFFER_BIT,H.NEAREST):Js?H.copyTexSubImage3D(tt,q,$e,lt,Ut+Ri,Pe,ze,xe,ae):H.copyTexSubImage2D(tt,q,$e,lt,Pe,ze,xe,ae);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Js?S.isDataTexture||S.isData3DTexture?H.texSubImage3D(tt,q,$e,lt,Ut,xe,ae,ye,It,rn,Bt.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(tt,q,$e,lt,Ut,xe,ae,ye,It,Bt.data):H.texSubImage3D(tt,q,$e,lt,Ut,xe,ae,ye,It,rn,Bt):S.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,q,$e,lt,xe,ae,It,rn,Bt.data):S.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,q,$e,lt,Bt.width,Bt.height,It,Bt.data):H.texSubImage2D(H.TEXTURE_2D,q,$e,lt,xe,ae,It,rn,Bt);Me.pixelStorei(H.UNPACK_ROW_LENGTH,Vn),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ft),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,$s),Me.pixelStorei(H.UNPACK_SKIP_ROWS,Dn),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,Qa),q===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(tt),Me.unbindTexture()},this.initRenderTarget=function(S){X.get(S).__webglFramebuffer===void 0&&Z.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Z.setTextureCube(S,0):S.isData3DTexture?Z.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Z.setTexture2DArray(S,0):Z.setTexture2D(S,0),Me.unbindTexture()},this.resetState=function(){oe=0,J=0,he=null,Me.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Qc=class{};var La=new L;function Mi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;La.copy(e),La[n]=0,La.normalize();let c=.5*o/(o+a),h=1-La.angleTo(i)/l;return Math.sign(La[t])===1?h*c:a/(o+a)+c+c*(1-h)}var En=class i extends Pt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new L,p=.5/o;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:v.set(1,0,0),f[_+0]=Mi(v,c,"z","y",r,n),f[_+1]=1-Mi(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[_+0]=1-Mi(v,c,"z","y",r,n),f[_+1]=1-Mi(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[_+0]=1-Mi(v,c,"x","z",r,e),f[_+1]=Mi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-Mi(v,c,"x","z",r,e),f[_+1]=1-Mi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-Mi(v,c,"x","y",r,e),f[_+1]=1-Mi(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[_+0]=Mi(v,c,"x","y",r,e),f[_+1]=1-Mi(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Vp(i,e,t={}){let{t:n=0,eye:s=1,mouth:r=1,gx:o=0,gy:a=0,bg:l="#04070c",glow:c=!0,ink:h="#8df5ff",mouthInk:u=h,halo:d="#12d6ff"}=t;if(i.save(),i.setTransform(i.canvas.width/1024,0,0,i.canvas.height/650,0,0),i.fillStyle=l,i.fillRect(0,0,1024,650),i.lineCap=i.lineJoin="round",i.fillStyle=i.strokeStyle=h,c&&(i.shadowColor=d,i.shadowBlur=34*i.canvas.width/1024),e.eyes==="battery")jv(i,n,s);else if(e.eyes!=="none")for(let f of[-1,1])i.save(),i.translate(512+f*200+o,268+a),i.scale(1.18,1.18*Math.max(.04,s)),Jv(i,e.eyes,f,n),i.restore();i.save(),i.translate(512+o*.7,452+a*.6),i.scale(1.3*(.6+.4*r),1.3*Math.max(.04,r)),i.fillStyle=i.strokeStyle=u,Kv(i,e.mouth,n),i.restore(),i.restore()}function Wp(i,e){i.beginPath(),e.forEach(([t,n],s)=>s?i.lineTo(t,n):i.moveTo(t,n)),i.stroke()}function gr(i,e,t,n,s){i.beginPath(),i.ellipse(e,t,n,s,0,0,Math.PI*2),i.fill()}function Jv(i,e,t,n){switch(i.lineWidth=30,e==="wink"&&(e=t<0?"round":"chev"),e){case"round":gr(i,0,0,82,92),Gp(i,.9);break;case"big":gr(i,0,0,92,98),Gp(i,1);break;case"arc":i.beginPath(),i.arc(0,34,72,Math.PI*1.08,Math.PI*1.92),i.stroke();break;case"closed":i.beginPath(),i.arc(0,-28,70,Math.PI*.12,Math.PI*.88),i.stroke();break;case"chev":Wp(i,[[-52*-t,-48],[48*-t,0],[-52*-t,48]].map(([s,r])=>[s*1,r]));break;case"angry":case"focus":{let s=e==="angry";i.scale(t,1),i.beginPath(),i.moveTo(-92,s?8:6),i.lineTo(94,s?-78:-42),i.bezierCurveTo(108,s?30:34,60,s?84:58,0,s?80:54),i.bezierCurveTo(-50,s?78:52,-84,50,-92,s?8:6),i.fill();break}case"heart":{let s=1.05+.1*Math.sin(n*Math.PI*3);i.scale(s,s),i.fillStyle="#ff5a5f",i.shadowColor="#ff3040",i.beginPath(),i.moveTo(0,88),i.bezierCurveTo(-150,-10,-92,-128,0,-48),i.bezierCurveTo(92,-128,150,-10,0,88),i.fill(),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,.35)",gr(i,-46,-40,20,14);break}}}function Gp(i,e){i.save(),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,.75)",gr(i,26*e,-38*e,20*e,24*e),i.restore()}function Kv(i,e,t){switch(i.lineWidth=20,e){case"open":case"laugh":{let n=e==="laugh"?1.15+.22*Math.sin(t*Math.PI*8):1;i.beginPath(),i.moveTo(-62,-32),i.quadraticCurveTo(0,-22,62,-32),i.bezierCurveTo(66,24*n,36,60*n,0,60*n),i.bezierCurveTo(-36,60*n,-66,24*n,-62,-32),i.fill();break}case"smile":i.beginPath(),i.arc(0,-42,56,Math.PI*.15,Math.PI*.85),i.stroke();break;case"frown":i.beginPath(),i.arc(0,46,54,Math.PI*1.17,Math.PI*1.83),i.stroke();break;case"o":gr(i,0,0,24,30);break;case"gasp":gr(i,0,6,38,50+4*Math.sin(t*Math.PI*3));break;case"flat":Wp(i,[[-36,0],[36,0]]);break;case"hmm":i.beginPath(),i.moveTo(-48,20),i.bezierCurveTo(-20,-26,24,-14,50,4),i.stroke();break;case"sleep":gr(i,0,0,24+5*Math.sin(t*Math.PI/2),12+8*(1+Math.sin(t*Math.PI/2)));break}}function jv(i,e,t){i.save(),i.translate(512,315),i.scale(1,Math.max(.04,t));let n=470,s=230;i.lineWidth=18,i.strokeStyle="#eafcff",i.beginPath(),i.roundRect(-n/2,-s/2,n,s,46),i.stroke(),i.fillStyle="#eafcff",i.beginPath(),i.roundRect(n/2+16,-44,28,88,14),i.fill();let r=Math.floor(e%4/.8);i.shadowColor="#4dff3a";for(let o=0;o<4;o++)i.globalAlpha=o<r?1:o===r?.35+.35*Math.sin(e*8):.13,i.fillStyle="#6bea3b",i.beginPath(),i.roundRect(-n/2+26+o*106,-s/2+26,98,s-52,18),i.fill();i.globalAlpha=1,i.fillStyle="#fff",i.shadowColor="rgba(0,60,0,.6)",i.beginPath(),[[16,-84],[-50,14],[-6,14],[-18,84],[52,-20],[6,-20]].forEach(([o,a],l)=>l?i.lineTo(o,a):i.moveTo(o,a)),i.closePath(),i.fill(),i.restore()}var Qv=Math.PI*2,eh=()=>({y:0,x:0,rx:0,ry:0,rz:0,sq:0,t:[0,0,0],tp:[0,0,0],h:[0,0,0],hp:[0,0,0],lh:[-.56,.06,.1],rh:[.56,.06,.1],lhs:"t",rhs:"t",le:[-1,0,-.5],re:[1,0,-.5],lf:[-.23,.12,.07],rf:[.23,.12,.07],lfr:[0,-.2,0],rfr:[0,.2,0],lk:[-.2,.3,1],rk:[.2,.3,1],point:0}),ln=i=>e=>{let t=(e%4+4)%4,n=(o,a=0)=>Math.sin(Qv*(o*t/4+a)),s=o=>{let a=o*t/4%1;return 4*a*(1-a)},r=(o,a)=>{let l=Math.min(1,Math.max(0,(t-o)/(a-o)));return l*l*(3-2*l)};return Object.assign(eh(),i({t,S:n,hop:s,ease:r}))},ho=[{id:"happy",name:"Happy",face:{eyes:"arc",mouth:"open"},fx:["sparkL"],pose:ln(({S:i})=>({sq:.025*i(4),h:[.02*i(4),0,.09*i(2)],t:[0,0,.04*i(2)],hp:[0,.015*i(4,-.1),0],lh:[-.58-.04*i(2),.09+.05*i(4),.1],rh:[.58-.04*i(2),.09+.05*i(4),.1]}))},{id:"excited",name:"Excited",face:{eyes:"chev",mouth:"laugh"},fx:["sparkR","waves"],pose:ln(({S:i,hop:e})=>{let t=e(5),n=Math.min(1,t*1.6);return{y:.5*t,sq:.1*t-.1*Math.max(0,1-t*4),rz:.06*i(2.5*2/5*1),h:[-.06,0,-.1+.06*i(5)],t:[-.05,0,.03*i(5)],lh:[-.76,.66+.1*i(10),.46],rh:[.76,.66+.1*i(10,.5),.46],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12-.05*n,.1+.16*n],rf:[.28,.12+.05*n,.05-.1*n],lfr:[-.75*n,-.2,0],rfr:[.5*n,.25,0]}})},{id:"laughing",name:"Laughing",face:{eyes:"chev",mouth:"laugh"},fx:["sparkL","sparkR"],pose:ln(({S:i})=>({tp:[0,-.15+.02*i(12),-.05],t:[-.16+.05*i(12),0,.05*i(2)],rz:.05*i(2),sq:.02*i(12,.25),h:[-.16+.07*i(12,.1),0,.22+.06*i(2)],hp:[0,.02*i(12),0],lh:[-.5,-.02,.28],rh:[.1,.22+.03*i(12),.5],re:[1,-.2,.2],lf:[-.3,.2,.52],rf:[.32,.2+.04*Math.max(0,i(6)),.52],lfr:[-1.25,-.25,0],rfr:[-1.25,.25,0]}))},{id:"winking",name:"Winking",face:{eyes:"wink",mouth:"smile"},fx:["sparkPoint"],pose:ln(({S:i})=>({sq:.015*i(4),t:[0,.1,-.04],h:[.02,.08,-.1+.05*i(2)],rh:[.8,.42+.03*i(4),.45],re:[.6,-1,0],point:1,lh:[-.56,.08,.08]}))},{id:"cool",name:"Cool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:["star"],pose:ln(({S:i})=>({sq:.012*i(2),t:[-.06,0,.02*i(2)],h:[-.04+.05*i(4),.1*i(1),.06],lh:[.2,.3,.46],rh:[-.22,.36,.56],le:[-1,-1.1,.6],re:[1,-1.1,.7],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*i(4),.3,0]}))},{id:"thinking",name:"Thinking",face:{eyes:"round",mouth:"hmm",look:[26,-34]},fx:["question"],pose:ln(({S:i})=>({sq:.012*i(2),t:[.03,0,.03],h:[0,.1+.06*i(1),.16+.04*i(1,.2)],rh:[.12+.02*i(4),-.62,.6],rhs:"h",re:[.9,-.9,.2],lh:[.12,.22,.5],le:[-1,-.4,.3],rfr:[-.15-.15*i(4),.25,0]}))},{id:"curious",name:"Curious",face:{eyes:"round",mouth:"o",look:[10,-8]},fx:["sparkR"],pose:ln(({S:i})=>({tp:[0,-.04,-.28],t:[.62,0,.03*i(2)],h:[-.02+.03*i(2),.14*i(1),.17*i(1,.12)],hp:[0,-.02+.015*i(4),.02],lh:[-.24,.15,.55],rh:[.24,.15,.55],lhs:"r",rhs:"r",le:[-1,0,0],re:[1,0,0],lf:[-.4,.12,-.15],rf:[.4,.12,-.15],lfr:[0,-.5,0],rfr:[0,.5,0]}))},{id:"surprised",name:"Surprised",face:{eyes:"big",mouth:"gasp"},fx:["exclaim"],pose:ln(({S:i,hop:e})=>{let t=e(2)**3;return{y:.1*t,sq:.04*t,t:[-.08,0,0],h:[-.05,0,.02*i(16)],hp:[0,.03,0],lh:[-.47,-.52+.01*i(16),.72],rh:[.47,-.52+.01*i(16),.72],lhs:"h",rhs:"h",le:[-1,-.7,.3],re:[1,-.7,.3]}})},{id:"angry",name:"Angry",face:{eyes:"angry",mouth:"frown"},fx:["cloud"],pose:ln(({S:i})=>{let e=Math.max(0,i(4))**2;return{sq:-.02+.01*i(16),x:.008*i(24),t:[.1,0,.02*i(24)],h:[.12,.02*i(24),-.05*i(2)],hp:[0,-.04,.02],lh:[-.62,0+.04*i(4),.16],rh:[.62,0-.04*i(4),.16],le:[-1,.5,-.5],re:[1,.5,-.5],lf:[-.28,.12,.09],rf:[.28,.12+.16*e,.1],rfr:[-.3*e,.2,0]}})},{id:"sad",name:"Sad",face:{eyes:"closed",mouth:"frown"},fx:["tear"],pose:ln(({S:i})=>({tp:[0,-.16,-.12],t:[.16,0,0],sq:.012*i(2),h:[.2+.03*i(2),.04*i(1),.02],hp:[0,-.03,.02],lh:[-.12,.36,.56],rh:[.13,.33,.6],lhs:"r",rhs:"r",le:[-1,.2,.2],re:[1,.2,.2],lf:[-.17,.12,.42],rf:[.17,.12,.42],lfr:[0,-.1,0],rfr:[0,.1,0],lk:[0,1,.8],rk:[0,1,.8]}))},{id:"sleepy",name:"Sleepy",face:{eyes:"closed",mouth:"sleep"},fx:["zzz"],pose:ln(({S:i})=>({x:-.02,tp:[.62,.07+.012*i(1),-.1],t:[.25,0,1.28],sq:.018*i(1),h:[.02,0,.14+.02*i(1)],hp:[-.46,-.33+.02*i(1,-.1),.15],lh:[-.12,.14,.86],rh:[.8,.3,.36],lhs:"r",rhs:"r",le:[1,.2,.6],re:[0,.6,1],lf:[1.06,.16,.22],rf:[1.1,.16,-.16],lfr:[.5,1.3,0],rfr:[.5,1.5,0],lk:[0,0,1],rk:[0,1,0]}))},{id:"love",name:"In Love",face:{eyes:"heart",mouth:"smile"},fx:["hearts"],pose:ln(({S:i})=>({sq:.02*i(4),rz:.04*i(2),t:[0,0,.05*i(2)],h:[.03,.05*i(1),.12*i(2,.05)],lh:[-.38,-.56,.72],rh:[.38,-.56,.72],lhs:"h",rhs:"h",le:[-1,-.8,.2],re:[1,-.8,.2],rf:[.22,.12+.05*Math.max(0,i(2)),.05]}))},{id:"celebrating",name:"Celebrating",face:{eyes:"arc",mouth:"open"},props:["hat"],fx:["confetti"],pose:ln(({S:i,hop:e})=>{let t=e(4),n=i(2),s=Math.max(0,n),r=Math.max(0,-n);return{y:.26*t,sq:.06*t-.07*Math.max(0,1-t*4),rz:.1*n,ry:.25*i(1),t:[-.03,0,.06*n],h:[-.03,0,-.13*n],lh:[-.76,.56+.16*i(4),.44],rh:[.76,.56+.16*i(4,.5),.44],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12+.1*s,.07+.26*s],rf:[.25,.12+.1*r,.07+.26*r],lfr:[-.8*s,-.2,0],rfr:[-.8*r,.2,0]}})},{id:"working",name:"Coding",face:{eyes:"focus",mouth:"flat",look:[0,26]},props:["laptop"],fx:[],pose:ln(({S:i})=>({ry:-.5,tp:[0,-.15,-.16],t:[.14,0,0],sq:.008*i(2),h:[.08+.02*i(8),.18+.09*i(1),.03*i(2)],lh:[-.22,.2+.035*i(16),.66],rh:[.22,.2+.035*i(16,.5),.66],lhs:"r",rhs:"r",le:[-1,.2,0],re:[1,.2,0],lf:[-.42,.14,.3],rf:[.42,.14,.3],lfr:[-.3,-.6,0],rfr:[-.3,.6,0]}))},{id:"charging",name:"Charging",face:{eyes:"battery",mouth:"none"},props:["cable"],fx:["sparkR"],pose:ln(({S:i})=>({sq:.022*i(2),h:[.02*i(2),.04*i(1),.03*i(2,.1)],hp:[0,.015*i(2),0],lh:[-.56,.07+.02*i(2),.08],rh:[.56,.07+.02*i(2),.08]}))}],th=[{id:"wave",face:{eyes:"round",mouth:"smile"},fx:["sparkL"],pose:ln(({S:i,hop:e})=>({y:.05*e(4),sq:.03*i(4),rz:.04,t:[0,0,.1+.03*i(2)],h:[0,-.04,.1+.04*i(2)],rh:[.84+.2*i(6),.8-.1*i(6),.42],re:[1,-1.2,0],lh:[-.6,.1+.03*i(4),.12]}))},{id:"juggle",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:ln(({S:i})=>({sq:.025*i(8),t:[-.03,0,.04*i(4)],h:[-.05+.03*i(8),.07*i(2),.08*i(4)],lh:[-.66,.2+.1*i(8),.44],rh:[.66,.2+.1*i(8,.5),.44],le:[-1,-.6,-.3],re:[1,-.6,-.3],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*i(8),.3,0]}))},{id:"leap",face:{eyes:"arc",mouth:"laugh"},fx:[],pose:ln(({S:i})=>({sq:.05,h:[-.06,0,.04*i(4)],lh:[-.8,.62,.4],rh:[.8,.62,.4],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.28,.2,.28],rf:[.28,.14,-.12],lfr:[-.6,-.2,0],rfr:[.6,.2,0]}))},{id:"toss",face:{eyes:"round",mouth:"open"},fx:[],pose:i=>{let e=Math.min(1,i/.22),t=Math.min(1,Math.max(0,(i-.2)/.22)),n=t*t*(3-2*t);return Object.assign(eh(),{y:.1*Math.sin(Math.PI*t),sq:-.06*e*(1-t)+.05*t,ry:.2,t:[-.08*e+.2*n,.25*n-.1*e,.04],h:[.02,.1,.04],rh:[.7-.05*e+.15*n,.75*e-.3*n,.3+.35*n],re:[1,-1,0],lh:[-.62,.1+.2*n,.1]})}},{id:"present",face:{eyes:"round",mouth:"smile"},fx:["sparkR"],pose:ln(({S:i})=>({ry:.28,sq:.02*i(4),t:[0,.15,-.06],h:[-.04,.12,-.05+.04*i(2)],rh:[.84+.04*i(4),.46+.1*i(4),.4],re:[.8,-1,0],point:1,lh:[-.6,.14+.04*i(4),.14]}))}],Xp=ln(({S:i})=>({tp:[0,-.12+.02*i(4),0],ry:.3,t:[.04,.1,-.08+.05*i(2)],sq:.015*i(4),h:[0,.1,.06-.05*i(2)],lh:[-.84,.36+.14*i(2),.12],rh:[.84,.36-.14*i(2),.3],le:[-1,-.6,0],re:[1,-.6,0],lf:[-.42,.12,0],rf:[.42,.12,.06],lfr:[0,-.5,0],rfr:[0,.5,0],lk:[-.7,.3,.8],rk:[.7,.3,.8]}));th.push({id:"surf",face:{eyes:"round",mouth:"open"},fx:[],pose:Xp},{id:"surfcool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:Xp});th.push({...ho.find(i=>i.id==="celebrating"),id:"win",props:[],fx:["sparkL","sparkR"]});var ju={happy:["#1e7ccb","#5ae1ff",1],excited:["#7b3fe4","#d9a6ff",5],laughing:["#0d8a7b","#8dffd8",3],winking:["#9a3bb5","#ffb0f2",1.5],cool:["#34507a","#7fd4ff",.7],thinking:["#6a43b5","#b9a5ff",.6],curious:["#4c5fd6","#a9c4ff",1.2],surprised:["#c4412f","#ffc2a0",6],angry:["#b3161f","#ff7a5c",4],sad:["#3f6180","#9cc3dd",.25],sleepy:["#2a3590","#8c93ff",.2],love:["#b0305f","#ffa6cd",1.2],celebrating:["#ad2fb3","#ffc4f4",5],working:["#14634f","#5dffc0",.8],charging:["#2a8a35","#b6ff8a",2]};var eM={happy:["#d96c00","#ffd65c"],excited:["#e0312b","#ffb13d"],laughing:["#c9940a","#ffe98a"],winking:["#c93a4a","#ffb487"],cool:["#70412a","#ffb35c"],thinking:["#8f3d4f","#ffb48f"],curious:["#b8641a","#ffd48a"],surprised:["#d1263b","#ffc27a"],angry:["#a80f12","#ff6a3c"],sad:["#75564a","#dcae8c"],sleepy:["#57264a","#e08a6a"],love:["#bf2350","#ffa3a0"],celebrating:["#c22a78","#ffc46b"],working:["#6b3a12","#ffb03a"],charging:["#55851f","#e2ff8a"]},Zn={blue:{brand:"#00b6d6",skin:"#00b6d6",sheen:1,coat:.22,film:!0,sole:"#0a86b4",dark:"#141c2e",glow:"#0b3550",glowE:"#3fe3ff",shine:"#bff4ff",shineE:"#8fe9ff",frame:"#232c44",frame2:"#4a5878",screen:"#05222e",screenE:"#19b9e6",slate:"#5a6886",gold:"#ffab00",goldE:"#ff9500",hatA:"#1177c9",hatB:"#59c8ff",ink:"#8df5ff",mouth:"#8df5ff",halo:"#12d6ff",bounce:"#1d8fc4",rim:"#9feaff",shade:["#04062e","#040526"],rays:ju},orange:{brand:"#FF8303",skin:"#e87300",sheen:.2,coat:.1,film:!1,sole:"#a84a00",dark:"#26242a",glow:"#4a2006",glowE:"#ffa02e",shine:"#ffe9b0",shineE:"#ffc04d",frame:"#3a2f2a",frame2:"#6b5648",screen:"#2e1505",screenE:"#f08a19",slate:"#5c5a62",gold:"#ffb515",goldE:"#ff9500",hatA:"#e8391c",hatB:"#ff9a3c",ink:"#ffe68f",mouth:"#ffb84a",halo:"#ff9412",bounce:"#FF8303",rim:"#ffd9a0",shade:["#380306","#2a0206"],rays:Object.fromEntries(Object.entries(ju).map(([i,e])=>[i,[...eM[i],e[2]]]))}};var Sn=(i=0,e=0,t=0)=>new L(i,e,t),nh=i=>new L(i[0],i[1],i[2]),sh=(i,e,t)=>i+(e-i)*t,iM=(i,e,t)=>i.map((n,s)=>sh(n,e[s],t)),Qu=i=>1+2.2*(i-1)**3+1.2*(i-1)**2,sM=(i,e,t)=>new Vt().setFromEuler(new ei(i,e,t)),xr=2.6,pi={a:.98,b:.71,c:.76},_r={x:.755,y:.49,cy:-.02,n:3.2};function Da(i,e,t,n,s=72){let r=new nn(1,s,Math.round(s*.7)),o=r.attributes.position,a=r.attributes.normal,l=Sn();for(let c=0;c<o.count;c++){let h=o.getX(c),u=o.getY(c),d=o.getZ(c),f=(Math.abs(h/i)**n+Math.abs(u/e)**n+Math.abs(d/t)**n)**(-1/n);o.setXYZ(c,h*f,u*f,d*f);let g=(v,p)=>Math.sign(v)*Math.abs(v*f/p)**(n-1)/p;l.set(g(h,i),g(u,e),g(d,t)).normalize(),a.setXYZ(c,l.x,l.y,l.z)}return r}var fo=(i,e)=>pi.c*Math.max(0,1-Math.abs(i/pi.a)**xr-Math.abs(e/pi.b)**xr)**(1/xr);function Zp(i,e=1){let t=Math.cos(i),n=Math.sin(i),s=2/_r.n;return[Math.sign(t)*Math.abs(t)**s*_r.x*e,Math.sign(n)*Math.abs(n)**s*_r.y*e]}function rM(){let t=[],n=[],s=[],r=[],o=Sn();for(let l=0;l<=24;l++)for(let c=0;c<=128;c++){let[h,u]=Zp(c/128*Math.PI*2,l/24),d=u+_r.cy,f=fo(h,d);t.push(h,d,f+.012),n.push(h/(2*_r.x)+.5,u/(2*_r.y)+.5);let g=(v,p)=>Math.sign(v)*Math.abs(v/p)**(xr-1)/p;if(o.set(g(h,pi.a),g(d,pi.b),g(f,pi.c)).normalize(),s.push(o.x,o.y,o.z),l<24&&c<128){let v=l*129+c,p=v+128+1;r.push(v,p,v+1,p,p+1,v+1)}}let a=new Ct;return a.setAttribute("position",new ct(t,3)),a.setAttribute("normal",new ct(s,3)),a.setAttribute("uv",new ct(n,2)),a.setIndex(r),a}function po(i,e=48){return new us(i.map(([t,n])=>new Re(t,n)),e)}function ih(i,e,t=!1,n=64){return new On(new Pn(i.map(s=>Sn(...s)),t,"centripetal"),n,e,12,t)}function Yp(i,e){let t=new Ge;return i.forEach((n,s)=>{let r=new Se(new nn(e,16,12));if(r.position.set(...n),t.add(r),!s)return;let o=Sn(...i[s-1]),a=Sn(...n),l=new Se(new $t(e,e,o.distanceTo(a),16));l.position.copy(o).lerp(a,.5),l.quaternion.setFromUnitVectors(Sn(0,1,0),a.clone().sub(o).normalize()),t.add(l)}),t}var uo=(i,e)=>(i.traverse(t=>{t.isMesh&&(t.material=e,t.castShadow=!0)}),i),rh=class{constructor(e,t,n,s,r,o=7){this.L=s,this.n=o,this.bones=[];for(let v=0;v<o;v++){let p=new Yr;p.name=`${e}_${v}`,p.position.y=-s*v/(o-1),t.add(p),this.bones.push(p)}let a=[],l=26,c=r(0),h=r(1);for(let v=0;v<=8;v++){let p=v/8*Math.PI/2;a.push([Math.max(1e-4,c*Math.sin(p)),c*Math.cos(p)])}for(let v=1;v<=l;v++)a.push([r(v/l),-s*v/l]);for(let v=1;v<=8;v++){let p=v/8*Math.PI/2;a.push([Math.max(1e-4,h*Math.cos(p)),-s-h*Math.sin(p)])}let u=po(a.reverse(),28),d=u.attributes.position,f=[],g=[];for(let v=0;v<d.count;v++){let p=Math.min(o-1.0001,Math.max(0,-d.getY(v)/s*(o-1))),m=Math.floor(p),_=p-m,T=_*_*(3-2*_);f.push(m,m+1,0,0),g.push(1-T,T,0,0)}u.setAttribute("skinIndex",new ir(f,4)),u.setAttribute("skinWeight",new ct(g,4)),this.mesh=new Jo(u,n),this.mesh.name=e,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),t.updateMatrixWorld(!0),this.mesh.bind(new Ko(this.bones))}pose(e,t,n){let s=t.clone().sub(e),r=s.length(),o=s.clone().normalize(),a=n.clone().addScaledVector(o,-n.dot(o));a.lengthSq()<1e-6&&a.set(0,0,1),a.normalize();let l=Math.sqrt(Math.max(0,(this.L/2)**2-(r/2)**2))*.95+.02,c=e.clone().lerp(t,.5).addScaledVector(a,l*1.7),h=Sn(),u=Sn(0,-1,0),d=new Vt,f=new Vt;for(let g=0;g<this.n;g++){let v=g/(this.n-1),p=1-v;this.bones[g].position.set(0,0,0).addScaledVector(e,p*p).addScaledVector(c,2*v*p).addScaledVector(t,v*v),h.set(0,0,0).addScaledVector(c,2*p).addScaledVector(e,-2*p).addScaledVector(t,2*v).addScaledVector(c,-2*v).normalize(),f.setFromUnitVectors(u,h),d.premultiply(f),u.copy(h),this.bones[g].quaternion.copy(d)}return u.clone()}};function xs(){let i={skin:new yt({name:"skin",color:"#00b6d6",roughness:.4,clearcoat:.22,clearcoatRoughness:.35}),sole:new yt({name:"sole",color:"#0a86b4",roughness:.6}),dark:new yt({name:"dark",color:"#141c2e",roughness:.3,clearcoat:.8,clearcoatRoughness:.25}),glow:new Tt({name:"glow",color:"#0b3550",emissive:"#3fe3ff",emissiveIntensity:1.1}),gold:new yt({name:"gold",color:"#ffab00",roughness:.35,clearcoat:.5,emissive:"#ff9500",emissiveIntensity:.22}),red:new yt({color:"#ff2f45",roughness:.25,clearcoat:.8,emissive:"#ff1030",emissiveIntensity:.15}),blue:new yt({color:"#1496dd",roughness:.4,clearcoat:.4}),water:new yt({color:"#3fd0ff",roughness:.1,clearcoat:1,emissive:"#1aa9f0",emissiveIntensity:.3}),slate:new yt({color:"#5a6886",roughness:.45}),shine:new Tt({color:"#bff4ff",emissive:"#8fe9ff",emissiveIntensity:.6}),screen:new Tt({color:"#05222e",emissive:"#19b9e6",emissiveIntensity:.6}),frame:new Tt({color:"#232c44",roughness:.7}),white:new Tt({color:"#f4fbff",roughness:.5})},e=new Ge;e.name="Mascot";let t=new Ge;t.name="Rig",e.add(t);let n=(W,X,Z,b)=>{let y=new Se(X,Z);return y.castShadow=y.receiveShadow=!0,b&&(y.name=b),W.add(y),y},s=new Ge;s.name="Torso",t.add(s);let r=Da(.43,.46,.39,2.25,56);{let W=r.attributes.position;for(let b=0;b<W.count;b++){let y=1-.2*(W.getY(b)/.46);W.setX(b,W.getX(b)*y),W.setZ(b,W.getZ(b)*y)}r.computeVertexNormals();let X=r.attributes.normal,Z=r.parameters.widthSegments+1;for(let b=0;b*Z<X.count;b++){let y=b*Z,U=y+Z-1,de=Sn().fromBufferAttribute(X,y).add(Sn().fromBufferAttribute(X,U)).normalize();X.setXYZ(y,de.x,de.y,de.z),X.setXYZ(U,de.x,de.y,de.z)}}let o=n(s,r,i.skin,"Body");o.position.y=.29;let a=Sn(0,.64,0),l=Sn(.3,.47,.02),c=Sn(.2,.06,.02),h=.3,u=.6,d=new Ge;d.name="Head",t.add(d);let f=new Ge;f.name="Skull",f.position.y=u,d.add(f);let g=n(f,Da(pi.a,pi.b,pi.c,xr,96),i.skin,"Shell"),v=document.createElement("canvas");v.width=720,v.height=Math.round(720*650/1024);let p=v.getContext("2d",{willReadFrequently:!0}),m=new en(v);m.colorSpace=qt,m.generateMipmaps=!1,m.minFilter=Rn;let _=new yt({name:"face",color:"#020306",roughness:.3,specularIntensity:.45,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:1}),T=n(f,rM(),_,"Screen");T.castShadow=!1;let M=[];for(let W=0;W<160;W++){let[X,Z]=Zp(W/160*Math.PI*2),b=Z+_r.cy;M.push([X,b,fo(X,b)+.004])}n(f,ih(M,.052,!0,320),i.skin,"Rim");let A=[];for(let W of[-1,1]){let X=new Ge;X.name=W<0?"Ear_L":"Ear_R",X.position.set(W*(pi.a-.03),-.04,0),X.rotation.z=-W*Math.PI/2,f.add(X),n(X,po([[1e-4,-.06],[.3,-.06],[.335,-.02],[.335,.06],[.305,.105],[.25,.125],[1e-4,.125]]),i.dark);let Z=n(X,new ti(.185,.03,16,56),i.glow);Z.rotation.x=Math.PI/2,Z.position.y=.125,n(X,po([[1e-4,.155],[.09,.15],[.13,.12]].reverse()),i.dark);let b=new Ge;b.name=W<0?"Antenna_L":"Antenna_R";let y=W*.5;b.position.set(y,pi.b*(1-Math.abs(y/pi.a)**xr)**(1/xr)-.02,0),f.add(b),n(b,po([[1e-4,.09],[.045,.085],[.075,.04],[.1,-.02],[.1,-.06]].reverse()),i.dark),n(b,new $t(.024,.028,.2,14),i.dark).position.y=.14,n(b,new nn(.085,28,20),i.dark).position.y=.27,A.push({g:b,s:W,base:-W*.2,x:0,z:0,vx:0,vz:0})}let E={},x={},w={},D={};for(let W of["l","r"]){let X=W==="l"?-1:1,Z=W.toUpperCase();E[W+"a"]=new rh("Arm_"+Z,t,i.skin,.56,K=>sh(.15,.132,K)),E[W+"l"]=new rh("Leg_"+Z,t,i.skin,.34,K=>sh(.185,.155,K),5);let b=new Ge;b.name="Hand_"+Z,t.add(b),n(b,Da(.17,.17,.145,2.2,32),i.skin).position.y=-.05,D[W]=[];for(let K=0;K<3;K++){let fe=new Ge;fe.name=`Finger_${Z}${K}`,fe.position.set((K-1)*.082,-.125,0),fe.rotation.z=(K-1)*.16,n(fe,new ki(.068,.05,8,18),i.skin).position.y=-.015,b.add(fe),D[W].push(fe)}let y=n(b,new ki(.052,.08,8,18),i.skin,"Thumb_"+Z);y.position.set(-X*.145,-.03,.02),y.rotation.z=-X*.75,x[W]=b;let U=new Ge;U.name="Foot_"+Z,t.add(U),n(U,Da(.195,.125,.25,2.5,40),i.skin).position.z=.03,n(U,Da(.135,.02,.18,2.3,32),i.sole).position.set(0,-.116,.03),w[W]=U}let C,F={},G=(W,X,Z)=>{let b=new Ge;b.name="Prop_"+W,Z(b),b.visible=!1,X.add(b),F[W]={g:b,k:0}};G("glasses",f,W=>{let Z=["########################","########################",".##########..##########.",".##########..##########.","..########....########..","...######......######..."],b=new Set(["1,3","1,4","2,4","2,5","2,7","3,5","3,6","3,8","1,15","1,16","2,16","2,17","2,19","3,17","3,18","3,20"]),y=new Pt(.062*1.01,.062*1.01,.07),U=[i.frame,i.shine];Z.forEach((de,K)=>[...de].forEach((fe,ue)=>{if(fe!=="#")return;let N=(ue-11.5)*.062,k=.24-K*.062,ie=new Se(y,U[b.has(`${K},${ue}`)?1:0]);ie.castShadow=!0,ie.position.set(N,k,fo(N,k)+.06),ie.rotation.y=Math.atan2(fo(N-.02,k)-fo(N+.02,k),.04),W.add(ie)}))}),G("hat",f,W=>{let X=document.createElement("canvas");X.width=16,X.height=128;let Z=X.getContext("2d"),b=new en(X);b.colorSpace=qt,C=y=>{for(let U=0;U<5;U++)Z.fillStyle=U%2?y.hatB:y.hatA,Z.fillRect(0,U*25.6,16,26);b.needsUpdate=!0},C(Zn.blue),n(W,new ia(.27,.6,40,1,!0),new yt({map:b,roughness:.4,side:jt})).position.y=.3,n(W,new nn(.085,24,18),i.gold).position.y=.62,W.position.set(.16,pi.b-.05,.02),W.rotation.z=-.2}),G("laptop",t,W=>{n(W,new En(.96,.045,.56,4,.02),i.slate).position.set(0,.03,.78),n(W,new En(.86,.012,.28,2,.005),i.dark).position.set(0,.056,.74);let Z=new Ge;Z.position.set(0,.05,1.07),Z.rotation.x=.28,W.add(Z),n(Z,new En(.96,.54,.04,4,.02),i.slate).position.y=.27;let b=n(Z,new tn(.88,.46),i.screen);b.position.set(0,.27,-.022),b.rotation.y=Math.PI}),G("cable",t,W=>{n(W,ih([[.18,.42,-.36],[.42,.42,-.52],[.72,.3,-.42],[.82,.12,-.15],[.66,.045,.06],[.9,.045,.3],[1.5,.045,.2],[2.1,.045,-.5]],.042,!1,120),i.dark);let X=n(W,new $t(.09,.07,.16,24),i.dark);X.position.set(.18,.42,-.36),X.rotation.set(Math.PI/2,0,-.5)});let B=new Ge;B.name="FX",t.add(B);let I={},V=(W,X)=>{let Z=new Ge;Z.visible=!1,B.add(Z),I[W]={g:Z,k:0,...X(Z)}},oe=(W,X,Z,b)=>y=>{let U=[-.55,0,.55].map(de=>{let K=n(y,new ki(.04,.16,8,16),i.gold);K.receiveShadow=!1;let fe=b+de;return K.userData={ang:fe},K.rotation.z=fe-Math.PI/2,K});return y.position.set(W,X,Z),{tick(de){U.forEach((K,fe)=>{let ue=(de*1.5+fe*.12)%1,N=.16+.12*ue;K.position.set(Math.cos(K.userData.ang)*N,Math.sin(K.userData.ang)*N,0);let k=Math.sin(Math.PI*ue)**.6;K.scale.setScalar(.35+.65*k)})}}};V("sparkL",oe(-1.18,.42,.1,2.75)),V("sparkR",oe(1.02,.72,.1,.75)),V("sparkPoint",oe(1.12,-.42,.6,.5)),V("waves",W=>{let X=[0,1,2].map(Z=>{let b=.2+Z*.09,y=n(W,new ti(b,.018,10,30,1.5),i.white);return y.rotation.z=Math.PI-.75,y});return W.position.set(-1.12,.05,0),{tick(Z){X.forEach((b,y)=>b.scale.setScalar(.85+.2*Math.sin(Z*9-y*1.2)))}}});let J=[],he=(W,X)=>(J.push(X),W.add(X),X);V("question",W=>{let X=new Ge;X.add(new Se(ih([[-.14,.2,0],[-.1,.32,0],[.02,.37,0],[.14,.3,0],[.15,.18,0],[.04,.08,0],[0,-.04,0]],.05)));for(let[Z,b,y]of[[-.14,.2,.05],[0,-.04,.05],[0,-.17,.062]]){let U=new Se(new nn(y,20,16));U.position.set(Z,b,0),X.add(U)}return he(W,uo(X,i.gold)),W.position.set(.98,.82,.1),{tick(Z){X.position.y=.05*Math.sin(Z*2.5),X.userData.rz=-.15+.15*Math.sin(Z*1.8)}}}),V("exclaim",W=>{let X=new Ge;X.add(new Se(po([[1e-4,-.02],[.04,0],[.055,.06],[.1,.36],[.085,.42],[1e-4,.45]],28)));let Z=new Se(new nn(.065,20,16));return Z.position.y=-.13,X.add(Z),he(W,uo(X,i.gold)),W.position.set(1.02,.72,.1),{tick(b){let y=b*1.5%1;X.scale.setScalar(1+.2*Math.exp(-y*5)*Math.cos(y*20)),X.userData.rz=-.28+.06*Math.sin(b*20)*Math.exp(-y*4)}}}),V("star",W=>{let X=new Yn;X.moveTo(0,.26);for(let[y,U,de,K]of[[.04,.04,.2,0],[.04,-.04,0,-.26],[-.04,-.04,-.2,0],[-.04,.04,0,.26]])X.quadraticCurveTo(y,U,de,K);let Z=new Se(new Gi(X,{depth:.04,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:4})),b=new Ge;return Z.position.z=-.02,b.add(Z),he(W,uo(b,i.gold)),W.position.set(1.2,.55,.15),{tick(y){let U=y*.7%1;b.scale.setScalar(.25+.8*Math.sin(Math.PI*U)),b.userData.rz=U*1.5}}}),V("cloud",W=>{let X=[];for(let b=0;b<80;b++){let y=b/80*Math.PI*2,U=.2+.065*Math.abs(Math.sin(y*2.5));X.push([Math.cos(y)*U*1.15,Math.sin(y)*U,0])}let Z=new Ge;return Z.add(new Se(ih(X,.026,!0,160))),Z.add(Yp([[-.16,-.22,0],[-.24,-.32,0]],.026)),he(W,uo(Z,i.white)),W.position.set(1.02,.8,.1),{tick(b){Z.scale.setScalar(1+.1*Math.sin(b*7)),Z.position.x=.015*Math.sin(b*31)}}}),V("tear",W=>{let X=[0,1].map(Z=>{let b=n(W,po([[1e-4,-.075],[.04,-.068],[.066,-.035],[.07,0],[.045,.06],[.02,.11],[1e-4,.16]],24),i.water);return b.userData.i=Z,b});return{head:!0,tick(Z){X.forEach((b,y)=>{let U=(Z/2+y*.5)%1,de=y?-.37:.37,K=-.08-.42*U*U;b.position.set(de,K,fo(de,K)+.06-.02*U),b.scale.setScalar(U<.2?U/.2:Math.max(.001,1-Math.max(0,(U-.85)/.15)))})}}}),V("zzz",W=>{let X=[0,1,2].map(()=>he(W,uo(Yp([[-.1,.11,0],[.1,.11,0],[-.1,-.11,0],[.1,-.11,0]],.032),i.gold)));return W.position.set(.6,.5,.1),{tick(Z){X.forEach((b,y)=>{let U=(Z/4+y/3)%1;b.position.set(.55*U+.06*Math.sin(U*9),.95*U,0),b.scale.setScalar((.5+.75*U)*Math.min(1,U*6,(1-U)*5)),b.userData.rz=-.2+.2*Math.sin(U*8)})}}}),V("hearts",W=>{let X=new Yn;X.moveTo(0,-.2),X.bezierCurveTo(-.34,.04,-.2,.3,0,.12),X.bezierCurveTo(.2,.3,.34,.04,0,-.2);let Z=new Gi(X,{depth:.06,bevelEnabled:!0,bevelSize:.035,bevelThickness:.05,bevelSegments:6,curveSegments:20});Z.translate(0,0,-.03);let b=[0,1,2,3].map(()=>{let y=new Ge;return y.add(new Se(Z)),he(W,uo(y,i.red))});return{tick(y){b.forEach((U,de)=>{let K=(y/4+de/4)%1,fe=de%2?-1:1;U.position.set(fe*(1+.14*Math.sin(K*8+de)),.25+1*K,.15),U.scale.setScalar((.55+de%3*.2)*Math.min(1,K*6,(1-K)*5)),U.userData.rz=fe*-.25+.2*Math.sin(K*9)})}}}),V("confetti",W=>{let Z=["#ffab00","#ff3d71","#7c4dff","#2fd15b","#18c5f4","#ff7a1a"],b=new Fn(new ki(.026,.06,4,10),new Tt({roughness:.4}),70);b.frustumCulled=!1,W.add(b);let y=Array.from({length:70},(de,K)=>{let fe=ue=>{let N=Math.sin(K*127.1+ue*311.7)*43758.5;return N-Math.floor(N)};return b.setColorAt(K,new Ve(Z[K%Z.length])),[fe(1),fe(2),fe(3),fe(4)]}),U=new Lt;return{ground:!0,tick(de){y.forEach(([K,fe,ue,N],k)=>{let ie=(de/4*(1+k%2)+N)%1,P=K*6.283,Q=.8+1.1*fe;U.position.set(Math.cos(P)*Q+.1*Math.sin(de*3+k),3-3*ie,Math.sin(P)*Q*.8),U.rotation.set(de*3*(ue+.3)+k,de*2+k,de*4*fe),U.scale.setScalar(Math.min(1,ie*8,(1-ie)*8)),U.updateMatrix(),b.setMatrixAt(k,U.matrix)}),b.instanceMatrix.needsUpdate=!0}}}),B.traverse(W=>{W.castShadow=W.receiveShadow=!1});let j=["y","x","rx","ry","rz","sq","point"],me=["t","tp","h","hp","le","re","lf","rf","lfr","rfr","lk","rk"],ge=ho[0],He=ge.face,Ke=0,ce=null,Le=1,Oe=9,Ue=0,Ae=0,We=2,gt={x:0,y:0},De={x:0,y:0},Fe=0,Xe=null,pe="",Ee=new Vt;function be(W){t.position.set(W.x,W.y,0),t.rotation.set(W.rx,W.ry+Fe,W.rz);let X=W.sq+Ue;t.scale.set(1-X*.55,1+X,1-X*.55),s.position.set(W.tp[0],h+W.tp[1],W.tp[2]),s.rotation.set(...W.t),s.updateMatrix(),d.position.copy(a).applyMatrix4(s.matrix).add(nh(W.hp)),d.rotation.set(W.h[0]+De.y,W.h[1]+De.x,W.h[2]),d.updateMatrix()}let Ie=(W,X)=>{let Z=nh(W);return X==="t"&&Z.applyMatrix4(s.matrix),X==="h"&&Z.add(Sn(0,u,0)).applyMatrix4(d.matrix),Z};function Te(W){for(let X of["l","r"]){let Z=X==="l"?-1:1,b=Sn(l.x*Z,l.y,l.z).applyMatrix4(s.matrix),y=W[X+"hw"],de=E[X+"a"].pose(b,y,nh(W[X+"e"])).clone().negate(),K=y.clone().sub(b).setY(0).add(Sn(0,0,.6)).normalize(),fe=de.clone().cross(K);fe.lengthSq()<1e-4&&fe.set(1,0,0),fe.normalize();let ue=fe.clone().cross(de).normalize();x[X].quaternion.setFromRotationMatrix(new pt().makeBasis(fe,de,ue)),x[X].position.copy(y);let N=X==="r"?W.point:0;D[X].forEach((P,Q)=>P.scale.set(1,Q===0&&N?1+1.5*N:1-.3*N,1)),w[X].position.set(...W[X+"f"]),w[X].rotation.set(...W[X+"fr"],"YXZ"),w[X].updateMatrix();let k=Sn(c.x*Z,c.y,c.z).applyMatrix4(s.matrix),ie=Sn(0,.03,-.06).applyMatrix4(w[X].matrix);E[X+"l"].pose(k,ie,nh(W[X+"k"]))}}let je=(W,X)=>(W.lhw=Ie(W.lh,W.lhs),W.rhw=Ie(W.rh,W.rhs),W);function ke(W){let X={x:d.rotation.z*1,z:d.rotation.x*1,y:t.position.y};for(let Z of A){Z.px??=X.x,Z.pz??=X.z,Z.py??=X.y,Z.vx+=-(X.x-Z.px)*26-Z.x*160*W,Z.vz+=-(X.z-Z.pz)*26-Z.z*160*W-(X.y-Z.py)*8;let b=Math.exp(-6*W);Z.vx*=b,Z.vz*=b,Z.x=oo.clamp(Z.x+Z.vx*W,-.6,.6),Z.z=oo.clamp(Z.z+Z.vz*W,-.6,.6),Z.px=X.x,Z.pz=X.z,Z.py=X.y,Z.g.rotation.set(Z.z,0,Z.base+Z.x)}}let et={ink:new Ve,mouth:new Ve,halo:new Ve},at=[[i.skin.color,"skin"],[i.sole.color,"sole"],[i.dark.color,"dark"],[i.slate.color,"slate"],[i.gold.color,"gold"],[i.gold.emissive,"goldE"],[i.glow.color,"glow"],[i.glow.emissive,"glowE"],[i.frame.color,"frame"],[i.shine.color,"shine"],[i.shine.emissive,"shineE"],[i.screen.color,"screen"],[i.screen.emissive,"screenE"],[et.ink,"ink"],[et.mouth,"mouth"],[et.halo,"halo"]].map(([W,X])=>({c:W,key:X,from:new Ve,to:new Ve})),qe=1,H,bt=!1,st=W=>{for(let X of at)X.c.lerpColors(X.from,X.to,W)},nt={theme(W,X=!1){let Z=Zn[W];H=Z.brand,qe=X?1:0,C(Z),i.skin.specularIntensity=Z.sheen,i.skin.clearcoat=Z.coat,i.skin.toneMapped!==Z.film&&(i.skin.toneMapped=Z.film,i.skin.needsUpdate=!0);for(let b of at)b.from.copy(b.c),b.to.set(Z[b.key]);X&&st(1)},object:e,emotions:ho,pickables:[g,T,o],head:d,get emotion(){return ge.id},set(W,X=!1){let Z=ho.find(b=>b.id===W)??th.find(b=>b.id===W);Z&&(ce=X?null:Xe,Le=X?1:0,Oe=X?9:0,ge=Z,Ke=0,X?He=ge.face:Ae-=1.3)},talk(W){bt=W},still(){Ue=Ae=0},poke(){Ae+=Ae>0?2:3.2,We=.01},twirl(){nt.twirling||(nt.twirling=1e-4)},lookAt(W,X){gt.x=W,gt.y=X},update(W,X){if(W=Math.min(Math.max(W,0),.05),Ke+=W,Oe+=W,Le=Math.min(1,Le+W/.6),Ae+=-Ue*190*W,Ae*=Math.exp(-7*W),Ue=oo.clamp(Ue+Ae*W,-.22,.22),nt.twirling){nt.twirling=Math.min(1,nt.twirling+W/.9);let fe=nt.twirling;Fe=fe*fe*(3-2*fe)*Math.PI*2,fe>=1&&(nt.twirling=0,Fe=0)}qe<1&&(qe=Math.min(1,qe+W/.5),st(qe*qe*(3-2*qe)));let Z=ge.id==="sleepy"?0:1,b=1-Math.exp(-6*W);De.x+=(gt.x*.28*Z-De.x)*b,De.y+=(gt.y*.16*Z-De.y)*b;let y=ge.pose(Ke);if(ce&&Le<1){let fe=Qu(Le),ue={...y};for(let N of j)ue[N]=sh(ce[N],y[N],fe);for(let N of me)ue[N]=iM(ce[N],y[N],fe);be(ue),je(y);for(let N of["lhw","rhw"]){ue[N]=ce[N].clone().lerp(y[N],fe);let k=Math.sin(Math.PI*Le);ue[N].x+=(N==="lhw"?-1:1)*.16*k,ue[N].z+=.14*k}Te(ue),Xe=ue}else be(y),je(y),Te(y),Xe=y;ke(W);for(let[fe,ue]of[...Object.entries(F),...Object.entries(I)]){let N=(ge.props??[]).includes(fe)||(ge.fx??[]).includes(fe);ue.k=oo.clamp(ue.k+W*(N?Oe>.2?3.2:0:-7),0,1),ue.g.visible=ue.k>0,ue.g.scale.setScalar(Math.max(.001,N?Qu(ue.k):ue.k)),ue.tick&&ue.g.visible&&ue.tick(Ke)}if(B.position.copy(f.position).applyMatrix4(d.matrix),B.quaternion.identity(),I.tear.g.quaternion.copy(d.quaternion),I.confetti.g.position.copy(B.position).negate(),X){e.updateMatrixWorld(!0);for(let fe of J)fe.parent.getWorldQuaternion(Ee).invert(),fe.quaternion.copy(Ee).multiply(X.quaternion).multiply(sM(0,0,fe.userData.rz??0))}let U=1,de=1;if(Oe<.13?U=de=1-Oe/.13:(He!==ge.face&&(He=ge.face),Oe<.4&&(U=de=Qu((Oe-.13)/.27))),We-=W,We<0){let fe=-We/.16;fe>=1?We=1.8+Math.random()*3:["round","big","angry","focus","wink"].includes(He.eyes)&&(U*=Math.abs(1-2*fe))}let K=He.look??[0,0];Me({t:Ke,eye:U,mouth:de,gx:K[0]+De.x/.28*34,gy:K[1]+De.y/.16*24})},resetFace(){pe=""},async exportGLB(){let W=ge.id,X=[t,s,d,...A.map(ue=>ue.g),...Object.values(x),...Object.values(w),...D.r,...Object.values(E).flatMap(ue=>ue.bones)],Z=[],b=24,y=4*b;Ue=Ae=0,Fe=0,De.x=De.y=0,gt.x=gt.y=0,nt.twirling=0;for(let ue of ho){nt.set(ue.id,!0);let N=X.map(()=>({p:[],q:[],s:[]})),k=[];for(let P=0;P<y;P++)nt.update(1/b);for(let P=0;P<=y;P++)P&&nt.update(1/b),k.push(P/b),X.forEach((Q,te)=>{let _e=N[te];_e.p.push(...Q.position.toArray()),_e.q.push(...Q.quaternion.toArray()),_e.s.push(...Q.scale.toArray())});let ie=X.flatMap((P,Q)=>{let te=[new Bs(P.name+".quaternion",k,N[Q].q),new Hs(P.name+".position",k,N[Q].p)];return(P===t||D.r.includes(P))&&te.push(new Hs(P.name+".scale",k,N[Q].s)),te});Z.push(new ma(ue.name,4,ie))}nt.set("happy",!0),nt.update(.001);let U=[B,...Object.values(F).map(ue=>ue.g)],de=U.map(ue=>ue.visible);U.forEach(ue=>{ue.visible=!1});let K=i.skin.color.clone();i.skin.color.set(H);let fe=await new Qc().parseAsync(e,{binary:!0,onlyVisible:!0,animations:Z});return i.skin.color.copy(K),U.forEach((ue,N)=>{ue.visible=de[N]}),nt.set(W,!0),fe}};function Me(W){W.ink="#"+et.ink.getHexString(),W.mouthInk="#"+et.mouth.getHexString(),W.halo="#"+et.halo.getHexString();let X=bt?{...He,mouth:"open"}:He;bt&&(W.mouth*=.22+.5*Math.abs(Math.sin(W.t*11))+.28*Math.abs(Math.sin(W.t*6.3)));let Z=[W.ink,X.eyes,X.mouth,W.eye.toFixed(2),W.mouth.toFixed(2),W.gx.toFixed(0),W.gy.toFixed(0),/laugh|gasp|sleep/.test(He.mouth)||/heart|battery/.test(He.eyes)?W.t.toFixed(2):""].join();Z!==pe&&(pe=Z,Vp(p,X,W),m.needsUpdate=!0)}return nt.theme("blue",!0),Xe=je(Object.assign(eh())),nt}var oh=class extends vn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Pt;e.deleteAttribute("uv");let t=new Tt({side:In}),n=new Tt,s=new zs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Se(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Fn(e,n,6),a=new Lt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Se(e,mo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Se(e,mo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Se(e,mo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Se(e,mo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Se(e,mo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Se(e,mo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function mo(i){return new fa({color:0,emissive:16777215,emissiveIntensity:i})}var Wt=null,Na=null,ed=0,oM=700;function $p(){Wt=new Jc({antialias:!0,alpha:!0,canvas:document.createElement("canvas")}),Wt.setPixelRatio(1),Wt.setSize(2,2,!1),Wt.debug.checkShaderErrors=!1,Wt.toneMapping=ya,Wt.shadowMap.enabled=!0,Wt.shadowMap.type=hr;let i=new oh,e=new lo(Wt);Na=e.fromScene(i,.04).texture,i.dispose(),e.dispose(),Wt.setScissorTest(!0)}function Jp(i,e,t,n){Wt||$p(),i.environment??=Na;let s=Wt.domElement;(s.width<t||s.height<n)&&Wt.setSize(Math.max(s.width,t),Math.max(s.height,n),!1),Wt.setViewport(0,0,t,n),Wt.setScissor(0,0,t,n),Wt.setClearColor(0,0),Wt.clear(),Wt.render(i,e);let r=document.createElement("canvas");return r.width=t,r.height=n,r.getContext("2d").drawImage(s,0,s.height-n,t,n,0,0,t,n),r.toDataURL("image/png")}function Ni(i){Wt||$p(),ed++;let e=i.getContext("2d"),t=1,n=!1,s=!1,r=null,o={env:Na,setPixelRatio(a){t=a},setSize(a,l){let c=Math.round(a*t),h=Math.round(l*t);i.width!==c&&(i.width=c),i.height!==h&&(i.height=h)},render(a,l){if(r=[a,l],!n||s)return;let c=i.width,h=i.height,u=Wt.domElement;(u.width<c||u.height<h)&&Wt.setSize(Math.max(u.width,c),Math.max(u.height,h),!1),Wt.setViewport(0,0,c,h),Wt.setScissor(0,0,c,h),Wt.render(a,l),e.clearRect(0,0,c,h),e.drawImage(u,0,u.height-h,c,h,0,0,c,h)},softStart(a,l){let c=[];a.traverse(f=>{f.visible||(c.push(f),f.visible=!0)});let h=Wt.compileAsync(a,l);c.forEach(f=>{f.visible=!1});let u=()=>{s||n||(n=!0,clearTimeout(d),r&&o.render(...r))},d=setTimeout(u,oM);h.then(u,u)},get ready(){return n},dispose(){s||(s=!0,--ed||setTimeout(()=>{!ed&&Wt&&(Na.dispose(),Wt.dispose(),Wt=Na=null)},2e3))}};return o}var Kp=(i,e,t)=>Math.max(e,Math.min(t,i)),jp=34;function Qp(i){let e=new Ge,t=new Ge,n=new Ge,s=new Ge;e.add(t),t.add(n),n.add(s),i.object.position.y=-1.15,s.position.y=1.15,s.add(i.object);let r=0,o=0,a=0,l=0,c=0,h=0,u=1,d=null,f=null,g=!1,v=null,p={x:0,y:0},m=0,_=0,T=[];function M(E){o=Math.sqrt(2*jp*Math.max(.05,E)),g=!0,l+=7}let A={root:e,mascot:i,get airborne(){return g},hop(E=.45,x){if(g){d=[E,x];return}l-=5,f=x??null,setTimeout(()=>M(E),70)},jump(E="celebrating"){g||(i.set("leap"),l-=6,f=E,h=1e-4,u=Math.random()<.5?-1:1,setTimeout(()=>M(1.25),90))},enter(E="wave",x=6){r=x,o=0,g=!0,f=E,i.set("leap",!0)},say(E){c=Math.max(c,E/1e3)},hush(){c=0},mood(E){g?f=E:i.set(E)},face(E){_=E},look(E,x){v=E==null?null:{x:E,y:x}},pointer(E,x){p.x=E,p.y=x},poke(){i.poke(),l+=4},onLand(E){T.push(E)},update(E,x){if(g&&(o-=jp*E,r+=o*E,h&&(h=Math.min(1,h+E/.62)),r<=0&&o<0&&(r=0,g=!1,l-=Math.min(16,4+Math.abs(o)*.75),o=0,h=0,f&&(i.set(f),f=null),i.poke(),T.forEach(G=>G()),d))){let[G,B]=d;d=null,A.hop(G,B)}l+=-a*260*E,l*=Math.exp(-11*E),a=Kp(a+l*E,-.3,.3);let w=g?Kp(o/40,-.08,.12):0,D=a+w;t.position.y=r,n.scale.set(1-D*.5,1+D,1-D*.5);let C=h?h*h*(3-2*h):0;m+=(_-m)*(1-Math.exp(-6*E)),s.rotation.set(0,m+u*C*Math.PI*2,0),c=Math.max(0,c-E),i.talk(c>0);let F=v??p;i.lookAt(F.x,F.y),i.update(E,x)}};return A}var td=(i,e,t)=>Math.max(e,Math.min(t,i)),em=["laughing","love","surprised","winking"];function Ua(i){let s=Math.tan(11*Math.PI/180),r=Math.max((3.55- -.3)/(2*s),2.9/(2*s*i.aspect)),o=(3.55+-.3)/2;i.position.set(0,o+.6,r),i.lookAt(0,o,0),i.updateProjectionMatrix(),i.updateMatrixWorld()}function aM(i,{theme:e="orange",still:t=!1,onTap:n}={}){let s=Zn[e],r=Ni(i);r.setPixelRatio(Math.min(devicePixelRatio,2));let o=new vn;o.environment=r.env,o.environmentIntensity=.55;let a=new sn("#ffffff",2.1),l=new sn(s.rim,1.1);a.position.set(-1.6,7,4.4),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=8,a.shadow.normalBias=.03,a.shadow.bias=-4e-4,Object.assign(a.shadow.camera,{left:-3,right:3,top:4,bottom:-2,near:1,far:16}),l.position.set(3,4,-4),o.add(new Bn("#ffffff","#ffd2a8",.85),a,l);let c=new Se(new na(2.2,48),new da({color:"#5a3a24",opacity:.16}));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,o.add(c);let h=xs();h.theme(e,!0),h.object.traverse(B=>{B.isMesh&&(B.castShadow=!0)});let u=Qp(h);o.add(u.root);let d=new kt(22,1,.1,60);function f(){let B=i.clientWidth,I=i.clientHeight;!B||!I||(r.setSize(B,I,!1),d.aspect=B/I,Ua(d))}let g=B=>{let I=i.getBoundingClientRect();I.width&&u.pointer(td((B.clientX-(I.left+I.width/2))/600,-1,1),td((B.clientY-(I.top+I.height*.35))/500,-1,1))},v=new cr,p=new Re,m=0,_=B=>{let I=i.getBoundingClientRect();if(p.set((B.clientX-I.left)/I.width*2-1,1-(B.clientY-I.top)/I.height*2),v.setFromCamera(p,d),!v.intersectObjects(h.pickables,!0).length)return;let V=h.emotion;u.poke(),u.hop(.35,em[m++%em.length]),setTimeout(()=>{h.emotion!==V&&u.mood(V)},1600),n?.()};addEventListener("pointermove",g),i.addEventListener("click",_);let T=0,M=!1,A=0,E=!1,x=!0,w=B=>{u.update(B,d),o.updateMatrixWorld(!0)},D=B=>{let I=td((B-T)/1e3,0,.05);T=B,r.ready&&w(I),r.render(o,d),M&&(A=requestAnimationFrame(D))},C=()=>{let B=x&&!E&&!document.hidden&&!t;B!==M&&(M=B,cancelAnimationFrame(A),B&&(T=performance.now(),A=requestAnimationFrame(D)))},F=new ResizeObserver(()=>{f(),r.render(o,d)}),G=new IntersectionObserver(B=>{x=B[B.length-1].isIntersecting,C()});return f(),h.set("happy",!0),h.still(),w(0),r.render(o,d),r.softStart(o,d),F.observe(i),G.observe(i),document.addEventListener("visibilitychange",C),C(),{mood:B=>u.mood(B),say:B=>u.say(B),hush:()=>u.hush(),hop:(B,I)=>u.hop(B,I),jump:B=>u.jump(B),enter:B=>{if(t){u.mood(B??"wave");return}u.enter(B)},look:(B,I)=>u.look(B,I),face:B=>u.face(B),pause(B){E=B,C()},get ready(){return r.ready},get emotion(){return h.emotion},destroy(){x=!1,C(),F.disconnect(),G.disconnect(),document.removeEventListener("visibilitychange",C),removeEventListener("pointermove",g),i.removeEventListener("click",_),o.traverse(B=>{B.geometry?.dispose();for(let I of[B.material].flat())I?.dispose?.()}),r.dispose()}}}var nd={brightness:0,damaged:!1,pressed:!1,highlight:!1,legHighlight:null};function tm(i,e){let t=e.length;for(let s=0;s<t;s++){let r=s,o=Math.abs(i[s][s]);for(let c=s+1;c<t;c++){let h=Math.abs(i[c][s]);h>o&&(o=h,r=c)}if(!(o>1e-30))return null;r!==s&&([i[s],i[r]]=[i[r],i[s]],[e[s],e[r]]=[e[r],e[s]]);let a=i[s],l=a[s];for(let c=s+1;c<t;c++){let h=i[c][s]/l;if(h===0)continue;let u=i[c];for(let d=s;d<t;d++)u[d]-=h*a[d];e[c]-=h*e[s]}}let n=new Float64Array(t);for(let s=t-1;s>=0;s--){let r=e[s],o=i[s];for(let a=s+1;a<t;a++)r-=o[a]*n[a];n[s]=r/o[s]}for(let s=0;s<t;s++)if(!Number.isFinite(n[s]))return null;return n}var nm={red:{vf:1.9,n:2,Rs:10},yellow:{vf:2,n:2,Rs:10},green:{vf:2.1,n:2,Rs:10},blue:{vf:3,n:2.6,Rs:12},white:{vf:3,n:2.6,Rs:12}},Fa=Object.fromEntries(Object.keys(nm).map(i=>{let{vf:e,n:t,Rs:n}=nm[i],s=.02/(Math.exp((e-.02*n)/(t*.02585))-1);return[i,{Is:s,n:t,Rs:n}]}));function id(i){return i>5e-5?Math.min(1,Math.sqrt(i/.02)):0}function im(i,e,t,n){let s=t*Math.log(t/(Math.SQRT2*n));if(i>s&&Math.abs(i-e)>2*t){if(e>0){let r=1+(i-e)/t;return{v:r>0?e+t*Math.log(r):s,limited:!0}}return{v:t*Math.log(i/t),limited:!0}}return{v:i,limited:!1}}function sm(i,e,t){let s=i/t;if(s>40){let o=Math.exp(40);return{i:e*(o*(1+s-40)-1),g:e*o/t}}let r=Math.exp(s);return{i:e*(r-1),g:e*r/t}}function rm(i,e,t,n,s){let r=[];for(let o of i){if(s[o.id])continue;let a=e[o.id];if(a)if(o.kind==="led")n[o.id]=a.current>.05?(n[o.id]??0)+t:0,n[o.id]>=.1-1e-9&&(s[o.id]=!0,r.push({id:o.id,kind:"pop"}));else if(o.kind==="resistor"){let l=a.power>(o.ratingW??.25);n[o.id]=Math.max(0,(n[o.id]??0)+(l?t:-t)),n[o.id]>=.5-1e-9&&(s[o.id]=!0,r.push({id:o.id,kind:"burn"}))}else o.kind==="capacitor"&&o.polarized&&(a.voltage<-1||a.voltage>o.ratedVolts)&&(s[o.id]=!0,r.push({id:o.id,kind:"pop"}))}return r}var lm=1e-12,go=.001,ah=1e12,cm=1,lM=100,am=1e-6,lh=i=>i+"#j",hm=.25,um=.001,ch=1e-9,Oa=class{specs;index=new Map;nets=[];sources=[];_time=0;vj=new Map;h=ch;capVolts={};damaged={};heat={};constructor(e,t){this.specs=e.map(o=>({...o})),t&&(this._time=t.time,this.capVolts={...t.capVolts},this.damaged={...t.damaged},this.heat={...t.heat});let n=[],s=o=>{n.includes(o)||n.push(o)},r=this.specs.find(o=>o.kind==="battery");r&&r.kind==="battery"&&s(r.neg);for(let o of this.specs)for(let a of sd(o))s(a);for(let o of this.specs)o.kind==="led"&&s(lh(o.id));this.nets=n,n.slice(1).forEach((o,a)=>this.index.set(o,a));for(let o of this.specs)o.kind==="battery"&&o.internalOhms<=0&&this.sources.push(o.id)}get time(){return this._time}set(e,t){let n=this.specs.find(s=>s.id===e);if(!n)throw new Error(`circuit: no element "${e}"`);t.closed!==void 0&&n.kind==="switch"&&(n.closed=t.closed),t.ohms!==void 0&&n.kind==="resistor"&&(n.ohms=t.ohms)}getState(){return{time:this._time,capVolts:{...this.capVolts},damaged:{...this.damaged},heat:{...this.heat}}}solve(){this.h=ch;let{x:e,converged:t}=this.operatingPoint();return this.snapshot(e,t,[])}step(e){let t=Math.min(Math.max(e,0),hm),n=Math.max(1,Math.ceil(t/um-1e-9)),s=[],r=new Float64Array(0),o=!0,a={};for(let c=0;c<n;c++){this.h=t/n||ch;let h=this.operatingPoint();r=h.x,o&&=h.converged;let u=this.states(r);for(let d of this.specs)d.kind==="capacitor"&&(a[d.id]=u[d.id]);for(let d of this.specs)d.kind==="capacitor"&&!this.damaged[d.id]&&(this.capVolts[d.id]=u[d.id].voltage);s.push(...rm(this.specs,u,this.h,this.heat,this.damaged)),this._time+=t/n}this.h=ch;let l=this.snapshot(r,o,s);for(let[c,h]of Object.entries(a))l.elements[c].damaged||(l.elements[c]={...h,damaged:!1});return l}operatingPoint(){let e=new Map(this.vj),t=this.newton(0);if(t)return{x:t,converged:!0};this.vj=new Map(e);let n=null;for(let s=.001;s>=1e-11&&(n=this.newton(s),!!n);s/=10);if(n){let s=this.newton(0);if(s)return{x:s,converged:!0}}return this.vj=e,{x:new Float64Array(this.index.size+this.sources.length),converged:!1}}newton(e){let t=this.index.size,n=t+this.sources.length;if(!n)return new Float64Array(0);let s=null;for(let r=0;r<lM;r++){let o={G:Array.from({length:n},()=>new Float64Array(n)),rhs:new Float64Array(n)};for(let h=0;h<t;h++)o.G[h][h]+=lm+e;for(let h of this.specs)this.stamp(o,h);let a=tm(o.G,o.rhs);if(!a)return null;let l=!1;for(let h of this.specs){if(h.kind!=="led"||this.damaged[h.id])continue;let u=Fa[h.color],d=u.n*.02585,f=this.vj.get(h.id)??0,g=this.at(a,h.anode)-this.at(a,lh(h.id)),v=im(g,f,d,u.Is);(v.limited||Math.abs(v.v-f)>am)&&(l=!0),this.vj.set(h.id,v.v)}let c=s===null;if(s){for(let h=0;h<n;h++)if(Math.abs(a[h]-s[h])>am*(1+Math.abs(a[h]))){c=!0;break}}if(!l&&!c||!l&&!this.specs.some(h=>h.kind==="led"))return a;s=a}return null}at(e,t){let n=this.row(t);return n>=0?e[n]:0}row(e){return this.index.get(e)??-1}conductance(e,t,n,s){let r=this.row(t),o=this.row(n);r>=0&&(e.G[r][r]+=s),o>=0&&(e.G[o][o]+=s),r>=0&&o>=0&&(e.G[r][o]-=s,e.G[o][r]-=s)}current(e,t,n,s){let r=this.row(t),o=this.row(n);r>=0&&(e.rhs[r]-=s),o>=0&&(e.rhs[o]+=s)}stamp(e,t){if(this.damaged[t.id]){let[n,s]=sd(t);this.conductance(e,n,s,1/ah);return}switch(t.kind){case"capacitor":{let n=t.farads/this.h;this.conductance(e,t.pos,t.neg,n),this.current(e,t.neg,t.pos,n*(this.capVolts[t.id]??0));break}case"resistor":this.conductance(e,t.a,t.b,1/Math.max(t.ohms,go));break;case"wire":this.conductance(e,t.a,t.b,1/go);break;case"switch":this.conductance(e,t.a,t.b,1/(t.closed?go:ah));break;case"battery":{if(t.internalOhms>0)this.conductance(e,t.pos,t.neg,1/t.internalOhms),this.current(e,t.neg,t.pos,t.volts/t.internalOhms);else{let n=this.index.size+this.sources.indexOf(t.id),s=this.row(t.pos),r=this.row(t.neg);s>=0&&(e.G[s][n]+=1,e.G[n][s]+=1),r>=0&&(e.G[r][n]-=1,e.G[n][r]-=1),e.rhs[n]+=t.volts}break}case"led":{let n=Fa[t.color],s=n.n*.02585,r=lh(t.id),o=this.vj.get(t.id)??0,{i:a,g:l}=sm(o,n.Is,s);this.conductance(e,t.anode,r,l),this.current(e,t.anode,r,a-l*o),this.conductance(e,r,t.cathode,1/n.Rs);break}default:break}}snapshot(e,t,n){let s={};for(let a of this.nets)a.includes("#")||(s[a]=this.at(e,a));let r=this.states(e),o=!1;for(let a of this.specs)a.kind==="battery"&&r[a.id].current>cm&&(o=!0);return{time:this._time,voltages:s,elements:r,events:n,shortCircuit:o,converged:t}}states(e){let t=s=>this.at(e,s),n={};for(let s of this.specs){let r=0,o=0,a=!!this.damaged[s.id];if(a){let[c,h]=sd(s);o=t(c)-t(h),r=o/ah}else switch(s.kind){case"capacitor":o=t(s.pos)-t(s.neg),r=s.farads/this.h*(o-(this.capVolts[s.id]??0));break;case"resistor":o=t(s.a)-t(s.b),r=o/Math.max(s.ohms,go);break;case"wire":o=t(s.a)-t(s.b),r=o/go;break;case"switch":o=t(s.a)-t(s.b),r=o/(s.closed?go:ah);break;case"battery":o=t(s.pos)-t(s.neg),r=s.internalOhms>0?(s.volts-o)/s.internalOhms:-(e[this.index.size+this.sources.indexOf(s.id)]??0);break;case"led":o=t(s.anode)-t(s.cathode),r=(t(lh(s.id))-t(s.cathode))/Fa[s.color].Rs;break;default:break}let l={current:r,voltage:o,power:Math.abs(r*o),damaged:a};s.kind==="switch"&&(l.closed=s.closed),s.kind==="led"&&(l.brightness=a?0:id(r)),n[s.id]=l}return n}};function sd(i){switch(i.kind){case"battery":case"capacitor":return[i.pos,i.neg];case"led":return[i.anode,i.cathode];default:return[i.a,i.b]}}var yr={columns:30,rows:"abcdefghij",railHoles:25,pitch:2.54};var cM=[10,12,15,18,22,27,33,39,47,56,68,82],hM=[...[1,10,100,1e3,1e4].flatMap(i=>cM.map(e=>e*i)),1e6],rd=["black","brown","red","orange","yellow","green","blue","violet","grey","white"];function od(i){let e=Math.floor(Math.log10(i)+1e-9)-1,t=Math.round(i/10**e);return[rd[Math.floor(t/10)],rd[t%10],rd[e],"gold"]}var ys={};Nm(ys,{HIGHLIGHT:()=>hh,SHARED:()=>uh,canvasTexture:()=>_s,disposeTree:()=>hd,insulation:()=>Ba,markShared:()=>Ha,metalAluminium:()=>ad,metalSteel:()=>mi,metalTin:()=>bn,plasticBlack:()=>Vs,plasticBoard:()=>ld,rubber:()=>cd});var bn=new Tt({color:13949149,metalness:1,roughness:.3,name:"tin"}),mi=new Tt({color:12107462,metalness:1,roughness:.38,name:"steel"}),ad=new Tt({color:14672872,metalness:1,roughness:.25,name:"aluminium"}),ld=new yt({color:15987179,roughness:.62,clearcoat:.08,name:"board"}),Vs=new yt({color:1842207,roughness:.42,clearcoat:.25,clearcoatRoughness:.4,name:"black"}),cd=new Tt({color:2829102,roughness:.85,name:"rubber"}),hh=new Ve(2854143),fm=new Map,gM={red:15020589,black:2302758,yellow:16041008,green:2269274,blue:2781147,orange:15895070,white:15921903};function Ba(i){let e=fm.get(i);return e||(e=new yt({color:gM[i]??8947848,roughness:.45,clearcoat:.35,clearcoatRoughness:.35,name:`wire-${i}`}),e.userData.shared=!0,fm.set(i,e)),e}function _s(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"));let r=new en(s);return n&&(r.colorSpace=qt),r.anisotropy=8,r}function Ha(i){return i.userData.shared=!0,i}function hd(i,e=uh){let t=n=>!!n.userData?.shared;i.traverse(n=>{let s=n;s.geometry&&!(n instanceof Mn)&&!t(s.geometry)&&s.geometry.dispose();let r=s.material?Array.isArray(s.material)?s.material:[s.material]:[];for(let o of r)if(!(e.has(o)||t(o))){for(let a of Object.values(o))a instanceof An&&!t(a)&&a.dispose();o.dispose()}})}var uh=new Set([bn,mi,ad,ld,Vs,cd]);var jb=yr.pitch,ud={width:82.5,depth:54.5,height:8.5},pm=1.2,Qb={width:ud.width-2*pm,depth:ud.depth-2*pm};var si=6,za={side:2.5,height:14},xM=.8,mm=new Pt(.64,si+1,.64);mm.userData.shared=!0;var gm=new En(za.side,za.height,za.side,2,.35);gm.userData.shared=!0;function xm(i,e,t){let n=i.distanceTo(e),s=t+.2*n,r=new L(0,1,0),o=i.clone().lerp(e,.5).addScaledVector(r,s);return new Pn([i.clone(),i.clone().addScaledVector(r,s*.55),o,e.clone().addScaledVector(r,s*.55),e.clone()],!1,"centripetal")}function ka(i,e,t){let n=new Ge;n.name=`jumper-${i}`;let s=[0,1].map(()=>{let l=new Ge,c=new Se(mm,bn);c.position.y=-(si+1)/2+.5,l.add(c);let h=new Se(gm,Vs);return h.position.y=za.height/2+.05,l.add(h),n.add(l),l}),r=new Se(new Ct,Ba(i));n.add(r);let o={a:new L,b:new L},a=(l,c)=>{s[0].position.copy(l),s[1].position.copy(c),o.a.copy(l).setY(l.y-si),o.b.copy(c).setY(c.y-si);let h=new L(0,za.height-.5,0);r.geometry.dispose(),r.geometry=new On(xm(l.clone().add(h),c.clone().add(h),4),72,xM,10,!1)};return a(e,t),{group:n,legTips:o,setEnds:a,setState:()=>{},update:()=>{},dispose:()=>{r.geometry.dispose(),n.removeFromParent()}}}var _m=new Tt({color:13949149,metalness:.6,roughness:.3,emissive:hh,emissiveIntensity:.9,name:"leg-lit"});function vs(i){let e={...nd},t=i.body.map(s=>s.emissive.clone()),n=new Map;for(let s of Object.values(i.legs))for(let r of s)n.set(r,r.material);return{group:i.group,legTips:i.legTips,setState(s,r=!1){let o=e;if(e={...e,...s},e.highlight!==o.highlight&&i.body.forEach((a,l)=>{e.highlight?a.emissive.copy(hh).multiplyScalar(.16):a.emissive.copy(t[l])}),e.legHighlight!==o.legHighlight)for(let[a,l]of Object.entries(i.legs))for(let c of l)c.material=a===e.legHighlight?_m:n.get(c)??bn;i.onState?.(e,o,r)},update(s){i.onUpdate?.(s)},dispose(){i.onDispose?.();for(let[s,r]of n)s.material=r;hd(i.group,new Set([...uh,_m])),i.group.removeFromParent()}}}function ym(i,e){let t=new Jr,n=i[0].clone();for(let s=1;s<i.length-1;s++){let r=i[s],o=r.clone().sub(i[s-1]).normalize(),a=i[s+1].clone().sub(r).normalize(),l=r.clone().addScaledVector(o,-e),c=r.clone().addScaledVector(a,e);t.add(new or(n,l)),t.add(new hs(l,r.clone(),c)),n=c}return t.add(new or(n,i[i.length-1].clone())),t}var _M=null,yM=()=>_M??=Ha(_s(64,64,i=>{let e=i.createRadialGradient(32,32,2,32,32,32);e.addColorStop(0,"rgba(120,118,115,0.85)"),e.addColorStop(.5,"rgba(140,138,134,0.35)"),e.addColorStop(1,"rgba(150,148,144,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)})),vm=1.8;function xo(i,e,t=1){let n=new Ge;n.position.copy(e),i.add(n);let s=Array.from({length:14},(o,a)=>{let l=new Cn({map:yM(),transparent:!0,depthWrite:!1,opacity:0}),c=new Mn(l);return n.add(c),{s:c,m:l,delay:a*.05,v:new L((Math.random()-.5)*3,6+Math.random()*5,(Math.random()-.5)*3).multiplyScalar(t),spin:Math.random()}}),r=0;return{update(o){r+=o;for(let a of s){let l=r-a.delay;if(l<0)continue;let c=l/vm;a.s.position.copy(a.v).multiplyScalar(l*(1-.35*c)),a.s.scale.setScalar(t*(1.5+7*c)),a.m.opacity=Math.max(0,c<.12?c/.12:1-(c-.12)/.88)*.8,a.m.rotation=a.spin+l*.6}return r<vm+.7},dispose(){s.forEach(o=>o.m.dispose()),n.removeFromParent()}}}var vr=class{list=[];add(e){this.list.push(e)}update(e){this.list=this.list.filter(t=>{let n=t.update(e);return n||t.dispose(),n})}dispose(){this.list.forEach(e=>e.dispose()),this.list=[]}};var vM={red:13111324,yellow:15773184,green:959816,blue:1788120,white:15659770},dh={red:16726830,yellow:16765498,green:4587386,blue:5211903,white:16777215},Ga={anode:28,cathode:26},Yi=2.54,cn={r:2.9,h:1,flat:2.45},Zi={r:2.5,h:5.3},Mm=i=>{let e=new Pt(.5,i,.5);return e.translate(0,-i/2,0),e};function MM(){let i=new Yn,e=Math.acos(cn.flat/cn.r);i.absarc(0,0,cn.r,e,Math.PI*2-e,!1),i.lineTo(cn.flat,cn.r*Math.sin(e));let t=new Gi(i,{depth:cn.h,bevelEnabled:!0,bevelThickness:.12,bevelSize:.12,bevelSegments:3,curveSegments:48});return t.rotateX(-Math.PI/2),t.translate(0,.12,0),t}function EM(){let i=[new Re(.001,cn.h),new Re(Zi.r,cn.h)];i.push(new Re(Zi.r,cn.h+Zi.h));for(let e=1;e<=16;e++){let t=e/16*Math.PI/2;i.push(new Re(Zi.r*Math.cos(t)+.001,cn.h+Zi.h+Zi.r*Math.sin(t)))}return new us(i,48)}var SM=null,bM=()=>SM??=Ha(_s(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.25,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}));function Va(i){let e=new Ge;e.name=`led-${i}`;let t=new Ve(vM[i]),n=new yt({color:t,roughness:.12,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:i==="white"?.6:.9,emissive:new Ve(dh[i]),emissiveIntensity:0,depthWrite:!1,name:"epoxy"}),s=new Se(MM(),n);s.renderOrder=2,e.add(s);let r=new Se(EM(),n);r.renderOrder=2,e.add(r);let o=new Ge;e.add(o);let a=new Se(new Pt(.9,4.4,.45),mi);a.position.set(Yi/2-.35,cn.h+2,0),o.add(a);let l=new Se(new $t(.8,.5,.6,20,1,!0),mi);l.position.set(Yi/2-.55,cn.h+4.45,0),o.add(l);let c=new Se(new Pt(.5,4.2,.45),mi);c.position.set(-Yi/2+.3,cn.h+1.9,0),o.add(c);let h=new Se(new Pt(.32,.12,.32),new Tt({color:2763306,emissive:new Ve(dh[i]),emissiveIntensity:0}));h.position.set(Yi/2-.55,cn.h+4.55,0),o.add(h);let u=new Se(new On(new hs(new L(Yi/2-.55,cn.h+4.6,0),new L(0,cn.h+5.6,0),new L(-Yi/2+.3,cn.h+4,0)),16,.03,4),bn);o.add(u);let d=new Se(Mm(Ga.anode),bn);d.position.x=-Yi/2,e.add(d);let f=new Se(Mm(Ga.cathode),bn);f.position.x=Yi/2,e.add(f);let g={anode:new L(-Yi/2,-Ga.anode,0),cathode:new L(Yi/2,-Ga.cathode,0)},v=new Mn(new Cn({map:bM(),color:dh[i],transparent:!0,depthWrite:!1,blending:di,opacity:0}));v.position.y=cn.h+Zi.h+.6,e.add(v);let p=new Se(new On(new Pn([[.4,9,.6],[1.2,8.1,1.7],[1.9,7,1.4],[2.3,5.6,1],[2.5,4.6,.3]].map(E=>new L(E[0],E[1],E[2]))),24,.11,5),new Tt({color:1708556,roughness:.9}));p.visible=!1,e.add(p);let m=new Se(new nn(Zi.r+.03,32,10,0,Math.PI*2,0,Math.PI*.42),new Tt({color:1313800,roughness:.95,transparent:!0,opacity:.85}));m.position.y=cn.h+Zi.h,m.visible=!1,e.add(m);let _=new vr,T=0,M=0;return vs({group:e,legTips:g,legs:{anode:[d],cathode:[f]},body:[],onState(E,x,w){M=E.damaged?0:E.brightness,n.color.copy(t).multiplyScalar(E.damaged?.2:1),n.roughness=E.damaged?.6:.12,p.visible=E.damaged,m.visible=E.damaged,E.damaged&&!x.damaged&&!w&&_.add(xo(e,new L(0,cn.h+Zi.h+2,0),1)),n.emissive.set(E.highlight&&!M?2854143:dh[i]),E.highlight&&!M&&(n.emissiveIntensity=.15)},onUpdate(E){T+=E;let x=M*(1+.015*Math.sin(T*47));(x>0||n.emissiveIntensity>0)&&(n.emissiveIntensity=x>0?.15+x*.95:n.emissive.getHex()===2854143?.15:0,n.opacity=x>0?.9+.08*x:i==="white"?.6:.9,h.material.emissiveIntensity=x*6),v.material.opacity=Math.min(.85,x*.95),v.scale.setScalar(8+22*x),_.update(E)},onDispose(){_.dispose(),v.material.dispose()}})}var Wa=6.3;function TM(i){let e=Math.abs(i)/(Wa/2);return e>.94?1.2*Math.sqrt(Math.max(0,1-((e-.94)/.06)**2))*.9+.12:e>.62?1.2:e>.5?1+.2*(.5-.5*Math.cos(Math.PI*(e-.5)/.12)):1}function Em(i,e,t,n){let s=[];for(let o=0;o<=n;o++){let a=i+(e-i)*(o/n);s.push(new Re(Math.max(.001,TM(a)*t),a))}let r=new us(s,40);return r.rotateZ(-Math.PI/2),r}var wM={black:1776411,brown:8011031,red:13773346,orange:15759890,yellow:16109337,green:2398780,blue:2381769,violet:8077252,grey:9079434,white:15987696},Sm=new Map,RM=i=>{let e=Sm.get(i);return e||(e=i==="gold"?new yt({color:14198330,metalness:.85,roughness:.35,name:"band-gold"}):new yt({color:wM[i],roughness:.5,clearcoat:.3,name:`band-${i}`}),e.userData.shared=!0,Sm.set(i,e)),e},fh=9.4;function Xa(i,e=4){let t=Math.max(3,Math.min(8,e))*yr.pitch,n=t/2,s=new Ge;s.name=`resistor-${i}`;let r=new yt({color:14468506,roughness:.55,clearcoat:.25,clearcoatRoughness:.5,name:"resistor-body"}),o=new Se(Em(-Wa/2,Wa/2,1,80),r);s.add(o);let[a,l,c,h]=od(i),u=[[a,-2.15],[l,-1.3],[c,-.45],[h,2.15]].map(([M,A])=>{let E=new Se(Em(A-.3,A+.3,1.012,6),RM(M));return s.add(E),E}),d=u.map(M=>M.material),f=new yt({color:2759184,roughness:.95,name:"scorched"}),g=Math.min(.9,n-Wa/2-.15),v=M=>new Se(new On(ym([new L(M*(Wa/2-.4),0,0),new L(M*n,0,0),new L(M*n,-fh,0)],g),48,.3,8),bn),p=v(-1),m=v(1);s.add(p,m);let _={a:new L(-n,-fh,0),b:new L(n,-fh,0)},T=new vr;return vs({group:s,legTips:_,legs:{a:[p],b:[m]},body:[r],onState(M,A,E){r.color.set(M.damaged?3810326:14468506),r.roughness=M.damaged?.95:.55,r.clearcoat=M.damaged?0:.25,u.forEach((x,w)=>{x.material=M.damaged?f:d[w]}),M.damaged&&!A.damaged&&!E&&T.add(xo(s,new L(0,1.5,0),.8))},onUpdate:M=>T.update(M),onDispose(){T.dispose(),f.dispose()}})}var ph=yr.pitch,Ei={w:6,h:3.4,d:6},AM={black:2763310,red:14693935,blue:3107800,yellow:15909166},bm=.6;function dd(i="black"){let e=new Ge;e.name=`button-${i}`;let t=new L(ph,0,1.5*ph),n=new Se(new En(Ei.w,Ei.h,Ei.d,3,.35),Vs);n.position.set(t.x,Ei.h/2+.25,t.z),e.add(n);let s=new Se(new Pt(Ei.w+.1,.22,Ei.d+.1),mi);s.position.set(t.x,Ei.h+.36,t.z),e.add(s);for(let d of[-1,1]){let f=new Se(new Pt(.2,2.2,1.6),mi);f.position.set(t.x+d*(Ei.w/2+.1),Ei.h-.6,t.z),e.add(f)}let r=new yt({color:AM[i],roughness:.35,clearcoat:.5,clearcoatRoughness:.3,name:"button-cap"}),o=new Ge;o.position.set(t.x,Ei.h+.47,t.z),e.add(o);let a=new Se(new $t(1.75,1.75,1.3,40),r);a.position.y=.65,o.add(a);let l=new Se(new nn(1.75,40,10,0,Math.PI*2,0,Math.PI*.18),r);l.position.y=1.3-1.75*Math.cos(Math.PI*.18),o.add(l);let c={},h={},u=[["1",0,0],["2",0,3],["3",2,0],["4",2,3]];for(let[d,f,g]of u){let v=f*ph,p=g*ph,m=g===0?-1:1,_=t.z+m*(Ei.d/2-.2),T=.9,M=new Se(new Pt(.7,.3,Math.abs(p-_)+.3),bn);M.position.set(v,T,(p+_)/2),e.add(M);let A=new Se(new Pt(.7,T+si+.15,.3),bn);A.position.set(v,(T-si)/2,p),e.add(A),c[d]=[M,A],h[d]=new L(v,-si,p)}return vs({group:e,legTips:h,legs:c,body:[r],onState(d){o.position.y=Ei.h+.47-(d.pressed?bm:0)}})}var wm={w:26.5,h:48.5,d:17.5},Tm=12.7,CM=.75;function PM(){return _s(512,940,i=>{let n=i.createLinearGradient(0,0,0,940);n.addColorStop(0,"#24262c"),n.addColorStop(1,"#15161a"),i.fillStyle=n,i.fillRect(0,0,512,940),i.fillStyle="#ffc21a",i.fillRect(0,940*.62,512,940*.2),i.fillStyle="#ff8303",i.fillRect(0,940*.82,512,940*.025),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffffff",i.font="800 260px Poppins, Arial, sans-serif",i.fillText("9V",512/2,940*.36),i.fillStyle="#9ba1ad",i.font="600 44px Poppins, Arial, sans-serif",i.fillText("BATTERY",512/2,940*.53),i.fillStyle="#1b1c20",i.font="700 56px Poppins, Arial, sans-serif",i.fillText("StemGrid",512/2,940*.72),i.fillStyle="#6f7480",i.font="500 30px Poppins, Arial, sans-serif",i.fillText("6LR61 \xB7 9 V",512/2,940*.92)})}function fd(){let{w:i,h:e,d:t}=wm,n=new Ge;n.name="battery-9v";let s=new yt({color:1776672,roughness:.5,clearcoat:.4,name:"battery-case"}),r=new Se(new En(i,e,t,4,1.8),s);r.position.y=e/2,n.add(r);let o=PM(),a=new yt({map:o,roughness:.42,clearcoat:.5,clearcoatRoughness:.3,name:"battery-label"});for(let _ of[-1,1]){let T=new Se(new tn(i-3.4,e-4),a);T.position.set(0,e/2-.4,_*(t/2+.01)),T.rotation.y=_>0?0:Math.PI,n.add(T)}let l=new Se(new En(i-1.2,1.2,t-1.2,2,.5),mi);l.position.y=e+.2,n.add(l);let c=new Se(new $t(2.9,2.9,3,32),mi);c.position.set(-Tm/2,e+2.2,0),n.add(c);let h=new Se(new $t(4.6,4.6,3,6),mi);h.position.set(Tm/2,e+2.2,0),n.add(h);let u=new Se(new En(i-3,7,t-4,3,1.4),Vs);u.position.y=e+5.4,n.add(u);let d={pos:new Ge,neg:new Ge};n.add(d.pos,d.neg);let f={pos:new L,neg:new L},g={pos:new L(-3.5,e+8.9,0),neg:new L(3.5,e+8.9,0)},v=(_,T)=>{let M=d[_];M.children.slice().forEach(D=>{D.geometry.dispose(),M.remove(D)});let A=g[_],E=T.clone().setY(Math.max(T.y+10,A.y*.4)),x=new Pn([A,A.clone().add(new L(Math.sign(A.x)*4,7,0)),A.clone().lerp(E,.5).add(new L(0,10,0)),E,T.clone().add(new L(0,1.2,0))],!1,"centripetal");M.add(new Se(new On(x,96,CM,10,!1),Ba(_==="pos"?"red":"black")));let w=new Se(new $t(.42,.42,si+1.4,10),bn);w.position.copy(T).add(new L(0,1.2-(si+1.4)/2,0)),M.add(w),f[_].copy(T).setY(T.y-si)},p=(_,T)=>{v("pos",_),v("neg",T)};return p(new L(-14,0,34),new L(-8,0,40)),{...vs({group:n,legTips:f,legs:{},body:[s],onDispose(){for(let _ of Object.values(d))_.children.forEach(T=>T.geometry.dispose())}}),setLeadEnds:p}}var ot=(i=0,e=0,t=0)=>new L(i,e,t),_o=(i,e,t)=>Math.max(e,Math.min(t,i)),Rm=i=>i*i*(3-2*i),pd=i=>1-(1-i)**3,Am=i=>i*i*i,dt={x:62,z:32},md=3.4,gd=2.6,IM=2.6,Qt={battery:{at:ot(-dt.x,0,0),gap:[ot(-dt.x,0,-25),ot(-dt.x,0,25)],box:[24,62]},resistor:{at:ot(0,0,-dt.z),gap:[ot(-17,0,-dt.z),ot(17,0,-dt.z)],box:[46,18]},led:{at:ot(dt.x,0,0),gap:[ot(dt.x,0,-3.3),ot(dt.x,0,3.3)],box:[22,28]}},Ms={at:ot(0,0,dt.z),half:11},xd={wide:{battery:ot(136,0,-26),resistor:ot(136,0,2),led:ot(136,0,28),panel:[104,-48,64,96]},tall:{battery:ot(-46,0,64),resistor:ot(4,0,64),led:ot(48,0,64),panel:[-80,48,160,32]}},Ws={x0:-dt.x-46,x1:dt.x+34,z0:-dt.z-22,z1:dt.z+34},yo=["battery","resistor","led"],LM=[[ot(-dt.x,0,-25),ot(-dt.x,0,-dt.z),ot(-17,0,-dt.z)],[ot(17,0,-dt.z),ot(dt.x,0,-dt.z),ot(dt.x,0,-3.3)],[ot(dt.x,0,3.3),ot(dt.x,0,dt.z),ot(Ms.half,0,dt.z)],[ot(-Ms.half,0,dt.z),ot(-dt.x,0,dt.z),ot(-dt.x,0,25)]];function mh(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new en(n);return s.colorSpace=qt,s.anisotropy=8,s}var ri={x0:-120,x1:120,z0:-60,z1:56};function DM(){let e=(ri.x1-ri.x0)*8,t=(ri.z1-ri.z0)*8,n=r=>(r-ri.x0)*8,s=r=>(r-ri.z0)*8;return mh(e,t,r=>{let o=(a,l,c,h,u)=>{r.beginPath(),r.roundRect(a,l,c,h,u)};r.setLineDash([24,2.2*8]),r.lineWidth=1.1*8,r.strokeStyle="#94a0b4";for(let a of Object.values(Qt)){let[l,c]=a.box;o(n(a.at.x-l/2),s(a.at.z-c/2),l*8,c*8,32),r.stroke()}r.setLineDash([]),r.textAlign="center",r.textBaseline="middle",r.fillStyle="#5f6878",r.font="800 48px Poppins, Arial, sans-serif",r.fillText("BATTERY",n(-dt.x-32),s(0)),r.fillText("RESISTOR",n(0),s(-dt.z-15)),r.fillText("LED",n(dt.x+22),s(0)),r.fillText("SWITCH",n(0),s(dt.z+13)),r.font="800 64px Poppins, Arial, sans-serif",r.fillStyle="#e3262d",r.fillText("+",n(-dt.x-9),s(-24)),r.fillText("+",n(dt.x+9),s(-6)),r.fillStyle="#4b5361",r.fillText("\u2212",n(-dt.x-9),s(24)),r.fillText("\u2212",n(dt.x+9),s(6))})}var NM=()=>{let i=mh(64,64,e=>{e.fillStyle="#ffffff",e.fillRect(0,0,64,64),e.fillStyle="#dde2ea",e.beginPath(),e.arc(32,32,4.5,0,Math.PI*2),e.fill()});return i.wrapS=i.wrapT=nr,i.repeat.set(250,250),i},UM=(i,e)=>mh(i*8,e*8,t=>{t.fillStyle="#eef1f6",t.beginPath(),t.roundRect(0,0,i*8,e*8,72),t.fill(),t.fillStyle="#9ca5b4",t.font="800 40px Poppins, Arial, sans-serif",t.textAlign="left",t.textBaseline="top",t.fillText("PARTS",40,30)}),_d=class{constructor(e){this.pts=e,this.cum=[0];for(let t=1;t<e.length;t++)this.cum.push(this.cum[t-1]+e[t].distanceTo(e[t-1]))}get length(){return this.cum[this.cum.length-1]||0}at(e,t){let n=this.cum,s=n.length,r=n[s-1];e=(e%r+r)%r;let o=0,a=s-1;for(;a-o>1;){let l=o+a>>1;n[l]<=e?o=l:a=l}return t.lerpVectors(this.pts[o],this.pts[a],(e-n[o])/(n[a]-n[o]||1))}};function FM(i){let e=new Ge,t=new Ge;e.add(t);let n=8.2,s=46,r=i(mh(1024,256,(u,d,f)=>{u.fillStyle="#1d1e23",u.fillRect(0,0,d,f),u.fillStyle="#ffc21a",u.fillRect(0,0,d,f*.3),u.fillStyle="#ff8303",u.fillRect(0,f*.3,d,f*.025),u.fillStyle="#ffffff",u.font="800 96px Poppins, Arial, sans-serif",u.textAlign="center",u.textBaseline="middle";for(let g=0;g<4;g++)u.save(),u.translate(d*(g+.5)/4,f*.66),u.rotate(Math.PI/2),u.fillText("9V",0,0),u.restore()}));r.wrapS=nr;let o=i(new yt({map:r,roughness:.4,clearcoat:.6,clearcoatRoughness:.3})),a=new Se(i(new $t(n,n,s,48,1,!0)),o);t.add(a);let l=new Se(i(new $t(n,n,.8,48)),ys.metalSteel);l.position.y=s/2+.4,t.add(l);let c=new Se(i(new $t(3.4,3.6,3.2,32)),ys.metalSteel);c.position.y=s/2+2.4,t.add(c);let h=new Se(i(new $t(n-.4,n-.4,.8,48)),ys.metalSteel);return h.position.y=-s/2-.4,t.add(h),t.rotation.x=-Math.PI/2,{group:e,radius:n}}function OM(i,{theme:e="orange",still:t=!1,onEvent:n=()=>{}}={}){let s=Zn[e]??Zn.orange,r=Ni(i),o=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;r.setPixelRatio(Math.min(devicePixelRatio,2));let a=[],l=R=>(a.push(R),R),c=new vn;c.environment=r.env,c.environmentIntensity=.85;let h=new sn("#ffffff",1.6),u=new sn(s.rim,.5);h.position.set(-60,220,90),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.radius=6,h.shadow.normalBias=.5,h.shadow.bias=-5e-4,Object.assign(h.shadow.camera,{left:-140,right:140,top:130,bottom:-130,near:20,far:500}),u.position.set(90,120,-140),c.add(new Bn("#ffffff","#ffe8d2",.6),h,u);let d=R=>R.traverse(q=>{q.isMesh&&(q.castShadow=!0)}),f=new Se(l(new tn(2e3,2e3)),l(new Tt({map:l(NM()),roughness:.9})));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,c.add(f);let g=new Se(l(new tn(ri.x1-ri.x0,ri.z1-ri.z0)),l(new Tt({map:l(DM()),transparent:!0,roughness:.8,depthWrite:!1})));g.rotation.x=-Math.PI/2,g.position.set((ri.x0+ri.x1)/2,.03,(ri.z0+ri.z1)/2),g.receiveShadow=!0,c.add(g);let v={};for(let[R,q]of Object.entries(xd)){let[xe,ae,ye,Pe]=q.panel,ze=new Se(l(new tn(ye,Pe)),l(new Tt({map:l(UM(ye,Pe)),transparent:!0,roughness:.8,depthWrite:!1})));ze.rotation.x=-Math.PI/2,ze.position.set(xe+ye/2,.05,ae+Pe/2),ze.receiveShadow=!0,ze.visible=!1,c.add(ze),v[R]=ze}let p="wide",m=xd.wide,_=1,T=l(new Tt({color:"#2f3542",roughness:.5,emissive:"#ffb000",emissiveIntensity:0})),M=l(new $t(md/2,md/2,.6,24));for(let R of LM)for(let q=0;q<R.length;q++){let xe=new Se(M,T);if(xe.position.copy(R[q]).setY(.3),xe.receiveShadow=!0,c.add(xe),q===R.length-1)break;let ae=R[q],ye=R[q+1],Pe=ae.distanceTo(ye),ze=new Se(l(new Pt(Pe,.6,md)),T);ze.position.copy(ae).lerp(ye,.5).setY(.3),ze.rotation.y=-Math.atan2(ye.z-ae.z,ye.x-ae.x),ze.receiveShadow=!0,c.add(ze)}let A=l(new $t(3.1,3.1,.9,28)),E=[];for(let[R,q]of Object.entries(Qt))for(let xe of q.gap){let ae=new Se(A,l(new Tt({color:"#d4d8dd",metalness:1,roughness:.3,emissive:"#22c55e",emissiveIntensity:0})));ae.position.copy(xe).setY(.45),c.add(ae),E.push({m:ae,id:R,flash:0})}for(let R of Object.values(Qt)){let[q,xe]=R.box;R.glow=l(new zt({color:"#1c9bf0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));let ae=new Se(l(new tn(q+4,xe+4)),R.glow);ae.rotation.x=-Math.PI/2,ae.position.copy(R.at).setY(.08),c.add(ae),R.on=0,R.want=0,R.near=0}let x={closed:!1,angle:.95,glow:0,busy:!1},w=new Ge;w.position.copy(Ms.at),c.add(w);let D=new Se(l(new En(30,2.4,9,3,1)),l(new yt({color:"#ffffff",roughness:.45,clearcoat:.4})));D.position.y=1.2,w.add(D);let C=l(new En(3.2,7,4.2,2,.6)),F=new Se(C,ys.metalSteel);F.position.set(-Ms.half,5.5,0),w.add(F);let G=new Se(C,ys.metalSteel);G.position.set(Ms.half,5.5,0),w.add(G);let B=new Ge;B.position.set(-Ms.half,7.6,0),w.add(B);let I=new Se(l(new En(Ms.half*2+2,1.1,2.6,2,.4)),ys.metalAluminium);I.position.x=Ms.half,B.add(I);let V=l(new yt({color:"#e3262d",roughness:.35,clearcoat:.6,emissive:"#ff6a4a",emissiveIntensity:0})),oe=new Se(l(new ki(2.2,5,8,20)),V);oe.rotation.z=Math.PI/2,oe.position.set(Ms.half*2+4.5,0,0),B.add(oe);let J=new Se(l(new Pt(46,30,22)),l(new zt({visible:!1})));J.position.set(3,10,0),w.add(J),d(w);let he={},j=l(new nn(1,12,10)),me=l(new zt({visible:!1}));function ge(R,q,xe,ae,ye){let Pe=new Ge;Pe.add(q),c.add(Pe);let ze=new Se(j,me);ze.scale.setScalar(xe),ze.position.y=4,Pe.add(ze);let Ne={id:R,g:Pe,obj:q,grab:ze,placedTurn:ae,trayTurn:ye,state:"tray",pos:m[R].clone(),turn:ye,hover:0,pop:0,bob:Math.random()*6};return he[R]=Ne,Ne}let He=FM(l);He.group.position.y=He.radius,d(He.group),ge("battery",He.group,26,0,Math.PI/2);let ce=(()=>{let R=Xa(470,34/(2.54*gd));return R.group.scale.setScalar(gd),R.group.position.y=1.25*gd,d(R.group),R})();ge("resistor",ce.group,22,0,0);let Le=()=>{let R=Va("red");return R.group.scale.setScalar(IM),R.group.position.y=1.2,d(R.group),R.group.traverse(q=>{q.isMesh&&q.geometry?.parameters?.height>=20&&(q.scale.y=.06)}),R},Oe=Le();ge("led",Oe.group,20,-Math.PI/2,-Math.PI/2);let Ue=new zs("#ff3b2e",0,110,1.6);Ue.position.set(dt.x,26,0),c.add(Ue);let Ae=new Se(l(new lr(14,16.5,48)),l(new zt({color:"#1c9bf0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1})));Ae.rotation.x=-Math.PI/2,Ae.position.y=.12,c.add(Ae);let We=R=>{R.g.position.copy(R.pos),R.g.rotation.y=R.turn,R.g.scale.setScalar(1+.07*R.hover+.1*R.pop)};Object.values(he).forEach(We);let gt=new _d([ot(-dt.x,0,-25),ot(-dt.x,0,-dt.z),ot(dt.x,0,-dt.z),ot(dt.x,0,dt.z),ot(-dt.x,0,dt.z),ot(-dt.x,0,25),ot(-dt.x,0,-25)].map(R=>R.setY(1.6))),De=54,Fe=l(new zt({color:"#ffc21a",toneMapped:!1,transparent:!0})),Xe=new Fn(l(new nn(1.25,12,10)),Fe,De);Xe.frustumCulled=!1,Xe.visible=!1,c.add(Xe);let pe=new Lt,Ee=ot(),be=!1,Ie=null,Te=null,je=0,ke=!1,et=!1,at=!1,qe=R=>he[R].state==="in",H=()=>yo.every(qe);function bt(){let R=[{kind:"switch",id:"sw",a:"S1",b:"S2",closed:x.closed},{kind:"wire",id:"l1",a:"P",b:"RA"},{kind:"wire",id:"l2",a:"RB",b:"LA"},{kind:"wire",id:"l3",a:"LK",b:"S1"},{kind:"wire",id:"l4",a:"S2",b:"N"}];return qe("battery")&&R.push({kind:"battery",id:"bat",pos:"P",neg:"N",volts:9,internalOhms:1.8}),be?R.push({kind:"wire",id:"skip",a:"RA",b:"RB"}):qe("resistor")&&R.push({kind:"resistor",id:"r",a:"RA",b:"RB",ohms:470,ratingW:.25}),qe("led")&&R.push({kind:"led",id:"led",anode:"LA",cathode:"LK",color:"red"}),R}let st=R=>{Ie=new Oa(bt(),R),Te=Ie.solve()},nt=[],Me=(R,q,xe)=>{nt.push({t:0,dur:R,fn:q,done:xe})},W=(R,q)=>Me(R,()=>{},q);function X(R){let q=Qt[R.id],xe=R.pos.clone(),ae=q.at.clone().setY(10),ye=R.turn;R.state="fly",Me(.16,Pe=>{let ze=pd(Pe);R.pos.lerpVectors(xe,ae,ze),R.turn=ye+(R.placedTurn-ye)*ze},()=>Me(.12,Pe=>{R.pos.lerpVectors(ae,q.at,Am(Pe))},()=>{R.pos.copy(q.at),R.turn=R.placedTurn,R.state="in",R.pop=1,q.want=0,E.filter(Pe=>Pe.id===R.id).forEach(Pe=>{Pe.flash=1}),Ze(.7),st(Ie.getState()),n("placed",R.id),H()&&!at&&(at=!0,W(.4,()=>n("ready")))}))}function Z(R){let q=Qt[R.id],xe=R.pos.clone(),ae=q.at.clone().setY(10),ye=R.turn;R.state="fly",q.want=1,Me(.6,Pe=>{let ze=Rm(Pe);R.pos.lerpVectors(xe,ae,ze),R.pos.y+=22*Math.sin(Math.PI*Pe),R.turn=ye+(R.placedTurn-ye)*ze},()=>X(R))}function b(R){let q=R.pos.clone(),xe=m[R.id].clone(),ae=R.turn;R.state="fly",Me(.45,ye=>{let Pe=pd(ye);R.pos.lerpVectors(q,xe,Pe),R.pos.y+=12*Math.sin(Math.PI*ye),R.turn=ae+(R.trayTurn-ae)*Pe},()=>{R.state="tray"})}function y(R=!x.closed){if(!H()||x.busy||et)return;x.busy=!0;let q=x.angle,xe=R?0:.95;Me(.24,ae=>{x.angle=q+(xe-q)*(R?Am(ae):pd(ae))},()=>{x.angle=xe,x.closed=R,x.busy=!1,Ze(R?.9:.4),st(Ie.getState()),n("switch",R?"on":"off")})}let U=new cr,de=new Re,K=new ci(ot(0,1,0),0),fe=ot(),ue=R=>{let q=i.getBoundingClientRect();de.set((R.clientX-q.left)/q.width*2-1,1-(R.clientY-q.top)/q.height*2),U.setFromCamera(de,re)},N=(R=0)=>(K.constant=-R,U.ray.intersectPlane(K,fe)?fe:null),k={x:0,y:0},ie=null,P=null,Q=null,te=null;function _e(){for(let R of Object.values(he))if(R.state==="tray"&&U.intersectObject(R.grab).length)return{kind:"part",p:R};return H()&&!et&&U.intersectObject(J).length?{kind:"switch"}:null}let Ce=(R,q)=>{let xe=null,ae=1e9;for(let[ye,Pe]of Object.entries(Qt)){if(qe(ye))continue;let ze=Math.hypot((R-Pe.at.x)/(Pe.box[0]/2+10),(q-Pe.at.z)/(Pe.box[1]/2+10));ze<ae&&(ae=ze,xe=ye)}return xe&&ae<1?xe:null};function we(R){if(!t&&(ue(R),Q={x:R.clientX,y:R.clientY,moved:0},te=_e(),te?.kind==="part")){let q=te.p;q.state="drag",P={p:q,to:q.pos.clone().setY(14),over:null},Qt[q.id].want=1,i.setPointerCapture(R.pointerId),i.style.cursor="grabbing",n("grab",q.id)}}function Ye(R){let q=i.getBoundingClientRect();if(k.x=_o((R.clientX-q.left)/q.width*2-1,-1,1),k.y=_o((R.clientY-q.top)/q.height*2-1,-1,1),Q&&(Q.moved=Math.max(Q.moved,Math.hypot(R.clientX-Q.x,R.clientY-Q.y))),ue(R),P){let xe=N(8);if(!xe)return;let ae=_o(xe.x,-160,160),ye=_o(xe.z,-90,100),Pe=Ce(ae,ye),ze=Pe===P.p.id;P.to.set(ze?Qt[Pe].at.x:ae,ze?7:14,ze?Qt[Pe].at.z:ye),ze&&P.over!==Pe&&n("near",P.p.id),P.over=Pe,Qt[P.p.id].near=ze?1:0;return}R.pointerType!=="touch"&&(ie=t?null:_e(),i.style.cursor=ie?ie.kind==="part"?"grab":"pointer":"")}function le(R){let q=!Q||Q.moved<6;if(Q=null,P){let{p:ae,over:ye}=P;P=null,i.style.cursor="",Qt[ae.id].near=0,ye===ae.id?X(ae):q?Z(ae):(Qt[ae.id].want=0,b(ae),ye?n("wrong",ye):n("drop",ae.id));return}if(!q||!te)return;ue(R);let xe=_e();xe?.kind===te.kind&&(xe.kind==="switch"&&y(),te=null)}function z(){P||(ie=null,i.style.cursor="")}i.addEventListener("pointerdown",we),i.addEventListener("pointermove",Ye),i.addEventListener("pointerup",le),i.addEventListener("pointercancel",le),i.addEventListener("pointerleave",z);let re=new kt(24,1,1,4e3),$=ot(),ee=ot(),Be=ot(0,1,0),it=ot(),_t=ot(),Rt=ot(),Dt=null,hn=!1,un=()=>Object.values(he).some(R=>R.state!=="in");function Tn(){let R=[[Ws.x0,Ws.z0],[Ws.x1,Ws.z0],[Ws.x0,Ws.z1],[Ws.x1,Ws.z1]];if(un()){let[lt,Ut,Bt,It]=m.panel;R.push([lt,Ut],[lt+Bt,Ut],[lt,Ut+It],[lt+Bt,Ut+It])}let q=R.map(([lt,Ut])=>ot(lt,0,Ut)),xe=new Xn;q.forEach(lt=>xe.expandByPoint(lt));let ae=xe.getCenter(ot()).setY(0),ye=(hn?62:55)*Math.PI/180;ee.set(0,Math.sin(ye),Math.cos(ye));let Pe=Math.tan(re.fov*Math.PI/360)*.95,ze=Pe*re.aspect*.97,Ne=40,$e=5e3;for(let lt=0;lt<30;lt++){let Ut=(Ne+$e)/2;re.position.copy(ae).addScaledVector(ee,Ut),re.lookAt(ae),re.updateMatrixWorld(),q.every(It=>{$.copy(It).applyMatrix4(re.matrixWorldInverse);let rn=-$.z;return rn>0&&Math.abs($.x)/rn<=ze&&Math.abs($.y)/rn<=Pe})?$e=Ut:Ne=Ut}return{look:ae,pos:ae.clone().addScaledVector(ee,$e)}}let ne={pos:ot(),look:ot(),vp:ot(),vl:ot(),lean:ot(),vlean:ot(),dolly:0,shake:0,set:!1,focus:null,focusUntil:0},ve=(R,q,xe,ae,ye)=>{for(let Pe=0,ze=Math.ceil(ye/.008);Pe<ze;Pe++){let Ne=ye/ze;q.addScaledVector($.copy(xe).sub(R).multiplyScalar(ae*ae).addScaledVector(q,-2*ae),Ne),R.addScaledVector(q,Ne)}},Ze=(R=1)=>{o||(ne.shake=Math.max(ne.shake,R))},ht=(R,q)=>{ne.focus=R.clone(),ne.focusUntil=Nt+q};function ft(){let R=i.clientWidth,q=i.clientHeight;if(!R||!q)return;r.setSize(R,q,!1),re.aspect=R/q,hn=re.aspect<1.25;let xe=hn?"tall":"wide";if(xe!==p||!v[xe].visible){p=xe,m=xd[xe],v.wide.visible=xe==="wide",v.tall.visible=xe==="tall";for(let ae of Object.values(he))ae.state==="tray"&&ae.pos.copy(m[ae.id])}re.fov=hn?28:22,re.updateProjectionMatrix(),Dt=Tn(),ne.set||(ne.set=!0,ne.look.copy(Dt.look),ne.pos.copy(Dt.pos),o||ne.pos.sub(Dt.look).multiplyScalar(1.3).applyAxisAngle(Be,.3).add(Dt.look)),Qe(0)}function Qe(R){Rt.set(0,0,0);let q=0;if(P?(Rt.copy(P.p.pos).sub(Dt.look).multiplyScalar(.12),q=.06):ne.focus&&Nt<ne.focusUntil?(Rt.copy(ne.focus).sub(Dt.look).multiplyScalar(.3),q=.16):ie?.kind==="part"&&(Rt.copy(ie.p.pos).sub(Dt.look).multiplyScalar(.04),q=.02),Rt.y=0,o&&(Rt.multiplyScalar(.3),q*=.3),R>0&&(ve(ne.lean,ne.vlean,Rt,3,R),ne.dolly+=(q-ne.dolly)*(1-Math.exp(-3.5*R)),ve(ne.look,ne.vl,Dt.look,o?6:2.4,R),ve(ne.pos,ne.vp,Dt.pos,o?6:2.4,R)),_t.copy(ne.look).add(ne.lean),it.copy(ne.pos).sub(ne.look).multiplyScalar(1-ne.dolly),o||it.applyAxisAngle(Be,.018*Math.sin(Nt*.3)+k.x*.03),re.position.copy(_t).add(it),ne.shake>.001){let ae=ne.shake*.8;re.position.x+=ae*Math.sin(Nt*47),re.position.z+=ae*Math.sin(Nt*39+1),ne.shake*=Math.exp(-9*R)}re.lookAt(_t);let xe=it.length();re.near=xe/10,re.far=xe*4,re.updateProjectionMatrix(),re.updateMatrixWorld()}let Nt=0,gn=0,Qn=0;function Fi(R){Nt+=R;for(let Ne=nt.length-1;Ne>=0;Ne--){let $e=nt[Ne];$e.t+=R;let lt=Math.min(1,$e.t/$e.dur);$e.fn(lt),lt>=1&&(nt.splice(Ne,1),$e.done?.())}for(let Ne of Object.values(he)){Ne.state==="drag"&&(Ne.pos.lerp(P.to,1-Math.exp(-18*R)),Ne.turn+=((P.over===Ne.id?Ne.placedTurn:Ne.trayTurn)-Ne.turn)*(1-Math.exp(-10*R))),Ne.state==="tray"&&!o&&(Ne.pos.y=1.2*Math.max(0,Math.sin(Nt*2.6+Ne.bob))**2);let $e=ie?.kind==="part"&&ie.p===Ne||Ne.state==="drag"?1:0;Ne.hover+=($e-Ne.hover)*(1-Math.exp(-12*R)),Ne.pop=Math.max(0,Ne.pop-R*4),We(Ne)}let q=un();(q?1:0)!==Math.round(_)&&(_===0||_===1)&&(Dt=Tn()),_+=((q?1:0)-_)*(1-Math.exp(-4*R)),Math.abs(_-(q?1:0))<.01&&(_=q?1:0),v[p].material.opacity=_;let xe=P?null:yo.find(Ne=>he[Ne].state==="tray");Ae.material.opacity=xe?.55+.35*Math.sin(Nt*4):Math.max(0,Ae.material.opacity-R*3),xe&&(Ae.position.x=he[xe].pos.x,Ae.position.z=he[xe].pos.z,Ae.scale.setScalar(1+.08*Math.sin(Nt*4)));for(let Ne of yo)!P&&Qt[Ne].want<1&&(Qt[Ne].want=Ne===xe?.6:0);for(let Ne of Object.values(Qt))Ne.on+=(Ne.want-Ne.on)*(1-Math.exp(-8*R)),Ne.glow.opacity=Ne.on*(.1+.07*Math.sin(Nt*5)+.2*Ne.near);for(let Ne of E)Ne.flash=Math.max(0,Ne.flash-R*2.2),Ne.m.material.emissiveIntensity=Ne.flash*1.4;B.rotation.z=x.angle;let ae=at&&!x.closed&&!et;x.glow+=((ae?1:0)-x.glow)*(1-Math.exp(-6*R)),V.emissiveIntensity=x.glow*(.3+.35*Math.sin(Nt*6)),w.scale.setScalar(1+.05*(ie?.kind==="switch"?1:0)+.03*x.glow*Math.max(0,Math.sin(Nt*6))),Te=Ie.step(R);let ye=Te.elements.led,Pe=ye&&!ye.damaged?ye.brightness??0:0;je+=(Pe-je)*(1-Math.exp(-(Pe>je?7:12)*R)),Oe.setState({brightness:je,damaged:!!ye?.damaged}),Oe.update(R),Ue.intensity=je*3200,Te.events.some(Ne=>Ne.id==="led"&&Ne.kind==="pop")&&!et&&(et=!0,Ze(1.4),ht(Qt.led.at,2),n("pop")),!ke&&Pe>.3&&!be&&(ke=!0,Ze(.5),ht(Qt.led.at,1.6),n("lit"));let ze=ye&&!ye.damaged?ye.current:0;if(gn+=((ze>.002?1:0)-gn)*(1-Math.exp(-5*R)),T.emissiveIntensity=gn*.6,Xe.visible=gn>.02,Fe.opacity=gn,Xe.visible){Qn=(Qn+R*.06*_o(ze/.015,.3,3))%1;for(let Ne=0;Ne<De;Ne++)gt.at((Qn+Ne/De)*gt.length,Ee),pe.position.copy(Ee),pe.scale.setScalar(.85+.2*Math.sin(Nt*6+Ne)),pe.updateMatrix(),Xe.setMatrixAt(Ne,pe.matrix);Xe.instanceMatrix.needsUpdate=!0}Qe(R),c.updateMatrixWorld(!0)}let wi=0,Rs=!1,Ki=0,ji=!0,Qi=R=>{let q=_o((R-wi)/1e3,0,.05);wi=R,r.ready&&Fi(q),r.render(c,re),Rs&&(Ki=requestAnimationFrame(Qi))},S=()=>{let R=ji&&!document.hidden;R!==Rs&&(Rs=R,cancelAnimationFrame(Ki),R&&(wi=performance.now(),Ki=requestAnimationFrame(Qi)))},O=new ResizeObserver(()=>{ft(),r.render(c,re)}),se=new IntersectionObserver(R=>{ji=R[R.length-1].isIntersecting,S()});st(),ft(),Fi(0),r.render(c,re),r.softStart(c,re),O.observe(i),se.observe(i),document.addEventListener("visibilitychange",S),S();let Y=null;return{get stage(){return yo.find(R=>!qe(R))??(x.closed?"done":"switch")},get ready(){return r.ready},get reading(){let R=Te?.elements.led;return{ma:R?R.current*1e3:0,lit:je>.3,popped:et}},auto(){let R=yo.find(q=>he[q].state==="tray");R?Z(he[R]):H()&&!x.closed&&y(!0)},nudge(){let R=yo.find(q=>he[q].state==="tray");R&&(Qt[R].want=1,he[R].pop=1)},skip(){if(!ke||be||et||!x.closed)return;be=!0;let R=he.resistor,q=R.pos.clone();R.state="fly",Me(.6,ae=>{R.pos.copy(q).add(ot(-26*Rm(ae),46*Math.sin(Math.PI*ae*.8)+10*ae,-18*ae)),R.turn=ae*2.4},()=>{R.g.visible=!1});let xe=ka("yellow",Qt.resistor.gap[0].clone(),Qt.resistor.gap[1].clone());d(xe.group),c.add(xe.group),xe.group.position.y=40,Y=xe,W(.45,()=>Me(.28,ae=>{xe.group.position.y=40*(1-ae*ae)},()=>{xe.group.position.y=0,Ze(.5),st(Ie.getState())}))},fix(){if(!be)return;be=!1,et=!1,ke=!1,je=0;let R=Y;Y=null,Me(.3,ye=>{R.group.position.y=40*ye*ye},()=>R.dispose());let q=he.led,xe=Oe;Oe=Le(),q.g.remove(xe.group),xe.dispose(),q.g.add(Oe.group),q.obj=Oe.group,q.pos.y=60,Me(.4,ye=>{q.pos.y=60*(1-ye*ye)},()=>{q.pos.y=0,q.pop=1});let ae=he.resistor;ae.g.visible=!0,ae.turn=ae.placedTurn,ae.pos.copy(Qt.resistor.at).setY(60),ht(Qt.resistor.at.clone().lerp(Qt.led.at,.5),1.6),W(.3,()=>Me(.35,ye=>{ae.pos.y=60*(1-ye*ye)},()=>{ae.pos.y=0,ae.state="in",ae.pop=1,Ze(.6),st({...Ie.getState(),damaged:{},heat:{}}),ke=!0,n("fixed")}))},flow(){},destroy(){ji=!1,S(),O.disconnect(),se.disconnect(),document.removeEventListener("visibilitychange",S),i.removeEventListener("pointerdown",we),i.removeEventListener("pointermove",Ye),i.removeEventListener("pointerup",le),i.removeEventListener("pointercancel",le),i.removeEventListener("pointerleave",z),ce.dispose(),Oe.dispose(),Y?.dispose(),a.forEach(R=>R.dispose?.()),r.dispose()}}}var Cm={battery:{make:()=>fd(),yaw:.5,pitch:.32,zoom:1.02},led:{make:()=>Va("red"),yaw:.6,pitch:.22,zoom:1.08},resistor:{make:()=>Xa(470,4),yaw:.35,pitch:.5,zoom:.96},wire:{make:()=>ka("red",new L(-13,0,0),new L(13,0,0)),yaw:.3,pitch:.38,zoom:1},button:{make:()=>dd("black"),yaw:.5,pitch:.55,zoom:1.05}};function BM(i=320,e=Object.keys(Cm)){let t={};for(let n of e){let s=Cm[n];if(!s)continue;let r=s.make(),o=new vn;o.environmentIntensity=.95;let a=new sn("#ffffff",1.3);a.position.set(-1,2.2,1.6);let l=new Bn("#ffffff","#ffe2c4",.5);o.add(r.group,a,l),r.group.updateMatrixWorld(!0);let c=new Xn().setFromObject(r.group),h=c.getBoundingSphere(new ui),u=new kt(24,1,.1,5e3),d=h.radius/Math.sin(12*Math.PI/180)/s.zoom;u.position.set(Math.sin(s.yaw)*Math.cos(s.pitch),Math.sin(s.pitch),Math.cos(s.yaw)*Math.cos(s.pitch)).multiplyScalar(d).add(h.center),u.lookAt(h.center),u.near=d/20,u.far=d*4,u.updateProjectionMatrix(),t[n]=Jp(o,u,i,i),r.dispose()}return t}var HM=[[0,-1],[.5,-.9],[.84,-.5],[.92,0],[.86,.4],[.74,.78],[.46,.56],[.34,.92],[.02,1.5],[-.22,.98],[-.5,.56],[-.76,.22],[-.9,-.12],[-.84,-.5],[-.5,-.9]];function vo(i=88,e=12){let t=new Pn(HM.map(([u,d])=>new L(u,d,0)),!0,"centripetal").getPoints(i).slice(0,i),n=[],s=[],r=-.3,o=(u,d)=>{let f=Math.sin(d/e*Math.PI/2),g=Math.cos(d/e*Math.PI/2);for(let v of t)n.push(v.x*f,r+(v.y-r)*f,u*.5*g*(1-.35*Math.max(0,f*v.y)))};n.push(0,r,.5);for(let u=1;u<=e;u++)o(1,u);for(let u=e-1;u>=1;u--)o(-1,u);n.push(0,r,-.5);let a=e*2-1,l=n.length/3-1,c=(u,d)=>1+u*i+d%i;for(let u=0;u<i;u++){s.push(0,c(0,u),c(0,u+1),l,c(a-1,u+1),c(a-1,u));for(let d=0;d<a-1;d++)s.push(c(d,u),c(d+1,u),c(d+1,u+1),c(d,u),c(d+1,u+1),c(d,u+1))}let h=new Ct;return h.setAttribute("position",new ct(n,3)),h.setIndex(s),h.computeVertexNormals(),h.userData.rest=Float32Array.from(n),h}function Mo(i,e,t){let n=i.attributes.position.array,s=i.userData.rest;for(let r=0;r<n.length;r+=3){let o=s[r],a=s[r+1],l=Math.max(0,(a+.85)/2.35),c=l*l*t;n[r]=o*(1+.05*t*Math.sin(e*5+a*2.5))+c*(.3*Math.sin(e*4.2-a*2.6)+.12*Math.sin(e*9.1-a*5+o*3)),n[r+1]=a+c*(.16*Math.sin(e*6.3+o*4.5)+.08*Math.sin(e*11+o*7)),n[r+2]=s[r+2]+c*.1*Math.sin(e*5-a*3)}i.attributes.position.needsUpdate=!0,i.computeVertexNormals()}var qs=(i,e,t)=>Math.max(e,Math.min(t,i)),Ln=i=>i*i*(3-2*i),Xs=(i,e,t)=>i+(e-i)*t,$n=(i,e,t)=>qs((i-e)/(t-e),0,1),zM=i=>1+2.7*(i-1)**3+1.7*(i-1)**2,vt=(i=0,e=0,t=0)=>new L(i,e,t),Ot=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Es=["#ff2a4d","#ff7a00","#ffcc00","#22c55e","#0ea5ff","#4f46e5","#a43cf5"],Eo=10,$i=1.15,oi=vt(0,1,0),gh=(i,e)=>new yt({color:i,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e});function qa(i=1,e=.28){let t=new Yn;for(let n=0;n<8;n++){let s=n/8*Math.PI*2+Math.PI/2,r=n%2?i*e:i;t[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function yd(i=1,e=.46){let t=new Yn;for(let n=0;n<10;n++){let s=n/10*Math.PI*2+Math.PI/2,r=n%2?i*e:i;t[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function kM(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(90,58,36,1)"),t.addColorStop(.45,"rgba(90,58,36,.55)"),t.addColorStop(1,"rgba(90,58,36,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new en(i)}var vd=class extends qn{constructor(e){super(),this.r=e}getPoint(e,t=new L){let n=Math.PI*(1-e);return t.set(Math.cos(n)*this.r,Math.sin(n)*this.r,0)}};function Ya(i=260,e=8){let t=Es.length,n=i*t*e,s=new Float32Array(n*3),r=new Float32Array(n*3),o=new Float32Array(n*3),a=[],l=new Ve;for(let w=0;w<i;w++)for(let D=0;D<t;D++){l.set(Es[D]);for(let C=0;C<e;C++){let F=(w*t+D)*e+C;o.set([l.r,l.g,l.b],F*3)}}for(let w=0;w<i-1;w++)for(let D=0;D<t;D++)for(let C=0;C<e;C++){let F=(w*t+D)*e,G=((w+1)*t+D)*e,B=(C+1)%e;a.push(F+C,G+C,G+B,F+C,G+B,F+B)}let c=new Ct;c.setAttribute("position",new an(s,3).setUsage(qc)),c.setAttribute("normal",new an(r,3).setUsage(qc)),c.setAttribute("color",new an(o,3)),c.setIndex(a),c.setDrawRange(0,0);let h=new yt({vertexColors:!0,roughness:.3,clearcoat:.35,clearcoatRoughness:.25,specularIntensity:.4,emissive:"#ffffff",emissiveIntensity:.42,toneMapped:!1});h.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("vec3 totalEmissiveRadiance = emissive;","vec3 totalEmissiveRadiance = emissive * vColor.rgb;")};let u=new Se(c,h);u.frustumCulled=!1;let d=[],f=vt(),g=vt(),v=vt(),p=vt(),m=vt(),_=vt(),T=Array.from({length:e},(w,D)=>Math.cos(D/e*Math.PI*2)),M=T.map((w,D)=>Math.sin(D/e*Math.PI*2)),A=.12,E=.9,x=null;return{mesh:u,set(w,D){A=w,E=D},thick(w){A=w},clear(){d.length=0,x=null,c.setDrawRange(0,0)},lay(w,D,C,F,G){let B=d[0],I=he=>{let j=_.copy(D).normalize(),me=new L().subVectors(C,he).normalize().cross(j);me.lengthSq()<1e-4&&me.copy(x??vt(1,0,0)),me.normalize(),(x?me.dot(x)<0:me.y<0)&&me.negate(),x=me,d.unshift({p:he.clone(),side:me,t:F,w:A}),d.length>i&&(d.length=i)};if(!B){I(w);return}let V=B.p.distanceTo(w);if(V<G)return;let oe=Math.min(12,Math.floor(V/G)),J=B.p.clone();for(let he=1;he<=oe;he++)I(m.lerpVectors(J,w,he/oe))},update(w){for(;d.length&&w-d[d.length-1].t>E;)d.pop();let D=d.length;if(D<2){c.setDrawRange(0,0);return}for(let C=0;C<D;C++){let F=d[Math.max(0,C-1)].p,G=d[Math.min(D-1,C+1)].p;f.subVectors(F,G),f.lengthSq()<1e-8&&f.copy(oi),f.normalize(),v.crossVectors(d[C].side,f).normalize(),g.crossVectors(f,v).normalize();let B=(w-d[C].t)/E,I=d[C].w*Ln(qs(1-B,0,1))*Ln(Math.min(1,(C+1)/4)),V=I*.62;for(let oe=0;oe<Es.length;oe++){m.copy(d[C].p).addScaledVector(g,(3-oe)*I*1.04);for(let J=0;J<e;J++){p.copy(g).multiplyScalar(T[J]).addScaledVector(v,M[J]);let he=((C*Es.length+oe)*e+J)*3;s[he]=m.x+p.x*V,s[he+1]=m.y+p.y*V,s[he+2]=m.z+p.z*V,r[he]=p.x,r[he+1]=p.y,r[he+2]=p.z}}}c.attributes.position.needsUpdate=!0,c.attributes.normal.needsUpdate=!0,c.setDrawRange(0,(D-1)*Es.length*e*6)},get alive(){return d.length>1}}}function Ss(i,e,t,{colors:n,gravity:s=0,drag:r=0,face:o=!1}={}){let a=new Fn(i,e,t);a.frustumCulled=!1,a.count=t;let l=new Ve,c=new Lt,h=new Vt,u=new Vt,d=vt(0,0,1),f=Array.from({length:t},(m,_)=>(n&&a.setColorAt(_,l.set(n[_%n.length])),{on:!1,p:vt(),v:vt(),r:vt(),w:vt(),age:0,life:1,s:1}));n&&(a.instanceColor.needsUpdate=!0);let g=0,v=0,p=()=>{c.position.set(0,0,0),c.scale.setScalar(0),c.updateMatrix();for(let m=0;m<t;m++)a.setMatrixAt(m,c.matrix);a.instanceMatrix.needsUpdate=!0};return p(),{mesh:a,emit(m,_,{life:T=1,s:M=1,spin:A=4}={}){let E=f[g];g=(g+1)%t,E.on=!0,E.p.copy(m),E.v.copy(_),E.age=0,E.life=T,E.s=M,E.r.set(Ot(g*3.1)*6,Ot(g*5.7)*6,Ot(g*7.3)*6),E.w.set((Ot(g)-.5)*A*2,(Ot(g+9)-.5)*A*2,(Ot(g+19)-.5)*A*2)},update(m,_,T){v=0;for(let M=0;M<t;M++){let A=f[M];if(!A.on)continue;if(A.age+=m,A.age>=A.life){A.on=!1,c.scale.setScalar(0),c.updateMatrix(),a.setMatrixAt(M,c.matrix);continue}v++,A.v.y-=s*m,A.v.multiplyScalar(Math.exp(-r*m)),A.p.addScaledVector(A.v,m),A.r.addScaledVector(A.w,m);let E=A.age/A.life,x=A.s*Math.min(1,A.age*14)*(E>.7?1-Ln((E-.7)/.3):1);c.position.copy(A.p),c.scale.setScalar(Math.max(1e-4,x)),o?(u.setFromAxisAngle(d,A.r.z),c.quaternion.copy(_.quaternion).multiply(u)):c.rotation.set(A.r.x,A.r.y,A.r.z),c.updateMatrix(),a.setMatrixAt(M,c.matrix)}a.instanceMatrix.needsUpdate=!0},clear(){f.forEach(m=>{m.on=!1}),p(),v=0},get live(){return v}}}function GM(i,{theme:e="orange",onEvent:t}={}){let n=Zn[e],s=Ni(i);s.setPixelRatio(Math.min(devicePixelRatio,1.5));let r=new vn;r.environment=s.env,r.environmentIntensity=.55;let o=new sn("#ffffff",2.1),a=new sn(n.rim,1.1);o.position.set(-1.6,7,4.4),a.position.set(3,4,-4),r.add(new Bn("#ffffff","#ffd2a8",.85),o,a);let l=xs();l.theme(e,!0);let c=new Ge,h=new Ge,u=new Ge;c.add(h),h.add(u),u.position.y=-$i,u.add(l.object),r.add(c),c.visible=!1;let d=vo(40,6),f=["#ff4a10","#ff9d00","#ffe26a"].map(le=>gh(new Ve(le).multiplyScalar(.45),{emissive:le,emissiveIntensity:.65,clearcoat:0})),g=[-.24,.24].map(le=>{let z=new Ge;return z.position.set(le,.02,.04),[1,.66,.38].forEach((re,$)=>{let ee=new Se(d,f[$]);ee.scale.setScalar(re),ee.position.set(0,(1-re)*.9,.01*$),ee.rotation.z=Math.PI,z.add(ee)}),u.add(z),z}),v=Ya();r.add(v.mesh);let p=new yi(qa(1,.26)),m=Ss(p,new zt({toneMapped:!1,side:jt}),240,{colors:["#ffffff","#ffd23a",...Es,"#ffd23a"],drag:2.2,face:!0}),_=new Gi(yd(1,.48),{depth:.3,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3});_.center();let T=Ss(_,gh("#ffc21a",{emissive:"#ff9d00",emissiveIntensity:.25,metalness:.15}),40,{gravity:9,drag:1.2}),M=Ss(new Pt(1,.55,.06),new Tt({roughness:.45,side:jt,toneMapped:!1}),260,{colors:Es,gravity:7,drag:2.4}),A=Ss(new jr(1,3),new Tt({color:"#efe9e4",roughness:1}),40,{drag:3.5});[m,T,M,A].forEach(le=>r.add(le.mesh));let E=new Ge;r.add(E),E.visible=!1,Es.forEach((le,z)=>{let re=new Se(new ti(1+z*.07,.034,10,96),gh(le,{clearcoat:.6}));E.add(re)});let x=new Ge;r.add(x),x.visible=!1;let w=Es.map((le,z)=>{let re=new Se(new On(new vd(3.15-z*.2),96,.105,12),gh(le,{clearcoat:.7,clearcoatRoughness:.15}));return x.add(re),re}),D=w[0].geometry.index.count,C=new Se(new yi(yd(1,.62)),new zt({color:"#ffd84a",toneMapped:!1,transparent:!0,depthWrite:!1})),F=new Se(new yi(yd(.62,.6)),new zt({color:"#ffffff",toneMapped:!1,transparent:!0,depthWrite:!1}));F.position.z=.01,C.add(F),r.add(C),C.visible=!1;let G=new Se(p,new zt({color:"#ffc21a",toneMapped:!1,side:jt})),B=new Se(p,new zt({color:"#ffffff",toneMapped:!1,side:jt}));B.scale.setScalar(.55),B.position.z=.01,G.add(B),r.add(G),G.visible=!1;let I=new Se(new tn(1,1),new zt({map:kM(),transparent:!0,depthWrite:!1,opacity:0}));I.renderOrder=-1,r.add(I);let V=new kt(30,1,.1,400),oe=Eo/2/Math.tan(15*Math.PI/180),J=1,he=1,j=.01,me=5;function ge(){J=i.clientWidth,he=i.clientHeight,!(!J||!he)&&(s.setSize(J,he,!1),V.aspect=J/he,j=Eo/he,me=Eo/2*V.aspect,V.position.set(0,0,oe),V.lookAt(0,0,0),V.updateProjectionMatrix(),V.updateMatrixWorld())}let He=(le,z)=>vt((le-J/2)*j,(he/2-z)*j,0),Ke=new kt(22,1,.1,60);Ua(Ke);function ce(le){let z=hn=>{let un=vt(0,hn,0).project(Ke);return[le.left+(un.x+1)/2*le.width,le.top+(1-un.y)/2*le.height]},[re,$]=z(0),[,ee]=z($i*2),Be=($-ee)/($i*2)*j,it=He(re,$),_t=it.clone().addScaledVector(oi,$i*Be),Rt=vt(0,$i,0).sub(Ke.position).normalize(),Dt=_t.clone().sub(V.position).normalize();return{feet:it,mid:_t,s:Be,align:new Vt().setFromUnitVectors(Rt,Dt)}}let Le=new Vt,Oe=new pt,Ue=vt(),Ae=vt(),We=vt(),gt=vt(0,0,1);function De(le,z,re,$,ee){let Be=le.clone();Be.z*=.35,Be.lengthSq()<1e-6&&Be.copy(oi),Be.normalize(),Ae.copy(oi).lerp(Be,z).normalize(),We.subVectors(V.position,c.position).normalize(),We.addScaledVector(Ae,-We.dot(Ae)),We.lengthSq()<.001&&We.copy(gt),We.normalize(),gt.copy(We),Ue.crossVectors(Ae,We).normalize(),We.crossVectors(Ue,Ae),Le.setFromRotationMatrix(Oe.makeBasis(Ue,Ae,We)),$>=1?c.quaternion.copy(Le):c.quaternion.slerp(Le,1-Math.exp(-$*ee)),h.rotation.set(0,re,0)}let Fe=null,Xe=0,pe=0,Ee=0,be=0,Ie=0,Te=1,je=()=>V.aspect<.8?1.22:1.5,ke=(le,z)=>{Fe.fired.has(le)||(Fe.fired.add(le),z?.())},et=le=>t?.(le);function at(le,z,re){for(let $=0;$<(re?22:10);$++){let ee=re?22:10,Be=$/ee*Math.PI*2+Ot($)*.3,it=.5+Ot($+3)*.8;T.emit(le.clone().addScaledVector(oi,$i*z),vt(Math.cos(Be)*7.5*z,it*8.5*z,Math.sin(Be)*3.5*z),{life:1.2+Ot($)*.5,s:(.2+Ot($+7)*.13)*z,spin:7})}if(re)for(let $=0;$<200;$++){let ee=Ot($*1.7)*Math.PI*2,Be=3.5+Ot($*2.3)*8.5;M.emit(le.clone().addScaledVector(oi,$i*z*.8),vt(Math.cos(ee)*Be*.8*z,(7+Ot($*3.1)*9)*z,Math.sin(ee)*Be*.5*z),{life:1.8+Ot($)*1,s:(.11+Ot($*4.9)*.07)*z,spin:12})}for(let $=0;$<26;$++){let ee=Ot($*9.1)*Math.PI*2,Be=3+Ot($*4.4)*5;m.emit(le.clone().addScaledVector(oi,$i*z),vt(Math.cos(ee)*Be*z,Math.sin(ee)*Be*z,0),{life:.5+Ot($)*.4,s:(.08+Ot($*2)*.1)*z})}Fe.shock={t:0,at:le.clone(),s:z,big:re},Fe.pow={t:0,at:le.clone().addScaledVector(oi,$i*z).add(vt(0,0,-.9*z)),s:z*(re?1:.7)},pe=re?1:.7}function qe(le,z,re=2){for(let $=0;$<re;$++){let ee=Ot(Xe*91+$*13);m.emit(le.clone().add(vt((ee-.5)*.9*z,(Ot(ee*7)-.5)*.9*z,0)),vt((Ot(ee*3)-.5)*2*z,(Ot(ee*5)-.5)*2*z,0),{life:.45+ee*.4,s:(.06+Ot(ee*11)*.09)*z})}}let H=3.15,bt=.24,st=1.45;function nt(le){let{mid:z,s:re}=le,$=me,ee=Eo/2,Be=Math.min($*.62,6.2*re),it=Math.min(z.y+3.2,ee*.92),_t=z.clone().addScaledVector(oi,1*re),Rt=qs(V.aspect,.5,1),Dt=[vt(-$-4,-ee-2.5,3*Rt),vt(-$*.5,-ee*.15,4.5*Rt),vt(-$*.04,ee*.62,1),vt($*.6,ee*.32,-3.5),vt($*.62,-ee*.5,2.5*Rt),vt($*.04,-ee*.72,7.5*Rt),vt(-Be*1.25+z.x,it*.65,2*Rt)],hn=26,un=2;for(let ne=0;ne<=hn;ne++){let ve=ne/hn,Ze=-Math.PI/2+ve*un*Math.PI*2,ht=Be*(1-ve)**1.15;Dt.push(vt(z.x+Math.sin(Ze)*ht,Xs(it,_t.y,Ln(ve)),Math.cos(Ze)*ht*.85))}let Tn=new Pn(Dt,!1,"centripetal");return Tn.arcLengthDivisions=600,{path:Tn,hover:_t,helixAt:7/(Dt.length-1)}}let Me=.65,W=1.1,X=1.55,Z=.86;function b(le){let{mid:z,s:re}=le,$=me,ee=Eo/2,Be=Math.min($*.3,2.8*re),it=ee*.9,_t=(un,Tn,ne)=>vt(un*(oe-ne)/oe,Tn*(oe-ne)/oe,ne),Rt=[z.clone()],Dt=18;for(let un=1;un<=Dt;un++){let Tn=un/Dt,ne=Math.PI/2+Tn*1.25*Math.PI*2,ve=Be*Ln(Math.min(1,Tn*1.6));Rt.push(vt(z.x+Math.sin(ne)*ve,Xs(z.y,it,Tn**.8),Math.cos(ne)*ve*.85))}Rt.push(_t($*.5,ee*1.02,-4),_t($*.5,ee*.86,-40),_t($*.42,ee*.78,-160));let hn=new Pn(Rt,!1,"centripetal");return hn.arcLengthDivisions=800,{path:hn}}let y=vt(),U=vt(),de=vt(),K=new Vt;function fe(le){let z=Fe;z.t+=le;let re=z.t,$=z.spot.s;if(z.kind==="arrive"){if(re<H){let Be=re/H,it=1-(1-Be)**1.55;U.copy(c.position),c.position.copy(z.path.getPointAt(it)),y.subVectors(c.position,U).divideScalar(Math.max(le,.001)),Be<.02&&y.copy(z.path.getTangentAt(it));let _t=.82*(1-Ln($n(it,.9,1))),Rt=Ln($n(it,.2,.33))*Math.PI*2+Ln($n(it,.5,.6))*Math.PI*2*-1;De(y,_t,Rt,Be<.02?1:14,le),Ee=Xs(Ee,it>.95?.15:1,1-Math.exp(-10*le)),ke("whoosh",()=>et("whoosh")),it>.5&&ke("pass",()=>et("pass")),it>z.helixAt&&ke("spiral",()=>et("spiral")),l.emotion!=="leap"&&l.set("leap",!0),Te=Xs(je(),1,Ln($n(it,.84,1)))}else if(z.landed)c.position.copy(z.spot.mid),c.quaternion.slerp(z.spot.align,1-Math.exp(-16*le)),h.rotation.set(0,0,0),Ee=0,re-z.landT>st&&ke("done",()=>{c.visible=!1,z.cb.done?.()});else{ke("aim",()=>{let _t=z.where();_t&&(z.spot=ce(_t))});let Be=$n(re,H,H+bt),it=Xs(z.hover.y,z.spot.mid.y,Be*Be);c.position.set(z.spot.mid.x,it,z.spot.mid.z),De(oi,0,0,18,le),Te=1,Ee=Xs(Ee,0,1-Math.exp(-14*le)),y.set(0,-8*$,0),Be>=1&&(z.landed=!0,z.landT=re,Ie-=5.5,l.set("celebrating"),l.poke(),at(z.spot.feet,$,!0),et("land"),z.cb.land?.(),z.arch={t:0})}let ee=1-$n(c.position.distanceTo(z.spot.mid),.1*$,2.5*$);I.material.opacity=.17*(z.landed&&!c.visible?0:ee)}else if(re<W){c.position.copy(z.spot.mid),c.quaternion.copy(z.spot.align),h.rotation.set(0,0,0),y.set(0,0,0),re>=Me&&ke("swap",()=>{c.visible=!0,z.cb.swap?.()});let ee=Ln($n(re,Me+.05,W));be+=(-.2*ee-be)*(1-Math.exp(-18*le)),Ie=0,Ee=re>Me+.18?.25+.2*Math.sin(re*60)*Math.sin(re*23)+.2*ee:0,re>Me+.18&&ke("ignite",()=>et("ignite")),c.position.x+=(Ot(re*300)-.5)*.05*$*ee,c.position.y+=(Ot(re*410)-.5)*.03*$*ee,I.material.opacity=c.visible?.17:0}else{ke("launch",()=>{be=-.2,Ie=9,l.set("leap"),et("launch"),at(z.spot.feet,$,!1);for(let it=0;it<18;it++){let _t=it/18*Math.PI*2;A.emit(z.spot.feet.clone().add(vt(Math.cos(_t)*.3*$,.1*$,Math.sin(_t)*.2*$)),vt(Math.cos(_t)*5.5*$,(.4+Ot(it)*.9)*$,Math.sin(_t)*2.5*$),{life:.75+Ot(it)*.3,s:(.24+Ot(it*3)*.16)*$,spin:1})}});let ee=qs((re-W)/X,0,1),Be=ee**1.75;Te=Xs(1,je(),Ln($n(ee,0,.3))),U.copy(c.position),c.position.copy(z.path.getPointAt(Be)),y.subVectors(c.position,U).divideScalar(Math.max(le,.001)),y.lengthSq()<1e-6&&y.copy(oi),De(y,.85*Ln($n(ee,0,.12)),Ln($n(Be,.55,.75))*Math.PI*2,12,le),Ee=Xs(Ee,1.25,1-Math.exp(-12*le)),I.material.opacity=.17*(1-$n(c.position.y-z.spot.mid.y,0,1.2*$)),ee>=Z&&ke("gone",()=>z.cb.gone?.()),ee>=1&&ke("twinkle",()=>{c.visible=!1,z.twinkle={t:0,at:c.position.clone()},et("twinkle")})}if(c.visible&&Ee>.5){let ee=$*Te;de.set(0,-$i*.78,0).applyQuaternion(K.copy(c.quaternion)).multiplyScalar(ee).add(c.position),v.thick(.135*ee),v.lay(de,y.lengthSq()>1e-6?y:oi,V.position,Xe,.16*ee),qe(de,ee,2)}}function ue(le){Fe&&c.scale.setScalar(Fe.spot.s*Te),Ie+=-be*230*le,Ie*=Math.exp(-10*le),be=qs(be+Ie*le,-.32,.32),u.scale.set(1-be*.5,1+be,1-be*.5),Mo(d,Xe*1.8,.9),g.forEach((re,$)=>{let ee=Ee*(.95+.12*Math.sin(Xe*37+$*2)+.06*Math.sin(Xe*71+$));re.visible=ee>.02,re.scale.set(.2*Math.min(1,Ee*2+.3),.42*ee,.2*Math.min(1,Ee*2+.3))}),l.lookAt(0,0),l.update(le,V),v.update(Xe),[m,T,M,A].forEach(re=>re.update(le,V,Xe));let z=Fe;if(z?.shock){let re=z.shock,$=re.big,ee=re.t/.6;if(re.t+=le,E.visible=ee<1,E.visible){let Be=re.s*($?1:.65)*(.45+1.15*(1-(1-ee)**3));E.position.copy(re.at).addScaledVector(oi,.05*re.s),E.rotation.set(Math.PI/2-.42,0,0),E.scale.set(Be,Be,Be*(1-ee*.85)),E.children.forEach((it,_t)=>{it.visible=ee<.92-_t*.04})}}if(z?.pow){let re=z.pow,$=re.t/.42;re.t+=le,C.visible=$<1,C.visible&&(C.position.copy(re.at),C.quaternion.copy(V.quaternion),C.rotateZ($*.6),C.scale.setScalar(re.s*1.7*zM(Math.min(1,$*2.5))*(1-Ln($n($,.55,1)))),C.material.opacity=F.material.opacity=1-Ln($n($,.6,1)))}if(z?.arch){let re=z.arch;re.t+=le;let $=Ln($n(re.t,.05,.55)),ee=Ln($n(re.t,1,1.4));x.visible=$>0&&ee<1,x.position.copy(z.spot.feet).add(vt(0,0,-1*z.spot.s)),x.scale.setScalar(Math.min(z.spot.s*1.08,me*.97/3.3,(Eo/2*.97-z.spot.feet.y)/3.3)),w.forEach((Be,it)=>{let _t=qs($*1.25-it*.04,0,1),Rt=qs(ee*1.25-it*.04,0,1),Dt=Math.floor(D*Rt/6)*6,hn=Math.floor(D*_t/6)*6;Be.geometry.setDrawRange(Dt,Math.max(0,hn-Dt))})}if(z?.twinkle){let re=z.twinkle,$=re.t/.6;re.t+=le,G.visible=$<1,G.visible&&(G.position.copy(re.at),G.quaternion.copy(V.quaternion),G.rotateZ($*2.4),G.scale.setScalar(Math.max(.001,Math.sin(Math.PI*$)**.7*3.4)))}z&&(I.position.copy(z.spot.feet).addScaledVector(oi,.01),I.rotation.set(-Math.PI/2+.42,0,0),I.scale.set(2.6*z.spot.s,1.3*z.spot.s,1)),pe=Math.max(0,pe-le*3.2),V.position.set((Ot(Xe*97)-.5)*.22*pe*pe,(Ot(Xe*131)-.5)*.22*pe*pe,oe),V.updateMatrixWorld(),r.updateMatrixWorld(!0)}let N=()=>Fe&&(!Fe.over||v.alive||m.live||T.live||M.live||A.live||E.visible||C.visible||x.visible||G.visible),k=0,ie=0,P=!1,Q=le=>{let z=qs((le-k)/1e3,0,.05);if(k=le,s.ready&&(Xe+=z,Fe&&!Fe.over&&fe(z),ue(z)),Fe&&!Fe.over){let re=Fe.t;(Fe.kind==="arrive"?Fe.fired.has("done"):Fe.fired.has("twinkle"))&&(Fe.over=!0),re>8&&(Fe.over=!0)}s.render(r,V),N()?ie=requestAnimationFrame(Q):_e()};function te(){P||(P=!0,ge(),k=performance.now(),ie=requestAnimationFrame(Q))}function _e(){P=!1,cancelAnimationFrame(ie),c.visible=!1,I.material.opacity=0,[E,C,x,G].forEach(le=>{le.visible=!1}),v.clear(),[m,T,M,A].forEach(le=>le.clear()),s.render(r,V),Fe=null}let Ce=new ResizeObserver(()=>{let le=J,z=he;ge(),(le!==J||z!==he)&&Fe&&!Fe.over&&Ye.skip()});ge(),c.visible=!1,l.set("happy",!0),l.still(),s.render(r,V),[c,E,x,C,G].forEach(le=>{le.visible=!0}),v.mesh.visible=!0,s.softStart(r,V),[c,E,x,C,G].forEach(le=>{le.visible=!1}),Ce.observe(i);function we(le,z,re){Fe&&_e(),ge();let $=ce(z());return Fe={kind:le,t:0,spot:$,where:z,cb:re,fired:new Set,over:!1,landed:!1},be=0,Ie=0,Ee=0,Te=le==="arrive"?je():1,v.set(.135*$.s*Te,le==="arrive"?1:.85),c.scale.setScalar($.s),Fe}let Ye={arrive(le,z={}){let re=we("arrive",le,z);Object.assign(re,nt(re.spot)),c.position.copy(re.path.getPointAt(0)),c.visible=!0,l.set("leap",!0),te()},leave(le,z={}){let re=we("leave",le,z);Object.assign(re,b(re.spot)),c.position.copy(re.spot.mid),c.quaternion.copy(re.spot.align),c.visible=!1,l.set("celebrating",!0),l.set("cool"),te()},skip(){let le=Fe;!le||le.over||(le.kind==="arrive"?!le.landed&&le.t<H?(le.t=H,v.clear()):le.landed&&(le.t=Math.max(le.t,le.landT+st)):(le.fired.has("swap")||(le.fired.add("swap"),le.cb.swap?.()),c.visible=!1,le.over=!0,le.fired.add("twinkle"),le.fired.has("gone")||(le.fired.add("gone"),le.cb.gone?.())))},cancel(le){Fe&&(!le||Fe.kind===le)&&_e()},get busy(){return!!Fe&&!Fe.over},destroy(){Fe&&_e(),Ce.disconnect(),r.traverse(le=>{le.geometry?.dispose();for(let z of[le.material].flat())z?.map?.dispose(),z?.dispose?.()}),s.dispose()}};return Ye}var VM=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function xh(i,[e,t,n]){let s=c=>(c*i).toFixed(3),r=(c,h)=>Math.round(c+(255-c)*h),[o,a,l]=[r(e,.55),r(t,.55),r(n,.55)];return`radial-gradient(circle 24vmax at 84% 8%, rgba(255,252,236,${s(1)}) 0%, rgba(${o},${a},${l},${s(.75)}) 22%, rgba(${o},${a},${l},${s(.22)}) 48%, rgba(${o},${a},${l},0) 70%), linear-gradient(180deg, rgba(143,208,255,${s(1)}) 0%, rgba(191,230,255,${s(1)}) 34%, rgba(228,244,255,${s(1)}) 70%, rgba(246,251,255,${s(1)}) 100%)`}function WM(){let t=document.createElement("canvas");t.width=256,t.height=160;let n=t.getContext("2d"),s=[[70,100,46],[118,78,58],[170,92,48],[206,108,34],[40,114,30],[140,112,44]];for(let[a,l,c]of s){let h=n.createRadialGradient(a,l-c*.35,c*.1,a,l,c);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.72,"rgba(255,255,255,.96)"),h.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,l,c,0,Math.PI*2),n.fill()}n.globalCompositeOperation="source-atop";let r=n.createLinearGradient(0,70,0,160);r.addColorStop(0,"rgba(190,214,238,0)"),r.addColorStop(1,"rgba(170,198,228,.55)"),n.fillStyle=r,n.fillRect(0,0,256,160);let o=new en(t);return o.colorSpace=qt,o}function _h(i,e){let t=new Cn({map:WM(),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0,fog:!1}),n=new Ge,s=Array.from({length:i},(r,o)=>{let a=new Mn(t),l={s:a,i:o,flip:VM(o*9.7)<.5,...e(o)};return a.position.copy(l.pos),a.scale.set(l.size*(l.flip?-1:1),l.size*.62,1),a.renderOrder=-2,n.add(a),l});return{group:n,mat:t,puffs:s}}var Ed=(i,e,t)=>Math.max(e,Math.min(t,i)),Si=i=>i*i*(3-2*i),Jn=(i,e,t)=>i+(e-i)*t,bi=(i,e,t)=>Ed((i-e)/(t-e),0,1),zn=(i=0,e=0,t=0)=>new L(i,e,t),Zt=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Pm=10,So=1.15,yh=zn(0,1,0),bs=.75,Ys=3,Za=3.28,Md=3.9,vh=-300,$a=.9,bo=9,XM=4.6,qM=[8,7,26],YM=(i,e)=>new yt({color:i,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e});function Im(i,e,t,n){let s=i.getContext("2d"),r=i.width,o=i.height,a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,n),a.addColorStop(.22,t),a.addColorStop(.5,e),a.addColorStop(.78,t),a.addColorStop(1,n),s.fillStyle=a,s.fillRect(0,0,r,o);for(let l=0;l<16;l++){let c=Zt(l*3.7)*o,h=4+Zt(l*5.1)*18;s.globalAlpha=.12+Zt(l*7.3)*.18,s.fillStyle=l%3?"#ffffff":n,s.beginPath(),s.moveTo(0,c);for(let u=0;u<=r;u+=16)s.lineTo(u,c+Math.sin(u/r*Math.PI*4+l)*h*.35);s.lineTo(r,c+h),s.lineTo(0,c+h),s.closePath(),s.fill()}s.globalAlpha=1}function ZM(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new en(i)}var $M=i=>{let e=new Ve(i);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]};function JM(i,{onEvent:e}={}){let t=Zn.orange,n=Ni(i);n.setPixelRatio(Math.min(devicePixelRatio,1.5));let s=new vn;s.environment=n.env,s.environmentIntensity=.55;let r=new sn("#ffffff",2.1),o=new sn(t.rim,1.1);r.position.set(-1.6,7,4.4),o.position.set(3,4,-4),s.add(new Bn("#ffffff","#ffd2a8",.85),r,o);let a=xs();a.theme("orange",!0);let l=new Ge,c=new Ge,h=new Ge;l.add(c),c.add(h),h.position.y=-So,h.add(a.object),s.add(l),l.visible=!1;let u=vo(40,6),d=["#ff4a10","#ff9d00","#ffe26a"].map(N=>YM(new Ve(N).multiplyScalar(.45),{emissive:N,emissiveIntensity:.65,clearcoat:0})),f=[-.24,.24].map(N=>{let k=new Ge;return k.position.set(N,.02,.04),[1,.66,.38].forEach((ie,P)=>{let Q=new Se(u,d[P]);Q.scale.setScalar(ie),Q.position.set(0,(1-ie)*.9,.01*P),Q.rotation.z=Math.PI,k.add(Q)}),h.add(k),k}),g=Ya();s.add(g.mesh);let v=Ss(new yi(qa(1,.26)),new zt({toneMapped:!1,side:jt}),220,{colors:["#ffffff","#ffd23a","#ff9d00","#ffffff","#ffe68f"],drag:1.6,face:!0});s.add(v.mesh);let p=document.createElement("canvas");p.width=512,p.height=256,Im(p,"#f7c948","#ff9f1c","#c9921a");let m=new en(p);m.colorSpace=qt;let _=new Ge;_.position.set(0,$a,vh),s.add(_);let T=new Tt({map:m,roughness:.75,emissive:"#f7c948",emissiveIntensity:.16,transparent:!0}),M=new Se(new nn(bo,64,40),T);M.rotation.z=.32,_.add(M);let A=new Cn({map:ZM(),color:"#f7c948",blending:di,depthWrite:!1,transparent:!0,toneMapped:!1}),E=new Mn(A);E.scale.setScalar(bo*4.4),E.renderOrder=-1,_.add(E);let x=new Ge;x.rotation.set(1.22,0,-.3),_.add(x);let w=[0,1,2,3].map(N=>{let k=new zt({color:"#f7c948",transparent:!0,opacity:.5,toneMapped:!1,depthWrite:!1});return x.add(new Se(new ti(bo*(1.42+N*.16),.06,8,180),k)),k}),D=380,C=new zt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),F=new Fn(new Pt(.06,.06,1),C,D);F.frustumCulled=!1,s.add(F);let G=Array.from({length:D},(N,k)=>{let ie=Zt(k*1.3)*Math.PI*2,P=3+Zt(k*2.9)**.7*22;return{x:Math.cos(ie)*P,y:$a+Math.sin(ie)*P*.7,z:Jn(-330,18,Zt(k*4.1))}}),B=new Ve,I=new Float32Array(900*3);for(let N=0;N<900;N++)I.set([(Zt(N*1.1)-.5)*1800,(Zt(N*2.2)-.5)*1100,-900-Zt(N*3.3)*500],N*3);let V=new Ct;V.setAttribute("position",new an(I,3));let oe=new Fs({color:"#ffffff",size:2,sizeAttenuation:!1,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),J=new rr(V,oe);J.frustumCulled=!1,s.add(J);let he=_h(64,N=>{let k=Zt(N*5.3)*Math.PI*2,ie=7+Zt(N*6.1)**.8*30;return{x:Math.cos(k)*ie*1.25,y:$a+Math.sin(k)*ie*.7-2,z0:Jn(-280,-24,Zt(N*7.7)),size:9+Zt(N*8.9)*16,pos:zn(0,0,-400)}});s.add(he.group);let j=new kt(30,1,.1,2600),me=Pm/2/Math.tan(15*Math.PI/180),ge=new zt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),He=new Se(new tn(4,4),ge);He.position.z=-.3,He.renderOrder=999,j.add(He),s.add(j);let Ke=1,ce=1,Le=.01;function Oe(){Ke=i.clientWidth,ce=i.clientHeight,!(!Ke||!ce)&&(n.setSize(Ke,ce,!1),j.aspect=Ke/ce,Le=Pm/ce,(!De||De.t<bs)&&(j.position.set(0,0,me),j.fov=30,j.lookAt(0,0,0)),j.updateProjectionMatrix(),j.updateMatrixWorld())}let Ue=(N,k)=>zn((N-Ke/2)*Le,(ce/2-k)*Le,0),Ae=new kt(22,1,.1,60);Ua(Ae);function We(N){let k=le=>{let z=zn(0,le,0).project(Ae);return[N.left+(z.x+1)/2*N.width,N.top+(1-z.y)/2*N.height]},[ie,P]=k(0),[,Q]=k(So*2),te=(P-Q)/(So*2)*Le,_e=Ue(ie,P),Ce=_e.clone().addScaledVector(yh,So*te),we=zn(0,So,0).sub(Ae.position).normalize(),Ye=Ce.clone().sub(j.position).normalize();return{feet:_e,mid:Ce,s:te,align:new Vt().setFromUnitVectors(we,Ye)}}let gt=new Vt().setFromEuler(new ei(-.8,Math.PI,0,"XYZ")),De=null,Fe=0,Xe=0,pe=0,Ee=0,be=N=>e?.(N),Ie=(N,k)=>{De.fired.has(N)||(De.fired.add(N),k?.())},Te=zn(),je=zn(),ke=zn(),et=new Vt,at=new Ve,qe=new Ve,H=zn(),bt=zn(),st=zn(),nt=new Lt,Me=zn(0,$a+bo*.1,vh+bo*.96);function W(N){if(De.day){i.style.background=xh(N,De.tone);return}let[k,ie,P]=De.tone;i.style.background=`radial-gradient(90% 70% at 50% 42%, rgba(${k},${ie},${P},${(.2*N).toFixed(3)}), rgba(${k},${ie},${P},0) 72%), rgba(${qM},${N.toFixed(3)})`}function X(N){let k=De;k.t+=N;let ie=k.t,P=k.spot.s;ie>.04&&Ie("swap",()=>k.cb.swap?.());let Q=Si(bi(ie,0,.2));W(Q),M.rotation.y+=N*.18,T.opacity=Q,A.opacity=Q*(k.day?.28:.75);let te=Si(bi(ie,Ys-.05,Ys+.2));w.forEach($=>{$.opacity=Q*Jn(.45,1,te)}),x.scale.setScalar(1+.14*te);let _e=0;if(ie<bs){let $=Si(bi(ie,.02,.26));ie<.3&&(pe+=(-.18*$-pe)*(1-Math.exp(-18*N)),Ee=0),ie>.1&&Ie("ignite",()=>{be("ignite"),a.set("excited")}),ie>.3&&Ie("launch",()=>{be("launch"),Ee=8,a.set("leap")});let ee=1-(1-Si(bi(ie,.3,bs)))**2;je.copy(l.position),l.position.copy(k.spot.mid).addScaledVector(yh,1.2*P*ee),ie<.3&&(l.position.x+=(Zt(ie*300)-.5)*.04*P*$),Te.subVectors(l.position,je).divideScalar(Math.max(N,.001)),Te.lengthSq()<1e-6&&Te.copy(yh),l.quaternion.copy(k.spot.align).slerp(gt,Si(bi(ie,.3,bs))),Xe=Jn(Xe,ie>.3?1.1:ie>.1?.35:0,1-Math.exp(-12*N)),k.L=l.position.clone()}else if(ie<Ys){Ie("whoosh",()=>be("whoosh")),_e=bi(ie,bs,Ys);let $=_e**1.7,ee=Si(_e);je.copy(l.position),l.position.set(Jn(k.L.x,Me.x,ee)+Math.sin(_e*Math.PI*2)*.35*P*(1-_e),Jn(k.L.y,Me.y,ee)+Math.sin(_e*Math.PI)*.5*P,Jn(k.L.z,Me.z,$)),Te.subVectors(l.position,je).divideScalar(Math.max(N,.001)),l.quaternion.copy(gt),c.rotation.y=Si(bi(_e,.3,.55))*Math.PI*2,Xe=Jn(Xe,1.25,1-Math.exp(-10*N)),_e>.55&&Ie("pass",()=>be("pass"))}else _e=1,Ie("arrive",()=>{l.visible=!1,Xe=0,be("twinkle");for(let $=0;$<50;$++){let ee=Zt($*9.1)*Math.PI*2,Be=4+Zt($*4.4)*10;v.emit(Me.clone(),zn(Math.cos(ee)*Be,Math.sin(ee)*Be,Zt($)*2),{life:.45+Zt($)*.4,s:.06+Zt($*2)*.12})}});if(ie>=bs){let $=Si(bi(_e,0,.32)),ee=Si(bi(ie,Ys,Za+.25)),Be=Jn(me-k.L.z,XM,$),it=ie<Ys?l.position.x:Me.x,_t=ie<Ys?l.position.y:Me.y,Rt=ie<Ys?l.position.z:Me.z;H.set(Jn(0,it,$),Jn(0,_t+.7*P,$),Rt+Be),ee>0&&H.lerp(zn(Me.x,Me.y,vh+bo*.55),ee),bt.set(Jn(0,Me.x,$),Jn(0,$a+.4,$),Jn(0,vh,$)),j.position.copy(H),j.lookAt(bt),j.fov=30+12*Si(bi(_e,.05,.45))+18*ee,j.updateProjectionMatrix(),j.updateMatrixWorld()}let Ce=Si(bi(ie,Za,Za+.18)),we=Si(bi(ie,Md-.24,Md-.06));if(ge.opacity=Ce,ge.color.copy(at).lerp(qe,we),ie>=Md&&Ie("done",()=>{i.style.background=k.end,k.over=!0,k.cb.done?.()}),l.visible&&Xe>.5){let $=P;ke.set(0,-So*.78,0).applyQuaternion(et.copy(l.quaternion)).multiplyScalar($).add(l.position),g.thick(.1*$),g.lay(ke,Te.lengthSq()>1e-6?Te:yh,j.position,Fe,.16*$);for(let ee=0;ee<2;ee++){let Be=Zt(Fe*91+ee*13);v.emit(ke.clone().add(zn((Be-.5)*.7*$,(Zt(Be*7)-.5)*.7*$,0)),zn((Zt(Be*3)-.5)*2*$,(Zt(Be*5)-.5)*2*$,0),{life:.4+Be*.35,s:(.06+Zt(Be*11)*.08)*$})}}let Ye=ie>=bs?st.distanceTo(j.position)/Math.max(N,.001):0;st.copy(j.position);let le=.3+Math.min(Ye,260)*.05,z=ie>=bs*.6?30:0;C.opacity=Q*Math.min(1,(Ye+z)/60)*(1-Ce),oe.opacity=k.day?0:Q*.8*(1-Ce),he.mat.opacity=k.day?Q*(1-Ce):0;let re=j.position.z;if(k.day)for(let $ of he.puffs)$.z+=z*N,$.z>re+6&&($.z-=340),$.s.position.set($.x,$.y,$.z);for(let $=0;$<D;$++){let ee=G[$];ee.z+=z*N,ee.z>re+2&&(ee.z-=340),nt.position.set(ee.x,ee.y,ee.z),nt.scale.set(1,1,le),nt.updateMatrix(),F.setMatrixAt($,nt.matrix)}F.instanceMatrix.needsUpdate=!0}function Z(N){Ee+=-pe*230*N,Ee*=Math.exp(-10*N),pe=Ed(pe+Ee*N,-.32,.32),h.scale.set(1-pe*.5,1+pe,1-pe*.5),Mo(u,Fe*1.8,.9),f.forEach((k,ie)=>{let P=Xe*(.95+.12*Math.sin(Fe*37+ie*2)+.06*Math.sin(Fe*71+ie));k.visible=P>.02,k.scale.set(.2*Math.min(1,Xe*2+.3),.42*P,.2*Math.min(1,Xe*2+.3))}),a.lookAt(0,0),a.update(N,j),g.update(Fe),v.update(N,j,Fe),s.updateMatrixWorld(!0)}let b=0,y=0,U=!1,de=N=>{let k=Ed((N-b)/1e3,0,.05);b=N,n.ready&&De&&!De.over&&(Fe+=k,X(k),Z(k)),n.render(s,j),De&&!De.over?y=requestAnimationFrame(de):U=!1},K=new ResizeObserver(()=>{Oe(),U||n.render(s,j)});Oe(),a.set("happy",!0),a.still();let fe=[l,_,F,J,he.group];return fe.forEach(N=>{N.visible=!1}),n.softStart(s,j),K.observe(i),{play(N,{color:k="#f7c948",color2:ie="#ff9f1c",dark:P="#c9921a",end:Q="#0f0d1c",day:te=!1}={},_e={}){let Ce=N?.();if(!Ce){_e.swap?.(),_e.done?.();return}cancelAnimationFrame(y),De={t:0,cb:_e,fired:new Set,over:!1,tone:$M(k),end:Q,day:te,L:null,spot:null},Oe(),De.spot=We(Ce),Im(p,k,ie,P),m.needsUpdate=!0,T.emissive.set(k),A.color.set(k),w.forEach(we=>we.color.set(k)),at.set(k).lerp(new Ve("#ffffff"),.55),qe.set(Q),G.forEach((we,Ye)=>{B.set(Ye%4?te&&Ye%3===0?"#4aa3e3":"#ffffff":k),F.setColorAt(Ye,B)}),he.puffs.forEach(we=>{we.z=we.z0,we.s.position.set(we.x,we.y,we.z)}),F.instanceColor.needsUpdate=!0,g.clear(),v.clear(),Xe=0,pe=0,Ee=0,c.rotation.set(0,0,0),st.set(0,0,me),G.forEach((we,Ye)=>{we.z=Jn(-330,18,Zt(Ye*4.1))}),l.position.copy(De.spot.mid),l.quaternion.copy(De.spot.align),l.scale.setScalar(De.spot.s),fe.forEach(we=>{we.visible=!0}),a.set("happy",!0),U=!0,b=performance.now(),y=requestAnimationFrame(de)},skip(){let N=De;!N||N.over||N.t>=Za||(Ie("swap",()=>N.cb.swap?.()),N.fired.add("arrive"),l.visible=!1,g.clear(),Xe=0,N.t<bs&&(N.L=l.position.clone()),N.t=Za)},get busy(){return!!De&&!De.over},destroy(){cancelAnimationFrame(y),K.disconnect(),De=null,s.traverse(N=>{N.geometry?.dispose();for(let k of[N.material].flat())k?.map?.dispose(),k?.dispose?.()}),n.dispose()}}}var Sh=(i,e,t)=>Math.max(e,Math.min(t,i)),mn=i=>i*i*(3-2*i),Kn=(i,e,t)=>i+(e-i)*t,KM=i=>i*i*i*(i*(i*6-15)+10),Xt=(i,e,t)=>Sh((i-e)/(t-e),0,1),St=(i=0,e=0,t=0)=>new L(i,e,t),xt=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},ws=6,Ja=.62,Mh=1.15,kn=St(0,1,0),To=St(0,ws,0),Sd=[.45,.72,.99,1.26],Eh=[[1.7,2.08,.75],[2.12,2.55,1.05]],Ka=2.62,Gn=3.05,Ui=[3.1,3.44],Ti=3.46,ja=4.35,Ji=6,Mr=7.15,Ts=7.45,Zs=8.75,jM=9.2,jn=St(.42,.2,-1).normalize(),QM=[8,7,26],eE=(i,e)=>new yt({color:i,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e}),tE=i=>{let e=new Ve(i);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]};function nE(i,e,t,n){let s=i.getContext("2d"),r=i.width,o=i.height,a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,n),a.addColorStop(.22,t),a.addColorStop(.5,e),a.addColorStop(.78,t),a.addColorStop(1,n),s.fillStyle=a,s.fillRect(0,0,r,o);for(let l=0;l<18;l++){let c=xt(l*3.7)*o,h=4+xt(l*5.1)*18;s.globalAlpha=.12+xt(l*7.3)*.18,s.fillStyle=l%3?"#ffffff":n,s.beginPath(),s.moveTo(0,c);for(let u=0;u<=r;u+=16)s.lineTo(u,c+Math.sin(u/r*Math.PI*4+l)*h*.35);s.lineTo(r,c+h),s.lineTo(0,c+h),s.closePath(),s.fill()}s.globalAlpha=1}function iE(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new en(i)}function sE(i=1,e=.46){let t=new Yn;for(let n=0;n<10;n++){let s=n/10*Math.PI*2+Math.PI/2,r=n%2?i*e:i;t[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function Lm(i,e){let t=document.createElement("canvas");t.width=512,t.height=256;let n=new en(t);n.colorSpace=qt;let s=new Ge,r=new Tt({map:n,roughness:.78,emissive:"#ffffff",emissiveIntensity:.14}),o=new Se(new nn(i,72,48),r);o.rotation.z=.28,s.add(o);let a=new Cn({map:e,blending:di,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:.7}),l=new Mn(a);return l.scale.setScalar(i*4.2),l.renderOrder=-1,s.add(l),{g:s,ball:o,mat:r,glowMat:a,paint(c,h,u){nE(t,c,h,u),n.needsUpdate=!0,r.emissive.set(c),a.color.set(c)}}}function rE(i,{onEvent:e}={}){let t=Zn.orange,n=Ni(i);n.setPixelRatio(Math.min(devicePixelRatio,1.5));let s=new vn;s.environment=n.env,s.environmentIntensity=.55;let r=new sn("#ffffff",2.2),o=new sn(t.rim,1.2);r.position.set(-6,10,8),o.position.set(6,4,-8),s.add(new Bn("#ffffff","#ffd2a8",.8),r,o);let a=iE(),l=Lm(ws,a);s.add(l.g);let c=new Ge;c.rotation.set(Math.PI/2-.32,0,.18),s.add(c);let h=[],u=[],d=[];for(let ne=0;ne<4;ne++){let ve=new zt({color:"#ffffff",transparent:!0,opacity:.15,toneMapped:!1,depthWrite:!1}),Ze=ws*(1.42+ne*.17),ht=new Se(new ti(Ze,.075,8,200),ve);c.add(ht),h.push(ve),u.push(ht);let ft=new Mn(new Cn({map:a,blending:di,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:0}));ft.scale.setScalar(1.1),c.add(ft),d.push({s:ft,R:Ze,a:xt(ne*3.3)*Math.PI*2,w:.5+ne*.12})}let f=new zt({color:"#ffffff",transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,side:jt,blending:di}),g=new Se(new lr(.86,1,96),f);g.rotation.x=-Math.PI/2,g.position.copy(To).y+=.04,s.add(g);let v=f.clone(),p=new Se(new ti(ws*1.9,.16,8,200),v);c.add(p);let m=Lm(14,a);s.add(m.g);let _=xs();_.theme("orange",!0);let T=new Ge,M=new Ge,A=new Ge;T.add(M),M.add(A),A.position.y=-Mh,A.add(_.object),s.add(T),T.scale.setScalar(Ja);let E=vo(40,6),x=["#ff4a10","#ff9d00","#ffe26a"].map(ne=>eE(new Ve(ne).multiplyScalar(.45),{emissive:ne,emissiveIntensity:.65,clearcoat:0})),w=[-.24,.24].map(ne=>{let ve=new Ge;return ve.position.set(ne,.02,.04),[1,.66,.38].forEach((Ze,ht)=>{let ft=new Se(E,x[ht]);ft.scale.setScalar(Ze),ft.position.set(0,(1-Ze)*.9,.01*ht),ft.rotation.z=Math.PI,ve.add(ft)}),A.add(ve),ve}),D=new Cn({map:a,blending:di,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:0}),C=new Mn(D);C.scale.setScalar(3.4),T.add(C);let F=Ya();s.add(F.mesh);let G=Ss(new yi(qa(1,.26)),new zt({toneMapped:!1,side:jt}),320,{colors:["#ffffff","#ffd23a","#ff9d00","#ffffff","#ffe68f"],drag:1.2,face:!0}),B=Ss(new yi(sE(1)),new zt({toneMapped:!1,side:jt}),90,{colors:["#ff2a4d","#ffcc00","#22c55e","#0ea5ff","#a43cf5","#ffffff"],drag:1.4,gravity:2,face:!0});s.add(G.mesh,B.mesh);let I=new Float32Array(1400*3);for(let ne=0;ne<1400;ne++){let ve=xt(ne*1.7)*2-1,Ze=xt(ne*2.3)*Math.PI*2,ht=700+xt(ne*3.1)*300,ft=Math.sqrt(1-ve*ve);I.set([Math.cos(Ze)*ft*ht,ve*ht,Math.sin(Ze)*ft*ht],ne*3)}let V=new Ct;V.setAttribute("position",new an(I,3));let oe=new Fs({color:"#ffffff",size:1.8,sizeAttenuation:!1,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),J=new rr(V,oe);J.frustumCulled=!1,s.add(J);let he=St(13,ws+19,-15),j=St().crossVectors(jn,kn).normalize(),me=St().crossVectors(j,jn).normalize(),ge=_h(96,ne=>{if(ne<26){let ft=xt(ne*3.9)*Math.PI*2,Qe=11+xt(ne*4.4)*60;return{pos:St(Math.cos(ft)*Qe,-ws-4-xt(ne*5.5)*6,Math.sin(ft)*Qe),size:16+xt(ne*6.6)*22}}if(ne<52){let ft=xt(ne*7.1)*Math.PI*2,Qe=170+xt(ne*2.7)*90;return{pos:St(Math.cos(ft)*Qe,-30+xt(ne*8.3)*60,Math.sin(ft)*Qe),size:50+xt(ne*9.1)*60}}let ve=14+xt(ne*1.9)*290,Ze=xt(ne*6.3)*Math.PI*2,ht=7+xt(ne*3.3)*26;return{pos:he.clone().addScaledVector(jn,ve).addScaledVector(j,Math.cos(Ze)*ht).addScaledVector(me,Math.sin(Ze)*ht*.8),size:10+xt(ne*4.8)*16}});s.add(ge.group);let He=320,Ke=new zt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),ce=new Fn(new Pt(.07,.07,1),Ke,He);ce.frustumCulled=!1,s.add(ce);let Le=Array.from({length:He},(ne,ve)=>({a:xt(ve*1.3)*Math.PI*2,r:2.5+xt(ve*2.9)**.7*26,d:xt(ve*4.1)*300})),Oe=new Ve,Ue=new kt(36,1,.1,3e3),Ae=new zt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),We=new Se(new tn(4,4),Ae);We.position.z=-.3,We.renderOrder=999,Ue.add(We),s.add(Ue);function gt(){let ne=i.clientWidth,ve=i.clientHeight;!ne||!ve||(n.setSize(ne,ve,!1),Ue.aspect=ne/ve,De=ne/ve<1?Sh(1/(ne/ve),1,1.8):1,Ue.updateProjectionMatrix())}let De=1,Fe=St(),Xe=St(),pe=St(),Ee=St(),be=St(),Ie=St(),Te=St(),je=St();function ke(ne,ve){let Ze=1-ne;return ve.set(0,0,0).addScaledVector(Fe,Ze*Ze*Ze).addScaledVector(Xe,3*Ze*Ze*ne).addScaledVector(pe,3*Ze*ne*ne).addScaledVector(Ee,ne*ne*ne)}let et=ne=>{let ve=ne-Gn;return To.y+Mh*Ja+9.5*ve-5*ve*ve};function at(ne,ve){if(ne<Gn){let Ze=0;for(let[ht,ft,Qe]of Eh){let Nt=Xt(ne,ht,ft);Nt>0&&Nt<1&&(Ze+=4*Nt*(1-Nt)*Qe)}return ve.copy(To).addScaledVector(kn,Mh*Ja+Ze)}if(ne<Ti)return ve.set(0,et(ne),0);if(ne<Ji){let Ze=KM(Xt(ne,Ti,Ji)),ht=Ze*Math.PI*2*2.2,ft=Math.sin(Math.PI*Ze)*1.1*(1-Ze*.6);return ke(Ze,ve),ve.add(Te.set(Math.cos(ht)*ft,0,Math.sin(ht)*ft))}return ne<Ts?ve.copy(Ee).addScaledVector(jn,2.6*(1-(1-Xt(ne,Ji,Ts))**2)):ve.copy(be).addScaledVector(jn,300*Xt(ne,Ts,Zs+.3)**2.3)}let qe=St(),H=St(),bt=St(),st=St(),nt=[{at:0,blend:0,f:(ne,ve)=>{let Ze=mn(Xt(ne,0,1.6)),ht=-1.05+.55*Ze,ft=Kn(42,30,Ze);ve.pos.set(Math.sin(ht)*ft,Kn(10,6.5,Ze),Math.cos(ht)*ft),ve.look.set(0,Kn(1.5,3.5,Ze),0),ve.fov=34}},{at:1.2,blend:.85,f:(ne,ve)=>{let Ze=mn(Xt(ne,1.5,3));ve.pos.copy(To).add(je.set(Kn(-3.6,-1.6,Ze),Kn(1.6,.2,Ze),Kn(4.8,2.6,Ze))),ve.look.copy(qe).addScaledVector(kn,Kn(.15,.45,Ze)),ve.fov=Kn(36,44,Ze)}},{at:Ui[0]-.04,blend:.14,f:(ne,ve)=>{let Ze=mn(Xt(ne,Ui[0],Ui[1]+.02)),ht=Math.atan2(-1.6,2.6)+Ze*Math.PI*1.15,ft=4.4;ve.pos.set(qe.x+Math.sin(ht)*ft,qe.y+.35+Math.sin(Ze*Math.PI)*.9,qe.z+Math.cos(ht)*ft),ve.look.copy(qe),ve.fov=40}},{at:Ti,blend:.3,f:(ne,ve)=>{ve.pos.copy(qe).add(je.set(1.6,-3.4,4.4)),ve.look.copy(qe).addScaledVector(H,.12),ve.fov=52}},{at:ja,blend:.75,f:(ne,ve)=>{let Ze=mn(Xt(ne,ja,Ji));ve.pos.copy(qe).add(je.set(Kn(-7,-11,Ze),Kn(-1,-2.5,Ze),Kn(6.5,9,Ze))),ve.look.copy(qe).addScaledVector(Te.copy(qe).negate().normalize(),Kn(1.2,2.6,Ze)),ve.fov=44}},{at:Ji-.1,blend:.9,f:(ne,ve)=>{ve.pos.copy(qe).addScaledVector(jn,6.2).addScaledVector(kn,1.2),ve.look.copy(qe).lerp(Te.set(0,2,0),.1),ve.fov=38}},{at:Mr+.1,blend:.55,f:(ne,ve)=>{let Ze=Xt(ne,Ts,Zs);ve.pos.copy(qe).addScaledVector(jn,-5).addScaledVector(kn,1.4),ve.look.copy(Ie),ve.fov=46+30*mn(Ze)}}],Me={pos:St(),look:St(),fov:36},W={pos:St(),look:St(),fov:36},X=St();function Z(ne){let ve=0;for(;ve+1<nt.length&&ne>=nt[ve+1].at;)ve++;let Ze=nt[ve];Ze.f(ne,W);let ht=ve?mn(Xt(ne,Ze.at,Ze.at+Ze.blend)):1;if(ht<1){nt[ve-1].f(ne,Me),bt.lerpVectors(Me.pos,W.pos,ht),st.lerpVectors(Me.look,W.look,ht),Ue.fov=Kn(Me.fov,W.fov,ht),X.subVectors(W.pos,Me.pos);let ft=X.length();ft>.001&&(X.cross(kn),X.lengthSq()<1e-6&&X.set(1,0,0),bt.addScaledVector(X.normalize(),Math.sin(Math.PI*ht)*ft*.45))}else bt.copy(W.pos),st.copy(W.look),Ue.fov=W.fov;Ue.fov=Math.min(100,Ue.fov*De**.6)}let b=St(),y=St(),U=St(),de=new pt,K=new Vt;function fe(ne,ve,Ze){return y.copy(ne).normalize(),U.copy(ve).addScaledVector(y,-ve.dot(y)),U.lengthSq()<1e-6&&U.set(0,0,1).addScaledVector(y,-y.z),U.normalize(),b.crossVectors(y,U).normalize(),U.crossVectors(b,y),Ze.setFromRotationMatrix(de.makeBasis(b,y,U))}let ue=null,N=0,k=0,ie=0,P=0,Q=0,te=ne=>e?.(ne),_e=(ne,ve)=>{ue.fired.has(ne)||(ue.fired.add(ne),ve?.())},Ce=St(),we=St(),Ye=new Vt,le=St(1,0,0),z=new Ve,re=new Ve;function $(ne){if(ue.day){i.style.background=xh(ne,ue.tone);return}let[ve,Ze,ht]=ue.tone;i.style.background=`radial-gradient(80% 70% at 50% 40%, rgba(${ve},${Ze},${ht},${(.16*ne).toFixed(3)}), rgba(${ve},${Ze},${ht},0) 70%), rgba(${QM},${ne.toFixed(3)})`}function ee(ne){let ve=ue,ht=1-.8*(mn(Xt(ve.\u03C4,Ui[0]-.05,Ui[0]+.02))*(1-mn(Xt(ve.\u03C4,Ui[1]-.03,Ui[1]+.04)))),ft=ne*ht;ve.\u03C4+=ft;let Qe=ve.\u03C4,Nt=mn(Xt(ve.t+=ne,0,.35));$(Nt),Ce.copy(qe),at(Qe,qe),H.subVectors(qe,Ce).divideScalar(Math.max(ft,1e-4)),l.ball.rotation.y+=ft*.12,m.ball.rotation.y+=ft*.1,l.mat.opacity=1,l.glowMat.opacity=(ve.day?.25:.75)*Nt,Sd.forEach((S,O)=>{let se=mn(Xt(Qe,S,S+.25)),Y=Math.max(0,1-Math.abs(Qe-S-.05)/.3),R=Math.max(0,1-Math.abs(Qe-Gn-.05)/.35);Qe>=S&&_e(`ring${O}`,()=>te("ring")),h[O].opacity=Nt*Kn(.14,.95,se),h[O].color.copy(ve.c).lerp(z.set("#ffffff"),Math.max(Y,R)*.85),u[O].scale.setScalar(1+.08*Y+.1*R)});let gn=mn(Xt(Qe,Ka-.15,Gn));d.forEach((S,O)=>{S.a+=ft*S.w*(1+6*gn);let se=mn(Xt(Qe,Sd[O],Sd[O]+.3));S.s.position.set(Math.cos(S.a)*S.R,Math.sin(S.a)*S.R,0),S.s.material.opacity=se*Nt,S.s.material.color.copy(ve.c).lerp(z.set("#ffffff"),.5)});let Qn=Xt(Qe,Gn,Gn+.32),Fi=Xt(Qe,Gn+.02,Gn+.42);if(g.scale.setScalar(.3+11*(1-(1-Qn)**2)),f.opacity=Qn>0&&Qn<1?(1-Qn)*.95:0,f.color.copy(ve.c).lerp(z.set("#ffffff"),.5),p.scale.setScalar(.7+1.6*(1-(1-Fi)**2)),v.opacity=Fi>0&&Fi<1?(1-Fi)*.8:0,v.color.copy(ve.c),Qe>.05&&_e("wave0",()=>_.set("wave")),Qe>Eh[0][0]&&_e("hop0",()=>{_.set("excited"),te("hop"),P=5}),Qe>Eh[1][0]&&_e("hop1",()=>{te("hop"),P=6}),Qe>Ka&&_e("charge",()=>{_.set("charging"),te("charge")}),Qe<Gn){for(let[S,O]of Eh)Math.abs(Qe-O)<.02&&(P=-4);if(Qe>Ka&&(ie+=(-.24*mn(Xt(Qe,Ka,Gn-.08))-ie)*(1-Math.exp(-16*ne)),P=0),Qe>Ka-.15)for(let S=0;S<3;S++){let O=xt(N*53+S*7.7),se=u[Math.floor(O*4)],Y=xt(O*13)*Math.PI*2,R=ws*(1.42+Math.floor(O*4)*.17),q=Te.set(Math.cos(Y)*R,Math.sin(Y)*R,0).applyMatrix4(se.matrixWorld).clone(),xe=.45;G.emit(q,je.subVectors(qe,q).divideScalar(xe),{life:xe,s:.12+xt(O*5)*.1})}}Qe>=Gn&&_e("jump",()=>{te("launch"),_.set("leap"),P=9,ie=-.2;for(let S=0;S<70;S++){let O=xt(S*9.1)*Math.PI*2,se=4+xt(S*4.4)*9;G.emit(To.clone().addScaledVector(kn,.2),St(Math.cos(O)*se,1+xt(S)*5,Math.sin(O)*se),{life:.6+xt(S)*.6,s:.08+xt(S*2)*.14})}for(let S=0;S<40;S++){let O=xt(S*3.1)*Math.PI*2,se=4+xt(S*6.4)*5;B.emit(To.clone().addScaledVector(kn,.3),St(Math.cos(O)*se,1+xt(S*2)*3,Math.sin(O)*se),{life:1+xt(S)*.6,s:.05+xt(S*3)*.06,spin:6})}}),Qe>=Ui[0]&&_e("slow",()=>te("slow")),Qe>=Ti&&_e("boost",()=>{te("ignite"),setTimeout(()=>te("whoosh"),120)}),Qe>=ja&&_e("surf",()=>_.set("surfcool")),Qe>=Ji+.25&&_e("waveBye",()=>{_.set("wave"),te("wave")}),Qe>=Mr&&_e("turn",()=>_.set("excited")),Qe>=Ts&&_e("warp",()=>{te("warp"),_.set("leap")}),Qe>=Zs&&_e("flash",()=>te("flash")),Z(Qe);let wi=kn,Rs=je.subVectors(bt,qe);if(Qe>=Ti&&Qe<Ji&&(wi=Te.copy(kn).lerp(H.lengthSq()>1e-4?Te.copy(H).normalize():kn,.45).normalize()),Qe>=Ji&&Qe<Mr&&(wi=Te.copy(kn).addScaledVector(jn,.15).normalize()),Qe>=Mr){let S=mn(Xt(Qe,Mr,Ts+.1));wi=Te.copy(kn).lerp(jn,S).normalize(),Rs=je.copy(bt).sub(qe).lerp(St(0,-1,0),S)}fe(wi,Rs,K);let Ki=Qe>=Ui[0]-.02&&Qe<Ti+.05?mn(Xt(Qe,Ui[0]-.02,Ui[1])):0;if(Ki>0&&K.multiply(Ye.setFromAxisAngle(le,-Ki*Math.PI*2)),T.quaternion.slerp(K,Qe<Gn+.01||Ki>0?1:1-Math.exp(-9*ne)),T.position.copy(qe),M.rotation.y=Qe>=Ti?mn(Xt(Qe,Ti+.15,Ti+.9))*Math.PI*2:0,D.opacity=gn*(.55+.25*Math.sin(N*30))*(1-Xt(Qe,Gn,Gn+.3)),D.color.copy(ve.c),Q=.05*gn*(Qe<Gn?1:0)+.12*Math.max(0,1-Math.abs(Qe-Gn)/.15)+.06*Math.max(0,1-Math.abs(Qe-Ti)/.25),k=Kn(k,Qe<Ti?0:Qe<ja?1.3:Qe<Ji?.95:Qe<Mr?.3:1.4,1-Math.exp(-10*ne)),Ue.position.copy(bt).add(Te.set((xt(N*91)-.5)*Q,(xt(N*57)-.5)*Q,0)),Ue.lookAt(st),Ue.updateProjectionMatrix(),Ue.updateMatrixWorld(),m.g.visible=Qe>ja,m.glowMat.opacity=(ve.day?.35:.8)*mn(Xt(Qe,Ji,Mr+.5)),k>.25){we.set(0,-Mh*.78,0).applyQuaternion(T.quaternion).multiplyScalar(Ja).add(T.position),F.thick(.13*Ja*1.6),F.lay(we,H.lengthSq()>1e-6?H:kn,Ue.position,N,.1);for(let S=0;S<2;S++){let O=xt(N*91+S*13);G.emit(we.clone().add(St((O-.5)*.5,(xt(O*7)-.5)*.5,(xt(O*3)-.5)*.5)),St((xt(O*3)-.5)*2,-1-xt(O*5)*2,(xt(O*9)-.5)*2),{life:.4+O*.35,s:.06+xt(O*11)*.08})}}let ji=mn(Xt(Qe,Ts,Ts+.5)),Qi=mn(Xt(Qe,Zs,Zs+.35));if(Ke.opacity=ji*(1-Qi),oe.opacity=ve.day?0:Nt*.85*(1-ji*.6),ge.mat.opacity=ve.day?Nt*(1-Qi):0,ji>0){let S=Xt(Qe,Ts,Zs)**1.3,O=1+S*26;b.crossVectors(jn,kn).normalize(),y.crossVectors(b,jn).normalize();for(let se=0;se<He;se++){let Y=Le[se];Y.d-=ft*(40+S*380),Y.d<-10&&(Y.d+=300),Be.position.copy(Ue.position).addScaledVector(jn,Y.d).addScaledVector(b,Math.cos(Y.a)*Y.r).addScaledVector(y,Math.sin(Y.a)*Y.r),Be.lookAt(Te.copy(Be.position).add(jn)),Be.scale.set(1,1,O),Be.updateMatrix(),ce.setMatrixAt(se,Be.matrix)}ce.instanceMatrix.needsUpdate=!0}Ae.opacity=Qi,Ae.color.copy(re),Qe>=jM&&_e("done",()=>{ve.over=!0,ve.cb.done?.()})}let Be=new Lt;function it(ne){P+=-ie*220*ne,P*=Math.exp(-9*ne),ie=Sh(ie+P*ne,-.32,.32),A.scale.set(1-ie*.5,1+ie,1-ie*.5),Mo(E,N*1.8,.9),w.forEach((ve,Ze)=>{let ht=k*(.95+.12*Math.sin(N*37+Ze*2)+.06*Math.sin(N*71+Ze));ve.visible=ht>.02,ve.scale.set(.2*Math.min(1,k*2+.3),.42*ht,.2*Math.min(1,k*2+.3))}),_.lookAt(0,0),_.update(ne,Ue),F.update(N),G.update(ne,Ue,N),B.update(ne,Ue,N),s.updateMatrixWorld(!0)}let _t=0,Rt=0,Dt=!1,hn=ne=>{let ve=Sh((ne-_t)/1e3,0,.05);_t=ne,n.ready&&ue&&!ue.over&&(N+=ve,ee(ve),it(ve)),n.render(s,Ue),ue&&!ue.over?Rt=requestAnimationFrame(hn):Dt=!1},un=new ResizeObserver(()=>{gt(),Dt||n.render(s,Ue)});gt(),_.set("happy",!0),_.still(),Ue.position.set(0,10,42),Ue.lookAt(0,2,0);let Tn=[T,l.g,c,m.g,ce,J,g,ge.group];return Tn.forEach(ne=>{ne.visible=!1}),n.softStart(s,Ue),un.observe(i),{play({color:ne="#f7c948",color2:ve="#ff9f1c",dark:Ze="#c9921a",next:ht="#e8833a",day:ft=!1}={},Qe={}){cancelAnimationFrame(Rt),ue={t:0,\u03C4:0,cb:Qe,fired:new Set,over:!1,tone:tE(ne),c:new Ve(ne),day:ft},gt(),l.paint(ne,ve,Ze);let Nt=new Ve(ht);m.paint(ht,"#"+Nt.clone().lerp(new Ve("#ffffff"),.25).getHexString(),"#"+Nt.clone().multiplyScalar(.6).getHexString()),re.set(ne).lerp(new Ve("#ffffff"),.6),Fe.set(0,et(Ti),0),Xe.copy(Fe).add(St(0,7,0)),pe.set(7,ws+14,-5),Ee.set(13,ws+19,-15),be.copy(Ee).addScaledVector(jn,2.6),Ie.copy(Ee).addScaledVector(jn,330),m.g.position.copy(Ie),Le.forEach((gn,Qn)=>{Oe.set(Qn%3?ft&&Qn%2?"#4aa3e3":"#ffffff":ne),ce.setColorAt(Qn,Oe)}),ce.instanceColor.needsUpdate=!0,F.clear(),G.clear(),B.clear(),k=0,ie=0,P=0,M.rotation.set(0,0,0),at(0,qe),T.position.copy(qe),Ce.copy(qe),Z(0),fe(kn,je.subVectors(St(-3.6,0,4.8),St()),T.quaternion),Tn.forEach(gn=>{gn.visible=!0}),m.g.visible=!1,_.set("wave",!0),Dt=!0,_t=performance.now(),Rt=requestAnimationFrame(hn)},skip(){let ne=ue;!ne||ne.over||ne.\u03C4>=Zs||(["jump","boost","surf","waveBye","turn","warp","slow","charge","hop0","hop1","ring0","ring1","ring2","ring3"].forEach(ve=>ne.fired.add(ve)),F.clear(),G.clear(),B.clear(),T.visible=!1,ne.\u03C4=Zs,ne.t=1)},get busy(){return!!ue&&!ue.over},destroy(){cancelAnimationFrame(Rt),un.disconnect(),ue=null,s.traverse(ne=>{ne.geometry?.dispose();for(let ve of[ne.material].flat())ve?.map?.dispose(),ve?.dispose?.()}),n.dispose()}}}export{OM as bench,rE as depart,aM as guide,GM as party,BM as portraits,JM as warp};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
