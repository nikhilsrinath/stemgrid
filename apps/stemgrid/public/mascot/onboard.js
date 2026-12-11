var hg=Object.defineProperty;var ug=(n,e)=>{for(var t in e)hg(n,t,{get:e[t],enumerable:!0})};var Op=0,md=1,Hp=2;var Wr=1,Bp=2,Vo=3,_r=0,Zn=1,gn=2,Xr=0,Di=1,An=2,gd=3,xd=4,zp=5;var qr=100,kp=101,Gp=102,Vp=103,Wp=104,Xp=200,qp=201,Yp=202,Zp=203,yd=204,_d=205,$p=206,Jp=207,Kp=208,jp=209,Qp=210,e0=211,t0=212,n0=213,i0=214,bc=0,Tc=1,wc=2,Ro=3,Rc=4,Ac=5,Cc=6,Pc=7,Qc=0,s0=1,r0=2,Ss=0,vd=1,Md=2,Ed=3,Sd=4,bd=5,Td=6,al=7,td="attached",o0="detached",wd=300,Yr=301,Wo=302,eh=303,th=304,pr=1e3,_s=1001,Ic=1002,ni=1003,a0=1004;var ll=1005;var si=1006,nh=1007;var Zs=1008;var Ni=1009,Rd=1010,Ad=1011,Xo=1012,ih=1013,ds=1014,Wi=1015,fs=1016,sh=1017,rh=1018,Zr=1020,Cd=35902,Pd=35899,Id=1021,Ld=1022,es=1023,ks=1026,$s=1027,oh=1028,ah=1029,vr=1030,lh=1031;var ch=1033,cl=33776,hl=33777,ul=33778,dl=33779,hh=35840,uh=35841,dh=35842,fh=35843,ph=36196,mh=37492,gh=37496,xh=37488,yh=37489,fl=37490,_h=37491,vh=37808,Mh=37809,Eh=37810,Sh=37811,bh=37812,Th=37813,wh=37814,Rh=37815,Ah=37816,Ch=37817,Ph=37818,Ih=37819,Lh=37820,Dh=37821,Nh=36492,Uh=36494,Fh=36495,Oh=36283,Hh=36284,pl=36285,Bh=36286;var Ia=2300,Lc=2301,Ec=2302,nd=2303,id=2400,sd=2401,rd=2402,l0=2500;var c0=3200;var ml=0,h0=1,Js="",sn="srgb",La="srgb-linear",Da="linear",hn="srgb";var Sc=7680;var u0=519,d0=512,f0=513,p0=514,Dd=515,m0=516,g0=517,Nd=518,Ud=519,Fd=35044,qo=35048;var Od="300 es",Ji=2e3,Ao=2001;function dg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function x0(){let n=Na("canvas");return n.style.display="block",n}var qf={},Co=null;function Ua(...n){let e="THREE."+n.shift();Co?Co("log",e,...n):console.log(e,...n)}function y0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function wt(...n){n=y0(n);let e="THREE."+n.shift();if(Co)Co("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function It(...n){n=y0(n);let e="THREE."+n.shift();if(Co)Co("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Fr(...n){let e=n.join(" ");e in qf||(qf[e]=!0,wt(...n))}function _0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var v0={[bc]:bc,[wc]:Cc,[Rc]:Rc,[Ro]:Ac,[Tc]:Tc,[Cc]:wc,[Pc]:Pc,[Ac]:Ro},Ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yf=1234567,Ra=Math.PI/180,Po=180/Math.PI;function ps(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[n&255]+ci[n>>8&255]+ci[n>>16&255]+ci[n>>24&255]+"-"+ci[e&255]+ci[e>>8&255]+"-"+ci[e>>16&15|64]+ci[e>>24&255]+"-"+ci[t&63|128]+ci[t>>8&255]+"-"+ci[t>>16&255]+ci[t>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function Wt(n,e,t){return Math.max(e,Math.min(t,n))}function Hd(n,e){return(n%e+e)%e}function pg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function mg(n,e,t){return n!==e?(t-n)/(e-n):0}function Aa(n,e,t){return(1-t)*n+t*e}function gg(n,e,t,i){return Aa(n,e,1-Math.exp(-t*i))}function xg(n,e=1){return e-Math.abs(Hd(n,e*2)-e)}function yg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _g(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function vg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Mg(n,e){return n+Math.random()*(e-n)}function Eg(n){return n*(.5-Math.random())}function Sg(n){n!==void 0&&(Yf=n);let e=Yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bg(n){return n*Ra}function Tg(n){return n*Po}function wg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Rg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Bd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ag(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),y=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*y,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*y,a*c);break;case"ZYZ":n.set(l*y,l*f,a*h,a*c);break;default:wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zd(n,e){if(e.constructor===Float32Array)return n;let t=zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function kd(n,e){if(e.constructor===Float32Array)return n;let t=zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Yo={DEG2RAD:Ra,RAD2DEG:Po,generateUUID:ps,clamp:Wt,euclideanModulo:Hd,mapLinear:pg,inverseLerp:mg,lerp:Aa,damp:gg,pingpong:xg,smoothstep:yg,smootherstep:_g,randInt:vg,randFloat:Mg,randFloatSpread:Eg,seededRandom:Sg,degToRad:bg,radToDeg:Tg,isPowerOfTwo:wg,ceilPowerOfTwo:Rg,floorPowerOfTwo:Bd,setQuaternionFromProperEuler:Ag,normalize:kd,denormalize:zd},De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Wt(this.x,e.x,t.x),this.y=Wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Wt(this.x,e,t),this.y=Wt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],y=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==y){let p=l*d+c*f+h*y+u*_;p<0&&(d=-d,f=-f,y=-y,_=-_,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),w=Math.sin(v);m=Math.sin(m*v)/w,a=Math.sin(a*v)/w,l=l*m+d*a,c=c*m+f*a,h=h*m+y*a,u=u*m+_*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+y*a,u=u*m+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],y=r[o+3];return e[t]=a*y+h*u+l*f-c*d,e[t+1]=l*y+h*d+c*u-a*f,e[t+2]=c*y+h*f+a*d-l*u,e[t+3]=h*y-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*y,this._y=c*f*u-d*h*y,this._z=c*h*y+d*f*u,this._w=c*h*u-d*f*y;break;case"YXZ":this._x=d*h*u+c*f*y,this._y=c*f*u-d*h*y,this._z=c*h*y-d*f*u,this._w=c*h*u+d*f*y;break;case"ZXY":this._x=d*h*u-c*f*y,this._y=c*f*u+d*h*y,this._z=c*h*y+d*f*u,this._w=c*h*u-d*f*y;break;case"ZYX":this._x=d*h*u-c*f*y,this._y=c*f*u+d*h*y,this._z=c*h*y-d*f*u,this._w=c*h*u+d*f*y;break;case"YZX":this._x=d*h*u+c*f*y,this._y=c*f*u+d*h*y,this._z=c*h*y-d*f*u,this._w=c*h*u-d*f*y;break;case"XZY":this._x=d*h*u-c*f*y,this._y=c*f*u-d*h*y,this._z=c*h*y+d*f*u,this._w=c*h*u+d*f*y;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Wt(this.x,e.x,t.x),this.y=Wt(this.y,e.y,t.y),this.z=Wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Wt(this.x,e,t),this.y=Wt(this.y,e,t),this.z=Wt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cu.copy(this).projectOnVector(e),this.sub(Cu)}reflect(e){return this.sub(Cu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cu=new O,Zf=new Ht,Nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],y=i[8],_=s[0],p=s[3],m=s[6],v=s[1],w=s[4],M=s[7],R=s[2],b=s[5],g=s[8];return r[0]=o*_+a*v+l*R,r[3]=o*p+a*w+l*b,r[6]=o*m+a*M+l*g,r[1]=c*_+h*v+u*R,r[4]=c*p+h*w+u*b,r[7]=c*m+h*M+u*g,r[2]=d*_+f*v+y*R,r[5]=d*p+f*w+y*b,r[8]=d*m+f*M+y*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,y=t*u+i*d+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pu.makeScale(e,t)),this}rotate(e){return Fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pu.makeRotation(-e)),this}translate(e,t){return Fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pu=new Nt,$f=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cg(){let n={enabled:!0,workingColorSpace:La,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===hn&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===hn&&(s.r=wo(s.r),s.g=wo(s.g),s.b=wo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Js?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[La]:{primaries:e,whitePoint:i,transfer:Da,toXYZ:$f,fromXYZ:Jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:i,transfer:hn,toXYZ:$f,fromXYZ:Jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}var Kt=Cg();function zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lo,Dc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{lo===void 0&&(lo=Na("canvas")),lo.width=e.width,lo.height=e.height;let s=lo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=lo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zs(t[i]/255)*255):t[i]=zs(t[i]);return{data:t,width:e.width,height:e.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pg=0,Io=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Iu(s[o].image)):r.push(Iu(s[o]))}else r=Iu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Iu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}var Ig=0,Lu=new O,ri=class n extends Ms{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_s,s=_s,r=si,o=Zs,a=es,l=Ni,c=n.DEFAULT_ANISOTROPY,h=Js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=ps(),this.name="",this.source=new Io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lu).x}get height(){return this.source.getSize(Lu).y}get depth(){return this.source.getSize(Lu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){wt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pr:e.x=e.x-Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case Ic:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pr:e.y=e.y-Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case Ic:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=wd;ri.DEFAULT_ANISOTROPY=1;var dn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],y=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(y-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(y+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(f+1)/2,R=(m+1)/2,b=(h+d)/4,g=(u+_)/4,S=(y+p)/4;return w>M&&w>R?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=g/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=S/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=g/r,s=S/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-y)*(p-y)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-y)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Wt(this.x,e.x,t.x),this.y=Wt(this.y,e.y,t.y),this.z=Wt(this.z,e.z,t.z),this.w=Wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Wt(this.x,e,t),this.y=Wt(this.y,e,t),this.z=Wt(this.z,e,t),this.w=Wt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends Ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ri({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Io(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends Nc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fa=class extends ri{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends ri{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ct=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,y,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,y,_,p)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,y,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=y,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/co.setFromMatrixColumn(e,0).length(),r=1/co.setFromMatrixColumn(e,1).length(),o=1/co.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,y=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+y*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=y+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,y=c*h,_=c*u;t[0]=d+_*a,t[4]=y*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-y,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,y=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=y+f*a,t[1]=f+y*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,y=a*h,_=a*u;t[0]=l*h,t[4]=y*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-y,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,y=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=y*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+y,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,y=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-y,t[2]=y*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lg,e,Dg)}lookAt(e,t,i){let s=this.elements;return Hi.subVectors(e,t),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),lr.crossVectors(i,Hi),lr.lengthSq()===0&&(Math.abs(i.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),lr.crossVectors(i,Hi)),lr.normalize(),Zl.crossVectors(Hi,lr),s[0]=lr.x,s[4]=Zl.x,s[8]=Hi.x,s[1]=lr.y,s[5]=Zl.y,s[9]=Hi.y,s[2]=lr.z,s[6]=Zl.z,s[10]=Hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],y=i[2],_=i[6],p=i[10],m=i[14],v=i[3],w=i[7],M=i[11],R=i[15],b=s[0],g=s[4],S=s[8],C=s[12],I=s[1],N=s[5],B=s[9],U=s[13],D=s[2],K=s[6],Y=s[10],ne=s[14],ue=s[3],se=s[7],oe=s[11],ye=s[15];return r[0]=o*b+a*I+l*D+c*ue,r[4]=o*g+a*N+l*K+c*se,r[8]=o*S+a*B+l*Y+c*oe,r[12]=o*C+a*U+l*ne+c*ye,r[1]=h*b+u*I+d*D+f*ue,r[5]=h*g+u*N+d*K+f*se,r[9]=h*S+u*B+d*Y+f*oe,r[13]=h*C+u*U+d*ne+f*ye,r[2]=y*b+_*I+p*D+m*ue,r[6]=y*g+_*N+p*K+m*se,r[10]=y*S+_*B+p*Y+m*oe,r[14]=y*C+_*U+p*ne+m*ye,r[3]=v*b+w*I+M*D+R*ue,r[7]=v*g+w*N+M*K+R*se,r[11]=v*S+w*B+M*Y+R*oe,r[15]=v*C+w*U+M*ne+R*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],y=e[3],_=e[7],p=e[11],m=e[15],v=l*f-c*d,w=a*f-c*u,M=a*d-l*u,R=o*f-c*h,b=o*d-l*h,g=o*u-a*h;return t*(_*v-p*w+m*M)-i*(y*v-p*R+m*b)+s*(y*w-_*R+m*g)-r*(y*M-_*b+p*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],y=e[12],_=e[13],p=e[14],m=e[15],v=t*a-i*o,w=t*l-s*o,M=t*c-r*o,R=i*l-s*a,b=i*c-r*a,g=s*c-r*l,S=h*_-u*y,C=h*p-d*y,I=h*m-f*y,N=u*p-d*_,B=u*m-f*_,U=d*m-f*p,D=v*U-w*B+M*N+R*I-b*C+g*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/D;return e[0]=(a*U-l*B+c*N)*K,e[1]=(s*B-i*U-r*N)*K,e[2]=(_*g-p*b+m*R)*K,e[3]=(d*b-u*g-f*R)*K,e[4]=(l*I-o*U-c*C)*K,e[5]=(t*U-s*I+r*C)*K,e[6]=(p*M-y*g-m*w)*K,e[7]=(h*g-d*M+f*w)*K,e[8]=(o*B-a*I+c*S)*K,e[9]=(i*I-t*B-r*S)*K,e[10]=(y*b-_*M+m*v)*K,e[11]=(u*M-h*b-f*v)*K,e[12]=(a*C-o*N-l*S)*K,e[13]=(t*N-i*C+s*S)*K,e[14]=(_*w-y*R-p*v)*K,e[15]=(h*R-u*w+d*v)*K,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,y=r*u,_=o*h,p=o*u,m=a*u,v=l*c,w=l*h,M=l*u,R=i.x,b=i.y,g=i.z;return s[0]=(1-(_+m))*R,s[1]=(f+M)*R,s[2]=(y-w)*R,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(d+m))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(y+w)*g,s[9]=(p-v)*g,s[10]=(1-(d+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=co.set(s[0],s[1],s[2]).length(),a=co.set(s[4],s[5],s[6]).length(),l=co.set(s[8],s[9],s[10]).length();r<0&&(o=-o),cs.copy(this);let c=1/o,h=1/a,u=1/l;return cs.elements[0]*=c,cs.elements[1]*=c,cs.elements[2]*=c,cs.elements[4]*=h,cs.elements[5]*=h,cs.elements[6]*=h,cs.elements[8]*=u,cs.elements[9]*=u,cs.elements[10]*=u,t.setFromRotationMatrix(cs),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Ji,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),y,_;if(l)y=r/(o-r),_=o*r/(o-r);else if(a===Ji)y=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ao)y=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ji,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),y,_;if(l)y=1/(o-r),_=o/(o-r);else if(a===Ji)y=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ao)y=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=y,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},co=new O,cs=new Ct,Lg=new O(0,0,0),Dg=new O(1,1,1),lr=new O,Zl=new O,Hi=new O,Kf=new Ct,jf=new Ht,ui=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jf.setFromEuler(this),this.setFromQuaternion(jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ng=0,Qf=new O,ho=new Ht,Ns=new Ct,$l=new O,ma=new O,Ug=new O,Fg=new Ht,ep=new O(1,0,0),tp=new O(0,1,0),np=new O(0,0,1),ip={type:"added"},Og={type:"removed"},uo={type:"childadded",child:null},Du={type:"childremoved",child:null},$t=class n extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new ui,i=new Ht,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Nt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ho.setFromAxisAngle(e,t),this.quaternion.multiply(ho),this}rotateOnWorldAxis(e,t){return ho.setFromAxisAngle(e,t),this.quaternion.premultiply(ho),this}rotateX(e){return this.rotateOnAxis(ep,e)}rotateY(e){return this.rotateOnAxis(tp,e)}rotateZ(e){return this.rotateOnAxis(np,e)}translateOnAxis(e,t){return Qf.copy(e).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ep,e)}translateY(e){return this.translateOnAxis(tp,e)}translateZ(e){return this.translateOnAxis(np,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ns.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$l.copy(e):$l.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ns.lookAt(ma,$l,this.up):Ns.lookAt($l,ma,this.up),this.quaternion.setFromRotationMatrix(Ns),s&&(Ns.extractRotation(s.matrixWorld),ho.setFromRotationMatrix(Ns),this.quaternion.premultiply(ho.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(It("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ip),uo.child=e,this.dispatchEvent(uo),uo.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Og),Du.child=e,this.dispatchEvent(Du),Du.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ip),uo.child=e,this.dispatchEvent(uo),uo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,Ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$t.DEFAULT_UP=new O(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,y=.005;c.inputState.pinching&&d>f+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},M0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},Jl={h:0,s:0,l:0};function Nu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Kt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Kt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Kt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Kt.workingColorSpace){if(e=Hd(e,1),t=Wt(t,0,1),i=Wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Nu(o,r,e+1/3),this.g=Nu(o,r,e),this.b=Nu(o,r,e-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function i(r){r!==void 0&&parseFloat(r)<1&&wt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:wt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);wt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let i=M0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):wt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}copyLinearToSRGB(e){return this.r=wo(e.r),this.g=wo(e.g),this.b=wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Kt.workingToColorSpace(hi.copy(this),e),Math.round(Wt(hi.r*255,0,255))*65536+Math.round(Wt(hi.g*255,0,255))*256+Math.round(Wt(hi.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Kt.workingColorSpace){Kt.workingToColorSpace(hi.copy(this),t);let i=hi.r,s=hi.g,r=hi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Kt.workingColorSpace){return Kt.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=sn){Kt.workingToColorSpace(hi.copy(this),e);let t=hi.r,i=hi.g,s=hi.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+t,cr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cr),e.getHSL(Jl);let i=Aa(cr.h,Jl.h,t),s=Aa(cr.s,Jl.s,t),r=Aa(cr.l,Jl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Re;Re.NAMES=M0;var Oa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fn=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hs=new O,Us=new O,Uu=new O,Fs=new O,fo=new O,po=new O,sp=new O,Fu=new O,Ou=new O,Hu=new O,Bu=new dn,zu=new dn,ku=new dn,Bs=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hs.subVectors(e,t),s.cross(hs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hs.subVectors(s,t),Us.subVectors(i,t),Uu.subVectors(e,t);let o=hs.dot(hs),a=hs.dot(Us),l=hs.dot(Uu),c=Us.dot(Us),h=Us.dot(Uu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,y=(o*h-a*l)*d;return r.set(1-f-y,y,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fs)===null?!1:Fs.x>=0&&Fs.y>=0&&Fs.x+Fs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fs.x),l.addScaledVector(o,Fs.y),l.addScaledVector(a,Fs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Bu.setScalar(0),zu.setScalar(0),ku.setScalar(0),Bu.fromBufferAttribute(e,t),zu.fromBufferAttribute(e,i),ku.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bu,r.x),o.addScaledVector(zu,r.y),o.addScaledVector(ku,r.z),o}static isFrontFacing(e,t,i,s){return hs.subVectors(i,t),Us.subVectors(e,t),hs.cross(Us).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hs.subVectors(this.c,this.b),Us.subVectors(this.a,this.b),hs.cross(Us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;fo.subVectors(s,i),po.subVectors(r,i),Fu.subVectors(e,i);let l=fo.dot(Fu),c=po.dot(Fu);if(l<=0&&c<=0)return t.copy(i);Ou.subVectors(e,s);let h=fo.dot(Ou),u=po.dot(Ou);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(fo,o);Hu.subVectors(e,r);let f=fo.dot(Hu),y=po.dot(Hu);if(y>=0&&f<=y)return t.copy(r);let _=f*c-l*y;if(_<=0&&c>=0&&y<=0)return a=c/(c-y),t.copy(i).addScaledVector(po,a);let p=h*y-f*u;if(p<=0&&u-h>=0&&f-y>=0)return sp.subVectors(r,s),a=(u-h)/(u-h+(f-y)),t.copy(s).addScaledVector(sp,a);let m=1/(p+_+d);return o=_*m,a=d*m,t.copy(i).addScaledVector(fo,o).addScaledVector(po,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(us.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(us.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=us.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,us):us.fromBufferAttribute(r,o),us.applyMatrix4(e.matrixWorld),this.expandByPoint(us);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kl.copy(i.boundingBox)),Kl.applyMatrix4(e.matrixWorld),this.union(Kl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,us),us.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),jl.subVectors(this.max,ga),mo.subVectors(e.a,ga),go.subVectors(e.b,ga),xo.subVectors(e.c,ga),hr.subVectors(go,mo),ur.subVectors(xo,go),Lr.subVectors(mo,xo);let t=[0,-hr.z,hr.y,0,-ur.z,ur.y,0,-Lr.z,Lr.y,hr.z,0,-hr.x,ur.z,0,-ur.x,Lr.z,0,-Lr.x,-hr.y,hr.x,0,-ur.y,ur.x,0,-Lr.y,Lr.x,0];return!Gu(t,mo,go,xo,jl)||(t=[1,0,0,0,1,0,0,0,1],!Gu(t,mo,go,xo,jl))?!1:(Ql.crossVectors(hr,ur),t=[Ql.x,Ql.y,Ql.z],Gu(t,mo,go,xo,jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,us).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(us).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Os=[new O,new O,new O,new O,new O,new O,new O,new O],us=new O,Kl=new vi,mo=new O,go=new O,xo=new O,hr=new O,ur=new O,Lr=new O,ga=new O,jl=new O,Ql=new O,Dr=new O;function Gu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Dr.fromArray(n,r);let a=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),l=e.dot(Dr),c=t.dot(Dr),h=i.dot(Dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gn=new O,ec=new De,Bg=0,an=class extends Ms{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fd,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=e!==void 0?zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXY(t,ec.x,ec.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix3(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kd(e,this.array)}};var Or=class extends an{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ha=class extends an{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pt=class extends an{constructor(e,t,i){super(new Float32Array(e),t,i)}},zg=new vi,xa=new O,Vu=new O,Gi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):zg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(Vu)),this.expandByPoint(xa.copy(e.center).sub(Vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kg=0,$i=new Ct,Wu=new $t,yo=new O,Bi=new vi,ya=new vi,ti=new O,Vt=class n extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dg(e)?Ha:Or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,i){return $i.makeTranslation(e,t,i),this.applyMatrix4($i),this}scale(e,t,i){return $i.makeScale(e,t,i),this.applyMatrix4($i),this}lookAt(e){return Wu.lookAt(e),Wu.updateMatrix(),this.applyMatrix4(Wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Bi.setFromBufferAttribute(r),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,Bi.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,Bi.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint(Bi.min),this.boundingBox.expandByPoint(Bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Bi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ya.setFromBufferAttribute(a),this.morphTargetsRelative?(ti.addVectors(Bi.min,ya.min),Bi.expandByPoint(ti),ti.addVectors(Bi.max,ya.max),Bi.expandByPoint(ti)):(Bi.expandByPoint(ya.min),Bi.expandByPoint(ya.max))}Bi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ti.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ti));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ti.fromBufferAttribute(a,c),l&&(yo.fromBufferAttribute(e,c),ti.add(yo)),s=Math.max(s,i.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new an(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new O,l[C]=new O;let h=new O,u=new O,d=new O,f=new De,y=new De,_=new De,p=new O,m=new O;function v(C,I,N){c[C]=c[I]=c[N]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,N),f.fromBufferAttribute(r,C),y.fromBufferAttribute(r,I),_.fromBufferAttribute(r,N),u.sub(h),d.sub(h),y.sub(f),_.sub(f);let B=1/(y.x*_.y-_.x*y.y);isFinite(B)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-y.y).multiplyScalar(B),m.copy(d).multiplyScalar(y.x).addScaledVector(u,-_.x).multiplyScalar(B),a[C].add(p),a[I].add(p),a[N].add(p),l[C].add(m),l[I].add(m),l[N].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,I=w.length;C<I;++C){let N=w[C],B=N.start,U=N.count;for(let D=B,K=B+U;D<K;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new O,R=new O,b=new O,g=new O;function S(C){b.fromBufferAttribute(s,C),g.copy(b);let I=a[C];M.copy(I),M.sub(b.multiplyScalar(b.dot(I))).normalize(),R.crossVectors(g,I);let B=R.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,B)}for(let C=0,I=i.count;C<I;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let y=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,y=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[y++]=c[f++]}return new an(d,h,u)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fd,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function rp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ps()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var _i=new O,Ba=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?zh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_i.fromBufferAttribute(this,t),_i.applyMatrix4(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_i.fromBufferAttribute(this,t),_i.applyNormalMatrix(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_i.fromBufferAttribute(this,t),_i.transformDirection(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kd(e,this.data.array)}},Xu=new O,Gg=new O,Vg=new Nt,zi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xu.subVectors(i,t).cross(Gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Xu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Vg.getNormalMatrix(e),s=this.coplanarPoint(Xu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wg=0,Ki=class extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Di,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yd,this.blendDst=_d,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sc,this.stencilZFail=Sc,this.stencilZPass=Sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){wt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new zi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new De().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bn=class extends Ki{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_o,_a=new O,vo=new O,Mo=new O,Eo=new De,va=new De,E0=new Ct,tc=new O,Ma=new O,nc=new O,op=new De,qu=new De,ap=new De,On=class extends $t{constructor(e=new Bn){if(super(),this.isSprite=!0,this.type="Sprite",_o===void 0){_o=new Vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fc(t,5);_o.setIndex([0,1,2,0,2,3]),_o.setAttribute("position",new Ba(i,3,0,!1)),_o.setAttribute("uv",new Ba(i,2,3,!1))}this.geometry=_o,this.material=e,this.center=new De(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&It('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vo.setFromMatrixScale(this.matrixWorld),E0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vo.multiplyScalar(-Mo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ic(tc.set(-.5,-.5,0),Mo,o,vo,s,r),ic(Ma.set(.5,-.5,0),Mo,o,vo,s,r),ic(nc.set(.5,.5,0),Mo,o,vo,s,r),op.set(0,0),qu.set(1,0),ap.set(1,1);let a=e.ray.intersectTriangle(tc,Ma,nc,!1,_a);if(a===null&&(ic(Ma.set(-.5,.5,0),Mo,o,vo,s,r),qu.set(0,1),a=e.ray.intersectTriangle(tc,nc,Ma,!1,_a),a===null))return;let l=e.ray.origin.distanceTo(_a);l<e.near||l>e.far||t.push({distance:l,point:_a.clone(),uv:Bs.getInterpolation(_a,tc,Ma,nc,op,qu,ap,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ic(n,e,t,i,s,r){Eo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(va.x=r*Eo.x-s*Eo.y,va.y=s*Eo.x+r*Eo.y):va.copy(Eo),n.copy(e),n.x+=va.x,n.y+=va.y,n.applyMatrix4(E0)}var Hs=new O,Yu=new O,sc=new O,rc=new O,Hr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hs.copy(this.origin).addScaledVector(this.direction,t),Hs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Yu.copy(e).add(t).multiplyScalar(.5),sc.copy(t).sub(e).normalize(),rc.copy(this.origin).sub(Yu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(sc),a=rc.dot(this.direction),l=-rc.dot(sc),c=rc.lengthSq(),h=Math.abs(1-o*o),u,d,f,y;if(h>0)if(u=o*l-a,d=o*a-l,y=r*h,u>=0)if(d>=-y)if(d<=y){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-y?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=y?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yu).addScaledVector(sc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Hs.subVectors(e.center,this.origin);let i=Hs.dot(this.direction),s=Hs.dot(Hs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Hs)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,y=t.x-o.x,_=t.y-o.y,p=t.z-o.z,m=i.x-o.x,v=i.y-o.y,w=i.z-o.z,M=Math.abs(l),R=Math.abs(c),b=Math.abs(h),g,S,C,I,N,B,U,D,K,Y,ne,ue;if(M>=R&&M>=b?(C=l,B=u,K=y,ue=m,l>=0?(g=c,S=h,I=d,N=f,U=_,D=p,Y=v,ne=w):(g=h,S=c,I=f,N=d,U=p,D=_,Y=w,ne=v)):R>=b?(C=c,B=d,K=_,ue=v,c>=0?(g=h,S=l,I=f,N=u,U=p,D=y,Y=w,ne=m):(g=l,S=h,I=u,N=f,U=y,D=p,Y=m,ne=w)):(C=h,B=f,K=p,ue=w,h>=0?(g=l,S=c,I=u,N=d,U=y,D=_,Y=m,ne=v):(g=c,S=l,I=d,N=u,U=_,D=y,Y=v,ne=m)),C===0)return null;let se=g/C,oe=S/C,ye=1/C,Be=I-se*B,Ze=N-oe*B,ae=U-se*K,Se=D-oe*K,be=Y-se*ue,Oe=ne-oe*ue,Le=be*Se-Oe*ae,je=Be*Oe-Ze*be,pt=ae*Ze-Se*Be;if(s){if(Le<0||je<0||pt<0)return null}else if((Le<0||je<0||pt<0)&&(Le>0||je>0||pt>0))return null;let He=Le+je+pt;if(He===0)return null;let $e=ye*(Le*B+je*K+pt*ue);return(He>0?$e<0:$e>0)?null:this.at($e/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lp=new Ct,Nr=new Hr,oc=new Gi,cp=new O,ac=new O,lc=new O,cc=new O,Zu=new O,hc=new O,hp=new O,uc=new O,xe=class extends $t{constructor(e=new Vt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){hc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Zu.fromBufferAttribute(u,e),o?hc.addScaledVector(Zu,h):hc.addScaledVector(Zu.sub(t),h))}t.add(hc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(r),Nr.copy(e.ray).recast(e.near),!(oc.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(oc,cp)===null||Nr.origin.distanceToSquared(cp)>(e.far-e.near)**2))&&(lp.copy(r).invert(),Nr.copy(e.ray).applyMatrix4(lp),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,_=d.length;y<_;y++){let p=d[y],m=o[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,R=w;M<R;M+=3){let b=a.getX(M),g=a.getX(M+1),S=a.getX(M+2);s=dc(this,m,e,i,c,h,u,b,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=y,m=_;p<m;p+=3){let v=a.getX(p),w=a.getX(p+1),M=a.getX(p+2);s=dc(this,o,e,i,c,h,u,v,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,_=d.length;y<_;y++){let p=d[y],m=o[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,R=w;M<R;M+=3){let b=M,g=M+1,S=M+2;s=dc(this,m,e,i,c,h,u,b,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=y,m=_;p<m;p+=3){let v=p,w=p+1,M=p+2;s=dc(this,o,e,i,c,h,u,v,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Xg(n,e,t,i,s,r,o,a){let l;if(e.side===Zn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===_r,a),l===null)return null;uc.copy(a),uc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(uc);return c<t.near||c>t.far?null:{distance:c,point:uc.clone(),object:n}}function dc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ac),n.getVertexPosition(l,lc),n.getVertexPosition(c,cc);let h=Xg(n,e,t,i,ac,lc,cc,hp);if(h){let u=new O;Bs.getBarycoord(hp,ac,lc,cc,u),s&&(h.uv=Bs.getInterpolatedAttribute(s,a,l,c,u,new De)),r&&(h.uv1=Bs.getInterpolatedAttribute(r,a,l,c,u,new De)),o&&(h.normal=Bs.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};Bs.getNormal(ac,lc,cc,d.normal),h.face=d,h.barycoord=u}return h}var Ea=new dn,up=new dn,dp=new dn,qg=new dn,fp=new Ct,fc=new O,$u=new Gi,pp=new Ct,Ju=new Hr,za=class extends xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=td,this.bindMatrix=new Ct,this.bindMatrixInverse=new Ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fc),this.boundingBox.expandByPoint(fc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fc),this.boundingSphere.expandByPoint(fc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$u.copy(this.boundingSphere),$u.applyMatrix4(s),e.ray.intersectsSphere($u)!==!1&&(pp.copy(s).invert(),Ju.copy(e.ray).applyMatrix4(pp),!(this.boundingBox!==null&&Ju.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ju)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dn,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===td?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===o0?this.bindMatrixInverse.copy(this.bindMatrix).invert():wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;up.fromBufferAttribute(s.attributes.skinIndex,e),dp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ea.copy(t),t.set(0,0,0,0)):(Ea.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ea.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=dp.getComponent(r);if(o!==0){let a=up.getComponent(r);fp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(qg.copy(Ea).applyMatrix4(fp),o)}}return t.isVector4&&(t.w=Ea.w),t.applyMatrix4(this.bindMatrixInverse)}},No=class extends $t{constructor(){super(),this.isBone=!0,this.type="Bone"}},Uo=class extends ri{constructor(e=null,t=1,i=1,s,r,o,a,l,c=ni,h=ni,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mp=new Ct,Yg=new Ct,ka=class n{constructor(e=[],t=[]){this.uuid=ps(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ct;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Yg;mp.multiplyMatrices(a,t[r]),mp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Uo(t,e,e,es,Wi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(wt("Skeleton: No bone found with UUID:",r),o=new No),this.bones.push(o),this.boneInverses.push(new Ct().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Br=class extends an{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},So=new Ct,gp=new Ct,pc=[],xp=new vi,Zg=new Ct,Sa=new xe,ba=new Gi,zn=class extends xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,So),xp.copy(e.boundingBox).applyMatrix4(So),this.boundingBox.union(xp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,So),ba.copy(e.boundingSphere).applyMatrix4(So),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(i),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,So),gp.multiplyMatrices(i,So),Sa.matrixWorld=gp,Sa.raycast(e,pc);for(let o=0,a=pc.length;o<a;o++){let l=pc[o];l.instanceId=r,l.object=this,t.push(l)}pc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Uo(new Float32Array(s*this.count),s,this.count,oh,Wi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ur=new Gi,$g=new De(.5,.5),mc=new O,mr=class{constructor(e=new zi,t=new zi,i=new zi,s=new zi,r=new zi,o=new zi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ji,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],y=r[8],_=r[9],p=r[10],m=r[11],v=r[12],w=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-o,f-h,m-y,R-v).normalize(),s[1].setComponents(c+o,f+h,m+y,R+v).normalize(),s[2].setComponents(c+a,f+u,m+_,R+w).normalize(),s[3].setComponents(c-a,f-u,m-_,R-w).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,m-p,R-M).normalize();else if(s[4].setComponents(c-l,f-d,m-p,R-M).normalize(),t===Ji)s[5].setComponents(c+l,f+d,m+p,R+M).normalize();else if(t===Ao)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){Ur.center.set(0,0,0);let t=$g.distanceTo(e.center);return Ur.radius=.7071067811865476+t,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(mc.x=s.normal.x>0?e.max.x:e.min.x,mc.y=s.normal.y>0?e.max.y:e.min.y,mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yp=new Ct,Oc=class n{constructor(){this.coordinateSystem=Ji,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];yp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new mr),i[s].setFromProjectionMatrix(yp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new mr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ri=class extends Ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_p=new Ct,od=new Hr,gc=new Gi,xc=new O,Vi=class extends $t{constructor(e=new Vt,t=new Ri){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;_p.copy(s).invert(),od.copy(e.ray).applyMatrix4(_p);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let y=d,_=f;y<_;y++){let p=c.getX(y);xc.fromBufferAttribute(u,p),vp(xc,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let y=d,_=f;y<_;y++)xc.fromBufferAttribute(u,y),vp(xc,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vp(n,e,t,i,s,r,o){let a=od.distanceSqToPoint(n);if(a<t){let l=new O;od.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ga=class extends ri{constructor(e=[],t=Yr,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ln=class extends ri{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gs=class extends ri{constructor(e,t,i=ds,s,r,o,a=ni,l=ni,c,h=ks,u=1){if(h!==ks&&h!==$s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Va=class extends Gs{constructor(e,t=ds,i=Yr,s,r,o=ni,a=ni,l,c=ks){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wa=class extends ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jt=class n extends Vt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;y("z","y","x",-1,-1,i,t,e,o,r,0),y("z","y","x",1,-1,i,t,-e,o,r,1),y("x","z","y",1,1,e,i,t,s,o,2),y("x","z","y",1,-1,e,i,-t,s,o,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(u,2));function y(_,p,m,v,w,M,R,b,g,S,C){let I=M/g,N=R/S,B=M/2,U=R/2,D=b/2,K=g+1,Y=S+1,ne=0,ue=0,se=new O;for(let oe=0;oe<Y;oe++){let ye=oe*N-U;for(let Be=0;Be<K;Be++){let Ze=Be*I-B;se[_]=Ze*v,se[p]=ye*w,se[m]=D,c.push(se.x,se.y,se.z),se[_]=0,se[p]=0,se[m]=b>0?1:-1,h.push(se.x,se.y,se.z),u.push(Be/g),u.push(1-oe/S),ne+=1}}for(let oe=0;oe<S;oe++)for(let ye=0;ye<g;ye++){let Be=d+ye+K*oe,Ze=d+ye+K*(oe+1),ae=d+(ye+1)+K*(oe+1),Se=d+(ye+1)+K*oe;l.push(Be,Ze,Se),l.push(Ze,ae,Se),ue+=6}a.addGroup(f,ue,C),f+=ue,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ai=class n extends Vt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,y=i*2+r,_=s+1,p=new O,m=new O;for(let v=0;v<=y;v++){let w=0,M=0,R=0,b=0;if(v<=i){let C=v/i,I=C*Math.PI/2;M=-h-e*Math.cos(I),R=e*Math.sin(I),b=-e*Math.cos(I),w=C*u}else if(v<=i+r){let C=(v-i)/r;M=-h+C*t,R=e,b=0,w=u+C*d}else{let C=(v-i-r)/i,I=C*Math.PI/2;M=h+e*Math.sin(I),R=e*Math.cos(I),b=e*Math.sin(I),w=u+d+C*u}let g=Math.max(0,Math.min(1,w/f)),S=0;v===0?S=.5/s:v===y&&(S=-.5/s);for(let C=0;C<=s;C++){let I=C/s,N=I*Math.PI*2,B=Math.sin(N),U=Math.cos(N);m.x=-R*U,m.y=M,m.z=R*B,a.push(m.x,m.y,m.z),p.set(-R*U,b,R*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(I+S,g)}if(v>0){let C=(v-1)*_;for(let I=0;I<s;I++){let N=C+I,B=C+I+1,U=v*_+I,D=v*_+I+1;o.push(N,B,U),o.push(B,D,U)}}}this.setIndex(o),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Vs=class n extends Vt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,h=new De;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(a,3)),this.setAttribute("uv",new Pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rn=class n extends Vt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],y=0,_=[],p=i/2,m=0;v(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(f,2));function v(){let M=new O,R=new O,b=0,g=(t-e)/i;for(let S=0;S<=r;S++){let C=[],I=S/r,N=I*(t-e)+e;for(let B=0;B<=s;B++){let U=B/s,D=U*l+a,K=Math.sin(D),Y=Math.cos(D);R.x=N*K,R.y=-I*i+p,R.z=N*Y,u.push(R.x,R.y,R.z),M.set(K,g,Y).normalize(),d.push(M.x,M.y,M.z),f.push(U,1-I),C.push(y++)}_.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let I=_[C][S],N=_[C+1][S],B=_[C+1][S+1],U=_[C][S+1];(e>0||C!==0)&&(h.push(I,N,U),b+=3),(t>0||C!==r-1)&&(h.push(N,B,U),b+=3)}c.addGroup(m,b,0),m+=b}function w(M){let R=y,b=new De,g=new O,S=0,C=M===!0?e:t,I=M===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*I,0),d.push(0,I,0),f.push(.5,.5),y++;let N=y;for(let B=0;B<=s;B++){let D=B/s*l+a,K=Math.cos(D),Y=Math.sin(D);g.x=C*Y,g.y=p*I,g.z=C*K,u.push(g.x,g.y,g.z),d.push(0,I,0),b.x=K*.5+.5,b.y=Y*.5*I+.5,f.push(b.x,b.y),y++}for(let B=0;B<s;B++){let U=R+B,D=N+B;M===!0?h.push(D,D+1,U):h.push(D+1,D,U),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xa=class n extends rn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hc=class n extends Vt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(r.slice(),3)),this.setAttribute("uv",new Pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new O,M=new O,R=new O;for(let b=0;b<t.length;b+=3)f(t[b+0],w),f(t[b+1],M),f(t[b+2],R),l(w,M,R,v)}function l(v,w,M,R){let b=R+1,g=[];for(let S=0;S<=b;S++){g[S]=[];let C=v.clone().lerp(M,S/b),I=w.clone().lerp(M,S/b),N=b-S;for(let B=0;B<=N;B++)B===0&&S===b?g[S][B]=C:g[S][B]=C.clone().lerp(I,B/N)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){let I=Math.floor(C/2);C%2===0?(d(g[S][I+1]),d(g[S+1][I]),d(g[S][I])):(d(g[S][I+1]),d(g[S+1][I+1]),d(g[S+1][I]))}}function c(v){let w=new O;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(v),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let v=new O;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let M=p(v)/2/Math.PI+.5,R=m(v)/Math.PI+.5;o.push(M,1-R)}y(),u()}function u(){for(let v=0;v<o.length;v+=6){let w=o[v+0],M=o[v+2],R=o[v+4],b=Math.max(w,M,R),g=Math.min(w,M,R);b>.9&&g<.1&&(w<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),R<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,w){let M=v*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function y(){let v=new O,w=new O,M=new O,R=new O,b=new De,g=new De,S=new De;for(let C=0,I=0;C<r.length;C+=9,I+=6){v.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),b.set(o[I+0],o[I+1]),g.set(o[I+2],o[I+3]),S.set(o[I+4],o[I+5]),R.copy(v).add(w).add(M).divideScalar(3);let N=p(R);_(b,I+0,v,N),_(g,I+2,w,N),_(S,I+4,M,N)}}function _(v,w,M,R){R<0&&v.x===1&&(o[w]=v.x-1),M.x===0&&M.z===0&&(o[w]=R/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){wt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new De:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new Ct;for(let f=0;f<=e;f++){let y=f/e;s[f]=this.getTangentAt(y,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(Wt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,y))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Wt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],f*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fo=class extends Ci{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new De){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bc=class extends Fo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Mp=new O,Ep=new O,Ku=new Gd,ju=new Gd,Qu=new Gd,Hn=class extends Ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ep.subVectors(s[0],s[1]).add(s[0]),c=Ep);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Mp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),y<1e-4&&(y=_),p<1e-4&&(p=_),Ku.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,y,_,p),ju.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,y,_,p),Qu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,y,_,p)}else this.curveType==="catmullrom"&&(Ku.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ju.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Qu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ku.calc(l),ju.calc(l),Qu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Jg(n,e){let t=1-n;return t*t*e}function Kg(n,e){return 2*(1-n)*n*e}function jg(n,e){return n*n*e}function Ca(n,e,t,i){return Jg(n,e)+Kg(n,t)+jg(n,i)}function Qg(n,e){let t=1-n;return t*t*t*e}function ex(n,e){let t=1-n;return 3*t*t*n*e}function tx(n,e){return 3*(1-n)*n*n*e}function nx(n,e){return n*n*n*e}function Pa(n,e,t,i,s){return Qg(n,e)+ex(n,t)+tx(n,i)+nx(n,s)}var qa=class extends Ci{constructor(e=new De,t=new De,i=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new De){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,s.x,r.x,o.x,a.x),Pa(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zc=class extends Ci{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,s.x,r.x,o.x,a.x),Pa(e,s.y,r.y,o.y,a.y),Pa(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends Ci{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends Ci{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Ci{constructor(e=new De,t=new De,i=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new De){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ca(e,s.x,r.x,o.x),Ca(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends Ci{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ca(e,s.x,r.x,o.x),Ca(e,s.y,r.y,o.y),Ca(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Sp(a,l.x,c.x,h.x,u.x),Sp(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},kc=Object.freeze({__proto__:null,ArcCurve:Bc,CatmullRomCurve3:Hn,CubicBezierCurve:qa,CubicBezierCurve3:zc,EllipseCurve:Fo,LineCurve:Ya,LineCurve3:zr,QuadraticBezierCurve:Za,QuadraticBezierCurve3:Ws,SplineCurve:$a}),Oo=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new kc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ja=class extends Oo{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ya(this.currentPoint.clone(),new De(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Za(this.currentPoint.clone(),new De(e,t),new De(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new qa(this.currentPoint.clone(),new De(e,t),new De(i,s),new De(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new $a(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Fo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oi=class extends Ja{constructor(e){super(e),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ja().fromJSON(s))}return this}};function ix(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=S0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=lx(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=n[d],y=n[d+1];f<a&&(a=f),y<l&&(l=y),f>h&&(h=f),y>u&&(u=y)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ka(r,o,t,a,l,c,0),o}function S0(n,e,t,i,s){let r;if(s===_x(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=bp(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=bp(o/i|0,n[o],n[o+1],r);return r&&Ho(r,r.next)&&(Qa(r),r=r.next),r}function kr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ho(t,t.next)||Dn(t.prev,t,t.next)===0)){if(Qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ka(n,e,t,i,s,r,o){if(!n)return;!o&&r&&fx(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?rx(n,i,s,r):sx(n)){e.push(l.i,n.i,c.i),Qa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=ox(kr(n),e),Ka(n,e,t,i,s,r,2)):o===2&&ax(n,e,t,i,s,r):Ka(kr(n),e,t,i,s,r,1);break}}}function sx(n){let e=n.prev,t=n,i=n.next;if(Dn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),y=i.next;for(;y!==e;){if(y.x>=h&&y.x<=d&&y.y>=u&&y.y<=f&&Ta(s,a,r,l,o,c,y.x,y.y)&&Dn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function rx(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Dn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),y=Math.min(h,u,d),_=Math.max(a,l,c),p=Math.max(h,u,d),m=ad(f,y,e,t,i),v=ad(_,p,e,t,i),w=n.prevZ,M=n.nextZ;for(;w&&w.z>=m&&M&&M.z<=v;){if(w.x>=f&&w.x<=_&&w.y>=y&&w.y<=p&&w!==s&&w!==o&&Ta(a,h,l,u,c,d,w.x,w.y)&&Dn(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=_&&M.y>=y&&M.y<=p&&M!==s&&M!==o&&Ta(a,h,l,u,c,d,M.x,M.y)&&Dn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=_&&w.y>=y&&w.y<=p&&w!==s&&w!==o&&Ta(a,h,l,u,c,d,w.x,w.y)&&Dn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=y&&M.y<=p&&M!==s&&M!==o&&Ta(a,h,l,u,c,d,M.x,M.y)&&Dn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ox(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ho(i,s)&&T0(i,t,t.next,s)&&ja(i,s)&&ja(s,i)&&(e.push(i.i,t.i,s.i),Qa(t),Qa(t.next),t=n=s),t=t.next}while(t!==n);return kr(t)}function ax(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gx(o,a)){let l=w0(o,a);o=kr(o,o.next),l=kr(l,l.next),Ka(o,e,t,i,s,r,0),Ka(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function lx(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=S0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(mx(c))}s.sort(cx);for(let r=0;r<s.length;r++)t=hx(s[r],t);return t}function cx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function hx(n,e){let t=ux(n,e);if(!t)return e;let i=w0(t,n);return kr(i,i.next),kr(t,t.next)}function ux(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Ho(n,t))return t;do{if(Ho(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&b0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);ja(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&dx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function dx(n,e){return Dn(n.prev,n,e.prev)<0&&Dn(e.next,n,n.next)<0}function fx(n,e,t,i){let s=n;do s.z===0&&(s.z=ad(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,px(s)}function px(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function ad(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function mx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function b0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ta(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&b0(n,e,t,i,s,r,o,a)}function gx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!xx(n,e)&&(ja(n,e)&&ja(e,n)&&yx(n,e)&&(Dn(n.prev,n,e.prev)||Dn(n,e.prev,e))||Ho(n,e)&&Dn(n.prev,n,n.next)>0&&Dn(e.prev,e,e.next)>0)}function Dn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ho(n,e){return n.x===e.x&&n.y===e.y}function T0(n,e,t,i){let s=_c(Dn(n,e,t)),r=_c(Dn(n,e,i)),o=_c(Dn(t,i,n)),a=_c(Dn(t,i,e));return!!(s!==r&&o!==a||s===0&&yc(n,t,e)||r===0&&yc(n,i,e)||o===0&&yc(t,n,i)||a===0&&yc(t,e,i))}function yc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _c(n){return n>0?1:n<0?-1:0}function xx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&T0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ja(n,e){return Dn(n.prev,n,n.next)<0?Dn(n,e,n.next)>=0&&Dn(n,n.prev,e)>=0:Dn(n,e,n.prev)<0||Dn(n,n.next,e)<0}function yx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function w0(n,e){let t=ld(n.i,n.x,n.y),i=ld(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function bp(n,e,t,i){let s=ld(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ld(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _x(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var cd=class{static triangulate(e,t,i=2){return ix(e,t,i)}},vs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Tp(e),wp(i,e);let o=e.length;t.forEach(Tp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,wp(i,t[l]);let a=cd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Tp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function wp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Es=class n extends Vt{constructor(e=new oi([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Pt(s,3)),this.setAttribute("uv",new Pt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:vx,w,M=!1,R,b,g,S;if(m){w=m.getSpacedPoints(h),M=!0,d=!1;let he=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,he),b=new O,g=new O,S=new O}d||(p=0,f=0,y=0,_=0);let C=a.extractPoints(c),I=C.shape,N=C.holes;if(!vs.isClockWise(I)){I=I.reverse();for(let he=0,Me=N.length;he<Me;he++){let Ue=N[he];vs.isClockWise(Ue)&&(N[he]=Ue.reverse())}}function U(he){let Ue=10000000000000001e-36,ke=he[0];for(let Ae=1;Ae<=he.length;Ae++){let Xe=Ae%he.length,Ye=he[Xe],rt=Ye.x-ke.x,ct=Ye.y-ke.y,qe=rt*rt+ct*ct,q=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(ke.x),Math.abs(ke.y)),Dt=Ue*q*q;if(qe<=Dt){he.splice(Xe,1),Ae--;continue}ke=Ye}}U(I),N.forEach(U);let D=N.length,K=I;for(let he=0;he<D;he++){let Me=N[he];I=I.concat(Me)}function Y(he,Me,Ue){return Me||It("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(Me,Ue)}let ne=I.length;function ue(he,Me,Ue){let ke,Ae,Xe,Ye=he.x-Me.x,rt=he.y-Me.y,ct=Ue.x-he.x,qe=Ue.y-he.y,q=Ye*Ye+rt*rt,Dt=Ye*qe-rt*ct;if(Math.abs(Dt)>Number.EPSILON){let ft=Math.sqrt(q),ot=Math.sqrt(ct*ct+qe*qe),Ie=Me.x-rt/ft,j=Me.y+Ye/ft,$=Ue.x-qe/ot,te=Ue.y+ct/ot,T=(($-Ie)*qe-(te-j)*ct)/(Ye*qe-rt*ct);ke=Ie+Ye*T-he.x,Ae=j+rt*T-he.y;let E=ke*ke+Ae*Ae;if(E<=2)return new De(ke,Ae);Xe=Math.sqrt(E/2)}else{let ft=!1;Ye>Number.EPSILON?ct>Number.EPSILON&&(ft=!0):Ye<-Number.EPSILON?ct<-Number.EPSILON&&(ft=!0):Math.sign(rt)===Math.sign(qe)&&(ft=!0),ft?(ke=-rt,Ae=Ye,Xe=Math.sqrt(q)):(ke=Ye,Ae=rt,Xe=Math.sqrt(q/2))}return new De(ke/Xe,Ae/Xe)}let se=[];for(let he=0,Me=K.length,Ue=Me-1,ke=he+1;he<Me;he++,Ue++,ke++)Ue===Me&&(Ue=0),ke===Me&&(ke=0),se[he]=ue(K[he],K[Ue],K[ke]);let oe=[],ye,Be=se.concat();for(let he=0,Me=D;he<Me;he++){let Ue=N[he];ye=[];for(let ke=0,Ae=Ue.length,Xe=Ae-1,Ye=ke+1;ke<Ae;ke++,Xe++,Ye++)Xe===Ae&&(Xe=0),Ye===Ae&&(Ye=0),ye[ke]=ue(Ue[ke],Ue[Xe],Ue[Ye]);oe.push(ye),Be=Be.concat(ye)}let Ze;if(p===0)Ze=vs.triangulateShape(K,N);else{let he=[],Me=[];for(let Ue=0;Ue<p;Ue++){let ke=Ue/p,Ae=f*Math.cos(ke*Math.PI/2),Xe=y*Math.sin(ke*Math.PI/2)+_;for(let Ye=0,rt=K.length;Ye<rt;Ye++){let ct=Y(K[Ye],se[Ye],Xe);je(ct.x,ct.y,-Ae),ke===0&&he.push(ct)}for(let Ye=0,rt=D;Ye<rt;Ye++){let ct=N[Ye];ye=oe[Ye];let qe=[];for(let q=0,Dt=ct.length;q<Dt;q++){let ft=Y(ct[q],ye[q],Xe);je(ft.x,ft.y,-Ae),ke===0&&qe.push(ft)}ke===0&&Me.push(qe)}}Ze=vs.triangulateShape(he,Me)}let ae=Ze.length,Se=y+_;for(let he=0;he<ne;he++){let Me=d?Y(I[he],Be[he],Se):I[he];M?(g.copy(R.normals[0]).multiplyScalar(Me.x),b.copy(R.binormals[0]).multiplyScalar(Me.y),S.copy(w[0]).add(g).add(b),je(S.x,S.y,S.z)):je(Me.x,Me.y,0)}for(let he=1;he<=h;he++)for(let Me=0;Me<ne;Me++){let Ue=d?Y(I[Me],Be[Me],Se):I[Me];M?(g.copy(R.normals[he]).multiplyScalar(Ue.x),b.copy(R.binormals[he]).multiplyScalar(Ue.y),S.copy(w[he]).add(g).add(b),je(S.x,S.y,S.z)):je(Ue.x,Ue.y,u/h*he)}for(let he=p-1;he>=0;he--){let Me=he/p,Ue=f*Math.cos(Me*Math.PI/2),ke=y*Math.sin(Me*Math.PI/2)+_;for(let Ae=0,Xe=K.length;Ae<Xe;Ae++){let Ye=Y(K[Ae],se[Ae],ke);je(Ye.x,Ye.y,u+Ue)}for(let Ae=0,Xe=N.length;Ae<Xe;Ae++){let Ye=N[Ae];ye=oe[Ae];for(let rt=0,ct=Ye.length;rt<ct;rt++){let qe=Y(Ye[rt],ye[rt],ke);M?je(qe.x,qe.y+w[h-1].y,w[h-1].x+Ue):je(qe.x,qe.y,u+Ue)}}}be(),Oe();function be(){let he=s.length/3;if(d){let Me=0,Ue=ne*Me;for(let ke=0;ke<ae;ke++){let Ae=Ze[ke];pt(Ae[2]+Ue,Ae[1]+Ue,Ae[0]+Ue)}Me=h+p*2,Ue=ne*Me;for(let ke=0;ke<ae;ke++){let Ae=Ze[ke];pt(Ae[0]+Ue,Ae[1]+Ue,Ae[2]+Ue)}}else{for(let Me=0;Me<ae;Me++){let Ue=Ze[Me];pt(Ue[2],Ue[1],Ue[0])}for(let Me=0;Me<ae;Me++){let Ue=Ze[Me];pt(Ue[0]+ne*h,Ue[1]+ne*h,Ue[2]+ne*h)}}i.addGroup(he,s.length/3-he,0)}function Oe(){let he=s.length/3,Me=0;Le(K,Me),Me+=K.length;for(let Ue=0,ke=N.length;Ue<ke;Ue++){let Ae=N[Ue];Le(Ae,Me),Me+=Ae.length}i.addGroup(he,s.length/3-he,1)}function Le(he,Me){let Ue=he.length;for(;--Ue>=0;){let ke=Ue,Ae=Ue-1;Ae<0&&(Ae=he.length-1);for(let Xe=0,Ye=h+p*2;Xe<Ye;Xe++){let rt=ne*Xe,ct=ne*(Xe+1),qe=Me+ke+rt,q=Me+Ae+rt,Dt=Me+Ae+ct,ft=Me+ke+ct;He(qe,q,Dt,ft)}}}function je(he,Me,Ue){l.push(he),l.push(Me),l.push(Ue)}function pt(he,Me,Ue){$e(he),$e(Me),$e(Ue);let ke=s.length/3,Ae=v.generateTopUV(i,s,ke-3,ke-2,ke-1);Je(Ae[0]),Je(Ae[1]),Je(Ae[2])}function He(he,Me,Ue,ke){$e(he),$e(Me),$e(ke),$e(Me),$e(Ue),$e(ke);let Ae=s.length/3,Xe=v.generateSideWallUV(i,s,Ae-6,Ae-3,Ae-2,Ae-1);Je(Xe[0]),Je(Xe[1]),Je(Xe[3]),Je(Xe[1]),Je(Xe[2]),Je(Xe[3])}function $e(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function Je(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Mx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new kc[s.type]().fromJSON(s)),new n(i,e.options)}},vx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new De(r,o),new De(a,l),new De(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],y=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new De(o,1-l),new De(c,1-u),new De(d,1-y),new De(_,1-m)]:[new De(a,1-l),new De(h,1-u),new De(f,1-y),new De(p,1-m)]}};function Mx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bo=class n extends Hc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ji=class n extends Vt{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Wt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new O,d=new De,f=new O,y=new O,_=new O,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(y)}for(let v=0;v<=t;v++){let w=i+v*h*s,M=Math.sin(w),R=Math.cos(w);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*M,u.y=e[b].y,u.z=e[b].x*R,o.push(u.x,u.y,u.z),d.x=v/t,d.y=b/(e.length-1),a.push(d.x,d.y);let g=l[3*b+0]*M,S=l[3*b+1],C=l[3*b+0]*R;c.push(g,S,C)}}for(let v=0;v<t;v++)for(let w=0;w<e.length-1;w++){let M=w+v*e.length,R=M,b=M+e.length,g=M+e.length+1,S=M+1;r.push(R,b,S),r.push(g,S,b)}this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("uv",new Pt(a,2)),this.setAttribute("normal",new Pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var fn=class n extends Vt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],y=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*d-o;for(let w=0;w<c;w++){let M=w*u-r;y.push(M,-v,0),_.push(0,0,1),p.push(w/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let w=v+c*m,M=v+c*(m+1),R=v+1+c*(m+1),b=v+1+c*m;f.push(w,M,b),f.push(M,R,b)}this.setIndex(f),this.setAttribute("position",new Pt(y,3)),this.setAttribute("normal",new Pt(_,3)),this.setAttribute("uv",new Pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xs=class n extends Vt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new O,y=new De;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let m=r+p/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),y.x=(f.x/t+1)/2,y.y=(f.y/t+1)/2,h.push(y.x,y.y)}u+=d}for(let _=0;_<s;_++){let p=_*(i+1);for(let m=0;m<i;m++){let v=m+p,w=v,M=v+i+1,R=v+i+2,b=v+1;a.push(w,M,b),a.push(M,R,b)}}this.setIndex(a),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Pi=class n extends Vt{constructor(e=new oi([new De(0,.5),new De(-.5,-.5),new De(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Pt(s,3)),this.setAttribute("normal",new Pt(r,3)),this.setAttribute("uv",new Pt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,y=d.holes;vs.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=y.length;p<m;p++){let v=y[p];vs.isClockWise(v)===!0&&(y[p]=v.reverse())}let _=vs.triangulateShape(f,y);for(let p=0,m=y.length;p<m;p++){let v=y[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=_.length;p<m;p++){let v=_[p],w=v[0]+u,M=v[1]+u,R=v[2]+u;i.push(w,M,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ex(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Ex(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var _n=class n extends Vt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,d=new O,f=[],y=[],_=[],p=[];for(let m=0;m<=i;m++){let v=[],w=m/i,M=o+w*a,R=e*Math.cos(M),b=Math.sqrt(e*e-R*R),g=0;m===0&&o===0?g=.5/t:m===i&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){let C=S/t,I=s+C*r;u.x=-b*Math.cos(I),u.y=R,u.z=b*Math.sin(I),y.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(C+g,1-w),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let w=h[m][v+1],M=h[m][v],R=h[m+1][v],b=h[m+1][v+1];(m!==0||o>0)&&f.push(w,M,b),(m!==i-1||l<Math.PI)&&f.push(M,R,b)}this.setIndex(f),this.setAttribute("position",new Pt(y,3)),this.setAttribute("normal",new Pt(_,3)),this.setAttribute("uv",new Pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yn=class n extends Vt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new O,f=new O,y=new O;for(let _=0;_<=i;_++){let p=o+_/i*a;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),y.subVectors(f,d).normalize(),h.push(y.x,y.y,y.z),u.push(m/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,w=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(m,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ii=class n extends Vt{constructor(e=new Ws(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new De,h=new O,u=[],d=[],f=[],y=[];_(),this.setIndex(y),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(f,2));function _(){for(let w=0;w<t;w++)p(w);p(r===!1?t:0),v(),m()}function p(w){h=e.getPointAt(w/t,h);let M=o.normals[w],R=o.binormals[w];for(let b=0;b<=s;b++){let g=b/s*Math.PI*2,S=Math.sin(g),C=-Math.cos(g);l.x=C*M.x+S*R.x,l.y=C*M.y+S*R.y,l.z=C*M.z+S*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=t;w++)for(let M=1;M<=s;M++){let R=(s+1)*(w-1)+(M-1),b=(s+1)*w+(M-1),g=(s+1)*w+M,S=(s+1)*(w-1)+M;y.push(R,b,S),y.push(b,g,S)}}function v(){for(let w=0;w<=t;w++)for(let M=0;M<=s;M++)c.x=w/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new kc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Gr=class extends Ki{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Re(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function $r(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Rp(s))s.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Rp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function fi(n){let e={};for(let t=0;t<n.length;t++){let i=$r(n[t]);for(let s in i)e[s]=i[s]}return e}function Rp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Kt.workingColorSpace}var kh={clone:$r,merge:fi},bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bx,this.fragmentShader=Tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=Sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Re().setHex(s.value);break;case"v2":this.uniforms[i].value=new De().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Nt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Gc=class extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zt=class extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ft=class extends zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Fr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Fr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var el=class extends Ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Qc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vc=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wc=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function wx(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Ap(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function Rx(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var gr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xc=class extends gr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sd:r=e,a=2*t-i;break;case rd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sd:o=e,l=2*i-t;break;case rd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,y=(i-t)/(s-t),_=y*y,p=_*y,m=-d*p+2*d*_-d*y,v=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*y+1,w=(-1-f)*p+(1.5+f)*_+.5*y,M=f*p-f*_;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+v*o[c+R]+w*o[l+R]+M*o[u+R];return r}},qc=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Yc=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zc=class extends gr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let y=(i-t)/(s-t),_=1-y;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*y;return r}let d=a*2,f=e-1;for(let y=0;y!==a;++y){let _=o[c+y],p=o[l+y],m=f*d+y*2,v=u[m],w=u[m+1],M=e*d+y*2,R=h[M],b=h[M+1],g=Cx(i,t,v,R,s);r[y]=R0(g,_,w,b,p)}return r}};function R0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ax(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Cx(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=R0(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Ax(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),wa(e.settings)&&(i.settings={inTangents:fr(e.settings.inTangents,Array),outTangents:fr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case Lc:t=this.InterpolantFactoryMethodLinear;break;case Ec:t=this.InterpolantFactoryMethodSmooth;break;case nd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return wt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Lc;case this.InterpolantFactoryMethodSmooth:return Ec;case this.InterpolantFactoryMethodBezier:return nd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;wa(this.settings)&&(Cp(this.settings.inTangents,e),Cp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;wa(this.settings)&&(Pp(this.settings.inTangents,e),Pp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(It("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){It("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){It("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&fg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ec,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let y=0;y!==i;++y){let _=t[u+y];if(_!==t[d+y]||_!==t[f+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Pp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Lc;var qs=class extends Li{constructor(e,t,i){super(e,t,i)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Ia;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};tl.prototype.ValueTypeName="color";var zo=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};zo.prototype.ValueTypeName="number";var $c=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ht.slerpFlat(r,0,o,c-a,o,c,l);return r}},xr=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends Li{constructor(e,t,i){super(e,t,i)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Ia;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};yr.prototype.ValueTypeName="vector";var nl=class{constructor(e="",t=-1,i=[],s=l0){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=ps(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Ix(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Li.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=wx(l);l=Ap(l,1,h),c=Ap(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new zo(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Px(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zo;case"vector":case"vector2":case"vector3":case"vector4":return yr;case"color":return tl;case"quaternion":return xr;case"bool":case"boolean":return qs;case"string":return Ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Ix(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Px(n.type);if(n.times===void 0){let i=[],s=[];Rx(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),wa(n.settings)&&(t.settings={inTangents:fr(n.settings.inTangents,Float32Array),outTangents:fr(n.settings.outTangents,Float32Array)}),t}var Jc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],y=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},A0=new Jc,Kc=class{constructor(e){this.manager=e!==void 0?e:A0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ko=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vn=class extends ko{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ed=new Ct,Ip=new O,Lp=new O,il=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ip),Lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ed.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ed,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ao||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vc=new O,Mc=new Ht,ys=new O,sl=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vc,Mc,ys),ys.x===1&&ys.y===1&&ys.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,Mc,ys.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(vc,Mc,ys),ys.x===1&&ys.y===1&&ys.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,Mc,ys.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},dr=new O,Dp=new De,Np=new De,en=class extends sl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dr.x,dr.y).multiplyScalar(-e/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dr.x,dr.y).multiplyScalar(-e/dr.z)}getViewSize(e,t){return this.getViewBounds(e,Dp,Np),t.subVectors(Np,Dp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var hd=class extends il{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},Qi=class extends ko{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new hd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rl=class extends sl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ud=class extends il{constructor(){super(new rl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vn=class extends ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new ud}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ol=class extends Vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var bo=-90,To=1,Go=class extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(bo,To,e,t);s.layers=this.layers,this.add(s);let r=new en(bo,To,e,t);r.layers=this.layers,this.add(r);let o=new en(bo,To,e,t);o.layers=this.layers,this.add(o);let a=new en(bo,To,e,t);a.layers=this.layers,this.add(a);let l=new en(bo,To,e,t);l.layers=this.layers,this.add(l);let c=new en(bo,To,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ao)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},jc=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wd="\\[\\]\\.:\\/",Lx=new RegExp("["+Wd+"]","g"),Xd="[^"+Wd+"]",Dx="[^"+Wd.replace("\\.","")+"]",Nx=/((?:WC+[\/:])*)/.source.replace("WC",Xd),Ux=/(WCOD+)?/.source.replace("WCOD",Dx),Fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xd),Ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xd),Hx=new RegExp("^"+Nx+Ux+Fx+Ox+"$"),Bx=["material","materials","bones","map"],dd=class{constructor(e,t,i){let s=i||Rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lx,"")}static parseTrackName(e){let t=Hx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Bx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rn.Composite=dd;Rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rn.prototype.GetterByBindingType=[Rn.prototype._getValue_direct,Rn.prototype._getValue_array,Rn.prototype._getValue_arrayElement,Rn.prototype._getValue_toArray];Rn.prototype.SetterByBindingTypeAndVersioning=[[Rn.prototype._setValue_direct,Rn.prototype._setValue_direct_setNeedsUpdate,Rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rn.prototype._setValue_array,Rn.prototype._setValue_array_setNeedsUpdate,Rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rn.prototype._setValue_arrayElement,Rn.prototype._setValue_arrayElement_setNeedsUpdate,Rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rn.prototype._setValue_fromArray,Rn.prototype._setValue_fromArray_setNeedsUpdate,Rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nS=new Float32Array(1);var Up=new Ct,Vr=class{constructor(e,t,i=0,s=1/0){this.ray=new Hr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Lo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):It("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Up.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Up),this}intersectObject(e,t=!0,i=[]){return fd(e,this,i,t),i.sort(Fp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)fd(e[s],this,i,t);return i.sort(Fp),i}};function Fp(n,e){return n.distance-e.distance}function fd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)fd(r[o],e,t,!0)}}var pd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function qd(n,e,t,i){let s=zx(i);switch(t){case Id:return n*e;case oh:return n*e/s.components*s.byteLength;case ah:return n*e/s.components*s.byteLength;case vr:return n*e*2/s.components*s.byteLength;case lh:return n*e*2/s.components*s.byteLength;case Ld:return n*e*3/s.components*s.byteLength;case es:return n*e*4/s.components*s.byteLength;case ch:return n*e*4/s.components*s.byteLength;case cl:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ul:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:case fh:return Math.max(n,16)*Math.max(e,8)/4;case hh:case dh:return Math.max(n,8)*Math.max(e,8)/2;case ph:case mh:case xh:case yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gh:case fl:case _h:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Th:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Lh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Nh:case Uh:case Fh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Oh:case Hh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pl:case Bh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zx(n){switch(n){case Ni:case Rd:return{byteLength:1,components:1};case Xo:case Ad:case fs:return{byteLength:2,components:1};case sh:case rh:return{byteLength:2,components:4};case ds:case ih:case Wi:return{byteLength:4,components:1};case Cd:case Pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function J0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Gx(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,y)=>f.start-y.start);let d=0;for(let f=1;f<u.length;f++){let y=u[d],_=u[f];_.start<=y.start+y.count+1?y.count=Math.max(y.count,_.start+_.count-y.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,y=u.length;f<y;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wx=`#ifdef USE_ALPHAHASH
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
#endif`,Xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$x=`#ifdef USE_AOMAP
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
#endif`,Jx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kx=`#ifdef USE_BATCHING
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
#endif`,jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ey=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ty=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ny=`#ifdef USE_IRIDESCENCE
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
#endif`,iy=`#ifdef USE_BUMPMAP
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
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dy=`#define PI 3.141592653589793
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
} // validated`,fy=`vec3 transformedNormal = objectNormal;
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
#endif`,py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,my=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",_y=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vy=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ey=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,by=`#ifdef USE_ENVMAP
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
#endif`,Ty=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ry=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ay=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cy=`#ifdef USE_GRADIENTMAP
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
}`,Py=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ny=`#ifdef USE_ENVMAP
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
#endif`,Uy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Oy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,By=`PhysicalMaterial material;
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
#endif`,zy=`uniform sampler2D dfgLUT;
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
}`,ky=`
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
#endif`,Gy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$y=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jy=`#if defined( USE_POINTS_UV )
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
#endif`,Qy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n_=`#if defined( USE_MORPHCOLORS )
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
#endif`,i_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`#ifdef USE_MORPHTARGETS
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
#endif`,r_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u_=`#ifdef USE_NORMALMAP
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
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R_=`float getShadowMask() {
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
}`,A_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,P_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V_=`uniform sampler2D t2D;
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform float backgroundBlurriness;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`#include <common>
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
}`,$_=`#if DEPTH_PACKING == 3200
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
}`,J_=`#define DISTANCE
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
}`,K_=`#define DISTANCE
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define LAMBERT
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
}`,ov=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,lv=`#define NORMAL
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
}`,cv=`#define NORMAL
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
}`,hv=`#define PHONG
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
}`,uv=`#define PHONG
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
}`,dv=`#define STANDARD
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
}`,fv=`#define STANDARD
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
}`,pv=`#define TOON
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
}`,mv=`#define TOON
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
}`,gv=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,_v=`uniform vec3 color;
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
}`,vv=`uniform float rotation;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Vx,alphahash_pars_fragment:Wx,alphamap_fragment:Xx,alphamap_pars_fragment:qx,alphatest_fragment:Yx,alphatest_pars_fragment:Zx,aomap_fragment:$x,aomap_pars_fragment:Jx,batching_pars_vertex:Kx,batching_vertex:jx,begin_vertex:Qx,beginnormal_vertex:ey,bsdfs:ty,iridescence_fragment:ny,bumpmap_pars_fragment:iy,clipping_planes_fragment:sy,clipping_planes_pars_fragment:ry,clipping_planes_pars_vertex:oy,clipping_planes_vertex:ay,color_fragment:ly,color_pars_fragment:cy,color_pars_vertex:hy,color_vertex:uy,common:dy,defaultnormal_vertex:fy,displacementmap_pars_vertex:py,displacementmap_vertex:my,emissivemap_fragment:gy,emissivemap_pars_fragment:xy,colorspace_fragment:yy,colorspace_pars_fragment:_y,envmap_fragment:vy,envmap_common_pars_fragment:My,envmap_pars_fragment:Ey,envmap_pars_vertex:Sy,envmap_physical_pars_fragment:Ny,envmap_vertex:by,fog_vertex:Ty,fog_pars_vertex:wy,fog_fragment:Ry,fog_pars_fragment:Ay,gradientmap_pars_fragment:Cy,lightmap_pars_fragment:Py,lights_lambert_fragment:Iy,lights_lambert_pars_fragment:Ly,lights_pars_begin:Dy,lights_toon_fragment:Uy,lights_toon_pars_fragment:Fy,lights_phong_fragment:Oy,lights_phong_pars_fragment:Hy,lights_physical_fragment:By,lights_physical_pars_fragment:zy,lights_fragment_begin:ky,lights_fragment_maps:Gy,lights_fragment_end:Vy,lightprobes_pars_fragment:Wy,logdepthbuf_fragment:Xy,logdepthbuf_pars_fragment:qy,logdepthbuf_pars_vertex:Yy,logdepthbuf_vertex:Zy,map_fragment:$y,map_pars_fragment:Jy,map_particle_fragment:Ky,map_particle_pars_fragment:jy,metalnessmap_fragment:Qy,metalnessmap_pars_fragment:e_,morphinstance_vertex:t_,morphcolor_vertex:n_,morphnormal_vertex:i_,morphtarget_pars_vertex:s_,morphtarget_vertex:r_,normal_fragment_begin:o_,normal_fragment_maps:a_,normal_pars_fragment:l_,normal_pars_vertex:c_,normal_vertex:h_,normalmap_pars_fragment:u_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:f_,clearcoat_pars_fragment:p_,iridescence_pars_fragment:m_,opaque_fragment:g_,packing:x_,premultiplied_alpha_fragment:y_,project_vertex:__,dithering_fragment:v_,dithering_pars_fragment:M_,roughnessmap_fragment:E_,roughnessmap_pars_fragment:S_,shadowmap_pars_fragment:b_,shadowmap_pars_vertex:T_,shadowmap_vertex:w_,shadowmask_pars_fragment:R_,skinbase_vertex:A_,skinning_pars_vertex:C_,skinning_vertex:P_,skinnormal_vertex:I_,specularmap_fragment:L_,specularmap_pars_fragment:D_,tonemapping_fragment:N_,tonemapping_pars_fragment:U_,transmission_fragment:F_,transmission_pars_fragment:O_,uv_pars_fragment:H_,uv_pars_vertex:B_,uv_vertex:z_,worldpos_vertex:k_,background_vert:G_,background_frag:V_,backgroundCube_vert:W_,backgroundCube_frag:X_,cube_vert:q_,cube_frag:Y_,depth_vert:Z_,depth_frag:$_,distance_vert:J_,distance_frag:K_,equirect_vert:j_,equirect_frag:Q_,linedashed_vert:ev,linedashed_frag:tv,meshbasic_vert:nv,meshbasic_frag:iv,meshlambert_vert:sv,meshlambert_frag:rv,meshmatcap_vert:ov,meshmatcap_frag:av,meshnormal_vert:lv,meshnormal_frag:cv,meshphong_vert:hv,meshphong_frag:uv,meshphysical_vert:dv,meshphysical_frag:fv,meshtoon_vert:pv,meshtoon_frag:mv,points_vert:gv,points_frag:xv,shadow_vert:yv,shadow_frag:_v,sprite_vert:vv,sprite_frag:Mv},it={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Ts={basic:{uniforms:fi([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:fi([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:fi([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:fi([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:fi([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Re(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:fi([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:fi([it.points,it.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:fi([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:fi([it.common,it.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:fi([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:fi([it.sprite,it.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:fi([it.common,it.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:fi([it.lights,it.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Ts.physical={uniforms:fi([Ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Gh={r:0,b:0,g:0},Ev=new Ct,K0=new Nt;K0.set(-1,0,0,0,1,0,0,0,1);function Sv(n,e,t,i,s,r){let o=new Re(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let M=v.backgroundBlurriness>0;w=e.get(w,M)}return w}function y(v){let w=!1,M=f(v);M===null?p(o,a):M&&M.isColor&&(p(M,1),w=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,w){let M=f(w);M&&M.isCubeTexture?(c===void 0&&(c=new xe(new Jt(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:$r(Ts.backgroundCube.uniforms),vertexShader:Ts.backgroundCube.vertexShader,fragmentShader:Ts.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,b,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(K0),c.material.toneMapped=Kt.getTransfer(M.colorSpace)!==hn,(h!==M||u!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new xe(new fn(2,2),new di({name:"BackgroundMaterial",uniforms:$r(Ts.background.uniforms),vertexShader:Ts.background.vertexShader,fragmentShader:Ts.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(M.colorSpace)!==hn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,w){v.getRGB(Gh,Vd(n)),t.buffers.color.setClear(Gh.r,Gh.g,Gh.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,w=1){o.set(v),a=w,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:y,addToRenderList:_,dispose:m}}function bv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(N,B,U,D,K){let Y=!1,ne=u(N,D,U,B);r!==ne&&(r=ne,c(r.object)),Y=f(N,D,U,K),Y&&y(N,D,U,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(N,B,U,D),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function u(N,B,U,D){let K=D.wireframe===!0,Y=i[B.id];Y===void 0&&(Y={},i[B.id]=Y);let ne=N.isInstancedMesh===!0?N.id:0,ue=Y[ne];ue===void 0&&(ue={},Y[ne]=ue);let se=ue[U.id];se===void 0&&(se={},ue[U.id]=se);let oe=se[K];return oe===void 0&&(oe=d(l()),se[K]=oe),oe}function d(N){let B=[],U=[],D=[];for(let K=0;K<t;K++)B[K]=0,U[K]=0,D[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:D,object:N,attributes:{},index:null}}function f(N,B,U,D){let K=r.attributes,Y=B.attributes,ne=0,ue=U.getAttributes();for(let se in ue)if(ue[se].location>=0){let ye=K[se],Be=Y[se];if(Be===void 0&&(se==="instanceMatrix"&&N.instanceMatrix&&(Be=N.instanceMatrix),se==="instanceColor"&&N.instanceColor&&(Be=N.instanceColor)),ye===void 0||ye.attribute!==Be||Be&&ye.data!==Be.data)return!0;ne++}return r.attributesNum!==ne||r.index!==D}function y(N,B,U,D){let K={},Y=B.attributes,ne=0,ue=U.getAttributes();for(let se in ue)if(ue[se].location>=0){let ye=Y[se];ye===void 0&&(se==="instanceMatrix"&&N.instanceMatrix&&(ye=N.instanceMatrix),se==="instanceColor"&&N.instanceColor&&(ye=N.instanceColor));let Be={};Be.attribute=ye,ye&&ye.data&&(Be.data=ye.data),K[se]=Be,ne++}r.attributes=K,r.attributesNum=ne,r.index=D}function _(){let N=r.newAttributes;for(let B=0,U=N.length;B<U;B++)N[B]=0}function p(N){m(N,0)}function m(N,B){let U=r.newAttributes,D=r.enabledAttributes,K=r.attributeDivisors;U[N]=1,D[N]===0&&(n.enableVertexAttribArray(N),D[N]=1),K[N]!==B&&(n.vertexAttribDivisor(N,B),K[N]=B)}function v(){let N=r.newAttributes,B=r.enabledAttributes;for(let U=0,D=B.length;U<D;U++)B[U]!==N[U]&&(n.disableVertexAttribArray(U),B[U]=0)}function w(N,B,U,D,K,Y,ne){ne===!0?n.vertexAttribIPointer(N,B,U,K,Y):n.vertexAttribPointer(N,B,U,D,K,Y)}function M(N,B,U,D){_();let K=D.attributes,Y=U.getAttributes(),ne=B.defaultAttributeValues;for(let ue in Y){let se=Y[ue];if(se.location>=0){let oe=K[ue];if(oe===void 0&&(ue==="instanceMatrix"&&N.instanceMatrix&&(oe=N.instanceMatrix),ue==="instanceColor"&&N.instanceColor&&(oe=N.instanceColor)),oe!==void 0){let ye=oe.normalized,Be=oe.itemSize,Ze=e.get(oe);if(Ze===void 0)continue;let ae=Ze.buffer,Se=Ze.type,be=Ze.bytesPerElement,Oe=Se===n.INT||Se===n.UNSIGNED_INT||oe.gpuType===ih;if(oe.isInterleavedBufferAttribute){let Le=oe.data,je=Le.isInterleavedBuffer===!0?Le.stride:Le.itemSize,pt=oe.offset;if(Le.isInstancedInterleavedBuffer||Le.isInstancedBufferAttribute){for(let He=0;He<se.locationSize;He++)m(se.location+He,Le.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let He=0;He<se.locationSize;He++)p(se.location+He);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let He=0;He<se.locationSize;He++)w(se.location+He,Be/se.locationSize,Se,ye,je*be,(pt+Be/se.locationSize*He)*be,Oe)}else{if(oe.isInstancedBufferAttribute){for(let Le=0;Le<se.locationSize;Le++)m(se.location+Le,oe.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Le=0;Le<se.locationSize;Le++)p(se.location+Le);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Le=0;Le<se.locationSize;Le++)w(se.location+Le,Be/se.locationSize,Se,ye,Be*be,Be/se.locationSize*Le*be,Oe)}}else if(ne!==void 0){let ye=ne[ue];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv(se.location,ye);break;case 3:n.vertexAttrib3fv(se.location,ye);break;case 4:n.vertexAttrib4fv(se.location,ye);break;default:n.vertexAttrib1fv(se.location,ye)}}}}v()}function R(){C();for(let N in i){let B=i[N];for(let U in B){let D=B[U];for(let K in D){let Y=D[K];for(let ne in Y)h(Y[ne].object),delete Y[ne];delete D[K]}}delete i[N]}}function b(N){if(i[N.id]===void 0)return;let B=i[N.id];for(let U in B){let D=B[U];for(let K in D){let Y=D[K];for(let ne in Y)h(Y[ne].object),delete Y[ne];delete D[K]}}delete i[N.id]}function g(N){for(let B in i){let U=i[B];for(let D in U){let K=U[D];if(K[N.id]===void 0)continue;let Y=K[N.id];for(let ne in Y)h(Y[ne].object),delete Y[ne];delete K[N.id]}}}function S(N){for(let B in i){let U=i[B],D=N.isInstancedMesh===!0?N.id:0,K=U[D];if(K!==void 0){for(let Y in K){let ne=K[Y];for(let ue in ne)h(ne[ue].object),delete ne[ue];delete K[Y]}delete U[D],Object.keys(U).length===0&&delete i[B]}}}function C(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function Tv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function wv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==es&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Ni&&g!==Wi&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:R,samples:b}}function Rv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new zi,a=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let y=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||y===null||y.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,w=v*4,M=m.clippingState||null;l.value=M,M=h(y,d,w,f);for(let R=0;R!==w;++R)M[R]=t[R];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,y){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,y!==!0||p===null){let m=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,M=f;w!==_;++w,M+=4)o.copy(u[w]).applyMatrix4(v,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var yl=class extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ga(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jt(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:$r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:Xr});r.uniforms.tEquirect.value=t;let o=new xe(s,r),a=t.minFilter;return t.minFilter===Zs&&(t.minFilter=si),new Go(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},C0=256,Av=3,Cv=20,j0=256,Q0=16,Pv=3,Iv=new O,Lv=new Re,$o=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Go(1,10,null),this._boxMesh=new xe(new Jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Iv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,y=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Lv));let p=new Go(i,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=y,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=I0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(C0,Bd(e))}_fromTexture(e,t){e.mapping===Yr||e.mapping===Wo?this._setSize(e.image.length===0?C0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=P0(e,!1,!1),i=Math.log2(e)-Av;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=P0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Yr||e.mapping===Wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=L0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=I0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Dv(),this._integrationMaterial=Nv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Q0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Pv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(j0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Uv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function P0(n,e,t){return new yl(n,{minFilter:Zs,generateMipmaps:e,type:fs,colorSpace:La,depthBuffer:t})}function _l(n,e,t){return new di({name:n,uniforms:e,vertexShader:Xt.cube_vert,fragmentShader:t,side:Zn,blending:Xr,depthTest:!1,depthWrite:!1})}function Dv(){return _l("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${j0}u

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
	`)}function Nv(){return _l("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Q0}},`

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
	`)}function Uv(){return _l("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cv}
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
	`)}function I0(){return _l("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function L0(){return _l("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===eh||f===th)if(e.has(d)){let y=e.get(d).texture;return a(y,d.mapping)}else{let y=d.image;if(y&&y.height>0){let _=new yl(y.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,y=f===eh||f===th,_=f===Yr||f===Wo;if(y||_){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new $o(n)),p=y?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return y&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new $o(n)),p=y?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===eh?d.mapping=Yr:f===th&&(d.mapping=Wo),d}function l(d){let f=0,y=6;for(let _=0;_<y;_++)d[_]!==void 0&&f++;return f===y}function c(d){let f=d.target;f.removeEventListener("dispose",c);let y=e.get(f);y!==void 0&&(e.delete(f),y.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let y=t.get(f);y!==void 0&&(t.delete(f),y.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Ov(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Fr("WebGLRenderer: "+i+" extension not supported."),s}}}function Hv(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function a(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let p in y.attributes)e.remove(y.attributes[p]);y.removeEventListener("dispose",a),delete s[y.id],o.unregister(y);let _=r.get(y);_&&(e.remove(_),r.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(y){let _=y.attributes;for(let p in _)e.update(_[p],n.ARRAY_BUFFER)}function u(y){let _=y.index,p=y.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.array.length:p.array.length/3-1,w=p.count>=65535?Ha:Or,M=new w(Math.ceil(v/3)*6,1),R=M.array;if(_!==null){let g=_.array;m=_.version;for(let S=0,C=0;S<v;S+=3){let I=g[S+0],N=g[S+1],B=g[S+2];R[C++]=I,R[C++]=N,R[C++]=N,R[C++]=B,R[C++]=B,R[C++]=I}}else{m=p.version;for(let g=0,S=0;g<v;g+=3){let C=g+0,I=g+1,N=g+2;R[S++]=C,R[S++]=I,R[S++]=I,R[S++]=N,R[S++]=N,R[S++]=C}}M.version=m;let b=r.get(y);b&&e.remove(b),r.set(y,M)}function d(y){let _=r.get(y);if(_){let p=y.index;p!==null&&_.version<p.version&&u(y)}else u(y);return r.get(y)}function f(){for(let y in s){let _=s[y].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Bv(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*o,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:It("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function kv(n,e,t){let i=new WeakMap,s=new dn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let C=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;f===!0&&(w=1),y===!0&&(w=2),_===!0&&(w=3);let M=a.attributes.position.count*w,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*R*4*u),g=new Fa(b,M,R,u);g.type=Wi,g.needsUpdate=!0;let S=w*4;for(let I=0;I<u;I++){let N=p[I],B=m[I],U=v[I],D=M*R*4*I;for(let K=0;K<N.count;K++){let Y=K*S;f===!0&&(s.fromBufferAttribute(N,K),b[D+Y+0]=s.x,b[D+Y+1]=s.y,b[D+Y+2]=s.z,b[D+Y+3]=0),y===!0&&(s.fromBufferAttribute(B,K),b[D+Y+4]=s.x,b[D+Y+5]=s.y,b[D+Y+6]=s.z,b[D+Y+7]=0),_===!0&&(s.fromBufferAttribute(U,K),b[D+Y+8]=s.x,b[D+Y+9]=s.y,b[D+Y+10]=s.z,b[D+Y+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new De(M,R)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let y=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Gv(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Vv={[vd]:"LINEAR_TONE_MAPPING",[Md]:"REINHARD_TONE_MAPPING",[Ed]:"CINEON_TONE_MAPPING",[Sd]:"ACES_FILMIC_TONE_MAPPING",[Td]:"AGX_TONE_MAPPING",[al]:"NEUTRAL_TONE_MAPPING",[bd]:"CUSTOM_TONE_MAPPING"};function Wv(n,e,t,i,s,r){let o=new ki(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Vt;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let u=new Gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xe(h,u),f=new rl(-1,1,1,-1,0,1),y=null,_=null,p=!1,m,v=null,w=[],M=!1;this.setSize=function(R,b){o.setSize(R,b),a!==null&&a.setSize(R,b),l!==null&&l.setSize(R,b);for(let g=0;g<w.length;g++){let S=w[g];S.setSize&&S.setSize(R,b)}},this.setEffects=function(R){w=R,M=w.length>0&&w[0].isRenderPass===!0;let b=o.width,g=o.height;w.length>0&&a===null&&(a=new ki(b,g,{type:fs,depthBuffer:!1,stencilBuffer:!1}),l=new ki(b,g,{type:fs,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Gs(b,g),r===!0&&(c.format=$s,c.type=Zr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<w.length;C++){let I=w[C];I.setSize&&I.setSize(b,g),S&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(R,b){if(p||R.toneMapping===Ss&&w.length===0)return!1;if(v=b,b!==null){let g=b.width,S=b.height;(o.width!==g||o.height!==S)&&this.setSize(g,S)}return M===!1&&R.setRenderTarget(o),m=R.toneMapping,R.toneMapping=Ss,!0},this.hasRenderPass=function(){return M},this.end=function(R,b){R.toneMapping=m,p=!0;let g=o,S=a;for(let C=0;C<w.length;C++){let I=w[C];I.enabled!==!1&&(I.render(R,S,g,b),I.needsSwap!==!1&&(g=S,S=S===a?l:a))}if(y!==R.outputColorSpace||_!==R.toneMapping){y=R.outputColorSpace,_=R.toneMapping,u.defines={},Kt.getTransfer(y)===hn&&(u.defines.SRGB_TRANSFER="");let C=Vv[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,R.setRenderTarget(v),R.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var em=new ri,tm=new Gs(1,1),nm=new Va(1),im=new Fa,sm=new Uc,rm=new Ga,D0=[],N0=[],U0=new Float32Array(16),F0=new Float32Array(9),O0=new Float32Array(4);function Jo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=D0[s];if(r===void 0&&(r=new Float32Array(s),D0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function $n(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xh(n,e){let t=N0[e];t===void 0&&(t=new Int32Array(e),N0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Xv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($n(t,e))return;n.uniform2fv(this.addr,e),Jn(t,e)}}function Yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($n(t,e))return;n.uniform3fv(this.addr,e),Jn(t,e)}}function Zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($n(t,e))return;n.uniform4fv(this.addr,e),Jn(t,e)}}function $v(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($n(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jn(t,e)}else{if($n(t,i))return;O0.set(i),n.uniformMatrix2fv(this.addr,!1,O0),Jn(t,i)}}function Jv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($n(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jn(t,e)}else{if($n(t,i))return;F0.set(i),n.uniformMatrix3fv(this.addr,!1,F0),Jn(t,i)}}function Kv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($n(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jn(t,e)}else{if($n(t,i))return;U0.set(i),n.uniformMatrix4fv(this.addr,!1,U0),Jn(t,i)}}function jv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($n(t,e))return;n.uniform2iv(this.addr,e),Jn(t,e)}}function eM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($n(t,e))return;n.uniform3iv(this.addr,e),Jn(t,e)}}function tM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($n(t,e))return;n.uniform4iv(this.addr,e),Jn(t,e)}}function nM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function iM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($n(t,e))return;n.uniform2uiv(this.addr,e),Jn(t,e)}}function sM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($n(t,e))return;n.uniform3uiv(this.addr,e),Jn(t,e)}}function rM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($n(t,e))return;n.uniform4uiv(this.addr,e),Jn(t,e)}}function qh(n){return n.version===0&&(n.compareFunction=Ud,n.needsUpdate=!0),n}function oM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=qh(tm):r=em,t.setTexture2D(e||r,s)}function aM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||sm,s)}function lM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=qh(nm):r=rm,t.setTextureCube(e||r,s)}function cM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||im,s)}function hM(n){switch(n){case 5126:return Xv;case 35664:return qv;case 35665:return Yv;case 35666:return Zv;case 35674:return $v;case 35675:return Jv;case 35676:return Kv;case 5124:case 35670:return jv;case 35667:case 35671:return Qv;case 35668:case 35672:return eM;case 35669:case 35673:return tM;case 5125:return nM;case 36294:return iM;case 36295:return sM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return cM}}function uM(n,e){n.uniform1fv(this.addr,e)}function dM(n,e){let t=Jo(e,this.size,2);n.uniform2fv(this.addr,t)}function fM(n,e){let t=Jo(e,this.size,3);n.uniform3fv(this.addr,t)}function pM(n,e){let t=Jo(e,this.size,4);n.uniform4fv(this.addr,t)}function mM(n,e){let t=Jo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gM(n,e){let t=Jo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xM(n,e){let t=Jo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yM(n,e){n.uniform1iv(this.addr,e)}function _M(n,e){n.uniform2iv(this.addr,e)}function vM(n,e){n.uniform3iv(this.addr,e)}function MM(n,e){n.uniform4iv(this.addr,e)}function EM(n,e){n.uniform1uiv(this.addr,e)}function SM(n,e){n.uniform2uiv(this.addr,e)}function bM(n,e){n.uniform3uiv(this.addr,e)}function TM(n,e){n.uniform4uiv(this.addr,e)}function wM(n,e,t){let i=this.cache,s=e.length,r=Xh(t,s);$n(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=qh(tm):o=em;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function RM(n,e,t){let i=this.cache,s=e.length,r=Xh(t,s);$n(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sm,r[o])}function AM(n,e,t){let i=this.cache,s=e.length,r=Xh(t,s);$n(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=qh(nm):o=rm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function CM(n,e,t){let i=this.cache,s=e.length,r=Xh(t,s);$n(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||im,r[o])}function PM(n){switch(n){case 5126:return uM;case 35664:return dM;case 35665:return fM;case 35666:return pM;case 35674:return mM;case 35675:return gM;case 35676:return xM;case 5124:case 35670:return yM;case 35667:case 35671:return _M;case 35668:case 35672:return vM;case 35669:case 35673:return MM;case 5125:return EM;case 36294:return SM;case 36295:return bM;case 36296:return TM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return RM;case 35680:case 36300:case 36308:case 36293:return AM;case 36289:case 36303:case 36311:case 36292:return CM}}var $d=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hM(t.type)}},Jd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PM(t.type)}},Kd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Yd=/(\w+)(\])?(\[|\.)?/g;function H0(n,e){n.seq.push(e),n.map[e.id]=e}function IM(n,e,t){let i=n.name,s=i.length;for(Yd.lastIndex=0;;){let r=Yd.exec(i),o=Yd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){H0(t,c===void 0?new $d(a,n,e):new Jd(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Kd(a),H0(t,u)),t=u}}}var Zo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);IM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function B0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var LM=37297,DM=0;function NM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var z0=new Nt;function UM(n){Kt._getMatrix(z0,Kt.workingColorSpace,n);let e=`mat3( ${z0.elements.map(t=>t.toFixed(4))} )`;switch(Kt.getTransfer(n)){case Da:return[e,"LinearTransferOETF"];case hn:return[e,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function k0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+NM(n.getShaderSource(e),a)}else return r}function FM(n,e){let t=UM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var OM={[vd]:"Linear",[Md]:"Reinhard",[Ed]:"Cineon",[Sd]:"ACESFilmic",[Td]:"AgX",[al]:"Neutral",[bd]:"Custom"};function HM(n,e){let t=OM[e];return t===void 0?(wt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vh=new O;function BM(){Kt.getLuminanceCoefficients(Vh);let n=Vh.x.toFixed(4),e=Vh.y.toFixed(4),t=Vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function kM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function GM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xl(n){return n!==""}function G0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function V0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var VM=/^[ \t]*#include +<([\w\d./]+)>/gm;function jd(n){return n.replace(VM,WM)}function WM(n,e){let t=Xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jd(t)}var XM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function W0(n){return n.replace(XM,qM)}function qM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function X0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var YM={[Wr]:"SHADOWMAP_TYPE_PCF",[Vo]:"SHADOWMAP_TYPE_VSM"};function ZM(n){return YM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $M={[Wo]:"ENVMAP_MODE_REFRACTION"};function JM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$M[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var KM={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[s0]:"ENVMAP_BLENDING_MIX",[r0]:"ENVMAP_BLENDING_ADD"};function jM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":KM[n.combine]||"ENVMAP_BLENDING_NONE"}function QM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ZM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=JM(t),u=jM(t),d=zM(t),f=kM(r),y=s.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xl).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xl).join(`
`),p.length>0&&(p+=`
`)):(_=[X0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),p=[X0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ss?"#define TONE_MAPPING":"",t.toneMapping!==Ss?Xt.tonemapping_pars_fragment:"",t.toneMapping!==Ss?HM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,FM("linearToOutputTexel",t.outputColorSpace),BM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xl).join(`
`)),o=jd(o),o=G0(o,t),o=V0(o,t),a=jd(a),a=G0(a,t),a=V0(a,t),o=W0(o),a=W0(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+_+o,w=m+p+a,M=B0(s,s.VERTEX_SHADER,v),R=B0(s,s.FRAGMENT_SHADER,w);s.attachShader(y,M),s.attachShader(y,R),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function b(I){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(y)||"",B=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(R)||"",D=N.trim(),K=B.trim(),Y=U.trim(),ne=!0,ue=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,M,R);else{let se=k0(s,M,"vertex"),oe=k0(s,R,"fragment");It("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+se+`
`+oe)}else D!==""?wt("WebGLProgram: Program Info Log:",D):(K===""||Y==="")&&(ue=!1);ue&&(I.diagnostics={runnable:ne,programLog:D,vertexShader:{log:K,prefix:_},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(M),s.deleteShader(R),g=new Zo(s,y),S=GM(s,y)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(y,LM)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=DM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=R,this}var e1=0,Qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ef(e),t.set(e,i)),i}},ef=class{constructor(e){this.id=e1++,this.code=e,this.usedTimes=0}};function t1(n){return n===vr||n===fl||n===pl}function n1(n,e,t,i,s,r){let o=new Lo,a=new Qd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function y(g,S,C,I,N,B){let U=I.fog,D=N.geometry,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,ne=e.get(g.envMap||K,Y),ue=d[g.type],se=i.precision;g.precision!==null&&(se=i.getMaxPrecision(g.precision),se!==g.precision&&wt("WebGLProgram.getParameters:",g.precision,"not supported, using",se,"instead."));let oe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ye=oe!==void 0?oe.length:0,Be=0;D.morphAttributes.position!==void 0&&(Be=1),D.morphAttributes.normal!==void 0&&(Be=2),D.morphAttributes.color!==void 0&&(Be=3);let Ze,ae,Se,be;if(ue){let _e=Ts[ue];Ze=_e.vertexShader,ae=_e.fragmentShader}else{Ze=g.vertexShader,ae=g.fragmentShader;let _e=a.getVertexShaderStage(g),et=a.getFragmentShaderStage(g);a.update(g,_e,et),Se=_e.id,be=et.id}let Oe=n.getRenderTarget(),Le=n.state.buffers.depth.getReversed(),je=N.isInstancedMesh===!0,pt=N.isBatchedMesh===!0,He=!!g.map,$e=!!g.matcap,Je=!!ne,he=Je&&ne.isPMREMTexture===!0,Me=!!g.aoMap,Ue=!!g.lightMap,ke=!!g.bumpMap&&g.wireframe===!1,Ae=!!g.normalMap,Xe=!!g.displacementMap,Ye=!!g.emissiveMap,rt=!!g.metalnessMap,ct=!!g.roughnessMap,qe=g.anisotropy>0,q=g.clearcoat>0,Dt=g.diffuseRoughness>0,ft=g.dispersion>0,ot=g.retroreflectivity>0,Ie=g.iridescence>0,j=g.sheen>0,$=g.transmission>0,te=qe&&!!g.anisotropyMap,T=q&&!!g.clearcoatMap,E=q&&!!g.clearcoatNormalMap,H=q&&!!g.clearcoatRoughnessMap,ce=Dt&&!!g.diffuseRoughnessMap,ee=Ie&&!!g.iridescenceMap,le=Ie&&!!g.iridescenceThicknessMap,re=j&&!!g.sheenColorMap,L=j&&!!g.sheenRoughnessMap,F=!!g.specularMap,ie=!!g.specularColorMap,A=!!g.specularIntensityMap,V=$&&!!g.transmissionMap,Z=$&&!!g.thicknessMap,fe=!!g.gradientMap,pe=!!g.alphaMap,de=g.alphaTest>0,Fe=!!g.alphaHash,st=!!g.extensions,Te=Ss;g.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(Te=n.toneMapping);let We=he?ne.isCompressedCubeTexture?ne.image[0].mipmaps:ne.mipmaps:null,Ce={shaderID:ue,shaderType:g.type,shaderName:g.name,vertexShader:Ze,fragmentShader:ae,defines:g.defines,customVertexShaderID:Se,customFragmentShaderID:be,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:se,batching:pt,batchingColor:pt&&N._colorsTexture!==null,instancing:je,instancingColor:je&&N.instanceColor!==null,instancingMorph:je&&N.morphTexture!==null,outputColorSpace:Oe===null?n.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:He,matcap:$e,envMap:Je,envMapMode:Je&&ne.mapping,envMapPMREM:he,envMapMaxLod:he?We.length-1:null,envMapSize:he?We[0].width:null,aoMap:Me,lightMap:Ue,bumpMap:ke,normalMap:Ae,displacementMap:Xe,emissiveMap:Ye,normalMapObjectSpace:Ae&&g.normalMapType===h0,normalMapTangentSpace:Ae&&g.normalMapType===ml,packedNormalMap:Ae&&g.normalMapType===ml&&t1(g.normalMap.format),metalnessMap:rt,roughnessMap:ct,anisotropy:qe,anisotropyMap:te,clearcoat:q,clearcoatMap:T,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Dt,diffuseRoughnessMap:ce,dispersion:ft,retroreflection:ot,iridescence:Ie,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:j,sheenColorMap:re,sheenRoughnessMap:L,specularMap:F,specularColorMap:ie,specularIntensityMap:A,transmission:$,transmissionMap:V,thicknessMap:Z,gradientMap:fe,opaque:g.transparent===!1&&g.blending===Di&&g.alphaToCoverage===!1,alphaMap:pe,alphaTest:de,alphaHash:Fe,combine:g.combine,mapUv:He&&f(g.map.channel),aoMapUv:Me&&f(g.aoMap.channel),lightMapUv:Ue&&f(g.lightMap.channel),bumpMapUv:ke&&f(g.bumpMap.channel),normalMapUv:Ae&&f(g.normalMap.channel),displacementMapUv:Xe&&f(g.displacementMap.channel),emissiveMapUv:Ye&&f(g.emissiveMap.channel),metalnessMapUv:rt&&f(g.metalnessMap.channel),roughnessMapUv:ct&&f(g.roughnessMap.channel),anisotropyMapUv:te&&f(g.anisotropyMap.channel),clearcoatMapUv:T&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:re&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:L&&f(g.sheenRoughnessMap.channel),specularMapUv:F&&f(g.specularMap.channel),specularColorMapUv:ie&&f(g.specularColorMap.channel),specularIntensityMapUv:A&&f(g.specularIntensityMap.channel),transmissionMapUv:V&&f(g.transmissionMap.channel),thicknessMapUv:Z&&f(g.thicknessMap.channel),alphaMapUv:pe&&f(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ae||qe),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(He||pe),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&Ae===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Le,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Be,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:B.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Te,decodeVideoTexture:He&&g.map.isVideoTexture===!0&&Kt.getTransfer(g.map.colorSpace)===hn,decodeVideoTextureEmissive:Ye&&g.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(g.emissiveMap.colorSpace)===hn,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===gn,flipSided:g.side===Zn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:st&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&g.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function _(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)S.push(C),S.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(p(S,g),m(S,g),S.push(n.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function m(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let S=d[g.type],C;if(S){let I=Ts[S];C=kh.clone(I.uniforms)}else C=g.uniforms;return C}function w(g,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new QM(n,S,g,s),c.push(C),h.set(S,C)),C}function M(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){a.remove(g)}function b(){a.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:b}}function i1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function s1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function q0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Y0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,y,_,p,m){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:y,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},n[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=y,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=p,v.group=m),e++,v}function l(d,f,y,_,p,m,v){v.reversedDepth===!0&&(p=-p);let w=a(d,f,y,_,p,m);y.transmission>0?i.push(w):y.transparent===!0?s.push(w):t.push(w)}function c(d,f,y,_,p,m){let v=a(d,f,y,_,p,m);y.transmission>0?i.unshift(v):y.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||s1),i.length>1&&i.sort(f||q0),s.length>1&&s.sort(f||q0)}function u(){for(let d=e,f=n.length;d<f;d++){let y=n[d];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function r1(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Y0,n.set(i,[o])):s>=r.length?(o=new Y0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function o1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Re};break;case"SpotLight":t={position:new O,direction:new O,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function a1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var l1=0;function c1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function h1(n){let e=new o1,t=a1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new Ct,o=new Ct;function a(c){let h=0,u=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,y=0,_=0,p=0,m=0,v=0,w=0,M=0,R=0,b=0,g=0,S=0,C=0,I=0;c.sort(c1);for(let B=0,U=c.length;B<U;B++){let D=c[B],K=D.color,Y=D.intensity,ne=D.distance,ue=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vr?ue=D.shadow.map.texture:ue=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=K.r*Y,u+=K.g*Y,d+=K.b*Y;else if(D.isLightProbe){for(let se=0;se<9;se++)i.probe[se].addScaledVector(D.sh.coefficients[se],Y);I++}else if(D.isSunLight){let se=e.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let oe=D.shadow,ye=t.get(D);ye.shadowIntensity=oe.intensity,ye.shadowBias=oe.bias,ye.shadowNormalBias=oe.normalBias,ye.shadowRadius=oe.radius,ye.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),i.sunShadow[y]=ye,i.sunShadowMap[y]=ue;let Be=oe.getViewportCount();for(let Ze=0;Ze<Be;Ze++)i.sunShadowMatrix[_+Ze]=oe.getMatrix(Ze),i.sunShadowCascade[_+Ze]=oe._cascadeData[Ze];_+=Be,y++}i.sun[f]=se,f++}else if(D.isDirectionalLight){let se=e.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let oe=D.shadow,ye=t.get(D);ye.shadowIntensity=oe.intensity,ye.shadowBias=oe.bias,ye.shadowNormalBias=oe.normalBias,ye.shadowRadius=oe.radius,ye.shadowMapSize=oe.mapSize,i.directionalShadow[p]=ye,i.directionalShadowMap[p]=ue,i.directionalShadowMatrix[p]=D.shadow.matrix,R++}i.directional[p]=se,p++}else if(D.isSpotLight){let se=e.get(D);se.position.setFromMatrixPosition(D.matrixWorld),se.color.copy(K).multiplyScalar(Y),se.distance=ne,se.coneCos=Math.cos(D.angle),se.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),se.decay=D.decay,i.spot[v]=se;let oe=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,oe.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[v]=oe.matrix,D.castShadow){let ye=t.get(D);ye.shadowIntensity=oe.intensity,ye.shadowBias=oe.bias,ye.shadowNormalBias=oe.normalBias,ye.shadowRadius=oe.radius,ye.shadowMapSize=oe.mapSize,i.spotShadow[v]=ye,i.spotShadowMap[v]=ue,g++}v++}else if(D.isRectAreaLight){let se=e.get(D);se.color.copy(K).multiplyScalar(Y),se.halfWidth.set(D.width*.5,0,0),se.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=se,w++}else if(D.isPointLight){let se=e.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),se.distance=D.distance,se.decay=D.decay,D.castShadow){let oe=D.shadow,ye=t.get(D);ye.shadowIntensity=oe.intensity,ye.shadowBias=oe.bias,ye.shadowNormalBias=oe.normalBias,ye.shadowRadius=oe.radius,ye.shadowMapSize=oe.mapSize,ye.shadowCameraNear=oe.camera.near,ye.shadowCameraFar=oe.camera.far,i.pointShadow[m]=ye,i.pointShadowMap[m]=ue,i.pointShadowMatrix[m]=D.shadow.matrix,b++}i.point[m]=se,m++}else if(D.isHemisphereLight){let se=e.get(D);se.skyColor.copy(D.color).multiplyScalar(Y),se.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[M]=se,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==v||N.rectAreaLength!==w||N.hemiLength!==M||N.numSunShadows!==y||N.numDirectionalShadows!==R||N.numPointShadows!==b||N.numSpotShadows!==g||N.numSpotMaps!==S||N.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=w,i.point.length=m,i.hemi.length=M,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=I,N.sunLength=f,N.directionalLength=p,N.pointLength=m,N.spotLength=v,N.rectAreaLength=w,N.hemiLength=M,N.numSunShadows=y,N.numDirectionalShadows=R,N.numPointShadows=b,N.numSpotShadows=g,N.numSpotMaps=S,N.numLightProbes=I,i.version=l1++)}function l(c,h){let u=0,d=0,f=0,y=0,_=0,p=0,m=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(M.isSpotLight){let R=i.spot[y];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),y++}else if(M.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Z0(n){let e=new h1(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function u1(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Z0(n),e.set(s,[a])):r>=o.length?(a=new Z0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var d1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f1=`uniform sampler2D shadow_pass;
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
}`,p1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],m1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],$0=new Ct,gl=new O,Zd=new O;function g1(n,e,t){let i=new mr,s=new De,r=new De,o=new dn,a=new Vc,l=new Wc,c={},h=t.maxTextureSize,u={[_r]:Zn,[Zn]:_r,[gn]:gn},d=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:d1,fragmentShader:f1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let y=new Vt;y.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xe(y,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let m=this.type;this.render=function(b,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Bp&&(wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wr);let C=n.getRenderTarget(),I=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Xr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=m!==this.type;U&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(K=>K.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,K=b.length;D<K;D++){let Y=b[D],ne=Y.shadow;if(ne===void 0){wt("WebGLShadowMap:",Y,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);let ue=ne.getFrameExtents();s.multiply(ue),r.copy(ne.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,ne.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,ne.mapSize.y=r.y));let se=n.state.buffers.depth.getReversed();if(ne.camera._reversedDepth=se,ne.map===null||U===!0){if(ne.map!==null&&(ne.map.depthTexture!==null&&(ne.map.depthTexture.dispose(),ne.map.depthTexture=null),ne.map.dispose()),this.type===Vo){if(Y.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ne.map=new ki(s.x,s.y,{format:vr,type:fs,minFilter:si,magFilter:si,generateMipmaps:!1}),ne.map.texture.name=Y.name+".shadowMap",ne.map.depthTexture=new Gs(s.x,s.y,Wi),ne.map.depthTexture.name=Y.name+".shadowMapDepth",ne.map.depthTexture.format=ks,ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=ni,ne.map.depthTexture.magFilter=ni}else Y.isPointLight?(ne.map=new yl(s.x),ne.map.depthTexture=new Va(s.x,ds)):(ne.map=new ki(s.x,s.y),ne.map.depthTexture=new Gs(s.x,s.y,ds)),ne.map.depthTexture.name=Y.name+".shadowMap",ne.map.depthTexture.format=ks,this.type===Wr?(ne.map.depthTexture.compareFunction=se?Nd:Dd,ne.map.depthTexture.minFilter=si,ne.map.depthTexture.magFilter=si):(ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=ni,ne.map.depthTexture.magFilter=ni);ne.camera.updateProjectionMatrix()}ne.map.isWebGLCubeRenderTarget!==!0&&(ne.map.width!==s.x||ne.map.height!==s.y)&&ne.map.setSize(s.x,s.y);let oe=ne.map.isWebGLCubeRenderTarget?6:ne.getViewportCount();Y.isPointLight!==!0&&ne.updateMatrices(Y,S);let ye=(ne.camera.layers.mask&4294967294)!==0?ne.camera.layers:S.layers;for(let Be=0;Be<oe;Be++){let Ze=ne.getCamera(Be);if(Y.isPointLight){let ae=ne.camera,Se=ne.matrix,be=Y.distance||ae.far;be!==ae.far&&(ae.far=be,ae.updateProjectionMatrix()),gl.setFromMatrixPosition(Y.matrixWorld),ae.position.copy(gl),Zd.copy(ae.position),Zd.add(p1[Be]),ae.up.copy(m1[Be]),ae.lookAt(Zd),ae.updateMatrixWorld(),Se.makeTranslation(-gl.x,-gl.y,-gl.z),$0.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),ne._frustum.setFromProjectionMatrix($0,ae.coordinateSystem,ae.reversedDepth)}if(ne.map.isWebGLCubeRenderTarget)n.setRenderTarget(ne.map,Be),n.clear();else{Be===0&&(n.setRenderTarget(ne.map),n.clear());let ae=ne.getViewport(Be);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),B.viewport(o)}i=ne.getFrustum(Be),M(g,S,Ze,Y,ye,this.type)}ne.isPointLightShadow!==!0&&this.type===Vo&&v(ne,S),ne.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(C,I,N)};function v(b,g){let S=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new ki(s.x,s.y,{format:vr,type:fs}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(g,null,S,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(g,null,S,f,_,null)}function w(b,g,S,C){let I=null,N=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)I=N;else if(I=S.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=I.uuid,U=g.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let K=D[U];K===void 0&&(K=I.clone(),D[U]=K,g.addEventListener("dispose",R)),I=K}if(I.visible=g.visible,I.wireframe=g.wireframe,C===Vo?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:u[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=n.properties.get(I);B.light=S}return I}function M(b,g,S,C,I,N){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Vo)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let D=e.update(b),K=b.material;if(Array.isArray(K)){let Y=D.groups;for(let ne=0,ue=Y.length;ne<ue;ne++){let se=Y[ne],oe=K[se.materialIndex];if(oe&&oe.visible){let ye=w(b,oe,C,N);b.onBeforeShadow(n,b,g,S,D,ye,se),n.renderBufferDirect(S,null,D,ye,b,se),b.onAfterShadow(n,b,g,S,D,ye,se)}}}else if(K.visible){let Y=w(b,K,C,N);b.onBeforeShadow(n,b,g,S,D,Y,null),n.renderBufferDirect(S,null,D,Y,b,null),b.onAfterShadow(n,b,g,S,D,Y,null)}}let U=b.children;for(let D=0,K=U.length;D<K;D++)M(U[D],g,S,C,I,N)}function R(b){b.target.removeEventListener("dispose",R);for(let S in c){let C=c[S],I=b.target.uuid;I in C&&(C[I].dispose(),delete C[I])}}}function x1(n,e){function t(){let A=!1,V=new dn,Z=null,fe=new dn(0,0,0,0);return{setMask:function(pe){Z!==pe&&!A&&(n.colorMask(pe,pe,pe,pe),Z=pe)},setLocked:function(pe){A=pe},setClear:function(pe,de,Fe,st,Te){Te===!0&&(pe*=st,de*=st,Fe*=st),V.set(pe,de,Fe,st),fe.equals(V)===!1&&(n.clearColor(pe,de,Fe,st),fe.copy(V))},reset:function(){A=!1,Z=null,fe.set(-1,0,0,0)}}}function i(){let A=!1,V=!1,Z=null,fe=null,pe=null;return{setReversed:function(de){if(V!==de){let Fe=e.get("EXT_clip_control");de?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),V=de;let st=pe;pe=null,this.setClear(st)}},getReversed:function(){return V},setTest:function(de){de?Le(n.DEPTH_TEST):je(n.DEPTH_TEST)},setMask:function(de){Z!==de&&!A&&(n.depthMask(de),Z=de)},setFunc:function(de){if(V&&(de=v0[de]),fe!==de){switch(de){case bc:n.depthFunc(n.NEVER);break;case Tc:n.depthFunc(n.ALWAYS);break;case wc:n.depthFunc(n.LESS);break;case Ro:n.depthFunc(n.LEQUAL);break;case Rc:n.depthFunc(n.EQUAL);break;case Ac:n.depthFunc(n.GEQUAL);break;case Cc:n.depthFunc(n.GREATER);break;case Pc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=de}},setLocked:function(de){A=de},setClear:function(de){pe!==de&&(pe=de,V&&(de=1-de),n.clearDepth(de))},reset:function(){A=!1,Z=null,fe=null,pe=null,V=!1}}}function s(){let A=!1,V=null,Z=null,fe=null,pe=null,de=null,Fe=null,st=null,Te=null;return{setTest:function(We){A||(We?Le(n.STENCIL_TEST):je(n.STENCIL_TEST))},setMask:function(We){V!==We&&!A&&(n.stencilMask(We),V=We)},setFunc:function(We,Ce,_e){(Z!==We||fe!==Ce||pe!==_e)&&(n.stencilFunc(We,Ce,_e),Z=We,fe=Ce,pe=_e)},setOp:function(We,Ce,_e){(de!==We||Fe!==Ce||st!==_e)&&(n.stencilOp(We,Ce,_e),de=We,Fe=Ce,st=_e)},setLocked:function(We){A=We},setClear:function(We){Te!==We&&(n.clearStencil(We),Te=We)},reset:function(){A=!1,V=null,Z=null,fe=null,pe=null,de=null,Fe=null,st=null,Te=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,y=[],_=null,p=!1,m=null,v=null,w=null,M=null,R=null,b=null,g=null,S=new Re(0,0,0),C=0,I=!1,N=null,B=null,U=null,D=null,K=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,ue=0,se=n.getParameter(n.VERSION);se.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(se)[1]),ne=ue>=1):se.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),ne=ue>=2);let oe=null,ye={},Be=n.getParameter(n.SCISSOR_BOX),Ze=n.getParameter(n.VIEWPORT),ae=new dn().fromArray(Be),Se=new dn().fromArray(Ze);function be(A,V,Z,fe){let pe=new Uint8Array(4),de=n.createTexture();n.bindTexture(A,de),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<Z;Fe++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(V+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return de}let Oe={};Oe[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Oe[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Oe[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Le(n.DEPTH_TEST),o.setFunc(Ro),ke(!1),Ae(md),Le(n.CULL_FACE),Me(Xr);function Le(A){h[A]!==!0&&(n.enable(A),h[A]=!0)}function je(A){h[A]!==!1&&(n.disable(A),h[A]=!1)}function pt(A,V){return d[A]!==V?(n.bindFramebuffer(A,V),d[A]=V,A===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=V),A===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=V),!0):!1}function He(A,V){let Z=y,fe=!1;if(A){Z=f.get(V),Z===void 0&&(Z=[],f.set(V,Z));let pe=A.textures;if(Z.length!==pe.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Fe=pe.length;de<Fe;de++)Z[de]=n.COLOR_ATTACHMENT0+de;Z.length=pe.length,fe=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,fe=!0);fe&&n.drawBuffers(Z)}function $e(A){return _!==A?(n.useProgram(A),_=A,!0):!1}let Je={[qr]:n.FUNC_ADD,[kp]:n.FUNC_SUBTRACT,[Gp]:n.FUNC_REVERSE_SUBTRACT};Je[Vp]=n.MIN,Je[Wp]=n.MAX;let he={[Xp]:n.ZERO,[qp]:n.ONE,[Yp]:n.SRC_COLOR,[yd]:n.SRC_ALPHA,[Qp]:n.SRC_ALPHA_SATURATE,[Kp]:n.DST_COLOR,[$p]:n.DST_ALPHA,[Zp]:n.ONE_MINUS_SRC_COLOR,[_d]:n.ONE_MINUS_SRC_ALPHA,[jp]:n.ONE_MINUS_DST_COLOR,[Jp]:n.ONE_MINUS_DST_ALPHA,[e0]:n.CONSTANT_COLOR,[t0]:n.ONE_MINUS_CONSTANT_COLOR,[n0]:n.CONSTANT_ALPHA,[i0]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(A,V,Z,fe,pe,de,Fe,st,Te,We){if(A===Xr){p===!0&&(je(n.BLEND),p=!1);return}if(p===!1&&(Le(n.BLEND),p=!0),A!==zp){if(A!==m||We!==I){if((v!==qr||R!==qr)&&(n.blendEquation(n.FUNC_ADD),v=qr,R=qr),We)switch(A){case Di:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFunc(n.ONE,n.ONE);break;case gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:It("WebGLState: Invalid blending: ",A);break}else switch(A){case Di:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gd:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xd:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",A);break}w=null,M=null,b=null,g=null,S.set(0,0,0),C=0,m=A,I=We}return}pe=pe||V,de=de||Z,Fe=Fe||fe,(V!==v||pe!==R)&&(n.blendEquationSeparate(Je[V],Je[pe]),v=V,R=pe),(Z!==w||fe!==M||de!==b||Fe!==g)&&(n.blendFuncSeparate(he[Z],he[fe],he[de],he[Fe]),w=Z,M=fe,b=de,g=Fe),(st.equals(S)===!1||Te!==C)&&(n.blendColor(st.r,st.g,st.b,Te),S.copy(st),C=Te),m=A,I=!1}function Ue(A,V){A.side===gn?je(n.CULL_FACE):Le(n.CULL_FACE);let Z=A.side===Zn;V&&(Z=!Z),ke(Z),A.blending===Di&&A.transparent===!1?Me(Xr):Me(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),o.setFunc(A.depthFunc),o.setTest(A.depthTest),o.setMask(A.depthWrite),r.setMask(A.colorWrite);let fe=A.stencilWrite;a.setTest(fe),fe&&(a.setMask(A.stencilWriteMask),a.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),a.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Ye(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Le(n.SAMPLE_ALPHA_TO_COVERAGE):je(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(A){N!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),N=A)}function Ae(A){A!==Op?(Le(n.CULL_FACE),A!==B&&(A===md?n.cullFace(n.BACK):A===Hp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):je(n.CULL_FACE),B=A}function Xe(A){A!==U&&(ne&&n.lineWidth(A),U=A)}function Ye(A,V,Z){A?(Le(n.POLYGON_OFFSET_FILL),(D!==V||K!==Z)&&(D=V,K=Z,o.getReversed()&&(V=-V,Z=-Z),n.polygonOffset(V,Z))):je(n.POLYGON_OFFSET_FILL)}function rt(A){A?Le(n.SCISSOR_TEST):je(n.SCISSOR_TEST)}function ct(A){A===void 0&&(A=n.TEXTURE0+Y-1),oe!==A&&(n.activeTexture(A),oe=A)}function qe(A,V,Z){Z===void 0&&(oe===null?Z=n.TEXTURE0+Y-1:Z=oe);let fe=ye[Z];fe===void 0&&(fe={type:void 0,texture:void 0},ye[Z]=fe),(fe.type!==A||fe.texture!==V)&&(oe!==Z&&(n.activeTexture(Z),oe=Z),n.bindTexture(A,V||Oe[A]),fe.type=A,fe.texture=V)}function q(){let A=ye[oe];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(A){It("WebGLState:",A)}}function ft(){try{n.compressedTexImage3D(...arguments)}catch(A){It("WebGLState:",A)}}function ot(){try{n.texSubImage2D(...arguments)}catch(A){It("WebGLState:",A)}}function Ie(){try{n.texSubImage3D(...arguments)}catch(A){It("WebGLState:",A)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(A){It("WebGLState:",A)}}function $(){try{n.compressedTexSubImage3D(...arguments)}catch(A){It("WebGLState:",A)}}function te(){try{n.texStorage2D(...arguments)}catch(A){It("WebGLState:",A)}}function T(){try{n.texStorage3D(...arguments)}catch(A){It("WebGLState:",A)}}function E(){try{n.texImage2D(...arguments)}catch(A){It("WebGLState:",A)}}function H(){try{n.texImage3D(...arguments)}catch(A){It("WebGLState:",A)}}function ce(A){return u[A]!==void 0?u[A]:n.getParameter(A)}function ee(A,V){u[A]!==V&&(n.pixelStorei(A,V),u[A]=V)}function le(A){ae.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),ae.copy(A))}function re(A){Se.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),Se.copy(A))}function L(A,V){let Z=c.get(V);Z===void 0&&(Z=new WeakMap,c.set(V,Z));let fe=Z.get(A);fe===void 0&&(fe=n.getUniformBlockIndex(V,A.name),n.uniformBlockBinding(V,fe,fe),Z.set(A,fe))}function F(A,V,Z){let pe=c.get(V).get(A);l[pe]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,Z),l[pe]=Z)}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},oe=null,ye={},d={},l={},f=new WeakMap,y=[],_=null,p=!1,m=null,v=null,w=null,M=null,R=null,b=null,g=null,S=new Re(0,0,0),C=0,I=!1,N=null,B=null,U=null,D=null,K=null,ae.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Le,disable:je,bindFramebuffer:pt,drawBuffers:He,useProgram:$e,setBlending:Me,setMaterial:Ue,setFlipSided:ke,setCullFace:Ae,setLineWidth:Xe,setPolygonOffset:Ye,setScissorTest:rt,activeTexture:ct,bindTexture:qe,unbindTexture:q,compressedTexImage2D:Dt,compressedTexImage3D:ft,texImage2D:E,texImage3D:H,pixelStorei:ee,getParameter:ce,updateUBOMapping:L,uniformBlockBinding:F,texStorage2D:te,texStorage3D:T,texSubImage2D:ot,texSubImage3D:Ie,compressedTexSubImage2D:j,compressedTexSubImage3D:$,scissor:le,viewport:re,reset:ie}}function y1(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,u=new Set,d,f=new WeakMap,y=new Set,_=new FinalizationRegistry(T=>y.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,E){return p?new OffscreenCanvas(T,E):Na("canvas")}function v(T,E,H){let ce=1,ee=te(T);if((ee.width>H||ee.height>H)&&(ce=H/Math.max(ee.width,ee.height)),ce<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let le=Math.floor(ce*ee.width),re=Math.floor(ce*ee.height);d===void 0&&(d=m(le,re));let L=E?m(le,re):d;return L.width=le,L.height=re,L.getContext("2d").drawImage(T,0,0,le,re),wt("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+re+")."),L}else return"data"in T&&wt("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function w(T){return T.generateMipmaps}function M(T){n.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,E,H,ce,ee,le=!1){if(T!==null){if(n[T]!==void 0)return n[T];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let re;ce&&(re=e.get("EXT_texture_norm16"),re||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let L=E;if(E===n.RED&&(H===n.FLOAT&&(L=n.R32F),H===n.HALF_FLOAT&&(L=n.R16F),H===n.UNSIGNED_BYTE&&(L=n.R8),H===n.UNSIGNED_SHORT&&re&&(L=re.R16_EXT),H===n.SHORT&&re&&(L=re.R16_SNORM_EXT)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(L=n.R8UI),H===n.UNSIGNED_SHORT&&(L=n.R16UI),H===n.UNSIGNED_INT&&(L=n.R32UI),H===n.BYTE&&(L=n.R8I),H===n.SHORT&&(L=n.R16I),H===n.INT&&(L=n.R32I)),E===n.RG&&(H===n.FLOAT&&(L=n.RG32F),H===n.HALF_FLOAT&&(L=n.RG16F),H===n.UNSIGNED_BYTE&&(L=n.RG8),H===n.UNSIGNED_SHORT&&re&&(L=re.RG16_EXT),H===n.SHORT&&re&&(L=re.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(L=n.RG8UI),H===n.UNSIGNED_SHORT&&(L=n.RG16UI),H===n.UNSIGNED_INT&&(L=n.RG32UI),H===n.BYTE&&(L=n.RG8I),H===n.SHORT&&(L=n.RG16I),H===n.INT&&(L=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(L=n.RGB8UI),H===n.UNSIGNED_SHORT&&(L=n.RGB16UI),H===n.UNSIGNED_INT&&(L=n.RGB32UI),H===n.BYTE&&(L=n.RGB8I),H===n.SHORT&&(L=n.RGB16I),H===n.INT&&(L=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(L=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(L=n.RGBA16UI),H===n.UNSIGNED_INT&&(L=n.RGBA32UI),H===n.BYTE&&(L=n.RGBA8I),H===n.SHORT&&(L=n.RGBA16I),H===n.INT&&(L=n.RGBA32I)),E===n.RGB&&(H===n.UNSIGNED_SHORT&&re&&(L=re.RGB16_EXT),H===n.SHORT&&re&&(L=re.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(L=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(L=n.R11F_G11F_B10F)),E===n.RGBA){let F=le?Da:Kt.getTransfer(ee);H===n.FLOAT&&(L=n.RGBA32F),H===n.HALF_FLOAT&&(L=n.RGBA16F),H===n.UNSIGNED_BYTE&&(L=F===hn?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&re&&(L=re.RGBA16_EXT),H===n.SHORT&&re&&(L=re.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(L=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(L=n.RGB5_A1)}return(L===n.R16F||L===n.R32F||L===n.RG16F||L===n.RG32F||L===n.RGBA16F||L===n.RGBA32F)&&e.get("EXT_color_buffer_float"),L}function g(T,E){let H;return T?E===null||E===ds||E===Zr?H=n.DEPTH24_STENCIL8:E===Wi?H=n.DEPTH32F_STENCIL8:E===Xo&&(H=n.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ds||E===Zr?H=n.DEPTH_COMPONENT24:E===Wi?H=n.DEPTH_COMPONENT32F:E===Xo&&(H=n.DEPTH_COMPONENT16),H}function S(T,E){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==ni&&T.minFilter!==si?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function C(T){let E=new WeakRef(T);i.get(T).__ref=E,y.add(E),_.register(T,E,E)}function I(T){let E=i.get(T).__ref;E!==void 0&&(y.delete(E),_.unregister(E))}function N(T){U(T.target)}function B(T){D(T.target)}function U(T){T.removeEventListener("dispose",N),I(T),Y(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function D(T){T.removeEventListener("dispose",B),I(T),ue(T)}function K(){for(let T of y){let E=T.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):U(E))}y.clear(),u.clear()}function Y(T){let E=i.get(T);if(E.__webglInit===void 0)return;let H=T.source,ce=f.get(H);if(ce){let ee=ce[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&ne(T),Object.keys(ce).length===0&&f.delete(H)}i.remove(T)}function ne(T){let E=i.get(T);n.deleteTexture(E.__webglTexture);let H=T.source,ce=f.get(H);delete ce[E.__cacheKey],o.memory.textures--}function ue(T){let E=i.get(T);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=T.depthTexture;if(H&&H.renderTarget===T&&U(H),T.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let le=0;le<E.__webglFramebuffer[ee].length;le++)n.deleteFramebuffer(E.__webglFramebuffer[ee][le]);else n.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)n.deleteFramebuffer(E.__webglFramebuffer[ee]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ce=T.textures;for(let ee=0,le=ce.length;ee<le;ee++){let re=i.get(ce[ee]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),o.memory.textures--),i.remove(ce[ee])}i.remove(T)}let se=0;function oe(){se=0}function ye(){return se}function Be(T){se=T}function Ze(){let T=se;return T>=s.maxTextures&&wt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),se+=1,T}function ae(T){let E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.mipmapsAutoUpdate),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function Se(T,E){let H=i.get(T);if(T.isVideoTexture&&j(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){let ce=T.image;if(ce===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(H,T,E);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function be(T,E){let H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Ue(H,T,E);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function Oe(T,E){let H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Ue(H,T,E);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function Le(T,E){let H=i.get(T);if(T.version>0&&H.__version!==T.version){ke(H,T,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}let je={[pr]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[Ic]:n.MIRRORED_REPEAT},pt={[ni]:n.NEAREST,[a0]:n.NEAREST_MIPMAP_NEAREST,[ll]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[nh]:n.LINEAR_MIPMAP_NEAREST,[Zs]:n.LINEAR_MIPMAP_LINEAR},He={[d0]:n.NEVER,[Ud]:n.ALWAYS,[f0]:n.LESS,[Dd]:n.LEQUAL,[p0]:n.EQUAL,[Nd]:n.GEQUAL,[m0]:n.GREATER,[g0]:n.NOTEQUAL};function $e(T,E){if(E.type===Wi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===si||E.magFilter===nh||E.magFilter===ll||E.magFilter===Zs||E.minFilter===si||E.minFilter===nh||E.minFilter===ll||E.minFilter===Zs)&&wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,je[E.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,je[E.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,je[E.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,pt[E.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,pt[E.minFilter]),E.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,He[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ni||E.minFilter!==ll&&E.minFilter!==Zs||E.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Je(T,E){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",N),C(E));let ce=E.source,ee=f.get(ce);ee===void 0&&(ee={},f.set(ce,ee));let le=ae(E);if(le!==T.__cacheKey){ee[le]===void 0&&(ee[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ee[le].usedTimes++;let re=ee[T.__cacheKey];re!==void 0&&(ee[T.__cacheKey].usedTimes--,re.usedTimes===0&&ne(E)),T.__cacheKey=le,T.__webglTexture=ee[le].texture}return H}function he(T,E,H){return Math.floor(Math.floor(T/H)/E)}function Me(T,E,H,ce){let le=T.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,H,ce,E.data);else{le.sort((A,V)=>A.start-V.start);let re=0;for(let A=1;A<le.length;A++){let V=le[re],Z=le[A],fe=V.start+V.count,pe=he(Z.start,E.width,4),de=he(V.start,E.width,4);Z.start<=fe+1&&pe===de&&he(Z.start+Z.count-1,E.width,4)===pe?V.count=Math.max(V.count,Z.start+Z.count-V.start):(++re,le[re]=Z)}le.length=re+1;let L=t.getParameter(n.UNPACK_ROW_LENGTH),F=t.getParameter(n.UNPACK_SKIP_PIXELS),ie=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let A=0,V=le.length;A<V;A++){let Z=le[A],fe=Math.floor(Z.start/4),pe=Math.ceil(Z.count/4),de=fe%E.width,Fe=Math.floor(fe/E.width),st=pe,Te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(n.TEXTURE_2D,0,de,Fe,st,Te,H,ce,E.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,L),t.pixelStorei(n.UNPACK_SKIP_PIXELS,F),t.pixelStorei(n.UNPACK_SKIP_ROWS,ie)}}function Ue(T,E,H){let ce=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=n.TEXTURE_3D);let ee=Je(T,E),le=E.source;t.bindTexture(ce,T.__webglTexture,n.TEXTURE0+H);let re=i.get(le);if(le.version!==re.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Te=Kt.getPrimaries(Kt.workingColorSpace),We=E.colorSpace===Js?null:Kt.getPrimaries(E.colorSpace),Ce=E.colorSpace===Js||Te===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let F=v(E.image,!1,s.maxTextureSize);F=$(E,F);let ie=r.convert(E.format,E.colorSpace),A=r.convert(E.type),V=b(E.internalFormat,ie,A,E.normalized,E.colorSpace,E.isVideoTexture);$e(ce,E);let Z,fe=E.mipmaps,pe=E.isVideoTexture!==!0,de=re.__version===void 0||ee===!0,Fe=le.dataReady,st=S(E,F);if(E.isDepthTexture)V=g(E.format===$s,E.type),de&&(pe?t.texStorage2D(n.TEXTURE_2D,1,V,F.width,F.height):t.texImage2D(n.TEXTURE_2D,0,V,F.width,F.height,0,ie,A,null));else if(E.isDataTexture)if(fe.length>0){pe&&de&&t.texStorage2D(n.TEXTURE_2D,st,V,fe[0].width,fe[0].height);for(let Te=0,We=fe.length;Te<We;Te++)Z=fe[Te],pe?Fe&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Z.width,Z.height,ie,A,Z.data):t.texImage2D(n.TEXTURE_2D,Te,V,Z.width,Z.height,0,ie,A,Z.data);E.generateMipmaps=!1}else pe?(de&&t.texStorage2D(n.TEXTURE_2D,st,V,F.width,F.height),Fe&&Me(E,F,ie,A)):t.texImage2D(n.TEXTURE_2D,0,V,F.width,F.height,0,ie,A,F.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pe&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,V,fe[0].width,fe[0].height,F.depth);for(let Te=0,We=fe.length;Te<We;Te++)if(Z=fe[Te],E.format!==es)if(ie!==null)if(pe){if(Fe)if(E.layerUpdates.size>0){let Ce=qd(Z.width,Z.height,E.format,E.type);for(let _e of E.layerUpdates){let et=Z.data.subarray(_e*Ce/Z.data.BYTES_PER_ELEMENT,(_e+1)*Ce/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,_e,Z.width,Z.height,1,ie,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Z.width,Z.height,F.depth,ie,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,V,Z.width,Z.height,F.depth,0,Z.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Z.width,Z.height,F.depth,ie,A,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,V,Z.width,Z.height,F.depth,0,ie,A,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pe&&de&&t.texStorage2D(n.TEXTURE_2D,st,V,fe[0].width,fe[0].height);for(let Te=0,We=fe.length;Te<We;Te++)Z=fe[Te],E.format!==es?ie!==null?pe?Fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,Z.width,Z.height,ie,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,V,Z.width,Z.height,0,Z.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Fe&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Z.width,Z.height,ie,A,Z.data):t.texImage2D(n.TEXTURE_2D,Te,V,Z.width,Z.height,0,ie,A,Z.data)}else if(E.isDataArrayTexture)if(pe){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,V,F.width,F.height,F.depth),Fe)if(E.layerUpdates.size>0){let Te=qd(F.width,F.height,E.format,E.type);for(let We of E.layerUpdates){let Ce=F.data.subarray(We*Te/F.data.BYTES_PER_ELEMENT,(We+1)*Te/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,We,F.width,F.height,1,ie,A,Ce)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,ie,A,F.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,V,F.width,F.height,F.depth,0,ie,A,F.data);else if(E.isData3DTexture)pe?(de&&t.texStorage3D(n.TEXTURE_3D,st,V,F.width,F.height,F.depth),Fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,ie,A,F.data)):t.texImage3D(n.TEXTURE_3D,0,V,F.width,F.height,F.depth,0,ie,A,F.data);else if(E.isFramebufferTexture){if(de)if(pe)t.texStorage2D(n.TEXTURE_2D,st,V,F.width,F.height);else{let Te=F.width,We=F.height;for(let Ce=0;Ce<st;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,V,Te,We,0,ie,A,null),Te>>=1,We>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let Te=n.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),F.parentNode!==Te){Te.appendChild(F),u.add(E),Te.onpaint=We=>{let Ce=We.changedElements;for(let _e of u)Ce.includes(_e.image)&&(_e.needsUpdate=!0)},Te.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,F);else{let Ce=n.RGBA,_e=n.RGBA,et=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ce,_e,et,F)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(pe&&de){let Te=te(fe[0]);t.texStorage2D(n.TEXTURE_2D,st,V,Te.width,Te.height)}for(let Te=0,We=fe.length;Te<We;Te++)Z=fe[Te],pe?Fe&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,ie,A,Z):t.texImage2D(n.TEXTURE_2D,Te,V,ie,A,Z);E.generateMipmaps=!1}else if(pe){if(de){let Te=te(F);t.texStorage2D(n.TEXTURE_2D,st,V,Te.width,Te.height)}Fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie,A,F)}else t.texImage2D(n.TEXTURE_2D,0,V,ie,A,F);w(E)&&E.mipmapsAutoUpdate===!0&&M(ce),re.__version=le.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function ke(T,E,H){if(E.image.length!==6)return;let ce=Je(T,E),ee=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+H);let le=i.get(ee);if(ee.version!==le.__version||ce===!0){t.activeTexture(n.TEXTURE0+H);let re=Kt.getPrimaries(Kt.workingColorSpace),L=E.colorSpace===Js?null:Kt.getPrimaries(E.colorSpace),F=E.colorSpace===Js||re===L?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let ie=E.isCompressedTexture||E.image[0].isCompressedTexture,A=E.image[0]&&E.image[0].isDataTexture,V=[];for(let _e=0;_e<6;_e++)!ie&&!A?V[_e]=v(E.image[_e],!0,s.maxCubemapSize):V[_e]=A?E.image[_e].image:E.image[_e],V[_e]=$(E,V[_e]);let Z=V[0],fe=r.convert(E.format,E.colorSpace),pe=r.convert(E.type),de=b(E.internalFormat,fe,pe,E.normalized,E.colorSpace),Fe=E.isVideoTexture!==!0,st=le.__version===void 0||ce===!0,Te=ee.dataReady,We=S(E,Z);$e(n.TEXTURE_CUBE_MAP,E);let Ce;if(E.isDepthTexture){if(de=g(E.format===$s,E.type),st)if(Fe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,Z.width,Z.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,Z.width,Z.height,0,fe,pe,null)}else if(ie){Fe&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,de,Z.width,Z.height);for(let _e=0;_e<6;_e++){Ce=V[_e].mipmaps;for(let et=0;et<Ce.length;et++){let Bt=Ce[et];E.format!==es?fe!==null?Fe?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,0,0,Bt.width,Bt.height,fe,Bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,de,Bt.width,Bt.height,0,Bt.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,0,0,Bt.width,Bt.height,fe,pe,Bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,de,Bt.width,Bt.height,0,fe,pe,Bt.data)}}}else{if(Ce=E.mipmaps,Fe&&st){Ce.length>0&&We++;let _e=te(V[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,de,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(A){Fe?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,V[_e].width,V[_e].height,fe,pe,V[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,V[_e].width,V[_e].height,0,fe,pe,V[_e].data);for(let et=0;et<Ce.length;et++){let qt=Ce[et].image[_e].image;Fe?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,0,0,qt.width,qt.height,fe,pe,qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,de,qt.width,qt.height,0,fe,pe,qt.data)}}else{Fe?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,pe,V[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,fe,pe,V[_e]);for(let et=0;et<Ce.length;et++){let Bt=Ce[et];Fe?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,0,0,fe,pe,Bt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,de,fe,pe,Bt.image[_e])}}}w(E)&&E.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),le.__version=ee.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Ae(T,E,H,ce,ee,le){let re=r.convert(H.format,H.colorSpace),L=r.convert(H.type),F=b(H.internalFormat,re,L,H.normalized,H.colorSpace),ie=i.get(E),A=i.get(H);if(A.__renderTarget=E,!ie.__hasExternalTextures){let V=Math.max(1,E.width>>le),Z=Math.max(1,E.height>>le);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,F,V,Z,E.depth,0,re,L,null):t.texImage2D(ee,le,F,V,Z,0,re,L,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ie(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ee,A.__webglTexture,0,ot(E)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ee,A.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(T,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,T),E.depthBuffer){let ce=E.depthTexture,ee=ce&&ce.isDepthTexture?ce.type:null,le=g(E.stencilBuffer,ee),re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ie(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(E),le,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(E),le,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,le,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,T)}else{let ce=E.textures;for(let ee=0;ee<ce.length;ee++){let le=ce[ee],re=r.convert(le.format,le.colorSpace),L=r.convert(le.type),F=b(le.internalFormat,re,L,le.normalized,le.colorSpace);Ie(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(E),F,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(E),F,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,F,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ye(T,E,H){let ce=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(E.depthTexture);ee.__renderTarget=E;let le=ce?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||le.width!==E.width||le.height!==E.height)&&(le.width=E.width,le.height=E.height,E.depthTexture.needsUpdate=!0),ce?Le(E.depthTexture,0):Se(E.depthTexture,0);let re=ee.__webglTexture,L=ot(E),F=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,ie=E.depthTexture.format===$s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===ks)Ie(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,F,re,0,L):n.framebufferTexture2D(n.FRAMEBUFFER,ie,F,re,0);else if(E.depthTexture.format===$s)Ie(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,F,re,0,L):n.framebufferTexture2D(n.FRAMEBUFFER,ie,F,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(T){let E=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==T.depthTexture){let ce=T.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){let ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",ee)};ce.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=ce}if(T.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let ce=0;ce<6;ce++)Ye(E.__webglFramebuffer[ce],T,ce);else T.texture.mipmaps.length>0?Ye(E.__webglFramebuffer[0],T,0):Ye(E.__webglFramebuffer,T,0);else if(H){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=n.createRenderbuffer(),Xe(E.__webglDepthbuffer[ce],T,!1);else{let ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,le)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Xe(E.__webglDepthbuffer,T,!1);else{let ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(T,E,H){let ce=i.get(T);E!==void 0&&Ae(ce.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&rt(T)}function qe(T){let E=T.texture,H=i.get(T),ce=i.get(E);T.addEventListener("dispose",B),C(T);let ee=T.textures,le=T.isWebGLCubeRenderTarget===!0,re=ee.length>1;if(re||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=E.version,o.memory.textures++),le){H.__webglFramebuffer=[];for(let L=0;L<6;L++)if(E.mipmaps.length>0){H.__webglFramebuffer[L]=[];for(let F=0;F<E.mipmaps.length;F++)H.__webglFramebuffer[L][F]=n.createFramebuffer()}else H.__webglFramebuffer[L]=n.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let L=0;L<E.mipmaps.length;L++)H.__webglFramebuffer[L]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(re)for(let L=0,F=ee.length;L<F;L++){let ie=i.get(ee[L]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Ie(T)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let L=0;L<ee.length;L++){let F=ee[L];H.__webglColorRenderbuffer[L]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[L]);let ie=r.convert(F.format,F.colorSpace),A=r.convert(F.type),V=b(F.internalFormat,ie,A,F.normalized,F.colorSpace,T.isXRRenderTarget===!0),Z=ot(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,V,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+L,n.RENDERBUFFER,H.__webglColorRenderbuffer[L])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Xe(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),$e(n.TEXTURE_CUBE_MAP,E);for(let L=0;L<6;L++)if(E.mipmaps.length>0)for(let F=0;F<E.mipmaps.length;F++)Ae(H.__webglFramebuffer[L][F],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+L,F);else Ae(H.__webglFramebuffer[L],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);w(E)?M(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(re){for(let L=0,F=ee.length;L<F;L++){let ie=ee[L],A=i.get(ie),V=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(V=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,A.__webglTexture),$e(V,ie),Ae(H.__webglFramebuffer,T,ie,n.COLOR_ATTACHMENT0+L,V,0),w(ie)&&M(V)}t.unbindTexture()}else{let L=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(L=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,ce.__webglTexture),$e(L,E),E.mipmaps.length>0)for(let F=0;F<E.mipmaps.length;F++)Ae(H.__webglFramebuffer[F],T,E,n.COLOR_ATTACHMENT0,L,F);else Ae(H.__webglFramebuffer,T,E,n.COLOR_ATTACHMENT0,L,0);w(E)?M(L):E.mipmaps.length>0&&n.texParameteri(L,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&rt(T)}function q(T){let E=T.textures;for(let H=0,ce=E.length;H<ce;H++){let ee=E[H];if(w(ee)&&ee.mipmapsAutoUpdate===!0){let le=R(T),re=i.get(ee).__webglTexture;t.bindTexture(le,re),M(le),t.unbindTexture()}}}let Dt=[];function ft(T){if(T.samples>0){if(Ie(T)===!1){let E=T.textures,H=T.width,ce=T.height,ee=n.COLOR_BUFFER_BIT,le=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=i.get(T),L=E.length>1;if(L)for(let ie=0;ie<E.length;ie++)t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ie=0;ie<E.length;ie++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),L){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);let A=i.get(E[ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,A,0)}n.blitFramebuffer(0,0,H,ce,0,0,H,ce,ee,n.NEAREST),l===!0&&(Dt.length=0,Dt.push(n.COLOR_ATTACHMENT0+ie),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Dt.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),L)for(let ie=0;ie<E.length;ie++){t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);let A=i.get(E[ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,A,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let E=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ot(T){return Math.min(s.maxSamples,T.samples)}function Ie(T){let E=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function j(T){let E=o.render.frame;h.get(T)!==E&&(h.set(T,E),T.update())}function $(T,E){let H=T.colorSpace,ce=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==La&&H!==Js&&(Kt.getTransfer(H)===hn?(ce!==es||ee!==Ni)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",H)),E}function te(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ze,this.resetTextureUnits=oe,this.getTextureUnits=ye,this.setTextureUnits=Be,this.setTexture2D=Se,this.setTexture2DArray=be,this.setTexture3D=Oe,this.setTextureCube=Le,this.rebindTextures=ct,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Ie,this.dispose=K}function _1(n,e){function t(i,s=Js){let r,o=Kt.getTransfer(s);if(i===Ni)return n.UNSIGNED_BYTE;if(i===sh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rd)return n.BYTE;if(i===Ad)return n.SHORT;if(i===Xo)return n.UNSIGNED_SHORT;if(i===ih)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===Wi)return n.FLOAT;if(i===fs)return n.HALF_FLOAT;if(i===Id)return n.ALPHA;if(i===Ld)return n.RGB;if(i===es)return n.RGBA;if(i===ks)return n.DEPTH_COMPONENT;if(i===$s)return n.DEPTH_STENCIL;if(i===oh)return n.RED;if(i===ah)return n.RED_INTEGER;if(i===vr)return n.RG;if(i===lh)return n.RG_INTEGER;if(i===ch)return n.RGBA_INTEGER;if(i===cl||i===hl||i===ul||i===dl)if(o===hn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hh||i===uh||i===dh||i===fh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ph||i===mh||i===gh||i===xh||i===yh||i===fl||i===_h)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ph||i===mh)return o===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===xh)return r.COMPRESSED_R11_EAC;if(i===yh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fl)return r.COMPRESSED_RG11_EAC;if(i===_h)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vh||i===Mh||i===Eh||i===Sh||i===bh||i===Th||i===wh||i===Rh||i===Ah||i===Ch||i===Ph||i===Ih||i===Lh||i===Dh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Eh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Th)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ah)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ch)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ph)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ih)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nh||i===Uh||i===Fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Nh)return o===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oh||i===Hh||i===pl||i===Bh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Oh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M1=`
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

}`,tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new di({vertexShader:v1,fragmentShader:M1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nf=class extends Ms{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,y=null,_=typeof XRWebGLBinding<"u",p=new tf,m={},v=t.getContextAttributes(),w=null,M=null,R=[],b=[],g=new De,S=null,C=null,I=new en;I.viewport=new dn;let N=new en;N.viewport=new dn;let B=[I,N],U=new jc,D=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Se=R[ae];return Se===void 0&&(Se=new Do,R[ae]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(ae){let Se=R[ae];return Se===void 0&&(Se=new Do,R[ae]=Se),Se.getGripSpace()},this.getHand=function(ae){let Se=R[ae];return Se===void 0&&(Se=new Do,R[ae]=Se),Se.getHandSpace()};function Y(ae){let Se=b.indexOf(ae.inputSource);if(Se===-1)return;let be=R[Se];be!==void 0&&(be.update(ae.inputSource,ae.frame,c||o),be.dispatchEvent({type:ae.type,data:ae.inputSource}))}function ne(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",ne),s.removeEventListener("inputsourceschange",ue);for(let ae=0;ae<R.length;ae++){let Se=b[ae];Se!==null&&(b[ae]=null,R[ae].disconnect(Se))}D=null,K=null,p.reset();for(let ae in m)delete m[ae];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,M=null,Ze.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),C!==null){let ae=C.camera;ae.fov=C.fov,ae.zoom=C.zoom,ae.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,i.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,i.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",ne),s.addEventListener("inputsourceschange",ue),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Oe=null,Le=null;v.depth&&(Le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?$s:ks,Oe=v.stencil?Zr:ds);let je={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(je),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new ki(d.textureWidth,d.textureHeight,{format:es,type:Ni,depthTexture:new Gs(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ki(f.framebufferWidth,f.framebufferHeight,{format:es,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ze.setContext(s),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ue(ae){for(let Se=0;Se<ae.removed.length;Se++){let be=ae.removed[Se],Oe=b.indexOf(be);Oe>=0&&(b[Oe]=null,R[Oe].disconnect(be))}for(let Se=0;Se<ae.added.length;Se++){let be=ae.added[Se],Oe=b.indexOf(be);if(Oe===-1){for(let je=0;je<R.length;je++)if(je>=b.length){b.push(be),Oe=je;break}else if(b[je]===null){b[je]=be,Oe=je;break}if(Oe===-1)break}let Le=R[Oe];Le&&Le.connect(be)}}function se(ae,Se){Se===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Se.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let Se=ae.near,be=ae.far;p.texture!==null&&(p.depthNear>0&&(Se=p.depthNear),p.depthFar>0&&(be=p.depthFar)),U.near=N.near=I.near=Se,U.far=N.far=I.far=be,(D!==U.near||K!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,K=U.far),U.layers.mask=ae.layers.mask|6,I.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let Oe=ae.parent,Le=U.cameras;se(U,Oe);for(let je=0;je<Le.length;je++)se(Le[je],Oe);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),C===null&&ae.isPerspectiveCamera&&(C={camera:ae,fov:ae.fov,zoom:ae.zoom}),oe(ae,U,Oe)};function oe(ae,Se,be){be===null?ae.matrix.copy(Se.matrixWorld):(ae.matrix.copy(be.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Se.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Se.projectionMatrix),ae.projectionMatrixInverse.copy(Se.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Po*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ae){l=ae,d!==null&&(d.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(ae){return m[ae]};let ye=null;function Be(ae,Se){if(h=Se.getViewerPose(c||o),y=Se,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Oe=!1;be.length!==U.cameras.length&&(U.cameras.length=0,Oe=!0);for(let He=0;He<be.length;He++){let $e=be[He],Je=null;if(f!==null)Je=f.getViewport($e);else{let Me=u.getViewSubImage(d,$e);Je=Me.viewport,He===0&&(e.setRenderTargetTextures(M,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(M))}let he=B[He];he===void 0&&(he=new en,he.layers.enable(He),he.viewport=new dn,B[He]=he),he.matrix.fromArray($e.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray($e.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Je.x,Je.y,Je.width,Je.height),He===0&&(U.matrix.copy(he.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Oe===!0&&U.cameras.push(he)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let He=u.getDepthInformation(be[0]);He&&He.isValid&&He.texture&&p.init(He,s.renderState)}if(Le&&Le.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let He=0;He<be.length;He++){let $e=be[He].camera;if($e){let Je=m[$e];Je||(Je=new Wa,m[$e]=Je);let he=u.getCameraImage($e);Je.sourceTexture=he}}}}for(let be=0;be<R.length;be++){let Oe=b[be],Le=R[be];Oe!==null&&Le!==void 0&&Le.update(Oe,Se,c||o)}ye&&ye(ae,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),y=null}let Ze=new J0;Ze.setAnimationLoop(Be),this.setAnimationLoop=function(ae){ye=ae},this.dispose=function(){}}},E1=new Ct,om=new Nt;om.set(-1,0,0,0,1,0,0,0,1);function S1(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Vd(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),y(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Zn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Zn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),w=v.envMap,M=v.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(om),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function b1(n,e,t,i){let s={},r={};function o(v,w){let M=w.program;i.uniformBlockBinding(v,M,s[v.id])}function a(v,w){let M=s[v.id];M===void 0&&(y(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let R=w.program;i.updateUBOMapping(v,R);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let w=n.createBuffer(),M=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,g=M.length;b<g;b++){let S=M[b];if(Array.isArray(S))for(let C=0,I=S.length;C<I;C++)h(S[C],b,C,R);else h(S,b,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,w,M,R){if(d(v,w,M,R)===!0){let b=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let C=0;C<g.length;C++){let I=g[C],N=_(I,!0);u(I,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function u(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function d(v,w,M,R){let b=v.value,g=w+"_"+M;if(Array.isArray(b)){R[g]===void 0&&(R[g]=[]);let S=R[g],C=!1;for(let I=0;I<b.length;I++)f(b[I],S,I)===!0&&(C=!0);return C}return f(b,R,g)}function f(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let R=w[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function y(v){let w=v.uniforms,M=0,R=16;for(let g=0,S=w.length;g<S;g++){let C=Array.isArray(w[g])?w[g]:[w[g]];for(let I=0,N=C.length;I<N;I++){let B=C[I],U=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(w[g])||Array.isArray(B.value),K=M;for(let ne=0,ue=U.length;ne<ue;ne++){let se=U[ne],oe=_(se,D),ye=M%R,Be=ye%oe.boundary,Ze=ye+Be;M+=Be,Ze!==0&&R-Ze<oe.storage&&(M+=R-Ze),ne===0&&(K=M),M+=oe.storage}let Y=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Y((M-K)/Float32Array.BYTES_PER_ELEMENT),B.__offset=K}}let b=M%R;return b>0&&(M+=R-b),v.__size=M,v.__cache={},this}function _(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let w=v.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var T1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bs=null;function w1(){return bs===null&&(bs=new Uo(T1,16,16,vr,fs),bs.name="DFG_LUT",bs.minFilter=si,bs.magFilter=si,bs.wrapS=_s,bs.wrapT=_s,bs.generateMipmaps=!1,bs.needsUpdate=!0),bs}var Wh=class{constructor(e={}){let{canvas:t=x0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ni}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=o;let _=f,p=new Set([ch,lh,ah]),m=new Set([Ni,ds,Xo,Zr,sh,rh]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,b=null,g=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,B=null,U=null,D=null,K=null;this._outputColorSpace=sn;let Y=0,ne=0,ue=null,se=-1,oe=null,ye=new dn,Be=new dn,Ze=null,ae=new Re(0),Se=0,be=t.width,Oe=t.height,Le=1,je=null,pt=null,He=new dn(0,0,be,Oe),$e=new dn(0,0,be,Oe),Je=!1,he=new mr,Me=new Oc,Ue=!1,ke=!1,Ae=new Ct,Xe=new O,Ye=new dn,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function qe(){return ue===null?Le:1}let q=i;function Dt(x,P){return t.getContext(x,P)}let ft,ot,Ie,j,$,te,T,E,H,ce,ee,le,re,L,F,ie,A,V,Z,fe,pe,de,Fe;try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",_e,!1),q===null){let P="webgl2";if(q=Dt(P,x),q===null)throw Dt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(x){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),It("WebGLRenderer: "+x.message),x}function st(){ft=new Ov(q),ft.init(),pe=new _1(q,ft),ot=new wv(q,ft,e,pe),Ie=new x1(q,ft),ot.reversedDepthBuffer&&d&&Ie.buffers.depth.setReversed(!0),U=q.createFramebuffer(),D=q.createFramebuffer(),K=q.createFramebuffer(),j=new zv(q),$=new i1,te=new y1(q,ft,Ie,$,ot,pe,j),T=new Fv(I),E=new Gx(q),de=new bv(q,E),H=new Hv(q,E,j,de),ce=new Gv(q,H,E,de,j),V=new kv(q,ot,te),F=new Rv($),ee=new n1(I,T,ft,ot,de,F),le=new S1(I,$),re=new r1,L=new u1(ft),A=new Sv(I,T,Ie,ce,y,l),ie=new g1(I,ce,ot),Fe=new b1(q,j,ot,Ie),Z=new Tv(q,ft,j),fe=new Bv(q,ft,j),j.programs=ee.programs,I.capabilities=ot,I.extensions=ft,I.properties=$,I.renderLists=re,I.shadowMap=ie,I.state=Ie,I.info=j}_!==Ni&&(C=new Wv(_,t.width,t.height,a,s,r));let Te=new nf(I,q);this.xr=Te,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let x=ft.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ft.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(x){x!==void 0&&(Le=x,this.setSize(be,Oe,!1))},this.getSize=function(x){return x.set(be,Oe)},this.setSize=function(x,P,k=!0){if(Te.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}be=x,Oe=P,t.width=Math.floor(x*Le),t.height=Math.floor(P*Le),k===!0&&(t.style.width=x+"px",t.style.height=P+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(be*Le,Oe*Le).floor()},this.setDrawingBufferSize=function(x,P,k){be=x,Oe=P,Le=k,t.width=Math.floor(x*k),t.height=Math.floor(P*k),this.setViewport(0,0,x,P)},this.setEffects=function(x){if(_===Ni){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let P=0;P<x.length;P++)if(x[P].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ye)},this.getViewport=function(x){return x.copy(He)},this.setViewport=function(x,P,k,G){x.isVector4?He.set(x.x,x.y,x.z,x.w):He.set(x,P,k,G),Ie.viewport(ye.copy(He).multiplyScalar(qe()).round())},this.getScissor=function(x){return x.copy($e)},this.setScissor=function(x,P,k,G){x.isVector4?$e.set(x.x,x.y,x.z,x.w):$e.set(x,P,k,G),Ie.scissor(Be.copy($e).multiplyScalar(qe()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(x){Ie.setScissorTest(Je=x)},this.setOpaqueSort=function(x){je=x},this.setTransparentSort=function(x){pt=x},this.getClearColor=function(x){return x.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(x=!0,P=!0,k=!0){let G=0;if(x){let X=!1;if(ue!==null){let me=ue.texture.format;X=p.has(me)}if(X){let me=ue.texture.type,ge=m.has(me),Ne=A.getClearColor(),Ge=A.getClearAlpha(),tt=Ne.r,mt=Ne.g,Tt=Ne.b;ge?(v[0]=tt,v[1]=mt,v[2]=Tt,v[3]=Ge,q.clearBufferuiv(q.COLOR,0,v)):(w[0]=tt,w[1]=mt,w[2]=Tt,w[3]=Ge,q.clearBufferiv(q.COLOR,0,w))}else G|=q.COLOR_BUFFER_BIT}P&&(G|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(G|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&q.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),B=x},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),A.dispose(),re.dispose(),L.dispose(),te.dispose(),$.dispose(),T.dispose(),ce.dispose(),H.dispose(),de.dispose(),Fe.dispose(),ee.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",wn),Te.removeEventListener("sessionend",qn),ve.stop()};function We(x){x.preventDefault(),Ua("WebGLRenderer: Context Lost."),N=!0}function Ce(){Ua("WebGLRenderer: Context Restored."),N=!1;let x=j.autoReset,P=ie.enabled,k=ie.autoUpdate,G=ie.needsUpdate,X=ie.type;st(),j.autoReset=x,ie.enabled=P,ie.autoUpdate=k,ie.needsUpdate=G,ie.type=X}function _e(x){It("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function et(x){let P=x.target;P.removeEventListener("dispose",et),Bt(P)}function Bt(x){qt(x),$.remove(x)}function qt(x){let P=$.get(x).programs;P!==void 0&&(P.forEach(function(k){ee.releaseProgram(k)}),x.isShaderMaterial&&ee.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,k,G,X,me){P===null&&(P=rt);let ge=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ne=ze(x,P,k,G,X);Ie.setMaterial(G,ge);let Ge=k.index,tt=1;if(G.wireframe===!0){if(Ge=H.getWireframeAttribute(k),Ge===void 0)return;tt=2}let mt=k.drawRange,Tt=k.attributes.position,nt=mt.start*tt,Ot=(mt.start+mt.count)*tt;me!==null&&(nt=Math.max(nt,me.start*tt),Ot=Math.min(Ot,(me.start+me.count)*tt)),Ge!==null?(nt=Math.max(nt,0),Ot=Math.min(Ot,Ge.count)):Tt!=null&&(nt=Math.max(nt,0),Ot=Math.min(Ot,Tt.count));let ht=Ot-nt;if(ht<0||ht===1/0)return;de.setup(X,G,Ne,k,Ge);let yt,Et=Z;if(Ge!==null&&(yt=E.get(Ge),Et=fe,Et.setIndex(yt)),X.isMesh)G.wireframe===!0?(Ie.setLineWidth(G.wireframeLinewidth*qe()),Et.setMode(q.LINES)):Et.setMode(q.TRIANGLES);else if(X.isLine){let Yt=G.linewidth;Yt===void 0&&(Yt=1),Ie.setLineWidth(Yt*qe()),X.isLineSegments?Et.setMode(q.LINES):X.isLineLoop?Et.setMode(q.LINE_LOOP):Et.setMode(q.LINE_STRIP)}else X.isPoints?Et.setMode(q.POINTS):X.isSprite&&Et.setMode(q.TRIANGLES);if(X.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Et.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Yt=X._multiDrawStarts,at=X._multiDrawCounts,J=X._multiDrawCount,W=Ge?E.get(Ge).bytesPerElement:1,we=$.get(G).currentProgram.getUniforms();for(let Ee=0;Ee<J;Ee++)we.setValue(q,"_gl_DrawID",Ee),Et.render(Yt[Ee]/W,at[Ee])}else if(X.isInstancedMesh)Et.renderInstances(nt,ht,X.count);else if(k.isInstancedBufferGeometry){let Yt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,at=Math.min(k.instanceCount,Yt);Et.renderInstances(nt,ht,at)}else Et.render(nt,ht)};function cn(x,P,k,G){B!==null&&x.isNodeMaterial&&B.setObject(G,x),Ue===!0&&F.setState(x,k,!1),x.transparent===!0&&x.side===gn&&x.forceSinglePass===!1?(x.side=Zn,x.needsUpdate=!0,bn(x,P,G),x.side=_r,x.needsUpdate=!0,bn(x,P,G),x.side=gn):bn(x,P,G)}this.compile=function(x,P,k=null){k===null&&(k=x),B!==null&&B.renderStart(x,P,k),b=L.get(k),b.init(P),S.push(b),k.traverseVisible(function(X){X.isLight&&X.layers.test(P.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),x!==k&&x.traverseVisible(function(X){X.isLight&&X.layers.test(P.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),ke=this.localClippingEnabled,Ue=F.init(this.clippingPlanes,ke),Ue===!0&&F.setGlobalState(this.clippingPlanes,P),B!==null&&ie.render(b.state.shadowsArray,k,P);let G=new Set;return x.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let me=X.material;if(me)if(Array.isArray(me))for(let ge=0;ge<me.length;ge++){let Ne=me[ge];cn(Ne,k,P,X),G.add(Ne)}else cn(me,k,P,X),G.add(me)}),b=S.pop(),B!==null&&B.renderEnd(),G},this.compileAsync=function(x,P,k=null){let G=this.compile(x,P,k);return new Promise(X=>{function me(){if(G.forEach(function(ge){let Ge=$.get(ge).currentProgram;(Ge===void 0||Ge.isReady())&&G.delete(ge)}),G.size===0){X(x);return}setTimeout(me,10)}ft.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Gt=null;function Un(x){Gt&&Gt(x)}function wn(){ve.stop()}function qn(){ve.start()}let ve=new J0;ve.setAnimationLoop(Un),typeof self<"u"&&ve.setContext(self),this.setAnimationLoop=function(x){Gt=x,Te.setAnimationLoop(x),x===null?ve.stop():ve.start()},Te.addEventListener("sessionstart",wn),Te.addEventListener("sessionend",qn),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(x,P);let k=Te.enabled===!0&&Te.isPresenting===!0,G=C!==null&&(ue===null||k)&&C.begin(I,ue);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(P),P=Te.getCamera()),x.isScene===!0&&x.onBeforeRender(I,x,P,ue),b=L.get(x,S.length),b.init(P),b.state.textureUnits=te.getTextureUnits(),S.push(b),Ae.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Me.setFromArrayCamera(P):he.setFromProjectionMatrix(Ae,Ji,P.reversedDepth),ke=this.localClippingEnabled,Ue=F.init(this.clippingPlanes,ke),R=re.get(x,g.length),R.init(),g.push(R),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let ge=I.xr.getDepthSensingMesh();ge!==null&&Pe(ge,P,-1/0,I.sortObjects)}Pe(x,P,0,I.sortObjects),R.finish(),B!==null&&B.updateLights(b.state.lightsArray),I.sortObjects===!0&&R.sort(je,pt),ct=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,ct&&A.addToRenderList(R,x),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&F.beginShadows();let X=b.state.shadowsArray;if(ie.render(X,x,P),Ue===!0&&F.endShadows(),(G&&C.hasRenderPass())===!1){let ge=R.opaque,Ne=R.transmissive;if(b.setupLights(),P.isArrayCamera){let Ge=P.cameras;if(Ne.length>0)for(let tt=0,mt=Ge.length;tt<mt;tt++){let Tt=Ge[tt];xt(ge,Ne,x,Tt)}ct&&A.render(x);for(let tt=0,mt=Ge.length;tt<mt;tt++){let Tt=Ge[tt];Ke(R,x,Tt,Tt.viewport)}}else Ne.length>0&&xt(ge,Ne,x,P),ct&&A.render(x),Ke(R,x,P)}ue!==null&&ne===0&&(te.updateMultisampleRenderTarget(ue),te.updateRenderTargetMipmap(ue)),G&&C.end(I),x.isScene===!0&&x.onAfterRender(I,x,P),de.resetDefaultState(),se=-1,oe=null,S.pop(),S.length>0?(b=S[S.length-1],te.setTextureUnits(b.state.textureUnits),Ue===!0&&F.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,B!==null&&B.renderEnd()};function Pe(x,P,k,G){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)k=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)b.pushLight(x),x.castShadow&&b.pushShadow(x);else if(x.isSprite){let ge=P.isArrayCamera?Me:he;if(!x.frustumCulled||x.intersectsFrustum(ge)){G&&Ye.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ae);let Ne=ce.update(x),Ge=x.material;Ge.visible&&R.push(x,Ne,Ge,k,Ye.z,null,P)}}else if(x.isMesh||x.isLine||x.isPoints){let ge=P.isArrayCamera?Me:he;if(!x.frustumCulled||x.intersectsFrustum(ge)){let Ne=ce.update(x),Ge=x.material;if(G&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ye.copy(x.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ye.copy(Ne.boundingSphere.center)),Ye.applyMatrix4(x.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ge)){let tt=Ne.groups;for(let mt=0,Tt=tt.length;mt<Tt;mt++){let nt=tt[mt],Ot=Ge[nt.materialIndex];Ot&&Ot.visible&&R.push(x,Ne,Ot,k,Ye.z,nt,P)}}else Ge.visible&&R.push(x,Ne,Ge,k,Ye.z,null,P)}}}let me=x.children;for(let ge=0,Ne=me.length;ge<Ne;ge++)Pe(me[ge],P,k,G)}function Ke(x,P,k,G){let{opaque:X,transmissive:me,transparent:ge}=x;b.setupLightsView(k),Ue===!0&&F.setGlobalState(I.clippingPlanes,k),G&&Ie.viewport(ye.copy(G)),X.length>0&&_t(X,P,k),me.length>0&&_t(me,P,k),ge.length>0&&_t(ge,P,k),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function xt(x,P,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let nt=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new ki(1,1,{generateMipmaps:!0,type:nt?fs:Ni,minFilter:Zs,samples:Math.max(4,ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let me=b.state.transmissionRenderTarget[G.id],ge=G.viewport||ye;me.setSize(ge.z*I.transmissionResolutionScale,ge.w*I.transmissionResolutionScale);let Ne=I.getRenderTarget(),Ge=I.getActiveCubeFace(),tt=I.getActiveMipmapLevel();I.setRenderTarget(me),I.getClearColor(ae),Se=I.getClearAlpha(),Se<1&&I.setClearColor(16777215,.5),I.clear(),ct&&A.render(k);let mt=I.toneMapping;I.toneMapping=Ss;let Tt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),Ue===!0&&F.setGlobalState(I.clippingPlanes,G),_t(x,k,G),te.updateMultisampleRenderTarget(me),te.updateRenderTargetMipmap(me),ft.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Ot=0,ht=P.length;Ot<ht;Ot++){let yt=P[Ot],{object:Et,geometry:Yt,material:at,group:J}=yt;if(at.side===gn&&Et.layers.test(G.layers)){let W=at.side;at.side=Zn,at.needsUpdate=!0,Qe(Et,k,G,Yt,at,J),at.side=W,at.needsUpdate=!0,nt=!0}}nt===!0&&(te.updateMultisampleRenderTarget(me),te.updateRenderTargetMipmap(me))}I.setRenderTarget(Ne,Ge,tt),I.setClearColor(ae,Se),Tt!==void 0&&(G.viewport=Tt),I.toneMapping=mt}function _t(x,P,k){let G=P.isScene===!0?P.overrideMaterial:null;for(let X=0,me=x.length;X<me;X++){let ge=x[X],{object:Ne,geometry:Ge,group:tt}=ge,mt=ge.material;mt.allowOverride===!0&&G!==null&&(mt=G),Ne.layers.test(k.layers)&&Qe(Ne,P,k,Ge,mt,tt)}}function Qe(x,P,k,G,X,me){B!==null&&X.isNodeMaterial&&B.setObject(x,X),x.onBeforeRender(I,P,k,G,X,me),x.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),X.onBeforeRender(I,P,k,G,x,me),X.transparent===!0&&X.side===gn&&X.forceSinglePass===!1?(X.side=Zn,X.needsUpdate=!0,I.renderBufferDirect(k,P,G,X,x,me),X.side=_r,X.needsUpdate=!0,I.renderBufferDirect(k,P,G,X,x,me),X.side=gn):I.renderBufferDirect(k,P,G,X,x,me),x.onAfterRender(I,P,k,G,X,me)}function on(x){let P=0;for(let k of x)k.texture!==null&&P++;return P}function bn(x,P,k){P.isScene!==!0&&(P=rt);let G=$.get(x),X=b.state.lights,me=b.state.shadowsArray,ge=X.state.version,Ne=ee.getParameters(x,X.state,me,P,k,b.state.lightProbeGridArray),Ge=ee.getProgramCacheKey(Ne),tt=G.programs;G.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,G.fog=P.fog;let mt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;G.envMap=T.get(x.envMap||G.environment,mt),G.envMapRotation=G.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,tt===void 0&&(x.addEventListener("dispose",et),tt=new Map,G.programs=tt,G.programVariants=new Map);let Tt=tt.get(Ge);if(Tt!==void 0){if(G.currentProgram===Tt&&G.lightsStateVersion===ge)return Oi(x,Ne),Tt}else Ne.uniforms=ee.getUniforms(x),B!==null&&x.isNodeMaterial&&B.build(x,k,Ne),x.onBeforeCompile(Ne,I),Tt=ee.acquireProgram(Ne,Ge),tt.set(Ge,Tt),G.uniforms=Ne.uniforms;let nt=G.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(nt.clippingPlanes=F.uniform),Oi(x,Ne),G.needsLights=Mt(x),G.lightsStateVersion=ge,G.needsLights&&(nt.ambientLightColor.value=X.state.ambient,nt.lightProbe.value=X.state.probe,nt.sunLights.value=X.state.sun,nt.sunLightShadows.value=X.state.sunShadow,nt.directionalLights.value=X.state.directional,nt.directionalLightShadows.value=X.state.directionalShadow,nt.spotLights.value=X.state.spot,nt.spotLightShadows.value=X.state.spotShadow,nt.rectAreaLights.value=X.state.rectArea,nt.ltc_1.value=X.state.rectAreaLTC1,nt.ltc_2.value=X.state.rectAreaLTC2,nt.pointLights.value=X.state.point,nt.pointLightShadows.value=X.state.pointShadow,nt.hemisphereLights.value=X.state.hemi,nt.sunShadowMatrix.value=X.state.sunShadowMatrix,nt.sunShadowCascade.value=X.state.sunShadowCascade,nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,nt.spotLightMatrix.value=X.state.spotLightMatrix,nt.spotLightMap.value=X.state.spotLightMap,nt.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=on(b.state.lightProbeGridArray),G.currentProgram=Tt,G.uniformsList=null,Tt}function kn(x,P,k,G,X){let me=$.get(x),ge=me.currentProgram.id+","+G+","+X,Ne=me.programVariants.get(ge);return Ne===void 0?(Ne=bn(x,P,k),me.programVariants.set(ge,Ne)):(me.currentProgram=Ne,me.uniformsList=null,me.outputColorSpace=G,me.toneMapping=X),Ne}function Qn(x){if(x.uniformsList===null){let P=x.currentProgram.getUniforms();x.uniformsList=Zo.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function Oi(x,P){let k=$.get(x);k.outputColorSpace=P.outputColorSpace,k.batching=P.batching,k.batchingColor=P.batchingColor,k.instancing=P.instancing,k.instancingColor=P.instancingColor,k.instancingMorph=P.instancingMorph,k.skinning=P.skinning,k.morphTargets=P.morphTargets,k.morphNormals=P.morphNormals,k.morphColors=P.morphColors,k.morphTargetsCount=P.morphTargetsCount,k.numClippingPlanes=P.numClippingPlanes,k.numIntersection=P.numClipIntersection,k.vertexAlphas=P.vertexAlphas,k.vertexTangents=P.vertexTangents,k.toneMapping=P.toneMapping}function ze(x,P,k,G,X){P.isScene!==!0&&(P=rt),te.resetTextureUnits();let me=P.fog,ge=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?P.environment:null,Ne=ue===null?I.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Kt.workingColorSpace,Ge=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,tt=T.get(G.envMap||ge,Ge),mt=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Tt=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),nt=!!k.morphAttributes.position,Ot=!!k.morphAttributes.normal,ht=!!k.morphAttributes.color,yt=Ss;G.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(yt=I.toneMapping);let Et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Yt=Et!==void 0?Et.length:0,at=$.get(G),J=b.state.lights;if(Ue===!0&&(ke===!0||x!==oe)){let nn=x===oe&&G.id===se;F.setState(G,x,nn)}let W=!1,we=!1;G.version===at.__version?at.needsLights&&at.lightsStateVersion!==J.state.version||X.isBatchedMesh&&at.batching===!1||!X.isBatchedMesh&&at.batching===!0||X.isBatchedMesh&&at.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&at.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&at.instancing===!1||!X.isInstancedMesh&&at.instancing===!0||X.isSkinnedMesh&&at.skinning===!1||!X.isSkinnedMesh&&at.skinning===!0||X.isInstancedMesh&&at.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&at.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&at.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&at.instancingMorph===!1&&X.morphTexture!==null||at.envMap!==tt||G.fog===!0&&at.fog!==me||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==F.numPlanes||at.numIntersection!==F.numIntersection)||at.vertexAlphas!==mt||at.vertexTangents!==Tt||at.morphTargets!==nt||at.morphNormals!==Ot||at.morphColors!==ht||at.morphTargetsCount!==Yt||at.numLightProbeGrids!==on(b.state.lightProbeGridArray)?W=!0:(at.outputColorSpace!==Ne||at.toneMapping!==yt)&&(we=!0):(W=!0,at.__version=G.version);let Ee=at.currentProgram;(W===!0||we===!0)&&(Ee=we===!0?kn(G,P,X,Ne,yt):bn(G,P,X),B&&G.isNodeMaterial&&B.onUpdateProgram(G,Ee,at));let ut=!1,St=!1,At=!1,lt=Ee.getUniforms(),Qt=at.uniforms;if(Ie.useProgram(Ee.program)&&(ut=!0,St=!0,At=!0),G.id!==se&&(se=G.id,St=!0),ut||oe!==x){Ie.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),lt.setValue(q,"projectionMatrix",x.projectionMatrix),lt.setValue(q,"viewMatrix",x.matrixWorldInverse);let gt=lt.map.cameraPosition;gt!==void 0&&gt.setValue(q,Xe.setFromMatrixPosition(x.matrixWorld)),ot.logarithmicDepthBuffer&&lt.setValue(q,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&lt.setValue(q,"isOrthographic",x.isOrthographicCamera===!0),oe!==x&&(oe=x,St=!0,At=!0)}if(at.needsLights&&(J.state.sunShadowMap.length>0&&lt.setValue(q,"sunShadowMap",J.state.sunShadowMap,te),J.state.directionalShadowMap.length>0&&lt.setValue(q,"directionalShadowMap",J.state.directionalShadowMap,te),J.state.spotShadowMap.length>0&&lt.setValue(q,"spotShadowMap",J.state.spotShadowMap,te),J.state.pointShadowMap.length>0&&lt.setValue(q,"pointShadowMap",J.state.pointShadowMap,te)),X.isSkinnedMesh){lt.setOptional(q,X,"bindMatrix"),lt.setOptional(q,X,"bindMatrixInverse");let nn=X.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),lt.setValue(q,"boneTexture",nn.boneTexture,te))}X.isBatchedMesh&&(lt.setOptional(q,X,"batchingTexture"),lt.setValue(q,"batchingTexture",X._matricesTexture,te),lt.setOptional(q,X,"batchingIdTexture"),lt.setValue(q,"batchingIdTexture",X._indirectTexture,te),lt.setOptional(q,X,"batchingColorTexture"),X._colorsTexture!==null&&lt.setValue(q,"batchingColorTexture",X._colorsTexture,te));let mn=k.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&V.update(X,k,Ee),(St||at.receiveShadow!==X.receiveShadow)&&(at.receiveShadow=X.receiveShadow,lt.setValue(q,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&P.environment!==null&&(Qt.envMapIntensity.value=P.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=w1()),St){if(lt.setValue(q,"toneMappingExposure",I.toneMappingExposure),at.needsLights&&Q(Qt,At),me&&G.fog===!0&&le.refreshFogUniforms(Qt,me),le.refreshMaterialUniforms(Qt,G,Le,Oe,b.state.transmissionRenderTarget[x.id]),at.needsLights&&at.numLightProbeGrids>0){let nn=M,gt=0;for(let yn of b.state.lightProbeGridArray)yn.texture!==null&&(nn.textures[gt]=yn.texture,nn.min[gt]=yn.boundingBox.min,nn.max[gt]=yn.boundingBox.max,nn.resolution[gt]=yn.resolution,gt++);for(let yn in nn)nn[yn].length=gt;Qt.probesSH.value=nn.textures,Qt.probesMin.value=nn.min,Qt.probesMax.value=nn.max,Qt.probesResolution.value=nn.resolution}Zo.upload(q,Qn(at),Qt,te)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Zo.upload(q,Qn(at),Qt,te),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&lt.setValue(q,"center",X.center),lt.setValue(q,"modelViewMatrix",X.modelViewMatrix),lt.setValue(q,"normalMatrix",X.normalMatrix),lt.setValue(q,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let nn=G.uniformsGroups;for(let gt=0,yn=nn.length;gt<yn;gt++){let ei=nn[gt];Fe.update(ei,Ee),Fe.bind(ei,Ee)}}return Ee}function Q(x,P){x.ambientLightColor.needsUpdate=P,x.lightProbe.needsUpdate=P,x.sunLights.needsUpdate=P,x.sunLightShadows.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function Mt(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(x,P,k){let G=$.get(x);G.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),$.get(x.texture).__webglTexture=P,$.get(x.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:k,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,P){let k=$.get(x);k.__webglFramebuffer=P,k.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,k=0){ue=x,Y=P,ne=k;let G=null,X=!1,me=!1;if(x){let Ne=$.get(x);if(Ne.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(q.FRAMEBUFFER,Ne.__webglFramebuffer),ye.copy(x.viewport),Be.copy(x.scissor),Ze=x.scissorTest,Ie.viewport(ye),Ie.scissor(Be),Ie.setScissorTest(Ze),se=-1;return}else if(Ne.__webglFramebuffer===void 0)te.setupRenderTarget(x);else if(Ne.__hasExternalTextures)te.rebindTextures(x,$.get(x.texture).__webglTexture,$.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let mt=x.depthTexture;if(Ne.__boundDepthTexture!==mt){if(mt!==null&&$.has(mt)&&(x.width!==mt.image.width||x.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(x)}}let Ge=x.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(me=!0);let tt=$.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(tt[P])?G=tt[P][k]:G=tt[P],X=!0):x.samples>0&&te.useMultisampledRTT(x)===!1?G=$.get(x).__webglMultisampledFramebuffer:Array.isArray(tt)?G=tt[k]:G=tt,ye.copy(x.viewport),Be.copy(x.scissor),Ze=x.scissorTest}else ye.copy(He).multiplyScalar(Le).floor(),Be.copy($e).multiplyScalar(Le).floor(),Ze=Je;if(k!==0&&(G=U),Ie.bindFramebuffer(q.FRAMEBUFFER,G)&&Ie.drawBuffers(x,G),Ie.viewport(ye),Ie.scissor(Be),Ie.setScissorTest(Ze),X){let Ne=$.get(x.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+P,Ne.__webglTexture,k)}else if(me){let Ne=P;for(let Ge=0;Ge<x.textures.length;Ge++){let tt=$.get(x.textures[Ge]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ge,tt.__webglTexture,k,Ne)}}else if(x!==null&&k!==0){let Ne=$.get(x.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ne.__webglTexture,k)}se=-1};function z(x){let P=$.get(x);return(P.__readFormat!==x.format||P.__readType!==x.type)&&(P.__readFormat=x.format,P.__readType=x.type,P.__formatReadable=ot.textureFormatReadable(x.format),P.__typeReadable=ot.textureTypeReadable(x.type)),P}this.readRenderTargetPixels=function(x,P,k,G,X,me,ge,Ne=0){if(!(x&&x.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=$.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ge!==void 0&&(Ge=Ge[ge],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Ie.bindFramebuffer(q.FRAMEBUFFER,Ge);try{let tt=x.textures[Ne],mt=tt.format,Tt=tt.type;x.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ne);let nt=z(tt);if(nt.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-G&&k>=0&&k<=x.height-X&&q.readPixels(P,k,G,X,pe.convert(mt),pe.convert(Tt),me)}finally{let tt=ue!==null?$.get(ue).__webglFramebuffer:null;Ie.bindFramebuffer(q.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(x,P,k,G,X,me,ge,Ne=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=$.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ge!==void 0&&(Ge=Ge[ge],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(P>=0&&P<=x.width-G&&k>=0&&k<=x.height-X){Ie.bindFramebuffer(q.FRAMEBUFFER,Ge);let tt=x.textures[Ne],mt=tt.format,Tt=tt.type;x.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ne);let nt=z(tt);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ot),q.bufferData(q.PIXEL_PACK_BUFFER,me.byteLength,q.STREAM_READ),q.readPixels(P,k,G,X,pe.convert(mt),pe.convert(Tt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let ht=ue!==null?$.get(ue).__webglFramebuffer:null;Ie.bindFramebuffer(q.FRAMEBUFFER,ht);let yt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await _0(q,yt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ot),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,me),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ot),q.deleteSync(yt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,P=null,k=0){let G=Math.pow(2,-k),X=Math.floor(x.image.width*G),me=Math.floor(x.image.height*G),ge=P!==null?P.x:0,Ne=P!==null?P.y:0;te.setTexture2D(x,0),q.copyTexSubImage2D(q.TEXTURE_2D,k,0,0,ge,Ne,X,me),Ie.unbindTexture()},this.copyTextureToTexture=function(x,P,k=null,G=null,X=0,me=0){let ge,Ne,Ge,tt,mt,Tt,nt,Ot,ht,yt=x.isCompressedTexture?x.mipmaps[me]:x.image;if(k!==null)ge=k.max.x-k.min.x,Ne=k.max.y-k.min.y,Ge=k.isBox3?k.max.z-k.min.z:1,tt=k.min.x,mt=k.min.y,Tt=k.isBox3?k.min.z:0;else{let lt=Math.pow(2,-X);ge=Math.floor(yt.width*lt),Ne=Math.floor(yt.height*lt),x.isDataArrayTexture?Ge=yt.depth:x.isData3DTexture?Ge=Math.floor(yt.depth*lt):Ge=1,tt=0,mt=0,Tt=0}G!==null?(nt=G.x,Ot=G.y,ht=G.z):(nt=0,Ot=0,ht=0);let Et=pe.convert(P.format),Yt=pe.convert(P.type),at;P.isData3DTexture?(te.setTexture3D(P,0),at=q.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(te.setTexture2DArray(P,0),at=q.TEXTURE_2D_ARRAY):(te.setTexture2D(P,0),at=q.TEXTURE_2D),Ie.activeTexture(q.TEXTURE0),Ie.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,P.flipY),Ie.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),Ie.pixelStorei(q.UNPACK_ALIGNMENT,P.unpackAlignment);let J=Ie.getParameter(q.UNPACK_ROW_LENGTH),W=Ie.getParameter(q.UNPACK_IMAGE_HEIGHT),we=Ie.getParameter(q.UNPACK_SKIP_PIXELS),Ee=Ie.getParameter(q.UNPACK_SKIP_ROWS),ut=Ie.getParameter(q.UNPACK_SKIP_IMAGES);Ie.pixelStorei(q.UNPACK_ROW_LENGTH,yt.width),Ie.pixelStorei(q.UNPACK_IMAGE_HEIGHT,yt.height),Ie.pixelStorei(q.UNPACK_SKIP_PIXELS,tt),Ie.pixelStorei(q.UNPACK_SKIP_ROWS,mt),Ie.pixelStorei(q.UNPACK_SKIP_IMAGES,Tt);let St=x.isDataArrayTexture||x.isData3DTexture,At=P.isDataArrayTexture||P.isData3DTexture;if(x.isDepthTexture){let lt=$.get(x),Qt=$.get(P),mn=$.get(lt.__renderTarget),nn=$.get(Qt.__renderTarget);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,mn.__webglFramebuffer),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let gt=0;gt<Ge;gt++)St&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,$.get(x).__webglTexture,X,Tt+gt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,$.get(P).__webglTexture,me,ht+gt)),q.blitFramebuffer(tt,mt,tt+ge,mt+Ne,nt,Ot,nt+ge,Ot+Ne,q.DEPTH_BUFFER_BIT,q.NEAREST);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(X!==0||x.isRenderTargetTexture||$.has(x)){let lt=$.get(x),Qt=$.get(P);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,D),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,K);for(let mn=0;mn<Ge;mn++)St?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,lt.__webglTexture,X,Tt+mn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,lt.__webglTexture,X),At?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Qt.__webglTexture,me,ht+mn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Qt.__webglTexture,me),X!==0?q.blitFramebuffer(tt,mt,tt+ge,mt+Ne,nt,Ot,nt+ge,Ot+Ne,q.COLOR_BUFFER_BIT,q.NEAREST):At?q.copyTexSubImage3D(at,me,nt,Ot,ht+mn,tt,mt,ge,Ne):q.copyTexSubImage2D(at,me,nt,Ot,tt,mt,ge,Ne);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else At?x.isDataTexture||x.isData3DTexture?q.texSubImage3D(at,me,nt,Ot,ht,ge,Ne,Ge,Et,Yt,yt.data):P.isCompressedArrayTexture?q.compressedTexSubImage3D(at,me,nt,Ot,ht,ge,Ne,Ge,Et,yt.data):q.texSubImage3D(at,me,nt,Ot,ht,ge,Ne,Ge,Et,Yt,yt):x.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,me,nt,Ot,ge,Ne,Et,Yt,yt.data):x.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,me,nt,Ot,yt.width,yt.height,Et,yt.data):q.texSubImage2D(q.TEXTURE_2D,me,nt,Ot,ge,Ne,Et,Yt,yt);Ie.pixelStorei(q.UNPACK_ROW_LENGTH,J),Ie.pixelStorei(q.UNPACK_IMAGE_HEIGHT,W),Ie.pixelStorei(q.UNPACK_SKIP_PIXELS,we),Ie.pixelStorei(q.UNPACK_SKIP_ROWS,Ee),Ie.pixelStorei(q.UNPACK_SKIP_IMAGES,ut),me===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&q.generateMipmap(at),Ie.unbindTexture()},this.initRenderTarget=function(x){$.get(x).__webglFramebuffer===void 0&&te.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?te.setTextureCube(x,0):x.isData3DTexture?te.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?te.setTexture2DArray(x,0):te.setTexture2D(x,0),Ie.unbindTexture()},this.resetState=function(){Y=0,ne=0,ue=null,Ie.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Kt._getUnpackColorSpace()}};var Yh=class{};var vl=new O;function ts(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;vl.copy(e),vl[i]=0,vl.normalize();let c=.5*o/(o+a),h=1-vl.angleTo(n)/l;return Math.sign(vl[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Mn=class n extends Jt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,h=new O(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,y=u.length/6,_=new O,p=.5/o;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/y)){case 0:_.set(1,0,0),f[v+0]=ts(_,c,"z","y",r,i),f[v+1]=1-ts(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[v+0]=1-ts(_,c,"z","y",r,i),f[v+1]=1-ts(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[v+0]=1-ts(_,c,"x","z",r,e),f[v+1]=ts(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[v+0]=1-ts(_,c,"x","z",r,e),f[v+1]=1-ts(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[v+0]=1-ts(_,c,"x","y",r,e),f[v+1]=1-ts(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[v+0]=ts(_,c,"x","y",r,e),f[v+1]=1-ts(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function lm(n,e,t={}){let{t:i=0,eye:s=1,mouth:r=1,gx:o=0,gy:a=0,bg:l="#04070c",glow:c=!0,ink:h="#8df5ff",mouthInk:u=h,halo:d="#12d6ff"}=t;if(n.save(),n.setTransform(n.canvas.width/1024,0,0,n.canvas.height/650,0,0),n.fillStyle=l,n.fillRect(0,0,1024,650),n.lineCap=n.lineJoin="round",n.fillStyle=n.strokeStyle=h,c&&(n.shadowColor=d,n.shadowBlur=34*n.canvas.width/1024),e.eyes==="battery")C1(n,i,s);else if(e.eyes!=="none")for(let f of[-1,1])n.save(),n.translate(512+f*200+o,268+a),n.scale(1.18,1.18*Math.max(.04,s)),R1(n,e.eyes,f,i),n.restore();n.save(),n.translate(512+o*.7,452+a*.6),n.scale(1.3*(.6+.4*r),1.3*Math.max(.04,r)),n.fillStyle=n.strokeStyle=u,A1(n,e.mouth,i),n.restore(),n.restore()}function cm(n,e){n.beginPath(),e.forEach(([t,i],s)=>s?n.lineTo(t,i):n.moveTo(t,i)),n.stroke()}function Jr(n,e,t,i,s){n.beginPath(),n.ellipse(e,t,i,s,0,0,Math.PI*2),n.fill()}function R1(n,e,t,i){switch(n.lineWidth=30,e==="wink"&&(e=t<0?"round":"chev"),e){case"round":Jr(n,0,0,82,92),am(n,.9);break;case"big":Jr(n,0,0,92,98),am(n,1);break;case"arc":n.beginPath(),n.arc(0,34,72,Math.PI*1.08,Math.PI*1.92),n.stroke();break;case"closed":n.beginPath(),n.arc(0,-28,70,Math.PI*.12,Math.PI*.88),n.stroke();break;case"chev":cm(n,[[-52*-t,-48],[48*-t,0],[-52*-t,48]].map(([s,r])=>[s*1,r]));break;case"angry":case"focus":{let s=e==="angry";n.scale(t,1),n.beginPath(),n.moveTo(-92,s?8:6),n.lineTo(94,s?-78:-42),n.bezierCurveTo(108,s?30:34,60,s?84:58,0,s?80:54),n.bezierCurveTo(-50,s?78:52,-84,50,-92,s?8:6),n.fill();break}case"heart":{let s=1.05+.1*Math.sin(i*Math.PI*3);n.scale(s,s),n.fillStyle="#ff5a5f",n.shadowColor="#ff3040",n.beginPath(),n.moveTo(0,88),n.bezierCurveTo(-150,-10,-92,-128,0,-48),n.bezierCurveTo(92,-128,150,-10,0,88),n.fill(),n.shadowBlur=0,n.fillStyle="rgba(255,255,255,.35)",Jr(n,-46,-40,20,14);break}}}function am(n,e){n.save(),n.shadowBlur=0,n.fillStyle="rgba(255,255,255,.75)",Jr(n,26*e,-38*e,20*e,24*e),n.restore()}function A1(n,e,t){switch(n.lineWidth=20,e){case"open":case"laugh":{let i=e==="laugh"?1.15+.22*Math.sin(t*Math.PI*8):1;n.beginPath(),n.moveTo(-62,-32),n.quadraticCurveTo(0,-22,62,-32),n.bezierCurveTo(66,24*i,36,60*i,0,60*i),n.bezierCurveTo(-36,60*i,-66,24*i,-62,-32),n.fill();break}case"smile":n.beginPath(),n.arc(0,-42,56,Math.PI*.15,Math.PI*.85),n.stroke();break;case"frown":n.beginPath(),n.arc(0,46,54,Math.PI*1.17,Math.PI*1.83),n.stroke();break;case"o":Jr(n,0,0,24,30);break;case"gasp":Jr(n,0,6,38,50+4*Math.sin(t*Math.PI*3));break;case"flat":cm(n,[[-36,0],[36,0]]);break;case"hmm":n.beginPath(),n.moveTo(-48,20),n.bezierCurveTo(-20,-26,24,-14,50,4),n.stroke();break;case"sleep":Jr(n,0,0,24+5*Math.sin(t*Math.PI/2),12+8*(1+Math.sin(t*Math.PI/2)));break}}function C1(n,e,t){n.save(),n.translate(512,315),n.scale(1,Math.max(.04,t));let i=470,s=230;n.lineWidth=18,n.strokeStyle="#eafcff",n.beginPath(),n.roundRect(-i/2,-s/2,i,s,46),n.stroke(),n.fillStyle="#eafcff",n.beginPath(),n.roundRect(i/2+16,-44,28,88,14),n.fill();let r=Math.floor(e%4/.8);n.shadowColor="#4dff3a";for(let o=0;o<4;o++)n.globalAlpha=o<r?1:o===r?.35+.35*Math.sin(e*8):.13,n.fillStyle="#6bea3b",n.beginPath(),n.roundRect(-i/2+26+o*106,-s/2+26,98,s-52,18),n.fill();n.globalAlpha=1,n.fillStyle="#fff",n.shadowColor="rgba(0,60,0,.6)",n.beginPath(),[[16,-84],[-50,14],[-6,14],[-18,84],[52,-20],[6,-20]].forEach(([o,a],l)=>l?n.lineTo(o,a):n.moveTo(o,a)),n.closePath(),n.fill(),n.restore()}var P1=Math.PI*2,Zh=()=>({y:0,x:0,rx:0,ry:0,rz:0,sq:0,t:[0,0,0],tp:[0,0,0],h:[0,0,0],hp:[0,0,0],lh:[-.56,.06,.1],rh:[.56,.06,.1],lhs:"t",rhs:"t",le:[-1,0,-.5],re:[1,0,-.5],lf:[-.23,.12,.07],rf:[.23,.12,.07],lfr:[0,-.2,0],rfr:[0,.2,0],lk:[-.2,.3,1],rk:[.2,.3,1],point:0}),Wn=n=>e=>{let t=(e%4+4)%4,i=(o,a=0)=>Math.sin(P1*(o*t/4+a)),s=o=>{let a=o*t/4%1;return 4*a*(1-a)},r=(o,a)=>{let l=Math.min(1,Math.max(0,(t-o)/(a-o)));return l*l*(3-2*l)};return Object.assign(Zh(),n({t,S:i,hop:s,ease:r}))},Ko=[{id:"happy",name:"Happy",face:{eyes:"arc",mouth:"open"},fx:["sparkL"],pose:Wn(({S:n})=>({sq:.025*n(4),h:[.02*n(4),0,.09*n(2)],t:[0,0,.04*n(2)],hp:[0,.015*n(4,-.1),0],lh:[-.58-.04*n(2),.09+.05*n(4),.1],rh:[.58-.04*n(2),.09+.05*n(4),.1]}))},{id:"excited",name:"Excited",face:{eyes:"chev",mouth:"laugh"},fx:["sparkR","waves"],pose:Wn(({S:n,hop:e})=>{let t=e(5),i=Math.min(1,t*1.6);return{y:.5*t,sq:.1*t-.1*Math.max(0,1-t*4),rz:.06*n(2.5*2/5*1),h:[-.06,0,-.1+.06*n(5)],t:[-.05,0,.03*n(5)],lh:[-.76,.66+.1*n(10),.46],rh:[.76,.66+.1*n(10,.5),.46],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12-.05*i,.1+.16*i],rf:[.28,.12+.05*i,.05-.1*i],lfr:[-.75*i,-.2,0],rfr:[.5*i,.25,0]}})},{id:"laughing",name:"Laughing",face:{eyes:"chev",mouth:"laugh"},fx:["sparkL","sparkR"],pose:Wn(({S:n})=>({tp:[0,-.15+.02*n(12),-.05],t:[-.16+.05*n(12),0,.05*n(2)],rz:.05*n(2),sq:.02*n(12,.25),h:[-.16+.07*n(12,.1),0,.22+.06*n(2)],hp:[0,.02*n(12),0],lh:[-.5,-.02,.28],rh:[.1,.22+.03*n(12),.5],re:[1,-.2,.2],lf:[-.3,.2,.52],rf:[.32,.2+.04*Math.max(0,n(6)),.52],lfr:[-1.25,-.25,0],rfr:[-1.25,.25,0]}))},{id:"winking",name:"Winking",face:{eyes:"wink",mouth:"smile"},fx:["sparkPoint"],pose:Wn(({S:n})=>({sq:.015*n(4),t:[0,.1,-.04],h:[.02,.08,-.1+.05*n(2)],rh:[.8,.42+.03*n(4),.45],re:[.6,-1,0],point:1,lh:[-.56,.08,.08]}))},{id:"cool",name:"Cool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:["star"],pose:Wn(({S:n})=>({sq:.012*n(2),t:[-.06,0,.02*n(2)],h:[-.04+.05*n(4),.1*n(1),.06],lh:[.2,.3,.46],rh:[-.22,.36,.56],le:[-1,-1.1,.6],re:[1,-1.1,.7],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*n(4),.3,0]}))},{id:"thinking",name:"Thinking",face:{eyes:"round",mouth:"hmm",look:[26,-34]},fx:["question"],pose:Wn(({S:n})=>({sq:.012*n(2),t:[.03,0,.03],h:[0,.1+.06*n(1),.16+.04*n(1,.2)],rh:[.12+.02*n(4),-.62,.6],rhs:"h",re:[.9,-.9,.2],lh:[.12,.22,.5],le:[-1,-.4,.3],rfr:[-.15-.15*n(4),.25,0]}))},{id:"curious",name:"Curious",face:{eyes:"round",mouth:"o",look:[10,-8]},fx:["sparkR"],pose:Wn(({S:n})=>({tp:[0,-.04,-.28],t:[.62,0,.03*n(2)],h:[-.02+.03*n(2),.14*n(1),.17*n(1,.12)],hp:[0,-.02+.015*n(4),.02],lh:[-.24,.15,.55],rh:[.24,.15,.55],lhs:"r",rhs:"r",le:[-1,0,0],re:[1,0,0],lf:[-.4,.12,-.15],rf:[.4,.12,-.15],lfr:[0,-.5,0],rfr:[0,.5,0]}))},{id:"surprised",name:"Surprised",face:{eyes:"big",mouth:"gasp"},fx:["exclaim"],pose:Wn(({S:n,hop:e})=>{let t=e(2)**3;return{y:.1*t,sq:.04*t,t:[-.08,0,0],h:[-.05,0,.02*n(16)],hp:[0,.03,0],lh:[-.47,-.52+.01*n(16),.72],rh:[.47,-.52+.01*n(16),.72],lhs:"h",rhs:"h",le:[-1,-.7,.3],re:[1,-.7,.3]}})},{id:"angry",name:"Angry",face:{eyes:"angry",mouth:"frown"},fx:["cloud"],pose:Wn(({S:n})=>{let e=Math.max(0,n(4))**2;return{sq:-.02+.01*n(16),x:.008*n(24),t:[.1,0,.02*n(24)],h:[.12,.02*n(24),-.05*n(2)],hp:[0,-.04,.02],lh:[-.62,0+.04*n(4),.16],rh:[.62,0-.04*n(4),.16],le:[-1,.5,-.5],re:[1,.5,-.5],lf:[-.28,.12,.09],rf:[.28,.12+.16*e,.1],rfr:[-.3*e,.2,0]}})},{id:"sad",name:"Sad",face:{eyes:"closed",mouth:"frown"},fx:["tear"],pose:Wn(({S:n})=>({tp:[0,-.16,-.12],t:[.16,0,0],sq:.012*n(2),h:[.2+.03*n(2),.04*n(1),.02],hp:[0,-.03,.02],lh:[-.12,.36,.56],rh:[.13,.33,.6],lhs:"r",rhs:"r",le:[-1,.2,.2],re:[1,.2,.2],lf:[-.17,.12,.42],rf:[.17,.12,.42],lfr:[0,-.1,0],rfr:[0,.1,0],lk:[0,1,.8],rk:[0,1,.8]}))},{id:"sleepy",name:"Sleepy",face:{eyes:"closed",mouth:"sleep"},fx:["zzz"],pose:Wn(({S:n})=>({x:-.02,tp:[.62,.07+.012*n(1),-.1],t:[.25,0,1.28],sq:.018*n(1),h:[.02,0,.14+.02*n(1)],hp:[-.46,-.33+.02*n(1,-.1),.15],lh:[-.12,.14,.86],rh:[.8,.3,.36],lhs:"r",rhs:"r",le:[1,.2,.6],re:[0,.6,1],lf:[1.06,.16,.22],rf:[1.1,.16,-.16],lfr:[.5,1.3,0],rfr:[.5,1.5,0],lk:[0,0,1],rk:[0,1,0]}))},{id:"love",name:"In Love",face:{eyes:"heart",mouth:"smile"},fx:["hearts"],pose:Wn(({S:n})=>({sq:.02*n(4),rz:.04*n(2),t:[0,0,.05*n(2)],h:[.03,.05*n(1),.12*n(2,.05)],lh:[-.38,-.56,.72],rh:[.38,-.56,.72],lhs:"h",rhs:"h",le:[-1,-.8,.2],re:[1,-.8,.2],rf:[.22,.12+.05*Math.max(0,n(2)),.05]}))},{id:"celebrating",name:"Celebrating",face:{eyes:"arc",mouth:"open"},props:["hat"],fx:["confetti"],pose:Wn(({S:n,hop:e})=>{let t=e(4),i=n(2),s=Math.max(0,i),r=Math.max(0,-i);return{y:.26*t,sq:.06*t-.07*Math.max(0,1-t*4),rz:.1*i,ry:.25*n(1),t:[-.03,0,.06*i],h:[-.03,0,-.13*i],lh:[-.76,.56+.16*n(4),.44],rh:[.76,.56+.16*n(4,.5),.44],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12+.1*s,.07+.26*s],rf:[.25,.12+.1*r,.07+.26*r],lfr:[-.8*s,-.2,0],rfr:[-.8*r,.2,0]}})},{id:"working",name:"Coding",face:{eyes:"focus",mouth:"flat",look:[0,26]},props:["laptop"],fx:[],pose:Wn(({S:n})=>({ry:-.5,tp:[0,-.15,-.16],t:[.14,0,0],sq:.008*n(2),h:[.08+.02*n(8),.18+.09*n(1),.03*n(2)],lh:[-.22,.2+.035*n(16),.66],rh:[.22,.2+.035*n(16,.5),.66],lhs:"r",rhs:"r",le:[-1,.2,0],re:[1,.2,0],lf:[-.42,.14,.3],rf:[.42,.14,.3],lfr:[-.3,-.6,0],rfr:[-.3,.6,0]}))},{id:"charging",name:"Charging",face:{eyes:"battery",mouth:"none"},props:["cable"],fx:["sparkR"],pose:Wn(({S:n})=>({sq:.022*n(2),h:[.02*n(2),.04*n(1),.03*n(2,.1)],hp:[0,.015*n(2),0],lh:[-.56,.07+.02*n(2),.08],rh:[.56,.07+.02*n(2),.08]}))}],$h=[{id:"wave",face:{eyes:"round",mouth:"smile"},fx:["sparkL"],pose:Wn(({S:n,hop:e})=>({y:.05*e(4),sq:.03*n(4),rz:.04,t:[0,0,.1+.03*n(2)],h:[0,-.04,.1+.04*n(2)],rh:[.84+.2*n(6),.8-.1*n(6),.42],re:[1,-1.2,0],lh:[-.6,.1+.03*n(4),.12]}))},{id:"juggle",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:Wn(({S:n})=>({sq:.025*n(8),t:[-.03,0,.04*n(4)],h:[-.05+.03*n(8),.07*n(2),.08*n(4)],lh:[-.66,.2+.1*n(8),.44],rh:[.66,.2+.1*n(8,.5),.44],le:[-1,-.6,-.3],re:[1,-.6,-.3],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*n(8),.3,0]}))},{id:"leap",face:{eyes:"arc",mouth:"laugh"},fx:[],pose:Wn(({S:n})=>({sq:.05,h:[-.06,0,.04*n(4)],lh:[-.8,.62,.4],rh:[.8,.62,.4],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.28,.2,.28],rf:[.28,.14,-.12],lfr:[-.6,-.2,0],rfr:[.6,.2,0]}))},{id:"toss",face:{eyes:"round",mouth:"open"},fx:[],pose:n=>{let e=Math.min(1,n/.22),t=Math.min(1,Math.max(0,(n-.2)/.22)),i=t*t*(3-2*t);return Object.assign(Zh(),{y:.1*Math.sin(Math.PI*t),sq:-.06*e*(1-t)+.05*t,ry:.2,t:[-.08*e+.2*i,.25*i-.1*e,.04],h:[.02,.1,.04],rh:[.7-.05*e+.15*i,.75*e-.3*i,.3+.35*i],re:[1,-1,0],lh:[-.62,.1+.2*i,.1]})}},{id:"present",face:{eyes:"round",mouth:"smile"},fx:["sparkR"],pose:Wn(({S:n})=>({ry:.28,sq:.02*n(4),t:[0,.15,-.06],h:[-.04,.12,-.05+.04*n(2)],rh:[.84+.04*n(4),.46+.1*n(4),.4],re:[.8,-1,0],point:1,lh:[-.6,.14+.04*n(4),.14]}))}],hm=Wn(({S:n})=>({tp:[0,-.12+.02*n(4),0],ry:.3,t:[.04,.1,-.08+.05*n(2)],sq:.015*n(4),h:[0,.1,.06-.05*n(2)],lh:[-.84,.36+.14*n(2),.12],rh:[.84,.36-.14*n(2),.3],le:[-1,-.6,0],re:[1,-.6,0],lf:[-.42,.12,0],rf:[.42,.12,.06],lfr:[0,-.5,0],rfr:[0,.5,0],lk:[-.7,.3,.8],rk:[.7,.3,.8]}));$h.push({id:"surf",face:{eyes:"round",mouth:"open"},fx:[],pose:hm},{id:"surfcool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:hm});$h.push({...Ko.find(n=>n.id==="celebrating"),id:"win",props:[],fx:["sparkL","sparkR"]});var sf={happy:["#1e7ccb","#5ae1ff",1],excited:["#7b3fe4","#d9a6ff",5],laughing:["#0d8a7b","#8dffd8",3],winking:["#9a3bb5","#ffb0f2",1.5],cool:["#34507a","#7fd4ff",.7],thinking:["#6a43b5","#b9a5ff",.6],curious:["#4c5fd6","#a9c4ff",1.2],surprised:["#c4412f","#ffc2a0",6],angry:["#b3161f","#ff7a5c",4],sad:["#3f6180","#9cc3dd",.25],sleepy:["#2a3590","#8c93ff",.2],love:["#b0305f","#ffa6cd",1.2],celebrating:["#ad2fb3","#ffc4f4",5],working:["#14634f","#5dffc0",.8],charging:["#2a8a35","#b6ff8a",2]};var I1={happy:["#d96c00","#ffd65c"],excited:["#e0312b","#ffb13d"],laughing:["#c9940a","#ffe98a"],winking:["#c93a4a","#ffb487"],cool:["#70412a","#ffb35c"],thinking:["#8f3d4f","#ffb48f"],curious:["#b8641a","#ffd48a"],surprised:["#d1263b","#ffc27a"],angry:["#a80f12","#ff6a3c"],sad:["#75564a","#dcae8c"],sleepy:["#57264a","#e08a6a"],love:["#bf2350","#ffa3a0"],celebrating:["#c22a78","#ffc46b"],working:["#6b3a12","#ffb03a"],charging:["#55851f","#e2ff8a"]},Kn={blue:{brand:"#00b6d6",skin:"#00b6d6",sheen:1,coat:.22,film:!0,sole:"#0a86b4",dark:"#141c2e",glow:"#0b3550",glowE:"#3fe3ff",shine:"#bff4ff",shineE:"#8fe9ff",frame:"#232c44",frame2:"#4a5878",screen:"#05222e",screenE:"#19b9e6",slate:"#5a6886",gold:"#ffab00",goldE:"#ff9500",hatA:"#1177c9",hatB:"#59c8ff",ink:"#8df5ff",mouth:"#8df5ff",halo:"#12d6ff",bounce:"#1d8fc4",rim:"#9feaff",shade:["#04062e","#040526"],rays:sf},orange:{brand:"#FF8303",skin:"#e87300",sheen:.2,coat:.1,film:!1,sole:"#a84a00",dark:"#26242a",glow:"#4a2006",glowE:"#ffa02e",shine:"#ffe9b0",shineE:"#ffc04d",frame:"#3a2f2a",frame2:"#6b5648",screen:"#2e1505",screenE:"#f08a19",slate:"#5c5a62",gold:"#ffb515",goldE:"#ff9500",hatA:"#e8391c",hatB:"#ff9a3c",ink:"#ffe68f",mouth:"#ffb84a",halo:"#ff9412",bounce:"#FF8303",rim:"#ffd9a0",shade:["#380306","#2a0206"],rays:Object.fromEntries(Object.entries(sf).map(([n,e])=>[n,[...I1[n],e[2]]]))}};var ii=(n=0,e=0,t=0)=>new O(n,e,t),Jh=n=>new O(n[0],n[1],n[2]),jh=(n,e,t)=>n+(e-n)*t,N1=(n,e,t)=>n.map((i,s)=>jh(i,e[s],t)),rf=n=>1+2.2*(n-1)**3+1.2*(n-1)**2,U1=(n,e,t)=>new Ht().setFromEuler(new ui(n,e,t)),Kr=2.6,Xi={a:.98,b:.71,c:.76},jr={x:.755,y:.49,cy:-.02,n:3.2};function Ml(n,e,t,i,s=72){let r=new _n(1,s,Math.round(s*.7)),o=r.attributes.position,a=r.attributes.normal,l=ii();for(let c=0;c<o.count;c++){let h=o.getX(c),u=o.getY(c),d=o.getZ(c),f=(Math.abs(h/n)**i+Math.abs(u/e)**i+Math.abs(d/t)**i)**(-1/i);o.setXYZ(c,h*f,u*f,d*f);let y=(_,p)=>Math.sign(_)*Math.abs(_*f/p)**(i-1)/p;l.set(y(h,n),y(u,e),y(d,t)).normalize(),a.setXYZ(c,l.x,l.y,l.z)}return r}var Qo=(n,e)=>Xi.c*Math.max(0,1-Math.abs(n/Xi.a)**Kr-Math.abs(e/Xi.b)**Kr)**(1/Kr);function fm(n,e=1){let t=Math.cos(n),i=Math.sin(n),s=2/jr.n;return[Math.sign(t)*Math.abs(t)**s*jr.x*e,Math.sign(i)*Math.abs(i)**s*jr.y*e]}function F1(){let t=[],i=[],s=[],r=[],o=ii();for(let l=0;l<=24;l++)for(let c=0;c<=128;c++){let[h,u]=fm(c/128*Math.PI*2,l/24),d=u+jr.cy,f=Qo(h,d);t.push(h,d,f+.012),i.push(h/(2*jr.x)+.5,u/(2*jr.y)+.5);let y=(_,p)=>Math.sign(_)*Math.abs(_/p)**(Kr-1)/p;if(o.set(y(h,Xi.a),y(d,Xi.b),y(f,Xi.c)).normalize(),s.push(o.x,o.y,o.z),l<24&&c<128){let _=l*129+c,p=_+128+1;r.push(_,p,_+1,p,p+1,_+1)}}let a=new Vt;return a.setAttribute("position",new Pt(t,3)),a.setAttribute("normal",new Pt(s,3)),a.setAttribute("uv",new Pt(i,2)),a.setIndex(r),a}function ea(n,e=48){return new ji(n.map(([t,i])=>new De(t,i)),e)}function Kh(n,e,t=!1,i=64){return new Ii(new Hn(n.map(s=>ii(...s)),t,"centripetal"),i,e,12,t)}function dm(n,e){let t=new Ve;return n.forEach((i,s)=>{let r=new xe(new _n(e,16,12));if(r.position.set(...i),t.add(r),!s)return;let o=ii(...n[s-1]),a=ii(...i),l=new xe(new rn(e,e,o.distanceTo(a),16));l.position.copy(o).lerp(a,.5),l.quaternion.setFromUnitVectors(ii(0,1,0),a.clone().sub(o).normalize()),t.add(l)}),t}var jo=(n,e)=>(n.traverse(t=>{t.isMesh&&(t.material=e,t.castShadow=!0)}),n),Qh=class{constructor(e,t,i,s,r,o=7){this.L=s,this.n=o,this.bones=[];for(let _=0;_<o;_++){let p=new No;p.name=`${e}_${_}`,p.position.y=-s*_/(o-1),t.add(p),this.bones.push(p)}let a=[],l=26,c=r(0),h=r(1);for(let _=0;_<=8;_++){let p=_/8*Math.PI/2;a.push([Math.max(1e-4,c*Math.sin(p)),c*Math.cos(p)])}for(let _=1;_<=l;_++)a.push([r(_/l),-s*_/l]);for(let _=1;_<=8;_++){let p=_/8*Math.PI/2;a.push([Math.max(1e-4,h*Math.cos(p)),-s-h*Math.sin(p)])}let u=ea(a.reverse(),28),d=u.attributes.position,f=[],y=[];for(let _=0;_<d.count;_++){let p=Math.min(o-1.0001,Math.max(0,-d.getY(_)/s*(o-1))),m=Math.floor(p),v=p-m,w=v*v*(3-2*v);f.push(m,m+1,0,0),y.push(1-w,w,0,0)}u.setAttribute("skinIndex",new Or(f,4)),u.setAttribute("skinWeight",new Pt(y,4)),this.mesh=new za(u,i),this.mesh.name=e,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),t.updateMatrixWorld(!0),this.mesh.bind(new ka(this.bones))}pose(e,t,i){let s=t.clone().sub(e),r=s.length(),o=s.clone().normalize(),a=i.clone().addScaledVector(o,-i.dot(o));a.lengthSq()<1e-6&&a.set(0,0,1),a.normalize();let l=Math.sqrt(Math.max(0,(this.L/2)**2-(r/2)**2))*.95+.02,c=e.clone().lerp(t,.5).addScaledVector(a,l*1.7),h=ii(),u=ii(0,-1,0),d=new Ht,f=new Ht;for(let y=0;y<this.n;y++){let _=y/(this.n-1),p=1-_;this.bones[y].position.set(0,0,0).addScaledVector(e,p*p).addScaledVector(c,2*_*p).addScaledVector(t,_*_),h.set(0,0,0).addScaledVector(c,2*p).addScaledVector(e,-2*p).addScaledVector(t,2*_).addScaledVector(c,-2*_).normalize(),f.setFromUnitVectors(u,h),d.premultiply(f),u.copy(h),this.bones[y].quaternion.copy(d)}return u.clone()}};function qi(){let n={skin:new Ft({name:"skin",color:"#00b6d6",roughness:.4,clearcoat:.22,clearcoatRoughness:.35}),sole:new Ft({name:"sole",color:"#0a86b4",roughness:.6}),dark:new Ft({name:"dark",color:"#141c2e",roughness:.3,clearcoat:.8,clearcoatRoughness:.25}),glow:new zt({name:"glow",color:"#0b3550",emissive:"#3fe3ff",emissiveIntensity:1.1}),gold:new Ft({name:"gold",color:"#ffab00",roughness:.35,clearcoat:.5,emissive:"#ff9500",emissiveIntensity:.22}),red:new Ft({color:"#ff2f45",roughness:.25,clearcoat:.8,emissive:"#ff1030",emissiveIntensity:.15}),blue:new Ft({color:"#1496dd",roughness:.4,clearcoat:.4}),water:new Ft({color:"#3fd0ff",roughness:.1,clearcoat:1,emissive:"#1aa9f0",emissiveIntensity:.3}),slate:new Ft({color:"#5a6886",roughness:.45}),shine:new zt({color:"#bff4ff",emissive:"#8fe9ff",emissiveIntensity:.6}),screen:new zt({color:"#05222e",emissive:"#19b9e6",emissiveIntensity:.6}),frame:new zt({color:"#232c44",roughness:.7}),white:new zt({color:"#f4fbff",roughness:.5})},e=new Ve;e.name="Mascot";let t=new Ve;t.name="Rig",e.add(t);let i=(j,$,te,T)=>{let E=new xe($,te);return E.castShadow=E.receiveShadow=!0,T&&(E.name=T),j.add(E),E},s=new Ve;s.name="Torso",t.add(s);let r=Ml(.43,.46,.39,2.25,56);{let j=r.attributes.position;for(let T=0;T<j.count;T++){let E=1-.2*(j.getY(T)/.46);j.setX(T,j.getX(T)*E),j.setZ(T,j.getZ(T)*E)}r.computeVertexNormals();let $=r.attributes.normal,te=r.parameters.widthSegments+1;for(let T=0;T*te<$.count;T++){let E=T*te,H=E+te-1,ce=ii().fromBufferAttribute($,E).add(ii().fromBufferAttribute($,H)).normalize();$.setXYZ(E,ce.x,ce.y,ce.z),$.setXYZ(H,ce.x,ce.y,ce.z)}}let o=i(s,r,n.skin,"Body");o.position.y=.29;let a=ii(0,.64,0),l=ii(.3,.47,.02),c=ii(.2,.06,.02),h=.3,u=.6,d=new Ve;d.name="Head",t.add(d);let f=new Ve;f.name="Skull",f.position.y=u,d.add(f);let y=i(f,Ml(Xi.a,Xi.b,Xi.c,Kr,96),n.skin,"Shell"),_=document.createElement("canvas");_.width=720,_.height=Math.round(720*650/1024);let p=_.getContext("2d",{willReadFrequently:!0}),m=new ln(_);m.colorSpace=sn,m.generateMipmaps=!1,m.minFilter=si;let v=new Ft({name:"face",color:"#020306",roughness:.3,specularIntensity:.45,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:1}),w=i(f,F1(),v,"Screen");w.castShadow=!1;let M=[];for(let j=0;j<160;j++){let[$,te]=fm(j/160*Math.PI*2),T=te+jr.cy;M.push([$,T,Qo($,T)+.004])}i(f,Kh(M,.052,!0,320),n.skin,"Rim");let R=[];for(let j of[-1,1]){let $=new Ve;$.name=j<0?"Ear_L":"Ear_R",$.position.set(j*(Xi.a-.03),-.04,0),$.rotation.z=-j*Math.PI/2,f.add($),i($,ea([[1e-4,-.06],[.3,-.06],[.335,-.02],[.335,.06],[.305,.105],[.25,.125],[1e-4,.125]]),n.dark);let te=i($,new Yn(.185,.03,16,56),n.glow);te.rotation.x=Math.PI/2,te.position.y=.125,i($,ea([[1e-4,.155],[.09,.15],[.13,.12]].reverse()),n.dark);let T=new Ve;T.name=j<0?"Antenna_L":"Antenna_R";let E=j*.5;T.position.set(E,Xi.b*(1-Math.abs(E/Xi.a)**Kr)**(1/Kr)-.02,0),f.add(T),i(T,ea([[1e-4,.09],[.045,.085],[.075,.04],[.1,-.02],[.1,-.06]].reverse()),n.dark),i(T,new rn(.024,.028,.2,14),n.dark).position.y=.14,i(T,new _n(.085,28,20),n.dark).position.y=.27,R.push({g:T,s:j,base:-j*.2,x:0,z:0,vx:0,vz:0})}let b={},g={},S={},C={};for(let j of["l","r"]){let $=j==="l"?-1:1,te=j.toUpperCase();b[j+"a"]=new Qh("Arm_"+te,t,n.skin,.56,ee=>jh(.15,.132,ee)),b[j+"l"]=new Qh("Leg_"+te,t,n.skin,.34,ee=>jh(.185,.155,ee),5);let T=new Ve;T.name="Hand_"+te,t.add(T),i(T,Ml(.17,.17,.145,2.2,32),n.skin).position.y=-.05,C[j]=[];for(let ee=0;ee<3;ee++){let le=new Ve;le.name=`Finger_${te}${ee}`,le.position.set((ee-1)*.082,-.125,0),le.rotation.z=(ee-1)*.16,i(le,new Ai(.068,.05,8,18),n.skin).position.y=-.015,T.add(le),C[j].push(le)}let E=i(T,new Ai(.052,.08,8,18),n.skin,"Thumb_"+te);E.position.set(-$*.145,-.03,.02),E.rotation.z=-$*.75,g[j]=T;let H=new Ve;H.name="Foot_"+te,t.add(H),i(H,Ml(.195,.125,.25,2.5,40),n.skin).position.z=.03,i(H,Ml(.135,.02,.18,2.3,32),n.sole).position.set(0,-.116,.03),S[j]=H}let I,N={},B=(j,$,te)=>{let T=new Ve;T.name="Prop_"+j,te(T),T.visible=!1,$.add(T),N[j]={g:T,k:0}};B("glasses",f,j=>{let te=["########################","########################",".##########..##########.",".##########..##########.","..########....########..","...######......######..."],T=new Set(["1,3","1,4","2,4","2,5","2,7","3,5","3,6","3,8","1,15","1,16","2,16","2,17","2,19","3,17","3,18","3,20"]),E=new Jt(.062*1.01,.062*1.01,.07),H=[n.frame,n.shine];te.forEach((ce,ee)=>[...ce].forEach((le,re)=>{if(le!=="#")return;let L=(re-11.5)*.062,F=.24-ee*.062,ie=new xe(E,H[T.has(`${ee},${re}`)?1:0]);ie.castShadow=!0,ie.position.set(L,F,Qo(L,F)+.06),ie.rotation.y=Math.atan2(Qo(L-.02,F)-Qo(L+.02,F),.04),j.add(ie)}))}),B("hat",f,j=>{let $=document.createElement("canvas");$.width=16,$.height=128;let te=$.getContext("2d"),T=new ln($);T.colorSpace=sn,I=E=>{for(let H=0;H<5;H++)te.fillStyle=H%2?E.hatB:E.hatA,te.fillRect(0,H*25.6,16,26);T.needsUpdate=!0},I(Kn.blue),i(j,new Xa(.27,.6,40,1,!0),new Ft({map:T,roughness:.4,side:gn})).position.y=.3,i(j,new _n(.085,24,18),n.gold).position.y=.62,j.position.set(.16,Xi.b-.05,.02),j.rotation.z=-.2}),B("laptop",t,j=>{i(j,new Mn(.96,.045,.56,4,.02),n.slate).position.set(0,.03,.78),i(j,new Mn(.86,.012,.28,2,.005),n.dark).position.set(0,.056,.74);let te=new Ve;te.position.set(0,.05,1.07),te.rotation.x=.28,j.add(te),i(te,new Mn(.96,.54,.04,4,.02),n.slate).position.y=.27;let T=i(te,new fn(.88,.46),n.screen);T.position.set(0,.27,-.022),T.rotation.y=Math.PI}),B("cable",t,j=>{i(j,Kh([[.18,.42,-.36],[.42,.42,-.52],[.72,.3,-.42],[.82,.12,-.15],[.66,.045,.06],[.9,.045,.3],[1.5,.045,.2],[2.1,.045,-.5]],.042,!1,120),n.dark);let $=i(j,new rn(.09,.07,.16,24),n.dark);$.position.set(.18,.42,-.36),$.rotation.set(Math.PI/2,0,-.5)});let U=new Ve;U.name="FX",t.add(U);let D={},K=(j,$)=>{let te=new Ve;te.visible=!1,U.add(te),D[j]={g:te,k:0,...$(te)}},Y=(j,$,te,T)=>E=>{let H=[-.55,0,.55].map(ce=>{let ee=i(E,new Ai(.04,.16,8,16),n.gold);ee.receiveShadow=!1;let le=T+ce;return ee.userData={ang:le},ee.rotation.z=le-Math.PI/2,ee});return E.position.set(j,$,te),{tick(ce){H.forEach((ee,le)=>{let re=(ce*1.5+le*.12)%1,L=.16+.12*re;ee.position.set(Math.cos(ee.userData.ang)*L,Math.sin(ee.userData.ang)*L,0);let F=Math.sin(Math.PI*re)**.6;ee.scale.setScalar(.35+.65*F)})}}};K("sparkL",Y(-1.18,.42,.1,2.75)),K("sparkR",Y(1.02,.72,.1,.75)),K("sparkPoint",Y(1.12,-.42,.6,.5)),K("waves",j=>{let $=[0,1,2].map(te=>{let T=.2+te*.09,E=i(j,new Yn(T,.018,10,30,1.5),n.white);return E.rotation.z=Math.PI-.75,E});return j.position.set(-1.12,.05,0),{tick(te){$.forEach((T,E)=>T.scale.setScalar(.85+.2*Math.sin(te*9-E*1.2)))}}});let ne=[],ue=(j,$)=>(ne.push($),j.add($),$);K("question",j=>{let $=new Ve;$.add(new xe(Kh([[-.14,.2,0],[-.1,.32,0],[.02,.37,0],[.14,.3,0],[.15,.18,0],[.04,.08,0],[0,-.04,0]],.05)));for(let[te,T,E]of[[-.14,.2,.05],[0,-.04,.05],[0,-.17,.062]]){let H=new xe(new _n(E,20,16));H.position.set(te,T,0),$.add(H)}return ue(j,jo($,n.gold)),j.position.set(.98,.82,.1),{tick(te){$.position.y=.05*Math.sin(te*2.5),$.userData.rz=-.15+.15*Math.sin(te*1.8)}}}),K("exclaim",j=>{let $=new Ve;$.add(new xe(ea([[1e-4,-.02],[.04,0],[.055,.06],[.1,.36],[.085,.42],[1e-4,.45]],28)));let te=new xe(new _n(.065,20,16));return te.position.y=-.13,$.add(te),ue(j,jo($,n.gold)),j.position.set(1.02,.72,.1),{tick(T){let E=T*1.5%1;$.scale.setScalar(1+.2*Math.exp(-E*5)*Math.cos(E*20)),$.userData.rz=-.28+.06*Math.sin(T*20)*Math.exp(-E*4)}}}),K("star",j=>{let $=new oi;$.moveTo(0,.26);for(let[E,H,ce,ee]of[[.04,.04,.2,0],[.04,-.04,0,-.26],[-.04,-.04,-.2,0],[-.04,.04,0,.26]])$.quadraticCurveTo(E,H,ce,ee);let te=new xe(new Es($,{depth:.04,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:4})),T=new Ve;return te.position.z=-.02,T.add(te),ue(j,jo(T,n.gold)),j.position.set(1.2,.55,.15),{tick(E){let H=E*.7%1;T.scale.setScalar(.25+.8*Math.sin(Math.PI*H)),T.userData.rz=H*1.5}}}),K("cloud",j=>{let $=[];for(let T=0;T<80;T++){let E=T/80*Math.PI*2,H=.2+.065*Math.abs(Math.sin(E*2.5));$.push([Math.cos(E)*H*1.15,Math.sin(E)*H,0])}let te=new Ve;return te.add(new xe(Kh($,.026,!0,160))),te.add(dm([[-.16,-.22,0],[-.24,-.32,0]],.026)),ue(j,jo(te,n.white)),j.position.set(1.02,.8,.1),{tick(T){te.scale.setScalar(1+.1*Math.sin(T*7)),te.position.x=.015*Math.sin(T*31)}}}),K("tear",j=>{let $=[0,1].map(te=>{let T=i(j,ea([[1e-4,-.075],[.04,-.068],[.066,-.035],[.07,0],[.045,.06],[.02,.11],[1e-4,.16]],24),n.water);return T.userData.i=te,T});return{head:!0,tick(te){$.forEach((T,E)=>{let H=(te/2+E*.5)%1,ce=E?-.37:.37,ee=-.08-.42*H*H;T.position.set(ce,ee,Qo(ce,ee)+.06-.02*H),T.scale.setScalar(H<.2?H/.2:Math.max(.001,1-Math.max(0,(H-.85)/.15)))})}}}),K("zzz",j=>{let $=[0,1,2].map(()=>ue(j,jo(dm([[-.1,.11,0],[.1,.11,0],[-.1,-.11,0],[.1,-.11,0]],.032),n.gold)));return j.position.set(.6,.5,.1),{tick(te){$.forEach((T,E)=>{let H=(te/4+E/3)%1;T.position.set(.55*H+.06*Math.sin(H*9),.95*H,0),T.scale.setScalar((.5+.75*H)*Math.min(1,H*6,(1-H)*5)),T.userData.rz=-.2+.2*Math.sin(H*8)})}}}),K("hearts",j=>{let $=new oi;$.moveTo(0,-.2),$.bezierCurveTo(-.34,.04,-.2,.3,0,.12),$.bezierCurveTo(.2,.3,.34,.04,0,-.2);let te=new Es($,{depth:.06,bevelEnabled:!0,bevelSize:.035,bevelThickness:.05,bevelSegments:6,curveSegments:20});te.translate(0,0,-.03);let T=[0,1,2,3].map(()=>{let E=new Ve;return E.add(new xe(te)),ue(j,jo(E,n.red))});return{tick(E){T.forEach((H,ce)=>{let ee=(E/4+ce/4)%1,le=ce%2?-1:1;H.position.set(le*(1+.14*Math.sin(ee*8+ce)),.25+1*ee,.15),H.scale.setScalar((.55+ce%3*.2)*Math.min(1,ee*6,(1-ee)*5)),H.userData.rz=le*-.25+.2*Math.sin(ee*9)})}}}),K("confetti",j=>{let te=["#ffab00","#ff3d71","#7c4dff","#2fd15b","#18c5f4","#ff7a1a"],T=new zn(new Ai(.026,.06,4,10),new zt({roughness:.4}),70);T.frustumCulled=!1,j.add(T);let E=Array.from({length:70},(ce,ee)=>{let le=re=>{let L=Math.sin(ee*127.1+re*311.7)*43758.5;return L-Math.floor(L)};return T.setColorAt(ee,new Re(te[ee%te.length])),[le(1),le(2),le(3),le(4)]}),H=new $t;return{ground:!0,tick(ce){E.forEach(([ee,le,re,L],F)=>{let ie=(ce/4*(1+F%2)+L)%1,A=ee*6.283,V=.8+1.1*le;H.position.set(Math.cos(A)*V+.1*Math.sin(ce*3+F),3-3*ie,Math.sin(A)*V*.8),H.rotation.set(ce*3*(re+.3)+F,ce*2+F,ce*4*le),H.scale.setScalar(Math.min(1,ie*8,(1-ie)*8)),H.updateMatrix(),T.setMatrixAt(F,H.matrix)}),T.instanceMatrix.needsUpdate=!0}}}),U.traverse(j=>{j.castShadow=j.receiveShadow=!1});let se=["y","x","rx","ry","rz","sq","point"],oe=["t","tp","h","hp","le","re","lf","rf","lfr","rfr","lk","rk"],ye=Ko[0],Be=ye.face,Ze=0,ae=null,Se=1,be=9,Oe=0,Le=0,je=2,pt={x:0,y:0},He={x:0,y:0},$e=0,Je=null,he="",Me=new Ht;function Ue(j){t.position.set(j.x,j.y,0),t.rotation.set(j.rx,j.ry+$e,j.rz);let $=j.sq+Oe;t.scale.set(1-$*.55,1+$,1-$*.55),s.position.set(j.tp[0],h+j.tp[1],j.tp[2]),s.rotation.set(...j.t),s.updateMatrix(),d.position.copy(a).applyMatrix4(s.matrix).add(Jh(j.hp)),d.rotation.set(j.h[0]+He.y,j.h[1]+He.x,j.h[2]),d.updateMatrix()}let ke=(j,$)=>{let te=Jh(j);return $==="t"&&te.applyMatrix4(s.matrix),$==="h"&&te.add(ii(0,u,0)).applyMatrix4(d.matrix),te};function Ae(j){for(let $ of["l","r"]){let te=$==="l"?-1:1,T=ii(l.x*te,l.y,l.z).applyMatrix4(s.matrix),E=j[$+"hw"],ce=b[$+"a"].pose(T,E,Jh(j[$+"e"])).clone().negate(),ee=E.clone().sub(T).setY(0).add(ii(0,0,.6)).normalize(),le=ce.clone().cross(ee);le.lengthSq()<1e-4&&le.set(1,0,0),le.normalize();let re=le.clone().cross(ce).normalize();g[$].quaternion.setFromRotationMatrix(new Ct().makeBasis(le,ce,re)),g[$].position.copy(E);let L=$==="r"?j.point:0;C[$].forEach((A,V)=>A.scale.set(1,V===0&&L?1+1.5*L:1-.3*L,1)),S[$].position.set(...j[$+"f"]),S[$].rotation.set(...j[$+"fr"],"YXZ"),S[$].updateMatrix();let F=ii(c.x*te,c.y,c.z).applyMatrix4(s.matrix),ie=ii(0,.03,-.06).applyMatrix4(S[$].matrix);b[$+"l"].pose(F,ie,Jh(j[$+"k"]))}}let Xe=(j,$)=>(j.lhw=ke(j.lh,j.lhs),j.rhw=ke(j.rh,j.rhs),j);function Ye(j){let $={x:d.rotation.z*1,z:d.rotation.x*1,y:t.position.y};for(let te of R){te.px??=$.x,te.pz??=$.z,te.py??=$.y,te.vx+=-($.x-te.px)*26-te.x*160*j,te.vz+=-($.z-te.pz)*26-te.z*160*j-($.y-te.py)*8;let T=Math.exp(-6*j);te.vx*=T,te.vz*=T,te.x=Yo.clamp(te.x+te.vx*j,-.6,.6),te.z=Yo.clamp(te.z+te.vz*j,-.6,.6),te.px=$.x,te.pz=$.z,te.py=$.y,te.g.rotation.set(te.z,0,te.base+te.x)}}let rt={ink:new Re,mouth:new Re,halo:new Re},ct=[[n.skin.color,"skin"],[n.sole.color,"sole"],[n.dark.color,"dark"],[n.slate.color,"slate"],[n.gold.color,"gold"],[n.gold.emissive,"goldE"],[n.glow.color,"glow"],[n.glow.emissive,"glowE"],[n.frame.color,"frame"],[n.shine.color,"shine"],[n.shine.emissive,"shineE"],[n.screen.color,"screen"],[n.screen.emissive,"screenE"],[rt.ink,"ink"],[rt.mouth,"mouth"],[rt.halo,"halo"]].map(([j,$])=>({c:j,key:$,from:new Re,to:new Re})),qe=1,q,Dt=!1,ft=j=>{for(let $ of ct)$.c.lerpColors($.from,$.to,j)},ot={theme(j,$=!1){let te=Kn[j];q=te.brand,qe=$?1:0,I(te),n.skin.specularIntensity=te.sheen,n.skin.clearcoat=te.coat,n.skin.toneMapped!==te.film&&(n.skin.toneMapped=te.film,n.skin.needsUpdate=!0);for(let T of ct)T.from.copy(T.c),T.to.set(te[T.key]);$&&ft(1)},object:e,emotions:Ko,pickables:[y,w,o],head:d,get emotion(){return ye.id},set(j,$=!1){let te=Ko.find(T=>T.id===j)??$h.find(T=>T.id===j);te&&(ae=$?null:Je,Se=$?1:0,be=$?9:0,ye=te,Ze=0,$?Be=ye.face:Le-=1.3)},talk(j){Dt=j},still(){Oe=Le=0},poke(){Le+=Le>0?2:3.2,je=.01},twirl(){ot.twirling||(ot.twirling=1e-4)},lookAt(j,$){pt.x=j,pt.y=$},update(j,$){if(j=Math.min(Math.max(j,0),.05),Ze+=j,be+=j,Se=Math.min(1,Se+j/.6),Le+=-Oe*190*j,Le*=Math.exp(-7*j),Oe=Yo.clamp(Oe+Le*j,-.22,.22),ot.twirling){ot.twirling=Math.min(1,ot.twirling+j/.9);let le=ot.twirling;$e=le*le*(3-2*le)*Math.PI*2,le>=1&&(ot.twirling=0,$e=0)}qe<1&&(qe=Math.min(1,qe+j/.5),ft(qe*qe*(3-2*qe)));let te=ye.id==="sleepy"?0:1,T=1-Math.exp(-6*j);He.x+=(pt.x*.28*te-He.x)*T,He.y+=(pt.y*.16*te-He.y)*T;let E=ye.pose(Ze);if(ae&&Se<1){let le=rf(Se),re={...E};for(let L of se)re[L]=jh(ae[L],E[L],le);for(let L of oe)re[L]=N1(ae[L],E[L],le);Ue(re),Xe(E);for(let L of["lhw","rhw"]){re[L]=ae[L].clone().lerp(E[L],le);let F=Math.sin(Math.PI*Se);re[L].x+=(L==="lhw"?-1:1)*.16*F,re[L].z+=.14*F}Ae(re),Je=re}else Ue(E),Xe(E),Ae(E),Je=E;Ye(j);for(let[le,re]of[...Object.entries(N),...Object.entries(D)]){let L=(ye.props??[]).includes(le)||(ye.fx??[]).includes(le);re.k=Yo.clamp(re.k+j*(L?be>.2?3.2:0:-7),0,1),re.g.visible=re.k>0,re.g.scale.setScalar(Math.max(.001,L?rf(re.k):re.k)),re.tick&&re.g.visible&&re.tick(Ze)}if(U.position.copy(f.position).applyMatrix4(d.matrix),U.quaternion.identity(),D.tear.g.quaternion.copy(d.quaternion),D.confetti.g.position.copy(U.position).negate(),$){e.updateMatrixWorld(!0);for(let le of ne)le.parent.getWorldQuaternion(Me).invert(),le.quaternion.copy(Me).multiply($.quaternion).multiply(U1(0,0,le.userData.rz??0))}let H=1,ce=1;if(be<.13?H=ce=1-be/.13:(Be!==ye.face&&(Be=ye.face),be<.4&&(H=ce=rf((be-.13)/.27))),je-=j,je<0){let le=-je/.16;le>=1?je=1.8+Math.random()*3:["round","big","angry","focus","wink"].includes(Be.eyes)&&(H*=Math.abs(1-2*le))}let ee=Be.look??[0,0];Ie({t:Ze,eye:H,mouth:ce,gx:ee[0]+He.x/.28*34,gy:ee[1]+He.y/.16*24})},resetFace(){he=""},async exportGLB(){let j=ye.id,$=[t,s,d,...R.map(re=>re.g),...Object.values(g),...Object.values(S),...C.r,...Object.values(b).flatMap(re=>re.bones)],te=[],T=24,E=4*T;Oe=Le=0,$e=0,He.x=He.y=0,pt.x=pt.y=0,ot.twirling=0;for(let re of Ko){ot.set(re.id,!0);let L=$.map(()=>({p:[],q:[],s:[]})),F=[];for(let A=0;A<E;A++)ot.update(1/T);for(let A=0;A<=E;A++)A&&ot.update(1/T),F.push(A/T),$.forEach((V,Z)=>{let fe=L[Z];fe.p.push(...V.position.toArray()),fe.q.push(...V.quaternion.toArray()),fe.s.push(...V.scale.toArray())});let ie=$.flatMap((A,V)=>{let Z=[new xr(A.name+".quaternion",F,L[V].q),new yr(A.name+".position",F,L[V].p)];return(A===t||C.r.includes(A))&&Z.push(new yr(A.name+".scale",F,L[V].s)),Z});te.push(new nl(re.name,4,ie))}ot.set("happy",!0),ot.update(.001);let H=[U,...Object.values(N).map(re=>re.g)],ce=H.map(re=>re.visible);H.forEach(re=>{re.visible=!1});let ee=n.skin.color.clone();n.skin.color.set(q);let le=await new Yh().parseAsync(e,{binary:!0,onlyVisible:!0,animations:te});return n.skin.color.copy(ee),H.forEach((re,L)=>{re.visible=ce[L]}),ot.set(j,!0),le}};function Ie(j){j.ink="#"+rt.ink.getHexString(),j.mouthInk="#"+rt.mouth.getHexString(),j.halo="#"+rt.halo.getHexString();let $=Dt?{...Be,mouth:"open"}:Be;Dt&&(j.mouth*=.22+.5*Math.abs(Math.sin(j.t*11))+.28*Math.abs(Math.sin(j.t*6.3)));let te=[j.ink,$.eyes,$.mouth,j.eye.toFixed(2),j.mouth.toFixed(2),j.gx.toFixed(0),j.gy.toFixed(0),/laugh|gasp|sleep/.test(Be.mouth)||/heart|battery/.test(Be.eyes)?j.t.toFixed(2):""].join();te!==he&&(he=te,lm(p,$,j),m.needsUpdate=!0)}return ot.theme("blue",!0),Je=Xe(Object.assign(Zh())),ot}var eu=class extends Fn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Jt;e.deleteAttribute("uv");let t=new zt({side:Zn}),i=new zt,s=new Qi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new xe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new zn(e,i,6),a=new $t;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new xe(e,ta(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new xe(e,ta(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new xe(e,ta(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new xe(e,ta(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new xe(e,ta(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new xe(e,ta(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ta(n){return new el({color:0,emissive:16777215,emissiveIntensity:n})}var En=null,El=null,of=0,O1=700;function pm(){En=new Wh({antialias:!0,alpha:!0,canvas:document.createElement("canvas")}),En.setPixelRatio(1),En.setSize(2,2,!1),En.debug.checkShaderErrors=!1,En.toneMapping=al,En.shadowMap.enabled=!0,En.shadowMap.type=Wr;let n=new eu,e=new $o(En);El=e.fromScene(n,.04).texture,n.dispose(),e.dispose(),En.setScissorTest(!0)}function mm(n,e,t,i){En||pm(),n.environment??=El;let s=En.domElement;(s.width<t||s.height<i)&&En.setSize(Math.max(s.width,t),Math.max(s.height,i),!1),En.setViewport(0,0,t,i),En.setScissor(0,0,t,i),En.setClearColor(0,0),En.clear(),En.render(n,e);let r=document.createElement("canvas");return r.width=t,r.height=i,r.getContext("2d").drawImage(s,0,s.height-i,t,i,0,0,t,i),r.toDataURL("image/png")}function Mi(n){En||pm(),of++;let e=n.getContext("2d"),t=1,i=!1,s=!1,r=null,o={env:El,setPixelRatio(a){t=a},setSize(a,l){let c=Math.round(a*t),h=Math.round(l*t);n.width!==c&&(n.width=c),n.height!==h&&(n.height=h)},render(a,l){if(r=[a,l],!i||s)return;let c=n.width,h=n.height,u=En.domElement;(u.width<c||u.height<h)&&En.setSize(Math.max(u.width,c),Math.max(u.height,h),!1),En.setViewport(0,0,c,h),En.setScissor(0,0,c,h),En.render(a,l),e.clearRect(0,0,c,h),e.drawImage(u,0,u.height-h,c,h,0,0,c,h)},softStart(a,l){let c=[];a.traverse(f=>{f.visible||(c.push(f),f.visible=!0)});let h=En.compileAsync(a,l);c.forEach(f=>{f.visible=!1});let u=()=>{s||i||(i=!0,clearTimeout(d),r&&o.render(...r))},d=setTimeout(u,O1);h.then(u,u)},get ready(){return i},dispose(){s||(s=!0,--of||setTimeout(()=>{!of&&En&&(El.dispose(),En.dispose(),En=El=null)},2e3))}};return o}var gm=(n,e,t)=>Math.max(e,Math.min(t,n)),xm=34;function ym(n){let e=new Ve,t=new Ve,i=new Ve,s=new Ve;e.add(t),t.add(i),i.add(s),n.object.position.y=-1.15,s.position.y=1.15,s.add(n.object);let r=0,o=0,a=0,l=0,c=0,h=0,u=1,d=null,f=null,y=!1,_=null,p={x:0,y:0},m=0,v=0,w=[];function M(b){o=Math.sqrt(2*xm*Math.max(.05,b)),y=!0,l+=7}let R={root:e,mascot:n,get airborne(){return y},hop(b=.45,g){if(y){d=[b,g];return}l-=5,f=g??null,setTimeout(()=>M(b),70)},jump(b="celebrating"){y||(n.set("leap"),l-=6,f=b,h=1e-4,u=Math.random()<.5?-1:1,setTimeout(()=>M(1.25),90))},enter(b="wave",g=6){r=g,o=0,y=!0,f=b,n.set("leap",!0)},say(b){c=Math.max(c,b/1e3)},hush(){c=0},mood(b){y?f=b:n.set(b)},face(b){v=b},look(b,g){_=b==null?null:{x:b,y:g}},pointer(b,g){p.x=b,p.y=g},poke(){n.poke(),l+=4},onLand(b){w.push(b)},update(b,g){if(y&&(o-=xm*b,r+=o*b,h&&(h=Math.min(1,h+b/.62)),r<=0&&o<0&&(r=0,y=!1,l-=Math.min(16,4+Math.abs(o)*.75),o=0,h=0,f&&(n.set(f),f=null),n.poke(),w.forEach(B=>B()),d))){let[B,U]=d;d=null,R.hop(B,U)}l+=-a*260*b,l*=Math.exp(-11*b),a=gm(a+l*b,-.3,.3);let S=y?gm(o/40,-.08,.12):0,C=a+S;t.position.y=r,i.scale.set(1-C*.5,1+C,1-C*.5);let I=h?h*h*(3-2*h):0;m+=(v-m)*(1-Math.exp(-6*b)),s.rotation.set(0,m+u*I*Math.PI*2,0),c=Math.max(0,c-b),n.talk(c>0);let N=_??p;n.lookAt(N.x,N.y),n.update(b,g)}};return R}var af=(n,e,t)=>Math.max(e,Math.min(t,n)),_m=["laughing","love","surprised","winking"];function Ks(n){let s=Math.tan(11*Math.PI/180),r=Math.max((3.55- -.3)/(2*s),2.9/(2*s*n.aspect)),o=(3.55+-.3)/2;n.position.set(0,o+.6,r),n.lookAt(0,o,0),n.updateProjectionMatrix(),n.updateMatrixWorld()}function H1(n,{theme:e="orange",still:t=!1,onTap:i}={}){let s=Kn[e],r=Mi(n);r.setPixelRatio(Math.min(devicePixelRatio,2));let o=new Fn;o.environment=r.env,o.environmentIntensity=.55;let a=new vn("#ffffff",2.1),l=new vn(s.rim,1.1);a.position.set(-1.6,7,4.4),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=8,a.shadow.normalBias=.03,a.shadow.bias=-4e-4,Object.assign(a.shadow.camera,{left:-3,right:3,top:4,bottom:-2,near:1,far:16}),l.position.set(3,4,-4),o.add(new Vn("#ffffff","#ffd2a8",.85),a,l);let c=new xe(new Vs(2.2,48),new Gr({color:"#5a3a24",opacity:.16}));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,o.add(c);let h=qi();h.theme(e,!0),h.object.traverse(U=>{U.isMesh&&(U.castShadow=!0)});let u=ym(h);o.add(u.root);let d=new en(22,1,.1,60);function f(){let U=n.clientWidth,D=n.clientHeight;!U||!D||(r.setSize(U,D,!1),d.aspect=U/D,Ks(d))}let y=U=>{let D=n.getBoundingClientRect();D.width&&u.pointer(af((U.clientX-(D.left+D.width/2))/600,-1,1),af((U.clientY-(D.top+D.height*.35))/500,-1,1))},_=new Vr,p=new De,m=0,v=U=>{let D=n.getBoundingClientRect();if(p.set((U.clientX-D.left)/D.width*2-1,1-(U.clientY-D.top)/D.height*2),_.setFromCamera(p,d),!_.intersectObjects(h.pickables,!0).length)return;let K=h.emotion;u.poke(),u.hop(.35,_m[m++%_m.length]),setTimeout(()=>{h.emotion!==K&&u.mood(K)},1600),i?.()};addEventListener("pointermove",y),n.addEventListener("click",v);let w=0,M=!1,R=0,b=!1,g=!0,S=U=>{u.update(U,d),o.updateMatrixWorld(!0)},C=U=>{let D=af((U-w)/1e3,0,.05);w=U,r.ready&&S(D),r.render(o,d),M&&(R=requestAnimationFrame(C))},I=()=>{let U=g&&!b&&!document.hidden&&!t;U!==M&&(M=U,cancelAnimationFrame(R),U&&(w=performance.now(),R=requestAnimationFrame(C)))},N=new ResizeObserver(()=>{f(),r.render(o,d)}),B=new IntersectionObserver(U=>{g=U[U.length-1].isIntersecting,I()});return f(),h.set("happy",!0),h.still(),S(0),r.render(o,d),r.softStart(o,d),N.observe(n),B.observe(n),document.addEventListener("visibilitychange",I),I(),{mood:U=>u.mood(U),say:U=>u.say(U),hush:()=>u.hush(),hop:(U,D)=>u.hop(U,D),jump:U=>u.jump(U),enter:U=>{if(t){u.mood(U??"wave");return}u.enter(U)},look:(U,D)=>u.look(U,D),face:U=>u.face(U),pause(U){b=U,I()},get ready(){return r.ready},get emotion(){return h.emotion},destroy(){g=!1,I(),N.disconnect(),B.disconnect(),document.removeEventListener("visibilitychange",I),removeEventListener("pointermove",y),n.removeEventListener("click",v),o.traverse(U=>{U.geometry?.dispose();for(let D of[U.material].flat())D?.dispose?.()}),r.dispose()}}}var lf={brightness:0,damaged:!1,pressed:!1,highlight:!1,legHighlight:null};function vm(n,e){let t=e.length;for(let s=0;s<t;s++){let r=s,o=Math.abs(n[s][s]);for(let c=s+1;c<t;c++){let h=Math.abs(n[c][s]);h>o&&(o=h,r=c)}if(!(o>1e-30))return null;r!==s&&([n[s],n[r]]=[n[r],n[s]],[e[s],e[r]]=[e[r],e[s]]);let a=n[s],l=a[s];for(let c=s+1;c<t;c++){let h=n[c][s]/l;if(h===0)continue;let u=n[c];for(let d=s;d<t;d++)u[d]-=h*a[d];e[c]-=h*e[s]}}let i=new Float64Array(t);for(let s=t-1;s>=0;s--){let r=e[s],o=n[s];for(let a=s+1;a<t;a++)r-=o[a]*i[a];i[s]=r/o[s]}for(let s=0;s<t;s++)if(!Number.isFinite(i[s]))return null;return i}var Mm={red:{vf:1.9,n:2,Rs:10},yellow:{vf:2,n:2,Rs:10},green:{vf:2.1,n:2,Rs:10},blue:{vf:3,n:2.6,Rs:12},white:{vf:3,n:2.6,Rs:12}},Sl=Object.fromEntries(Object.keys(Mm).map(n=>{let{vf:e,n:t,Rs:i}=Mm[n],s=.02/(Math.exp((e-.02*i)/(t*.02585))-1);return[n,{Is:s,n:t,Rs:i}]}));function cf(n){return n>5e-5?Math.min(1,Math.sqrt(n/.02)):0}function Em(n,e,t,i){let s=t*Math.log(t/(Math.SQRT2*i));if(n>s&&Math.abs(n-e)>2*t){if(e>0){let r=1+(n-e)/t;return{v:r>0?e+t*Math.log(r):s,limited:!0}}return{v:t*Math.log(n/t),limited:!0}}return{v:n,limited:!1}}function Sm(n,e,t){let s=n/t;if(s>40){let o=Math.exp(40);return{i:e*(o*(1+s-40)-1),g:e*o/t}}let r=Math.exp(s);return{i:e*(r-1),g:e*r/t}}function bm(n,e,t,i,s){let r=[];for(let o of n){if(s[o.id])continue;let a=e[o.id];if(a)if(o.kind==="led")i[o.id]=a.current>.05?(i[o.id]??0)+t:0,i[o.id]>=.1-1e-9&&(s[o.id]=!0,r.push({id:o.id,kind:"pop"}));else if(o.kind==="resistor"){let l=a.power>(o.ratingW??.25);i[o.id]=Math.max(0,(i[o.id]??0)+(l?t:-t)),i[o.id]>=.5-1e-9&&(s[o.id]=!0,r.push({id:o.id,kind:"burn"}))}else o.kind==="capacitor"&&o.polarized&&(a.voltage<-1||a.voltage>o.ratedVolts)&&(s[o.id]=!0,r.push({id:o.id,kind:"pop"}))}return r}var Rm=1e-12,na=.001,tu=1e12,Am=1,B1=100,wm=1e-6,nu=n=>n+"#j",Cm=.25,Pm=.001,iu=1e-9,bl=class{specs;index=new Map;nets=[];sources=[];_time=0;vj=new Map;h=iu;capVolts={};damaged={};heat={};constructor(e,t){this.specs=e.map(o=>({...o})),t&&(this._time=t.time,this.capVolts={...t.capVolts},this.damaged={...t.damaged},this.heat={...t.heat});let i=[],s=o=>{i.includes(o)||i.push(o)},r=this.specs.find(o=>o.kind==="battery");r&&r.kind==="battery"&&s(r.neg);for(let o of this.specs)for(let a of hf(o))s(a);for(let o of this.specs)o.kind==="led"&&s(nu(o.id));this.nets=i,i.slice(1).forEach((o,a)=>this.index.set(o,a));for(let o of this.specs)o.kind==="battery"&&o.internalOhms<=0&&this.sources.push(o.id)}get time(){return this._time}set(e,t){let i=this.specs.find(s=>s.id===e);if(!i)throw new Error(`circuit: no element "${e}"`);t.closed!==void 0&&i.kind==="switch"&&(i.closed=t.closed),t.ohms!==void 0&&i.kind==="resistor"&&(i.ohms=t.ohms)}getState(){return{time:this._time,capVolts:{...this.capVolts},damaged:{...this.damaged},heat:{...this.heat}}}solve(){this.h=iu;let{x:e,converged:t}=this.operatingPoint();return this.snapshot(e,t,[])}step(e){let t=Math.min(Math.max(e,0),Cm),i=Math.max(1,Math.ceil(t/Pm-1e-9)),s=[],r=new Float64Array(0),o=!0,a={};for(let c=0;c<i;c++){this.h=t/i||iu;let h=this.operatingPoint();r=h.x,o&&=h.converged;let u=this.states(r);for(let d of this.specs)d.kind==="capacitor"&&(a[d.id]=u[d.id]);for(let d of this.specs)d.kind==="capacitor"&&!this.damaged[d.id]&&(this.capVolts[d.id]=u[d.id].voltage);s.push(...bm(this.specs,u,this.h,this.heat,this.damaged)),this._time+=t/i}this.h=iu;let l=this.snapshot(r,o,s);for(let[c,h]of Object.entries(a))l.elements[c].damaged||(l.elements[c]={...h,damaged:!1});return l}operatingPoint(){let e=new Map(this.vj),t=this.newton(0);if(t)return{x:t,converged:!0};this.vj=new Map(e);let i=null;for(let s=.001;s>=1e-11&&(i=this.newton(s),!!i);s/=10);if(i){let s=this.newton(0);if(s)return{x:s,converged:!0}}return this.vj=e,{x:new Float64Array(this.index.size+this.sources.length),converged:!1}}newton(e){let t=this.index.size,i=t+this.sources.length;if(!i)return new Float64Array(0);let s=null;for(let r=0;r<B1;r++){let o={G:Array.from({length:i},()=>new Float64Array(i)),rhs:new Float64Array(i)};for(let h=0;h<t;h++)o.G[h][h]+=Rm+e;for(let h of this.specs)this.stamp(o,h);let a=vm(o.G,o.rhs);if(!a)return null;let l=!1;for(let h of this.specs){if(h.kind!=="led"||this.damaged[h.id])continue;let u=Sl[h.color],d=u.n*.02585,f=this.vj.get(h.id)??0,y=this.at(a,h.anode)-this.at(a,nu(h.id)),_=Em(y,f,d,u.Is);(_.limited||Math.abs(_.v-f)>wm)&&(l=!0),this.vj.set(h.id,_.v)}let c=s===null;if(s){for(let h=0;h<i;h++)if(Math.abs(a[h]-s[h])>wm*(1+Math.abs(a[h]))){c=!0;break}}if(!l&&!c||!l&&!this.specs.some(h=>h.kind==="led"))return a;s=a}return null}at(e,t){let i=this.row(t);return i>=0?e[i]:0}row(e){return this.index.get(e)??-1}conductance(e,t,i,s){let r=this.row(t),o=this.row(i);r>=0&&(e.G[r][r]+=s),o>=0&&(e.G[o][o]+=s),r>=0&&o>=0&&(e.G[r][o]-=s,e.G[o][r]-=s)}current(e,t,i,s){let r=this.row(t),o=this.row(i);r>=0&&(e.rhs[r]-=s),o>=0&&(e.rhs[o]+=s)}stamp(e,t){if(this.damaged[t.id]){let[i,s]=hf(t);this.conductance(e,i,s,1/tu);return}switch(t.kind){case"capacitor":{let i=t.farads/this.h;this.conductance(e,t.pos,t.neg,i),this.current(e,t.neg,t.pos,i*(this.capVolts[t.id]??0));break}case"resistor":this.conductance(e,t.a,t.b,1/Math.max(t.ohms,na));break;case"wire":this.conductance(e,t.a,t.b,1/na);break;case"switch":this.conductance(e,t.a,t.b,1/(t.closed?na:tu));break;case"battery":{if(t.internalOhms>0)this.conductance(e,t.pos,t.neg,1/t.internalOhms),this.current(e,t.neg,t.pos,t.volts/t.internalOhms);else{let i=this.index.size+this.sources.indexOf(t.id),s=this.row(t.pos),r=this.row(t.neg);s>=0&&(e.G[s][i]+=1,e.G[i][s]+=1),r>=0&&(e.G[r][i]-=1,e.G[i][r]-=1),e.rhs[i]+=t.volts}break}case"led":{let i=Sl[t.color],s=i.n*.02585,r=nu(t.id),o=this.vj.get(t.id)??0,{i:a,g:l}=Sm(o,i.Is,s);this.conductance(e,t.anode,r,l),this.current(e,t.anode,r,a-l*o),this.conductance(e,r,t.cathode,1/i.Rs);break}default:break}}snapshot(e,t,i){let s={};for(let a of this.nets)a.includes("#")||(s[a]=this.at(e,a));let r=this.states(e),o=!1;for(let a of this.specs)a.kind==="battery"&&r[a.id].current>Am&&(o=!0);return{time:this._time,voltages:s,elements:r,events:i,shortCircuit:o,converged:t}}states(e){let t=s=>this.at(e,s),i={};for(let s of this.specs){let r=0,o=0,a=!!this.damaged[s.id];if(a){let[c,h]=hf(s);o=t(c)-t(h),r=o/tu}else switch(s.kind){case"capacitor":o=t(s.pos)-t(s.neg),r=s.farads/this.h*(o-(this.capVolts[s.id]??0));break;case"resistor":o=t(s.a)-t(s.b),r=o/Math.max(s.ohms,na);break;case"wire":o=t(s.a)-t(s.b),r=o/na;break;case"switch":o=t(s.a)-t(s.b),r=o/(s.closed?na:tu);break;case"battery":o=t(s.pos)-t(s.neg),r=s.internalOhms>0?(s.volts-o)/s.internalOhms:-(e[this.index.size+this.sources.indexOf(s.id)]??0);break;case"led":o=t(s.anode)-t(s.cathode),r=(t(nu(s.id))-t(s.cathode))/Sl[s.color].Rs;break;default:break}let l={current:r,voltage:o,power:Math.abs(r*o),damaged:a};s.kind==="switch"&&(l.closed=s.closed),s.kind==="led"&&(l.brightness=a?0:cf(r)),i[s.id]=l}return i}};function hf(n){switch(n.kind){case"battery":case"capacitor":return[n.pos,n.neg];case"led":return[n.anode,n.cathode];default:return[n.a,n.b]}}var Qr={columns:30,rows:"abcdefghij",railHoles:25,pitch:2.54};var z1=[10,12,15,18,22,27,33,39,47,56,68,82],k1=[...[1,10,100,1e3,1e4].flatMap(n=>z1.map(e=>e*n)),1e6],uf=["black","brown","red","orange","yellow","green","blue","violet","grey","white"];function df(n){let e=Math.floor(Math.log10(n)+1e-9)-1,t=Math.round(n/10**e);return[uf[Math.floor(t/10)],uf[t%10],uf[e],"gold"]}var ns={};ug(ns,{HIGHLIGHT:()=>su,SHARED:()=>ou,canvasTexture:()=>Mr,disposeTree:()=>gf,insulation:()=>ru,markShared:()=>Tl,metalAluminium:()=>ff,metalSteel:()=>ws,metalTin:()=>ai,plasticBlack:()=>eo,plasticBoard:()=>pf,rubber:()=>mf});var ai=new zt({color:13949149,metalness:1,roughness:.3,name:"tin"}),ws=new zt({color:12107462,metalness:1,roughness:.38,name:"steel"}),ff=new zt({color:14672872,metalness:1,roughness:.25,name:"aluminium"}),pf=new Ft({color:15987179,roughness:.62,clearcoat:.08,name:"board"}),eo=new Ft({color:1842207,roughness:.42,clearcoat:.25,clearcoatRoughness:.4,name:"black"}),mf=new zt({color:2829102,roughness:.85,name:"rubber"}),su=new Re(2854143),Lm=new Map,Y1={red:15020589,black:2302758,yellow:16041008,green:2269274,blue:2781147,orange:15895070,white:15921903};function ru(n){let e=Lm.get(n);return e||(e=new Ft({color:Y1[n]??8947848,roughness:.45,clearcoat:.35,clearcoatRoughness:.35,name:`wire-${n}`}),e.userData.shared=!0,Lm.set(n,e)),e}function Mr(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"));let r=new ln(s);return i&&(r.colorSpace=sn),r.anisotropy=8,r}function Tl(n){return n.userData.shared=!0,n}function gf(n,e=ou){let t=i=>!!i.userData?.shared;n.traverse(i=>{let s=i;s.geometry&&!(i instanceof On)&&!t(s.geometry)&&s.geometry.dispose();let r=s.material?Array.isArray(s.material)?s.material:[s.material]:[];for(let o of r)if(!(e.has(o)||t(o))){for(let a of Object.values(o))a instanceof ri&&!t(a)&&a.dispose();o.dispose()}})}var ou=new Set([ai,ws,ff,pf,eo,mf]);var Xw=Qr.pitch,xf={width:82.5,depth:54.5,height:8.5},Dm=1.2,qw={width:xf.width-2*Dm,depth:xf.depth-2*Dm};var ms=6,wl={side:2.5,height:14},Z1=.8,Nm=new Jt(.64,ms+1,.64);Nm.userData.shared=!0;var Um=new Mn(wl.side,wl.height,wl.side,2,.35);Um.userData.shared=!0;function Fm(n,e,t){let i=n.distanceTo(e),s=t+.2*i,r=new O(0,1,0),o=n.clone().lerp(e,.5).addScaledVector(r,s);return new Hn([n.clone(),n.clone().addScaledVector(r,s*.55),o,e.clone().addScaledVector(r,s*.55),e.clone()],!1,"centripetal")}function yf(n,e,t){let i=new Ve;i.name=`jumper-${n}`;let s=[0,1].map(()=>{let l=new Ve,c=new xe(Nm,ai);c.position.y=-(ms+1)/2+.5,l.add(c);let h=new xe(Um,eo);return h.position.y=wl.height/2+.05,l.add(h),i.add(l),l}),r=new xe(new Vt,ru(n));i.add(r);let o={a:new O,b:new O},a=(l,c)=>{s[0].position.copy(l),s[1].position.copy(c),o.a.copy(l).setY(l.y-ms),o.b.copy(c).setY(c.y-ms);let h=new O(0,wl.height-.5,0);r.geometry.dispose(),r.geometry=new Ii(Fm(l.clone().add(h),c.clone().add(h),4),72,Z1,10,!1)};return a(e,t),{group:i,legTips:o,setEnds:a,setState:()=>{},update:()=>{},dispose:()=>{r.geometry.dispose(),i.removeFromParent()}}}var Om=new zt({color:13949149,metalness:.6,roughness:.3,emissive:su,emissiveIntensity:.9,name:"leg-lit"});function Er(n){let e={...lf},t=n.body.map(s=>s.emissive.clone()),i=new Map;for(let s of Object.values(n.legs))for(let r of s)i.set(r,r.material);return{group:n.group,legTips:n.legTips,setState(s,r=!1){let o=e;if(e={...e,...s},e.highlight!==o.highlight&&n.body.forEach((a,l)=>{e.highlight?a.emissive.copy(su).multiplyScalar(.16):a.emissive.copy(t[l])}),e.legHighlight!==o.legHighlight)for(let[a,l]of Object.entries(n.legs))for(let c of l)c.material=a===e.legHighlight?Om:i.get(c)??ai;n.onState?.(e,o,r)},update(s){n.onUpdate?.(s)},dispose(){n.onDispose?.();for(let[s,r]of i)s.material=r;gf(n.group,new Set([...ou,Om])),n.group.removeFromParent()}}}function Hm(n,e){let t=new Oo,i=n[0].clone();for(let s=1;s<n.length-1;s++){let r=n[s],o=r.clone().sub(n[s-1]).normalize(),a=n[s+1].clone().sub(r).normalize(),l=r.clone().addScaledVector(o,-e),c=r.clone().addScaledVector(a,e);t.add(new zr(i,l)),t.add(new Ws(l,r.clone(),c)),i=c}return t.add(new zr(i,n[n.length-1].clone())),t}var $1=null,J1=()=>$1??=Tl(Mr(64,64,n=>{let e=n.createRadialGradient(32,32,2,32,32,32);e.addColorStop(0,"rgba(120,118,115,0.85)"),e.addColorStop(.5,"rgba(140,138,134,0.35)"),e.addColorStop(1,"rgba(150,148,144,0)"),n.fillStyle=e,n.fillRect(0,0,64,64)})),Bm=1.8;function ia(n,e,t=1){let i=new Ve;i.position.copy(e),n.add(i);let s=Array.from({length:14},(o,a)=>{let l=new Bn({map:J1(),transparent:!0,depthWrite:!1,opacity:0}),c=new On(l);return i.add(c),{s:c,m:l,delay:a*.05,v:new O((Math.random()-.5)*3,6+Math.random()*5,(Math.random()-.5)*3).multiplyScalar(t),spin:Math.random()}}),r=0;return{update(o){r+=o;for(let a of s){let l=r-a.delay;if(l<0)continue;let c=l/Bm;a.s.position.copy(a.v).multiplyScalar(l*(1-.35*c)),a.s.scale.setScalar(t*(1.5+7*c)),a.m.opacity=Math.max(0,c<.12?c/.12:1-(c-.12)/.88)*.8,a.m.rotation=a.spin+l*.6}return r<Bm+.7},dispose(){s.forEach(o=>o.m.dispose()),i.removeFromParent()}}}var to=class{list=[];add(e){this.list.push(e)}update(e){this.list=this.list.filter(t=>{let i=t.update(e);return i||t.dispose(),i})}dispose(){this.list.forEach(e=>e.dispose()),this.list=[]}};var K1={red:13111324,yellow:15773184,green:959816,blue:1788120,white:15659770},au={red:16726830,yellow:16765498,green:4587386,blue:5211903,white:16777215},Rl={anode:28,cathode:26},Rs=2.54,Xn={r:2.9,h:1,flat:2.45},As={r:2.5,h:5.3},zm=n=>{let e=new Jt(.5,n,.5);return e.translate(0,-n/2,0),e};function j1(){let n=new oi,e=Math.acos(Xn.flat/Xn.r);n.absarc(0,0,Xn.r,e,Math.PI*2-e,!1),n.lineTo(Xn.flat,Xn.r*Math.sin(e));let t=new Es(n,{depth:Xn.h,bevelEnabled:!0,bevelThickness:.12,bevelSize:.12,bevelSegments:3,curveSegments:48});return t.rotateX(-Math.PI/2),t.translate(0,.12,0),t}function Q1(){let n=[new De(.001,Xn.h),new De(As.r,Xn.h)];n.push(new De(As.r,Xn.h+As.h));for(let e=1;e<=16;e++){let t=e/16*Math.PI/2;n.push(new De(As.r*Math.cos(t)+.001,Xn.h+As.h+As.r*Math.sin(t)))}return new ji(n,48)}var eE=null,tE=()=>eE??=Tl(Mr(128,128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.25,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}));function Al(n){let e=new Ve;e.name=`led-${n}`;let t=new Re(K1[n]),i=new Ft({color:t,roughness:.12,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:n==="white"?.6:.9,emissive:new Re(au[n]),emissiveIntensity:0,depthWrite:!1,name:"epoxy"}),s=new xe(j1(),i);s.renderOrder=2,e.add(s);let r=new xe(Q1(),i);r.renderOrder=2,e.add(r);let o=new Ve;e.add(o);let a=new xe(new Jt(.9,4.4,.45),ws);a.position.set(Rs/2-.35,Xn.h+2,0),o.add(a);let l=new xe(new rn(.8,.5,.6,20,1,!0),ws);l.position.set(Rs/2-.55,Xn.h+4.45,0),o.add(l);let c=new xe(new Jt(.5,4.2,.45),ws);c.position.set(-Rs/2+.3,Xn.h+1.9,0),o.add(c);let h=new xe(new Jt(.32,.12,.32),new zt({color:2763306,emissive:new Re(au[n]),emissiveIntensity:0}));h.position.set(Rs/2-.55,Xn.h+4.55,0),o.add(h);let u=new xe(new Ii(new Ws(new O(Rs/2-.55,Xn.h+4.6,0),new O(0,Xn.h+5.6,0),new O(-Rs/2+.3,Xn.h+4,0)),16,.03,4),ai);o.add(u);let d=new xe(zm(Rl.anode),ai);d.position.x=-Rs/2,e.add(d);let f=new xe(zm(Rl.cathode),ai);f.position.x=Rs/2,e.add(f);let y={anode:new O(-Rs/2,-Rl.anode,0),cathode:new O(Rs/2,-Rl.cathode,0)},_=new On(new Bn({map:tE(),color:au[n],transparent:!0,depthWrite:!1,blending:An,opacity:0}));_.position.y=Xn.h+As.h+.6,e.add(_);let p=new xe(new Ii(new Hn([[.4,9,.6],[1.2,8.1,1.7],[1.9,7,1.4],[2.3,5.6,1],[2.5,4.6,.3]].map(b=>new O(b[0],b[1],b[2]))),24,.11,5),new zt({color:1708556,roughness:.9}));p.visible=!1,e.add(p);let m=new xe(new _n(As.r+.03,32,10,0,Math.PI*2,0,Math.PI*.42),new zt({color:1313800,roughness:.95,transparent:!0,opacity:.85}));m.position.y=Xn.h+As.h,m.visible=!1,e.add(m);let v=new to,w=0,M=0;return Er({group:e,legTips:y,legs:{anode:[d],cathode:[f]},body:[],onState(b,g,S){M=b.damaged?0:b.brightness,i.color.copy(t).multiplyScalar(b.damaged?.2:1),i.roughness=b.damaged?.6:.12,p.visible=b.damaged,m.visible=b.damaged,b.damaged&&!g.damaged&&!S&&v.add(ia(e,new O(0,Xn.h+As.h+2,0),1)),i.emissive.set(b.highlight&&!M?2854143:au[n]),b.highlight&&!M&&(i.emissiveIntensity=.15)},onUpdate(b){w+=b;let g=M*(1+.015*Math.sin(w*47));(g>0||i.emissiveIntensity>0)&&(i.emissiveIntensity=g>0?.15+g*.95:i.emissive.getHex()===2854143?.15:0,i.opacity=g>0?.9+.08*g:n==="white"?.6:.9,h.material.emissiveIntensity=g*6),_.material.opacity=Math.min(.85,g*.95),_.scale.setScalar(8+22*g),v.update(b)},onDispose(){v.dispose(),_.material.dispose()}})}var Cl=6.3;function nE(n){let e=Math.abs(n)/(Cl/2);return e>.94?1.2*Math.sqrt(Math.max(0,1-((e-.94)/.06)**2))*.9+.12:e>.62?1.2:e>.5?1+.2*(.5-.5*Math.cos(Math.PI*(e-.5)/.12)):1}function km(n,e,t,i){let s=[];for(let o=0;o<=i;o++){let a=n+(e-n)*(o/i);s.push(new De(Math.max(.001,nE(a)*t),a))}let r=new ji(s,40);return r.rotateZ(-Math.PI/2),r}var iE={black:1776411,brown:8011031,red:13773346,orange:15759890,yellow:16109337,green:2398780,blue:2381769,violet:8077252,grey:9079434,white:15987696},Gm=new Map,sE=n=>{let e=Gm.get(n);return e||(e=n==="gold"?new Ft({color:14198330,metalness:.85,roughness:.35,name:"band-gold"}):new Ft({color:iE[n],roughness:.5,clearcoat:.3,name:`band-${n}`}),e.userData.shared=!0,Gm.set(n,e)),e},lu=9.4;function _f(n,e=4){let t=Math.max(3,Math.min(8,e))*Qr.pitch,i=t/2,s=new Ve;s.name=`resistor-${n}`;let r=new Ft({color:14468506,roughness:.55,clearcoat:.25,clearcoatRoughness:.5,name:"resistor-body"}),o=new xe(km(-Cl/2,Cl/2,1,80),r);s.add(o);let[a,l,c,h]=df(n),u=[[a,-2.15],[l,-1.3],[c,-.45],[h,2.15]].map(([M,R])=>{let b=new xe(km(R-.3,R+.3,1.012,6),sE(M));return s.add(b),b}),d=u.map(M=>M.material),f=new Ft({color:2759184,roughness:.95,name:"scorched"}),y=Math.min(.9,i-Cl/2-.15),_=M=>new xe(new Ii(Hm([new O(M*(Cl/2-.4),0,0),new O(M*i,0,0),new O(M*i,-lu,0)],y),48,.3,8),ai),p=_(-1),m=_(1);s.add(p,m);let v={a:new O(-i,-lu,0),b:new O(i,-lu,0)},w=new to;return Er({group:s,legTips:v,legs:{a:[p],b:[m]},body:[r],onState(M,R,b){r.color.set(M.damaged?3810326:14468506),r.roughness=M.damaged?.95:.55,r.clearcoat=M.damaged?0:.25,u.forEach((g,S)=>{g.material=M.damaged?f:d[S]}),M.damaged&&!R.damaged&&!b&&w.add(ia(s,new O(0,1.5,0),.8))},onUpdate:M=>w.update(M),onDispose(){w.dispose(),f.dispose()}})}var cu=Qr.pitch,is={w:6,h:3.4,d:6},rE={black:2763310,red:14693935,blue:3107800,yellow:15909166},Vm=.6;function vf(n="black"){let e=new Ve;e.name=`button-${n}`;let t=new O(cu,0,1.5*cu),i=new xe(new Mn(is.w,is.h,is.d,3,.35),eo);i.position.set(t.x,is.h/2+.25,t.z),e.add(i);let s=new xe(new Jt(is.w+.1,.22,is.d+.1),ws);s.position.set(t.x,is.h+.36,t.z),e.add(s);for(let d of[-1,1]){let f=new xe(new Jt(.2,2.2,1.6),ws);f.position.set(t.x+d*(is.w/2+.1),is.h-.6,t.z),e.add(f)}let r=new Ft({color:rE[n],roughness:.35,clearcoat:.5,clearcoatRoughness:.3,name:"button-cap"}),o=new Ve;o.position.set(t.x,is.h+.47,t.z),e.add(o);let a=new xe(new rn(1.75,1.75,1.3,40),r);a.position.y=.65,o.add(a);let l=new xe(new _n(1.75,40,10,0,Math.PI*2,0,Math.PI*.18),r);l.position.y=1.3-1.75*Math.cos(Math.PI*.18),o.add(l);let c={},h={},u=[["1",0,0],["2",0,3],["3",2,0],["4",2,3]];for(let[d,f,y]of u){let _=f*cu,p=y*cu,m=y===0?-1:1,v=t.z+m*(is.d/2-.2),w=.9,M=new xe(new Jt(.7,.3,Math.abs(p-v)+.3),ai);M.position.set(_,w,(p+v)/2),e.add(M);let R=new xe(new Jt(.7,w+ms+.15,.3),ai);R.position.set(_,(w-ms)/2,p),e.add(R),c[d]=[M,R],h[d]=new O(_,-ms,p)}return Er({group:e,legTips:h,legs:c,body:[r],onState(d){o.position.y=is.h+.47-(d.pressed?Vm:0)}})}var Wm={volts:3,internalOhms:50},sa={w:28,h:4.4,d:36},Mf=12,Ef=3.2;function oE(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d"),t=e.createRadialGradient(200,190,20,256,256,256);t.addColorStop(0,"#f4f6f9"),t.addColorStop(.7,"#cfd4db"),t.addColorStop(1,"#a9b0ba"),e.fillStyle=t,e.beginPath(),e.arc(256,256,256,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(80, 88, 100, .35)",e.lineWidth=10,e.beginPath(),e.arc(256,256,226,0,Math.PI*2),e.stroke(),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#e3262d",e.font="800 150px Poppins, Arial, sans-serif",e.fillText("+",256,112),e.fillStyle="#4b5361",e.font="800 150px Poppins, Arial, sans-serif",e.fillText("3V",256,290),e.fillStyle="#6b7380",e.font="700 56px Poppins, Arial, sans-serif",e.fillText("CR2032",256,400);let i=new ln(n);return i.colorSpace=sn,i.anisotropy=8,i}function hu(){let n=[],e=a=>(n.push(a),a),t=new Ve;t.name="coin-cell";let i=new xe(e(new Mn(sa.w,sa.h,sa.d,4,2)),ns.plasticBlack);i.position.y=sa.h/2,t.add(i);let s=new xe(e(new rn(Mf,Mf,Ef,64,1,!0)),ns.metalSteel);s.position.y=sa.h+Ef/2,t.add(s);let r=new xe(e(new Vs(Mf,64)),e(new Ft({map:e(oE()),metalness:.6,roughness:.32,clearcoat:.3})));r.rotation.x=-Math.PI/2,r.position.y=sa.h+Ef+.01,t.add(r);let o=e(new Jt(6,.8,10));for(let a of[-1,1]){let l=new xe(o,ns.metalTin);l.position.set(0,.5,a*21),t.add(l)}return t.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),{group:t,dispose(){n.forEach(a=>a.dispose()),t.removeFromParent()}}}var vt=(n=0,e=0,t=0)=>new O(n,e,t),ra=(n,e,t)=>Math.max(e,Math.min(t,n)),aE=n=>n*n*(3-2*n),Sf=n=>1-(1-n)**3,Xm=n=>n*n*n,Lt={x:62,z:32},bf=3.4,lE=2.6,li={battery:{at:vt(-Lt.x,0,0),gap:[vt(-Lt.x,0,-25),vt(-Lt.x,0,25)],box:[30,62]},wire:{at:vt(0,0,-Lt.z),gap:[vt(-17,0,-Lt.z),vt(17,0,-Lt.z)],box:[46,18]},led:{at:vt(Lt.x,0,0),gap:[vt(Lt.x,0,-3.3),vt(Lt.x,0,3.3)],box:[22,28]}},js={at:vt(0,0,Lt.z),half:11},Tf={wide:{battery:vt(136,0,-26),wire:vt(136,0,2),led:vt(136,0,28),panel:[104,-48,64,96]},tall:{battery:vt(-46,0,64),wire:vt(4,0,64),led:vt(48,0,64),panel:[-80,48,160,32]}},Sr={x0:-Lt.x-50,x1:Lt.x+34,z0:-Lt.z-22,z1:Lt.z+34},oa=["battery","wire","led"],cE=[[vt(-Lt.x,0,-25),vt(-Lt.x,0,-Lt.z),vt(-17,0,-Lt.z)],[vt(17,0,-Lt.z),vt(Lt.x,0,-Lt.z),vt(Lt.x,0,-3.3)],[vt(Lt.x,0,3.3),vt(Lt.x,0,Lt.z),vt(js.half,0,Lt.z)],[vt(-js.half,0,Lt.z),vt(-Lt.x,0,Lt.z),vt(-Lt.x,0,25)]];function Rf(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new ln(i);return s.colorSpace=sn,s.anisotropy=8,s}var Ui={x0:-120,x1:120,z0:-60,z1:56};function hE(){let e=(Ui.x1-Ui.x0)*8,t=(Ui.z1-Ui.z0)*8,i=r=>(r-Ui.x0)*8,s=r=>(r-Ui.z0)*8;return Rf(e,t,r=>{let o=(a,l,c,h,u)=>{r.beginPath(),r.roundRect(a,l,c,h,u)};r.setLineDash([24,2.2*8]),r.lineWidth=1.1*8,r.strokeStyle="#94a0b4";for(let a of Object.values(li)){let[l,c]=a.box;o(i(a.at.x-l/2),s(a.at.z-c/2),l*8,c*8,32),r.stroke()}r.setLineDash([]),r.textAlign="center",r.textBaseline="middle",r.fillStyle="#5f6878",r.font="800 48px Poppins, Arial, sans-serif",r.fillText("BATTERY",i(-Lt.x-34),s(0)),r.fillText("WIRE",i(0),s(-Lt.z-15)),r.fillText("LED",i(Lt.x+22),s(0)),r.fillText("SWITCH",i(0),s(Lt.z+13)),r.font="800 64px Poppins, Arial, sans-serif",r.fillStyle="#e3262d",r.fillText("+",i(-Lt.x-9),s(-24)),r.fillText("+",i(Lt.x+9),s(-6)),r.fillStyle="#4b5361",r.fillText("\u2212",i(-Lt.x-9),s(24)),r.fillText("\u2212",i(Lt.x+9),s(6))})}var uE=()=>{let n=Rf(64,64,e=>{e.fillStyle="#ffffff",e.fillRect(0,0,64,64),e.fillStyle="#dde2ea",e.beginPath(),e.arc(32,32,4.5,0,Math.PI*2),e.fill()});return n.wrapS=n.wrapT=pr,n.repeat.set(250,250),n},dE=(n,e)=>Rf(n*8,e*8,t=>{t.fillStyle="#eef1f6",t.beginPath(),t.roundRect(0,0,n*8,e*8,72),t.fill(),t.fillStyle="#9ca5b4",t.font="800 40px Poppins, Arial, sans-serif",t.textAlign="left",t.textBaseline="top",t.fillText("PARTS",40,30)}),wf=class{constructor(e){this.pts=e,this.cum=[0];for(let t=1;t<e.length;t++)this.cum.push(this.cum[t-1]+e[t].distanceTo(e[t-1]))}get length(){return this.cum[this.cum.length-1]||0}at(e,t){let i=this.cum,s=i.length,r=i[s-1];e=(e%r+r)%r;let o=0,a=s-1;for(;a-o>1;){let l=o+a>>1;i[l]<=e?o=l:a=l}return t.lerpVectors(this.pts[o],this.pts[a],(e-i[o])/(i[a]-i[o]||1))}};function fE(n,{theme:e="orange",still:t=!1,onEvent:i=()=>{}}={}){let s=Kn[e]??Kn.orange,r=Mi(n),o=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;r.setPixelRatio(Math.min(devicePixelRatio,2));let a=[],l=z=>(a.push(z),z),c=new Fn;c.environment=r.env,c.environmentIntensity=.85;let h=new vn("#ffffff",1.6),u=new vn(s.rim,.5);h.position.set(-60,220,90),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.radius=6,h.shadow.normalBias=.5,h.shadow.bias=-5e-4,Object.assign(h.shadow.camera,{left:-140,right:140,top:130,bottom:-130,near:20,far:500}),u.position.set(90,120,-140),c.add(new Vn("#ffffff","#ffe8d2",.6),h,u);let d=z=>z.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),f=new xe(l(new fn(2e3,2e3)),l(new zt({map:l(uE()),roughness:.9})));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,c.add(f);let y=new xe(l(new fn(Ui.x1-Ui.x0,Ui.z1-Ui.z0)),l(new zt({map:l(hE()),transparent:!0,roughness:.8,depthWrite:!1})));y.rotation.x=-Math.PI/2,y.position.set((Ui.x0+Ui.x1)/2,.03,(Ui.z0+Ui.z1)/2),y.receiveShadow=!0,c.add(y);let _={};for(let[z,x]of Object.entries(Tf)){let[P,k,G,X]=x.panel,me=new xe(l(new fn(G,X)),l(new zt({map:l(dE(G,X)),transparent:!0,roughness:.8,depthWrite:!1})));me.rotation.x=-Math.PI/2,me.position.set(P+G/2,.05,k+X/2),me.receiveShadow=!0,me.visible=!1,c.add(me),_[z]=me}let p="wide",m=Tf.wide,v=1,w=l(new zt({color:"#2f3542",roughness:.5,emissive:"#ffb000",emissiveIntensity:0})),M=l(new rn(bf/2,bf/2,.6,24));for(let z of cE)for(let x=0;x<z.length;x++){let P=new xe(M,w);if(P.position.copy(z[x]).setY(.3),P.receiveShadow=!0,c.add(P),x===z.length-1)break;let k=z[x],G=z[x+1],X=k.distanceTo(G),me=new xe(l(new Jt(X,.6,bf)),w);me.position.copy(k).lerp(G,.5).setY(.3),me.rotation.y=-Math.atan2(G.z-k.z,G.x-k.x),me.receiveShadow=!0,c.add(me)}let R=l(new rn(3.1,3.1,.9,28)),b=[];for(let[z,x]of Object.entries(li))for(let P of x.gap){let k=new xe(R,l(new zt({color:"#d4d8dd",metalness:1,roughness:.3,emissive:"#22c55e",emissiveIntensity:0})));k.position.copy(P).setY(.45),c.add(k),b.push({m:k,id:z,flash:0})}for(let z of Object.values(li)){let[x,P]=z.box;z.glow=l(new Ut({color:"#1c9bf0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));let k=new xe(l(new fn(x+4,P+4)),z.glow);k.rotation.x=-Math.PI/2,k.position.copy(z.at).setY(.08),c.add(k),z.on=0,z.want=0,z.near=0}let g={closed:!1,angle:.95,glow:0,busy:!1},S=new Ve;S.position.copy(js.at),c.add(S);let C=new xe(l(new Mn(30,2.4,9,3,1)),l(new Ft({color:"#ffffff",roughness:.45,clearcoat:.4})));C.position.y=1.2,S.add(C);let I=l(new Mn(3.2,7,4.2,2,.6)),N=new xe(I,ns.metalSteel);N.position.set(-js.half,5.5,0),S.add(N);let B=new xe(I,ns.metalSteel);B.position.set(js.half,5.5,0),S.add(B);let U=new Ve;U.position.set(-js.half,7.6,0),S.add(U);let D=new xe(l(new Mn(js.half*2+2,1.1,2.6,2,.4)),ns.metalAluminium);D.position.x=js.half,U.add(D);let K=l(new Ft({color:"#e3262d",roughness:.35,clearcoat:.6,emissive:"#ff6a4a",emissiveIntensity:0})),Y=new xe(l(new Ai(2.2,5,8,20)),K);Y.rotation.z=Math.PI/2,Y.position.set(js.half*2+4.5,0,0),U.add(Y);let ne=new xe(l(new Jt(46,30,22)),l(new Ut({visible:!1})));ne.position.set(3,10,0),S.add(ne),d(S);let ue={},se=l(new _n(1,12,10)),oe=l(new Ut({visible:!1}));function ye(z,x,P,k,G){let X=new Ve;X.add(x),c.add(X);let me=new xe(se,oe);me.scale.setScalar(P),me.position.y=4,X.add(me);let ge={id:z,g:X,obj:x,grab:me,placedTurn:k,trayTurn:G,state:"tray",pos:m[z].clone(),turn:G,hover:0,pop:0,bob:Math.random()*6};return ue[z]=ge,ge}let Be=hu();d(Be.group),ye("battery",Be.group,26,0,Math.PI/2);let Ze=new Ve;{let k=ns.insulation("yellow"),G=new Hn([vt(-17+4.5,1.7,0),vt(-7,1.7+2.2,-3.5),vt(0,1.7+3,-4.5),vt(7,1.7+2.2,-3.5),vt(17-4.5,1.7,0)],!1,"centripetal");Ze.add(new xe(l(new Ii(G,48,1.7,14,!1)),k));let X=l(new _n(1.7,14,10)),me=l(new rn(.75,.75,4.5+.6,12));for(let ge of[-1,1]){let Ne=new xe(X,k);Ne.position.set(ge*(17-4.5),1.7,0),Ze.add(Ne);let Ge=new xe(me,ns.metalTin);Ge.rotation.z=Math.PI/2,Ge.position.set(ge*(17-4.5/2),.9,0),Ze.add(Ge)}d(Ze)}ye("wire",Ze,22,0,0);let ae=Al("red");ae.group.scale.setScalar(lE),ae.group.position.y=1.2,d(ae.group),ae.group.traverse(z=>{z.isMesh&&z.geometry?.parameters?.height>=20&&(z.scale.y=.06)}),ye("led",ae.group,20,-Math.PI/2,-Math.PI/2);let Se=new Qi("#ff3b2e",0,110,1.6);Se.position.set(Lt.x,26,0),c.add(Se);let be=new xe(l(new Xs(14,16.5,48)),l(new Ut({color:"#1c9bf0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1})));be.rotation.x=-Math.PI/2,be.position.y=.12,c.add(be);let Oe=z=>{z.g.position.copy(z.pos),z.g.rotation.y=z.turn,z.g.scale.setScalar(1+.07*z.hover+.1*z.pop)};Object.values(ue).forEach(Oe);let Le=new wf([vt(-Lt.x,0,-25),vt(-Lt.x,0,-Lt.z),vt(Lt.x,0,-Lt.z),vt(Lt.x,0,Lt.z),vt(-Lt.x,0,Lt.z),vt(-Lt.x,0,25),vt(-Lt.x,0,-25)].map(z=>z.setY(1.6))),je=54,pt=l(new Ut({color:"#ffc21a",toneMapped:!1,transparent:!0})),He=new zn(l(new _n(1.25,12,10)),pt,je);He.frustumCulled=!1,He.visible=!1,c.add(He);let $e=new $t,Je=vt(),he=null,Me=null,Ue=0,ke=!1,Ae=!1,Xe=z=>ue[z].state==="in",Ye=()=>oa.every(Xe);function rt(){let z=[{kind:"switch",id:"sw",a:"S1",b:"S2",closed:g.closed},{kind:"wire",id:"l1",a:"P",b:"WA"},{kind:"wire",id:"l2",a:"WB",b:"LA"},{kind:"wire",id:"l3",a:"LK",b:"S1"},{kind:"wire",id:"l4",a:"S2",b:"N"}];return Xe("battery")&&z.push({kind:"battery",id:"bat",pos:"P",neg:"N",...Wm}),Xe("wire")&&z.push({kind:"wire",id:"w",a:"WA",b:"WB"}),Xe("led")&&z.push({kind:"led",id:"led",anode:"LA",cathode:"LK",color:"red"}),z}let ct=z=>{he=new bl(rt(),z),Me=he.solve()},qe=[],q=(z,x,P)=>{qe.push({t:0,dur:z,fn:x,done:P})},Dt=(z,x)=>q(z,()=>{},x);function ft(z){let x=li[z.id],P=z.pos.clone(),k=x.at.clone().setY(10),G=z.turn;z.state="fly",q(.16,X=>{let me=Sf(X);z.pos.lerpVectors(P,k,me),z.turn=G+(z.placedTurn-G)*me},()=>q(.12,X=>{z.pos.lerpVectors(k,x.at,Xm(X))},()=>{z.pos.copy(x.at),z.turn=z.placedTurn,z.state="in",z.pop=1,x.want=0,b.filter(X=>X.id===z.id).forEach(X=>{X.flash=1}),wn(.7),ct(he.getState()),i("placed",z.id),Ye()&&!Ae&&(Ae=!0,Dt(.4,()=>i("ready")))}))}function ot(z){let x=li[z.id],P=z.pos.clone(),k=x.at.clone().setY(10),G=z.turn;z.state="fly",x.want=1,q(.6,X=>{let me=aE(X);z.pos.lerpVectors(P,k,me),z.pos.y+=22*Math.sin(Math.PI*X),z.turn=G+(z.placedTurn-G)*me},()=>ft(z))}function Ie(z){let x=z.pos.clone(),P=m[z.id].clone(),k=z.turn;z.state="fly",q(.45,G=>{let X=Sf(G);z.pos.lerpVectors(x,P,X),z.pos.y+=12*Math.sin(Math.PI*G),z.turn=k+(z.trayTurn-k)*X},()=>{z.state="tray"})}function j(z=!g.closed){if(!Ye()||g.busy)return;g.busy=!0;let x=g.angle,P=z?0:.95;q(.24,k=>{g.angle=x+(P-x)*(z?Xm(k):Sf(k))},()=>{g.angle=P,g.closed=z,g.busy=!1,wn(z?.9:.4),ct(he.getState()),i("switch",z?"on":"off")})}let $=new Vr,te=new De,T=new zi(vt(0,1,0),0),E=vt(),H=z=>{let x=n.getBoundingClientRect();te.set((z.clientX-x.left)/x.width*2-1,1-(z.clientY-x.top)/x.height*2),$.setFromCamera(te,de)},ce=(z=0)=>(T.constant=-z,$.ray.intersectPlane(T,E)?E:null),ee={x:0,y:0},le=null,re=null,L=null,F=null;function ie(){for(let z of Object.values(ue))if(z.state==="tray"&&$.intersectObject(z.grab).length)return{kind:"part",p:z};return Ye()&&$.intersectObject(ne).length?{kind:"switch"}:null}let A=(z,x)=>{let P=null,k=1e9;for(let[G,X]of Object.entries(li)){if(Xe(G))continue;let me=Math.hypot((z-X.at.x)/(X.box[0]/2+10),(x-X.at.z)/(X.box[1]/2+10));me<k&&(k=me,P=G)}return P&&k<1?P:null};function V(z){if(!t&&(H(z),L={x:z.clientX,y:z.clientY,moved:0},F=ie(),F?.kind==="part")){let x=F.p;x.state="drag",re={p:x,to:x.pos.clone().setY(14),over:null},li[x.id].want=1,n.setPointerCapture(z.pointerId),n.style.cursor="grabbing",i("grab",x.id)}}function Z(z){let x=n.getBoundingClientRect();if(ee.x=ra((z.clientX-x.left)/x.width*2-1,-1,1),ee.y=ra((z.clientY-x.top)/x.height*2-1,-1,1),L&&(L.moved=Math.max(L.moved,Math.hypot(z.clientX-L.x,z.clientY-L.y))),H(z),re){let P=ce(8);if(!P)return;let k=ra(P.x,-160,160),G=ra(P.z,-90,100),X=A(k,G),me=X===re.p.id;re.to.set(me?li[X].at.x:k,me?7:14,me?li[X].at.z:G),me&&re.over!==X&&i("near",re.p.id),re.over=X,li[re.p.id].near=me?1:0;return}z.pointerType!=="touch"&&(le=t?null:ie(),n.style.cursor=le?le.kind==="part"?"grab":"pointer":"")}function fe(z){let x=!L||L.moved<6;if(L=null,re){let{p:k,over:G}=re;re=null,n.style.cursor="",li[k.id].near=0,G===k.id?ft(k):x?ot(k):(li[k.id].want=0,Ie(k),G?i("wrong",G):i("drop",k.id));return}if(!x||!F)return;H(z);let P=ie();P?.kind===F.kind&&(P.kind==="switch"&&j(),F=null)}function pe(){re||(le=null,n.style.cursor="")}n.addEventListener("pointerdown",V),n.addEventListener("pointermove",Z),n.addEventListener("pointerup",fe),n.addEventListener("pointercancel",fe),n.addEventListener("pointerleave",pe);let de=new en(24,1,1,4e3),Fe=vt(),st=vt(),Te=vt(0,1,0),We=vt(),Ce=vt(),_e=vt(),et=null,Bt=!1,qt=()=>Object.values(ue).some(z=>z.state!=="in");function cn(){let z=[[Sr.x0,Sr.z0],[Sr.x1,Sr.z0],[Sr.x0,Sr.z1],[Sr.x1,Sr.z1]];if(qt()){let[Ge,tt,mt,Tt]=m.panel;z.push([Ge,tt],[Ge+mt,tt],[Ge,tt+Tt],[Ge+mt,tt+Tt])}let x=z.map(([Ge,tt])=>vt(Ge,0,tt)),P=new vi;x.forEach(Ge=>P.expandByPoint(Ge));let k=P.getCenter(vt()).setY(0),G=(Bt?62:55)*Math.PI/180;st.set(0,Math.sin(G),Math.cos(G));let X=Math.tan(de.fov*Math.PI/360)*.95,me=X*de.aspect*.97,ge=40,Ne=5e3;for(let Ge=0;Ge<30;Ge++){let tt=(ge+Ne)/2;de.position.copy(k).addScaledVector(st,tt),de.lookAt(k),de.updateMatrixWorld(),x.every(Tt=>{Fe.copy(Tt).applyMatrix4(de.matrixWorldInverse);let nt=-Fe.z;return nt>0&&Math.abs(Fe.x)/nt<=me&&Math.abs(Fe.y)/nt<=X})?Ne=tt:ge=tt}return{look:k,pos:k.clone().addScaledVector(st,Ne)}}let Gt={pos:vt(),look:vt(),vp:vt(),vl:vt(),lean:vt(),vlean:vt(),dolly:0,shake:0,set:!1,focus:null,focusUntil:0},Un=(z,x,P,k,G)=>{for(let X=0,me=Math.ceil(G/.008);X<me;X++){let ge=G/me;x.addScaledVector(Fe.copy(P).sub(z).multiplyScalar(k*k).addScaledVector(x,-2*k),ge),z.addScaledVector(x,ge)}},wn=(z=1)=>{o||(Gt.shake=Math.max(Gt.shake,z))},qn=(z,x)=>{Gt.focus=z.clone(),Gt.focusUntil=Ke+x};function ve(){let z=n.clientWidth,x=n.clientHeight;if(!z||!x)return;r.setSize(z,x,!1),de.aspect=z/x,Bt=de.aspect<1.25;let P=Bt?"tall":"wide";if(P!==p||!_[P].visible){p=P,m=Tf[P],_.wide.visible=P==="wide",_.tall.visible=P==="tall";for(let k of Object.values(ue))k.state==="tray"&&k.pos.copy(m[k.id])}de.fov=Bt?28:22,de.updateProjectionMatrix(),et=cn(),Gt.set||(Gt.set=!0,Gt.look.copy(et.look),Gt.pos.copy(et.pos),o||Gt.pos.sub(et.look).multiplyScalar(1.3).applyAxisAngle(Te,.3).add(et.look)),Pe(0)}function Pe(z){_e.set(0,0,0);let x=0;if(re?(_e.copy(re.p.pos).sub(et.look).multiplyScalar(.12),x=.06):Gt.focus&&Ke<Gt.focusUntil?(_e.copy(Gt.focus).sub(et.look).multiplyScalar(.3),x=.16):le?.kind==="part"&&(_e.copy(le.p.pos).sub(et.look).multiplyScalar(.04),x=.02),_e.y=0,o&&(_e.multiplyScalar(.3),x*=.3),z>0&&(Un(Gt.lean,Gt.vlean,_e,3,z),Gt.dolly+=(x-Gt.dolly)*(1-Math.exp(-3.5*z)),Un(Gt.look,Gt.vl,et.look,o?6:2.4,z),Un(Gt.pos,Gt.vp,et.pos,o?6:2.4,z)),Ce.copy(Gt.look).add(Gt.lean),We.copy(Gt.pos).sub(Gt.look).multiplyScalar(1-Gt.dolly),o||We.applyAxisAngle(Te,.018*Math.sin(Ke*.3)+ee.x*.03),de.position.copy(Ce).add(We),Gt.shake>.001){let k=Gt.shake*.8;de.position.x+=k*Math.sin(Ke*47),de.position.z+=k*Math.sin(Ke*39+1),Gt.shake*=Math.exp(-9*z)}de.lookAt(Ce);let P=We.length();de.near=P/10,de.far=P*4,de.updateProjectionMatrix(),de.updateMatrixWorld()}let Ke=0,xt=0,_t=0;function Qe(z){Ke+=z;for(let ge=qe.length-1;ge>=0;ge--){let Ne=qe[ge];Ne.t+=z;let Ge=Math.min(1,Ne.t/Ne.dur);Ne.fn(Ge),Ge>=1&&(qe.splice(ge,1),Ne.done?.())}for(let ge of Object.values(ue)){ge.state==="drag"&&(ge.pos.lerp(re.to,1-Math.exp(-18*z)),ge.turn+=((re.over===ge.id?ge.placedTurn:ge.trayTurn)-ge.turn)*(1-Math.exp(-10*z))),ge.state==="tray"&&!o&&(ge.pos.y=1.2*Math.max(0,Math.sin(Ke*2.6+ge.bob))**2);let Ne=le?.kind==="part"&&le.p===ge||ge.state==="drag"?1:0;ge.hover+=(Ne-ge.hover)*(1-Math.exp(-12*z)),ge.pop=Math.max(0,ge.pop-z*4),Oe(ge)}let x=qt();(x?1:0)!==Math.round(v)&&(v===0||v===1)&&(et=cn()),v+=((x?1:0)-v)*(1-Math.exp(-4*z)),Math.abs(v-(x?1:0))<.01&&(v=x?1:0),_[p].material.opacity=v;let P=re?null:oa.find(ge=>ue[ge].state==="tray");be.material.opacity=P?.55+.35*Math.sin(Ke*4):Math.max(0,be.material.opacity-z*3),P&&(be.position.x=ue[P].pos.x,be.position.z=ue[P].pos.z,be.scale.setScalar(1+.08*Math.sin(Ke*4)));for(let ge of oa)!re&&li[ge].want<1&&(li[ge].want=ge===P?.6:0);for(let ge of Object.values(li))ge.on+=(ge.want-ge.on)*(1-Math.exp(-8*z)),ge.glow.opacity=ge.on*(.1+.07*Math.sin(Ke*5)+.2*ge.near);for(let ge of b)ge.flash=Math.max(0,ge.flash-z*2.2),ge.m.material.emissiveIntensity=ge.flash*1.4;U.rotation.z=g.angle;let k=Ae&&!g.closed;g.glow+=((k?1:0)-g.glow)*(1-Math.exp(-6*z)),K.emissiveIntensity=g.glow*(.3+.35*Math.sin(Ke*6)),S.scale.setScalar(1+.05*(le?.kind==="switch"?1:0)+.03*g.glow*Math.max(0,Math.sin(Ke*6))),Me=he.step(z);let G=Me.elements.led,X=G&&!G.damaged?G.brightness??0:0;Ue+=(X-Ue)*(1-Math.exp(-(X>Ue?7:12)*z)),ae.setState({brightness:Ue,damaged:!!G?.damaged}),ae.update(z),Se.intensity=Ue*3200,!ke&&X>.3&&(ke=!0,wn(.5),qn(li.led.at,1.6),i("lit"));let me=G&&!G.damaged?G.current:0;if(xt+=((me>.002?1:0)-xt)*(1-Math.exp(-5*z)),w.emissiveIntensity=xt*.6,He.visible=xt>.02,pt.opacity=xt,He.visible){_t=(_t+z*.06*ra(me/.015,.3,3))%1;for(let ge=0;ge<je;ge++)Le.at((_t+ge/je)*Le.length,Je),$e.position.copy(Je),$e.scale.setScalar(.85+.2*Math.sin(Ke*6+ge)),$e.updateMatrix(),He.setMatrixAt(ge,$e.matrix);He.instanceMatrix.needsUpdate=!0}Pe(z),c.updateMatrixWorld(!0)}let on=0,bn=!1,kn=0,Qn=!0,Oi=z=>{let x=ra((z-on)/1e3,0,.05);on=z,r.ready&&Qe(x),r.render(c,de),bn&&(kn=requestAnimationFrame(Oi))},ze=()=>{let z=Qn&&!document.hidden;z!==bn&&(bn=z,cancelAnimationFrame(kn),z&&(on=performance.now(),kn=requestAnimationFrame(Oi)))},Q=new ResizeObserver(()=>{ve(),r.render(c,de)}),Mt=new IntersectionObserver(z=>{Qn=z[z.length-1].isIntersecting,ze()});return ct(),ve(),Qe(0),r.render(c,de),r.softStart(c,de),Q.observe(n),Mt.observe(n),document.addEventListener("visibilitychange",ze),ze(),{get stage(){return oa.find(z=>!Xe(z))??(g.closed?"done":"switch")},get ready(){return r.ready},get reading(){let z=Me?.elements.led;return{ma:z?z.current*1e3:0,lit:Ue>.3}},auto(){let z=oa.find(x=>ue[x].state==="tray");z?ot(ue[z]):Ye()&&!g.closed&&j(!0)},nudge(){let z=oa.find(x=>ue[x].state==="tray");z&&(li[z].want=1,ue[z].pop=1)},flow(){},destroy(){Qn=!1,ze(),Q.disconnect(),Mt.disconnect(),document.removeEventListener("visibilitychange",ze),n.removeEventListener("pointerdown",V),n.removeEventListener("pointermove",Z),n.removeEventListener("pointerup",fe),n.removeEventListener("pointercancel",fe),n.removeEventListener("pointerleave",pe),Be.dispose(),ae.dispose(),a.forEach(z=>z.dispose?.()),r.dispose()}}}var qm={battery:{make:()=>hu(),yaw:.45,pitch:.62,zoom:1.05},led:{make:()=>Al("red"),yaw:.6,pitch:.22,zoom:1.08},resistor:{make:()=>_f(470,4),yaw:.35,pitch:.5,zoom:.96},wire:{make:()=>yf("yellow",new O(-13,0,0),new O(13,0,0)),yaw:.3,pitch:.38,zoom:1},button:{make:()=>vf("black"),yaw:.5,pitch:.55,zoom:1.05}};function pE(n=320,e=Object.keys(qm)){let t={};for(let i of e){let s=qm[i];if(!s)continue;let r=s.make(),o=new Fn;o.environmentIntensity=.95;let a=new vn("#ffffff",1.3);a.position.set(-1,2.2,1.6);let l=new Vn("#ffffff","#ffe2c4",.5);o.add(r.group,a,l),r.group.updateMatrixWorld(!0);let c=new vi().setFromObject(r.group),h=c.getBoundingSphere(new Gi),u=new en(24,1,.1,5e3),d=h.radius/Math.sin(12*Math.PI/180)/s.zoom;u.position.set(Math.sin(s.yaw)*Math.cos(s.pitch),Math.sin(s.pitch),Math.cos(s.yaw)*Math.cos(s.pitch)).multiplyScalar(d).add(h.center),u.lookAt(h.center),u.near=d/20,u.far=d*4,u.updateProjectionMatrix(),t[i]=mm(o,u,n,n),r.dispose()}return t}var mE=[[0,-1],[.5,-.9],[.84,-.5],[.92,0],[.86,.4],[.74,.78],[.46,.56],[.34,.92],[.02,1.5],[-.22,.98],[-.5,.56],[-.76,.22],[-.9,-.12],[-.84,-.5],[-.5,-.9]];function br(n=88,e=12){let t=new Hn(mE.map(([u,d])=>new O(u,d,0)),!0,"centripetal").getPoints(n).slice(0,n),i=[],s=[],r=-.3,o=(u,d)=>{let f=Math.sin(d/e*Math.PI/2),y=Math.cos(d/e*Math.PI/2);for(let _ of t)i.push(_.x*f,r+(_.y-r)*f,u*.5*y*(1-.35*Math.max(0,f*_.y)))};i.push(0,r,.5);for(let u=1;u<=e;u++)o(1,u);for(let u=e-1;u>=1;u--)o(-1,u);i.push(0,r,-.5);let a=e*2-1,l=i.length/3-1,c=(u,d)=>1+u*n+d%n;for(let u=0;u<n;u++){s.push(0,c(0,u),c(0,u+1),l,c(a-1,u+1),c(a-1,u));for(let d=0;d<a-1;d++)s.push(c(d,u),c(d+1,u),c(d+1,u+1),c(d,u),c(d+1,u+1),c(d,u+1))}let h=new Vt;return h.setAttribute("position",new Pt(i,3)),h.setIndex(s),h.computeVertexNormals(),h.userData.rest=Float32Array.from(i),h}function Tr(n,e,t){let i=n.attributes.position.array,s=n.userData.rest;for(let r=0;r<i.length;r+=3){let o=s[r],a=s[r+1],l=Math.max(0,(a+.85)/2.35),c=l*l*t;i[r]=o*(1+.05*t*Math.sin(e*5+a*2.5))+c*(.3*Math.sin(e*4.2-a*2.6)+.12*Math.sin(e*9.1-a*5+o*3)),i[r+1]=a+c*(.16*Math.sin(e*6.3+o*4.5)+.08*Math.sin(e*11+o*7)),i[r+2]=s[r+2]+c*.1*Math.sin(e*5-a*3)}n.attributes.position.needsUpdate=!0,n.computeVertexNormals()}var Ym=()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.45)"),t.addColorStop(.6,"rgba(255,255,255,.1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new ln(n)};var Af=(n,e)=>new Ft({color:n,roughness:.4,clearcoat:.3,specularIntensity:.5,toneMapped:!1,...e});function gE(n){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d"),i=(c,h,u,d,f,y)=>{t.fillStyle=y,t.beginPath(),t.roundRect(c,h,u,d,f),t.fill()},s=(c,h,u,d)=>{t.fillStyle=d,t.beginPath(),[[8,-56],[-36,10],[-5,10],[-12,56],[36,-14],[4,-14]].forEach(([f,y],_)=>t[_?"lineTo":"moveTo"](c+f*u,h+y*u)),t.fill()},[r,o,a]=[["#FF9A2E","#ffffff","#24150C"],["#DDF3FF","#2B8CFF","#ffffff"],["#EBDFFF","#8B4DFF","#ffffff"],["#D8FBE8","#12B76A","#ffffff"]][n];t.fillStyle=r,t.fillRect(0,0,1024,512),i(70,60,700,34,17,"#ffffff99"),i(70,60,420,34,17,n?o:"#24150C"),n?([0,1,2].forEach(c=>i(70+c*305,140,275,300,44,o)),s(207,290,1.8,a),t.lineWidth=26,t.strokeStyle=a,t.beginPath(),t.arc(512,290,66,0,7),t.stroke(),t.beginPath(),t.moveTo(745,290),t.lineTo(790,290),t.lineTo(805,235),t.lineTo(830,345),t.lineTo(850,290),t.lineTo(890,290),t.lineJoin="round",t.stroke()):(i(70,135,270,300,40,o),s(205,285,2,"#FF8303"),i(380,135,270,300,40,o),t.fillStyle="#ff3346",t.beginPath(),t.arc(515,270,72,Math.PI,0),t.rect(443,270,144,70),t.fill(),i(428,335,174,26,10,"#ff3346"),i(690,135,270,300,40,"#24150C"),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(785,220),t.lineTo(785,350),t.lineTo(895,285),t.fill());let l=new ln(e);return l.colorSpace=sn,l.anisotropy=8,l}function Zm(n,e){let t=new Ve,i=new xe(new Mn(2.5,.16,1.25,6,.08),Af(e,{roughness:.25,clearcoat:.8}));t.add(i);let s=new oi,r=1.17,o=.545,a=.13;s.moveTo(-r+a,-o),s.lineTo(r-a,-o),s.quadraticCurveTo(r,-o,r,-o+a),s.lineTo(r,o-a),s.quadraticCurveTo(r,o,r-a,o),s.lineTo(-r+a,o),s.quadraticCurveTo(-r,o,-r,o-a),s.lineTo(-r,-o+a),s.quadraticCurveTo(-r,-o,-r+a,-o);let l=new Pi(s,10),c=l.attributes.position,h=l.attributes.uv;for(let f=0;f<c.count;f++)h.setXY(f,(c.getX(f)+r)/(2*r),(c.getY(f)+o)/(2*o));let u=new xe(l,new Ut({map:gE(n),toneMapped:!1}));u.rotation.x=-Math.PI/2,u.position.y=.0815,t.add(u);let d=new xe(new Mn(.5,.05,.5,4,.02),Af("#3a2f2a"));d.position.set(.85,-.09,-.25),t.add(d);for(let[f,y]of[[-.1,-.1],[.1,.1]]){let _=new xe(new rn(.08,.08,.06,24),Af("#0c0c10",{roughness:.1}));_.position.set(.85+f,-.12,-.25+y),t.add(_)}return t.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),t}var aa=(n,e,t)=>Math.max(e,Math.min(t,n)),Cn=n=>n*n*(3-2*n),Qs=(n,e,t)=>n+(e-n)*t,In=(n,e,t)=>aa((n-e)/(t-e),0,1),xE=n=>1-(1-n)**3,yE=n=>1+2.7*(n-1)**3+1.7*(n-1)**2,bt=(n=0,e=0,t=0)=>new O(n,e,t),Rt=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},_E=["#ff2a4d","#ff7a00","#ffcc00","#22c55e","#0ea5ff","#4f46e5","#a43cf5"],vE=["#ffffff","#ffd23a","#ff9d00","#ffe26a","#ff6a1a"],no=10,Fi=1.15,Ei=bt(0,1,0),Cf=(n,e)=>new Ft({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e});function Pl(n=1,e=.28){let t=new oi;for(let i=0;i<8;i++){let s=i/8*Math.PI*2+Math.PI/2,r=i%2?n*e:n;t[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function Pf(n=1,e=.46){let t=new oi;for(let i=0;i<10;i++){let s=i/10*Math.PI*2+Math.PI/2,r=i%2?n*e:n;t[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function ME(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(90,58,36,1)"),t.addColorStop(.45,"rgba(90,58,36,.55)"),t.addColorStop(1,"rgba(90,58,36,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new ln(n)}function uu(n=260,e=8){let t=RAINBOW.length,i=n*t*e,s=new Float32Array(i*3),r=new Float32Array(i*3),o=new Float32Array(i*3),a=[],l=new Re;for(let S=0;S<n;S++)for(let C=0;C<t;C++){l.set(RAINBOW[C]);for(let I=0;I<e;I++){let N=(S*t+C)*e+I;o.set([l.r,l.g,l.b],N*3)}}for(let S=0;S<n-1;S++)for(let C=0;C<t;C++)for(let I=0;I<e;I++){let N=(S*t+C)*e,B=((S+1)*t+C)*e,U=(I+1)%e;a.push(N+I,B+I,B+U,N+I,B+U,N+U)}let c=new Vt;c.setAttribute("position",new an(s,3).setUsage(qo)),c.setAttribute("normal",new an(r,3).setUsage(qo)),c.setAttribute("color",new an(o,3)),c.setIndex(a),c.setDrawRange(0,0);let h=new Ft({vertexColors:!0,roughness:.3,clearcoat:.35,clearcoatRoughness:.25,specularIntensity:.4,emissive:"#ffffff",emissiveIntensity:.42,toneMapped:!1});h.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("vec3 totalEmissiveRadiance = emissive;","vec3 totalEmissiveRadiance = emissive * vColor.rgb;")};let u=new xe(c,h);u.frustumCulled=!1;let d=[],f=bt(),y=bt(),_=bt(),p=bt(),m=bt(),v=bt(),w=Array.from({length:e},(S,C)=>Math.cos(C/e*Math.PI*2)),M=w.map((S,C)=>Math.sin(C/e*Math.PI*2)),R=.12,b=.9,g=null;return{mesh:u,set(S,C){R=S,b=C},thick(S){R=S},clear(){d.length=0,g=null,c.setDrawRange(0,0)},lay(S,C,I,N,B){let U=d[0],D=ue=>{let se=v.copy(C).normalize(),oe=new O().subVectors(I,ue).normalize().cross(se);oe.lengthSq()<1e-4&&oe.copy(g??bt(1,0,0)),oe.normalize(),(g?oe.dot(g)<0:oe.y<0)&&oe.negate(),g=oe,d.unshift({p:ue.clone(),side:oe,t:N,w:R}),d.length>n&&(d.length=n)};if(!U){D(S);return}let K=U.p.distanceTo(S);if(K<B)return;let Y=Math.min(12,Math.floor(K/B)),ne=U.p.clone();for(let ue=1;ue<=Y;ue++)D(m.lerpVectors(ne,S,ue/Y))},update(S){for(;d.length&&S-d[d.length-1].t>b;)d.pop();let C=d.length;if(C<2){c.setDrawRange(0,0);return}for(let I=0;I<C;I++){let N=d[Math.max(0,I-1)].p,B=d[Math.min(C-1,I+1)].p;f.subVectors(N,B),f.lengthSq()<1e-8&&f.copy(Ei),f.normalize(),_.crossVectors(d[I].side,f).normalize(),y.crossVectors(f,_).normalize();let U=(S-d[I].t)/b,D=d[I].w*Cn(aa(1-U,0,1))*Cn(Math.min(1,(I+1)/4)),K=D*.62;for(let Y=0;Y<RAINBOW.length;Y++){m.copy(d[I].p).addScaledVector(y,(3-Y)*D*1.04);for(let ne=0;ne<e;ne++){p.copy(y).multiplyScalar(w[ne]).addScaledVector(_,M[ne]);let ue=((I*RAINBOW.length+Y)*e+ne)*3;s[ue]=m.x+p.x*K,s[ue+1]=m.y+p.y*K,s[ue+2]=m.z+p.z*K,r[ue]=p.x,r[ue+1]=p.y,r[ue+2]=p.z}}}c.attributes.position.needsUpdate=!0,c.attributes.normal.needsUpdate=!0,c.setDrawRange(0,(C-1)*RAINBOW.length*e*6)},get alive(){return d.length>1}}}function Cs(n,e,t,{colors:i,gravity:s=0,drag:r=0,face:o=!1,swell:a=!1}={}){let l=new zn(n,e,t);l.frustumCulled=!1,l.count=t;let c=new Re,h=new $t,u=new Ht,d=new Ht,f=bt(0,0,1),y=Array.from({length:t},(v,w)=>(i&&l.setColorAt(w,c.set(i[w%i.length])),{on:!1,p:bt(),v:bt(),r:bt(),w:bt(),age:0,life:1,s:1}));i&&(l.instanceColor.needsUpdate=!0);let _=0,p=0,m=()=>{h.position.set(0,0,0),h.scale.setScalar(0),h.updateMatrix();for(let v=0;v<t;v++)l.setMatrixAt(v,h.matrix);l.instanceMatrix.needsUpdate=!0};return m(),{mesh:l,emit(v,w,{life:M=1,s:R=1,spin:b=4}={}){let g=y[_];_=(_+1)%t,g.on=!0,g.p.copy(v),g.v.copy(w),g.age=0,g.life=M,g.s=R,g.r.set(Rt(_*3.1)*6,Rt(_*5.7)*6,Rt(_*7.3)*6),g.w.set((Rt(_)-.5)*b*2,(Rt(_+9)-.5)*b*2,(Rt(_+19)-.5)*b*2)},update(v,w,M){p=0;for(let R=0;R<t;R++){let b=y[R];if(!b.on)continue;if(b.age+=v,b.age>=b.life){b.on=!1,h.scale.setScalar(0),h.updateMatrix(),l.setMatrixAt(R,h.matrix);continue}p++,b.v.y-=s*v,b.v.multiplyScalar(Math.exp(-r*v)),b.p.addScaledVector(b.v,v),b.r.addScaledVector(b.w,v);let g=b.age/b.life,S=a?b.s*.65*(.6+g*1.2)*(1-Cn(In(g,.5,1))):b.s*Math.min(1,b.age*14)*(g>.7?1-Cn((g-.7)/.3):1);h.position.copy(b.p),h.scale.setScalar(Math.max(1e-4,S)),o?(d.setFromAxisAngle(f,b.r.z),h.quaternion.copy(w.quaternion).multiply(d)):h.rotation.set(b.r.x,b.r.y,b.r.z),h.updateMatrix(),l.setMatrixAt(R,h.matrix)}l.instanceMatrix.needsUpdate=!0},clear(){y.forEach(v=>{v.on=!1}),m(),p=0},get live(){return p}}}function EE(n,{theme:e="orange",onEvent:t}={}){let i=Kn[e],s=Mi(n);s.setPixelRatio(Math.min(devicePixelRatio,1.5));let r=new Fn;r.environment=s.env,r.environmentIntensity=.55;let o=new vn("#ffffff",2.1),a=new vn(i.rim,1.1);o.position.set(-1.6,7,4.4),a.position.set(3,4,-4),r.add(new Vn("#ffffff","#ffd2a8",.85),o,a,o.target),o.castShadow=!0,o.shadow.mapSize.set(2048,1024),o.shadow.radius=3.5,o.shadow.normalBias=.03,o.shadow.bias=-4e-4;let l=bt(-1.6,7,4.4).normalize(),c=qi();c.theme(e,!0);let h=new Ve,u=new Ve,d=new Ve;h.add(u),u.add(d),d.position.y=-Fi,d.add(c.object),r.add(h),h.visible=!1;let f=br(40,6),y=["#ff4a10","#ff9d00","#ffe26a"].map(J=>Cf(new Re(J).multiplyScalar(.45),{emissive:J,emissiveIntensity:.65,clearcoat:0})),_=new Pi(Pl(1,.26)),p=Cs(_,new Ut({toneMapped:!1,side:gn}),240,{colors:vE,drag:2.2,face:!0}),m=new Es(Pf(1,.48),{depth:.3,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3});m.center();let v=Cs(m,Cf("#ffc21a",{emissive:"#ff9d00",emissiveIntensity:.25,metalness:.15}),40,{gravity:9,drag:1.2}),w=Cs(new Jt(1,.55,.06),new zt({roughness:.45,side:gn,toneMapped:!1}),260,{colors:_E,gravity:7,drag:2.4}),M=new Bo(1,3),R=new zt({color:"#efe9e4",roughness:1}),b=Cs(M,R,40,{drag:3.5});[p,v,w,b].forEach(J=>r.add(J.mesh));let g=new xe(new Pi(Pf(1,.62)),new Ut({color:"#ffd84a",toneMapped:!1,transparent:!0,depthWrite:!1})),S=new xe(new Pi(Pf(.62,.6)),new Ut({color:"#ffffff",toneMapped:!1,transparent:!0,depthWrite:!1}));S.position.z=.01,g.add(S),r.add(g),g.visible=!1;let C=new xe(_,new Ut({color:"#ffc21a",toneMapped:!1,side:gn})),I=new xe(_,new Ut({color:"#ffffff",toneMapped:!1,side:gn}));I.scale.setScalar(.55),I.position.z=.01,C.add(I),r.add(C),C.visible=!1;let N=new xe(new fn(1,1),new Ut({map:ME(),transparent:!0,depthWrite:!1,opacity:0}));N.renderOrder=-1,r.add(N);let B=new Ve,U=new Ve,D=new $t;U.position.y=-Fi,B.add(U),U.add(D),r.add(B),B.visible=!1;let K=new xe(new fn(60,20),new Gr({color:"#5a3a24",opacity:.16}));K.rotation.x=-Math.PI/2,K.receiveShadow=!0,U.add(K);let Y=Zm(0,"#2a211d");U.add(Y);let ne=[-.3,.3].map(J=>{let W=new Ve;return W.position.set(-1.28,0,J),W.rotation.z=Math.PI/2,[1,.68,.4].forEach((we,Ee)=>{let ut=new xe(f,y[Ee]);ut.scale.setScalar(we),ut.position.set(0,-(1-we)*.9,Ee*.2),W.add(ut)}),Y.add(W),W});[-.3,.3].forEach(J=>{let W=new xe(new rn(.13,.17,.2,24),Cf("#5a4a42",{metalness:.4}));W.rotation.z=-Math.PI/2,W.position.set(-1.27,0,J),Y.add(W)});let ue=J=>{ne.forEach((W,we)=>{let Ee=(.34+.05*Math.sin(F*31+we))*J;W.visible=Ee>.02,W.scale.set(.2+.03*Math.sin(F*27+we),Ee,.2),W.position.x=-1.36-Ee*.9}),se.material.opacity=.35*Math.min(1,J)},se=new On(new Bn({map:Ym(),depthWrite:!1,transparent:!0,color:"#ff9a3a",toneMapped:!1,opacity:.35}));se.position.set(-1.9,0,0),se.scale.setScalar(2.2),Y.add(se);let oe=14,ye=new zn(new Ai(.03,1,3,8),new Ut({color:"#ffb36b",transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}),oe);ye.frustumCulled=!1,U.add(ye);let Be=Cs(M,R,40,{drag:3.5,swell:!0});U.add(Be.mesh);let Ze=[];[c.object,Y].forEach(J=>J.traverse(W=>{W.isMesh&&Ze.push(W)}));let ae=J=>Ze.forEach(W=>{W.castShadow=J});ae(!1);let Se=new en(30,1,.1,400),be=no/2/Math.tan(15*Math.PI/180),Oe=1,Le=1,je=.01,pt=5;function He(){Oe=n.clientWidth,Le=n.clientHeight,!(!Oe||!Le)&&(s.setSize(Oe,Le,!1),Se.aspect=Oe/Le,je=no/Le,pt=no/2*Se.aspect,Se.position.set(0,0,be),Se.lookAt(0,0,0),Se.updateProjectionMatrix(),Se.updateMatrixWorld())}let $e=(J,W)=>bt((J-Oe/2)*je,(Le/2-W)*je,0),Je=new en(22,1,.1,60);Ks(Je);function he(J){let W=nn=>{let gt=bt(0,nn,0).project(Je);return[J.left+(gt.x+1)/2*J.width,J.top+(1-gt.y)/2*J.height]},[we,Ee]=W(0),[,ut]=W(Fi*2),St=(Ee-ut)/(Fi*2)*je,At=$e(we,Ee),lt=At.clone().addScaledVector(Ei,Fi*St),Qt=bt(0,Fi,0).sub(Je.position).normalize(),mn=lt.clone().sub(Se.position).normalize();return{feet:At,mid:lt,s:St,align:new Ht().setFromUnitVectors(Qt,mn)}}function Me(J){B.position.copy(J.mid),B.quaternion.copy(J.align),B.scale.setScalar(J.s),o.target.position.copy(J.feet),o.position.copy(J.feet).addScaledVector(l,20);let W=o.shadow.camera,we=pt+Math.abs(J.feet.x)+2*J.s,Ee=5*J.s+.3*we;Object.assign(W,{left:-we,right:we,top:Ee,bottom:-Ee,near:1,far:45}),W.updateProjectionMatrix()}let Ue=J=>[(-pt-J.mid.x)/J.s,(pt-J.mid.x)/J.s],ke=new Ht,Ae=new Ht,Xe=new Ht,Ye=new Ct,rt=bt(),ct=bt(),qe=bt(),q=bt(1,0,0),Dt=bt(),ft=bt(),ot=bt(),Ie=bt(),j=bt(1,0,0),$=0,te=0,T=.25,E=new ui;function H(J,W){return Dt.lengthSq()===0&&Dt.copy(J),W>0&&(ft.lerp(ot.subVectors(J,Dt).divideScalar(W),1-Math.exp(-6*W)),Dt.copy(J)),rt.set(J.x,J.y*.45,J.z*.35),rt.lengthSq()<1e-6&&rt.copy(q),rt.normalize(),q.copy(rt),ot.copy(ft).addScaledVector(rt,-ft.dot(rt)).clampLength(0,40),ct.copy(Ei).addScaledVector(ot,.025).normalize(),qe.crossVectors(rt,ct).normalize(),ct.crossVectors(qe,rt),ke.setFromRotationMatrix(Ye.makeBasis(rt,ct,qe))}function ce(J,W,we,Ee,ut,St){H(W,ut);let At=qe.dot(Ie.subVectors(Se.position,J).normalize());At<-.25?te=Math.PI:At>.25&&(te=0),$+=(te-$)*(1-Math.exp(-9*ut)),ke.multiply(Xe.setFromAxisAngle(j,we)),Ee>=1?Ae.copy(ke):Ae.slerp(ke,1-Math.exp(-Ee*ut)),h.position.copy(J),h.quaternion.copy(Ae).multiply(Xe.setFromAxisAngle(Ei,$)),u.rotation.set(0,0,0),Y.quaternion.copy(Ae).multiply(Xe.setFromAxisAngle(j,T*Math.cos($))),Y.scale.setScalar(St),Y.position.copy(J).addScaledVector(Ie.set(0,1,0).applyQuaternion(Ae),-(Fi+.1)*St)}function ee(J,W,we){H(J,we),Y.quaternion.slerp(ke,1-Math.exp(-W*we))}function le(J){if(!Y.visible||A<.5)return;Y.updateMatrixWorld(!0);let W=Y.localToWorld(kn.set(-1.75,0,0)),we=Ie.set(-1,0,0).applyQuaternion(Y.quaternion);We(W,J,2),Rt(F*57)<.45&&b.emit(W.clone(),we.clone().multiplyScalar((2+Rt(F*5)*2)*J).add(bt(0,Rt(F*9)*J,0)),{life:.45+Rt(F*3)*.3,s:(.12+Rt(F*7)*.1)*J,spin:1})}function re(J,W){for(let we=0;we<18;we++){let Ee=we/18*Math.PI*2;b.emit(J.clone().add(bt(Math.cos(Ee)*.3*W,.1*W,Math.sin(Ee)*.2*W)),bt(Math.cos(Ee)*5.5*W,(.4+Rt(we)*.9)*W,Math.sin(Ee)*2.5*W),{life:.75+Rt(we)*.3,s:(.24+Rt(we*3)*.16)*W,spin:1})}}let L=null,F=0,ie=0,A=0,V=0,Z=0,fe=1,pe={x:0,y:0},de=()=>Se.aspect<.8?1.22:1.5,Fe=(J,W)=>{L.fired.has(J)||(L.fired.add(J),W?.())},st=J=>t?.(J);function Te(J,W,we){for(let Ee=0;Ee<(we?22:10);Ee++){let ut=we?22:10,St=Ee/ut*Math.PI*2+Rt(Ee)*.3,At=.5+Rt(Ee+3)*.8;v.emit(J.clone().addScaledVector(Ei,Fi*W),bt(Math.cos(St)*7.5*W,At*8.5*W,Math.sin(St)*3.5*W),{life:1.2+Rt(Ee)*.5,s:(.2+Rt(Ee+7)*.13)*W,spin:7})}if(we)for(let Ee=0;Ee<200;Ee++){let ut=Rt(Ee*1.7)*Math.PI*2,St=3.5+Rt(Ee*2.3)*8.5;w.emit(J.clone().addScaledVector(Ei,Fi*W*.8),bt(Math.cos(ut)*St*.8*W,(7+Rt(Ee*3.1)*9)*W,Math.sin(ut)*St*.5*W),{life:1.8+Rt(Ee)*1,s:(.11+Rt(Ee*4.9)*.07)*W,spin:12})}for(let Ee=0;Ee<26;Ee++){let ut=Rt(Ee*9.1)*Math.PI*2,St=3+Rt(Ee*4.4)*5;p.emit(J.clone().addScaledVector(Ei,Fi*W),bt(Math.cos(ut)*St*W,Math.sin(ut)*St*W,0),{life:.5+Rt(Ee)*.4,s:(.08+Rt(Ee*2)*.1)*W})}L.pow={t:0,at:J.clone().addScaledVector(Ei,Fi*W).add(bt(0,0,-.9*W)),s:W*(we?1:.7)},ie=we?1:.7}function We(J,W,we=2){for(let Ee=0;Ee<we;Ee++){let ut=Rt(F*91+Ee*13);p.emit(J.clone().add(bt((ut-.5)*.9*W,(Rt(ut*7)-.5)*.9*W,0)),bt((Rt(ut*3)-.5)*2*W,(Rt(ut*5)-.5)*2*W,0),{life:.45+ut*.4,s:(.06+Rt(ut*11)*.09)*W})}}let Ce=2.2,_e=.4,et=.9,Bt=1;function qt(J){let{mid:W,s:we}=J,Ee=pt,ut=no/2,St=Math.min(Ee*.62,6.2*we),At=Math.min(W.y+3.2,ut*.92),lt=W.clone().addScaledVector(Ei,1*we),Qt=aa(Se.aspect,.5,1),mn=[bt(-Ee-4,-ut-2.5,3*Qt),bt(-Ee*.04,ut*.62,1),bt(Ee*.6,ut*.32,-3.5),bt(Ee*.04,-ut*.72,7.5*Qt),bt(-St*1.25+W.x,At*.65,2*Qt)],nn=mn.length-1,gt=18,yn=1.25;for(let ar=0;ar<=gt;ar++){let Au=ar/gt,Wf=-Math.PI/2+Au*yn*Math.PI*2,Xf=St*(1-Au)**1.15;mn.push(bt(W.x+Math.sin(Wf)*Xf,Qs(At,lt.y,Cn(Au)),Math.cos(Wf)*Xf*.85))}let ei=new Hn(mn,!1,"centripetal");return ei.arcLengthDivisions=600,{path:ei,hover:lt,helixAt:nn/(mn.length-1)}}let cn=.45,Gt=.4,Un=[.08,.45],wn=1.2,qn=1.2,ve=.86,Pe=.55,Ke=J=>J.mid.clone().addScaledVector(Ei,Pe*J.s),xt=(J,W,we)=>bt(J*(be-we)/be,W*(be-we)/be,we);function _t(J){let W=Ke(J),{s:we}=J,Ee=pt,ut=no/2,St=Math.min(Ee*.3,2.8*we),At=ut*.9,lt=[W.clone()],Qt=18;for(let nn=1;nn<=Qt;nn++){let gt=nn/Qt,yn=Math.PI/2+gt*1.25*Math.PI*2,ei=St*Cn(Math.min(1,gt*1.6));lt.push(bt(W.x+Math.sin(yn)*ei,Qs(W.y,At,gt**.8),Math.cos(yn)*ei*.85))}lt.push(xt(Ee*.5,ut*1.02,-4),xt(Ee*.5,ut*.86,-40),xt(Ee*.42,ut*.78,-160));let mn=new Hn(lt,!1,"centripetal");return mn.arcLengthDivisions=800,{path:mn}}let Qe=bt(),on=bt(),bn=bt(),kn=bt(),Qn=new Ht;function Oi(J){let W=J.spot.s,we=Y.position.clone(),Ee=bt(1,0,0).applyQuaternion(Y.quaternion).setY(0);Ee.lengthSq()<1e-4&&Ee.set(1,0,0),Ee.normalize();let ut=Math.sign(Ee.x)||1,St=we.clone().addScaledVector(Ee,2.4*W).addScaledVector(Ei,.8*W);J.boardPath=new Hn([we,St,xt(ut*pt*.55,no/2*.95,-12),xt(ut*pt*.45,no/2*.85,-110)],!1,"centripetal")}function ze(J,W,we){if(!J.boardPath||!Y.visible)return;let Ee=Math.min(1,W/Bt),ut=Ee*Ee;on.copy(Y.position),Y.position.copy(J.boardPath.getPointAt(ut)),Qe.subVectors(Y.position,on).divideScalar(Math.max(we,.001)),ee(Qe,10,we),Y.scale.setScalar(J.spot.s),A=Qs(A,1.3,1-Math.exp(-10*we)),Ee>=1&&(Y.visible=!1)}let Q=1.75,Mt=1.95,z=2.6,x=.65,P=bt(),k=new Ht,G=new $t;function X(J,W){J.leapt=!0,J.x0=W,J.from.copy(D.position),J.fromQ.copy(D.quaternion),c.set("leap"),Z+=7}function me(J){let W=J.t;Fe("whoosh",()=>{let gt=J.where();gt&&(J.spot=he(gt),Me(J.spot)),st("whoosh")});let[we,Ee]=Ue(J.spot),ut,St,At,lt,Qt=.22,mn;if(J.leapt){let gt=W-Mt;ut=J.x0+.9*gt+26*Math.max(0,gt-.45)**2,St=.42+2.2*gt*Math.exp(-3.2*gt)+.6*Math.max(0,gt-.45),At=-1.03+.85*Cn(In(gt,.25,.6)),lt=.18-.3*Cn(In(gt,.3,.7)),Qt=.22+Math.PI*2*Cn(In(gt,0,.5)),mn=gt<.4?.1:1.3,gt>.4&&Fe("pass",()=>st("pass")),gt>.4&&gt<.5&&Rt(F*33)<.8&&Be.emit(bt(ut-1.3,St,0),bt(-2-Rt(F)*2,Rt(F*5)*1.2,Rt(F*8)-.5),{life:.5,s:.2,spin:0})}else{let gt=1-(1-In(W,0,Q))**3,yn=Cn(In(W,Q-.55,Q));ut=Qs(we-3.5,-.55,gt),St=.42+(.08*Math.sin(F*9)+.1*Math.sin(Math.PI*In(W,.2,.9)))*(1-yn),At=-.18+.12*Math.sin(W*5)*(1-yn)-.85*yn,lt=.06-.06*yn+.24*Math.sin(Math.PI*In(W,Q-.55,Q+.25)),mn=1-yn*.92,yn>.05&&yn<.98&&Rt(F*50)<.55&&Be.emit(bt(ut+1,.08,.2+(Rt(F)-.5)*.6),bt(1.6+Rt(F*3)*1.6,.6+Rt(F*7)*.8,(Rt(F*9)-.5)*1.2),{life:.55+Rt(F*2)*.3,s:.22+Rt(F*4)*.18,spin:0}),W>=Mt&&X(J,ut)}Y.position.set(ut,St,0),Y.rotation.set(Qt,At,lt,"ZYX"),Y.visible=!J.noBoard&&ut<Ee+5,ue(mn);let nn=J.leapt?W-Mt>.45?1:0:1-Cn(In(W,Q-.7,Q-.1));for(let gt=0;gt<oe;gt++){let yn=.6+Rt(gt)*1.4,ei=(F*9+Rt(gt+5)*6)%6;G.position.set(ut-2.2-ei*.9,.25+Rt(gt+9)*2.6,-.6+Rt(gt+2)*1.2),G.rotation.set(0,0,Math.PI/2),G.scale.set(1,Math.max(.001,yn*nn*(1-ei/6)),1),G.updateMatrix(),ye.setMatrixAt(gt,G.matrix)}if(ye.instanceMatrix.needsUpdate=!0,ye.visible=nn>.01&&Y.visible,!J.leapt)Y.updateMatrix(),D.position.set(0,.1,0).applyMatrix4(Y.matrix),D.quaternion.copy(Y.quaternion),D.rotateX(-.2),pe.x=.5,pe.y=.05;else{let gt=In(W,Mt,z);if(gt<1)D.position.lerpVectors(J.from,P,gt),D.position.y+=1.7*Math.sin(Math.PI*gt),D.quaternion.slerpQuaternions(J.fromQ,k,Cn(gt)).multiply(Qn.setFromAxisAngle(Ei,Cn(gt)*Math.PI*2));else if(D.position.set(0,0,0),D.quaternion.identity(),!J.landed){let yn=J.where();yn&&(J.spot=he(yn),Me(J.spot)),J.landed=!0,J.landT=W,Z-=12,c.set("wave"),c.poke(),st("land"),J.cb.land?.();for(let ei=0;ei<14;ei++){let ar=ei/14*Math.PI*2;Be.emit(bt(Math.cos(ar)*.4,.08,Math.sin(ar)*.3),bt(Math.cos(ar)*3.2,.3+Rt(ei)*.6,Math.sin(ar)*1.6),{life:.6+Rt(ei)*.25,s:.2+Rt(ei*3)*.12,spin:0})}}pe.x=J.landed?0:.3,pe.y=0}D.updateWorldMatrix(!0,!1),D.getWorldPosition(h.position),D.getWorldQuaternion(h.quaternion),h.position.add(on.set(0,Fi*J.spot.s,0).applyQuaternion(h.quaternion)),u.rotation.set(0,0,0),J.landed&&W-J.landT>x&&Fe("done",()=>{h.visible=!1,J.cb.done?.()})}function ge(J){let W=L;W.t+=J;let we=W.t,Ee=W.spot.s;if(W.kind==="hello"){me(W);return}if(W.kind==="arrive"){if(we<Ce){let St=we/Ce,At=1-(1-St)**1.55;fe=Qs(de(),1,Cn(In(At,.84,1))),on.copy(h.position),bn.copy(W.path.getPointAt(At)),Qe.subVectors(bn,on).divideScalar(Math.max(J,.001)),St<.02&&Qe.copy(W.path.getTangentAt(At));let lt=Cn(In(At,.2,.33))*Math.PI*2-Cn(In(At,.5,.6))*Math.PI*2;ce(bn,Qe,lt,St<.02?1:12,J,Ee*fe),A=Qs(A,At>.95?.3:1,1-Math.exp(-10*J)),Fe("whoosh",()=>st("whoosh")),At>.5&&Fe("pass",()=>st("pass")),At>W.helixAt&&Fe("spiral",()=>st("spiral"))}else if(W.landed)h.position.copy(W.spot.mid),h.quaternion.slerp(W.spot.align,1-Math.exp(-16*J)),u.rotation.set(0,0,0),we-W.landT>et&&Fe("done",()=>{h.visible=!1,W.cb.done?.()});else{Fe("hop",()=>{let At=W.where();At&&(W.spot=he(At)),W.from=h.position.clone(),W.fromQ=h.quaternion.clone(),fe=1,c.set("leap"),Z+=6,Oi(W)});let St=In(we,Ce,Ce+_e);h.position.lerpVectors(W.from,W.spot.mid,St),h.position.y+=.9*Ee*Math.sin(Math.PI*St),h.quaternion.slerpQuaternions(W.fromQ,W.spot.align,Cn(St)).multiply(Qn.setFromAxisAngle(Ei,Cn(St)*Math.PI*2)),u.rotation.set(0,0,0),St>=1&&(h.position.copy(W.spot.mid),h.quaternion.copy(W.spot.align),W.landed=!0,W.landT=we,Z-=6,c.set("celebrating"),c.poke(),Te(W.spot.feet,Ee,!0),re(W.spot.feet,Ee),st("land"),W.cb.land?.())}we>=Ce&&ze(W,we-Ce,J);let ut=1-In(h.position.distanceTo(W.spot.mid),.1*Ee,2.5*Ee);N.material.opacity=.17*(W.landed&&!h.visible?0:ut),le(we<Ce?Ee*fe:Ee)}else{let ut=Ke(W.spot),St=ut.y-(Fi+.1)*Ee;if(we<wn){if(we>=cn&&Fe("swap",()=>{h.visible=!0,Y.visible=!0,W.cb.swap?.(),st("whoosh"),Y.position.set(-pt-3.5*Ee,St,W.spot.mid.z),Ae.identity(),Y.quaternion.identity(),Y.scale.setScalar(Ee)}),Y.visible){let lt=xE(In(we,cn,cn+Gt));Y.position.set(Qs(-pt-3.5*Ee,W.spot.mid.x,lt),St,W.spot.mid.z),Ae.setFromEuler(E.set(0,0,.12*Math.sin(Math.PI*lt))),Y.quaternion.copy(Ae).multiply(Qn.setFromAxisAngle(j,T)),lt<1&&(A=.9*(1-lt)+.15)}let At=In(we,cn+Un[0],cn+Un[1]);if(h.position.lerpVectors(W.spot.mid,ut,Cn(At)),h.position.y+=.75*Ee*Math.sin(Math.PI*At),h.quaternion.slerpQuaternions(W.spot.align,Ae,Cn(At)),u.rotation.set(0,0,0),Qe.set(0,0,0),At>0&&At<1&&Fe("hopOn",()=>{Z+=5}),At>=1){Fe("onBoard",()=>{Z-=5,c.set("surfcool"),c.poke()});let lt=Cn(In(we,cn+Un[1],wn));V+=(-.16*lt-V)*(1-Math.exp(-18*J)),Z=0,A=.25+.2*Math.sin(we*60)*Math.sin(we*23)+.35*lt,Fe("ignite",()=>st("ignite")),h.position.x+=(Rt(we*300)-.5)*.05*Ee*lt,h.position.y+=(Rt(we*410)-.5)*.03*Ee*lt,Y.position.set(h.position.x,h.position.y-(Fi+.1)*Ee,W.spot.mid.z)}N.material.opacity=h.visible?.17*(1-In(h.position.y-W.spot.mid.y,0,1.2*Ee)):0}else{Fe("launch",()=>{V=-.2,Z=9,st("launch"),Te(W.spot.feet,Ee,!1),re(W.spot.feet,Ee),$=te=0,Dt.set(0,0,0),ft.set(0,0,0)});let At=aa((we-wn)/qn,0,1),lt=At**1.75;fe=Qs(1,de(),Cn(In(At,0,.3))),on.copy(h.position),bn.copy(W.path.getPointAt(lt)),Qe.subVectors(bn,on).divideScalar(Math.max(J,.001)),Qe.lengthSq()<1e-6&&Qe.copy(Ei),ce(bn,Qe,Cn(In(lt,.55,.75))*Math.PI*2,12,J,Ee*fe),A=Qs(A,1.25,1-Math.exp(-12*J)),N.material.opacity=.17*(1-In(h.position.y-W.spot.mid.y,0,1.2*Ee)),At>=ve&&Fe("gone",()=>W.cb.gone?.()),At>=1&&Fe("twinkle",()=>{h.visible=!1,Y.visible=!1,W.twinkle={t:0,at:h.position.clone()},st("twinkle")})}le(Ee*fe)}}function Ne(J){L&&h.scale.setScalar(L.spot.s*fe),L&&L.kind!=="hello"&&ue(A),Z+=-V*230*J,Z*=Math.exp(-10*J),V=aa(V+Z*J,-.32,.32),d.scale.set(1-V*.5,1+V,1-V*.5),Tr(f,F*1.8,.9),c.lookAt(pe.x,pe.y),c.update(J,Se),[p,v,w,b,Be].forEach(we=>we.update(J,Se,F));let W=L;if(W?.pow){let we=W.pow,Ee=we.t/.42;we.t+=J,g.visible=Ee<1,g.visible&&(g.position.copy(we.at),g.quaternion.copy(Se.quaternion),g.rotateZ(Ee*.6),g.scale.setScalar(we.s*1.7*yE(Math.min(1,Ee*2.5))*(1-Cn(In(Ee,.55,1)))),g.material.opacity=S.material.opacity=1-Cn(In(Ee,.6,1)))}if(W?.twinkle){let we=W.twinkle,Ee=we.t/.6;we.t+=J,C.visible=Ee<1,C.visible&&(C.position.copy(we.at),C.quaternion.copy(Se.quaternion),C.rotateZ(Ee*2.4),C.scale.setScalar(Math.max(.001,Math.sin(Math.PI*Ee)**.7*3.4)))}W&&(N.position.copy(W.spot.feet).addScaledVector(Ei,.01),N.rotation.set(-Math.PI/2+.42,0,0),N.scale.set(2.6*W.spot.s,1.3*W.spot.s,1)),ie=Math.max(0,ie-J*3.2),Se.position.set((Rt(F*97)-.5)*.22*ie*ie,(Rt(F*131)-.5)*.22*ie*ie,be),Se.updateMatrixWorld(),r.updateMatrixWorld(!0)}let Ge=()=>L&&(!L.over||p.live||v.live||w.live||b.live||Be.live||g.visible||C.visible),tt=J=>J.kind==="leave"?J.fired.has("twinkle"):J.fired.has("done")&&!Y.visible,mt=0,Tt=0,nt=!1,Ot=J=>{let W=aa((J-mt)/1e3,0,.05);if(mt=J,s.ready&&(F+=W,L&&!L.over&&ge(W),Ne(W)),L&&!L.over){let we=L.t;tt(L)&&(L.over=!0),we>8&&(L.over=!0)}s.render(r,Se),Ge()?Tt=requestAnimationFrame(Ot):yt()};function ht(){nt||(nt=!0,He(),mt=performance.now(),Tt=requestAnimationFrame(Ot))}function yt(){nt=!1,cancelAnimationFrame(Tt),h.visible=!1,Y.visible=!1,N.material.opacity=0,B.visible=!1,Be.clear(),ae(!1),[g,C].forEach(J=>{J.visible=!1}),[p,v,w,b].forEach(J=>J.clear()),s.render(r,Se),L=null}let Et=new ResizeObserver(()=>{let J=Oe,W=Le;He(),(J!==Oe||W!==Le)&&L&&!L.over&&at.skip()});He(),h.visible=!1,c.set("happy",!0),c.still(),s.render(r,Se),[h,g,C,B].forEach(J=>{J.visible=!0}),s.softStart(r,Se),[h,g,C,B].forEach(J=>{J.visible=!1}),Et.observe(n);function Yt(J,W,we){L&&yt(),He();let Ee=he(W());return L={kind:J,t:0,spot:Ee,where:W,cb:we,fired:new Set,over:!1,landed:!1},pe.x=pe.y=0,ae(J==="hello"),B.visible=J==="hello",N.material.opacity=0,(J==="hello"?U:r).add(Y),Y.visible=J==="arrive",Y.position.set(0,0,0),Y.quaternion.identity(),Y.scale.setScalar(1),Ae.identity(),$=te=0,q.set(1,0,0),Dt.set(0,0,0),ft.set(0,0,0),V=0,Z=0,A=0,fe=J==="arrive"?de():1,h.scale.setScalar(Ee.s),L}let at={arrive(J,W={}){let we=Yt("arrive",J,W);Object.assign(we,qt(we.spot)),h.position.copy(we.path.getPointAt(0)),h.visible=!0,c.set("surf",!0),ht()},leave(J,W={}){let we=Yt("leave",J,W);Object.assign(we,_t(we.spot)),h.position.copy(we.spot.mid),h.quaternion.copy(we.spot.align),h.visible=!1,c.set("celebrating",!0),c.set("cool"),ht()},hello(J,W={}){let we=Yt("hello",J,W);Object.assign(we,{leapt:!1,x0:0,from:bt(),fromQ:new Ht,noBoard:!1}),Me(we.spot),h.visible=!0,c.set("surf",!0),c.still(),ht()},skip(){let J=L;if(!(!J||J.over)){if(J.kind==="hello"){if(J.landed){J.t=Math.max(J.t,J.landT+x);return}J.leapt||(X(J,Y.position.x),J.noBoard=!0),J.t=Math.max(J.t,z);return}J.kind==="arrive"?!J.landed&&J.t<Ce?J.t=Ce:J.landed&&(J.t=Math.max(J.t,J.landT+et)):(J.fired.has("swap")||(J.fired.add("swap"),J.cb.swap?.()),h.visible=!1,Y.visible=!1,J.over=!0,J.fired.add("twinkle"),J.fired.has("gone")||(J.fired.add("gone"),J.cb.gone?.()))}},cancel(J){L&&(!J||L.kind===J)&&yt()},get busy(){return!!L&&!L.over},destroy(){L&&yt(),Et.disconnect(),r.traverse(J=>{J.geometry?.dispose();for(let W of[J.material].flat())W?.map?.dispose(),W?.dispose?.()}),s.dispose()}};return at}var SE=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)};function du(n,[e,t,i]){let s=c=>(c*n).toFixed(3),r=(c,h)=>Math.round(c+(255-c)*h),[o,a,l]=[r(e,.55),r(t,.55),r(i,.55)];return`radial-gradient(circle 24vmax at 84% 8%, rgba(255,252,236,${s(1)}) 0%, rgba(${o},${a},${l},${s(.75)}) 22%, rgba(${o},${a},${l},${s(.22)}) 48%, rgba(${o},${a},${l},0) 70%), linear-gradient(180deg, rgba(143,208,255,${s(1)}) 0%, rgba(191,230,255,${s(1)}) 34%, rgba(228,244,255,${s(1)}) 70%, rgba(246,251,255,${s(1)}) 100%)`}function bE(){let t=document.createElement("canvas");t.width=256,t.height=160;let i=t.getContext("2d"),s=[[70,100,46],[118,78,58],[170,92,48],[206,108,34],[40,114,30],[140,112,44]];for(let[a,l,c]of s){let h=i.createRadialGradient(a,l-c*.35,c*.1,a,l,c);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.72,"rgba(255,255,255,.96)"),h.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=h,i.beginPath(),i.arc(a,l,c,0,Math.PI*2),i.fill()}i.globalCompositeOperation="source-atop";let r=i.createLinearGradient(0,70,0,160);r.addColorStop(0,"rgba(190,214,238,0)"),r.addColorStop(1,"rgba(170,198,228,.55)"),i.fillStyle=r,i.fillRect(0,0,256,160);let o=new ln(t);return o.colorSpace=sn,o}function er(n,e){let t=new Bn({map:bE(),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0,fog:!1}),i=new Ve,s=Array.from({length:n},(r,o)=>{let a=new On(t),l={s:a,i:o,flip:SE(o*9.7)<.5,...e(o)};return a.position.copy(l.pos),a.scale.set(l.size*(l.flip?-1:1),l.size*.62,1),a.renderOrder=-2,i.add(a),l});return{group:i,mat:t,puffs:s}}var Lf=(n,e,t)=>Math.max(e,Math.min(t,n)),ss=n=>n*n*(3-2*n),Si=(n,e,t)=>n+(e-n)*t,rs=(n,e,t)=>Lf((n-e)/(t-e),0,1),pi=(n=0,e=0,t=0)=>new O(n,e,t),Pn=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},$m=10,la=1.15,fu=pi(0,1,0),tr=.75,wr=3,Il=3.28,If=3.9,pu=-300,Ll=.9,ca=9,TE=4.6,wE=[8,7,26],RE=(n,e)=>new Ft({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e});function mu(n,e,t,i){let s=n.getContext("2d"),r=n.width,o=n.height,a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,i),a.addColorStop(.22,t),a.addColorStop(.5,e),a.addColorStop(.78,t),a.addColorStop(1,i),s.fillStyle=a,s.fillRect(0,0,r,o);for(let l=0;l<16;l++){let c=Pn(l*3.7)*o,h=4+Pn(l*5.1)*18;s.globalAlpha=.12+Pn(l*7.3)*.18,s.fillStyle=l%3?"#ffffff":i,s.beginPath(),s.moveTo(0,c);for(let u=0;u<=r;u+=16)s.lineTo(u,c+Math.sin(u/r*Math.PI*4+l)*h*.35);s.lineTo(r,c+h),s.lineTo(0,c+h),s.closePath(),s.fill()}s.globalAlpha=1}function Dl(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new ln(n)}var AE=n=>{let e=new Re(n);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]};function CE(n,{onEvent:e}={}){let t=Kn.orange,i=Mi(n);i.setPixelRatio(Math.min(devicePixelRatio,1.5));let s=new Fn;s.environment=i.env,s.environmentIntensity=.55;let r=new vn("#ffffff",2.1),o=new vn(t.rim,1.1);r.position.set(-1.6,7,4.4),o.position.set(3,4,-4),s.add(new Vn("#ffffff","#ffd2a8",.85),r,o);let a=qi();a.theme("orange",!0);let l=new Ve,c=new Ve,h=new Ve;l.add(c),c.add(h),h.position.y=-la,h.add(a.object),s.add(l),l.visible=!1;let u=br(40,6),d=["#ff4a10","#ff9d00","#ffe26a"].map(L=>RE(new Re(L).multiplyScalar(.45),{emissive:L,emissiveIntensity:.65,clearcoat:0})),f=[-.24,.24].map(L=>{let F=new Ve;return F.position.set(L,.02,.04),[1,.66,.38].forEach((ie,A)=>{let V=new xe(u,d[A]);V.scale.setScalar(ie),V.position.set(0,(1-ie)*.9,.01*A),V.rotation.z=Math.PI,F.add(V)}),h.add(F),F}),y=uu();s.add(y.mesh);let _=Cs(new Pi(Pl(1,.26)),new Ut({toneMapped:!1,side:gn}),220,{colors:["#ffffff","#ffd23a","#ff9d00","#ffffff","#ffe68f"],drag:1.6,face:!0});s.add(_.mesh);let p=document.createElement("canvas");p.width=512,p.height=256,mu(p,"#f7c948","#ff9f1c","#c9921a");let m=new ln(p);m.colorSpace=sn;let v=new Ve;v.position.set(0,Ll,pu),s.add(v);let w=new zt({map:m,roughness:.75,emissive:"#f7c948",emissiveIntensity:.16,transparent:!0}),M=new xe(new _n(ca,64,40),w);M.rotation.z=.32,v.add(M);let R=new Bn({map:Dl(),color:"#f7c948",blending:An,depthWrite:!1,transparent:!0,toneMapped:!1}),b=new On(R);b.scale.setScalar(ca*4.4),b.renderOrder=-1,v.add(b);let g=new Ve;g.rotation.set(1.22,0,-.3),v.add(g);let S=[0,1,2,3].map(L=>{let F=new Ut({color:"#f7c948",transparent:!0,opacity:.5,toneMapped:!1,depthWrite:!1});return g.add(new xe(new Yn(ca*(1.42+L*.16),.06,8,180),F)),F}),C=380,I=new Ut({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),N=new zn(new Jt(.06,.06,1),I,C);N.frustumCulled=!1,s.add(N);let B=Array.from({length:C},(L,F)=>{let ie=Pn(F*1.3)*Math.PI*2,A=3+Pn(F*2.9)**.7*22;return{x:Math.cos(ie)*A,y:Ll+Math.sin(ie)*A*.7,z:Si(-330,18,Pn(F*4.1))}}),U=new Re,D=new Float32Array(900*3);for(let L=0;L<900;L++)D.set([(Pn(L*1.1)-.5)*1800,(Pn(L*2.2)-.5)*1100,-900-Pn(L*3.3)*500],L*3);let K=new Vt;K.setAttribute("position",new an(D,3));let Y=new Ri({color:"#ffffff",size:2,sizeAttenuation:!1,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),ne=new Vi(K,Y);ne.frustumCulled=!1,s.add(ne);let ue=er(64,L=>{let F=Pn(L*5.3)*Math.PI*2,ie=7+Pn(L*6.1)**.8*30;return{x:Math.cos(F)*ie*1.25,y:Ll+Math.sin(F)*ie*.7-2,z0:Si(-280,-24,Pn(L*7.7)),size:9+Pn(L*8.9)*16,pos:pi(0,0,-400)}});s.add(ue.group);let se=new en(30,1,.1,2600),oe=$m/2/Math.tan(15*Math.PI/180),ye=new Ut({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Be=new xe(new fn(4,4),ye);Be.position.z=-.3,Be.renderOrder=999,se.add(Be),s.add(se);let Ze=1,ae=1,Se=.01;function be(){Ze=n.clientWidth,ae=n.clientHeight,!(!Ze||!ae)&&(i.setSize(Ze,ae,!1),se.aspect=Ze/ae,Se=$m/ae,(!He||He.t<tr)&&(se.position.set(0,0,oe),se.fov=30,se.lookAt(0,0,0)),se.updateProjectionMatrix(),se.updateMatrixWorld())}let Oe=(L,F)=>pi((L-Ze/2)*Se,(ae/2-F)*Se,0),Le=new en(22,1,.1,60);Ks(Le);function je(L){let F=st=>{let Te=pi(0,st,0).project(Le);return[L.left+(Te.x+1)/2*L.width,L.top+(1-Te.y)/2*L.height]},[ie,A]=F(0),[,V]=F(la*2),Z=(A-V)/(la*2)*Se,fe=Oe(ie,A),pe=fe.clone().addScaledVector(fu,la*Z),de=pi(0,la,0).sub(Le.position).normalize(),Fe=pe.clone().sub(se.position).normalize();return{feet:fe,mid:pe,s:Z,align:new Ht().setFromUnitVectors(de,Fe)}}let pt=new Ht().setFromEuler(new ui(-.8,Math.PI,0,"XYZ")),He=null,$e=0,Je=0,he=0,Me=0,Ue=L=>e?.(L),ke=(L,F)=>{He.fired.has(L)||(He.fired.add(L),F?.())},Ae=pi(),Xe=pi(),Ye=pi(),rt=new Ht,ct=new Re,qe=new Re,q=pi(),Dt=pi(),ft=pi(),ot=new $t,Ie=pi(0,Ll+ca*.1,pu+ca*.96);function j(L){if(He.day){n.style.background=du(L,He.tone);return}let[F,ie,A]=He.tone;n.style.background=`radial-gradient(90% 70% at 50% 42%, rgba(${F},${ie},${A},${(.2*L).toFixed(3)}), rgba(${F},${ie},${A},0) 72%), rgba(${wE},${L.toFixed(3)})`}function $(L){let F=He;F.t+=L;let ie=F.t,A=F.spot.s;ie>.04&&ke("swap",()=>F.cb.swap?.());let V=ss(rs(ie,0,.2));j(V),M.rotation.y+=L*.18,w.opacity=V,R.opacity=V*(F.day?.28:.75);let Z=ss(rs(ie,wr-.05,wr+.2));S.forEach(Ce=>{Ce.opacity=V*Si(.45,1,Z)}),g.scale.setScalar(1+.14*Z);let fe=0;if(ie<tr){let Ce=ss(rs(ie,.02,.26));ie<.3&&(he+=(-.18*Ce-he)*(1-Math.exp(-18*L)),Me=0),ie>.1&&ke("ignite",()=>{Ue("ignite"),a.set("excited")}),ie>.3&&ke("launch",()=>{Ue("launch"),Me=8,a.set("leap")});let _e=1-(1-ss(rs(ie,.3,tr)))**2;Xe.copy(l.position),l.position.copy(F.spot.mid).addScaledVector(fu,1.2*A*_e),ie<.3&&(l.position.x+=(Pn(ie*300)-.5)*.04*A*Ce),Ae.subVectors(l.position,Xe).divideScalar(Math.max(L,.001)),Ae.lengthSq()<1e-6&&Ae.copy(fu),l.quaternion.copy(F.spot.align).slerp(pt,ss(rs(ie,.3,tr))),Je=Si(Je,ie>.3?1.1:ie>.1?.35:0,1-Math.exp(-12*L)),F.L=l.position.clone()}else if(ie<wr){ke("whoosh",()=>Ue("whoosh")),fe=rs(ie,tr,wr);let Ce=fe**1.7,_e=ss(fe);Xe.copy(l.position),l.position.set(Si(F.L.x,Ie.x,_e)+Math.sin(fe*Math.PI*2)*.35*A*(1-fe),Si(F.L.y,Ie.y,_e)+Math.sin(fe*Math.PI)*.5*A,Si(F.L.z,Ie.z,Ce)),Ae.subVectors(l.position,Xe).divideScalar(Math.max(L,.001)),l.quaternion.copy(pt),c.rotation.y=ss(rs(fe,.3,.55))*Math.PI*2,Je=Si(Je,1.25,1-Math.exp(-10*L)),fe>.55&&ke("pass",()=>Ue("pass"))}else fe=1,ke("arrive",()=>{l.visible=!1,Je=0,Ue("twinkle");for(let Ce=0;Ce<50;Ce++){let _e=Pn(Ce*9.1)*Math.PI*2,et=4+Pn(Ce*4.4)*10;_.emit(Ie.clone(),pi(Math.cos(_e)*et,Math.sin(_e)*et,Pn(Ce)*2),{life:.45+Pn(Ce)*.4,s:.06+Pn(Ce*2)*.12})}});if(ie>=tr){let Ce=ss(rs(fe,0,.32)),_e=ss(rs(ie,wr,Il+.25)),et=Si(oe-F.L.z,TE,Ce),Bt=ie<wr?l.position.x:Ie.x,qt=ie<wr?l.position.y:Ie.y,cn=ie<wr?l.position.z:Ie.z;q.set(Si(0,Bt,Ce),Si(0,qt+.7*A,Ce),cn+et),_e>0&&q.lerp(pi(Ie.x,Ie.y,pu+ca*.55),_e),Dt.set(Si(0,Ie.x,Ce),Si(0,Ll+.4,Ce),Si(0,pu,Ce)),se.position.copy(q),se.lookAt(Dt),se.fov=30+12*ss(rs(fe,.05,.45))+18*_e,se.updateProjectionMatrix(),se.updateMatrixWorld()}let pe=ss(rs(ie,Il,Il+.18)),de=ss(rs(ie,If-.24,If-.06));if(ye.opacity=pe,ye.color.copy(ct).lerp(qe,de),ie>=If&&ke("done",()=>{n.style.background=F.end,F.over=!0,F.cb.done?.()}),l.visible&&Je>.5){let Ce=A;Ye.set(0,-la*.78,0).applyQuaternion(rt.copy(l.quaternion)).multiplyScalar(Ce).add(l.position),y.thick(.1*Ce),y.lay(Ye,Ae.lengthSq()>1e-6?Ae:fu,se.position,$e,.16*Ce);for(let _e=0;_e<2;_e++){let et=Pn($e*91+_e*13);_.emit(Ye.clone().add(pi((et-.5)*.7*Ce,(Pn(et*7)-.5)*.7*Ce,0)),pi((Pn(et*3)-.5)*2*Ce,(Pn(et*5)-.5)*2*Ce,0),{life:.4+et*.35,s:(.06+Pn(et*11)*.08)*Ce})}}let Fe=ie>=tr?ft.distanceTo(se.position)/Math.max(L,.001):0;ft.copy(se.position);let st=.3+Math.min(Fe,260)*.05,Te=ie>=tr*.6?30:0;I.opacity=V*Math.min(1,(Fe+Te)/60)*(1-pe),Y.opacity=F.day?0:V*.8*(1-pe),ue.mat.opacity=F.day?V*(1-pe):0;let We=se.position.z;if(F.day)for(let Ce of ue.puffs)Ce.z+=Te*L,Ce.z>We+6&&(Ce.z-=340),Ce.s.position.set(Ce.x,Ce.y,Ce.z);for(let Ce=0;Ce<C;Ce++){let _e=B[Ce];_e.z+=Te*L,_e.z>We+2&&(_e.z-=340),ot.position.set(_e.x,_e.y,_e.z),ot.scale.set(1,1,st),ot.updateMatrix(),N.setMatrixAt(Ce,ot.matrix)}N.instanceMatrix.needsUpdate=!0}function te(L){Me+=-he*230*L,Me*=Math.exp(-10*L),he=Lf(he+Me*L,-.32,.32),h.scale.set(1-he*.5,1+he,1-he*.5),Tr(u,$e*1.8,.9),f.forEach((F,ie)=>{let A=Je*(.95+.12*Math.sin($e*37+ie*2)+.06*Math.sin($e*71+ie));F.visible=A>.02,F.scale.set(.2*Math.min(1,Je*2+.3),.42*A,.2*Math.min(1,Je*2+.3))}),a.lookAt(0,0),a.update(L,se),y.update($e),_.update(L,se,$e),s.updateMatrixWorld(!0)}let T=0,E=0,H=!1,ce=L=>{let F=Lf((L-T)/1e3,0,.05);T=L,i.ready&&He&&!He.over&&($e+=F,$(F),te(F)),i.render(s,se),He&&!He.over?E=requestAnimationFrame(ce):H=!1},ee=new ResizeObserver(()=>{be(),H||i.render(s,se)});be(),a.set("happy",!0),a.still();let le=[l,v,N,ne,ue.group];return le.forEach(L=>{L.visible=!1}),i.softStart(s,se),ee.observe(n),{play(L,{color:F="#f7c948",color2:ie="#ff9f1c",dark:A="#c9921a",end:V="#0f0d1c",day:Z=!1}={},fe={}){let pe=L?.();if(!pe){fe.swap?.(),fe.done?.();return}cancelAnimationFrame(E),He={t:0,cb:fe,fired:new Set,over:!1,tone:AE(F),end:V,day:Z,L:null,spot:null},be(),He.spot=je(pe),mu(p,F,ie,A),m.needsUpdate=!0,w.emissive.set(F),R.color.set(F),S.forEach(de=>de.color.set(F)),ct.set(F).lerp(new Re("#ffffff"),.55),qe.set(V),B.forEach((de,Fe)=>{U.set(Fe%4?Z&&Fe%3===0?"#4aa3e3":"#ffffff":F),N.setColorAt(Fe,U)}),ue.puffs.forEach(de=>{de.z=de.z0,de.s.position.set(de.x,de.y,de.z)}),N.instanceColor.needsUpdate=!0,y.clear(),_.clear(),Je=0,he=0,Me=0,c.rotation.set(0,0,0),ft.set(0,0,oe),B.forEach((de,Fe)=>{de.z=Si(-330,18,Pn(Fe*4.1))}),l.position.copy(He.spot.mid),l.quaternion.copy(He.spot.align),l.scale.setScalar(He.spot.s),le.forEach(de=>{de.visible=!0}),a.set("happy",!0),H=!0,T=performance.now(),E=requestAnimationFrame(ce)},skip(){let L=He;!L||L.over||L.t>=Il||(ke("swap",()=>L.cb.swap?.()),L.fired.add("arrive"),l.visible=!1,y.clear(),Je=0,L.t<tr&&(L.L=l.position.clone()),L.t=Il)},get busy(){return!!He&&!He.over},destroy(){cancelAnimationFrame(E),ee.disconnect(),He=null,s.traverse(L=>{L.geometry?.dispose();for(let F of[L.material].flat())F?.map?.dispose(),F?.dispose?.()}),i.dispose()}}}var yu=(n,e,t)=>Math.max(e,Math.min(t,n)),jn=n=>n*n*(3-2*n),bi=(n,e,t)=>n+(e-n)*t,PE=n=>n*n*n*(n*(n*6-15)+10),Sn=(n,e,t)=>yu((n-e)/(t-e),0,1),Zt=(n=0,e=0,t=0)=>new O(n,e,t),kt=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},ir=6,Nl=.62,gu=1.15,mi=Zt(0,1,0),ha=Zt(0,ir,0),Df=[.45,.72,.99,1.26],xu=[[1.7,2.08,.75],[2.12,2.55,1.05]],Ul=2.62,gi=3.05,gs=[3.1,3.44],os=3.46,Fl=4.35,Ps=6,io=7.15,nr=7.45,Rr=8.75,IE=9.2,Ti=Zt(.42,.2,-1).normalize(),LE=[8,7,26],DE=(n,e)=>new Ft({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e}),NE=n=>{let e=new Re(n);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]};function UE(n,e,t,i){let s=n.getContext("2d"),r=n.width,o=n.height,a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,i),a.addColorStop(.22,t),a.addColorStop(.5,e),a.addColorStop(.78,t),a.addColorStop(1,i),s.fillStyle=a,s.fillRect(0,0,r,o);for(let l=0;l<18;l++){let c=kt(l*3.7)*o,h=4+kt(l*5.1)*18;s.globalAlpha=.12+kt(l*7.3)*.18,s.fillStyle=l%3?"#ffffff":i,s.beginPath(),s.moveTo(0,c);for(let u=0;u<=r;u+=16)s.lineTo(u,c+Math.sin(u/r*Math.PI*4+l)*h*.35);s.lineTo(r,c+h),s.lineTo(0,c+h),s.closePath(),s.fill()}s.globalAlpha=1}function FE(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new ln(n)}function OE(n=1,e=.46){let t=new oi;for(let i=0;i<10;i++){let s=i/10*Math.PI*2+Math.PI/2,r=i%2?n*e:n;t[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function Jm(n,e){let t=document.createElement("canvas");t.width=512,t.height=256;let i=new ln(t);i.colorSpace=sn;let s=new Ve,r=new zt({map:i,roughness:.78,emissive:"#ffffff",emissiveIntensity:.14}),o=new xe(new _n(n,72,48),r);o.rotation.z=.28,s.add(o);let a=new Bn({map:e,blending:An,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:.7}),l=new On(a);return l.scale.setScalar(n*4.2),l.renderOrder=-1,s.add(l),{g:s,ball:o,mat:r,glowMat:a,paint(c,h,u){UE(t,c,h,u),i.needsUpdate=!0,r.emissive.set(c),a.color.set(c)}}}function HE(n,{onEvent:e}={}){let t=Kn.orange,i=Mi(n);i.setPixelRatio(Math.min(devicePixelRatio,1.5));let s=new Fn;s.environment=i.env,s.environmentIntensity=.55;let r=new vn("#ffffff",2.2),o=new vn(t.rim,1.2);r.position.set(-6,10,8),o.position.set(6,4,-8),s.add(new Vn("#ffffff","#ffd2a8",.8),r,o);let a=FE(),l=Jm(ir,a);s.add(l.g);let c=new Ve;c.rotation.set(Math.PI/2-.32,0,.18),s.add(c);let h=[],u=[],d=[];for(let ve=0;ve<4;ve++){let Pe=new Ut({color:"#ffffff",transparent:!0,opacity:.15,toneMapped:!1,depthWrite:!1}),Ke=ir*(1.42+ve*.17),xt=new xe(new Yn(Ke,.075,8,200),Pe);c.add(xt),h.push(Pe),u.push(xt);let _t=new On(new Bn({map:a,blending:An,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:0}));_t.scale.setScalar(1.1),c.add(_t),d.push({s:_t,R:Ke,a:kt(ve*3.3)*Math.PI*2,w:.5+ve*.12})}let f=new Ut({color:"#ffffff",transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,side:gn,blending:An}),y=new xe(new Xs(.86,1,96),f);y.rotation.x=-Math.PI/2,y.position.copy(ha).y+=.04,s.add(y);let _=f.clone(),p=new xe(new Yn(ir*1.9,.16,8,200),_);c.add(p);let m=Jm(14,a);s.add(m.g);let v=qi();v.theme("orange",!0);let w=new Ve,M=new Ve,R=new Ve;w.add(M),M.add(R),R.position.y=-gu,R.add(v.object),s.add(w),w.scale.setScalar(Nl);let b=br(40,6),g=["#ff4a10","#ff9d00","#ffe26a"].map(ve=>DE(new Re(ve).multiplyScalar(.45),{emissive:ve,emissiveIntensity:.65,clearcoat:0})),S=[-.24,.24].map(ve=>{let Pe=new Ve;return Pe.position.set(ve,.02,.04),[1,.66,.38].forEach((Ke,xt)=>{let _t=new xe(b,g[xt]);_t.scale.setScalar(Ke),_t.position.set(0,(1-Ke)*.9,.01*xt),_t.rotation.z=Math.PI,Pe.add(_t)}),R.add(Pe),Pe}),C=new Bn({map:a,blending:An,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:0}),I=new On(C);I.scale.setScalar(3.4),w.add(I);let N=uu();s.add(N.mesh);let B=Cs(new Pi(Pl(1,.26)),new Ut({toneMapped:!1,side:gn}),320,{colors:["#ffffff","#ffd23a","#ff9d00","#ffffff","#ffe68f"],drag:1.2,face:!0}),U=Cs(new Pi(OE(1)),new Ut({toneMapped:!1,side:gn}),90,{colors:["#ff2a4d","#ffcc00","#22c55e","#0ea5ff","#a43cf5","#ffffff"],drag:1.4,gravity:2,face:!0});s.add(B.mesh,U.mesh);let D=new Float32Array(1400*3);for(let ve=0;ve<1400;ve++){let Pe=kt(ve*1.7)*2-1,Ke=kt(ve*2.3)*Math.PI*2,xt=700+kt(ve*3.1)*300,_t=Math.sqrt(1-Pe*Pe);D.set([Math.cos(Ke)*_t*xt,Pe*xt,Math.sin(Ke)*_t*xt],ve*3)}let K=new Vt;K.setAttribute("position",new an(D,3));let Y=new Ri({color:"#ffffff",size:1.8,sizeAttenuation:!1,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),ne=new Vi(K,Y);ne.frustumCulled=!1,s.add(ne);let ue=Zt(13,ir+19,-15),se=Zt().crossVectors(Ti,mi).normalize(),oe=Zt().crossVectors(se,Ti).normalize(),ye=er(96,ve=>{if(ve<26){let _t=kt(ve*3.9)*Math.PI*2,Qe=11+kt(ve*4.4)*60;return{pos:Zt(Math.cos(_t)*Qe,-ir-4-kt(ve*5.5)*6,Math.sin(_t)*Qe),size:16+kt(ve*6.6)*22}}if(ve<52){let _t=kt(ve*7.1)*Math.PI*2,Qe=170+kt(ve*2.7)*90;return{pos:Zt(Math.cos(_t)*Qe,-30+kt(ve*8.3)*60,Math.sin(_t)*Qe),size:50+kt(ve*9.1)*60}}let Pe=14+kt(ve*1.9)*290,Ke=kt(ve*6.3)*Math.PI*2,xt=7+kt(ve*3.3)*26;return{pos:ue.clone().addScaledVector(Ti,Pe).addScaledVector(se,Math.cos(Ke)*xt).addScaledVector(oe,Math.sin(Ke)*xt*.8),size:10+kt(ve*4.8)*16}});s.add(ye.group);let Be=320,Ze=new Ut({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),ae=new zn(new Jt(.07,.07,1),Ze,Be);ae.frustumCulled=!1,s.add(ae);let Se=Array.from({length:Be},(ve,Pe)=>({a:kt(Pe*1.3)*Math.PI*2,r:2.5+kt(Pe*2.9)**.7*26,d:kt(Pe*4.1)*300})),be=new Re,Oe=new en(36,1,.1,3e3),Le=new Ut({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),je=new xe(new fn(4,4),Le);je.position.z=-.3,je.renderOrder=999,Oe.add(je),s.add(Oe);function pt(){let ve=n.clientWidth,Pe=n.clientHeight;!ve||!Pe||(i.setSize(ve,Pe,!1),Oe.aspect=ve/Pe,He=ve/Pe<1?yu(1/(ve/Pe),1,1.8):1,Oe.updateProjectionMatrix())}let He=1,$e=Zt(),Je=Zt(),he=Zt(),Me=Zt(),Ue=Zt(),ke=Zt(),Ae=Zt(),Xe=Zt();function Ye(ve,Pe){let Ke=1-ve;return Pe.set(0,0,0).addScaledVector($e,Ke*Ke*Ke).addScaledVector(Je,3*Ke*Ke*ve).addScaledVector(he,3*Ke*ve*ve).addScaledVector(Me,ve*ve*ve)}let rt=ve=>{let Pe=ve-gi;return ha.y+gu*Nl+9.5*Pe-5*Pe*Pe};function ct(ve,Pe){if(ve<gi){let Ke=0;for(let[xt,_t,Qe]of xu){let on=Sn(ve,xt,_t);on>0&&on<1&&(Ke+=4*on*(1-on)*Qe)}return Pe.copy(ha).addScaledVector(mi,gu*Nl+Ke)}if(ve<os)return Pe.set(0,rt(ve),0);if(ve<Ps){let Ke=PE(Sn(ve,os,Ps)),xt=Ke*Math.PI*2*2.2,_t=Math.sin(Math.PI*Ke)*1.1*(1-Ke*.6);return Ye(Ke,Pe),Pe.add(Ae.set(Math.cos(xt)*_t,0,Math.sin(xt)*_t))}return ve<nr?Pe.copy(Me).addScaledVector(Ti,2.6*(1-(1-Sn(ve,Ps,nr))**2)):Pe.copy(Ue).addScaledVector(Ti,300*Sn(ve,nr,Rr+.3)**2.3)}let qe=Zt(),q=Zt(),Dt=Zt(),ft=Zt(),ot=[{at:0,blend:0,f:(ve,Pe)=>{let Ke=jn(Sn(ve,0,1.6)),xt=-1.05+.55*Ke,_t=bi(42,30,Ke);Pe.pos.set(Math.sin(xt)*_t,bi(10,6.5,Ke),Math.cos(xt)*_t),Pe.look.set(0,bi(1.5,3.5,Ke),0),Pe.fov=34}},{at:1.2,blend:.85,f:(ve,Pe)=>{let Ke=jn(Sn(ve,1.5,3));Pe.pos.copy(ha).add(Xe.set(bi(-3.6,-1.6,Ke),bi(1.6,.2,Ke),bi(4.8,2.6,Ke))),Pe.look.copy(qe).addScaledVector(mi,bi(.15,.45,Ke)),Pe.fov=bi(36,44,Ke)}},{at:gs[0]-.04,blend:.14,f:(ve,Pe)=>{let Ke=jn(Sn(ve,gs[0],gs[1]+.02)),xt=Math.atan2(-1.6,2.6)+Ke*Math.PI*1.15,_t=4.4;Pe.pos.set(qe.x+Math.sin(xt)*_t,qe.y+.35+Math.sin(Ke*Math.PI)*.9,qe.z+Math.cos(xt)*_t),Pe.look.copy(qe),Pe.fov=40}},{at:os,blend:.3,f:(ve,Pe)=>{Pe.pos.copy(qe).add(Xe.set(1.6,-3.4,4.4)),Pe.look.copy(qe).addScaledVector(q,.12),Pe.fov=52}},{at:Fl,blend:.75,f:(ve,Pe)=>{let Ke=jn(Sn(ve,Fl,Ps));Pe.pos.copy(qe).add(Xe.set(bi(-7,-11,Ke),bi(-1,-2.5,Ke),bi(6.5,9,Ke))),Pe.look.copy(qe).addScaledVector(Ae.copy(qe).negate().normalize(),bi(1.2,2.6,Ke)),Pe.fov=44}},{at:Ps-.1,blend:.9,f:(ve,Pe)=>{Pe.pos.copy(qe).addScaledVector(Ti,6.2).addScaledVector(mi,1.2),Pe.look.copy(qe).lerp(Ae.set(0,2,0),.1),Pe.fov=38}},{at:io+.1,blend:.55,f:(ve,Pe)=>{let Ke=Sn(ve,nr,Rr);Pe.pos.copy(qe).addScaledVector(Ti,-5).addScaledVector(mi,1.4),Pe.look.copy(ke),Pe.fov=46+30*jn(Ke)}}],Ie={pos:Zt(),look:Zt(),fov:36},j={pos:Zt(),look:Zt(),fov:36},$=Zt();function te(ve){let Pe=0;for(;Pe+1<ot.length&&ve>=ot[Pe+1].at;)Pe++;let Ke=ot[Pe];Ke.f(ve,j);let xt=Pe?jn(Sn(ve,Ke.at,Ke.at+Ke.blend)):1;if(xt<1){ot[Pe-1].f(ve,Ie),Dt.lerpVectors(Ie.pos,j.pos,xt),ft.lerpVectors(Ie.look,j.look,xt),Oe.fov=bi(Ie.fov,j.fov,xt),$.subVectors(j.pos,Ie.pos);let _t=$.length();_t>.001&&($.cross(mi),$.lengthSq()<1e-6&&$.set(1,0,0),Dt.addScaledVector($.normalize(),Math.sin(Math.PI*xt)*_t*.45))}else Dt.copy(j.pos),ft.copy(j.look),Oe.fov=j.fov;Oe.fov=Math.min(100,Oe.fov*He**.6)}let T=Zt(),E=Zt(),H=Zt(),ce=new Ct,ee=new Ht;function le(ve,Pe,Ke){return E.copy(ve).normalize(),H.copy(Pe).addScaledVector(E,-Pe.dot(E)),H.lengthSq()<1e-6&&H.set(0,0,1).addScaledVector(E,-E.z),H.normalize(),T.crossVectors(E,H).normalize(),H.crossVectors(T,E),Ke.setFromRotationMatrix(ce.makeBasis(T,E,H))}let re=null,L=0,F=0,ie=0,A=0,V=0,Z=ve=>e?.(ve),fe=(ve,Pe)=>{re.fired.has(ve)||(re.fired.add(ve),Pe?.())},pe=Zt(),de=Zt(),Fe=new Ht,st=Zt(1,0,0),Te=new Re,We=new Re;function Ce(ve){if(re.day){n.style.background=du(ve,re.tone);return}let[Pe,Ke,xt]=re.tone;n.style.background=`radial-gradient(80% 70% at 50% 40%, rgba(${Pe},${Ke},${xt},${(.16*ve).toFixed(3)}), rgba(${Pe},${Ke},${xt},0) 70%), rgba(${LE},${ve.toFixed(3)})`}function _e(ve){let Pe=re,xt=1-.8*(jn(Sn(Pe.\u03C4,gs[0]-.05,gs[0]+.02))*(1-jn(Sn(Pe.\u03C4,gs[1]-.03,gs[1]+.04)))),_t=ve*xt;Pe.\u03C4+=_t;let Qe=Pe.\u03C4,on=jn(Sn(Pe.t+=ve,0,.35));Ce(on),pe.copy(qe),ct(Qe,qe),q.subVectors(qe,pe).divideScalar(Math.max(_t,1e-4)),l.ball.rotation.y+=_t*.12,m.ball.rotation.y+=_t*.1,l.mat.opacity=1,l.glowMat.opacity=(Pe.day?.25:.75)*on,Df.forEach((x,P)=>{let k=jn(Sn(Qe,x,x+.25)),G=Math.max(0,1-Math.abs(Qe-x-.05)/.3),X=Math.max(0,1-Math.abs(Qe-gi-.05)/.35);Qe>=x&&fe(`ring${P}`,()=>Z("ring")),h[P].opacity=on*bi(.14,.95,k),h[P].color.copy(Pe.c).lerp(Te.set("#ffffff"),Math.max(G,X)*.85),u[P].scale.setScalar(1+.08*G+.1*X)});let bn=jn(Sn(Qe,Ul-.15,gi));d.forEach((x,P)=>{x.a+=_t*x.w*(1+6*bn);let k=jn(Sn(Qe,Df[P],Df[P]+.3));x.s.position.set(Math.cos(x.a)*x.R,Math.sin(x.a)*x.R,0),x.s.material.opacity=k*on,x.s.material.color.copy(Pe.c).lerp(Te.set("#ffffff"),.5)});let kn=Sn(Qe,gi,gi+.32),Qn=Sn(Qe,gi+.02,gi+.42);if(y.scale.setScalar(.3+11*(1-(1-kn)**2)),f.opacity=kn>0&&kn<1?(1-kn)*.95:0,f.color.copy(Pe.c).lerp(Te.set("#ffffff"),.5),p.scale.setScalar(.7+1.6*(1-(1-Qn)**2)),_.opacity=Qn>0&&Qn<1?(1-Qn)*.8:0,_.color.copy(Pe.c),Qe>.05&&fe("wave0",()=>v.set("wave")),Qe>xu[0][0]&&fe("hop0",()=>{v.set("excited"),Z("hop"),A=5}),Qe>xu[1][0]&&fe("hop1",()=>{Z("hop"),A=6}),Qe>Ul&&fe("charge",()=>{v.set("charging"),Z("charge")}),Qe<gi){for(let[x,P]of xu)Math.abs(Qe-P)<.02&&(A=-4);if(Qe>Ul&&(ie+=(-.24*jn(Sn(Qe,Ul,gi-.08))-ie)*(1-Math.exp(-16*ve)),A=0),Qe>Ul-.15)for(let x=0;x<3;x++){let P=kt(L*53+x*7.7),k=u[Math.floor(P*4)],G=kt(P*13)*Math.PI*2,X=ir*(1.42+Math.floor(P*4)*.17),me=Ae.set(Math.cos(G)*X,Math.sin(G)*X,0).applyMatrix4(k.matrixWorld).clone(),ge=.45;B.emit(me,Xe.subVectors(qe,me).divideScalar(ge),{life:ge,s:.12+kt(P*5)*.1})}}Qe>=gi&&fe("jump",()=>{Z("launch"),v.set("leap"),A=9,ie=-.2;for(let x=0;x<70;x++){let P=kt(x*9.1)*Math.PI*2,k=4+kt(x*4.4)*9;B.emit(ha.clone().addScaledVector(mi,.2),Zt(Math.cos(P)*k,1+kt(x)*5,Math.sin(P)*k),{life:.6+kt(x)*.6,s:.08+kt(x*2)*.14})}for(let x=0;x<40;x++){let P=kt(x*3.1)*Math.PI*2,k=4+kt(x*6.4)*5;U.emit(ha.clone().addScaledVector(mi,.3),Zt(Math.cos(P)*k,1+kt(x*2)*3,Math.sin(P)*k),{life:1+kt(x)*.6,s:.05+kt(x*3)*.06,spin:6})}}),Qe>=gs[0]&&fe("slow",()=>Z("slow")),Qe>=os&&fe("boost",()=>{Z("ignite"),setTimeout(()=>Z("whoosh"),120)}),Qe>=Fl&&fe("surf",()=>v.set("surfcool")),Qe>=Ps+.25&&fe("waveBye",()=>{v.set("wave"),Z("wave")}),Qe>=io&&fe("turn",()=>v.set("excited")),Qe>=nr&&fe("warp",()=>{Z("warp"),v.set("leap")}),Qe>=Rr&&fe("flash",()=>Z("flash")),te(Qe);let Oi=mi,ze=Xe.subVectors(Dt,qe);if(Qe>=os&&Qe<Ps&&(Oi=Ae.copy(mi).lerp(q.lengthSq()>1e-4?Ae.copy(q).normalize():mi,.45).normalize()),Qe>=Ps&&Qe<io&&(Oi=Ae.copy(mi).addScaledVector(Ti,.15).normalize()),Qe>=io){let x=jn(Sn(Qe,io,nr+.1));Oi=Ae.copy(mi).lerp(Ti,x).normalize(),ze=Xe.copy(Dt).sub(qe).lerp(Zt(0,-1,0),x)}le(Oi,ze,ee);let Q=Qe>=gs[0]-.02&&Qe<os+.05?jn(Sn(Qe,gs[0]-.02,gs[1])):0;if(Q>0&&ee.multiply(Fe.setFromAxisAngle(st,-Q*Math.PI*2)),w.quaternion.slerp(ee,Qe<gi+.01||Q>0?1:1-Math.exp(-9*ve)),w.position.copy(qe),M.rotation.y=Qe>=os?jn(Sn(Qe,os+.15,os+.9))*Math.PI*2:0,C.opacity=bn*(.55+.25*Math.sin(L*30))*(1-Sn(Qe,gi,gi+.3)),C.color.copy(Pe.c),V=.05*bn*(Qe<gi?1:0)+.12*Math.max(0,1-Math.abs(Qe-gi)/.15)+.06*Math.max(0,1-Math.abs(Qe-os)/.25),F=bi(F,Qe<os?0:Qe<Fl?1.3:Qe<Ps?.95:Qe<io?.3:1.4,1-Math.exp(-10*ve)),Oe.position.copy(Dt).add(Ae.set((kt(L*91)-.5)*V,(kt(L*57)-.5)*V,0)),Oe.lookAt(ft),Oe.updateProjectionMatrix(),Oe.updateMatrixWorld(),m.g.visible=Qe>Fl,m.glowMat.opacity=(Pe.day?.35:.8)*jn(Sn(Qe,Ps,io+.5)),F>.25){de.set(0,-gu*.78,0).applyQuaternion(w.quaternion).multiplyScalar(Nl).add(w.position),N.thick(.13*Nl*1.6),N.lay(de,q.lengthSq()>1e-6?q:mi,Oe.position,L,.1);for(let x=0;x<2;x++){let P=kt(L*91+x*13);B.emit(de.clone().add(Zt((P-.5)*.5,(kt(P*7)-.5)*.5,(kt(P*3)-.5)*.5)),Zt((kt(P*3)-.5)*2,-1-kt(P*5)*2,(kt(P*9)-.5)*2),{life:.4+P*.35,s:.06+kt(P*11)*.08})}}let Mt=jn(Sn(Qe,nr,nr+.5)),z=jn(Sn(Qe,Rr,Rr+.35));if(Ze.opacity=Mt*(1-z),Y.opacity=Pe.day?0:on*.85*(1-Mt*.6),ye.mat.opacity=Pe.day?on*(1-z):0,Mt>0){let x=Sn(Qe,nr,Rr)**1.3,P=1+x*26;T.crossVectors(Ti,mi).normalize(),E.crossVectors(T,Ti).normalize();for(let k=0;k<Be;k++){let G=Se[k];G.d-=_t*(40+x*380),G.d<-10&&(G.d+=300),et.position.copy(Oe.position).addScaledVector(Ti,G.d).addScaledVector(T,Math.cos(G.a)*G.r).addScaledVector(E,Math.sin(G.a)*G.r),et.lookAt(Ae.copy(et.position).add(Ti)),et.scale.set(1,1,P),et.updateMatrix(),ae.setMatrixAt(k,et.matrix)}ae.instanceMatrix.needsUpdate=!0}Le.opacity=z,Le.color.copy(We),Qe>=IE&&fe("done",()=>{Pe.over=!0,Pe.cb.done?.()})}let et=new $t;function Bt(ve){A+=-ie*220*ve,A*=Math.exp(-9*ve),ie=yu(ie+A*ve,-.32,.32),R.scale.set(1-ie*.5,1+ie,1-ie*.5),Tr(b,L*1.8,.9),S.forEach((Pe,Ke)=>{let xt=F*(.95+.12*Math.sin(L*37+Ke*2)+.06*Math.sin(L*71+Ke));Pe.visible=xt>.02,Pe.scale.set(.2*Math.min(1,F*2+.3),.42*xt,.2*Math.min(1,F*2+.3))}),v.lookAt(0,0),v.update(ve,Oe),N.update(L),B.update(ve,Oe,L),U.update(ve,Oe,L),s.updateMatrixWorld(!0)}let qt=0,cn=0,Gt=!1,Un=ve=>{let Pe=yu((ve-qt)/1e3,0,.05);qt=ve,i.ready&&re&&!re.over&&(L+=Pe,_e(Pe),Bt(Pe)),i.render(s,Oe),re&&!re.over?cn=requestAnimationFrame(Un):Gt=!1},wn=new ResizeObserver(()=>{pt(),Gt||i.render(s,Oe)});pt(),v.set("happy",!0),v.still(),Oe.position.set(0,10,42),Oe.lookAt(0,2,0);let qn=[w,l.g,c,m.g,ae,ne,y,ye.group];return qn.forEach(ve=>{ve.visible=!1}),i.softStart(s,Oe),wn.observe(n),{play({color:ve="#f7c948",color2:Pe="#ff9f1c",dark:Ke="#c9921a",next:xt="#e8833a",day:_t=!1}={},Qe={}){cancelAnimationFrame(cn),re={t:0,\u03C4:0,cb:Qe,fired:new Set,over:!1,tone:NE(ve),c:new Re(ve),day:_t},pt(),l.paint(ve,Pe,Ke);let on=new Re(xt);m.paint(xt,"#"+on.clone().lerp(new Re("#ffffff"),.25).getHexString(),"#"+on.clone().multiplyScalar(.6).getHexString()),We.set(ve).lerp(new Re("#ffffff"),.6),$e.set(0,rt(os),0),Je.copy($e).add(Zt(0,7,0)),he.set(7,ir+14,-5),Me.set(13,ir+19,-15),Ue.copy(Me).addScaledVector(Ti,2.6),ke.copy(Me).addScaledVector(Ti,330),m.g.position.copy(ke),Se.forEach((bn,kn)=>{be.set(kn%3?_t&&kn%2?"#4aa3e3":"#ffffff":ve),ae.setColorAt(kn,be)}),ae.instanceColor.needsUpdate=!0,N.clear(),B.clear(),U.clear(),F=0,ie=0,A=0,M.rotation.set(0,0,0),ct(0,qe),w.position.copy(qe),pe.copy(qe),te(0),le(mi,Xe.subVectors(Zt(-3.6,0,4.8),Zt()),w.quaternion),qn.forEach(bn=>{bn.visible=!0}),m.g.visible=!1,v.set("wave",!0),Gt=!0,qt=performance.now(),cn=requestAnimationFrame(Un)},skip(){let ve=re;!ve||ve.over||ve.\u03C4>=Rr||(["jump","boost","surf","waveBye","turn","warp","slow","charge","hop0","hop1","ring0","ring1","ring2","ring3"].forEach(Pe=>ve.fired.add(Pe)),N.clear(),B.clear(),U.clear(),w.visible=!1,ve.\u03C4=Rr,ve.t=1)},get busy(){return!!re&&!re.over},destroy(){cancelAnimationFrame(cn),wn.disconnect(),re=null,s.traverse(ve=>{ve.geometry?.dispose();for(let Pe of[ve.material].flat())Pe?.map?.dispose(),Pe?.dispose?.()}),i.dispose()}}}var Gl=(n,e,t)=>Math.max(e,Math.min(t,n)),pn=n=>n*n*(3-2*n),xi=(n,e,t)=>n+(e-n)*t,tn=(n,e,t)=>Gl((n-e)/(t-e),0,1),dt=(n=0,e=0,t=0)=>new O(n,e,t),xn=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Km=10,Ol=1.15,sr=.27,jt=dt(0,1,0),Mu=dt(0,0,1),Hl=.16,Bl=.56,BE=.66,zl=.78,Nf=1.08,ua=1.14,un=1.62,kl=4.55,rr=5.2,Ar=[5.28,5.65],xs=5.87,_u=6.3,jm=6.85,vu=dt(0,0,-170),Uf=7,Qm=Uf*1.58,so=dt(0,3,-100),Wl=6.5,Vl=(n,e)=>new Ft({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e}),zE=`
float hsh(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hsh(i), hsh(i + vec3(1, 0, 0)), f.x), mix(hsh(i + vec3(0, 1, 0)), hsh(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hsh(i + vec3(0, 0, 1)), hsh(i + vec3(1, 0, 1)), f.x), mix(hsh(i + vec3(0, 1, 1)), hsh(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * n3(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }`;function Ff(){let n={uA:{value:0},uMix:{value:0},uT:{value:0},uDir:{value:dt(0,0,-1)},aC:{value:new Re},aC2:{value:new Re},aDk:{value:new Re},aDay:{value:0},bC:{value:new Re},bC2:{value:new Re},bDk:{value:new Re},bDay:{value:0}},e=new di({uniforms:n,side:Zn,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
uniform float uA, uMix, uT, aDay, bDay; uniform vec3 uDir, aC, aC2, aDk, bC, bC2, bDk; varying vec3 vD;
${zE}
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
}`}),t=new xe(new _n(1e3,48,32),e);return t.renderOrder=-10,t.frustumCulled=!1,{mesh:t,u:n}}function Of(n){let e=new fn(1,1),t=new ol;t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("uv",e.attributes.uv);let i=new Float32Array(n*3),s=new Float32Array(n*3),r=new Float32Array(n),o=new Float32Array(n),a=new Float32Array(n),l=(R,b)=>new Br(R,b).setUsage(qo),c=l(i,3),h=l(s,3),u=l(r,1),d=l(o,1),f=l(a,1);t.setAttribute("iPos",c),t.setAttribute("iCol",h),t.setAttribute("iA",u),t.setAttribute("iSize",d),t.setAttribute("iRot",f),t.instanceCount=n;let y=new di({transparent:!0,depthWrite:!1,blending:An,vertexShader:`attribute vec3 iPos, iCol; attribute float iA, iSize, iRot; varying vec2 vUv; varying vec3 vCol; varying float vA;
      void main() { vUv = uv; vCol = iCol; vA = iA; vec4 mv = modelViewMatrix * vec4(iPos, 1.0); float c = cos(iRot), s = sin(iRot);
        mv.xy += mat2(c, s, -s, c) * position.xy * iSize; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vUv; varying vec3 vCol; varying float vA;
      void main() { vec2 p = vUv - 0.5; p.y *= 0.8; float m = smoothstep(0.5, 0.0, length(p)); m *= m;
        gl_FragColor = vec4(vCol, vA * m); if (gl_FragColor.a < 0.004) discard;
        #include <colorspace_fragment>
      }`}),_=new xe(t,y);_.frustumCulled=!1,_.renderOrder=6;let p=Array.from({length:n},()=>({on:!1,p:dt(),v:dt(),age:0,life:1,s0:1,s1:1,kind:0,rot:0,w:0,g:0,drag:0})),m=0,v=new Re("#fff6d8"),w=new Re,M=new Re("#ffffff");return{mesh:_,mat:y,fireA:new Re,fireB:new Re,emit(R,b,{life:g=.5,s0:S=.3,s1:C=1,kind:I=0,g:N=0,drag:B=1.5}={}){let U=p[m];m=(m+1)%n,U.on=!0,U.p.copy(R),U.v.copy(b),U.age=0,U.life=g,U.s0=S,U.s1=C,U.kind=I,U.g=N,U.drag=B,U.rot=xn(m*1.7)*6.3,U.w=(xn(m*3.1)-.5)*6},update(R){for(let b=0;b<n;b++){let g=p[b];if(!g.on){r[b]&&(r[b]=0,o[b]=0);continue}if(g.age+=R,g.age>=g.life){g.on=!1,r[b]=0,o[b]=0;continue}g.v.y+=g.g*R,g.v.multiplyScalar(Math.exp(-g.drag*R)),g.p.addScaledVector(g.v,R),g.rot+=g.w*R;let S=g.age/g.life;g.kind===0?(S<.18?w.lerpColors(v,this.fireA,S/.18):S<.55?w.lerpColors(this.fireA,this.fireB,(S-.18)/.37):w.copy(this.fireB),r[b]=(1-S)**1.4*Math.min(1,g.age*25)):(S<.3?w.lerpColors(M,v,S/.3):w.lerpColors(v,this.fireA,(S-.3)/.7),r[b]=1-S*S),i[b*3]=g.p.x,i[b*3+1]=g.p.y,i[b*3+2]=g.p.z,s[b*3]=w.r,s[b*3+1]=w.g,s[b*3+2]=w.b,o[b]=xi(g.s0,g.s1,S),a[b]=g.rot}c.needsUpdate=h.needsUpdate=u.needsUpdate=d.needsUpdate=f.needsUpdate=!0},clear(){p.forEach(R=>{R.on=!1}),r.fill(0),o.fill(0),u.needsUpdate=d.needsUpdate=!0}}}function kE(n){let e=new Xs(.82,1,96),t=new Ve,i=Array.from({length:n},()=>{let r=new Ut({transparent:!0,opacity:0,depthWrite:!1,side:gn,toneMapped:!1,blending:An}),o=new xe(e,r);return o.visible=!1,o.renderOrder=7,t.add(o),{m:o,mat:r,age:0,life:1,size:1,on:!1}}),s=0;return{group:t,list:i,fire(r,o,a,l,c=.7){let h=i[s];s=(s+1)%n,h.on=!0,h.age=0,h.life=c,h.size=a,h.m.visible=!0,h.m.position.copy(r),h.m.quaternion.setFromUnitVectors(Mu,o),h.mat.color.copy(l)},update(r){for(let o of i){if(!o.on)continue;o.age+=r;let a=o.age/o.life;if(a>=1){o.on=!1,o.m.visible=!1;continue}o.m.scale.setScalar(o.size*(.08+.92*(1-(1-a)**3))),o.mat.opacity=(1-a)**1.5}},clear(){i.forEach(r=>{r.on=!1,r.m.visible=!1})},blend(r){i.forEach(o=>{o.mat.blending=r})}}}function Eu(n){let e=document.createElement("canvas");e.width=512,e.height=256;let t=new ln(e);t.colorSpace=sn;let i=new Ve,s=new zt({map:t,roughness:.75,emissiveIntensity:.16,transparent:!0}),r=new xe(new _n(n,64,40),s);r.rotation.z=.32,i.add(r);let o=new Bn({map:Dl(),blending:An,depthWrite:!1,transparent:!0,toneMapped:!1}),a=new On(o);a.scale.setScalar(n*4.4),a.renderOrder=-1,i.add(a);let l=new Ve;l.rotation.set(1.22,0,-.3),i.add(l);let c=[],h=[0,1,2,3].map(f=>{let y=new Ut({transparent:!0,opacity:.8,toneMapped:!1,depthWrite:!1}),_=new xe(new Yn(n*(1.42+f*.16),n*(f===1?.02:.012),8,200),y);return l.add(_),c.push(_),y}),u=new Re,d=new Re("#ffffff");return{group:i,ball:r,ballMat:s,glowMat:o,rings:l,ringMats:h,ringMeshes:c,paint({color:f,color2:y,dark:_}){mu(e,f,y,_),t.needsUpdate=!0,u.set(f),s.emissive.set(f),o.color.set(f),h.forEach(p=>p.color.set(f))},fade(f,y){s.opacity=f,o.opacity=f*(y?.3:.75),h.forEach(_=>{_.opacity=f*.9})},flare(f){h.forEach(y=>y.color.copy(u).lerp(d,f*.8)),c.forEach((y,_)=>y.scale.setScalar(1+f*(.06+_*.03)))}}}function Hf(){let n=new Ve,e=Vl("#2b2733"),t=Vl("#17151c",{roughness:.9,clearcoat:0}),i=Vl("#c9ced8",{metalness:.7,roughness:.3}),s=Vl("#ffe9a8",{emissive:"#ffd23a",emissiveIntensity:0}),r=new Ut({color:"#ff9a2a",toneMapped:!1}),o=new xe(new Mn(1.1,.07,.46,3,.03),e);o.position.y=-.035,n.add(o);let a=new xe(new Mn(1.06,.012,.42,2,.005),t);a.position.y=.002,n.add(a);let l=new xe(new Mn(1.12,.03,.48,2,.012),r);l.position.y=-.05,n.add(l);for(let c of[-1,1]){let h=new Ve;h.position.set(c*.55,-.035,0),h.rotation.z=c*.36,n.add(h);let u=new xe(new Mn(.34,.07,.46,3,.03),e);u.position.x=c*.15,h.add(u);let d=new xe(new Mn(.32,.012,.42,2,.005),t);d.position.set(c*.15,.037,0),h.add(d);let f=new xe(new Mn(.34,.03,.48,2,.012),r);f.position.set(c*.15,-.015,0),h.add(f);let y=new xe(new Mn(.12,.09,.42,2,.02),i);y.position.set(c*.4,-.12,0),n.add(y);for(let _ of[-1,1]){let p=new xe(new rn(.085,.085,.08,20),s);p.rotation.x=Math.PI/2,p.position.set(c*.4,-.17,_*.2),n.add(p)}}return{group:n,deckMat:e,wheelMat:s,rimMat:r}}function GE(){let n=new Ve,e=new Ut({toneMapped:!1,transparent:!0}),t=new Ut({toneMapped:!1,transparent:!0}),i=new xe(new Yn(Wl,.28,16,160),e),s=new xe(new Yn(Wl*1.08,.09,8,160),t),r={uT:{value:0},uA:{value:0},uC:{value:new Re},uC2:{value:new Re}},o=new di({uniforms:r,transparent:!0,depthWrite:!1,side:gn,blending:An,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uT, uA; uniform vec3 uC, uC2; varying vec2 vUv;
      void main() { vec2 p = vUv - 0.5; float r = length(p) * 2.0, a = atan(p.y, p.x);
        float s = 0.5 + 0.5 * sin(a * 5.0 + r * 16.0 - uT * 9.0), s2 = 0.5 + 0.5 * sin(-a * 3.0 + r * 9.0 - uT * 5.0);
        vec3 col = mix(uC2, uC, s) + vec3(1.0, 0.95, 0.85) * exp(-r * 5.0) * 0.8 + uC * s2 * 0.3;
        gl_FragColor = vec4(col, uA * smoothstep(1.0, 0.82, r) * (0.18 + 0.32 * s + 0.4 * exp(-r * 3.0)));
        #include <colorspace_fragment>
      }`}),a=new xe(new Vs(Wl,96),o);return n.add(i,s,a),{group:n,ring:i,ring2:s,ringMat:e,ring2Mat:t,skinMat:o,u:r}}function VE(n,{onEvent:e}={}){let t=Kn.orange,i=Mi(n);i.setPixelRatio(Math.min(devicePixelRatio,1.5));let s=new Fn;s.environment=i.env,s.environmentIntensity=.55;let r=new vn("#ffffff",2.1),o=new vn(t.rim,1.1),a=new Vn("#ffffff","#ffd2a8",.85);r.position.set(-1.6,7,4.4),o.position.set(3,4,-4),s.add(a,r,o);let l=new Qi("#ff8a2a",0,0,1.3);s.add(l);let c=qi();c.theme("orange",!0);let h=new Ve,u=new Ve,d=new Ve,f=new Ve;h.add(u),u.add(c.object),h.add(d),d.add(f),s.add(h);let y=Hf();f.add(y.group);let _=br(40,6),p=[0,1,2].map(()=>Vl("#000000",{emissiveIntensity:.75,clearcoat:0,roughness:.6})),m=[1,.62].map(ze=>{let Q=new Ve;return Q.userData.size=ze,[1,.68,.4].forEach((Mt,z)=>{let x=new xe(_,p[z]);x.scale.setScalar(Mt),x.position.set(0,.95*Mt,.18*z),Q.add(x)}),s.add(Q),Q}),v=Of(1800);s.add(v.mesh);let w=kE(8);s.add(w.group);let M=Ff();s.add(M.mesh);let R=Eu(1),b=Eu(Uf);b.group.position.copy(vu),s.add(R.group,b.group);let g=GE();s.add(g.group);let S=1400,C=new Float32Array(S*3),I=new Float32Array(S*3);for(let ze=0;ze<S;ze++){let Q=xn(ze*1.1)*2-1,Mt=xn(ze*2.2)*Math.PI*2,z=Math.sqrt(1-Q*Q);C.set([Math.cos(Mt)*z*800,Q*800,Math.sin(Mt)*z*800],ze*3)}let N=new Vt;N.setAttribute("position",new an(C,3)),N.setAttribute("color",new an(I,3));let B=new Ri({size:2.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),U=new Vi(N,B);U.frustumCulled=!1,U.renderOrder=-9,s.add(U);let D=er(26,()=>({pos:dt(),size:10})),K=er(30,()=>({pos:dt(),size:10}));s.add(D.group,K.group);let Y=320,ne=new Ut({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),ue=new zn(new Jt(.07,.07,1),ne,Y);ue.frustumCulled=!1,s.add(ue);let se=Array.from({length:Y},()=>({p:dt(),q:new Ht,u:0})),oe=new en(30,1,.1,2600),ye=Km/2/Math.tan(15*Math.PI/180),Be=new Ut({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ze=new xe(new fn(4,4),Be);Ze.position.z=-.3,Ze.renderOrder=999,oe.add(Ze),s.add(oe);let ae=dt(0,0,ye),Se=1,be=1,Oe=.01;function Le(){Se=n.clientWidth,be=n.clientHeight,!(!Se||!be)&&(i.setSize(Se,be,!1),oe.aspect=Se/be,Oe=Km/be,T||(oe.position.copy(ae),oe.fov=30,oe.lookAt(0,0,0)),oe.updateProjectionMatrix(),oe.updateMatrixWorld())}let je=(ze,Q)=>dt((ze-Se/2)*Oe,(be/2-Q)*Oe,0),pt=new en(22,1,.1,60);Ks(pt);function He(ze){let Q=me=>{let ge=dt(0,me,0).project(pt);return[ze.left+(ge.x+1)/2*ze.width,ze.top+(1-ge.y)/2*ze.height]},[Mt,z]=Q(0),[,x]=Q(Ol*2),P=(z-x)/(Ol*2)*Oe,k=je(Mt,z),G=dt(0,Ol,0).sub(pt.position).normalize(),X=k.clone().addScaledVector(jt,Ol*P).sub(ae).normalize();return{feet:k,s:P,align:new Ht().setFromUnitVectors(G,X)}}let $e=(ze,Q=dt())=>Q.set(Math.cos(ze)*Qm,Math.sin(ze)*Qm,0).applyMatrix4(b.rings.matrixWorld),Je=dt(),he=dt(),Me=dt(),Ue=new Ct;function ke(ze,Q,Mt){return Je.copy(ze).normalize(),Me.crossVectors(Je,Q),Me.lengthSq()<1e-8&&Me.set(0,0,1),Me.normalize(),he.crossVectors(Me,Je),Mt.setFromRotationMatrix(Ue.makeBasis(Je,he,Me))}function Ae(ze,Q,Mt){return he.copy(ze).normalize(),Me.copy(Q).addScaledVector(he,-Q.dot(he)),Me.lengthSq()<1e-6&&Me.set(0,0,1),Me.normalize(),Je.crossVectors(he,Me).normalize(),Me.crossVectors(Je,he),Mt.setFromRotationMatrix(Ue.makeBasis(Je,he,Me))}let Xe=dt(),Ye=dt(0,0,-1),rt=dt(1,0,0),ct=dt(),qe=dt(),q=dt(),Dt=dt(),ft=[{at:0,blend:0,f:(ze,Q,Mt)=>{let z=pn(tn(ze,.25,zl))*.3;Q.pos.copy(ae).lerp(Xe,z*.45),Q.look.set(0,0,0).lerp(Xe,z*2),Q.fov=30,Q.roll=0}},{at:zl-.06,blend:.5,f:(ze,Q,Mt)=>{let z=Mt.spot.s,x=pn(tn(ze,zl,un));Q.pos.copy(Mt.spot.feet).add(q.set(xi(2.6,1.9,x),xi(1.3,.9,x),xi(7.2,5.6,x)).multiplyScalar(z)),Q.look.copy(Mt.spot.feet).addScaledVector(jt,1.1*z),Q.fov=44,Q.roll=-.05*x}},{at:un-.03,blend:.14,f:(ze,Q,Mt)=>{let z=Mt.scl;Q.pos.copy(Xe).addScaledVector(Ye,-5*z).addScaledVector(jt,1.3*z).addScaledVector(rt,-.7*z),Q.look.copy(Xe).addScaledVector(Ye,5*z),Q.fov=60,Q.roll=.06*Math.sin(ze*3)}},{at:un+.5,blend:.45,f:(ze,Q,Mt)=>{let z=Mt.scl;Q.pos.copy(Xe).addScaledVector(rt,4.2*z).addScaledVector(Ye,3.2*z).addScaledVector(jt,.6*z),Q.look.copy(Xe).addScaledVector(jt,.15*z).addScaledVector(Ye,-.5*z),Q.fov=40,Q.roll=-.12}},{at:0,gate:-.42,blend:.32,f:(ze,Q,Mt)=>{Q.pos.copy(so).addScaledVector(Mt.gateN,10).addScaledVector(Mt.gateSide,8.5).addScaledVector(jt,2.2),Q.look.copy(Xe).lerp(so,.15),Q.fov=48,Q.roll=.08}},{at:0,gate:.3,blend:.5,f:(ze,Q,Mt)=>{let z=Mt.scl;Q.pos.copy(Xe).addScaledVector(Ye,-6*z).addScaledVector(jt,2.3*z).addScaledVector(rt,-1.6*z),Q.look.copy(Xe).lerp(vu,.42),Q.fov=50,Q.roll=0}},{at:kl-.08,blend:.32,f:(ze,Q,Mt)=>{Q.pos.copy(Xe).addScaledVector(rt,5.6).addScaledVector(jt,1.6).addScaledVector(Ye,-2.2),Q.look.copy(Xe).addScaledVector(Ye,.8),Q.fov=40,Q.roll=.07}},{at:rr-.02,blend:.2,f:(ze,Q,Mt)=>{let z=pn(tn(ze,rr,xs-.04)),x=Mt.a0-1.25+z*2.4,P=6.8;Q.pos.set(Xe.x+Math.sin(x)*P,Xe.y+.4+Math.sin(z*Math.PI)*1.3,Xe.z+Math.cos(x)*P),Q.look.copy(Xe),Q.fov=42,Q.roll=0}},{at:xs-.1,blend:.22,f:(ze,Q,Mt)=>{Q.pos.copy(Mt.top).add(Mt.landCam),Q.look.copy(Mt.top).addScaledVector(jt,1.1),Q.fov=46,Q.roll=0}}],ot={pos:dt(),look:dt(),fov:30,roll:0},Ie={pos:dt(),look:dt(),fov:30,roll:0},j=dt(),$=0;function te(ze,Q){let Mt=k=>k.gate!==void 0?Q.\u03C4Gate+k.gate:k.at,z=0;for(;z+1<ft.length&&ze>=Mt(ft[z+1]);)z++;let x=ft[z];x.f(ze,Ie,Q);let P=z?pn(tn(ze,Mt(x),Mt(x)+x.blend)):1;if(P<1){ft[z-1].f(ze,ot,Q),ct.lerpVectors(ot.pos,Ie.pos,P),qe.lerpVectors(ot.look,Ie.look,P),oe.fov=xi(ot.fov,Ie.fov,P),$=xi(ot.roll,Ie.roll,P),j.subVectors(Ie.pos,ot.pos);let k=j.length();k>.001&&(j.cross(jt),j.lengthSq()<1e-6&&j.set(1,0,0),ct.addScaledVector(j.normalize(),Math.sin(Math.PI*P)*Math.min(k,12)*.35))}else ct.copy(Ie.pos),qe.copy(Ie.look),oe.fov=Ie.fov,$=Ie.roll}let T=null,E=0,H=0,ce=0,ee=0,le=0,re=0,L=0,F=ze=>e?.(ze),ie=(ze,Q)=>{T.fired.has(ze)||(T.fired.add(ze),Q?.())},A=dt(),V=dt(),Z=dt(),fe=dt(),pe=dt(),de=dt(),Fe=dt(),st=dt(),Te=dt(),We=dt(),Ce=new Ht,_e=new Ht,et=new Ht,Bt=new $t,qt=new Re,cn=new Re,Gt=new Re,Un=new Re,wn=new Re("#ffffff"),qn=(ze,Q,Mt,{s:z=1,kind:x=0,up:P=.6,life:k=.6,g:G}={})=>{for(let X=0;X<Q;X++){let me=xn(E*13+X*7.7),ge=me*Math.PI*2,Ne=(xn(me*9+X)-.3)*1.4,Ge=Mt*(.4+xn(me*5+X)*.8);de.set(Math.cos(ge)*Math.cos(Ne),Math.abs(Math.sin(Ne))*P+.1,Math.sin(ge)*Math.cos(Ne)).multiplyScalar(Ge),v.emit(ze,de,x?{life:k*(.6+me*.6),s0:.12*z,s1:.04*z,kind:1,g:G??-9*z,drag:1.2}:{life:k*(.6+me*.7),s0:.35*z,s1:1.4*z,g:G??2*z,drag:2.4})}},ve=ze=>({c:new Re(ze.color),c2:new Re(ze.color2),dk:new Re(ze.dark),day:ze.day});function Pe(ze){let Q=T;Q.t+=ze;let Mt=pn(tn(Q.\u03C4,Ar[0]-.05,Ar[0]+.02))*(1-pn(tn(Q.\u03C4,Ar[1]-.03,Ar[1]+.05))),z=ze*(1-.74*Mt);Q.\u03C4+=z,Q.sdt=z;let x=Q.\u03C4,P=Q.spot.s;Q.t>.04&&ie("swap",()=>Q.cb.swap?.());let k=pn(tn(Q.t,0,.3)),G=pn(tn(x,Q.\u03C4Gate-.04,Q.\u03C4Gate+.5)),X=pn(tn(x,Q.\u03C4Gate-.05,Q.\u03C4Gate+.2)),me=xi(Q.A.day?1:0,Q.B.day?1:0,G);M.u.uA.value=k,M.u.uMix.value=G,M.u.uT.value=E,cn.copy(Q.A.c).lerp(Q.B.c,X),Gt.copy(Q.A.c2).lerp(Q.B.c2,X),v.fireA.copy(cn),v.fireB.copy(Gt),v.mat.blending=me>.5?Di:An,w.blend(me>.5?Di:An),R.group.position.copy(Q.oldAt).addScaledVector(jt,-Q.sink*pn(tn(x,.15,.55))),R.fade(k*(1-pn(tn(x,Q.\u03C4Gate,Q.\u03C4Gate+.3))),Q.A.day),R.ball.rotation.y+=z*.25,b.fade(pn(tn(x,un+.4,Q.\u03C4Gate)),Q.B.day),b.ball.rotation.y+=z*.12,R.flare(Math.max(0,1-Math.abs(x-un-.08)/.35)),b.flare(Math.max(Math.max(0,1-Math.abs(x-xs-.08)/.45),.35*pn(tn(x,xs,_u)))),b.group.updateMatrixWorld(!0);let ge=tn(x,Q.\u03C4Gate,Q.\u03C4Gate+.4);g.u.uT.value=E,g.u.uA.value=pn(tn(x,un+.2,un+.9))*(1-pn(tn(x,Q.\u03C4Gate-.03,Q.\u03C4Gate+.08))),g.group.scale.setScalar(1+1.8*pn(ge)),g.ringMat.opacity=g.ring2Mat.opacity=pn(tn(x,un+.2,un+.9))*(1-ge),g.ring.rotation.z+=z*1.5,g.ring2.rotation.z-=z*2.4,g.group.visible=x>un&&ge<1,V.copy(A);let Ne=0;if(x<un){A.copy(Q.spot.feet),h.quaternion.copy(Q.spot.align),Q.scl=P;let ht=tn(x,Hl,Bl),yt=pn(tn(x,BE,Nf-.04));if(y.group.visible=x>Hl,x<Bl){let Yt=ht*ht;d.position.set(xi(-6,-2.3,Yt),xi(12,sr,Yt),xi(-3,0,Yt)),f.rotation.set(0,0,(1-Yt)*8)}else d.position.set(xi(-2.3,0,yt),sr,0),f.rotation.set(0,0,0);x>Hl&&ie("whoosh",()=>{F("whoosh"),c.set("surprised"),c.lookAt(-.8,.9)}),x>Bl&&ie("slam",()=>{F("slam"),ee=.55,ce=-4,h.updateMatrixWorld(!0),y.group.getWorldPosition(pe),w.fire(pe.clone().addScaledVector(jt,-.1*P),jt,3.2*P,Un.copy(cn).lerp(wn,.3),.6),qn(pe,40,6*P,{s:P}),qn(pe,30,9*P,{s:P,kind:1})}),x>Bl+.14&&ie("shades",()=>{c.set("cool"),c.lookAt(0,0)});let Et=tn(x,zl,Nf);x>zl&&ie("hop",()=>{F("hop"),c.set("excited"),ce=5}),u.position.y=xi(0,sr,pn(Et))+Math.sin(Math.PI*Et)*.75,x>Nf&&ie("on",()=>{F("land"),ce=-6}),x>ua&&ie("ignite",()=>{F("ignite"),c.set("charging"),ee=.35,re=1.8,h.updateMatrixWorld(!0),y.group.getWorldPosition(pe),qn(pe,70,4*P,{s:P*1.2,up:1.4,life:.7}),w.fire(pe.clone().addScaledVector(jt,-.12*P),jt,2.4*P,cn,.5)}),x>ua&&x<un-.04&&(H+=(-.24-H)*(1-Math.exp(-14*ze)),ee=Math.max(ee,.12*tn(x,ua,un)))}else if(x<kl){ie("ollie",()=>{F("ollie"),c.set("leap"),ce=9,ee=.6,le=16,w.fire(Q.spot.feet.clone(),jt,3.6*P,Un.copy(cn).lerp(wn,.4),.7),w.fire(Q.spot.feet.clone(),jt,6*P,Gt,1),qn(Q.spot.feet,60,7*P,{s:P*1.2})}),x>un+.18&&ie("launch",()=>{F("launch"),c.set("surfcool")});let ht=tn(x,un,kl);Q.curve.getPointAt(ht,A),Q.curve.getTangentAt(ht,Z),Q.scl=xi(P,1,pn(tn(x,un,un+.5)));let yt=tn(x,un,un+.42);A.addScaledVector(jt,Math.sin(Math.PI*yt)*1.1*Q.scl),f.rotation.set(pn(tn(x,un+.02,un+.36))*Math.PI*2,0,0),d.position.set(0,sr,0),u.position.y=sr;let Et=pn(tn(x,Q.\u03C4Gate-.2,Q.\u03C4Gate+.24))*Math.PI*2,Yt=-Z.x*.9*(1-pn(tn(ht,.85,1)));fe.copy(jt).applyAxisAngle(Z,Et+Yt),ke(Z,fe,Ce),h.quaternion.copy(Q.spot.align).slerp(Ce,pn(tn(x,un,un+.3))),Ne=Math.sin(Math.PI*Gl(ht*1.15,0,1))*.6+.4,x>Q.\u03C4Gate-.2&&ie("portal",()=>{F("portal"),c.set("excited")}),x>Q.\u03C4Gate&&ie("through",()=>{le=20,ee=.4,w.fire(so,Q.gateN,Wl*1.4,Un.copy(Q.B.c).lerp(wn,.3),.9),w.fire(so,Q.gateN,Wl*2.4,Q.B.c2,1.3),qn(A,80,12,{s:1.4,life:.8}),qn(A,60,16,{kind:1,g:-3})}),x>Q.\u03C4Gate+.32&&ie("awe",()=>c.set("surf"))}else if(x<rr){ie("grind",()=>{F("grind"),c.set("excited"),ce=-4,ee=.25});let ht=tn(x,kl,rr),yt=xi(Q.th0,Q.th1,ht);$e(yt,A).addScaledVector(Q.nrm,.05),pe.copy($e(yt+Q.dir*.05,dt())).sub($e(yt,de)).normalize(),ke(pe,Q.nrm,Ce),h.quaternion.slerp(Ce,1-Math.exp(-16*ze)),Q.scl=1,d.position.set(0,sr,0),u.position.y=sr,f.rotation.set(0,0,0),ee=Math.max(ee,.08);for(let Et=0;Et<6;Et++){let Yt=xn(E*71+Et*17);v.emit(de.copy(A).addScaledVector(Q.nrm,-.15),dt((xn(Yt*3)-.5)*7,xn(Yt*5)*6,(xn(Yt*7)-.5)*7),{life:.35+Yt*.35,s0:.14,s1:.04,kind:1,g:-12,drag:.8})}Ne=.7}else if(x<xs){ie("jump",()=>{F("jump"),ce=9,c.set("leap"),qn(A,40,6,{kind:1})}),x>Ar[0]&&ie("slow",()=>F("slow")),x>Ar[0]+.09&&ie("wink",()=>c.set("winking")),x>Ar[1]-.04&&ie("dive",()=>{c.set("excited"),le=10});let ht=tn(x,rr,xs),yt=pn(ht);A.lerpVectors(Q.g1,Q.top,yt).addScaledVector(jt,4*ht*(1-ht)*5.5),Ae(jt,Q.landCam,_e),et.setFromAxisAngle(jt,(1-pn(tn(x,rr+.02,Ar[1])))*Math.PI*2),Ce.copy(_e).premultiply(et),h.quaternion.slerp(Ce,1-Math.exp(-18*z)),f.rotation.set(pn(tn(x,rr+.03,xs-.06))*Math.PI*4,0,0),Q.scl=1,d.position.set(0,sr,0),u.position.y=sr}else ie("touch",()=>{F("land"),ce=-9,ee=1.1,le=-6,re=1.2,c.set("celebrating"),w.fire(Q.top.clone().addScaledVector(jt,.05),jt,6,Un.copy(Q.B.c).lerp(wn,.4),.7),w.fire(Q.top.clone().addScaledVector(jt,.05),jt,10,Q.B.c2,1),qn(Q.top,60,8,{s:.9,up:1.2,life:.55}),qn(Q.top,110,15,{kind:1,s:1.4})}),A.copy(Q.top),Ae(jt,Q.landCam,_e),h.quaternion.copy(_e),f.rotation.set(0,0,0);h.position.copy(A),h.scale.setScalar(Q.scl),h.updateMatrixWorld(!0),Xe.set(0,Ol,0).applyQuaternion(h.quaternion).multiplyScalar(Q.scl).add(A),pe.subVectors(A,V),x>=un&&pe.lengthSq()>1e-6&&Ye.lerp(pe.normalize(),1-Math.exp(-10*ze)).normalize(),pe.copy(Mu).applyQuaternion(h.quaternion),(x>=un&&x<Q.\u03C4Gate-.22||x>Q.\u03C4Gate+.3)&&rt.lerp(pe,1-Math.exp(-6*ze)).normalize();let Ge=x<Hl?0:x<Bl?.8:x<ua?.3:x<xs?1:.25;re=Math.max(Ge,re-ze*1.5),L=xi(L,x>ua?1:x>Hl?.4:0,1-Math.exp(-8*ze)),y.wheelMat.emissive.copy(cn),y.wheelMat.emissiveIntensity=L*1.6,y.rimMat.color.copy(cn).lerp(wn,.2*L),p[0].emissive.copy(Gt),p[1].emissive.copy(cn),p[2].emissive.copy(cn).lerp(wn,.75),p.forEach(ht=>ht.color.copy(ht.emissive).multiplyScalar(.4)),Tr(_,E*2.2,1),Te.copy(Fe),y.group.localToWorld(Fe.set(-.62,.02,0)),y.group.localToWorld(st.set(.62,.02,0)),We.subVectors(Fe,Te).divideScalar(Math.max(z,1e-4)),Q.t<.05&&We.set(0,0,0);let tt=We.length(),mt=Gl(tt/(8*Q.scl),0,1);if(m.forEach((ht,yt)=>{ht.visible=re>.01,ht.position.copy(yt?st:Fe),pe.copy(We).normalize().multiplyScalar(-mt).addScaledVector(jt,.5+(1-mt)),pe.lengthSq()<1e-6&&pe.copy(jt),pe.normalize(),he.copy(pe),Me.subVectors(oe.position,ht.position),Me.addScaledVector(he,-Me.dot(he)),Me.lengthSq()<1e-6&&Me.set(0,0,1),Me.normalize(),Je.crossVectors(he,Me),ht.quaternion.setFromRotationMatrix(Ue.makeBasis(Je,he,Me));let Et=ht.userData.size*Q.scl*.42*re*(x<un?1:1.2);ht.scale.set(Et,Et*(1+mt*1.6+Ne*.6),Et)}),re>.05){let ht=Math.round(re*(2+mt*9));for(let yt=0;yt<ht;yt++){let Et=xn(E*37+yt*3.3),Yt=(yt+Et)/ht;pe.lerpVectors(Te.lengthSq()?Te:Fe,Fe,Yt).addScaledVector(dt(xn(Et*3)-.5,xn(Et*5)-.5,xn(Et*7)-.5),.35*Q.scl),de.copy(We).multiplyScalar(.12).add(dt((xn(Et*11)-.5)*1.6,1+xn(Et*13)*1.5,(xn(Et*17)-.5)*1.6).multiplyScalar(Q.scl)),v.emit(pe,de,{life:.35+Et*.35+mt*.25,s0:.45*Q.scl*re,s1:(1.1+mt)*Q.scl,g:2*Q.scl,drag:2.2})}x>ua&&v.emit(st,dt(xn(E)-.5,1.4,0).multiplyScalar(Q.scl),{life:.4,s0:.3*Q.scl,s1:.8*Q.scl,g:2*Q.scl})}if(l.position.copy(Fe).addScaledVector(jt,.5*Q.scl),l.color.copy(cn),l.intensity=re*(me>.5?3:7)*Q.scl*Q.scl,te(x,Q),ee*=Math.exp(-5*ze),le*=Math.exp(-4*ze),ee>.002){let ht=E*61,yt=ee*.18*Math.max(Q.scl,.6);ct.add(pe.set(Math.sin(ht*1.3),Math.sin(ht*1.7+1),Math.sin(ht*1.1+2)).multiplyScalar(yt)),qe.add(pe.set(Math.sin(ht*1.9+3),Math.sin(ht*1.5+4),0).multiplyScalar(yt*.6))}oe.position.copy(ct),oe.up.copy(jt),oe.lookAt(qe),oe.rotateZ($),oe.fov=Math.min(95,oe.fov+le),oe.updateProjectionMatrix(),oe.updateMatrixWorld(),M.mesh.position.copy(oe.position),U.position.copy(oe.position);let Tt=pn(tn(x,xs+.16,_u));Be.opacity=Tt,Be.color.copy(qt),x>=_u&&ie("turn",()=>{F("flash"),Q.cb.turn?.()}),n.style.opacity=String(1-pn(tn(x,_u+.08,jm))),x>=jm&&ie("done",()=>{Q.over=!0,Be.opacity=0,M.u.uA.value=0,kn.forEach(ht=>{ht.visible=!1}),v.clear(),w.clear(),n.style.opacity="",Q.cb.done?.()}),B.opacity=k*(1-me)*.9*(1-Tt),D.mat.opacity=k*(Q.A.day?1:0)*(1-G)*(1-Tt)*.95,K.mat.opacity=(Q.B.day?1:0)*G*(1-Tt)*.95;let nt=x>un&&x<rr?Math.sin(Math.PI*tn(x,un,rr)):0;ne.opacity=k*Math.min(1,nt*1.6)*(1-Tt)*(me>.5?.85:.95);let Ot=.5+nt*7;for(let ht=0;ht<Y;ht++){let yt=se[ht];Bt.position.copy(yt.p),Bt.quaternion.copy(yt.q),Bt.scale.set(1,1,Ot),Bt.updateMatrix(),ue.setMatrixAt(ht,Bt.matrix)}ue.instanceMatrix.needsUpdate=!0}function Ke(ze,Q){ce+=-H*230*ze,ce*=Math.exp(-10*ze),H=Gl(H+ce*ze,-.32,.32),u.scale.set(1-H*.5,1+H,1-H*.5),c.update(Q,oe),v.update(Q),w.update(Q),s.updateMatrixWorld(!0)}let xt=0,_t=0,Qe=!1,on=ze=>{let Q=Gl((ze-xt)/1e3,0,.05);xt=ze,i.ready&&T&&!T.over&&(E+=Q,Pe(Q),Ke(Q,T.sdt)),i.render(s,oe),T&&!T.over?_t=requestAnimationFrame(on):Qe=!1},bn=new ResizeObserver(()=>{Le(),Qe||i.render(s,oe)});Le(),c.set("happy",!0),c.still();let kn=[h,R.group,b.group,ue,U,D.group,K.group,M.mesh,v.mesh,w.group,g.group,...m];kn.forEach(ze=>{ze.visible=!1}),i.softStart(s,oe),bn.observe(n);let Qn=ze=>({color:ze?.color??"#f7c948",color2:ze?.color2??"#ff9f1c",dark:ze?.dark??"#c9921a",day:!!ze?.day});return{play(ze,{from:Q,to:Mt,planet:z}={},x={}){let P=ze?.();if(!P){x.swap?.(),x.turn?.(),x.done?.();return}cancelAnimationFrame(_t);let k=Qn(Q),G=Qn(Mt);T={t:0,\u03C4:0,sdt:0,cb:x,fired:new Set,over:!1,A:ve(k),B:ve(G),spot:null,scl:1},Le(),oe.position.copy(ae),oe.fov=30,oe.lookAt(0,0,0),oe.updateProjectionMatrix(),oe.updateMatrixWorld();let X=T.spot=He(P);T.scl=X.s;let me=z?.();me&&me.width>0?(R.group.scale.setScalar(me.width*(34/180)*Oe),R.group.position.copy(je(me.left+me.width/2,me.top+me.height/2))):(R.group.scale.setScalar(2.2),R.group.position.copy(X.feet).add(dt(3.2,.6,0))),T.oldAt=R.group.position.clone(),T.sink=Math.max(0,T.oldAt.y+R.group.scale.x*1-X.feet.y+.04*X.s),R.paint(k),b.paint(G);let ge=M.u;ge.aC.value.copy(T.A.c),ge.aC2.value.copy(T.A.c2),ge.aDk.value.copy(T.A.dk),ge.aDay.value=k.day?1:0,ge.bC.value.copy(T.B.c),ge.bC2.value.copy(T.B.c2),ge.bDk.value.copy(T.B.dk),ge.bDay.value=G.day?1:0;for(let W=0;W<S;W++)Un.copy(wn).lerp(W%2?T.B.c:T.A.c,xn(W*4.4)*.6),I.set([Un.r,Un.g,Un.b],W*3);N.attributes.color.needsUpdate=!0,b.group.updateMatrixWorld(!0);let Ne=0,Ge=-1/0;for(let W=0;W<96;W++){let we=W/96*Math.PI*2,Ee=$e(we,dt()).z;Ee>Ge&&(Ge=Ee,Ne=we)}let tt=T.nrm=dt(0,0,1).transformDirection(b.rings.matrixWorld);tt.y<0&&tt.negate();let mt=$e(Ne,dt()),Tt=mt.clone().sub(vu).normalize(),nt=1;{let W=$e(Ne+.05,dt()).sub(mt).normalize();dt().crossVectors(W,tt).dot(Tt)<0&&(nt=-1)}T.dir=nt,T.th0=Ne-nt*1.1,T.th1=Ne+nt*1;let Ot=$e(T.th0,dt()).addScaledVector(tt,.05),ht=$e(T.th0+nt*.05,dt()).sub($e(T.th0,dt())).normalize();T.g1=$e(T.th1,dt()).addScaledVector(tt,.05),T.top=vu.clone().addScaledVector(jt,Uf*.99),T.landCam=dt(4.2,2,9.5),T.a0=Math.atan2(Tt.x,Tt.z);let yt=X.feet;T.curve=new Hn([yt.clone(),yt.clone().add(dt(1.2,1.6,-2.5)),yt.clone().add(dt(5,3,-14)),dt(10,4.5,-38),dt(-7,1.5,-66),so.clone(),dt(8,6,-126),Ot.clone().addScaledVector(ht,-16).addScaledVector(jt,2.5),Ot.clone().addScaledVector(ht,-5),Ot],!1,"centripetal");let Et=400,Yt=0,at=1/0;for(let W=0;W<=Et;W++){let we=T.curve.getPointAt(W/Et,pe).distanceToSquared(so);we<at&&(at=we,Yt=W/Et)}T.uGate=Yt,T.\u03C4Gate=un+Yt*(kl-un),T.gateN=T.curve.getTangentAt(Yt,dt()).normalize(),T.gateSide=dt().crossVectors(T.gateN,jt).normalize(),g.group.position.copy(so),g.group.quaternion.setFromUnitVectors(Mu,T.gateN),g.group.scale.setScalar(1),g.ringMat.color.copy(T.B.c).lerp(wn,.15),g.ring2Mat.color.copy(T.B.c2),g.u.uC.value.copy(T.B.c),g.u.uC2.value.copy(T.B.c2),se.forEach((W,we)=>{W.u=.04+xn(we*4.1)*.96,T.curve.getPointAt(W.u,W.p);let Ee=T.curve.getTangentAt(W.u,dt()),ut=dt().crossVectors(Ee,jt).normalize(),St=dt().crossVectors(ut,Ee).normalize(),At=xn(we*2.9)*Math.PI*2,lt=3+xn(we*6.1)**.7*18;W.p.addScaledVector(ut,Math.cos(At)*lt).addScaledVector(St,Math.sin(At)*lt),W.q.setFromUnitVectors(Mu,Ee);let Qt=W.u>T.uGate?T.B:T.A;ue.setColorAt(we,we%3?Un.set(Qt.day&&we%2?"#4aa3e3":"#ffffff"):Qt.c)}),ue.instanceColor.needsUpdate=!0;let J=(W,we,Ee)=>W.puffs.forEach((ut,St)=>{let At=xi(we,Ee,xn(St*5.3+we*9));T.curve.getPointAt(At,ut.s.position);let lt=xn(St*7.7+we)*Math.PI*2,Qt=24+xn(St*6.1)*34;ut.s.position.add(dt(Math.cos(lt)*Qt*1.3,Math.sin(lt)*Qt*.5-4,(xn(St*2.3)-.5)*10));let mn=12+xn(St*8.9)*22;ut.s.scale.set(mn*(ut.flip?-1:1),mn*.62,1)});J(D,.2,T.uGate),J(K,T.uGate,1),D.mat.color.copy(wn).lerp(T.A.c,.12),K.mat.color.copy(wn).lerp(T.B.c,.12),qt.copy(T.B.c).lerp(wn,.5),v.clear(),w.clear(),H=0,ce=0,ee=0,le=0,re=0,L=0,f.rotation.set(0,0,0),d.position.set(-6,12,0),u.position.set(0,0,0),A.copy(X.feet),V.copy(A),Fe.set(0,0,0),Ye.set(0,0,-1),rt.set(1,0,0),h.position.copy(X.feet),h.quaternion.copy(X.align),h.scale.setScalar(X.s),n.style.opacity="1",n.style.background="",kn.forEach(W=>{W.visible=!0}),y.group.visible=!1,c.set("happy",!0),c.lookAt(0,0),Qe=!0,xt=performance.now(),_t=requestAnimationFrame(on)},skip(){let ze=T;!ze||ze.over||ze.\u03C4>=xs-.02||(ie("swap",()=>ze.cb.swap?.()),["whoosh","slam","shades","hop","on","ignite","ollie","launch","portal","through","awe","grind","jump","slow","wink","dive"].forEach(Q=>ze.fired.add(Q)),v.clear(),w.clear(),ze.t=Math.max(ze.t,.3),ze.\u03C4=xs-.02,ze.scl=1,re=1,L=1,Ae(jt,ze.landCam,_e),h.quaternion.copy(_e),A.copy(ze.top),V.copy(A))},get busy(){return!!T&&!T.over},destroy(){cancelAnimationFrame(_t),bn.disconnect(),T=null,s.traverse(ze=>{ze.geometry?.dispose();for(let Q of[ze.material].flat())Q?.map?.dispose(),Q?.dispose?.()}),i.dispose()}}}var zf=(n,e,t)=>Math.max(e,Math.min(t,n)),tg=n=>n*n*(3-2*n),Pr=(n,e,t)=>n+(e-n)*t,WE=(n,e,t)=>zf((n-e)/(t-e),0,1),da=(n=0,e=0,t=0)=>new O(n,e,t),Tn=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Su=(n,e)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Cr(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return Pr(Pr(Su(t,i),Su(t+1,i),o),Pr(Su(t,i+1),Su(t+1,i+1),o),a)}var Bf=(n,e)=>Cr(n,e)*.55+Cr(n*2.1+5.2,e*2.1+3.1)*.3+Cr(n*4.3+1.7,e*4.3+7.3)*.15,kf=-230,bu=9,fa=2;function Ls(n,e=da()){let t=1-tg(WE(-n,140,212));return e.set(2.5*Math.sin(n*.025)*t,fa+.9*Math.sin(n*.017+1.2)*t,n)}var ls=(n,e)=>new Ft({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,...e}),XE=da(0,0,1),Yi=new $t,ro=da(),or=new Re("#ffffff");function Is(n,e,t,i,s,r,o=r,a=r,l=null){Yi.position.set(t,i,s),l?Yi.quaternion.copy(l):Yi.quaternion.identity(),Yi.scale.set(r,o,a),Yi.updateMatrix(),n.setMatrixAt(e,Yi.matrix)}var as=(n,e,t)=>{let i=new zn(n,e,t);i.frustumCulled=!1;for(let s=0;s<t;s++)i.setColorAt(s,or);return i},Tu=(n,e)=>{let t=new Vt;t.setAttribute("position",new an(new Float32Array(n*3),3)),e.vertexColors&&t.setAttribute("color",new an(new Float32Array(n*3),3));let i=new Ri({map:Dl(),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,...e}),s=new Vi(t,i);return s.frustumCulled=!1,{pts:s,mat:i,pos:t.attributes.position,col:t.attributes.color}};function ng(n,e){let t=er(n,()=>({pos:da(),size:10}));return t.puffs.forEach((i,s)=>{let r=Pr(-4,-236,Tn(s*3.1+e)),o=Ls(r),a=s%6===0;i.s.position.set(o.x+(Tn(s*5.7+e)-.5)*(a?130:110),a?o.y+11+Tn(s*2.3)*16:o.y-13-Tn(s*4.9+e)*5,r);let l=(a?12:22)+Tn(s*8.3+e)*18;i.s.scale.set(l*(i.flip?-1:1),l*.62,1)}),{group:t.group,mat:t.mat,paint(i){t.mat.color.copy(or).lerp(i.c,.08)}}}function qE(){let e=new Ve,t=new rn(1,1,1,48),i=new rn(1.012,1.012,1,48,1,!0),s=new ji([[1,0],[.995,.05],[.93,.115],[.78,.14],[0,.14]].map(([S,C])=>new De(S,C)),48),r=new rn(.34,.38,.3,32),o=ls("#ffffff",{roughness:.3,clearcoat:.9}),a=ls("#ffffff",{roughness:.26,clearcoat:1}),l=ls("#ffffff",{roughness:.3}),c=ls("#e2e6ee",{metalness:.9,roughness:.2,clearcoat:0}),h=document.createElement("canvas");h.width=h.height=128;{let S=h.getContext("2d");S.fillStyle="#fff",S.beginPath(),S.roundRect(52,18,24,92,8),S.roundRect(18,52,92,24,8),S.fill()}let u=new ln(h);u.colorSpace=sn;let d=new Ut({map:u,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.92}),f=as(t,o,16),y=as(t,a,16),_=as(i,l,16),p=as(s,c,16),m=as(r,c,16),v=as(new fn(1,1),d,16),w=Tu(16,{size:9,blending:Di}),M=ng(56,1.3);e.add(f,y,_,p,m,v,w.pts,M.group);let R=[],b=new Ht;for(let S=0;S<16;S++){let C=S%2?1:-1,I=-24-S*12-Tn(S*1.7)*3,N=Ls(I),B=1.9+Tn(S*2.3)*1.7,U=18+Tn(S*3.1)*26,D=8+B+Tn(S*4.7)*14+(S%3===2?16:0)+(I>-50?7:0),K=N.x+C*D,Y=N.y-3+Tn(S*5.3)*13,ne=Y-U;Is(f,S,K,ne+U*.34,I,B,U*.68,B),Is(y,S,K,ne+U*.84,I,B,U*.32,B),Is(_,S,K,ne+U*.68,I,B,.55,B),Is(p,S,K,Y,I,B),Is(m,S,K,Y+.29*B,I,B);let ue=da(N.x-K,0,16).normalize();b.setFromUnitVectors(XE,ue),Is(v,S,K+ue.x*B*1.03,ne+U*.84,I+ue.z*B*1.03,B*.95,B*.95,1,b),w.pos.setXYZ(S,K,Y+.5*B,I),R.push({x:K,y:Y+.45*B,z:I,R:B})}w.pos.needsUpdate=!0;let g=new Re;return{group:e,layout(S){for(let C=0;C<16;C++)f.setColorAt(C,g.copy(S.dk).lerp(new Re("#1c1922"),.72)),y.setColorAt(C,g.copy(C%3===1?S.c2:S.c)),_.setColorAt(C,C%3===1?or:g.copy(S.c2).lerp(or,.2));f.instanceColor.needsUpdate=y.instanceColor.needsUpdate=_.instanceColor.needsUpdate=!0,w.mat.color.copy(S.c).lerp(or,.55),M.paint(S)},fade(S){M.mat.opacity=S*.96,w.mat.opacity=S*.85,d.opacity=.92*Math.min(1,S*1.5)},update(S){w.mat.size=9+Math.sin(S*2.5)*1.2}}}function YE(){let t=new Ve,i=new Yn(1,.03,10,120,Math.PI),s=new Yn(1,.046,14,120,Math.PI*.74);s.rotateZ(Math.PI*.13);let r=new rn(.075,.075,.24,20),o=ls("#e3894c",{metalness:.85,roughness:.26,clearcoat:0}),a=ls("#ffffff",{roughness:.32,clearcoat:.8}),l=ls("#e2e6ee",{metalness:.9,roughness:.2,clearcoat:0}),c=as(i,o,7),h=as(s,a,7),u=as(r,l,14),d=as(new _n(1,16,12),new Ut({color:"#ffffff",toneMapped:!1}),14),f=Tu(14,{size:5,blending:Di}),y=ng(56,4.1);t.add(c,h,u,d,f.pts,y.group);let _=[];for(let m=0;m<7;m++){let v=-30-m*26-Tn(m*2.2)*4,w=Ls(v),M=10+Tn(m*3.3)*4;Yi.position.set(w.x,w.y-M*.36,v),Yi.rotation.set(0,(Tn(m*4.4)-.5)*.25,(Tn(m*5.5)-.5)*.35),Yi.scale.setScalar(M),Yi.updateMatrix(),c.setMatrixAt(m,Yi.matrix),h.setMatrixAt(m,Yi.matrix);let R=Yi.matrix.clone();_.push(R),[-1,1].forEach((b,g)=>{let S=new Ct().makeTranslation(b,-.1,0);u.setMatrixAt(m*2+g,R.clone().multiply(S))})}let p=new Re;return{group:t,layout(m){for(let v=0;v<7;v++)h.setColorAt(v,v%3===0?p.copy(m.c2):v%3===1?p.copy(m.c):p.set("#2f7de1"));h.instanceColor.needsUpdate=!0;for(let v=0;v<14;v++)d.setColorAt(v,p.copy(or).lerp(m.c,.25));d.instanceColor.needsUpdate=!0,f.mat.color.copy(m.c).lerp(or,.35),y.paint(m)},fade(m){y.mat.opacity=m*.96,f.mat.opacity=m*.9},update(m){let v=0;for(let w=0;w<7;w++)for(let M=0;M<2;M++){let R=(m*.35+M/2+w*.37)%1*Math.PI;ro.set(Math.cos(R),Math.sin(R),0).applyMatrix4(_[w]),Is(d,v,ro.x,ro.y,ro.z,.42),f.pos.setXYZ(v,ro.x,ro.y,ro.z),v++}d.instanceMatrix.needsUpdate=!0,f.pos.needsUpdate=!0}}}var ZE=`
#include <common>
#include <fog_pars_vertex>
varying vec3 vN, vV, vCol; varying float vY;
void main() {
  vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * mat3(instanceMatrix) * normal); vV = -mvPosition.xyz; vCol = instanceColor; vY = position.y;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,$E=`
#include <common>
#include <fog_pars_fragment>
varying vec3 vN, vV, vCol; varying float vY;
void main() {
  vec3 n = normalize(vN), v = normalize(vV);
  float f = 1.0 - abs(dot(n, v)), lum = max(vCol.r, max(vCol.g, vCol.b)), lit = smoothstep(0.3, 1.0, lum);
  vec3 tone = vCol / max(lum, 1e-3);
  float dome = smoothstep(1.4, 3.2, vY), die = exp(-pow((vY - 1.1) * 1.7, 2.0));
  vec3 col = tone * (0.08 + 0.3 * f) + vec3(1.0) * pow(f, 4.0) * 0.16;
  col += tone * lit * (0.75 + 0.9 * dome + 0.4 * f) + vec3(1.0) * lit * (die * 0.85 + dome * 0.15);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function JE(){let e=fa-10,t=new Ve,i=[[0,0],[1.18,0],[1.18,.2],[1,.22],[1,2.2]];for(let _=1;_<=12;_++){let p=_/12*Math.PI/2;i.push([Math.cos(p),2.2+Math.sin(p)])}let s=new ji(i.map(([_,p])=>new De(Math.max(0,_),p)),40),r=new di({uniforms:kh.clone(it.fog),vertexShader:ZE,fragmentShader:$E,fog:!0}),o=as(s,r,32),a=as(new rn(.09,.09,1,10),ls("#dfe3ea",{metalness:.9,roughness:.25,clearcoat:0}),64),l=Tu(32,{size:15,vertexColors:!0,blending:An}),c=document.createElement("canvas");c.width=c.height=64;{let _=c.getContext("2d");_.fillStyle="#000",_.fillRect(0,0,64,64),_.fillStyle="#fff",_.fillRect(0,0,64,2),_.fillRect(0,0,2,64)}let h=new ln(c);h.wrapS=h.wrapT=pr,h.repeat.set(40,38),h.anisotropy=4;let u=new zt({color:"#0b0812",roughness:.35,metalness:.4,emissive:"#ffffff",emissiveMap:h,emissiveIntensity:.7}),d=new xe(new fn(320,300),u);d.rotation.x=-Math.PI/2,d.position.set(0,e,-120),t.add(d,o,a,l.pts);let f=[];for(let _=0;_<32;_++){let p=_%2?1:-1,m=(_>>1)%2,v=-16-(_>>1)*12.5-Tn(_*1.9)*3,w=Ls(v),M=1.7+m*.85+Tn(_*2.7)*.6,R=w.x+p*(8+m*9+Tn(_*3.9)*3),b=e+(2.5+Tn(_*6.1))*M;f.push({x:R,z:v,sc:M,base:b,on:0,tone:new Re}),Is(a,_*2,R-.42*M,(e+b)/2,v,M,b-e,M),Is(a,_*2+1,R+.42*M,(e+b)/2-.25*M,v,M,b-e+.5*M,M)}let y=new Re;return{group:t,layout(_){let p=[_.c,_.c2,y.copy(_.c).lerp(or,.45).clone()];f.forEach((m,v)=>{let w=p[Math.floor(Tn(v*9.1+.3)*3)];m.tone.copy(w).multiplyScalar(1/Math.max(w.r,w.g,w.b,.001)),m.on=0}),u.emissive.copy(_.c).multiplyScalar(.9)},fade(_){l.mat.opacity=_},update(_,p,m,v,w){f.forEach((M,R)=>{let b=p.z-M.z,g=w?zf(1-(b-8)/34,0,1):0;M.on+=(g-M.on)*(1-Math.exp(-(g>M.on?14:4)*m));let S=1+.14*Math.sin(Math.PI*zf(M.on*1.4,0,1));Is(o,R,M.x,M.base,M.z,M.sc*S,M.sc*S,M.sc*S),o.setColorAt(R,y.copy(M.tone).multiplyScalar(Pr(.3,1,tg(M.on)))),l.pos.setXYZ(R,M.x,M.base+2.5*M.sc,M.z),l.col.setXYZ(R,M.tone.r*M.on*.85,M.tone.g*M.on*.85,M.tone.b*M.on*.85)}),o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0,l.pos.needsUpdate=l.col.needsUpdate=!0,l.mat.size=15}}}var eg=["#6b3f22","#2a2230","#b8402f","#d9772e","#d9b44a","#6a4bb0","#9a8fa8","#e9dcc4"].map(n=>new Re(n)),KE=[["#6b3f22","#2a2230","#d9772e"],["#d9b44a","#6a4bb0","#6b3f22"],["#b8402f","#b8402f","#6b3f22"],["#6b3f22","#2a2230","#b8402f"]];function jE(){let n=new Ve,e=fa-18,t=150,i=44,s=8,r=-222,o=46,a=new zt({vertexColors:!0,flatShading:!0,roughness:.92,side:gn}),l=[-1,1].map(w=>{let M=new Float32Array((t+1)*(i+1)*3),R=new Float32Array(M.length),b=new Uint8Array((t+1)*(i+1)),g=new Float32Array(b.length);for(let N=0,B=0;N<=t;N++)for(let U=0;U<=i;U++,B++){let D=Pr(s,r,N/t),K=U/i*o,Y=e+K,ne=Ls(D),ue=8.6+K*.21+(Bf(D*.09+w*9,Y*.13)-.5)*5.5+(Cr(D*.55,Y*.7)-.5)*.9+(Math.sin(Y*.95+Bf(D*.03,1)*4)>.75?-.7:0);M.set([ne.x+w*ue,Y+(Cr(D*.3,Y*.4)-.5)*.6,D+(Cr(Y*.3,D*.2)-.5)*.8],B*3);let se=Math.floor((Y+(Bf(D*.02+w,Y*.05)-.5)*5)/2.3);b[B]=Math.floor(Tn(se*1.37+.5)*eg.length),g[B]=Pr(.45,1,Math.pow(K/o,.7))*(.85+.15*Cr(D*.4,Y*.4))}let S=[];for(let N=0;N<t;N++)for(let B=0;B<i;B++){let U=N*(i+1)+B,D=U+i+1;S.push(U,D,U+1,D,D+1,U+1)}let C=new Vt;C.setAttribute("position",new an(M,3)),C.setAttribute("color",new an(R,3)),C.setIndex(S);let I=new xe(C,a);return I.frustumCulled=!1,n.add(I),{geo:C,col:R,band:b,shade:g}}),c=new xe(new fn(44,240,22,60),new zt({color:"#2a1d2e",roughness:1,flatShading:!0}));{let w=c.geometry.attributes.position;for(let M=0;M<w.count;M++)w.setZ(M,(Cr(w.getX(M)*.4,w.getY(M)*.4)-.5)*1.6)}c.rotation.x=-Math.PI/2,c.position.set(0,e+.4,-107),n.add(c);let h=ls("#e4c99b",{roughness:.5,clearcoat:.6}),u=ls("#dfe3ea",{metalness:.9,roughness:.25,clearcoat:0}),d=ls("#e8c15a",{metalness:.8,roughness:.3,clearcoat:0}),f=new Ai(1.7,8.4,8,28).rotateZ(Math.PI/2),y=new rn(1.78,1.78,.62,32).rotateZ(Math.PI/2),_=new rn(.24,.24,9.5,14).rotateZ(Math.PI/2);[-80,-160].forEach((w,M)=>{let R=new Ve,b=Ls(w);R.add(new xe(f,h)),KE[M].forEach((S,C)=>{let I=new xe(y,ls(S,{roughness:.45}));I.position.x=-2.9+C*1.45,R.add(I)});let g=new xe(y,d);g.position.x=2.9,R.add(g),[-1,1].forEach(S=>{let C=new xe(_,u);C.position.x=S*10.4,R.add(C)}),R.position.set(b.x,b.y+5.6+Tn(M*3.3)*2.4,w),R.rotation.set(0,(Tn(M*4.4)-.5)*.35,(Tn(M*5.5)-.5)*.16),n.add(R)});let p=Tu(90,{size:.9,blending:An}),m=Array.from({length:90},(w,M)=>{let R=Pr(4,-215,Tn(M*1.3)),b=Ls(R);return da(b.x+(Tn(M*2.7)-.5)*20,b.y+(Tn(M*3.9)-.5)*18,R)});n.add(p.pts);let v=new Re;return{group:n,layout(w){for(let M of l){for(let R=0;R<M.band.length;R++)v.copy(eg[M.band[R]]).lerp(w.c,.2).multiplyScalar(M.shade[R]),M.col.set([v.r,v.g,v.b],R*3);M.geo.attributes.color.needsUpdate=!0}c.material.color.copy(w.dk).lerp(new Re("#2a1d2e"),.75),p.mat.color.copy(w.c2).lerp(or,.4)},fade(w){p.mat.opacity=w*.8},update(w){m.forEach((M,R)=>p.pos.setXYZ(R,M.x+Math.sin(w*.4+R)*.5,M.y+Math.sin(w*.5+R*1.7)*.4,M.z)),p.pos.needsUpdate=!0}}}function ig(){return{battery:qE(),wire:YE(),led:JE(),resistor:jE()}}var Vf=(n,e,t)=>Math.max(e,Math.min(t,n)),wi=n=>n*n*(3-2*n),oo=(n,e,t)=>n+(e-n)*t,yi=(n,e,t)=>Vf((n-e)/(t-e),0,1),Ln=(n=0,e=0,t=0)=>new O(n,e,t),Ir=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},sg=10,Xl=1.15,ql=.27,ao=Ln(0,1,0),pa=[.3,1.25],rg=1.3,og=1.62,ag=[1.6,2.4],Zi=2.2,wu=4.5,Ds=5.35,lg=5.3,Gf=6,cg=Ln(0,fa,kf),Ru=Ln(0,fa+bu*.1,kf+bu*.97),Yl=.35,QE=n=>{let e=yi(n,Zi,Ds);return(e<Yl?e*e/(2*Yl):Yl/2+(e-Yl))/(1-Yl/2)};function eS(n,{onEvent:e}={}){let t=Kn.orange,i=Mi(n);i.setPixelRatio(Math.min(devicePixelRatio,1.5));let s=new Fn;s.environment=i.env,s.environmentIntensity=.55;let r=new Oa("#000000",1,2);s.fog=r;let o=new vn("#ffffff",2.1),a=new vn(t.rim,1.1),l=new Vn("#ffffff","#ffd2a8",.85);o.position.set(-1.6,7,4.4),a.position.set(3,4,-4),s.add(l,o,a);let c=new Qi("#ffffff",0,0,1.3);s.add(c);let h=qi();h.theme("orange",!0);let u=new Ve,d=new Ve,f=new Ve;u.add(d),d.add(h.object),u.add(f),s.add(u);let y=Hf();y.group.rotation.y=Math.PI/2,f.add(y.group);let _=Of(500);s.add(_.mesh);let p=Ff();s.add(p.mesh);let m=Eu(bu);m.group.position.copy(cg),s.add(m.group);let v=ig();Object.values(v).forEach(A=>{A.group.visible=!1,s.add(A.group)});let w=1200,M=new Float32Array(w*3),R=new Float32Array(w*3);for(let A=0;A<w;A++){let V=Ir(A*1.1)*2-1,Z=Ir(A*2.2)*Math.PI*2,fe=Math.sqrt(1-V*V);M.set([Math.cos(Z)*fe*800,V*800,Math.sin(Z)*fe*800],A*3)}let b=new Vt;b.setAttribute("position",new an(M,3)),b.setAttribute("color",new an(R,3));let g=new Ri({size:2.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),S=new Vi(b,g);S.frustumCulled=!1,S.renderOrder=-9,s.add(S);let C=new en(30,1,.1,2600),I=sg/2/Math.tan(15*Math.PI/180),N=new Ut({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),B=new xe(new fn(4,4),N);B.position.z=-.3,B.renderOrder=999,C.add(B),s.add(C);let U=Ln(0,0,I);[u,m.group,S,C].forEach(A=>A.traverse(V=>[V.material].flat().forEach(Z=>{Z&&(Z.fog=!1)})));let D=1,K=1,Y=.01;function ne(){D=n.clientWidth,K=n.clientHeight,!(!D||!K)&&(i.setSize(D,K,!1),C.aspect=D/K,Y=sg/K,be||(C.position.copy(U),C.fov=30,C.lookAt(0,0,0)),C.updateProjectionMatrix(),C.updateMatrixWorld())}let ue=(A,V)=>Ln((A-D/2)*Y,(K/2-V)*Y,0),se=new en(22,1,.1,60);Ks(se);function oe(A){let V=We=>{let Ce=Ln(0,We,0).project(se);return[A.left+(Ce.x+1)/2*A.width,A.top+(1-Ce.y)/2*A.height]},[Z,fe]=V(0),[,pe]=V(Xl*2),de=(fe-pe)/(Xl*2)*Y,Fe=ue(Z,fe),st=Ln(0,Xl,0).sub(se.position).normalize(),Te=Fe.clone().addScaledVector(ao,Xl*de).sub(U).normalize();return{feet:Fe,s:de,align:new Ht().setFromUnitVectors(st,Te)}}let ye=Ln(),Be=Ln(),Ze=Ln(),ae=new Ct;function Se(A,V,Z){return Be.copy(V).normalize(),Ze.copy(A).addScaledVector(Be,-A.dot(Be)),Ze.lengthSq()<1e-6&&Ze.set(0,0,-1),Ze.normalize(),ye.crossVectors(Be,Ze).normalize(),Z.setFromRotationMatrix(ae.makeBasis(ye,Be,Ze))}let be=null,Oe=0,Le=0,je=0,pt=0,He=A=>e?.(A),$e=(A,V)=>{be.fired.has(A)||(be.fired.add(A),V?.())},Je=Ln(),he=Ln(),Me=Ln(),Ue=Ln(),ke=Ln(),Ae=Ln(),Xe=Ln(),Ye=Ln(),rt=Ln(0,0,-1),ct=Ln(),qe=Ln(),q=Ln(),Dt=Ln(),ft=new Ht,ot=new Ht,Ie=new Re,j=new Re,$=new Re,te=new Re("#ffffff");function T(A){let V=be;V.t+=A,V.\u03C4+=A;let Z=V.\u03C4,fe=V.spot.s,pe=V.A.day;V.t>.04&&$e("swap",()=>V.cb.swap?.());let de=wi(yi(V.t,0,.4)),Fe=wi(yi(Z,lg,lg+.4));p.u.uA.value=de,p.u.uT.value=Oe,_.mat.blending=pe?Di:An;let st=wi(yi(V.t,.3,1.8));if(r.far=oo(2,330,st),r.near=r.far*.3,V.w&&(V.w.group.visible=V.t>.28,V.w.fade(st*(1-Fe)),V.w.update(Oe,Je,A,_,Z>Zi)),m.fade(de,pe),m.ball.rotation.y+=A*.12,m.flare(.6*wi(yi(Z,Ds-.5,Ds))),he.copy(Je),Z<Zi){Je.copy(V.spot.feet),V.scl=fe;let _e=wi(yi(Z,pa[0],pa[1]));y.group.visible=Z>pa[0],f.position.set(oo(-5,.05,_e),ql+.5*(1-_e)+Math.sin(Oe*3.2)*.04,oo(.8,0,_e)),f.rotation.y=(1-_e)*.6,Z>pa[0]&&$e("whoosh",()=>{He("whoosh"),h.lookAt(-.7,.4)}),Z>pa[1]-.15&&$e("look",()=>{h.set("excited"),h.lookAt(0,0)});let et=yi(Z,rg,og);Z>rg&&$e("hop",()=>{He("hop"),je=4}),d.position.y=oo(0,ql,wi(et))+Math.sin(Math.PI*et)*.55,Z>og&&$e("on",()=>{He("land"),je=-4,h.set("happy")});let Bt=wi(yi(Z,ag[0],ag[1]));u.quaternion.copy(V.spot.align).slerp(ot,Bt)}else if(Z<Ds){$e("launch",()=>{He("launch"),h.set("surf")});let _e=QE(Z);V.curve.getPointAt(_e,Je),V.curve.getTangentAt(_e,Me),V.scl=oo(fe,1,wi(yi(Z,Zi,Zi+1.2))),f.position.set(0,ql+Math.sin(Oe*3.2)*.03,0),f.rotation.y=0,d.position.y=ql,Ue.copy(ao).applyAxisAngle(Me,-Me.x*.6),Se(Me,Ue,ft),u.quaternion.copy(ot).slerp(ft,wi(yi(Z,Zi,Zi+.6)))}else $e("arrive",()=>{He("twinkle"),u.visible=!1;for(let _e=0;_e<30;_e++){let et=Ir(_e*7.7),Bt=et*Math.PI*2;_.emit(Ru,Ae.set(Math.cos(Bt)*3,Math.sin(Bt)*3,1),{life:.6+et*.4,s0:.5,s1:1.6,g:0,drag:1.5})}}),Je.copy(Ru);if(u.position.copy(Je),u.scale.setScalar(V.scl),u.updateMatrixWorld(!0),Ye.set(0,Xl,0).applyQuaternion(u.quaternion).multiplyScalar(V.scl).add(Je),ke.subVectors(Je,he),Z>=Zi&&Z<Ds&&ke.lengthSq()>1e-6&&rt.lerp(ke.normalize(),1-Math.exp(-4*A)).normalize(),pt=oo(pt,Z>pa[0]&&Z<Ds?1:0,1-Math.exp(-5*A)),y.wheelMat.emissive.copy(V.A.c),y.wheelMat.emissiveIntensity=pt*1.4,y.rimMat.color.copy(V.A.c).lerp(te,.25),y.group.localToWorld(Xe.set(-.6,0,0)),Z>Zi+.2&&Z<Ds)for(let _e=0;_e<2;_e++){let et=Ir(Oe*37+_e*3.3);_.emit(Xe,Ae.set((Ir(et*3)-.5)*.6,(Ir(et*5)-.2)*.6,(Ir(et*7)-.5)*.6).multiplyScalar(V.scl),{life:.7+et*.4,s0:.22*V.scl,s1:.7*V.scl,g:.3,drag:2})}c.position.copy(Xe).addScaledVector(ao,.4*V.scl),c.color.copy(V.A.c),c.intensity=pt*(pe?1.5:4)*V.scl*V.scl,q.copy(U).lerp(Ye,.08*wi(yi(Z,.2,Zi))),Dt.set(0,0,0).lerp(Ye,.6*wi(yi(Z,.4,Zi)));let Te=V.scl;ct.copy(Ye).addScaledVector(rt,-7*Te).addScaledVector(ao,2.5*Te),qe.copy(Ye).addScaledVector(rt,14).addScaledVector(ao,1.4*Te);let We=wi(yi(Z,Zi-.1,Zi+1.3));if(ct.lerpVectors(q,ct,We),qe.lerpVectors(Dt,qe,We),Z>=wu){$e("hold",()=>{V.hold=ct.clone(),V.holdLook=qe.clone()});let _e=wi(yi(Z,wu,wu+.5));ct.lerp(V.hold,_e),qe.lerpVectors(V.holdLook,ke.copy(cg).lerp(Ru,.5),wi(yi(Z,wu,Ds)))}C.position.copy(ct),C.up.copy(ao),C.lookAt(qe),C.fov=oo(30,46,We),C.updateProjectionMatrix(),C.updateMatrixWorld(),p.mesh.position.copy(C.position),S.position.copy(C.position);let Ce=wi(yi(Z,Gf-.3,Gf-.05));N.opacity=Fe,N.color.copy(Ie).lerp(j,Ce),Z>=Gf&&$e("done",()=>{n.style.background=V.end,V.over=!0,V.cb.done?.()}),g.opacity=de*(pe?0:.9)*(1-Fe)}function E(A){je+=-Le*230*A,je*=Math.exp(-10*A),Le=Vf(Le+je*A,-.3,.3),d.scale.set(1-Le*.5,1+Le,1-Le*.5),h.update(A,C),_.update(A),s.updateMatrixWorld(!0)}let H=0,ce=0,ee=!1,le=A=>{let V=Vf((A-H)/1e3,0,.05);H=A,i.ready&&be&&!be.over&&(Oe+=V,T(V),E(V)),i.render(s,C),be&&!be.over?ce=requestAnimationFrame(le):ee=!1},re=new ResizeObserver(()=>{ne(),ee||i.render(s,C)});ne(),h.set("happy",!0),h.still();let L=[u,m.group,S,p.mesh,_.mesh];L.forEach(A=>{A.visible=!1}),i.softStart(s,C),re.observe(n);let F=A=>({c:new Re(A.color),c2:new Re(A.color2),dk:new Re(A.dark),day:!!A.day});return{play(A,{color:V="#f7c948",color2:Z="#ff9f1c",dark:fe="#c9921a",end:pe="#0f0d1c",day:de=!1,world:Fe}={},st={}){let Te=A?.();if(!Te){st.swap?.(),st.done?.();return}cancelAnimationFrame(ce);let We=F({color:V,color2:Z,dark:fe,day:de});be={t:0,\u03C4:0,cb:st,fired:new Set,over:!1,A:We,end:pe,spot:null,scl:1,w:v[Fe]??null,hold:null,holdLook:null},ne(),C.position.copy(U),C.fov=30,C.lookAt(0,0,0),C.updateProjectionMatrix(),C.updateMatrixWorld();let Ce=be.spot=oe(Te);be.scl=Ce.s,ot.copy(Ce.align).multiply(new Ht().setFromAxisAngle(ao,Math.PI)),m.paint({color:V,color2:Z,dark:fe}),_.fireA.copy(We.c).lerp(te,.3),_.fireB.copy(We.c2);let _e=p.u;for(let qt of["a","b"])_e[qt+"C"].value.copy(We.c),_e[qt+"C2"].value.copy(We.c2),_e[qt+"Dk"].value.copy(We.dk),_e[qt+"Day"].value=de?1:0;_e.uMix.value=0;for(let qt=0;qt<w;qt++)$.copy(te).lerp(qt%2?We.c2:We.c,Ir(qt*4.4)*.6),R.set([$.r,$.g,$.b],qt*3);b.attributes.color.needsUpdate=!0,de?r.color.setRGB(.95,.97,1).lerp(We.c,.3):r.color.setRGB(.006,.005,.02).add($.copy(We.dk).multiplyScalar(.05)).add($.copy(We.c).multiplyScalar(.05));let et=Ce.feet,Bt=[et.clone(),et.clone().add(Ln(0,.5,-4)),et.clone().lerp(Ls(-14),.6).setZ(-14)];for(let qt of[-34,-64,-96,-128,-160,-190,-210])Bt.push(Ls(qt));Bt.push(Ru.clone()),be.curve=new Hn(Bt,!1,"centripetal"),Object.values(v).forEach(qt=>{qt.group.visible=!1}),be.w?.layout(We),be.w?.fade(0),Ie.copy(We.c).lerp(te,.55),j.set(pe),_.clear(),Le=0,je=0,pt=0,f.position.set(-5,ql+.5,.8),d.position.set(0,0,0),Je.copy(Ce.feet),he.copy(Je),rt.set(0,0,-1),u.position.copy(Ce.feet),u.quaternion.copy(Ce.align),u.scale.setScalar(Ce.s),n.style.opacity="1",n.style.background="",L.forEach(qt=>{qt.visible=!0}),y.group.visible=!1,h.set("happy",!0),h.lookAt(0,0),ee=!0,H=performance.now(),ce=requestAnimationFrame(le)},skip(){let A=be;!A||A.over||A.\u03C4>=Ds||($e("swap",()=>A.cb.swap?.()),["whoosh","look","hop","on","launch"].forEach(V=>A.fired.add(V)),A.hold||(A.hold=C.position.clone(),A.holdLook=qe.clone(),A.fired.add("hold")),A.t=Math.max(A.t,1.8),A.\u03C4=Ds)},clear(){be&&(be.over=!0,cancelAnimationFrame(ce),ee=!1,N.opacity=0,p.u.uA.value=0,L.forEach(A=>{A.visible=!1}),Object.values(v).forEach(A=>{A.group.visible=!1}),_.clear(),n.style.background="",n.style.opacity="",i.render(s,C))},get busy(){return!!be&&!be.over},destroy(){cancelAnimationFrame(ce),re.disconnect(),be=null,s.traverse(A=>{A.geometry?.dispose();for(let V of[A.material].flat())V?.map?.dispose(),V?.dispose?.()}),i.dispose()}}}export{fE as bench,HE as depart,H1 as guide,EE as party,pE as portraits,eS as ride,VE as skate,CE as warp};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
