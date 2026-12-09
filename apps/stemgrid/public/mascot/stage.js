var tf=0,eh=1,nf=2;var ds=1,sf=2,rr=3,$i=0,hn=1,un=2,ps=0,ar=1,ei=2,th=3,nh=4,rf=5;var ms=100,af=101,of=102,lf=103,cf=104,hf=200,uf=201,ff=202,df=203,ih=204,sh=205,pf=206,mf=207,gf=208,_f=209,xf=210,yf=211,vf=212,Mf=213,Sf=214,To=0,wo=1,Ao=2,Gs=3,Ro=4,Co=5,Po=6,Io=7,el=0,Ef=1,bf=2,ui=0,rh=1,ah=2,oh=3,lh=4,ch=5,hh=6,Ta=7,Bc="attached",Tf="detached",uh=300,gs=301,or=302,tl=303,nl=304,Vs=1e3,oi=1001,Lo=1002,en=1003,wf=1004;var wa=1005;var on=1006,il=1007;var Ii=1008;var In=1009,fh=1010,dh=1011,lr=1012,sl=1013,ti=1014,zn=1015,ni=1016,rl=1017,al=1018,_s=1020,ph=35902,mh=35899,gh=1021,_h=1022,Wn=1023,Ti=1026,Li=1027,ol=1028,ll=1029,Ki=1030,cl=1031;var hl=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,ul=35840,fl=35841,dl=35842,pl=35843,ml=36196,gl=37492,_l=37496,xl=37488,yl=37489,Ia=37490,vl=37491,Ml=37808,Sl=37809,El=37810,bl=37811,Tl=37812,wl=37813,Al=37814,Rl=37815,Cl=37816,Pl=37817,Il=37818,Ll=37819,Dl=37820,Nl=37821,Ul=36492,Fl=36494,Ol=36495,Bl=36283,zl=36284,La=36285,Hl=36286;var Vr=2300,Do=2301,Eo=2302,zc=2303,Hc=2400,kc=2401,Gc=2402,Af=2500;var Rf=3200;var Da=0,Cf=1,Di="",Ot="srgb",Wr="srgb-linear",qr="linear",Et="srgb";var bo=7680;var Pf=519,If=512,Lf=513,Df=514,xh=515,Nf=516,Uf=517,yh=518,vh=519,Mh=35044;var Sh="300 es",Gn=2e3,Ws=2001;function Qd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=Xr("canvas");return i.style.display="block",i}var lu={},qs=null;function Yr(...i){let e="THREE."+i.shift();qs?qs("log",e,...i):console.log(e,...i)}function Of(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Of(i);let e="THREE."+i.shift();if(qs)qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=Of(i);let e="THREE."+i.shift();if(qs)qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ss(...i){let e=i.join(" ");e in lu||(lu[e]=!0,nt(...i))}function Bf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zf={[To]:To,[Ao]:Po,[Ro]:Ro,[Gs]:Co,[wo]:wo,[Po]:Ao,[Io]:Io,[Co]:Gs},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cu=1234567,zr=Math.PI/180,Xs=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Eh(i,e){return(i%e+e)%e}function tp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function np(i,e,t){return i!==e?(t-i)/(e-i):0}function Hr(i,e,t){return(1-t)*i+t*e}function ip(i,e,t,n){return Hr(i,e,1-Math.exp(-t*n))}function sp(i,e=1){return e-Math.abs(Eh(i,e*2)-e)}function rp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ap(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function op(i,e){return i+Math.floor(Math.random()*(e-i+1))}function lp(i,e){return i+Math.random()*(e-i)}function cp(i){return i*(.5-Math.random())}function hp(i){i!==void 0&&(cu=i);let e=cu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function up(i){return i*zr}function fp(i){return i*Xs}function dp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function pp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*_,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*_,o*l);break;case"ZYZ":i.set(c*_,c*d,o*h,o*l);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Th(i,e){if(e.constructor===Float32Array)return i;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function wh(i,e){if(e.constructor===Float32Array)return i;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var cr={DEG2RAD:zr,RAD2DEG:Xs,generateUUID:ii,clamp:ft,euclideanModulo:Eh,mapLinear:tp,inverseLerp:np,lerp:Hr,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:ap,randInt:op,randFloat:lp,randFloatSpread:cp,seededRandom:hp,degToRad:up,radToDeg:fp,isPowerOfTwo:dp,ceilPowerOfTwo:pp,floorPowerOfTwo:bh,setQuaternionFromProperEuler:mp,normalize:wh,denormalize:Th},Re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],_=r[a+2],y=r[a+3];if(u!==y||c!==f||l!==d||h!==_){let p=c*f+l*d+h*_+u*y;p<0&&(f=-f,d=-d,_=-_,y=-y,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);m=Math.sin(m*v)/E,o=Math.sin(o*v)/E,c=c*m+f*o,l=l*m+d*o,h=h*m+_*o,u=u*m+y*o}else{c=c*m+f*o,l=l*m+d*o,h=h*m+_*o,u=u*m+y*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+h*u+c*d-l*f,e[t+1]=c*_+h*f+l*u-o*d,e[t+2]=l*_+h*d+o*f-c*u,e[t+3]=h*_-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*_,this._y=l*d*u-f*h*_,this._z=l*h*_+f*d*u,this._w=l*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+l*d*_,this._y=l*d*u-f*h*_,this._z=l*h*_-f*d*u,this._w=l*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-l*d*_,this._y=l*d*u+f*h*_,this._z=l*h*_+f*d*u,this._w=l*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-l*d*_,this._y=l*d*u+f*h*_,this._z=l*h*_-f*d*u,this._w=l*h*u+f*d*_;break;case"YZX":this._x=f*h*u+l*d*_,this._y=l*d*u+f*h*_,this._z=l*h*_-f*d*u,this._w=l*h*u-f*d*_;break;case"XZY":this._x=f*h*u-l*d*_,this._y=l*d*u-f*h*_,this._z=l*h*_+f*d*u,this._w=l*h*u+f*d*_;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fc=new F,hu=new tn,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],_=n[8],y=s[0],p=s[3],m=s[6],v=s[1],E=s[4],S=s[7],A=s[2],T=s[5],x=s[8];return r[0]=a*y+o*v+c*A,r[3]=a*p+o*E+c*T,r[6]=a*m+o*S+c*x,r[1]=l*y+h*v+u*A,r[4]=l*p+h*E+u*T,r[7]=l*m+h*S+u*x,r[2]=f*y+d*v+_*A,r[5]=f*p+d*E+_*T,r[8]=f*m+d*S+_*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,_=t*u+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=u*y,e[1]=(s*l-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(e,t)),this}rotate(e){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-e)),this}translate(e,t){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dc=new ct,uu=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gp(){let i={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wr]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var _t=gp();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,No=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bs===void 0&&(bs=Xr("canvas")),bs.width=e.width,bs.height=e.height;let s=bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_p=0,Ys=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pc(s[a].image)):r.push(pc(s[a]))}else r=pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?No.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var xp=0,mc=new F,wn=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oi,s=oi,r=on,a=Ii,o=Wn,c=In,l=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ii(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vs:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vs:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=uh;wn.DEFAULT_ANISOTROPY=1;var bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],_=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(_+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,S=(d+1)/2,A=(m+1)/2,T=(h+f)/4,x=(u+y)/4,b=(_+p)/4;return E>S&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=x/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-_)*(p-_)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-_)/v,this.y=(u-y)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uo=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ys(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zr=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,_,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,_,y,p)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,_,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=_,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,_=o*h,y=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+_*l,t[5]=f-y*l,t[9]=-o*c,t[2]=y-f*l,t[6]=_+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,_=l*h,y=l*u;t[0]=f+y*o,t[4]=_*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-_,t[6]=y+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,_=l*h,y=l*u;t[0]=f-y*o,t[4]=-a*u,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*h,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,_=o*h,y=o*u;t[0]=c*h,t[4]=_*l-d,t[8]=f*l+y,t[1]=c*u,t[5]=y*l+f,t[9]=d*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,_=o*c,y=o*l;t[0]=c*h,t[4]=y-f*u,t[8]=_*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+_,t[10]=f-y*u}else if(e.order==="XZY"){let f=a*c,d=a*l,_=o*c,y=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+y,t[5]=a*h,t[9]=d*u-_,t[2]=_*u-d,t[6]=o*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yp,e,vp)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Bi.crossVectors(n,Un),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Bi.crossVectors(n,Un)),Bi.normalize(),Za.crossVectors(Un,Bi),s[0]=Bi.x,s[4]=Za.x,s[8]=Un.x,s[1]=Bi.y,s[5]=Za.y,s[9]=Un.y,s[2]=Bi.z,s[6]=Za.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],_=n[2],y=n[6],p=n[10],m=n[14],v=n[3],E=n[7],S=n[11],A=n[15],T=s[0],x=s[4],b=s[8],L=s[12],P=s[1],O=s[5],k=s[9],J=s[13],I=s[2],W=s[6],ee=s[10],Z=s[14],ce=s[3],Q=s[7],le=s[11],oe=s[15];return r[0]=a*T+o*P+c*I+l*ce,r[4]=a*x+o*O+c*W+l*Q,r[8]=a*b+o*k+c*ee+l*le,r[12]=a*L+o*J+c*Z+l*oe,r[1]=h*T+u*P+f*I+d*ce,r[5]=h*x+u*O+f*W+d*Q,r[9]=h*b+u*k+f*ee+d*le,r[13]=h*L+u*J+f*Z+d*oe,r[2]=_*T+y*P+p*I+m*ce,r[6]=_*x+y*O+p*W+m*Q,r[10]=_*b+y*k+p*ee+m*le,r[14]=_*L+y*J+p*Z+m*oe,r[3]=v*T+E*P+S*I+A*ce,r[7]=v*x+E*O+S*W+A*Q,r[11]=v*b+E*k+S*ee+A*le,r[15]=v*L+E*J+S*Z+A*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],_=e[3],y=e[7],p=e[11],m=e[15],v=c*d-l*f,E=o*d-l*u,S=o*f-c*u,A=a*d-l*h,T=a*f-c*h,x=a*u-o*h;return t*(y*v-p*E+m*S)-n*(_*v-p*A+m*T)+s*(_*E-y*A+m*x)-r*(_*S-y*T+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],_=e[12],y=e[13],p=e[14],m=e[15],v=t*o-n*a,E=t*c-s*a,S=t*l-r*a,A=n*c-s*o,T=n*l-r*o,x=s*l-r*c,b=h*y-u*_,L=h*p-f*_,P=h*m-d*_,O=u*p-f*y,k=u*m-d*y,J=f*m-d*p,I=v*J-E*k+S*O+A*P-T*L+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/I;return e[0]=(o*J-c*k+l*O)*W,e[1]=(s*k-n*J-r*O)*W,e[2]=(y*x-p*T+m*A)*W,e[3]=(f*T-u*x-d*A)*W,e[4]=(c*P-a*J-l*L)*W,e[5]=(t*J-s*P+r*L)*W,e[6]=(p*S-_*x-m*E)*W,e[7]=(h*x-f*S+d*E)*W,e[8]=(a*k-o*P+l*b)*W,e[9]=(n*P-t*k-r*b)*W,e[10]=(_*T-y*S+m*v)*W,e[11]=(u*S-h*T-d*v)*W,e[12]=(o*L-a*O-c*b)*W,e[13]=(t*O-n*L+s*b)*W,e[14]=(y*E-_*A-p*v)*W,e[15]=(h*A-u*E+f*v)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,_=r*u,y=a*h,p=a*u,m=o*u,v=c*l,E=c*h,S=c*u,A=n.x,T=n.y,x=n.z;return s[0]=(1-(y+m))*A,s[1]=(d+S)*A,s[2]=(_-E)*A,s[3]=0,s[4]=(d-S)*T,s[5]=(1-(f+m))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(_+E)*x,s[9]=(p-v)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),c=Ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let l=1/a,h=1/o,u=1/c;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Gn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),_,y;if(c)_=r/(a-r),y=a*r/(a-r);else if(o===Gn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ws)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),_,y;if(c)_=1/(a-r),y=a/(a-r);else if(o===Gn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ws)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ts=new F,Yn=new ut,yp=new F(0,0,0),vp=new F(1,1,1),Bi=new F,Za=new F,Un=new F,du=new ut,pu=new tn,Rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pu.setFromEuler(this),this.setFromQuaternion(pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mp=0,mu=new F,ws=new tn,_i=new ut,Ja=new F,Ar=new F,Sp=new F,Ep=new tn,gu=new F(1,0,0),_u=new F(0,1,0),xu=new F(0,0,1),yu={type:"added"},bp={type:"removed"},As={type:"childadded",child:null},gc={type:"childremoved",child:null},vt=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Rn,n=new tn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new ct}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(gu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return mu.copy(e).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Ar,Ja,this.up):_i.lookAt(Ja,Ar,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(_i),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),As.child=e,this.dispatchEvent(As),As.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bp),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,Sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vt.DEFAULT_UP=new F(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ze=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;l.inputState.pinching&&f>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},$a={h:0,s:0,l:0};function _c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Eh(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=_c(a,r,e+1/3),this.g=_c(a,r,e),this.b=_c(a,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return _t.workingToColorSpace(gn.copy(this),e),Math.round(ft(gn.r*255,0,255))*65536+Math.round(ft(gn.g*255,0,255))*256+Math.round(ft(gn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Ot){_t.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL($a);let n=Hr(zi.h,$a.h,t),s=Hr(zi.s,$a.s,t),r=Hr(zi.l,$a.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Ge;Ge.NAMES=Hf;var Xt=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new F,xi=new F,xc=new F,yi=new F,Rs=new F,Cs=new F,vu=new F,yc=new F,vc=new F,Mc=new F,Sc=new bt,Ec=new bt,bc=new bt,Ei=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),xi.subVectors(n,t),xc.subVectors(e,t);let a=Zn.dot(Zn),o=Zn.dot(xi),c=Zn.dot(xc),l=xi.dot(xi),h=xi.dot(xc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,_=(a*h-o*c)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(a,yi.y),c.addScaledVector(o,yi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Sc.setScalar(0),Ec.setScalar(0),bc.setScalar(0),Sc.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sc,r.x),a.addScaledVector(Ec,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),xi.subVectors(e,t),Zn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Zn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,n),Cs.subVectors(r,n),yc.subVectors(e,n);let c=Rs.dot(yc),l=Cs.dot(yc);if(c<=0&&l<=0)return t.copy(n);vc.subVectors(e,s);let h=Rs.dot(vc),u=Cs.dot(vc);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Rs,a);Mc.subVectors(e,r);let d=Rs.dot(Mc),_=Cs.dot(Mc);if(_>=0&&d<=_)return t.copy(r);let y=d*l-c*_;if(y<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(Cs,o);let p=h*_-d*u;if(p<=0&&u-h>=0&&d-_>=0)return vu.subVectors(r,s),o=(u-h)/(u-h+(d-_)),t.copy(s).addScaledVector(vu,o);let m=1/(p+y+f);return a=y*m,o=f*m,t.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(e.matrixWorld),this.union(Ka)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),ja.subVectors(this.max,Rr),Ps.subVectors(e.a,Rr),Is.subVectors(e.b,Rr),Ls.subVectors(e.c,Rr),Hi.subVectors(Is,Ps),ki.subVectors(Ls,Is),es.subVectors(Ps,Ls);let t=[0,-Hi.z,Hi.y,0,-ki.z,ki.y,0,-es.z,es.y,Hi.z,0,-Hi.x,ki.z,0,-ki.x,es.z,0,-es.x,-Hi.y,Hi.x,0,-ki.y,ki.x,0,-es.y,es.x,0];return!Tc(t,Ps,Is,Ls,ja)||(t=[1,0,0,0,1,0,0,0,1],!Tc(t,Ps,Is,Ls,ja))?!1:(Qa.crossVectors(Hi,ki),t=[Qa.x,Qa.y,Qa.z],Tc(t,Ps,Is,Ls,ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new F,new F,new F,new F,new F,new F,new F,new F],Jn=new F,Ka=new jn,Ps=new F,Is=new F,Ls=new F,Hi=new F,ki=new F,es=new F,Rr=new F,ja=new F,Qa=new F,ts=new F;function Tc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=e.dot(ts),l=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Vt=new F,eo=new Re,wp=0,an=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Th(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wh(e,this.array)}};var rs=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Jr=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ap=new jn,Cr=new F,wc=new F,Qn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ap.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(wc)),this.expandByPoint(Cr.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rp=0,kn=new ut,Ac=new vt,Ds=new F,Fn=new jn,Pr=new jn,Qt=new F,Tt=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qd(e)?Jr:rs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Fn.min,Pr.min),Fn.expandByPoint(Qt),Qt.addVectors(Fn.max,Pr.max),Fn.expandByPoint(Qt)):(Fn.expandByPoint(Pr.min),Fn.expandByPoint(Pr.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Qt.fromBufferAttribute(o,l),c&&(Ds.fromBufferAttribute(e,l),Qt.add(Ds)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new F,c[L]=new F;let h=new F,u=new F,f=new F,d=new Re,_=new Re,y=new Re,p=new F,m=new F;function v(L,P,O){l[L]=l[P]=l[O]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,O),d.fromBufferAttribute(r,L),_.fromBufferAttribute(r,P),y.fromBufferAttribute(r,O),u.sub(h),f.sub(h),_.sub(d),y.sub(d);let k=1/(_.x*y.y-y.x*_.y);isFinite(k)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(f,-_.y).multiplyScalar(k),m.copy(f).multiplyScalar(_.x).addScaledVector(u,-y.x).multiplyScalar(k),o[L].add(p),o[P].add(p),o[O].add(p),c[L].add(m),c[P].add(m),c[O].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,P=E.length;L<P;++L){let O=E[L],k=O.start,J=O.count;for(let I=k,W=k+J;I<W;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new F,A=new F,T=new F,x=new F;function b(L){T.fromBufferAttribute(s,L),x.copy(T);let P=o[L];S.copy(P),S.sub(T.multiplyScalar(T.dot(P))).normalize(),A.crossVectors(x,P);let k=A.dot(c[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,k)}for(let L=0,P=n.count;L<P;++L)l[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),y=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,_=0;for(let y=0,p=c.length;y<p;y++){o.isInterleavedBufferAttribute?d=c[y]*o.data.stride+o.offset:d=c[y]*h;for(let m=0;m<h;m++)f[_++]=l[d++]}return new an(f,h,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mh,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ii()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new F,$r=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Th(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wh(e,this.data.array)}},Rc=new F,Cp=new F,Pp=new ct,$n=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Rc.subVectors(n,t).cross(Cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pp.getNormalMatrix(e),s=this.coplanarPoint(Rc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ip=0,Vn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=ar,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wi=class extends Vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ns,Ir=new F,Us=new F,Fs=new F,Os=new Re,Lr=new Re,kf=new ut,to=new F,Dr=new F,no=new F,Su=new Re,Cc=new Re,Eu=new Re,Wi=class extends vt{constructor(e=new wi){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oo(t,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new $r(n,3,0,!1)),Ns.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=Ns,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),kf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;io(to.set(-.5,-.5,0),Fs,a,Us,s,r),io(Dr.set(.5,-.5,0),Fs,a,Us,s,r),io(no.set(.5,.5,0),Fs,a,Us,s,r),Su.set(0,0),Cc.set(1,0),Eu.set(1,1);let o=e.ray.intersectTriangle(to,Dr,no,!1,Ir);if(o===null&&(io(Dr.set(-.5,.5,0),Fs,a,Us,s,r),Cc.set(0,1),o=e.ray.intersectTriangle(to,no,Dr,!1,Ir),o===null))return;let c=e.ray.origin.distanceTo(Ir);c<e.near||c>e.far||t.push({distance:c,point:Ir.clone(),uv:Ei.getInterpolation(Ir,to,Dr,no,Su,Cc,Eu,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function io(i,e,t,n,s,r){Os.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Lr.x=r*Os.x-s*Os.y,Lr.y=s*Os.x+r*Os.y):Lr.copy(Os),i.copy(e),i.x+=Lr.x,i.y+=Lr.y,i.applyMatrix4(kf)}var Mi=new F,Pc=new F,so=new F,ro=new F,as=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pc.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),ro.copy(this.origin).sub(Pc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),c=-ro.dot(so),l=ro.lengthSq(),h=Math.abs(1-a*a),u,f,d,_;if(h>0)if(u=a*c-o,f=a*o-c,_=r*h,u>=0)if(f>=-_)if(f<=_){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=_?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pc).addScaledVector(so,f),d}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,_=t.x-a.x,y=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,E=n.z-a.z,S=Math.abs(c),A=Math.abs(l),T=Math.abs(h),x,b,L,P,O,k,J,I,W,ee,Z,ce;if(S>=A&&S>=T?(L=c,k=u,W=_,ce=m,c>=0?(x=l,b=h,P=f,O=d,J=y,I=p,ee=v,Z=E):(x=h,b=l,P=d,O=f,J=p,I=y,ee=E,Z=v)):A>=T?(L=l,k=f,W=y,ce=v,l>=0?(x=h,b=c,P=d,O=u,J=p,I=_,ee=E,Z=m):(x=c,b=h,P=u,O=d,J=_,I=p,ee=m,Z=E)):(L=h,k=d,W=p,ce=E,h>=0?(x=c,b=l,P=u,O=f,J=_,I=y,ee=m,Z=v):(x=l,b=c,P=f,O=u,J=y,I=_,ee=v,Z=m)),L===0)return null;let Q=x/L,le=b/L,oe=1/L,Ne=P-Q*k,Oe=O-le*k,j=J-Q*W,he=I-le*W,Se=ee-Q*ce,Ae=Z-le*ce,ge=Se*he-Ae*j,Te=Ne*Ae-Oe*Se,it=j*Oe-he*Ne;if(s){if(ge<0||Te<0||it<0)return null}else if((ge<0||Te<0||it<0)&&(ge>0||Te>0||it>0))return null;let Ee=ge+Te+it;if(Ee===0)return null;let be=oe*(ge*k+Te*W+it*ce);return(Ee>0?be<0:be>0)?null:this.at(be/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bu=new ut,ns=new as,ao=new Qn,Tu=new F,oo=new F,lo=new F,co=new F,Ic=new F,ho=new F,wu=new F,uo=new F,Xe=class extends vt{constructor(e=new Tt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Ic.fromBufferAttribute(u,e),a?ho.addScaledVector(Ic,h):ho.addScaledVector(Ic.sub(t),h))}t.add(ho)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(ao.containsPoint(ns.origin)===!1&&(ns.intersectSphere(ao,Tu)===null||ns.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(bu.copy(r).invert(),ns.copy(e.ray).applyMatrix4(bu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){let p=f[_],m=a[p.materialIndex],v=Math.max(p.start,d.start),E=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,A=E;S<A;S+=3){let T=o.getX(S),x=o.getX(S+1),b=o.getX(S+2);s=fo(this,m,e,n,l,h,u,T,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=_,m=y;p<m;p+=3){let v=o.getX(p),E=o.getX(p+1),S=o.getX(p+2);s=fo(this,a,e,n,l,h,u,v,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){let p=f[_],m=a[p.materialIndex],v=Math.max(p.start,d.start),E=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,A=E;S<A;S+=3){let T=S,x=S+1,b=S+2;s=fo(this,m,e,n,l,h,u,T,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let p=_,m=y;p<m;p+=3){let v=p,E=p+1,S=p+2;s=fo(this,a,e,n,l,h,u,v,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Lp(i,e,t,n,s,r,a,o){let c;if(e.side===hn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===$i,o),c===null)return null;uo.copy(o),uo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(uo);return l<t.near||l>t.far?null:{distance:l,point:uo.clone(),object:i}}function fo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,oo),i.getVertexPosition(c,lo),i.getVertexPosition(l,co);let h=Lp(i,e,t,n,oo,lo,co,wu);if(h){let u=new F;Ei.getBarycoord(wu,oo,lo,co,u),s&&(h.uv=Ei.getInterpolatedAttribute(s,o,c,l,u,new Re)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,o,c,l,u,new Re)),a&&(h.normal=Ei.getInterpolatedAttribute(a,o,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new F,materialIndex:0};Ei.getNormal(oo,lo,co,f.normal),h.face=f,h.barycoord=u}return h}var Nr=new bt,Au=new bt,Ru=new bt,Dp=new bt,Cu=new ut,po=new F,Lc=new Qn,Pu=new ut,Dc=new as,Kr=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bc,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,po),this.boundingBox.expandByPoint(po)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,po),this.boundingSphere.expandByPoint(po)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lc.copy(this.boundingSphere),Lc.applyMatrix4(s),e.ray.intersectsSphere(Lc)!==!1&&(Pu.copy(s).invert(),Dc.copy(e.ray).applyMatrix4(Pu),!(this.boundingBox!==null&&Dc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tf?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Au.fromBufferAttribute(s.attributes.skinIndex,e),Ru.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Nr.copy(t),t.set(0,0,0,0)):(Nr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Nr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ru.getComponent(r);if(a!==0){let o=Au.getComponent(r);Cu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Dp.copy(Nr).applyMatrix4(Cu),a)}}return t.isVector4&&(t.w=Nr.w),t.applyMatrix4(this.bindMatrixInverse)}},$s=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ks=class extends wn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=en,h=en,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Iu=new ut,Np=new ut,jr=class i{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Np;Iu.multiplyMatrices(o,t[r]),Iu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ks(t,e,e,Wn,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(nt("Skeleton: No bone found with UUID:",r),a=new $s),this.bones.push(a),this.boneInverses.push(new ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Qr=class extends an{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bs=new ut,Lu=new ut,mo=[],Du=new jn,Up=new ut,Ur=new Xe,Fr=new Qn,Wt=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Up)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),Du.copy(e.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),Fr.copy(e.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),Lu.multiplyMatrices(n,Bs),Ur.matrixWorld=Lu,Ur.raycast(e,mo);for(let a=0,o=mo.length;a<o;a++){let c=mo[a];c.instanceId=r,c.object=this,t.push(c)}mo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(s*this.count),s,this.count,ol,zn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},is=new Qn,Fp=new Re(.5,.5),go=new F,qi=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],_=r[8],y=r[9],p=r[10],m=r[11],v=r[12],E=r[13],S=r[14],A=r[15];if(s[0].setComponents(l-a,d-h,m-_,A-v).normalize(),s[1].setComponents(l+a,d+h,m+_,A+v).normalize(),s[2].setComponents(l+o,d+u,m+y,A+E).normalize(),s[3].setComponents(l-o,d-u,m-y,A-E).normalize(),n)s[4].setComponents(c,f,p,S).normalize(),s[5].setComponents(l-c,d-f,m-p,A-S).normalize();else if(s[4].setComponents(l-c,d-f,m-p,A-S).normalize(),t===Gn)s[5].setComponents(l+c,d+f,m+p,A+S).normalize();else if(t===Ws)s[5].setComponents(c,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=Fp.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(go.x=s.normal.x>0?e.max.x:e.min.x,go.y=s.normal.y>0?e.max.y:e.min.y,go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nu=new ut,Bo=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(Nu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var js=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uu=new ut,Vc=new as,_o=new Qn,xo=new F,ea=class extends vt{constructor(e=new Tt,t=new js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,e.ray.intersectsSphere(_o)===!1)return;Uu.copy(s).invert(),Vc.copy(e.ray).applyMatrix4(Uu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let _=f,y=d;_<y;_++){let p=l.getX(_);xo.fromBufferAttribute(u,p),Fu(xo,p,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let _=f,y=d;_<y;_++)xo.fromBufferAttribute(u,_),Fu(xo,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fu(i,e,t,n,s,r,a){let o=Vc.distanceSqToPoint(i);if(o<t){let c=new F;Vc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ta=class extends wn{constructor(e=[],t=gs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_n=class extends wn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends wn{constructor(e,t,n=ti,s,r,a,o=en,c=en,l,h=Ti,u=1){if(h!==Ti&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},na=class extends Ai{constructor(e,t=ti,n=gs,s,r,a=en,o=en,c,l=Ti){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ia=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cn=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function _(y,p,m,v,E,S,A,T,x,b,L){let P=S/x,O=A/b,k=S/2,J=A/2,I=T/2,W=x+1,ee=b+1,Z=0,ce=0,Q=new F;for(let le=0;le<ee;le++){let oe=le*O-J;for(let Ne=0;Ne<W;Ne++){let Oe=Ne*P-k;Q[y]=Oe*v,Q[p]=oe*E,Q[m]=I,l.push(Q.x,Q.y,Q.z),Q[y]=0,Q[p]=0,Q[m]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Ne/x),u.push(1-le/b),Z+=1}}for(let le=0;le<b;le++)for(let oe=0;oe<x;oe++){let Ne=f+oe+W*le,Oe=f+oe+W*(le+1),j=f+(oe+1)+W*(le+1),he=f+(oe+1)+W*le;c.push(Ne,Oe,he),c.push(Oe,j,he),ce+=6}o.addGroup(d,ce,L),d+=ce,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ln=class i extends Tt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,_=n*2+r,y=s+1,p=new F,m=new F;for(let v=0;v<=_;v++){let E=0,S=0,A=0,T=0;if(v<=n){let L=v/n,P=L*Math.PI/2;S=-h-e*Math.cos(P),A=e*Math.sin(P),T=-e*Math.cos(P),E=L*u}else if(v<=n+r){let L=(v-n)/r;S=-h+L*t,A=e,T=0,E=u+L*f}else{let L=(v-n-r)/n,P=L*Math.PI/2;S=h+e*Math.sin(P),A=e*Math.cos(P),T=e*Math.sin(P),E=u+f+L*u}let x=Math.max(0,Math.min(1,E/d)),b=0;v===0?b=.5/s:v===_&&(b=-.5/s);for(let L=0;L<=s;L++){let P=L/s,O=P*Math.PI*2,k=Math.sin(O),J=Math.cos(O);m.x=-A*J,m.y=S,m.z=A*k,o.push(m.x,m.y,m.z),p.set(-A*J,T,A*k),p.normalize(),c.push(p.x,p.y,p.z),l.push(P+b,x)}if(v>0){let L=(v-1)*y;for(let P=0;P<s;P++){let O=L+P,k=L+P+1,J=v*y+P,I=v*y+P+1;a.push(O,k,J),a.push(k,I,J)}}}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var zt=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],_=0,y=[],p=n/2,m=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function v(){let S=new F,A=new F,T=0,x=(t-e)/n;for(let b=0;b<=r;b++){let L=[],P=b/r,O=P*(t-e)+e;for(let k=0;k<=s;k++){let J=k/s,I=J*c+o,W=Math.sin(I),ee=Math.cos(I);A.x=O*W,A.y=-P*n+p,A.z=O*ee,u.push(A.x,A.y,A.z),S.set(W,x,ee).normalize(),f.push(S.x,S.y,S.z),d.push(J,1-P),L.push(_++)}y.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let P=y[L][b],O=y[L+1][b],k=y[L+1][b+1],J=y[L][b+1];(e>0||L!==0)&&(h.push(P,O,J),T+=3),(t>0||L!==r-1)&&(h.push(O,k,J),T+=3)}l.addGroup(m,T,0),m+=T}function E(S){let A=_,T=new Re,x=new F,b=0,L=S===!0?e:t,P=S===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*P,0),f.push(0,P,0),d.push(.5,.5),_++;let O=_;for(let k=0;k<=s;k++){let I=k/s*c+o,W=Math.cos(I),ee=Math.sin(I);x.x=L*ee,x.y=p*P,x.z=L*W,u.push(x.x,x.y,x.z),f.push(0,P,0),T.x=W*.5+.5,T.y=ee*.5*P+.5,d.push(T.x,T.y),_++}for(let k=0;k<s;k++){let J=A+k,I=O+k;S===!0?h.push(I,I+1,J):h.push(I+1,I,J),b+=3}l.addGroup(m,b,S===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sa=class i extends zt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ra=class i extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new F,S=new F,A=new F;for(let T=0;T<t.length;T+=3)d(t[T+0],E),d(t[T+1],S),d(t[T+2],A),c(E,S,A,v)}function c(v,E,S,A){let T=A+1,x=[];for(let b=0;b<=T;b++){x[b]=[];let L=v.clone().lerp(S,b/T),P=E.clone().lerp(S,b/T),O=T-b;for(let k=0;k<=O;k++)k===0&&b===T?x[b][k]=L:x[b][k]=L.clone().lerp(P,k/O)}for(let b=0;b<T;b++)for(let L=0;L<2*(T-b)-1;L++){let P=Math.floor(L/2);L%2===0?(f(x[b][P+1]),f(x[b+1][P]),f(x[b][P])):(f(x[b][P+1]),f(x[b+1][P+1]),f(x[b+1][P]))}}function l(v){let E=new F;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(v),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){let v=new F;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let S=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(S,1-A)}_(),u()}function u(){for(let v=0;v<a.length;v+=6){let E=a[v+0],S=a[v+2],A=a[v+4],T=Math.max(E,S,A),x=Math.min(E,S,A);T>.9&&x<.1&&(E<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,E){let S=v*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function _(){let v=new F,E=new F,S=new F,A=new F,T=new Re,x=new Re,b=new Re;for(let L=0,P=0;L<r.length;L+=9,P+=6){v.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),S.set(r[L+6],r[L+7],r[L+8]),T.set(a[P+0],a[P+1]),x.set(a[P+2],a[P+3]),b.set(a[P+4],a[P+5]),A.copy(v).add(E).add(S).divideScalar(3);let O=p(A);y(T,P+0,v,O),y(x,P+2,E,O),y(b,P+4,S,O)}}function y(v,E,S,A){A<0&&v.x===1&&(a[E]=v.x-1),S.x===0&&S.z===0&&(a[E]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Re:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,c=new ut;for(let d=0;d<=e;d++){let _=d/e;s[d]=this.getTangentAt(_,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qs=class extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zo=class extends Qs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ou=new F,Bu=new F,Nc=new Ah,Uc=new Ah,Fc=new Ah,ci=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Bu.subVectors(s[0],s[1]).add(s[0]),l=Bu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ou.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ou),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),_<1e-4&&(_=y),p<1e-4&&(p=y),Nc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,_,y,p),Uc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,_,y,p),Fc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,_,y,p)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Uc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Fc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Nc.calc(c),Uc.calc(c),Fc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Op(i,e){let t=1-i;return t*t*e}function Bp(i,e){return 2*(1-i)*i*e}function zp(i,e){return i*i*e}function kr(i,e,t,n){return Op(i,e)+Bp(i,t)+zp(i,n)}function Hp(i,e){let t=1-i;return t*t*t*e}function kp(i,e){let t=1-i;return 3*t*t*i*e}function Gp(i,e){return 3*(1-i)*i*i*e}function Vp(i,e){return i*i*i*e}function Gr(i,e,t,n,s){return Hp(i,e)+kp(i,t)+Gp(i,n)+Vp(i,s)}var aa=class extends Bn{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(e,s.x,r.x,a.x,o.x),Gr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},er=class extends Bn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(e,s.x,r.x,a.x,o.x),Gr(e,s.y,r.y,a.y,o.y),Gr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends Bn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends Bn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Bn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(e,s.x,r.x,a.x),kr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Bn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(e,s.x,r.x,a.x),kr(e,s.y,r.y,a.y),kr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(zu(o,c.x,l.x,h.x,u.x),zu(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},ko=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:ci,CubicBezierCurve:aa,CubicBezierCurve3:er,EllipseCurve:Qs,LineCurve:oa,LineCurve3:Ho,QuadraticBezierCurve:la,QuadraticBezierCurve3:ca,SplineCurve:ha}),Go=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ko[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},os=class extends Go{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oa(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new la(this.currentPoint.clone(),new Re(e,t),new Re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new aa(this.currentPoint.clone(),new Re(e,t),new Re(n,s),new Re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Qs(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nn=class extends os{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new os().fromJSON(s))}return this}};function Wp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Gf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Jp(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let f=t;f<s;f+=t){let d=i[f],_=i[f+1];d<o&&(o=d),_<c&&(c=_),d>h&&(h=d),_>u&&(u=_)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ua(r,a,t,o,c,l,0),a}function Gf(i,e,t,n,s){let r;if(s===am(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Hu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Hu(a/n|0,i[a],i[a+1],r);return r&&tr(r,r.next)&&(da(r),r=r.next),r}function ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(tr(t,t.next)||Bt(t.prev,t,t.next)===0)){if(da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ua(i,e,t,n,s,r,a){if(!i)return;!a&&r&&em(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Xp(i,n,s,r):qp(i)){e.push(c.i,i.i,l.i),da(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Yp(ls(i),e),ua(i,e,t,n,s,r,2)):a===2&&Zp(i,e,t,n,s,r):ua(ls(i),e,t,n,s,r,1);break}}}function qp(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=d&&Or(s,o,r,c,a,l,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Xp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Bt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),_=Math.min(h,u,f),y=Math.max(o,c,l),p=Math.max(h,u,f),m=Wc(d,_,e,t,n),v=Wc(y,p,e,t,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=m&&S&&S.z<=v;){if(E.x>=d&&E.x<=y&&E.y>=_&&E.y<=p&&E!==s&&E!==a&&Or(o,h,c,u,l,f,E.x,E.y)&&Bt(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=d&&S.x<=y&&S.y>=_&&S.y<=p&&S!==s&&S!==a&&Or(o,h,c,u,l,f,S.x,S.y)&&Bt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=m;){if(E.x>=d&&E.x<=y&&E.y>=_&&E.y<=p&&E!==s&&E!==a&&Or(o,h,c,u,l,f,E.x,E.y)&&Bt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=y&&S.y>=_&&S.y<=p&&S!==s&&S!==a&&Or(o,h,c,u,l,f,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Yp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!tr(n,s)&&Wf(n,t,t.next,s)&&fa(n,s)&&fa(s,n)&&(e.push(n.i,t.i,s.i),da(t),da(t.next),t=i=s),t=t.next}while(t!==i);return ls(t)}function Zp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&im(a,o)){let c=qf(a,o);a=ls(a,a.next),c=ls(c,c.next),ua(a,e,t,n,s,r,0),ua(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Jp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Gf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(nm(l))}s.sort($p);for(let r=0;r<s.length;r++)t=Kp(s[r],t);return t}function $p(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Kp(i,e){let t=jp(i,e);if(!t)return e;let n=qf(t,i);return ls(n,n.next),ls(t,t.next)}function jp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(tr(i,t))return t;do{if(tr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Vf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);fa(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Qp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Qp(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function em(i,e,t,n){let s=i;do s.z===0&&(s.z=Wc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tm(s)}function tm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Wc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function nm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Vf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Or(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Vf(i,e,t,n,s,r,a,o)}function im(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!sm(i,e)&&(fa(i,e)&&fa(e,i)&&rm(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||tr(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function tr(i,e){return i.x===e.x&&i.y===e.y}function Wf(i,e,t,n){let s=vo(Bt(i,e,t)),r=vo(Bt(i,e,n)),a=vo(Bt(t,n,i)),o=vo(Bt(t,n,e));return!!(s!==r&&a!==o||s===0&&yo(i,t,e)||r===0&&yo(i,n,e)||a===0&&yo(t,i,n)||o===0&&yo(t,e,n))}function yo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vo(i){return i>0?1:i<0?-1:0}function sm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fa(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function rm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qf(i,e){let t=qc(i.i,i.x,i.y),n=qc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hu(i,e,t,n){let s=qc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function am(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Xc=class{static triangulate(e,t,n=2){return Wp(e,t,n)}},Kn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ku(e),Gu(n,e);let a=e.length;t.forEach(ku);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Gu(n,t[c]);let o=Xc.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ku(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var xn=class i extends Tt{constructor(e=new nn([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:om,E,S=!1,A,T,x,b;if(m){E=m.getSpacedPoints(h),S=!0,f=!1;let te=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,te),T=new F,x=new F,b=new F}f||(p=0,d=0,_=0,y=0);let L=o.extractPoints(l),P=L.shape,O=L.holes;if(!Kn.isClockWise(P)){P=P.reverse();for(let te=0,ae=O.length;te<ae;te++){let _e=O[te];Kn.isClockWise(_e)&&(O[te]=_e.reverse())}}function J(te){let _e=10000000000000001e-36,Y=te[0];for(let ue=1;ue<=te.length;ue++){let Fe=ue%te.length,Ce=te[Fe],de=Ce.x-Y.x,We=Ce.y-Y.y,Ve=de*de+We*We,B=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(Y.x),Math.abs(Y.y)),xe=_e*B*B;if(Ve<=xe){te.splice(Fe,1),ue--;continue}Y=Ce}}J(P),O.forEach(J);let I=O.length,W=P;for(let te=0;te<I;te++){let ae=O[te];P=P.concat(ae)}function ee(te,ae,_e){return ae||rt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ae,_e)}let Z=P.length;function ce(te,ae,_e){let Y,ue,Fe,Ce=te.x-ae.x,de=te.y-ae.y,We=_e.x-te.x,Ve=_e.y-te.y,B=Ce*Ce+de*de,xe=Ce*Ve-de*We;if(Math.abs(xe)>Number.EPSILON){let Me=Math.sqrt(B),Ie=Math.sqrt(We*We+Ve*Ve),pe=ae.x-de/Me,U=ae.y+Ce/Me,z=_e.x-Ve/Ie,H=_e.y+We/Ie,M=((z-pe)*Ve-(H-U)*We)/(Ce*Ve-de*We);Y=pe+Ce*M-te.x,ue=U+de*M-te.y;let g=Y*Y+ue*ue;if(g<=2)return new Re(Y,ue);Fe=Math.sqrt(g/2)}else{let Me=!1;Ce>Number.EPSILON?We>Number.EPSILON&&(Me=!0):Ce<-Number.EPSILON?We<-Number.EPSILON&&(Me=!0):Math.sign(de)===Math.sign(Ve)&&(Me=!0),Me?(Y=-de,ue=Ce,Fe=Math.sqrt(B)):(Y=Ce,ue=de,Fe=Math.sqrt(B/2))}return new Re(Y/Fe,ue/Fe)}let Q=[];for(let te=0,ae=W.length,_e=ae-1,Y=te+1;te<ae;te++,_e++,Y++)_e===ae&&(_e=0),Y===ae&&(Y=0),Q[te]=ce(W[te],W[_e],W[Y]);let le=[],oe,Ne=Q.concat();for(let te=0,ae=I;te<ae;te++){let _e=O[te];oe=[];for(let Y=0,ue=_e.length,Fe=ue-1,Ce=Y+1;Y<ue;Y++,Fe++,Ce++)Fe===ue&&(Fe=0),Ce===ue&&(Ce=0),oe[Y]=ce(_e[Y],_e[Fe],_e[Ce]);le.push(oe),Ne=Ne.concat(oe)}let Oe;if(p===0)Oe=Kn.triangulateShape(W,O);else{let te=[],ae=[];for(let _e=0;_e<p;_e++){let Y=_e/p,ue=d*Math.cos(Y*Math.PI/2),Fe=_*Math.sin(Y*Math.PI/2)+y;for(let Ce=0,de=W.length;Ce<de;Ce++){let We=ee(W[Ce],Q[Ce],Fe);Te(We.x,We.y,-ue),Y===0&&te.push(We)}for(let Ce=0,de=I;Ce<de;Ce++){let We=O[Ce];oe=le[Ce];let Ve=[];for(let B=0,xe=We.length;B<xe;B++){let Me=ee(We[B],oe[B],Fe);Te(Me.x,Me.y,-ue),Y===0&&Ve.push(Me)}Y===0&&ae.push(Ve)}}Oe=Kn.triangulateShape(te,ae)}let j=Oe.length,he=_+y;for(let te=0;te<Z;te++){let ae=f?ee(P[te],Ne[te],he):P[te];S?(x.copy(A.normals[0]).multiplyScalar(ae.x),T.copy(A.binormals[0]).multiplyScalar(ae.y),b.copy(E[0]).add(x).add(T),Te(b.x,b.y,b.z)):Te(ae.x,ae.y,0)}for(let te=1;te<=h;te++)for(let ae=0;ae<Z;ae++){let _e=f?ee(P[ae],Ne[ae],he):P[ae];S?(x.copy(A.normals[te]).multiplyScalar(_e.x),T.copy(A.binormals[te]).multiplyScalar(_e.y),b.copy(E[te]).add(x).add(T),Te(b.x,b.y,b.z)):Te(_e.x,_e.y,u/h*te)}for(let te=p-1;te>=0;te--){let ae=te/p,_e=d*Math.cos(ae*Math.PI/2),Y=_*Math.sin(ae*Math.PI/2)+y;for(let ue=0,Fe=W.length;ue<Fe;ue++){let Ce=ee(W[ue],Q[ue],Y);Te(Ce.x,Ce.y,u+_e)}for(let ue=0,Fe=O.length;ue<Fe;ue++){let Ce=O[ue];oe=le[ue];for(let de=0,We=Ce.length;de<We;de++){let Ve=ee(Ce[de],oe[de],Y);S?Te(Ve.x,Ve.y+E[h-1].y,E[h-1].x+_e):Te(Ve.x,Ve.y,u+_e)}}}Se(),Ae();function Se(){let te=s.length/3;if(f){let ae=0,_e=Z*ae;for(let Y=0;Y<j;Y++){let ue=Oe[Y];it(ue[2]+_e,ue[1]+_e,ue[0]+_e)}ae=h+p*2,_e=Z*ae;for(let Y=0;Y<j;Y++){let ue=Oe[Y];it(ue[0]+_e,ue[1]+_e,ue[2]+_e)}}else{for(let ae=0;ae<j;ae++){let _e=Oe[ae];it(_e[2],_e[1],_e[0])}for(let ae=0;ae<j;ae++){let _e=Oe[ae];it(_e[0]+Z*h,_e[1]+Z*h,_e[2]+Z*h)}}n.addGroup(te,s.length/3-te,0)}function Ae(){let te=s.length/3,ae=0;ge(W,ae),ae+=W.length;for(let _e=0,Y=O.length;_e<Y;_e++){let ue=O[_e];ge(ue,ae),ae+=ue.length}n.addGroup(te,s.length/3-te,1)}function ge(te,ae){let _e=te.length;for(;--_e>=0;){let Y=_e,ue=_e-1;ue<0&&(ue=te.length-1);for(let Fe=0,Ce=h+p*2;Fe<Ce;Fe++){let de=Z*Fe,We=Z*(Fe+1),Ve=ae+Y+de,B=ae+ue+de,xe=ae+ue+We,Me=ae+Y+We;Ee(Ve,B,xe,Me)}}}function Te(te,ae,_e){c.push(te),c.push(ae),c.push(_e)}function it(te,ae,_e){be(te),be(ae),be(_e);let Y=s.length/3,ue=v.generateTopUV(n,s,Y-3,Y-2,Y-1);Pe(ue[0]),Pe(ue[1]),Pe(ue[2])}function Ee(te,ae,_e,Y){be(te),be(ae),be(Y),be(ae),be(_e),be(Y);let ue=s.length/3,Fe=v.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);Pe(Fe[0]),Pe(Fe[1]),Pe(Fe[3]),Pe(Fe[1]),Pe(Fe[2]),Pe(Fe[3])}function be(te){s.push(c[te*3+0]),s.push(c[te*3+1]),s.push(c[te*3+2])}function Pe(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ko[s.type]().fromJSON(s)),new i(n,e.options)}},om={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Re(r,a),new Re(o,c),new Re(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],_=e[s*3+2],y=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Re(a,1-c),new Re(l,1-u),new Re(f,1-_),new Re(y,1-m)]:[new Re(o,1-c),new Re(h,1-u),new Re(d,1-_),new Re(p,1-m)]}};function lm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var pa=class i extends ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},cs=class i extends Tt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new F,f=new Re,d=new F,_=new F,y=new F,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-p,d.z=m*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(_)}for(let v=0;v<=t;v++){let E=n+v*h*s,S=Math.sin(E),A=Math.cos(E);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*S,u.y=e[T].y,u.z=e[T].x*A,a.push(u.x,u.y,u.z),f.x=v/t,f.y=T/(e.length-1),o.push(f.x,f.y);let x=c[3*T+0]*S,b=c[3*T+1],L=c[3*T+0]*A;l.push(x,b,L)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let S=E+v*e.length,A=S,T=S+e.length,x=S+e.length+1,b=S+1;r.push(A,T,b),r.push(x,b,T)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Xi=class i extends ra{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yn=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],_=[],y=[],p=[];for(let m=0;m<h;m++){let v=m*f-a;for(let E=0;E<l;E++){let S=E*u-r;_.push(S,-v,0),y.push(0,0,1),p.push(E/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let E=v+l*m,S=v+l*(m+1),A=v+1+l*(m+1),T=v+1+l*m;d.push(E,S,T),d.push(S,A,T)}this.setIndex(d),this.setAttribute("position",new ot(_,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ma=class i extends Tt{constructor(e=new nn([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(r,3)),this.setAttribute("uv",new ot(a,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,_=f.holes;Kn.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=_.length;p<m;p++){let v=_[p];Kn.isClockWise(v)===!0&&(_[p]=v.reverse())}let y=Kn.triangulateShape(d,_);for(let p=0,m=_.length;p<m;p++){let v=_[p];d=d.concat(v)}for(let p=0,m=d.length;p<m;p++){let v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=y.length;p<m;p++){let v=y[p],E=v[0]+u,S=v[1]+u,A=v[2]+u;n.push(E,S,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return cm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function cm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ct=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,f=new F,d=[],_=[],y=[],p=[];for(let m=0;m<=n;m++){let v=[],E=m/n,S=a+E*o,A=e*Math.cos(S),T=Math.sqrt(e*e-A*A),x=0;m===0&&a===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let L=b/t,P=s+L*r;u.x=-T*Math.cos(P),u.y=A,u.z=T*Math.sin(P),_.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),p.push(L+x,1-E),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let E=h[m][v+1],S=h[m][v],A=h[m+1][v],T=h[m+1][v+1];(m!==0||a>0)&&d.push(E,S,T),(m!==n-1||c<Math.PI)&&d.push(S,A,T)}this.setIndex(d),this.setAttribute("position",new ot(_,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yt=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new F,d=new F,_=new F;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),l.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),_.subVectors(d,f).normalize(),h.push(_.x,_.y,_.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,E=(s+1)*(y-1)+p,S=(s+1)*y+p;c.push(m,v,S),c.push(v,E,S)}this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var hs=class i extends Tt{constructor(e=new ca(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,c=new F,l=new Re,h=new F,u=[],f=[],d=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function y(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),v(),m()}function p(E){h=e.getPointAt(E/t,h);let S=a.normals[E],A=a.binormals[E];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,b=Math.sin(x),L=-Math.cos(x);c.x=L*S.x+b*A.x,c.y=L*S.y+b*A.y,c.z=L*S.z+b*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=t;E++)for(let S=1;S<=s;S++){let A=(s+1)*(E-1)+(S-1),T=(s+1)*E+(S-1),x=(s+1)*E+S,b=(s+1)*(E-1)+S;_.push(A,T,b),_.push(T,x,b)}}function v(){for(let E=0;E<=t;E++)for(let S=0;S<=s;S++)l.x=E/t,l.y=S/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ga=class extends Vn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vu(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=xs(i[t]);for(let s in n)e[s]=n[s]}return e}function Vu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Xf={clone:xs,merge:vn},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vo=class extends hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ht=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xt=class extends Ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _a=class extends Vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=el,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wo=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qo=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Br(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function dm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Wu(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function pm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kc:r=e,o=2*t-n;break;case Gc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kc:a=e,c=2*n-t;break;case Gc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),y=_*_,p=y*_,m=-f*p+2*f*y-f*_,v=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*_+1,E=(-1-d)*p+(1.5+d)*y+.5*_,S=d*p-d*y;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+v*a[l+A]+E*a[c+A]+S*a[u+A];return r}},Yo=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Zo=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jo=class extends Yi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-t)/(s-t),y=1-_;for(let p=0;p!==o;++p)r[p]=a[l+p]*y+a[c+p]*_;return r}let f=o*2,d=e-1;for(let _=0;_!==o;++_){let y=a[l+_],p=a[c+_],m=d*f+_*2,v=u[m],E=u[m+1],S=e*f+_*2,A=h[S],T=h[S+1],x=gm(n,t,v,A,s);r[_]=Yf(x,y,E,T,p)}return r}};function Yf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function mm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function gm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Yf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=mm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vi(t,this.TimeBufferType),this.values=Vi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vi(e.times,Array),values:Vi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Br(e.settings)&&(n.settings={inTangents:Vi(e.settings.inTangents,Array),outTangents:Vi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case Do:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break;case zc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Br(this.settings)&&(qu(this.settings.inTangents,e),qu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Br(this.settings)&&(Xu(this.settings.inTangents,e),Xu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){rt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ep(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let _=0;_!==n;++_){let y=t[u+_];if(y!==t[f+_]||y!==t[d+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Br(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Do;var Ri=class extends Pn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Vr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};xa.prototype.ValueTypeName="color";var nr=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};nr.prototype.ValueTypeName="number";var $o=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)tn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Zi=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}};Zi.prototype.ValueTypeName="quaternion";Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Pn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Vr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Ji.prototype.ValueTypeName="vector";var ya=class{constructor(e="",t=-1,n=[],s=Af){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(xm(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=dm(c);c=Wu(c,1,h),l=Wu(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new nr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _m(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return nr;case"vector":case"vector2":case"vector3":case"vector4":return Ji;case"color":return xa;case"quaternion":return Zi;case"bool":case"boolean":return Ri;case"string":return Ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function xm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_m(i.type);if(i.times===void 0){let n=[],s=[];pm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Br(i.settings)&&(t.settings={inTangents:Vi(i.settings.inTangents,Float32Array),outTangents:Vi(i.settings.outTangents,Float32Array)}),t}var Yc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Yu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Yu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ko=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],_=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new Ko,us=class{constructor(e){this.manager=e!==void 0?e:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};us.DEFAULT_MATERIAL_NAME="__DEFAULT";var Si={},Zc=class extends Error{constructor(e,t){super(e),this.response=t}},va=class extends us{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yc.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Si[e]!==void 0){Si[e].push({onLoad:t,onProgress:n,onError:s});return}Si[e]=[],Si[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&nt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Si[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,_=d!==0,y=0,p=new ReadableStream({start(m){v();function v(){u.read().then(({done:E,value:S})=>{if(E)m.close();else{y+=S.byteLength;let A=new ProgressEvent("progress",{lengthComputable:_,loaded:y,total:d});for(let T=0,x=h.length;T<x;T++){let b=h[T];b.onProgress&&b.onProgress(A)}m.enqueue(S),v()}},E=>{m.error(E)})}}});return new Response(p)}else throw new Zc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(_=>d.decode(_))}}}).then(l=>{Yc.add(`file:${e}`,l);let h=Si[e];delete Si[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Si[e];if(h===void 0)throw this.manager.itemError(e),l;delete Si[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ir=class extends vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cn=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Oc=new ut,Zu=new F,Ju=new F,Ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zu),Ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ju),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Oc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ws||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mo=new F,So=new tn,ai=new F,Sa=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mo,So,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Mo,So,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new F,$u=new Re,Ku=new Re,wt=class extends Sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,$u,Ku),t.subVectors(Ku,$u)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Jc=class extends Ma{constructor(){super(new wt(90,1,.5,500)),this.isPointLightShadow=!0}},Pi=class extends ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ea=class extends Sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$c=class extends Ma{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ut=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var zs=-90,Hs=1,sr=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wt(zs,Hs,e,t);s.layers=this.layers,this.add(s);let r=new wt(zs,Hs,e,t);r.layers=this.layers,this.add(r);let a=new wt(zs,Hs,e,t);a.layers=this.layers,this.add(a);let o=new wt(zs,Hs,e,t);o.layers=this.layers,this.add(o);let c=new wt(zs,Hs,e,t);c.layers=this.layers,this.add(c);let l=new wt(zs,Hs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},jo=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ch="\\[\\]\\.:\\/",ym=new RegExp("["+Ch+"]","g"),Ph="[^"+Ch+"]",vm="[^"+Ch.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",Ph),Sm=/(WCOD+)?/.source.replace("WCOD",vm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),Tm=new RegExp("^"+Mm+Sm+Em+bm+"$"),wm=["material","materials","bones","map"],Kc=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ym,"")}static parseTrackName(e){let t=Tm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Kc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mv=new Float32Array(1);var ju=new ut,fs=class{constructor(e,t,n=0,s=1/0){this.ray=new as(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ju.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ju),this}intersectObject(e,t=!0,n=[]){return jc(e,this,n,t),n.sort(Qu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)jc(e[s],this,n,t);return n.sort(Qu),n}};function Qu(i,e){return i.distance-e.distance}function jc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)jc(r[a],e,t,!0)}}var Qc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},ef=new Re,Qo=class{constructor(e=new Re(1/0,1/0),t=new Re(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ef.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ef).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var ba=class{constructor(){this.type="ShapePath",this.color=new Ge,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new os,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(c,l){let h=!1,u=l.length;for(let f=0,d=u-1;f<u;d=f++){let _=l[f],y=l[d];_.y>c.y!=y.y>c.y&&c.x<(y.x-_.x)*(c.y-_.y)/(y.y-_.y)+_.x&&(h=!h)}return h}function t(c,l){let h=l.getCenter(new Re);if(e(h,c))return h;let u=h.y,f=[],d=c.length;for(let _=0;_<d;_++){let y=c[_],p=c[(_+1)%d];if(y.y>u!=p.y>u){let m=y.x+(u-y.y)*(p.x-y.x)/(p.y-y.y);f.push(m)}}return f.length>1&&(f.sort((_,y)=>_-y),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(nt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(c=>c!==0):(c=>(c&1)!==0),r=[];for(let c of this.subPaths){let l=c.getPoints();if(l.length<3)continue;let h=Kn.area(l);if(h===0)continue;let u=new Qo;for(let f=0;f<l.length;f++)u.expandByPoint(l[f]);r.push({subPath:c,points:l,boundingBox:u,interiorPoint:t(l,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((c,l)=>l.absArea-c.absArea);for(let c=0;c<r.length;c++){let l=r[c],h=0;for(let u=c-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(l.boundingBox)&&e(l.interiorPoint,f.points)){l.container=f.exclude?f.container:f,h=f.winding,l.winding+=h;break}}s(l.winding)===s(h)&&(l.exclude=!0)}for(let c of r)c.exclude||(c.role=c.container===null||c.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let c of r){if(c.exclude||c.role!=="outer")continue;let l=new nn;l.curves=c.subPath.curves,a.push(l),o.set(c,l)}for(let c of r){if(c.exclude||c.role!=="hole")continue;let l=o.get(c.container);if(!l)continue;let h=new os;h.curves=c.subPath.curves,l.holes.push(h)}return a}};function Ih(i,e,t,n){let s=Am(n);switch(t){case gh:return i*e;case ol:return i*e/s.components*s.byteLength;case ll:return i*e/s.components*s.byteLength;case Ki:return i*e*2/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case _h:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case hl:return i*e*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:case pl:return Math.max(i,16)*Math.max(e,8)/4;case ul:case dl:return Math.max(i,8)*Math.max(e,8)/2;case ml:case gl:case xl:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:case Ia:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ul:case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case La:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Am(i){switch(i){case In:case fh:return{byteLength:1,components:1};case lr:case dh:case ni:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case ti:case sl:case zn:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cm(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<u.length;d++){let _=u[f],y=u[d];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,_=u.length;d<_;d++){let y=u[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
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
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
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
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qm=`#define PI 3.141592653589793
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
} // validated`,e0=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g0=`#ifdef USE_GRADIENTMAP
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
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,A0=`uniform sampler2D dfgLUT;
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
}`,R0=`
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z0=`#if defined( USE_POINTS_UV )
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
#endif`,H0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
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
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j0=`#ifdef USE_NORMALMAP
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
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pg=`float getShadowMask() {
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
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform float backgroundBlurriness;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,Bg=`#define DISTANCE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,$g=`#define NORMAL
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
}`,Kg=`#define PHONG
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
}`,jg=`#define PHONG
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
}`,Qg=`#define STANDARD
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
}`,e_=`#define STANDARD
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
}`,t_=`#define TOON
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
}`,n_=`#define TOON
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
}`,i_=`uniform float size;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,a_=`uniform vec3 color;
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
}`,o_=`uniform float rotation;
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
}`,l_=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Pm,alphahash_pars_fragment:Im,alphamap_fragment:Lm,alphamap_pars_fragment:Dm,alphatest_fragment:Nm,alphatest_pars_fragment:Um,aomap_fragment:Fm,aomap_pars_fragment:Om,batching_pars_vertex:Bm,batching_vertex:zm,begin_vertex:Hm,beginnormal_vertex:km,bsdfs:Gm,iridescence_fragment:Vm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:Zm,color_fragment:Jm,color_pars_fragment:$m,color_pars_vertex:Km,color_vertex:jm,common:Qm,defaultnormal_vertex:e0,displacementmap_pars_vertex:t0,displacementmap_vertex:n0,emissivemap_fragment:i0,emissivemap_pars_fragment:s0,colorspace_fragment:r0,colorspace_pars_fragment:a0,envmap_fragment:o0,envmap_common_pars_fragment:l0,envmap_pars_fragment:c0,envmap_pars_vertex:h0,envmap_physical_pars_fragment:M0,envmap_vertex:u0,fog_vertex:f0,fog_pars_vertex:d0,fog_fragment:p0,fog_pars_fragment:m0,gradientmap_pars_fragment:g0,lightmap_pars_fragment:_0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:y0,lights_pars_begin:v0,lights_toon_fragment:S0,lights_toon_pars_fragment:E0,lights_phong_fragment:b0,lights_phong_pars_fragment:T0,lights_physical_fragment:w0,lights_physical_pars_fragment:A0,lights_fragment_begin:R0,lights_fragment_maps:C0,lights_fragment_end:P0,lightprobes_pars_fragment:I0,logdepthbuf_fragment:L0,logdepthbuf_pars_fragment:D0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:U0,map_fragment:F0,map_pars_fragment:O0,map_particle_fragment:B0,map_particle_pars_fragment:z0,metalnessmap_fragment:H0,metalnessmap_pars_fragment:k0,morphinstance_vertex:G0,morphcolor_vertex:V0,morphnormal_vertex:W0,morphtarget_pars_vertex:q0,morphtarget_vertex:X0,normal_fragment_begin:Y0,normal_fragment_maps:Z0,normal_pars_fragment:J0,normal_pars_vertex:$0,normal_vertex:K0,normalmap_pars_fragment:j0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:tg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:sg,premultiplied_alpha_fragment:rg,project_vertex:ag,dithering_fragment:og,dithering_pars_fragment:lg,roughnessmap_fragment:cg,roughnessmap_pars_fragment:hg,shadowmap_pars_fragment:ug,shadowmap_pars_vertex:fg,shadowmap_vertex:dg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:_g,skinnormal_vertex:xg,specularmap_fragment:yg,specularmap_pars_fragment:vg,tonemapping_fragment:Mg,tonemapping_pars_fragment:Sg,transmission_fragment:Eg,transmission_pars_fragment:bg,uv_pars_fragment:Tg,uv_pars_vertex:wg,uv_vertex:Ag,worldpos_vertex:Rg,background_vert:Cg,background_frag:Pg,backgroundCube_vert:Ig,backgroundCube_frag:Lg,cube_vert:Dg,cube_frag:Ng,depth_vert:Ug,depth_frag:Fg,distance_vert:Og,distance_frag:Bg,equirect_vert:zg,equirect_frag:Hg,linedashed_vert:kg,linedashed_frag:Gg,meshbasic_vert:Vg,meshbasic_frag:Wg,meshlambert_vert:qg,meshlambert_frag:Xg,meshmatcap_vert:Yg,meshmatcap_frag:Zg,meshnormal_vert:Jg,meshnormal_frag:$g,meshphong_vert:Kg,meshphong_frag:jg,meshphysical_vert:Qg,meshphysical_frag:e_,meshtoon_vert:t_,meshtoon_frag:n_,points_vert:i_,points_frag:s_,shadow_vert:r_,shadow_frag:a_,sprite_vert:o_,sprite_frag:l_},Ye={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},di={basic:{uniforms:vn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:vn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:vn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:vn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:vn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Ge(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:vn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:vn([Ye.points,Ye.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:vn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:vn([Ye.common,Ye.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:vn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:vn([Ye.sprite,Ye.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:vn([Ye.common,Ye.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:vn([Ye.lights,Ye.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};di.physical={uniforms:vn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Gl={r:0,b:0,g:0},c_=new ut,_d=new ct;_d.set(-1,0,0,0,1,0,0,0,1);function h_(i,e,t,n,s,r){let a=new Ge(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function d(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let S=v.backgroundBlurriness>0;E=e.get(E,S)}return E}function _(v){let E=!1,S=d(v);S===null?p(a,o):S&&S.isColor&&(p(S,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,E){let S=d(E);S&&S.isCubeTexture?(l===void 0&&(l=new Xe(new Cn(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:xs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(c_.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_d),l.material.toneMapped=_t.getTransfer(S.colorSpace)!==Et,(h!==S||u!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Xe(new yn(2,2),new hi({name:"BackgroundMaterial",uniforms:xs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=_t.getTransfer(S.colorSpace)!==Et,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,E){v.getRGB(Gl,Rh(i)),t.buffers.color.setClear(Gl.r,Gl.g,Gl.b,E,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:_,addToRenderList:y,dispose:m}}function u_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(O,k,J,I,W){let ee=!1,Z=u(O,I,J,k);r!==Z&&(r=Z,l(r.object)),ee=d(O,I,J,W),ee&&_(O,I,J,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,S(O,k,J,I),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,k,J,I){let W=I.wireframe===!0,ee=n[k.id];ee===void 0&&(ee={},n[k.id]=ee);let Z=O.isInstancedMesh===!0?O.id:0,ce=ee[Z];ce===void 0&&(ce={},ee[Z]=ce);let Q=ce[J.id];Q===void 0&&(Q={},ce[J.id]=Q);let le=Q[W];return le===void 0&&(le=f(c()),Q[W]=le),le}function f(O){let k=[],J=[],I=[];for(let W=0;W<t;W++)k[W]=0,J[W]=0,I[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:J,attributeDivisors:I,object:O,attributes:{},index:null}}function d(O,k,J,I){let W=r.attributes,ee=k.attributes,Z=0,ce=J.getAttributes();for(let Q in ce)if(ce[Q].location>=0){let oe=W[Q],Ne=ee[Q];if(Ne===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(Ne=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(Ne=O.instanceColor)),oe===void 0||oe.attribute!==Ne||Ne&&oe.data!==Ne.data)return!0;Z++}return r.attributesNum!==Z||r.index!==I}function _(O,k,J,I){let W={},ee=k.attributes,Z=0,ce=J.getAttributes();for(let Q in ce)if(ce[Q].location>=0){let oe=ee[Q];oe===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor));let Ne={};Ne.attribute=oe,oe&&oe.data&&(Ne.data=oe.data),W[Q]=Ne,Z++}r.attributes=W,r.attributesNum=Z,r.index=I}function y(){let O=r.newAttributes;for(let k=0,J=O.length;k<J;k++)O[k]=0}function p(O){m(O,0)}function m(O,k){let J=r.newAttributes,I=r.enabledAttributes,W=r.attributeDivisors;J[O]=1,I[O]===0&&(i.enableVertexAttribArray(O),I[O]=1),W[O]!==k&&(i.vertexAttribDivisor(O,k),W[O]=k)}function v(){let O=r.newAttributes,k=r.enabledAttributes;for(let J=0,I=k.length;J<I;J++)k[J]!==O[J]&&(i.disableVertexAttribArray(J),k[J]=0)}function E(O,k,J,I,W,ee,Z){Z===!0?i.vertexAttribIPointer(O,k,J,W,ee):i.vertexAttribPointer(O,k,J,I,W,ee)}function S(O,k,J,I){y();let W=I.attributes,ee=J.getAttributes(),Z=k.defaultAttributeValues;for(let ce in ee){let Q=ee[ce];if(Q.location>=0){let le=W[ce];if(le===void 0&&(ce==="instanceMatrix"&&O.instanceMatrix&&(le=O.instanceMatrix),ce==="instanceColor"&&O.instanceColor&&(le=O.instanceColor)),le!==void 0){let oe=le.normalized,Ne=le.itemSize,Oe=e.get(le);if(Oe===void 0)continue;let j=Oe.buffer,he=Oe.type,Se=Oe.bytesPerElement,Ae=he===i.INT||he===i.UNSIGNED_INT||le.gpuType===sl;if(le.isInterleavedBufferAttribute){let ge=le.data,Te=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,it=le.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ee=0;Ee<Q.locationSize;Ee++)m(Q.location+Ee,ge.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ee=0;Ee<Q.locationSize;Ee++)p(Q.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ee=0;Ee<Q.locationSize;Ee++)E(Q.location+Ee,Ne/Q.locationSize,he,oe,Te*Se,(it+Ne/Q.locationSize*Ee)*Se,Ae)}else{if(le.isInstancedBufferAttribute){for(let ge=0;ge<Q.locationSize;ge++)m(Q.location+ge,le.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ge=0;ge<Q.locationSize;ge++)p(Q.location+ge);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ge=0;ge<Q.locationSize;ge++)E(Q.location+ge,Ne/Q.locationSize,he,oe,Ne*Se,Ne/Q.locationSize*ge*Se,Ae)}}else if(Z!==void 0){let oe=Z[ce];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(Q.location,oe);break;case 3:i.vertexAttrib3fv(Q.location,oe);break;case 4:i.vertexAttrib4fv(Q.location,oe);break;default:i.vertexAttrib1fv(Q.location,oe)}}}}v()}function A(){L();for(let O in n){let k=n[O];for(let J in k){let I=k[J];for(let W in I){let ee=I[W];for(let Z in ee)h(ee[Z].object),delete ee[Z];delete I[W]}}delete n[O]}}function T(O){if(n[O.id]===void 0)return;let k=n[O.id];for(let J in k){let I=k[J];for(let W in I){let ee=I[W];for(let Z in ee)h(ee[Z].object),delete ee[Z];delete I[W]}}delete n[O.id]}function x(O){for(let k in n){let J=n[k];for(let I in J){let W=J[I];if(W[O.id]===void 0)continue;let ee=W[O.id];for(let Z in ee)h(ee[Z].object),delete ee[Z];delete W[O.id]}}}function b(O){for(let k in n){let J=n[k],I=O.isInstancedMesh===!0?O.id:0,W=J[I];if(W!==void 0){for(let ee in W){let Z=W[ee];for(let ce in Z)h(Z[ce].object),delete Z[ce];delete W[ee]}delete J[I],Object.keys(J).length===0&&delete n[k]}}}function L(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function f_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Wn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==In&&x!==zn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(nt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:S,maxSamples:A,samples:T}}function p_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new $n,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let _=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,E=v*4,S=m.clippingState||null;c.value=S,S=h(_,f,E,d);for(let A=0;A!==E;++A)S[A]=t[A];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,_){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=c.value,_!==!0||p===null){let m=d+y*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,S=d;E!==y;++E,S+=4)a.copy(u[E]).applyMatrix4(v,o),a.normal.toArray(p,S),p[S+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Fa=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:ps});r.uniforms.tEquirect.value=t;let a=new Xe(s,r),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=on),new sr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Jf=256,m_=3,g_=20,xd=256,yd=16,__=3,x_=new F,y_=new Ge,ur=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sr(1,10,null),this._boxMesh=new Xe(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=x_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,_=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(y_));let p=new sr(n,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=_,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jf,bh(e))}_fromTexture(e,t){e.mapping===gs||e.mapping===or?this._setSize(e.image.length===0?Jf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$f(e,!1,!1),n=Math.log2(e)-m_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$f(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===gs||e.mapping===or?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=v_(),this._integrationMaterial=M_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/yd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-__)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=S_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function $f(i,e,t){return new Fa(i,{minFilter:Ii,generateMipmaps:e,type:ni,colorSpace:Wr,depthBuffer:t})}function Oa(i,e,t){return new hi({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:hn,blending:ps,depthTest:!1,depthWrite:!1})}function v_(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xd}u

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
	`)}function M_(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yd}},`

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
	`)}function S_(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g_}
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
	`)}function Kf(){return Oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jf(){return Oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function E_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===tl||d===nl)if(e.has(f)){let _=e.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let y=new Fa(_.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,_=d===tl||d===nl,y=d===gs||d===or;if(_||y){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ur(i)),p=_?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return _&&v&&v.height>0||y&&v&&c(v)?(n===null&&(n=new ur(i)),p=_?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===tl?f.mapping=gs:d===nl&&(f.mapping=or),f}function c(f){let d=0,_=6;for(let y=0;y<_;y++)f[y]!==void 0&&d++;return d===_}function l(f){let d=f.target;d.removeEventListener("dispose",l);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function b_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ss("WebGLRenderer: "+n+" extension not supported."),s}}}function T_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function l(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(_){let y=_.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function u(_){let y=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let v=y!==null?y.array.length:p.array.length/3-1,E=p.count>=65535?Jr:rs,S=new E(Math.ceil(v/3)*6,1),A=S.array;if(y!==null){let x=y.array;m=y.version;for(let b=0,L=0;b<v;b+=3){let P=x[b+0],O=x[b+1],k=x[b+2];A[L++]=P,A[L++]=O,A[L++]=O,A[L++]=k,A[L++]=k,A[L++]=P}}else{m=p.version;for(let x=0,b=0;x<v;x+=3){let L=x+0,P=x+1,O=x+2;A[b++]=L,A[b++]=P,A[b++]=P,A[b++]=O,A[b++]=O,A[b++]=L}}S.version=m;let T=r.get(_);T&&e.remove(T),r.set(_,S)}function f(_){let y=r.get(_);if(y){let p=_.index;p!==null&&y.version<p.version&&u(_)}else u(_);return r.get(_)}function d(){for(let _ in s){let y=s[_].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function w_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let p=0;p<d;p++)y+=f[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function A_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function R_(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;d===!0&&(E=1),_===!0&&(E=2),y===!0&&(E=3);let S=o.attributes.position.count*E,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*A*4*u),x=new Zr(T,S,A,u);x.type=zn,x.needsUpdate=!0;let b=E*4;for(let P=0;P<u;P++){let O=p[P],k=m[P],J=v[P],I=S*A*4*P;for(let W=0;W<O.count;W++){let ee=W*b;d===!0&&(s.fromBufferAttribute(O,W),T[I+ee+0]=s.x,T[I+ee+1]=s.y,T[I+ee+2]=s.z,T[I+ee+3]=0),_===!0&&(s.fromBufferAttribute(k,W),T[I+ee+4]=s.x,T[I+ee+5]=s.y,T[I+ee+6]=s.z,T[I+ee+7]=0),y===!0&&(s.fromBufferAttribute(J,W),T[I+ee+8]=s.x,T[I+ee+9]=s.y,T[I+ee+10]=s.z,T[I+ee+11]=J.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Re(S,A)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let _=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function C_(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var P_={[rh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[Ta]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function I_(i,e,t,n,s,r){let a=new On(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Tt;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));let u=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xe(h,u),d=new Ea(-1,1,1,-1,0,1),_=null,y=null,p=!1,m,v=null,E=[],S=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),c!==null&&c.setSize(A,T);for(let x=0;x<E.length;x++){let b=E[x];b.setSize&&b.setSize(A,T)}},this.setEffects=function(A){E=A,S=E.length>0&&E[0].isRenderPass===!0;let T=a.width,x=a.height;E.length>0&&o===null&&(o=new On(T,x,{type:ni,depthBuffer:!1,stencilBuffer:!1}),c=new On(T,x,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(L=>L.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new Ai(T,x),r===!0&&(l.format=Li,l.type=_s)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let L=0;L<E.length;L++){let P=E[L];P.setSize&&P.setSize(T,x),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(A,T){if(p||A.toneMapping===ui&&E.length===0)return!1;if(v=T,T!==null){let x=T.width,b=T.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return S===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=ui,!0},this.hasRenderPass=function(){return S},this.end=function(A,T){A.toneMapping=m,p=!0;let x=a,b=o;for(let L=0;L<E.length;L++){let P=E[L];P.enabled!==!1&&(P.render(A,b,x,T),P.needsSwap!==!1&&(x=b,b=b===o?c:o))}if(_!==A.outputColorSpace||y!==A.toneMapping){_=A.outputColorSpace,y=A.toneMapping,u.defines={},_t.getTransfer(_)===Et&&(u.defines.SRGB_TRANSFER="");let L=P_[y];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(v),A.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var vd=new wn,Md=new Ai(1,1),Sd=new na(1),Ed=new Zr,bd=new Fo,Td=new ta,Qf=[],ed=[],td=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qf[s];if(r===void 0&&(r=new Float32Array(s),Qf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ql(i,e){let t=ed[e];t===void 0&&(t=new Int32Array(e),ed[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function F_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),Jt(t,n)}}function O_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),Jt(t,n)}}function B_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;td.set(n),i.uniformMatrix4fv(this.addr,!1,td),Jt(t,n)}}function z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function V_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Xl(i){return i.version===0&&(i.compareFunction=vh,i.needsUpdate=!0),i}function Y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xl(Md):r=vd,t.setTexture2D(e||r,s)}function Z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bd,s)}function J_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xl(Sd):r=Td,t.setTextureCube(e||r,s)}function $_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ed,s)}function K_(i){switch(i){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return U_;case 35674:return F_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return z_;case 35667:case 35671:return H_;case 35668:case 35672:return k_;case 35669:case 35673:return G_;case 5125:return V_;case 36294:return W_;case 36295:return q_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return $_}}function j_(i,e){i.uniform1fv(this.addr,e)}function Q_(i,e){let t=fr(e,this.size,2);i.uniform2fv(this.addr,t)}function ex(i,e){let t=fr(e,this.size,3);i.uniform3fv(this.addr,t)}function tx(i,e){let t=fr(e,this.size,4);i.uniform4fv(this.addr,t)}function nx(i,e){let t=fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ix(i,e){let t=fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sx(i,e){let t=fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rx(i,e){i.uniform1iv(this.addr,e)}function ax(i,e){i.uniform2iv(this.addr,e)}function ox(i,e){i.uniform3iv(this.addr,e)}function lx(i,e){i.uniform4iv(this.addr,e)}function cx(i,e){i.uniform1uiv(this.addr,e)}function hx(i,e){i.uniform2uiv(this.addr,e)}function ux(i,e){i.uniform3uiv(this.addr,e)}function fx(i,e){i.uniform4uiv(this.addr,e)}function dx(i,e,t){let n=this.cache,s=e.length,r=ql(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xl(Md):a=vd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function px(i,e,t){let n=this.cache,s=e.length,r=ql(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bd,r[a])}function mx(i,e,t){let n=this.cache,s=e.length,r=ql(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xl(Sd):a=Td;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function gx(i,e,t){let n=this.cache,s=e.length,r=ql(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ed,r[a])}function _x(i){switch(i){case 5126:return j_;case 35664:return Q_;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K_(t.type)}},Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_x(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function sd(i,e){i.seq.push(e),i.map[e.id]=e}function xx(i,e,t){let n=i.name,s=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),a=Lh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){sd(t,l===void 0?new Nh(o,i,e):new Uh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Fh(o),sd(t,u)),t=u}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);xx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function rd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yx=37297,vx=0;function Mx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ad=new ct;function Sx(i){_t._getMatrix(ad,_t.workingColorSpace,i);let e=`mat3( ${ad.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function od(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Mx(i.getShaderSource(e),o)}else return r}function Ex(i,e){let t=Sx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bx={[rh]:"Linear",[ah]:"Reinhard",[oh]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[Ta]:"Neutral",[ch]:"Custom"};function Tx(i,e){let t=bx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vl=new F;function wx(){_t.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),e=Vl.y.toFixed(4),t=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function Rx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ua(i){return i!==""}function ld(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(Px,Ix)}function Ix(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Oh(t)}var Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(Lx,Dx)}function Dx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Nx={[ds]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function Ux(i){return Nx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fx={[or]:"ENVMAP_MODE_REFRACTION"};function Ox(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bx={[el]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[bf]:"ENVMAP_BLENDING_ADD"};function zx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bx[i.combine]||"ENVMAP_BLENDING_NONE"}function Hx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ux(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ox(t),u=zx(t),f=Ax(t),d=Rx(r),_=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ua).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ua).join(`
`),p.length>0&&(p+=`
`)):(y=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),p=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?dt.tonemapping_pars_fragment:"",t.toneMapping!==ui?Tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Ex("linearToOutputTexel",t.outputColorSpace),wx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ua).join(`
`)),a=Oh(a),a=ld(a,t),a=cd(a,t),o=Oh(o),o=ld(o,t),o=cd(o,t),a=hd(a),o=hd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+y+a,E=m+p+o,S=rd(s,s.VERTEX_SHADER,v),A=rd(s,s.FRAGMENT_SHADER,E);s.attachShader(_,S),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(S)||"",J=s.getShaderInfoLog(A)||"",I=O.trim(),W=k.trim(),ee=J.trim(),Z=!0,ce=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,A);else{let Q=od(s,S,"vertex"),le=od(s,A,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+Q+`
`+le)}else I!==""?nt("WebGLProgram: Program Info Log:",I):(W===""||ee==="")&&(ce=!1);ce&&(P.diagnostics={runnable:Z,programLog:I,vertexShader:{log:W,prefix:y},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(S),s.deleteShader(A),x=new hr(s,_),b=Cx(s,_)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,yx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=A,this}var kx=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zh(e),t.set(e,n)),n}},zh=class{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}};function Gx(i){return i===Ki||i===Ia||i===La}function Vx(i,e,t,n,s,r){let a=new Zs,o=new Bh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function _(x,b,L,P,O,k){let J=P.fog,I=O.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,ee=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=e.get(x.envMap||W,ee),ce=f[x.type],Q=n.precision;x.precision!==null&&(Q=n.getMaxPrecision(x.precision),Q!==x.precision&&nt("WebGLProgram.getParameters:",x.precision,"not supported, using",Q,"instead."));let le=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,oe=le!==void 0?le.length:0,Ne=0;I.morphAttributes.position!==void 0&&(Ne=1),I.morphAttributes.normal!==void 0&&(Ne=2),I.morphAttributes.color!==void 0&&(Ne=3);let Oe,j,he,Se;if(ce){let Be=di[ce];Oe=Be.vertexShader,j=Be.fragmentShader}else{Oe=x.vertexShader,j=x.fragmentShader;let Be=o.getVertexShaderStage(x),me=o.getFragmentShaderStage(x);o.update(x,Be,me),he=Be.id,Se=me.id}let Ae=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Te=O.isInstancedMesh===!0,it=O.isBatchedMesh===!0,Ee=!!x.map,be=!!x.matcap,Pe=!!Z,te=Pe&&Z.isPMREMTexture===!0,ae=!!x.aoMap,_e=!!x.lightMap,Y=!!x.bumpMap&&x.wireframe===!1,ue=!!x.normalMap,Fe=!!x.displacementMap,Ce=!!x.emissiveMap,de=!!x.metalnessMap,We=!!x.roughnessMap,Ve=x.anisotropy>0,B=x.clearcoat>0,xe=x.diffuseRoughness>0,Me=x.dispersion>0,Ie=x.retroreflectivity>0,pe=x.iridescence>0,U=x.sheen>0,z=x.transmission>0,H=Ve&&!!x.anisotropyMap,M=B&&!!x.clearcoatMap,g=B&&!!x.clearcoatNormalMap,R=B&&!!x.clearcoatRoughnessMap,$=xe&&!!x.diffuseRoughnessMap,X=pe&&!!x.iridescenceMap,D=pe&&!!x.iridescenceThicknessMap,q=U&&!!x.sheenColorMap,G=U&&!!x.sheenRoughnessMap,N=!!x.specularMap,ie=!!x.specularColorMap,C=!!x.specularIntensityMap,K=z&&!!x.transmissionMap,se=z&&!!x.thicknessMap,we=!!x.gradientMap,ve=!!x.alphaMap,ye=x.alphaTest>0,qe=!!x.alphaHash,tt=!!x.extensions,Le=ui;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(Le=i.toneMapping);let $e=te?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,st={shaderID:ce,shaderType:x.type,shaderName:x.name,vertexShader:Oe,fragmentShader:j,defines:x.defines,customVertexShaderID:he,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Q,batching:it,batchingColor:it&&O._colorsTexture!==null,instancing:Te,instancingColor:Te&&O.instanceColor!==null,instancingMorph:Te&&O.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ee,matcap:be,envMap:Pe,envMapMode:Pe&&Z.mapping,envMapPMREM:te,envMapMaxLod:te?$e.length-1:null,envMapSize:te?$e[0].width:null,aoMap:ae,lightMap:_e,bumpMap:Y,normalMap:ue,displacementMap:Fe,emissiveMap:Ce,normalMapObjectSpace:ue&&x.normalMapType===Cf,normalMapTangentSpace:ue&&x.normalMapType===Da,packedNormalMap:ue&&x.normalMapType===Da&&Gx(x.normalMap.format),metalnessMap:de,roughnessMap:We,anisotropy:Ve,anisotropyMap:H,clearcoat:B,clearcoatMap:M,clearcoatNormalMap:g,clearcoatRoughnessMap:R,diffuseRoughness:xe,diffuseRoughnessMap:$,dispersion:Me,retroreflection:Ie,iridescence:pe,iridescenceMap:X,iridescenceThicknessMap:D,sheen:U,sheenColorMap:q,sheenRoughnessMap:G,specularMap:N,specularColorMap:ie,specularIntensityMap:C,transmission:z,transmissionMap:K,thicknessMap:se,gradientMap:we,opaque:x.transparent===!1&&x.blending===ar&&x.alphaToCoverage===!1,alphaMap:ve,alphaTest:ye,alphaHash:qe,combine:x.combine,mapUv:Ee&&d(x.map.channel),aoMapUv:ae&&d(x.aoMap.channel),lightMapUv:_e&&d(x.lightMap.channel),bumpMapUv:Y&&d(x.bumpMap.channel),normalMapUv:ue&&d(x.normalMap.channel),displacementMapUv:Fe&&d(x.displacementMap.channel),emissiveMapUv:Ce&&d(x.emissiveMap.channel),metalnessMapUv:de&&d(x.metalnessMap.channel),roughnessMapUv:We&&d(x.roughnessMap.channel),anisotropyMapUv:H&&d(x.anisotropyMap.channel),clearcoatMapUv:M&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:g&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:X&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:D&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:q&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:G&&d(x.sheenRoughnessMap.channel),specularMapUv:N&&d(x.specularMap.channel),specularColorMapUv:ie&&d(x.specularColorMap.channel),specularIntensityMapUv:C&&d(x.specularIntensityMap.channel),transmissionMapUv:K&&d(x.transmissionMap.channel),thicknessMapUv:se&&d(x.thicknessMap.channel),alphaMapUv:ve&&d(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ue||Ve),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(Ee||ve),fog:!!J,useFog:x.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&ue===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Ne,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ee&&x.map.isVideoTexture===!0&&_t.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:Ce&&x.emissiveMap.isVideoTexture===!0&&_t.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:tt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&x.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)b.push(L),b.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=f[x.type],L;if(b){let P=di[b];L=Xf.clone(P.uniforms)}else L=x.uniforms;return L}function E(x,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new Hx(i,b,x,s),l.push(L),h.set(b,L)),L}function S(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:l,dispose:T}}function Wx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,y,p,m){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:_,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:m},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=_,v.materialVariant=a(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=p,v.group=m),e++,v}function c(f,d,_,y,p,m,v){v.reversedDepth===!0&&(p=-p);let E=o(f,d,_,y,p,m);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):t.push(E)}function l(f,d,_,y,p,m){let v=o(f,d,_,y,p,m);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||qx),n.length>1&&n.sort(d||fd),s.length>1&&s.sort(d||fd)}function u(){for(let f=e,d=i.length;f<d;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Xx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new dd,i.set(n,[a])):s>=r.length?(a=new dd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ge};break;case"SpotLight":t={position:new F,direction:new F,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Zx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Jx=0;function $x(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kx(i){let e=new Yx,t=Zx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new ut,a=new ut;function o(l){let h=0,u=0,f=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,_=0,y=0,p=0,m=0,v=0,E=0,S=0,A=0,T=0,x=0,b=0,L=0,P=0;l.sort($x);for(let k=0,J=l.length;k<J;k++){let I=l[k],W=I.color,ee=I.intensity,Z=I.distance,ce=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ki?ce=I.shadow.map.texture:ce=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=W.r*ee,u+=W.g*ee,f+=W.b*ee;else if(I.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(I.sh.coefficients[Q],ee);P++}else if(I.isSunLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let le=I.shadow,oe=t.get(I);oe.shadowIntensity=le.intensity,oe.shadowBias=le.bias,oe.shadowNormalBias=le.normalBias,oe.shadowRadius=le.radius,oe.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[_]=oe,n.sunShadowMap[_]=ce;let Ne=le.getViewportCount();for(let Oe=0;Oe<Ne;Oe++)n.sunShadowMatrix[y+Oe]=le.getMatrix(Oe),n.sunShadowCascade[y+Oe]=le._cascadeData[Oe];y+=Ne,_++}n.sun[d]=Q,d++}else if(I.isDirectionalLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let le=I.shadow,oe=t.get(I);oe.shadowIntensity=le.intensity,oe.shadowBias=le.bias,oe.shadowNormalBias=le.normalBias,oe.shadowRadius=le.radius,oe.shadowMapSize=le.mapSize,n.directionalShadow[p]=oe,n.directionalShadowMap[p]=ce,n.directionalShadowMatrix[p]=I.shadow.matrix,A++}n.directional[p]=Q,p++}else if(I.isSpotLight){let Q=e.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(W).multiplyScalar(ee),Q.distance=Z,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[v]=Q;let le=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,le.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[v]=le.matrix,I.castShadow){let oe=t.get(I);oe.shadowIntensity=le.intensity,oe.shadowBias=le.bias,oe.shadowNormalBias=le.normalBias,oe.shadowRadius=le.radius,oe.shadowMapSize=le.mapSize,n.spotShadow[v]=oe,n.spotShadowMap[v]=ce,x++}v++}else if(I.isRectAreaLight){let Q=e.get(I);Q.color.copy(W).multiplyScalar(ee),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=Q,E++}else if(I.isPointLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let le=I.shadow,oe=t.get(I);oe.shadowIntensity=le.intensity,oe.shadowBias=le.bias,oe.shadowNormalBias=le.normalBias,oe.shadowRadius=le.radius,oe.shadowMapSize=le.mapSize,oe.shadowCameraNear=le.camera.near,oe.shadowCameraFar=le.camera.far,n.pointShadow[m]=oe,n.pointShadowMap[m]=ce,n.pointShadowMatrix[m]=I.shadow.matrix,T++}n.point[m]=Q,m++}else if(I.isHemisphereLight){let Q=e.get(I);Q.skyColor.copy(I.color).multiplyScalar(ee),Q.groundColor.copy(I.groundColor).multiplyScalar(ee),n.hemi[S]=Q,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let O=n.hash;(O.sunLength!==d||O.directionalLength!==p||O.pointLength!==m||O.spotLength!==v||O.rectAreaLength!==E||O.hemiLength!==S||O.numSunShadows!==_||O.numDirectionalShadows!==A||O.numPointShadows!==T||O.numSpotShadows!==x||O.numSpotMaps!==b||O.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,O.sunLength=d,O.directionalLength=p,O.pointLength=m,O.spotLength=v,O.rectAreaLength=E,O.hemiLength=S,O.numSunShadows=_,O.numDirectionalShadows=A,O.numPointShadows=T,O.numSpotShadows=x,O.numSpotMaps=b,O.numLightProbes=P,n.version=Jx++)}function c(l,h){let u=0,f=0,d=0,_=0,y=0,p=0,m=h.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){let S=l[v];if(S.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(S.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),_++}else if(S.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function pd(i){let e=new Kx(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function jx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pd(i),e.set(s,[o])):r>=a.length?(o=new pd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ey=`uniform sampler2D shadow_pass;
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
}`,ty=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],ny=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],md=new ut,Na=new F,Dh=new F;function iy(i,e,t){let n=new qi,s=new Re,r=new Re,a=new bt,o=new Wo,c=new qo,l={},h=t.maxTextureSize,u={[$i]:hn,[hn]:$i,[un]:un},f=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Qx,fragmentShader:ey}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new Tt;_.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Xe(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let m=this.type;this.render=function(T,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===sf&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ps),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let J=m!==this.type;J&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(W=>W.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,W=T.length;I<W;I++){let ee=T[I],Z=ee.shadow;if(Z===void 0){nt("WebGLShadowMap:",ee,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ce=Z.getFrameExtents();s.multiply(ce),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,Z.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=Q,Z.map===null||J===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===rr){if(ee.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new On(s.x,s.y,{format:Ki,type:ni,minFilter:on,magFilter:on,generateMipmaps:!1}),Z.map.texture.name=ee.name+".shadowMap",Z.map.depthTexture=new Ai(s.x,s.y,zn),Z.map.depthTexture.name=ee.name+".shadowMapDepth",Z.map.depthTexture.format=Ti,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=en,Z.map.depthTexture.magFilter=en}else ee.isPointLight?(Z.map=new Fa(s.x),Z.map.depthTexture=new na(s.x,ti)):(Z.map=new On(s.x,s.y),Z.map.depthTexture=new Ai(s.x,s.y,ti)),Z.map.depthTexture.name=ee.name+".shadowMap",Z.map.depthTexture.format=Ti,this.type===ds?(Z.map.depthTexture.compareFunction=Q?yh:xh,Z.map.depthTexture.minFilter=on,Z.map.depthTexture.magFilter=on):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=en,Z.map.depthTexture.magFilter=en);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let le=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();ee.isPointLight!==!0&&Z.updateMatrices(ee,b);let oe=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:b.layers;for(let Ne=0;Ne<le;Ne++){let Oe=Z.getCamera(Ne);if(ee.isPointLight){let j=Z.camera,he=Z.matrix,Se=ee.distance||j.far;Se!==j.far&&(j.far=Se,j.updateProjectionMatrix()),Na.setFromMatrixPosition(ee.matrixWorld),j.position.copy(Na),Dh.copy(j.position),Dh.add(ty[Ne]),j.up.copy(ny[Ne]),j.lookAt(Dh),j.updateMatrixWorld(),he.makeTranslation(-Na.x,-Na.y,-Na.z),md.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(md,j.coordinateSystem,j.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,Ne),i.clear();else{Ne===0&&(i.setRenderTarget(Z.map),i.clear());let j=Z.getViewport(Ne);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(a)}n=Z.getFrustum(Ne),S(x,b,Oe,ee,oe,this.type)}Z.isPointLightShadow!==!0&&this.type===rr&&v(Z,b),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,P,O)};function v(T,x){let b=e.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new On(s.x,s.y,{format:Ki,type:ni}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,b,d,y,null)}function E(T,x,b,L){let P=null,O=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)P=O;else if(P=b.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=P.uuid,J=x.uuid,I=l[k];I===void 0&&(I={},l[k]=I);let W=I[J];W===void 0&&(W=P.clone(),I[J]=W,x.addEventListener("dispose",A)),P=W}if(P.visible=x.visible,P.wireframe=x.wireframe,L===rr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=i.properties.get(P);k.light=b}return P}function S(T,x,b,L,P,O){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===rr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let I=e.update(T),W=T.material;if(Array.isArray(W)){let ee=I.groups;for(let Z=0,ce=ee.length;Z<ce;Z++){let Q=ee[Z],le=W[Q.materialIndex];if(le&&le.visible){let oe=E(T,le,L,O);T.onBeforeShadow(i,T,x,b,I,oe,Q),i.renderBufferDirect(b,null,I,oe,T,Q),T.onAfterShadow(i,T,x,b,I,oe,Q)}}}else if(W.visible){let ee=E(T,W,L,O);T.onBeforeShadow(i,T,x,b,I,ee,null),i.renderBufferDirect(b,null,I,ee,T,null),T.onAfterShadow(i,T,x,b,I,ee,null)}}let J=T.children;for(let I=0,W=J.length;I<W;I++)S(J[I],x,b,L,P,O)}function A(T){T.target.removeEventListener("dispose",A);for(let b in l){let L=l[b],P=T.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function sy(i,e){function t(){let C=!1,K=new bt,se=null,we=new bt(0,0,0,0);return{setMask:function(ve){se!==ve&&!C&&(i.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){C=ve},setClear:function(ve,ye,qe,tt,Le){Le===!0&&(ve*=tt,ye*=tt,qe*=tt),K.set(ve,ye,qe,tt),we.equals(K)===!1&&(i.clearColor(ve,ye,qe,tt),we.copy(K))},reset:function(){C=!1,se=null,we.set(-1,0,0,0)}}}function n(){let C=!1,K=!1,se=null,we=null,ve=null;return{setReversed:function(ye){if(K!==ye){let qe=e.get("EXT_clip_control");ye?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),K=ye;let tt=ve;ve=null,this.setClear(tt)}},getReversed:function(){return K},setTest:function(ye){ye?ge(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(ye){se!==ye&&!C&&(i.depthMask(ye),se=ye)},setFunc:function(ye){if(K&&(ye=zf[ye]),we!==ye){switch(ye){case To:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=ye}},setLocked:function(ye){C=ye},setClear:function(ye){ve!==ye&&(ve=ye,K&&(ye=1-ye),i.clearDepth(ye))},reset:function(){C=!1,se=null,we=null,ve=null,K=!1}}}function s(){let C=!1,K=null,se=null,we=null,ve=null,ye=null,qe=null,tt=null,Le=null;return{setTest:function($e){C||($e?ge(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function($e){K!==$e&&!C&&(i.stencilMask($e),K=$e)},setFunc:function($e,st,Be){(se!==$e||we!==st||ve!==Be)&&(i.stencilFunc($e,st,Be),se=$e,we=st,ve=Be)},setOp:function($e,st,Be){(ye!==$e||qe!==st||tt!==Be)&&(i.stencilOp($e,st,Be),ye=$e,qe=st,tt=Be)},setLocked:function($e){C=$e},setClear:function($e){Le!==$e&&(i.clearStencil($e),Le=$e)},reset:function(){C=!1,K=null,se=null,we=null,ve=null,ye=null,qe=null,tt=null,Le=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,_=[],y=null,p=!1,m=null,v=null,E=null,S=null,A=null,T=null,x=null,b=new Ge(0,0,0),L=0,P=!1,O=null,k=null,J=null,I=null,W=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ce=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Z=ce>=1):Q.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Z=ce>=2);let le=null,oe={},Ne=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),j=new bt().fromArray(Ne),he=new bt().fromArray(Oe);function Se(C,K,se,we){let ve=new Uint8Array(4),ye=i.createTexture();i.bindTexture(C,ye),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<se;qe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(K+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return ye}let Ae={};Ae[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(Gs),Y(!1),ue(eh),ge(i.CULL_FACE),ae(ps);function ge(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Te(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function it(C,K){return f[C]!==K?(i.bindFramebuffer(C,K),f[C]=K,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=K),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Ee(C,K){let se=_,we=!1;if(C){se=d.get(K),se===void 0&&(se=[],d.set(K,se));let ve=C.textures;if(se.length!==ve.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,qe=ve.length;ye<qe;ye++)se[ye]=i.COLOR_ATTACHMENT0+ye;se.length=ve.length,we=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,we=!0);we&&i.drawBuffers(se)}function be(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let Pe={[ms]:i.FUNC_ADD,[af]:i.FUNC_SUBTRACT,[of]:i.FUNC_REVERSE_SUBTRACT};Pe[lf]=i.MIN,Pe[cf]=i.MAX;let te={[hf]:i.ZERO,[uf]:i.ONE,[ff]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[gf]:i.DST_COLOR,[pf]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[mf]:i.ONE_MINUS_DST_ALPHA,[yf]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[Mf]:i.CONSTANT_ALPHA,[Sf]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(C,K,se,we,ve,ye,qe,tt,Le,$e){if(C===ps){p===!0&&(Te(i.BLEND),p=!1);return}if(p===!1&&(ge(i.BLEND),p=!0),C!==rf){if(C!==m||$e!==P){if((v!==ms||A!==ms)&&(i.blendEquation(i.FUNC_ADD),v=ms,A=ms),$e)switch(C){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",C);break}else switch(C){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",C);break}E=null,S=null,T=null,x=null,b.set(0,0,0),L=0,m=C,P=$e}return}ve=ve||K,ye=ye||se,qe=qe||we,(K!==v||ve!==A)&&(i.blendEquationSeparate(Pe[K],Pe[ve]),v=K,A=ve),(se!==E||we!==S||ye!==T||qe!==x)&&(i.blendFuncSeparate(te[se],te[we],te[ye],te[qe]),E=se,S=we,T=ye,x=qe),(tt.equals(b)===!1||Le!==L)&&(i.blendColor(tt.r,tt.g,tt.b,Le),b.copy(tt),L=Le),m=C,P=!1}function _e(C,K){C.side===un?Te(i.CULL_FACE):ge(i.CULL_FACE);let se=C.side===hn;K&&(se=!se),Y(se),C.blending===ar&&C.transparent===!1?ae(ps):ae(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let we=C.stencilWrite;o.setTest(we),we&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ce(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(C){O!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),O=C)}function ue(C){C!==tf?(ge(i.CULL_FACE),C!==k&&(C===eh?i.cullFace(i.BACK):C===nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),k=C}function Fe(C){C!==J&&(Z&&i.lineWidth(C),J=C)}function Ce(C,K,se){C?(ge(i.POLYGON_OFFSET_FILL),(I!==K||W!==se)&&(I=K,W=se,a.getReversed()&&(K=-K,se=-se),i.polygonOffset(K,se))):Te(i.POLYGON_OFFSET_FILL)}function de(C){C?ge(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function We(C){C===void 0&&(C=i.TEXTURE0+ee-1),le!==C&&(i.activeTexture(C),le=C)}function Ve(C,K,se){se===void 0&&(le===null?se=i.TEXTURE0+ee-1:se=le);let we=oe[se];we===void 0&&(we={type:void 0,texture:void 0},oe[se]=we),(we.type!==C||we.texture!==K)&&(le!==se&&(i.activeTexture(se),le=se),i.bindTexture(C,K||Ae[C]),we.type=C,we.texture=K)}function B(){let C=oe[le];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(C){rt("WebGLState:",C)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(C){rt("WebGLState:",C)}}function Ie(){try{i.texSubImage2D(...arguments)}catch(C){rt("WebGLState:",C)}}function pe(){try{i.texSubImage3D(...arguments)}catch(C){rt("WebGLState:",C)}}function U(){try{i.compressedTexSubImage2D(...arguments)}catch(C){rt("WebGLState:",C)}}function z(){try{i.compressedTexSubImage3D(...arguments)}catch(C){rt("WebGLState:",C)}}function H(){try{i.texStorage2D(...arguments)}catch(C){rt("WebGLState:",C)}}function M(){try{i.texStorage3D(...arguments)}catch(C){rt("WebGLState:",C)}}function g(){try{i.texImage2D(...arguments)}catch(C){rt("WebGLState:",C)}}function R(){try{i.texImage3D(...arguments)}catch(C){rt("WebGLState:",C)}}function $(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function X(C,K){u[C]!==K&&(i.pixelStorei(C,K),u[C]=K)}function D(C){j.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),j.copy(C))}function q(C){he.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),he.copy(C))}function G(C,K){let se=l.get(K);se===void 0&&(se=new WeakMap,l.set(K,se));let we=se.get(C);we===void 0&&(we=i.getUniformBlockIndex(K,C.name),i.uniformBlockBinding(K,we,we),se.set(C,we))}function N(C,K,se){let ve=l.get(K).get(C);c[ve]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,se),c[ve]=se)}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},le=null,oe={},f={},c={},d=new WeakMap,_=[],y=null,p=!1,m=null,v=null,E=null,S=null,A=null,T=null,x=null,b=new Ge(0,0,0),L=0,P=!1,O=null,k=null,J=null,I=null,W=null,j.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Te,bindFramebuffer:it,drawBuffers:Ee,useProgram:be,setBlending:ae,setMaterial:_e,setFlipSided:Y,setCullFace:ue,setLineWidth:Fe,setPolygonOffset:Ce,setScissorTest:de,activeTexture:We,bindTexture:Ve,unbindTexture:B,compressedTexImage2D:xe,compressedTexImage3D:Me,texImage2D:g,texImage3D:R,pixelStorei:X,getParameter:$,updateUBOMapping:G,uniformBlockBinding:N,texStorage2D:H,texStorage3D:M,texSubImage2D:Ie,texSubImage3D:pe,compressedTexSubImage2D:U,compressedTexSubImage3D:z,scissor:D,viewport:q,reset:ie}}function ry(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,h=new WeakMap,u=new Set,f,d=new WeakMap,_=new Set,y=new FinalizationRegistry(M=>_.delete(M)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,g){return p?new OffscreenCanvas(M,g):Xr("canvas")}function v(M,g,R){let $=1,X=H(M);if((X.width>R||X.height>R)&&($=R/Math.max(X.width,X.height)),$<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let D=Math.floor($*X.width),q=Math.floor($*X.height);f===void 0&&(f=m(D,q));let G=g?m(D,q):f;return G.width=D,G.height=q,G.getContext("2d").drawImage(M,0,0,D,q),nt("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+D+"x"+q+")."),G}else return"data"in M&&nt("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),M;return M}function E(M){return M.generateMipmaps}function S(M){i.generateMipmap(M)}function A(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(M,g,R,$,X,D=!1){if(M!==null){if(i[M]!==void 0)return i[M];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let q;$&&(q=e.get("EXT_texture_norm16"),q||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=g;if(g===i.RED&&(R===i.FLOAT&&(G=i.R32F),R===i.HALF_FLOAT&&(G=i.R16F),R===i.UNSIGNED_BYTE&&(G=i.R8),R===i.UNSIGNED_SHORT&&q&&(G=q.R16_EXT),R===i.SHORT&&q&&(G=q.R16_SNORM_EXT)),g===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(G=i.R8UI),R===i.UNSIGNED_SHORT&&(G=i.R16UI),R===i.UNSIGNED_INT&&(G=i.R32UI),R===i.BYTE&&(G=i.R8I),R===i.SHORT&&(G=i.R16I),R===i.INT&&(G=i.R32I)),g===i.RG&&(R===i.FLOAT&&(G=i.RG32F),R===i.HALF_FLOAT&&(G=i.RG16F),R===i.UNSIGNED_BYTE&&(G=i.RG8),R===i.UNSIGNED_SHORT&&q&&(G=q.RG16_EXT),R===i.SHORT&&q&&(G=q.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(G=i.RG8UI),R===i.UNSIGNED_SHORT&&(G=i.RG16UI),R===i.UNSIGNED_INT&&(G=i.RG32UI),R===i.BYTE&&(G=i.RG8I),R===i.SHORT&&(G=i.RG16I),R===i.INT&&(G=i.RG32I)),g===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(G=i.RGB8UI),R===i.UNSIGNED_SHORT&&(G=i.RGB16UI),R===i.UNSIGNED_INT&&(G=i.RGB32UI),R===i.BYTE&&(G=i.RGB8I),R===i.SHORT&&(G=i.RGB16I),R===i.INT&&(G=i.RGB32I)),g===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),R===i.UNSIGNED_INT&&(G=i.RGBA32UI),R===i.BYTE&&(G=i.RGBA8I),R===i.SHORT&&(G=i.RGBA16I),R===i.INT&&(G=i.RGBA32I)),g===i.RGB&&(R===i.UNSIGNED_SHORT&&q&&(G=q.RGB16_EXT),R===i.SHORT&&q&&(G=q.RGB16_SNORM_EXT),R===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),g===i.RGBA){let N=D?qr:_t.getTransfer(X);R===i.FLOAT&&(G=i.RGBA32F),R===i.HALF_FLOAT&&(G=i.RGBA16F),R===i.UNSIGNED_BYTE&&(G=N===Et?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT&&q&&(G=q.RGBA16_EXT),R===i.SHORT&&q&&(G=q.RGBA16_SNORM_EXT),R===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function x(M,g){let R;return M?g===null||g===ti||g===_s?R=i.DEPTH24_STENCIL8:g===zn?R=i.DEPTH32F_STENCIL8:g===lr&&(R=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===ti||g===_s?R=i.DEPTH_COMPONENT24:g===zn?R=i.DEPTH_COMPONENT32F:g===lr&&(R=i.DEPTH_COMPONENT16),R}function b(M,g){return E(M)===!0||M.isFramebufferTexture&&M.minFilter!==en&&M.minFilter!==on?Math.log2(Math.max(g.width,g.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?g.mipmaps.length:1}function L(M){let g=new WeakRef(M);n.get(M).__ref=g,_.add(g),y.register(M,g,g)}function P(M){let g=n.get(M).__ref;g!==void 0&&(_.delete(g),y.unregister(g))}function O(M){J(M.target)}function k(M){I(M.target)}function J(M){M.removeEventListener("dispose",O),P(M),ee(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&u.delete(M)}function I(M){M.removeEventListener("dispose",k),P(M),ce(M)}function W(){for(let M of _){let g=M.deref();g!==void 0&&(g.isRenderTarget===!0?I(g):J(g))}_.clear(),u.clear()}function ee(M){let g=n.get(M);if(g.__webglInit===void 0)return;let R=M.source,$=d.get(R);if($){let X=$[g.__cacheKey];X.usedTimes--,X.usedTimes===0&&Z(M),Object.keys($).length===0&&d.delete(R)}n.remove(M)}function Z(M){let g=n.get(M);i.deleteTexture(g.__webglTexture);let R=M.source,$=d.get(R);delete $[g.__cacheKey],a.memory.textures--}function ce(M){let g=n.get(M);g.__depthDisposeCallback&&g.__depthDisposeCallback();let R=M.depthTexture;if(R&&R.renderTarget===M&&J(R),M.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(g.__webglFramebuffer[X]))for(let D=0;D<g.__webglFramebuffer[X].length;D++)i.deleteFramebuffer(g.__webglFramebuffer[X][D]);else i.deleteFramebuffer(g.__webglFramebuffer[X]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[X])}else{if(Array.isArray(g.__webglFramebuffer))for(let X=0;X<g.__webglFramebuffer.length;X++)i.deleteFramebuffer(g.__webglFramebuffer[X]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let X=0;X<g.__webglColorRenderbuffer.length;X++)g.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[X]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let $=M.textures;for(let X=0,D=$.length;X<D;X++){let q=n.get($[X]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove($[X])}n.remove(M)}let Q=0;function le(){Q=0}function oe(){return Q}function Ne(M){Q=M}function Oe(){let M=Q;return M>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,M}function j(M){let g=[];return g.push(M.wrapS),g.push(M.wrapT),g.push(M.wrapR||0),g.push(M.magFilter),g.push(M.minFilter),g.push(M.anisotropy),g.push(M.internalFormat),g.push(M.format),g.push(M.type),g.push(M.generateMipmaps),g.push(M.mipmapsAutoUpdate),g.push(M.premultiplyAlpha),g.push(M.flipY),g.push(M.unpackAlignment),g.push(M.colorSpace),g.join()}function he(M,g){let R=n.get(M);if(M.isVideoTexture&&U(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&R.__version!==M.version){let $=M.image;if($===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(R,M,g);return}}else M.isExternalTexture&&(R.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+g)}function Se(M,g){let R=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&R.__version!==M.version){_e(R,M,g);return}else M.isExternalTexture&&(R.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+g)}function Ae(M,g){let R=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&R.__version!==M.version){_e(R,M,g);return}t.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+g)}function ge(M,g){let R=n.get(M);if(M.version>0&&R.__version!==M.version){Y(R,M,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+g)}let Te={[Vs]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},it={[en]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[wa]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[il]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},Ee={[If]:i.NEVER,[vh]:i.ALWAYS,[Lf]:i.LESS,[xh]:i.LEQUAL,[Df]:i.EQUAL,[yh]:i.GEQUAL,[Nf]:i.GREATER,[Uf]:i.NOTEQUAL};function be(M,g){if(g.type===zn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===on||g.magFilter===il||g.magFilter===wa||g.magFilter===Ii||g.minFilter===on||g.minFilter===il||g.minFilter===wa||g.minFilter===Ii)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,Te[g.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Te[g.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Te[g.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,it[g.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,it[g.minFilter]),g.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Ee[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===en||g.minFilter!==wa&&g.minFilter!==Ii||g.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let R=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Pe(M,g){let R=!1;M.__webglInit===void 0&&(M.__webglInit=!0,g.addEventListener("dispose",O),L(g));let $=g.source,X=d.get($);X===void 0&&(X={},d.set($,X));let D=j(g);if(D!==M.__cacheKey){X[D]===void 0&&(X[D]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,R=!0),X[D].usedTimes++;let q=X[M.__cacheKey];q!==void 0&&(X[M.__cacheKey].usedTimes--,q.usedTimes===0&&Z(g)),M.__cacheKey=D,M.__webglTexture=X[D].texture}return R}function te(M,g,R){return Math.floor(Math.floor(M/R)/g)}function ae(M,g,R,$){let D=M.updateRanges;if(D.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,R,$,g.data);else{D.sort((C,K)=>C.start-K.start);let q=0;for(let C=1;C<D.length;C++){let K=D[q],se=D[C],we=K.start+K.count,ve=te(se.start,g.width,4),ye=te(K.start,g.width,4);se.start<=we+1&&ve===ye&&te(se.start+se.count-1,g.width,4)===ve?K.count=Math.max(K.count,se.start+se.count-K.start):(++q,D[q]=se)}D.length=q+1;let G=t.getParameter(i.UNPACK_ROW_LENGTH),N=t.getParameter(i.UNPACK_SKIP_PIXELS),ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let C=0,K=D.length;C<K;C++){let se=D[C],we=Math.floor(se.start/4),ve=Math.ceil(se.count/4),ye=we%g.width,qe=Math.floor(we/g.width),tt=ve,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(i.TEXTURE_2D,0,ye,qe,tt,Le,R,$,g.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,G),t.pixelStorei(i.UNPACK_SKIP_PIXELS,N),t.pixelStorei(i.UNPACK_SKIP_ROWS,ie)}}function _e(M,g,R){let $=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&($=i.TEXTURE_3D);let X=Pe(M,g),D=g.source;t.bindTexture($,M.__webglTexture,i.TEXTURE0+R);let q=n.get(D);if(D.version!==q.__version||X===!0){if(t.activeTexture(i.TEXTURE0+R),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let Le=_t.getPrimaries(_t.workingColorSpace),$e=g.colorSpace===Di?null:_t.getPrimaries(g.colorSpace),st=g.colorSpace===Di||Le===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let N=v(g.image,!1,s.maxTextureSize);N=z(g,N);let ie=r.convert(g.format,g.colorSpace),C=r.convert(g.type),K=T(g.internalFormat,ie,C,g.normalized,g.colorSpace,g.isVideoTexture);be($,g);let se,we=g.mipmaps,ve=g.isVideoTexture!==!0,ye=q.__version===void 0||X===!0,qe=D.dataReady,tt=b(g,N);if(g.isDepthTexture)K=x(g.format===Li,g.type),ye&&(ve?t.texStorage2D(i.TEXTURE_2D,1,K,N.width,N.height):t.texImage2D(i.TEXTURE_2D,0,K,N.width,N.height,0,ie,C,null));else if(g.isDataTexture)if(we.length>0){ve&&ye&&t.texStorage2D(i.TEXTURE_2D,tt,K,we[0].width,we[0].height);for(let Le=0,$e=we.length;Le<$e;Le++)se=we[Le],ve?qe&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,se.width,se.height,ie,C,se.data):t.texImage2D(i.TEXTURE_2D,Le,K,se.width,se.height,0,ie,C,se.data);g.generateMipmaps=!1}else ve?(ye&&t.texStorage2D(i.TEXTURE_2D,tt,K,N.width,N.height),qe&&ae(g,N,ie,C)):t.texImage2D(i.TEXTURE_2D,0,K,N.width,N.height,0,ie,C,N.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){ve&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,K,we[0].width,we[0].height,N.depth);for(let Le=0,$e=we.length;Le<$e;Le++)if(se=we[Le],g.format!==Wn)if(ie!==null)if(ve){if(qe)if(g.layerUpdates.size>0){let st=Ih(se.width,se.height,g.format,g.type);for(let Be of g.layerUpdates){let me=se.data.subarray(Be*st/se.data.BYTES_PER_ELEMENT,(Be+1)*st/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Be,se.width,se.height,1,ie,me)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,se.width,se.height,N.depth,ie,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,K,se.width,se.height,N.depth,0,se.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,se.width,se.height,N.depth,ie,C,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,K,se.width,se.height,N.depth,0,ie,C,se.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{ve&&ye&&t.texStorage2D(i.TEXTURE_2D,tt,K,we[0].width,we[0].height);for(let Le=0,$e=we.length;Le<$e;Le++)se=we[Le],g.format!==Wn?ie!==null?ve?qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,se.width,se.height,ie,se.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,K,se.width,se.height,0,se.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?qe&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,se.width,se.height,ie,C,se.data):t.texImage2D(i.TEXTURE_2D,Le,K,se.width,se.height,0,ie,C,se.data)}else if(g.isDataArrayTexture)if(ve){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,K,N.width,N.height,N.depth),qe)if(g.layerUpdates.size>0){let Le=Ih(N.width,N.height,g.format,g.type);for(let $e of g.layerUpdates){let st=N.data.subarray($e*Le/N.data.BYTES_PER_ELEMENT,($e+1)*Le/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,N.width,N.height,1,ie,C,st)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,ie,C,N.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,K,N.width,N.height,N.depth,0,ie,C,N.data);else if(g.isData3DTexture)ve?(ye&&t.texStorage3D(i.TEXTURE_3D,tt,K,N.width,N.height,N.depth),qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,ie,C,N.data)):t.texImage3D(i.TEXTURE_3D,0,K,N.width,N.height,N.depth,0,ie,C,N.data);else if(g.isFramebufferTexture){if(ye)if(ve)t.texStorage2D(i.TEXTURE_2D,tt,K,N.width,N.height);else{let Le=N.width,$e=N.height;for(let st=0;st<tt;st++)t.texImage2D(i.TEXTURE_2D,st,K,Le,$e,0,ie,C,null),Le>>=1,$e>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let Le=i.canvas;if(Le.hasAttribute("layoutsubtree")||Le.setAttribute("layoutsubtree","true"),N.parentNode!==Le){Le.appendChild(N),u.add(g),Le.onpaint=$e=>{let st=$e.changedElements;for(let Be of u)st.includes(Be.image)&&(Be.needsUpdate=!0)},Le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,N);else{let st=i.RGBA,Be=i.RGBA,me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,st,Be,me,N)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(ve&&ye){let Le=H(we[0]);t.texStorage2D(i.TEXTURE_2D,tt,K,Le.width,Le.height)}for(let Le=0,$e=we.length;Le<$e;Le++)se=we[Le],ve?qe&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,ie,C,se):t.texImage2D(i.TEXTURE_2D,Le,K,ie,C,se);g.generateMipmaps=!1}else if(ve){if(ye){let Le=H(N);t.texStorage2D(i.TEXTURE_2D,tt,K,Le.width,Le.height)}qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,C,N)}else t.texImage2D(i.TEXTURE_2D,0,K,ie,C,N);E(g)&&g.mipmapsAutoUpdate===!0&&S($),q.__version=D.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function Y(M,g,R){if(g.image.length!==6)return;let $=Pe(M,g),X=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+R);let D=n.get(X);if(X.version!==D.__version||$===!0){t.activeTexture(i.TEXTURE0+R);let q=_t.getPrimaries(_t.workingColorSpace),G=g.colorSpace===Di?null:_t.getPrimaries(g.colorSpace),N=g.colorSpace===Di||q===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let ie=g.isCompressedTexture||g.image[0].isCompressedTexture,C=g.image[0]&&g.image[0].isDataTexture,K=[];for(let Be=0;Be<6;Be++)!ie&&!C?K[Be]=v(g.image[Be],!0,s.maxCubemapSize):K[Be]=C?g.image[Be].image:g.image[Be],K[Be]=z(g,K[Be]);let se=K[0],we=r.convert(g.format,g.colorSpace),ve=r.convert(g.type),ye=T(g.internalFormat,we,ve,g.normalized,g.colorSpace),qe=g.isVideoTexture!==!0,tt=D.__version===void 0||$===!0,Le=X.dataReady,$e=b(g,se);be(i.TEXTURE_CUBE_MAP,g);let st;if(g.isDepthTexture){if(ye=x(g.format===Li,g.type),tt)if(qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,se.width,se.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,ye,se.width,se.height,0,we,ve,null)}else if(ie){qe&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,ye,se.width,se.height);for(let Be=0;Be<6;Be++){st=K[Be].mipmaps;for(let me=0;me<st.length;me++){let Ue=st[me];g.format!==Wn?we!==null?qe?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,me,0,0,Ue.width,Ue.height,we,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,me,ye,Ue.width,Ue.height,0,Ue.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,me,0,0,Ue.width,Ue.height,we,ve,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,me,ye,Ue.width,Ue.height,0,we,ve,Ue.data)}}}else{if(st=g.mipmaps,qe&&tt){st.length>0&&$e++;let Be=H(K[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,ye,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(C){qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,K[Be].width,K[Be].height,we,ve,K[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,ye,K[Be].width,K[Be].height,0,we,ve,K[Be].data);for(let me=0;me<st.length;me++){let at=st[me].image[Be].image;qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,me+1,0,0,at.width,at.height,we,ve,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,me+1,ye,at.width,at.height,0,we,ve,at.data)}}else{qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,we,ve,K[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,ye,we,ve,K[Be]);for(let me=0;me<st.length;me++){let Ue=st[me];qe?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,me+1,0,0,we,ve,Ue.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,me+1,ye,we,ve,Ue.image[Be])}}}E(g)&&g.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),D.__version=X.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function ue(M,g,R,$,X,D){let q=r.convert(R.format,R.colorSpace),G=r.convert(R.type),N=T(R.internalFormat,q,G,R.normalized,R.colorSpace),ie=n.get(g),C=n.get(R);if(C.__renderTarget=g,!ie.__hasExternalTextures){let K=Math.max(1,g.width>>D),se=Math.max(1,g.height>>D);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,D,N,K,se,g.depth,0,q,G,null):t.texImage2D(X,D,N,K,se,0,q,G,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),pe(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,X,C.__webglTexture,0,Ie(g)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,X,C.__webglTexture,D),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(M,g,R){if(i.bindRenderbuffer(i.RENDERBUFFER,M),g.depthBuffer){let $=g.depthTexture,X=$&&$.isDepthTexture?$.type:null,D=x(g.stencilBuffer,X),q=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(g),D,g.width,g.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(g),D,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,D,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,M)}else{let $=g.textures;for(let X=0;X<$.length;X++){let D=$[X],q=r.convert(D.format,D.colorSpace),G=r.convert(D.type),N=T(D.internalFormat,q,G,D.normalized,D.colorSpace);pe(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(g),N,g.width,g.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(g),N,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,N,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(M,g,R){let $=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(g.depthTexture);X.__renderTarget=g;let D=$?g.depthTexture.image[0]:g.depthTexture.image;(!X.__webglTexture||D.width!==g.width||D.height!==g.height)&&(D.width=g.width,D.height=g.height,g.depthTexture.needsUpdate=!0),$?ge(g.depthTexture,0):he(g.depthTexture,0);let q=X.__webglTexture,G=Ie(g),N=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+R:i.TEXTURE_2D,ie=g.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===Ti)pe(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,N,q,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,ie,N,q,0);else if(g.depthTexture.format===Li)pe(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,N,q,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,ie,N,q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(M){let g=n.get(M),R=M.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==M.depthTexture){let $=M.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),$){let X=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,$.removeEventListener("dispose",X)};$.addEventListener("dispose",X),g.__depthDisposeCallback=X}g.__boundDepthTexture=$}if(M.depthTexture&&!g.__autoAllocateDepthBuffer)if(R)for(let $=0;$<6;$++)Ce(g.__webglFramebuffer[$],M,$);else M.texture.mipmaps.length>0?Ce(g.__webglFramebuffer[0],M,0):Ce(g.__webglFramebuffer,M,0);else if(R){g.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[$]),g.__webglDepthbuffer[$]===void 0)g.__webglDepthbuffer[$]=i.createRenderbuffer(),Fe(g.__webglDepthbuffer[$],M,!1);else{let X=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=g.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,D)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Fe(g.__webglDepthbuffer,M,!1);else{let X=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,D)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(M,g,R){let $=n.get(M);g!==void 0&&ue($.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&de(M)}function Ve(M){let g=M.texture,R=n.get(M),$=n.get(g);M.addEventListener("dispose",k),L(M);let X=M.textures,D=M.isWebGLCubeRenderTarget===!0,q=X.length>1;if(q||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=g.version,a.memory.textures++),D){R.__webglFramebuffer=[];for(let G=0;G<6;G++)if(g.mipmaps.length>0){R.__webglFramebuffer[G]=[];for(let N=0;N<g.mipmaps.length;N++)R.__webglFramebuffer[G][N]=i.createFramebuffer()}else R.__webglFramebuffer[G]=i.createFramebuffer()}else{if(g.mipmaps.length>0){R.__webglFramebuffer=[];for(let G=0;G<g.mipmaps.length;G++)R.__webglFramebuffer[G]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(q)for(let G=0,N=X.length;G<N;G++){let ie=n.get(X[G]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&pe(M)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let G=0;G<X.length;G++){let N=X[G];R.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[G]);let ie=r.convert(N.format,N.colorSpace),C=r.convert(N.type),K=T(N.internalFormat,ie,C,N.normalized,N.colorSpace,M.isXRRenderTarget===!0),se=Ie(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,K,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,R.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(R.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),be(i.TEXTURE_CUBE_MAP,g);for(let G=0;G<6;G++)if(g.mipmaps.length>0)for(let N=0;N<g.mipmaps.length;N++)ue(R.__webglFramebuffer[G][N],M,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,N);else ue(R.__webglFramebuffer[G],M,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);E(g)?S(i.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}else if(q){for(let G=0,N=X.length;G<N;G++){let ie=X[G],C=n.get(ie),K=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(K=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,C.__webglTexture),be(K,ie),ue(R.__webglFramebuffer,M,ie,i.COLOR_ATTACHMENT0+G,K,0),E(ie)&&S(K)}t.unbindTexture()}else{let G=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(G=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,$.__webglTexture),be(G,g),g.mipmaps.length>0)for(let N=0;N<g.mipmaps.length;N++)ue(R.__webglFramebuffer[N],M,g,i.COLOR_ATTACHMENT0,G,N);else ue(R.__webglFramebuffer,M,g,i.COLOR_ATTACHMENT0,G,0);E(g)?S(G):g.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&de(M)}function B(M){let g=M.textures;for(let R=0,$=g.length;R<$;R++){let X=g[R];if(E(X)&&X.mipmapsAutoUpdate===!0){let D=A(M),q=n.get(X).__webglTexture;t.bindTexture(D,q),S(D),t.unbindTexture()}}}let xe=[];function Me(M){if(M.samples>0){if(pe(M)===!1){let g=M.textures,R=M.width,$=M.height,X=i.COLOR_BUFFER_BIT,D=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=n.get(M),G=g.length>1;if(G)for(let ie=0;ie<g.length;ie++)t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let ie=0;ie<g.length;ie++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,q.__webglColorRenderbuffer[ie]);let C=n.get(g[ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,R,$,0,0,R,$,X,i.NEAREST),c===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+ie),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&xe.push(D),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let ie=0;ie<g.length;ie++){t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,q.__webglColorRenderbuffer[ie]);let C=n.get(g[ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&c){let g=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Ie(M){return Math.min(s.maxSamples,M.samples)}function pe(M){let g=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function U(M){let g=a.render.frame;h.get(M)!==g&&(h.set(M,g),M.update())}function z(M,g){let R=M.colorSpace,$=M.format,X=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||R!==Wr&&R!==Di&&(_t.getTransfer(R)===Et?($!==Wn||X!==In)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",R)),g}function H(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=Oe,this.resetTextureUnits=le,this.getTextureUnits=oe,this.setTextureUnits=Ne,this.setTexture2D=he,this.setTexture2DArray=Se,this.setTexture3D=Ae,this.setTextureCube=ge,this.rebindTextures=We,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=pe,this.dispose=W}function ay(i,e){function t(n,s=Di){let r,a=_t.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return i.BYTE;if(n===dh)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===_h)return i.RGB;if(n===Wn)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Pa)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===fl||n===dl||n===pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===_l||n===xl||n===yl||n===Ia||n===vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_l)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===Sl||n===El||n===bl||n===Tl||n===wl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ul||n===Fl||n===Ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ul)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bl||n===zl||n===La||n===Hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hi({vertexShader:oy,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,_=null,y=typeof XRWebGLBinding<"u",p=new Hh,m={},v=t.getContextAttributes(),E=null,S=null,A=[],T=[],x=new Re,b=null,L=null,P=new wt;P.viewport=new bt;let O=new wt;O.viewport=new bt;let k=[P,O],J=new jo,I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let he=A[j];return he===void 0&&(he=new Js,A[j]=he),he.getTargetRaySpace()},this.getControllerGrip=function(j){let he=A[j];return he===void 0&&(he=new Js,A[j]=he),he.getGripSpace()},this.getHand=function(j){let he=A[j];return he===void 0&&(he=new Js,A[j]=he),he.getHandSpace()};function ee(j){let he=T.indexOf(j.inputSource);if(he===-1)return;let Se=A[he];Se!==void 0&&(Se.update(j.inputSource,j.frame,l||a),Se.dispatchEvent({type:j.type,data:j.inputSource}))}function Z(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ce);for(let j=0;j<A.length;j++){let he=T[j];he!==null&&(T[j]=null,A[j].disconnect(he))}I=null,W=null,p.reset();for(let j in m)delete m[j];if(e.setRenderTarget(E),d=null,f=null,u=null,s=null,S=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ce),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ae=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Li:Ti,Ae=v.stencil?_s:ti);let Te={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new On(f.textureWidth,f.textureHeight,{format:Wn,type:In,depthTexture:new Ai(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new On(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ce(j){for(let he=0;he<j.removed.length;he++){let Se=j.removed[he],Ae=T.indexOf(Se);Ae>=0&&(T[Ae]=null,A[Ae].disconnect(Se))}for(let he=0;he<j.added.length;he++){let Se=j.added[he],Ae=T.indexOf(Se);if(Ae===-1){for(let Te=0;Te<A.length;Te++)if(Te>=T.length){T.push(Se),Ae=Te;break}else if(T[Te]===null){T[Te]=Se,Ae=Te;break}if(Ae===-1)break}let ge=A[Ae];ge&&ge.connect(Se)}}function Q(j,he){he===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(he.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let he=j.near,Se=j.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),J.near=O.near=P.near=he,J.far=O.far=P.far=Se,(I!==J.near||W!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),I=J.near,W=J.far),J.layers.mask=j.layers.mask|6,P.layers.mask=J.layers.mask&-5,O.layers.mask=J.layers.mask&-3;let Ae=j.parent,ge=J.cameras;Q(J,Ae);for(let Te=0;Te<ge.length;Te++)Q(ge[Te],Ae);J.projectionMatrix.copy(P.projectionMatrix),J.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),le(j,J,Ae)};function le(j,he,Se){Se===null?j.matrix.copy(he.matrixWorld):(j.matrix.copy(Se.matrixWorld),j.matrix.invert(),j.matrix.multiply(he.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(he.projectionMatrix),j.projectionMatrixInverse.copy(he.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Xs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(J)},this.getCameraTexture=function(j){return m[j]};let oe=null;function Ne(j,he){if(h=he.getViewerPose(l||a),_=he,h!==null){let Se=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Ae=!1;Se.length!==J.cameras.length&&(J.cameras.length=0,Ae=!0);for(let Ee=0;Ee<Se.length;Ee++){let be=Se[Ee],Pe=null;if(d!==null)Pe=d.getViewport(be);else{let ae=u.getViewSubImage(f,be);Pe=ae.viewport,Ee===0&&(e.setRenderTargetTextures(S,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(S))}let te=k[Ee];te===void 0&&(te=new wt,te.layers.enable(Ee),te.viewport=new bt,k[Ee]=te),te.matrix.fromArray(be.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(be.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Ee===0&&(J.matrix.copy(te.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Ae===!0&&J.cameras.push(te)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Ee=u.getDepthInformation(Se[0]);Ee&&Ee.isValid&&Ee.texture&&p.init(Ee,s.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Ee=0;Ee<Se.length;Ee++){let be=Se[Ee].camera;if(be){let Pe=m[be];Pe||(Pe=new ia,m[be]=Pe);let te=u.getCameraImage(be);Pe.sourceTexture=te}}}}for(let Se=0;Se<A.length;Se++){let Ae=T[Se],ge=A[Se];Ae!==null&&ge!==void 0&&ge.update(Ae,he,l||a)}oe&&oe(j,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),_=null}let Oe=new gd;Oe.setAnimationLoop(Ne),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}},cy=new ut,wd=new ct;wd.set(-1,0,0,0,1,0,0,0,1);function hy(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Rh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,E,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,v,E):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===hn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===hn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,S=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(cy.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uy(i,e,t,n){let s={},r={};function a(v,E){let S=E.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,E){let S=s[v.id];S===void 0&&(_(v),S=c(v),s[v.id]=S,v.addEventListener("dispose",p));let A=E.program;n.updateUBOMapping(v,A);let T=e.render.frame;r[v.id]!==T&&(l(v),r[v.id]=T)}function c(v){let E=i.createBuffer(),S=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(v){let E=s[v.id],S=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,x=S.length;T<x;T++){let b=S[T];if(Array.isArray(b))for(let L=0,P=b.length;L<P;L++)h(b[L],T,L,A);else h(b,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,S,A){if(f(v,E,S,A)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let L=0;L<x.length;L++){let P=x[L],O=y(P,!0);u(P,v.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function u(v,E,S){typeof v=="number"||typeof v=="boolean"?E[S]=v:v.isMatrix3?(E[S]=v.elements[0],E[S+1]=v.elements[1],E[S+2]=v.elements[2],E[S+3]=0,E[S+4]=v.elements[3],E[S+5]=v.elements[4],E[S+6]=v.elements[5],E[S+7]=0,E[S+8]=v.elements[6],E[S+9]=v.elements[7],E[S+10]=v.elements[8],E[S+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-S),S):v.toArray(E,S)}function f(v,E,S,A){let T=v.value,x=E+"_"+S;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let b=A[x],L=!1;for(let P=0;P<T.length;P++)d(T[P],b,P)===!0&&(L=!0);return L}return d(T,A,x)}function d(v,E,S){if(E[S]===void 0)return typeof v=="number"||typeof v=="boolean"?E[S]=v:ArrayBuffer.isView(v)?E[S]=v.slice():E[S]=v.clone(),!0;{let A=E[S];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return E[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function _(v){let E=v.uniforms,S=0,A=16;for(let x=0,b=E.length;x<b;x++){let L=Array.isArray(E[x])?E[x]:[E[x]];for(let P=0,O=L.length;P<O;P++){let k=L[P],J=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(E[x])||Array.isArray(k.value),W=S;for(let Z=0,ce=J.length;Z<ce;Z++){let Q=J[Z],le=y(Q,I),oe=S%A,Ne=oe%le.boundary,Oe=oe+Ne;S+=Ne,Oe!==0&&A-Oe<le.storage&&(S+=A-Oe),Z===0&&(W=S),S+=le.storage}let ee=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new ee((S-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let T=S%A;return T>0&&(S+=A-T),v.__size=S,v.__cache={},this}function y(v,E){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){let E=v.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var fy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function dy(){return fi===null&&(fi=new Ks(fy,16,16,Ki,ni),fi.name="DFG_LUT",fi.minFilter=on,fi.magFilter=on,fi.wrapS=oi,fi.wrapT=oi,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Wl=class{constructor(e={}){let{canvas:t=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=In}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=d,p=new Set([hl,cl,ll]),m=new Set([In,ti,lr,_s,rl,al]),v=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},A=null,T=null,x=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,k=null,J=null,I=null,W=null;this._outputColorSpace=Ot;let ee=0,Z=0,ce=null,Q=-1,le=null,oe=new bt,Ne=new bt,Oe=null,j=new Ge(0),he=0,Se=t.width,Ae=t.height,ge=1,Te=null,it=null,Ee=new bt(0,0,Se,Ae),be=new bt(0,0,Se,Ae),Pe=!1,te=new qi,ae=new Bo,_e=!1,Y=!1,ue=new ut,Fe=new F,Ce=new bt,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function Ve(){return ce===null?ge:1}let B=n;function xe(w,V){return t.getContext(w,V)}let Me,Ie,pe,U,z,H,M,g,R,$,X,D,q,G,N,ie,C,K,se,we,ve,ye,qe;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Be,!1),B===null){let V="webgl2";if(B=xe(V,w),B===null)throw xe(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(w){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),rt("WebGLRenderer: "+w.message),w}function tt(){Me=new b_(B),Me.init(),ve=new ay(B,Me),Ie=new d_(B,Me,e,ve),pe=new sy(B,Me),Ie.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),J=B.createFramebuffer(),I=B.createFramebuffer(),W=B.createFramebuffer(),U=new A_(B),z=new Wx,H=new ry(B,Me,pe,z,Ie,ve,U),M=new E_(P),g=new Cm(B),ye=new u_(B,g),R=new T_(B,g,U,ye),$=new C_(B,R,g,ye,U),K=new R_(B,Ie,H),N=new p_(z),X=new Vx(P,M,Me,Ie,ye,N),D=new hy(P,z),q=new Xx,G=new jx(Me),C=new h_(P,M,pe,$,_,c),ie=new iy(P,$,Ie),qe=new uy(B,U,Ie,pe),se=new f_(B,Me,U),we=new w_(B,Me,U),U.programs=X.programs,P.capabilities=Ie,P.extensions=Me,P.properties=z,P.renderLists=q,P.shadowMap=ie,P.state=pe,P.info=U}y!==In&&(L=new I_(y,t.width,t.height,o,s,r));let Le=new kh(P,B);this.xr=Le,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(w){w!==void 0&&(ge=w,this.setSize(Se,Ae,!1))},this.getSize=function(w){return w.set(Se,Ae)},this.setSize=function(w,V,fe=!0){if(Le.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=w,Ae=V,t.width=Math.floor(w*ge),t.height=Math.floor(V*ge),fe===!0&&(t.style.width=w+"px",t.style.height=V+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(Se*ge,Ae*ge).floor()},this.setDrawingBufferSize=function(w,V,fe){Se=w,Ae=V,ge=fe,t.width=Math.floor(w*fe),t.height=Math.floor(V*fe),this.setViewport(0,0,w,V)},this.setEffects=function(w){if(y===In){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let V=0;V<w.length;V++)if(w[V].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(oe)},this.getViewport=function(w){return w.copy(Ee)},this.setViewport=function(w,V,fe,ne){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,V,fe,ne),pe.viewport(oe.copy(Ee).multiplyScalar(Ve()).round())},this.getScissor=function(w){return w.copy(be)},this.setScissor=function(w,V,fe,ne){w.isVector4?be.set(w.x,w.y,w.z,w.w):be.set(w,V,fe,ne),pe.scissor(Ne.copy(be).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(w){pe.setScissorTest(Pe=w)},this.setOpaqueSort=function(w){Te=w},this.setTransparentSort=function(w){it=w},this.getClearColor=function(w){return w.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,fe=!0){let ne=0;if(w){let re=!1;if(ce!==null){let ke=ce.texture.format;re=p.has(ke)}if(re){let ke=ce.texture.type,Ke=m.has(ke),ze=C.getClearColor(),Je=C.getClearAlpha(),et=ze.r,ht=ze.g,mt=ze.b;Ke?(v[0]=et,v[1]=ht,v[2]=mt,v[3]=Je,B.clearBufferuiv(B.COLOR,0,v)):(E[0]=et,E[1]=ht,E[2]=mt,E[3]=Je,B.clearBufferiv(B.COLOR,0,E))}else ne|=B.COLOR_BUFFER_BIT}V&&(ne|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(ne|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&B.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),C.dispose(),q.dispose(),G.dispose(),H.dispose(),z.dispose(),M.dispose(),$.dispose(),R.dispose(),ye.dispose(),qe.dispose(),X.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",pt),Le.removeEventListener("sessionend",Nt),De.stop()};function $e(w){w.preventDefault(),Yr("WebGLRenderer: Context Lost."),O=!0}function st(){Yr("WebGLRenderer: Context Restored."),O=!1;let w=U.autoReset,V=ie.enabled,fe=ie.autoUpdate,ne=ie.needsUpdate,re=ie.type;tt(),U.autoReset=w,ie.enabled=V,ie.autoUpdate=fe,ie.needsUpdate=ne,ie.type=re}function Be(w){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function me(w){let V=w.target;V.removeEventListener("dispose",me),Ue(V)}function Ue(w){at(w),z.remove(w)}function at(w){let V=z.get(w).programs;V!==void 0&&(V.forEach(function(fe){X.releaseProgram(fe)}),w.isShaderMaterial&&X.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,fe,ne,re,ke){V===null&&(V=de);let Ke=re.isMesh&&re.matrixWorld.determinantAffine()<0,ze=$d(w,V,fe,ne,re);pe.setMaterial(ne,Ke);let Je=fe.index,et=1;if(ne.wireframe===!0){if(Je=R.getWireframeAttribute(fe),Je===void 0)return;et=2}let ht=fe.drawRange,mt=fe.attributes.position,je=ht.start*et,gt=(ht.start+ht.count)*et;ke!==null&&(je=Math.max(je,ke.start*et),gt=Math.min(gt,(ke.start+ke.count)*et)),Je!==null?(je=Math.max(je,0),gt=Math.min(gt,Je.count)):mt!=null&&(je=Math.max(je,0),gt=Math.min(gt,mt.count));let Gt=gt-je;if(Gt<0||Gt===1/0)return;ye.setup(re,ne,ze,fe,Je);let It,Rt=se;if(Je!==null&&(It=g.get(Je),Rt=we,Rt.setIndex(It)),re.isMesh)ne.wireframe===!0?(pe.setLineWidth(ne.wireframeLinewidth*Ve()),Rt.setMode(B.LINES)):Rt.setMode(B.TRIANGLES);else if(re.isLine){let dn=ne.linewidth;dn===void 0&&(dn=1),pe.setLineWidth(dn*Ve()),re.isLineSegments?Rt.setMode(B.LINES):re.isLineLoop?Rt.setMode(B.LINE_LOOP):Rt.setMode(B.LINE_STRIP)}else re.isPoints?Rt.setMode(B.POINTS):re.isSprite&&Rt.setMode(B.TRIANGLES);if(re.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Rt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let dn=re._multiDrawStarts,Qe=re._multiDrawCounts,bn=re._multiDrawCount,St=Je?g.get(Je).bytesPerElement:1,ji=z.get(ne).currentProgram.getUniforms();for(let pn=0;pn<bn;pn++)ji.setValue(B,"_gl_DrawID",pn),Rt.render(dn[pn]/St,Qe[pn])}else if(re.isInstancedMesh)Rt.renderInstances(je,Gt,re.count);else if(fe.isInstancedBufferGeometry){let dn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Qe=Math.min(fe.instanceCount,dn);Rt.renderInstances(je,Gt,Qe)}else Rt.render(je,Gt)};function Mt(w,V,fe,ne){k!==null&&w.isNodeMaterial&&k.setObject(ne,w),_e===!0&&N.setState(w,fe,!1),w.transparent===!0&&w.side===un&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,wr(w,V,ne),w.side=$i,w.needsUpdate=!0,wr(w,V,ne),w.side=un):wr(w,V,ne)}this.compile=function(w,V,fe=null){fe===null&&(fe=w),k!==null&&k.renderStart(w,V,fe),T=G.get(fe),T.init(V),b.push(T),fe.traverseVisible(function(re){re.isLight&&re.layers.test(V.layers)&&(T.pushLight(re),re.castShadow&&T.pushShadow(re))}),w!==fe&&w.traverseVisible(function(re){re.isLight&&re.layers.test(V.layers)&&(T.pushLight(re),re.castShadow&&T.pushShadow(re))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),Y=this.localClippingEnabled,_e=N.init(this.clippingPlanes,Y),_e===!0&&N.setGlobalState(this.clippingPlanes,V),k!==null&&ie.render(T.state.shadowsArray,fe,V);let ne=new Set;return w.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let ke=re.material;if(ke)if(Array.isArray(ke))for(let Ke=0;Ke<ke.length;Ke++){let ze=ke[Ke];Mt(ze,fe,V,re),ne.add(ze)}else Mt(ke,fe,V,re),ne.add(ke)}),T=b.pop(),k!==null&&k.renderEnd(),ne},this.compileAsync=function(w,V,fe=null){let ne=this.compile(w,V,fe);return new Promise(re=>{function ke(){if(ne.forEach(function(Ke){let Je=z.get(Ke).currentProgram;(Je===void 0||Je.isReady())&&ne.delete(Ke)}),ne.size===0){re(w);return}setTimeout(ke,10)}Me.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let Dt=null;function He(w){Dt&&Dt(w)}function pt(){De.stop()}function Nt(){De.start()}let De=new gd;De.setAnimationLoop(He),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(w){Dt=w,Le.setAnimationLoop(w),w===null?De.stop():De.start()},Le.addEventListener("sessionstart",pt),Le.addEventListener("sessionend",Nt),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;k!==null&&k.renderStart(w,V);let fe=Le.enabled===!0&&Le.isPresenting===!0,ne=L!==null&&(ce===null||fe)&&L.begin(P,ce);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(V),V=Le.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,V,ce),T=G.get(w,b.length),T.init(V),T.state.textureUnits=H.getTextureUnits(),b.push(T),ue.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ae.setFromArrayCamera(V):te.setFromProjectionMatrix(ue,Gn,V.reversedDepth),Y=this.localClippingEnabled,_e=N.init(this.clippingPlanes,Y),A=q.get(w,x.length),A.init(),x.push(A),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Ke=P.xr.getDepthSensingMesh();Ke!==null&&lt(Ke,V,-1/0,P.sortObjects)}lt(w,V,0,P.sortObjects),A.finish(),k!==null&&k.updateLights(T.state.lightsArray),P.sortObjects===!0&&A.sort(Te,it),We=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,We&&C.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),_e===!0&&N.beginShadows();let re=T.state.shadowsArray;if(ie.render(re,w,V),_e===!0&&N.endShadows(),(ne&&L.hasRenderPass())===!1){let Ke=A.opaque,ze=A.transmissive;if(T.setupLights(),V.isArrayCamera){let Je=V.cameras;if(ze.length>0)for(let et=0,ht=Je.length;et<ht;et++){let mt=Je[et];Sn(Ke,ze,w,mt)}We&&C.render(w);for(let et=0,ht=Je.length;et<ht;et++){let mt=Je[et];kt(A,w,mt,mt.viewport)}}else ze.length>0&&Sn(Ke,ze,w,V),We&&C.render(w),kt(A,w,V)}ce!==null&&Z===0&&(H.updateMultisampleRenderTarget(ce),H.updateRenderTargetMipmap(ce)),ne&&L.end(P),w.isScene===!0&&w.onAfterRender(P,w,V),ye.resetDefaultState(),Q=-1,le=null,b.pop(),b.length>0?(T=b[b.length-1],H.setTextureUnits(T.state.textureUnits),_e===!0&&N.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,k!==null&&k.renderEnd()};function lt(w,V,fe,ne){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)fe=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Ke=V.isArrayCamera?ae:te;if(!w.frustumCulled||w.intersectsFrustum(Ke)){ne&&Ce.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ue);let ze=$.update(w),Je=w.material;Je.visible&&A.push(w,ze,Je,fe,Ce.z,null,V)}}else if(w.isMesh||w.isLine||w.isPoints){let Ke=V.isArrayCamera?ae:te;if(!w.frustumCulled||w.intersectsFrustum(Ke)){let ze=$.update(w),Je=w.material;if(ne&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ce.copy(w.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Ce.copy(ze.boundingSphere.center)),Ce.applyMatrix4(w.matrixWorld).applyMatrix4(ue)),Array.isArray(Je)){let et=ze.groups;for(let ht=0,mt=et.length;ht<mt;ht++){let je=et[ht],gt=Je[je.materialIndex];gt&&gt.visible&&A.push(w,ze,gt,fe,Ce.z,je,V)}}else Je.visible&&A.push(w,ze,Je,fe,Ce.z,null,V)}}}let ke=w.children;for(let Ke=0,ze=ke.length;Ke<ze;Ke++)lt(ke[Ke],V,fe,ne)}function kt(w,V,fe,ne){let{opaque:re,transmissive:ke,transparent:Ke}=w;T.setupLightsView(fe),_e===!0&&N.setGlobalState(P.clippingPlanes,fe),ne&&pe.viewport(oe.copy(ne)),re.length>0&&Kt(re,V,fe),ke.length>0&&Kt(ke,V,fe),Ke.length>0&&Kt(Ke,V,fe),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Sn(w,V,fe,ne){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ne.id]===void 0){let je=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ne.id]=new On(1,1,{generateMipmaps:!0,type:je?ni:In,minFilter:Ii,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let ke=T.state.transmissionRenderTarget[ne.id],Ke=ne.viewport||oe;ke.setSize(Ke.z*P.transmissionResolutionScale,Ke.w*P.transmissionResolutionScale);let ze=P.getRenderTarget(),Je=P.getActiveCubeFace(),et=P.getActiveMipmapLevel();P.setRenderTarget(ke),P.getClearColor(j),he=P.getClearAlpha(),he<1&&P.setClearColor(16777215,.5),P.clear(),We&&C.render(fe);let ht=P.toneMapping;P.toneMapping=ui;let mt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),T.setupLightsView(ne),_e===!0&&N.setGlobalState(P.clippingPlanes,ne),Kt(w,fe,ne),H.updateMultisampleRenderTarget(ke),H.updateRenderTargetMipmap(ke),Me.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let gt=0,Gt=V.length;gt<Gt;gt++){let It=V[gt],{object:Rt,geometry:dn,material:Qe,group:bn}=It;if(Qe.side===un&&Rt.layers.test(ne.layers)){let St=Qe.side;Qe.side=hn,Qe.needsUpdate=!0,En(Rt,fe,ne,dn,Qe,bn),Qe.side=St,Qe.needsUpdate=!0,je=!0}}je===!0&&(H.updateMultisampleRenderTarget(ke),H.updateRenderTargetMipmap(ke))}P.setRenderTarget(ze,Je,et),P.setClearColor(j,he),mt!==void 0&&(ne.viewport=mt),P.toneMapping=ht}function Kt(w,V,fe){let ne=V.isScene===!0?V.overrideMaterial:null;for(let re=0,ke=w.length;re<ke;re++){let Ke=w[re],{object:ze,geometry:Je,group:et}=Ke,ht=Ke.material;ht.allowOverride===!0&&ne!==null&&(ht=ne),ze.layers.test(fe.layers)&&En(ze,V,fe,Je,ht,et)}}function En(w,V,fe,ne,re,ke){k!==null&&re.isNodeMaterial&&k.setObject(w,re),w.onBeforeRender(P,V,fe,ne,re,ke),w.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),re.onBeforeRender(P,V,fe,ne,w,ke),re.transparent===!0&&re.side===un&&re.forceSinglePass===!1?(re.side=hn,re.needsUpdate=!0,P.renderBufferDirect(fe,V,ne,re,w,ke),re.side=$i,re.needsUpdate=!0,P.renderBufferDirect(fe,V,ne,re,w,ke),re.side=un):P.renderBufferDirect(fe,V,ne,re,w,ke),w.onAfterRender(P,V,fe,ne,re,ke)}function iu(w){let V=0;for(let fe of w)fe.texture!==null&&V++;return V}function wr(w,V,fe){V.isScene!==!0&&(V=de);let ne=z.get(w),re=T.state.lights,ke=T.state.shadowsArray,Ke=re.state.version,ze=X.getParameters(w,re.state,ke,V,fe,T.state.lightProbeGridArray),Je=X.getProgramCacheKey(ze),et=ne.programs;ne.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?V.environment:null,ne.fog=V.fog;let ht=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ne.envMap=M.get(w.envMap||ne.environment,ht),ne.envMapRotation=ne.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,et===void 0&&(w.addEventListener("dispose",me),et=new Map,ne.programs=et,ne.programVariants=new Map);let mt=et.get(Je);if(mt!==void 0){if(ne.currentProgram===mt&&ne.lightsStateVersion===Ke)return ru(w,ze),mt}else ze.uniforms=X.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,fe,ze),w.onBeforeCompile(ze,P),mt=X.acquireProgram(ze,Je),et.set(Je,mt),ne.uniforms=ze.uniforms;let je=ne.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(je.clippingPlanes=N.uniform),ru(w,ze),ne.needsLights=jd(w),ne.lightsStateVersion=Ke,ne.needsLights&&(je.ambientLightColor.value=re.state.ambient,je.lightProbe.value=re.state.probe,je.sunLights.value=re.state.sun,je.sunLightShadows.value=re.state.sunShadow,je.directionalLights.value=re.state.directional,je.directionalLightShadows.value=re.state.directionalShadow,je.spotLights.value=re.state.spot,je.spotLightShadows.value=re.state.spotShadow,je.rectAreaLights.value=re.state.rectArea,je.ltc_1.value=re.state.rectAreaLTC1,je.ltc_2.value=re.state.rectAreaLTC2,je.pointLights.value=re.state.point,je.pointLightShadows.value=re.state.pointShadow,je.hemisphereLights.value=re.state.hemi,je.sunShadowMatrix.value=re.state.sunShadowMatrix,je.sunShadowCascade.value=re.state.sunShadowCascade,je.directionalShadowMatrix.value=re.state.directionalShadowMatrix,je.spotLightMatrix.value=re.state.spotLightMatrix,je.spotLightMap.value=re.state.spotLightMap,je.pointShadowMatrix.value=re.state.pointShadowMatrix),ne.numLightProbeGrids=iu(T.state.lightProbeGridArray),ne.currentProgram=mt,ne.uniformsList=null,mt}function Jd(w,V,fe,ne,re){let ke=z.get(w),Ke=ke.currentProgram.id+","+ne+","+re,ze=ke.programVariants.get(Ke);return ze===void 0?(ze=wr(w,V,fe),ke.programVariants.set(Ke,ze)):(ke.currentProgram=ze,ke.uniformsList=null,ke.outputColorSpace=ne,ke.toneMapping=re),ze}function su(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=hr.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function ru(w,V){let fe=z.get(w);fe.outputColorSpace=V.outputColorSpace,fe.batching=V.batching,fe.batchingColor=V.batchingColor,fe.instancing=V.instancing,fe.instancingColor=V.instancingColor,fe.instancingMorph=V.instancingMorph,fe.skinning=V.skinning,fe.morphTargets=V.morphTargets,fe.morphNormals=V.morphNormals,fe.morphColors=V.morphColors,fe.morphTargetsCount=V.morphTargetsCount,fe.numClippingPlanes=V.numClippingPlanes,fe.numIntersection=V.numClipIntersection,fe.vertexAlphas=V.vertexAlphas,fe.vertexTangents=V.vertexTangents,fe.toneMapping=V.toneMapping}function $d(w,V,fe,ne,re){V.isScene!==!0&&(V=de),H.resetTextureUnits();let ke=V.fog,Ke=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?V.environment:null,ze=ce===null?P.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:_t.workingColorSpace,Je=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,et=M.get(ne.envMap||Ke,Je),ht=ne.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,mt=!!fe.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),je=!!fe.morphAttributes.position,gt=!!fe.morphAttributes.normal,Gt=!!fe.morphAttributes.color,It=ui;ne.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(It=P.toneMapping);let Rt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,dn=Rt!==void 0?Rt.length:0,Qe=z.get(ne),bn=T.state.lights;if(_e===!0&&(Y===!0||w!==le)){let Ft=w===le&&ne.id===Q;N.setState(ne,w,Ft)}let St=!1,ji=!1;ne.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==bn.state.version||re.isBatchedMesh&&Qe.batching===!1||!re.isBatchedMesh&&Qe.batching===!0||re.isBatchedMesh&&Qe.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Qe.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Qe.instancing===!1||!re.isInstancedMesh&&Qe.instancing===!0||re.isSkinnedMesh&&Qe.skinning===!1||!re.isSkinnedMesh&&Qe.skinning===!0||re.isInstancedMesh&&Qe.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Qe.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Qe.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Qe.instancingMorph===!1&&re.morphTexture!==null||Qe.envMap!==et||ne.fog===!0&&Qe.fog!==ke||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==N.numPlanes||Qe.numIntersection!==N.numIntersection)||Qe.vertexAlphas!==ht||Qe.vertexTangents!==mt||Qe.morphTargets!==je||Qe.morphNormals!==gt||Qe.morphColors!==Gt||Qe.morphTargetsCount!==dn||Qe.numLightProbeGrids!==iu(T.state.lightProbeGridArray)?St=!0:(Qe.outputColorSpace!==ze||Qe.toneMapping!==It)&&(ji=!0):(St=!0,Qe.__version=ne.version);let pn=Qe.currentProgram;(St===!0||ji===!0)&&(pn=ji===!0?Jd(ne,V,re,ze,It):wr(ne,V,re),k&&ne.isNodeMaterial&&k.onUpdateProgram(ne,pn,Qe));let Ya=!1,Oi=!1,Qi=!1,yt=pn.getUniforms(),rn=Qe.uniforms;if(pe.useProgram(pn.program)&&(Ya=!0,Oi=!0,Qi=!0),ne.id!==Q&&(Q=ne.id,Oi=!0),Ya||le!==w){pe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),yt.setValue(B,"projectionMatrix",w.projectionMatrix),yt.setValue(B,"viewMatrix",w.matrixWorldInverse);let jt=yt.map.cameraPosition;jt!==void 0&&jt.setValue(B,Fe.setFromMatrixPosition(w.matrixWorld)),Ie.logarithmicDepthBuffer&&yt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&yt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),le!==w&&(le=w,Oi=!0,Qi=!0)}if(Qe.needsLights&&(bn.state.sunShadowMap.length>0&&yt.setValue(B,"sunShadowMap",bn.state.sunShadowMap,H),bn.state.directionalShadowMap.length>0&&yt.setValue(B,"directionalShadowMap",bn.state.directionalShadowMap,H),bn.state.spotShadowMap.length>0&&yt.setValue(B,"spotShadowMap",bn.state.spotShadowMap,H),bn.state.pointShadowMap.length>0&&yt.setValue(B,"pointShadowMap",bn.state.pointShadowMap,H)),re.isSkinnedMesh){yt.setOptional(B,re,"bindMatrix"),yt.setOptional(B,re,"bindMatrixInverse");let Ft=re.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),yt.setValue(B,"boneTexture",Ft.boneTexture,H))}re.isBatchedMesh&&(yt.setOptional(B,re,"batchingTexture"),yt.setValue(B,"batchingTexture",re._matricesTexture,H),yt.setOptional(B,re,"batchingIdTexture"),yt.setValue(B,"batchingIdTexture",re._indirectTexture,H),yt.setOptional(B,re,"batchingColorTexture"),re._colorsTexture!==null&&yt.setValue(B,"batchingColorTexture",re._colorsTexture,H));let Xn=fe.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&K.update(re,fe,pn),(Oi||Qe.receiveShadow!==re.receiveShadow)&&(Qe.receiveShadow=re.receiveShadow,yt.setValue(B,"receiveShadow",re.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&V.environment!==null&&(rn.envMapIntensity.value=V.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=dy()),Oi){if(yt.setValue(B,"toneMappingExposure",P.toneMappingExposure),Qe.needsLights&&Kd(rn,Qi),ke&&ne.fog===!0&&D.refreshFogUniforms(rn,ke),D.refreshMaterialUniforms(rn,ne,ge,Ae,T.state.transmissionRenderTarget[w.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let Ft=S,jt=0;for(let gi of T.state.lightProbeGridArray)gi.texture!==null&&(Ft.textures[jt]=gi.texture,Ft.min[jt]=gi.boundingBox.min,Ft.max[jt]=gi.boundingBox.max,Ft.resolution[jt]=gi.resolution,jt++);for(let gi in Ft)Ft[gi].length=jt;rn.probesSH.value=Ft.textures,rn.probesMin.value=Ft.min,rn.probesMax.value=Ft.max,rn.probesResolution.value=Ft.resolution}hr.upload(B,su(Qe),rn,H)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(hr.upload(B,su(Qe),rn,H),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&yt.setValue(B,"center",re.center),yt.setValue(B,"modelViewMatrix",re.modelViewMatrix),yt.setValue(B,"normalMatrix",re.normalMatrix),yt.setValue(B,"modelMatrix",re.matrixWorld),ne.uniformsGroups!==void 0){let Ft=ne.uniformsGroups;for(let jt=0,gi=Ft.length;jt<gi;jt++){let ou=Ft[jt];qe.update(ou,pn),qe.bind(ou,pn)}}return pn}function Kd(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.sunLights.needsUpdate=V,w.sunLightShadows.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function jd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(w,V,fe){let ne=z.get(w);ne.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),z.get(w.texture).__webglTexture=V,z.get(w.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:fe,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){let fe=z.get(w);fe.__webglFramebuffer=V,fe.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(w,V=0,fe=0){ce=w,ee=V,Z=fe;let ne=null,re=!1,ke=!1;if(w){let ze=z.get(w);if(ze.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(B.FRAMEBUFFER,ze.__webglFramebuffer),oe.copy(w.viewport),Ne.copy(w.scissor),Oe=w.scissorTest,pe.viewport(oe),pe.scissor(Ne),pe.setScissorTest(Oe),Q=-1;return}else if(ze.__webglFramebuffer===void 0)H.setupRenderTarget(w);else if(ze.__hasExternalTextures)H.rebindTextures(w,z.get(w.texture).__webglTexture,z.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ht=w.depthTexture;if(ze.__boundDepthTexture!==ht){if(ht!==null&&z.has(ht)&&(w.width!==ht.image.width||w.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(w)}}let Je=w.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(ke=!0);let et=z.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(et[V])?ne=et[V][fe]:ne=et[V],re=!0):w.samples>0&&H.useMultisampledRTT(w)===!1?ne=z.get(w).__webglMultisampledFramebuffer:Array.isArray(et)?ne=et[fe]:ne=et,oe.copy(w.viewport),Ne.copy(w.scissor),Oe=w.scissorTest}else oe.copy(Ee).multiplyScalar(ge).floor(),Ne.copy(be).multiplyScalar(ge).floor(),Oe=Pe;if(fe!==0&&(ne=J),pe.bindFramebuffer(B.FRAMEBUFFER,ne)&&pe.drawBuffers(w,ne),pe.viewport(oe),pe.scissor(Ne),pe.setScissorTest(Oe),re){let ze=z.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,ze.__webglTexture,fe)}else if(ke){let ze=V;for(let Je=0;Je<w.textures.length;Je++){let et=z.get(w.textures[Je]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Je,et.__webglTexture,fe,ze)}}else if(w!==null&&fe!==0){let ze=z.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ze.__webglTexture,fe)}Q=-1};function au(w){let V=z.get(w);return(V.__readFormat!==w.format||V.__readType!==w.type)&&(V.__readFormat=w.format,V.__readType=w.type,V.__formatReadable=Ie.textureFormatReadable(w.format),V.__typeReadable=Ie.textureTypeReadable(w.type)),V}this.readRenderTargetPixels=function(w,V,fe,ne,re,ke,Ke,ze=0){if(!(w&&w.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=z.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(Je=Je[Ke],Array.isArray(Je)&&(Je=Je[0])),Je){pe.bindFramebuffer(B.FRAMEBUFFER,Je);try{let et=w.textures[ze],ht=et.format,mt=et.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ze);let je=au(et);if(je.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-ne&&fe>=0&&fe<=w.height-re&&B.readPixels(V,fe,ne,re,ve.convert(ht),ve.convert(mt),ke)}finally{let et=ce!==null?z.get(ce).__webglFramebuffer:null;pe.bindFramebuffer(B.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(w,V,fe,ne,re,ke,Ke,ze=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=z.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(Je=Je[Ke],Array.isArray(Je)&&(Je=Je[0])),Je)if(V>=0&&V<=w.width-ne&&fe>=0&&fe<=w.height-re){pe.bindFramebuffer(B.FRAMEBUFFER,Je);let et=w.textures[ze],ht=et.format,mt=et.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ze);let je=au(et);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,gt),B.bufferData(B.PIXEL_PACK_BUFFER,ke.byteLength,B.STREAM_READ),B.readPixels(V,fe,ne,re,ve.convert(ht),ve.convert(mt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Gt=ce!==null?z.get(ce).__webglFramebuffer:null;pe.bindFramebuffer(B.FRAMEBUFFER,Gt);let It=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Bf(B,It,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,gt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ke),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(gt),B.deleteSync(It),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,fe=0){let ne=Math.pow(2,-fe),re=Math.floor(w.image.width*ne),ke=Math.floor(w.image.height*ne),Ke=V!==null?V.x:0,ze=V!==null?V.y:0;H.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,fe,0,0,Ke,ze,re,ke),pe.unbindTexture()},this.copyTextureToTexture=function(w,V,fe=null,ne=null,re=0,ke=0){let Ke,ze,Je,et,ht,mt,je,gt,Gt,It=w.isCompressedTexture?w.mipmaps[ke]:w.image;if(fe!==null)Ke=fe.max.x-fe.min.x,ze=fe.max.y-fe.min.y,Je=fe.isBox3?fe.max.z-fe.min.z:1,et=fe.min.x,ht=fe.min.y,mt=fe.isBox3?fe.min.z:0;else{let yt=Math.pow(2,-re);Ke=Math.floor(It.width*yt),ze=Math.floor(It.height*yt),w.isDataArrayTexture?Je=It.depth:w.isData3DTexture?Je=Math.floor(It.depth*yt):Je=1,et=0,ht=0,mt=0}ne!==null?(je=ne.x,gt=ne.y,Gt=ne.z):(je=0,gt=0,Gt=0);let Rt=ve.convert(V.format),dn=ve.convert(V.type),Qe;V.isData3DTexture?(H.setTexture3D(V,0),Qe=B.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(H.setTexture2DArray(V,0),Qe=B.TEXTURE_2D_ARRAY):(H.setTexture2D(V,0),Qe=B.TEXTURE_2D),pe.activeTexture(B.TEXTURE0),pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),pe.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);let bn=pe.getParameter(B.UNPACK_ROW_LENGTH),St=pe.getParameter(B.UNPACK_IMAGE_HEIGHT),ji=pe.getParameter(B.UNPACK_SKIP_PIXELS),pn=pe.getParameter(B.UNPACK_SKIP_ROWS),Ya=pe.getParameter(B.UNPACK_SKIP_IMAGES);pe.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,et),pe.pixelStorei(B.UNPACK_SKIP_ROWS,ht),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,mt);let Oi=w.isDataArrayTexture||w.isData3DTexture,Qi=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){let yt=z.get(w),rn=z.get(V),Xn=z.get(yt.__renderTarget),Ft=z.get(rn.__renderTarget);pe.bindFramebuffer(B.READ_FRAMEBUFFER,Xn.__webglFramebuffer),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let jt=0;jt<Je;jt++)Oi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,z.get(w).__webglTexture,re,mt+jt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,z.get(V).__webglTexture,ke,Gt+jt)),B.blitFramebuffer(et,ht,et+Ke,ht+ze,je,gt,je+Ke,gt+ze,B.DEPTH_BUFFER_BIT,B.NEAREST);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(re!==0||w.isRenderTargetTexture||z.has(w)){let yt=z.get(w),rn=z.get(V);pe.bindFramebuffer(B.READ_FRAMEBUFFER,I),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,W);for(let Xn=0;Xn<Je;Xn++)Oi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yt.__webglTexture,re,mt+Xn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yt.__webglTexture,re),Qi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rn.__webglTexture,ke,Gt+Xn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rn.__webglTexture,ke),re!==0?B.blitFramebuffer(et,ht,et+Ke,ht+ze,je,gt,je+Ke,gt+ze,B.COLOR_BUFFER_BIT,B.NEAREST):Qi?B.copyTexSubImage3D(Qe,ke,je,gt,Gt+Xn,et,ht,Ke,ze):B.copyTexSubImage2D(Qe,ke,je,gt,et,ht,Ke,ze);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Qi?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Qe,ke,je,gt,Gt,Ke,ze,Je,Rt,dn,It.data):V.isCompressedArrayTexture?B.compressedTexSubImage3D(Qe,ke,je,gt,Gt,Ke,ze,Je,Rt,It.data):B.texSubImage3D(Qe,ke,je,gt,Gt,Ke,ze,Je,Rt,dn,It):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ke,je,gt,Ke,ze,Rt,dn,It.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ke,je,gt,It.width,It.height,Rt,It.data):B.texSubImage2D(B.TEXTURE_2D,ke,je,gt,Ke,ze,Rt,dn,It);pe.pixelStorei(B.UNPACK_ROW_LENGTH,bn),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,St),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,ji),pe.pixelStorei(B.UNPACK_SKIP_ROWS,pn),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,Ya),ke===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&B.generateMipmap(Qe),pe.unbindTexture()},this.initRenderTarget=function(w){z.get(w).__webglFramebuffer===void 0&&H.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?H.setTextureCube(w,0):w.isData3DTexture?H.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?H.setTexture2DArray(w,0):H.setTexture2D(w,0),pe.unbindTexture()},this.resetState=function(){ee=0,Z=0,ce=null,pe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var Yl=class{};var Ba=new F;function qn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ba.copy(e),Ba[n]=0,Ba.normalize();let l=.5*a/(a+o),h=1-Ba.angleTo(i)/c;return Math.sign(Ba[t])===1?h*l:o/(a+o)+l+l*(1-h)}var An=class i extends Cn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new F,l=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,_=u.length/6,y=new F,p=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/_)){case 0:y.set(1,0,0),d[v+0]=qn(y,l,"z","y",r,n),d[v+1]=1-qn(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),d[v+0]=1-qn(y,l,"z","y",r,n),d[v+1]=1-qn(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),d[v+0]=1-qn(y,l,"x","z",r,e),d[v+1]=qn(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),d[v+0]=1-qn(y,l,"x","z",r,e),d[v+1]=1-qn(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),d[v+0]=1-qn(y,l,"x","y",r,e),d[v+1]=1-qn(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),d[v+0]=qn(y,l,"x","y",r,e),d[v+1]=1-qn(y,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Rd(i,e,t={}){let{t:n=0,eye:s=1,mouth:r=1,gx:a=0,gy:o=0,bg:c="#04070c",glow:l=!0,ink:h="#8df5ff",mouthInk:u=h,halo:f="#12d6ff"}=t;if(i.save(),i.setTransform(i.canvas.width/1024,0,0,i.canvas.height/650,0,0),i.fillStyle=c,i.fillRect(0,0,1024,650),i.lineCap=i.lineJoin="round",i.fillStyle=i.strokeStyle=h,l&&(i.shadowColor=f,i.shadowBlur=34*i.canvas.width/1024),e.eyes==="battery")gy(i,n,s);else if(e.eyes!=="none")for(let d of[-1,1])i.save(),i.translate(512+d*200+a,268+o),i.scale(1.18,1.18*Math.max(.04,s)),py(i,e.eyes,d,n),i.restore();i.save(),i.translate(512+a*.7,452+o*.6),i.scale(1.3*(.6+.4*r),1.3*Math.max(.04,r)),i.fillStyle=i.strokeStyle=u,my(i,e.mouth,n),i.restore(),i.restore()}function Cd(i,e){i.beginPath(),e.forEach(([t,n],s)=>s?i.lineTo(t,n):i.moveTo(t,n)),i.stroke()}function ys(i,e,t,n,s){i.beginPath(),i.ellipse(e,t,n,s,0,0,Math.PI*2),i.fill()}function py(i,e,t,n){switch(i.lineWidth=30,e==="wink"&&(e=t<0?"round":"chev"),e){case"round":ys(i,0,0,82,92),Ad(i,.9);break;case"big":ys(i,0,0,92,98),Ad(i,1);break;case"arc":i.beginPath(),i.arc(0,34,72,Math.PI*1.08,Math.PI*1.92),i.stroke();break;case"closed":i.beginPath(),i.arc(0,-28,70,Math.PI*.12,Math.PI*.88),i.stroke();break;case"chev":Cd(i,[[-52*-t,-48],[48*-t,0],[-52*-t,48]].map(([s,r])=>[s*1,r]));break;case"angry":case"focus":{let s=e==="angry";i.scale(t,1),i.beginPath(),i.moveTo(-92,s?8:6),i.lineTo(94,s?-78:-42),i.bezierCurveTo(108,s?30:34,60,s?84:58,0,s?80:54),i.bezierCurveTo(-50,s?78:52,-84,50,-92,s?8:6),i.fill();break}case"heart":{let s=1.05+.1*Math.sin(n*Math.PI*3);i.scale(s,s),i.fillStyle="#ff5a5f",i.shadowColor="#ff3040",i.beginPath(),i.moveTo(0,88),i.bezierCurveTo(-150,-10,-92,-128,0,-48),i.bezierCurveTo(92,-128,150,-10,0,88),i.fill(),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,.35)",ys(i,-46,-40,20,14);break}}}function Ad(i,e){i.save(),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,.75)",ys(i,26*e,-38*e,20*e,24*e),i.restore()}function my(i,e,t){switch(i.lineWidth=20,e){case"open":case"laugh":{let n=e==="laugh"?1.15+.22*Math.sin(t*Math.PI*8):1;i.beginPath(),i.moveTo(-62,-32),i.quadraticCurveTo(0,-22,62,-32),i.bezierCurveTo(66,24*n,36,60*n,0,60*n),i.bezierCurveTo(-36,60*n,-66,24*n,-62,-32),i.fill();break}case"smile":i.beginPath(),i.arc(0,-42,56,Math.PI*.15,Math.PI*.85),i.stroke();break;case"frown":i.beginPath(),i.arc(0,46,54,Math.PI*1.17,Math.PI*1.83),i.stroke();break;case"o":ys(i,0,0,24,30);break;case"gasp":ys(i,0,6,38,50+4*Math.sin(t*Math.PI*3));break;case"flat":Cd(i,[[-36,0],[36,0]]);break;case"hmm":i.beginPath(),i.moveTo(-48,20),i.bezierCurveTo(-20,-26,24,-14,50,4),i.stroke();break;case"sleep":ys(i,0,0,24+5*Math.sin(t*Math.PI/2),12+8*(1+Math.sin(t*Math.PI/2)));break}}function gy(i,e,t){i.save(),i.translate(512,315),i.scale(1,Math.max(.04,t));let n=470,s=230;i.lineWidth=18,i.strokeStyle="#eafcff",i.beginPath(),i.roundRect(-n/2,-s/2,n,s,46),i.stroke(),i.fillStyle="#eafcff",i.beginPath(),i.roundRect(n/2+16,-44,28,88,14),i.fill();let r=Math.floor(e%4/.8);i.shadowColor="#4dff3a";for(let a=0;a<4;a++)i.globalAlpha=a<r?1:a===r?.35+.35*Math.sin(e*8):.13,i.fillStyle="#6bea3b",i.beginPath(),i.roundRect(-n/2+26+a*106,-s/2+26,98,s-52,18),i.fill();i.globalAlpha=1,i.fillStyle="#fff",i.shadowColor="rgba(0,60,0,.6)",i.beginPath(),[[16,-84],[-50,14],[-6,14],[-18,84],[52,-20],[6,-20]].forEach(([a,o],c)=>c?i.lineTo(a,o):i.moveTo(a,o)),i.closePath(),i.fill(),i.restore()}var _y=Math.PI*2,Zl=()=>({y:0,x:0,rx:0,ry:0,rz:0,sq:0,t:[0,0,0],tp:[0,0,0],h:[0,0,0],hp:[0,0,0],lh:[-.56,.06,.1],rh:[.56,.06,.1],lhs:"t",rhs:"t",le:[-1,0,-.5],re:[1,0,-.5],lf:[-.23,.12,.07],rf:[.23,.12,.07],lfr:[0,-.2,0],rfr:[0,.2,0],lk:[-.2,.3,1],rk:[.2,.3,1],point:0}),qt=i=>e=>{let t=(e%4+4)%4,n=(a,o=0)=>Math.sin(_y*(a*t/4+o)),s=a=>{let o=a*t/4%1;return 4*o*(1-o)},r=(a,o)=>{let c=Math.min(1,Math.max(0,(t-a)/(o-a)));return c*c*(3-2*c)};return Object.assign(Zl(),i({t,S:n,hop:s,ease:r}))},dr=[{id:"happy",name:"Happy",face:{eyes:"arc",mouth:"open"},fx:["sparkL"],pose:qt(({S:i})=>({sq:.025*i(4),h:[.02*i(4),0,.09*i(2)],t:[0,0,.04*i(2)],hp:[0,.015*i(4,-.1),0],lh:[-.58-.04*i(2),.09+.05*i(4),.1],rh:[.58-.04*i(2),.09+.05*i(4),.1]}))},{id:"excited",name:"Excited",face:{eyes:"chev",mouth:"laugh"},fx:["sparkR","waves"],pose:qt(({S:i,hop:e})=>{let t=e(5),n=Math.min(1,t*1.6);return{y:.5*t,sq:.1*t-.1*Math.max(0,1-t*4),rz:.06*i(2.5*2/5*1),h:[-.06,0,-.1+.06*i(5)],t:[-.05,0,.03*i(5)],lh:[-.76,.66+.1*i(10),.46],rh:[.76,.66+.1*i(10,.5),.46],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12-.05*n,.1+.16*n],rf:[.28,.12+.05*n,.05-.1*n],lfr:[-.75*n,-.2,0],rfr:[.5*n,.25,0]}})},{id:"laughing",name:"Laughing",face:{eyes:"chev",mouth:"laugh"},fx:["sparkL","sparkR"],pose:qt(({S:i})=>({tp:[0,-.15+.02*i(12),-.05],t:[-.16+.05*i(12),0,.05*i(2)],rz:.05*i(2),sq:.02*i(12,.25),h:[-.16+.07*i(12,.1),0,.22+.06*i(2)],hp:[0,.02*i(12),0],lh:[-.5,-.02,.28],rh:[.1,.22+.03*i(12),.5],re:[1,-.2,.2],lf:[-.3,.2,.52],rf:[.32,.2+.04*Math.max(0,i(6)),.52],lfr:[-1.25,-.25,0],rfr:[-1.25,.25,0]}))},{id:"winking",name:"Winking",face:{eyes:"wink",mouth:"smile"},fx:["sparkPoint"],pose:qt(({S:i})=>({sq:.015*i(4),t:[0,.1,-.04],h:[.02,.08,-.1+.05*i(2)],rh:[.8,.42+.03*i(4),.45],re:[.6,-1,0],point:1,lh:[-.56,.08,.08]}))},{id:"cool",name:"Cool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:["star"],pose:qt(({S:i})=>({sq:.012*i(2),t:[-.06,0,.02*i(2)],h:[-.04+.05*i(4),.1*i(1),.06],lh:[.2,.3,.46],rh:[-.22,.36,.56],le:[-1,-1.1,.6],re:[1,-1.1,.7],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*i(4),.3,0]}))},{id:"thinking",name:"Thinking",face:{eyes:"round",mouth:"hmm",look:[26,-34]},fx:["question"],pose:qt(({S:i})=>({sq:.012*i(2),t:[.03,0,.03],h:[0,.1+.06*i(1),.16+.04*i(1,.2)],rh:[.12+.02*i(4),-.62,.6],rhs:"h",re:[.9,-.9,.2],lh:[.12,.22,.5],le:[-1,-.4,.3],rfr:[-.15-.15*i(4),.25,0]}))},{id:"curious",name:"Curious",face:{eyes:"round",mouth:"o",look:[10,-8]},fx:["sparkR"],pose:qt(({S:i})=>({tp:[0,-.04,-.28],t:[.62,0,.03*i(2)],h:[-.02+.03*i(2),.14*i(1),.17*i(1,.12)],hp:[0,-.02+.015*i(4),.02],lh:[-.24,.15,.55],rh:[.24,.15,.55],lhs:"r",rhs:"r",le:[-1,0,0],re:[1,0,0],lf:[-.4,.12,-.15],rf:[.4,.12,-.15],lfr:[0,-.5,0],rfr:[0,.5,0]}))},{id:"surprised",name:"Surprised",face:{eyes:"big",mouth:"gasp"},fx:["exclaim"],pose:qt(({S:i,hop:e})=>{let t=e(2)**3;return{y:.1*t,sq:.04*t,t:[-.08,0,0],h:[-.05,0,.02*i(16)],hp:[0,.03,0],lh:[-.47,-.52+.01*i(16),.72],rh:[.47,-.52+.01*i(16),.72],lhs:"h",rhs:"h",le:[-1,-.7,.3],re:[1,-.7,.3]}})},{id:"angry",name:"Angry",face:{eyes:"angry",mouth:"frown"},fx:["cloud"],pose:qt(({S:i})=>{let e=Math.max(0,i(4))**2;return{sq:-.02+.01*i(16),x:.008*i(24),t:[.1,0,.02*i(24)],h:[.12,.02*i(24),-.05*i(2)],hp:[0,-.04,.02],lh:[-.62,0+.04*i(4),.16],rh:[.62,0-.04*i(4),.16],le:[-1,.5,-.5],re:[1,.5,-.5],lf:[-.28,.12,.09],rf:[.28,.12+.16*e,.1],rfr:[-.3*e,.2,0]}})},{id:"sad",name:"Sad",face:{eyes:"closed",mouth:"frown"},fx:["tear"],pose:qt(({S:i})=>({tp:[0,-.16,-.12],t:[.16,0,0],sq:.012*i(2),h:[.2+.03*i(2),.04*i(1),.02],hp:[0,-.03,.02],lh:[-.12,.36,.56],rh:[.13,.33,.6],lhs:"r",rhs:"r",le:[-1,.2,.2],re:[1,.2,.2],lf:[-.17,.12,.42],rf:[.17,.12,.42],lfr:[0,-.1,0],rfr:[0,.1,0],lk:[0,1,.8],rk:[0,1,.8]}))},{id:"sleepy",name:"Sleepy",face:{eyes:"closed",mouth:"sleep"},fx:["zzz"],pose:qt(({S:i})=>({x:-.02,tp:[.62,.07+.012*i(1),-.1],t:[.25,0,1.28],sq:.018*i(1),h:[.02,0,.14+.02*i(1)],hp:[-.46,-.33+.02*i(1,-.1),.15],lh:[-.12,.14,.86],rh:[.8,.3,.36],lhs:"r",rhs:"r",le:[1,.2,.6],re:[0,.6,1],lf:[1.06,.16,.22],rf:[1.1,.16,-.16],lfr:[.5,1.3,0],rfr:[.5,1.5,0],lk:[0,0,1],rk:[0,1,0]}))},{id:"love",name:"In Love",face:{eyes:"heart",mouth:"smile"},fx:["hearts"],pose:qt(({S:i})=>({sq:.02*i(4),rz:.04*i(2),t:[0,0,.05*i(2)],h:[.03,.05*i(1),.12*i(2,.05)],lh:[-.38,-.56,.72],rh:[.38,-.56,.72],lhs:"h",rhs:"h",le:[-1,-.8,.2],re:[1,-.8,.2],rf:[.22,.12+.05*Math.max(0,i(2)),.05]}))},{id:"celebrating",name:"Celebrating",face:{eyes:"arc",mouth:"open"},props:["hat"],fx:["confetti"],pose:qt(({S:i,hop:e})=>{let t=e(4),n=i(2),s=Math.max(0,n),r=Math.max(0,-n);return{y:.26*t,sq:.06*t-.07*Math.max(0,1-t*4),rz:.1*n,ry:.25*i(1),t:[-.03,0,.06*n],h:[-.03,0,-.13*n],lh:[-.76,.56+.16*i(4),.44],rh:[.76,.56+.16*i(4,.5),.44],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12+.1*s,.07+.26*s],rf:[.25,.12+.1*r,.07+.26*r],lfr:[-.8*s,-.2,0],rfr:[-.8*r,.2,0]}})},{id:"working",name:"Coding",face:{eyes:"focus",mouth:"flat",look:[0,26]},props:["laptop"],fx:[],pose:qt(({S:i})=>({ry:-.5,tp:[0,-.15,-.16],t:[.14,0,0],sq:.008*i(2),h:[.08+.02*i(8),.18+.09*i(1),.03*i(2)],lh:[-.22,.2+.035*i(16),.66],rh:[.22,.2+.035*i(16,.5),.66],lhs:"r",rhs:"r",le:[-1,.2,0],re:[1,.2,0],lf:[-.42,.14,.3],rf:[.42,.14,.3],lfr:[-.3,-.6,0],rfr:[-.3,.6,0]}))},{id:"charging",name:"Charging",face:{eyes:"battery",mouth:"none"},props:["cable"],fx:["sparkR"],pose:qt(({S:i})=>({sq:.022*i(2),h:[.02*i(2),.04*i(1),.03*i(2,.1)],hp:[0,.015*i(2),0],lh:[-.56,.07+.02*i(2),.08],rh:[.56,.07+.02*i(2),.08]}))}],Jl=[{id:"wave",face:{eyes:"round",mouth:"smile"},fx:["sparkL"],pose:qt(({S:i,hop:e})=>({y:.05*e(4),sq:.03*i(4),rz:.04,t:[0,0,.1+.03*i(2)],h:[0,-.04,.1+.04*i(2)],rh:[.84+.2*i(6),.8-.1*i(6),.42],re:[1,-1.2,0],lh:[-.6,.1+.03*i(4),.12]}))},{id:"juggle",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:qt(({S:i})=>({sq:.025*i(8),t:[-.03,0,.04*i(4)],h:[-.05+.03*i(8),.07*i(2),.08*i(4)],lh:[-.66,.2+.1*i(8),.44],rh:[.66,.2+.1*i(8,.5),.44],le:[-1,-.6,-.3],re:[1,-.6,-.3],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*i(8),.3,0]}))},{id:"leap",face:{eyes:"arc",mouth:"laugh"},fx:[],pose:qt(({S:i})=>({sq:.05,h:[-.06,0,.04*i(4)],lh:[-.8,.62,.4],rh:[.8,.62,.4],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.28,.2,.28],rf:[.28,.14,-.12],lfr:[-.6,-.2,0],rfr:[.6,.2,0]}))},{id:"toss",face:{eyes:"round",mouth:"open"},fx:[],pose:i=>{let e=Math.min(1,i/.22),t=Math.min(1,Math.max(0,(i-.2)/.22)),n=t*t*(3-2*t);return Object.assign(Zl(),{y:.1*Math.sin(Math.PI*t),sq:-.06*e*(1-t)+.05*t,ry:.2,t:[-.08*e+.2*n,.25*n-.1*e,.04],h:[.02,.1,.04],rh:[.7-.05*e+.15*n,.75*e-.3*n,.3+.35*n],re:[1,-1,0],lh:[-.62,.1+.2*n,.1]})}},{id:"present",face:{eyes:"round",mouth:"smile"},fx:["sparkR"],pose:qt(({S:i})=>({ry:.28,sq:.02*i(4),t:[0,.15,-.06],h:[-.04,.12,-.05+.04*i(2)],rh:[.84+.04*i(4),.46+.1*i(4),.4],re:[.8,-1,0],point:1,lh:[-.6,.14+.04*i(4),.14]}))}],Pd=qt(({S:i})=>({tp:[0,-.12+.02*i(4),0],ry:.3,t:[.04,.1,-.08+.05*i(2)],sq:.015*i(4),h:[0,.1,.06-.05*i(2)],lh:[-.84,.36+.14*i(2),.12],rh:[.84,.36-.14*i(2),.3],le:[-1,-.6,0],re:[1,-.6,0],lf:[-.42,.12,0],rf:[.42,.12,.06],lfr:[0,-.5,0],rfr:[0,.5,0],lk:[-.7,.3,.8],rk:[.7,.3,.8]}));Jl.push({id:"surf",face:{eyes:"round",mouth:"open"},fx:[],pose:Pd},{id:"surfcool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:Pd});Jl.push({...dr.find(i=>i.id==="celebrating"),id:"win",props:[],fx:["sparkL","sparkR"]});var Gh={happy:["#1e7ccb","#5ae1ff",1],excited:["#7b3fe4","#d9a6ff",5],laughing:["#0d8a7b","#8dffd8",3],winking:["#9a3bb5","#ffb0f2",1.5],cool:["#34507a","#7fd4ff",.7],thinking:["#6a43b5","#b9a5ff",.6],curious:["#4c5fd6","#a9c4ff",1.2],surprised:["#c4412f","#ffc2a0",6],angry:["#b3161f","#ff7a5c",4],sad:["#3f6180","#9cc3dd",.25],sleepy:["#2a3590","#8c93ff",.2],love:["#b0305f","#ffa6cd",1.2],celebrating:["#ad2fb3","#ffc4f4",5],working:["#14634f","#5dffc0",.8],charging:["#2a8a35","#b6ff8a",2]};var xy={happy:["#d96c00","#ffd65c"],excited:["#e0312b","#ffb13d"],laughing:["#c9940a","#ffe98a"],winking:["#c93a4a","#ffb487"],cool:["#70412a","#ffb35c"],thinking:["#8f3d4f","#ffb48f"],curious:["#b8641a","#ffd48a"],surprised:["#d1263b","#ffc27a"],angry:["#a80f12","#ff6a3c"],sad:["#75564a","#dcae8c"],sleepy:["#57264a","#e08a6a"],love:["#bf2350","#ffa3a0"],celebrating:["#c22a78","#ffc46b"],working:["#6b3a12","#ffb03a"],charging:["#55851f","#e2ff8a"]},fn={blue:{brand:"#00b6d6",skin:"#00b6d6",sheen:1,coat:.22,film:!0,sole:"#0a86b4",dark:"#141c2e",glow:"#0b3550",glowE:"#3fe3ff",shine:"#bff4ff",shineE:"#8fe9ff",frame:"#232c44",frame2:"#4a5878",screen:"#05222e",screenE:"#19b9e6",slate:"#5a6886",gold:"#ffab00",goldE:"#ff9500",hatA:"#1177c9",hatB:"#59c8ff",ink:"#8df5ff",mouth:"#8df5ff",halo:"#12d6ff",bounce:"#1d8fc4",rim:"#9feaff",shade:["#04062e","#040526"],rays:Gh},orange:{brand:"#FF8303",skin:"#e87300",sheen:.2,coat:.1,film:!1,sole:"#a84a00",dark:"#26242a",glow:"#4a2006",glowE:"#ffa02e",shine:"#ffe9b0",shineE:"#ffc04d",frame:"#3a2f2a",frame2:"#6b5648",screen:"#2e1505",screenE:"#f08a19",slate:"#5c5a62",gold:"#ffb515",goldE:"#ff9500",hatA:"#e8391c",hatB:"#ff9a3c",ink:"#ffe68f",mouth:"#ffb84a",halo:"#ff9412",bounce:"#FF8303",rim:"#ffd9a0",shade:["#380306","#2a0206"],rays:Object.fromEntries(Object.entries(Gh).map(([i,e])=>[i,[...xy[i],e[2]]]))}};var sn=(i=0,e=0,t=0)=>new F(i,e,t),$l=i=>new F(i[0],i[1],i[2]),jl=(i,e,t)=>i+(e-i)*t,My=(i,e,t)=>i.map((n,s)=>jl(n,e[s],t)),Vh=i=>1+2.2*(i-1)**3+1.2*(i-1)**2,Sy=(i,e,t)=>new tn().setFromEuler(new Rn(i,e,t)),vs=2.6,Hn={a:.98,b:.71,c:.76},Ms={x:.755,y:.49,cy:-.02,n:3.2};function za(i,e,t,n,s=72){let r=new Ct(1,s,Math.round(s*.7)),a=r.attributes.position,o=r.attributes.normal,c=sn();for(let l=0;l<a.count;l++){let h=a.getX(l),u=a.getY(l),f=a.getZ(l),d=(Math.abs(h/i)**n+Math.abs(u/e)**n+Math.abs(f/t)**n)**(-1/n);a.setXYZ(l,h*d,u*d,f*d);let _=(y,p)=>Math.sign(y)*Math.abs(y*d/p)**(n-1)/p;c.set(_(h,i),_(u,e),_(f,t)).normalize(),o.setXYZ(l,c.x,c.y,c.z)}return r}var mr=(i,e)=>Hn.c*Math.max(0,1-Math.abs(i/Hn.a)**vs-Math.abs(e/Hn.b)**vs)**(1/vs);function Dd(i,e=1){let t=Math.cos(i),n=Math.sin(i),s=2/Ms.n;return[Math.sign(t)*Math.abs(t)**s*Ms.x*e,Math.sign(n)*Math.abs(n)**s*Ms.y*e]}function Ey(){let t=[],n=[],s=[],r=[],a=sn();for(let c=0;c<=24;c++)for(let l=0;l<=128;l++){let[h,u]=Dd(l/128*Math.PI*2,c/24),f=u+Ms.cy,d=mr(h,f);t.push(h,f,d+.012),n.push(h/(2*Ms.x)+.5,u/(2*Ms.y)+.5);let _=(y,p)=>Math.sign(y)*Math.abs(y/p)**(vs-1)/p;if(a.set(_(h,Hn.a),_(f,Hn.b),_(d,Hn.c)).normalize(),s.push(a.x,a.y,a.z),c<24&&l<128){let y=c*129+l,p=y+128+1;r.push(y,p,y+1,p,p+1,y+1)}}let o=new Tt;return o.setAttribute("position",new ot(t,3)),o.setAttribute("normal",new ot(s,3)),o.setAttribute("uv",new ot(n,2)),o.setIndex(r),o}function gr(i,e=48){return new cs(i.map(([t,n])=>new Re(t,n)),e)}function Kl(i,e,t=!1,n=64){return new hs(new ci(i.map(s=>sn(...s)),t,"centripetal"),n,e,12,t)}function Ld(i,e){let t=new Ze;return i.forEach((n,s)=>{let r=new Xe(new Ct(e,16,12));if(r.position.set(...n),t.add(r),!s)return;let a=sn(...i[s-1]),o=sn(...n),c=new Xe(new zt(e,e,a.distanceTo(o),16));c.position.copy(a).lerp(o,.5),c.quaternion.setFromUnitVectors(sn(0,1,0),o.clone().sub(a).normalize()),t.add(c)}),t}var pr=(i,e)=>(i.traverse(t=>{t.isMesh&&(t.material=e,t.castShadow=!0)}),i),Ql=class{constructor(e,t,n,s,r,a=7){this.L=s,this.n=a,this.bones=[];for(let y=0;y<a;y++){let p=new $s;p.name=`${e}_${y}`,p.position.y=-s*y/(a-1),t.add(p),this.bones.push(p)}let o=[],c=26,l=r(0),h=r(1);for(let y=0;y<=8;y++){let p=y/8*Math.PI/2;o.push([Math.max(1e-4,l*Math.sin(p)),l*Math.cos(p)])}for(let y=1;y<=c;y++)o.push([r(y/c),-s*y/c]);for(let y=1;y<=8;y++){let p=y/8*Math.PI/2;o.push([Math.max(1e-4,h*Math.cos(p)),-s-h*Math.sin(p)])}let u=gr(o.reverse(),28),f=u.attributes.position,d=[],_=[];for(let y=0;y<f.count;y++){let p=Math.min(a-1.0001,Math.max(0,-f.getY(y)/s*(a-1))),m=Math.floor(p),v=p-m,E=v*v*(3-2*v);d.push(m,m+1,0,0),_.push(1-E,E,0,0)}u.setAttribute("skinIndex",new rs(d,4)),u.setAttribute("skinWeight",new ot(_,4)),this.mesh=new Kr(u,n),this.mesh.name=e,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),t.updateMatrixWorld(!0),this.mesh.bind(new jr(this.bones))}pose(e,t,n){let s=t.clone().sub(e),r=s.length(),a=s.clone().normalize(),o=n.clone().addScaledVector(a,-n.dot(a));o.lengthSq()<1e-6&&o.set(0,0,1),o.normalize();let c=Math.sqrt(Math.max(0,(this.L/2)**2-(r/2)**2))*.95+.02,l=e.clone().lerp(t,.5).addScaledVector(o,c*1.7),h=sn(),u=sn(0,-1,0),f=new tn,d=new tn;for(let _=0;_<this.n;_++){let y=_/(this.n-1),p=1-y;this.bones[_].position.set(0,0,0).addScaledVector(e,p*p).addScaledVector(l,2*y*p).addScaledVector(t,y*y),h.set(0,0,0).addScaledVector(l,2*p).addScaledVector(e,-2*p).addScaledVector(t,2*y).addScaledVector(l,-2*y).normalize(),d.setFromUnitVectors(u,h),f.premultiply(d),u.copy(h),this.bones[_].quaternion.copy(f)}return u.clone()}};function Ln(){let i={skin:new xt({name:"skin",color:"#00b6d6",roughness:.4,clearcoat:.22,clearcoatRoughness:.35}),sole:new xt({name:"sole",color:"#0a86b4",roughness:.6}),dark:new xt({name:"dark",color:"#141c2e",roughness:.3,clearcoat:.8,clearcoatRoughness:.25}),glow:new Ht({name:"glow",color:"#0b3550",emissive:"#3fe3ff",emissiveIntensity:1.1}),gold:new xt({name:"gold",color:"#ffab00",roughness:.35,clearcoat:.5,emissive:"#ff9500",emissiveIntensity:.22}),red:new xt({color:"#ff2f45",roughness:.25,clearcoat:.8,emissive:"#ff1030",emissiveIntensity:.15}),blue:new xt({color:"#1496dd",roughness:.4,clearcoat:.4}),water:new xt({color:"#3fd0ff",roughness:.1,clearcoat:1,emissive:"#1aa9f0",emissiveIntensity:.3}),slate:new xt({color:"#5a6886",roughness:.45}),shine:new Ht({color:"#bff4ff",emissive:"#8fe9ff",emissiveIntensity:.6}),screen:new Ht({color:"#05222e",emissive:"#19b9e6",emissiveIntensity:.6}),frame:new Ht({color:"#232c44",roughness:.7}),white:new Ht({color:"#f4fbff",roughness:.5})},e=new Ze;e.name="Mascot";let t=new Ze;t.name="Rig",e.add(t);let n=(U,z,H,M)=>{let g=new Xe(z,H);return g.castShadow=g.receiveShadow=!0,M&&(g.name=M),U.add(g),g},s=new Ze;s.name="Torso",t.add(s);let r=za(.43,.46,.39,2.25,56);{let U=r.attributes.position;for(let M=0;M<U.count;M++){let g=1-.2*(U.getY(M)/.46);U.setX(M,U.getX(M)*g),U.setZ(M,U.getZ(M)*g)}r.computeVertexNormals();let z=r.attributes.normal,H=r.parameters.widthSegments+1;for(let M=0;M*H<z.count;M++){let g=M*H,R=g+H-1,$=sn().fromBufferAttribute(z,g).add(sn().fromBufferAttribute(z,R)).normalize();z.setXYZ(g,$.x,$.y,$.z),z.setXYZ(R,$.x,$.y,$.z)}}let a=n(s,r,i.skin,"Body");a.position.y=.29;let o=sn(0,.64,0),c=sn(.3,.47,.02),l=sn(.2,.06,.02),h=.3,u=.6,f=new Ze;f.name="Head",t.add(f);let d=new Ze;d.name="Skull",d.position.y=u,f.add(d);let _=n(d,za(Hn.a,Hn.b,Hn.c,vs,96),i.skin,"Shell"),y=document.createElement("canvas");y.width=720,y.height=Math.round(720*650/1024);let p=y.getContext("2d",{willReadFrequently:!0}),m=new _n(y);m.colorSpace=Ot,m.generateMipmaps=!1,m.minFilter=on;let v=new xt({name:"face",color:"#020306",roughness:.3,specularIntensity:.45,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:1}),E=n(d,Ey(),v,"Screen");E.castShadow=!1;let S=[];for(let U=0;U<160;U++){let[z,H]=Dd(U/160*Math.PI*2),M=H+Ms.cy;S.push([z,M,mr(z,M)+.004])}n(d,Kl(S,.052,!0,320),i.skin,"Rim");let A=[];for(let U of[-1,1]){let z=new Ze;z.name=U<0?"Ear_L":"Ear_R",z.position.set(U*(Hn.a-.03),-.04,0),z.rotation.z=-U*Math.PI/2,d.add(z),n(z,gr([[1e-4,-.06],[.3,-.06],[.335,-.02],[.335,.06],[.305,.105],[.25,.125],[1e-4,.125]]),i.dark);let H=n(z,new Yt(.185,.03,16,56),i.glow);H.rotation.x=Math.PI/2,H.position.y=.125,n(z,gr([[1e-4,.155],[.09,.15],[.13,.12]].reverse()),i.dark);let M=new Ze;M.name=U<0?"Antenna_L":"Antenna_R";let g=U*.5;M.position.set(g,Hn.b*(1-Math.abs(g/Hn.a)**vs)**(1/vs)-.02,0),d.add(M),n(M,gr([[1e-4,.09],[.045,.085],[.075,.04],[.1,-.02],[.1,-.06]].reverse()),i.dark),n(M,new zt(.024,.028,.2,14),i.dark).position.y=.14,n(M,new Ct(.085,28,20),i.dark).position.y=.27,A.push({g:M,s:U,base:-U*.2,x:0,z:0,vx:0,vz:0})}let T={},x={},b={},L={};for(let U of["l","r"]){let z=U==="l"?-1:1,H=U.toUpperCase();T[U+"a"]=new Ql("Arm_"+H,t,i.skin,.56,X=>jl(.15,.132,X)),T[U+"l"]=new Ql("Leg_"+H,t,i.skin,.34,X=>jl(.185,.155,X),5);let M=new Ze;M.name="Hand_"+H,t.add(M),n(M,za(.17,.17,.145,2.2,32),i.skin).position.y=-.05,L[U]=[];for(let X=0;X<3;X++){let D=new Ze;D.name=`Finger_${H}${X}`,D.position.set((X-1)*.082,-.125,0),D.rotation.z=(X-1)*.16,n(D,new ln(.068,.05,8,18),i.skin).position.y=-.015,M.add(D),L[U].push(D)}let g=n(M,new ln(.052,.08,8,18),i.skin,"Thumb_"+H);g.position.set(-z*.145,-.03,.02),g.rotation.z=-z*.75,x[U]=M;let R=new Ze;R.name="Foot_"+H,t.add(R),n(R,za(.195,.125,.25,2.5,40),i.skin).position.z=.03,n(R,za(.135,.02,.18,2.3,32),i.sole).position.set(0,-.116,.03),b[U]=R}let P,O={},k=(U,z,H)=>{let M=new Ze;M.name="Prop_"+U,H(M),M.visible=!1,z.add(M),O[U]={g:M,k:0}};k("glasses",d,U=>{let H=["########################","########################",".##########..##########.",".##########..##########.","..########....########..","...######......######..."],M=new Set(["1,3","1,4","2,4","2,5","2,7","3,5","3,6","3,8","1,15","1,16","2,16","2,17","2,19","3,17","3,18","3,20"]),g=new Cn(.062*1.01,.062*1.01,.07),R=[i.frame,i.shine];H.forEach(($,X)=>[...$].forEach((D,q)=>{if(D!=="#")return;let G=(q-11.5)*.062,N=.24-X*.062,ie=new Xe(g,R[M.has(`${X},${q}`)?1:0]);ie.castShadow=!0,ie.position.set(G,N,mr(G,N)+.06),ie.rotation.y=Math.atan2(mr(G-.02,N)-mr(G+.02,N),.04),U.add(ie)}))}),k("hat",d,U=>{let z=document.createElement("canvas");z.width=16,z.height=128;let H=z.getContext("2d"),M=new _n(z);M.colorSpace=Ot,P=g=>{for(let R=0;R<5;R++)H.fillStyle=R%2?g.hatB:g.hatA,H.fillRect(0,R*25.6,16,26);M.needsUpdate=!0},P(fn.blue),n(U,new sa(.27,.6,40,1,!0),new xt({map:M,roughness:.4,side:un})).position.y=.3,n(U,new Ct(.085,24,18),i.gold).position.y=.62,U.position.set(.16,Hn.b-.05,.02),U.rotation.z=-.2}),k("laptop",t,U=>{n(U,new An(.96,.045,.56,4,.02),i.slate).position.set(0,.03,.78),n(U,new An(.86,.012,.28,2,.005),i.dark).position.set(0,.056,.74);let H=new Ze;H.position.set(0,.05,1.07),H.rotation.x=.28,U.add(H),n(H,new An(.96,.54,.04,4,.02),i.slate).position.y=.27;let M=n(H,new yn(.88,.46),i.screen);M.position.set(0,.27,-.022),M.rotation.y=Math.PI}),k("cable",t,U=>{n(U,Kl([[.18,.42,-.36],[.42,.42,-.52],[.72,.3,-.42],[.82,.12,-.15],[.66,.045,.06],[.9,.045,.3],[1.5,.045,.2],[2.1,.045,-.5]],.042,!1,120),i.dark);let z=n(U,new zt(.09,.07,.16,24),i.dark);z.position.set(.18,.42,-.36),z.rotation.set(Math.PI/2,0,-.5)});let J=new Ze;J.name="FX",t.add(J);let I={},W=(U,z)=>{let H=new Ze;H.visible=!1,J.add(H),I[U]={g:H,k:0,...z(H)}},ee=(U,z,H,M)=>g=>{let R=[-.55,0,.55].map($=>{let X=n(g,new ln(.04,.16,8,16),i.gold);X.receiveShadow=!1;let D=M+$;return X.userData={ang:D},X.rotation.z=D-Math.PI/2,X});return g.position.set(U,z,H),{tick($){R.forEach((X,D)=>{let q=($*1.5+D*.12)%1,G=.16+.12*q;X.position.set(Math.cos(X.userData.ang)*G,Math.sin(X.userData.ang)*G,0);let N=Math.sin(Math.PI*q)**.6;X.scale.setScalar(.35+.65*N)})}}};W("sparkL",ee(-1.18,.42,.1,2.75)),W("sparkR",ee(1.02,.72,.1,.75)),W("sparkPoint",ee(1.12,-.42,.6,.5)),W("waves",U=>{let z=[0,1,2].map(H=>{let M=.2+H*.09,g=n(U,new Yt(M,.018,10,30,1.5),i.white);return g.rotation.z=Math.PI-.75,g});return U.position.set(-1.12,.05,0),{tick(H){z.forEach((M,g)=>M.scale.setScalar(.85+.2*Math.sin(H*9-g*1.2)))}}});let Z=[],ce=(U,z)=>(Z.push(z),U.add(z),z);W("question",U=>{let z=new Ze;z.add(new Xe(Kl([[-.14,.2,0],[-.1,.32,0],[.02,.37,0],[.14,.3,0],[.15,.18,0],[.04,.08,0],[0,-.04,0]],.05)));for(let[H,M,g]of[[-.14,.2,.05],[0,-.04,.05],[0,-.17,.062]]){let R=new Xe(new Ct(g,20,16));R.position.set(H,M,0),z.add(R)}return ce(U,pr(z,i.gold)),U.position.set(.98,.82,.1),{tick(H){z.position.y=.05*Math.sin(H*2.5),z.userData.rz=-.15+.15*Math.sin(H*1.8)}}}),W("exclaim",U=>{let z=new Ze;z.add(new Xe(gr([[1e-4,-.02],[.04,0],[.055,.06],[.1,.36],[.085,.42],[1e-4,.45]],28)));let H=new Xe(new Ct(.065,20,16));return H.position.y=-.13,z.add(H),ce(U,pr(z,i.gold)),U.position.set(1.02,.72,.1),{tick(M){let g=M*1.5%1;z.scale.setScalar(1+.2*Math.exp(-g*5)*Math.cos(g*20)),z.userData.rz=-.28+.06*Math.sin(M*20)*Math.exp(-g*4)}}}),W("star",U=>{let z=new nn;z.moveTo(0,.26);for(let[g,R,$,X]of[[.04,.04,.2,0],[.04,-.04,0,-.26],[-.04,-.04,-.2,0],[-.04,.04,0,.26]])z.quadraticCurveTo(g,R,$,X);let H=new Xe(new xn(z,{depth:.04,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:4})),M=new Ze;return H.position.z=-.02,M.add(H),ce(U,pr(M,i.gold)),U.position.set(1.2,.55,.15),{tick(g){let R=g*.7%1;M.scale.setScalar(.25+.8*Math.sin(Math.PI*R)),M.userData.rz=R*1.5}}}),W("cloud",U=>{let z=[];for(let M=0;M<80;M++){let g=M/80*Math.PI*2,R=.2+.065*Math.abs(Math.sin(g*2.5));z.push([Math.cos(g)*R*1.15,Math.sin(g)*R,0])}let H=new Ze;return H.add(new Xe(Kl(z,.026,!0,160))),H.add(Ld([[-.16,-.22,0],[-.24,-.32,0]],.026)),ce(U,pr(H,i.white)),U.position.set(1.02,.8,.1),{tick(M){H.scale.setScalar(1+.1*Math.sin(M*7)),H.position.x=.015*Math.sin(M*31)}}}),W("tear",U=>{let z=[0,1].map(H=>{let M=n(U,gr([[1e-4,-.075],[.04,-.068],[.066,-.035],[.07,0],[.045,.06],[.02,.11],[1e-4,.16]],24),i.water);return M.userData.i=H,M});return{head:!0,tick(H){z.forEach((M,g)=>{let R=(H/2+g*.5)%1,$=g?-.37:.37,X=-.08-.42*R*R;M.position.set($,X,mr($,X)+.06-.02*R),M.scale.setScalar(R<.2?R/.2:Math.max(.001,1-Math.max(0,(R-.85)/.15)))})}}}),W("zzz",U=>{let z=[0,1,2].map(()=>ce(U,pr(Ld([[-.1,.11,0],[.1,.11,0],[-.1,-.11,0],[.1,-.11,0]],.032),i.gold)));return U.position.set(.6,.5,.1),{tick(H){z.forEach((M,g)=>{let R=(H/4+g/3)%1;M.position.set(.55*R+.06*Math.sin(R*9),.95*R,0),M.scale.setScalar((.5+.75*R)*Math.min(1,R*6,(1-R)*5)),M.userData.rz=-.2+.2*Math.sin(R*8)})}}}),W("hearts",U=>{let z=new nn;z.moveTo(0,-.2),z.bezierCurveTo(-.34,.04,-.2,.3,0,.12),z.bezierCurveTo(.2,.3,.34,.04,0,-.2);let H=new xn(z,{depth:.06,bevelEnabled:!0,bevelSize:.035,bevelThickness:.05,bevelSegments:6,curveSegments:20});H.translate(0,0,-.03);let M=[0,1,2,3].map(()=>{let g=new Ze;return g.add(new Xe(H)),ce(U,pr(g,i.red))});return{tick(g){M.forEach((R,$)=>{let X=(g/4+$/4)%1,D=$%2?-1:1;R.position.set(D*(1+.14*Math.sin(X*8+$)),.25+1*X,.15),R.scale.setScalar((.55+$%3*.2)*Math.min(1,X*6,(1-X)*5)),R.userData.rz=D*-.25+.2*Math.sin(X*9)})}}}),W("confetti",U=>{let H=["#ffab00","#ff3d71","#7c4dff","#2fd15b","#18c5f4","#ff7a1a"],M=new Wt(new ln(.026,.06,4,10),new Ht({roughness:.4}),70);M.frustumCulled=!1,U.add(M);let g=Array.from({length:70},($,X)=>{let D=q=>{let G=Math.sin(X*127.1+q*311.7)*43758.5;return G-Math.floor(G)};return M.setColorAt(X,new Ge(H[X%H.length])),[D(1),D(2),D(3),D(4)]}),R=new vt;return{ground:!0,tick($){g.forEach(([X,D,q,G],N)=>{let ie=($/4*(1+N%2)+G)%1,C=X*6.283,K=.8+1.1*D;R.position.set(Math.cos(C)*K+.1*Math.sin($*3+N),3-3*ie,Math.sin(C)*K*.8),R.rotation.set($*3*(q+.3)+N,$*2+N,$*4*D),R.scale.setScalar(Math.min(1,ie*8,(1-ie)*8)),R.updateMatrix(),M.setMatrixAt(N,R.matrix)}),M.instanceMatrix.needsUpdate=!0}}}),J.traverse(U=>{U.castShadow=U.receiveShadow=!1});let Q=["y","x","rx","ry","rz","sq","point"],le=["t","tp","h","hp","le","re","lf","rf","lfr","rfr","lk","rk"],oe=dr[0],Ne=oe.face,Oe=0,j=null,he=1,Se=9,Ae=0,ge=0,Te=2,it={x:0,y:0},Ee={x:0,y:0},be=0,Pe=null,te="",ae=new tn;function _e(U){t.position.set(U.x,U.y,0),t.rotation.set(U.rx,U.ry+be,U.rz);let z=U.sq+Ae;t.scale.set(1-z*.55,1+z,1-z*.55),s.position.set(U.tp[0],h+U.tp[1],U.tp[2]),s.rotation.set(...U.t),s.updateMatrix(),f.position.copy(o).applyMatrix4(s.matrix).add($l(U.hp)),f.rotation.set(U.h[0]+Ee.y,U.h[1]+Ee.x,U.h[2]),f.updateMatrix()}let Y=(U,z)=>{let H=$l(U);return z==="t"&&H.applyMatrix4(s.matrix),z==="h"&&H.add(sn(0,u,0)).applyMatrix4(f.matrix),H};function ue(U){for(let z of["l","r"]){let H=z==="l"?-1:1,M=sn(c.x*H,c.y,c.z).applyMatrix4(s.matrix),g=U[z+"hw"],$=T[z+"a"].pose(M,g,$l(U[z+"e"])).clone().negate(),X=g.clone().sub(M).setY(0).add(sn(0,0,.6)).normalize(),D=$.clone().cross(X);D.lengthSq()<1e-4&&D.set(1,0,0),D.normalize();let q=D.clone().cross($).normalize();x[z].quaternion.setFromRotationMatrix(new ut().makeBasis(D,$,q)),x[z].position.copy(g);let G=z==="r"?U.point:0;L[z].forEach((C,K)=>C.scale.set(1,K===0&&G?1+1.5*G:1-.3*G,1)),b[z].position.set(...U[z+"f"]),b[z].rotation.set(...U[z+"fr"],"YXZ"),b[z].updateMatrix();let N=sn(l.x*H,l.y,l.z).applyMatrix4(s.matrix),ie=sn(0,.03,-.06).applyMatrix4(b[z].matrix);T[z+"l"].pose(N,ie,$l(U[z+"k"]))}}let Fe=(U,z)=>(U.lhw=Y(U.lh,U.lhs),U.rhw=Y(U.rh,U.rhs),U);function Ce(U){let z={x:f.rotation.z*1,z:f.rotation.x*1,y:t.position.y};for(let H of A){H.px??=z.x,H.pz??=z.z,H.py??=z.y,H.vx+=-(z.x-H.px)*26-H.x*160*U,H.vz+=-(z.z-H.pz)*26-H.z*160*U-(z.y-H.py)*8;let M=Math.exp(-6*U);H.vx*=M,H.vz*=M,H.x=cr.clamp(H.x+H.vx*U,-.6,.6),H.z=cr.clamp(H.z+H.vz*U,-.6,.6),H.px=z.x,H.pz=z.z,H.py=z.y,H.g.rotation.set(H.z,0,H.base+H.x)}}let de={ink:new Ge,mouth:new Ge,halo:new Ge},We=[[i.skin.color,"skin"],[i.sole.color,"sole"],[i.dark.color,"dark"],[i.slate.color,"slate"],[i.gold.color,"gold"],[i.gold.emissive,"goldE"],[i.glow.color,"glow"],[i.glow.emissive,"glowE"],[i.frame.color,"frame"],[i.shine.color,"shine"],[i.shine.emissive,"shineE"],[i.screen.color,"screen"],[i.screen.emissive,"screenE"],[de.ink,"ink"],[de.mouth,"mouth"],[de.halo,"halo"]].map(([U,z])=>({c:U,key:z,from:new Ge,to:new Ge})),Ve=1,B,xe=!1,Me=U=>{for(let z of We)z.c.lerpColors(z.from,z.to,U)},Ie={theme(U,z=!1){let H=fn[U];B=H.brand,Ve=z?1:0,P(H),i.skin.specularIntensity=H.sheen,i.skin.clearcoat=H.coat,i.skin.toneMapped!==H.film&&(i.skin.toneMapped=H.film,i.skin.needsUpdate=!0);for(let M of We)M.from.copy(M.c),M.to.set(H[M.key]);z&&Me(1)},object:e,emotions:dr,pickables:[_,E,a],head:f,get emotion(){return oe.id},set(U,z=!1){let H=dr.find(M=>M.id===U)??Jl.find(M=>M.id===U);H&&(j=z?null:Pe,he=z?1:0,Se=z?9:0,oe=H,Oe=0,z?Ne=oe.face:ge-=1.3)},talk(U){xe=U},still(){Ae=ge=0},poke(){ge+=ge>0?2:3.2,Te=.01},twirl(){Ie.twirling||(Ie.twirling=1e-4)},lookAt(U,z){it.x=U,it.y=z},update(U,z){if(U=Math.min(Math.max(U,0),.05),Oe+=U,Se+=U,he=Math.min(1,he+U/.6),ge+=-Ae*190*U,ge*=Math.exp(-7*U),Ae=cr.clamp(Ae+ge*U,-.22,.22),Ie.twirling){Ie.twirling=Math.min(1,Ie.twirling+U/.9);let D=Ie.twirling;be=D*D*(3-2*D)*Math.PI*2,D>=1&&(Ie.twirling=0,be=0)}Ve<1&&(Ve=Math.min(1,Ve+U/.5),Me(Ve*Ve*(3-2*Ve)));let H=oe.id==="sleepy"?0:1,M=1-Math.exp(-6*U);Ee.x+=(it.x*.28*H-Ee.x)*M,Ee.y+=(it.y*.16*H-Ee.y)*M;let g=oe.pose(Oe);if(j&&he<1){let D=Vh(he),q={...g};for(let G of Q)q[G]=jl(j[G],g[G],D);for(let G of le)q[G]=My(j[G],g[G],D);_e(q),Fe(g);for(let G of["lhw","rhw"]){q[G]=j[G].clone().lerp(g[G],D);let N=Math.sin(Math.PI*he);q[G].x+=(G==="lhw"?-1:1)*.16*N,q[G].z+=.14*N}ue(q),Pe=q}else _e(g),Fe(g),ue(g),Pe=g;Ce(U);for(let[D,q]of[...Object.entries(O),...Object.entries(I)]){let G=(oe.props??[]).includes(D)||(oe.fx??[]).includes(D);q.k=cr.clamp(q.k+U*(G?Se>.2?3.2:0:-7),0,1),q.g.visible=q.k>0,q.g.scale.setScalar(Math.max(.001,G?Vh(q.k):q.k)),q.tick&&q.g.visible&&q.tick(Oe)}if(J.position.copy(d.position).applyMatrix4(f.matrix),J.quaternion.identity(),I.tear.g.quaternion.copy(f.quaternion),I.confetti.g.position.copy(J.position).negate(),z){e.updateMatrixWorld(!0);for(let D of Z)D.parent.getWorldQuaternion(ae).invert(),D.quaternion.copy(ae).multiply(z.quaternion).multiply(Sy(0,0,D.userData.rz??0))}let R=1,$=1;if(Se<.13?R=$=1-Se/.13:(Ne!==oe.face&&(Ne=oe.face),Se<.4&&(R=$=Vh((Se-.13)/.27))),Te-=U,Te<0){let D=-Te/.16;D>=1?Te=1.8+Math.random()*3:["round","big","angry","focus","wink"].includes(Ne.eyes)&&(R*=Math.abs(1-2*D))}let X=Ne.look??[0,0];pe({t:Oe,eye:R,mouth:$,gx:X[0]+Ee.x/.28*34,gy:X[1]+Ee.y/.16*24})},resetFace(){te=""},async exportGLB(){let U=oe.id,z=[t,s,f,...A.map(q=>q.g),...Object.values(x),...Object.values(b),...L.r,...Object.values(T).flatMap(q=>q.bones)],H=[],M=24,g=4*M;Ae=ge=0,be=0,Ee.x=Ee.y=0,it.x=it.y=0,Ie.twirling=0;for(let q of dr){Ie.set(q.id,!0);let G=z.map(()=>({p:[],q:[],s:[]})),N=[];for(let C=0;C<g;C++)Ie.update(1/M);for(let C=0;C<=g;C++)C&&Ie.update(1/M),N.push(C/M),z.forEach((K,se)=>{let we=G[se];we.p.push(...K.position.toArray()),we.q.push(...K.quaternion.toArray()),we.s.push(...K.scale.toArray())});let ie=z.flatMap((C,K)=>{let se=[new Zi(C.name+".quaternion",N,G[K].q),new Ji(C.name+".position",N,G[K].p)];return(C===t||L.r.includes(C))&&se.push(new Ji(C.name+".scale",N,G[K].s)),se});H.push(new ya(q.name,4,ie))}Ie.set("happy",!0),Ie.update(.001);let R=[J,...Object.values(O).map(q=>q.g)],$=R.map(q=>q.visible);R.forEach(q=>{q.visible=!1});let X=i.skin.color.clone();i.skin.color.set(B);let D=await new Yl().parseAsync(e,{binary:!0,onlyVisible:!0,animations:H});return i.skin.color.copy(X),R.forEach((q,G)=>{q.visible=$[G]}),Ie.set(U,!0),D}};function pe(U){U.ink="#"+de.ink.getHexString(),U.mouthInk="#"+de.mouth.getHexString(),U.halo="#"+de.halo.getHexString();let z=xe?{...Ne,mouth:"open"}:Ne;xe&&(U.mouth*=.22+.5*Math.abs(Math.sin(U.t*11))+.28*Math.abs(Math.sin(U.t*6.3)));let H=[U.ink,z.eyes,z.mouth,U.eye.toFixed(2),U.mouth.toFixed(2),U.gx.toFixed(0),U.gy.toFixed(0),/laugh|gasp|sleep/.test(Ne.mouth)||/heart|battery/.test(Ne.eyes)?U.t.toFixed(2):""].join();H!==te&&(te=H,Rd(p,z,U),m.needsUpdate=!0)}return Ie.theme("blue",!0),Pe=Fe(Object.assign(Zl())),Ie}var Dn=(i,e)=>new xt({color:new Ge(i).multiplyScalar(.8),roughness:.42,specularIntensity:.5,clearcoat:.15,clearcoatRoughness:.35,toneMapped:!1,...e}),Wh=new xt({color:"#1d1512",roughness:.25,clearcoat:.6}),by=new At({color:"#ffffff",toneMapped:!1}),Ha=new Ht({color:"#b9c0cb",roughness:.25,metalness:.75}),Nd=new Ht({color:"#f5b52a",roughness:.3,metalness:.5}),Pt=(i,e,t,n=0,s=0,r=0)=>{let a=new Xe(e,t);return a.position.set(n,s,r),i.add(a),a},Xh=(i,e=48)=>new cs(i.map(t=>new Re(...t)),e);function Ss(i,e,t=0,n=1){let s=new Ze;s.name="Face",s.position.set(0,t,e),s.scale.setScalar(n),i.add(s);let r=[-1,1].map(l=>{let h=new Ze;return h.position.x=l*.12,s.add(h),Pt(h,new Ct(.062,20,16),Wh).scale.set(.85,1.1,.5),Pt(h,new Ct(.02,12,10),by,.018,.026,.026),h}),a=Pt(s,new Yt(.06,.016,8,20,Math.PI*.8),Wh,0,-.06,.008);a.rotation.z=Math.PI*1.1;let o=Pt(s,new Ct(.066,20,16),Wh,0,-.1,0);o.scale.set(1,1,.3);let c=Math.random()*4;return(l,h)=>{let u=(l+c)%3.4,f=u<.14?Math.abs(1-u/.07):1;r.forEach(d=>d.scale.set(1+.12*h,Math.max(.08,f)*(1+.15*h),1)),a.visible=h<=.5,o.visible=h>.5}}var qh=(i,e,t,n=.03)=>Pt(i,new hs(new ci(t.map(s=>new F(...s))),24,n,10),e);function Ty(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,e+"dd"),r.addColorStop(.45,e+"55"),r.addColorStop(1,e+"00"),s.fillStyle=r,s.fillRect(0,0,128,128);let a=new _n(n);a.colorSpace=Ot;let o=Pt(i,new yn(t,t),new At({map:a,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0}),0,.1,-.3);return o.userData.nohit=!0,o}function wy(i){let e=Dn("#ff3346",{emissive:"#ff2036",emissiveIntensity:.1}),t=Ty(i,"#ff5a4a",1.7);Pt(i,Xh([[1e-4,-.33],[.4,-.33],[.42,-.3],[.42,-.24],[.4,-.2],[.33,-.2],[.33,.14],[.315,.24],[.27,.34],[.2,.41],[.1,.455],[1e-4,.465]]),e),qh(i,Ha,[[-.13,-.3,0],[-.14,-.5,0],[-.2,-.66,.06]]),qh(i,Ha,[[.13,-.3,0],[.14,-.5,0],[.19,-.74,.06]]);let n=Ss(i,.325,.06);return(s,r)=>{n(s,r),e.emissiveIntensity=.1+r*(.4+.15*Math.sin(s*9)),t.material.opacity=r*(.85+.15*Math.sin(s*9)),t.scale.setScalar(.7+.35*r)}}function Ay(i){let t=new Ze;i.add(t),Pt(t,new ln(.29,.42,12,40),Dn("#ffc21a")),Pt(t,new zt(.29+.012,.29+.012,.2,48),Dn("#2a211d"),0,-.2,0),Pt(t,new zt(.11,.12,.12,28),Ha,0,.53,0);let n=Ss(t,.29,.12),s=new nn([[.02,.2],[-.12,-.03],[-.01,-.03],[-.04,-.2],[.12,.05],[.01,.05]].map(a=>new Re(...a))),r=[-1,1].map(a=>{let o=Pt(i,new xn(s,{depth:.05,bevelSize:.015,bevelThickness:.015,bevelSegments:2}),Dn("#ff8303",{emissive:"#ff8303",emissiveIntensity:.35}),a*.55,.12,0);return o.userData.nohit=!0,o});return(a,o)=>{n(a,o),t.scale.set(1-.05*o*Math.sin(a*12),1+.07*o*Math.sin(a*12),1),r.forEach((c,l)=>{let h=o*(.75+.35*Math.sin(a*10+l*3));c.visible=h>.02,c.scale.setScalar(Math.max(.001,h)),c.rotation.z=(l?-1:1)*.25})}}function Ry(i){Pt(i,new ln(.31,.24,12,40),Dn("#2b8cff")),Pt(i,new zt(.318,.318,.08,48),Dn("#1660c4"),0,-.1,0).position.y=-.14,Pt(i,new zt(.035,.035,.24,16),Ha,0,.5,0);let e=new Ze;e.position.y=.6,i.add(e),Pt(e,new Ct(.075,20,16),Dn("#ffd23a"));for(let r=0;r<3;r++){let a=new Ze;a.rotation.y=r/3*Math.PI*2,e.add(a);let o=Pt(a,new Ct(.2,24,16),Dn("#ff5a3c"),.26,0,0);o.scale.set(1,.14,.5),o.rotation.x=.35}let t=Ss(i,.31,.08),n=0,s=0;return(r,a)=>{t(r,a);let o=Math.min(.05,Math.max(0,r-s));s=r,n+=o*(.5+26*a),e.rotation.y=n,i.userData.lift=.14*a}}function Cy(i){let e=new Ze;e.rotation.x=Math.PI/2,i.add(e),Pt(e,Xh([[1e-4,-.17],[.38,-.17],[.42,-.12],[.42,.06],[.4,.13],[.33,.17],[1e-4,.17]],56),Dn("#8b4dff"));let t=Pt(e,new Yt(.31,.022,12,56),Dn("#c9a8ff"),0,.17,0);t.rotation.x=Math.PI/2;let n=Ss(i,.175,.02),s=[0,1,2,3].map(r=>{let a=Pt(i,new Yt(.5,.022,10,28,.9),new At({color:"#8b4dff",transparent:!0,toneMapped:!1}));return a.rotation.z=(r%2?Math.PI:0)-.45,a.userData.nohit=!0,a});return(r,a)=>{n(r,a),i.userData.shake=.025*a*Math.sin(r*60),s.forEach((o,c)=>{let l=(r*1.6+(c>>1)*.5)%1;o.visible=a>.05,o.scale.setScalar(1+.6*l),o.material.opacity=a*(1-l)})}}function Py(i){Pt(i,new An(.72,.72,.2,5,.09),Dn("#12b76a")),Pt(i,new An(.52,.52,.06,5,.03),Dn("#0a3d2a"),0,0,.1);for(let s=0;s<4;s++)for(let r of[-1,1]){let a=-.24+s*.16;Pt(i,new ln(.03,.1,6,12),Nd,r*.41,a,0).rotation.z=Math.PI/2,Pt(i,new ln(.03,.1,6,12),Nd,a,r*.41,0)}let e=new At({color:"#7dffbe",toneMapped:!1}),t=[-1,1].map(s=>Pt(i,new An(.07,.12,.02,3,.01),e,s*.11,.05,.14)),n=Pt(i,new Yt(.07,.018,8,20,Math.PI*.8),e,0,-.06,.14);return n.rotation.z=Math.PI*1.1,(s,r)=>{let a=(s+1)%3<.12?.15:1;t.forEach((o,c)=>{o.scale.y=a*(1+.3*r*Math.sin(s*14+c*2))}),n.scale.setScalar(1+.35*r),i.userData.wag=.2*r*Math.sin(s*5)}}function Iy(i){Pt(i,Xh([[1e-4,-.46],[.16,-.45],[.235,-.36],[.235,-.24],[.19,-.15],[.19,.15],[.235,.24],[.235,.36],[.16,.45],[1e-4,.46]],40),Dn("#ffb98a")).rotation.z=Math.PI/2,[[-.31,"#8b4dff",.24],[.31,"#2b8cff",.24],[-.23,"#12b76a",.235],[.23,"#ff3346",.235]].forEach(([n,s,r])=>{Pt(i,new zt(r+.006,r+.006,.05,40),Dn(s),n,0,0).rotation.z=Math.PI/2});let e=[-1,1].map(n=>{let s=new Ze;return s.position.x=n*.44,i.add(s),qh(s,Ha,[[0,0,0],[n*.16,0,0],[n*.26,.06,0],[n*.3,.24,0]],.028),s}),t=Ss(i,.19,.03,.85);return(n,s)=>{t(n,s),e.forEach((r,a)=>{r.rotation.z=(a?1:-1)*s*.4*Math.sin(n*11)}),i.userData.wag=.14*s*Math.sin(n*7)}}function Ni(i){return[["led",wy,.28,"surprised"],["motor",Ry,-.24,"cool"],["buzzer",Cy,.1,"laughing"],["battery",Ay,-.3,"love"],["resistor",Iy,-.12,"winking"],["chip",Py,-.2,"celebrating"]].filter(e=>!i||i===e[0]).map(([e,t,n,s],r)=>{let a=new Ze,o=new Ze,c=[];a.add(o);let l=t(o);return o.traverse(h=>{h.isMesh&&!h.userData.nohit&&(h.userData.part=r,c.push(h))}),{name:e,g:a,body:o,at:new F,tilt:n,mood:s,hit:c,tick:l,power:0,poke:0,pokeV:0}})}var ec=class extends Xt{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Cn;e.deleteAttribute("uv");let t=new Ht({side:hn}),n=new Ht,s=new Pi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Xe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Wt(e,n,6),o=new vt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Xe(e,_r(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Xe(e,_r(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Xe(e,_r(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Xe(e,_r(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Xe(e,_r(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Xe(e,_r(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function _r(i){return new _a({color:0,emissive:16777215,emissiveIntensity:i})}var $t=null,tc=null,Yh=0,Ly=700;function Dy(){$t=new Wl({antialias:!0,alpha:!0,canvas:document.createElement("canvas")}),$t.setPixelRatio(1),$t.setSize(2,2,!1),$t.debug.checkShaderErrors=!1,$t.toneMapping=Ta,$t.shadowMap.enabled=!0,$t.shadowMap.type=ds;let i=new ec,e=new ur($t);tc=e.fromScene(i,.04).texture,i.dispose(),e.dispose(),$t.setScissorTest(!0)}function Nn(i){$t||Dy(),Yh++;let e=i.getContext("2d"),t=1,n=!1,s=!1,r=null,a={env:tc,setPixelRatio(o){t=o},setSize(o,c){let l=Math.round(o*t),h=Math.round(c*t);i.width!==l&&(i.width=l),i.height!==h&&(i.height=h)},render(o,c){if(r=[o,c],!n||s)return;let l=i.width,h=i.height,u=$t.domElement;(u.width<l||u.height<h)&&$t.setSize(Math.max(u.width,l),Math.max(u.height,h),!1),$t.setViewport(0,0,l,h),$t.setScissor(0,0,l,h),$t.render(o,c),e.clearRect(0,0,l,h),e.drawImage(u,0,u.height-h,l,h,0,0,l,h)},softStart(o,c){let l=[];o.traverse(d=>{d.visible||(l.push(d),d.visible=!0)});let h=$t.compileAsync(o,c);l.forEach(d=>{d.visible=!1});let u=()=>{s||n||(n=!0,clearTimeout(f),r&&a.render(...r))},f=setTimeout(u,Ly);h.then(u,u)},get ready(){return n},dispose(){s||(s=!0,--Yh||setTimeout(()=>{!Yh&&$t&&(tc.dispose(),$t.dispose(),$t=tc=null)},2e3))}};return a}var Ui=(i,e,t)=>Math.max(e,Math.min(t,i)),Ny=i=>i*i*(3-2*i),Ud=i=>1+2.4*(i-1)**3+1.4*(i-1)**2,Fd=["happy","curious","love","happy"],Od=["laughing","love","surprised"],Zh=.042,Bd={w:9.6,h:5.4,bottom:-2.72,me:[0,-1.32,.9],led:[-2.6,.06,.1],resistor:[-3.7,-.95,.2],chip:[-2.3,-1.92,.3],motor:[2.6,.02,0],battery:[3.75,-.95,.1],buzzer:[2.3,-1.95,.3]},Uy={w:5.2,h:8.2,bottom:-2.75,me:[0,-.1,1],led:[-1.72,1.1,.1],motor:[1.8,1.04,0],buzzer:[1.92,-.6,.3],battery:[.1,2.1,-.2],resistor:[.25,-2.12,.4],chip:[-1.88,-.72,.3]};function Fy(i,{theme:e="orange",still:t=!1}={}){let n=fn[e],s=Nn(i);s.setPixelRatio(Math.min(devicePixelRatio,2));let r=new Xt;r.environment=s.env,r.environmentIntensity=.5;let a=new Ut("#ffffff",2.1),o=new Ut(n.rim,1.2);a.position.set(-1.6,5.4,4.4),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=6,a.shadow.normalBias=.03,a.shadow.bias=-4e-4,Object.assign(a.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:14}),o.position.set(3,2,-4),r.add(new cn("#ffffff",n.bounce,.8),a,o);let c=Ln();c.theme(e,!0);let l=new Ze,h=new Ze;c.object.position.y=-1.15,h.add(c.object),l.add(h),r.add(l);let u=Ni();u.forEach(g=>r.add(g.g));let f=["Ear_L","Ear_R"].map(g=>c.object.getObjectByName(g)),d=40,_=8,y=new Float32Array((d+1)*(_+1)*3),p=y.slice(),m=[];for(let g=0;g<d;g++)for(let R=0;R<_;R++){let $=g*(_+1)+R,X=$+_+1;m.push($,$+1,X,X,$+1,X+1)}let v=new Tt;v.setAttribute("position",new an(y,3)),v.setAttribute("normal",new an(p,3)),v.setIndex(m);let E=new Xe(v,new xt({color:"#2b211c",roughness:.4,clearcoat:.4,side:un}));E.frustumCulled=!1,r.add(E);let S=new Xe(new ln(.08,.1,8,20),E.material);r.add(S);let A=new Wt(new Ct(.056,14,12),new At({color:"#ffc928",toneMapped:!1}),12);A.frustumCulled=!1,r.add(A);let T=new er,x=new F,b=new F,L=new F,P=new F,O=new F,k=new vt,J=new F(0,1,0),I=new F(0,0,1),W=-1,ee=-1,Z=0,ce=!1,Q=0,le=0,oe=1.5,Ne=0,Oe=0,j=0,he=-1,Se=!1,Ae=Bd;function ge(g){let R=W>=0&&Z>.01;if(E.visible=S.visible=R,A.visible=R&&ce,!R)return;let $=u[W],X=$.at.x<0?-1:1;f[X<0?0:1].getWorldPosition(T.v0),$.g.getWorldPosition(T.v3),x.subVectors(T.v0,T.v3).normalize(),T.v3.addScaledVector(x,.4);let D=T.v0.distanceTo(T.v3);T.v1.copy(T.v0).add(b.set(X*(.3+D*.35),-.1,0)),T.v2.copy(T.v3).addScaledVector(x,D*.45).add(b.set(X*.15,.05*Math.sin(g*3),0));let q=Math.max(2,Math.round(D/.24));A.count=Math.min(12,q);let G=Ny(Ui(Z,0,1));for(let N=0;N<=d;N++){let ie=N/d*G;T.getPoint(ie,x),T.getTangent(ie,L),P.crossVectors(L,I).normalize(),O.crossVectors(P,L);for(let C=0;C<=_;C++){let K=C/_*Math.PI*2,se=Math.cos(K),we=Math.sin(K),ve=(N*(_+1)+C)*3;p[ve]=P.x*se+O.x*we,p[ve+1]=P.y*se+O.y*we,p[ve+2]=P.z*se+O.z*we,y[ve]=x.x+p[ve]*Zh,y[ve+1]=x.y+p[ve+1]*Zh,y[ve+2]=x.z+p[ve+2]*Zh}}v.attributes.position.needsUpdate=v.attributes.normal.needsUpdate=!0,S.position.copy(x),S.quaternion.setFromUnitVectors(J,L);for(let N=0;N<A.count;N++)T.getPoint((N/A.count+g*.55)%1,k.position),k.position.z+=.02,k.updateMatrix(),A.setMatrixAt(N,k.matrix);A.instanceMatrix.needsUpdate=!0}function Te(){W=ee,ee=-1,Z=0,ce=!1,oe=9,c.set("happy")}function it(g){if(!Se){if(g===W&&ce){oe=3.2;return}g===W&&ee<0||(ee=g,W<0&&Te())}}let Ee=new wt(26,1,.1,60);function be(){let g=i.clientWidth,R=i.clientHeight;if(!g||!R)return;s.setSize(g,R,!1),Ee.aspect=g/R,Ae=Ee.aspect<1.1?Uy:Bd,u.forEach(q=>q.at.set(...Ae[q.name]));let $=2*Math.tan(13*Math.PI/180),X=Math.max(Ae.h/$,Ae.w/($*Ee.aspect)),D=Ae.bottom+X*$/2-Math.max(0,X*$-Ae.h)*.3;Ee.position.set(0,D+.3,X),Ee.lookAt(0,D,0),Ee.updateProjectionMatrix(),Ee.updateMatrixWorld()}let Pe=new fs,te=new Re,ae=[...c.pickables,...u.flatMap(g=>g.hit)],_e=null,Y=0,ue=0,Fe=g=>{let R=i.getBoundingClientRect();te.set((g.clientX-R.left)/R.width*2-1,1-(g.clientY-R.top)/R.height*2),Pe.setFromCamera(te,Ee);let $=Pe.intersectObjects(ae,!1)[0];return $?$.object.userData.part??"me":null},Ce=g=>{if(_e?.what==="me"){let $=(g.clientX-_e.x)*.011;_e.x=g.clientX,_e.far+=Math.abs($),Y+=$,ue=0;return}if(g.pointerType==="touch")return;let R=g.target===i?Fe(g):null;if(he=typeof R=="number"?R:-1,i.style.cursor=R==="me"?"grab":R!=null?"pointer":"",W<0){let $=i.getBoundingClientRect();c.lookAt(Ui((g.clientX-$.left-$.width/2)/innerWidth*2.4,-1,1),Ui((g.clientY-$.top-$.height/2)/innerHeight*2,-1,1))}},de=g=>{if(g.button||t)return;let R=Fe(g);R!=null&&(_e={what:R,x:g.clientX,far:0},i.setPointerCapture(g.pointerId),R==="me"&&(i.style.cursor="grabbing"))},We=g=>{if(!_e)return;let R=_e;if(_e=null,i.style.cursor="",!(g.type!=="pointerup"||R.far>.06)){if(R.what!=="me"){u[R.what].pokeV+=5,it(R.what);return}c.poke(),(W<0||ce)&&(c.set(Od[j++%Od.length]),oe=Math.max(oe,2.6))}};addEventListener("pointermove",Ce),i.addEventListener("pointerdown",de),i.addEventListener("pointerup",We),i.addEventListener("pointercancel",We);function Ve(g){if(Q+=g,le+=g,oe-=g,W>=0){let R=u[W].at;c.lookAt(Ui((R.x-Ae.me[0])/1.8,-1,1),Ui((Ae.me[1]+.3-R.y)/1.5,-1,1)),Se||ee>=0||oe<=0?(ce=!1,Z-=g*3.2,Z<=0&&(W=-1,c.lookAt(0,0),Se?ee=-1:ee>=0?Te():(c.set(Fd[Oe++%Fd.length]),oe=2.2))):Z<1&&(Z+=g*1.7,Z>=1&&(Z=1,ce=!0,oe=3.8,u[W].pokeV+=4,c.set(u[W].mood)))}else oe<=0&&!Se&&(ee=Ne++%u.length,Te());u.forEach((R,$)=>{let X=Q,D=$*1.7,q=t?1:Ui((le-.25-$*.09)/.75,0,1),G=q?Ud(q):0,N=R.body.userData;R.power+=((Se||ce&&W===$?1:0)-R.power)*(1-Math.exp(-9*g)),R.pokeV+=-R.poke*160*g,R.pokeV*=Math.exp(-7*g),R.poke=Ui(R.poke+R.pokeV*g,-.25,.3),R.tick(X,R.power),R.g.position.set(...Ae.me).setZ(0).lerp(R.at,.15+.85*G),R.g.position.y+=.07*Math.sin(X*1.3+D)+(N.lift??0),R.g.position.x+=.04*Math.sin(X*.9+D*2)+(N.shake??0),R.g.rotation.set(.1+.1*Math.sin(X*.8+D),-R.at.x*.12+.2*Math.sin(X*.7+D),R.tilt+.1*Math.sin(X+D)+(N.wag??0)+(1-q)*3),R.g.scale.setScalar(Math.max(.001,G*(1+R.poke+(he===$?.08:0))))}),l.scale.setScalar(Math.max(.001,Ae.me[2]*(t?1:Ud(Ui(le/.7,0,1))))),l.position.x=Ae.me[0],l.position.y=Ae.me[1]+.06*Math.sin(Q*1.5),l.rotation.z=.03*Math.sin(Q*1.1),_e?.what!=="me"&&(Y=Math.atan2(Math.sin(Y),Math.cos(Y)),ue+=-Y*38*g,ue*=Math.exp(-7*g),Y+=ue*g),h.rotation.y=Y,c.update(g,Ee),r.updateMatrixWorld(!0),ge(Q)}let B=performance.now(),xe=!1,Me=0,Ie=g=>{let R=Ui((g-B)/1e3,0,.05);B=g,s.ready&&Ve(R),s.render(r,Ee),xe&&(Me=requestAnimationFrame(Ie))},pe=g=>{g=g&&!t,g!==xe&&(xe=g,cancelAnimationFrame(Me),g&&(B=performance.now(),Me=requestAnimationFrame(Ie)))},U=!0,z=()=>pe(U&&!document.hidden),H=new ResizeObserver(()=>{be(),s.render(r,Ee)}),M=new IntersectionObserver(g=>{U=g[g.length-1].intersectionRatio>.002,z()},{threshold:[0,.002,.01]});return be(),c.set("happy",!0),c.still(),Ve(t?.05:0),s.render(r,Ee),s.softStart(r,Ee),H.observe(i),M.observe(i),document.addEventListener("visibilitychange",z),z(),{parts:u.map(g=>g.name),plug:it,all(g){if(g!==Se){if(Se=g,t){for(let R=0;R<12;R++)Ve(.05);s.render(r,Ee);return}c.set(g?"celebrating":"happy"),g?u.forEach(R=>{R.pokeV+=4}):W<0&&(oe=2)}},get state(){return{active:W,lit:ce,emotion:c.emotion}},destroy(){pe(!1),H.disconnect(),M.disconnect(),document.removeEventListener("visibilitychange",z),removeEventListener("pointermove",Ce),i.removeEventListener("pointerdown",de),i.removeEventListener("pointerup",We),i.removeEventListener("pointercancel",We),r.traverse(g=>{g.geometry?.dispose();for(let R of[g.material].flat())R?.dispose?.()}),s.dispose()}}}var Es=(i,e,t)=>Math.max(e,Math.min(t,i)),Jh=i=>i*i*(3-2*i),Oy=i=>1+2.2*(i-1)**3+1.2*(i-1)**2,zd={w:9.6,h:5.2,me:[2.15,2.15,1],bot:3.2,s:[1.14,1.1,1.1],bs:.84,up:0},By={w:4.6,h:7.6,me:[0,0,-1.06],bot:1.06,s:[1.35,1.2,1],bs:.8,up:.55},$h=[["motor",-.3,.52,0,Math.PI,.64],["motor2",.3,.52,0,Math.PI,.64],["battery",0,1.24,0,0,1.22],["buzzer",0,1.24,.36,0,.52],["resistor",-1,0,0,0,.78],["resistor2",1,0,0,0,.78],["chip",0,2.36,.02,0,1.42],["led",0,3.17,0,0,.5]],Hd=.2,kd=.75,zy=Hd*($h.length-1)+kd+.15;function Hy(i,{theme:e="orange",still:t=!1,onBoot:n}={}){let s=fn[e],r=Nn(i);r.setPixelRatio(Math.min(devicePixelRatio,2));let a=new Xt;a.environment=r.env,a.environmentIntensity=.5;let o=new Ut("#ffffff",2.1),c=new Ut(s.rim,1.2);o.position.set(-1.6,7,4.4),o.castShadow=!0,o.shadow.mapSize.set(2048,1024),o.shadow.radius=6,o.shadow.normalBias=.03,o.shadow.bias=-4e-4,Object.assign(o.shadow.camera,{left:-6,right:6,top:5,bottom:-4,near:1,far:16}),c.position.set(3,4,-4),a.add(new cn("#ffffff",s.bounce,.8),o,c);let l=new Xe(new yn(40,5),new ga({color:"#7a3500",opacity:.2}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,a.add(l);let h=Ln();h.theme(e,!0);let u=new Ze,f=new Ze;f.add(h.object),u.add(f),a.add(u);let d=Ni(),_=Ni().filter(Y=>Y.name==="motor"||Y.name==="resistor");_.forEach(Y=>{Y.name+="2"});let y=$h.map(([Y])=>[...d,..._].find(ue=>ue.name===Y));y.forEach((Y,ue)=>{a.add(Y.g),Y.juggle=d.indexOf(Y),Y.slot=$h[ue],Y.k=1,Y.mark=1,Object.assign(Y,{pos:new F,rot:0,size:0,from:{pos:new F,rot:0,size:0}}),Y.faces=[],Y.body.traverse(Fe=>{Fe.name==="Face"&&Y.faces.push(Fe),Fe.isMesh&&!Fe.userData.nohit&&(Fe.castShadow=!0,Fe.userData.part=9)})});let p=zd,m=-1,v=0,E=0,S=0,A=!1,T=0,x=p.me[0],b=p.s[0],L=0,P=0,O=1,k=0,J=0,I={pos:new F,rot:0,size:0},W=(Y,ue)=>{let Fe=Y<0?Math.PI+1:T>.5?.75+.45*Math.sin(ue*9):-1;return W[Y]=(W[Y]??Fe)+(Fe-(W[Y]??Fe))*.25,W[Y]};function ee(Y,ue){let Fe=b;if(ue===1&&Y.juggle>=0){let Ce=(E/2.7+Y.juggle/6)%1,de=3.35;if(Ce<.7){let We=Ce/.7,Ve=Math.PI*We;I.pos.set(1.12*Math.cos(Ve)-.3*Math.cos(Ve)**9,.95+(de-.95)*Math.sin(Ve)**.85,.5)}else{let We=(Ce-.7)/.3;I.pos.set(-.82+1.64*Jh(We),.95-.2*Math.sin(Math.PI*We),.62+.4*Math.sin(Math.PI*We))}I.pos.multiplyScalar(Fe).x+=x,I.rot=E*2.2+Y.juggle,I.size=.5*Fe;return}if(ue===2){let[Ce,de,We,Ve,B,xe]=Y.slot,Me=p.bs,Ie=T*(.3+.1*Math.sin(E*2.4));if(I.pos.set(de,We,Ve),I.rot=B,I.size=xe*Me,Ce.startsWith("resistor")){let pe=W(de,E);I.pos.set(de*.36+Math.cos(pe)*.44,1.56+Math.sin(pe)*.44,.06),I.rot=de<0?pe-Math.PI:pe}(Ce==="chip"||Ce==="led")&&(I.pos.x+=T*.07*Math.sin(E*3.2),I.rot+=T*-.09*Math.sin(E*3.2)),I.pos.multiplyScalar(Me),I.pos.y+=Ie,I.pos.x+=p.bot;return}I.pos.set(x,1.2*Fe,-.3),I.rot=0,I.size=0,ue===1&&I.pos.set(x,3*Fe,0)}function Z(Y,ue=0){if(Y===m)return;let Fe=m;if(m=Y,v=0,S=ue/1e3,A=!1,n?.(null),y.forEach((Ce,de)=>{Ce.from.pos.copy(Ce.pos),Ce.from.rot=Math.atan2(Math.sin(Ce.rot),Math.cos(Ce.rot)),Ce.from.size=Ce.size,Ce.k=0,Ce.wait=Y===2?.1+de*Hd:de*.05,Ce.mark=0,Ce.rot=Ce.from.rot}),Y===0&&Fe<0&&(k=0),h.lookAt(0,0),h.set(Y<0?"happy":Y===0?"wave":Y===1?"juggle":"present"),t){for(let Ce=0;Ce<90;Ce++)Ne(.05,!0);r.render(a,ce)}}let ce=new wt(26,1,.1,60);function Q(){let Y=i.clientWidth,ue=i.clientHeight;if(!Y||!ue)return;r.setSize(Y,ue,!1),ce.aspect=Y/ue,p=ce.aspect<1?By:zd;let Fe=2*Math.tan(13*Math.PI/180),Ce=Math.max(p.h/Fe,p.w/(Fe*ce.aspect)),de=Ce*Fe*.5-.5-Math.max(0,Ce*Fe-p.h)*.32-p.up*.4;ce.position.set(0,de+.5,Ce),ce.lookAt(0,de,0),ce.updateProjectionMatrix(),ce.updateMatrixWorld(),m<0&&(x=p.me[0],b=p.s[0])}let le=new F;function oe(){A=!0,h.set("celebrating"),le.set(p.bot,1.5*p.bs,0).project(ce),n?.([(le.x+1)/2,(1-le.y)/2]),y.forEach(Y=>{Y.pokeV+=3})}function Ne(Y,ue){E+=Y,v+=Y,S=Math.max(0,S-Y),h.talk(S>0&&!ue);let Fe=1-Math.exp(-5*Y),Ce=p.me[Math.max(0,m)];x+=(Ce-x)*Fe,b+=(p.s[Math.max(0,m)]-b)*Fe,k=Es(k+(m>=0?Y/.75:-Y/.3),0,1),u.position.set(x,-3.6*(1-Oy(k))*b,0),u.scale.setScalar(b),u.visible=k>0,P+=-L*38*Y,P*=Math.exp(-7*Y),L+=P*Y,f.rotation.set(0,L+Es((x-Ce)*.5,-.5,.5),Es((Ce-x)*.12,-.15,.15)),m===2&&!A&&v>zy&&oe(),T+=((A?1:0)-T)*(1-Math.exp(-4*Y)),m===2&&h.lookAt(A?.5:.9,-.1),O=Math.min(1,O+Y/.9),y.forEach((de,We)=>{de.wait-=Y,de.wait<=0&&(de.k=Math.min(1,de.k+Y/kd)),ee(de,m);let Ve=Jh(de.k),B=de.from;de.k<1?(de.pos.lerpVectors(B.pos,I.pos,Ve),m===2&&(de.pos.y+=1.1*Math.sin(Math.PI*Ve),de.pos.z+=.7*Math.sin(Math.PI*Ve)),de.size=B.size+(I.size-B.size)*Ve,de.rot=B.rot+(I.rot+(m===2&&I.size?Math.PI*2:0)-B.rot)*Ve):(de.mark||(de.mark=1,m===2&&(de.pokeV+=4,!A&&!ue&&y.forEach((pe,U)=>{U<We&&(pe.pokeV+=1.2)}))),de.pos.copy(I.pos),de.rot=I.rot,de.size=I.size),m===2&&de.wait>0&&B.size>0&&(de.pos.y+=.06*Math.sin(E*5+We)),de.pokeV+=-de.poke*160*Y,de.pokeV*=Math.exp(-7*Y),de.poke=Es(de.poke+de.pokeV*Y,-.25,.3);let xe=m===2?Ve:0,Me=!A||!xe||de.name==="battery"?0:de.name==="buzzer"?E%2.2<.9?.8:0:1;de.power+=(Me-de.power)*(1-Math.exp(-9*Y)),de.tick(E,de.power),de.faces.forEach(pe=>{pe.visible=xe<.6});let Ie=de.size*(1+de.poke*.7);if(de.g.visible=de.size>.01,de.g.scale.setScalar(Math.max(.001,Ie)),de.g.position.copy(de.pos),de.g.rotation.set(0,0,de.rot),xe>0){let pe=xe*(-.2+.1*Math.sin(E*1.1)*T+Jh(O)*Math.PI*2),U=Math.cos(pe),z=Math.sin(pe),H=de.pos.x-p.bot,M=de.pos.z;de.k>=1&&de.g.position.set(p.bot+H*U+M*z,de.pos.y,M*U-H*z),de.g.rotation.order="YXZ",de.g.rotation.y=de.k>=1?pe:0}xe||(de.g.rotation.order="XYZ",de.g.rotation.y=m===1?.3*Math.sin(E+We):0)}),h.update(Y,ce),a.updateMatrixWorld(!0)}let Oe=new fs,j=new Re,he=[...h.pickables];y.forEach(Y=>Y.body.traverse(ue=>{ue.userData.part===9&&he.push(ue)}));let Se=Y=>{let ue=i.getBoundingClientRect();return j.set((Y.clientX-ue.left)/ue.width*2-1,1-(Y.clientY-ue.top)/ue.height*2),Oe.setFromCamera(j,ce),Oe.intersectObjects(he,!1)[0]?.object},Ae=Y=>{if(Y.pointerType==="touch")return;i.style.cursor=Se(Y)?"pointer":"";let ue=i.getBoundingClientRect();m===0&&h.lookAt(Es((Y.clientX-ue.left)/ue.width*2-1.4,-1,1),Es((Y.clientY-ue.top)/ue.height*2-1,-1,1))},ge=Y=>{let ue=t?null:Se(Y);if(ue){if(ue.userData.part===9){A&&O>=1&&(O=0),y.forEach(Fe=>{Fe.pokeV+=3});return}h.poke(),J++%2&&(P+=9)}};i.addEventListener("pointermove",Ae),i.addEventListener("click",ge);let Te=0,it=!1,Ee=0,be=!0,Pe=Y=>{let ue=Es((Y-Te)/1e3,0,.05);Te=Y,r.ready&&Ne(ue),r.render(a,ce),it&&(Ee=requestAnimationFrame(Pe))},te=()=>{let Y=be&&!document.hidden&&!t;Y!==it&&(it=Y,cancelAnimationFrame(Ee),Y&&(Te=performance.now(),Ee=requestAnimationFrame(Pe)))},ae=new ResizeObserver(()=>{Q(),t&&Ne(.001,!0),r.render(a,ce)}),_e=new IntersectionObserver(Y=>{be=Y[Y.length-1].intersectionRatio>.002,te()},{threshold:[0,.002,.01]});return Q(),h.set("happy",!0),h.still(),y.forEach(Y=>{Y.wait=0}),Ne(0),r.render(a,ce),r.softStart(a,ce),ae.observe(i),_e.observe(i),document.addEventListener("visibilitychange",te),te(),{beat:Z,get state(){return{beat:m,booted:A,emotion:h.emotion}},destroy(){be=!1,te(),ae.disconnect(),_e.disconnect(),document.removeEventListener("visibilitychange",te),i.removeEventListener("pointermove",Ae),i.removeEventListener("click",ge),a.traverse(Y=>{Y.geometry?.dispose();for(let ue of[Y.material].flat())ue?.dispose?.()}),r.dispose()}}}var ka=(i,e,t)=>Math.max(e,Math.min(t,i)),ky=i=>i*i*(3-2*i),Gy=3.4,Vy=.18;function Wy(i,{theme:e="orange",still:t=!1,moods:n,spots:s,onLand:r,onPress:a}){let o=fn[e],c=Nn(i);c.setPixelRatio(Math.min(devicePixelRatio,2));let l=new Xt;l.environment=c.env,l.environmentIntensity=.5;let h=Ln();h.theme(e,!0);let u=new Ze,f=new Ze;h.object.position.y=-1.15,f.position.y=1.15,f.add(h.object),u.add(f),l.add(u);let d=new Ut("#ffffff",2.1),_=new Ut(o.rim,1.2);d.position.set(-1.6,6,4.4),d.target=u,d.castShadow=!0,d.shadow.mapSize.set(1024,1024),d.shadow.radius=6,d.shadow.normalBias=.03,d.shadow.bias=-4e-4,Object.assign(d.shadow.camera,{left:-3,right:3,top:4,bottom:-3,near:1,far:14}),_.position.set(3,4,-4),l.add(new cn("#ffffff",o.bounce,.8),_),u.add(d);let y=[],p=1,m=1,v=60,E=-1,S=0,A="off",T=0,x=1,b=0,L=-1,P=!1,O=0,k={x:0,y:0},J=[],I=[],W=be=>({x:y[be].x,y:y[be].y+(J[be]??0)*y[be].h}),ee=new wt(14,1,1,400);function Z(){let be=i.clientWidth,Pe=i.clientHeight;if(!be||!Pe)return;p=be,m=Pe,y=s(),v=y[0].h*(p<700?2.7:2.15)/2.75,c.setSize(p,m,!1),ee.aspect=p/m;let te=m/v/(2*Math.tan(7*Math.PI/180));ee.position.set(0,0,te),ee.far=te+30,ee.updateProjectionMatrix(),ee.updateMatrixWorld()}function ce(be){S=be,A="crouch",T=0,h.set("leap")}function Q(be){if(t||be===E&&A==="stay"){L=-1;return}A==="stay"?ce(be):L=be}function le(be,Pe){u.position.set((be-p/2)/v,(m/2-Pe)/v,0)}function oe(be){if(T+=be,!y.length)return;for(let ae=0;ae<y.length;ae++){let _e=E===ae&&(A==="stay"||A==="crouch")?A==="crouch"?.15:.07:0;J[ae]??=0,I[ae]=((I[ae]??0)-(J[ae]-_e)*260*be)*Math.exp(-9*be),J[ae]=ka(J[ae]+I[ae]*be,-.12,.34),a?.(ae,J[ae])}if(A==="off"&&P&&(A="air",T=0,x=.75,b=0,S=0,k.x=y[0].x,k.y=-y[0].h,h.set("leap")),A==="stay"){let ae=W(E);if(le(ae.x,ae.y),L>=0&&L!==E){let _e=L;L=-1,ce(_e)}else T>Gy&&ce((E+1)%y.length)}else if(A==="crouch"){let ae=W(E);if(le(ae.x,ae.y),T>Vy){k.x=ae.x,k.y=ae.y;let _e=Math.abs(S-E);x=.62+.16*_e,b=_e>1||S<E?Math.sign(y[S].x-ae.x):0,I[E]=-2.5,A="air",T=0}}let Pe=0;if(A==="air"){Pe=ka(T/x,0,1);let ae=W(S),_e=E<0;le(k.x+(ae.x-k.x)*Pe,_e?k.y+(ae.y-k.y)*Pe*Pe:k.y+(ae.y-k.y)*Pe-y[S].h*(.75+.2*x)*4*Pe*(1-Pe)),Pe>=1&&(E=S,A="stay",T=0,I[E]=4.6,h.poke(),h.set(n[E]),r?.(E),L===E&&(L=-1))}let te=A==="air"&&E>=0?Math.sign(y[S].x-k.x):0;O+=(te-O)*(1-Math.exp(-10*be)),f.rotation.set(0,O*.5,-b*Math.PI*2*ky(Pe)*(A==="air"?1:0)-O*.1),u.visible=A!=="off",h.update(be,ee),l.updateMatrixWorld(!0)}let Ne=be=>{if(be.pointerType==="touch"||!y.length||E<0)return;let Pe=i.getBoundingClientRect();h.lookAt(ka((be.clientX-Pe.left-y[E].x)/500,-1,1),ka((be.clientY-Pe.top-y[E].y+y[E].h)/400,-1,1))};addEventListener("pointermove",Ne);let Oe=0,j=!1,he=0,Se=!1,Ae=be=>{let Pe=ka((be-Oe)/1e3,0,.05);Oe=be,c.ready&&oe(Pe),c.render(l,ee),j&&(he=requestAnimationFrame(Ae))},ge=()=>{let be=Se&&!document.hidden&&!t;be!==j&&(j=be,cancelAnimationFrame(he),be&&(Oe=performance.now(),he=requestAnimationFrame(Ae)))},Te=()=>{t&&(E=0,A="stay",T=0,oe(.001)),c.render(l,ee)},it=new ResizeObserver(()=>{Z(),Te()}),Ee=new IntersectionObserver(be=>{let Pe=be[be.length-1];Se=Pe.isIntersecting,Pe.intersectionRatio>.45&&(P=!0),ge()},{threshold:[0,.5]});return Z(),h.set(t?"happy":"leap",!0),h.still(),t&&r?.(0),u.visible=t,Te(),c.softStart(l,ee),it.observe(i),Ee.observe(i),document.addEventListener("visibilitychange",ge),{to:Q,get state(){return{at:E,mode:A,emotion:h.emotion}},destroy(){Se=!1,ge(),it.disconnect(),Ee.disconnect(),document.removeEventListener("visibilitychange",ge),removeEventListener("pointermove",Ne),l.traverse(be=>{be.geometry?.dispose();for(let Pe of[be.material].flat())Pe?.dispose?.()}),c.dispose()}}}var xr=class extends us{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new va(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){let c=r.parse(JSON.parse(o));t&&t(c)},n,s)}parse(e){return new Ga(e)}},Ga=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,n="ltr"){let s=[],r=qy(e,t,this.data,n);for(let a=0,o=r.length;a<o;a++)s.push(...r[a].toShapes());return s}};function qy(i,e,t,n){let s=Array.from(i),r=e/t.resolution,a=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*r,o=[],c=0,l=0;(n=="rtl"||n=="tb")&&s.reverse();for(let h=0;h<s.length;h++){let u=s[h];if(u===`
`)c=0,l-=a;else{let f=Xy(u,r,c,l,t);n=="tb"?(c=0,l+=t.ascender*r):c+=f.offsetX,o.push(f.path)}}return o}function Xy(i,e,t,n,s){let r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let a=new ba,o,c,l,h,u,f,d,_;if(r.o){let y=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let p=0,m=y.length;p<m;)switch(y[p++]){case"m":o=y[p++]*e+t,c=y[p++]*e+n,a.moveTo(o,c);break;case"l":o=y[p++]*e+t,c=y[p++]*e+n,a.lineTo(o,c);break;case"q":l=y[p++]*e+t,h=y[p++]*e+n,u=y[p++]*e+t,f=y[p++]*e+n,a.quadraticCurveTo(u,f,l,h);break;case"b":l=y[p++]*e+t,h=y[p++]*e+n,u=y[p++]*e+t,f=y[p++]*e+n,d=y[p++]*e+t,_=y[p++]*e+n,a.bezierCurveTo(u,f,d,_,l,h);break}}return{offsetX:r.ha*e,path:a}}var yr=class i extends xn{constructor(e,t={}){let n=t.font;if(n===void 0)super();else{let s=n.generateShapes(e,t.size,t.direction);t.depth===void 0&&(t.depth=50),t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(s,t)}this.type="TextGeometry"}toJSON(){return super.toJSON()}static fromJSON(e){let t=e.options;return t.font=new Ga(t.font.data),new i(t.text,t)}};var nc={glyphs:{"0":{x_min:51,x_max:779,ha:828,o:"m 415 -26 q 142 129 242 -26 q 51 476 51 271 q 141 825 51 683 q 415 984 242 984 q 687 825 585 984 q 779 476 779 682 q 688 131 779 271 q 415 -26 587 -26 m 415 137 q 529 242 485 137 q 568 477 568 338 q 530 713 568 619 q 415 821 488 821 q 303 718 344 821 q 262 477 262 616 q 301 237 262 337 q 415 137 341 137 "},"1":{x_min:197.609375,x_max:628,ha:828,o:"m 628 0 l 434 0 l 434 674 l 197 674 l 197 810 q 373 837 318 810 q 468 984 450 876 l 628 984 l 628 0 "},"2":{x_min:64,x_max:764,ha:828,o:"m 764 685 q 675 452 764 541 q 484 325 637 415 q 307 168 357 250 l 754 168 l 754 0 l 64 0 q 193 301 64 175 q 433 480 202 311 q 564 673 564 576 q 519 780 564 737 q 416 824 475 824 q 318 780 358 824 q 262 633 270 730 l 80 633 q 184 903 80 807 q 415 988 276 988 q 654 907 552 988 q 764 685 764 819 "},"3":{x_min:61,x_max:767,ha:828,o:"m 767 290 q 653 51 767 143 q 402 -32 548 -32 q 168 48 262 -32 q 61 300 61 140 l 250 300 q 298 173 250 219 q 405 132 343 132 q 514 169 471 132 q 563 282 563 211 q 491 405 563 369 q 343 432 439 432 l 343 568 q 472 592 425 568 q 534 701 534 626 q 493 793 534 758 q 398 829 453 829 q 306 789 344 829 q 268 669 268 749 l 80 669 q 182 909 80 823 q 410 986 274 986 q 633 916 540 986 q 735 719 735 840 q 703 608 735 656 q 615 522 672 561 q 727 427 687 486 q 767 290 767 369 "},"4":{x_min:53,x_max:775.21875,ha:828,o:"m 775 213 l 660 213 l 660 0 l 470 0 l 470 213 l 53 213 l 53 384 l 416 958 l 660 958 l 660 370 l 775 370 l 775 213 m 474 364 l 474 786 l 204 363 l 474 364 "},"5":{x_min:59,x_max:767,ha:828,o:"m 767 319 q 644 59 767 158 q 382 -29 533 -29 q 158 43 247 -29 q 59 264 59 123 l 252 264 q 295 165 252 201 q 400 129 339 129 q 512 172 466 129 q 564 308 564 220 q 514 437 564 387 q 398 488 464 488 q 329 472 361 488 q 271 420 297 456 l 93 428 l 157 958 l 722 958 l 722 790 l 295 790 l 271 593 q 348 635 306 621 q 431 649 389 649 q 663 551 560 649 q 767 319 767 453 "},"6":{x_min:57,x_max:771,ha:828,o:"m 744 734 l 544 734 q 500 802 533 776 q 425 828 466 828 q 315 769 359 828 q 264 571 264 701 q 451 638 343 638 q 691 537 602 638 q 771 315 771 449 q 683 79 771 176 q 420 -29 586 -29 q 134 123 227 -29 q 57 455 57 250 q 184 865 57 721 q 452 988 293 988 q 657 916 570 988 q 744 734 744 845 m 426 128 q 538 178 498 128 q 578 300 578 229 q 538 422 578 372 q 415 479 493 479 q 303 430 342 479 q 264 313 264 381 q 308 184 264 240 q 426 128 352 128 "},"7":{x_min:65.28125,x_max:762.5,ha:828,o:"m 762 808 q 521 435 604 626 q 409 0 438 244 l 205 0 q 313 422 227 234 q 548 789 387 583 l 65 789 l 65 958 l 762 958 l 762 808 "},"8":{x_min:57,x_max:770,ha:828,o:"m 625 516 q 733 416 697 477 q 770 284 770 355 q 675 69 770 161 q 415 -29 574 -29 q 145 65 244 -29 q 57 273 57 150 q 93 413 57 350 q 204 516 130 477 q 112 609 142 556 q 83 718 83 662 q 177 905 83 824 q 414 986 272 986 q 650 904 555 986 q 745 715 745 822 q 716 608 745 658 q 625 516 688 558 m 414 590 q 516 624 479 590 q 553 706 553 659 q 516 791 553 755 q 414 828 480 828 q 311 792 348 828 q 275 706 275 757 q 310 624 275 658 q 414 590 345 590 m 413 135 q 527 179 487 135 q 564 279 564 218 q 525 386 564 341 q 411 436 482 436 q 298 387 341 436 q 261 282 261 344 q 300 178 261 222 q 413 135 340 135 "},"9":{x_min:58,x_max:769,ha:828,o:"m 769 492 q 646 90 769 232 q 384 -33 539 -33 q 187 35 271 -33 q 83 224 98 107 l 282 224 q 323 154 286 182 q 404 127 359 127 q 513 182 471 127 q 563 384 563 248 q 475 335 532 355 q 372 315 418 315 q 137 416 224 315 q 58 642 58 507 q 144 877 58 781 q 407 984 239 984 q 694 827 602 984 q 769 492 769 699 m 416 476 q 525 521 488 476 q 563 632 563 566 q 521 764 563 709 q 403 826 474 826 q 297 773 337 826 q 258 649 258 720 q 295 530 258 577 q 416 476 339 476 "},"?":{x_min:1,x_max:687,ha:785,o:"m 687 734 q 621 563 687 634 q 501 454 560 508 q 436 293 436 386 l 251 293 l 251 391 q 363 557 251 462 q 476 724 476 653 q 432 827 476 788 q 332 866 389 866 q 238 827 275 866 q 195 699 195 781 l 1 699 q 110 955 1 861 q 352 1040 210 1040 q 582 963 489 1040 q 687 734 687 878 m 446 0 l 243 0 l 243 203 l 446 203 l 446 0 "}},cssFontWeight:"bold",ascender:1216,underlinePosition:-100,cssFontStyle:"normal",boundingBox:{yMin:-333,xMin:-162,yMax:1216,xMax:1681},resolution:1e3,descender:-334,familyName:"Helvetiker",lineHeight:1549,underlineThickness:50};var vr=(i,e,t)=>Math.max(e,Math.min(t,i));var Zy=i=>1+2.6*(i-1)**3+1.6*(i-1)**2,Jy=28,Gd=.5,Vd=.75,$y=3.4,Wd={w:9.8,h:5.5,me:[-3.4,.95],fire:[-1.05,1.15],row:-1.95,gap:.6,lift:0},Ky={w:4.9,h:8,me:[-1.22,1],fire:[.95,1.3],row:0,gap:.62,lift:.35},jy=["#ff3d0a","#ffb000","#ff8a00","#ffd93d"],Qy=["#1250ff","#35c9ff","#25a5ff","#c9f7ff"],ev=[[0,-1],[.5,-.9],[.84,-.5],[.92,0],[.86,.4],[.74,.78],[.46,.56],[.34,.92],[.02,1.5],[-.22,.98],[-.5,.56],[-.76,.22],[-.9,-.12],[-.84,-.5],[-.5,-.9]];function ic(i=88,e=12){let t=new ci(ev.map(([u,f])=>new F(u,f,0)),!0,"centripetal").getPoints(i).slice(0,i),n=[],s=[],r=-.3,a=(u,f)=>{let d=Math.sin(f/e*Math.PI/2),_=Math.cos(f/e*Math.PI/2);for(let y of t)n.push(y.x*d,r+(y.y-r)*d,u*.5*_*(1-.35*Math.max(0,d*y.y)))};n.push(0,r,.5);for(let u=1;u<=e;u++)a(1,u);for(let u=e-1;u>=1;u--)a(-1,u);n.push(0,r,-.5);let o=e*2-1,c=n.length/3-1,l=(u,f)=>1+u*i+f%i;for(let u=0;u<i;u++){s.push(0,l(0,u),l(0,u+1),c,l(o-1,u+1),l(o-1,u));for(let f=0;f<o-1;f++)s.push(l(f,u),l(f+1,u),l(f+1,u+1),l(f,u),l(f+1,u+1),l(f,u+1))}let h=new Tt;return h.setAttribute("position",new ot(n,3)),h.setIndex(s),h.computeVertexNormals(),h.userData.rest=Float32Array.from(n),h}function sc(i,e,t){let n=i.attributes.position.array,s=i.userData.rest;for(let r=0;r<n.length;r+=3){let a=s[r],o=s[r+1],c=Math.max(0,(o+.85)/2.35),l=c*c*t;n[r]=a*(1+.05*t*Math.sin(e*5+o*2.5))+l*(.3*Math.sin(e*4.2-o*2.6)+.12*Math.sin(e*9.1-o*5+a*3)),n[r+1]=o+l*(.16*Math.sin(e*6.3+a*4.5)+.08*Math.sin(e*11+a*7)),n[r+2]=s[r+2]+l*.1*Math.sin(e*5-o*3)}i.attributes.position.needsUpdate=!0,i.computeVertexNormals()}var Kh=()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.45)"),t.addColorStop(.6,"rgba(255,255,255,.1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new _n(i)};function tv(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.font="800 84px 'Bricolage Grotesque', system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#fff",t.fillText(i,64,70);let n=new _n(e);return n.anisotropy=4,n}function nv(i,{theme:e="orange",still:t=!1,onHot:n}={}){let s=fn[e],r=Nn(i);r.setPixelRatio(Math.min(devicePixelRatio,2));let a=new Xt;a.environment=r.env,a.environmentIntensity=.32;let o=new Ut("#ffe9d8",1.1),c=new Ut("#ff9a4a",1.6),l=new Pi("#ff8a2a",0,9,1.6);o.position.set(-2,5,5),c.position.set(3,3,-4),a.add(new cn("#fff0e0","#5a1d00",.55),o,c,l);let h=Ln();h.theme(e,!0);let u=new Ze,f=new Ze;f.add(h.object),u.add(f),a.add(u);let d=ic(),_=ic(44,6),y={value:0},p=jy.map((N,ie)=>[new Ge(N),new Ge(Qy[ie]),new Ge]),m=(N,ie)=>{let C=new xt({roughness:.4,clearcoat:.35,clearcoatRoughness:.3,specularIntensity:.4,toneMapped:!1});return C.onBeforeCompile=K=>{K.uniforms.uA={value:p[N][2]},K.uniforms.uB={value:p[ie][2]},K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH = position.y;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying float vH; uniform vec3 uA, uB;`).replace("#include <color_fragment>","vec3 fl = mix(uB, uA, smoothstep(-0.95, 0.75, vH)); diffuseColor.rgb = fl * 0.42;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += fl * (0.46 + 0.2 * abs(normal.z));")},C},v=[m(0,1),m(2,2),m(3,3)],E=Kh(),S=N=>new wi({map:E,blending:ei,depthWrite:!1,toneMapped:!1,transparent:!0,color:"#ff6a12",opacity:N});function A(N,ie){let C=new Ze;[[1,0],[.7,.2],[.42,.37]].slice(0,ie).forEach(([se,we],ve)=>{let ye=new Xe(N,v[ie===2&&ve?2:ve]),qe=ie===2&&ve?.55:se;ye.scale.set(qe*(ve%2?-1:1),qe,qe),ye.position.set(0,-(1-qe)*.9,ie===2&&ve?.28:we),C.add(ye)});let K=new Wi(S(.55));return K.scale.setScalar(5),K.position.set(0,0,-.8),C.add(K),C.userData.halo=K,a.add(C),C}let T=A(d,3),x=A(_,2),b=new Xe(new yn(1,1),new At({map:E,blending:ei,depthWrite:!1,transparent:!0,color:"#ff5a0a",toneMapped:!1}));b.rotation.x=-Math.PI/2,a.add(b);let L=new Xe(new Yt(1,.035,10,90),new At({color:"#9fe8ff",transparent:!0,toneMapped:!1,blending:ei,depthWrite:!1}));a.add(L);let P=new zt(.26,.29,.16,48),O=new yn(.34,.34),k=[..."MTWTFSS"].map((N,ie)=>{let C=new Ze,K=new xt({color:"#4a2c1c",roughness:.45,clearcoat:.3,emissive:"#ff7a00",emissiveIntensity:0,toneMapped:!1}),se=new Xe(P,K);se.position.y=.08,C.add(se);let we=new Xe(O,new At({map:tv(N),transparent:!0,depthWrite:!1,toneMapped:!1,color:"#c98f68"}));C.add(we),we.rotation.x=-.5,we.position.set(0,-.2,.3),a.add(C);let ve=A(_,2);return ve.userData.halo.scale.setScalar(3.2),{g:C,mat:K,l:we,f:ve,on:!1,k:0,v:0,ph:ie*.9}}),J=new xr().parse(nc),I=new xt({color:"#ffffff",roughness:.3,clearcoat:.5,emissive:"#ffffff",emissiveIntensity:.35,toneMapped:!1}),W=new xt({color:"#a83200",roughness:.5,toneMapped:!1}),ee=[..."0123456789"].map(N=>{let ie=new yr(N,{font:J,size:.8,depth:.16,curveSegments:10,bevelEnabled:!0,bevelSize:.035,bevelThickness:.05,bevelSegments:4});ie.computeBoundingBox();let C=ie.boundingBox;return ie.translate(-(C.min.x+C.max.x)/2,-(C.min.y+C.max.y)/2,0),ie.userData.w=C.max.x-C.min.x,ie}),Z=new Ze,ce=[0,1].map(()=>{let N=new Xe(ee[0],[I,W]);return Z.add(N),N});a.add(Z);let Q=N=>{let ie=String(N),C=[...ie].map(we=>ee[we].userData.w),K=C.reduce((we,ve)=>we+ve,0)+.06*(ie.length-1),se=-K/2;ce.forEach((we,ve)=>{we.visible=ve<ie.length,ve<ie.length&&(we.geometry=ee[ie[ve]],we.position.x=se+C[ve]/2,se+=C[ve]+.06)}),Z.userData.s=Math.min(1,1/K)},le=60,oe=new Wt(new pa(.035,1),new At({toneMapped:!1,color:"#ffffff"}),le);oe.frustumCulled=!1,a.add(oe);let Ne=Array.from({length:le},(N,ie)=>[1,2,3,4].map(C=>{let K=Math.sin(ie*127.1+C*311.7)*43758.5;return K-Math.floor(K)})),Oe=new vt,j=[new Ge,new Ge],he=Wd,Se=0,Ae=0,ge="wait",Te=0,it=!1,Ee=0,be=0,Pe=0,te=0,ae=1,_e=1,Y=0,ue=0,Fe=0,Ce=null,de=!0,We=new F,Ve=new F,B=(N,ie)=>ie.set(he.row+(N-3)*he.gap,.1,1.75+.1*Math.abs(N-3)**1.3*-.6),xe=()=>Ae===0?.28:Ae>7?.88+.12*((Ae-1)%7)/6:.5+.5*(Ae-1)/6;function Me(N){let ie=k[N];ie.on=!0,ie.v=7,Ae++,Q(Ae),ae=0,be+=2.6,Y=1,de=Ae%7!==0,n?.(!de),h.poke();let C=Ae%7===0;te=C?1:0,C&&(_e=0,k.forEach(K=>{K.v+=5})),h.set(C?"celebrating":["happy","wave","excited","laughing","love","excited"][N])}function Ie(){ge==="wait"&&Ae>=0?Te=9:ue=Math.min(2,ue+1)}let pe=new wt(24,1,.1,80);function U(){let N=i.clientWidth,ie=i.clientHeight;if(!N||!ie)return;r.setSize(N,ie,!1),pe.aspect=N/ie,he=pe.aspect<1?Ky:Wd;let C=2*Math.tan(12*Math.PI/180),K=Math.max(he.h/C,he.w/(C*pe.aspect)),se=K*C/2-.85-Math.max(0,K*C-he.h)*.3-he.lift;pe.position.set(0,se+1.1,K),pe.lookAt(0,se,0),pe.updateProjectionMatrix(),pe.updateMatrixWorld()}function z(N){if(Se+=N,Te+=N,ge==="wait")it&&Te>(de?Ae?Vd:.9:$y)&&(de?(ge="toss",Te=0,Ce=Ae%7,h.set("toss")):(ge="wipe",Te=0,Fe=0,te=0,de=!0,n?.(!1),h.set("happy"),Ae>=Jy&&(Ae=0)));else if(ge==="wipe"){for(;Fe<7&&Te>Fe*.07;)k[Fe].on=!1,Fe++;Ae||Q(0),Te>.9&&(ge="wait",Te=0)}else ge==="toss"&&Te>=Gd+.22&&(Me(Ce),ge="wait",Te=0,ue&&(ue--,Te=Vd-.15));sc(d,Se,1+.35*Pe),sc(_,Se*1.15,1.1),Pe+=(te-Pe)*(1-Math.exp(-9*N)),p.forEach(([ye,qe,tt])=>tt.lerpColors(ye,qe,Pe)),be+=(xe()+.12*Pe-Ee)*120*N,be*=Math.exp(-9*N),Ee=vr(Ee+be*N,.05,1.5),Y*=Math.exp(-2.6*N);let ie=1+.06*Math.sin(Se*13)+.04*Math.sin(Se*21.7),C=Ee*he.fire[1],K=1+vr(be*.06,-.15,.22);T.scale.set(C/Math.sqrt(K),C*K,C),T.position.set(he.fire[0],.3+C*K,0),T.rotation.y=.22*Math.sin(Se*.8),T.userData.halo.material.opacity=(.5+.3*Y)*ie,T.userData.halo.material.color.copy(p[0][2]),l.position.set(he.fire[0]-.3,C*1.2,1.2),l.intensity=(9+14*Ee+16*Y)*ie,l.color.copy(p[2][2]),c.color.copy(p[2][2]),b.position.set(he.fire[0]-.5,.01,.6),b.scale.set(7*(.5+Ee*.6),4.2*(.5+Ee*.6),1),b.material.opacity=.34*ie,b.material.color.copy(p[0][2]),ae=Math.min(1,ae+N/.6);let se=Zy(ae),we=C*.92*Z.userData.s*(Ae?1:.001);Z.visible=Ae>0,Z.position.set(T.position.x,T.position.y-C*.28,C*.66+.1),Z.scale.setScalar(Math.max(.001,we*(1+.5*Math.sin(Math.PI*ae)*.6))),Z.rotation.set(0,(1-se)*Math.PI*2+.12*Math.sin(Se*.8),0),W.color.set("#a83200").lerp(H.set("#0a3fbf"),Pe),_e=Math.min(1,_e+N/.9),L.visible=_e<1,L.position.copy(T.position),L.scale.setScalar(.4+4.2*(1-(1-_e)**3)),L.material.opacity=(1-_e)*.9,L.lookAt(pe.position),k.forEach((ye,qe)=>{B(qe,We),ye.g.position.copy(We),ye.g.position.y=.02,ye.v+=((ye.on?1:0)-ye.k)*150*N,ye.v*=Math.exp(-9*N),ye.k=vr(ye.k+ye.v*N,0,1.7);let tt=.27*ye.k*(1+.15*Pe);ye.f.visible=ye.k>.02,ye.f.scale.set(qe%2?-tt:tt,tt*(1+.06*Math.sin(Se*9+ye.ph)),tt),ye.f.position.set(We.x,.16+tt,We.z),ye.f.rotation.y=.35*Math.sin(Se*1.7+ye.ph),ye.f.userData.halo.material.opacity=.4*Math.min(1,ye.k)*ie,ye.f.userData.halo.material.color.copy(p[0][2]),ye.mat.emissiveIntensity=Math.min(1,ye.k)*.75,ye.mat.emissive.copy(p[2][2]),ye.l.material.color.set("#c98f68").lerp(H.set("#ffffff"),Math.min(1,ye.k)),ye.l.position.set(0,-.2,.3)});let ve=ge==="toss"?vr((Te-.22)/Gd,0,1):-1;if(x.visible=ge==="toss"&&Te>.05,x.visible){We.set(he.me[0]+1*he.me[1],1.35*he.me[1],.6),B(Ce,Ve),Ve.y=.35;let ye=.2*Math.min(1,Te/.2);x.position.lerpVectors(We,Ve,Math.max(0,ve)),x.position.y+=1.6*4*Math.max(0,ve)*(1-Math.max(0,ve)),x.scale.setScalar(ye),x.rotation.z=-Se*7,x.userData.halo.material.opacity=.7}j[0].copy(p[3][2]),j[1].copy(p[0][2]),Ne.forEach(([ye,qe,tt,Le],$e)=>{let st=(Se*(.22+.3*qe)+Le)%1,Be=C*(.3+.6*ye),me=tt*6.283,Ue=$e<16+30*Ee+14*Y?1:0;Oe.position.set(he.fire[0]+Math.cos(me)*Be*(1-.3*st)+.16*Math.sin(Se*2+$e),.5*C+st*(2.6*C+1.4),Math.sin(me)*Be*.6),Oe.scale.setScalar(Math.max(.001,Ue*Math.sin(Math.PI*st)*(.5+qe)*(1+Y))),Oe.updateMatrix(),oe.setMatrixAt($e,Oe.matrix),oe.setColorAt($e,H.lerpColors(j[0],j[1],st))}),oe.instanceMatrix.needsUpdate=!0,oe.instanceColor&&(oe.instanceColor.needsUpdate=!0),u.position.set(he.me[0],0,0),u.scale.setScalar(he.me[1]),f.rotation.y=.22,ge==="toss"&&ve>0?h.lookAt(vr((x.position.x-he.me[0])/2.5,-1,1),.6):h.lookAt(.7,de?.1:-.2),h.update(N,pe),a.updateMatrixWorld(!0)}let H=new Ge;i.addEventListener("click",Ie);let M=0,g=!1,R=0,$=!1,X=N=>{let ie=vr((N-M)/1e3,0,.05);M=N,r.ready&&z(ie),r.render(a,pe),g&&(R=requestAnimationFrame(X))},D=()=>{let N=$&&!document.hidden&&!t;N!==g&&(g=N,cancelAnimationFrame(R),N&&(M=performance.now(),R=requestAnimationFrame(X)))},q=new ResizeObserver(()=>{U(),t&&z(.001),r.render(a,pe)}),G=new IntersectionObserver(N=>{let ie=N[N.length-1].intersectionRatio;$=ie>.002,ie>.45&&(it=!0),D()},{threshold:[0,.002,.01,.5]});if(U(),Q(0),h.set("happy",!0),h.still(),Ee=xe(),t){it=!0;for(let N=0;N<400&&!(Ae===5&&ge==="wait"&&Te>.6);N++)z(.04)}else z(0);return r.render(a,pe),r.softStart(a,pe),q.observe(i),G.observe(i),document.addEventListener("visibilitychange",D),{add:Ie,get state(){return{day:Ae,mode:ge,hot:Pe}},destroy(){$=!1,D(),q.disconnect(),G.disconnect(),document.removeEventListener("visibilitychange",D),i.removeEventListener("click",Ie),a.traverse(N=>{N.geometry?.dispose();for(let ie of[N.material].flat())ie?.map?.dispose(),ie?.dispose?.()}),r.dispose()}}}var si=(i,e,t)=>Math.max(e,Math.min(t,i)),jh=i=>i*i*(3-2*i),Mr=(i,e,t)=>i+(e-i)*t,Qh=i=>1+2.4*(i-1)**3+1.4*(i-1)**2,qd=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,mi=[["#b8551f","#f0965a"],["#7f4b1e","#c88a4c"],["#8494a8","#dde5ee"],["#d99400","#ffd542"],["#3f9c98","#c2f0ea"],["#2f7dff","#bfe2ff"],["#8a2be2","#d7a8ff"],["#ff2d55","#ffc53d"]].map(i=>i.map(e=>new Ge(e))),Va=[new Ge("#e9ddd1"),new Ge("#f7f0e8")],Xd=new Ge("#8f7d6e"),eu=new Ge("#ffffff"),iv=["happy","happy","excited","cool","laughing","excited","surprised","win"],Mn=8,rc=.92,Sr=.66,Er=1.42,tu=.17,ac=.46,Yd=-.46,Zd={w:9.6,h:5.6,x:.17,y:.34,k:1},sv={w:5.2,h:7.8,x:0,y:.17,k:.86},rv=.8,av=.78,ov=3.9,lv=2.5,cv=1.16;function hv(i,{theme:e="orange",still:t=!1,onLeague:n}={}){let s=fn[e],r=Nn(i);r.setPixelRatio(Math.min(devicePixelRatio,2));let a=new Xt;a.environment=r.env,a.environmentIntensity=.6;let o=new Ut("#ffffff",2.1),c=new Ut(s.rim,1.1);o.position.set(-3,9,6),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.radius=6,o.shadow.normalBias=.03,o.shadow.bias=-4e-4,Object.assign(o.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:24}),c.position.set(4,3,-5),a.add(new cn("#ffffff",s.bounce,.8),o,o.target,c);let l=new Ze;a.add(l);let h=(me,Ue)=>new xt({color:me,roughness:.45,clearcoat:.25,clearcoatRoughness:.3,specularIntensity:.5,...Ue}),u=(Mn-1)*Sr,f=h("#fff6ee",{roughness:.5}),d=new Xe(new zt(.34,.34,u+9,48),f);d.position.y=u/2-4.3,d.castShadow=d.receiveShadow=!0;let _=new Xe(new Ct(.34,32,16,0,Math.PI*2,0,Math.PI/2),f);_.position.y=u+.2,l.add(d,_);let y=(me,Ue,at)=>{let Mt=new nn;for(let He=0;He<6;He++){let pt=Math.PI/6+He*Math.PI/3,Nt=pt+Math.PI/3,De=[Math.cos(pt)*me,Math.sin(pt)*me],lt=[Math.cos(Nt)*me,Math.sin(Nt)*me],kt=En=>[Mr(De[0],lt[0],En),Mr(De[1],lt[1],En)];He||Mt.moveTo(...kt(.16)),Mt.lineTo(...kt(.84));let Sn=Math.PI/6+(He+2)%6*Math.PI/3,Kt=[Math.cos(Sn)*me,Math.sin(Sn)*me];Mt.quadraticCurveTo(...lt,Mr(lt[0],Kt[0],.16),Mr(lt[1],Kt[1],.16))}let Dt=new xn(Mt,{depth:Ue,bevelEnabled:!0,bevelSize:at,bevelThickness:at,bevelSegments:5,curveSegments:8});return Dt.translate(0,0,-Ue/2),Dt.rotateX(-Math.PI/2),Dt.rotateY(Math.PI/2),Dt},p=y(.6,.16,.05),m=y(.45,.02,.02),v=new An(.22,.14,Er-.5,3,.05),E=new xr().parse(nc),S=[..."12345678"].map(me=>{let Ue=new yr(me,{font:E,size:.2,depth:.03,curveSegments:6,bevelEnabled:!0,bevelSize:.008,bevelThickness:.01,bevelSegments:2});return Ue.center(),Ue}),A=new Yt(.37,.045,10,48);A.rotateX(Math.PI/2);let T=new Xi(.19,0);T.scale(1,1.45,1);let x=Array.from({length:Mn},(me,Ue)=>{let at=Ue*rc,Mt=new Ze;Mt.position.set(Er*Math.sin(at),Ue*Sr,Er*Math.cos(at)),Mt.rotation.y=at;let Dt=[h(Va[0].clone(),{metalness:.25,roughness:.32,emissive:"#000000"}),h(Va[1].clone(),{metalness:.2,roughness:.28,emissive:"#000000"})],He=new Xe(p,Dt[0]),pt=new Xe(m,Dt[1]);pt.position.y=.11,He.castShadow=He.receiveShadow=pt.receiveShadow=!0;let Nt=new xt({color:Xd.clone(),roughness:.35,clearcoat:.5,emissive:"#ffffff",emissiveIntensity:0}),De=new Xe(S[Ue],Nt);De.position.set(0,0,.6*Math.cos(Math.PI/6)+.06),Mt.add(He,pt,De);let lt=new Ze;lt.rotation.y=at,lt.position.y=Ue*Sr-.04;let kt=new Xe(v,f);kt.position.z=.34+(Er-.5)/2-.1,kt.castShadow=!0,lt.add(kt);let Sn=h(Va[0].clone(),{emissive:"#000000"}),Kt=new Xe(A,Sn);Kt.position.y=Ue*Sr+.12,l.add(Mt,lt,Kt);let En=null;return Ue>0&&Ue<Mn-1&&(En=new Xe(T,new xt({color:mi[Ue][1],emissive:mi[Ue][0],emissiveIntensity:.35,roughness:.12,metalness:.1,clearcoat:1,flatShading:!0,toneMapped:!1})),En.castShadow=!0,l.add(En)),{g:Mt,mats:Dt,numMat:Nt,ringMat:Sn,gem:En,lit:Ue===0?1:0,on:Ue===0,flash:0,gemK:1,ph:Ue*1.7}}),b=(me,Ue)=>{let at=me*rc;return Ue.set(Er*Math.sin(at),me*Sr+tu,Er*Math.cos(at))},L=Ln();L.theme(e,!0),L.set("happy",!0),L.still();let P=new Ze,O=new Ze;O.position.y=1.05,L.object.position.y=-1.05,L.object.traverse(me=>{me.isMesh&&(me.castShadow=!0)}),O.add(L.object),P.add(O),P.scale.setScalar(ac),l.add(P);let k=new xt({color:"#ffb300",roughness:.22,metalness:.4,emissive:"#ff9500",emissiveIntensity:.35,clearcoat:.7,side:un}),J=new Ze,I=[];for(let me=0;me<=60;me++){let Ue=me/60*Math.PI*2;I.push([Ue,.2+.2*Math.abs(Math.cos(Ue*2.5))**1.4])}let W=[],ee=[];I.forEach(([me,Ue])=>{for(let[at,Mt]of[[.36,0],[.4,Ue],[.33,Ue],[.3,0]])W.push(Math.cos(me)*at,Mt,Math.sin(me)*at)});for(let me=0;me<60;me++)for(let Ue=0;Ue<4;Ue++){let at=me*4+Ue,Mt=me*4+(Ue+1)%4;ee.push(at,Mt,at+4,Mt,Mt+4,at+4)}let Z=new Tt;Z.setAttribute("position",new ot(W,3)),Z.setIndex(ee),Z.computeVertexNormals(),J.add(new Xe(Z,k));for(let me=0;me<5;me++){let Ue=me/5*Math.PI*2,at=new Xe(new Ct(.07,20,16),new xt({color:["#ff3d5e","#2b8cff","#12b76a","#8b4dff","#ff8303"][me],roughness:.25,clearcoat:.6,toneMapped:!1}));at.position.set(Math.cos(Ue)*.38,.43,Math.sin(Ue)*.38),J.add(at)}J.traverse(me=>{me.castShadow=me.isMesh}),a.add(J);let ce=140,Q=new Wt(new Xi(.05,0),new At({toneMapped:!1}),ce),le=new vt,oe=new Ge;Q.frustumCulled=!1;for(let me=0;me<ce;me++)Q.setColorAt(me,eu);a.add(Q);let Ne=Array.from({length:ce},()=>({life:0,max:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,g:0,r:0})),Oe=0,j=(me,Ue,at,Mt,Dt,He,pt,Nt,De,lt)=>{Oe=(Oe+1)%ce,Object.assign(Ne[Oe],{x:me,y:Ue,z:at,vx:Mt,vy:Dt,vz:He,max:pt,life:pt,s:Nt,g:De,r:Math.random()*6}),Q.setColorAt(Oe,lt)},he=(me,Ue,at=16)=>{for(let Mt=0;Mt<at;Mt++){let Dt=Math.random()*6.283,He=Math.random()*2-1,pt=1.4+Math.random()*1.6,Nt=Math.sqrt(1-He*He);j(me.x,me.y,me.z,Math.cos(Dt)*Nt*pt,He*pt+1.2,Math.sin(Dt)*Nt*pt,.7+Math.random()*.5,1+Math.random()*.8,4,oe.copy(Ue).lerp(eu,Math.random()*.5))}},Se=new Xe(new Yt(1,.03,8,72),new At({transparent:!0,toneMapped:!1,depthWrite:!1}));Se.geometry.rotateX(Math.PI/2),a.add(Se);let Ae=90,ge=["#ff3d71","#7c4dff","#2fd15b","#18c5f4","#ffb300","#ff7a1a"],Te=new Wt(new Cn(.09,.05,.015),new Ht({roughness:.5,side:un,toneMapped:!1}),Ae);Te.frustumCulled=!1,a.add(Te);let it=Array.from({length:Ae},(me,Ue)=>{Te.setColorAt(Ue,new Ge(ge[Ue%6]));let at=Math.random()*6.283;return{x:Math.cos(at)*(.4+Math.random()*1.8),y:2.6+Math.random()*3.4,z:Math.sin(at)*1.1,s:.7+Math.random()*.8,r:Math.random()*9}}),Ee=Zd,be=0,Pe=0,te="wait",ae=0,_e=0,Y=!1,ue=0,Fe=!1,Ce=!1,de=0,We=0,Ve=0,B=0,xe=0,Me=9,Ie=9,pe=1,U=0,z=0,H=0,M=3,g=new F,R=new F,$=new F,X=new F,D=new Ge,q=new tn,G=new tn,N=new Rn,ie=me=>{me!==_e&&(_e=me,n?.(me))},C=me=>{let Ue=x[me];Ue.on||(Ue.on=!0,Ue.flash=1,Ue.gem&&(l.updateMatrixWorld(!0),he(Ue.gem.getWorldPosition(g),mi[me][1],22),Ue.gemK=0))},K=new wt(22,1,.1,80);function se(){let me=i.clientWidth,Ue=i.clientHeight;if(!me||!Ue)return;r.setSize(me,Ue,!1),K.aspect=me/Ue,Ee=K.aspect<1?sv:Zd;let at=2*Math.tan(11*Math.PI/180),Mt=Math.max(Ee.h/at,Ee.w/(at*K.aspect));M=Mt*at/2,K.position.set(0,M+1.9,Mt),K.lookAt(0,M,0),K.updateProjectionMatrix(),K.updateMatrixWorld(),z=M*K.aspect*Ee.x*2,H=M*2*Ee.y,o.target.position.set(z,M,0),l.scale.setScalar(Ee.k)}function we(me){be+=me,Pe+=me,Y&&(ue=Math.min(1,ue+me/1.6));let Ue=ae,at=0,Mt=0,Dt=.35;if(te==="wait")Y&&ue>=1&&Pe>(Ce?.12:rv)&&(Ce=!1,te="jump",Pe=0,L.set("leap"),Ve-=3);else if(te==="jump"){let De=si(Pe/av,0,1),lt=ae===Mn-2;Ue=ae+qd(De),at=.95*Math.sin(Math.PI*De)*(lt?1.5:1),Dt=.35+.45*Math.sin(Math.PI*De),lt&&(Mt=-Math.PI*2*jh(si((De-.12)/.76,0,1))),De>=1&&(ae++,Ue=ae,te=ae===Mn-1?"win":"wait",Pe=0,C(ae),ie(ae),Ve+=5.5,L.poke(),L.set(iv[ae]),l.updateMatrixWorld(!0),l.localToWorld(b(ae,X)),X.y-=tu*.5*Ee.k,Ie=0,D.copy(mi[ae][1]),pe=ae===Mn-1?2.4:1,ae===Mn-1&&(xe=1,Me=0,x.forEach((kt,Sn)=>{kt.flash=Math.max(kt.flash,.5+Sn*.06)})))}else if(te==="win")Dt=.15*Math.sin(be*2),Pe>ov&&(te="slide",Pe=0,xe=0,L.set("surf"));else if(te==="slide"){let De=si(Pe/lv,0,1);Ue=(Mn-1)*(1-qd(De)),Dt=-1.2,at=.04*Math.abs(Math.sin(De*38));for(let lt=Mn-1;lt>0;lt--)x[lt].on&&Ue<lt-.15&&(x[lt].on=!1,x[lt].flash=.6,x[lt].gemK=0,ie(lt-1));Math.random()<me*45&&(l.localToWorld(b(Ue,g)),j(g.x,g.y,g.z,(Math.random()-.5)*.6,.6+Math.random()*.8,(Math.random()-.5)*.6,.6,.8,1,mi[Math.round(Ue)][1])),De>=1&&(ae=0,Ue=0,te="wait",Pe=0,L.set("happy"),Ve+=3,L.poke(),ie(0))}de+=(Ue-de)*(1-Math.exp(-(te==="slide"?9:3.2)*me)),(me===0||t)&&(de=Ue),l.position.set(z,H-(de*Sr+tu)*Ee.k,0),l.rotation.y=Yd-de*rc+.06*Math.sin(be*.35),x.forEach((De,lt)=>{De.lit+=((De.on?1:0)-De.lit)*(1-Math.exp(-7*me)),De.flash=Math.max(0,De.flash-me*1.6);let kt=t?1:Qh(si(ue*2.2-lt*.14,0,1)),Sn=Math.min(1,De.flash)*.18*Math.sin(De.flash*18);if(De.g.scale.setScalar(Math.max(.001,kt*(lt===Mn-1?1.22:1)*(1+Sn))),De.mats.forEach((Kt,En)=>{Kt.color.copy(Va[En]).lerp(mi[lt][En],De.lit),Kt.metalness=Mr(.15,.55,De.lit),Kt.emissive.copy(mi[lt][1]),Kt.emissiveIntensity=Math.min(1,De.flash)*.9+(lt===Mn-1?.12*De.lit:0)}),De.numMat.color.copy(Xd).lerp(eu,De.lit),De.numMat.emissiveIntensity=.3*De.lit,De.ringMat.color.copy(Va[0]).lerp(mi[lt][0],De.lit),De.ringMat.emissive.copy(mi[lt][1]),De.ringMat.emissiveIntensity=.25*De.lit+Math.min(1,De.flash),De.gem){De.on||(De.gemK=Math.min(1,De.gemK+me*1.8));let Kt=De.on?0:Qh(De.gemK)*kt,En=1+.12*Math.sin(be*3+De.ph);De.gem.visible=Kt>.01,De.gem.scale.setScalar(Math.max(.001,Kt*En)),b(lt,De.gem.position),De.gem.position.y+=.78+.07*Math.sin(be*2+De.ph),De.gem.rotation.y=be*1.4+De.ph}}),Ve+=-We*170*me,Ve*=Math.exp(-9*me),We=si(We+Ve*me,-.35,.35),b(Ue,P.position),P.position.y+=at;let He=ac*(t?1:Qh(si(ue*2.2,0,1)));P.scale.set(He*(1+We*.5),Math.max(.001,He*(1-We)),He*(1+We*.5)),P.rotation.y=Ue*rc-Yd+Dt,O.rotation.x=Mt,te==="wait"?L.lookAt(.65,.45):L.lookAt(0,0),L.update(me,K),a.updateMatrixWorld(!0),B+=si(xe-B,-me/.75,me/.6),b(Mn-1,$),$.y+=1.5+.1*Math.sin(be*1.6),l.localToWorld($),L.head.getWorldPosition(R),L.head.getWorldQuaternion(q),R.add(g.set(0,cv*ac*Ee.k,0).applyQuaternion(q));let pt=jh(B);if(J.position.lerpVectors($,R,pt),J.position.y+=.9*Math.sin(Math.PI*pt),G.setFromEuler(N.set(.15,be*1.2,.1)),J.quaternion.slerpQuaternions(G,q,pt),J.scale.setScalar(Math.max(.001,Mr(.62,1.15*ac,pt)*Ee.k*x[Mn-1].g.scale.x/1.22)),U+=me,!t&&Y)for(;U>.09;){U-=.09;let De=Math.random()*6.283,lt=1.7+Math.random()*1.6;j(z+Math.cos(De)*lt*Ee.k,M*(.1+Math.random()*1.6),Math.sin(De)*lt-.5,0,.25+Math.random()*.35,0,3+Math.random()*2,.6+Math.random()*.5,-.02,mi[_e][1])}Ne.forEach((De,lt)=>{if(De.life<=0)le.scale.setScalar(0);else{De.life-=me,De.vy-=De.g*me;let kt=Math.exp(-1.8*me);De.vx*=kt,De.vz*=kt,De.x+=De.vx*me,De.y+=De.vy*me,De.z+=De.vz*me;let Sn=si(De.life/De.max,0,1);le.position.set(De.x,De.y,De.z),le.rotation.set(De.r+be*3,De.r*2+be*2,0),le.scale.setScalar(Math.max(.001,De.s*Ee.k*Math.min(1,Sn*3,(1-Sn)*12+.2)))}le.updateMatrix(),Q.setMatrixAt(lt,le.matrix)}),Q.instanceMatrix.needsUpdate=!0,Q.instanceColor.needsUpdate=!0,Ie+=me;let Nt=si(Ie/.7,0,1);Se.visible=Nt<1,Se.position.copy(X),Se.scale.setScalar((.5+1.6*jh(Nt))*pe*Ee.k),Se.material.opacity=(1-Nt)*.9,Se.material.color.copy(D),Me+=me,Te.visible=Me<3.2,Te.visible&&(b(Mn-1,$),l.localToWorld($),it.forEach((De,lt)=>{le.position.set($.x+De.x*Me*1.1,$.y+.8+De.y*Me-3.1*Me*Me,$.z+De.z*Me+.6),le.rotation.set(De.r+Me*6,De.r*2+Me*5,Me*4),le.scale.setScalar(De.s*Ee.k*si(3.2-Me,0,1)),le.updateMatrix(),Te.setMatrixAt(lt,le.matrix)}),Te.instanceMatrix.needsUpdate=!0)}let ve=()=>{Ce=!0,L.poke()};i.addEventListener("click",ve);let ye=0,qe=!1,tt=0,Le=me=>{let Ue=si((me-ye)/1e3,0,.05);ye=me,r.ready&&we(Ue),r.render(a,K),qe&&(tt=requestAnimationFrame(Le))},$e=()=>{let me=Fe&&!document.hidden&&!t;me!==qe&&(qe=me,cancelAnimationFrame(tt),me&&(ye=performance.now(),tt=requestAnimationFrame(Le)))},st=new ResizeObserver(()=>{se(),we(0),r.render(a,K)}),Be=new IntersectionObserver(me=>{let Ue=me[me.length-1].intersectionRatio;Fe=Ue>.002,Ue>.45&&(Y=!0),$e()},{threshold:[0,.002,.01,.5]});return se(),t&&(Y=!0,ue=1,ae=Mn-1,te="win",Pe=-1e9,B=xe=1,x.forEach(me=>{me.on=!0,me.lit=1,me.gemK=0}),L.set("win",!0),ie(Mn-1)),we(0),r.render(a,K),r.softStart(a,K),st.observe(i),Be.observe(i),document.addEventListener("visibilitychange",$e),{get state(){return{mode:te,league:_e}},destroy(){Fe=!1,$e(),st.disconnect(),Be.disconnect(),document.removeEventListener("visibilitychange",$e),i.removeEventListener("click",ve),a.traverse(me=>{me.geometry?.dispose();for(let Ue of[me.material].flat())Ue?.dispose?.()}),r.dispose()}}}var oc=(i,e,t)=>Math.max(e,Math.min(t,i)),uv=i=>i*i*(3-2*i),Wa=(i,e,t)=>i+(e-i)*t,lc=(i,e)=>(i%e+e)%e,br={w:9.6,h:5.6,me:[-1.5,.68],top:.2,span:8.2,sun:3.75,debris:1},fv={w:4.6,h:8,me:[-2,.82],top:.7,span:5,sun:1.45,debris:.85},qa=[["#ffd9b0",2,"#ffe9d6","#fff3e6"],["#ffffff",2.2,"#dff2ff","#ffffff"],["#ffb070",2,"#ffd0c0","#ffd9cc"],["#a9b8ff",1.35,"#5a5fc0","#5b5fa8"]].map(([i,e,t,n])=>[new Ge(i),e,new Ge(t),new Ge(n)]),cc=5.2,Fi=(i,e)=>new xt({color:i,roughness:.4,clearcoat:.3,specularIntensity:.5,toneMapped:!1,...e});function dv(i){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d"),n=(l,h,u,f,d,_)=>{t.fillStyle=_,t.beginPath(),t.roundRect(l,h,u,f,d),t.fill()},s=(l,h,u,f)=>{t.fillStyle=f,t.beginPath(),[[8,-56],[-36,10],[-5,10],[-12,56],[36,-14],[4,-14]].forEach(([d,_],y)=>t[y?"lineTo":"moveTo"](l+d*u,h+_*u)),t.fill()},[r,a,o]=[["#FF9A2E","#ffffff","#24150C"],["#DDF3FF","#2B8CFF","#ffffff"],["#EBDFFF","#8B4DFF","#ffffff"],["#D8FBE8","#12B76A","#ffffff"]][i];t.fillStyle=r,t.fillRect(0,0,1024,512),n(70,60,700,34,17,"#ffffff99"),n(70,60,420,34,17,i?a:"#24150C"),i?([0,1,2].forEach(l=>n(70+l*305,140,275,300,44,a)),s(207,290,1.8,o),t.lineWidth=26,t.strokeStyle=o,t.beginPath(),t.arc(512,290,66,0,7),t.stroke(),t.beginPath(),t.moveTo(745,290),t.lineTo(790,290),t.lineTo(805,235),t.lineTo(830,345),t.lineTo(850,290),t.lineTo(890,290),t.lineJoin="round",t.stroke()):(n(70,135,270,300,40,a),s(205,285,2,"#FF8303"),n(380,135,270,300,40,a),t.fillStyle="#ff3346",t.beginPath(),t.arc(515,270,72,Math.PI,0),t.rect(443,270,144,70),t.fill(),n(428,335,174,26,10,"#ff3346"),n(690,135,270,300,40,"#24150C"),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(785,220),t.lineTo(785,350),t.lineTo(895,285),t.fill());let c=new _n(e);return c.colorSpace=Ot,c.anisotropy=8,c}function hc(i,e){let t=new Ze,n=new Xe(new An(2.5,.16,1.25,6,.08),Fi(e,{roughness:.25,clearcoat:.8}));t.add(n);let s=new nn,r=1.17,a=.545,o=.13;s.moveTo(-r+o,-a),s.lineTo(r-o,-a),s.quadraticCurveTo(r,-a,r,-a+o),s.lineTo(r,a-o),s.quadraticCurveTo(r,a,r-o,a),s.lineTo(-r+o,a),s.quadraticCurveTo(-r,a,-r,a-o),s.lineTo(-r,-a+o),s.quadraticCurveTo(-r,-a,-r+o,-a);let c=new ma(s,10),l=c.attributes.position,h=c.attributes.uv;for(let d=0;d<l.count;d++)h.setXY(d,(l.getX(d)+r)/(2*r),(l.getY(d)+a)/(2*a));let u=new Xe(c,new At({map:dv(i),toneMapped:!1}));u.rotation.x=-Math.PI/2,u.position.y=.0815,t.add(u);let f=new Xe(new An(.5,.05,.5,4,.02),Fi("#3a2f2a"));f.position.set(.85,-.09,-.25),t.add(f);for(let[d,_]of[[-.1,-.1],[.1,.1]]){let y=new Xe(new zt(.08,.08,.06,24),Fi("#0c0c10",{roughness:.1}));y.position.set(.85+d,-.12,-.25+_),t.add(y)}return t.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),t}function pv(i,{theme:e="orange",still:t=!1,onPhase:n}={}){let s=fn[e],r=Nn(i);r.setPixelRatio(Math.min(devicePixelRatio,2));let a=new Xt;a.environment=r.env,a.environmentIntensity=.45;let o=new Ut("#ffffff",2),c=new cn("#ffffff",s.bounce,.8),l=new Ut(s.rim,1.1);o.position.set(2.5,6,4.5),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.radius=6,o.shadow.normalBias=.03,o.shadow.bias=-4e-4,Object.assign(o.shadow.camera,{left:-3.5,right:3.5,top:3.5,bottom:-3.5,near:1,far:16}),l.position.set(-3,3,-4),a.add(c,o,l);let h=Ln();h.theme(e,!0);let u=new Ze,f=hc(0,"#2a211d"),d=new Ze;d.add(h.object),u.add(f,d),a.add(u),f.traverse(D=>{D.isMesh&&(D.receiveShadow=!0)});let _=ic(56,8),y=Kh(),p=["#ff4a10","#ff9d00","#ffe26a"].map(D=>Fi(new Ge(D).multiplyScalar(.45),{emissive:D,emissiveIntensity:.6})),m=[-.3,.3].map(D=>{let q=new Ze;return q.position.set(-1.28,0,D),[1,.68,.4].forEach((G,N)=>{let ie=new Xe(_,p[N]);ie.scale.setScalar(G),ie.position.set(0,-(1-G)*.9,N*.2),q.add(ie)}),q.rotation.z=Math.PI/2,f.add(q),q}),v=[-.3,.3].map(D=>{let q=new Xe(new zt(.13,.17,.2,24),Fi("#5a4a42",{metalness:.4}));return q.rotation.z=-Math.PI/2,q.position.set(-1.27,0,D),f.add(q),q}),E=new Wi(new wi({map:y,blending:ei,depthWrite:!1,transparent:!0,color:"#ff7a1a",toneMapped:!1,opacity:.5}));E.position.set(-1.9,0,0),E.scale.setScalar(2.6),f.add(E);let S=Fi("#ffb300",{metalness:.2,emissive:"#ff9500",emissiveIntensity:.2}),A=new xn(new nn([[.08,.5],[-.32,-.09],[-.05,-.09],[-.1,-.5],[.32,.12],[.04,.12]].map(D=>new Re(...D))),{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3});A.translate(0,0,-.06);let T=()=>{let D=new Ze,q=new Xe(new zt(.62,.62,.16,48),S),G=new Xe(A,Fi("#fff3cf",{emissive:"#ffffff",emissiveIntensity:.15}));return q.rotation.x=Math.PI/2,G.scale.set(.8,.8,1.6),D.add(q,G),D},x=()=>{let D=new Ze;return[1,.68,.4].forEach((q,G)=>{let N=new Xe(_,p[G]);N.scale.setScalar(q*.55),N.position.set(0,-(1-q)*.5,G*.12),D.add(N)}),D},b=Ni(),L=[...b.map(D=>[D.g,.62]),[T(),.5],[T(),.42],[x(),.75],[hc(1,"#1660c4"),.5],[hc(2,"#5b2bb8"),.46],[hc(3,"#0b7a4b"),.44]].map(([D,q],G,N)=>(a.add(D),{g:D,s:q,u:G*7%N.length/N.length,lane:G*5%N.length/(N.length-1),z:G%3===0?-2.6:-1.3,v:.8+G%4*.12,r:G*1.3,isPhone:G>8})),P=new Ht({roughness:1,color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.25}),O=150,k=new Wt(new Ct(1,22,16),P,O),J=new vt;k.frustumCulled=!1,a.add(k);let I=D=>{let q=Math.sin(D*127.1)*43758.5;return q-Math.floor(q)},W=[];for(let D=0;D<8;D++)for(let q=0;q<6;q++)W.push({floor:!1,u:D/8+I(D)*.06,y:I(D+9),z:-5-2.5*I(D+20),dx:(q-2.5)*.42,dy:.22*Math.sin(q*2.1+D),r:.3+.28*Math.sin((q+.5)/6*Math.PI)+.08*I(q+D),v:.35});for(;W.length<O;){let D=W.length,q=D%2;W.push({floor:!0,u:D/(O-48)+I(D)*.02,y:0,z:q?-2.4:1.1,dx:0,dy:.25*I(D+5)+(q?.22:-.1),r:.42+.35*I(D+3),v:q?.9:1.5})}let ee=26,Z=new Wt(new ln(.012,1,3,8),new At({color:"#ffffff",transparent:!0,opacity:.65,depthWrite:!1,toneMapped:!1}),ee);Z.frustumCulled=!1,a.add(Z);let ce=new Float32Array(450);for(let D=0;D<150;D++)ce[D*3]=(I(D+1)-.5)*26,ce[D*3+1]=(I(D+400)-.4)*12,ce[D*3+2]=-10;let Q=new Tt;Q.setAttribute("position",new an(ce,3));let le=new ea(Q,new js({map:y,size:.22,color:"#ffffff",transparent:!0,depthWrite:!1,opacity:0,toneMapped:!1}));a.add(le);let oe=(D,q)=>{let G=new Ze;G.add(new Xe(new Ct(.62,48,32),Fi(D,{emissive:q,emissiveIntensity:.35,roughness:.6})));let N=new Wi(new wi({map:y,color:q,transparent:!0,depthWrite:!1,opacity:.6,toneMapped:!1}));return N.scale.setScalar(4),N.position.z=-.7,G.add(N),G.userData.tick=Ss(G,.6,.02,1.5),a.add(G),G},Ne=oe("#ffc21a","#ffb000"),Oe=oe("#e8e6ff","#b9b8ff");for(let[D,q,G]of[[-.3,.32,.12],[.36,-.26,.15],[.34,.34,.07]]){let N=new Xe(new Ct(G,20,14),Fi("#c3c0ee"));N.scale.z=.35,N.position.set(D,q,Math.sqrt(.385-D*D-q*q)),N.lookAt(D*3,q*3,2),Oe.add(N)}let j=br,he=0,Se=cc*.4,Ae=-1,ge=0,Te=null,it=0,Ee=2.2,be=!1,Pe=0,te=0,ae=-1,_e=0,Y=[qa[0][0].clone(),qa[0][1],qa[0][2].clone(),qa[0][3].clone()],ue=["flip","loop","spin"],Fe={flip:1,loop:1.5,spin:.95};function Ce(D){Te||(Te=D,ge=0,te=1,h.set(D==="flip"?"leap":"surf"))}let de=new wt(30,1,.1,80);function We(){let D=i.clientWidth,q=i.clientHeight;if(!D||!q)return;r.setSize(D,q,!1),de.aspect=D/q,j=de.aspect<1?fv:br;let G=2*Math.tan(15*Math.PI/180),N=Math.max(j.h/G,j.w/(G*de.aspect));Ve=N*G/2,B=Ve*de.aspect,de.position.set(0,.5,N),de.lookAt(0,0,0),de.updateProjectionMatrix(),de.updateMatrixWorld()}let Ve=2.8,B=4.8;function xe(D){he+=D,Se+=D,ge+=D;let q=Math.floor(Se/cc)%4;q!==Ae&&(Ae=q,n?.(q));let G=1-Math.exp(-1.6*D),N=qa[Ae];Y[0].lerp(N[0],G),Y[1]+=(N[1]-Y[1])*G,Y[2].lerp(N[2],G),Y[3].lerp(N[3],G),o.color.copy(Y[0]),o.intensity=Y[1],c.color.copy(Y[2]),P.color.copy(Y[3]),P.emissive.copy(Y[3]),Pe+=((Ae===3?1:0)-Pe)*G,le.material.opacity=Pe*.95,a.environmentIntensity=.45-.2*Pe,le.rotation.z=he*.01,be&&!Te&&ge>Ee&&(Ce(ue[it++%3]),Ee=2.6);let ie=0;if(Te&&(ie=oc(ge/Fe[Te],0,1),ie>=1)){let He=Te;Te=null,ge=0,h.set(He==="spin"?"surf":"surfcool"),h.poke()}let C=uv(ie),K=.55*Math.sin(he*.7)*(j===br?1:.35),se=.13*Math.sin(he*1.7)+.06*Math.sin(he*3.1),we=Math.cos(he*.7);te*=Math.exp(-1.1*D);let ve=K,ye=j.me[0]+se,qe=.1+.1*Math.sin(he*1.7+1)-.06*we,tt=0,Le=0,$e=-.2+.12*Math.sin(he*.9),st=0;if(Te==="flip"&&(tt=1.05*Math.sin(Math.PI*ie),Le=-C*Math.PI*2),Te==="loop"){let He=C*Math.PI*2,pt=j===br?.62:.55;ve+=Math.sin(He)*pt*1.5,ye+=(1-Math.cos(He))*pt,qe+=He}Te==="spin"&&(st=C*Math.PI*2,ye+=.25*Math.sin(Math.PI*ie)),u.position.set(ve,ye,0),u.rotation.set(.34,$e+st,qe,"ZYX"),u.scale.setScalar(j.me[1]),f.rotation.x=Le,d.position.y=.06+tt,d.rotation.x=-.22,sc(_,he*1.8,.9);let Be=(.34+.05*Math.sin(he*31))*(1+.8*te);m.forEach((He,pt)=>{He.scale.set(.2+.03*Math.sin(he*27+pt),Be*(1+.08*Math.sin(he*19+pt*2)),.2),He.position.x=-1.36-Be*.9}),E.material.opacity=.35+.3*te,_e+=((Te?.3:ae>-1?ae:.55)-_e)*(1-Math.exp(-6*D)),h.lookAt(_e,.05),h.update(D,de);let me=he*1.5+Me;Me+=D*te*4,L.forEach((He,pt)=>{let Nt=B*2+5-He.z*.6,De=B+2.5-He.z*.3-lc(me*.62*He.v+He.u*Nt,Nt),lt=-Ve+.75,kt=Wa(lt,j.top,He.lane)+.12*Math.sin(he*1.2+He.r);He.g.position.set(De,kt,He.z),He.g.rotation.set(He.isPhone?.7+.5*Math.sin(he*.5+He.r):.25*Math.sin(he+He.r),he*(He.isPhone?.5:.35)*(pt%2?1:-1)+He.r,.5*Math.sin(he*.8+He.r)),(pt<6||pt===8)&&(He.g.rotation.y=.5*Math.sin(he*.9+He.r)),He.g.scale.setScalar(He.s*j.debris)}),b.forEach((He,pt)=>{He.power+=((Math.abs(He.g.position.x-ve)<1.6?1:0)-He.power)*(1-Math.exp(-6*D)),He.tick(he,He.power)}),W.forEach((He,pt)=>{let Nt=(B+3-He.z*.4)*2,De=Nt/2-lc(me*He.v*.9+He.u*Nt,Nt);J.position.set(De+He.dx,He.floor?-Ve-.18+He.dy+He.z*.12:Wa(-Ve*.5,j.top+.6,He.y)+He.dy,He.z),J.rotation.set(0,0,0),J.scale.set(He.r*1.15,He.r*.85,He.r),J.updateMatrix(),k.setMatrixAt(pt,J.matrix)}),k.instanceMatrix.needsUpdate=!0;for(let He=0;He<ee;He++){let pt=B*2+6;J.position.set(B+3-lc(me*(3.4+I(He))+I(He+50)*pt,pt),Wa(-Ve+.4,j.top+.2,I(He+80)),-1.8+I(He+30)*2),J.rotation.set(0,0,Math.PI/2),J.scale.set(1,(.35+.5*I(He+7))*(1+te*1.2),1),J.updateMatrix(),Z.setMatrixAt(He,J.matrix)}Z.instanceMatrix.needsUpdate=!0,Z.material.opacity=.3+.3*te;let Ue=lc(Se/cc,4),at=He=>Math.sin(Math.PI*oc(He,0,1)),Mt=Wa(-Ve-1.6,j===br?1.25:.95,at((Ue+.35)/3.1)**.6),Dt=Wa(-Ve-1.6,j===br?1.35:.95,at((Ue-2.85)/1.25)**.6);Ne.position.set(j.sun,Mt,-3.5),Oe.position.set(-j.sun,Dt,-3.5),Ne.userData.tick(he,Ae<2?1:0),Oe.userData.tick(he,0),Ne.rotation.z=.1*Math.sin(he),Oe.rotation.z=-.1*Math.sin(he*.8),a.updateMatrixWorld(!0)}let Me=0,Ie=()=>Ce(ue[it++%3]),pe=D=>{D.pointerType!=="touch"&&(ae=oc(D.clientX/innerWidth*2-1,-.9,.9))};i.addEventListener("click",Ie),i.addEventListener("pointermove",pe);let U=0,z=!1,H=0,M=!1,g=D=>{let q=oc((D-U)/1e3,0,.05);U=D,r.ready&&xe(q),r.render(a,de),z&&(H=requestAnimationFrame(g))},R=()=>{let D=M&&!document.hidden&&!t;D!==z&&(z=D,cancelAnimationFrame(H),D&&(U=performance.now(),H=requestAnimationFrame(g)))},$=new ResizeObserver(()=>{We(),t&&xe(.001),r.render(a,de)}),X=new IntersectionObserver(D=>{let q=D[D.length-1].intersectionRatio;M=q>.002,q>.45&&(be=!0),R()},{threshold:[0,.002,.01,.5]});if(We(),h.set("surf",!0),h.still(),xe(0),t){Se=cc*1.5;for(let D=0;D<60;D++)xe(.03)}return r.render(a,de),r.softStart(a,de),$.observe(i),X.observe(i),document.addEventListener("visibilitychange",R),{trick:Ie,get state(){return{phase:Ae,trick:Te}},destroy(){M=!1,R(),$.disconnect(),X.disconnect(),document.removeEventListener("visibilitychange",R),i.removeEventListener("click",Ie),i.removeEventListener("pointermove",pe),a.traverse(D=>{D.geometry?.dispose();for(let q of[D.material].flat())q?.map?.dispose(),q?.dispose?.()}),r.dispose()}}}var ri=(i,e,t)=>Math.max(e,Math.min(t,i));var mv=(i,e,t)=>i+(e-i)*t,nu=i=>1+2.4*(i-1)**3+1.4*(i-1)**2,gv={led:"#ff6374",motor:"#4d9dff",buzzer:"#a06cff",battery:"#ffc93c",resistor:"#ff9a5c",chip:"#2fc584"},Xa=.92,uc=1,_v=[{r:2,z:0,tilt:.34,speed:.55},{r:2.1,z:Math.PI/3,tilt:.3,speed:-.45},{r:2.2,z:-Math.PI/3,tilt:.38,speed:.38}],xv={h:7.6,at:.33},yv={w:5.8,at:.3},Tr=14;function vv(i,{theme:e="orange",still:t=!1}={}){let n=fn[e],s=Nn(i);s.setPixelRatio(Math.min(devicePixelRatio,2));let r=new Xt;r.environment=s.env,r.environmentIntensity=.5;let a=new Ut("#ffffff",2.2),o=new Ut("#ffb050",2.2),c=new Pi("#ff8a1c",6,9,1.6);a.position.set(-3,6,6),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=6,a.shadow.normalBias=.03,Object.assign(a.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:20}),o.position.set(4,3,-5),c.position.set(0,-.6,1.6),r.add(new cn("#ffe2c4","#3a1606",.9),a,o,c);let l=new Ze;r.add(l);let h=(()=>{let xe=document.createElement("canvas");xe.width=xe.height=256;let Me=xe.getContext("2d"),Ie=Me.createRadialGradient(128,128,0,128,128,128);Ie.addColorStop(0,"#ff9a2ecc"),Ie.addColorStop(.4,"#ff6a0044"),Ie.addColorStop(1,"#ff6a0000"),Me.fillStyle=Ie,Me.fillRect(0,0,256,256);let pe=new _n(xe);return pe.colorSpace=Ot,pe})(),u=new Xe(new yn(7,7),new At({map:h,transparent:!0,depthWrite:!1,toneMapped:!1,blending:ei}));u.position.z=-2.6,l.add(u);let f=xe=>{let Me=new nn;for(let Ie=0;Ie<6;Ie++){let pe=Ie*Math.PI/3,U=[Math.cos(pe)*xe,Math.sin(pe)*xe];Ie?Me.lineTo(...U):Me.moveTo(...U)}return Me.closePath(),Me},d=new xn(f(1.05),{depth:.16,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:4});d.translate(0,0,-.08),d.rotateX(-Math.PI/2);let _=(()=>{let xe=document.createElement("canvas");xe.width=xe.height=256;let Me=xe.getContext("2d");Me.fillStyle="#ff8a14",Me.fillRect(0,0,256,256),Me.fillStyle="#c45a00";for(let pe=0;pe<8;pe++)for(let U=0;U<8;U++)Me.beginPath(),Me.arc(16+pe*32,16+U*32,7,0,7),Me.fill();let Ie=new _n(xe);return Ie.colorSpace=Ot,Ie.wrapS=Ie.wrapT=Vs,Ie.repeat.set(.9,.9),Ie})(),y=new xt({map:_,roughness:.45,clearcoat:.3,color:"#ffffff"}),p=new Xe(d,y);p.castShadow=p.receiveShadow=!0;let m=new Xe(new Yt(1.12,.03,8,6),new At({color:"#ffb35c",transparent:!0,opacity:.8,toneMapped:!1}));m.rotation.x=Math.PI/2,m.rotation.z=Math.PI/6-Math.PI/6;let v=new Ze;v.add(p,m),v.position.y=-uc*Xa-.13,l.add(v);let E=Ln();E.theme(e,!0),E.set("happy",!0),E.still();let S=new Ze;S.add(E.object),S.scale.setScalar(Xa),S.position.y=-uc*Xa,E.object.traverse(xe=>{xe.isMesh&&(xe.castShadow=!0)}),l.add(S);let A=_v.map(xe=>{let Me=new Ze,Ie=new Ze;Me.rotation.z=xe.z,Ie.rotation.x=xe.tilt,Me.add(Ie),l.add(Me);let pe=new Xe(new Yt(xe.r,.011,6,160),new At({color:"#ffc27a",transparent:!0,opacity:.32,toneMapped:!1,depthWrite:!1}));return pe.rotation.x=Math.PI/2,Ie.add(pe),{...xe,outer:Me,inner:Ie,line:pe,a:Math.random()*6.283}}),x=Ni().map((xe,Me)=>(xe.g.traverse(Ie=>{Ie.isMesh&&!Ie.userData.nohit&&(Ie.castShadow=!0)}),l.add(xe.g),{p:xe,ring:A[Me%3],off:Math.floor(Me/3)*Math.PI+Me*.4,hue:new Ge(gv[xe.name]),ph:Math.random()*6})),b=new Wt(new Ct(.05,10,8),new At({toneMapped:!1,transparent:!0,opacity:.9,depthWrite:!1}),x.length*Tr);b.frustumCulled=!1,x.forEach((xe,Me)=>{for(let Ie=0;Ie<Tr;Ie++)b.setColorAt(Me*Tr+Ie,xe.hue.clone().lerp(new Ge("#ffffff"),.35))}),l.add(b);let L=90,P=new Wt(new Xi(.045,0),new At({toneMapped:!1}),L);P.frustumCulled=!1;let O=new Ge("#ffffff");for(let xe=0;xe<L;xe++)P.setColorAt(xe,O);l.add(P);let k=Array.from({length:L},()=>({life:0,max:1,p:new F,v:new F,s:1,r:0,g:0})),J=0,I=(xe,Me,Ie,pe,U,z)=>{J=(J+1)%L;let H=k[J];H.p.copy(xe),H.v.copy(Me),H.max=H.life=Ie,H.s=pe,H.g=U,H.r=Math.random()*6,P.setColorAt(J,z)},W=new Ge,ee=new F,Z=new F,ce=(xe,Me)=>{for(let Ie=0;Ie<Me;Ie++){let pe=Math.random()*6.283,U=Math.random()*2-1,z=Math.sqrt(1-U*U),H=1.6+Math.random()*2;I(xe,ee.set(Math.cos(pe)*z*H,Math.abs(U)*H+1,Math.sin(pe)*z*H*.6),.8+Math.random()*.5,.8+Math.random()*.8,4,W.copy(x[Ie%6].hue).lerp(O,.3))}},Q=new wt(24,1,.1,80);function le(){let xe=i.clientWidth,Me=i.clientHeight;if(!xe||!Me)return;s.setSize(xe,Me,!1),Q.aspect=xe/Me;let Ie=2*Math.tan(12*Math.PI/180),pe=Q.aspect<1?yv:xv,U=pe.h??pe.w/Q.aspect,z=U/Ie,H=(.5-pe.at)*U;Q.position.set(0,H+1.2,z),Q.lookAt(0,H,0),Q.updateProjectionMatrix(),Q.updateMatrixWorld()}let oe=0,Ne=0,Oe=xe=>{let Me=i.getBoundingClientRect();Me.width&&(oe=ri((xe.clientX-(Me.left+Me.width/2))/(Me.width/2),-1,1),Ne=ri(-(xe.clientY-(Me.top+Me.height*.62))/(Me.height/2),-1,1))};addEventListener("pointermove",Oe,{passive:!0});let j=0,he=!1,Se=0,Ae=!1,ge=0,Te=!1,it=1,Ee=3.5,be=0,Pe=!1,te=9,ae=new vt;function _e(xe){j+=xe,he&&(Se=Math.min(1,Se+xe/1.6)),ge+=((Te?1:0)-ge)*(1-Math.exp(-4*xe)),it=mv(1,3.2,ge);let Me=t?1:ri(Se*1.7-.25,0,1),Ie=(1-Me)**2*5;!Pe&&Me>=1&&(Pe=!0,E.poke(),Ee=.4),te+=xe;let pe=te<.6?Math.sin(Math.PI*te/.6)*.45:0;if(S.position.y=-uc*Xa+Ie+pe+.04*Math.sin(j*1.8),S.rotation.y=.25*oe+.06*Math.sin(j*.7),v.position.y=-uc*Xa-.13+.04*Math.sin(j*1.8),v.rotation.y=j*.15,v.scale.setScalar(Math.max(.001,t?1:nu(ri(Se*2,0,1)))),!Te&&Pe&&(Ee-=xe,be-=xe,Ee<=0&&(E.set("wave"),be=2.2,Ee=7+Math.random()*3),be<0&&E.emotion!=="happy"&&E.set("happy")),E.lookAt(Te?0:oe*.9,Te?.2:Ne*.7),E.update(xe,Q),S.visible=Me>0||t,A.forEach((U,z)=>{U.a+=U.speed*it*xe;let H=t?1:nu(ri(Se*1.8-.3-z*.12,0,1));U.outer.scale.setScalar(Math.max(.001,H)),U.outer.rotation.z=U.z+.08*Math.sin(j*.3+z),U.line.material.opacity=(.28+.45*ge)*ri(H,0,1)}),l.updateMatrixWorld(!0),x.forEach((U,z)=>{let H=U.ring,M=H.a+U.off,g=U.p;H.inner.localToWorld(Z.set(Math.cos(M)*H.r,0,Math.sin(M)*H.r)),l.worldToLocal(Z);let R=ri((Z.z+1)/2,0,1),$=t?1:ri(Se*1.8-.4-z*.06,0,1);g.g.position.copy(Z),g.g.scale.setScalar(Math.max(.001,.5*nu($)*(1+g.poke))),g.g.rotation.set(.1*Math.sin(j*1.3+U.ph),-.3*Math.sin(M)+.2*Math.sin(j*.8+U.ph),g.tilt*.6),g.power+=((ge>.3?1:.15+.5*R*R)-g.power)*(1-Math.exp(-5*xe)),g.pokeV+=-g.poke*160*xe,g.pokeV*=Math.exp(-7*xe),g.poke=ri(g.poke+g.pokeV*xe,-.25,.3),g.tick(j,g.power);for(let X=0;X<Tr;X++){let D=M-Math.sign(H.speed)*(X+1)*.07;H.inner.localToWorld(ee.set(Math.cos(D)*H.r,0,Math.sin(D)*H.r)),l.worldToLocal(ee),ae.position.copy(ee),ae.scale.setScalar(Math.max(.001,(1-X/Tr)*(.8+.8*ge)*$)),ae.updateMatrix(),b.setMatrixAt(z*Tr+X,ae.matrix)}}),b.instanceMatrix.needsUpdate=!0,u.material.opacity=(.75+.25*ge+.05*Math.sin(j*2))*(t?1:Se),u.scale.setScalar(1+.15*ge),m.material.opacity=.5+.5*ge,c.intensity=5+6*ge,!t&&he&&Math.random()<xe*(6+14*ge)){let U=Math.random()*6.283,z=1+Math.random()*2.4;I(Z.set(Math.cos(U)*z,-1.6+Math.random()*.6,Math.sin(U)*z*.5-.6),ee.set(0,.35+Math.random()*.5,0),3+Math.random()*2,.5+Math.random()*.5,-.02,W.set(Math.random()<.5?"#ffb35c":"#fff1d6"))}k.forEach((U,z)=>{if(U.life<=0)ae.scale.setScalar(0);else{U.life-=xe,U.v.y-=U.g*xe,U.v.multiplyScalar(Math.exp(-1.4*xe)),U.p.addScaledVector(U.v,xe);let H=ri(U.life/U.max,0,1);ae.position.copy(U.p),ae.rotation.set(U.r+j*3,U.r+j*2,0),ae.scale.setScalar(Math.max(.001,U.s*Math.min(1,H*3,(1-H)*10+.2)))}ae.updateMatrix(),P.setMatrixAt(z,ae.matrix)}),P.instanceMatrix.needsUpdate=!0,P.instanceColor.needsUpdate=!0}let Y=()=>{te=0,E.poke(),E.set("excited"),be=1.4,ce(Z.set(0,.3,.5),22),x.forEach(xe=>{xe.p.pokeV+=3})};i.addEventListener("click",Y);let ue=0,Fe=!1,Ce=0,de=xe=>{let Me=ri((xe-ue)/1e3,0,.05);ue=xe,s.ready&&_e(Me),s.render(r,Q),Fe&&(Ce=requestAnimationFrame(de))},We=()=>{let xe=Ae&&!document.hidden&&!t;xe!==Fe&&(Fe=xe,cancelAnimationFrame(Ce),xe&&(ue=performance.now(),Ce=requestAnimationFrame(de)))},Ve=new ResizeObserver(()=>{le(),_e(0),s.render(r,Q)}),B=new IntersectionObserver(xe=>{let Me=xe[xe.length-1].intersectionRatio;Ae=Me>.002,Me>.4&&(he=!0),We()},{threshold:[0,.002,.01,.45]});return le(),t&&(he=!0,Se=1,Pe=!0),_e(0),s.render(r,Q),s.softStart(r,Q),Ve.observe(i),B.observe(i),document.addEventListener("visibilitychange",We),{cheer(xe){xe!==Te&&(Te=xe,xe?(E.set("win"),te=0,E.poke(),x.forEach(Me=>{Me.p.pokeV+=4})):(E.set("happy"),be=0),t&&(ge=xe?1:0,_e(0),s.render(r,Q)))},destroy(){Ae=!1,We(),Ve.disconnect(),B.disconnect(),document.removeEventListener("visibilitychange",We),i.removeEventListener("click",Y),removeEventListener("pointermove",Oe),r.traverse(xe=>{xe.geometry?.dispose();for(let Me of[xe.material].flat())Me?.map?.dispose?.(),Me?.dispose?.()}),s.dispose()}}}export{pv as fly,Wy as hop,hv as league,Hy as meet,Fy as mount,vv as orbit,nv as streak};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
