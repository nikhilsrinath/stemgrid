var Ju=0,jc=1,$u=2;var fs=1,Ku=2,sr=3,Yi=0,an=1,Ft=2,ds=0,rr=1,Ri=2,Qc=3,eh=4,ju=5;var ps=100,Qu=101,ef=102,tf=103,nf=104,sf=200,rf=201,af=202,of=203,th=204,nh=205,lf=206,cf=207,hf=208,uf=209,ff=210,df=211,pf=212,mf=213,gf=214,wo=0,To=1,Ao=2,ks=3,Ro=4,Co=5,Po=6,Io=7,el=0,_f=1,xf=2,ci=0,ih=1,sh=2,rh=3,ah=4,oh=5,lh=6,ba=7,Fc="attached",yf="detached",ch=300,ms=301,ar=302,tl=303,nl=304,Gs=1e3,ai=1001,Lo=1002,jt=1003,vf=1004;var wa=1005;var tn=1006,il=1007;var Ci=1008;var En=1009,hh=1010,uh=1011,or=1012,sl=1013,ti=1014,Ln=1015,ni=1016,rl=1017,al=1018,gs=1020,fh=35902,dh=35899,ph=1021,mh=1022,Vn=1023,Si=1026,Pi=1027,ol=1028,ll=1029,Zi=1030,cl=1031;var hl=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,ul=35840,fl=35841,dl=35842,pl=35843,ml=36196,gl=37492,_l=37496,xl=37488,yl=37489,Pa=37490,vl=37491,Ml=37808,Sl=37809,El=37810,bl=37811,wl=37812,Tl=37813,Al=37814,Rl=37815,Cl=37816,Pl=37817,Il=37818,Ll=37819,Dl=37820,Nl=37821,Ul=36492,Fl=36494,Ol=36495,Bl=36283,zl=36284,Ia=36285,Hl=36286;var kr=2300,Do=2301,Eo=2302,Oc=2303,Bc=2400,zc=2401,Hc=2402,Mf=2500;var Sf=3200;var La=0,Ef=1,Ii="",Ht="srgb",Gr="srgb-linear",Vr="linear",Mt="srgb";var bo=7680;var bf=519,wf=512,Tf=513,Af=514,gh=515,Rf=516,Cf=517,_h=518,xh=519,yh=35044;var vh="300 es",zn=2e3,Vs=2001;function qd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){let i=Wr("canvas");return i.style.display="block",i}var nu={},Ws=null;function qr(...i){let e="THREE."+i.shift();Ws?Ws("log",e,...i):console.log(e,...i)}function If(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=If(i);let e="THREE."+i.shift();if(Ws)Ws("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=If(i);let e="THREE."+i.shift();if(Ws)Ws("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function is(...i){let e=i.join(" ");e in nu||(nu[e]=!0,tt(...i))}function Lf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Df={[wo]:wo,[Ao]:Po,[Ro]:Ro,[ks]:Co,[To]:To,[Po]:Ao,[Io]:Io,[Co]:ks},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iu=1234567,Or=Math.PI/180,qs=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Mh(i,e){return(i%e+e)%e}function Yd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zd(i,e,t){return i!==e?(t-i)/(e-i):0}function Br(i,e,t){return(1-t)*i+t*e}function Jd(i,e,t,n){return Br(i,e,1-Math.exp(-t*n))}function $d(i,e=1){return e-Math.abs(Mh(i,e*2)-e)}function Kd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ep(i,e){return i+Math.random()*(e-i)}function tp(i){return i*(.5-Math.random())}function np(i){i!==void 0&&(iu=i);let e=iu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ip(i){return i*Or}function sp(i){return i*qs}function rp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ap(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function op(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*d,o*h,o*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eh(i,e){if(e.constructor===Float32Array)return i;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bh(i,e){if(e.constructor===Float32Array)return i;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var lr={DEG2RAD:Or,RAD2DEG:qs,generateUUID:ii,clamp:lt,euclideanModulo:Mh,mapLinear:Yd,inverseLerp:Zd,lerp:Br,damp:Jd,pingpong:$d,smoothstep:Kd,smootherstep:jd,randInt:Qd,randFloat:ep,randFloatSpread:tp,seededRandom:np,degToRad:ip,radToDeg:sp,isPowerOfTwo:rp,ceilPowerOfTwo:ap,floorPowerOfTwo:Sh,setQuaternionFromProperEuler:op,normalize:bh,denormalize:Eh},be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],_=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==_){let p=l*f+c*d+h*_+u*x;p<0&&(f=-f,d=-d,_=-_,x=-x,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);m=Math.sin(m*v)/E,o=Math.sin(o*v)/E,l=l*m+f*o,c=c*m+d*o,h=h*m+_*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+_*o,u=u*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*d-c*f,e[t+1]=l*_+h*f+c*u-o*d,e[t+2]=c*_+h*d+o*f-l*u,e[t+3]=h*_-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"YZX":this._x=f*h*u+c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u-f*d*_;break;case"XZY":this._x=f*h*u-c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u+f*d*_;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new B,su=new nn,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],_=n[8],x=s[0],p=s[3],m=s[6],v=s[1],E=s[4],S=s[7],A=s[2],w=s[5],y=s[8];return r[0]=a*x+o*v+l*A,r[3]=a*p+o*E+l*w,r[6]=a*m+o*S+l*y,r[1]=c*x+h*v+u*A,r[4]=c*p+h*E+u*w,r[7]=c*m+h*S+u*y,r[2]=f*x+d*v+_*A,r[5]=f*p+d*E+_*w,r[8]=f*m+d*S+_*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,_=t*u+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(e,t)),this}rotate(e){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uc=new rt,ru=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){let i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:ru,fromXYZ:au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:ru,fromXYZ:au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var dt=lp();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,No=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Es===void 0&&(Es=Wr("canvas")),Es.width=e.width,Es.height=e.height;let s=Es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cp=0,Xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fc(s[a].image)):r.push(fc(s[a]))}else r=fc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?No.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var hp=0,dc=new B,xn=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=tn,a=Ci,o=Vn,l=En,c=i.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ii(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gs:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gs:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=ch;xn.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],_=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(_+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(d+1)/2,A=(m+1)/2,w=(h+f)/4,y=(u+x)/4,b=(_+p)/4;return E>S&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=y/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=y/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-_)*(p-_)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-_)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uo=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,_,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,_,x,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,_,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=_,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,_=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+_*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=_+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,_=c*h,x=c*u;t[0]=f+x*o,t[4]=_*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-_,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,_=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,_=o*h,x=o*u;t[0]=l*h,t[4]=_*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,_=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=_*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+_,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,d=a*c,_=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-_,t[2]=_*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(up,e,fp)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Fi.crossVectors(n,An),Fi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Fi.crossVectors(n,An)),Fi.normalize(),Za.crossVectors(An,Fi),s[0]=Fi.x,s[4]=Za.x,s[8]=An.x,s[1]=Fi.y,s[5]=Za.y,s[9]=An.y,s[2]=Fi.z,s[6]=Za.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],_=n[2],x=n[6],p=n[10],m=n[14],v=n[3],E=n[7],S=n[11],A=n[15],w=s[0],y=s[4],b=s[8],U=s[12],I=s[1],O=s[5],H=s[9],J=s[13],N=s[2],k=s[6],te=s[10],$=s[14],le=s[3],re=s[7],he=s[11],j=s[15];return r[0]=a*w+o*I+l*N+c*le,r[4]=a*y+o*O+l*k+c*re,r[8]=a*b+o*H+l*te+c*he,r[12]=a*U+o*J+l*$+c*j,r[1]=h*w+u*I+f*N+d*le,r[5]=h*y+u*O+f*k+d*re,r[9]=h*b+u*H+f*te+d*he,r[13]=h*U+u*J+f*$+d*j,r[2]=_*w+x*I+p*N+m*le,r[6]=_*y+x*O+p*k+m*re,r[10]=_*b+x*H+p*te+m*he,r[14]=_*U+x*J+p*$+m*j,r[3]=v*w+E*I+S*N+A*le,r[7]=v*y+E*O+S*k+A*re,r[11]=v*b+E*H+S*te+A*he,r[15]=v*U+E*J+S*$+A*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],_=e[3],x=e[7],p=e[11],m=e[15],v=l*d-c*f,E=o*d-c*u,S=o*f-l*u,A=a*d-c*h,w=a*f-l*h,y=a*u-o*h;return t*(x*v-p*E+m*S)-n*(_*v-p*A+m*w)+s*(_*E-x*A+m*y)-r*(_*S-x*w+p*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],_=e[12],x=e[13],p=e[14],m=e[15],v=t*o-n*a,E=t*l-s*a,S=t*c-r*a,A=n*l-s*o,w=n*c-r*o,y=s*c-r*l,b=h*x-u*_,U=h*p-f*_,I=h*m-d*_,O=u*p-f*x,H=u*m-d*x,J=f*m-d*p,N=v*J-E*H+S*O+A*I-w*U+y*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/N;return e[0]=(o*J-l*H+c*O)*k,e[1]=(s*H-n*J-r*O)*k,e[2]=(x*y-p*w+m*A)*k,e[3]=(f*w-u*y-d*A)*k,e[4]=(l*I-a*J-c*U)*k,e[5]=(t*J-s*I+r*U)*k,e[6]=(p*S-_*y-m*E)*k,e[7]=(h*y-f*S+d*E)*k,e[8]=(a*H-o*I+c*b)*k,e[9]=(n*I-t*H-r*b)*k,e[10]=(_*w-x*S+m*v)*k,e[11]=(u*S-h*w-d*v)*k,e[12]=(o*U-a*O-l*b)*k,e[13]=(t*O-n*U+s*b)*k,e[14]=(x*E-_*A-p*v)*k,e[15]=(h*A-u*E+f*v)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,_=r*u,x=a*h,p=a*u,m=o*u,v=l*c,E=l*h,S=l*u,A=n.x,w=n.y,y=n.z;return s[0]=(1-(x+m))*A,s[1]=(d+S)*A,s[2]=(_-E)*A,s[3]=0,s[4]=(d-S)*w,s[5]=(1-(f+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(_+E)*y,s[9]=(p-v)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),l=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/o,u=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,t.setFromRotationMatrix(Jn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=zn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),_,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===zn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vs)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),_,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===zn)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===Vs)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new B,Jn=new ot,up=new B(0,0,0),fp=new B(1,1,1),Fi=new B,Za=new B,An=new B,ou=new ot,lu=new nn,Hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lu.setFromEuler(this),this.setFromQuaternion(lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dp=0,cu=new B,ws=new nn,pi=new ot,Ja=new B,wr=new B,pp=new B,mp=new nn,hu=new B(1,0,0),uu=new B(0,1,0),fu=new B(0,0,1),du={type:"added"},gp={type:"removed"},Ts={type:"childadded",child:null},pc={type:"childremoved",child:null},_t=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Hn,n=new nn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new rt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(hu,e)}rotateY(e){return this.rotateOnAxis(uu,e)}rotateZ(e){return this.rotateOnAxis(fu,e)}translateOnAxis(e,t){return cu.copy(e).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hu,e)}translateY(e){return this.translateOnAxis(uu,e)}translateZ(e){return this.translateOnAxis(fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(wr,Ja,this.up):pi.lookAt(Ja,wr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(pi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(du),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gp),pc.child=e,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(du),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_t.DEFAULT_UP=new B(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xe=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},_p={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},$a={h:0,s:0,l:0};function mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Mh(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=mc(a,r,e+1/3),this.g=mc(a,r,e),this.b=mc(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Nf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return dt.workingToColorSpace(fn.copy(this),e),Math.round(lt(fn.r*255,0,255))*65536+Math.round(lt(fn.g*255,0,255))*256+Math.round(lt(fn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Ht){dt.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL($a);let n=Br(Oi.h,$a.h,t),s=Br(Oi.s,$a.s,t),r=Br(Oi.l,$a.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new We;We.NAMES=Nf;var Wt=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new B,mi=new B,gc=new B,gi=new B,As=new B,Rs=new B,pu=new B,_c=new B,xc=new B,yc=new B,vc=new St,Mc=new St,Sc=new St,vi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),mi.subVectors(n,t),gc.subVectors(e,t);let a=$n.dot($n),o=$n.dot(mi),l=$n.dot(gc),c=mi.dot(mi),h=mi.dot(gc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return vc.setScalar(0),Mc.setScalar(0),Sc.setScalar(0),vc.fromBufferAttribute(e,t),Mc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vc,r.x),a.addScaledVector(Mc,r.y),a.addScaledVector(Sc,r.z),a}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),mi.subVectors(e,t),$n.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),$n.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;As.subVectors(s,n),Rs.subVectors(r,n),_c.subVectors(e,n);let l=As.dot(_c),c=Rs.dot(_c);if(l<=0&&c<=0)return t.copy(n);xc.subVectors(e,s);let h=As.dot(xc),u=Rs.dot(xc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(As,a);yc.subVectors(e,r);let d=As.dot(yc),_=Rs.dot(yc);if(_>=0&&d<=_)return t.copy(r);let x=d*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Rs,o);let p=h*_-d*u;if(p<=0&&u-h>=0&&d-_>=0)return pu.subVectors(r,s),o=(u-h)/(u-h+(d-_)),t.copy(s).addScaledVector(pu,o);let m=1/(p+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(As,a).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(e.matrixWorld),this.union(Ka)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),ja.subVectors(this.max,Tr),Cs.subVectors(e.a,Tr),Ps.subVectors(e.b,Tr),Is.subVectors(e.c,Tr),Bi.subVectors(Ps,Cs),zi.subVectors(Is,Ps),Qi.subVectors(Cs,Is);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-Qi.z,Qi.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,Qi.z,0,-Qi.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-Qi.y,Qi.x,0];return!Ec(t,Cs,Ps,Is,ja)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,Cs,Ps,Is,ja))?!1:(Qa.crossVectors(Bi,zi),t=[Qa.x,Qa.y,Qa.z],Ec(t,Cs,Ps,Is,ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new B,new B,new B,new B,new B,new B,new B,new B],Kn=new B,Ka=new Pn,Cs=new B,Ps=new B,Is=new B,Bi=new B,zi=new B,Qi=new B,Tr=new B,ja=new B,Qa=new B,es=new B;function Ec(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zt=new B,eo=new be,xp=0,kt=class extends oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yh,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bh(e,this.array)}};var ss=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Yr=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},yp=new Pn,Ar=new B,bc=new B,ei=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(bc)),this.expandByPoint(Ar.copy(e.center).sub(bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vp=0,Bn=new ot,wc=new _t,Ls=new B,Rn=new Pn,Rr=new Pn,Kt=new B,vt=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qd(e)?Yr:ss)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(Rn.min,Rr.min),Rn.expandByPoint(Kt),Kt.addVectors(Rn.max,Rr.max),Rn.expandByPoint(Kt)):(Rn.expandByPoint(Rr.min),Rn.expandByPoint(Rr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kt.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(e,c),Kt.add(Ls)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new B,l[U]=new B;let h=new B,u=new B,f=new B,d=new be,_=new be,x=new be,p=new B,m=new B;function v(U,I,O){c[U]=c[I]=c[O]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,O),d.fromBufferAttribute(r,U),_.fromBufferAttribute(r,I),x.fromBufferAttribute(r,O),u.sub(h),f.sub(h),_.sub(d),x.sub(d);let H=1/(_.x*x.y-x.x*_.y);isFinite(H)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-_.y).multiplyScalar(H),m.copy(f).multiplyScalar(_.x).addScaledVector(u,-x.x).multiplyScalar(H),o[U].add(p),o[I].add(p),o[O].add(p),l[U].add(m),l[I].add(m),l[O].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let U=0,I=E.length;U<I;++U){let O=E[U],H=O.start,J=O.count;for(let N=H,k=H+J;N<k;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new B,A=new B,w=new B,y=new B;function b(U){w.fromBufferAttribute(s,U),y.copy(w);let I=o[U];S.copy(I),S.sub(w.multiplyScalar(w.dot(I))).normalize(),A.crossVectors(y,I);let H=A.dot(l[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,H)}for(let U=0,I=n.count;U<I;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,_=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[_++]=c[d++]}return new kt(f,h,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yh,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ii()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var _n=new B,Zr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bh(e,this.data.array)}},Tc=new B,Mp=new B,Sp=new rt,jn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tc.subVectors(n,t).cross(Mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sp.getNormalMatrix(e),s=this.coplanarPoint(Tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ep=0,kn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=rr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=nh,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ei=class extends kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ds,Cr=new B,Ns=new B,Us=new B,Fs=new be,Pr=new be,Uf=new ot,to=new B,Ir=new B,no=new B,gu=new be,Ac=new be,_u=new be,Gi=class extends _t{constructor(e=new Ei){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oo(t,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new Zr(n,3,0,!1)),Ds.setAttribute("uv",new Zr(n,2,3,!1))}this.geometry=Ds,this.material=e,this.center=new be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&it('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),Uf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Us.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;io(to.set(-.5,-.5,0),Us,a,Ns,s,r),io(Ir.set(.5,-.5,0),Us,a,Ns,s,r),io(no.set(.5,.5,0),Us,a,Ns,s,r),gu.set(0,0),Ac.set(1,0),_u.set(1,1);let o=e.ray.intersectTriangle(to,Ir,no,!1,Cr);if(o===null&&(io(Ir.set(-.5,.5,0),Us,a,Ns,s,r),Ac.set(0,1),o=e.ray.intersectTriangle(to,no,Ir,!1,Cr),o===null))return;let l=e.ray.origin.distanceTo(Cr);l<e.near||l>e.far||t.push({distance:l,point:Cr.clone(),uv:vi.getInterpolation(Cr,to,Ir,no,gu,Ac,_u,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function io(i,e,t,n,s,r){Fs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Pr.x=r*Fs.x-s*Fs.y,Pr.y=s*Fs.x+r*Fs.y):Pr.copy(Fs),i.copy(e),i.x+=Pr.x,i.y+=Pr.y,i.applyMatrix4(Uf)}var xi=new B,Rc=new B,so=new B,ro=new B,rs=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rc.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),ro.copy(this.origin).sub(Rc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),l=-ro.dot(so),c=ro.lengthSq(),h=Math.abs(1-a*a),u,f,d,_;if(h>0)if(u=a*l-o,f=a*o-l,_=r*h,u>=0)if(f>=-_)if(f<=_){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rc).addScaledVector(so,f),d}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,_=t.x-a.x,x=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,E=n.z-a.z,S=Math.abs(l),A=Math.abs(c),w=Math.abs(h),y,b,U,I,O,H,J,N,k,te,$,le;if(S>=A&&S>=w?(U=l,H=u,k=_,le=m,l>=0?(y=c,b=h,I=f,O=d,J=x,N=p,te=v,$=E):(y=h,b=c,I=d,O=f,J=p,N=x,te=E,$=v)):A>=w?(U=c,H=f,k=x,le=v,c>=0?(y=h,b=l,I=d,O=u,J=p,N=_,te=E,$=m):(y=l,b=h,I=u,O=d,J=_,N=p,te=m,$=E)):(U=h,H=d,k=p,le=E,h>=0?(y=l,b=c,I=u,O=f,J=_,N=x,te=m,$=v):(y=c,b=l,I=f,O=u,J=x,N=_,te=v,$=m)),U===0)return null;let re=y/U,he=b/U,j=1/U,Ie=I-re*H,Ne=O-he*H,ne=J-re*k,de=N-he*k,Ee=te-re*le,we=$-he*le,Me=Ee*de-we*ne,ve=Ie*we-Ne*Ee,et=ne*Ne-de*Ie;if(s){if(Me<0||ve<0||et<0)return null}else if((Me<0||ve<0||et<0)&&(Me>0||ve>0||et>0))return null;let Pe=Me+ve+et;if(Pe===0)return null;let Ce=j*(Me*H+ve*k+et*le);return(Pe>0?Ce<0:Ce>0)?null:this.at(Ce/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xu=new ot,ts=new rs,ao=new ei,yu=new B,oo=new B,lo=new B,co=new B,Cc=new B,ho=new B,vu=new B,uo=new B,Ge=class extends _t{constructor(e=new vt,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Cc.fromBufferAttribute(u,e),a?ho.addScaledVector(Cc,h):ho.addScaledVector(Cc.sub(t),h))}t.add(ho)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(ao.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ao,yu)===null||ts.origin.distanceToSquared(yu)>(e.far-e.near)**2))&&(xu.copy(r).invert(),ts.copy(e.ray).applyMatrix4(xu),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let p=f[_],m=a[p.materialIndex],v=Math.max(p.start,d.start),E=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,A=E;S<A;S+=3){let w=o.getX(S),y=o.getX(S+1),b=o.getX(S+2);s=fo(this,m,e,n,c,h,u,w,y,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=_,m=x;p<m;p+=3){let v=o.getX(p),E=o.getX(p+1),S=o.getX(p+2);s=fo(this,a,e,n,c,h,u,v,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let p=f[_],m=a[p.materialIndex],v=Math.max(p.start,d.start),E=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,A=E;S<A;S+=3){let w=S,y=S+1,b=S+2;s=fo(this,m,e,n,c,h,u,w,y,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=_,m=x;p<m;p+=3){let v=p,E=p+1,S=p+2;s=fo(this,a,e,n,c,h,u,v,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function bp(i,e,t,n,s,r,a,o){let l;if(e.side===an?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Yi,o),l===null)return null;uo.copy(o),uo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(uo);return c<t.near||c>t.far?null:{distance:c,point:uo.clone(),object:i}}function fo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,oo),i.getVertexPosition(l,lo),i.getVertexPosition(c,co);let h=bp(i,e,t,n,oo,lo,co,vu);if(h){let u=new B;vi.getBarycoord(vu,oo,lo,co,u),s&&(h.uv=vi.getInterpolatedAttribute(s,o,l,c,u,new be)),r&&(h.uv1=vi.getInterpolatedAttribute(r,o,l,c,u,new be)),a&&(h.normal=vi.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};vi.getNormal(oo,lo,co,f.normal),h.face=f,h.barycoord=u}return h}var Lr=new St,Mu=new St,Su=new St,wp=new St,Eu=new ot,po=new B,Pc=new ei,bu=new ot,Ic=new rs,Jr=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fc,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,po),this.boundingBox.expandByPoint(po)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,po),this.boundingSphere.expandByPoint(po)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pc.copy(this.boundingSphere),Pc.applyMatrix4(s),e.ray.intersectsSphere(Pc)!==!1&&(bu.copy(s).invert(),Ic.copy(e.ray).applyMatrix4(bu),!(this.boundingBox!==null&&Ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ic)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yf?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Mu.fromBufferAttribute(s.attributes.skinIndex,e),Su.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Lr.copy(t),t.set(0,0,0,0)):(Lr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Lr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Su.getComponent(r);if(a!==0){let o=Mu.getComponent(r);Eu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(wp.copy(Lr).applyMatrix4(Eu),a)}}return t.isVector4&&(t.w=Lr.w),t.applyMatrix4(this.bindMatrixInverse)}},Js=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},$s=class extends xn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=jt,h=jt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wu=new ot,Tp=new ot,$r=class i{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Tp;wu.multiplyMatrices(o,t[r]),wu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $s(t,e,e,Vn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(tt("Skeleton: No bone found with UUID:",r),a=new Js),this.bones.push(a),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Kr=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new ot,Tu=new ot,mo=[],Au=new Pn,Ap=new ot,Dr=new Ge,Nr=new ei,Gt=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Au.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(Au)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Nr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),e.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),Tu.multiplyMatrices(n,Os),Dr.matrixWorld=Tu,Dr.raycast(e,mo);for(let a=0,o=mo.length;a<o;a++){let l=mo[a];l.instanceId=r,l.object=this,t.push(l)}mo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(s*this.count),s,this.count,ol,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ns=new ei,Rp=new be(.5,.5),go=new B,Vi=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],_=r[8],x=r[9],p=r[10],m=r[11],v=r[12],E=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,m-_,A-v).normalize(),s[1].setComponents(c+a,d+h,m+_,A+v).normalize(),s[2].setComponents(c+o,d+u,m+x,A+E).normalize(),s[3].setComponents(c-o,d-u,m-x,A-E).normalize(),n)s[4].setComponents(l,f,p,S).normalize(),s[5].setComponents(c-l,d-f,m-p,A-S).normalize();else if(s[4].setComponents(c-l,d-f,m-p,A-S).normalize(),t===zn)s[5].setComponents(c+l,d+f,m+p,A+S).normalize();else if(t===Vs)s[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);let t=Rp.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(go.x=s.normal.x>0?e.max.x:e.min.x,go.y=s.normal.y>0?e.max.y:e.min.y,go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new ot,Bo=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vi),n[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ks=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cu=new ot,kc=new rs,_o=new ei,xo=new B,jr=class extends _t{constructor(e=new vt,t=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,e.ray.intersectsSphere(_o)===!1)return;Cu.copy(s).invert(),kc.copy(e.ray).applyMatrix4(Cu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=f,x=d;_<x;_++){let p=c.getX(_);xo.fromBufferAttribute(u,p),Pu(xo,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let _=f,x=d;_<x;_++)xo.fromBufferAttribute(u,_),Pu(xo,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pu(i,e,t,n,s,r,a){let o=kc.distanceSqToPoint(i);if(o<t){let l=new B;kc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qr=class extends xn{constructor(e=[],t=ms,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yn=class extends xn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends xn{constructor(e,t,n=ti,s,r,a,o=jt,l=jt,c,h=Si,u=1){if(h!==Si&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ea=class extends bi{constructor(e,t=ti,n=ms,s,r,a=jt,o=jt,l,c=Si){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ta=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dn=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function _(x,p,m,v,E,S,A,w,y,b,U){let I=S/y,O=A/b,H=S/2,J=A/2,N=w/2,k=y+1,te=b+1,$=0,le=0,re=new B;for(let he=0;he<te;he++){let j=he*O-J;for(let Ie=0;Ie<k;Ie++){let Ne=Ie*I-H;re[x]=Ne*v,re[p]=j*E,re[m]=N,c.push(re.x,re.y,re.z),re[x]=0,re[p]=0,re[m]=w>0?1:-1,h.push(re.x,re.y,re.z),u.push(Ie/y),u.push(1-he/b),$+=1}}for(let he=0;he<b;he++)for(let j=0;j<y;j++){let Ie=f+j+k*he,Ne=f+j+k*(he+1),ne=f+(j+1)+k*(he+1),de=f+(j+1)+k*he;l.push(Ie,Ne,de),l.push(Ne,ne,de),le+=6}o.addGroup(d,le,U),d+=le,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qt=class i extends vt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,_=n*2+r,x=s+1,p=new B,m=new B;for(let v=0;v<=_;v++){let E=0,S=0,A=0,w=0;if(v<=n){let U=v/n,I=U*Math.PI/2;S=-h-e*Math.cos(I),A=e*Math.sin(I),w=-e*Math.cos(I),E=U*u}else if(v<=n+r){let U=(v-n)/r;S=-h+U*t,A=e,w=0,E=u+U*f}else{let U=(v-n-r)/n,I=U*Math.PI/2;S=h+e*Math.sin(I),A=e*Math.cos(I),w=e*Math.sin(I),E=u+f+U*u}let y=Math.max(0,Math.min(1,E/d)),b=0;v===0?b=.5/s:v===_&&(b=-.5/s);for(let U=0;U<=s;U++){let I=U/s,O=I*Math.PI*2,H=Math.sin(O),J=Math.cos(O);m.x=-A*J,m.y=S,m.z=A*H,o.push(m.x,m.y,m.z),p.set(-A*J,w,A*H),p.normalize(),l.push(p.x,p.y,p.z),c.push(I+b,y)}if(v>0){let U=(v-1)*x;for(let I=0;I<s;I++){let O=U+I,H=U+I+1,J=v*x+I,N=v*x+I+1;a.push(O,H,J),a.push(H,N,J)}}}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ut=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],_=0,x=[],p=n/2,m=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function v(){let S=new B,A=new B,w=0,y=(t-e)/n;for(let b=0;b<=r;b++){let U=[],I=b/r,O=I*(t-e)+e;for(let H=0;H<=s;H++){let J=H/s,N=J*l+o,k=Math.sin(N),te=Math.cos(N);A.x=O*k,A.y=-I*n+p,A.z=O*te,u.push(A.x,A.y,A.z),S.set(k,y,te).normalize(),f.push(S.x,S.y,S.z),d.push(J,1-I),U.push(_++)}x.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){let I=x[U][b],O=x[U+1][b],H=x[U+1][b+1],J=x[U][b+1];(e>0||U!==0)&&(h.push(I,O,J),w+=3),(t>0||U!==r-1)&&(h.push(O,H,J),w+=3)}c.addGroup(m,w,0),m+=w}function E(S){let A=_,w=new be,y=new B,b=0,U=S===!0?e:t,I=S===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,p*I,0),f.push(0,I,0),d.push(.5,.5),_++;let O=_;for(let H=0;H<=s;H++){let N=H/s*l+o,k=Math.cos(N),te=Math.sin(N);y.x=U*te,y.y=p*I,y.z=U*k,u.push(y.x,y.y,y.z),f.push(0,I,0),w.x=k*.5+.5,w.y=te*.5*I+.5,d.push(w.x,w.y),_++}for(let H=0;H<s;H++){let J=A+H,N=O+H;S===!0?h.push(N,N+1,J):h.push(N+1,N,J),b+=3}c.addGroup(m,b,S===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},na=class i extends Ut{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ia=class i extends vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new B,S=new B,A=new B;for(let w=0;w<t.length;w+=3)d(t[w+0],E),d(t[w+1],S),d(t[w+2],A),l(E,S,A,v)}function l(v,E,S,A){let w=A+1,y=[];for(let b=0;b<=w;b++){y[b]=[];let U=v.clone().lerp(S,b/w),I=E.clone().lerp(S,b/w),O=w-b;for(let H=0;H<=O;H++)H===0&&b===w?y[b][H]=U:y[b][H]=U.clone().lerp(I,H/O)}for(let b=0;b<w;b++)for(let U=0;U<2*(w-b)-1;U++){let I=Math.floor(U/2);U%2===0?(f(y[b][I+1]),f(y[b+1][I]),f(y[b][I])):(f(y[b][I+1]),f(y[b+1][I+1]),f(y[b+1][I]))}}function c(v){let E=new B;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(v),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){let v=new B;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let S=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(S,1-A)}_(),u()}function u(){for(let v=0;v<a.length;v+=6){let E=a[v+0],S=a[v+2],A=a[v+4],w=Math.max(E,S,A),y=Math.min(E,S,A);w>.9&&y<.1&&(E<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,E){let S=v*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function _(){let v=new B,E=new B,S=new B,A=new B,w=new be,y=new be,b=new be;for(let U=0,I=0;U<r.length;U+=9,I+=6){v.set(r[U+0],r[U+1],r[U+2]),E.set(r[U+3],r[U+4],r[U+5]),S.set(r[U+6],r[U+7],r[U+8]),w.set(a[I+0],a[I+1]),y.set(a[I+2],a[I+3]),b.set(a[I+4],a[I+5]),A.copy(v).add(E).add(S).divideScalar(3);let O=p(A);x(w,I+0,v,O),x(y,I+2,E,O),x(b,I+4,S,O)}}function x(v,E,S,A){A<0&&v.x===1&&(a[E]=v.x-1),S.x===0&&S.z===0&&(a[E]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new ot;for(let d=0;d<=e;d++){let _=d/e;s[d]=this.getTangentAt(_,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},js=class extends In{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zo=class extends js{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Iu=new B,Lu=new B,Lc=new wh,Dc=new wh,Nc=new wh,li=class extends In{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Lu.subVectors(s[0],s[1]).add(s[0]),c=Lu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Iu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),_<1e-4&&(_=x),p<1e-4&&(p=x),Lc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,x,p),Dc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,x,p),Nc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,x,p)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Dc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Nc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Lc.calc(l),Dc.calc(l),Nc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Du(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Cp(i,e){let t=1-i;return t*t*e}function Pp(i,e){return 2*(1-i)*i*e}function Ip(i,e){return i*i*e}function zr(i,e,t,n){return Cp(i,e)+Pp(i,t)+Ip(i,n)}function Lp(i,e){let t=1-i;return t*t*t*e}function Dp(i,e){let t=1-i;return 3*t*t*i*e}function Np(i,e){return 3*(1-i)*i*i*e}function Up(i,e){return i*i*i*e}function Hr(i,e,t,n,s){return Lp(i,e)+Dp(i,t)+Np(i,n)+Up(i,s)}var sa=class extends In{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(e,s.x,r.x,a.x,o.x),Hr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qs=class extends In{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(e,s.x,r.x,a.x,o.x),Hr(e,s.y,r.y,a.y,o.y),Hr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ra=class extends In{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends In{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends In{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends In{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y),zr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Du(o,l.x,c.x,h.x,u.x),Du(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},ko=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:li,CubicBezierCurve:sa,CubicBezierCurve3:Qs,EllipseCurve:js,LineCurve:ra,LineCurve3:Ho,QuadraticBezierCurve:aa,QuadraticBezierCurve3:oa,SplineCurve:la}),Go=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ko[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},as=class extends Go{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ra(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new aa(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new sa(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new la(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new js(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xt=class extends as{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new as().fromJSON(s))}return this}};function Fp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ff(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=kp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=i[f],_=i[f+1];d<o&&(o=d),_<l&&(l=_),d>h&&(h=d),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ca(r,a,t,o,l,c,0),a}function Ff(i,e,t,n,s){let r;if(s===jp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Nu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Nu(a/n|0,i[a],i[a+1],r);return r&&er(r,r.next)&&(ua(r),r=r.next),r}function os(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(er(t,t.next)||Nt(t.prev,t,t.next)===0)){if(ua(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ca(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Xp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Bp(i,n,s,r):Op(i)){e.push(l.i,i.i,c.i),ua(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zp(os(i),e),ca(i,e,t,n,s,r,2)):a===2&&Hp(i,e,t,n,s,r):ca(os(i),e,t,n,s,r,1);break}}}function Op(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=d&&Ur(s,o,r,l,a,c,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Bp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Nt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),_=Math.min(h,u,f),x=Math.max(o,l,c),p=Math.max(h,u,f),m=Gc(d,_,e,t,n),v=Gc(x,p,e,t,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=m&&S&&S.z<=v;){if(E.x>=d&&E.x<=x&&E.y>=_&&E.y<=p&&E!==s&&E!==a&&Ur(o,h,l,u,c,f,E.x,E.y)&&Nt(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=d&&S.x<=x&&S.y>=_&&S.y<=p&&S!==s&&S!==a&&Ur(o,h,l,u,c,f,S.x,S.y)&&Nt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=m;){if(E.x>=d&&E.x<=x&&E.y>=_&&E.y<=p&&E!==s&&E!==a&&Ur(o,h,l,u,c,f,E.x,E.y)&&Nt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=_&&S.y<=p&&S!==s&&S!==a&&Ur(o,h,l,u,c,f,S.x,S.y)&&Nt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function zp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!er(n,s)&&Bf(n,t,t.next,s)&&ha(n,s)&&ha(s,n)&&(e.push(n.i,t.i,s.i),ua(t),ua(t.next),t=i=s),t=t.next}while(t!==i);return os(t)}function Hp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jp(a,o)){let l=zf(a,o);a=os(a,a.next),l=os(l,l.next),ca(a,e,t,n,s,r,0),ca(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function kp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ff(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zp(c))}s.sort(Gp);for(let r=0;r<s.length;r++)t=Vp(s[r],t);return t}function Gp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Vp(i,e){let t=Wp(i,e);if(!t)return e;let n=zf(t,i);return os(n,n.next),os(t,t.next)}function Wp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(er(i,t))return t;do{if(er(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Of(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ha(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&qp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function qp(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Xp(i,e,t,n){let s=i;do s.z===0&&(s.z=Gc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yp(s)}function Yp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Gc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Of(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ur(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Of(i,e,t,n,s,r,a,o)}function Jp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$p(i,e)&&(ha(i,e)&&ha(e,i)&&Kp(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||er(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function er(i,e){return i.x===e.x&&i.y===e.y}function Bf(i,e,t,n){let s=vo(Nt(i,e,t)),r=vo(Nt(i,e,n)),a=vo(Nt(t,n,i)),o=vo(Nt(t,n,e));return!!(s!==r&&a!==o||s===0&&yo(i,t,e)||r===0&&yo(i,n,e)||a===0&&yo(t,i,n)||o===0&&yo(t,e,n))}function yo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vo(i){return i>0?1:i<0?-1:0}function $p(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ha(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function Kp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zf(i,e){let t=Vc(i.i,i.x,i.y),n=Vc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nu(i,e,t,n){let s=Vc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Wc=class{static triangulate(e,t,n=2){return Fp(e,t,n)}},Qn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Uu(e),Fu(n,e);let a=e.length;t.forEach(Uu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Fu(n,t[l]);let o=Wc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Uu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var sn=class i extends vt{constructor(e=new Xt([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Qp,E,S=!1,A,w,y,b;if(m){E=m.getSpacedPoints(h),S=!0,f=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,ie),w=new B,y=new B,b=new B}f||(p=0,d=0,_=0,x=0);let U=o.extractPoints(c),I=U.shape,O=U.holes;if(!Qn.isClockWise(I)){I=I.reverse();for(let ie=0,ye=O.length;ie<ye;ie++){let fe=O[ie];Qn.isClockWise(fe)&&(O[ie]=fe.reverse())}}function J(ie){let fe=10000000000000001e-36,X=ie[0];for(let _e=1;_e<=ie.length;_e++){let Le=_e%ie.length,Te=ie[Le],xe=Te.x-X.x,He=Te.y-X.y,ze=xe*xe+He*He,z=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(X.x),Math.abs(X.y)),ke=fe*z*z;if(ze<=ke){ie.splice(Le,1),_e--;continue}X=Te}}J(I),O.forEach(J);let N=O.length,k=I;for(let ie=0;ie<N;ie++){let ye=O[ie];I=I.concat(ye)}function te(ie,ye,fe){return ye||it("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ye,fe)}let $=I.length;function le(ie,ye,fe){let X,_e,Le,Te=ie.x-ye.x,xe=ie.y-ye.y,He=fe.x-ie.x,ze=fe.y-ie.y,z=Te*Te+xe*xe,ke=Te*ze-xe*He;if(Math.abs(ke)>Number.EPSILON){let Ye=Math.sqrt(z),Ze=Math.sqrt(He*He+ze*ze),Se=ye.x-xe/Ye,q=ye.y+Te/Ye,G=fe.x-ze/Ze,Y=fe.y+He/Ze,M=((G-Se)*ze-(Y-q)*He)/(Te*ze-xe*He);X=Se+Te*M-ie.x,_e=q+xe*M-ie.y;let g=X*X+_e*_e;if(g<=2)return new be(X,_e);Le=Math.sqrt(g/2)}else{let Ye=!1;Te>Number.EPSILON?He>Number.EPSILON&&(Ye=!0):Te<-Number.EPSILON?He<-Number.EPSILON&&(Ye=!0):Math.sign(xe)===Math.sign(ze)&&(Ye=!0),Ye?(X=-xe,_e=Te,Le=Math.sqrt(z)):(X=Te,_e=xe,Le=Math.sqrt(z/2))}return new be(X/Le,_e/Le)}let re=[];for(let ie=0,ye=k.length,fe=ye-1,X=ie+1;ie<ye;ie++,fe++,X++)fe===ye&&(fe=0),X===ye&&(X=0),re[ie]=le(k[ie],k[fe],k[X]);let he=[],j,Ie=re.concat();for(let ie=0,ye=N;ie<ye;ie++){let fe=O[ie];j=[];for(let X=0,_e=fe.length,Le=_e-1,Te=X+1;X<_e;X++,Le++,Te++)Le===_e&&(Le=0),Te===_e&&(Te=0),j[X]=le(fe[X],fe[Le],fe[Te]);he.push(j),Ie=Ie.concat(j)}let Ne;if(p===0)Ne=Qn.triangulateShape(k,O);else{let ie=[],ye=[];for(let fe=0;fe<p;fe++){let X=fe/p,_e=d*Math.cos(X*Math.PI/2),Le=_*Math.sin(X*Math.PI/2)+x;for(let Te=0,xe=k.length;Te<xe;Te++){let He=te(k[Te],re[Te],Le);ve(He.x,He.y,-_e),X===0&&ie.push(He)}for(let Te=0,xe=N;Te<xe;Te++){let He=O[Te];j=he[Te];let ze=[];for(let z=0,ke=He.length;z<ke;z++){let Ye=te(He[z],j[z],Le);ve(Ye.x,Ye.y,-_e),X===0&&ze.push(Ye)}X===0&&ye.push(ze)}}Ne=Qn.triangulateShape(ie,ye)}let ne=Ne.length,de=_+x;for(let ie=0;ie<$;ie++){let ye=f?te(I[ie],Ie[ie],de):I[ie];S?(y.copy(A.normals[0]).multiplyScalar(ye.x),w.copy(A.binormals[0]).multiplyScalar(ye.y),b.copy(E[0]).add(y).add(w),ve(b.x,b.y,b.z)):ve(ye.x,ye.y,0)}for(let ie=1;ie<=h;ie++)for(let ye=0;ye<$;ye++){let fe=f?te(I[ye],Ie[ye],de):I[ye];S?(y.copy(A.normals[ie]).multiplyScalar(fe.x),w.copy(A.binormals[ie]).multiplyScalar(fe.y),b.copy(E[ie]).add(y).add(w),ve(b.x,b.y,b.z)):ve(fe.x,fe.y,u/h*ie)}for(let ie=p-1;ie>=0;ie--){let ye=ie/p,fe=d*Math.cos(ye*Math.PI/2),X=_*Math.sin(ye*Math.PI/2)+x;for(let _e=0,Le=k.length;_e<Le;_e++){let Te=te(k[_e],re[_e],X);ve(Te.x,Te.y,u+fe)}for(let _e=0,Le=O.length;_e<Le;_e++){let Te=O[_e];j=he[_e];for(let xe=0,He=Te.length;xe<He;xe++){let ze=te(Te[xe],j[xe],X);S?ve(ze.x,ze.y+E[h-1].y,E[h-1].x+fe):ve(ze.x,ze.y,u+fe)}}}Ee(),we();function Ee(){let ie=s.length/3;if(f){let ye=0,fe=$*ye;for(let X=0;X<ne;X++){let _e=Ne[X];et(_e[2]+fe,_e[1]+fe,_e[0]+fe)}ye=h+p*2,fe=$*ye;for(let X=0;X<ne;X++){let _e=Ne[X];et(_e[0]+fe,_e[1]+fe,_e[2]+fe)}}else{for(let ye=0;ye<ne;ye++){let fe=Ne[ye];et(fe[2],fe[1],fe[0])}for(let ye=0;ye<ne;ye++){let fe=Ne[ye];et(fe[0]+$*h,fe[1]+$*h,fe[2]+$*h)}}n.addGroup(ie,s.length/3-ie,0)}function we(){let ie=s.length/3,ye=0;Me(k,ye),ye+=k.length;for(let fe=0,X=O.length;fe<X;fe++){let _e=O[fe];Me(_e,ye),ye+=_e.length}n.addGroup(ie,s.length/3-ie,1)}function Me(ie,ye){let fe=ie.length;for(;--fe>=0;){let X=fe,_e=fe-1;_e<0&&(_e=ie.length-1);for(let Le=0,Te=h+p*2;Le<Te;Le++){let xe=$*Le,He=$*(Le+1),ze=ye+X+xe,z=ye+_e+xe,ke=ye+_e+He,Ye=ye+X+He;Pe(ze,z,ke,Ye)}}}function ve(ie,ye,fe){l.push(ie),l.push(ye),l.push(fe)}function et(ie,ye,fe){Ce(ie),Ce(ye),Ce(fe);let X=s.length/3,_e=v.generateTopUV(n,s,X-3,X-2,X-1);De(_e[0]),De(_e[1]),De(_e[2])}function Pe(ie,ye,fe,X){Ce(ie),Ce(ye),Ce(X),Ce(ye),Ce(fe),Ce(X);let _e=s.length/3,Le=v.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);De(Le[0]),De(Le[1]),De(Le[3]),De(Le[1]),De(Le[2]),De(Le[3])}function Ce(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function De(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return e0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ko[s.type]().fromJSON(s)),new i(n,e.options)}},Qp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],_=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-u),new be(f,1-_),new be(x,1-m)]:[new be(o,1-l),new be(h,1-u),new be(d,1-_),new be(p,1-m)]}};function e0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fa=class i extends ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ls=class i extends vt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new B,f=new be,d=new B,_=new B,x=new B,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(_)}for(let v=0;v<=t;v++){let E=n+v*h*s,S=Math.sin(E),A=Math.cos(E);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*S,u.y=e[w].y,u.z=e[w].x*A,a.push(u.x,u.y,u.z),f.x=v/t,f.y=w/(e.length-1),o.push(f.x,f.y);let y=l[3*w+0]*S,b=l[3*w+1],U=l[3*w+0]*A;c.push(y,b,U)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let S=E+v*e.length,A=S,w=S+e.length,y=S+e.length+1,b=S+1;r.push(A,w,b),r.push(y,b,w)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},da=class i extends ia{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},pn=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],_=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*f-a;for(let E=0;E<c;E++){let S=E*u-r;_.push(S,-v,0),x.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let E=v+c*m,S=v+c*(m+1),A=v+1+c*(m+1),w=v+1+c*m;d.push(E,S,w),d.push(S,A,w)}this.setIndex(d),this.setAttribute("position",new st(_,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var pa=class i extends vt{constructor(e=new Xt([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(r,3)),this.setAttribute("uv",new st(a,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,_=f.holes;Qn.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=_.length;p<m;p++){let v=_[p];Qn.isClockWise(v)===!0&&(_[p]=v.reverse())}let x=Qn.triangulateShape(d,_);for(let p=0,m=_.length;p<m;p++){let v=_[p];d=d.concat(v)}for(let p=0,m=d.length;p<m;p++){let v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){let v=x[p],E=v[0]+u,S=v[1]+u,A=v[2]+u;n.push(E,S,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return t0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function t0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Rt=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,f=new B,d=[],_=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],E=m/n,S=a+E*o,A=e*Math.cos(S),w=Math.sqrt(e*e-A*A),y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let U=b/t,I=s+U*r;u.x=-w*Math.cos(I),u.y=A,u.z=w*Math.sin(I),_.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(U+y,1-E),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let E=h[m][v+1],S=h[m][v],A=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&d.push(E,S,w),(m!==n-1||l<Math.PI)&&d.push(S,A,w)}this.setIndex(d),this.setAttribute("position",new st(_,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vn=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new B,d=new B,_=new B;for(let x=0;x<=n;x++){let p=a+x/n*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),_.subVectors(d,f).normalize(),h.push(_.x,_.y,_.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,E=(s+1)*(x-1)+p,S=(s+1)*x+p;l.push(m,v,S),l.push(v,E,S)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var cs=class i extends vt{constructor(e=new oa(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new be,h=new B,u=[],f=[],d=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function x(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),v(),m()}function p(E){h=e.getPointAt(E/t,h);let S=a.normals[E],A=a.binormals[E];for(let w=0;w<=s;w++){let y=w/s*Math.PI*2,b=Math.sin(y),U=-Math.cos(y);l.x=U*S.x+b*A.x,l.y=U*S.y+b*A.y,l.z=U*S.z+b*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=t;E++)for(let S=1;S<=s;S++){let A=(s+1)*(E-1)+(S-1),w=(s+1)*E+(S-1),y=(s+1)*E+S,b=(s+1)*(E-1)+S;_.push(A,w,b),_.push(w,y,b)}}function v(){for(let E=0;E<=t;E++)for(let S=0;S<=s;S++)c.x=E/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ma=class extends kn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new We(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function _s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ou(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ou(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=_s(i[t]);for(let s in n)e[s]=n[s]}return e}function Ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function n0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Hf={clone:_s,merge:mn},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=n0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vo=class extends Gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},It=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pt=class extends It{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ga=class extends kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=el,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wo=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qo=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ki(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function r0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bu(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function a0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends Wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zc:r=e,o=2*t-n;break;case Hc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zc:a=e,l=2*n-t;break;case Hc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),x=_*_,p=x*_,m=-f*p+2*f*x-f*_,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*_+1,E=(-1-d)*p+(1.5+d)*x+.5*_,S=d*p-d*x;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+v*a[c+A]+E*a[l+A]+S*a[u+A];return r}},Yo=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Zo=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jo=class extends Wi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-t)/(s-t),x=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*_;return r}let f=o*2,d=e-1;for(let _=0;_!==o;++_){let x=a[c+_],p=a[l+_],m=d*f+_*2,v=u[m],E=u[m+1],S=e*f+_*2,A=h[S],w=h[S+1],y=l0(n,t,v,A,s);r[_]=kf(y,x,E,w,p)}return r}};function kf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function o0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function l0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=kf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=o0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ki(t,this.TimeBufferType),this.values=ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ki(e.times,Array),values:ki(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fr(e.settings)&&(n.settings={inTangents:ki(e.settings.inTangents,Array),outTangents:ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case Do:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break;case Oc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fr(this.settings)&&(zu(this.settings.inTangents,e),zu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fr(this.settings)&&(Hu(this.settings.inTangents,e),Hu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){it("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Xd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let _=0;_!==n;++_){let x=t[u+_];if(x!==t[f+_]||x!==t[d+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Hu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Do;var wi=class extends Sn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=kr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="color";var tr=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};tr.prototype.ValueTypeName="number";var $o=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},qi=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends Sn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=kr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Xi.prototype.ValueTypeName="vector";var xa=class{constructor(e="",t=-1,n=[],s=Mf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(h0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Sn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=r0(l);l=Bu(l,1,h),c=Bu(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new tr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function c0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return tr;case"vector":case"vector2":case"vector3":case"vector4":return Xi;case"color":return _a;case"quaternion":return qi;case"bool":case"boolean":return wi;case"string":return Ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function h0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=c0(i.type);if(i.times===void 0){let n=[],s=[];a0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Fr(i.settings)&&(t.settings={inTangents:ki(i.settings.inTangents,Float32Array),outTangents:ki(i.settings.outTangents,Float32Array)}),t}var qc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ku(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ku(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ku(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ko=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],_=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gf=new Ko,hs=class{constructor(e){this.manager=e!==void 0?e:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hs.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi={},Xc=class extends Error{constructor(e,t){super(e),this.response=t}},ya=class extends hs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=qc.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:s});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&tt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=yi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,_=d!==0,x=0,p=new ReadableStream({start(m){v();function v(){u.read().then(({done:E,value:S})=>{if(E)m.close();else{x+=S.byteLength;let A=new ProgressEvent("progress",{lengthComputable:_,loaded:x,total:d});for(let w=0,y=h.length;w<y;w++){let b=h[w];b.onProgress&&b.onProgress(A)}m.enqueue(S),v()}},E=>{m.error(E)})}}});return new Response(p)}else throw new Xc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(_=>d.decode(_))}}}).then(c=>{qc.add(`file:${e}`,c);let h=yi[e];delete yi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=yi[e];if(h===void 0)throw this.manager.itemError(e),c;delete yi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nr=class extends _t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rn=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Uc=new ot,Gu=new B,Vu=new B,va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Uc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Vs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mo=new B,So=new nn,ri=new B,Ma=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mo,So,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Mo,So,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hi=new B,Wu=new be,qu=new be,Et=class extends Ma{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,qu),t.subVectors(qu,Wu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yc=class extends va{constructor(){super(new Et(90,1,.5,500)),this.isPointLightShadow=!0}},Ai=class extends nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sa=class extends Ma{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zc=class extends va{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lt=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Bs=-90,zs=1,ir=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Et(Bs,zs,e,t);s.layers=this.layers,this.add(s);let r=new Et(Bs,zs,e,t);r.layers=this.layers,this.add(r);let a=new Et(Bs,zs,e,t);a.layers=this.layers,this.add(a);let o=new Et(Bs,zs,e,t);o.layers=this.layers,this.add(o);let l=new Et(Bs,zs,e,t);l.layers=this.layers,this.add(l);let c=new Et(Bs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},jo=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ah="\\[\\]\\.:\\/",u0=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",f0="[^"+Ah.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",Rh),p0=/(WCOD+)?/.source.replace("WCOD",f0),m0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),g0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),_0=new RegExp("^"+d0+p0+m0+g0+"$"),x0=["material","materials","bones","map"],Jc=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(e){let t=_0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Jc;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lv=new Float32Array(1);var Xu=new ot,us=class{constructor(e,t,n=0,s=1/0){this.ray=new rs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xu),this}intersectObject(e,t=!0,n=[]){return $c(e,this,n,t),n.sort(Yu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)$c(e[s],this,n,t);return n.sort(Yu),n}};function Yu(i,e){return i.distance-e.distance}function $c(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)$c(r[a],e,t,!0)}}var Kc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},Zu=new be,Qo=class{constructor(e=new be(1/0,1/0),t=new be(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zu).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Ea=class{constructor(){this.type="ShapePath",this.color=new We,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new as,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,u=c.length;for(let f=0,d=u-1;f<u;d=f++){let _=c[f],x=c[d];_.y>l.y!=x.y>l.y&&l.x<(x.x-_.x)*(l.y-_.y)/(x.y-_.y)+_.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new be);if(e(h,l))return h;let u=h.y,f=[],d=l.length;for(let _=0;_<d;_++){let x=l[_],p=l[(_+1)%d];if(x.y>u!=p.y>u){let m=x.x+(u-x.y)*(p.x-x.x)/(p.y-x.y);f.push(m)}}return f.length>1&&(f.sort((_,x)=>_-x),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(tt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Qn.area(c);if(h===0)continue;let u=new Qo;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Xt;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new as;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function Ch(i,e,t,n){let s=y0(n);switch(t){case ph:return i*e;case ol:return i*e/s.components*s.byteLength;case ll:return i*e/s.components*s.byteLength;case Zi:return i*e*2/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case mh:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case hl:return i*e*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:case pl:return Math.max(i,16)*Math.max(e,8)/4;case ul:case dl:return Math.max(i,8)*Math.max(e,8)/2;case ml:case gl:case xl:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:case Pa:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ul:case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ia:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y0(i){switch(i){case En:case hh:return{byteLength:1,components:1};case or:case uh:case ni:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case ti:case sl:case Ln:return{byteLength:4,components:1};case fh:case dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function hd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function M0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<u.length;d++){let _=u[f],x=u[d];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,_=u.length;d<_;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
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
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,F0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,ym=`uniform sampler2D dfgLUT;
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
}`,vm=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform float backgroundBlurriness;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,Rg=`#if DEPTH_PACKING == 3200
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
}`,Cg=`#define DISTANCE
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
}`,Pg=`#define DISTANCE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,zg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,kg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Vg=`#define PHONG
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
}`,Wg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,jg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:S0,alphahash_pars_fragment:E0,alphamap_fragment:b0,alphamap_pars_fragment:w0,alphatest_fragment:T0,alphatest_pars_fragment:A0,aomap_fragment:R0,aomap_pars_fragment:C0,batching_pars_vertex:P0,batching_vertex:I0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:N0,iridescence_fragment:U0,bumpmap_pars_fragment:F0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:H0,color_fragment:k0,color_pars_fragment:G0,color_pars_vertex:V0,color_vertex:W0,common:q0,defaultnormal_vertex:X0,displacementmap_pars_vertex:Y0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:$0,colorspace_fragment:K0,colorspace_pars_fragment:j0,envmap_fragment:Q0,envmap_common_pars_fragment:em,envmap_pars_fragment:tm,envmap_pars_vertex:nm,envmap_physical_pars_fragment:dm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:am,fog_pars_fragment:om,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:fm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:_m,lights_physical_fragment:xm,lights_physical_pars_fragment:ym,lights_fragment_begin:vm,lights_fragment_maps:Mm,lights_fragment_end:Sm,lightprobes_pars_fragment:Em,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Am,map_fragment:Rm,map_pars_fragment:Cm,map_particle_fragment:Pm,map_particle_pars_fragment:Im,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Nm,morphcolor_vertex:Um,morphnormal_vertex:Fm,morphtarget_pars_vertex:Om,morphtarget_vertex:Bm,normal_fragment_begin:zm,normal_fragment_maps:Hm,normal_pars_fragment:km,normal_pars_vertex:Gm,normal_vertex:Vm,normalmap_pars_fragment:Wm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:Zm,opaque_fragment:Jm,packing:$m,premultiplied_alpha_fragment:Km,project_vertex:jm,dithering_fragment:Qm,dithering_pars_fragment:eg,roughnessmap_fragment:tg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:ag,skinbase_vertex:og,skinning_pars_vertex:lg,skinning_vertex:cg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:fg,tonemapping_fragment:dg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:_g,uv_pars_vertex:xg,uv_vertex:yg,worldpos_vertex:vg,background_vert:Mg,background_frag:Sg,backgroundCube_vert:Eg,backgroundCube_frag:bg,cube_vert:wg,cube_frag:Tg,depth_vert:Ag,depth_frag:Rg,distance_vert:Cg,distance_frag:Pg,equirect_vert:Ig,equirect_frag:Lg,linedashed_vert:Dg,linedashed_frag:Ng,meshbasic_vert:Ug,meshbasic_frag:Fg,meshlambert_vert:Og,meshlambert_frag:Bg,meshmatcap_vert:zg,meshmatcap_frag:Hg,meshnormal_vert:kg,meshnormal_frag:Gg,meshphong_vert:Vg,meshphong_frag:Wg,meshphysical_vert:qg,meshphysical_frag:Xg,meshtoon_vert:Yg,meshtoon_frag:Zg,points_vert:Jg,points_frag:$g,shadow_vert:Kg,shadow_frag:jg,sprite_vert:Qg,sprite_frag:e_},Ve={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ui={basic:{uniforms:mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:mn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:mn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new We(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:mn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:mn([Ve.points,Ve.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:mn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:mn([Ve.common,Ve.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:mn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:mn([Ve.sprite,Ve.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:mn([Ve.common,Ve.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:mn([Ve.lights,Ve.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ui.physical={uniforms:mn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Gl={r:0,b:0,g:0},t_=new ot,ud=new rt;ud.set(-1,0,0,0,1,0,0,0,1);function n_(i,e,t,n,s,r){let a=new We(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let S=v.backgroundBlurriness>0;E=e.get(E,S)}return E}function _(v){let E=!1,S=d(v);S===null?p(a,o):S&&S.isColor&&(p(S,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,E){let S=d(E);S&&S.isCubeTexture?(c===void 0&&(c=new Ge(new dn(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:_s(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=dt.getTransfer(S.colorSpace)!==Mt,(h!==S||u!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ge(new pn(2,2),new Gn({name:"BackgroundMaterial",uniforms:_s(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=dt.getTransfer(S.colorSpace)!==Mt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,E){v.getRGB(Gl,Th(i)),t.buffers.color.setClear(Gl.r,Gl.g,Gl.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:_,addToRenderList:x,dispose:m}}function i_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(O,H,J,N,k){let te=!1,$=u(O,N,J,H);r!==$&&(r=$,c(r.object)),te=d(O,N,J,k),te&&_(O,N,J,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,S(O,H,J,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,H,J,N){let k=N.wireframe===!0,te=n[H.id];te===void 0&&(te={},n[H.id]=te);let $=O.isInstancedMesh===!0?O.id:0,le=te[$];le===void 0&&(le={},te[$]=le);let re=le[J.id];re===void 0&&(re={},le[J.id]=re);let he=re[k];return he===void 0&&(he=f(l()),re[k]=he),he}function f(O){let H=[],J=[],N=[];for(let k=0;k<t;k++)H[k]=0,J[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:J,attributeDivisors:N,object:O,attributes:{},index:null}}function d(O,H,J,N){let k=r.attributes,te=H.attributes,$=0,le=J.getAttributes();for(let re in le)if(le[re].location>=0){let j=k[re],Ie=te[re];if(Ie===void 0&&(re==="instanceMatrix"&&O.instanceMatrix&&(Ie=O.instanceMatrix),re==="instanceColor"&&O.instanceColor&&(Ie=O.instanceColor)),j===void 0||j.attribute!==Ie||Ie&&j.data!==Ie.data)return!0;$++}return r.attributesNum!==$||r.index!==N}function _(O,H,J,N){let k={},te=H.attributes,$=0,le=J.getAttributes();for(let re in le)if(le[re].location>=0){let j=te[re];j===void 0&&(re==="instanceMatrix"&&O.instanceMatrix&&(j=O.instanceMatrix),re==="instanceColor"&&O.instanceColor&&(j=O.instanceColor));let Ie={};Ie.attribute=j,j&&j.data&&(Ie.data=j.data),k[re]=Ie,$++}r.attributes=k,r.attributesNum=$,r.index=N}function x(){let O=r.newAttributes;for(let H=0,J=O.length;H<J;H++)O[H]=0}function p(O){m(O,0)}function m(O,H){let J=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;J[O]=1,N[O]===0&&(i.enableVertexAttribArray(O),N[O]=1),k[O]!==H&&(i.vertexAttribDivisor(O,H),k[O]=H)}function v(){let O=r.newAttributes,H=r.enabledAttributes;for(let J=0,N=H.length;J<N;J++)H[J]!==O[J]&&(i.disableVertexAttribArray(J),H[J]=0)}function E(O,H,J,N,k,te,$){$===!0?i.vertexAttribIPointer(O,H,J,k,te):i.vertexAttribPointer(O,H,J,N,k,te)}function S(O,H,J,N){x();let k=N.attributes,te=J.getAttributes(),$=H.defaultAttributeValues;for(let le in te){let re=te[le];if(re.location>=0){let he=k[le];if(he===void 0&&(le==="instanceMatrix"&&O.instanceMatrix&&(he=O.instanceMatrix),le==="instanceColor"&&O.instanceColor&&(he=O.instanceColor)),he!==void 0){let j=he.normalized,Ie=he.itemSize,Ne=e.get(he);if(Ne===void 0)continue;let ne=Ne.buffer,de=Ne.type,Ee=Ne.bytesPerElement,we=de===i.INT||de===i.UNSIGNED_INT||he.gpuType===sl;if(he.isInterleavedBufferAttribute){let Me=he.data,ve=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,et=he.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Pe=0;Pe<re.locationSize;Pe++)m(re.location+Pe,Me.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Pe=0;Pe<re.locationSize;Pe++)p(re.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Pe=0;Pe<re.locationSize;Pe++)E(re.location+Pe,Ie/re.locationSize,de,j,ve*Ee,(et+Ie/re.locationSize*Pe)*Ee,we)}else{if(he.isInstancedBufferAttribute){for(let Me=0;Me<re.locationSize;Me++)m(re.location+Me,he.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Me=0;Me<re.locationSize;Me++)p(re.location+Me);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Me=0;Me<re.locationSize;Me++)E(re.location+Me,Ie/re.locationSize,de,j,Ie*Ee,Ie/re.locationSize*Me*Ee,we)}}else if($!==void 0){let j=$[le];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(re.location,j);break;case 3:i.vertexAttrib3fv(re.location,j);break;case 4:i.vertexAttrib4fv(re.location,j);break;default:i.vertexAttrib1fv(re.location,j)}}}}v()}function A(){U();for(let O in n){let H=n[O];for(let J in H){let N=H[J];for(let k in N){let te=N[k];for(let $ in te)h(te[$].object),delete te[$];delete N[k]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;let H=n[O.id];for(let J in H){let N=H[J];for(let k in N){let te=N[k];for(let $ in te)h(te[$].object),delete te[$];delete N[k]}}delete n[O.id]}function y(O){for(let H in n){let J=n[H];for(let N in J){let k=J[N];if(k[O.id]===void 0)continue;let te=k[O.id];for(let $ in te)h(te[$].object),delete te[$];delete k[O.id]}}}function b(O){for(let H in n){let J=n[H],N=O.isInstancedMesh===!0?O.id:0,k=J[N];if(k!==void 0){for(let te in k){let $=k[te];for(let le in $)h($[le].object),delete $[le];delete k[te]}delete J[N],Object.keys(J).length===0&&delete n[H]}}}function U(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function s_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function r_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Vn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==En&&y!==Ln&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:S,maxSamples:A,samples:w}}function a_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new jn,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let _=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,E=v*4,S=m.clippingState||null;l.value=S,S=h(_,f,E,d);for(let A=0;A!==E;++A)S[A]=t[A];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,_){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,_!==!0||p===null){let m=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,S=d;E!==x;++E,S+=4)a.copy(u[E]).applyMatrix4(v,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Ua=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ds});r.uniforms.tEquirect.value=t;let a=new Ge(s,r),o=t.minFilter;return t.minFilter===Ci&&(t.minFilter=tn),new ir(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Vf=256,o_=3,l_=20,fd=256,dd=16,c_=3,h_=new B,u_=new We,hr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ir(1,10,null),this._boxMesh=new Ge(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=h_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(u_));let p=new ir(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vf,Sh(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===ar?this._setSize(e.image.length===0?Vf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wf(e,!1,!1),n=Math.log2(e)-o_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ms||e.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=f_(),this._integrationMaterial=d_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-c_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(fd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=p_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Wf(i,e,t){return new Ua(i,{minFilter:Ci,generateMipmaps:e,type:ni,colorSpace:Gr,depthBuffer:t})}function Fa(i,e,t){return new Gn({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:an,blending:ds,depthTest:!1,depthWrite:!1})}function f_(){return Fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fd}u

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
	`)}function d_(){return Fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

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
	`)}function p_(){return Fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l_}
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
	`)}function qf(){return Fa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xf(){return Fa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function m_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===tl||d===nl)if(e.has(f)){let _=e.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let x=new Ua(_.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,_=d===tl||d===nl,x=d===ms||d===ar;if(_||x){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new hr(i)),p=_?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return _&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new hr(i)),p=_?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===tl?f.mapping=ms:d===nl&&(f.mapping=ar),f}function l(f){let d=0,_=6;for(let x=0;x<_;x++)f[x]!==void 0&&d++;return d===_}function c(f){let d=f.target;d.removeEventListener("dispose",c);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function g_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&is("WebGLRenderer: "+n+" extension not supported."),s}}}function __(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let x=r.get(_);x&&(e.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(_){let x=_.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function u(_){let x=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.array.length:p.array.length/3-1,E=p.count>=65535?Yr:ss,S=new E(Math.ceil(v/3)*6,1),A=S.array;if(x!==null){let y=x.array;m=x.version;for(let b=0,U=0;b<v;b+=3){let I=y[b+0],O=y[b+1],H=y[b+2];A[U++]=I,A[U++]=O,A[U++]=O,A[U++]=H,A[U++]=H,A[U++]=I}}else{m=p.version;for(let y=0,b=0;y<v;y+=3){let U=y+0,I=y+1,O=y+2;A[b++]=U,A[b++]=I,A[b++]=I,A[b++]=O,A[b++]=O,A[b++]=U}}S.version=m;let w=r.get(_);w&&e.remove(w),r.set(_,S)}function f(_){let x=r.get(_);if(x){let p=_.index;p!==null&&x.version<p.version&&u(_)}else u(_);return r.get(_)}function d(){for(let _ in s){let x=s[_].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function x_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function y_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function v_(i,e,t){let n=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let U=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;d===!0&&(E=1),_===!0&&(E=2),x===!0&&(E=3);let S=o.attributes.position.count*E,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*A*4*u),y=new Xr(w,S,A,u);y.type=Ln,y.needsUpdate=!0;let b=E*4;for(let I=0;I<u;I++){let O=p[I],H=m[I],J=v[I],N=S*A*4*I;for(let k=0;k<O.count;k++){let te=k*b;d===!0&&(s.fromBufferAttribute(O,k),w[N+te+0]=s.x,w[N+te+1]=s.y,w[N+te+2]=s.z,w[N+te+3]=0),_===!0&&(s.fromBufferAttribute(H,k),w[N+te+4]=s.x,w[N+te+5]=s.y,w[N+te+6]=s.z,w[N+te+7]=0),x===!0&&(s.fromBufferAttribute(J,k),w[N+te+8]=s.x,w[N+te+9]=s.y,w[N+te+10]=s.z,w[N+te+11]=J.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new be(S,A)},n.set(o,f),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function M_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var S_={[ih]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[ah]:"ACES_FILMIC_TONE_MAPPING",[lh]:"AGX_TONE_MAPPING",[ba]:"NEUTRAL_TONE_MAPPING",[oh]:"CUSTOM_TONE_MAPPING"};function E_(i,e,t,n,s,r){let a=new Cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new vt;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));let u=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ge(h,u),d=new Sa(-1,1,1,-1,0,1),_=null,x=null,p=!1,m,v=null,E=[],S=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),l!==null&&l.setSize(A,w);for(let y=0;y<E.length;y++){let b=E[y];b.setSize&&b.setSize(A,w)}},this.setEffects=function(A){E=A,S=E.length>0&&E[0].isRenderPass===!0;let w=a.width,y=a.height;E.length>0&&o===null&&(o=new Cn(w,y,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(w,y,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(U=>U.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new bi(w,y),r===!0&&(c.format=Pi,c.type=gs)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let U=0;U<E.length;U++){let I=E[U];I.setSize&&I.setSize(w,y),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(A,w){if(p||A.toneMapping===ci&&E.length===0)return!1;if(v=w,w!==null){let y=w.width,b=w.height;(a.width!==y||a.height!==b)&&this.setSize(y,b)}return S===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=ci,!0},this.hasRenderPass=function(){return S},this.end=function(A,w){A.toneMapping=m,p=!0;let y=a,b=o;for(let U=0;U<E.length;U++){let I=E[U];I.enabled!==!1&&(I.render(A,b,y,w),I.needsSwap!==!1&&(y=b,b=b===o?l:o))}if(_!==A.outputColorSpace||x!==A.toneMapping){_=A.outputColorSpace,x=A.toneMapping,u.defines={},dt.getTransfer(_)===Mt&&(u.defines.SRGB_TRANSFER="");let U=S_[x];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,A.setRenderTarget(v),A.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var pd=new xn,md=new bi(1,1),gd=new ea(1),_d=new Xr,xd=new Fo,yd=new Qr,Yf=[],Zf=[],Jf=new Float32Array(16),$f=new Float32Array(9),Kf=new Float32Array(4);function ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ql(i,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function b_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function R_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),Zt(t,n)}}function C_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;$f.set(n),i.uniformMatrix3fv(this.addr,!1,$f),Zt(t,n)}}function P_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Jf.set(n),i.uniformMatrix4fv(this.addr,!1,Jf),Zt(t,n)}}function I_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function U_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function Xl(i){return i.version===0&&(i.compareFunction=xh,i.needsUpdate=!0),i}function z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xl(md):r=pd,t.setTexture2D(e||r,s)}function H_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xd,s)}function k_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xl(gd):r=yd,t.setTextureCube(e||r,s)}function G_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_d,s)}function V_(i){switch(i){case 5126:return b_;case 35664:return w_;case 35665:return T_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return F_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return G_}}function W_(i,e){i.uniform1fv(this.addr,e)}function q_(i,e){let t=ur(e,this.size,2);i.uniform2fv(this.addr,t)}function X_(i,e){let t=ur(e,this.size,3);i.uniform3fv(this.addr,t)}function Y_(i,e){let t=ur(e,this.size,4);i.uniform4fv(this.addr,t)}function Z_(i,e){let t=ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function J_(i,e){let t=ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $_(i,e){let t=ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function K_(i,e){i.uniform1iv(this.addr,e)}function j_(i,e){i.uniform2iv(this.addr,e)}function Q_(i,e){i.uniform3iv(this.addr,e)}function ex(i,e){i.uniform4iv(this.addr,e)}function tx(i,e){i.uniform1uiv(this.addr,e)}function nx(i,e){i.uniform2uiv(this.addr,e)}function ix(i,e){i.uniform3uiv(this.addr,e)}function sx(i,e){i.uniform4uiv(this.addr,e)}function rx(i,e,t){let n=this.cache,s=e.length,r=ql(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xl(md):a=pd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ax(i,e,t){let n=this.cache,s=e.length,r=ql(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||xd,r[a])}function ox(i,e,t){let n=this.cache,s=e.length,r=ql(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xl(gd):a=yd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function lx(i,e,t){let n=this.cache,s=e.length,r=ql(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_d,r[a])}function cx(i){switch(i){case 5126:return W_;case 35664:return q_;case 35665:return X_;case 35666:return Y_;case 35674:return Z_;case 35675:return J_;case 35676:return $_;case 5124:case 35670:return K_;case 35667:case 35671:return j_;case 35668:case 35672:return Q_;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}var Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=V_(t.type)}},Dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cx(t.type)}},Nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function jf(i,e){i.seq.push(e),i.map[e.id]=e}function hx(i,e,t){let n=i.name,s=n.length;for(Ph.lastIndex=0;;){let r=Ph.exec(n),a=Ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jf(t,c===void 0?new Lh(o,i,e):new Dh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Nh(o),jf(t,u)),t=u}}}var cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);hx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ux=37297,fx=0;function dx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ed=new rt;function px(i){dt._getMatrix(ed,dt.workingColorSpace,i);let e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function td(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dx(i.getShaderSource(e),o)}else return r}function mx(i,e){let t=px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gx={[ih]:"Linear",[sh]:"Reinhard",[rh]:"Cineon",[ah]:"ACESFilmic",[lh]:"AgX",[ba]:"Neutral",[oh]:"Custom"};function _x(i,e){let t=gx[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vl=new B;function xx(){dt.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),e=Vl.y.toFixed(4),t=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function vx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Na(i){return i!==""}function nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(Sx,Ex)}function Ex(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uh(t)}var bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(bx,wx)}function wx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Tx={[fs]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function Ax(i){return Tx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rx={[ar]:"ENVMAP_MODE_REFRACTION"};function Cx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Px={[el]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function Ix(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Px[i.combine]||"ENVMAP_BLENDING_NONE"}function Lx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ax(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cx(t),u=Ix(t),f=yx(t),d=vx(r),_=s.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Na).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Na).join(`
`),p.length>0&&(p+=`
`)):(x=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),p=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?ct.tonemapping_pars_fragment:"",t.toneMapping!==ci?_x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,mx("linearToOutputTexel",t.outputColorSpace),xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),a=Uh(a),a=nd(a,t),a=id(a,t),o=Uh(o),o=nd(o,t),o=id(o,t),a=sd(a),o=sd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+a,E=m+p+o,S=Qf(s,s.VERTEX_SHADER,v),A=Qf(s,s.FRAGMENT_SHADER,E);s.attachShader(_,S),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(I){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(S)||"",J=s.getShaderInfoLog(A)||"",N=O.trim(),k=H.trim(),te=J.trim(),$=!0,le=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,A);else{let re=td(s,S,"vertex"),he=td(s,A,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+re+`
`+he)}else N!==""?tt("WebGLProgram: Program Info Log:",N):(k===""||te==="")&&(le=!1);le&&(I.diagnostics={runnable:$,programLog:N,vertexShader:{log:k,prefix:x},fragmentShader:{log:te,prefix:p}})}s.deleteShader(S),s.deleteShader(A),y=new cr(s,_),b=Mx(s,_)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,ux)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=A,this}var Dx=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oh(e),t.set(e,n)),n}},Oh=class{constructor(e){this.id=Dx++,this.code=e,this.usedTimes=0}};function Nx(i){return i===Zi||i===Pa||i===Ia}function Ux(i,e,t,n,s,r){let a=new Ys,o=new Fh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,b,U,I,O,H){let J=I.fog,N=O.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,te=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,$=e.get(y.envMap||k,te),le=f[y.type],re=n.precision;y.precision!==null&&(re=n.getMaxPrecision(y.precision),re!==y.precision&&tt("WebGLProgram.getParameters:",y.precision,"not supported, using",re,"instead."));let he=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=he!==void 0?he.length:0,Ie=0;N.morphAttributes.position!==void 0&&(Ie=1),N.morphAttributes.normal!==void 0&&(Ie=2),N.morphAttributes.color!==void 0&&(Ie=3);let Ne,ne,de,Ee;if(le){let Ae=ui[le];Ne=Ae.vertexShader,ne=Ae.fragmentShader}else{Ne=y.vertexShader,ne=y.fragmentShader;let Ae=o.getVertexShaderStage(y),nt=o.getFragmentShaderStage(y);o.update(y,Ae,nt),de=Ae.id,Ee=nt.id}let we=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),ve=O.isInstancedMesh===!0,et=O.isBatchedMesh===!0,Pe=!!y.map,Ce=!!y.matcap,De=!!$,ie=De&&$.isPMREMTexture===!0,ye=!!y.aoMap,fe=!!y.lightMap,X=!!y.bumpMap&&y.wireframe===!1,_e=!!y.normalMap,Le=!!y.displacementMap,Te=!!y.emissiveMap,xe=!!y.metalnessMap,He=!!y.roughnessMap,ze=y.anisotropy>0,z=y.clearcoat>0,ke=y.diffuseRoughness>0,Ye=y.dispersion>0,Ze=y.retroreflectivity>0,Se=y.iridescence>0,q=y.sheen>0,G=y.transmission>0,Y=ze&&!!y.anisotropyMap,M=z&&!!y.clearcoatMap,g=z&&!!y.clearcoatNormalMap,P=z&&!!y.clearcoatRoughnessMap,Q=ke&&!!y.diffuseRoughnessMap,Z=Se&&!!y.iridescenceMap,F=Se&&!!y.iridescenceThicknessMap,C=q&&!!y.sheenColorMap,D=q&&!!y.sheenRoughnessMap,L=!!y.specularMap,ee=!!y.specularColorMap,R=!!y.specularIntensityMap,K=G&&!!y.transmissionMap,se=G&&!!y.thicknessMap,V=!!y.gradientMap,ae=!!y.alphaMap,pe=y.alphaTest>0,oe=!!y.alphaHash,Fe=!!y.extensions,Re=ci;y.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Re=i.toneMapping);let me=ie?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Ue={shaderID:le,shaderType:y.type,shaderName:y.name,vertexShader:Ne,fragmentShader:ne,defines:y.defines,customVertexShaderID:de,customFragmentShaderID:Ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:re,batching:et,batchingColor:et&&O._colorsTexture!==null,instancing:ve,instancingColor:ve&&O.instanceColor!==null,instancingMorph:ve&&O.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Pe,matcap:Ce,envMap:De,envMapMode:De&&$.mapping,envMapPMREM:ie,envMapMaxLod:ie?me.length-1:null,envMapSize:ie?me[0].width:null,aoMap:ye,lightMap:fe,bumpMap:X,normalMap:_e,displacementMap:Le,emissiveMap:Te,normalMapObjectSpace:_e&&y.normalMapType===Ef,normalMapTangentSpace:_e&&y.normalMapType===La,packedNormalMap:_e&&y.normalMapType===La&&Nx(y.normalMap.format),metalnessMap:xe,roughnessMap:He,anisotropy:ze,anisotropyMap:Y,clearcoat:z,clearcoatMap:M,clearcoatNormalMap:g,clearcoatRoughnessMap:P,diffuseRoughness:ke,diffuseRoughnessMap:Q,dispersion:Ye,retroreflection:Ze,iridescence:Se,iridescenceMap:Z,iridescenceThicknessMap:F,sheen:q,sheenColorMap:C,sheenRoughnessMap:D,specularMap:L,specularColorMap:ee,specularIntensityMap:R,transmission:G,transmissionMap:K,thicknessMap:se,gradientMap:V,opaque:y.transparent===!1&&y.blending===rr&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:pe,alphaHash:oe,combine:y.combine,mapUv:Pe&&d(y.map.channel),aoMapUv:ye&&d(y.aoMap.channel),lightMapUv:fe&&d(y.lightMap.channel),bumpMapUv:X&&d(y.bumpMap.channel),normalMapUv:_e&&d(y.normalMap.channel),displacementMapUv:Le&&d(y.displacementMap.channel),emissiveMapUv:Te&&d(y.emissiveMap.channel),metalnessMapUv:xe&&d(y.metalnessMap.channel),roughnessMapUv:He&&d(y.roughnessMap.channel),anisotropyMapUv:Y&&d(y.anisotropyMap.channel),clearcoatMapUv:M&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:g&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:F&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:C&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:D&&d(y.sheenRoughnessMap.channel),specularMapUv:L&&d(y.specularMap.channel),specularColorMapUv:ee&&d(y.specularColorMap.channel),specularIntensityMapUv:R&&d(y.specularIntensityMap.channel),transmissionMapUv:K&&d(y.transmissionMap.channel),thicknessMapUv:se&&d(y.thicknessMap.channel),alphaMapUv:ae&&d(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_e||ze),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(Pe||ae),fog:!!J,useFog:y.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&_e===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Ie,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:H.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:Pe&&y.map.isVideoTexture===!0&&dt.getTransfer(y.map.colorSpace)===Mt,decodeVideoTextureEmissive:Te&&y.emissiveMap.isVideoTexture===!0&&dt.getTransfer(y.emissiveMap.colorSpace)===Mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ft,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Fe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&y.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let U in y.defines)b.push(U),b.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(p(b,y),m(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function p(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function m(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let b=f[y.type],U;if(b){let I=ui[b];U=Hf.clone(I.uniforms)}else U=y.uniforms;return U}function E(y,b){let U=h.get(b);return U!==void 0?++U.usedTimes:(U=new Lx(i,b,y,s),c.push(U),h.set(b,U)),U}function S(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function A(y){o.remove(y)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:w}}function Fx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ox(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ad(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function od(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,x,p,m){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:_,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=_,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=p,v.group=m),e++,v}function l(f,d,_,x,p,m,v){v.reversedDepth===!0&&(p=-p);let E=o(f,d,_,x,p,m);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):t.push(E)}function c(f,d,_,x,p,m){let v=o(f,d,_,x,p,m);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||Ox),n.length>1&&n.sort(d||ad),s.length>1&&s.sort(d||ad)}function u(){for(let f=e,d=i.length;f<d;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Bx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new od,i.set(n,[a])):s>=r.length?(a=new od,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function zx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new We};break;case"SpotLight":t={position:new B,direction:new B,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kx=0;function Gx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vx(i){let e=new zx,t=Hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new ot,a=new ot;function o(c){let h=0,u=0,f=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let d=0,_=0,x=0,p=0,m=0,v=0,E=0,S=0,A=0,w=0,y=0,b=0,U=0,I=0;c.sort(Gx);for(let H=0,J=c.length;H<J;H++){let N=c[H],k=N.color,te=N.intensity,$=N.distance,le=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Zi?le=N.shadow.map.texture:le=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=k.r*te,u+=k.g*te,f+=k.b*te;else if(N.isLightProbe){for(let re=0;re<9;re++)n.probe[re].addScaledVector(N.sh.coefficients[re],te);I++}else if(N.isSunLight){let re=e.get(N);if(re.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let he=N.shadow,j=t.get(N);j.shadowIntensity=he.intensity,j.shadowBias=he.bias,j.shadowNormalBias=he.normalBias,j.shadowRadius=he.radius,j.shadowMapSize.copy(he.mapSize).multiply(he.getFrameExtents()),n.sunShadow[_]=j,n.sunShadowMap[_]=le;let Ie=he.getViewportCount();for(let Ne=0;Ne<Ie;Ne++)n.sunShadowMatrix[x+Ne]=he.getMatrix(Ne),n.sunShadowCascade[x+Ne]=he._cascadeData[Ne];x+=Ie,_++}n.sun[d]=re,d++}else if(N.isDirectionalLight){let re=e.get(N);if(re.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let he=N.shadow,j=t.get(N);j.shadowIntensity=he.intensity,j.shadowBias=he.bias,j.shadowNormalBias=he.normalBias,j.shadowRadius=he.radius,j.shadowMapSize=he.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=le,n.directionalShadowMatrix[p]=N.shadow.matrix,A++}n.directional[p]=re,p++}else if(N.isSpotLight){let re=e.get(N);re.position.setFromMatrixPosition(N.matrixWorld),re.color.copy(k).multiplyScalar(te),re.distance=$,re.coneCos=Math.cos(N.angle),re.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),re.decay=N.decay,n.spot[v]=re;let he=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,he.updateMatrices(N),N.castShadow&&U++),n.spotLightMatrix[v]=he.matrix,N.castShadow){let j=t.get(N);j.shadowIntensity=he.intensity,j.shadowBias=he.bias,j.shadowNormalBias=he.normalBias,j.shadowRadius=he.radius,j.shadowMapSize=he.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=le,y++}v++}else if(N.isRectAreaLight){let re=e.get(N);re.color.copy(k).multiplyScalar(te),re.halfWidth.set(N.width*.5,0,0),re.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=re,E++}else if(N.isPointLight){let re=e.get(N);if(re.color.copy(N.color).multiplyScalar(N.intensity),re.distance=N.distance,re.decay=N.decay,N.castShadow){let he=N.shadow,j=t.get(N);j.shadowIntensity=he.intensity,j.shadowBias=he.bias,j.shadowNormalBias=he.normalBias,j.shadowRadius=he.radius,j.shadowMapSize=he.mapSize,j.shadowCameraNear=he.camera.near,j.shadowCameraFar=he.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=le,n.pointShadowMatrix[m]=N.shadow.matrix,w++}n.point[m]=re,m++}else if(N.isHemisphereLight){let re=e.get(N);re.skyColor.copy(N.color).multiplyScalar(te),re.groundColor.copy(N.groundColor).multiplyScalar(te),n.hemi[S]=re,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let O=n.hash;(O.sunLength!==d||O.directionalLength!==p||O.pointLength!==m||O.spotLength!==v||O.rectAreaLength!==E||O.hemiLength!==S||O.numSunShadows!==_||O.numDirectionalShadows!==A||O.numPointShadows!==w||O.numSpotShadows!==y||O.numSpotMaps!==b||O.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=I,O.sunLength=d,O.directionalLength=p,O.pointLength=m,O.spotLength=v,O.rectAreaLength=E,O.hemiLength=S,O.numSunShadows=_,O.numDirectionalShadows=A,O.numPointShadows=w,O.numSpotShadows=y,O.numSpotMaps=b,O.numLightProbes=I,n.version=kx++)}function l(c,h){let u=0,f=0,d=0,_=0,x=0,p=0,m=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let S=c[v];if(S.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(S.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),_++}else if(S.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function ld(i){let e=new Vx(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ld(i),e.set(s,[o])):r>=a.length?(o=new ld(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`,Yx=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Zx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],cd=new ot,Da=new B,Ih=new B;function Jx(i,e,t){let n=new Vi,s=new be,r=new be,a=new St,o=new Wo,l=new qo,c={},h=t.maxTextureSize,u={[Yi]:an,[an]:Yi,[Ft]:Ft},f=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:qx,fragmentShader:Xx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new vt;_.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ge(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let m=this.type;this.render=function(w,y,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Ku&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs);let U=i.getRenderTarget(),I=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ds),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let J=m!==this.type;J&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=w.length;N<k;N++){let te=w[N],$=te.shadow;if($===void 0){tt("WebGLShadowMap:",te,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let le=$.getFrameExtents();s.multiply(le),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,$.mapSize.y=r.y));let re=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=re,$.map===null||J===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===sr){if(te.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Cn(s.x,s.y,{format:Zi,type:ni,minFilter:tn,magFilter:tn,generateMipmaps:!1}),$.map.texture.name=te.name+".shadowMap",$.map.depthTexture=new bi(s.x,s.y,Ln),$.map.depthTexture.name=te.name+".shadowMapDepth",$.map.depthTexture.format=Si,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=jt,$.map.depthTexture.magFilter=jt}else te.isPointLight?($.map=new Ua(s.x),$.map.depthTexture=new ea(s.x,ti)):($.map=new Cn(s.x,s.y),$.map.depthTexture=new bi(s.x,s.y,ti)),$.map.depthTexture.name=te.name+".shadowMap",$.map.depthTexture.format=Si,this.type===fs?($.map.depthTexture.compareFunction=re?_h:gh,$.map.depthTexture.minFilter=tn,$.map.depthTexture.magFilter=tn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=jt,$.map.depthTexture.magFilter=jt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let he=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();te.isPointLight!==!0&&$.updateMatrices(te,b);let j=($.camera.layers.mask&4294967294)!==0?$.camera.layers:b.layers;for(let Ie=0;Ie<he;Ie++){let Ne=$.getCamera(Ie);if(te.isPointLight){let ne=$.camera,de=$.matrix,Ee=te.distance||ne.far;Ee!==ne.far&&(ne.far=Ee,ne.updateProjectionMatrix()),Da.setFromMatrixPosition(te.matrixWorld),ne.position.copy(Da),Ih.copy(ne.position),Ih.add(Yx[Ie]),ne.up.copy(Zx[Ie]),ne.lookAt(Ih),ne.updateMatrixWorld(),de.makeTranslation(-Da.x,-Da.y,-Da.z),cd.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),$._frustum.setFromProjectionMatrix(cd,ne.coordinateSystem,ne.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Ie),i.clear();else{Ie===0&&(i.setRenderTarget($.map),i.clear());let ne=$.getViewport(Ie);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),H.viewport(a)}n=$.getFrustum(Ie),S(y,b,Ne,te,j,this.type)}$.isPointLightShadow!==!0&&this.type===sr&&v($,b),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(U,I,O)};function v(w,y){let b=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Cn(s.x,s.y,{format:Zi,type:ni}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(y,null,b,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(y,null,b,d,x,null)}function E(w,y,b,U){let I=null,O=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)I=O;else if(I=b.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let H=I.uuid,J=y.uuid,N=c[H];N===void 0&&(N={},c[H]=N);let k=N[J];k===void 0&&(k=I.clone(),N[J]=k,y.addEventListener("dispose",A)),I=k}if(I.visible=y.visible,I.wireframe=y.wireframe,U===sr?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:u[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let H=i.properties.get(I);H.light=b}return I}function S(w,y,b,U,I,O){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===sr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let N=e.update(w),k=w.material;if(Array.isArray(k)){let te=N.groups;for(let $=0,le=te.length;$<le;$++){let re=te[$],he=k[re.materialIndex];if(he&&he.visible){let j=E(w,he,U,O);w.onBeforeShadow(i,w,y,b,N,j,re),i.renderBufferDirect(b,null,N,j,w,re),w.onAfterShadow(i,w,y,b,N,j,re)}}}else if(k.visible){let te=E(w,k,U,O);w.onBeforeShadow(i,w,y,b,N,te,null),i.renderBufferDirect(b,null,N,te,w,null),w.onAfterShadow(i,w,y,b,N,te,null)}}let J=w.children;for(let N=0,k=J.length;N<k;N++)S(J[N],y,b,U,I,O)}function A(w){w.target.removeEventListener("dispose",A);for(let b in c){let U=c[b],I=w.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function $x(i,e){function t(){let R=!1,K=new St,se=null,V=new St(0,0,0,0);return{setMask:function(ae){se!==ae&&!R&&(i.colorMask(ae,ae,ae,ae),se=ae)},setLocked:function(ae){R=ae},setClear:function(ae,pe,oe,Fe,Re){Re===!0&&(ae*=Fe,pe*=Fe,oe*=Fe),K.set(ae,pe,oe,Fe),V.equals(K)===!1&&(i.clearColor(ae,pe,oe,Fe),V.copy(K))},reset:function(){R=!1,se=null,V.set(-1,0,0,0)}}}function n(){let R=!1,K=!1,se=null,V=null,ae=null;return{setReversed:function(pe){if(K!==pe){let oe=e.get("EXT_clip_control");pe?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),K=pe;let Fe=ae;ae=null,this.setClear(Fe)}},getReversed:function(){return K},setTest:function(pe){pe?Me(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(pe){se!==pe&&!R&&(i.depthMask(pe),se=pe)},setFunc:function(pe){if(K&&(pe=Df[pe]),V!==pe){switch(pe){case wo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}V=pe}},setLocked:function(pe){R=pe},setClear:function(pe){ae!==pe&&(ae=pe,K&&(pe=1-pe),i.clearDepth(pe))},reset:function(){R=!1,se=null,V=null,ae=null,K=!1}}}function s(){let R=!1,K=null,se=null,V=null,ae=null,pe=null,oe=null,Fe=null,Re=null;return{setTest:function(me){R||(me?Me(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(me){K!==me&&!R&&(i.stencilMask(me),K=me)},setFunc:function(me,Ue,Ae){(se!==me||V!==Ue||ae!==Ae)&&(i.stencilFunc(me,Ue,Ae),se=me,V=Ue,ae=Ae)},setOp:function(me,Ue,Ae){(pe!==me||oe!==Ue||Fe!==Ae)&&(i.stencilOp(me,Ue,Ae),pe=me,oe=Ue,Fe=Ae)},setLocked:function(me){R=me},setClear:function(me){Re!==me&&(i.clearStencil(me),Re=me)},reset:function(){R=!1,K=null,se=null,V=null,ae=null,pe=null,oe=null,Fe=null,Re=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,_=[],x=null,p=!1,m=null,v=null,E=null,S=null,A=null,w=null,y=null,b=new We(0,0,0),U=0,I=!1,O=null,H=null,J=null,N=null,k=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,le=0,re=i.getParameter(i.VERSION);re.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(re)[1]),$=le>=1):re.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),$=le>=2);let he=null,j={},Ie=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),ne=new St().fromArray(Ie),de=new St().fromArray(Ne);function Ee(R,K,se,V){let ae=new Uint8Array(4),pe=i.createTexture();i.bindTexture(R,pe),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<se;oe++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,V,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(K+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return pe}let we={};we[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(ks),X(!1),_e(jc),Me(i.CULL_FACE),ye(ds);function Me(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function ve(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function et(R,K){return f[R]!==K?(i.bindFramebuffer(R,K),f[R]=K,R===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=K),R===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Pe(R,K){let se=_,V=!1;if(R){se=d.get(K),se===void 0&&(se=[],d.set(K,se));let ae=R.textures;if(se.length!==ae.length||se[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,oe=ae.length;pe<oe;pe++)se[pe]=i.COLOR_ATTACHMENT0+pe;se.length=ae.length,V=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,V=!0);V&&i.drawBuffers(se)}function Ce(R){return x!==R?(i.useProgram(R),x=R,!0):!1}let De={[ps]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[ef]:i.FUNC_REVERSE_SUBTRACT};De[tf]=i.MIN,De[nf]=i.MAX;let ie={[sf]:i.ZERO,[rf]:i.ONE,[af]:i.SRC_COLOR,[th]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[nh]:i.ONE_MINUS_SRC_ALPHA,[uf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[df]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(R,K,se,V,ae,pe,oe,Fe,Re,me){if(R===ds){p===!0&&(ve(i.BLEND),p=!1);return}if(p===!1&&(Me(i.BLEND),p=!0),R!==ju){if(R!==m||me!==I){if((v!==ps||A!==ps)&&(i.blendEquation(i.FUNC_ADD),v=ps,A=ps),me)switch(R){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFunc(i.ONE,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",R);break}else switch(R){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qc:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",R);break}E=null,S=null,w=null,y=null,b.set(0,0,0),U=0,m=R,I=me}return}ae=ae||K,pe=pe||se,oe=oe||V,(K!==v||ae!==A)&&(i.blendEquationSeparate(De[K],De[ae]),v=K,A=ae),(se!==E||V!==S||pe!==w||oe!==y)&&(i.blendFuncSeparate(ie[se],ie[V],ie[pe],ie[oe]),E=se,S=V,w=pe,y=oe),(Fe.equals(b)===!1||Re!==U)&&(i.blendColor(Fe.r,Fe.g,Fe.b,Re),b.copy(Fe),U=Re),m=R,I=!1}function fe(R,K){R.side===Ft?ve(i.CULL_FACE):Me(i.CULL_FACE);let se=R.side===an;K&&(se=!se),X(se),R.blending===rr&&R.transparent===!1?ye(ds):ye(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let V=R.stencilWrite;o.setTest(V),V&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Te(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(R){O!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),O=R)}function _e(R){R!==Ju?(Me(i.CULL_FACE),R!==H&&(R===jc?i.cullFace(i.BACK):R===$u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),H=R}function Le(R){R!==J&&($&&i.lineWidth(R),J=R)}function Te(R,K,se){R?(Me(i.POLYGON_OFFSET_FILL),(N!==K||k!==se)&&(N=K,k=se,a.getReversed()&&(K=-K,se=-se),i.polygonOffset(K,se))):ve(i.POLYGON_OFFSET_FILL)}function xe(R){R?Me(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function He(R){R===void 0&&(R=i.TEXTURE0+te-1),he!==R&&(i.activeTexture(R),he=R)}function ze(R,K,se){se===void 0&&(he===null?se=i.TEXTURE0+te-1:se=he);let V=j[se];V===void 0&&(V={type:void 0,texture:void 0},j[se]=V),(V.type!==R||V.texture!==K)&&(he!==se&&(i.activeTexture(se),he=se),i.bindTexture(R,K||we[R]),V.type=R,V.texture=K)}function z(){let R=j[he];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ke(){try{i.compressedTexImage2D(...arguments)}catch(R){it("WebGLState:",R)}}function Ye(){try{i.compressedTexImage3D(...arguments)}catch(R){it("WebGLState:",R)}}function Ze(){try{i.texSubImage2D(...arguments)}catch(R){it("WebGLState:",R)}}function Se(){try{i.texSubImage3D(...arguments)}catch(R){it("WebGLState:",R)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(R){it("WebGLState:",R)}}function G(){try{i.compressedTexSubImage3D(...arguments)}catch(R){it("WebGLState:",R)}}function Y(){try{i.texStorage2D(...arguments)}catch(R){it("WebGLState:",R)}}function M(){try{i.texStorage3D(...arguments)}catch(R){it("WebGLState:",R)}}function g(){try{i.texImage2D(...arguments)}catch(R){it("WebGLState:",R)}}function P(){try{i.texImage3D(...arguments)}catch(R){it("WebGLState:",R)}}function Q(R){return u[R]!==void 0?u[R]:i.getParameter(R)}function Z(R,K){u[R]!==K&&(i.pixelStorei(R,K),u[R]=K)}function F(R){ne.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),ne.copy(R))}function C(R){de.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),de.copy(R))}function D(R,K){let se=c.get(K);se===void 0&&(se=new WeakMap,c.set(K,se));let V=se.get(R);V===void 0&&(V=i.getUniformBlockIndex(K,R.name),i.uniformBlockBinding(K,V,V),se.set(R,V))}function L(R,K,se){let ae=c.get(K).get(R);l[ae]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,se),l[ae]=se)}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},he=null,j={},f={},l={},d=new WeakMap,_=[],x=null,p=!1,m=null,v=null,E=null,S=null,A=null,w=null,y=null,b=new We(0,0,0),U=0,I=!1,O=null,H=null,J=null,N=null,k=null,ne.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:ve,bindFramebuffer:et,drawBuffers:Pe,useProgram:Ce,setBlending:ye,setMaterial:fe,setFlipSided:X,setCullFace:_e,setLineWidth:Le,setPolygonOffset:Te,setScissorTest:xe,activeTexture:He,bindTexture:ze,unbindTexture:z,compressedTexImage2D:ke,compressedTexImage3D:Ye,texImage2D:g,texImage3D:P,pixelStorei:Z,getParameter:Q,updateUBOMapping:D,uniformBlockBinding:L,texStorage2D:Y,texStorage3D:M,texSubImage2D:Ze,texSubImage3D:Se,compressedTexSubImage2D:q,compressedTexSubImage3D:G,scissor:F,viewport:C,reset:ee}}function Kx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u=new Set,f,d=new WeakMap,_=new Set,x=new FinalizationRegistry(M=>_.delete(M)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,g){return p?new OffscreenCanvas(M,g):Wr("canvas")}function v(M,g,P){let Q=1,Z=Y(M);if((Z.width>P||Z.height>P)&&(Q=P/Math.max(Z.width,Z.height)),Q<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let F=Math.floor(Q*Z.width),C=Math.floor(Q*Z.height);f===void 0&&(f=m(F,C));let D=g?m(F,C):f;return D.width=F,D.height=C,D.getContext("2d").drawImage(M,0,0,F,C),tt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+F+"x"+C+")."),D}else return"data"in M&&tt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),M;return M}function E(M){return M.generateMipmaps}function S(M){i.generateMipmap(M)}function A(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(M,g,P,Q,Z,F=!1){if(M!==null){if(i[M]!==void 0)return i[M];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let C;Q&&(C=e.get("EXT_texture_norm16"),C||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=g;if(g===i.RED&&(P===i.FLOAT&&(D=i.R32F),P===i.HALF_FLOAT&&(D=i.R16F),P===i.UNSIGNED_BYTE&&(D=i.R8),P===i.UNSIGNED_SHORT&&C&&(D=C.R16_EXT),P===i.SHORT&&C&&(D=C.R16_SNORM_EXT)),g===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(D=i.R8UI),P===i.UNSIGNED_SHORT&&(D=i.R16UI),P===i.UNSIGNED_INT&&(D=i.R32UI),P===i.BYTE&&(D=i.R8I),P===i.SHORT&&(D=i.R16I),P===i.INT&&(D=i.R32I)),g===i.RG&&(P===i.FLOAT&&(D=i.RG32F),P===i.HALF_FLOAT&&(D=i.RG16F),P===i.UNSIGNED_BYTE&&(D=i.RG8),P===i.UNSIGNED_SHORT&&C&&(D=C.RG16_EXT),P===i.SHORT&&C&&(D=C.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(D=i.RG8UI),P===i.UNSIGNED_SHORT&&(D=i.RG16UI),P===i.UNSIGNED_INT&&(D=i.RG32UI),P===i.BYTE&&(D=i.RG8I),P===i.SHORT&&(D=i.RG16I),P===i.INT&&(D=i.RG32I)),g===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(D=i.RGB8UI),P===i.UNSIGNED_SHORT&&(D=i.RGB16UI),P===i.UNSIGNED_INT&&(D=i.RGB32UI),P===i.BYTE&&(D=i.RGB8I),P===i.SHORT&&(D=i.RGB16I),P===i.INT&&(D=i.RGB32I)),g===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),P===i.UNSIGNED_INT&&(D=i.RGBA32UI),P===i.BYTE&&(D=i.RGBA8I),P===i.SHORT&&(D=i.RGBA16I),P===i.INT&&(D=i.RGBA32I)),g===i.RGB&&(P===i.UNSIGNED_SHORT&&C&&(D=C.RGB16_EXT),P===i.SHORT&&C&&(D=C.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(D=i.R11F_G11F_B10F)),g===i.RGBA){let L=F?Vr:dt.getTransfer(Z);P===i.FLOAT&&(D=i.RGBA32F),P===i.HALF_FLOAT&&(D=i.RGBA16F),P===i.UNSIGNED_BYTE&&(D=L===Mt?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&C&&(D=C.RGBA16_EXT),P===i.SHORT&&C&&(D=C.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&e.get("EXT_color_buffer_float"),D}function y(M,g){let P;return M?g===null||g===ti||g===gs?P=i.DEPTH24_STENCIL8:g===Ln?P=i.DEPTH32F_STENCIL8:g===or&&(P=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===ti||g===gs?P=i.DEPTH_COMPONENT24:g===Ln?P=i.DEPTH_COMPONENT32F:g===or&&(P=i.DEPTH_COMPONENT16),P}function b(M,g){return E(M)===!0||M.isFramebufferTexture&&M.minFilter!==jt&&M.minFilter!==tn?Math.log2(Math.max(g.width,g.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?g.mipmaps.length:1}function U(M){let g=new WeakRef(M);n.get(M).__ref=g,_.add(g),x.register(M,g,g)}function I(M){let g=n.get(M).__ref;g!==void 0&&(_.delete(g),x.unregister(g))}function O(M){J(M.target)}function H(M){N(M.target)}function J(M){M.removeEventListener("dispose",O),I(M),te(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&u.delete(M)}function N(M){M.removeEventListener("dispose",H),I(M),le(M)}function k(){for(let M of _){let g=M.deref();g!==void 0&&(g.isRenderTarget===!0?N(g):J(g))}_.clear(),u.clear()}function te(M){let g=n.get(M);if(g.__webglInit===void 0)return;let P=M.source,Q=d.get(P);if(Q){let Z=Q[g.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&$(M),Object.keys(Q).length===0&&d.delete(P)}n.remove(M)}function $(M){let g=n.get(M);i.deleteTexture(g.__webglTexture);let P=M.source,Q=d.get(P);delete Q[g.__cacheKey],a.memory.textures--}function le(M){let g=n.get(M);g.__depthDisposeCallback&&g.__depthDisposeCallback();let P=M.depthTexture;if(P&&P.renderTarget===M&&J(P),M.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(g.__webglFramebuffer[Z]))for(let F=0;F<g.__webglFramebuffer[Z].length;F++)i.deleteFramebuffer(g.__webglFramebuffer[Z][F]);else i.deleteFramebuffer(g.__webglFramebuffer[Z]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Z])}else{if(Array.isArray(g.__webglFramebuffer))for(let Z=0;Z<g.__webglFramebuffer.length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[Z]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Z=0;Z<g.__webglColorRenderbuffer.length;Z++)g.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Z]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let Q=M.textures;for(let Z=0,F=Q.length;Z<F;Z++){let C=n.get(Q[Z]);C.__webglTexture&&(i.deleteTexture(C.__webglTexture),a.memory.textures--),n.remove(Q[Z])}n.remove(M)}let re=0;function he(){re=0}function j(){return re}function Ie(M){re=M}function Ne(){let M=re;return M>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),re+=1,M}function ne(M){let g=[];return g.push(M.wrapS),g.push(M.wrapT),g.push(M.wrapR||0),g.push(M.magFilter),g.push(M.minFilter),g.push(M.anisotropy),g.push(M.internalFormat),g.push(M.format),g.push(M.type),g.push(M.generateMipmaps),g.push(M.mipmapsAutoUpdate),g.push(M.premultiplyAlpha),g.push(M.flipY),g.push(M.unpackAlignment),g.push(M.colorSpace),g.join()}function de(M,g){let P=n.get(M);if(M.isVideoTexture&&q(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&P.__version!==M.version){let Q=M.image;if(Q===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(P,M,g);return}}else M.isExternalTexture&&(P.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+g)}function Ee(M,g){let P=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&P.__version!==M.version){fe(P,M,g);return}else M.isExternalTexture&&(P.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+g)}function we(M,g){let P=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&P.__version!==M.version){fe(P,M,g);return}t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+g)}function Me(M,g){let P=n.get(M);if(M.version>0&&P.__version!==M.version){X(P,M,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+g)}let ve={[Gs]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},et={[jt]:i.NEAREST,[vf]:i.NEAREST_MIPMAP_NEAREST,[wa]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[il]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},Pe={[wf]:i.NEVER,[xh]:i.ALWAYS,[Tf]:i.LESS,[gh]:i.LEQUAL,[Af]:i.EQUAL,[_h]:i.GEQUAL,[Rf]:i.GREATER,[Cf]:i.NOTEQUAL};function Ce(M,g){if(g.type===Ln&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===tn||g.magFilter===il||g.magFilter===wa||g.magFilter===Ci||g.minFilter===tn||g.minFilter===il||g.minFilter===wa||g.minFilter===Ci)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,ve[g.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,ve[g.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,ve[g.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,et[g.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,et[g.minFilter]),g.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Pe[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===jt||g.minFilter!==wa&&g.minFilter!==Ci||g.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function De(M,g){let P=!1;M.__webglInit===void 0&&(M.__webglInit=!0,g.addEventListener("dispose",O),U(g));let Q=g.source,Z=d.get(Q);Z===void 0&&(Z={},d.set(Q,Z));let F=ne(g);if(F!==M.__cacheKey){Z[F]===void 0&&(Z[F]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,P=!0),Z[F].usedTimes++;let C=Z[M.__cacheKey];C!==void 0&&(Z[M.__cacheKey].usedTimes--,C.usedTimes===0&&$(g)),M.__cacheKey=F,M.__webglTexture=Z[F].texture}return P}function ie(M,g,P){return Math.floor(Math.floor(M/P)/g)}function ye(M,g,P,Q){let F=M.updateRanges;if(F.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,P,Q,g.data);else{F.sort((R,K)=>R.start-K.start);let C=0;for(let R=1;R<F.length;R++){let K=F[C],se=F[R],V=K.start+K.count,ae=ie(se.start,g.width,4),pe=ie(K.start,g.width,4);se.start<=V+1&&ae===pe&&ie(se.start+se.count-1,g.width,4)===ae?K.count=Math.max(K.count,se.start+se.count-K.start):(++C,F[C]=se)}F.length=C+1;let D=t.getParameter(i.UNPACK_ROW_LENGTH),L=t.getParameter(i.UNPACK_SKIP_PIXELS),ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let R=0,K=F.length;R<K;R++){let se=F[R],V=Math.floor(se.start/4),ae=Math.ceil(se.count/4),pe=V%g.width,oe=Math.floor(V/g.width),Fe=ae,Re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(i.TEXTURE_2D,0,pe,oe,Fe,Re,P,Q,g.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,D),t.pixelStorei(i.UNPACK_SKIP_PIXELS,L),t.pixelStorei(i.UNPACK_SKIP_ROWS,ee)}}function fe(M,g,P){let Q=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Q=i.TEXTURE_3D);let Z=De(M,g),F=g.source;t.bindTexture(Q,M.__webglTexture,i.TEXTURE0+P);let C=n.get(F);if(F.version!==C.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let Re=dt.getPrimaries(dt.workingColorSpace),me=g.colorSpace===Ii?null:dt.getPrimaries(g.colorSpace),Ue=g.colorSpace===Ii||Re===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let L=v(g.image,!1,s.maxTextureSize);L=G(g,L);let ee=r.convert(g.format,g.colorSpace),R=r.convert(g.type),K=w(g.internalFormat,ee,R,g.normalized,g.colorSpace,g.isVideoTexture);Ce(Q,g);let se,V=g.mipmaps,ae=g.isVideoTexture!==!0,pe=C.__version===void 0||Z===!0,oe=F.dataReady,Fe=b(g,L);if(g.isDepthTexture)K=y(g.format===Pi,g.type),pe&&(ae?t.texStorage2D(i.TEXTURE_2D,1,K,L.width,L.height):t.texImage2D(i.TEXTURE_2D,0,K,L.width,L.height,0,ee,R,null));else if(g.isDataTexture)if(V.length>0){ae&&pe&&t.texStorage2D(i.TEXTURE_2D,Fe,K,V[0].width,V[0].height);for(let Re=0,me=V.length;Re<me;Re++)se=V[Re],ae?oe&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,se.width,se.height,ee,R,se.data):t.texImage2D(i.TEXTURE_2D,Re,K,se.width,se.height,0,ee,R,se.data);g.generateMipmaps=!1}else ae?(pe&&t.texStorage2D(i.TEXTURE_2D,Fe,K,L.width,L.height),oe&&ye(g,L,ee,R)):t.texImage2D(i.TEXTURE_2D,0,K,L.width,L.height,0,ee,R,L.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){ae&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,K,V[0].width,V[0].height,L.depth);for(let Re=0,me=V.length;Re<me;Re++)if(se=V[Re],g.format!==Vn)if(ee!==null)if(ae){if(oe)if(g.layerUpdates.size>0){let Ue=Ch(se.width,se.height,g.format,g.type);for(let Ae of g.layerUpdates){let nt=se.data.subarray(Ae*Ue/se.data.BYTES_PER_ELEMENT,(Ae+1)*Ue/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,Ae,se.width,se.height,1,ee,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,se.width,se.height,L.depth,ee,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Re,K,se.width,se.height,L.depth,0,se.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,se.width,se.height,L.depth,ee,R,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Re,K,se.width,se.height,L.depth,0,ee,R,se.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{ae&&pe&&t.texStorage2D(i.TEXTURE_2D,Fe,K,V[0].width,V[0].height);for(let Re=0,me=V.length;Re<me;Re++)se=V[Re],g.format!==Vn?ee!==null?ae?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Re,0,0,se.width,se.height,ee,se.data):t.compressedTexImage2D(i.TEXTURE_2D,Re,K,se.width,se.height,0,se.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?oe&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,se.width,se.height,ee,R,se.data):t.texImage2D(i.TEXTURE_2D,Re,K,se.width,se.height,0,ee,R,se.data)}else if(g.isDataArrayTexture)if(ae){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,K,L.width,L.height,L.depth),oe)if(g.layerUpdates.size>0){let Re=Ch(L.width,L.height,g.format,g.type);for(let me of g.layerUpdates){let Ue=L.data.subarray(me*Re/L.data.BYTES_PER_ELEMENT,(me+1)*Re/L.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,L.width,L.height,1,ee,R,Ue)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,ee,R,L.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,K,L.width,L.height,L.depth,0,ee,R,L.data);else if(g.isData3DTexture)ae?(pe&&t.texStorage3D(i.TEXTURE_3D,Fe,K,L.width,L.height,L.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,ee,R,L.data)):t.texImage3D(i.TEXTURE_3D,0,K,L.width,L.height,L.depth,0,ee,R,L.data);else if(g.isFramebufferTexture){if(pe)if(ae)t.texStorage2D(i.TEXTURE_2D,Fe,K,L.width,L.height);else{let Re=L.width,me=L.height;for(let Ue=0;Ue<Fe;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,K,Re,me,0,ee,R,null),Re>>=1,me>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let Re=i.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),L.parentNode!==Re){Re.appendChild(L),u.add(g),Re.onpaint=me=>{let Ue=me.changedElements;for(let Ae of u)Ue.includes(Ae.image)&&(Ae.needsUpdate=!0)},Re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,L);else{let Ue=i.RGBA,Ae=i.RGBA,nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ue,Ae,nt,L)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(V.length>0){if(ae&&pe){let Re=Y(V[0]);t.texStorage2D(i.TEXTURE_2D,Fe,K,Re.width,Re.height)}for(let Re=0,me=V.length;Re<me;Re++)se=V[Re],ae?oe&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,ee,R,se):t.texImage2D(i.TEXTURE_2D,Re,K,ee,R,se);g.generateMipmaps=!1}else if(ae){if(pe){let Re=Y(L);t.texStorage2D(i.TEXTURE_2D,Fe,K,Re.width,Re.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee,R,L)}else t.texImage2D(i.TEXTURE_2D,0,K,ee,R,L);E(g)&&g.mipmapsAutoUpdate===!0&&S(Q),C.__version=F.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function X(M,g,P){if(g.image.length!==6)return;let Q=De(M,g),Z=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+P);let F=n.get(Z);if(Z.version!==F.__version||Q===!0){t.activeTexture(i.TEXTURE0+P);let C=dt.getPrimaries(dt.workingColorSpace),D=g.colorSpace===Ii?null:dt.getPrimaries(g.colorSpace),L=g.colorSpace===Ii||C===D?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let ee=g.isCompressedTexture||g.image[0].isCompressedTexture,R=g.image[0]&&g.image[0].isDataTexture,K=[];for(let Ae=0;Ae<6;Ae++)!ee&&!R?K[Ae]=v(g.image[Ae],!0,s.maxCubemapSize):K[Ae]=R?g.image[Ae].image:g.image[Ae],K[Ae]=G(g,K[Ae]);let se=K[0],V=r.convert(g.format,g.colorSpace),ae=r.convert(g.type),pe=w(g.internalFormat,V,ae,g.normalized,g.colorSpace),oe=g.isVideoTexture!==!0,Fe=F.__version===void 0||Q===!0,Re=Z.dataReady,me=b(g,se);Ce(i.TEXTURE_CUBE_MAP,g);let Ue;if(g.isDepthTexture){if(pe=y(g.format===Pi,g.type),Fe)if(oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,se.width,se.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,pe,se.width,se.height,0,V,ae,null)}else if(ee){oe&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,pe,se.width,se.height);for(let Ae=0;Ae<6;Ae++){Ue=K[Ae].mipmaps;for(let nt=0;nt<Ue.length;nt++){let xt=Ue[nt];g.format!==Vn?V!==null?oe?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,0,0,xt.width,xt.height,V,xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,pe,xt.width,xt.height,0,xt.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,0,0,xt.width,xt.height,V,ae,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,pe,xt.width,xt.height,0,V,ae,xt.data)}}}else{if(Ue=g.mipmaps,oe&&Fe){Ue.length>0&&me++;let Ae=Y(K[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,pe,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(R){oe?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,K[Ae].width,K[Ae].height,V,ae,K[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,pe,K[Ae].width,K[Ae].height,0,V,ae,K[Ae].data);for(let nt=0;nt<Ue.length;nt++){let mt=Ue[nt].image[Ae].image;oe?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,0,0,mt.width,mt.height,V,ae,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,pe,mt.width,mt.height,0,V,ae,mt.data)}}else{oe?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,V,ae,K[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,pe,V,ae,K[Ae]);for(let nt=0;nt<Ue.length;nt++){let xt=Ue[nt];oe?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,0,0,V,ae,xt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,pe,V,ae,xt.image[Ae])}}}E(g)&&g.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),F.__version=Z.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function _e(M,g,P,Q,Z,F){let C=r.convert(P.format,P.colorSpace),D=r.convert(P.type),L=w(P.internalFormat,C,D,P.normalized,P.colorSpace),ee=n.get(g),R=n.get(P);if(R.__renderTarget=g,!ee.__hasExternalTextures){let K=Math.max(1,g.width>>F),se=Math.max(1,g.height>>F);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,F,L,K,se,g.depth,0,C,D,null):t.texImage2D(Z,F,L,K,se,0,C,D,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),Se(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Z,R.__webglTexture,0,Ze(g)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,Z,R.__webglTexture,F),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(M,g,P){if(i.bindRenderbuffer(i.RENDERBUFFER,M),g.depthBuffer){let Q=g.depthTexture,Z=Q&&Q.isDepthTexture?Q.type:null,F=y(g.stencilBuffer,Z),C=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(g),F,g.width,g.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(g),F,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,F,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,C,i.RENDERBUFFER,M)}else{let Q=g.textures;for(let Z=0;Z<Q.length;Z++){let F=Q[Z],C=r.convert(F.format,F.colorSpace),D=r.convert(F.type),L=w(F.internalFormat,C,D,F.normalized,F.colorSpace);Se(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(g),L,g.width,g.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(g),L,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,L,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(M,g,P){let Q=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(g.depthTexture);Z.__renderTarget=g;let F=Q?g.depthTexture.image[0]:g.depthTexture.image;(!Z.__webglTexture||F.width!==g.width||F.height!==g.height)&&(F.width=g.width,F.height=g.height,g.depthTexture.needsUpdate=!0),Q?Me(g.depthTexture,0):de(g.depthTexture,0);let C=Z.__webglTexture,D=Ze(g),L=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,ee=g.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===Si)Se(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,L,C,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,ee,L,C,0);else if(g.depthTexture.format===Pi)Se(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,L,C,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,ee,L,C,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(M){let g=n.get(M),P=M.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==M.depthTexture){let Q=M.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Q){let Z=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Q.removeEventListener("dispose",Z)};Q.addEventListener("dispose",Z),g.__depthDisposeCallback=Z}g.__boundDepthTexture=Q}if(M.depthTexture&&!g.__autoAllocateDepthBuffer)if(P)for(let Q=0;Q<6;Q++)Te(g.__webglFramebuffer[Q],M,Q);else M.texture.mipmaps.length>0?Te(g.__webglFramebuffer[0],M,0):Te(g.__webglFramebuffer,M,0);else if(P){g.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[Q]),g.__webglDepthbuffer[Q]===void 0)g.__webglDepthbuffer[Q]=i.createRenderbuffer(),Le(g.__webglDepthbuffer[Q],M,!1);else{let Z=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=g.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,F)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Le(g.__webglDepthbuffer,M,!1);else{let Z=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,F)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(M,g,P){let Q=n.get(M);g!==void 0&&_e(Q.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&xe(M)}function ze(M){let g=M.texture,P=n.get(M),Q=n.get(g);M.addEventListener("dispose",H),U(M);let Z=M.textures,F=M.isWebGLCubeRenderTarget===!0,C=Z.length>1;if(C||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=g.version,a.memory.textures++),F){P.__webglFramebuffer=[];for(let D=0;D<6;D++)if(g.mipmaps.length>0){P.__webglFramebuffer[D]=[];for(let L=0;L<g.mipmaps.length;L++)P.__webglFramebuffer[D][L]=i.createFramebuffer()}else P.__webglFramebuffer[D]=i.createFramebuffer()}else{if(g.mipmaps.length>0){P.__webglFramebuffer=[];for(let D=0;D<g.mipmaps.length;D++)P.__webglFramebuffer[D]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(C)for(let D=0,L=Z.length;D<L;D++){let ee=n.get(Z[D]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&Se(M)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let D=0;D<Z.length;D++){let L=Z[D];P.__webglColorRenderbuffer[D]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[D]);let ee=r.convert(L.format,L.colorSpace),R=r.convert(L.type),K=w(L.internalFormat,ee,R,L.normalized,L.colorSpace,M.isXRRenderTarget===!0),se=Ze(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,K,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,P.__webglColorRenderbuffer[D])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(P.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,g);for(let D=0;D<6;D++)if(g.mipmaps.length>0)for(let L=0;L<g.mipmaps.length;L++)_e(P.__webglFramebuffer[D][L],M,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,L);else _e(P.__webglFramebuffer[D],M,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);E(g)?S(i.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}else if(C){for(let D=0,L=Z.length;D<L;D++){let ee=Z[D],R=n.get(ee),K=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(K=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,R.__webglTexture),Ce(K,ee),_e(P.__webglFramebuffer,M,ee,i.COLOR_ATTACHMENT0+D,K,0),E(ee)&&S(K)}t.unbindTexture()}else{let D=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(D=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Q.__webglTexture),Ce(D,g),g.mipmaps.length>0)for(let L=0;L<g.mipmaps.length;L++)_e(P.__webglFramebuffer[L],M,g,i.COLOR_ATTACHMENT0,D,L);else _e(P.__webglFramebuffer,M,g,i.COLOR_ATTACHMENT0,D,0);E(g)?S(D):g.mipmaps.length>0&&i.texParameteri(D,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&xe(M)}function z(M){let g=M.textures;for(let P=0,Q=g.length;P<Q;P++){let Z=g[P];if(E(Z)&&Z.mipmapsAutoUpdate===!0){let F=A(M),C=n.get(Z).__webglTexture;t.bindTexture(F,C),S(F),t.unbindTexture()}}}let ke=[];function Ye(M){if(M.samples>0){if(Se(M)===!1){let g=M.textures,P=M.width,Q=M.height,Z=i.COLOR_BUFFER_BIT,F=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=n.get(M),D=g.length>1;if(D)for(let ee=0;ee<g.length;ee++)t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,C.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,C.__webglFramebuffer);for(let ee=0;ee<g.length;ee++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),D){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,C.__webglColorRenderbuffer[ee]);let R=n.get(g[ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,P,Q,0,0,P,Q,Z,i.NEAREST),l===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+ee),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&ke.push(F),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),D)for(let ee=0;ee<g.length;ee++){t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,C.__webglColorRenderbuffer[ee]);let R=n.get(g[ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,C.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let g=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Ze(M){return Math.min(s.maxSamples,M.samples)}function Se(M){let g=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function q(M){let g=a.render.frame;h.get(M)!==g&&(h.set(M,g),M.update())}function G(M,g){let P=M.colorSpace,Q=M.format,Z=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||P!==Gr&&P!==Ii&&(dt.getTransfer(P)===Mt?(Q!==Vn||Z!==En)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",P)),g}function Y(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=he,this.getTextureUnits=j,this.setTextureUnits=Ie,this.setTexture2D=de,this.setTexture2DArray=Ee,this.setTexture3D=we,this.setTextureCube=Me,this.rebindTextures=He,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Se,this.dispose=k}function jx(i,e){function t(n,s=Ii){let r,a=dt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return i.BYTE;if(n===uh)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===Vn)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Ta||n===Aa||n===Ra||n===Ca)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===fl||n===dl||n===pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===_l||n===xl||n===yl||n===Pa||n===vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_l)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===Sl||n===El||n===bl||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ul||n===Fl||n===Ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ul)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bl||n===zl||n===Ia||n===Hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gn({vertexShader:Qx,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,_=null,x=typeof XRWebGLBinding<"u",p=new Bh,m={},v=t.getContextAttributes(),E=null,S=null,A=[],w=[],y=new be,b=null,U=null,I=new Et;I.viewport=new St;let O=new Et;O.viewport=new St;let H=[I,O],J=new jo,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let de=A[ne];return de===void 0&&(de=new Zs,A[ne]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ne){let de=A[ne];return de===void 0&&(de=new Zs,A[ne]=de),de.getGripSpace()},this.getHand=function(ne){let de=A[ne];return de===void 0&&(de=new Zs,A[ne]=de),de.getHandSpace()};function te(ne){let de=w.indexOf(ne.inputSource);if(de===-1)return;let Ee=A[de];Ee!==void 0&&(Ee.update(ne.inputSource,ne.frame,c||a),Ee.dispatchEvent({type:ne.type,data:ne.inputSource}))}function $(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",le);for(let ne=0;ne<A.length;ne++){let de=w[ne];de!==null&&(w[ne]=null,A[ne].disconnect(de))}N=null,k=null,p.reset();for(let ne in m)delete m[ne];if(e.setRenderTarget(E),d=null,f=null,u=null,s=null,S=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),U!==null){let ne=U.camera;ne.fov=U.fov,ne.zoom=U.zoom,ne.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",$),s.addEventListener("inputsourceschange",le),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,we=null,Me=null;v.depth&&(Me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Pi:Si,we=v.stencil?gs:ti);let ve={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Cn(f.textureWidth,f.textureHeight,{format:Vn,type:En,depthTexture:new bi(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Cn(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function le(ne){for(let de=0;de<ne.removed.length;de++){let Ee=ne.removed[de],we=w.indexOf(Ee);we>=0&&(w[we]=null,A[we].disconnect(Ee))}for(let de=0;de<ne.added.length;de++){let Ee=ne.added[de],we=w.indexOf(Ee);if(we===-1){for(let ve=0;ve<A.length;ve++)if(ve>=w.length){w.push(Ee),we=ve;break}else if(w[ve]===null){w[ve]=Ee,we=ve;break}if(we===-1)break}let Me=A[we];Me&&Me.connect(Ee)}}function re(ne,de){de===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(de.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let de=ne.near,Ee=ne.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),J.near=O.near=I.near=de,J.far=O.far=I.far=Ee,(N!==J.near||k!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),N=J.near,k=J.far),J.layers.mask=ne.layers.mask|6,I.layers.mask=J.layers.mask&-5,O.layers.mask=J.layers.mask&-3;let we=ne.parent,Me=J.cameras;re(J,we);for(let ve=0;ve<Me.length;ve++)re(Me[ve],we);J.projectionMatrix.copy(I.projectionMatrix),J.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&ne.isPerspectiveCamera&&(U={camera:ne,fov:ne.fov,zoom:ne.zoom}),he(ne,J,we)};function he(ne,de,Ee){Ee===null?ne.matrix.copy(de.matrixWorld):(ne.matrix.copy(Ee.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(de.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(de.projectionMatrix),ne.projectionMatrixInverse.copy(de.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=qs*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ne){l=ne,f!==null&&(f.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(J)},this.getCameraTexture=function(ne){return m[ne]};let j=null;function Ie(ne,de){if(h=de.getViewerPose(c||a),_=de,h!==null){let Ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let we=!1;Ee.length!==J.cameras.length&&(J.cameras.length=0,we=!0);for(let Pe=0;Pe<Ee.length;Pe++){let Ce=Ee[Pe],De=null;if(d!==null)De=d.getViewport(Ce);else{let ye=u.getViewSubImage(f,Ce);De=ye.viewport,Pe===0&&(e.setRenderTargetTextures(S,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(S))}let ie=H[Pe];ie===void 0&&(ie=new Et,ie.layers.enable(Pe),ie.viewport=new St,H[Pe]=ie),ie.matrix.fromArray(Ce.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Ce.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(De.x,De.y,De.width,De.height),Pe===0&&(J.matrix.copy(ie.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),we===!0&&J.cameras.push(ie)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Pe=u.getDepthInformation(Ee[0]);Pe&&Pe.isValid&&Pe.texture&&p.init(Pe,s.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Pe=0;Pe<Ee.length;Pe++){let Ce=Ee[Pe].camera;if(Ce){let De=m[Ce];De||(De=new ta,m[Ce]=De);let ie=u.getCameraImage(Ce);De.sourceTexture=ie}}}}for(let Ee=0;Ee<A.length;Ee++){let we=w[Ee],Me=A[Ee];we!==null&&Me!==void 0&&Me.update(we,de,c||a)}j&&j(ne,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),_=null}let Ne=new hd;Ne.setAnimationLoop(Ie),this.setAnimationLoop=function(ne){j=ne},this.dispose=function(){}}},ty=new ot,vd=new rt;vd.set(-1,0,0,0,1,0,0,0,1);function ny(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Th(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,E,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===an&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===an&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,S=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(vd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iy(i,e,t,n){let s={},r={};function a(v,E){let S=E.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,E){let S=s[v.id];S===void 0&&(_(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",p));let A=E.program;n.updateUBOMapping(v,A);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let E=i.createBuffer(),S=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],S=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,y=S.length;w<y;w++){let b=S[w];if(Array.isArray(b))for(let U=0,I=b.length;U<I;U++)h(b[U],w,U,A);else h(b,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,S,A){if(f(v,E,S,A)===!0){let w=v.__offset,y=v.value;if(Array.isArray(y)){let b=0;for(let U=0;U<y.length;U++){let I=y[U],O=x(I,!0);u(I,v.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,E,S){typeof v=="number"||typeof v=="boolean"?E[S]=v:v.isMatrix3?(E[S]=v.elements[0],E[S+1]=v.elements[1],E[S+2]=v.elements[2],E[S+3]=0,E[S+4]=v.elements[3],E[S+5]=v.elements[4],E[S+6]=v.elements[5],E[S+7]=0,E[S+8]=v.elements[6],E[S+9]=v.elements[7],E[S+10]=v.elements[8],E[S+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-S),S):v.toArray(E,S)}function f(v,E,S,A){let w=v.value,y=E+"_"+S;if(Array.isArray(w)){A[y]===void 0&&(A[y]=[]);let b=A[y],U=!1;for(let I=0;I<w.length;I++)d(w[I],b,I)===!0&&(U=!0);return U}return d(w,A,y)}function d(v,E,S){if(E[S]===void 0)return typeof v=="number"||typeof v=="boolean"?E[S]=v:ArrayBuffer.isView(v)?E[S]=v.slice():E[S]=v.clone(),!0;{let A=E[S];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return E[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function _(v){let E=v.uniforms,S=0,A=16;for(let y=0,b=E.length;y<b;y++){let U=Array.isArray(E[y])?E[y]:[E[y]];for(let I=0,O=U.length;I<O;I++){let H=U[I],J=Array.isArray(H.value)?H.value:[H.value],N=Array.isArray(E[y])||Array.isArray(H.value),k=S;for(let $=0,le=J.length;$<le;$++){let re=J[$],he=x(re,N),j=S%A,Ie=j%he.boundary,Ne=j+Ie;S+=Ie,Ne!==0&&A-Ne<he.storage&&(S+=A-Ne),$===0&&(k=S),S+=he.storage}let te=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new te((S-k)/Float32Array.BYTES_PER_ELEMENT),H.__offset=k}}let w=S%A;return w>0&&(S+=A-w),v.__size=S,v.__cache={},this}function x(v,E){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){let E=v.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function ry(){return hi===null&&(hi=new $s(sy,16,16,Zi,ni),hi.name="DFG_LUT",hi.minFilter=tn,hi.magFilter=tn,hi.wrapS=ai,hi.wrapT=ai,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Wl=class{constructor(e={}){let{canvas:t=Pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=En}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let x=d,p=new Set([hl,cl,ll]),m=new Set([En,ti,or,gs,rl,al]),v=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},A=null,w=null,y=[],b=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,O=!1,H=null,J=null,N=null,k=null;this._outputColorSpace=Ht;let te=0,$=0,le=null,re=-1,he=null,j=new St,Ie=new St,Ne=null,ne=new We(0),de=0,Ee=t.width,we=t.height,Me=1,ve=null,et=null,Pe=new St(0,0,Ee,we),Ce=new St(0,0,Ee,we),De=!1,ie=new Vi,ye=new Bo,fe=!1,X=!1,_e=new ot,Le=new B,Te=new St,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function ze(){return le===null?Me:1}let z=n;function ke(T,W){return t.getContext(T,W)}let Ye,Ze,Se,q,G,Y,M,g,P,Q,Z,F,C,D,L,ee,R,K,se,V,ae,pe,oe;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),z===null){let W="webgl2";if(z=ke(W,T),z===null)throw ke(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(T){throw t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),it("WebGLRenderer: "+T.message),T}function Fe(){Ye=new g_(z),Ye.init(),ae=new jx(z,Ye),Ze=new r_(z,Ye,e,ae),Se=new $x(z,Ye),Ze.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),J=z.createFramebuffer(),N=z.createFramebuffer(),k=z.createFramebuffer(),q=new y_(z),G=new Fx,Y=new Kx(z,Ye,Se,G,Ze,ae,q),M=new m_(I),g=new M0(z),pe=new i_(z,g),P=new __(z,g,q,pe),Q=new M_(z,P,g,pe,q),K=new v_(z,Ze,Y),L=new a_(G),Z=new Ux(I,M,Ye,Ze,pe,L),F=new ny(I,G),C=new Bx,D=new Wx(Ye),R=new n_(I,M,Se,Q,_,l),ee=new Jx(I,Q,Ze),oe=new iy(z,q,Ze,Se),se=new s_(z,Ye,q),V=new x_(z,Ye,q),q.programs=Z.programs,I.capabilities=Ze,I.extensions=Ye,I.properties=G,I.renderLists=C,I.shadowMap=ee,I.state=Se,I.info=q}x!==En&&(U=new E_(x,t.width,t.height,o,s,r));let Re=new zh(I,z);this.xr=Re,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=Ye.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ye.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(T){T!==void 0&&(Me=T,this.setSize(Ee,we,!1))},this.getSize=function(T){return T.set(Ee,we)},this.setSize=function(T,W,ge=!0){if(Re.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=T,we=W,t.width=Math.floor(T*Me),t.height=Math.floor(W*Me),ge===!0&&(t.style.width=T+"px",t.style.height=W+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(Ee*Me,we*Me).floor()},this.setDrawingBufferSize=function(T,W,ge){Ee=T,we=W,Me=ge,t.width=Math.floor(T*ge),t.height=Math.floor(W*ge),this.setViewport(0,0,T,W)},this.setEffects=function(T){if(x===En){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let W=0;W<T.length;W++)if(T[W].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(Pe)},this.setViewport=function(T,W,ge,ce){T.isVector4?Pe.set(T.x,T.y,T.z,T.w):Pe.set(T,W,ge,ce),Se.viewport(j.copy(Pe).multiplyScalar(ze()).round())},this.getScissor=function(T){return T.copy(Ce)},this.setScissor=function(T,W,ge,ce){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,W,ge,ce),Se.scissor(Ie.copy(Ce).multiplyScalar(ze()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(T){Se.setScissorTest(De=T)},this.setOpaqueSort=function(T){ve=T},this.setTransparentSort=function(T){et=T},this.getClearColor=function(T){return T.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,ge=!0){let ce=0;if(T){let ue=!1;if(le!==null){let Be=le.texture.format;ue=p.has(Be)}if(ue){let Be=le.texture.type,$e=m.has(Be),Oe=R.getClearColor(),qe=R.getClearAlpha(),Qe=Oe.r,at=Oe.g,ut=Oe.b;$e?(v[0]=Qe,v[1]=at,v[2]=ut,v[3]=qe,z.clearBufferuiv(z.COLOR,0,v)):(E[0]=Qe,E[1]=at,E[2]=ut,E[3]=qe,z.clearBufferiv(z.COLOR,0,E))}else ce|=z.COLOR_BUFFER_BIT}W&&(ce|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(ce|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ce!==0&&z.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),R.dispose(),C.dispose(),D.dispose(),Y.dispose(),G.dispose(),M.dispose(),Q.dispose(),P.dispose(),pe.dispose(),oe.dispose(),Z.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Tt),Re.removeEventListener("sessionend",Un),Mn.stop()};function me(T){T.preventDefault(),qr("WebGLRenderer: Context Lost."),O=!0}function Ue(){qr("WebGLRenderer: Context Restored."),O=!1;let T=q.autoReset,W=ee.enabled,ge=ee.autoUpdate,ce=ee.needsUpdate,ue=ee.type;Fe(),q.autoReset=T,ee.enabled=W,ee.autoUpdate=ge,ee.needsUpdate=ce,ee.type=ue}function Ae(T){it("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){let W=T.target;W.removeEventListener("dispose",nt),xt(W)}function xt(T){mt(T),G.remove(T)}function mt(T){let W=G.get(T).programs;W!==void 0&&(W.forEach(function(ge){Z.releaseProgram(ge)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,ge,ce,ue,Be){W===null&&(W=xe);let $e=ue.isMesh&&ue.matrixWorld.determinantAffine()<0,Oe=Gd(T,W,ge,ce,ue);Se.setMaterial(ce,$e);let qe=ge.index,Qe=1;if(ce.wireframe===!0){if(qe=P.getWireframeAttribute(ge),qe===void 0)return;Qe=2}let at=ge.drawRange,ut=ge.attributes.position,Ke=at.start*Qe,ft=(at.start+at.count)*Qe;Be!==null&&(Ke=Math.max(Ke,Be.start*Qe),ft=Math.min(ft,(Be.start+Be.count)*Qe)),qe!==null?(Ke=Math.max(Ke,0),ft=Math.min(ft,qe.count)):ut!=null&&(Ke=Math.max(Ke,0),ft=Math.min(ft,ut.count));let Bt=ft-Ke;if(Bt<0||Bt===1/0)return;pe.setup(ue,ce,Oe,ge,qe);let At,bt=se;if(qe!==null&&(At=g.get(qe),bt=V,bt.setIndex(At)),ue.isMesh)ce.wireframe===!0?(Se.setLineWidth(ce.wireframeLinewidth*ze()),bt.setMode(z.LINES)):bt.setMode(z.TRIANGLES);else if(ue.isLine){let cn=ce.linewidth;cn===void 0&&(cn=1),Se.setLineWidth(cn*ze()),ue.isLineSegments?bt.setMode(z.LINES):ue.isLineLoop?bt.setMode(z.LINE_LOOP):bt.setMode(z.LINE_STRIP)}else ue.isPoints?bt.setMode(z.POINTS):ue.isSprite&&bt.setMode(z.TRIANGLES);if(ue.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))bt.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let cn=ue._multiDrawStarts,je=ue._multiDrawCounts,gn=ue._multiDrawCount,yt=qe?g.get(qe).bytesPerElement:1,Ki=G.get(ce).currentProgram.getUniforms();for(let hn=0;hn<gn;hn++)Ki.setValue(z,"_gl_DrawID",hn),bt.render(cn[hn]/yt,je[hn])}else if(ue.isInstancedMesh)bt.renderInstances(Ke,Bt,ue.count);else if(ge.isInstancedBufferGeometry){let cn=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,je=Math.min(ge.instanceCount,cn);bt.renderInstances(Ke,Bt,je)}else bt.render(Ke,Bt)};function Nn(T,W,ge,ce){H!==null&&T.isNodeMaterial&&H.setObject(ce,T),fe===!0&&L.setState(T,ge,!1),T.transparent===!0&&T.side===Ft&&T.forceSinglePass===!1?(T.side=an,T.needsUpdate=!0,$i(T,W,ce),T.side=Yi,T.needsUpdate=!0,$i(T,W,ce),T.side=Ft):$i(T,W,ce)}this.compile=function(T,W,ge=null){ge===null&&(ge=T),H!==null&&H.renderStart(T,W,ge),w=D.get(ge),w.init(W),b.push(w),ge.traverseVisible(function(ue){ue.isLight&&ue.layers.test(W.layers)&&(w.pushLight(ue),ue.castShadow&&w.pushShadow(ue))}),T!==ge&&T.traverseVisible(function(ue){ue.isLight&&ue.layers.test(W.layers)&&(w.pushLight(ue),ue.castShadow&&w.pushShadow(ue))}),w.setupLights(),H!==null&&H.updateLights(w.state.lightsArray),X=this.localClippingEnabled,fe=L.init(this.clippingPlanes,X),fe===!0&&L.setGlobalState(this.clippingPlanes,W),H!==null&&ee.render(w.state.shadowsArray,ge,W);let ce=new Set;return T.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let Be=ue.material;if(Be)if(Array.isArray(Be))for(let $e=0;$e<Be.length;$e++){let Oe=Be[$e];Nn(Oe,ge,W,ue),ce.add(Oe)}else Nn(Be,ge,W,ue),ce.add(Be)}),w=b.pop(),H!==null&&H.renderEnd(),ce},this.compileAsync=function(T,W,ge=null){let ce=this.compile(T,W,ge);return new Promise(ue=>{function Be(){if(ce.forEach(function($e){let qe=G.get($e).currentProgram;(qe===void 0||qe.isReady())&&ce.delete($e)}),ce.size===0){ue(T);return}setTimeout(Be,10)}Ye.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Ot=null;function Je(T){Ot&&Ot(T)}function Tt(){Mn.stop()}function Un(){Mn.start()}let Mn=new hd;Mn.setAnimationLoop(Je),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(T){Ot=T,Re.setAnimationLoop(T),T===null?Mn.stop():Mn.start()},Re.addEventListener("sessionstart",Tt),Re.addEventListener("sessionend",Un),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;H!==null&&H.renderStart(T,W);let ge=Re.enabled===!0&&Re.isPresenting===!0,ce=U!==null&&(le===null||ge)&&U.begin(I,le);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(W),W=Re.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,W,le),w=D.get(T,b.length),w.init(W),w.state.textureUnits=Y.getTextureUnits(),b.push(w),_e.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ye.setFromArrayCamera(W):ie.setFromProjectionMatrix(_e,zn,W.reversedDepth),X=this.localClippingEnabled,fe=L.init(this.clippingPlanes,X),A=C.get(T,y.length),A.init(),y.push(A),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let $e=I.xr.getDepthSensingMesh();$e!==null&&Fn($e,W,-1/0,I.sortObjects)}Fn(T,W,0,I.sortObjects),A.finish(),H!==null&&H.updateLights(w.state.lightsArray),I.sortObjects===!0&&A.sort(ve,et),He=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,He&&R.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),fe===!0&&L.beginShadows();let ue=w.state.shadowsArray;if(ee.render(ue,T,W),fe===!0&&L.endShadows(),(ce&&U.hasRenderPass())===!1){let $e=A.opaque,Oe=A.transmissive;if(w.setupLights(),W.isArrayCamera){let qe=W.cameras;if(Oe.length>0)for(let Qe=0,at=qe.length;Qe<at;Qe++){let ut=qe[Qe];Sr($e,Oe,T,ut)}He&&R.render(T);for(let Qe=0,at=qe.length;Qe<at;Qe++){let ut=qe[Qe];Ji(A,T,ut,ut.viewport)}}else Oe.length>0&&Sr($e,Oe,T,W),He&&R.render(T),Ji(A,T,W)}le!==null&&$===0&&(Y.updateMultisampleRenderTarget(le),Y.updateRenderTargetMipmap(le)),ce&&U.end(I),T.isScene===!0&&T.onAfterRender(I,T,W),pe.resetDefaultState(),re=-1,he=null,b.pop(),b.length>0?(w=b[b.length-1],Y.setTextureUnits(w.state.textureUnits),fe===!0&&L.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,H!==null&&H.renderEnd()};function Fn(T,W,ge,ce){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)ge=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let $e=W.isArrayCamera?ye:ie;if(!T.frustumCulled||T.intersectsFrustum($e)){ce&&Te.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_e);let Oe=Q.update(T),qe=T.material;qe.visible&&A.push(T,Oe,qe,ge,Te.z,null,W)}}else if(T.isMesh||T.isLine||T.isPoints){let $e=W.isArrayCamera?ye:ie;if(!T.frustumCulled||T.intersectsFrustum($e)){let Oe=Q.update(T),qe=T.material;if(ce&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Te.copy(T.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Te.copy(Oe.boundingSphere.center)),Te.applyMatrix4(T.matrixWorld).applyMatrix4(_e)),Array.isArray(qe)){let Qe=Oe.groups;for(let at=0,ut=Qe.length;at<ut;at++){let Ke=Qe[at],ft=qe[Ke.materialIndex];ft&&ft.visible&&A.push(T,Oe,ft,ge,Te.z,Ke,W)}}else qe.visible&&A.push(T,Oe,qe,ge,Te.z,null,W)}}}let Be=T.children;for(let $e=0,Oe=Be.length;$e<Oe;$e++)Fn(Be[$e],W,ge,ce)}function Ji(T,W,ge,ce){let{opaque:ue,transmissive:Be,transparent:$e}=T;w.setupLightsView(ge),fe===!0&&L.setGlobalState(I.clippingPlanes,ge),ce&&Se.viewport(j.copy(ce)),ue.length>0&&ht(ue,W,ge),Be.length>0&&ht(Be,W,ge),$e.length>0&&ht($e,W,ge),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Sr(T,W,ge,ce){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ce.id]===void 0){let Ke=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ce.id]=new Cn(1,1,{generateMipmaps:!0,type:Ke?ni:En,minFilter:Ci,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Be=w.state.transmissionRenderTarget[ce.id],$e=ce.viewport||j;Be.setSize($e.z*I.transmissionResolutionScale,$e.w*I.transmissionResolutionScale);let Oe=I.getRenderTarget(),qe=I.getActiveCubeFace(),Qe=I.getActiveMipmapLevel();I.setRenderTarget(Be),I.getClearColor(ne),de=I.getClearAlpha(),de<1&&I.setClearColor(16777215,.5),I.clear(),He&&R.render(ge);let at=I.toneMapping;I.toneMapping=ci;let ut=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),w.setupLightsView(ce),fe===!0&&L.setGlobalState(I.clippingPlanes,ce),ht(T,ge,ce),Y.updateMultisampleRenderTarget(Be),Y.updateRenderTargetMipmap(Be),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ft=0,Bt=W.length;ft<Bt;ft++){let At=W[ft],{object:bt,geometry:cn,material:je,group:gn}=At;if(je.side===Ft&&bt.layers.test(ce.layers)){let yt=je.side;je.side=an,je.needsUpdate=!0,On(bt,ge,ce,cn,je,gn),je.side=yt,je.needsUpdate=!0,Ke=!0}}Ke===!0&&(Y.updateMultisampleRenderTarget(Be),Y.updateRenderTargetMipmap(Be))}I.setRenderTarget(Oe,qe,Qe),I.setClearColor(ne,de),ut!==void 0&&(ce.viewport=ut),I.toneMapping=at}function ht(T,W,ge){let ce=W.isScene===!0?W.overrideMaterial:null;for(let ue=0,Be=T.length;ue<Be;ue++){let $e=T[ue],{object:Oe,geometry:qe,group:Qe}=$e,at=$e.material;at.allowOverride===!0&&ce!==null&&(at=ce),Oe.layers.test(ge.layers)&&On(Oe,W,ge,qe,at,Qe)}}function On(T,W,ge,ce,ue,Be){H!==null&&ue.isNodeMaterial&&H.setObject(T,ue),T.onBeforeRender(I,W,ge,ce,ue,Be),T.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ue.onBeforeRender(I,W,ge,ce,T,Be),ue.transparent===!0&&ue.side===Ft&&ue.forceSinglePass===!1?(ue.side=an,ue.needsUpdate=!0,I.renderBufferDirect(ge,W,ce,ue,T,Be),ue.side=Yi,ue.needsUpdate=!0,I.renderBufferDirect(ge,W,ce,ue,T,Be),ue.side=Ft):I.renderBufferDirect(ge,W,ce,ue,T,Be),T.onAfterRender(I,W,ge,ce,ue,Be)}function Er(T){let W=0;for(let ge of T)ge.texture!==null&&W++;return W}function $i(T,W,ge){W.isScene!==!0&&(W=xe);let ce=G.get(T),ue=w.state.lights,Be=w.state.shadowsArray,$e=ue.state.version,Oe=Z.getParameters(T,ue.state,Be,W,ge,w.state.lightProbeGridArray),qe=Z.getProgramCacheKey(Oe),Qe=ce.programs;ce.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?W.environment:null,ce.fog=W.fog;let at=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ce.envMap=M.get(T.envMap||ce.environment,at),ce.envMapRotation=ce.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Qe===void 0&&(T.addEventListener("dispose",nt),Qe=new Map,ce.programs=Qe,ce.programVariants=new Map);let ut=Qe.get(qe);if(ut!==void 0){if(ce.currentProgram===ut&&ce.lightsStateVersion===$e)return Qh(T,Oe),ut}else Oe.uniforms=Z.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,ge,Oe),T.onBeforeCompile(Oe,I),ut=Z.acquireProgram(Oe,qe),Qe.set(qe,ut),ce.uniforms=Oe.uniforms;let Ke=ce.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ke.clippingPlanes=L.uniform),Qh(T,Oe),ce.needsLights=Wd(T),ce.lightsStateVersion=$e,ce.needsLights&&(Ke.ambientLightColor.value=ue.state.ambient,Ke.lightProbe.value=ue.state.probe,Ke.sunLights.value=ue.state.sun,Ke.sunLightShadows.value=ue.state.sunShadow,Ke.directionalLights.value=ue.state.directional,Ke.directionalLightShadows.value=ue.state.directionalShadow,Ke.spotLights.value=ue.state.spot,Ke.spotLightShadows.value=ue.state.spotShadow,Ke.rectAreaLights.value=ue.state.rectArea,Ke.ltc_1.value=ue.state.rectAreaLTC1,Ke.ltc_2.value=ue.state.rectAreaLTC2,Ke.pointLights.value=ue.state.point,Ke.pointLightShadows.value=ue.state.pointShadow,Ke.hemisphereLights.value=ue.state.hemi,Ke.sunShadowMatrix.value=ue.state.sunShadowMatrix,Ke.sunShadowCascade.value=ue.state.sunShadowCascade,Ke.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,Ke.spotLightMatrix.value=ue.state.spotLightMatrix,Ke.spotLightMap.value=ue.state.spotLightMap,Ke.pointShadowMatrix.value=ue.state.pointShadowMatrix),ce.numLightProbeGrids=Er(w.state.lightProbeGridArray),ce.currentProgram=ut,ce.uniformsList=null,ut}function br(T,W,ge,ce,ue){let Be=G.get(T),$e=Be.currentProgram.id+","+ce+","+ue,Oe=Be.programVariants.get($e);return Oe===void 0?(Oe=$i(T,W,ge),Be.programVariants.set($e,Oe)):(Be.currentProgram=Oe,Be.uniformsList=null,Be.outputColorSpace=ce,Be.toneMapping=ue),Oe}function jh(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=cr.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Qh(T,W){let ge=G.get(T);ge.outputColorSpace=W.outputColorSpace,ge.batching=W.batching,ge.batchingColor=W.batchingColor,ge.instancing=W.instancing,ge.instancingColor=W.instancingColor,ge.instancingMorph=W.instancingMorph,ge.skinning=W.skinning,ge.morphTargets=W.morphTargets,ge.morphNormals=W.morphNormals,ge.morphColors=W.morphColors,ge.morphTargetsCount=W.morphTargetsCount,ge.numClippingPlanes=W.numClippingPlanes,ge.numIntersection=W.numClipIntersection,ge.vertexAlphas=W.vertexAlphas,ge.vertexTangents=W.vertexTangents,ge.toneMapping=W.toneMapping}function Gd(T,W,ge,ce,ue){W.isScene!==!0&&(W=xe),Y.resetTextureUnits();let Be=W.fog,$e=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial?W.environment:null,Oe=le===null?I.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:dt.workingColorSpace,qe=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial&&!ce.envMap||ce.isMeshPhongMaterial&&!ce.envMap,Qe=M.get(ce.envMap||$e,qe),at=ce.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,ut=!!ge.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Ke=!!ge.morphAttributes.position,ft=!!ge.morphAttributes.normal,Bt=!!ge.morphAttributes.color,At=ci;ce.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(At=I.toneMapping);let bt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,cn=bt!==void 0?bt.length:0,je=G.get(ce),gn=w.state.lights;if(fe===!0&&(X===!0||T!==he)){let Dt=T===he&&ce.id===re;L.setState(ce,T,Dt)}let yt=!1,Ki=!1;ce.version===je.__version?je.needsLights&&je.lightsStateVersion!==gn.state.version||ue.isBatchedMesh&&je.batching===!1||!ue.isBatchedMesh&&je.batching===!0||ue.isBatchedMesh&&je.batchingColor===!0&&ue._colorsTexture===null||ue.isBatchedMesh&&je.batchingColor===!1&&ue._colorsTexture!==null||ue.isInstancedMesh&&je.instancing===!1||!ue.isInstancedMesh&&je.instancing===!0||ue.isSkinnedMesh&&je.skinning===!1||!ue.isSkinnedMesh&&je.skinning===!0||ue.isInstancedMesh&&je.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&je.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&je.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&je.instancingMorph===!1&&ue.morphTexture!==null||je.envMap!==Qe||ce.fog===!0&&je.fog!==Be||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==L.numPlanes||je.numIntersection!==L.numIntersection)||je.vertexAlphas!==at||je.vertexTangents!==ut||je.morphTargets!==Ke||je.morphNormals!==ft||je.morphColors!==Bt||je.morphTargetsCount!==cn||je.numLightProbeGrids!==Er(w.state.lightProbeGridArray)?yt=!0:(je.outputColorSpace!==Oe||je.toneMapping!==At)&&(Ki=!0):(yt=!0,je.__version=ce.version);let hn=je.currentProgram;(yt===!0||Ki===!0)&&(hn=Ki===!0?br(ce,W,ue,Oe,At):$i(ce,W,ue),H&&ce.isNodeMaterial&&H.onUpdateProgram(ce,hn,je));let Ya=!1,Ui=!1,ji=!1,gt=hn.getUniforms(),en=je.uniforms;if(Se.useProgram(hn.program)&&(Ya=!0,Ui=!0,ji=!0),ce.id!==re&&(re=ce.id,Ui=!0),Ya||he!==T){Se.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),gt.setValue(z,"projectionMatrix",T.projectionMatrix),gt.setValue(z,"viewMatrix",T.matrixWorldInverse);let $t=gt.map.cameraPosition;$t!==void 0&&$t.setValue(z,Le.setFromMatrixPosition(T.matrixWorld)),Ze.logarithmicDepthBuffer&&gt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&gt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),he!==T&&(he=T,Ui=!0,ji=!0)}if(je.needsLights&&(gn.state.sunShadowMap.length>0&&gt.setValue(z,"sunShadowMap",gn.state.sunShadowMap,Y),gn.state.directionalShadowMap.length>0&&gt.setValue(z,"directionalShadowMap",gn.state.directionalShadowMap,Y),gn.state.spotShadowMap.length>0&&gt.setValue(z,"spotShadowMap",gn.state.spotShadowMap,Y),gn.state.pointShadowMap.length>0&&gt.setValue(z,"pointShadowMap",gn.state.pointShadowMap,Y)),ue.isSkinnedMesh){gt.setOptional(z,ue,"bindMatrix"),gt.setOptional(z,ue,"bindMatrixInverse");let Dt=ue.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),gt.setValue(z,"boneTexture",Dt.boneTexture,Y))}ue.isBatchedMesh&&(gt.setOptional(z,ue,"batchingTexture"),gt.setValue(z,"batchingTexture",ue._matricesTexture,Y),gt.setOptional(z,ue,"batchingIdTexture"),gt.setValue(z,"batchingIdTexture",ue._indirectTexture,Y),gt.setOptional(z,ue,"batchingColorTexture"),ue._colorsTexture!==null&&gt.setValue(z,"batchingColorTexture",ue._colorsTexture,Y));let Zn=ge.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&K.update(ue,ge,hn),(Ui||je.receiveShadow!==ue.receiveShadow)&&(je.receiveShadow=ue.receiveShadow,gt.setValue(z,"receiveShadow",ue.receiveShadow)),(ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial)&&ce.envMap===null&&W.environment!==null&&(en.envMapIntensity.value=W.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=ry()),Ui){if(gt.setValue(z,"toneMappingExposure",I.toneMappingExposure),je.needsLights&&Vd(en,ji),Be&&ce.fog===!0&&F.refreshFogUniforms(en,Be),F.refreshMaterialUniforms(en,ce,Me,we,w.state.transmissionRenderTarget[T.id]),je.needsLights&&je.numLightProbeGrids>0){let Dt=S,$t=0;for(let di of w.state.lightProbeGridArray)di.texture!==null&&(Dt.textures[$t]=di.texture,Dt.min[$t]=di.boundingBox.min,Dt.max[$t]=di.boundingBox.max,Dt.resolution[$t]=di.resolution,$t++);for(let di in Dt)Dt[di].length=$t;en.probesSH.value=Dt.textures,en.probesMin.value=Dt.min,en.probesMax.value=Dt.max,en.probesResolution.value=Dt.resolution}cr.upload(z,jh(je),en,Y)}if(ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(cr.upload(z,jh(je),en,Y),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&gt.setValue(z,"center",ue.center),gt.setValue(z,"modelViewMatrix",ue.modelViewMatrix),gt.setValue(z,"normalMatrix",ue.normalMatrix),gt.setValue(z,"modelMatrix",ue.matrixWorld),ce.uniformsGroups!==void 0){let Dt=ce.uniformsGroups;for(let $t=0,di=Dt.length;$t<di;$t++){let tu=Dt[$t];oe.update(tu,hn),oe.bind(tu,hn)}}return hn}function Vd(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.sunLights.needsUpdate=W,T.sunLightShadows.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function Wd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(T,W,ge){let ce=G.get(T);ce.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),G.get(T.texture).__webglTexture=W,G.get(T.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:ge,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){let ge=G.get(T);ge.__webglFramebuffer=W,ge.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,ge=0){le=T,te=W,$=ge;let ce=null,ue=!1,Be=!1;if(T){let Oe=G.get(T);if(Oe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(z.FRAMEBUFFER,Oe.__webglFramebuffer),j.copy(T.viewport),Ie.copy(T.scissor),Ne=T.scissorTest,Se.viewport(j),Se.scissor(Ie),Se.setScissorTest(Ne),re=-1;return}else if(Oe.__webglFramebuffer===void 0)Y.setupRenderTarget(T);else if(Oe.__hasExternalTextures)Y.rebindTextures(T,G.get(T.texture).__webglTexture,G.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let at=T.depthTexture;if(Oe.__boundDepthTexture!==at){if(at!==null&&G.has(at)&&(T.width!==at.image.width||T.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(T)}}let qe=T.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Be=!0);let Qe=G.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qe[W])?ce=Qe[W][ge]:ce=Qe[W],ue=!0):T.samples>0&&Y.useMultisampledRTT(T)===!1?ce=G.get(T).__webglMultisampledFramebuffer:Array.isArray(Qe)?ce=Qe[ge]:ce=Qe,j.copy(T.viewport),Ie.copy(T.scissor),Ne=T.scissorTest}else j.copy(Pe).multiplyScalar(Me).floor(),Ie.copy(Ce).multiplyScalar(Me).floor(),Ne=De;if(ge!==0&&(ce=J),Se.bindFramebuffer(z.FRAMEBUFFER,ce)&&Se.drawBuffers(T,ce),Se.viewport(j),Se.scissor(Ie),Se.setScissorTest(Ne),ue){let Oe=G.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+W,Oe.__webglTexture,ge)}else if(Be){let Oe=W;for(let qe=0;qe<T.textures.length;qe++){let Qe=G.get(T.textures[qe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+qe,Qe.__webglTexture,ge,Oe)}}else if(T!==null&&ge!==0){let Oe=G.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Oe.__webglTexture,ge)}re=-1};function eu(T){let W=G.get(T);return(W.__readFormat!==T.format||W.__readType!==T.type)&&(W.__readFormat=T.format,W.__readType=T.type,W.__formatReadable=Ze.textureFormatReadable(T.format),W.__typeReadable=Ze.textureTypeReadable(T.type)),W}this.readRenderTargetPixels=function(T,W,ge,ce,ue,Be,$e,Oe=0){if(!(T&&T.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=G.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&$e!==void 0&&(qe=qe[$e],Array.isArray(qe)&&(qe=qe[0])),qe){Se.bindFramebuffer(z.FRAMEBUFFER,qe);try{let Qe=T.textures[Oe],at=Qe.format,ut=Qe.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Oe);let Ke=eu(Qe);if(Ke.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-ce&&ge>=0&&ge<=T.height-ue&&z.readPixels(W,ge,ce,ue,ae.convert(at),ae.convert(ut),Be)}finally{let Qe=le!==null?G.get(le).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(T,W,ge,ce,ue,Be,$e,Oe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=G.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&$e!==void 0&&(qe=qe[$e],Array.isArray(qe)&&(qe=qe[0])),qe)if(W>=0&&W<=T.width-ce&&ge>=0&&ge<=T.height-ue){Se.bindFramebuffer(z.FRAMEBUFFER,qe);let Qe=T.textures[Oe],at=Qe.format,ut=Qe.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Oe);let Ke=eu(Qe);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ft),z.bufferData(z.PIXEL_PACK_BUFFER,Be.byteLength,z.STREAM_READ),z.readPixels(W,ge,ce,ue,ae.convert(at),ae.convert(ut),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Bt=le!==null?G.get(le).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,Bt);let At=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Lf(z,At,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ft),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Be),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ft),z.deleteSync(At),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,ge=0){let ce=Math.pow(2,-ge),ue=Math.floor(T.image.width*ce),Be=Math.floor(T.image.height*ce),$e=W!==null?W.x:0,Oe=W!==null?W.y:0;Y.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,ge,0,0,$e,Oe,ue,Be),Se.unbindTexture()},this.copyTextureToTexture=function(T,W,ge=null,ce=null,ue=0,Be=0){let $e,Oe,qe,Qe,at,ut,Ke,ft,Bt,At=T.isCompressedTexture?T.mipmaps[Be]:T.image;if(ge!==null)$e=ge.max.x-ge.min.x,Oe=ge.max.y-ge.min.y,qe=ge.isBox3?ge.max.z-ge.min.z:1,Qe=ge.min.x,at=ge.min.y,ut=ge.isBox3?ge.min.z:0;else{let gt=Math.pow(2,-ue);$e=Math.floor(At.width*gt),Oe=Math.floor(At.height*gt),T.isDataArrayTexture?qe=At.depth:T.isData3DTexture?qe=Math.floor(At.depth*gt):qe=1,Qe=0,at=0,ut=0}ce!==null?(Ke=ce.x,ft=ce.y,Bt=ce.z):(Ke=0,ft=0,Bt=0);let bt=ae.convert(W.format),cn=ae.convert(W.type),je;W.isData3DTexture?(Y.setTexture3D(W,0),je=z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Y.setTexture2DArray(W,0),je=z.TEXTURE_2D_ARRAY):(Y.setTexture2D(W,0),je=z.TEXTURE_2D),Se.activeTexture(z.TEXTURE0),Se.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),Se.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Se.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);let gn=Se.getParameter(z.UNPACK_ROW_LENGTH),yt=Se.getParameter(z.UNPACK_IMAGE_HEIGHT),Ki=Se.getParameter(z.UNPACK_SKIP_PIXELS),hn=Se.getParameter(z.UNPACK_SKIP_ROWS),Ya=Se.getParameter(z.UNPACK_SKIP_IMAGES);Se.pixelStorei(z.UNPACK_ROW_LENGTH,At.width),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At.height),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,Qe),Se.pixelStorei(z.UNPACK_SKIP_ROWS,at),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,ut);let Ui=T.isDataArrayTexture||T.isData3DTexture,ji=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){let gt=G.get(T),en=G.get(W),Zn=G.get(gt.__renderTarget),Dt=G.get(en.__renderTarget);Se.bindFramebuffer(z.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let $t=0;$t<qe;$t++)Ui&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,G.get(T).__webglTexture,ue,ut+$t),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,G.get(W).__webglTexture,Be,Bt+$t)),z.blitFramebuffer(Qe,at,Qe+$e,at+Oe,Ke,ft,Ke+$e,ft+Oe,z.DEPTH_BUFFER_BIT,z.NEAREST);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ue!==0||T.isRenderTargetTexture||G.has(T)){let gt=G.get(T),en=G.get(W);Se.bindFramebuffer(z.READ_FRAMEBUFFER,N),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let Zn=0;Zn<qe;Zn++)Ui?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gt.__webglTexture,ue,ut+Zn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gt.__webglTexture,ue),ji?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,en.__webglTexture,Be,Bt+Zn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,en.__webglTexture,Be),ue!==0?z.blitFramebuffer(Qe,at,Qe+$e,at+Oe,Ke,ft,Ke+$e,ft+Oe,z.COLOR_BUFFER_BIT,z.NEAREST):ji?z.copyTexSubImage3D(je,Be,Ke,ft,Bt+Zn,Qe,at,$e,Oe):z.copyTexSubImage2D(je,Be,Ke,ft,Qe,at,$e,Oe);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ji?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(je,Be,Ke,ft,Bt,$e,Oe,qe,bt,cn,At.data):W.isCompressedArrayTexture?z.compressedTexSubImage3D(je,Be,Ke,ft,Bt,$e,Oe,qe,bt,At.data):z.texSubImage3D(je,Be,Ke,ft,Bt,$e,Oe,qe,bt,cn,At):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Be,Ke,ft,$e,Oe,bt,cn,At.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Be,Ke,ft,At.width,At.height,bt,At.data):z.texSubImage2D(z.TEXTURE_2D,Be,Ke,ft,$e,Oe,bt,cn,At);Se.pixelStorei(z.UNPACK_ROW_LENGTH,gn),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,yt),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,Ki),Se.pixelStorei(z.UNPACK_SKIP_ROWS,hn),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,Ya),Be===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&z.generateMipmap(je),Se.unbindTexture()},this.initRenderTarget=function(T){G.get(T).__webglFramebuffer===void 0&&Y.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Y.setTextureCube(T,0):T.isData3DTexture?Y.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Y.setTexture2DArray(T,0):Y.setTexture2D(T,0),Se.unbindTexture()},this.resetState=function(){te=0,$=0,le=null,Se.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Yl=class{};var Oa=new B;function Wn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Oa.copy(e),Oa[n]=0,Oa.normalize();let c=.5*a/(a+o),h=1-Oa.angleTo(i)/l;return Math.sign(Oa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var on=class i extends dn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,h=new B(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,_=u.length/6,x=new B,p=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/_)){case 0:x.set(1,0,0),d[v+0]=Wn(x,c,"z","y",r,n),d[v+1]=1-Wn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-Wn(x,c,"z","y",r,n),d[v+1]=1-Wn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-Wn(x,c,"x","z",r,e),d[v+1]=Wn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-Wn(x,c,"x","z",r,e),d[v+1]=1-Wn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-Wn(x,c,"x","y",r,e),d[v+1]=1-Wn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=Wn(x,c,"x","y",r,e),d[v+1]=1-Wn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Sd(i,e,t={}){let{t:n=0,eye:s=1,mouth:r=1,gx:a=0,gy:o=0,bg:l="#04070c",glow:c=!0,ink:h="#8df5ff",mouthInk:u=h,halo:f="#12d6ff"}=t;if(i.save(),i.setTransform(i.canvas.width/1024,0,0,i.canvas.height/650,0,0),i.fillStyle=l,i.fillRect(0,0,1024,650),i.lineCap=i.lineJoin="round",i.fillStyle=i.strokeStyle=h,c&&(i.shadowColor=f,i.shadowBlur=34*i.canvas.width/1024),e.eyes==="battery")ly(i,n,s);else if(e.eyes!=="none")for(let d of[-1,1])i.save(),i.translate(512+d*200+a,268+o),i.scale(1.18,1.18*Math.max(.04,s)),ay(i,e.eyes,d,n),i.restore();i.save(),i.translate(512+a*.7,452+o*.6),i.scale(1.3*(.6+.4*r),1.3*Math.max(.04,r)),i.fillStyle=i.strokeStyle=u,oy(i,e.mouth,n),i.restore(),i.restore()}function Ed(i,e){i.beginPath(),e.forEach(([t,n],s)=>s?i.lineTo(t,n):i.moveTo(t,n)),i.stroke()}function xs(i,e,t,n,s){i.beginPath(),i.ellipse(e,t,n,s,0,0,Math.PI*2),i.fill()}function ay(i,e,t,n){switch(i.lineWidth=30,e==="wink"&&(e=t<0?"round":"chev"),e){case"round":xs(i,0,0,82,92),Md(i,.9);break;case"big":xs(i,0,0,92,98),Md(i,1);break;case"arc":i.beginPath(),i.arc(0,34,72,Math.PI*1.08,Math.PI*1.92),i.stroke();break;case"closed":i.beginPath(),i.arc(0,-28,70,Math.PI*.12,Math.PI*.88),i.stroke();break;case"chev":Ed(i,[[-52*-t,-48],[48*-t,0],[-52*-t,48]].map(([s,r])=>[s*1,r]));break;case"angry":case"focus":{let s=e==="angry";i.scale(t,1),i.beginPath(),i.moveTo(-92,s?8:6),i.lineTo(94,s?-78:-42),i.bezierCurveTo(108,s?30:34,60,s?84:58,0,s?80:54),i.bezierCurveTo(-50,s?78:52,-84,50,-92,s?8:6),i.fill();break}case"heart":{let s=1.05+.1*Math.sin(n*Math.PI*3);i.scale(s,s),i.fillStyle="#ff5a5f",i.shadowColor="#ff3040",i.beginPath(),i.moveTo(0,88),i.bezierCurveTo(-150,-10,-92,-128,0,-48),i.bezierCurveTo(92,-128,150,-10,0,88),i.fill(),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,.35)",xs(i,-46,-40,20,14);break}}}function Md(i,e){i.save(),i.shadowBlur=0,i.fillStyle="rgba(255,255,255,.75)",xs(i,26*e,-38*e,20*e,24*e),i.restore()}function oy(i,e,t){switch(i.lineWidth=20,e){case"open":case"laugh":{let n=e==="laugh"?1.15+.22*Math.sin(t*Math.PI*8):1;i.beginPath(),i.moveTo(-62,-32),i.quadraticCurveTo(0,-22,62,-32),i.bezierCurveTo(66,24*n,36,60*n,0,60*n),i.bezierCurveTo(-36,60*n,-66,24*n,-62,-32),i.fill();break}case"smile":i.beginPath(),i.arc(0,-42,56,Math.PI*.15,Math.PI*.85),i.stroke();break;case"frown":i.beginPath(),i.arc(0,46,54,Math.PI*1.17,Math.PI*1.83),i.stroke();break;case"o":xs(i,0,0,24,30);break;case"gasp":xs(i,0,6,38,50+4*Math.sin(t*Math.PI*3));break;case"flat":Ed(i,[[-36,0],[36,0]]);break;case"hmm":i.beginPath(),i.moveTo(-48,20),i.bezierCurveTo(-20,-26,24,-14,50,4),i.stroke();break;case"sleep":xs(i,0,0,24+5*Math.sin(t*Math.PI/2),12+8*(1+Math.sin(t*Math.PI/2)));break}}function ly(i,e,t){i.save(),i.translate(512,315),i.scale(1,Math.max(.04,t));let n=470,s=230;i.lineWidth=18,i.strokeStyle="#eafcff",i.beginPath(),i.roundRect(-n/2,-s/2,n,s,46),i.stroke(),i.fillStyle="#eafcff",i.beginPath(),i.roundRect(n/2+16,-44,28,88,14),i.fill();let r=Math.floor(e%4/.8);i.shadowColor="#4dff3a";for(let a=0;a<4;a++)i.globalAlpha=a<r?1:a===r?.35+.35*Math.sin(e*8):.13,i.fillStyle="#6bea3b",i.beginPath(),i.roundRect(-n/2+26+a*106,-s/2+26,98,s-52,18),i.fill();i.globalAlpha=1,i.fillStyle="#fff",i.shadowColor="rgba(0,60,0,.6)",i.beginPath(),[[16,-84],[-50,14],[-6,14],[-18,84],[52,-20],[6,-20]].forEach(([a,o],l)=>l?i.lineTo(a,o):i.moveTo(a,o)),i.closePath(),i.fill(),i.restore()}var cy=Math.PI*2,Zl=()=>({y:0,x:0,rx:0,ry:0,rz:0,sq:0,t:[0,0,0],tp:[0,0,0],h:[0,0,0],hp:[0,0,0],lh:[-.56,.06,.1],rh:[.56,.06,.1],lhs:"t",rhs:"t",le:[-1,0,-.5],re:[1,0,-.5],lf:[-.23,.12,.07],rf:[.23,.12,.07],lfr:[0,-.2,0],rfr:[0,.2,0],lk:[-.2,.3,1],rk:[.2,.3,1],point:0}),Vt=i=>e=>{let t=(e%4+4)%4,n=(a,o=0)=>Math.sin(cy*(a*t/4+o)),s=a=>{let o=a*t/4%1;return 4*o*(1-o)},r=(a,o)=>{let l=Math.min(1,Math.max(0,(t-a)/(o-a)));return l*l*(3-2*l)};return Object.assign(Zl(),i({t,S:n,hop:s,ease:r}))},fr=[{id:"happy",name:"Happy",face:{eyes:"arc",mouth:"open"},fx:["sparkL"],pose:Vt(({S:i})=>({sq:.025*i(4),h:[.02*i(4),0,.09*i(2)],t:[0,0,.04*i(2)],hp:[0,.015*i(4,-.1),0],lh:[-.58-.04*i(2),.09+.05*i(4),.1],rh:[.58-.04*i(2),.09+.05*i(4),.1]}))},{id:"excited",name:"Excited",face:{eyes:"chev",mouth:"laugh"},fx:["sparkR","waves"],pose:Vt(({S:i,hop:e})=>{let t=e(5),n=Math.min(1,t*1.6);return{y:.5*t,sq:.1*t-.1*Math.max(0,1-t*4),rz:.06*i(2.5*2/5*1),h:[-.06,0,-.1+.06*i(5)],t:[-.05,0,.03*i(5)],lh:[-.76,.66+.1*i(10),.46],rh:[.76,.66+.1*i(10,.5),.46],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12-.05*n,.1+.16*n],rf:[.28,.12+.05*n,.05-.1*n],lfr:[-.75*n,-.2,0],rfr:[.5*n,.25,0]}})},{id:"laughing",name:"Laughing",face:{eyes:"chev",mouth:"laugh"},fx:["sparkL","sparkR"],pose:Vt(({S:i})=>({tp:[0,-.15+.02*i(12),-.05],t:[-.16+.05*i(12),0,.05*i(2)],rz:.05*i(2),sq:.02*i(12,.25),h:[-.16+.07*i(12,.1),0,.22+.06*i(2)],hp:[0,.02*i(12),0],lh:[-.5,-.02,.28],rh:[.1,.22+.03*i(12),.5],re:[1,-.2,.2],lf:[-.3,.2,.52],rf:[.32,.2+.04*Math.max(0,i(6)),.52],lfr:[-1.25,-.25,0],rfr:[-1.25,.25,0]}))},{id:"winking",name:"Winking",face:{eyes:"wink",mouth:"smile"},fx:["sparkPoint"],pose:Vt(({S:i})=>({sq:.015*i(4),t:[0,.1,-.04],h:[.02,.08,-.1+.05*i(2)],rh:[.8,.42+.03*i(4),.45],re:[.6,-1,0],point:1,lh:[-.56,.08,.08]}))},{id:"cool",name:"Cool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:["star"],pose:Vt(({S:i})=>({sq:.012*i(2),t:[-.06,0,.02*i(2)],h:[-.04+.05*i(4),.1*i(1),.06],lh:[.2,.3,.46],rh:[-.22,.36,.56],le:[-1,-1.1,.6],re:[1,-1.1,.7],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*i(4),.3,0]}))},{id:"thinking",name:"Thinking",face:{eyes:"round",mouth:"hmm",look:[26,-34]},fx:["question"],pose:Vt(({S:i})=>({sq:.012*i(2),t:[.03,0,.03],h:[0,.1+.06*i(1),.16+.04*i(1,.2)],rh:[.12+.02*i(4),-.62,.6],rhs:"h",re:[.9,-.9,.2],lh:[.12,.22,.5],le:[-1,-.4,.3],rfr:[-.15-.15*i(4),.25,0]}))},{id:"curious",name:"Curious",face:{eyes:"round",mouth:"o",look:[10,-8]},fx:["sparkR"],pose:Vt(({S:i})=>({tp:[0,-.04,-.28],t:[.62,0,.03*i(2)],h:[-.02+.03*i(2),.14*i(1),.17*i(1,.12)],hp:[0,-.02+.015*i(4),.02],lh:[-.24,.15,.55],rh:[.24,.15,.55],lhs:"r",rhs:"r",le:[-1,0,0],re:[1,0,0],lf:[-.4,.12,-.15],rf:[.4,.12,-.15],lfr:[0,-.5,0],rfr:[0,.5,0]}))},{id:"surprised",name:"Surprised",face:{eyes:"big",mouth:"gasp"},fx:["exclaim"],pose:Vt(({S:i,hop:e})=>{let t=e(2)**3;return{y:.1*t,sq:.04*t,t:[-.08,0,0],h:[-.05,0,.02*i(16)],hp:[0,.03,0],lh:[-.47,-.52+.01*i(16),.72],rh:[.47,-.52+.01*i(16),.72],lhs:"h",rhs:"h",le:[-1,-.7,.3],re:[1,-.7,.3]}})},{id:"angry",name:"Angry",face:{eyes:"angry",mouth:"frown"},fx:["cloud"],pose:Vt(({S:i})=>{let e=Math.max(0,i(4))**2;return{sq:-.02+.01*i(16),x:.008*i(24),t:[.1,0,.02*i(24)],h:[.12,.02*i(24),-.05*i(2)],hp:[0,-.04,.02],lh:[-.62,0+.04*i(4),.16],rh:[.62,0-.04*i(4),.16],le:[-1,.5,-.5],re:[1,.5,-.5],lf:[-.28,.12,.09],rf:[.28,.12+.16*e,.1],rfr:[-.3*e,.2,0]}})},{id:"sad",name:"Sad",face:{eyes:"closed",mouth:"frown"},fx:["tear"],pose:Vt(({S:i})=>({tp:[0,-.16,-.12],t:[.16,0,0],sq:.012*i(2),h:[.2+.03*i(2),.04*i(1),.02],hp:[0,-.03,.02],lh:[-.12,.36,.56],rh:[.13,.33,.6],lhs:"r",rhs:"r",le:[-1,.2,.2],re:[1,.2,.2],lf:[-.17,.12,.42],rf:[.17,.12,.42],lfr:[0,-.1,0],rfr:[0,.1,0],lk:[0,1,.8],rk:[0,1,.8]}))},{id:"sleepy",name:"Sleepy",face:{eyes:"closed",mouth:"sleep"},fx:["zzz"],pose:Vt(({S:i})=>({x:-.02,tp:[.62,.07+.012*i(1),-.1],t:[.25,0,1.28],sq:.018*i(1),h:[.02,0,.14+.02*i(1)],hp:[-.46,-.33+.02*i(1,-.1),.15],lh:[-.12,.14,.86],rh:[.8,.3,.36],lhs:"r",rhs:"r",le:[1,.2,.6],re:[0,.6,1],lf:[1.06,.16,.22],rf:[1.1,.16,-.16],lfr:[.5,1.3,0],rfr:[.5,1.5,0],lk:[0,0,1],rk:[0,1,0]}))},{id:"love",name:"In Love",face:{eyes:"heart",mouth:"smile"},fx:["hearts"],pose:Vt(({S:i})=>({sq:.02*i(4),rz:.04*i(2),t:[0,0,.05*i(2)],h:[.03,.05*i(1),.12*i(2,.05)],lh:[-.38,-.56,.72],rh:[.38,-.56,.72],lhs:"h",rhs:"h",le:[-1,-.8,.2],re:[1,-.8,.2],rf:[.22,.12+.05*Math.max(0,i(2)),.05]}))},{id:"celebrating",name:"Celebrating",face:{eyes:"arc",mouth:"open"},props:["hat"],fx:["confetti"],pose:Vt(({S:i,hop:e})=>{let t=e(4),n=i(2),s=Math.max(0,n),r=Math.max(0,-n);return{y:.26*t,sq:.06*t-.07*Math.max(0,1-t*4),rz:.1*n,ry:.25*i(1),t:[-.03,0,.06*n],h:[-.03,0,-.13*n],lh:[-.76,.56+.16*i(4),.44],rh:[.76,.56+.16*i(4,.5),.44],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12+.1*s,.07+.26*s],rf:[.25,.12+.1*r,.07+.26*r],lfr:[-.8*s,-.2,0],rfr:[-.8*r,.2,0]}})},{id:"working",name:"Coding",face:{eyes:"focus",mouth:"flat",look:[0,26]},props:["laptop"],fx:[],pose:Vt(({S:i})=>({ry:-.5,tp:[0,-.15,-.16],t:[.14,0,0],sq:.008*i(2),h:[.08+.02*i(8),.18+.09*i(1),.03*i(2)],lh:[-.22,.2+.035*i(16),.66],rh:[.22,.2+.035*i(16,.5),.66],lhs:"r",rhs:"r",le:[-1,.2,0],re:[1,.2,0],lf:[-.42,.14,.3],rf:[.42,.14,.3],lfr:[-.3,-.6,0],rfr:[-.3,.6,0]}))},{id:"charging",name:"Charging",face:{eyes:"battery",mouth:"none"},props:["cable"],fx:["sparkR"],pose:Vt(({S:i})=>({sq:.022*i(2),h:[.02*i(2),.04*i(1),.03*i(2,.1)],hp:[0,.015*i(2),0],lh:[-.56,.07+.02*i(2),.08],rh:[.56,.07+.02*i(2),.08]}))}],Jl=[{id:"wave",face:{eyes:"round",mouth:"smile"},fx:["sparkL"],pose:Vt(({S:i,hop:e})=>({y:.05*e(4),sq:.03*i(4),rz:.04,t:[0,0,.1+.03*i(2)],h:[0,-.04,.1+.04*i(2)],rh:[.84+.2*i(6),.8-.1*i(6),.42],re:[1,-1.2,0],lh:[-.6,.1+.03*i(4),.12]}))},{id:"juggle",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:Vt(({S:i})=>({sq:.025*i(8),t:[-.03,0,.04*i(4)],h:[-.05+.03*i(8),.07*i(2),.08*i(4)],lh:[-.66,.2+.1*i(8),.44],rh:[.66,.2+.1*i(8,.5),.44],le:[-1,-.6,-.3],re:[1,-.6,-.3],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*i(8),.3,0]}))},{id:"leap",face:{eyes:"arc",mouth:"laugh"},fx:[],pose:Vt(({S:i})=>({sq:.05,h:[-.06,0,.04*i(4)],lh:[-.8,.62,.4],rh:[.8,.62,.4],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.28,.2,.28],rf:[.28,.14,-.12],lfr:[-.6,-.2,0],rfr:[.6,.2,0]}))},{id:"toss",face:{eyes:"round",mouth:"open"},fx:[],pose:i=>{let e=Math.min(1,i/.22),t=Math.min(1,Math.max(0,(i-.2)/.22)),n=t*t*(3-2*t);return Object.assign(Zl(),{y:.1*Math.sin(Math.PI*t),sq:-.06*e*(1-t)+.05*t,ry:.2,t:[-.08*e+.2*n,.25*n-.1*e,.04],h:[.02,.1,.04],rh:[.7-.05*e+.15*n,.75*e-.3*n,.3+.35*n],re:[1,-1,0],lh:[-.62,.1+.2*n,.1]})}},{id:"present",face:{eyes:"round",mouth:"smile"},fx:["sparkR"],pose:Vt(({S:i})=>({ry:.28,sq:.02*i(4),t:[0,.15,-.06],h:[-.04,.12,-.05+.04*i(2)],rh:[.84+.04*i(4),.46+.1*i(4),.4],re:[.8,-1,0],point:1,lh:[-.6,.14+.04*i(4),.14]}))}],bd=Vt(({S:i})=>({tp:[0,-.12+.02*i(4),0],ry:.3,t:[.04,.1,-.08+.05*i(2)],sq:.015*i(4),h:[0,.1,.06-.05*i(2)],lh:[-.84,.36+.14*i(2),.12],rh:[.84,.36-.14*i(2),.3],le:[-1,-.6,0],re:[1,-.6,0],lf:[-.42,.12,0],rf:[.42,.12,.06],lfr:[0,-.5,0],rfr:[0,.5,0],lk:[-.7,.3,.8],rk:[.7,.3,.8]}));Jl.push({id:"surf",face:{eyes:"round",mouth:"open"},fx:[],pose:bd},{id:"surfcool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:bd});Jl.push({...fr.find(i=>i.id==="celebrating"),id:"win",props:[],fx:["sparkL","sparkR"]});var Hh={happy:["#1e7ccb","#5ae1ff",1],excited:["#7b3fe4","#d9a6ff",5],laughing:["#0d8a7b","#8dffd8",3],winking:["#9a3bb5","#ffb0f2",1.5],cool:["#34507a","#7fd4ff",.7],thinking:["#6a43b5","#b9a5ff",.6],curious:["#4c5fd6","#a9c4ff",1.2],surprised:["#c4412f","#ffc2a0",6],angry:["#b3161f","#ff7a5c",4],sad:["#3f6180","#9cc3dd",.25],sleepy:["#2a3590","#8c93ff",.2],love:["#b0305f","#ffa6cd",1.2],celebrating:["#ad2fb3","#ffc4f4",5],working:["#14634f","#5dffc0",.8],charging:["#2a8a35","#b6ff8a",2]};var hy={happy:["#d96c00","#ffd65c"],excited:["#e0312b","#ffb13d"],laughing:["#c9940a","#ffe98a"],winking:["#c93a4a","#ffb487"],cool:["#70412a","#ffb35c"],thinking:["#8f3d4f","#ffb48f"],curious:["#b8641a","#ffd48a"],surprised:["#d1263b","#ffc27a"],angry:["#a80f12","#ff6a3c"],sad:["#75564a","#dcae8c"],sleepy:["#57264a","#e08a6a"],love:["#bf2350","#ffa3a0"],celebrating:["#c22a78","#ffc46b"],working:["#6b3a12","#ffb03a"],charging:["#55851f","#e2ff8a"]},ln={blue:{brand:"#00b6d6",skin:"#00b6d6",sheen:1,coat:.22,film:!0,sole:"#0a86b4",dark:"#141c2e",glow:"#0b3550",glowE:"#3fe3ff",shine:"#bff4ff",shineE:"#8fe9ff",frame:"#232c44",frame2:"#4a5878",screen:"#05222e",screenE:"#19b9e6",slate:"#5a6886",gold:"#ffab00",goldE:"#ff9500",hatA:"#1177c9",hatB:"#59c8ff",ink:"#8df5ff",mouth:"#8df5ff",halo:"#12d6ff",bounce:"#1d8fc4",rim:"#9feaff",shade:["#04062e","#040526"],rays:Hh},orange:{brand:"#FF8303",skin:"#e87300",sheen:.2,coat:.1,film:!1,sole:"#a84a00",dark:"#26242a",glow:"#4a2006",glowE:"#ffa02e",shine:"#ffe9b0",shineE:"#ffc04d",frame:"#3a2f2a",frame2:"#6b5648",screen:"#2e1505",screenE:"#f08a19",slate:"#5c5a62",gold:"#ffb515",goldE:"#ff9500",hatA:"#e8391c",hatB:"#ff9a3c",ink:"#ffe68f",mouth:"#ffb84a",halo:"#ff9412",bounce:"#FF8303",rim:"#ffd9a0",shade:["#380306","#2a0206"],rays:Object.fromEntries(Object.entries(Hh).map(([i,e])=>[i,[...hy[i],e[2]]]))}};var Qt=(i=0,e=0,t=0)=>new B(i,e,t),$l=i=>new B(i[0],i[1],i[2]),jl=(i,e,t)=>i+(e-i)*t,dy=(i,e,t)=>i.map((n,s)=>jl(n,e[s],t)),kh=i=>1+2.2*(i-1)**3+1.2*(i-1)**2,py=(i,e,t)=>new nn().setFromEuler(new Hn(i,e,t)),ys=2.6,Dn={a:.98,b:.71,c:.76},vs={x:.755,y:.49,cy:-.02,n:3.2};function Ba(i,e,t,n,s=72){let r=new Rt(1,s,Math.round(s*.7)),a=r.attributes.position,o=r.attributes.normal,l=Qt();for(let c=0;c<a.count;c++){let h=a.getX(c),u=a.getY(c),f=a.getZ(c),d=(Math.abs(h/i)**n+Math.abs(u/e)**n+Math.abs(f/t)**n)**(-1/n);a.setXYZ(c,h*d,u*d,f*d);let _=(x,p)=>Math.sign(x)*Math.abs(x*d/p)**(n-1)/p;l.set(_(h,i),_(u,e),_(f,t)).normalize(),o.setXYZ(c,l.x,l.y,l.z)}return r}var pr=(i,e)=>Dn.c*Math.max(0,1-Math.abs(i/Dn.a)**ys-Math.abs(e/Dn.b)**ys)**(1/ys);function Ad(i,e=1){let t=Math.cos(i),n=Math.sin(i),s=2/vs.n;return[Math.sign(t)*Math.abs(t)**s*vs.x*e,Math.sign(n)*Math.abs(n)**s*vs.y*e]}function my(){let t=[],n=[],s=[],r=[],a=Qt();for(let l=0;l<=24;l++)for(let c=0;c<=128;c++){let[h,u]=Ad(c/128*Math.PI*2,l/24),f=u+vs.cy,d=pr(h,f);t.push(h,f,d+.012),n.push(h/(2*vs.x)+.5,u/(2*vs.y)+.5);let _=(x,p)=>Math.sign(x)*Math.abs(x/p)**(ys-1)/p;if(a.set(_(h,Dn.a),_(f,Dn.b),_(d,Dn.c)).normalize(),s.push(a.x,a.y,a.z),l<24&&c<128){let x=l*129+c,p=x+128+1;r.push(x,p,x+1,p,p+1,x+1)}}let o=new vt;return o.setAttribute("position",new st(t,3)),o.setAttribute("normal",new st(s,3)),o.setAttribute("uv",new st(n,2)),o.setIndex(r),o}function mr(i,e=48){return new ls(i.map(([t,n])=>new be(t,n)),e)}function Kl(i,e,t=!1,n=64){return new cs(new li(i.map(s=>Qt(...s)),t,"centripetal"),n,e,12,t)}function Td(i,e){let t=new Xe;return i.forEach((n,s)=>{let r=new Ge(new Rt(e,16,12));if(r.position.set(...n),t.add(r),!s)return;let a=Qt(...i[s-1]),o=Qt(...n),l=new Ge(new Ut(e,e,a.distanceTo(o),16));l.position.copy(a).lerp(o,.5),l.quaternion.setFromUnitVectors(Qt(0,1,0),o.clone().sub(a).normalize()),t.add(l)}),t}var dr=(i,e)=>(i.traverse(t=>{t.isMesh&&(t.material=e,t.castShadow=!0)}),i),Ql=class{constructor(e,t,n,s,r,a=7){this.L=s,this.n=a,this.bones=[];for(let x=0;x<a;x++){let p=new Js;p.name=`${e}_${x}`,p.position.y=-s*x/(a-1),t.add(p),this.bones.push(p)}let o=[],l=26,c=r(0),h=r(1);for(let x=0;x<=8;x++){let p=x/8*Math.PI/2;o.push([Math.max(1e-4,c*Math.sin(p)),c*Math.cos(p)])}for(let x=1;x<=l;x++)o.push([r(x/l),-s*x/l]);for(let x=1;x<=8;x++){let p=x/8*Math.PI/2;o.push([Math.max(1e-4,h*Math.cos(p)),-s-h*Math.sin(p)])}let u=mr(o.reverse(),28),f=u.attributes.position,d=[],_=[];for(let x=0;x<f.count;x++){let p=Math.min(a-1.0001,Math.max(0,-f.getY(x)/s*(a-1))),m=Math.floor(p),v=p-m,E=v*v*(3-2*v);d.push(m,m+1,0,0),_.push(1-E,E,0,0)}u.setAttribute("skinIndex",new ss(d,4)),u.setAttribute("skinWeight",new st(_,4)),this.mesh=new Jr(u,n),this.mesh.name=e,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),t.updateMatrixWorld(!0),this.mesh.bind(new $r(this.bones))}pose(e,t,n){let s=t.clone().sub(e),r=s.length(),a=s.clone().normalize(),o=n.clone().addScaledVector(a,-n.dot(a));o.lengthSq()<1e-6&&o.set(0,0,1),o.normalize();let l=Math.sqrt(Math.max(0,(this.L/2)**2-(r/2)**2))*.95+.02,c=e.clone().lerp(t,.5).addScaledVector(o,l*1.7),h=Qt(),u=Qt(0,-1,0),f=new nn,d=new nn;for(let _=0;_<this.n;_++){let x=_/(this.n-1),p=1-x;this.bones[_].position.set(0,0,0).addScaledVector(e,p*p).addScaledVector(c,2*x*p).addScaledVector(t,x*x),h.set(0,0,0).addScaledVector(c,2*p).addScaledVector(e,-2*p).addScaledVector(t,2*x).addScaledVector(c,-2*x).normalize(),d.setFromUnitVectors(u,h),f.premultiply(d),u.copy(h),this.bones[_].quaternion.copy(f)}return u.clone()}};function bn(){let i={skin:new pt({name:"skin",color:"#00b6d6",roughness:.4,clearcoat:.22,clearcoatRoughness:.35}),sole:new pt({name:"sole",color:"#0a86b4",roughness:.6}),dark:new pt({name:"dark",color:"#141c2e",roughness:.3,clearcoat:.8,clearcoatRoughness:.25}),glow:new It({name:"glow",color:"#0b3550",emissive:"#3fe3ff",emissiveIntensity:1.1}),gold:new pt({name:"gold",color:"#ffab00",roughness:.35,clearcoat:.5,emissive:"#ff9500",emissiveIntensity:.22}),red:new pt({color:"#ff2f45",roughness:.25,clearcoat:.8,emissive:"#ff1030",emissiveIntensity:.15}),blue:new pt({color:"#1496dd",roughness:.4,clearcoat:.4}),water:new pt({color:"#3fd0ff",roughness:.1,clearcoat:1,emissive:"#1aa9f0",emissiveIntensity:.3}),slate:new pt({color:"#5a6886",roughness:.45}),shine:new It({color:"#bff4ff",emissive:"#8fe9ff",emissiveIntensity:.6}),screen:new It({color:"#05222e",emissive:"#19b9e6",emissiveIntensity:.6}),frame:new It({color:"#232c44",roughness:.7}),white:new It({color:"#f4fbff",roughness:.5})},e=new Xe;e.name="Mascot";let t=new Xe;t.name="Rig",e.add(t);let n=(q,G,Y,M)=>{let g=new Ge(G,Y);return g.castShadow=g.receiveShadow=!0,M&&(g.name=M),q.add(g),g},s=new Xe;s.name="Torso",t.add(s);let r=Ba(.43,.46,.39,2.25,56);{let q=r.attributes.position;for(let M=0;M<q.count;M++){let g=1-.2*(q.getY(M)/.46);q.setX(M,q.getX(M)*g),q.setZ(M,q.getZ(M)*g)}r.computeVertexNormals();let G=r.attributes.normal,Y=r.parameters.widthSegments+1;for(let M=0;M*Y<G.count;M++){let g=M*Y,P=g+Y-1,Q=Qt().fromBufferAttribute(G,g).add(Qt().fromBufferAttribute(G,P)).normalize();G.setXYZ(g,Q.x,Q.y,Q.z),G.setXYZ(P,Q.x,Q.y,Q.z)}}let a=n(s,r,i.skin,"Body");a.position.y=.29;let o=Qt(0,.64,0),l=Qt(.3,.47,.02),c=Qt(.2,.06,.02),h=.3,u=.6,f=new Xe;f.name="Head",t.add(f);let d=new Xe;d.name="Skull",d.position.y=u,f.add(d);let _=n(d,Ba(Dn.a,Dn.b,Dn.c,ys,96),i.skin,"Shell"),x=document.createElement("canvas");x.width=720,x.height=Math.round(720*650/1024);let p=x.getContext("2d",{willReadFrequently:!0}),m=new yn(x);m.colorSpace=Ht,m.generateMipmaps=!1,m.minFilter=tn;let v=new pt({name:"face",color:"#020306",roughness:.3,specularIntensity:.45,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:1}),E=n(d,my(),v,"Screen");E.castShadow=!1;let S=[];for(let q=0;q<160;q++){let[G,Y]=Ad(q/160*Math.PI*2),M=Y+vs.cy;S.push([G,M,pr(G,M)+.004])}n(d,Kl(S,.052,!0,320),i.skin,"Rim");let A=[];for(let q of[-1,1]){let G=new Xe;G.name=q<0?"Ear_L":"Ear_R",G.position.set(q*(Dn.a-.03),-.04,0),G.rotation.z=-q*Math.PI/2,d.add(G),n(G,mr([[1e-4,-.06],[.3,-.06],[.335,-.02],[.335,.06],[.305,.105],[.25,.125],[1e-4,.125]]),i.dark);let Y=n(G,new vn(.185,.03,16,56),i.glow);Y.rotation.x=Math.PI/2,Y.position.y=.125,n(G,mr([[1e-4,.155],[.09,.15],[.13,.12]].reverse()),i.dark);let M=new Xe;M.name=q<0?"Antenna_L":"Antenna_R";let g=q*.5;M.position.set(g,Dn.b*(1-Math.abs(g/Dn.a)**ys)**(1/ys)-.02,0),d.add(M),n(M,mr([[1e-4,.09],[.045,.085],[.075,.04],[.1,-.02],[.1,-.06]].reverse()),i.dark),n(M,new Ut(.024,.028,.2,14),i.dark).position.y=.14,n(M,new Rt(.085,28,20),i.dark).position.y=.27,A.push({g:M,s:q,base:-q*.2,x:0,z:0,vx:0,vz:0})}let w={},y={},b={},U={};for(let q of["l","r"]){let G=q==="l"?-1:1,Y=q.toUpperCase();w[q+"a"]=new Ql("Arm_"+Y,t,i.skin,.56,Z=>jl(.15,.132,Z)),w[q+"l"]=new Ql("Leg_"+Y,t,i.skin,.34,Z=>jl(.185,.155,Z),5);let M=new Xe;M.name="Hand_"+Y,t.add(M),n(M,Ba(.17,.17,.145,2.2,32),i.skin).position.y=-.05,U[q]=[];for(let Z=0;Z<3;Z++){let F=new Xe;F.name=`Finger_${Y}${Z}`,F.position.set((Z-1)*.082,-.125,0),F.rotation.z=(Z-1)*.16,n(F,new qt(.068,.05,8,18),i.skin).position.y=-.015,M.add(F),U[q].push(F)}let g=n(M,new qt(.052,.08,8,18),i.skin,"Thumb_"+Y);g.position.set(-G*.145,-.03,.02),g.rotation.z=-G*.75,y[q]=M;let P=new Xe;P.name="Foot_"+Y,t.add(P),n(P,Ba(.195,.125,.25,2.5,40),i.skin).position.z=.03,n(P,Ba(.135,.02,.18,2.3,32),i.sole).position.set(0,-.116,.03),b[q]=P}let I,O={},H=(q,G,Y)=>{let M=new Xe;M.name="Prop_"+q,Y(M),M.visible=!1,G.add(M),O[q]={g:M,k:0}};H("glasses",d,q=>{let Y=["########################","########################",".##########..##########.",".##########..##########.","..########....########..","...######......######..."],M=new Set(["1,3","1,4","2,4","2,5","2,7","3,5","3,6","3,8","1,15","1,16","2,16","2,17","2,19","3,17","3,18","3,20"]),g=new dn(.062*1.01,.062*1.01,.07),P=[i.frame,i.shine];Y.forEach((Q,Z)=>[...Q].forEach((F,C)=>{if(F!=="#")return;let D=(C-11.5)*.062,L=.24-Z*.062,ee=new Ge(g,P[M.has(`${Z},${C}`)?1:0]);ee.castShadow=!0,ee.position.set(D,L,pr(D,L)+.06),ee.rotation.y=Math.atan2(pr(D-.02,L)-pr(D+.02,L),.04),q.add(ee)}))}),H("hat",d,q=>{let G=document.createElement("canvas");G.width=16,G.height=128;let Y=G.getContext("2d"),M=new yn(G);M.colorSpace=Ht,I=g=>{for(let P=0;P<5;P++)Y.fillStyle=P%2?g.hatB:g.hatA,Y.fillRect(0,P*25.6,16,26);M.needsUpdate=!0},I(ln.blue),n(q,new na(.27,.6,40,1,!0),new pt({map:M,roughness:.4,side:Ft})).position.y=.3,n(q,new Rt(.085,24,18),i.gold).position.y=.62,q.position.set(.16,Dn.b-.05,.02),q.rotation.z=-.2}),H("laptop",t,q=>{n(q,new on(.96,.045,.56,4,.02),i.slate).position.set(0,.03,.78),n(q,new on(.86,.012,.28,2,.005),i.dark).position.set(0,.056,.74);let Y=new Xe;Y.position.set(0,.05,1.07),Y.rotation.x=.28,q.add(Y),n(Y,new on(.96,.54,.04,4,.02),i.slate).position.y=.27;let M=n(Y,new pn(.88,.46),i.screen);M.position.set(0,.27,-.022),M.rotation.y=Math.PI}),H("cable",t,q=>{n(q,Kl([[.18,.42,-.36],[.42,.42,-.52],[.72,.3,-.42],[.82,.12,-.15],[.66,.045,.06],[.9,.045,.3],[1.5,.045,.2],[2.1,.045,-.5]],.042,!1,120),i.dark);let G=n(q,new Ut(.09,.07,.16,24),i.dark);G.position.set(.18,.42,-.36),G.rotation.set(Math.PI/2,0,-.5)});let J=new Xe;J.name="FX",t.add(J);let N={},k=(q,G)=>{let Y=new Xe;Y.visible=!1,J.add(Y),N[q]={g:Y,k:0,...G(Y)}},te=(q,G,Y,M)=>g=>{let P=[-.55,0,.55].map(Q=>{let Z=n(g,new qt(.04,.16,8,16),i.gold);Z.receiveShadow=!1;let F=M+Q;return Z.userData={ang:F},Z.rotation.z=F-Math.PI/2,Z});return g.position.set(q,G,Y),{tick(Q){P.forEach((Z,F)=>{let C=(Q*1.5+F*.12)%1,D=.16+.12*C;Z.position.set(Math.cos(Z.userData.ang)*D,Math.sin(Z.userData.ang)*D,0);let L=Math.sin(Math.PI*C)**.6;Z.scale.setScalar(.35+.65*L)})}}};k("sparkL",te(-1.18,.42,.1,2.75)),k("sparkR",te(1.02,.72,.1,.75)),k("sparkPoint",te(1.12,-.42,.6,.5)),k("waves",q=>{let G=[0,1,2].map(Y=>{let M=.2+Y*.09,g=n(q,new vn(M,.018,10,30,1.5),i.white);return g.rotation.z=Math.PI-.75,g});return q.position.set(-1.12,.05,0),{tick(Y){G.forEach((M,g)=>M.scale.setScalar(.85+.2*Math.sin(Y*9-g*1.2)))}}});let $=[],le=(q,G)=>($.push(G),q.add(G),G);k("question",q=>{let G=new Xe;G.add(new Ge(Kl([[-.14,.2,0],[-.1,.32,0],[.02,.37,0],[.14,.3,0],[.15,.18,0],[.04,.08,0],[0,-.04,0]],.05)));for(let[Y,M,g]of[[-.14,.2,.05],[0,-.04,.05],[0,-.17,.062]]){let P=new Ge(new Rt(g,20,16));P.position.set(Y,M,0),G.add(P)}return le(q,dr(G,i.gold)),q.position.set(.98,.82,.1),{tick(Y){G.position.y=.05*Math.sin(Y*2.5),G.userData.rz=-.15+.15*Math.sin(Y*1.8)}}}),k("exclaim",q=>{let G=new Xe;G.add(new Ge(mr([[1e-4,-.02],[.04,0],[.055,.06],[.1,.36],[.085,.42],[1e-4,.45]],28)));let Y=new Ge(new Rt(.065,20,16));return Y.position.y=-.13,G.add(Y),le(q,dr(G,i.gold)),q.position.set(1.02,.72,.1),{tick(M){let g=M*1.5%1;G.scale.setScalar(1+.2*Math.exp(-g*5)*Math.cos(g*20)),G.userData.rz=-.28+.06*Math.sin(M*20)*Math.exp(-g*4)}}}),k("star",q=>{let G=new Xt;G.moveTo(0,.26);for(let[g,P,Q,Z]of[[.04,.04,.2,0],[.04,-.04,0,-.26],[-.04,-.04,-.2,0],[-.04,.04,0,.26]])G.quadraticCurveTo(g,P,Q,Z);let Y=new Ge(new sn(G,{depth:.04,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:4})),M=new Xe;return Y.position.z=-.02,M.add(Y),le(q,dr(M,i.gold)),q.position.set(1.2,.55,.15),{tick(g){let P=g*.7%1;M.scale.setScalar(.25+.8*Math.sin(Math.PI*P)),M.userData.rz=P*1.5}}}),k("cloud",q=>{let G=[];for(let M=0;M<80;M++){let g=M/80*Math.PI*2,P=.2+.065*Math.abs(Math.sin(g*2.5));G.push([Math.cos(g)*P*1.15,Math.sin(g)*P,0])}let Y=new Xe;return Y.add(new Ge(Kl(G,.026,!0,160))),Y.add(Td([[-.16,-.22,0],[-.24,-.32,0]],.026)),le(q,dr(Y,i.white)),q.position.set(1.02,.8,.1),{tick(M){Y.scale.setScalar(1+.1*Math.sin(M*7)),Y.position.x=.015*Math.sin(M*31)}}}),k("tear",q=>{let G=[0,1].map(Y=>{let M=n(q,mr([[1e-4,-.075],[.04,-.068],[.066,-.035],[.07,0],[.045,.06],[.02,.11],[1e-4,.16]],24),i.water);return M.userData.i=Y,M});return{head:!0,tick(Y){G.forEach((M,g)=>{let P=(Y/2+g*.5)%1,Q=g?-.37:.37,Z=-.08-.42*P*P;M.position.set(Q,Z,pr(Q,Z)+.06-.02*P),M.scale.setScalar(P<.2?P/.2:Math.max(.001,1-Math.max(0,(P-.85)/.15)))})}}}),k("zzz",q=>{let G=[0,1,2].map(()=>le(q,dr(Td([[-.1,.11,0],[.1,.11,0],[-.1,-.11,0],[.1,-.11,0]],.032),i.gold)));return q.position.set(.6,.5,.1),{tick(Y){G.forEach((M,g)=>{let P=(Y/4+g/3)%1;M.position.set(.55*P+.06*Math.sin(P*9),.95*P,0),M.scale.setScalar((.5+.75*P)*Math.min(1,P*6,(1-P)*5)),M.userData.rz=-.2+.2*Math.sin(P*8)})}}}),k("hearts",q=>{let G=new Xt;G.moveTo(0,-.2),G.bezierCurveTo(-.34,.04,-.2,.3,0,.12),G.bezierCurveTo(.2,.3,.34,.04,0,-.2);let Y=new sn(G,{depth:.06,bevelEnabled:!0,bevelSize:.035,bevelThickness:.05,bevelSegments:6,curveSegments:20});Y.translate(0,0,-.03);let M=[0,1,2,3].map(()=>{let g=new Xe;return g.add(new Ge(Y)),le(q,dr(g,i.red))});return{tick(g){M.forEach((P,Q)=>{let Z=(g/4+Q/4)%1,F=Q%2?-1:1;P.position.set(F*(1+.14*Math.sin(Z*8+Q)),.25+1*Z,.15),P.scale.setScalar((.55+Q%3*.2)*Math.min(1,Z*6,(1-Z)*5)),P.userData.rz=F*-.25+.2*Math.sin(Z*9)})}}}),k("confetti",q=>{let Y=["#ffab00","#ff3d71","#7c4dff","#2fd15b","#18c5f4","#ff7a1a"],M=new Gt(new qt(.026,.06,4,10),new It({roughness:.4}),70);M.frustumCulled=!1,q.add(M);let g=Array.from({length:70},(Q,Z)=>{let F=C=>{let D=Math.sin(Z*127.1+C*311.7)*43758.5;return D-Math.floor(D)};return M.setColorAt(Z,new We(Y[Z%Y.length])),[F(1),F(2),F(3),F(4)]}),P=new _t;return{ground:!0,tick(Q){g.forEach(([Z,F,C,D],L)=>{let ee=(Q/4*(1+L%2)+D)%1,R=Z*6.283,K=.8+1.1*F;P.position.set(Math.cos(R)*K+.1*Math.sin(Q*3+L),3-3*ee,Math.sin(R)*K*.8),P.rotation.set(Q*3*(C+.3)+L,Q*2+L,Q*4*F),P.scale.setScalar(Math.min(1,ee*8,(1-ee)*8)),P.updateMatrix(),M.setMatrixAt(L,P.matrix)}),M.instanceMatrix.needsUpdate=!0}}}),J.traverse(q=>{q.castShadow=q.receiveShadow=!1});let re=["y","x","rx","ry","rz","sq","point"],he=["t","tp","h","hp","le","re","lf","rf","lfr","rfr","lk","rk"],j=fr[0],Ie=j.face,Ne=0,ne=null,de=1,Ee=9,we=0,Me=0,ve=2,et={x:0,y:0},Pe={x:0,y:0},Ce=0,De=null,ie="",ye=new nn;function fe(q){t.position.set(q.x,q.y,0),t.rotation.set(q.rx,q.ry+Ce,q.rz);let G=q.sq+we;t.scale.set(1-G*.55,1+G,1-G*.55),s.position.set(q.tp[0],h+q.tp[1],q.tp[2]),s.rotation.set(...q.t),s.updateMatrix(),f.position.copy(o).applyMatrix4(s.matrix).add($l(q.hp)),f.rotation.set(q.h[0]+Pe.y,q.h[1]+Pe.x,q.h[2]),f.updateMatrix()}let X=(q,G)=>{let Y=$l(q);return G==="t"&&Y.applyMatrix4(s.matrix),G==="h"&&Y.add(Qt(0,u,0)).applyMatrix4(f.matrix),Y};function _e(q){for(let G of["l","r"]){let Y=G==="l"?-1:1,M=Qt(l.x*Y,l.y,l.z).applyMatrix4(s.matrix),g=q[G+"hw"],Q=w[G+"a"].pose(M,g,$l(q[G+"e"])).clone().negate(),Z=g.clone().sub(M).setY(0).add(Qt(0,0,.6)).normalize(),F=Q.clone().cross(Z);F.lengthSq()<1e-4&&F.set(1,0,0),F.normalize();let C=F.clone().cross(Q).normalize();y[G].quaternion.setFromRotationMatrix(new ot().makeBasis(F,Q,C)),y[G].position.copy(g);let D=G==="r"?q.point:0;U[G].forEach((R,K)=>R.scale.set(1,K===0&&D?1+1.5*D:1-.3*D,1)),b[G].position.set(...q[G+"f"]),b[G].rotation.set(...q[G+"fr"],"YXZ"),b[G].updateMatrix();let L=Qt(c.x*Y,c.y,c.z).applyMatrix4(s.matrix),ee=Qt(0,.03,-.06).applyMatrix4(b[G].matrix);w[G+"l"].pose(L,ee,$l(q[G+"k"]))}}let Le=(q,G)=>(q.lhw=X(q.lh,q.lhs),q.rhw=X(q.rh,q.rhs),q);function Te(q){let G={x:f.rotation.z*1,z:f.rotation.x*1,y:t.position.y};for(let Y of A){Y.px??=G.x,Y.pz??=G.z,Y.py??=G.y,Y.vx+=-(G.x-Y.px)*26-Y.x*160*q,Y.vz+=-(G.z-Y.pz)*26-Y.z*160*q-(G.y-Y.py)*8;let M=Math.exp(-6*q);Y.vx*=M,Y.vz*=M,Y.x=lr.clamp(Y.x+Y.vx*q,-.6,.6),Y.z=lr.clamp(Y.z+Y.vz*q,-.6,.6),Y.px=G.x,Y.pz=G.z,Y.py=G.y,Y.g.rotation.set(Y.z,0,Y.base+Y.x)}}let xe={ink:new We,mouth:new We,halo:new We},He=[[i.skin.color,"skin"],[i.sole.color,"sole"],[i.dark.color,"dark"],[i.slate.color,"slate"],[i.gold.color,"gold"],[i.gold.emissive,"goldE"],[i.glow.color,"glow"],[i.glow.emissive,"glowE"],[i.frame.color,"frame"],[i.shine.color,"shine"],[i.shine.emissive,"shineE"],[i.screen.color,"screen"],[i.screen.emissive,"screenE"],[xe.ink,"ink"],[xe.mouth,"mouth"],[xe.halo,"halo"]].map(([q,G])=>({c:q,key:G,from:new We,to:new We})),ze=1,z,ke=!1,Ye=q=>{for(let G of He)G.c.lerpColors(G.from,G.to,q)},Ze={theme(q,G=!1){let Y=ln[q];z=Y.brand,ze=G?1:0,I(Y),i.skin.specularIntensity=Y.sheen,i.skin.clearcoat=Y.coat,i.skin.toneMapped!==Y.film&&(i.skin.toneMapped=Y.film,i.skin.needsUpdate=!0);for(let M of He)M.from.copy(M.c),M.to.set(Y[M.key]);G&&Ye(1)},object:e,emotions:fr,pickables:[_,E,a],head:f,get emotion(){return j.id},set(q,G=!1){let Y=fr.find(M=>M.id===q)??Jl.find(M=>M.id===q);Y&&(ne=G?null:De,de=G?1:0,Ee=G?9:0,j=Y,Ne=0,G?Ie=j.face:Me-=1.3)},talk(q){ke=q},still(){we=Me=0},poke(){Me+=Me>0?2:3.2,ve=.01},twirl(){Ze.twirling||(Ze.twirling=1e-4)},lookAt(q,G){et.x=q,et.y=G},update(q,G){if(q=Math.min(Math.max(q,0),.05),Ne+=q,Ee+=q,de=Math.min(1,de+q/.6),Me+=-we*190*q,Me*=Math.exp(-7*q),we=lr.clamp(we+Me*q,-.22,.22),Ze.twirling){Ze.twirling=Math.min(1,Ze.twirling+q/.9);let F=Ze.twirling;Ce=F*F*(3-2*F)*Math.PI*2,F>=1&&(Ze.twirling=0,Ce=0)}ze<1&&(ze=Math.min(1,ze+q/.5),Ye(ze*ze*(3-2*ze)));let Y=j.id==="sleepy"?0:1,M=1-Math.exp(-6*q);Pe.x+=(et.x*.28*Y-Pe.x)*M,Pe.y+=(et.y*.16*Y-Pe.y)*M;let g=j.pose(Ne);if(ne&&de<1){let F=kh(de),C={...g};for(let D of re)C[D]=jl(ne[D],g[D],F);for(let D of he)C[D]=dy(ne[D],g[D],F);fe(C),Le(g);for(let D of["lhw","rhw"]){C[D]=ne[D].clone().lerp(g[D],F);let L=Math.sin(Math.PI*de);C[D].x+=(D==="lhw"?-1:1)*.16*L,C[D].z+=.14*L}_e(C),De=C}else fe(g),Le(g),_e(g),De=g;Te(q);for(let[F,C]of[...Object.entries(O),...Object.entries(N)]){let D=(j.props??[]).includes(F)||(j.fx??[]).includes(F);C.k=lr.clamp(C.k+q*(D?Ee>.2?3.2:0:-7),0,1),C.g.visible=C.k>0,C.g.scale.setScalar(Math.max(.001,D?kh(C.k):C.k)),C.tick&&C.g.visible&&C.tick(Ne)}if(J.position.copy(d.position).applyMatrix4(f.matrix),J.quaternion.identity(),N.tear.g.quaternion.copy(f.quaternion),N.confetti.g.position.copy(J.position).negate(),G){e.updateMatrixWorld(!0);for(let F of $)F.parent.getWorldQuaternion(ye).invert(),F.quaternion.copy(ye).multiply(G.quaternion).multiply(py(0,0,F.userData.rz??0))}let P=1,Q=1;if(Ee<.13?P=Q=1-Ee/.13:(Ie!==j.face&&(Ie=j.face),Ee<.4&&(P=Q=kh((Ee-.13)/.27))),ve-=q,ve<0){let F=-ve/.16;F>=1?ve=1.8+Math.random()*3:["round","big","angry","focus","wink"].includes(Ie.eyes)&&(P*=Math.abs(1-2*F))}let Z=Ie.look??[0,0];Se({t:Ne,eye:P,mouth:Q,gx:Z[0]+Pe.x/.28*34,gy:Z[1]+Pe.y/.16*24})},resetFace(){ie=""},async exportGLB(){let q=j.id,G=[t,s,f,...A.map(C=>C.g),...Object.values(y),...Object.values(b),...U.r,...Object.values(w).flatMap(C=>C.bones)],Y=[],M=24,g=4*M;we=Me=0,Ce=0,Pe.x=Pe.y=0,et.x=et.y=0,Ze.twirling=0;for(let C of fr){Ze.set(C.id,!0);let D=G.map(()=>({p:[],q:[],s:[]})),L=[];for(let R=0;R<g;R++)Ze.update(1/M);for(let R=0;R<=g;R++)R&&Ze.update(1/M),L.push(R/M),G.forEach((K,se)=>{let V=D[se];V.p.push(...K.position.toArray()),V.q.push(...K.quaternion.toArray()),V.s.push(...K.scale.toArray())});let ee=G.flatMap((R,K)=>{let se=[new qi(R.name+".quaternion",L,D[K].q),new Xi(R.name+".position",L,D[K].p)];return(R===t||U.r.includes(R))&&se.push(new Xi(R.name+".scale",L,D[K].s)),se});Y.push(new xa(C.name,4,ee))}Ze.set("happy",!0),Ze.update(.001);let P=[J,...Object.values(O).map(C=>C.g)],Q=P.map(C=>C.visible);P.forEach(C=>{C.visible=!1});let Z=i.skin.color.clone();i.skin.color.set(z);let F=await new Yl().parseAsync(e,{binary:!0,onlyVisible:!0,animations:Y});return i.skin.color.copy(Z),P.forEach((C,D)=>{C.visible=Q[D]}),Ze.set(q,!0),F}};function Se(q){q.ink="#"+xe.ink.getHexString(),q.mouthInk="#"+xe.mouth.getHexString(),q.halo="#"+xe.halo.getHexString();let G=ke?{...Ie,mouth:"open"}:Ie;ke&&(q.mouth*=.22+.5*Math.abs(Math.sin(q.t*11))+.28*Math.abs(Math.sin(q.t*6.3)));let Y=[q.ink,G.eyes,G.mouth,q.eye.toFixed(2),q.mouth.toFixed(2),q.gx.toFixed(0),q.gy.toFixed(0),/laugh|gasp|sleep/.test(Ie.mouth)||/heart|battery/.test(Ie.eyes)?q.t.toFixed(2):""].join();Y!==ie&&(ie=Y,Sd(p,G,q),m.needsUpdate=!0)}return Ze.theme("blue",!0),De=Le(Object.assign(Zl())),Ze}var wn=(i,e)=>new pt({color:new We(i).multiplyScalar(.8),roughness:.42,specularIntensity:.5,clearcoat:.15,clearcoatRoughness:.35,toneMapped:!1,...e}),Gh=new pt({color:"#1d1512",roughness:.25,clearcoat:.6}),gy=new Pt({color:"#ffffff",toneMapped:!1}),za=new It({color:"#b9c0cb",roughness:.25,metalness:.75}),Rd=new It({color:"#f5b52a",roughness:.3,metalness:.5}),wt=(i,e,t,n=0,s=0,r=0)=>{let a=new Ge(e,t);return a.position.set(n,s,r),i.add(a),a},Wh=(i,e=48)=>new ls(i.map(t=>new be(...t)),e);function Ms(i,e,t=0,n=1){let s=new Xe;s.name="Face",s.position.set(0,t,e),s.scale.setScalar(n),i.add(s);let r=[-1,1].map(c=>{let h=new Xe;return h.position.x=c*.12,s.add(h),wt(h,new Rt(.062,20,16),Gh).scale.set(.85,1.1,.5),wt(h,new Rt(.02,12,10),gy,.018,.026,.026),h}),a=wt(s,new vn(.06,.016,8,20,Math.PI*.8),Gh,0,-.06,.008);a.rotation.z=Math.PI*1.1;let o=wt(s,new Rt(.066,20,16),Gh,0,-.1,0);o.scale.set(1,1,.3);let l=Math.random()*4;return(c,h)=>{let u=(c+l)%3.4,f=u<.14?Math.abs(1-u/.07):1;r.forEach(d=>d.scale.set(1+.12*h,Math.max(.08,f)*(1+.15*h),1)),a.visible=h<=.5,o.visible=h>.5}}var Vh=(i,e,t,n=.03)=>wt(i,new cs(new li(t.map(s=>new B(...s))),24,n,10),e);function _y(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,e+"dd"),r.addColorStop(.45,e+"55"),r.addColorStop(1,e+"00"),s.fillStyle=r,s.fillRect(0,0,128,128);let a=new yn(n);a.colorSpace=Ht;let o=wt(i,new pn(t,t),new Pt({map:a,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0}),0,.1,-.3);return o.userData.nohit=!0,o}function xy(i){let e=wn("#ff3346",{emissive:"#ff2036",emissiveIntensity:.1}),t=_y(i,"#ff5a4a",1.7);wt(i,Wh([[1e-4,-.33],[.4,-.33],[.42,-.3],[.42,-.24],[.4,-.2],[.33,-.2],[.33,.14],[.315,.24],[.27,.34],[.2,.41],[.1,.455],[1e-4,.465]]),e),Vh(i,za,[[-.13,-.3,0],[-.14,-.5,0],[-.2,-.66,.06]]),Vh(i,za,[[.13,-.3,0],[.14,-.5,0],[.19,-.74,.06]]);let n=Ms(i,.325,.06);return(s,r)=>{n(s,r),e.emissiveIntensity=.1+r*(.4+.15*Math.sin(s*9)),t.material.opacity=r*(.85+.15*Math.sin(s*9)),t.scale.setScalar(.7+.35*r)}}function yy(i){let t=new Xe;i.add(t),wt(t,new qt(.29,.42,12,40),wn("#ffc21a")),wt(t,new Ut(.29+.012,.29+.012,.2,48),wn("#2a211d"),0,-.2,0),wt(t,new Ut(.11,.12,.12,28),za,0,.53,0);let n=Ms(t,.29,.12),s=new Xt([[.02,.2],[-.12,-.03],[-.01,-.03],[-.04,-.2],[.12,.05],[.01,.05]].map(a=>new be(...a))),r=[-1,1].map(a=>{let o=wt(i,new sn(s,{depth:.05,bevelSize:.015,bevelThickness:.015,bevelSegments:2}),wn("#ff8303",{emissive:"#ff8303",emissiveIntensity:.35}),a*.55,.12,0);return o.userData.nohit=!0,o});return(a,o)=>{n(a,o),t.scale.set(1-.05*o*Math.sin(a*12),1+.07*o*Math.sin(a*12),1),r.forEach((l,c)=>{let h=o*(.75+.35*Math.sin(a*10+c*3));l.visible=h>.02,l.scale.setScalar(Math.max(.001,h)),l.rotation.z=(c?-1:1)*.25})}}function vy(i){wt(i,new qt(.31,.24,12,40),wn("#2b8cff")),wt(i,new Ut(.318,.318,.08,48),wn("#1660c4"),0,-.1,0).position.y=-.14,wt(i,new Ut(.035,.035,.24,16),za,0,.5,0);let e=new Xe;e.position.y=.6,i.add(e),wt(e,new Rt(.075,20,16),wn("#ffd23a"));for(let r=0;r<3;r++){let a=new Xe;a.rotation.y=r/3*Math.PI*2,e.add(a);let o=wt(a,new Rt(.2,24,16),wn("#ff5a3c"),.26,0,0);o.scale.set(1,.14,.5),o.rotation.x=.35}let t=Ms(i,.31,.08),n=0,s=0;return(r,a)=>{t(r,a);let o=Math.min(.05,Math.max(0,r-s));s=r,n+=o*(.5+26*a),e.rotation.y=n,i.userData.lift=.14*a}}function My(i){let e=new Xe;e.rotation.x=Math.PI/2,i.add(e),wt(e,Wh([[1e-4,-.17],[.38,-.17],[.42,-.12],[.42,.06],[.4,.13],[.33,.17],[1e-4,.17]],56),wn("#8b4dff"));let t=wt(e,new vn(.31,.022,12,56),wn("#c9a8ff"),0,.17,0);t.rotation.x=Math.PI/2;let n=Ms(i,.175,.02),s=[0,1,2,3].map(r=>{let a=wt(i,new vn(.5,.022,10,28,.9),new Pt({color:"#8b4dff",transparent:!0,toneMapped:!1}));return a.rotation.z=(r%2?Math.PI:0)-.45,a.userData.nohit=!0,a});return(r,a)=>{n(r,a),i.userData.shake=.025*a*Math.sin(r*60),s.forEach((o,l)=>{let c=(r*1.6+(l>>1)*.5)%1;o.visible=a>.05,o.scale.setScalar(1+.6*c),o.material.opacity=a*(1-c)})}}function Sy(i){wt(i,new on(.72,.72,.2,5,.09),wn("#12b76a")),wt(i,new on(.52,.52,.06,5,.03),wn("#0a3d2a"),0,0,.1);for(let s=0;s<4;s++)for(let r of[-1,1]){let a=-.24+s*.16;wt(i,new qt(.03,.1,6,12),Rd,r*.41,a,0).rotation.z=Math.PI/2,wt(i,new qt(.03,.1,6,12),Rd,a,r*.41,0)}let e=new Pt({color:"#7dffbe",toneMapped:!1}),t=[-1,1].map(s=>wt(i,new on(.07,.12,.02,3,.01),e,s*.11,.05,.14)),n=wt(i,new vn(.07,.018,8,20,Math.PI*.8),e,0,-.06,.14);return n.rotation.z=Math.PI*1.1,(s,r)=>{let a=(s+1)%3<.12?.15:1;t.forEach((o,l)=>{o.scale.y=a*(1+.3*r*Math.sin(s*14+l*2))}),n.scale.setScalar(1+.35*r),i.userData.wag=.2*r*Math.sin(s*5)}}function Ey(i){wt(i,Wh([[1e-4,-.46],[.16,-.45],[.235,-.36],[.235,-.24],[.19,-.15],[.19,.15],[.235,.24],[.235,.36],[.16,.45],[1e-4,.46]],40),wn("#ffb98a")).rotation.z=Math.PI/2,[[-.31,"#8b4dff",.24],[.31,"#2b8cff",.24],[-.23,"#12b76a",.235],[.23,"#ff3346",.235]].forEach(([n,s,r])=>{wt(i,new Ut(r+.006,r+.006,.05,40),wn(s),n,0,0).rotation.z=Math.PI/2});let e=[-1,1].map(n=>{let s=new Xe;return s.position.x=n*.44,i.add(s),Vh(s,za,[[0,0,0],[n*.16,0,0],[n*.26,.06,0],[n*.3,.24,0]],.028),s}),t=Ms(i,.19,.03,.85);return(n,s)=>{t(n,s),e.forEach((r,a)=>{r.rotation.z=(a?1:-1)*s*.4*Math.sin(n*11)}),i.userData.wag=.14*s*Math.sin(n*7)}}function qn(i){return[["led",xy,.28,"surprised"],["motor",vy,-.24,"cool"],["buzzer",My,.1,"laughing"],["battery",yy,-.3,"love"],["resistor",Ey,-.12,"winking"],["chip",Sy,-.2,"celebrating"]].filter(e=>!i||i===e[0]).map(([e,t,n,s],r)=>{let a=new Xe,o=new Xe,l=[];a.add(o);let c=t(o);return o.traverse(h=>{h.isMesh&&!h.userData.nohit&&(h.userData.part=r,l.push(h))}),{name:e,g:a,body:o,at:new B,tilt:n,mood:s,hit:l,tick:c,power:0,poke:0,pokeV:0}})}var ec=class extends Wt{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new dn;e.deleteAttribute("uv");let t=new It({side:an}),n=new It,s=new Ai(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ge(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Gt(e,n,6),o=new _t;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ge(e,gr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ge(e,gr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ge(e,gr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ge(e,gr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Ge(e,gr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ge(e,gr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function gr(i){return new ga({color:0,emissive:16777215,emissiveIntensity:i})}var Jt=null,tc=null,qh=0;function by(){Jt=new Wl({antialias:!0,alpha:!0,canvas:document.createElement("canvas")}),Jt.setPixelRatio(1),Jt.setSize(2,2,!1),Jt.debug.checkShaderErrors=!1,Jt.toneMapping=ba,Jt.shadowMap.enabled=!0,Jt.shadowMap.type=fs;let i=new ec,e=new hr(Jt);tc=e.fromScene(i,.04).texture,i.dispose(),e.dispose(),Jt.setScissorTest(!0)}function Tn(i){Jt||by(),qh++;let e=i.getContext("2d"),t=1,n=!1,s=!1,r=null,a={env:tc,setPixelRatio(o){t=o},setSize(o,l){let c=Math.round(o*t),h=Math.round(l*t);i.width!==c&&(i.width=c),i.height!==h&&(i.height=h)},render(o,l){if(r=[o,l],!n||s)return;let c=i.width,h=i.height,u=Jt.domElement;(u.width<c||u.height<h)&&Jt.setSize(Math.max(u.width,c),Math.max(u.height,h),!1),Jt.setViewport(0,0,c,h),Jt.setScissor(0,0,c,h),Jt.render(o,l),e.clearRect(0,0,c,h),e.drawImage(u,0,u.height-h,c,h,0,0,c,h)},softStart(o,l){let c=[];o.traverse(f=>{f.visible||(c.push(f),f.visible=!0)});let h=Jt.compileAsync(o,l);c.forEach(f=>{f.visible=!1});let u=()=>{s||(n=!0,r&&a.render(...r))};h.then(u,u)},get ready(){return n},dispose(){s||(s=!0,--qh||setTimeout(()=>{!qh&&Jt&&(tc.dispose(),Jt.dispose(),Jt=tc=null)},2e3))}};return a}var Li=(i,e,t)=>Math.max(e,Math.min(t,i)),wy=i=>i*i*(3-2*i),Cd=i=>1+2.4*(i-1)**3+1.4*(i-1)**2,Pd=["happy","curious","love","happy"],Id=["laughing","love","surprised"],Xh=.042,Ld={w:9.6,h:5.4,bottom:-2.72,me:[0,-1.32,.9],led:[-2.6,.06,.1],resistor:[-3.7,-.95,.2],chip:[-2.3,-1.92,.3],motor:[2.6,.02,0],battery:[3.75,-.95,.1],buzzer:[2.3,-1.95,.3]},Ty={w:5.2,h:8.2,bottom:-2.75,me:[0,-.1,1],led:[-1.72,1.1,.1],motor:[1.8,1.04,0],buzzer:[1.92,-.6,.3],battery:[.1,2.1,-.2],resistor:[.25,-2.12,.4],chip:[-1.88,-.72,.3]};function Ay(i,{theme:e="orange",still:t=!1}={}){let n=ln[e],s=Tn(i);s.setPixelRatio(Math.min(devicePixelRatio,2));let r=new Wt;r.environment=s.env,r.environmentIntensity=.5;let a=new Lt("#ffffff",2.1),o=new Lt(n.rim,1.2);a.position.set(-1.6,5.4,4.4),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=6,a.shadow.normalBias=.03,a.shadow.bias=-4e-4,Object.assign(a.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:14}),o.position.set(3,2,-4),r.add(new rn("#ffffff",n.bounce,.8),a,o);let l=bn();l.theme(e,!0);let c=new Xe,h=new Xe;l.object.position.y=-1.15,h.add(l.object),c.add(h),r.add(c);let u=qn();u.forEach(g=>r.add(g.g));let f=["Ear_L","Ear_R"].map(g=>l.object.getObjectByName(g)),d=40,_=8,x=new Float32Array((d+1)*(_+1)*3),p=x.slice(),m=[];for(let g=0;g<d;g++)for(let P=0;P<_;P++){let Q=g*(_+1)+P,Z=Q+_+1;m.push(Q,Q+1,Z,Z,Q+1,Z+1)}let v=new vt;v.setAttribute("position",new kt(x,3)),v.setAttribute("normal",new kt(p,3)),v.setIndex(m);let E=new Ge(v,new pt({color:"#2b211c",roughness:.4,clearcoat:.4,side:Ft}));E.frustumCulled=!1,r.add(E);let S=new Ge(new qt(.08,.1,8,20),E.material);r.add(S);let A=new Gt(new Rt(.056,14,12),new Pt({color:"#ffc928",toneMapped:!1}),12);A.frustumCulled=!1,r.add(A);let w=new Qs,y=new B,b=new B,U=new B,I=new B,O=new B,H=new _t,J=new B(0,1,0),N=new B(0,0,1),k=-1,te=-1,$=0,le=!1,re=0,he=0,j=1.5,Ie=0,Ne=0,ne=0,de=-1,Ee=!1,we=Ld;function Me(g){let P=k>=0&&$>.01;if(E.visible=S.visible=P,A.visible=P&&le,!P)return;let Q=u[k],Z=Q.at.x<0?-1:1;f[Z<0?0:1].getWorldPosition(w.v0),Q.g.getWorldPosition(w.v3),y.subVectors(w.v0,w.v3).normalize(),w.v3.addScaledVector(y,.4);let F=w.v0.distanceTo(w.v3);w.v1.copy(w.v0).add(b.set(Z*(.3+F*.35),-.1,0)),w.v2.copy(w.v3).addScaledVector(y,F*.45).add(b.set(Z*.15,.05*Math.sin(g*3),0));let C=Math.max(2,Math.round(F/.24));A.count=Math.min(12,C);let D=wy(Li($,0,1));for(let L=0;L<=d;L++){let ee=L/d*D;w.getPoint(ee,y),w.getTangent(ee,U),I.crossVectors(U,N).normalize(),O.crossVectors(I,U);for(let R=0;R<=_;R++){let K=R/_*Math.PI*2,se=Math.cos(K),V=Math.sin(K),ae=(L*(_+1)+R)*3;p[ae]=I.x*se+O.x*V,p[ae+1]=I.y*se+O.y*V,p[ae+2]=I.z*se+O.z*V,x[ae]=y.x+p[ae]*Xh,x[ae+1]=y.y+p[ae+1]*Xh,x[ae+2]=y.z+p[ae+2]*Xh}}v.attributes.position.needsUpdate=v.attributes.normal.needsUpdate=!0,S.position.copy(y),S.quaternion.setFromUnitVectors(J,U);for(let L=0;L<A.count;L++)w.getPoint((L/A.count+g*.55)%1,H.position),H.position.z+=.02,H.updateMatrix(),A.setMatrixAt(L,H.matrix);A.instanceMatrix.needsUpdate=!0}function ve(){k=te,te=-1,$=0,le=!1,j=9,l.set("happy")}function et(g){if(!Ee){if(g===k&&le){j=3.2;return}g===k&&te<0||(te=g,k<0&&ve())}}let Pe=new Et(26,1,.1,60);function Ce(){let g=i.clientWidth,P=i.clientHeight;if(!g||!P)return;s.setSize(g,P,!1),Pe.aspect=g/P,we=Pe.aspect<1.1?Ty:Ld,u.forEach(C=>C.at.set(...we[C.name]));let Q=2*Math.tan(13*Math.PI/180),Z=Math.max(we.h/Q,we.w/(Q*Pe.aspect)),F=we.bottom+Z*Q/2-Math.max(0,Z*Q-we.h)*.3;Pe.position.set(0,F+.3,Z),Pe.lookAt(0,F,0),Pe.updateProjectionMatrix(),Pe.updateMatrixWorld()}let De=new us,ie=new be,ye=[...l.pickables,...u.flatMap(g=>g.hit)],fe=null,X=0,_e=0,Le=g=>{let P=i.getBoundingClientRect();ie.set((g.clientX-P.left)/P.width*2-1,1-(g.clientY-P.top)/P.height*2),De.setFromCamera(ie,Pe);let Q=De.intersectObjects(ye,!1)[0];return Q?Q.object.userData.part??"me":null},Te=g=>{if(fe?.what==="me"){let Q=(g.clientX-fe.x)*.011;fe.x=g.clientX,fe.far+=Math.abs(Q),X+=Q,_e=0;return}if(g.pointerType==="touch")return;let P=g.target===i?Le(g):null;if(de=typeof P=="number"?P:-1,i.style.cursor=P==="me"?"grab":P!=null?"pointer":"",k<0){let Q=i.getBoundingClientRect();l.lookAt(Li((g.clientX-Q.left-Q.width/2)/innerWidth*2.4,-1,1),Li((g.clientY-Q.top-Q.height/2)/innerHeight*2,-1,1))}},xe=g=>{if(g.button||t)return;let P=Le(g);P!=null&&(fe={what:P,x:g.clientX,far:0},i.setPointerCapture(g.pointerId),P==="me"&&(i.style.cursor="grabbing"))},He=g=>{if(!fe)return;let P=fe;if(fe=null,i.style.cursor="",!(g.type!=="pointerup"||P.far>.06)){if(P.what!=="me"){u[P.what].pokeV+=5,et(P.what);return}l.poke(),(k<0||le)&&(l.set(Id[ne++%Id.length]),j=Math.max(j,2.6))}};addEventListener("pointermove",Te),i.addEventListener("pointerdown",xe),i.addEventListener("pointerup",He),i.addEventListener("pointercancel",He);function ze(g){if(re+=g,he+=g,j-=g,k>=0){let P=u[k].at;l.lookAt(Li((P.x-we.me[0])/1.8,-1,1),Li((we.me[1]+.3-P.y)/1.5,-1,1)),Ee||te>=0||j<=0?(le=!1,$-=g*3.2,$<=0&&(k=-1,l.lookAt(0,0),Ee?te=-1:te>=0?ve():(l.set(Pd[Ne++%Pd.length]),j=2.2))):$<1&&($+=g*1.7,$>=1&&($=1,le=!0,j=3.8,u[k].pokeV+=4,l.set(u[k].mood)))}else j<=0&&!Ee&&(te=Ie++%u.length,ve());u.forEach((P,Q)=>{let Z=re,F=Q*1.7,C=t?1:Li((he-.25-Q*.09)/.75,0,1),D=C?Cd(C):0,L=P.body.userData;P.power+=((Ee||le&&k===Q?1:0)-P.power)*(1-Math.exp(-9*g)),P.pokeV+=-P.poke*160*g,P.pokeV*=Math.exp(-7*g),P.poke=Li(P.poke+P.pokeV*g,-.25,.3),P.tick(Z,P.power),P.g.position.set(...we.me).setZ(0).lerp(P.at,.15+.85*D),P.g.position.y+=.07*Math.sin(Z*1.3+F)+(L.lift??0),P.g.position.x+=.04*Math.sin(Z*.9+F*2)+(L.shake??0),P.g.rotation.set(.1+.1*Math.sin(Z*.8+F),-P.at.x*.12+.2*Math.sin(Z*.7+F),P.tilt+.1*Math.sin(Z+F)+(L.wag??0)+(1-C)*3),P.g.scale.setScalar(Math.max(.001,D*(1+P.poke+(de===Q?.08:0))))}),c.scale.setScalar(Math.max(.001,we.me[2]*(t?1:Cd(Li(he/.7,0,1))))),c.position.x=we.me[0],c.position.y=we.me[1]+.06*Math.sin(re*1.5),c.rotation.z=.03*Math.sin(re*1.1),fe?.what!=="me"&&(X=Math.atan2(Math.sin(X),Math.cos(X)),_e+=-X*38*g,_e*=Math.exp(-7*g),X+=_e*g),h.rotation.y=X,l.update(g,Pe),r.updateMatrixWorld(!0),Me(re)}let z=performance.now(),ke=!1,Ye=0,Ze=g=>{let P=Li((g-z)/1e3,0,.05);z=g,s.ready&&ze(P),s.render(r,Pe),ke&&(Ye=requestAnimationFrame(Ze))},Se=g=>{g=g&&!t,g!==ke&&(ke=g,cancelAnimationFrame(Ye),g&&(z=performance.now(),Ye=requestAnimationFrame(Ze)))},q=!0,G=()=>Se(q&&!document.hidden),Y=new ResizeObserver(()=>{Ce(),s.render(r,Pe)}),M=new IntersectionObserver(g=>{q=g[g.length-1].intersectionRatio>.002,G()},{threshold:[0,.002,.01]});return Ce(),l.set("happy",!0),l.still(),ze(t?.05:0),s.render(r,Pe),s.softStart(r,Pe),Y.observe(i),M.observe(i),document.addEventListener("visibilitychange",G),G(),{parts:u.map(g=>g.name),plug:et,all(g){if(g!==Ee){if(Ee=g,t){for(let P=0;P<12;P++)ze(.05);s.render(r,Pe);return}l.set(g?"celebrating":"happy"),g?u.forEach(P=>{P.pokeV+=4}):k<0&&(j=2)}},get state(){return{active:k,lit:le,emotion:l.emotion}},destroy(){Se(!1),Y.disconnect(),M.disconnect(),document.removeEventListener("visibilitychange",G),removeEventListener("pointermove",Te),i.removeEventListener("pointerdown",xe),i.removeEventListener("pointerup",He),i.removeEventListener("pointercancel",He),r.traverse(g=>{g.geometry?.dispose();for(let P of[g.material].flat())P?.dispose?.()}),s.dispose()}}}var Ss=(i,e,t)=>Math.max(e,Math.min(t,i)),Yh=i=>i*i*(3-2*i),Ry=i=>1+2.2*(i-1)**3+1.2*(i-1)**2,Dd={w:9.6,h:5.2,me:[2.15,2.15,1],bot:3.2,s:[1.14,1.1,1.1],bs:.84,up:0},Cy={w:4.6,h:7.6,me:[0,0,-1.06],bot:1.06,s:[1.35,1.2,1],bs:.8,up:.55},Zh=[["motor",-.3,.52,0,Math.PI,.64],["motor2",.3,.52,0,Math.PI,.64],["battery",0,1.24,0,0,1.22],["buzzer",0,1.24,.36,0,.52],["resistor",-1,0,0,0,.78],["resistor2",1,0,0,0,.78],["chip",0,2.36,.02,0,1.42],["led",0,3.17,0,0,.5]],Nd=.2,Ud=.75,Py=Nd*(Zh.length-1)+Ud+.15;function Iy(i,{theme:e="orange",still:t=!1,onBoot:n}={}){let s=ln[e],r=Tn(i);r.setPixelRatio(Math.min(devicePixelRatio,2));let a=new Wt;a.environment=r.env,a.environmentIntensity=.5;let o=new Lt("#ffffff",2.1),l=new Lt(s.rim,1.2);o.position.set(-1.6,7,4.4),o.castShadow=!0,o.shadow.mapSize.set(2048,1024),o.shadow.radius=6,o.shadow.normalBias=.03,o.shadow.bias=-4e-4,Object.assign(o.shadow.camera,{left:-6,right:6,top:5,bottom:-4,near:1,far:16}),l.position.set(3,4,-4),a.add(new rn("#ffffff",s.bounce,.8),o,l);let c=new Ge(new pn(40,5),new ma({color:"#7a3500",opacity:.2}));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,a.add(c);let h=bn();h.theme(e,!0);let u=new Xe,f=new Xe;f.add(h.object),u.add(f),a.add(u);let d=qn(),_=qn().filter(X=>X.name==="motor"||X.name==="resistor");_.forEach(X=>{X.name+="2"});let x=Zh.map(([X])=>[...d,..._].find(_e=>_e.name===X));x.forEach((X,_e)=>{a.add(X.g),X.juggle=d.indexOf(X),X.slot=Zh[_e],X.k=1,X.mark=1,Object.assign(X,{pos:new B,rot:0,size:0,from:{pos:new B,rot:0,size:0}}),X.faces=[],X.body.traverse(Le=>{Le.name==="Face"&&X.faces.push(Le),Le.isMesh&&!Le.userData.nohit&&(Le.castShadow=!0,Le.userData.part=9)})});let p=Dd,m=-1,v=0,E=0,S=0,A=!1,w=0,y=p.me[0],b=p.s[0],U=0,I=0,O=1,H=0,J=0,N={pos:new B,rot:0,size:0},k=(X,_e)=>{let Le=X<0?Math.PI+1:w>.5?.75+.45*Math.sin(_e*9):-1;return k[X]=(k[X]??Le)+(Le-(k[X]??Le))*.25,k[X]};function te(X,_e){let Le=b;if(_e===1&&X.juggle>=0){let Te=(E/2.7+X.juggle/6)%1,xe=3.35;if(Te<.7){let He=Te/.7,ze=Math.PI*He;N.pos.set(1.12*Math.cos(ze)-.3*Math.cos(ze)**9,.95+(xe-.95)*Math.sin(ze)**.85,.5)}else{let He=(Te-.7)/.3;N.pos.set(-.82+1.64*Yh(He),.95-.2*Math.sin(Math.PI*He),.62+.4*Math.sin(Math.PI*He))}N.pos.multiplyScalar(Le).x+=y,N.rot=E*2.2+X.juggle,N.size=.5*Le;return}if(_e===2){let[Te,xe,He,ze,z,ke]=X.slot,Ye=p.bs,Ze=w*(.3+.1*Math.sin(E*2.4));if(N.pos.set(xe,He,ze),N.rot=z,N.size=ke*Ye,Te.startsWith("resistor")){let Se=k(xe,E);N.pos.set(xe*.36+Math.cos(Se)*.44,1.56+Math.sin(Se)*.44,.06),N.rot=xe<0?Se-Math.PI:Se}(Te==="chip"||Te==="led")&&(N.pos.x+=w*.07*Math.sin(E*3.2),N.rot+=w*-.09*Math.sin(E*3.2)),N.pos.multiplyScalar(Ye),N.pos.y+=Ze,N.pos.x+=p.bot;return}N.pos.set(y,1.2*Le,-.3),N.rot=0,N.size=0,_e===1&&N.pos.set(y,3*Le,0)}function $(X,_e=0){if(X===m)return;let Le=m;if(m=X,v=0,S=_e/1e3,A=!1,n?.(null),x.forEach((Te,xe)=>{Te.from.pos.copy(Te.pos),Te.from.rot=Math.atan2(Math.sin(Te.rot),Math.cos(Te.rot)),Te.from.size=Te.size,Te.k=0,Te.wait=X===2?.1+xe*Nd:xe*.05,Te.mark=0,Te.rot=Te.from.rot}),X===0&&Le<0&&(H=0),h.lookAt(0,0),h.set(X<0?"happy":X===0?"wave":X===1?"juggle":"present"),t){for(let Te=0;Te<90;Te++)Ie(.05,!0);r.render(a,le)}}let le=new Et(26,1,.1,60);function re(){let X=i.clientWidth,_e=i.clientHeight;if(!X||!_e)return;r.setSize(X,_e,!1),le.aspect=X/_e,p=le.aspect<1?Cy:Dd;let Le=2*Math.tan(13*Math.PI/180),Te=Math.max(p.h/Le,p.w/(Le*le.aspect)),xe=Te*Le*.5-.5-Math.max(0,Te*Le-p.h)*.32-p.up*.4;le.position.set(0,xe+.5,Te),le.lookAt(0,xe,0),le.updateProjectionMatrix(),le.updateMatrixWorld(),m<0&&(y=p.me[0],b=p.s[0])}let he=new B;function j(){A=!0,h.set("celebrating"),he.set(p.bot,1.5*p.bs,0).project(le),n?.([(he.x+1)/2,(1-he.y)/2]),x.forEach(X=>{X.pokeV+=3})}function Ie(X,_e){E+=X,v+=X,S=Math.max(0,S-X),h.talk(S>0&&!_e);let Le=1-Math.exp(-5*X),Te=p.me[Math.max(0,m)];y+=(Te-y)*Le,b+=(p.s[Math.max(0,m)]-b)*Le,H=Ss(H+(m>=0?X/.75:-X/.3),0,1),u.position.set(y,-3.6*(1-Ry(H))*b,0),u.scale.setScalar(b),u.visible=H>0,I+=-U*38*X,I*=Math.exp(-7*X),U+=I*X,f.rotation.set(0,U+Ss((y-Te)*.5,-.5,.5),Ss((Te-y)*.12,-.15,.15)),m===2&&!A&&v>Py&&j(),w+=((A?1:0)-w)*(1-Math.exp(-4*X)),m===2&&h.lookAt(A?.5:.9,-.1),O=Math.min(1,O+X/.9),x.forEach((xe,He)=>{xe.wait-=X,xe.wait<=0&&(xe.k=Math.min(1,xe.k+X/Ud)),te(xe,m);let ze=Yh(xe.k),z=xe.from;xe.k<1?(xe.pos.lerpVectors(z.pos,N.pos,ze),m===2&&(xe.pos.y+=1.1*Math.sin(Math.PI*ze),xe.pos.z+=.7*Math.sin(Math.PI*ze)),xe.size=z.size+(N.size-z.size)*ze,xe.rot=z.rot+(N.rot+(m===2&&N.size?Math.PI*2:0)-z.rot)*ze):(xe.mark||(xe.mark=1,m===2&&(xe.pokeV+=4,!A&&!_e&&x.forEach((Se,q)=>{q<He&&(Se.pokeV+=1.2)}))),xe.pos.copy(N.pos),xe.rot=N.rot,xe.size=N.size),m===2&&xe.wait>0&&z.size>0&&(xe.pos.y+=.06*Math.sin(E*5+He)),xe.pokeV+=-xe.poke*160*X,xe.pokeV*=Math.exp(-7*X),xe.poke=Ss(xe.poke+xe.pokeV*X,-.25,.3);let ke=m===2?ze:0,Ye=!A||!ke||xe.name==="battery"?0:xe.name==="buzzer"?E%2.2<.9?.8:0:1;xe.power+=(Ye-xe.power)*(1-Math.exp(-9*X)),xe.tick(E,xe.power),xe.faces.forEach(Se=>{Se.visible=ke<.6});let Ze=xe.size*(1+xe.poke*.7);if(xe.g.visible=xe.size>.01,xe.g.scale.setScalar(Math.max(.001,Ze)),xe.g.position.copy(xe.pos),xe.g.rotation.set(0,0,xe.rot),ke>0){let Se=ke*(-.2+.1*Math.sin(E*1.1)*w+Yh(O)*Math.PI*2),q=Math.cos(Se),G=Math.sin(Se),Y=xe.pos.x-p.bot,M=xe.pos.z;xe.k>=1&&xe.g.position.set(p.bot+Y*q+M*G,xe.pos.y,M*q-Y*G),xe.g.rotation.order="YXZ",xe.g.rotation.y=xe.k>=1?Se:0}ke||(xe.g.rotation.order="XYZ",xe.g.rotation.y=m===1?.3*Math.sin(E+He):0)}),h.update(X,le),a.updateMatrixWorld(!0)}let Ne=new us,ne=new be,de=[...h.pickables];x.forEach(X=>X.body.traverse(_e=>{_e.userData.part===9&&de.push(_e)}));let Ee=X=>{let _e=i.getBoundingClientRect();return ne.set((X.clientX-_e.left)/_e.width*2-1,1-(X.clientY-_e.top)/_e.height*2),Ne.setFromCamera(ne,le),Ne.intersectObjects(de,!1)[0]?.object},we=X=>{if(X.pointerType==="touch")return;i.style.cursor=Ee(X)?"pointer":"";let _e=i.getBoundingClientRect();m===0&&h.lookAt(Ss((X.clientX-_e.left)/_e.width*2-1.4,-1,1),Ss((X.clientY-_e.top)/_e.height*2-1,-1,1))},Me=X=>{let _e=t?null:Ee(X);if(_e){if(_e.userData.part===9){A&&O>=1&&(O=0),x.forEach(Le=>{Le.pokeV+=3});return}h.poke(),J++%2&&(I+=9)}};i.addEventListener("pointermove",we),i.addEventListener("click",Me);let ve=0,et=!1,Pe=0,Ce=!0,De=X=>{let _e=Ss((X-ve)/1e3,0,.05);ve=X,r.ready&&Ie(_e),r.render(a,le),et&&(Pe=requestAnimationFrame(De))},ie=()=>{let X=Ce&&!document.hidden&&!t;X!==et&&(et=X,cancelAnimationFrame(Pe),X&&(ve=performance.now(),Pe=requestAnimationFrame(De)))},ye=new ResizeObserver(()=>{re(),t&&Ie(.001,!0),r.render(a,le)}),fe=new IntersectionObserver(X=>{Ce=X[X.length-1].intersectionRatio>.002,ie()},{threshold:[0,.002,.01]});return re(),h.set("happy",!0),h.still(),x.forEach(X=>{X.wait=0}),Ie(0),r.render(a,le),r.softStart(a,le),ye.observe(i),fe.observe(i),document.addEventListener("visibilitychange",ie),ie(),{beat:$,get state(){return{beat:m,booted:A,emotion:h.emotion}},destroy(){Ce=!1,ie(),ye.disconnect(),fe.disconnect(),document.removeEventListener("visibilitychange",ie),i.removeEventListener("pointermove",we),i.removeEventListener("click",Me),a.traverse(X=>{X.geometry?.dispose();for(let _e of[X.material].flat())_e?.dispose?.()}),r.dispose()}}}var Ha=(i,e,t)=>Math.max(e,Math.min(t,i)),Ly=i=>i*i*(3-2*i),Dy=3.4,Ny=.18;function Uy(i,{theme:e="orange",still:t=!1,moods:n,spots:s,onLand:r,onPress:a}){let o=ln[e],l=Tn(i);l.setPixelRatio(Math.min(devicePixelRatio,2));let c=new Wt;c.environment=l.env,c.environmentIntensity=.5;let h=bn();h.theme(e,!0);let u=new Xe,f=new Xe;h.object.position.y=-1.15,f.position.y=1.15,f.add(h.object),u.add(f),c.add(u);let d=new Lt("#ffffff",2.1),_=new Lt(o.rim,1.2);d.position.set(-1.6,6,4.4),d.target=u,d.castShadow=!0,d.shadow.mapSize.set(1024,1024),d.shadow.radius=6,d.shadow.normalBias=.03,d.shadow.bias=-4e-4,Object.assign(d.shadow.camera,{left:-3,right:3,top:4,bottom:-3,near:1,far:14}),_.position.set(3,4,-4),c.add(new rn("#ffffff",o.bounce,.8),_),u.add(d);let x=[],p=1,m=1,v=60,E=-1,S=0,A="off",w=0,y=1,b=0,U=-1,I=!1,O=0,H={x:0,y:0},J=[],N=[],k=Ce=>({x:x[Ce].x,y:x[Ce].y+(J[Ce]??0)*x[Ce].h}),te=new Et(14,1,1,400);function $(){let Ce=i.clientWidth,De=i.clientHeight;if(!Ce||!De)return;p=Ce,m=De,x=s(),v=x[0].h*(p<700?2.7:2.15)/2.75,l.setSize(p,m,!1),te.aspect=p/m;let ie=m/v/(2*Math.tan(7*Math.PI/180));te.position.set(0,0,ie),te.far=ie+30,te.updateProjectionMatrix(),te.updateMatrixWorld()}function le(Ce){S=Ce,A="crouch",w=0,h.set("leap")}function re(Ce){if(t||Ce===E&&A==="stay"){U=-1;return}A==="stay"?le(Ce):U=Ce}function he(Ce,De){u.position.set((Ce-p/2)/v,(m/2-De)/v,0)}function j(Ce){if(w+=Ce,!x.length)return;for(let ye=0;ye<x.length;ye++){let fe=E===ye&&(A==="stay"||A==="crouch")?A==="crouch"?.15:.07:0;J[ye]??=0,N[ye]=((N[ye]??0)-(J[ye]-fe)*260*Ce)*Math.exp(-9*Ce),J[ye]=Ha(J[ye]+N[ye]*Ce,-.12,.34),a?.(ye,J[ye])}if(A==="off"&&I&&(A="air",w=0,y=.75,b=0,S=0,H.x=x[0].x,H.y=-x[0].h,h.set("leap")),A==="stay"){let ye=k(E);if(he(ye.x,ye.y),U>=0&&U!==E){let fe=U;U=-1,le(fe)}else w>Dy&&le((E+1)%x.length)}else if(A==="crouch"){let ye=k(E);if(he(ye.x,ye.y),w>Ny){H.x=ye.x,H.y=ye.y;let fe=Math.abs(S-E);y=.62+.16*fe,b=fe>1||S<E?Math.sign(x[S].x-ye.x):0,N[E]=-2.5,A="air",w=0}}let De=0;if(A==="air"){De=Ha(w/y,0,1);let ye=k(S),fe=E<0;he(H.x+(ye.x-H.x)*De,fe?H.y+(ye.y-H.y)*De*De:H.y+(ye.y-H.y)*De-x[S].h*(.75+.2*y)*4*De*(1-De)),De>=1&&(E=S,A="stay",w=0,N[E]=4.6,h.poke(),h.set(n[E]),r?.(E),U===E&&(U=-1))}let ie=A==="air"&&E>=0?Math.sign(x[S].x-H.x):0;O+=(ie-O)*(1-Math.exp(-10*Ce)),f.rotation.set(0,O*.5,-b*Math.PI*2*Ly(De)*(A==="air"?1:0)-O*.1),u.visible=A!=="off",h.update(Ce,te),c.updateMatrixWorld(!0)}let Ie=Ce=>{if(Ce.pointerType==="touch"||!x.length||E<0)return;let De=i.getBoundingClientRect();h.lookAt(Ha((Ce.clientX-De.left-x[E].x)/500,-1,1),Ha((Ce.clientY-De.top-x[E].y+x[E].h)/400,-1,1))};addEventListener("pointermove",Ie);let Ne=0,ne=!1,de=0,Ee=!1,we=Ce=>{let De=Ha((Ce-Ne)/1e3,0,.05);Ne=Ce,l.ready&&j(De),l.render(c,te),ne&&(de=requestAnimationFrame(we))},Me=()=>{let Ce=Ee&&!document.hidden&&!t;Ce!==ne&&(ne=Ce,cancelAnimationFrame(de),Ce&&(Ne=performance.now(),de=requestAnimationFrame(we)))},ve=()=>{t&&(E=0,A="stay",w=0,j(.001)),l.render(c,te)},et=new ResizeObserver(()=>{$(),ve()}),Pe=new IntersectionObserver(Ce=>{let De=Ce[Ce.length-1];Ee=De.isIntersecting,De.intersectionRatio>.45&&(I=!0),Me()},{threshold:[0,.5]});return $(),h.set(t?"happy":"leap",!0),h.still(),t&&r?.(0),u.visible=t,ve(),l.softStart(c,te),et.observe(i),Pe.observe(i),document.addEventListener("visibilitychange",Me),{to:re,get state(){return{at:E,mode:A,emotion:h.emotion}},destroy(){Ee=!1,Me(),et.disconnect(),Pe.disconnect(),document.removeEventListener("visibilitychange",Me),removeEventListener("pointermove",Ie),c.traverse(Ce=>{Ce.geometry?.dispose();for(let De of[Ce.material].flat())De?.dispose?.()}),l.dispose()}}}var _r=class extends hs{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new ya(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){let l=r.parse(JSON.parse(o));t&&t(l)},n,s)}parse(e){return new ka(e)}},ka=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,n="ltr"){let s=[],r=Fy(e,t,this.data,n);for(let a=0,o=r.length;a<o;a++)s.push(...r[a].toShapes());return s}};function Fy(i,e,t,n){let s=Array.from(i),r=e/t.resolution,a=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*r,o=[],l=0,c=0;(n=="rtl"||n=="tb")&&s.reverse();for(let h=0;h<s.length;h++){let u=s[h];if(u===`
`)l=0,c-=a;else{let f=Oy(u,r,l,c,t);n=="tb"?(l=0,c+=t.ascender*r):l+=f.offsetX,o.push(f.path)}}return o}function Oy(i,e,t,n,s){let r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let a=new Ea,o,l,c,h,u,f,d,_;if(r.o){let x=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let p=0,m=x.length;p<m;)switch(x[p++]){case"m":o=x[p++]*e+t,l=x[p++]*e+n,a.moveTo(o,l);break;case"l":o=x[p++]*e+t,l=x[p++]*e+n,a.lineTo(o,l);break;case"q":c=x[p++]*e+t,h=x[p++]*e+n,u=x[p++]*e+t,f=x[p++]*e+n,a.quadraticCurveTo(u,f,c,h);break;case"b":c=x[p++]*e+t,h=x[p++]*e+n,u=x[p++]*e+t,f=x[p++]*e+n,d=x[p++]*e+t,_=x[p++]*e+n,a.bezierCurveTo(u,f,d,_,c,h);break}}return{offsetX:r.ha*e,path:a}}var xr=class i extends sn{constructor(e,t={}){let n=t.font;if(n===void 0)super();else{let s=n.generateShapes(e,t.size,t.direction);t.depth===void 0&&(t.depth=50),t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(s,t)}this.type="TextGeometry"}toJSON(){return super.toJSON()}static fromJSON(e){let t=e.options;return t.font=new ka(t.font.data),new i(t.text,t)}};var nc={glyphs:{"0":{x_min:51,x_max:779,ha:828,o:"m 415 -26 q 142 129 242 -26 q 51 476 51 271 q 141 825 51 683 q 415 984 242 984 q 687 825 585 984 q 779 476 779 682 q 688 131 779 271 q 415 -26 587 -26 m 415 137 q 529 242 485 137 q 568 477 568 338 q 530 713 568 619 q 415 821 488 821 q 303 718 344 821 q 262 477 262 616 q 301 237 262 337 q 415 137 341 137 "},"1":{x_min:197.609375,x_max:628,ha:828,o:"m 628 0 l 434 0 l 434 674 l 197 674 l 197 810 q 373 837 318 810 q 468 984 450 876 l 628 984 l 628 0 "},"2":{x_min:64,x_max:764,ha:828,o:"m 764 685 q 675 452 764 541 q 484 325 637 415 q 307 168 357 250 l 754 168 l 754 0 l 64 0 q 193 301 64 175 q 433 480 202 311 q 564 673 564 576 q 519 780 564 737 q 416 824 475 824 q 318 780 358 824 q 262 633 270 730 l 80 633 q 184 903 80 807 q 415 988 276 988 q 654 907 552 988 q 764 685 764 819 "},"3":{x_min:61,x_max:767,ha:828,o:"m 767 290 q 653 51 767 143 q 402 -32 548 -32 q 168 48 262 -32 q 61 300 61 140 l 250 300 q 298 173 250 219 q 405 132 343 132 q 514 169 471 132 q 563 282 563 211 q 491 405 563 369 q 343 432 439 432 l 343 568 q 472 592 425 568 q 534 701 534 626 q 493 793 534 758 q 398 829 453 829 q 306 789 344 829 q 268 669 268 749 l 80 669 q 182 909 80 823 q 410 986 274 986 q 633 916 540 986 q 735 719 735 840 q 703 608 735 656 q 615 522 672 561 q 727 427 687 486 q 767 290 767 369 "},"4":{x_min:53,x_max:775.21875,ha:828,o:"m 775 213 l 660 213 l 660 0 l 470 0 l 470 213 l 53 213 l 53 384 l 416 958 l 660 958 l 660 370 l 775 370 l 775 213 m 474 364 l 474 786 l 204 363 l 474 364 "},"5":{x_min:59,x_max:767,ha:828,o:"m 767 319 q 644 59 767 158 q 382 -29 533 -29 q 158 43 247 -29 q 59 264 59 123 l 252 264 q 295 165 252 201 q 400 129 339 129 q 512 172 466 129 q 564 308 564 220 q 514 437 564 387 q 398 488 464 488 q 329 472 361 488 q 271 420 297 456 l 93 428 l 157 958 l 722 958 l 722 790 l 295 790 l 271 593 q 348 635 306 621 q 431 649 389 649 q 663 551 560 649 q 767 319 767 453 "},"6":{x_min:57,x_max:771,ha:828,o:"m 744 734 l 544 734 q 500 802 533 776 q 425 828 466 828 q 315 769 359 828 q 264 571 264 701 q 451 638 343 638 q 691 537 602 638 q 771 315 771 449 q 683 79 771 176 q 420 -29 586 -29 q 134 123 227 -29 q 57 455 57 250 q 184 865 57 721 q 452 988 293 988 q 657 916 570 988 q 744 734 744 845 m 426 128 q 538 178 498 128 q 578 300 578 229 q 538 422 578 372 q 415 479 493 479 q 303 430 342 479 q 264 313 264 381 q 308 184 264 240 q 426 128 352 128 "},"7":{x_min:65.28125,x_max:762.5,ha:828,o:"m 762 808 q 521 435 604 626 q 409 0 438 244 l 205 0 q 313 422 227 234 q 548 789 387 583 l 65 789 l 65 958 l 762 958 l 762 808 "},"8":{x_min:57,x_max:770,ha:828,o:"m 625 516 q 733 416 697 477 q 770 284 770 355 q 675 69 770 161 q 415 -29 574 -29 q 145 65 244 -29 q 57 273 57 150 q 93 413 57 350 q 204 516 130 477 q 112 609 142 556 q 83 718 83 662 q 177 905 83 824 q 414 986 272 986 q 650 904 555 986 q 745 715 745 822 q 716 608 745 658 q 625 516 688 558 m 414 590 q 516 624 479 590 q 553 706 553 659 q 516 791 553 755 q 414 828 480 828 q 311 792 348 828 q 275 706 275 757 q 310 624 275 658 q 414 590 345 590 m 413 135 q 527 179 487 135 q 564 279 564 218 q 525 386 564 341 q 411 436 482 436 q 298 387 341 436 q 261 282 261 344 q 300 178 261 222 q 413 135 340 135 "},"9":{x_min:58,x_max:769,ha:828,o:"m 769 492 q 646 90 769 232 q 384 -33 539 -33 q 187 35 271 -33 q 83 224 98 107 l 282 224 q 323 154 286 182 q 404 127 359 127 q 513 182 471 127 q 563 384 563 248 q 475 335 532 355 q 372 315 418 315 q 137 416 224 315 q 58 642 58 507 q 144 877 58 781 q 407 984 239 984 q 694 827 602 984 q 769 492 769 699 m 416 476 q 525 521 488 476 q 563 632 563 566 q 521 764 563 709 q 403 826 474 826 q 297 773 337 826 q 258 649 258 720 q 295 530 258 577 q 416 476 339 476 "},"?":{x_min:1,x_max:687,ha:785,o:"m 687 734 q 621 563 687 634 q 501 454 560 508 q 436 293 436 386 l 251 293 l 251 391 q 363 557 251 462 q 476 724 476 653 q 432 827 476 788 q 332 866 389 866 q 238 827 275 866 q 195 699 195 781 l 1 699 q 110 955 1 861 q 352 1040 210 1040 q 582 963 489 1040 q 687 734 687 878 m 446 0 l 243 0 l 243 203 l 446 203 l 446 0 "}},cssFontWeight:"bold",ascender:1216,underlinePosition:-100,cssFontStyle:"normal",boundingBox:{yMin:-333,xMin:-162,yMax:1216,xMax:1681},resolution:1e3,descender:-334,familyName:"Helvetiker",lineHeight:1549,underlineThickness:50};var yr=(i,e,t)=>Math.max(e,Math.min(t,i));var zy=i=>1+2.6*(i-1)**3+1.6*(i-1)**2,Hy=28,Fd=.5,Od=.75,ky=3.4,Bd={w:9.8,h:5.5,me:[-3.4,.95],fire:[-1.05,1.15],row:-1.95,gap:.6,lift:0},Gy={w:4.9,h:8,me:[-1.22,1],fire:[.95,1.3],row:0,gap:.62,lift:.35},Vy=["#ff3d0a","#ffb000","#ff8a00","#ffd93d"],Wy=["#1250ff","#35c9ff","#25a5ff","#c9f7ff"],qy=[[0,-1],[.5,-.9],[.84,-.5],[.92,0],[.86,.4],[.74,.78],[.46,.56],[.34,.92],[.02,1.5],[-.22,.98],[-.5,.56],[-.76,.22],[-.9,-.12],[-.84,-.5],[-.5,-.9]];function ic(i=88,e=12){let t=new li(qy.map(([u,f])=>new B(u,f,0)),!0,"centripetal").getPoints(i).slice(0,i),n=[],s=[],r=-.3,a=(u,f)=>{let d=Math.sin(f/e*Math.PI/2),_=Math.cos(f/e*Math.PI/2);for(let x of t)n.push(x.x*d,r+(x.y-r)*d,u*.5*_*(1-.35*Math.max(0,d*x.y)))};n.push(0,r,.5);for(let u=1;u<=e;u++)a(1,u);for(let u=e-1;u>=1;u--)a(-1,u);n.push(0,r,-.5);let o=e*2-1,l=n.length/3-1,c=(u,f)=>1+u*i+f%i;for(let u=0;u<i;u++){s.push(0,c(0,u),c(0,u+1),l,c(o-1,u+1),c(o-1,u));for(let f=0;f<o-1;f++)s.push(c(f,u),c(f+1,u),c(f+1,u+1),c(f,u),c(f+1,u+1),c(f,u+1))}let h=new vt;return h.setAttribute("position",new st(n,3)),h.setIndex(s),h.computeVertexNormals(),h.userData.rest=Float32Array.from(n),h}function sc(i,e,t){let n=i.attributes.position.array,s=i.userData.rest;for(let r=0;r<n.length;r+=3){let a=s[r],o=s[r+1],l=Math.max(0,(o+.85)/2.35),c=l*l*t;n[r]=a*(1+.05*t*Math.sin(e*5+o*2.5))+c*(.3*Math.sin(e*4.2-o*2.6)+.12*Math.sin(e*9.1-o*5+a*3)),n[r+1]=o+c*(.16*Math.sin(e*6.3+a*4.5)+.08*Math.sin(e*11+a*7)),n[r+2]=s[r+2]+c*.1*Math.sin(e*5-o*3)}i.attributes.position.needsUpdate=!0,i.computeVertexNormals()}var Ga=()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.45)"),t.addColorStop(.6,"rgba(255,255,255,.1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new yn(i)};function Xy(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.font="800 84px 'Bricolage Grotesque', system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#fff",t.fillText(i,64,70);let n=new yn(e);return n.anisotropy=4,n}function Yy(i,{theme:e="orange",still:t=!1,onHot:n}={}){let s=ln[e],r=Tn(i);r.setPixelRatio(Math.min(devicePixelRatio,2));let a=new Wt;a.environment=r.env,a.environmentIntensity=.32;let o=new Lt("#ffe9d8",1.1),l=new Lt("#ff9a4a",1.6),c=new Ai("#ff8a2a",0,9,1.6);o.position.set(-2,5,5),l.position.set(3,3,-4),a.add(new rn("#fff0e0","#5a1d00",.55),o,l,c);let h=bn();h.theme(e,!0);let u=new Xe,f=new Xe;f.add(h.object),u.add(f),a.add(u);let d=ic(),_=ic(44,6),x={value:0},p=Vy.map((L,ee)=>[new We(L),new We(Wy[ee]),new We]),m=(L,ee)=>{let R=new pt({roughness:.4,clearcoat:.35,clearcoatRoughness:.3,specularIntensity:.4,toneMapped:!1});return R.onBeforeCompile=K=>{K.uniforms.uA={value:p[L][2]},K.uniforms.uB={value:p[ee][2]},K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH = position.y;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying float vH; uniform vec3 uA, uB;`).replace("#include <color_fragment>","vec3 fl = mix(uB, uA, smoothstep(-0.95, 0.75, vH)); diffuseColor.rgb = fl * 0.42;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += fl * (0.46 + 0.2 * abs(normal.z));")},R},v=[m(0,1),m(2,2),m(3,3)],E=Ga(),S=L=>new Ei({map:E,blending:Ri,depthWrite:!1,toneMapped:!1,transparent:!0,color:"#ff6a12",opacity:L});function A(L,ee){let R=new Xe;[[1,0],[.7,.2],[.42,.37]].slice(0,ee).forEach(([se,V],ae)=>{let pe=new Ge(L,v[ee===2&&ae?2:ae]),oe=ee===2&&ae?.55:se;pe.scale.set(oe*(ae%2?-1:1),oe,oe),pe.position.set(0,-(1-oe)*.9,ee===2&&ae?.28:V),R.add(pe)});let K=new Gi(S(.55));return K.scale.setScalar(5),K.position.set(0,0,-.8),R.add(K),R.userData.halo=K,a.add(R),R}let w=A(d,3),y=A(_,2),b=new Ge(new pn(1,1),new Pt({map:E,blending:Ri,depthWrite:!1,transparent:!0,color:"#ff5a0a",toneMapped:!1}));b.rotation.x=-Math.PI/2,a.add(b);let U=new Ge(new vn(1,.035,10,90),new Pt({color:"#9fe8ff",transparent:!0,toneMapped:!1,blending:Ri,depthWrite:!1}));a.add(U);let I=new Ut(.26,.29,.16,48),O=new pn(.34,.34),H=[..."MTWTFSS"].map((L,ee)=>{let R=new Xe,K=new pt({color:"#4a2c1c",roughness:.45,clearcoat:.3,emissive:"#ff7a00",emissiveIntensity:0,toneMapped:!1}),se=new Ge(I,K);se.position.y=.08,R.add(se);let V=new Ge(O,new Pt({map:Xy(L),transparent:!0,depthWrite:!1,toneMapped:!1,color:"#c98f68"}));R.add(V),V.rotation.x=-.5,V.position.set(0,-.2,.3),a.add(R);let ae=A(_,2);return ae.userData.halo.scale.setScalar(3.2),{g:R,mat:K,l:V,f:ae,on:!1,k:0,v:0,ph:ee*.9}}),J=new _r().parse(nc),N=new pt({color:"#ffffff",roughness:.3,clearcoat:.5,emissive:"#ffffff",emissiveIntensity:.35,toneMapped:!1}),k=new pt({color:"#a83200",roughness:.5,toneMapped:!1}),te=[..."0123456789"].map(L=>{let ee=new xr(L,{font:J,size:.8,depth:.16,curveSegments:10,bevelEnabled:!0,bevelSize:.035,bevelThickness:.05,bevelSegments:4});ee.computeBoundingBox();let R=ee.boundingBox;return ee.translate(-(R.min.x+R.max.x)/2,-(R.min.y+R.max.y)/2,0),ee.userData.w=R.max.x-R.min.x,ee}),$=new Xe,le=[0,1].map(()=>{let L=new Ge(te[0],[N,k]);return $.add(L),L});a.add($);let re=L=>{let ee=String(L),R=[...ee].map(V=>te[V].userData.w),K=R.reduce((V,ae)=>V+ae,0)+.06*(ee.length-1),se=-K/2;le.forEach((V,ae)=>{V.visible=ae<ee.length,ae<ee.length&&(V.geometry=te[ee[ae]],V.position.x=se+R[ae]/2,se+=R[ae]+.06)}),$.userData.s=Math.min(1,1/K)},he=60,j=new Gt(new fa(.035,1),new Pt({toneMapped:!1,color:"#ffffff"}),he);j.frustumCulled=!1,a.add(j);let Ie=Array.from({length:he},(L,ee)=>[1,2,3,4].map(R=>{let K=Math.sin(ee*127.1+R*311.7)*43758.5;return K-Math.floor(K)})),Ne=new _t,ne=[new We,new We],de=Bd,Ee=0,we=0,Me="wait",ve=0,et=!1,Pe=0,Ce=0,De=0,ie=0,ye=1,fe=1,X=0,_e=0,Le=0,Te=null,xe=!0,He=new B,ze=new B,z=(L,ee)=>ee.set(de.row+(L-3)*de.gap,.1,1.75+.1*Math.abs(L-3)**1.3*-.6),ke=()=>we===0?.28:we>7?.88+.12*((we-1)%7)/6:.5+.5*(we-1)/6;function Ye(L){let ee=H[L];ee.on=!0,ee.v=7,we++,re(we),ye=0,Ce+=2.6,X=1,xe=we%7!==0,n?.(!xe),h.poke();let R=we%7===0;ie=R?1:0,R&&(fe=0,H.forEach(K=>{K.v+=5})),h.set(R?"celebrating":["happy","wave","excited","laughing","love","excited"][L])}function Ze(){Me==="wait"&&we>=0?ve=9:_e=Math.min(2,_e+1)}let Se=new Et(24,1,.1,80);function q(){let L=i.clientWidth,ee=i.clientHeight;if(!L||!ee)return;r.setSize(L,ee,!1),Se.aspect=L/ee,de=Se.aspect<1?Gy:Bd;let R=2*Math.tan(12*Math.PI/180),K=Math.max(de.h/R,de.w/(R*Se.aspect)),se=K*R/2-.85-Math.max(0,K*R-de.h)*.3-de.lift;Se.position.set(0,se+1.1,K),Se.lookAt(0,se,0),Se.updateProjectionMatrix(),Se.updateMatrixWorld()}function G(L){if(Ee+=L,ve+=L,Me==="wait")et&&ve>(xe?we?Od:.9:ky)&&(xe?(Me="toss",ve=0,Te=we%7,h.set("toss")):(Me="wipe",ve=0,Le=0,ie=0,xe=!0,n?.(!1),h.set("happy"),we>=Hy&&(we=0)));else if(Me==="wipe"){for(;Le<7&&ve>Le*.07;)H[Le].on=!1,Le++;we||re(0),ve>.9&&(Me="wait",ve=0)}else Me==="toss"&&ve>=Fd+.22&&(Ye(Te),Me="wait",ve=0,_e&&(_e--,ve=Od-.15));sc(d,Ee,1+.35*De),sc(_,Ee*1.15,1.1),De+=(ie-De)*(1-Math.exp(-9*L)),p.forEach(([pe,oe,Fe])=>Fe.lerpColors(pe,oe,De)),Ce+=(ke()+.12*De-Pe)*120*L,Ce*=Math.exp(-9*L),Pe=yr(Pe+Ce*L,.05,1.5),X*=Math.exp(-2.6*L);let ee=1+.06*Math.sin(Ee*13)+.04*Math.sin(Ee*21.7),R=Pe*de.fire[1],K=1+yr(Ce*.06,-.15,.22);w.scale.set(R/Math.sqrt(K),R*K,R),w.position.set(de.fire[0],.3+R*K,0),w.rotation.y=.22*Math.sin(Ee*.8),w.userData.halo.material.opacity=(.5+.3*X)*ee,w.userData.halo.material.color.copy(p[0][2]),c.position.set(de.fire[0]-.3,R*1.2,1.2),c.intensity=(9+14*Pe+16*X)*ee,c.color.copy(p[2][2]),l.color.copy(p[2][2]),b.position.set(de.fire[0]-.5,.01,.6),b.scale.set(7*(.5+Pe*.6),4.2*(.5+Pe*.6),1),b.material.opacity=.34*ee,b.material.color.copy(p[0][2]),ye=Math.min(1,ye+L/.6);let se=zy(ye),V=R*.92*$.userData.s*(we?1:.001);$.visible=we>0,$.position.set(w.position.x,w.position.y-R*.28,R*.66+.1),$.scale.setScalar(Math.max(.001,V*(1+.5*Math.sin(Math.PI*ye)*.6))),$.rotation.set(0,(1-se)*Math.PI*2+.12*Math.sin(Ee*.8),0),k.color.set("#a83200").lerp(Y.set("#0a3fbf"),De),fe=Math.min(1,fe+L/.9),U.visible=fe<1,U.position.copy(w.position),U.scale.setScalar(.4+4.2*(1-(1-fe)**3)),U.material.opacity=(1-fe)*.9,U.lookAt(Se.position),H.forEach((pe,oe)=>{z(oe,He),pe.g.position.copy(He),pe.g.position.y=.02,pe.v+=((pe.on?1:0)-pe.k)*150*L,pe.v*=Math.exp(-9*L),pe.k=yr(pe.k+pe.v*L,0,1.7);let Fe=.27*pe.k*(1+.15*De);pe.f.visible=pe.k>.02,pe.f.scale.set(oe%2?-Fe:Fe,Fe*(1+.06*Math.sin(Ee*9+pe.ph)),Fe),pe.f.position.set(He.x,.16+Fe,He.z),pe.f.rotation.y=.35*Math.sin(Ee*1.7+pe.ph),pe.f.userData.halo.material.opacity=.4*Math.min(1,pe.k)*ee,pe.f.userData.halo.material.color.copy(p[0][2]),pe.mat.emissiveIntensity=Math.min(1,pe.k)*.75,pe.mat.emissive.copy(p[2][2]),pe.l.material.color.set("#c98f68").lerp(Y.set("#ffffff"),Math.min(1,pe.k)),pe.l.position.set(0,-.2,.3)});let ae=Me==="toss"?yr((ve-.22)/Fd,0,1):-1;if(y.visible=Me==="toss"&&ve>.05,y.visible){He.set(de.me[0]+1*de.me[1],1.35*de.me[1],.6),z(Te,ze),ze.y=.35;let pe=.2*Math.min(1,ve/.2);y.position.lerpVectors(He,ze,Math.max(0,ae)),y.position.y+=1.6*4*Math.max(0,ae)*(1-Math.max(0,ae)),y.scale.setScalar(pe),y.rotation.z=-Ee*7,y.userData.halo.material.opacity=.7}ne[0].copy(p[3][2]),ne[1].copy(p[0][2]),Ie.forEach(([pe,oe,Fe,Re],me)=>{let Ue=(Ee*(.22+.3*oe)+Re)%1,Ae=R*(.3+.6*pe),nt=Fe*6.283,xt=me<16+30*Pe+14*X?1:0;Ne.position.set(de.fire[0]+Math.cos(nt)*Ae*(1-.3*Ue)+.16*Math.sin(Ee*2+me),.5*R+Ue*(2.6*R+1.4),Math.sin(nt)*Ae*.6),Ne.scale.setScalar(Math.max(.001,xt*Math.sin(Math.PI*Ue)*(.5+oe)*(1+X))),Ne.updateMatrix(),j.setMatrixAt(me,Ne.matrix),j.setColorAt(me,Y.lerpColors(ne[0],ne[1],Ue))}),j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0),u.position.set(de.me[0],0,0),u.scale.setScalar(de.me[1]),f.rotation.y=.22,Me==="toss"&&ae>0?h.lookAt(yr((y.position.x-de.me[0])/2.5,-1,1),.6):h.lookAt(.7,xe?.1:-.2),h.update(L,Se),a.updateMatrixWorld(!0)}let Y=new We;i.addEventListener("click",Ze);let M=0,g=!1,P=0,Q=!1,Z=L=>{let ee=yr((L-M)/1e3,0,.05);M=L,r.ready&&G(ee),r.render(a,Se),g&&(P=requestAnimationFrame(Z))},F=()=>{let L=Q&&!document.hidden&&!t;L!==g&&(g=L,cancelAnimationFrame(P),L&&(M=performance.now(),P=requestAnimationFrame(Z)))},C=new ResizeObserver(()=>{q(),t&&G(.001),r.render(a,Se)}),D=new IntersectionObserver(L=>{let ee=L[L.length-1].intersectionRatio;Q=ee>.002,ee>.45&&(et=!0),F()},{threshold:[0,.002,.01,.5]});if(q(),re(0),h.set("happy",!0),h.still(),Pe=ke(),t){et=!0;for(let L=0;L<400&&!(we===5&&Me==="wait"&&ve>.6);L++)G(.04)}else G(0);return r.render(a,Se),r.softStart(a,Se),C.observe(i),D.observe(i),document.addEventListener("visibilitychange",F),{add:Ze,get state(){return{day:we,mode:Me,hot:De}},destroy(){Q=!1,F(),C.disconnect(),D.disconnect(),document.removeEventListener("visibilitychange",F),i.removeEventListener("click",Ze),a.traverse(L=>{L.geometry?.dispose();for(let ee of[L.material].flat())ee?.map?.dispose(),ee?.dispose?.()}),r.dispose()}}}var Xn=(i,e,t)=>Math.max(e,Math.min(t,i)),zd=i=>i*i*(3-2*i),Di=(i,e,t)=>i+(e-i)*t,Jh=i=>1+2.4*(i-1)**3+1.4*(i-1)**2,Hd=[["#c4622d","#f09a5e"],["#7c8da3","#a9b8c9"],["#e09a00","#ffd042"],["#6a35e8","#b48cff"]].map(i=>i.map(e=>new We(e))),Zy={led:"#ff6374",motor:"#4d9dff",buzzer:"#a06cff",battery:"#ffc93c",chip:"#2fc584",me:"#ff8303"},rc={w:10,h:5.7,x:-.32,gap:.88,low:.75,step:.46,me:.6,part:.66,wide:.77,badge:.72},Jy={w:5.2,h:6.9,x:-2,gap:.79,low:.8,step:.42,me:.54,part:.58,wide:.7,badge:.62},$y=.75,Va=.85,Ky=3.4,kd=6;function jy(i,{theme:e="orange",still:t=!1,onLeague:n}={}){let s=ln[e],r=Tn(i);r.setPixelRatio(Math.min(devicePixelRatio,2));let a=new Wt;a.environment=r.env,a.environmentIntensity=.55;let o=new Lt("#ffffff",2),l=new Lt(s.rim,1);o.position.set(-3,8,5),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.radius=6,o.shadow.normalBias=.03,o.shadow.bias=-4e-4,Object.assign(o.shadow.camera,{left:-6,right:6,top:5,bottom:-5,near:1,far:18}),l.position.set(3,4,-4),a.add(new rn("#ffffff",s.bounce,.75),o,l);let c=new _r().parse(nc),h=new pt({color:"#ffffff",roughness:.4,toneMapped:!1,emissive:"#ffffff",emissiveIntensity:.25}),u=[..."123456"].map(C=>{let D=new xr(C,{font:c,size:.36,depth:.05,curveSegments:8,bevelEnabled:!0,bevelSize:.015,bevelThickness:.02,bevelSegments:3});return D.center(),D}),f=new on(1,kd,1,5,.1);f.translate(0,-kd/2,0);let d=bn();d.theme(e,!0);let _=qn().filter(C=>C.name!=="resistor"),x=[{name:"me"},..._].map(C=>{let D={name:C.name,part:C.g?C:null,col:new Xe,top:new Xe,x:0,y:-2,z:0,hop:0,hopV:0,rank:0,ph:Math.random()*6},L=new Ge(f,new pt({color:new We(Zy[C.name]).multiplyScalar(.85),roughness:.45,clearcoat:.2,specularIntensity:.5,toneMapped:!1}));if(L.castShadow=L.receiveShadow=!0,D.post=L,D.num=new Ge(u[0],h),D.col.add(L,D.num),a.add(D.col,D.top),D.part){let ee=new Pn().setFromObject(C.g);D.foot=-ee.min.y,C.name==="battery"&&(D.foot=.52),C.name==="led"&&(D.foot=.72),C.name==="buzzer"&&(D.foot=.42),C.name==="chip"&&(D.foot=.47),C.name==="motor"&&(D.foot=.43),C.g.traverse(R=>{R.isMesh&&!R.userData.nohit&&(R.castShadow=!0)}),D.top.add(C.g)}else D.top.add(d.object);return D}),p=x[0],m=new pt({color:"#ffb300",roughness:.25,metalness:.35,emissive:"#ff9500",emissiveIntensity:.3,clearcoat:.6}),v=new Xe,E=[];for(let C=0;C<=60;C++){let D=C/60*Math.PI*2;E.push([D,.2+.2*Math.abs(Math.cos(D*2.5))**1.4])}let S=[],A=[];E.forEach(([C,D])=>{for(let[L,ee]of[[.36,0],[.4,D],[.33,D],[.3,0]])S.push(Math.cos(C)*L,ee,Math.sin(C)*L)});for(let C=0;C<60;C++)for(let D=0;D<4;D++){let L=C*4+D,ee=C*4+(D+1)%4;A.push(L,ee,L+4,ee,ee+4,L+4)}let w=new vt;w.setAttribute("position",new st(S,3)),w.setIndex(A),w.computeVertexNormals(),m.side=Ft,v.add(new Ge(w,m));for(let C=0;C<5;C++){let D=C/5*Math.PI*2,L=new Ge(new Rt(.07,20,16),new pt({color:["#ff3d5e","#2b8cff","#12b76a","#8b4dff","#ff8303"][C],roughness:.25,clearcoat:.6,toneMapped:!1}));L.position.set(Math.cos(D)*.38,.43,Math.sin(D)*.38),v.add(L)}v.traverse(C=>{C.castShadow=C.isMesh}),a.add(v);let y=(C,D,L)=>{let ee=new Xt;for(let K=0;K<6;K++){let se=Math.PI/6+K*Math.PI/3,V=se+Math.PI/3,ae=[Math.cos(se)*C,Math.sin(se)*C],pe=[Math.cos(V)*C,Math.sin(V)*C],oe=me=>[Di(ae[0],pe[0],me),Di(ae[1],pe[1],me)];K||ee.moveTo(...oe(.16)),ee.lineTo(...oe(.84));let Fe=Math.PI/6+(K+2)%6*Math.PI/3,Re=[Math.cos(Fe)*C,Math.sin(Fe)*C];ee.quadraticCurveTo(...pe,Di(pe[0],Re[0],.16),Di(pe[1],Re[1],.16))}let R=new sn(ee,{depth:D,bevelEnabled:!0,bevelSize:L,bevelThickness:L,bevelSegments:6,curveSegments:10});return R.translate(0,0,-D/2),R},b=[0,1].map(C=>new pt({roughness:.42,metalness:.2,clearcoat:.3,clearcoatRoughness:.35,toneMapped:C===0})),U=new Xe,I=new sn(new Xt([[.08,.56],[-.36,-.1],[-.05,-.1],[-.12,-.56],[.36,.14],[.04,.14]].map(C=>new be(...C))),{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.04,bevelSegments:4});I.translate(0,0,-.05);let O=new pt({color:"#ffffff",roughness:.25,clearcoat:.7,emissive:"#ffffff",emissiveIntensity:.2,toneMapped:!1});U.add(new Ge(y(.95,.14,.07),b[0]));for(let C of[1,-1]){let D=new Ge(y(.72,.04,.04),b[1]);D.position.z=C*.13;let L=new Ge(I,O);L.position.z=C*.22,L.rotation.y=C<0?Math.PI:0,U.add(D,L)}for(let C=0;C<6;C++){let D=C*Math.PI/3+Math.PI/6,L=new Ge(new qt(.055,.16,6,14),b[0]);L.position.set(Math.cos(D)*1.13,Math.sin(D)*1.13,0),L.rotation.z=D-Math.PI/2,U.add(L)}a.add(U);let H=new Ge(new vn(1,.03,10,80),new Pt({transparent:!0,toneMapped:!1,depthWrite:!1}));a.add(H);let J=70,N=["#ff3d71","#7c4dff","#2fd15b","#18c5f4","#ffb300","#ff7a1a"],k=new Gt(new dn(.09,.05,.015),new It({roughness:.5,side:Ft,toneMapped:!1}),J),te=new _t;k.frustumCulled=!1,a.add(k);let $=Array.from({length:J},(C,D)=>{k.setColorAt(D,new We(N[D%6]));let L=Math.random()*6.283;return{x:Math.cos(L)*(.5+Math.random()*1.6),y:3.2+Math.random()*3.4,z:Math.sin(L)*.9,s:.7+Math.random()*.8,r:Math.random()*9}}),le=rc,re=0,he=0,j="wait",Ie=0,Ne=!1,ne=[],de=null,Ee=0,we=1,Me=0,ve=9,et=!1,Pe=!1,Ce=0,De=0,ie=0,ye=null,fe=!1,X=Hd[0].map(C=>C.clone()),_e=new B,Le=new nn,Te=C=>[le.x+C*le.gap,le.low+C*le.step];function xe(){let C=x.slice(1);for(let D=C.length-1;D>0;D--){let L=Math.floor(Math.random()*(D+1));[C[D],C[L]]=[C[L],C[D]]}ne=[p,...C],ne.forEach((D,L)=>{D.rank=L}),Ee=0}function He(C){C.num.geometry=u[5-C.rank]}xe(),x.forEach(He),d.set("happy",!0),d.still();function ze(){let C=ne.indexOf(p);C<5&&(de=ne[C+1],ye={me:{x:p.x,y:p.y},foe:{x:de.x,y:de.y}},ne[C]=de,ne[C+1]=p,p.rank=C+1,de.rank=C,j="swap",he=0,fe=!0,d.set("leap"))}function z(){Ie=(Ie+1)%4,we=0,n?.(Ie)}let ke=new Et(22,1,.1,80);function Ye(){let C=i.clientWidth,D=i.clientHeight;if(!C||!D)return;r.setSize(C,D,!1),ke.aspect=C/D,le=ke.aspect<1?Jy:rc;let L=2*Math.tan(11*Math.PI/180),ee=Math.max(le.h/L,le.w/(L*ke.aspect)),R=ee*L/2;ke.position.set(0,R+.5,ee),ke.lookAt(0,R,0),ke.updateProjectionMatrix(),ke.updateMatrixWorld();let K=R*ke.aspect;Ce=le===rc?Math.max(-K*.86+.9,-K+1.15):-1.45,De=le===rc?R*2-Math.max(1.35,R*.5):4.15,(et===!1||t)&&x.forEach(se=>{[se.x,se.y]=Te(se.rank)})}function Ze(C){re+=C,he+=C,Ne&&(Ee=Math.min(1,Ee+C/1.1)),Ne&&j==="wait"&&Ee>=1&&he>(Pe?.1:$y)?(Pe=!1,ze()):j==="swap"?(fe&&he>Va*.5&&(fe=!1,He(p),He(de)),he>=Va&&(j="wait",he=0,p.hopV+=2.2,d.poke(),de.part&&(de.part.pokeV+=4),p.rank===5?(j="win",ve=0,d.set("win"),x.forEach(oe=>{oe.part&&(oe.part.pokeV+=3)})):d.set(["happy","excited","cool","laughing","excited"][p.rank]))):j==="win"?(he>.9&&!fe&&(fe=!0,z()),he>Ky&&(j="sink",he=0,fe=!1,d.set("happy"))):j==="sink"&&he>.6&&(xe(),x.forEach(He),x.forEach(oe=>{[oe.x,oe.y]=Te(oe.rank)}),j="wait",he=0);let D=j==="swap"?zd(Xn(he/Va,0,1)):1;x.forEach((oe,Fe)=>{let[Re,me]=Te(oe.rank),Ue=j==="swap"&&(oe===p?ye.me:oe===de?ye.foe:null);oe.hopV+=-oe.hop*150*C,oe.hopV*=Math.exp(-8*C),oe.hop+=oe.hopV*C,Ue?(oe.x=Di(Ue.x,Re,D),oe.y=Di(Ue.y,me,oe===p?Xn(Jh(Xn(he/Va,0,1)),0,1.2):D),oe.z=(oe===p?1.15:-.5)*Math.sin(Math.PI*D)):(oe.x=Re,oe.y+=(me-oe.y)*(1-Math.exp(-14*C)),oe.z=0);let Ae=j==="sink"?1-zd(Xn(he/.5,0,1)):Jh(Xn(Ee*1.9-oe.rank*.16,0,1)),nt=Di(-3.4,oe.y,Ae)+oe.hop*.25;oe.col.position.set(oe.x,nt,oe.z),oe.post.scale.set(le.wide,1,le.wide),oe.num.position.set(0,-.36,le.wide/2+.02),oe.num.scale.setScalar(le.wide*(1-.8*Math.sin(Math.PI*(Ue?D:0))));let xt=oe===p&&Ue?.55*Math.sin(Math.PI*Xn(he/Va,0,1)):0;if(oe.top.position.set(oe.x,nt+xt,oe.z),oe.part){let mt=oe.part,Nn=le.part*(1+mt.poke),Ot=oe.rank===5&&j!=="win";mt.power+=((Ot?.8:j==="win"?1:0)-mt.power)*(1-Math.exp(-6*C)),mt.pokeV+=-mt.poke*160*C,mt.pokeV*=Math.exp(-7*C),mt.poke=Xn(mt.poke+mt.pokeV*C,-.25,.3),mt.tick(re,mt.power);let Je=Math.abs(Math.sin(re*(j==="win"?5:2.4)+oe.ph))*(j==="win"?.22:.05);mt.g.position.y=oe.foot*Nn+Je,mt.g.scale.setScalar(Nn),mt.g.rotation.set(0,-.15+.25*Math.sin(re*.9+oe.ph),oe===de&&Ue?-.35*Math.sin(Math.PI*D):.06*Math.sin(re*1.6+oe.ph))}else oe.top.scale.setScalar(le.me),oe.top.rotation.y=Di(.12,0,D)+(Ue?.4*Math.sin(Math.PI*D):0)}),j==="wait"&&p.rank<5?d.lookAt(.75,-.35):d.lookAt(0,0),d.update(C,ke),a.updateMatrixWorld(!0);let L=ne[5],ee=j==="swap"&&p.rank===5?D:1,R=(oe,Fe)=>{if(oe===p)d.head.getWorldPosition(Fe),d.head.getWorldQuaternion(Le),Fe.add(_e.set(0,Qy*le.me,0).applyQuaternion(Le));else{let Re={led:.46,motor:.72,buzzer:.4,battery:.58,chip:.45}[oe.name];Fe.copy(oe.top.position),Fe.y+=oe.part.g.position.y+Re*le.part,Le.identity()}return Fe};R(L,Se);let K=L===p?1.15*le.me:.85*le.part;ee<1&&(R(de,q),Se.lerpVectors(q,Se,ee),Se.y+=.9*Math.sin(Math.PI*ee)),v.position.copy(Se),v.quaternion.slerp(Le,.3),v.scale.setScalar(Math.max(.001,Di(.85*le.part,K,ee)*Xn(Ee*2-1,0,1)*(j==="sink"?1-Xn(he/.4,0,1):1))),v.rotation.y+=ee<1?.3:0,we=Math.min(1,we+C/1.3),we>.4&&(Me=Ie),Hd[Me].forEach((oe,Fe)=>{X[Fe].lerp(oe,1-Math.exp(-14*C)),b[Fe].color.copy(X[Fe]).multiplyScalar(.8)}),ie=Math.min(1,ie+(Ne?C/.8:0));let se=1-(1-we)**3;U.position.set(Ce,De+.07*Math.sin(re*1.5),.4),U.rotation.set(.1*Math.sin(re*1.1),.35+.35*Math.sin(re*.8)+se*Math.PI*6,.05*Math.sin(re)),U.scale.setScalar(Math.max(.001,le.badge*Jh(ie)*(1+.35*Math.sin(Math.PI*we))));let V=Xn((we-.4)/.6,0,1);H.visible=V>0&&V<1,H.position.set(Ce,De,0),H.scale.setScalar(le.badge*(1+1.6*V)),H.material.opacity=1-V,H.material.color.copy(X[0]),ve+=C,k.visible=ve<3;let[ae,pe]=Te(5);k.visible&&($.forEach((oe,Fe)=>{te.position.set(ae+oe.x*ve*1.1,pe+1+oe.y*ve-4.2*ve*ve*.75,oe.z*ve+.6),te.rotation.set(oe.r+ve*6,oe.r*2+ve*5,ve*4),te.scale.setScalar(oe.s*Xn(3-ve,0,1)),te.updateMatrix(),k.setMatrixAt(Fe,te.matrix)}),k.instanceMatrix.needsUpdate=!0)}let Se=new B,q=new B,G=()=>{Pe=!0,d.poke()};i.addEventListener("click",G);let Y=0,M=!1,g=0,P=C=>{let D=Xn((C-Y)/1e3,0,.05);Y=C,r.ready&&Ze(D),r.render(a,ke),M&&(g=requestAnimationFrame(P))},Q=()=>{let C=et&&!document.hidden&&!t;C!==M&&(M=C,cancelAnimationFrame(g),C&&(Y=performance.now(),g=requestAnimationFrame(P)))},Z=new ResizeObserver(()=>{Ye(),t&&Ze(.001),r.render(a,ke)}),F=new IntersectionObserver(C=>{let D=C[C.length-1].intersectionRatio;et=D>.002,D>.45&&(Ne=!0),Q()},{threshold:[0,.002,.01,.5]});if(Ye(),t){Ne=!0;for(let C=0;C<600&&!(j==="win"&&he>.7);C++)Ze(.04)}else Ze(0);return r.render(a,ke),r.softStart(a,ke),Z.observe(i),F.observe(i),document.addEventListener("visibilitychange",Q),{get state(){return{mode:j,rank:6-p.rank,level:Ie}},destroy(){et=!1,Q(),Z.disconnect(),F.disconnect(),document.removeEventListener("visibilitychange",Q),i.removeEventListener("click",G),a.traverse(C=>{C.geometry?.dispose();for(let D of[C.material].flat())D?.dispose?.()}),r.dispose()}}}var Qy=1.16;var ac=(i,e,t)=>Math.max(e,Math.min(t,i)),ev=i=>i*i*(3-2*i),Wa=(i,e,t)=>i+(e-i)*t,oc=(i,e)=>(i%e+e)%e,vr={w:9.6,h:5.6,me:[-1.5,.68],top:.2,span:8.2,sun:3.75,debris:1},tv={w:4.6,h:8,me:[-2,.82],top:.7,span:5,sun:1.45,debris:.85},qa=[["#ffd9b0",2,"#ffe9d6","#fff3e6"],["#ffffff",2.2,"#dff2ff","#ffffff"],["#ffb070",2,"#ffd0c0","#ffd9cc"],["#a9b8ff",1.35,"#5a5fc0","#5b5fa8"]].map(([i,e,t,n])=>[new We(i),e,new We(t),new We(n)]),lc=5.2,Ni=(i,e)=>new pt({color:i,roughness:.4,clearcoat:.3,specularIntensity:.5,toneMapped:!1,...e});function nv(i){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d"),n=(c,h,u,f,d,_)=>{t.fillStyle=_,t.beginPath(),t.roundRect(c,h,u,f,d),t.fill()},s=(c,h,u,f)=>{t.fillStyle=f,t.beginPath(),[[8,-56],[-36,10],[-5,10],[-12,56],[36,-14],[4,-14]].forEach(([d,_],x)=>t[x?"lineTo":"moveTo"](c+d*u,h+_*u)),t.fill()},[r,a,o]=[["#FF9A2E","#ffffff","#24150C"],["#DDF3FF","#2B8CFF","#ffffff"],["#EBDFFF","#8B4DFF","#ffffff"],["#D8FBE8","#12B76A","#ffffff"]][i];t.fillStyle=r,t.fillRect(0,0,1024,512),n(70,60,700,34,17,"#ffffff99"),n(70,60,420,34,17,i?a:"#24150C"),i?([0,1,2].forEach(c=>n(70+c*305,140,275,300,44,a)),s(207,290,1.8,o),t.lineWidth=26,t.strokeStyle=o,t.beginPath(),t.arc(512,290,66,0,7),t.stroke(),t.beginPath(),t.moveTo(745,290),t.lineTo(790,290),t.lineTo(805,235),t.lineTo(830,345),t.lineTo(850,290),t.lineTo(890,290),t.lineJoin="round",t.stroke()):(n(70,135,270,300,40,a),s(205,285,2,"#FF8303"),n(380,135,270,300,40,a),t.fillStyle="#ff3346",t.beginPath(),t.arc(515,270,72,Math.PI,0),t.rect(443,270,144,70),t.fill(),n(428,335,174,26,10,"#ff3346"),n(690,135,270,300,40,"#24150C"),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(785,220),t.lineTo(785,350),t.lineTo(895,285),t.fill());let l=new yn(e);return l.colorSpace=Ht,l.anisotropy=8,l}function cc(i,e){let t=new Xe,n=new Ge(new on(2.5,.16,1.25,6,.08),Ni(e,{roughness:.25,clearcoat:.8}));t.add(n);let s=new Xt,r=1.17,a=.545,o=.13;s.moveTo(-r+o,-a),s.lineTo(r-o,-a),s.quadraticCurveTo(r,-a,r,-a+o),s.lineTo(r,a-o),s.quadraticCurveTo(r,a,r-o,a),s.lineTo(-r+o,a),s.quadraticCurveTo(-r,a,-r,a-o),s.lineTo(-r,-a+o),s.quadraticCurveTo(-r,-a,-r+o,-a);let l=new pa(s,10),c=l.attributes.position,h=l.attributes.uv;for(let d=0;d<c.count;d++)h.setXY(d,(c.getX(d)+r)/(2*r),(c.getY(d)+a)/(2*a));let u=new Ge(l,new Pt({map:nv(i),toneMapped:!1}));u.rotation.x=-Math.PI/2,u.position.y=.0815,t.add(u);let f=new Ge(new on(.5,.05,.5,4,.02),Ni("#3a2f2a"));f.position.set(.85,-.09,-.25),t.add(f);for(let[d,_]of[[-.1,-.1],[.1,.1]]){let x=new Ge(new Ut(.08,.08,.06,24),Ni("#0c0c10",{roughness:.1}));x.position.set(.85+d,-.12,-.25+_),t.add(x)}return t.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),t}function iv(i,{theme:e="orange",still:t=!1,onPhase:n}={}){let s=ln[e],r=Tn(i);r.setPixelRatio(Math.min(devicePixelRatio,2));let a=new Wt;a.environment=r.env,a.environmentIntensity=.45;let o=new Lt("#ffffff",2),l=new rn("#ffffff",s.bounce,.8),c=new Lt(s.rim,1.1);o.position.set(2.5,6,4.5),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.radius=6,o.shadow.normalBias=.03,o.shadow.bias=-4e-4,Object.assign(o.shadow.camera,{left:-3.5,right:3.5,top:3.5,bottom:-3.5,near:1,far:16}),c.position.set(-3,3,-4),a.add(l,o,c);let h=bn();h.theme(e,!0);let u=new Xe,f=cc(0,"#2a211d"),d=new Xe;d.add(h.object),u.add(f,d),a.add(u),f.traverse(F=>{F.isMesh&&(F.receiveShadow=!0)});let _=ic(56,8),x=Ga(),p=["#ff4a10","#ff9d00","#ffe26a"].map(F=>Ni(new We(F).multiplyScalar(.45),{emissive:F,emissiveIntensity:.6})),m=[-.3,.3].map(F=>{let C=new Xe;return C.position.set(-1.28,0,F),[1,.68,.4].forEach((D,L)=>{let ee=new Ge(_,p[L]);ee.scale.setScalar(D),ee.position.set(0,-(1-D)*.9,L*.2),C.add(ee)}),C.rotation.z=Math.PI/2,f.add(C),C}),v=[-.3,.3].map(F=>{let C=new Ge(new Ut(.13,.17,.2,24),Ni("#5a4a42",{metalness:.4}));return C.rotation.z=-Math.PI/2,C.position.set(-1.27,0,F),f.add(C),C}),E=new Gi(new Ei({map:x,blending:Ri,depthWrite:!1,transparent:!0,color:"#ff7a1a",toneMapped:!1,opacity:.5}));E.position.set(-1.9,0,0),E.scale.setScalar(2.6),f.add(E);let S=Ni("#ffb300",{metalness:.2,emissive:"#ff9500",emissiveIntensity:.2}),A=new sn(new Xt([[.08,.5],[-.32,-.09],[-.05,-.09],[-.1,-.5],[.32,.12],[.04,.12]].map(F=>new be(...F))),{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3});A.translate(0,0,-.06);let w=()=>{let F=new Xe,C=new Ge(new Ut(.62,.62,.16,48),S),D=new Ge(A,Ni("#fff3cf",{emissive:"#ffffff",emissiveIntensity:.15}));return C.rotation.x=Math.PI/2,D.scale.set(.8,.8,1.6),F.add(C,D),F},y=()=>{let F=new Xe;return[1,.68,.4].forEach((C,D)=>{let L=new Ge(_,p[D]);L.scale.setScalar(C*.55),L.position.set(0,-(1-C)*.5,D*.12),F.add(L)}),F},b=qn(),U=[...b.map(F=>[F.g,.62]),[w(),.5],[w(),.42],[y(),.75],[cc(1,"#1660c4"),.5],[cc(2,"#5b2bb8"),.46],[cc(3,"#0b7a4b"),.44]].map(([F,C],D,L)=>(a.add(F),{g:F,s:C,u:D*7%L.length/L.length,lane:D*5%L.length/(L.length-1),z:D%3===0?-2.6:-1.3,v:.8+D%4*.12,r:D*1.3,isPhone:D>8})),I=new It({roughness:1,color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.25}),O=150,H=new Gt(new Rt(1,22,16),I,O),J=new _t;H.frustumCulled=!1,a.add(H);let N=F=>{let C=Math.sin(F*127.1)*43758.5;return C-Math.floor(C)},k=[];for(let F=0;F<8;F++)for(let C=0;C<6;C++)k.push({floor:!1,u:F/8+N(F)*.06,y:N(F+9),z:-5-2.5*N(F+20),dx:(C-2.5)*.42,dy:.22*Math.sin(C*2.1+F),r:.3+.28*Math.sin((C+.5)/6*Math.PI)+.08*N(C+F),v:.35});for(;k.length<O;){let F=k.length,C=F%2;k.push({floor:!0,u:F/(O-48)+N(F)*.02,y:0,z:C?-2.4:1.1,dx:0,dy:.25*N(F+5)+(C?.22:-.1),r:.42+.35*N(F+3),v:C?.9:1.5})}let te=26,$=new Gt(new qt(.012,1,3,8),new Pt({color:"#ffffff",transparent:!0,opacity:.65,depthWrite:!1,toneMapped:!1}),te);$.frustumCulled=!1,a.add($);let le=new Float32Array(450);for(let F=0;F<150;F++)le[F*3]=(N(F+1)-.5)*26,le[F*3+1]=(N(F+400)-.4)*12,le[F*3+2]=-10;let re=new vt;re.setAttribute("position",new kt(le,3));let he=new jr(re,new Ks({map:x,size:.22,color:"#ffffff",transparent:!0,depthWrite:!1,opacity:0,toneMapped:!1}));a.add(he);let j=(F,C)=>{let D=new Xe;D.add(new Ge(new Rt(.62,48,32),Ni(F,{emissive:C,emissiveIntensity:.35,roughness:.6})));let L=new Gi(new Ei({map:x,color:C,transparent:!0,depthWrite:!1,opacity:.6,toneMapped:!1}));return L.scale.setScalar(4),L.position.z=-.7,D.add(L),D.userData.tick=Ms(D,.6,.02,1.5),a.add(D),D},Ie=j("#ffc21a","#ffb000"),Ne=j("#e8e6ff","#b9b8ff");for(let[F,C,D]of[[-.3,.32,.12],[.36,-.26,.15],[.34,.34,.07]]){let L=new Ge(new Rt(D,20,14),Ni("#c3c0ee"));L.scale.z=.35,L.position.set(F,C,Math.sqrt(.385-F*F-C*C)),L.lookAt(F*3,C*3,2),Ne.add(L)}let ne=vr,de=0,Ee=lc*.4,we=-1,Me=0,ve=null,et=0,Pe=2.2,Ce=!1,De=0,ie=0,ye=-1,fe=0,X=[qa[0][0].clone(),qa[0][1],qa[0][2].clone(),qa[0][3].clone()],_e=["flip","loop","spin"],Le={flip:1,loop:1.5,spin:.95};function Te(F){ve||(ve=F,Me=0,ie=1,h.set(F==="flip"?"leap":"surf"))}let xe=new Et(30,1,.1,80);function He(){let F=i.clientWidth,C=i.clientHeight;if(!F||!C)return;r.setSize(F,C,!1),xe.aspect=F/C,ne=xe.aspect<1?tv:vr;let D=2*Math.tan(15*Math.PI/180),L=Math.max(ne.h/D,ne.w/(D*xe.aspect));ze=L*D/2,z=ze*xe.aspect,xe.position.set(0,.5,L),xe.lookAt(0,0,0),xe.updateProjectionMatrix(),xe.updateMatrixWorld()}let ze=2.8,z=4.8;function ke(F){de+=F,Ee+=F,Me+=F;let C=Math.floor(Ee/lc)%4;C!==we&&(we=C,n?.(C));let D=1-Math.exp(-1.6*F),L=qa[we];X[0].lerp(L[0],D),X[1]+=(L[1]-X[1])*D,X[2].lerp(L[2],D),X[3].lerp(L[3],D),o.color.copy(X[0]),o.intensity=X[1],l.color.copy(X[2]),I.color.copy(X[3]),I.emissive.copy(X[3]),De+=((we===3?1:0)-De)*D,he.material.opacity=De*.95,a.environmentIntensity=.45-.2*De,he.rotation.z=de*.01,Ce&&!ve&&Me>Pe&&(Te(_e[et++%3]),Pe=2.6);let ee=0;if(ve&&(ee=ac(Me/Le[ve],0,1),ee>=1)){let Je=ve;ve=null,Me=0,h.set(Je==="spin"?"surf":"surfcool"),h.poke()}let R=ev(ee),K=.55*Math.sin(de*.7)*(ne===vr?1:.35),se=.13*Math.sin(de*1.7)+.06*Math.sin(de*3.1),V=Math.cos(de*.7);ie*=Math.exp(-1.1*F);let ae=K,pe=ne.me[0]+se,oe=.1+.1*Math.sin(de*1.7+1)-.06*V,Fe=0,Re=0,me=-.2+.12*Math.sin(de*.9),Ue=0;if(ve==="flip"&&(Fe=1.05*Math.sin(Math.PI*ee),Re=-R*Math.PI*2),ve==="loop"){let Je=R*Math.PI*2,Tt=ne===vr?.62:.55;ae+=Math.sin(Je)*Tt*1.5,pe+=(1-Math.cos(Je))*Tt,oe+=Je}ve==="spin"&&(Ue=R*Math.PI*2,pe+=.25*Math.sin(Math.PI*ee)),u.position.set(ae,pe,0),u.rotation.set(.34,me+Ue,oe,"ZYX"),u.scale.setScalar(ne.me[1]),f.rotation.x=Re,d.position.y=.06+Fe,d.rotation.x=-.22,sc(_,de*1.8,.9);let Ae=(.34+.05*Math.sin(de*31))*(1+.8*ie);m.forEach((Je,Tt)=>{Je.scale.set(.2+.03*Math.sin(de*27+Tt),Ae*(1+.08*Math.sin(de*19+Tt*2)),.2),Je.position.x=-1.36-Ae*.9}),E.material.opacity=.35+.3*ie,fe+=((ve?.3:ye>-1?ye:.55)-fe)*(1-Math.exp(-6*F)),h.lookAt(fe,.05),h.update(F,xe);let nt=de*1.5+Ye;Ye+=F*ie*4,U.forEach((Je,Tt)=>{let Un=z*2+5-Je.z*.6,Mn=z+2.5-Je.z*.3-oc(nt*.62*Je.v+Je.u*Un,Un),Fn=-ze+.75,Ji=Wa(Fn,ne.top,Je.lane)+.12*Math.sin(de*1.2+Je.r);Je.g.position.set(Mn,Ji,Je.z),Je.g.rotation.set(Je.isPhone?.7+.5*Math.sin(de*.5+Je.r):.25*Math.sin(de+Je.r),de*(Je.isPhone?.5:.35)*(Tt%2?1:-1)+Je.r,.5*Math.sin(de*.8+Je.r)),(Tt<6||Tt===8)&&(Je.g.rotation.y=.5*Math.sin(de*.9+Je.r)),Je.g.scale.setScalar(Je.s*ne.debris)}),b.forEach((Je,Tt)=>{Je.power+=((Math.abs(Je.g.position.x-ae)<1.6?1:0)-Je.power)*(1-Math.exp(-6*F)),Je.tick(de,Je.power)}),k.forEach((Je,Tt)=>{let Un=(z+3-Je.z*.4)*2,Mn=Un/2-oc(nt*Je.v*.9+Je.u*Un,Un);J.position.set(Mn+Je.dx,Je.floor?-ze-.18+Je.dy+Je.z*.12:Wa(-ze*.5,ne.top+.6,Je.y)+Je.dy,Je.z),J.rotation.set(0,0,0),J.scale.set(Je.r*1.15,Je.r*.85,Je.r),J.updateMatrix(),H.setMatrixAt(Tt,J.matrix)}),H.instanceMatrix.needsUpdate=!0;for(let Je=0;Je<te;Je++){let Tt=z*2+6;J.position.set(z+3-oc(nt*(3.4+N(Je))+N(Je+50)*Tt,Tt),Wa(-ze+.4,ne.top+.2,N(Je+80)),-1.8+N(Je+30)*2),J.rotation.set(0,0,Math.PI/2),J.scale.set(1,(.35+.5*N(Je+7))*(1+ie*1.2),1),J.updateMatrix(),$.setMatrixAt(Je,J.matrix)}$.instanceMatrix.needsUpdate=!0,$.material.opacity=.3+.3*ie;let xt=oc(Ee/lc,4),mt=Je=>Math.sin(Math.PI*ac(Je,0,1)),Nn=Wa(-ze-1.6,ne===vr?1.25:.95,mt((xt+.35)/3.1)**.6),Ot=Wa(-ze-1.6,ne===vr?1.35:.95,mt((xt-2.85)/1.25)**.6);Ie.position.set(ne.sun,Nn,-3.5),Ne.position.set(-ne.sun,Ot,-3.5),Ie.userData.tick(de,we<2?1:0),Ne.userData.tick(de,0),Ie.rotation.z=.1*Math.sin(de),Ne.rotation.z=-.1*Math.sin(de*.8),a.updateMatrixWorld(!0)}let Ye=0,Ze=()=>Te(_e[et++%3]),Se=F=>{F.pointerType!=="touch"&&(ye=ac(F.clientX/innerWidth*2-1,-.9,.9))};i.addEventListener("click",Ze),i.addEventListener("pointermove",Se);let q=0,G=!1,Y=0,M=!1,g=F=>{let C=ac((F-q)/1e3,0,.05);q=F,r.ready&&ke(C),r.render(a,xe),G&&(Y=requestAnimationFrame(g))},P=()=>{let F=M&&!document.hidden&&!t;F!==G&&(G=F,cancelAnimationFrame(Y),F&&(q=performance.now(),Y=requestAnimationFrame(g)))},Q=new ResizeObserver(()=>{He(),t&&ke(.001),r.render(a,xe)}),Z=new IntersectionObserver(F=>{let C=F[F.length-1].intersectionRatio;M=C>.002,C>.45&&(Ce=!0),P()},{threshold:[0,.002,.01,.5]});if(He(),h.set("surf",!0),h.still(),ke(0),t){Ee=lc*1.5;for(let F=0;F<60;F++)ke(.03)}return r.render(a,xe),r.softStart(a,xe),Q.observe(i),Z.observe(i),document.addEventListener("visibilitychange",P),{trick:Ze,get state(){return{phase:we,trick:ve}},destroy(){M=!1,P(),Q.disconnect(),Z.disconnect(),document.removeEventListener("visibilitychange",P),i.removeEventListener("click",Ze),i.removeEventListener("pointermove",Se),a.traverse(F=>{F.geometry?.dispose();for(let C of[F.material].flat())C?.map?.dispose(),C?.dispose?.()}),r.dispose()}}}var si=(i,e,t)=>Math.max(e,Math.min(t,i)),$h=i=>i*i*(3-2*i),Mr=(i,e,t)=>i+(e-i)*t,Yn=i=>{let e=Math.sin(i*127.1+3.7)*43758.5;return e-Math.floor(e)},Kh={w:10,h:5.7,spots:[-2.15,2.15,-3.75,3.75],bot:.6,hill:[1.55,4.1,1.15],box:.92,low:1},sv={w:4.3,h:7.2,spots:[-1.55,1.55,-1.85,1.85],zs:[.75,.75,-.9,-.9],ups:[0,0,0,0],bot:.46,hill:[1.15,3,1.5],box:.86,low:1.5},Xa=(i,e)=>new pt({color:new We(i).multiplyScalar(.85),roughness:.42,clearcoat:.2,clearcoatRoughness:.35,specularIntensity:.5,toneMapped:!1,...e}),rv=[{head:["chip",0,2.36,.02,0,1.42],body:["battery",0,1.24,0,0,1.22],chest:["buzzer",0,1.24,.36,0,.52],hat:["led",0,3.17,0,0,.5]},{head:["buzzer",0,2.36,0,0,1.45],body:["battery",0,1.24,0,0,1.22],chest:["chip",0,1.3,.34,0,.6],hat:["motor",0,3.1,0,0,.42]},{head:["led",0,2.46,0,0,1.4],body:["chip",0,1.28,0,0,1.35],chest:["buzzer",0,1.28,.24,0,.55],hat:null},{head:["battery",0,2.4,0,Math.PI/2,1.5],body:["buzzer",0,1.22,0,0,1.45],chest:["chip",0,1.22,.3,0,.6],hat:["led",0,2.98,0,0,.45]}];function av(i){let e=new Xe,t=[],n=h=>qn(h)[0],s=(h,[,u,f,d,_,x],p)=>(h.body.position.set(0,0,0),h.g.position.set(u,f,d),h.g.rotation.z=_,h.g.scale.setScalar(x),h.y=f,e.add(h.g),p||h.body.traverse(m=>{m.name==="Face"&&(m.visible=!1)}),t.push(h),h),r=s(n(i.head[0]),i.head,!0),a=s(n(i.body[0]),i.body),o=i.hat&&s(n(i.hat[0]),i.hat);s(n(i.chest[0]),i.chest),i.head[0]==="battery"&&r.body.traverse(h=>{h.name==="Face"&&(h.rotation.z=-Math.PI/2,h.position.y=0,h.scale.setScalar(1.15))});let l=[0,1].map(h=>s(n("motor"),["",h?.3:-.3,.52,0,Math.PI,.64])),c=[0,1].map(h=>s(n("resistor"),["",h?.8:-.8,1.3,.06,0,.78]));return{g:e,list:t,head:r,body:a,hat:o,legs:l,arms:c,chipBody:i.body[0]==="chip"||i.body[0]==="buzzer"}}function ov(i,{theme:e="orange",still:t=!1}={}){let n=ln[e],s=Tn(i);s.setPixelRatio(Math.min(devicePixelRatio,2));let r=new Wt;r.environment=s.env,r.environmentIntensity=.45;let a=new Lt("#ffffff",2),o=new Lt(n.rim,1);a.position.set(-2.2,8,5),a.castShadow=!0,a.shadow.mapSize.set(2048,1024),a.shadow.radius=6,a.shadow.normalBias=.03,a.shadow.bias=-5e-4,Object.assign(a.shadow.camera,{left:-6,right:6,top:5,bottom:-4,near:1,far:18}),o.position.set(3,4,-4);let l=new Ai("#ffd24a",0,5,1.6);r.add(new rn("#ffffff",n.bounce,.75),a,o,l);let c=document.createElement("canvas");c.width=c.height=64;{let V=c.getContext("2d");V.fillStyle="#fff",V.fillRect(0,0,64,64),V.fillStyle="#c9c9c9",V.beginPath(),V.arc(32,32,9,0,7),V.fill()}let h=new yn(c);h.wrapS=h.wrapT=Gs,h.anisotropy=8,h.repeat.set(1,1);let u=120,f=10,d=new Float32Array((u+1)*(f+1)*3),_=new Float32Array((u+1)*(f+1)*2),x=[];for(let V=0;V<u;V++)for(let ae=0;ae<f;ae++){let pe=V*(f+1)+ae,oe=pe+f+1;x.push(pe,pe+1,oe,oe,pe+1,oe+1)}let p=new vt;p.setAttribute("position",new kt(d,3)),p.setAttribute("uv",new kt(_,2)),p.setIndex(x);let m=new Ge(p,new pt({color:"#ea7500",map:h,roughness:.7,specularIntensity:.2,toneMapped:!1,side:Ft}));m.receiveShadow=!0,r.add(m);let v=Kh,E=V=>v.hill[2]*$h(si((Math.abs(V)-v.hill[0])/(v.hill[1]-v.hill[0]),0,1));function S(){let V=0;for(let ae=0;ae<=u;ae++){let pe=(ae/u-.5)*24;for(let oe=0;oe<=f;oe++,V++){let Fe=-1.9+oe/f*9;d.set([pe,E(pe)-.22*Math.max(0,Fe-2)*Math.max(0,Fe-2)-.25*Math.max(0,-Fe-1.1),Fe],V*3),_.set([pe/.36,Fe/.36],V*2)}}p.attributes.position.needsUpdate=p.attributes.uv.needsUpdate=!0,p.computeVertexNormals()}let A=new Xe,w=Xa("#2b7bff"),y=Xa("#1553c9"),b=Xa("#0d2a66"),U=2.1,I=1.15,O=1.5,H=.12;r.add(A);let J=(V,ae,pe,oe,Fe,Re,me,Ue=A)=>{let Ae=new Ge(new on(V,ae,pe,4,Math.min(V,ae,pe)*.45),oe);return Ae.position.set(Fe,Re,me),Ae.castShadow=Ae.receiveShadow=!0,Ue.add(Ae),Ae};J(U,I,H,w,0,I/2,O/2),J(U,I,H,b,0,I/2,-O/2),J(H,I,O,y,-U/2+H/2,I/2,0),J(H,I,O,y,U/2-H/2,I/2,0),J(U+.12,.2,.2,y,0,I-.06,O/2+.01),J(U+.12,.2,.2,y,0,.1,O/2+.01);for(let V of[-1,1])J(.2,.2,O+.1,y,V*(U/2),I-.06,0);let N=new Xe;N.position.set(0,I+.06,-O/2),A.add(N),J(U+.2,.2,O+.2,w,0,.04,O/2,N),J(.7,.14,.14,y,0,.06,O+.1,N);let k=new Ge(new Ut(.36,.36,.1,48),Xa("#ffffff"));k.rotation.x=Math.PI/2,k.position.set(0,.53,O/2+.07),A.add(k);let te=new sn(new Xt([[.06,.28],[-.18,-.05],[-.03,-.05],[-.06,-.28],[.18,.07],[.02,.07]].map(V=>new be(...V))),{depth:.05,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:3}),$=Xa("#FF8303",{emissive:"#ff8303",emissiveIntensity:.1}),le=new Ge(te,$);le.position.set(0,.53,O/2+.12),le.scale.setScalar(.85),A.add(le);let re=Ga(),he=new Ge(new Ut(1.5,.75,2.6,40,1,!0),new Gn({transparent:!0,depthWrite:!1,side:Ft,uniforms:{a:{value:0}},vertexShader:"varying float h; void main(){ h = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float a; varying float h; void main(){ gl_FragColor = vec4(1.0, 0.82, 0.25, a * pow(1.0 - h, 1.6)); }"}));he.position.set(0,I+1.25,0),he.scale.z=.7,A.add(he);let j=bn();j.theme(e,!0);let Ie=new Xe;Ie.add(j.object),A.add(Ie);let Ne=qn();Ne.forEach(V=>{r.add(V.g),V.g.traverse(ae=>{ae.isMesh&&!ae.userData.nohit&&(ae.castShadow=!0)})});let ne=()=>new Pt({map:re,color:"#8a3c00",transparent:!0,depthWrite:!1,opacity:.55,toneMapped:!1}),de=rv.map((V,ae)=>{let pe=av(V);r.add(pe.g),pe.g.visible=!1;let oe=new Ge(new pn(1.5,.8),ne());return oe.rotation.x=-Math.PI/2,r.add(oe),{...pe,shadow:oe,mode:"in",t:0,hop:0,hopV:0,ph:ae*1.3,gone:0}}),Ee=90,we=["#ff3d71","#7c4dff","#2fd15b","#18c5f4","#ffb300","#2b7bff"],Me=new Gt(new dn(.11,.06,.016),new It({roughness:.5,toneMapped:!1,side:Ft}),Ee),ve=new _t;Me.frustumCulled=!1,r.add(Me);for(let V=0;V<Ee;V++)Me.setColorAt(V,new We(we[V%6]));let et=26,Pe=new Gt(new da(.07),new Pt({color:"#ffb300",toneMapped:!1}),et);Pe.frustumCulled=!1,r.add(Pe);let Ce=14,De=new Gt(new Rt(.2,18,14),new It({color:"#ffffff",roughness:1,emissive:"#ffffff",emissiveIntensity:.3}),Ce);De.frustumCulled=!1,r.add(De);let ie=0,ye=0,fe="gather",X=!1,_e=0,Le=1,Te=0,xe=0,He=0,ze=0,z=0,ke=9,Ye=0,Ze=!1,Se=0,q=0,G={gather:2.3,duck:.45,work:1.5,burst:2,party:3.4,leave:1.6};function Y(V){if(fe=V,ye=0,V==="gather"&&j.set(["excited","happy","surprised","excited"][_e%4]),V==="burst"){ke=0,Te=22,z=5,He=2;let ae=de[_e];ae.mode="fly",ae.t=0,ae.gone=0,ae.g.visible=!0,_e++,j.set("win")}V==="party"&&(j.set("celebrating"),ke=0),V==="leave"&&j.set("wave")}function M(){fe==="gather"?Y("duck"):fe==="duck"?Y("work"):fe==="work"?Y("burst"):fe==="burst"?Y(_e>=4?"party":"gather"):fe==="party"?Y("leave"):(de.forEach(V=>{V.mode="in",V.g.visible=!1}),_e=0,Y("gather"))}let g=new Et(24,1,.1,80);function P(){let V=i.clientWidth,ae=i.clientHeight;if(!V||!ae)return;s.setSize(V,ae,!1),g.aspect=V/ae,v=g.aspect<1?sv:Kh,S();let pe=2*Math.tan(12*Math.PI/180),oe=Math.max(v.h/pe,v.w/(pe*g.aspect)),Fe=oe*pe/2-v.low;g.position.set(0,Fe+1.7,oe),g.lookAt(0,Fe,0),g.updateProjectionMatrix(),g.updateMatrixWorld()}function Q(V){ie+=V,X&&(ye+=V*(Ze&&fe!=="burst"?1.5:1)),ke+=V,X&&ye>G[fe]&&M();let ae=fe==="duck"?ye>.22:fe==="work",pe=fe==="duck"||fe==="work";Te+=((ae?0:1)-Le)*190*V,Te*=Math.exp(-11*V),Le+=Te*V,Le<0&&(Le=0,Te<-2&&(z-=2.5),Te*=-.3),He+=((pe?-.1:X?1:0)-xe)*130*V,He*=Math.exp(-9.5*V),xe+=He*V,z+=-ze*220*V,z*=Math.exp(-8*V),ze=si(ze+z*V,-.22,.25),Ye+=((fe==="work"?1:0)-Ye)*(1-Math.exp(-12*V)),fe==="work"&&(Se-=V)<0&&(Se=.16+.14*Yn(ie),z+=2.2*(Yn(ie*3)>.5?1:-1));let oe=v.box;A.scale.set(oe*(1-ze*.5),oe*(1+ze),oe*(1-ze*.5)),A.position.set(Ye*.03*Math.sin(ie*61),Ye*.09*Math.abs(Math.sin(ie*17)),0),A.rotation.z=Ye*.05*Math.sin(ie*23),A.rotation.y=.04*Math.sin(ie*.8),N.rotation.x=-Le*2.5-Ye*.07*Math.abs(Math.sin(ie*29));let Fe=Math.max(Ye*(.35+.2*Math.sin(ie*31)),ke<1.2&&fe==="burst"?(1-ke/1.2)*.9:0,fe==="gather"?.22:0);he.material.uniforms.a.value=Le>.2?Fe*.75:0,he.visible=Le>.2,l.position.set(0,1.5*oe,.2),l.intensity=Fe*16,$.emissiveIntensity=.1+Ye*(.6+.4*Math.sin(ie*25)),Ie.position.set(0,Mr(-1.75,.62,xe),-.05),Ie.scale.setScalar(.68),Ie.visible=xe>.02,fe==="gather"?j.lookAt(Math.sin(ie*2.1)*.8,-.7):fe==="burst"?j.lookAt(si((v.spots[_e-1]??0)/2.5,-1,1),.1):j.lookAt(0,0),j.update(V,g),Ne.forEach((me,Ue)=>{let Ae=Ue%2?1:-1,nt=fe==="gather"&&X?si((ye-.35-Ue*.22)/.85,0,1):0,xt=g.aspect*(v.h/2)+.8,mt=Ae*Math.min(xt,5.6),Nn=1.5+.3*(Ue>>1);if(me.g.visible=nt>0&&nt<1,!me.g.visible)return;let Ot=nt;me.g.position.set(Mr(mt,Ae*.34,Ot),Mr(Nn,1*oe,Ot*Ot)+1.35*4*Ot*(1-Ot)*.62,.35),me.g.rotation.set(0,.5*Math.sin(ie*3+Ue),Ae*Ot*6),me.g.scale.setScalar(.55*Math.min(1,(1-Ot)*5)*Math.min(1,Ot*6)),me.power=.7,me.tick(ie,me.power),nt>.94&&(z+=V*14)}),de.forEach((me,Ue)=>{let Ae=v.spots[Ue],nt=v.zs?v.zs[Ue]:.35,xt=E(Ae),mt=v.bot;me.t+=V;let Nn=Ae,Ot=xt,Je=nt,Tt=mt,Un=0,Mn=0;if(me.mode==="fly"){let ht=si(me.t/1.05,0,1),On=$h(ht);Nn=Ae*On,Je=Mr(.95,nt,On),Ot=Mr(.7*oe,xt,ht)+4*ht*(1-ht)*(v===Kh?1.5:1.9),Tt=mt*Mr(.35,1,Math.min(1,ht*2)),Mn=-Math.sign(Ae)*On*Math.PI*2,ht>=1&&(me.mode="stand",me.hopV=-3.4,me.t=0)}if(fe==="leave"&&me.mode==="stand"){let ht=si((ye-Ue*.12)/1.1,0,1);Ot+=3.2*ht*ht*ht,Tt=mt*(1-$h(si(ht*1.35-.35,0,1))),Un=ht*5}me.hopV+=-me.hop*170*V,me.hopV*=Math.exp(-7*V),me.hop=si(me.hop+me.hopV*V,-.25,.25);let Fn=fe==="party"||fe==="leave"||Ze,Ji=me.mode==="stand"?Math.abs(Math.sin(ie*(Fn?6:2.2)+me.ph))*(Fn?.3:.04):0;if(me.g.visible=me.mode!=="in"&&Tt>.01,me.shadow.visible=me.mode==="stand"&&me.g.visible,!me.g.visible)return;me.g.position.set(Nn,Ot+Ji*mt,Je),me.g.rotation.set(0,me.mode==="fly"?0:-Math.sign(Ae)*.25+Un+(Fn?.25*Math.sin(ie*3+me.ph):0),Mn+(Fn?.08*Math.sin(ie*6+me.ph):0)),me.g.scale.set(Tt*(1-me.hop*.5),Tt*(1+me.hop),Tt*(1-me.hop*.5)),me.shadow.position.set(Ae,xt+.02,nt+.02),me.shadow.rotation.set(-Math.PI/2,Math.atan2(E(Ae+.05)-E(Ae-.05),.1)*-1,0),me.shadow.scale.setScalar(mt*1.5*(1-Ji*.6)),me.shadow.material.opacity=.6*Math.min(1,Tt/mt);let Sr=me.mode==="fly"||fe==="leave";me.list.forEach(ht=>{let On=ht===me.head||ht===me.hat?1:me.legs.includes(ht)?Sr?1:Fn?.5:.12:me.arms.includes(ht)||ht.name==="battery"?0:.15;ht.power+=(On-ht.power)*(1-Math.exp(-8*V)),ht.tick(ie,ht.power)}),me.arms.forEach((ht,On)=>{let Er=On?1:-1,$i=Fn||Sr||me.t<2.6&&On===1,br=$i?.8+.4*Math.sin(ie*9+me.ph+On):-1+.06*Math.sin(ie*2+me.ph);ht.aim=(ht.aim??br)+(br-(ht.aim??br))*(1-Math.exp(-10*V)),ht.g.position.set(Er*(.36+(me.chipBody?.14:0)+Math.cos(ht.aim)*.44),1.56+Math.sin(ht.aim)*.44,.06),ht.g.rotation.z=Er*ht.aim}),me.head.g.position.x=.05*Math.sin(ie*3+me.ph),me.hat&&(me.hat.g.position.x=me.head.g.position.x)}),Me.visible=ke<2.8;let Re=1.3*oe;if(Me.visible){for(let me=0;me<Ee;me++){let Ue=Yn(me)*6.283,Ae=.4+Yn(me+99)*2.4,nt=3.2+Yn(me+200)*3.2;ve.position.set(Math.cos(Ue)*Ae*ke,Re+nt*ke-3*ke*ke,.4+Math.sin(Ue)*Ae*.5*ke),ve.rotation.set(me+ke*7,me*2+ke*5,ke*4),ve.scale.setScalar((.6+Yn(me+50)*.8)*si(2.8-ke,0,1)),ve.updateMatrix(),Me.setMatrixAt(me,ve.matrix)}Me.instanceMatrix.needsUpdate=!0}for(let me=0;me<et;me++){let Ue=(ie*(1.4+Yn(me))+Yn(me+9))%1,Ae=Yn(me+Math.floor(ie*(1.4+Yn(me))+Yn(me+9))*7)*6.283;ve.position.set(Math.cos(Ae)*(1+Ue*1.1)*oe,(I+.05+Math.abs(Math.sin(Ae*3))*.9*Ue-.6*Ue*Ue)*oe,.5+Math.sin(Ae)*.6),ve.rotation.set(Ue*9,Ue*7,me),ve.scale.setScalar(Math.max(.001,Ye*(1-Ue)*1.3)),ve.updateMatrix(),Pe.setMatrixAt(me,ve.matrix)}Pe.instanceMatrix.needsUpdate=!0,Pe.visible=Ye>.02;for(let me=0;me<Ce;me++){let Ue=si(ke/.9,0,1),Ae=me/Ce*6.283;ve.position.set(Math.cos(Ae)*(1+Ue*1.3)*oe,.2+Ue*.35,.3+Math.sin(Ae)*(.7+Ue*.7)*oe),ve.rotation.set(0,0,0),ve.scale.setScalar(Math.max(.001,fe==="burst"?Math.sin(Math.PI*Math.min(1,Ue+.06))*(.7+Yn(me)):.001)),ve.updateMatrix(),De.setMatrixAt(me,ve.matrix)}De.instanceMatrix.needsUpdate=!0,De.visible=fe==="burst"&&ke<.9,r.updateMatrixWorld(!0)}let Z=()=>{!t&&(fe==="gather"||fe==="party")&&(ye=99),z+=3,j.poke()};i.addEventListener("click",Z);let F=0,C=!1,D=0,L=!1,ee=V=>{let ae=si((V-F)/1e3,0,.034);F=V,s.ready&&Q(ae),s.render(r,g),C&&(D=requestAnimationFrame(ee))},R=()=>{let V=L&&!document.hidden&&!t;V!==C&&(C=V,cancelAnimationFrame(D),V&&(F=performance.now(),D=requestAnimationFrame(ee)))},K=new ResizeObserver(()=>{P(),t&&Q(.001),s.render(r,g)}),se=new IntersectionObserver(V=>{let ae=V[V.length-1].intersectionRatio;L=ae>.002,ae>.4&&(X=!0),R()},{threshold:[0,.002,.01,.45]});if(P(),j.set("excited",!0),j.still(),t){X=!0;for(let V=0;V<1400&&!(fe==="party"&&ye>1.2);V++)Q(.03)}else Q(0);return s.render(r,g),s.softStart(r,g),K.observe(i),se.observe(i),document.addEventListener("visibilitychange",R),{cheer(V){V===Ze||t||(Ze=V,V&&(z+=2.5,de.forEach(ae=>{ae.hopV+=3}),j.poke()))},get state(){return{mode:fe,robots:_e}},destroy(){L=!1,R(),K.disconnect(),se.disconnect(),document.removeEventListener("visibilitychange",R),i.removeEventListener("click",Z),r.traverse(V=>{V.geometry?.dispose();for(let ae of[V.material].flat())ae?.map?.dispose(),ae?.dispose?.()}),s.dispose()}}}export{ov as box,iv as fly,Uy as hop,jy as league,Iy as meet,Ay as mount,Yy as streak};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
