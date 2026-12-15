var Ay=Object.defineProperty;var Cy=(n,e)=>{for(var t in e)Ay(n,t,{get:e[t],enumerable:!0})};var k0=0,sf=1,G0=2;var so=1,V0=2,oa=3,Ir=0,ei=1,sn=2,ro=0,Ei=1,En=2,rf=3,of=4,W0=5;var oo=100,X0=101,q0=102,Y0=103,Z0=104,$0=200,J0=201,K0=202,j0=203,af=204,lf=205,Q0=206,em=207,tm=208,nm=209,im=210,sm=211,rm=212,om=213,am=214,rh=0,oh=1,ah=2,Wo=3,lh=4,ch=5,hh=6,uh=7,Nh=0,lm=1,cm=2,Us=0,cf=1,hf=2,uf=3,df=4,ff=5,pf=6,Il=7,Vd="attached",hm="detached",mf=300,ao=301,aa=302,Uh=303,Hh=304,wr=1e3,rs=1001,dh=1002,oi=1003,um=1004;var Ll=1005;var ci=1006,Fh=1007;var or=1008;var Wi=1009,gf=1010,yf=1011,la=1012,Oh=1013,Ss=1014,es=1015,Ts=1016,Bh=1017,zh=1018,lo=1020,xf=35902,Mf=35899,_f=1021,vf=1022,ls=1023,js=1026,ar=1027,kh=1028,Gh=1029,Lr=1030,Vh=1031;var Wh=1033,Dl=33776,Nl=33777,Ul=33778,Hl=33779,Xh=35840,qh=35841,Yh=35842,Zh=35843,$h=36196,Jh=37492,Kh=37496,jh=37488,Qh=37489,Fl=37490,eu=37491,tu=37808,nu=37809,iu=37810,su=37811,ru=37812,ou=37813,au=37814,lu=37815,cu=37816,hu=37817,uu=37818,du=37819,fu=37820,pu=37821,mu=36492,gu=36494,yu=36495,xu=36283,Mu=36284,Ol=36285,_u=36286;var tl=2300,fh=2301,ih=2302,Wd=2303,Xd=2400,qd=2401,Yd=2402,dm=2500;var fm=3200;var Bl=0,pm=1,lr="",Qt="srgb",nl="srgb-linear",il="linear",un="srgb";var sh=7680;var mm=519,gm=512,ym=513,xm=514,Ef=515,Mm=516,_m=517,bf=518,Sf=519,Tf=35044,ca=35048;var wf="300 es",os=2e3,Xo=2001;function Py(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Iy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vm(){let n=sl("canvas");return n.style.display="block",n}var Jp={},qo=null;function rl(...n){let e="THREE."+n.shift();qo?qo("log",e,...n):console.log(e,...n)}function Em(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Rt(...n){n=Em(n);let e="THREE."+n.shift();if(qo)qo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ut(...n){n=Em(n);let e="THREE."+n.shift();if(qo)qo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Kr(...n){let e=n.join(" ");e in Jp||(Jp[e]=!0,Rt(...n))}function bm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Sm={[rh]:rh,[ah]:hh,[lh]:lh,[Wo]:ch,[oh]:oh,[hh]:ah,[uh]:uh,[ch]:Wo},Ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},yi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kp=1234567,Ka=Math.PI/180,Yo=180/Math.PI;function ws(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yi[n&255]+yi[n>>8&255]+yi[n>>16&255]+yi[n>>24&255]+"-"+yi[e&255]+yi[e>>8&255]+"-"+yi[e>>16&15|64]+yi[e>>24&255]+"-"+yi[t&63|128]+yi[t>>8&255]+"-"+yi[t>>16&255]+yi[t>>24&255]+yi[i&255]+yi[i>>8&255]+yi[i>>16&255]+yi[i>>24&255]).toLowerCase()}function Xt(n,e,t){return Math.max(e,Math.min(t,n))}function Rf(n,e){return(n%e+e)%e}function Ly(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Dy(n,e,t){return n!==e?(t-n)/(e-n):0}function ja(n,e,t){return(1-t)*n+t*e}function Ny(n,e,t,i){return ja(n,e,1-Math.exp(-t*i))}function Uy(n,e=1){return e-Math.abs(Rf(n,e*2)-e)}function Hy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Fy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Oy(n,e){return n+Math.floor(Math.random()*(e-n+1))}function By(n,e){return n+Math.random()*(e-n)}function zy(n){return n*(.5-Math.random())}function ky(n){n!==void 0&&(Kp=n);let e=Kp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gy(n){return n*Ka}function Vy(n){return n*Yo}function Wy(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Xy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Af(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*h,a*c);break;default:Rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(n,e){if(e.constructor===Float32Array)return n;let t=vu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Pf(n,e){if(e.constructor===Float32Array)return n;let t=vu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ha={DEG2RAD:Ka,RAD2DEG:Yo,generateUUID:ws,clamp:Xt,euclideanModulo:Rf,mapLinear:Ly,inverseLerp:Dy,lerp:ja,damp:Ny,pingpong:Uy,smoothstep:Hy,smootherstep:Fy,randInt:Oy,randFloat:By,randFloatSpread:zy,seededRandom:ky,degToRad:Gy,radToDeg:Vy,isPowerOfTwo:Wy,ceilPowerOfTwo:Xy,floorPowerOfTwo:Af,setQuaternionFromProperEuler:qy,normalize:Pf,denormalize:Cf},Fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xt(this.x,e.x,t.x),this.y=Xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xt(this.x,e,t),this.y=Xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*y;p<0&&(d=-d,f=-f,m=-m,y=-y,p=-p);let g=1-a;if(p<.9995){let _=Math.acos(p),S=Math.sin(_);g=Math.sin(g*_)/S,a=Math.sin(a*_)/S,l=l*g+d*a,c=c*g+f*a,h=h*g+m*a,u=u*g+y*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+m*a,u=u*g+y*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xt(this.x,e.x,t.x),this.y=Xt(this.y,e.y,t.y),this.z=Xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xt(this.x,e,t),this.y=Xt(this.y,e,t),this.z=Xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yd.copy(this).projectOnVector(e),this.sub(yd)}reflect(e){return this.sub(yd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yd=new z,jp=new Lt,Bt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],y=s[0],p=s[3],g=s[6],_=s[1],S=s[4],M=s[7],w=s[2],E=s[5],x=s[8];return r[0]=o*y+a*_+l*w,r[3]=o*p+a*S+l*E,r[6]=o*g+a*M+l*x,r[1]=c*y+h*_+u*w,r[4]=c*p+h*S+u*E,r[7]=c*g+h*M+u*x,r[2]=d*y+f*_+m*w,r[5]=d*p+f*S+m*E,r[8]=d*g+f*M+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xd.makeScale(e,t)),this}rotate(e){return Kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xd.makeRotation(-e)),this}translate(e,t){return Kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xd=new Bt,Qp=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),e0=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yy(){let n={enabled:!0,workingColorSpace:nl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===un&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===un&&(s.r=Vo(s.r),s.g=Vo(s.g),s.b=Vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===lr?il:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[nl]:{primaries:e,whitePoint:i,transfer:il,toXYZ:Qp,fromXYZ:e0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:un,toXYZ:Qp,fromXYZ:e0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var jt=Yy();function Ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wo,ph=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wo===void 0&&(wo=sl("canvas")),wo.width=e.width,wo.height=e.height;let s=wo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=wo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ks(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ks(t[i]/255)*255):t[i]=Ks(t[i]);return{data:t,width:e.width,height:e.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zy=0,Zo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Md(s[o].image)):r.push(Md(s[o]))}else r=Md(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Md(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ph.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var $y=0,_d=new z,hi=class n extends Ds{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=rs,s=rs,r=ci,o=or,a=ls,l=Wi,c=n.DEFAULT_ANISOTROPY,h=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=ws(),this.name="",this.source=new Zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_d).x}get height(){return this.source.getSize(_d).y}get depth(){return this.source.getSize(_d).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case rs:e.x=e.x<0?0:1;break;case dh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case rs:e.y=e.y<0?0:1;break;case dh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=mf;hi.DEFAULT_ANISOTROPY=1;var yn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(f+1)/2,w=(g+1)/2,E=(h+d)/4,x=(u+y)/4,v=(m+p)/4;return S>M&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=E/i,r=x/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=E/s,r=v/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=v/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-m)*(p-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xt(this.x,e.x,t.x),this.y=Xt(this.y,e.y,t.y),this.z=Xt(this.z,e.z,t.z),this.w=Xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xt(this.x,e,t),this.y=Xt(this.y,e,t),this.z=Xt(this.z,e,t),this.w=Xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mh=class extends Ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yn(0,0,e,t),this.scissorTest=!1,this.viewport=new yn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new hi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ki=class extends mh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ol=class extends hi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gh=class extends hi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var It=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,m,y,p)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,m,y,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ro.setFromMatrixColumn(e,0).length(),r=1/Ro.setFromMatrixColumn(e,1).length(),o=1/Ro.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d+y*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jy,e,Ky)}lookAt(e,t,i){let s=this.elements;return Zi.subVectors(e,t),Zi.lengthSq()===0&&(Zi.z=1),Zi.normalize(),_r.crossVectors(i,Zi),_r.lengthSq()===0&&(Math.abs(i.z)===1?Zi.x+=1e-4:Zi.z+=1e-4,Zi.normalize(),_r.crossVectors(i,Zi)),_r.normalize(),Cc.crossVectors(Zi,_r),s[0]=_r.x,s[4]=Cc.x,s[8]=Zi.x,s[1]=_r.y,s[5]=Cc.y,s[9]=Zi.y,s[2]=_r.z,s[6]=Cc.z,s[10]=Zi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],y=i[6],p=i[10],g=i[14],_=i[3],S=i[7],M=i[11],w=i[15],E=s[0],x=s[4],v=s[8],P=s[12],C=s[1],L=s[5],N=s[9],V=s[13],D=s[2],H=s[6],$=s[10],G=s[14],ae=s[3],ee=s[7],re=s[11],le=s[15];return r[0]=o*E+a*C+l*D+c*ae,r[4]=o*x+a*L+l*H+c*ee,r[8]=o*v+a*N+l*$+c*re,r[12]=o*P+a*V+l*G+c*le,r[1]=h*E+u*C+d*D+f*ae,r[5]=h*x+u*L+d*H+f*ee,r[9]=h*v+u*N+d*$+f*re,r[13]=h*P+u*V+d*G+f*le,r[2]=m*E+y*C+p*D+g*ae,r[6]=m*x+y*L+p*H+g*ee,r[10]=m*v+y*N+p*$+g*re,r[14]=m*P+y*V+p*G+g*le,r[3]=_*E+S*C+M*D+w*ae,r[7]=_*x+S*L+M*H+w*ee,r[11]=_*v+S*N+M*$+w*re,r[15]=_*P+S*V+M*G+w*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],y=e[7],p=e[11],g=e[15],_=l*f-c*d,S=a*f-c*u,M=a*d-l*u,w=o*f-c*h,E=o*d-l*h,x=o*u-a*h;return t*(y*_-p*S+g*M)-i*(m*_-p*w+g*E)+s*(m*S-y*w+g*x)-r*(m*M-y*E+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],y=e[13],p=e[14],g=e[15],_=t*a-i*o,S=t*l-s*o,M=t*c-r*o,w=i*l-s*a,E=i*c-r*a,x=s*c-r*l,v=h*y-u*m,P=h*p-d*m,C=h*g-f*m,L=u*p-d*y,N=u*g-f*y,V=d*g-f*p,D=_*V-S*N+M*L+w*C-E*P+x*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/D;return e[0]=(a*V-l*N+c*L)*H,e[1]=(s*N-i*V-r*L)*H,e[2]=(y*x-p*E+g*w)*H,e[3]=(d*E-u*x-f*w)*H,e[4]=(l*C-o*V-c*P)*H,e[5]=(t*V-s*C+r*P)*H,e[6]=(p*M-m*x-g*S)*H,e[7]=(h*x-d*M+f*S)*H,e[8]=(o*N-a*C+c*v)*H,e[9]=(i*C-t*N-r*v)*H,e[10]=(m*E-y*M+g*_)*H,e[11]=(u*M-h*E-f*_)*H,e[12]=(a*P-o*L-l*v)*H,e[13]=(t*L-i*P+s*v)*H,e[14]=(y*S-m*w-p*_)*H,e[15]=(h*w-u*S+d*_)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,y=o*h,p=o*u,g=a*u,_=l*c,S=l*h,M=l*u,w=i.x,E=i.y,x=i.z;return s[0]=(1-(y+g))*w,s[1]=(f+M)*w,s[2]=(m-S)*w,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+g))*E,s[6]=(p+_)*E,s[7]=0,s[8]=(m+S)*x,s[9]=(p-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ro.set(s[0],s[1],s[2]).length(),a=Ro.set(s[4],s[5],s[6]).length(),l=Ro.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_s.copy(this);let c=1/o,h=1/a,u=1/l;return _s.elements[0]*=c,_s.elements[1]*=c,_s.elements[2]*=c,_s.elements[4]*=h,_s.elements[5]*=h,_s.elements[6]*=h,_s.elements[8]*=u,_s.elements[9]*=u,_s.elements[10]*=u,t.setFromRotationMatrix(_s),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=os,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===os)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Xo)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=os,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===os)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===Xo)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ro=new z,_s=new It,Jy=new z(0,0,0),Ky=new z(1,1,1),_r=new z,Cc=new z,Zi=new z,t0=new It,n0=new Lt,Mi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return t0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(t0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return n0.setFromEuler(this),this.setFromQuaternion(n0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var $o=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jy=0,i0=new z,Ao=new Lt,qs=new It,Pc=new z,Ba=new z,Qy=new z,ex=new Lt,s0=new z(1,0,0),r0=new z(0,1,0),o0=new z(0,0,1),a0={type:"added"},tx={type:"removed"},Co={type:"childadded",child:null},vd={type:"childremoved",child:null},$t=class n extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Mi,i=new Lt,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new Bt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ao.setFromAxisAngle(e,t),this.quaternion.multiply(Ao),this}rotateOnWorldAxis(e,t){return Ao.setFromAxisAngle(e,t),this.quaternion.premultiply(Ao),this}rotateX(e){return this.rotateOnAxis(s0,e)}rotateY(e){return this.rotateOnAxis(r0,e)}rotateZ(e){return this.rotateOnAxis(o0,e)}translateOnAxis(e,t){return i0.copy(e).applyQuaternion(this.quaternion),this.position.add(i0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(s0,e)}translateY(e){return this.translateOnAxis(r0,e)}translateZ(e){return this.translateOnAxis(o0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pc.copy(e):Pc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qs.lookAt(Ba,Pc,this.up):qs.lookAt(Pc,Ba,this.up),this.quaternion.setFromRotationMatrix(qs),s&&(qs.extractRotation(s.matrixWorld),Ao.setFromRotationMatrix(qs),this.quaternion.premultiply(Ao.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(a0),Co.child=e,this.dispatchEvent(Co),Co.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tx),vd.child=e,this.dispatchEvent(vd),vd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qs.multiply(e.parent.matrixWorld)),e.applyMatrix4(qs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(a0),Co.child=e,this.dispatchEvent(Co),Co.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,Qy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,ex,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$t.DEFAULT_UP=new z(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var De=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},nx={type:"move"},Jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},Ic={h:0,s:0,l:0};function Ed(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=jt.workingColorSpace){return this.r=e,this.g=t,this.b=i,jt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=jt.workingColorSpace){if(e=Rf(e,1),t=Xt(t,0,1),i=Xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ed(o,r,e+1/3),this.g=Ed(o,r,e),this.b=Ed(o,r,e-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function i(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=Tm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}copyLinearToSRGB(e){return this.r=Vo(e.r),this.g=Vo(e.g),this.b=Vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return jt.workingToColorSpace(xi.copy(this),e),Math.round(Xt(xi.r*255,0,255))*65536+Math.round(Xt(xi.g*255,0,255))*256+Math.round(Xt(xi.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jt.workingColorSpace){jt.workingToColorSpace(xi.copy(this),t);let i=xi.r,s=xi.g,r=xi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=jt.workingColorSpace){return jt.workingToColorSpace(xi.copy(this),t),e.r=xi.r,e.g=xi.g,e.b=xi.b,e}getStyle(e=Qt){jt.workingToColorSpace(xi.copy(this),e);let t=xi.r,i=xi.g,s=xi.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(Ic);let i=ja(vr.h,Ic.h,t),s=ja(vr.s,Ic.s,t),r=ja(vr.l,Ic.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new Se;Se.NAMES=Tm;var al=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Se(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ln=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vs=new z,Ys=new z,bd=new z,Zs=new z,Po=new z,Io=new z,l0=new z,Sd=new z,Td=new z,wd=new z,Rd=new yn,Ad=new yn,Cd=new yn,bs=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),vs.subVectors(e,t),s.cross(vs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){vs.subVectors(s,t),Ys.subVectors(i,t),bd.subVectors(e,t);let o=vs.dot(vs),a=vs.dot(Ys),l=vs.dot(bd),c=Ys.dot(Ys),h=Ys.dot(bd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zs)===null?!1:Zs.x>=0&&Zs.y>=0&&Zs.x+Zs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Zs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zs.x),l.addScaledVector(o,Zs.y),l.addScaledVector(a,Zs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Rd.setScalar(0),Ad.setScalar(0),Cd.setScalar(0),Rd.fromBufferAttribute(e,t),Ad.fromBufferAttribute(e,i),Cd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rd,r.x),o.addScaledVector(Ad,r.y),o.addScaledVector(Cd,r.z),o}static isFrontFacing(e,t,i,s){return vs.subVectors(i,t),Ys.subVectors(e,t),vs.cross(Ys).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vs.subVectors(this.c,this.b),Ys.subVectors(this.a,this.b),vs.cross(Ys).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Po.subVectors(s,i),Io.subVectors(r,i),Sd.subVectors(e,i);let l=Po.dot(Sd),c=Io.dot(Sd);if(l<=0&&c<=0)return t.copy(i);Td.subVectors(e,s);let h=Po.dot(Td),u=Io.dot(Td);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Po,o);wd.subVectors(e,r);let f=Po.dot(wd),m=Io.dot(wd);if(m>=0&&f<=m)return t.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Io,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return l0.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(l0,a);let g=1/(p+y+d);return o=y*g,a=d*g,t.copy(i).addScaledVector(Po,o).addScaledVector(Io,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ui=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Es.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Es.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Es.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Es):Es.fromBufferAttribute(r,o),Es.applyMatrix4(e.matrixWorld),this.expandByPoint(Es);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lc.copy(i.boundingBox)),Lc.applyMatrix4(e.matrixWorld),this.union(Lc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Es),Es.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(za),Dc.subVectors(this.max,za),Lo.subVectors(e.a,za),Do.subVectors(e.b,za),No.subVectors(e.c,za),Er.subVectors(Do,Lo),br.subVectors(No,Do),Yr.subVectors(Lo,No);let t=[0,-Er.z,Er.y,0,-br.z,br.y,0,-Yr.z,Yr.y,Er.z,0,-Er.x,br.z,0,-br.x,Yr.z,0,-Yr.x,-Er.y,Er.x,0,-br.y,br.x,0,-Yr.y,Yr.x,0];return!Pd(t,Lo,Do,No,Dc)||(t=[1,0,0,0,1,0,0,0,1],!Pd(t,Lo,Do,No,Dc))?!1:(Nc.crossVectors(Er,br),t=[Nc.x,Nc.y,Nc.z],Pd(t,Lo,Do,No,Dc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Es).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Es).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$s=[new z,new z,new z,new z,new z,new z,new z,new z],Es=new z,Lc=new ui,Lo=new z,Do=new z,No=new z,Er=new z,br=new z,Yr=new z,za=new z,Dc=new z,Nc=new z,Zr=new z;function Pd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zr.fromArray(n,r);let a=s.x*Math.abs(Zr.x)+s.y*Math.abs(Zr.y)+s.z*Math.abs(Zr.z),l=e.dot(Zr),c=t.dot(Zr),h=i.dot(Zr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $n=new z,Uc=new Fe,ix=0,hn=class extends Ds{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ix++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tf,this.updateRanges=[],this.gpuType=es,this.version=0,this._normalizationScale=e!==void 0?vu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uc.fromBufferAttribute(this,t),Uc.applyMatrix3(e),this.setXY(t,Uc.x,Uc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix3(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pf(e,this.array)}};var jr=class extends hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ll=class extends hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var mt=class extends hn{constructor(e,t,i){super(new Float32Array(e),t,i)}},sx=new ui,ka=new z,Id=new z,ji=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):sx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);let t=ka.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ka,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(Id)),this.expandByPoint(ka.copy(e.center).sub(Id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rx=0,ss=new It,Ld=new $t,Uo=new z,$i=new ui,Ga=new ui,ri=new z,Ht=class n extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Py(e)?ll:jr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Bt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ss.makeRotationFromQuaternion(e),this.applyMatrix4(ss),this}rotateX(e){return ss.makeRotationX(e),this.applyMatrix4(ss),this}rotateY(e){return ss.makeRotationY(e),this.applyMatrix4(ss),this}rotateZ(e){return ss.makeRotationZ(e),this.applyMatrix4(ss),this}translate(e,t,i){return ss.makeTranslation(e,t,i),this.applyMatrix4(ss),this}scale(e,t,i){return ss.makeScale(e,t,i),this.applyMatrix4(ss),this}lookAt(e){return Ld.lookAt(e),Ld.updateMatrix(),this.applyMatrix4(Ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Uo).negate(),this.translate(Uo.x,Uo.y,Uo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];$i.setFromBufferAttribute(r),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,$i.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,$i.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint($i.min),this.boundingBox.expandByPoint($i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if($i.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ga.setFromBufferAttribute(a),this.morphTargetsRelative?(ri.addVectors($i.min,Ga.min),$i.expandByPoint(ri),ri.addVectors($i.max,Ga.max),$i.expandByPoint(ri)):($i.expandByPoint(Ga.min),$i.expandByPoint(Ga.max))}$i.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ri.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ri));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ri.fromBufferAttribute(a,c),l&&(Uo.fromBufferAttribute(e,c),ri.add(Uo)),s=Math.max(s,i.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new z,l[P]=new z;let h=new z,u=new z,d=new z,f=new Fe,m=new Fe,y=new Fe,p=new z,g=new z;function _(P,C,L){c[P]=c[C]=c[L]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,L),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,L),u.sub(h),d.sub(h),m.sub(f),y.sub(f);let N=1/(m.x*y.y-y.x*m.y);isFinite(N)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(N),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(N),a[P].add(p),a[C].add(p),a[L].add(p),l[P].add(g),l[C].add(g),l[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,C=S.length;P<C;++P){let L=S[P],N=L.start,V=L.count;for(let D=N,H=N+V;D<H;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new z,w=new z,E=new z,x=new z;function v(P){E.fromBufferAttribute(s,P),x.copy(E);let C=a[P];M.copy(C),M.sub(E.multiplyScalar(E.dot(C))).normalize(),w.crossVectors(x,C);let N=w.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,N)}for(let P=0,C=i.count;P<C;++P)c[P]&&v(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ri.fromBufferAttribute(e,t),ri.normalize(),e.setXYZ(t,ri.x,ri.y,ri.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new hn(d,h,u)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yh=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tf,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=c0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=c0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function c0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ws()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Li=new z,cl=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?vu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Li.fromBufferAttribute(this,t),Li.applyMatrix4(e),this.setXYZ(t,Li.x,Li.y,Li.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Li.fromBufferAttribute(this,t),Li.applyNormalMatrix(e),this.setXYZ(t,Li.x,Li.y,Li.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Li.fromBufferAttribute(this,t),Li.transformDirection(e),this.setXYZ(t,Li.x,Li.y,Li.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){rl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){rl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pf(e,this.data.array)}},Dd=new z,ox=new z,ax=new Bt,Ji=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Dd.subVectors(i,t).cross(ox.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Dd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ax.getNormalMatrix(e),s=this.coplanarPoint(Dd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lx=0,as=class extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=Ei,this.side=Ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=af,this.blendDst=lf,this.blendEquation=oo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sh,this.stencilZFail=sh,this.stencilZPass=sh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xn=class extends as{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ho,Va=new z,Fo=new z,Oo=new z,Bo=new Fe,Wa=new Fe,wm=new It,Hc=new z,Xa=new z,Fc=new z,h0=new Fe,Nd=new Fe,u0=new Fe,zn=class extends $t{constructor(e=new Xn){if(super(),this.isSprite=!0,this.type="Sprite",Ho===void 0){Ho=new Ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new yh(t,5);Ho.setIndex([0,1,2,0,2,3]),Ho.setAttribute("position",new cl(i,3,0,!1)),Ho.setAttribute("uv",new cl(i,2,3,!1))}this.geometry=Ho,this.material=e,this.center=new Fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fo.setFromMatrixScale(this.matrixWorld),wm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Oo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fo.multiplyScalar(-Oo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Oc(Hc.set(-.5,-.5,0),Oo,o,Fo,s,r),Oc(Xa.set(.5,-.5,0),Oo,o,Fo,s,r),Oc(Fc.set(.5,.5,0),Oo,o,Fo,s,r),h0.set(0,0),Nd.set(1,0),u0.set(1,1);let a=e.ray.intersectTriangle(Hc,Xa,Fc,!1,Va);if(a===null&&(Oc(Xa.set(-.5,.5,0),Oo,o,Fo,s,r),Nd.set(0,1),a=e.ray.intersectTriangle(Hc,Fc,Xa,!1,Va),a===null))return;let l=e.ray.origin.distanceTo(Va);l<e.near||l>e.far||t.push({distance:l,point:Va.clone(),uv:bs.getInterpolation(Va,Hc,Xa,Fc,h0,Nd,u0,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Oc(n,e,t,i,s,r){Bo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Wa.x=r*Bo.x-s*Bo.y,Wa.y=s*Bo.x+r*Bo.y):Wa.copy(Bo),n.copy(e),n.x+=Wa.x,n.y+=Wa.y,n.applyMatrix4(wm)}var Js=new z,Ud=new z,Bc=new z,zc=new z,Qs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Js)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Js.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Js.copy(this.origin).addScaledVector(this.direction,t),Js.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ud.copy(e).add(t).multiplyScalar(.5),Bc.copy(t).sub(e).normalize(),zc.copy(this.origin).sub(Ud);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Bc),a=zc.dot(this.direction),l=-zc.dot(Bc),c=zc.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ud).addScaledVector(Bc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Js.subVectors(e.center,this.origin);let i=Js.dot(this.direction),s=Js.dot(Js)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Js)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,y=t.y-o.y,p=t.z-o.z,g=i.x-o.x,_=i.y-o.y,S=i.z-o.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(h),x,v,P,C,L,N,V,D,H,$,G,ae;if(M>=w&&M>=E?(P=l,N=u,H=m,ae=g,l>=0?(x=c,v=h,C=d,L=f,V=y,D=p,$=_,G=S):(x=h,v=c,C=f,L=d,V=p,D=y,$=S,G=_)):w>=E?(P=c,N=d,H=y,ae=_,c>=0?(x=h,v=l,C=f,L=u,V=p,D=m,$=S,G=g):(x=l,v=h,C=u,L=f,V=m,D=p,$=g,G=S)):(P=h,N=f,H=p,ae=S,h>=0?(x=l,v=c,C=u,L=d,V=m,D=y,$=g,G=_):(x=c,v=l,C=d,L=u,V=y,D=m,$=_,G=g)),P===0)return null;let ee=x/P,re=v/P,le=1/P,Ge=C-ee*N,qe=L-re*N,oe=V-ee*H,Pe=D-re*H,we=$-ee*ae,He=G-re*ae,_e=we*Pe-He*oe,Ve=Ge*He-qe*we,ft=oe*qe-Pe*Ge;if(s){if(_e<0||Ve<0||ft<0)return null}else if((_e<0||Ve<0||ft<0)&&(_e>0||Ve>0||ft>0))return null;let Be=_e+Ve+ft;if(Be===0)return null;let Ye=le*(_e*N+Ve*H+ft*ae);return(Be>0?Ye<0:Ye>0)?null:this.at(Ye/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},d0=new It,$r=new Qs,kc=new ji,f0=new z,Gc=new z,Vc=new z,Wc=new z,Hd=new z,Xc=new z,p0=new z,qc=new z,ve=class extends $t{constructor(e=new Ht,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Hd.fromBufferAttribute(u,e),o?Xc.addScaledVector(Hd,h):Xc.addScaledVector(Hd.sub(t),h))}t.add(Xc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kc.copy(i.boundingSphere),kc.applyMatrix4(r),$r.copy(e.ray).recast(e.near),!(kc.containsPoint($r.origin)===!1&&($r.intersectSphere(kc,f0)===null||$r.origin.distanceToSquared(f0)>(e.far-e.near)**2))&&(d0.copy(r).invert(),$r.copy(e.ray).applyMatrix4(d0),!(i.boundingBox!==null&&$r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,w=S;M<w;M+=3){let E=a.getX(M),x=a.getX(M+1),v=a.getX(M+2);s=Yc(this,g,e,i,c,h,u,E,x,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let _=a.getX(p),S=a.getX(p+1),M=a.getX(p+2);s=Yc(this,o,e,i,c,h,u,_,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,w=S;M<w;M+=3){let E=M,x=M+1,v=M+2;s=Yc(this,g,e,i,c,h,u,E,x,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let _=p,S=p+1,M=p+2;s=Yc(this,o,e,i,c,h,u,_,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function cx(n,e,t,i,s,r,o,a){let l;if(e.side===ei?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ir,a),l===null)return null;qc.copy(a),qc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(qc);return c<t.near||c>t.far?null:{distance:c,point:qc.clone(),object:n}}function Yc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Gc),n.getVertexPosition(l,Vc),n.getVertexPosition(c,Wc);let h=cx(n,e,t,i,Gc,Vc,Wc,p0);if(h){let u=new z;bs.getBarycoord(p0,Gc,Vc,Wc,u),s&&(h.uv=bs.getInterpolatedAttribute(s,a,l,c,u,new Fe)),r&&(h.uv1=bs.getInterpolatedAttribute(r,a,l,c,u,new Fe)),o&&(h.normal=bs.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};bs.getNormal(Gc,Vc,Wc,d.normal),h.face=d,h.barycoord=u}return h}var qa=new yn,m0=new yn,g0=new yn,hx=new yn,y0=new It,Zc=new z,Fd=new ji,x0=new It,Od=new Qs,hl=class extends ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vd,this.bindMatrix=new It,this.bindMatrixInverse=new It,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zc),this.boundingBox.expandByPoint(Zc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ji),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zc),this.boundingSphere.expandByPoint(Zc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fd.copy(this.boundingSphere),Fd.applyMatrix4(s),e.ray.intersectsSphere(Fd)!==!1&&(x0.copy(s).invert(),Od.copy(e.ray).applyMatrix4(x0),!(this.boundingBox!==null&&Od.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Od)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yn,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;m0.fromBufferAttribute(s.attributes.skinIndex,e),g0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(qa.copy(t),t.set(0,0,0,0)):(qa.set(t.x,t.y,t.z,1),t.set(0,0,0)),qa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=g0.getComponent(r);if(o!==0){let a=m0.getComponent(r);y0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(hx.copy(qa).applyMatrix4(y0),o)}}return t.isVector4&&(t.w=qa.w),t.applyMatrix4(this.bindMatrixInverse)}},Ko=class extends $t{constructor(){super(),this.isBone=!0,this.type="Bone"}},jo=class extends hi{constructor(e=null,t=1,i=1,s,r,o,a,l,c=oi,h=oi,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},M0=new It,ux=new It,ul=class n{constructor(e=[],t=[]){this.uuid=ws(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new It)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new It;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ux;M0.multiplyMatrices(a,t[r]),M0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new jo(t,e,e,ls,es);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Rt("Skeleton: No bone found with UUID:",r),o=new Ko),this.bones.push(o),this.boneInverses.push(new It().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Qr=class extends hn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zo=new It,_0=new It,$c=[],v0=new ui,dx=new It,Ya=new ve,Za=new ji,qn=class extends ve{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zo),v0.copy(e.boundingBox).applyMatrix4(zo),this.boundingBox.union(v0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zo),Za.copy(e.boundingSphere).applyMatrix4(zo),this.boundingSphere.union(Za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(i),e.ray.intersectsSphere(Za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zo),_0.multiplyMatrices(i,zo),Ya.matrixWorld=_0,Ya.raycast(e,$c);for(let o=0,a=$c.length;o<a;o++){let l=$c[o];l.instanceId=r,l.object=this,t.push(l)}$c.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jo(new Float32Array(s*this.count),s,this.count,kh,es));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jr=new ji,fx=new Fe(.5,.5),Jc=new z,Rr=class{constructor(e=new Ji,t=new Ji,i=new Ji,s=new Ji,r=new Ji,o=new Ji){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=os,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],p=r[10],g=r[11],_=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,g-m,w-_).normalize(),s[1].setComponents(c+o,f+h,g+m,w+_).normalize(),s[2].setComponents(c+a,f+u,g+y,w+S).normalize(),s[3].setComponents(c-a,f-u,g-y,w-S).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,g-p,w-M).normalize();else if(s[4].setComponents(c-l,f-d,g-p,w-M).normalize(),t===os)s[5].setComponents(c+l,f+d,g+p,w+M).normalize();else if(t===Xo)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){Jr.center.set(0,0,0);let t=fx.distanceTo(e.center);return Jr.radius=.7071067811865476+t,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Jc.x=s.normal.x>0?e.max.x:e.min.x,Jc.y=s.normal.y>0?e.max.y:e.min.y,Jc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},E0=new It,xh=class n{constructor(){this.coordinateSystem=os,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];E0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Rr),i[s].setFromProjectionMatrix(E0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Rr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Oi=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},b0=new It,Zd=new Qs,Kc=new ji,jc=new z,Qi=class extends $t{constructor(e=new Ht,t=new Oi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kc.copy(i.boundingSphere),Kc.applyMatrix4(s),Kc.radius+=r,e.ray.intersectsSphere(Kc)===!1)return;b0.copy(s).invert(),Zd.copy(e.ray).applyMatrix4(b0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,y=f;m<y;m++){let p=c.getX(m);jc.fromBufferAttribute(u,p),S0(jc,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,y=f;m<y;m++)jc.fromBufferAttribute(u,m),S0(jc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function S0(n,e,t,i,s,r,o){let a=Zd.distanceSqToPoint(n);if(a<t){let l=new z;Zd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var dl=class extends hi{constructor(e=[],t=ao,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},an=class extends hi{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var er=class extends hi{constructor(e,t,i=Ss,s,r,o,a=oi,l=oi,c,h=js,u=1){if(h!==js&&h!==ar)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fl=class extends er{constructor(e,t=Ss,i=ao,s,r,o=oi,a=oi,l,c=js){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pl=class extends hi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kt=class n extends Ht{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2));function m(y,p,g,_,S,M,w,E,x,v,P){let C=M/x,L=w/v,N=M/2,V=w/2,D=E/2,H=x+1,$=v+1,G=0,ae=0,ee=new z;for(let re=0;re<$;re++){let le=re*L-V;for(let Ge=0;Ge<H;Ge++){let qe=Ge*C-N;ee[y]=qe*_,ee[p]=le*S,ee[g]=D,c.push(ee.x,ee.y,ee.z),ee[y]=0,ee[p]=0,ee[g]=E>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(Ge/x),u.push(1-re/v),G+=1}}for(let re=0;re<v;re++)for(let le=0;le<x;le++){let Ge=d+le+H*re,qe=d+le+H*(re+1),oe=d+(le+1)+H*(re+1),Pe=d+(le+1)+H*re;l.push(Ge,qe,Pe),l.push(qe,oe,Pe),ae+=6}a.addGroup(f,ae,P),f+=ae,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Qn=class n extends Ht{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=i*2+r,y=s+1,p=new z,g=new z;for(let _=0;_<=m;_++){let S=0,M=0,w=0,E=0;if(_<=i){let P=_/i,C=P*Math.PI/2;M=-h-e*Math.cos(C),w=e*Math.sin(C),E=-e*Math.cos(C),S=P*u}else if(_<=i+r){let P=(_-i)/r;M=-h+P*t,w=e,E=0,S=u+P*d}else{let P=(_-i-r)/i,C=P*Math.PI/2;M=h+e*Math.sin(C),w=e*Math.cos(C),E=e*Math.sin(C),S=u+d+P*u}let x=Math.max(0,Math.min(1,S/f)),v=0;_===0?v=.5/s:_===m&&(v=-.5/s);for(let P=0;P<=s;P++){let C=P/s,L=C*Math.PI*2,N=Math.sin(L),V=Math.cos(L);g.x=-w*V,g.y=M,g.z=w*N,a.push(g.x,g.y,g.z),p.set(-w*V,E,w*N),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+v,x)}if(_>0){let P=(_-1)*y;for(let C=0;C<s;C++){let L=P+C,N=P+C+1,V=_*y+C,D=_*y+C+1;o.push(L,N,V),o.push(N,D,V)}}}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},tr=class n extends Ht{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,h=new Fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jt=class n extends Ht{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],p=i/2,g=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(f,2));function _(){let M=new z,w=new z,E=0,x=(t-e)/i;for(let v=0;v<=r;v++){let P=[],C=v/r,L=C*(t-e)+e;for(let N=0;N<=s;N++){let V=N/s,D=V*l+a,H=Math.sin(D),$=Math.cos(D);w.x=L*H,w.y=-C*i+p,w.z=L*$,u.push(w.x,w.y,w.z),M.set(H,x,$).normalize(),d.push(M.x,M.y,M.z),f.push(V,1-C),P.push(m++)}y.push(P)}for(let v=0;v<s;v++)for(let P=0;P<r;P++){let C=y[P][v],L=y[P+1][v],N=y[P+1][v+1],V=y[P][v+1];(e>0||P!==0)&&(h.push(C,L,V),E+=3),(t>0||P!==r-1)&&(h.push(L,N,V),E+=3)}c.addGroup(g,E,0),g+=E}function S(M){let w=m,E=new Fe,x=new z,v=0,P=M===!0?e:t,C=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*C,0),d.push(0,C,0),f.push(.5,.5),m++;let L=m;for(let N=0;N<=s;N++){let D=N/s*l+a,H=Math.cos(D),$=Math.sin(D);x.x=P*$,x.y=p*C,x.z=P*H,u.push(x.x,x.y,x.z),d.push(0,C,0),E.x=H*.5+.5,E.y=$*.5*C+.5,f.push(E.x,E.y),m++}for(let N=0;N<s;N++){let V=w+N,D=L+N;M===!0?h.push(D,D+1,V):h.push(D+1,D,V),v+=3}c.addGroup(g,v,M===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ml=class n extends Jt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mh=class n extends Ht{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new z,M=new z,w=new z;for(let E=0;E<t.length;E+=3)f(t[E+0],S),f(t[E+1],M),f(t[E+2],w),l(S,M,w,_)}function l(_,S,M,w){let E=w+1,x=[];for(let v=0;v<=E;v++){x[v]=[];let P=_.clone().lerp(M,v/E),C=S.clone().lerp(M,v/E),L=E-v;for(let N=0;N<=L;N++)N===0&&v===E?x[v][N]=P:x[v][N]=P.clone().lerp(C,N/L)}for(let v=0;v<E;v++)for(let P=0;P<2*(E-v)-1;P++){let C=Math.floor(P/2);P%2===0?(d(x[v][C+1]),d(x[v+1][C]),d(x[v][C])):(d(x[v][C+1]),d(x[v+1][C+1]),d(x[v+1][C]))}}function c(_){let S=new z;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(_),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let _=new z;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let M=p(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;o.push(M,1-w)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let S=o[_+0],M=o[_+2],w=o[_+4],E=Math.max(S,M,w),x=Math.min(S,M,w);E>.9&&x<.1&&(S<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,S){let M=_*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function m(){let _=new z,S=new z,M=new z,w=new z,E=new Fe,x=new Fe,v=new Fe;for(let P=0,C=0;P<r.length;P+=9,C+=6){_.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),E.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),v.set(o[C+4],o[C+5]),w.copy(_).add(S).add(M).divideScalar(3);let L=p(w);y(E,C+0,_,L),y(x,C+2,S,L),y(v,C+4,M,L)}}function y(_,S,M,w){w<0&&_.x===1&&(o[S]=_.x-1),M.x===0&&M.z===0&&(o[S]=w/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Fe:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],o=[],a=new z,l=new It;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qo=class extends Bi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Fe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_h=class extends Qo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function If(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var T0=new z,w0=new z,Bd=new If,zd=new If,kd=new If,Dn=class extends Bi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(w0.subVectors(s[0],s[1]).add(s[0]),c=w0);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(T0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=T0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),Bd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,y,p),zd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,y,p),kd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,y,p)}else this.curveType==="catmullrom"&&(Bd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),zd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),kd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Bd.calc(l),zd.calc(l),kd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function R0(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function px(n,e){let t=1-n;return t*t*e}function mx(n,e){return 2*(1-n)*n*e}function gx(n,e){return n*n*e}function Qa(n,e,t,i){return px(n,e)+mx(n,t)+gx(n,i)}function yx(n,e){let t=1-n;return t*t*t*e}function xx(n,e){let t=1-n;return 3*t*t*n*e}function Mx(n,e){return 3*(1-n)*n*n*e}function _x(n,e){return n*n*n*e}function el(n,e,t,i,s){return yx(n,e)+xx(n,t)+Mx(n,i)+_x(n,s)}var gl=class extends Bi{constructor(e=new Fe,t=new Fe,i=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Fe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(el(e,s.x,r.x,o.x,a.x),el(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vh=class extends Bi{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(el(e,s.x,r.x,o.x,a.x),el(e,s.y,r.y,o.y,a.y),el(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends Bi{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Bi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends Bi{constructor(e=new Fe,t=new Fe,i=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Fe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Qa(e,s.x,r.x,o.x),Qa(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nr=class extends Bi{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Qa(e,s.x,r.x,o.x),Qa(e,s.y,r.y,o.y),Qa(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends Bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(R0(a,l.x,c.x,h.x,u.x),R0(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},Eh=Object.freeze({__proto__:null,ArcCurve:_h,CatmullRomCurve3:Dn,CubicBezierCurve:gl,CubicBezierCurve3:vh,EllipseCurve:Qo,LineCurve:yl,LineCurve3:eo,QuadraticBezierCurve:xl,QuadraticBezierCurve3:nr,SplineCurve:Ml}),ea=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Eh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_l=class extends ea{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new yl(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new xl(this.currentPoint.clone(),new Fe(e,t),new Fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new gl(this.currentPoint.clone(),new Fe(e,t),new Fe(i,s),new Fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ml(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Qo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},di=class extends _l{constructor(e){super(e),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new _l().fromJSON(s))}return this}};function vx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Rm(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=wx(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=n[d],m=n[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return vl(r,o,t,a,l,c,0),o}function Rm(n,e,t,i,s){let r;if(s===Fx(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=A0(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=A0(o/i|0,n[o],n[o+1],r);return r&&ta(r,r.next)&&(bl(r),r=r.next),r}function to(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ta(t,t.next)||On(t.prev,t,t.next)===0)){if(bl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function vl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Ix(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?bx(n,i,s,r):Ex(n)){e.push(l.i,n.i,c.i),bl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Sx(to(n),e),vl(n,e,t,i,s,r,2)):o===2&&Tx(n,e,t,i,s,r):vl(to(n),e,t,i,s,r,1);break}}}function Ex(n){let e=n.prev,t=n,i=n.next;if(On(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&$a(s,a,r,l,o,c,m.x,m.y)&&On(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function bx(n,e,t,i){let s=n.prev,r=n,o=n.next;if(On(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),y=Math.max(a,l,c),p=Math.max(h,u,d),g=$d(f,m,e,t,i),_=$d(y,p,e,t,i),S=n.prevZ,M=n.nextZ;for(;S&&S.z>=g&&M&&M.z<=_;){if(S.x>=f&&S.x<=y&&S.y>=m&&S.y<=p&&S!==s&&S!==o&&$a(a,h,l,u,c,d,S.x,S.y)&&On(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=y&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&$a(a,h,l,u,c,d,M.x,M.y)&&On(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=y&&S.y>=m&&S.y<=p&&S!==s&&S!==o&&$a(a,h,l,u,c,d,S.x,S.y)&&On(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=y&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&$a(a,h,l,u,c,d,M.x,M.y)&&On(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Sx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ta(i,s)&&Cm(i,t,t.next,s)&&El(i,s)&&El(s,i)&&(e.push(i.i,t.i,s.i),bl(t),bl(t.next),t=n=s),t=t.next}while(t!==n);return to(t)}function Tx(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nx(o,a)){let l=Pm(o,a);o=to(o,o.next),l=to(l,l.next),vl(o,e,t,i,s,r,0),vl(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function wx(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Rm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Dx(c))}s.sort(Rx);for(let r=0;r<s.length;r++)t=Ax(s[r],t);return t}function Rx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Ax(n,e){let t=Cx(n,e);if(!t)return e;let i=Pm(t,n);return to(i,i.next),to(t,t.next)}function Cx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(ta(n,t))return t;do{if(ta(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Am(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);El(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Px(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Px(n,e){return On(n.prev,n,e.prev)<0&&On(e.next,n,n.next)<0}function Ix(n,e,t,i){let s=n;do s.z===0&&(s.z=$d(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Lx(s)}function Lx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function $d(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Dx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Am(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function $a(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Am(n,e,t,i,s,r,o,a)}function Nx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ux(n,e)&&(El(n,e)&&El(e,n)&&Hx(n,e)&&(On(n.prev,n,e.prev)||On(n,e.prev,e))||ta(n,e)&&On(n.prev,n,n.next)>0&&On(e.prev,e,e.next)>0)}function On(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ta(n,e){return n.x===e.x&&n.y===e.y}function Cm(n,e,t,i){let s=eh(On(n,e,t)),r=eh(On(n,e,i)),o=eh(On(t,i,n)),a=eh(On(t,i,e));return!!(s!==r&&o!==a||s===0&&Qc(n,t,e)||r===0&&Qc(n,i,e)||o===0&&Qc(t,n,i)||a===0&&Qc(t,e,i))}function Qc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function eh(n){return n>0?1:n<0?-1:0}function Ux(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Cm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function El(n,e){return On(n.prev,n,n.next)<0?On(n,e,n.next)>=0&&On(n,n.prev,e)>=0:On(n,e,n.prev)<0||On(n,n.next,e)<0}function Hx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Pm(n,e){let t=Jd(n.i,n.x,n.y),i=Jd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function A0(n,e,t,i){let s=Jd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function bl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fx(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Kd=class{static triangulate(e,t,i=2){return vx(e,t,i)}},Ls=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];C0(e),P0(i,e);let o=e.length;t.forEach(C0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,P0(i,t[l]);let a=Kd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function C0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function P0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ns=class n extends Ht{constructor(e=new di([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Ox,S,M=!1,w,E,x,v;if(g){S=g.getSpacedPoints(h),M=!0,d=!1;let ue=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ue),E=new z,x=new z,v=new z}d||(p=0,f=0,m=0,y=0);let P=a.extractPoints(c),C=P.shape,L=P.holes;if(!Ls.isClockWise(C)){C=C.reverse();for(let ue=0,Ce=L.length;ue<Ce;ue++){let Ee=L[ue];Ls.isClockWise(Ee)&&(L[ue]=Ee.reverse())}}function V(ue){let Ee=10000000000000001e-36,Ze=ue[0];for(let me=1;me<=ue.length;me++){let be=me%ue.length,Le=ue[be],st=Le.x-Ze.x,nt=Le.y-Ze.y,$e=st*st+nt*nt,O=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(Ze.x),Math.abs(Ze.y)),yt=Ee*O*O;if($e<=yt){ue.splice(be,1),me--;continue}Ze=Le}}V(C),L.forEach(V);let D=L.length,H=C;for(let ue=0;ue<D;ue++){let Ce=L[ue];C=C.concat(Ce)}function $(ue,Ce,Ee){return Ce||Ut("ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(Ce,Ee)}let G=C.length;function ae(ue,Ce,Ee){let Ze,me,be,Le=ue.x-Ce.x,st=ue.y-Ce.y,nt=Ee.x-ue.x,$e=Ee.y-ue.y,O=Le*Le+st*st,yt=Le*$e-st*nt;if(Math.abs(yt)>Number.EPSILON){let ht=Math.sqrt(O),rt=Math.sqrt(nt*nt+$e*$e),Oe=Ce.x-st/ht,J=Ce.y+Le/ht,K=Ee.x-$e/rt,ie=Ee.y+nt/rt,R=((K-Oe)*$e-(ie-J)*nt)/(Le*$e-st*nt);Ze=Oe+Le*R-ue.x,me=J+st*R-ue.y;let b=Ze*Ze+me*me;if(b<=2)return new Fe(Ze,me);be=Math.sqrt(b/2)}else{let ht=!1;Le>Number.EPSILON?nt>Number.EPSILON&&(ht=!0):Le<-Number.EPSILON?nt<-Number.EPSILON&&(ht=!0):Math.sign(st)===Math.sign($e)&&(ht=!0),ht?(Ze=-st,me=Le,be=Math.sqrt(O)):(Ze=Le,me=st,be=Math.sqrt(O/2))}return new Fe(Ze/be,me/be)}let ee=[];for(let ue=0,Ce=H.length,Ee=Ce-1,Ze=ue+1;ue<Ce;ue++,Ee++,Ze++)Ee===Ce&&(Ee=0),Ze===Ce&&(Ze=0),ee[ue]=ae(H[ue],H[Ee],H[Ze]);let re=[],le,Ge=ee.concat();for(let ue=0,Ce=D;ue<Ce;ue++){let Ee=L[ue];le=[];for(let Ze=0,me=Ee.length,be=me-1,Le=Ze+1;Ze<me;Ze++,be++,Le++)be===me&&(be=0),Le===me&&(Le=0),le[Ze]=ae(Ee[Ze],Ee[be],Ee[Le]);re.push(le),Ge=Ge.concat(le)}let qe;if(p===0)qe=Ls.triangulateShape(H,L);else{let ue=[],Ce=[];for(let Ee=0;Ee<p;Ee++){let Ze=Ee/p,me=f*Math.cos(Ze*Math.PI/2),be=m*Math.sin(Ze*Math.PI/2)+y;for(let Le=0,st=H.length;Le<st;Le++){let nt=$(H[Le],ee[Le],be);Ve(nt.x,nt.y,-me),Ze===0&&ue.push(nt)}for(let Le=0,st=D;Le<st;Le++){let nt=L[Le];le=re[Le];let $e=[];for(let O=0,yt=nt.length;O<yt;O++){let ht=$(nt[O],le[O],be);Ve(ht.x,ht.y,-me),Ze===0&&$e.push(ht)}Ze===0&&Ce.push($e)}}qe=Ls.triangulateShape(ue,Ce)}let oe=qe.length,Pe=m+y;for(let ue=0;ue<G;ue++){let Ce=d?$(C[ue],Ge[ue],Pe):C[ue];M?(x.copy(w.normals[0]).multiplyScalar(Ce.x),E.copy(w.binormals[0]).multiplyScalar(Ce.y),v.copy(S[0]).add(x).add(E),Ve(v.x,v.y,v.z)):Ve(Ce.x,Ce.y,0)}for(let ue=1;ue<=h;ue++)for(let Ce=0;Ce<G;Ce++){let Ee=d?$(C[Ce],Ge[Ce],Pe):C[Ce];M?(x.copy(w.normals[ue]).multiplyScalar(Ee.x),E.copy(w.binormals[ue]).multiplyScalar(Ee.y),v.copy(S[ue]).add(x).add(E),Ve(v.x,v.y,v.z)):Ve(Ee.x,Ee.y,u/h*ue)}for(let ue=p-1;ue>=0;ue--){let Ce=ue/p,Ee=f*Math.cos(Ce*Math.PI/2),Ze=m*Math.sin(Ce*Math.PI/2)+y;for(let me=0,be=H.length;me<be;me++){let Le=$(H[me],ee[me],Ze);Ve(Le.x,Le.y,u+Ee)}for(let me=0,be=L.length;me<be;me++){let Le=L[me];le=re[me];for(let st=0,nt=Le.length;st<nt;st++){let $e=$(Le[st],le[st],Ze);M?Ve($e.x,$e.y+S[h-1].y,S[h-1].x+Ee):Ve($e.x,$e.y,u+Ee)}}}we(),He();function we(){let ue=s.length/3;if(d){let Ce=0,Ee=G*Ce;for(let Ze=0;Ze<oe;Ze++){let me=qe[Ze];ft(me[2]+Ee,me[1]+Ee,me[0]+Ee)}Ce=h+p*2,Ee=G*Ce;for(let Ze=0;Ze<oe;Ze++){let me=qe[Ze];ft(me[0]+Ee,me[1]+Ee,me[2]+Ee)}}else{for(let Ce=0;Ce<oe;Ce++){let Ee=qe[Ce];ft(Ee[2],Ee[1],Ee[0])}for(let Ce=0;Ce<oe;Ce++){let Ee=qe[Ce];ft(Ee[0]+G*h,Ee[1]+G*h,Ee[2]+G*h)}}i.addGroup(ue,s.length/3-ue,0)}function He(){let ue=s.length/3,Ce=0;_e(H,Ce),Ce+=H.length;for(let Ee=0,Ze=L.length;Ee<Ze;Ee++){let me=L[Ee];_e(me,Ce),Ce+=me.length}i.addGroup(ue,s.length/3-ue,1)}function _e(ue,Ce){let Ee=ue.length;for(;--Ee>=0;){let Ze=Ee,me=Ee-1;me<0&&(me=ue.length-1);for(let be=0,Le=h+p*2;be<Le;be++){let st=G*be,nt=G*(be+1),$e=Ce+Ze+st,O=Ce+me+st,yt=Ce+me+nt,ht=Ce+Ze+nt;Be($e,O,yt,ht)}}}function Ve(ue,Ce,Ee){l.push(ue),l.push(Ce),l.push(Ee)}function ft(ue,Ce,Ee){Ye(ue),Ye(Ce),Ye(Ee);let Ze=s.length/3,me=_.generateTopUV(i,s,Ze-3,Ze-2,Ze-1);je(me[0]),je(me[1]),je(me[2])}function Be(ue,Ce,Ee,Ze){Ye(ue),Ye(Ce),Ye(Ze),Ye(Ce),Ye(Ee),Ye(Ze);let me=s.length/3,be=_.generateSideWallUV(i,s,me-6,me-3,me-2,me-1);je(be[0]),je(be[1]),je(be[3]),je(be[1]),je(be[2]),je(be[3])}function Ye(ue){s.push(l[ue*3+0]),s.push(l[ue*3+1]),s.push(l[ue*3+2])}function je(ue){r.push(ue.x),r.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Bx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Eh[s.type]().fromJSON(s)),new n(i,e.options)}},Ox={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Fe(r,o),new Fe(a,l),new Fe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],y=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Fe(o,1-l),new Fe(c,1-u),new Fe(d,1-m),new Fe(y,1-g)]:[new Fe(a,1-l),new Fe(h,1-u),new Fe(f,1-m),new Fe(p,1-g)]}};function Bx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var na=class n extends Mh{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},zi=class n extends Ht{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Xt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new z,d=new Fe,f=new z,m=new z,y=new z,p=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-p,f.z=g*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(m)}for(let _=0;_<=t;_++){let S=i+_*h*s,M=Math.sin(S),w=Math.cos(S);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*M,u.y=e[E].y,u.z=e[E].x*w,o.push(u.x,u.y,u.z),d.x=_/t,d.y=E/(e.length-1),a.push(d.x,d.y);let x=l[3*E+0]*M,v=l[3*E+1],P=l[3*E+0]*w;c.push(x,v,P)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){let M=S+_*e.length,w=M,E=M+e.length,x=M+e.length+1,v=M+1;r.push(w,E,v),r.push(x,v,E)}this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var xn=class n extends Ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],y=[],p=[];for(let g=0;g<h;g++){let _=g*d-o;for(let S=0;S<c;S++){let M=S*u-r;m.push(M,-_,0),y.push(0,0,1),p.push(S/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let S=_+c*g,M=_+c*(g+1),w=_+1+c*(g+1),E=_+1+c*g;f.push(S,M,E),f.push(M,w,E)}this.setIndex(f),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ir=class n extends Ht{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new z,m=new Fe;for(let y=0;y<=s;y++){for(let p=0;p<=i;p++){let g=r+p/i*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<s;y++){let p=y*(i+1);for(let g=0;g<i;g++){let _=g+p,S=_,M=_+i+1,w=_+i+2,E=_+1;a.push(S,M,E),a.push(M,w,E)}}this.setIndex(a),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ki=class n extends Ht{constructor(e=new di([new Fe(0,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(r,3)),this.setAttribute("uv",new mt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;Ls.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let _=m[p];Ls.isClockWise(_)===!0&&(m[p]=_.reverse())}let y=Ls.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let _=m[p];f=f.concat(_)}for(let p=0,g=f.length;p<g;p++){let _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,g=y.length;p<g;p++){let _=y[p],S=_[0]+u,M=_[1]+u,w=_[2]+u;i.push(S,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return zx(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function zx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var ln=class n extends Ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,d=new z,f=[],m=[],y=[],p=[];for(let g=0;g<=i;g++){let _=[],S=g/i,M=o+S*a,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w),x=0;g===0&&o===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let P=v/t,C=s+P*r;u.x=-E*Math.cos(C),u.y=w,u.z=E*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(P+x,1-S),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let S=h[g][_+1],M=h[g][_],w=h[g+1][_],E=h[g+1][_+1];(g!==0||o>0)&&f.push(S,M,E),(g!==i-1||l<Math.PI)&&f.push(M,w,E)}this.setIndex(f),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kn=class n extends Ht{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new z,f=new z,m=new z;for(let y=0;y<=i;y++){let p=o+y/i*a;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let p=1;p<=s;p++){let g=(s+1)*y+p-1,_=(s+1)*(y-1)+p-1,S=(s+1)*(y-1)+p,M=(s+1)*y+p;l.push(g,_,M),l.push(_,S,M)}this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var _i=class n extends Ht{constructor(e=new nr(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new Fe,h=new z,u=[],d=[],f=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(f,2));function y(){for(let S=0;S<t;S++)p(S);p(r===!1?t:0),_(),g()}function p(S){h=e.getPointAt(S/t,h);let M=o.normals[S],w=o.binormals[S];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,v=Math.sin(x),P=-Math.cos(x);l.x=P*M.x+v*w.x,l.y=P*M.y+v*w.y,l.z=P*M.z+v*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){let w=(s+1)*(S-1)+(M-1),E=(s+1)*S+(M-1),x=(s+1)*S+M,v=(s+1)*(S-1)+M;m.push(w,E,v),m.push(E,x,v)}}function _(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)c.x=S/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Eh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var no=class extends as{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Se(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function co(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(I0(s))s.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(I0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function bi(n){let e={};for(let t=0;t<n.length;t++){let i=co(n[t]);for(let s in i)e[s]=i[s]}return e}function I0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function kx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Lf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:jt.workingColorSpace}var Eu={clone:co,merge:bi},Gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gx,this.fragmentShader=Vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=kx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Se().setHex(s.value);break;case"v2":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new yn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new It().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bh=class extends vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gt=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},At=class extends Gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Sl=class extends as{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Nh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sh=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Th=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ja(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Wx(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function L0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function Xx(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Ar=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wh=class extends Ar{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xd,endingEnd:Xd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qd:r=e,a=2*t-i;break;case Yd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qd:o=e,l=2*i-t;break;case Yd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),y=m*m,p=y*m,g=-d*p+2*d*y-d*m,_=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*m+1,S=(-1-f)*p+(1.5+f)*y+.5*m,M=f*p-f*y;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+_*o[c+w]+S*o[l+w]+M*o[u+w];return r}},Rh=class extends Ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ah=class extends Ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ch=class extends Ar{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),y=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let y=o[c+m],p=o[l+m],g=f*d+m*2,_=u[g],S=u[g+1],M=e*d+m*2,w=h[M],E=h[M+1],x=Yx(i,t,_,w,s);r[m]=Im(x,y,S,E,p)}return r}};function Im(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function qx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Yx(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Im(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=qx(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Gi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ja(e.settings)&&(i.settings={inTangents:Tr(e.settings.inTangents,Array),outTangents:Tr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ch(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tl:t=this.InterpolantFactoryMethodDiscrete;break;case fh:t=this.InterpolantFactoryMethodLinear;break;case ih:t=this.InterpolantFactoryMethodSmooth;break;case Wd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Rt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tl;case this.InterpolantFactoryMethodLinear:return fh;case this.InterpolantFactoryMethodSmooth:return ih;case this.InterpolantFactoryMethodBezier:return Wd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ja(this.settings)&&(D0(this.settings.inTangents,e),D0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ja(this.settings)&&(N0(this.settings.inTangents,e),N0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ut("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Iy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ih,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let y=t[u+m];if(y!==t[d+m]||y!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function D0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function N0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Gi.prototype.ValueTypeName="";Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=fh;var sr=class extends Gi{constructor(e,t,i){super(e,t,i)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=tl;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}};Tl.prototype.ValueTypeName="color";var ia=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}};ia.prototype.ValueTypeName="number";var Ph=class extends Ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Lt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Cr=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ph(this.times,this.values,this.getValueSize(),e)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends Gi{constructor(e,t,i){super(e,t,i)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=tl;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}};Pr.prototype.ValueTypeName="vector";var wl=class{constructor(e="",t=-1,i=[],s=dm){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=ws(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push($x(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Gi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Wx(l);l=L0(l,1,h),c=L0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ia(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Zx(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ia;case"vector":case"vector2":case"vector3":case"vector4":return Pr;case"color":return Tl;case"quaternion":return Cr;case"bool":case"boolean":return sr;case"string":return rr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function $x(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Zx(n.type);if(n.times===void 0){let i=[],s=[];Xx(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Ja(n.settings)&&(t.settings={inTangents:Tr(n.settings.inTangents,Float32Array),outTangents:Tr(n.settings.outTangents,Float32Array)}),t}var Ih=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lm=new Ih,Lh=class{constructor(e){this.manager=e!==void 0?e:Lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var sa=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gn=class extends sa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gd=new It,U0=new z,H0=new z,Rl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Wi,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;U0.setFromMatrixPosition(e.matrixWorld),t.position.copy(U0),H0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(H0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Gd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Gd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Xo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},th=new z,nh=new Lt,Is=new z,Al=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=os,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(th,nh,Is),Is.x===1&&Is.y===1&&Is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(th,nh,Is.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(th,nh,Is),Is.x===1&&Is.y===1&&Is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(th,nh,Is.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sr=new z,F0=new Fe,O0=new Fe,Zt=class extends Al{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yo*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,F0,O0),t.subVectors(O0,F0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ka*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var jd=class extends Rl{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},Vi=class extends sa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new jd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Cl=class extends Al{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qd=class extends Rl{constructor(){super(new Cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dn=class extends sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Qd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Pl=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ko=-90,Go=1,ra=class extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(ko,Go,e,t);s.layers=this.layers,this.add(s);let r=new Zt(ko,Go,e,t);r.layers=this.layers,this.add(r);let o=new Zt(ko,Go,e,t);o.layers=this.layers,this.add(o);let a=new Zt(ko,Go,e,t);a.layers=this.layers,this.add(a);let l=new Zt(ko,Go,e,t);l.layers=this.layers,this.add(l);let c=new Zt(ko,Go,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===os)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Dh=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Df="\\[\\]\\.:\\/",Jx=new RegExp("["+Df+"]","g"),Nf="[^"+Df+"]",Kx="[^"+Df.replace("\\.","")+"]",jx=/((?:WC+[\/:])*)/.source.replace("WC",Nf),Qx=/(WCOD+)?/.source.replace("WCOD",Kx),e1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nf),t1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nf),n1=new RegExp("^"+jx+Qx+e1+t1+"$"),i1=["material","materials","bones","map"],ef=class{constructor(e,t,i){let s=i||Cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Cn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jx,"")}static parseTrackName(e){let t=n1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);i1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cn.Composite=ef;Cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Cn.prototype.GetterByBindingType=[Cn.prototype._getValue_direct,Cn.prototype._getValue_array,Cn.prototype._getValue_arrayElement,Cn.prototype._getValue_toArray];Cn.prototype.SetterByBindingTypeAndVersioning=[[Cn.prototype._setValue_direct,Cn.prototype._setValue_direct_setNeedsUpdate,Cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_array,Cn.prototype._setValue_array_setNeedsUpdate,Cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_arrayElement,Cn.prototype._setValue_arrayElement_setNeedsUpdate,Cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_fromArray,Cn.prototype._setValue_fromArray_setNeedsUpdate,Cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qS=new Float32Array(1);var B0=new It,io=class{constructor(e,t,i=0,s=1/0){this.ray=new Qs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new $o,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ut("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return B0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(B0),this}intersectObject(e,t=!0,i=[]){return tf(e,this,i,t),i.sort(z0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)tf(e[s],this,i,t);return i.sort(z0),i}};function z0(n,e){return n.distance-e.distance}function tf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)tf(r[o],e,t,!0)}}var nf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Uf(n,e,t,i){let s=s1(i);switch(t){case _f:return n*e;case kh:return n*e/s.components*s.byteLength;case Gh:return n*e/s.components*s.byteLength;case Lr:return n*e*2/s.components*s.byteLength;case Vh:return n*e*2/s.components*s.byteLength;case vf:return n*e*3/s.components*s.byteLength;case ls:return n*e*4/s.components*s.byteLength;case Wh:return n*e*4/s.components*s.byteLength;case Dl:case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qh:case Zh:return Math.max(n,16)*Math.max(e,8)/4;case Xh:case Yh:return Math.max(n,8)*Math.max(e,8)/2;case $h:case Jh:case jh:case Qh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kh:case Fl:case eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case iu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case su:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ru:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ou:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case au:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case lu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case du:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mu:case gu:case yu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xu:case Mu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ol:case _u:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s1(n){switch(n){case Wi:case gf:return{byteLength:1,components:1};case la:case yf:case Ts:return{byteLength:2,components:1};case Bh:case zh:return{byteLength:2,components:4};case Ss:case Oh:case es:return{byteLength:4,components:1};case xf:case Mf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function eg(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function o1(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],y=u[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let y=u[f];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var a1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l1=`#ifdef USE_ALPHAHASH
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
#endif`,c1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f1=`#ifdef USE_AOMAP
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
#endif`,p1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m1=`#ifdef USE_BATCHING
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
#endif`,g1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_1=`#ifdef USE_IRIDESCENCE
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
#endif`,v1=`#ifdef USE_BUMPMAP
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
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P1=`#define PI 3.141592653589793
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
} // validated`,I1=`vec3 transformedNormal = objectNormal;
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
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H1="gl_FragColor = linearToOutputTexel( gl_FragColor );",F1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y1=`#ifdef USE_GRADIENTMAP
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
}`,Z1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iM=`PhysicalMaterial material;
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
#endif`,sM=`uniform sampler2D dfgLUT;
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
}`,rM=`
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
#endif`,oM=`#if defined( RE_IndirectDiffuse )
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
#endif`,aM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gM=`#if defined( USE_POINTS_UV )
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
#endif`,yM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,MM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_M=`#if defined( USE_MORPHCOLORS )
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
#endif`,vM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EM=`#ifdef USE_MORPHTARGETS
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
#endif`,bM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,TM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,CM=`#ifdef USE_NORMALMAP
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
#endif`,PM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,LM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,DM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,NM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,UM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,HM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,FM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,OM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,BM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,GM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,XM=`float getShadowMask() {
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
}`,qM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,YM=`#ifdef USE_SKINNING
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
#endif`,ZM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$M=`#ifdef USE_SKINNING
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
#endif`,JM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,KM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,QM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform float backgroundBlurriness;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,p_=`#define DISTANCE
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
}`,m_=`#define DISTANCE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`uniform float scale;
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
}`,M_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,v_=`uniform vec3 diffuse;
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
}`,E_=`#define LAMBERT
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
}`,b_=`#define LAMBERT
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
}`,S_=`#define MATCAP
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
}`,T_=`#define MATCAP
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
}`,w_=`#define NORMAL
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
}`,R_=`#define NORMAL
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
}`,A_=`#define PHONG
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
}`,C_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,I_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,D_=`#define TOON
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
}`,N_=`uniform float size;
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
}`,U_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,F_=`uniform vec3 color;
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
}`,O_=`uniform float rotation;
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
}`,B_=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:a1,alphahash_pars_fragment:l1,alphamap_fragment:c1,alphamap_pars_fragment:h1,alphatest_fragment:u1,alphatest_pars_fragment:d1,aomap_fragment:f1,aomap_pars_fragment:p1,batching_pars_vertex:m1,batching_vertex:g1,begin_vertex:y1,beginnormal_vertex:x1,bsdfs:M1,iridescence_fragment:_1,bumpmap_pars_fragment:v1,clipping_planes_fragment:E1,clipping_planes_pars_fragment:b1,clipping_planes_pars_vertex:S1,clipping_planes_vertex:T1,color_fragment:w1,color_pars_fragment:R1,color_pars_vertex:A1,color_vertex:C1,common:P1,defaultnormal_vertex:I1,displacementmap_pars_vertex:L1,displacementmap_vertex:D1,emissivemap_fragment:N1,emissivemap_pars_fragment:U1,colorspace_fragment:H1,colorspace_pars_fragment:F1,envmap_fragment:O1,envmap_common_pars_fragment:B1,envmap_pars_fragment:z1,envmap_pars_vertex:k1,envmap_physical_pars_fragment:j1,envmap_vertex:G1,fog_vertex:V1,fog_pars_vertex:W1,fog_fragment:X1,fog_pars_fragment:q1,gradientmap_pars_fragment:Y1,lightmap_pars_fragment:Z1,lights_lambert_fragment:$1,lights_lambert_pars_fragment:J1,lights_pars_begin:K1,lights_toon_fragment:Q1,lights_toon_pars_fragment:eM,lights_phong_fragment:tM,lights_phong_pars_fragment:nM,lights_physical_fragment:iM,lights_physical_pars_fragment:sM,lights_fragment_begin:rM,lights_fragment_maps:oM,lights_fragment_end:aM,lightprobes_pars_fragment:lM,logdepthbuf_fragment:cM,logdepthbuf_pars_fragment:hM,logdepthbuf_pars_vertex:uM,logdepthbuf_vertex:dM,map_fragment:fM,map_pars_fragment:pM,map_particle_fragment:mM,map_particle_pars_fragment:gM,metalnessmap_fragment:yM,metalnessmap_pars_fragment:xM,morphinstance_vertex:MM,morphcolor_vertex:_M,morphnormal_vertex:vM,morphtarget_pars_vertex:EM,morphtarget_vertex:bM,normal_fragment_begin:SM,normal_fragment_maps:TM,normal_pars_fragment:wM,normal_pars_vertex:RM,normal_vertex:AM,normalmap_pars_fragment:CM,clearcoat_normal_fragment_begin:PM,clearcoat_normal_fragment_maps:IM,clearcoat_pars_fragment:LM,iridescence_pars_fragment:DM,opaque_fragment:NM,packing:UM,premultiplied_alpha_fragment:HM,project_vertex:FM,dithering_fragment:OM,dithering_pars_fragment:BM,roughnessmap_fragment:zM,roughnessmap_pars_fragment:kM,shadowmap_pars_fragment:GM,shadowmap_pars_vertex:VM,shadowmap_vertex:WM,shadowmask_pars_fragment:XM,skinbase_vertex:qM,skinning_pars_vertex:YM,skinning_vertex:ZM,skinnormal_vertex:$M,specularmap_fragment:JM,specularmap_pars_fragment:KM,tonemapping_fragment:jM,tonemapping_pars_fragment:QM,transmission_fragment:e_,transmission_pars_fragment:t_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:r_,background_vert:o_,background_frag:a_,backgroundCube_vert:l_,backgroundCube_frag:c_,cube_vert:h_,cube_frag:u_,depth_vert:d_,depth_frag:f_,distance_vert:p_,distance_frag:m_,equirect_vert:g_,equirect_frag:y_,linedashed_vert:x_,linedashed_frag:M_,meshbasic_vert:__,meshbasic_frag:v_,meshlambert_vert:E_,meshlambert_frag:b_,meshmatcap_vert:S_,meshmatcap_frag:T_,meshnormal_vert:w_,meshnormal_frag:R_,meshphong_vert:A_,meshphong_frag:C_,meshphysical_vert:P_,meshphysical_frag:I_,meshtoon_vert:L_,meshtoon_frag:D_,points_vert:N_,points_frag:U_,shadow_vert:H_,shadow_frag:F_,sprite_vert:O_,sprite_frag:B_},ct={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Fs={basic:{uniforms:bi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:bi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:bi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:bi([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:bi([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Se(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:bi([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:bi([ct.points,ct.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:bi([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:bi([ct.common,ct.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:bi([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:bi([ct.sprite,ct.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:bi([ct.common,ct.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:bi([ct.lights,ct.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Fs.physical={uniforms:bi([Fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var bu={r:0,b:0,g:0},z_=new It,tg=new Bt;tg.set(-1,0,0,0,1,0,0,0,1);function k_(n,e,t,i,s,r){let o=new Se(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let M=_.backgroundBlurriness>0;S=e.get(S,M)}return S}function m(_){let S=!1,M=f(_);M===null?p(o,a):M&&M.isColor&&(p(M,1),S=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,S){let M=f(S);M&&M.isCubeTexture?(c===void 0&&(c=new ve(new Kt(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:co(Fs.backgroundCube.uniforms),vertexShader:Fs.backgroundCube.vertexShader,fragmentShader:Fs.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tg),c.material.toneMapped=jt.getTransfer(M.colorSpace)!==un,(h!==M||u!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ve(new xn(2,2),new vi({name:"BackgroundMaterial",uniforms:co(Fs.background.uniforms),vertexShader:Fs.background.vertexShader,fragmentShader:Fs.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=jt.getTransfer(M.colorSpace)!==un,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,S){_.getRGB(bu,Lf(n)),t.buffers.color.setClear(bu.r,bu.g,bu.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),a=S,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:m,addToRenderList:y,dispose:g}}function G_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(L,N,V,D,H){let $=!1,G=u(L,D,V,N);r!==G&&(r=G,c(r.object)),$=f(L,D,V,H),$&&m(L,D,V,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(L,N,V,D),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,N,V,D){let H=D.wireframe===!0,$=i[N.id];$===void 0&&($={},i[N.id]=$);let G=L.isInstancedMesh===!0?L.id:0,ae=$[G];ae===void 0&&(ae={},$[G]=ae);let ee=ae[V.id];ee===void 0&&(ee={},ae[V.id]=ee);let re=ee[H];return re===void 0&&(re=d(l()),ee[H]=re),re}function d(L){let N=[],V=[],D=[];for(let H=0;H<t;H++)N[H]=0,V[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:D,object:L,attributes:{},index:null}}function f(L,N,V,D){let H=r.attributes,$=N.attributes,G=0,ae=V.getAttributes();for(let ee in ae)if(ae[ee].location>=0){let le=H[ee],Ge=$[ee];if(Ge===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(Ge=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(Ge=L.instanceColor)),le===void 0||le.attribute!==Ge||Ge&&le.data!==Ge.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function m(L,N,V,D){let H={},$=N.attributes,G=0,ae=V.getAttributes();for(let ee in ae)if(ae[ee].location>=0){let le=$[ee];le===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(le=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(le=L.instanceColor));let Ge={};Ge.attribute=le,le&&le.data&&(Ge.data=le.data),H[ee]=Ge,G++}r.attributes=H,r.attributesNum=G,r.index=D}function y(){let L=r.newAttributes;for(let N=0,V=L.length;N<V;N++)L[N]=0}function p(L){g(L,0)}function g(L,N){let V=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;V[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),H[L]!==N&&(n.vertexAttribDivisor(L,N),H[L]=N)}function _(){let L=r.newAttributes,N=r.enabledAttributes;for(let V=0,D=N.length;V<D;V++)N[V]!==L[V]&&(n.disableVertexAttribArray(V),N[V]=0)}function S(L,N,V,D,H,$,G){G===!0?n.vertexAttribIPointer(L,N,V,H,$):n.vertexAttribPointer(L,N,V,D,H,$)}function M(L,N,V,D){y();let H=D.attributes,$=V.getAttributes(),G=N.defaultAttributeValues;for(let ae in $){let ee=$[ae];if(ee.location>=0){let re=H[ae];if(re===void 0&&(ae==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),ae==="instanceColor"&&L.instanceColor&&(re=L.instanceColor)),re!==void 0){let le=re.normalized,Ge=re.itemSize,qe=e.get(re);if(qe===void 0)continue;let oe=qe.buffer,Pe=qe.type,we=qe.bytesPerElement,He=Pe===n.INT||Pe===n.UNSIGNED_INT||re.gpuType===Oh;if(re.isInterleavedBufferAttribute){let _e=re.data,Ve=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,ft=re.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Be=0;Be<ee.locationSize;Be++)g(ee.location+Be,_e.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Be=0;Be<ee.locationSize;Be++)p(ee.location+Be);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Be=0;Be<ee.locationSize;Be++)S(ee.location+Be,Ge/ee.locationSize,Pe,le,Ve*we,(ft+Ge/ee.locationSize*Be)*we,He)}else{if(re.isInstancedBufferAttribute){for(let _e=0;_e<ee.locationSize;_e++)g(ee.location+_e,re.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let _e=0;_e<ee.locationSize;_e++)p(ee.location+_e);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let _e=0;_e<ee.locationSize;_e++)S(ee.location+_e,Ge/ee.locationSize,Pe,le,Ge*we,Ge/ee.locationSize*_e*we,He)}}else if(G!==void 0){let le=G[ae];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(ee.location,le);break;case 3:n.vertexAttrib3fv(ee.location,le);break;case 4:n.vertexAttrib4fv(ee.location,le);break;default:n.vertexAttrib1fv(ee.location,le)}}}}_()}function w(){P();for(let L in i){let N=i[L];for(let V in N){let D=N[V];for(let H in D){let $=D[H];for(let G in $)h($[G].object),delete $[G];delete D[H]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;let N=i[L.id];for(let V in N){let D=N[V];for(let H in D){let $=D[H];for(let G in $)h($[G].object),delete $[G];delete D[H]}}delete i[L.id]}function x(L){for(let N in i){let V=i[N];for(let D in V){let H=V[D];if(H[L.id]===void 0)continue;let $=H[L.id];for(let G in $)h($[G].object),delete $[G];delete H[L.id]}}}function v(L){for(let N in i){let V=i[N],D=L.isInstancedMesh===!0?L.id:0,H=V[D];if(H!==void 0){for(let $ in H){let G=H[$];for(let ae in G)h(G[ae].object),delete G[ae];delete H[$]}delete V[D],Object.keys(V).length===0&&delete i[N]}}}function P(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function V_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function W_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ls&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let v=x===Ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Wi&&x!==es&&!v&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:E}}function X_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ji,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,S=_*4,M=g.clippingState||null;l.value=M,M=h(m,d,S,f);for(let w=0;w!==S;++w)M[w]=t[w];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let g=f+y*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,M=f;S!==y;++S,M+=4)o.copy(u[S]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Gl=class extends Ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new dl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new vi({name:"CubemapFromEquirect",uniforms:co(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:ro});r.uniforms.tEquirect.value=t;let o=new ve(s,r),a=t.minFilter;return t.minFilter===or&&(t.minFilter=ci),new ra(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Dm=256,q_=3,Y_=20,ng=256,ig=16,Z_=3,$_=new z,J_=new Se,da=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ra(1,10,null),this._boxMesh=new ve(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=$_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(J_));let p=new ra(i,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Um(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dm,Af(e))}_fromTexture(e,t){e.mapping===ao||e.mapping===aa?this._setSize(e.image.length===0?Dm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Nm(e,!1,!1),i=Math.log2(e)-q_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ao||e.mapping===aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Um()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=K_(),this._integrationMaterial=j_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ig);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Z_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(ng*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Q_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Nm(n,e,t){return new Gl(n,{minFilter:or,generateMipmaps:e,type:Ts,colorSpace:nl,depthBuffer:t})}function Vl(n,e,t){return new vi({name:n,uniforms:e,vertexShader:qt.cube_vert,fragmentShader:t,side:ei,blending:ro,depthTest:!1,depthWrite:!1})}function K_(){return Vl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ng}u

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
	`)}function j_(){return Vl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ig}},`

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
	`)}function Q_(){return Vl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y_}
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
	`)}function Um(){return Vl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hm(){return Vl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ev(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Uh||f===Hh)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new Gl(m.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Uh||f===Hh,y=f===ao||f===aa;if(m||y){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new da(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return m&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new da(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===Uh?d.mapping=ao:f===Hh&&(d.mapping=aa),d}function l(d){let f=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function tv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Kr("WebGLRenderer: "+i+" extension not supported."),s}}}function nv(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let p in y)e.update(y[p],n.ARRAY_BUFFER)}function u(m){let y=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=y!==null?y.array.length:p.array.length/3-1,S=p.count>=65535?ll:jr,M=new S(Math.ceil(_/3)*6,1),w=M.array;if(y!==null){let x=y.array;g=y.version;for(let v=0,P=0;v<_;v+=3){let C=x[v+0],L=x[v+1],N=x[v+2];w[P++]=C,w[P++]=L,w[P++]=L,w[P++]=N,w[P++]=N,w[P++]=C}}else{g=p.version;for(let x=0,v=0;x<_;x+=3){let P=x+0,C=x+1,L=x+2;w[v++]=P,w[v++]=C,w[v++]=C,w[v++]=L,w[v++]=L,w[v++]=P}}M.version=g;let E=r.get(m);E&&e.remove(E),r.set(m,M)}function d(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function iv(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*o,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function sv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function rv(n,e,t){let i=new WeakMap,s=new yn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let P=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let M=a.attributes.position.count*S,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*w*4*u),x=new ol(E,M,w,u);x.type=es,x.needsUpdate=!0;let v=S*4;for(let C=0;C<u;C++){let L=p[C],N=g[C],V=_[C],D=M*w*4*C;for(let H=0;H<L.count;H++){let $=H*v;f===!0&&(s.fromBufferAttribute(L,H),E[D+$+0]=s.x,E[D+$+1]=s.y,E[D+$+2]=s.z,E[D+$+3]=0),m===!0&&(s.fromBufferAttribute(N,H),E[D+$+4]=s.x,E[D+$+5]=s.y,E[D+$+6]=s.z,E[D+$+7]=0),y===!0&&(s.fromBufferAttribute(V,H),E[D+$+8]=s.x,E[D+$+9]=s.y,E[D+$+10]=s.z,E[D+$+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Fe(M,w)},i.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ov(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var av={[cf]:"LINEAR_TONE_MAPPING",[hf]:"REINHARD_TONE_MAPPING",[uf]:"CINEON_TONE_MAPPING",[df]:"ACES_FILMIC_TONE_MAPPING",[pf]:"AGX_TONE_MAPPING",[Il]:"NEUTRAL_TONE_MAPPING",[ff]:"CUSTOM_TONE_MAPPING"};function lv(n,e,t,i,s,r){let o=new Ki(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ht;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));let u=new bh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ve(h,u),f=new Cl(-1,1,1,-1,0,1),m=null,y=null,p=!1,g,_=null,S=[],M=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let x=0;x<S.length;x++){let v=S[x];v.setSize&&v.setSize(w,E)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let E=o.width,x=o.height;S.length>0&&a===null&&(a=new Ki(E,x,{type:Ts,depthBuffer:!1,stencilBuffer:!1}),l=new Ki(E,x,{type:Ts,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&S.some(P=>P.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new er(E,x),r===!0&&(c.format=ar,c.type=lo)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let P=0;P<S.length;P++){let C=S[P];C.setSize&&C.setSize(E,x),v&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,E){if(p||w.toneMapping===Us&&S.length===0)return!1;if(_=E,E!==null){let x=E.width,v=E.height;(o.width!==x||o.height!==v)&&this.setSize(x,v)}return M===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Us,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=g,p=!0;let x=o,v=a;for(let P=0;P<S.length;P++){let C=S[P];C.enabled!==!1&&(C.render(w,v,x,E),C.needsSwap!==!1&&(x=v,v=v===a?l:a))}if(m!==w.outputColorSpace||y!==w.toneMapping){m=w.outputColorSpace,y=w.toneMapping,u.defines={},jt.getTransfer(m)===un&&(u.defines.SRGB_TRANSFER="");let P=av[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(_),w.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var sg=new hi,rg=new er(1,1),og=new fl(1),ag=new ol,lg=new gh,cg=new dl,Fm=[],Om=[],Bm=new Float32Array(16),zm=new Float32Array(9),km=new Float32Array(4);function fa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Fm[s];if(r===void 0&&(r=new Float32Array(s),Fm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function ti(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ni(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wu(n,e){let t=Om[e];t===void 0&&(t=new Int32Array(e),Om[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;n.uniform2fv(this.addr,e),ni(t,e)}}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ti(t,e))return;n.uniform3fv(this.addr,e),ni(t,e)}}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;n.uniform4fv(this.addr,e),ni(t,e)}}function fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ni(t,e)}else{if(ti(t,i))return;km.set(i),n.uniformMatrix2fv(this.addr,!1,km),ni(t,i)}}function pv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ni(t,e)}else{if(ti(t,i))return;zm.set(i),n.uniformMatrix3fv(this.addr,!1,zm),ni(t,i)}}function mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ti(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ni(t,e)}else{if(ti(t,i))return;Bm.set(i),n.uniformMatrix4fv(this.addr,!1,Bm),ni(t,i)}}function gv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;n.uniform2iv(this.addr,e),ni(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;n.uniform3iv(this.addr,e),ni(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;n.uniform4iv(this.addr,e),ni(t,e)}}function _v(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;n.uniform2uiv(this.addr,e),ni(t,e)}}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;n.uniform3uiv(this.addr,e),ni(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;n.uniform4uiv(this.addr,e),ni(t,e)}}function Ru(n){return n.version===0&&(n.compareFunction=Sf,n.needsUpdate=!0),n}function Sv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ru(rg):r=sg,t.setTexture2D(e||r,s)}function Tv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||lg,s)}function wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ru(og):r=cg,t.setTextureCube(e||r,s)}function Rv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ag,s)}function Av(n){switch(n){case 5126:return cv;case 35664:return hv;case 35665:return uv;case 35666:return dv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return yv;case 35668:case 35672:return xv;case 35669:case 35673:return Mv;case 5125:return _v;case 36294:return vv;case 36295:return Ev;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Rv}}function Cv(n,e){n.uniform1fv(this.addr,e)}function Pv(n,e){let t=fa(e,this.size,2);n.uniform2fv(this.addr,t)}function Iv(n,e){let t=fa(e,this.size,3);n.uniform3fv(this.addr,t)}function Lv(n,e){let t=fa(e,this.size,4);n.uniform4fv(this.addr,t)}function Dv(n,e){let t=fa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Nv(n,e){let t=fa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Uv(n,e){let t=fa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Hv(n,e){n.uniform1iv(this.addr,e)}function Fv(n,e){n.uniform2iv(this.addr,e)}function Ov(n,e){n.uniform3iv(this.addr,e)}function Bv(n,e){n.uniform4iv(this.addr,e)}function zv(n,e){n.uniform1uiv(this.addr,e)}function kv(n,e){n.uniform2uiv(this.addr,e)}function Gv(n,e){n.uniform3uiv(this.addr,e)}function Vv(n,e){n.uniform4uiv(this.addr,e)}function Wv(n,e,t){let i=this.cache,s=e.length,r=wu(t,s);ti(i,r)||(n.uniform1iv(this.addr,r),ni(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ru(rg):o=sg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Xv(n,e,t){let i=this.cache,s=e.length,r=wu(t,s);ti(i,r)||(n.uniform1iv(this.addr,r),ni(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||lg,r[o])}function qv(n,e,t){let i=this.cache,s=e.length,r=wu(t,s);ti(i,r)||(n.uniform1iv(this.addr,r),ni(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ru(og):o=cg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Yv(n,e,t){let i=this.cache,s=e.length,r=wu(t,s);ti(i,r)||(n.uniform1iv(this.addr,r),ni(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ag,r[o])}function Zv(n){switch(n){case 5126:return Cv;case 35664:return Pv;case 35665:return Iv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Hv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return zv;case 36294:return kv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}var Of=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Av(t.type)}},Bf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zv(t.type)}},zf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Hf=/(\w+)(\])?(\[|\.)?/g;function Gm(n,e){n.seq.push(e),n.map[e.id]=e}function $v(n,e,t){let i=n.name,s=i.length;for(Hf.lastIndex=0;;){let r=Hf.exec(i),o=Hf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gm(t,c===void 0?new Of(a,n,e):new Bf(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new zf(a),Gm(t,u)),t=u}}}var ua=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);$v(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Vm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Jv=37297,Kv=0;function jv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Wm=new Bt;function Qv(n){jt._getMatrix(Wm,jt.workingColorSpace,n);let e=`mat3( ${Wm.elements.map(t=>t.toFixed(4))} )`;switch(jt.getTransfer(n)){case il:return[e,"LinearTransferOETF"];case un:return[e,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+jv(n.getShaderSource(e),a)}else return r}function eE(n,e){let t=Qv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tE={[cf]:"Linear",[hf]:"Reinhard",[uf]:"Cineon",[df]:"ACESFilmic",[pf]:"AgX",[Il]:"Neutral",[ff]:"Custom"};function nE(n,e){let t=tE[e];return t===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Su=new z;function iE(){jt.getLuminanceCoefficients(Su);let n=Su.x.toFixed(4),e=Su.y.toFixed(4),t=Su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kl).join(`
`)}function rE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function oE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function kl(n){return n!==""}function qm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ym(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aE=/^[ \t]*#include +<([\w\d./]+)>/gm;function kf(n){return n.replace(aE,lE)}function lE(n,e){let t=qt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kf(t)}var cE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zm(n){return n.replace(cE,hE)}function hE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $m(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var uE={[so]:"SHADOWMAP_TYPE_PCF",[oa]:"SHADOWMAP_TYPE_VSM"};function dE(n){return uE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fE={[aa]:"ENVMAP_MODE_REFRACTION"};function pE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":fE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mE={[Nh]:"ENVMAP_BLENDING_MULTIPLY",[lm]:"ENVMAP_BLENDING_MIX",[cm]:"ENVMAP_BLENDING_ADD"};function gE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":mE[n.combine]||"ENVMAP_BLENDING_NONE"}function yE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=dE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pE(t),u=gE(t),d=sE(t),f=rE(r),m=s.createProgram(),y,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kl).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kl).join(`
`),p.length>0&&(p+=`
`)):(y=[$m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kl).join(`
`),p=[$m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Us?"#define TONE_MAPPING":"",t.toneMapping!==Us?qt.tonemapping_pars_fragment:"",t.toneMapping!==Us?nE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,eE("linearToOutputTexel",t.outputColorSpace),iE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kl).join(`
`)),o=kf(o),o=qm(o,t),o=Ym(o,t),a=kf(a),a=qm(a,t),a=Ym(a,t),o=Zm(o),a=Zm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+y+o,S=g+p+a,M=Vm(s,s.VERTEX_SHADER,_),w=Vm(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(M)||"",V=s.getShaderInfoLog(w)||"",D=L.trim(),H=N.trim(),$=V.trim(),G=!0,ae=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,w);else{let ee=Xm(s,M,"vertex"),re=Xm(s,w,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+ee+`
`+re)}else D!==""?Rt("WebGLProgram: Program Info Log:",D):(H===""||$==="")&&(ae=!1);ae&&(C.diagnostics={runnable:G,programLog:D,vertexShader:{log:H,prefix:y},fragmentShader:{log:$,prefix:p}})}s.deleteShader(M),s.deleteShader(w),x=new ua(s,m),v=oE(s,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,Jv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}var xE=0,Gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vf(e),t.set(e,i)),i}},Vf=class{constructor(e){this.id=xE++,this.code=e,this.usedTimes=0}};function ME(n){return n===Lr||n===Fl||n===Ol}function _E(n,e,t,i,s,r){let o=new $o,a=new Gf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,v,P,C,L,N){let V=C.fog,D=L.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||H,$),ae=d[x.type],ee=i.precision;x.precision!==null&&(ee=i.getMaxPrecision(x.precision),ee!==x.precision&&Rt("WebGLProgram.getParameters:",x.precision,"not supported, using",ee,"instead."));let re=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,le=re!==void 0?re.length:0,Ge=0;D.morphAttributes.position!==void 0&&(Ge=1),D.morphAttributes.normal!==void 0&&(Ge=2),D.morphAttributes.color!==void 0&&(Ge=3);let qe,oe,Pe,we;if(ae){let ge=Fs[ae];qe=ge.vertexShader,oe=ge.fragmentShader}else{qe=x.vertexShader,oe=x.fragmentShader;let ge=a.getVertexShaderStage(x),Xe=a.getFragmentShaderStage(x);a.update(x,ge,Xe),Pe=ge.id,we=Xe.id}let He=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Ve=L.isInstancedMesh===!0,ft=L.isBatchedMesh===!0,Be=!!x.map,Ye=!!x.matcap,je=!!G,ue=je&&G.isPMREMTexture===!0,Ce=!!x.aoMap,Ee=!!x.lightMap,Ze=!!x.bumpMap&&x.wireframe===!1,me=!!x.normalMap,be=!!x.displacementMap,Le=!!x.emissiveMap,st=!!x.metalnessMap,nt=!!x.roughnessMap,$e=x.anisotropy>0,O=x.clearcoat>0,yt=x.diffuseRoughness>0,ht=x.dispersion>0,rt=x.retroreflectivity>0,Oe=x.iridescence>0,J=x.sheen>0,K=x.transmission>0,ie=$e&&!!x.anisotropyMap,R=O&&!!x.clearcoatMap,b=O&&!!x.clearcoatNormalMap,k=O&&!!x.clearcoatRoughnessMap,de=yt&&!!x.diffuseRoughnessMap,se=Oe&&!!x.iridescenceMap,ce=Oe&&!!x.iridescenceThicknessMap,fe=J&&!!x.sheenColorMap,j=J&&!!x.sheenRoughnessMap,U=!!x.specularMap,te=!!x.specularColorMap,I=!!x.specularIntensityMap,B=K&&!!x.transmissionMap,X=K&&!!x.thicknessMap,he=!!x.gradientMap,xe=!!x.alphaMap,pe=x.alphaTest>0,ke=!!x.alphaHash,Je=!!x.extensions,Ie=Us;x.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(Ie=n.toneMapping);let Ke=ue?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ot={shaderID:ae,shaderType:x.type,shaderName:x.name,vertexShader:qe,fragmentShader:oe,defines:x.defines,customVertexShaderID:Pe,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:ee,batching:ft,batchingColor:ft&&L._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&L.instanceColor!==null,instancingMorph:Ve&&L.morphTexture!==null,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:Ye,envMap:je,envMapMode:je&&G.mapping,envMapPMREM:ue,envMapMaxLod:ue?Ke.length-1:null,envMapSize:ue?Ke[0].width:null,aoMap:Ce,lightMap:Ee,bumpMap:Ze,normalMap:me,displacementMap:be,emissiveMap:Le,normalMapObjectSpace:me&&x.normalMapType===pm,normalMapTangentSpace:me&&x.normalMapType===Bl,packedNormalMap:me&&x.normalMapType===Bl&&ME(x.normalMap.format),metalnessMap:st,roughnessMap:nt,anisotropy:$e,anisotropyMap:ie,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:yt,diffuseRoughnessMap:de,dispersion:ht,retroreflection:rt,iridescence:Oe,iridescenceMap:se,iridescenceThicknessMap:ce,sheen:J,sheenColorMap:fe,sheenRoughnessMap:j,specularMap:U,specularColorMap:te,specularIntensityMap:I,transmission:K,transmissionMap:B,thicknessMap:X,gradientMap:he,opaque:x.transparent===!1&&x.blending===Ei&&x.alphaToCoverage===!1,alphaMap:xe,alphaTest:pe,alphaHash:ke,combine:x.combine,mapUv:Be&&f(x.map.channel),aoMapUv:Ce&&f(x.aoMap.channel),lightMapUv:Ee&&f(x.lightMap.channel),bumpMapUv:Ze&&f(x.bumpMap.channel),normalMapUv:me&&f(x.normalMap.channel),displacementMapUv:be&&f(x.displacementMap.channel),emissiveMapUv:Le&&f(x.emissiveMap.channel),metalnessMapUv:st&&f(x.metalnessMap.channel),roughnessMapUv:nt&&f(x.roughnessMap.channel),anisotropyMapUv:ie&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:U&&f(x.specularMap.channel),specularColorMapUv:te&&f(x.specularColorMap.channel),specularIntensityMapUv:I&&f(x.specularIntensityMap.channel),transmissionMapUv:B&&f(x.transmissionMap.channel),thicknessMapUv:X&&f(x.thicknessMap.channel),alphaMapUv:xe&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(me||$e),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Be||xe),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ge,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:N.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&jt.getTransfer(x.map.colorSpace)===un,decodeVideoTextureEmissive:Le&&x.emissiveMap.isVideoTexture===!0&&jt.getTransfer(x.emissiveMap.colorSpace)===un,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===sn,flipSided:x.side===ei,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function y(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)v.push(P),v.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(v,x),g(v,x),v.push(n.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function p(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function g(x,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let v=d[x.type],P;if(v){let C=Fs[v];P=Eu.clone(C.uniforms)}else P=x.uniforms;return P}function S(x,v){let P=h.get(v);return P!==void 0?++P.usedTimes:(P=new yE(n,v,x,s),c.push(P),h.set(v,P)),P}function M(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function vE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function EE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Jm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Km(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,y,p,g){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:g},n[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=o(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=p,_.group=g),e++,_}function l(d,f,m,y,p,g,_){_.reversedDepth===!0&&(p=-p);let S=a(d,f,m,y,p,g);m.transmission>0?i.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(d,f,m,y,p,g){let _=a(d,f,m,y,p,g);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||EE),i.length>1&&i.sort(f||Jm),s.length>1&&s.sort(f||Jm)}function u(){for(let d=e,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function bE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Km,n.set(i,[o])):s>=r.length?(o=new Km,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function SE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Se};break;case"SpotLight":t={position:new z,direction:new z,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function TE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var wE=0;function RE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function AE(n){let e=new SE,t=TE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new It,o=new It;function a(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,m=0,y=0,p=0,g=0,_=0,S=0,M=0,w=0,E=0,x=0,v=0,P=0,C=0;c.sort(RE);for(let N=0,V=c.length;N<V;N++){let D=c[N],H=D.color,$=D.intensity,G=D.distance,ae=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Lr?ae=D.shadow.map.texture:ae=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*$,u+=H.g*$,d+=H.b*$;else if(D.isLightProbe){for(let ee=0;ee<9;ee++)i.probe[ee].addScaledVector(D.sh.coefficients[ee],$);C++}else if(D.isSunLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let re=D.shadow,le=t.get(D);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[m]=le,i.sunShadowMap[m]=ae;let Ge=re.getViewportCount();for(let qe=0;qe<Ge;qe++)i.sunShadowMatrix[y+qe]=re.getMatrix(qe),i.sunShadowCascade[y+qe]=re._cascadeData[qe];y+=Ge,m++}i.sun[f]=ee,f++}else if(D.isDirectionalLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let re=D.shadow,le=t.get(D);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,i.directionalShadow[p]=le,i.directionalShadowMap[p]=ae,i.directionalShadowMatrix[p]=D.shadow.matrix,w++}i.directional[p]=ee,p++}else if(D.isSpotLight){let ee=e.get(D);ee.position.setFromMatrixPosition(D.matrixWorld),ee.color.copy(H).multiplyScalar($),ee.distance=G,ee.coneCos=Math.cos(D.angle),ee.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ee.decay=D.decay,i.spot[_]=ee;let re=D.shadow;if(D.map&&(i.spotLightMap[v]=D.map,v++,re.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[_]=re.matrix,D.castShadow){let le=t.get(D);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,i.spotShadow[_]=le,i.spotShadowMap[_]=ae,x++}_++}else if(D.isRectAreaLight){let ee=e.get(D);ee.color.copy(H).multiplyScalar($),ee.halfWidth.set(D.width*.5,0,0),ee.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=ee,S++}else if(D.isPointLight){let ee=e.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity),ee.distance=D.distance,ee.decay=D.decay,D.castShadow){let re=D.shadow,le=t.get(D);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,le.shadowCameraNear=re.camera.near,le.shadowCameraFar=re.camera.far,i.pointShadow[g]=le,i.pointShadowMap[g]=ae,i.pointShadowMatrix[g]=D.shadow.matrix,E++}i.point[g]=ee,g++}else if(D.isHemisphereLight){let ee=e.get(D);ee.skyColor.copy(D.color).multiplyScalar($),ee.groundColor.copy(D.groundColor).multiplyScalar($),i.hemi[M]=ee,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==S||L.hemiLength!==M||L.numSunShadows!==m||L.numDirectionalShadows!==w||L.numPointShadows!==E||L.numSpotShadows!==x||L.numSpotMaps!==v||L.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=p,i.spot.length=_,i.rectArea.length=S,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+v-P,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,L.sunLength=f,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=S,L.hemiLength=M,L.numSunShadows=m,L.numDirectionalShadows=w,L.numPointShadows=E,L.numSpotShadows=x,L.numSpotMaps=v,L.numLightProbes=C,i.version=wE++)}function l(c,h){let u=0,d=0,f=0,m=0,y=0,p=0,g=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let M=c[_];if(M.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(M.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let w=i.rectArea[y];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function jm(n){let e=new AE(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function CE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new jm(n),e.set(s,[a])):r>=o.length?(a=new jm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var PE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IE=`uniform sampler2D shadow_pass;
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
}`,LE=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],DE=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Qm=new It,zl=new z,Ff=new z;function NE(n,e,t){let i=new Rr,s=new Fe,r=new Fe,o=new yn,a=new Sh,l=new Th,c={},h=t.maxTextureSize,u={[Ir]:ei,[ei]:Ir,[sn]:sn},d=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:PE,fragmentShader:IE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ht;m.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ve(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=so;let g=this.type;this.render=function(E,x,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===V0&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=so);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ro),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=g!==this.type;V&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=E.length;D<H;D++){let $=E[D],G=$.shadow;if(G===void 0){Rt("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ae=G.getFrameExtents();s.multiply(ae),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,G.mapSize.y=r.y));let ee=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=ee,G.map===null||V===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===oa){if($.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ki(s.x,s.y,{format:Lr,type:Ts,minFilter:ci,magFilter:ci,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new er(s.x,s.y,es),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=js,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=oi,G.map.depthTexture.magFilter=oi}else $.isPointLight?(G.map=new Gl(s.x),G.map.depthTexture=new fl(s.x,Ss)):(G.map=new Ki(s.x,s.y),G.map.depthTexture=new er(s.x,s.y,Ss)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=js,this.type===so?(G.map.depthTexture.compareFunction=ee?bf:Ef,G.map.depthTexture.minFilter=ci,G.map.depthTexture.magFilter=ci):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=oi,G.map.depthTexture.magFilter=oi);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let re=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,v);let le=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:v.layers;for(let Ge=0;Ge<re;Ge++){let qe=G.getCamera(Ge);if($.isPointLight){let oe=G.camera,Pe=G.matrix,we=$.distance||oe.far;we!==oe.far&&(oe.far=we,oe.updateProjectionMatrix()),zl.setFromMatrixPosition($.matrixWorld),oe.position.copy(zl),Ff.copy(oe.position),Ff.add(LE[Ge]),oe.up.copy(DE[Ge]),oe.lookAt(Ff),oe.updateMatrixWorld(),Pe.makeTranslation(-zl.x,-zl.y,-zl.z),Qm.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Qm,oe.coordinateSystem,oe.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Ge),n.clear();else{Ge===0&&(n.setRenderTarget(G.map),n.clear());let oe=G.getViewport(Ge);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),N.viewport(o)}i=G.getFrustum(Ge),M(x,v,qe,$,le,this.type)}G.isPointLightShadow!==!0&&this.type===oa&&_(G,v),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(P,C,L)};function _(E,x){let v=e.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ki(s.x,s.y,{format:Lr,type:Ts}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,v,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,v,f,y,null)}function S(E,x,v,P){let C=null,L=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)C=L;else if(C=v.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=C.uuid,V=x.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let H=D[V];H===void 0&&(H=C.clone(),D[V]=H,x.addEventListener("dispose",w)),C=H}if(C.visible=x.visible,C.wireframe=x.wireframe,P===oa?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=n.properties.get(C);N.light=v}return C}function M(E,x,v,P,C,L){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===oa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let D=e.update(E),H=E.material;if(Array.isArray(H)){let $=D.groups;for(let G=0,ae=$.length;G<ae;G++){let ee=$[G],re=H[ee.materialIndex];if(re&&re.visible){let le=S(E,re,P,L);E.onBeforeShadow(n,E,x,v,D,le,ee),n.renderBufferDirect(v,null,D,le,E,ee),E.onAfterShadow(n,E,x,v,D,le,ee)}}}else if(H.visible){let $=S(E,H,P,L);E.onBeforeShadow(n,E,x,v,D,$,null),n.renderBufferDirect(v,null,D,$,E,null),E.onAfterShadow(n,E,x,v,D,$,null)}}let V=E.children;for(let D=0,H=V.length;D<H;D++)M(V[D],x,v,P,C,L)}function w(E){E.target.removeEventListener("dispose",w);for(let v in c){let P=c[v],C=E.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function UE(n,e){function t(){let I=!1,B=new yn,X=null,he=new yn(0,0,0,0);return{setMask:function(xe){X!==xe&&!I&&(n.colorMask(xe,xe,xe,xe),X=xe)},setLocked:function(xe){I=xe},setClear:function(xe,pe,ke,Je,Ie){Ie===!0&&(xe*=Je,pe*=Je,ke*=Je),B.set(xe,pe,ke,Je),he.equals(B)===!1&&(n.clearColor(xe,pe,ke,Je),he.copy(B))},reset:function(){I=!1,X=null,he.set(-1,0,0,0)}}}function i(){let I=!1,B=!1,X=null,he=null,xe=null;return{setReversed:function(pe){if(B!==pe){let ke=e.get("EXT_clip_control");pe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),B=pe;let Je=xe;xe=null,this.setClear(Je)}},getReversed:function(){return B},setTest:function(pe){pe?_e(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(pe){X!==pe&&!I&&(n.depthMask(pe),X=pe)},setFunc:function(pe){if(B&&(pe=Sm[pe]),he!==pe){switch(pe){case rh:n.depthFunc(n.NEVER);break;case oh:n.depthFunc(n.ALWAYS);break;case ah:n.depthFunc(n.LESS);break;case Wo:n.depthFunc(n.LEQUAL);break;case lh:n.depthFunc(n.EQUAL);break;case ch:n.depthFunc(n.GEQUAL);break;case hh:n.depthFunc(n.GREATER);break;case uh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=pe}},setLocked:function(pe){I=pe},setClear:function(pe){xe!==pe&&(xe=pe,B&&(pe=1-pe),n.clearDepth(pe))},reset:function(){I=!1,X=null,he=null,xe=null,B=!1}}}function s(){let I=!1,B=null,X=null,he=null,xe=null,pe=null,ke=null,Je=null,Ie=null;return{setTest:function(Ke){I||(Ke?_e(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(Ke){B!==Ke&&!I&&(n.stencilMask(Ke),B=Ke)},setFunc:function(Ke,ot,ge){(X!==Ke||he!==ot||xe!==ge)&&(n.stencilFunc(Ke,ot,ge),X=Ke,he=ot,xe=ge)},setOp:function(Ke,ot,ge){(pe!==Ke||ke!==ot||Je!==ge)&&(n.stencilOp(Ke,ot,ge),pe=Ke,ke=ot,Je=ge)},setLocked:function(Ke){I=Ke},setClear:function(Ke){Ie!==Ke&&(n.clearStencil(Ke),Ie=Ke)},reset:function(){I=!1,B=null,X=null,he=null,xe=null,pe=null,ke=null,Je=null,Ie=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],y=null,p=!1,g=null,_=null,S=null,M=null,w=null,E=null,x=null,v=new Se(0,0,0),P=0,C=!1,L=null,N=null,V=null,D=null,H=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ae=0,ee=n.getParameter(n.VERSION);ee.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(ee)[1]),G=ae>=1):ee.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),G=ae>=2);let re=null,le={},Ge=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),oe=new yn().fromArray(Ge),Pe=new yn().fromArray(qe);function we(I,B,X,he){let xe=new Uint8Array(4),pe=n.createTexture();n.bindTexture(I,pe),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<X;ke++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(B+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return pe}let He={};He[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),He[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),He[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(n.DEPTH_TEST),o.setFunc(Wo),Ze(!1),me(sf),_e(n.CULL_FACE),Ce(ro);function _e(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Ve(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function ft(I,B){return d[I]!==B?(n.bindFramebuffer(I,B),d[I]=B,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=B),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=B),!0):!1}function Be(I,B){let X=m,he=!1;if(I){X=f.get(B),X===void 0&&(X=[],f.set(B,X));let xe=I.textures;if(X.length!==xe.length||X[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,ke=xe.length;pe<ke;pe++)X[pe]=n.COLOR_ATTACHMENT0+pe;X.length=xe.length,he=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,he=!0);he&&n.drawBuffers(X)}function Ye(I){return y!==I?(n.useProgram(I),y=I,!0):!1}let je={[oo]:n.FUNC_ADD,[X0]:n.FUNC_SUBTRACT,[q0]:n.FUNC_REVERSE_SUBTRACT};je[Y0]=n.MIN,je[Z0]=n.MAX;let ue={[$0]:n.ZERO,[J0]:n.ONE,[K0]:n.SRC_COLOR,[af]:n.SRC_ALPHA,[im]:n.SRC_ALPHA_SATURATE,[tm]:n.DST_COLOR,[Q0]:n.DST_ALPHA,[j0]:n.ONE_MINUS_SRC_COLOR,[lf]:n.ONE_MINUS_SRC_ALPHA,[nm]:n.ONE_MINUS_DST_COLOR,[em]:n.ONE_MINUS_DST_ALPHA,[sm]:n.CONSTANT_COLOR,[rm]:n.ONE_MINUS_CONSTANT_COLOR,[om]:n.CONSTANT_ALPHA,[am]:n.ONE_MINUS_CONSTANT_ALPHA};function Ce(I,B,X,he,xe,pe,ke,Je,Ie,Ke){if(I===ro){p===!0&&(Ve(n.BLEND),p=!1);return}if(p===!1&&(_e(n.BLEND),p=!0),I!==W0){if(I!==g||Ke!==C){if((_!==oo||w!==oo)&&(n.blendEquation(n.FUNC_ADD),_=oo,w=oo),Ke)switch(I){case Ei:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case En:n.blendFunc(n.ONE,n.ONE);break;case rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case of:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ut("WebGLState: Invalid blending: ",I);break}else switch(I){case Ei:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case En:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rf:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case of:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",I);break}S=null,M=null,E=null,x=null,v.set(0,0,0),P=0,g=I,C=Ke}return}xe=xe||B,pe=pe||X,ke=ke||he,(B!==_||xe!==w)&&(n.blendEquationSeparate(je[B],je[xe]),_=B,w=xe),(X!==S||he!==M||pe!==E||ke!==x)&&(n.blendFuncSeparate(ue[X],ue[he],ue[pe],ue[ke]),S=X,M=he,E=pe,x=ke),(Je.equals(v)===!1||Ie!==P)&&(n.blendColor(Je.r,Je.g,Je.b,Ie),v.copy(Je),P=Ie),g=I,C=!1}function Ee(I,B){I.side===sn?Ve(n.CULL_FACE):_e(n.CULL_FACE);let X=I.side===ei;B&&(X=!X),Ze(X),I.blending===Ei&&I.transparent===!1?Ce(ro):Ce(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let he=I.stencilWrite;a.setTest(he),he&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Le(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(I){L!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),L=I)}function me(I){I!==k0?(_e(n.CULL_FACE),I!==N&&(I===sf?n.cullFace(n.BACK):I===G0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),N=I}function be(I){I!==V&&(G&&n.lineWidth(I),V=I)}function Le(I,B,X){I?(_e(n.POLYGON_OFFSET_FILL),(D!==B||H!==X)&&(D=B,H=X,o.getReversed()&&(B=-B,X=-X),n.polygonOffset(B,X))):Ve(n.POLYGON_OFFSET_FILL)}function st(I){I?_e(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function nt(I){I===void 0&&(I=n.TEXTURE0+$-1),re!==I&&(n.activeTexture(I),re=I)}function $e(I,B,X){X===void 0&&(re===null?X=n.TEXTURE0+$-1:X=re);let he=le[X];he===void 0&&(he={type:void 0,texture:void 0},le[X]=he),(he.type!==I||he.texture!==B)&&(re!==X&&(n.activeTexture(X),re=X),n.bindTexture(I,B||He[I]),he.type=I,he.texture=B)}function O(){let I=le[re];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function yt(){try{n.compressedTexImage2D(...arguments)}catch(I){Ut("WebGLState:",I)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(I){Ut("WebGLState:",I)}}function rt(){try{n.texSubImage2D(...arguments)}catch(I){Ut("WebGLState:",I)}}function Oe(){try{n.texSubImage3D(...arguments)}catch(I){Ut("WebGLState:",I)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ut("WebGLState:",I)}}function K(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ut("WebGLState:",I)}}function ie(){try{n.texStorage2D(...arguments)}catch(I){Ut("WebGLState:",I)}}function R(){try{n.texStorage3D(...arguments)}catch(I){Ut("WebGLState:",I)}}function b(){try{n.texImage2D(...arguments)}catch(I){Ut("WebGLState:",I)}}function k(){try{n.texImage3D(...arguments)}catch(I){Ut("WebGLState:",I)}}function de(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function se(I,B){u[I]!==B&&(n.pixelStorei(I,B),u[I]=B)}function ce(I){oe.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),oe.copy(I))}function fe(I){Pe.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Pe.copy(I))}function j(I,B){let X=c.get(B);X===void 0&&(X=new WeakMap,c.set(B,X));let he=X.get(I);he===void 0&&(he=n.getUniformBlockIndex(B,I.name),n.uniformBlockBinding(B,he,he),X.set(I,he))}function U(I,B,X){let xe=c.get(B).get(I);l[xe]!==X&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,X),l[xe]=X)}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},re=null,le={},d={},l={},f=new WeakMap,m=[],y=null,p=!1,g=null,_=null,S=null,M=null,w=null,E=null,x=null,v=new Se(0,0,0),P=0,C=!1,L=null,N=null,V=null,D=null,H=null,oe.set(0,0,n.canvas.width,n.canvas.height),Pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:Ve,bindFramebuffer:ft,drawBuffers:Be,useProgram:Ye,setBlending:Ce,setMaterial:Ee,setFlipSided:Ze,setCullFace:me,setLineWidth:be,setPolygonOffset:Le,setScissorTest:st,activeTexture:nt,bindTexture:$e,unbindTexture:O,compressedTexImage2D:yt,compressedTexImage3D:ht,texImage2D:b,texImage3D:k,pixelStorei:se,getParameter:de,updateUBOMapping:j,uniformBlockBinding:U,texStorage2D:ie,texStorage3D:R,texSubImage2D:rt,texSubImage3D:Oe,compressedTexSubImage2D:J,compressedTexSubImage3D:K,scissor:ce,viewport:fe,reset:te}}function HE(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,y=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return p?new OffscreenCanvas(R,b):sl("canvas")}function _(R,b,k){let de=1,se=ie(R);if((se.width>k||se.height>k)&&(de=k/Math.max(se.width,se.height)),de<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ce=Math.floor(de*se.width),fe=Math.floor(de*se.height);d===void 0&&(d=g(ce,fe));let j=b?g(ce,fe):d;return j.width=ce,j.height=fe,j.getContext("2d").drawImage(R,0,0,ce,fe),Rt("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ce+"x"+fe+")."),j}else return"data"in R&&Rt("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function S(R){return R.generateMipmaps}function M(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,b,k,de,se,ce=!1){if(R!==null){if(n[R]!==void 0)return n[R];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;de&&(fe=e.get("EXT_texture_norm16"),fe||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===n.RED&&(k===n.FLOAT&&(j=n.R32F),k===n.HALF_FLOAT&&(j=n.R16F),k===n.UNSIGNED_BYTE&&(j=n.R8),k===n.UNSIGNED_SHORT&&fe&&(j=fe.R16_EXT),k===n.SHORT&&fe&&(j=fe.R16_SNORM_EXT)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.R8UI),k===n.UNSIGNED_SHORT&&(j=n.R16UI),k===n.UNSIGNED_INT&&(j=n.R32UI),k===n.BYTE&&(j=n.R8I),k===n.SHORT&&(j=n.R16I),k===n.INT&&(j=n.R32I)),b===n.RG&&(k===n.FLOAT&&(j=n.RG32F),k===n.HALF_FLOAT&&(j=n.RG16F),k===n.UNSIGNED_BYTE&&(j=n.RG8),k===n.UNSIGNED_SHORT&&fe&&(j=fe.RG16_EXT),k===n.SHORT&&fe&&(j=fe.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RG8UI),k===n.UNSIGNED_SHORT&&(j=n.RG16UI),k===n.UNSIGNED_INT&&(j=n.RG32UI),k===n.BYTE&&(j=n.RG8I),k===n.SHORT&&(j=n.RG16I),k===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGB8UI),k===n.UNSIGNED_SHORT&&(j=n.RGB16UI),k===n.UNSIGNED_INT&&(j=n.RGB32UI),k===n.BYTE&&(j=n.RGB8I),k===n.SHORT&&(j=n.RGB16I),k===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),k===n.UNSIGNED_INT&&(j=n.RGBA32UI),k===n.BYTE&&(j=n.RGBA8I),k===n.SHORT&&(j=n.RGBA16I),k===n.INT&&(j=n.RGBA32I)),b===n.RGB&&(k===n.UNSIGNED_SHORT&&fe&&(j=fe.RGB16_EXT),k===n.SHORT&&fe&&(j=fe.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),b===n.RGBA){let U=ce?il:jt.getTransfer(se);k===n.FLOAT&&(j=n.RGBA32F),k===n.HALF_FLOAT&&(j=n.RGBA16F),k===n.UNSIGNED_BYTE&&(j=U===un?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&fe&&(j=fe.RGBA16_EXT),k===n.SHORT&&fe&&(j=fe.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(R,b){let k;return R?b===null||b===Ss||b===lo?k=n.DEPTH24_STENCIL8:b===es?k=n.DEPTH32F_STENCIL8:b===la&&(k=n.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ss||b===lo?k=n.DEPTH_COMPONENT24:b===es?k=n.DEPTH_COMPONENT32F:b===la&&(k=n.DEPTH_COMPONENT16),k}function v(R,b){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==oi&&R.minFilter!==ci?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);i.get(R).__ref=b,m.add(b),y.register(R,b,b)}function C(R){let b=i.get(R).__ref;b!==void 0&&(m.delete(b),y.unregister(b))}function L(R){V(R.target)}function N(R){D(R.target)}function V(R){R.removeEventListener("dispose",L),C(R),$(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function D(R){R.removeEventListener("dispose",N),C(R),ae(R)}function H(){for(let R of m){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):V(b))}m.clear(),u.clear()}function $(R){let b=i.get(R);if(b.__webglInit===void 0)return;let k=R.source,de=f.get(k);if(de){let se=de[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&G(R),Object.keys(de).length===0&&f.delete(k)}i.remove(R)}function G(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let k=R.source,de=f.get(k);delete de[b.__cacheKey],o.memory.textures--}function ae(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&V(k),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(b.__webglFramebuffer[se]))for(let ce=0;ce<b.__webglFramebuffer[se].length;ce++)n.deleteFramebuffer(b.__webglFramebuffer[se][ce]);else n.deleteFramebuffer(b.__webglFramebuffer[se]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[se])}else{if(Array.isArray(b.__webglFramebuffer))for(let se=0;se<b.__webglFramebuffer.length;se++)n.deleteFramebuffer(b.__webglFramebuffer[se]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let se=0;se<b.__webglColorRenderbuffer.length;se++)b.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[se]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let de=R.textures;for(let se=0,ce=de.length;se<ce;se++){let fe=i.get(de[se]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(de[se])}i.remove(R)}let ee=0;function re(){ee=0}function le(){return ee}function Ge(R){ee=R}function qe(){let R=ee;return R>=s.maxTextures&&Rt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,R}function oe(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Pe(R,b){let k=i.get(R);if(R.isVideoTexture&&J(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let de=R.image;if(de===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(k,R,b);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function we(R,b){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Ee(k,R,b);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function He(R,b){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Ee(k,R,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function _e(R,b){let k=i.get(R);if(R.version>0&&k.__version!==R.version){Ze(k,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}let Ve={[wr]:n.REPEAT,[rs]:n.CLAMP_TO_EDGE,[dh]:n.MIRRORED_REPEAT},ft={[oi]:n.NEAREST,[um]:n.NEAREST_MIPMAP_NEAREST,[Ll]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[Fh]:n.LINEAR_MIPMAP_NEAREST,[or]:n.LINEAR_MIPMAP_LINEAR},Be={[gm]:n.NEVER,[Sf]:n.ALWAYS,[ym]:n.LESS,[Ef]:n.LEQUAL,[xm]:n.EQUAL,[bf]:n.GEQUAL,[Mm]:n.GREATER,[_m]:n.NOTEQUAL};function Ye(R,b){if(b.type===es&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ci||b.magFilter===Fh||b.magFilter===Ll||b.magFilter===or||b.minFilter===ci||b.minFilter===Fh||b.minFilter===Ll||b.minFilter===or)&&Rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ve[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ve[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ve[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ft[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ft[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Be[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===oi||b.minFilter!==Ll&&b.minFilter!==or||b.type===es&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function je(R,b){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",L),P(b));let de=b.source,se=f.get(de);se===void 0&&(se={},f.set(de,se));let ce=oe(b);if(ce!==R.__cacheKey){se[ce]===void 0&&(se[ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),se[ce].usedTimes++;let fe=se[R.__cacheKey];fe!==void 0&&(se[R.__cacheKey].usedTimes--,fe.usedTimes===0&&G(b)),R.__cacheKey=ce,R.__webglTexture=se[ce].texture}return k}function ue(R,b,k){return Math.floor(Math.floor(R/k)/b)}function Ce(R,b,k,de){let ce=R.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,k,de,b.data);else{ce.sort((I,B)=>I.start-B.start);let fe=0;for(let I=1;I<ce.length;I++){let B=ce[fe],X=ce[I],he=B.start+B.count,xe=ue(X.start,b.width,4),pe=ue(B.start,b.width,4);X.start<=he+1&&xe===pe&&ue(X.start+X.count-1,b.width,4)===xe?B.count=Math.max(B.count,X.start+X.count-B.start):(++fe,ce[fe]=X)}ce.length=fe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),U=t.getParameter(n.UNPACK_SKIP_PIXELS),te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let I=0,B=ce.length;I<B;I++){let X=ce[I],he=Math.floor(X.start/4),xe=Math.ceil(X.count/4),pe=he%b.width,ke=Math.floor(he/b.width),Je=xe,Ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(n.TEXTURE_2D,0,pe,ke,Je,Ie,k,de,b.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,te)}}function Ee(R,b,k){let de=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(de=n.TEXTURE_3D);let se=je(R,b),ce=b.source;t.bindTexture(de,R.__webglTexture,n.TEXTURE0+k);let fe=i.get(ce);if(ce.version!==fe.__version||se===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Ie=jt.getPrimaries(jt.workingColorSpace),Ke=b.colorSpace===lr?null:jt.getPrimaries(b.colorSpace),ot=b.colorSpace===lr||Ie===Ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let U=_(b.image,!1,s.maxTextureSize);U=K(b,U);let te=r.convert(b.format,b.colorSpace),I=r.convert(b.type),B=E(b.internalFormat,te,I,b.normalized,b.colorSpace,b.isVideoTexture);Ye(de,b);let X,he=b.mipmaps,xe=b.isVideoTexture!==!0,pe=fe.__version===void 0||se===!0,ke=ce.dataReady,Je=v(b,U);if(b.isDepthTexture)B=x(b.format===ar,b.type),pe&&(xe?t.texStorage2D(n.TEXTURE_2D,1,B,U.width,U.height):t.texImage2D(n.TEXTURE_2D,0,B,U.width,U.height,0,te,I,null));else if(b.isDataTexture)if(he.length>0){xe&&pe&&t.texStorage2D(n.TEXTURE_2D,Je,B,he[0].width,he[0].height);for(let Ie=0,Ke=he.length;Ie<Ke;Ie++)X=he[Ie],xe?ke&&t.texSubImage2D(n.TEXTURE_2D,Ie,0,0,X.width,X.height,te,I,X.data):t.texImage2D(n.TEXTURE_2D,Ie,B,X.width,X.height,0,te,I,X.data);b.generateMipmaps=!1}else xe?(pe&&t.texStorage2D(n.TEXTURE_2D,Je,B,U.width,U.height),ke&&Ce(b,U,te,I)):t.texImage2D(n.TEXTURE_2D,0,B,U.width,U.height,0,te,I,U.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xe&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,B,he[0].width,he[0].height,U.depth);for(let Ie=0,Ke=he.length;Ie<Ke;Ie++)if(X=he[Ie],b.format!==ls)if(te!==null)if(xe){if(ke)if(b.layerUpdates.size>0){let ot=Uf(X.width,X.height,b.format,b.type);for(let ge of b.layerUpdates){let Xe=X.data.subarray(ge*ot/X.data.BYTES_PER_ELEMENT,(ge+1)*ot/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ie,0,0,ge,X.width,X.height,1,te,Xe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ie,0,0,0,X.width,X.height,U.depth,te,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ie,B,X.width,X.height,U.depth,0,X.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?ke&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ie,0,0,0,X.width,X.height,U.depth,te,I,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ie,B,X.width,X.height,U.depth,0,te,I,X.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xe&&pe&&t.texStorage2D(n.TEXTURE_2D,Je,B,he[0].width,he[0].height);for(let Ie=0,Ke=he.length;Ie<Ke;Ie++)X=he[Ie],b.format!==ls?te!==null?xe?ke&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ie,0,0,X.width,X.height,te,X.data):t.compressedTexImage2D(n.TEXTURE_2D,Ie,B,X.width,X.height,0,X.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?ke&&t.texSubImage2D(n.TEXTURE_2D,Ie,0,0,X.width,X.height,te,I,X.data):t.texImage2D(n.TEXTURE_2D,Ie,B,X.width,X.height,0,te,I,X.data)}else if(b.isDataArrayTexture)if(xe){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,B,U.width,U.height,U.depth),ke)if(b.layerUpdates.size>0){let Ie=Uf(U.width,U.height,b.format,b.type);for(let Ke of b.layerUpdates){let ot=U.data.subarray(Ke*Ie/U.data.BYTES_PER_ELEMENT,(Ke+1)*Ie/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ke,U.width,U.height,1,te,I,ot)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,te,I,U.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,B,U.width,U.height,U.depth,0,te,I,U.data);else if(b.isData3DTexture)xe?(pe&&t.texStorage3D(n.TEXTURE_3D,Je,B,U.width,U.height,U.depth),ke&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,te,I,U.data)):t.texImage3D(n.TEXTURE_3D,0,B,U.width,U.height,U.depth,0,te,I,U.data);else if(b.isFramebufferTexture){if(pe)if(xe)t.texStorage2D(n.TEXTURE_2D,Je,B,U.width,U.height);else{let Ie=U.width,Ke=U.height;for(let ot=0;ot<Je;ot++)t.texImage2D(n.TEXTURE_2D,ot,B,Ie,Ke,0,te,I,null),Ie>>=1,Ke>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let Ie=n.canvas;if(Ie.hasAttribute("layoutsubtree")||Ie.setAttribute("layoutsubtree","true"),U.parentNode!==Ie){Ie.appendChild(U),u.add(b),Ie.onpaint=Ke=>{let ot=Ke.changedElements;for(let ge of u)ot.includes(ge.image)&&(ge.needsUpdate=!0)},Ie.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,U);else{let ot=n.RGBA,ge=n.RGBA,Xe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ot,ge,Xe,U)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(xe&&pe){let Ie=ie(he[0]);t.texStorage2D(n.TEXTURE_2D,Je,B,Ie.width,Ie.height)}for(let Ie=0,Ke=he.length;Ie<Ke;Ie++)X=he[Ie],xe?ke&&t.texSubImage2D(n.TEXTURE_2D,Ie,0,0,te,I,X):t.texImage2D(n.TEXTURE_2D,Ie,B,te,I,X);b.generateMipmaps=!1}else if(xe){if(pe){let Ie=ie(U);t.texStorage2D(n.TEXTURE_2D,Je,B,Ie.width,Ie.height)}ke&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te,I,U)}else t.texImage2D(n.TEXTURE_2D,0,B,te,I,U);S(b)&&b.mipmapsAutoUpdate===!0&&M(de),fe.__version=ce.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ze(R,b,k){if(b.image.length!==6)return;let de=je(R,b),se=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+k);let ce=i.get(se);if(se.version!==ce.__version||de===!0){t.activeTexture(n.TEXTURE0+k);let fe=jt.getPrimaries(jt.workingColorSpace),j=b.colorSpace===lr?null:jt.getPrimaries(b.colorSpace),U=b.colorSpace===lr||fe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let te=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,B=[];for(let ge=0;ge<6;ge++)!te&&!I?B[ge]=_(b.image[ge],!0,s.maxCubemapSize):B[ge]=I?b.image[ge].image:b.image[ge],B[ge]=K(b,B[ge]);let X=B[0],he=r.convert(b.format,b.colorSpace),xe=r.convert(b.type),pe=E(b.internalFormat,he,xe,b.normalized,b.colorSpace),ke=b.isVideoTexture!==!0,Je=ce.__version===void 0||de===!0,Ie=se.dataReady,Ke=v(b,X);Ye(n.TEXTURE_CUBE_MAP,b);let ot;if(b.isDepthTexture){if(pe=x(b.format===ar,b.type),Je)if(ke)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,X.width,X.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,X.width,X.height,0,he,xe,null)}else if(te){ke&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,pe,X.width,X.height);for(let ge=0;ge<6;ge++){ot=B[ge].mipmaps;for(let Xe=0;Xe<ot.length;Xe++){let gt=ot[Xe];b.format!==ls?he!==null?ke?Ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,0,0,gt.width,gt.height,he,gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,pe,gt.width,gt.height,0,gt.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,0,0,gt.width,gt.height,he,xe,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,pe,gt.width,gt.height,0,he,xe,gt.data)}}}else{if(ot=b.mipmaps,ke&&Je){ot.length>0&&Ke++;let ge=ie(B[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,pe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(I){ke?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,B[ge].width,B[ge].height,he,xe,B[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,B[ge].width,B[ge].height,0,he,xe,B[ge].data);for(let Xe=0;Xe<ot.length;Xe++){let cn=ot[Xe].image[ge].image;ke?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,0,0,cn.width,cn.height,he,xe,cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,pe,cn.width,cn.height,0,he,xe,cn.data)}}else{ke?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,he,xe,B[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,he,xe,B[ge]);for(let Xe=0;Xe<ot.length;Xe++){let gt=ot[Xe];ke?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,0,0,he,xe,gt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,pe,he,xe,gt.image[ge])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ce.__version=se.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function me(R,b,k,de,se,ce){let fe=r.convert(k.format,k.colorSpace),j=r.convert(k.type),U=E(k.internalFormat,fe,j,k.normalized,k.colorSpace),te=i.get(b),I=i.get(k);if(I.__renderTarget=b,!te.__hasExternalTextures){let B=Math.max(1,b.width>>ce),X=Math.max(1,b.height>>ce);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ce,U,B,X,b.depth,0,fe,j,null):t.texImage2D(se,ce,U,B,X,0,fe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Oe(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,se,I.__webglTexture,0,rt(b)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,se,I.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(R,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let de=b.depthTexture,se=de&&de.isDepthTexture?de.type:null,ce=x(b.stencilBuffer,se),fe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Oe(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(b),ce,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(b),ce,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ce,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,R)}else{let de=b.textures;for(let se=0;se<de.length;se++){let ce=de[se],fe=r.convert(ce.format,ce.colorSpace),j=r.convert(ce.type),U=E(ce.internalFormat,fe,j,ce.normalized,ce.colorSpace);Oe(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(b),U,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(b),U,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,U,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(R,b,k){let de=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(b.depthTexture);se.__renderTarget=b;let ce=de?b.depthTexture.image[0]:b.depthTexture.image;(!se.__webglTexture||ce.width!==b.width||ce.height!==b.height)&&(ce.width=b.width,ce.height=b.height,b.depthTexture.needsUpdate=!0),de?_e(b.depthTexture,0):Pe(b.depthTexture,0);let fe=se.__webglTexture,j=rt(b),U=de?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,te=b.depthTexture.format===ar?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===js)Oe(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,U,fe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,te,U,fe,0);else if(b.depthTexture.format===ar)Oe(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,U,fe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,te,U,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(R){let b=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let de=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),de){let se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,de.removeEventListener("dispose",se)};de.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=de}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let de=0;de<6;de++)Le(b.__webglFramebuffer[de],R,de);else R.texture.mipmaps.length>0?Le(b.__webglFramebuffer[0],R,0):Le(b.__webglFramebuffer,R,0);else if(k){b.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[de]),b.__webglDepthbuffer[de]===void 0)b.__webglDepthbuffer[de]=n.createRenderbuffer(),be(b.__webglDepthbuffer[de],R,!1);else{let se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ce)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),be(b.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(R,b,k){let de=i.get(R);b!==void 0&&me(de.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&st(R)}function $e(R){let b=R.texture,k=i.get(R),de=i.get(b);R.addEventListener("dispose",N),P(R);let se=R.textures,ce=R.isWebGLCubeRenderTarget===!0,fe=se.length>1;if(fe||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=b.version,o.memory.textures++),ce){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let U=0;U<b.mipmaps.length;U++)k.__webglFramebuffer[j][U]=n.createFramebuffer()}else k.__webglFramebuffer[j]=n.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)k.__webglFramebuffer[j]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(fe)for(let j=0,U=se.length;j<U;j++){let te=i.get(se[j]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Oe(R)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<se.length;j++){let U=se[j];k.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let te=r.convert(U.format,U.colorSpace),I=r.convert(U.type),B=E(U.internalFormat,te,I,U.normalized,U.colorSpace,R.isXRRenderTarget===!0),X=rt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,B,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,k.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),be(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let U=0;U<b.mipmaps.length;U++)me(k.__webglFramebuffer[j][U],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,U);else me(k.__webglFramebuffer[j],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let j=0,U=se.length;j<U;j++){let te=se[j],I=i.get(te),B=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(B=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,I.__webglTexture),Ye(B,te),me(k.__webglFramebuffer,R,te,n.COLOR_ATTACHMENT0+j,B,0),S(te)&&M(B)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,de.__webglTexture),Ye(j,b),b.mipmaps.length>0)for(let U=0;U<b.mipmaps.length;U++)me(k.__webglFramebuffer[U],R,b,n.COLOR_ATTACHMENT0,j,U);else me(k.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,j,0);S(b)?M(j):b.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&st(R)}function O(R){let b=R.textures;for(let k=0,de=b.length;k<de;k++){let se=b[k];if(S(se)&&se.mipmapsAutoUpdate===!0){let ce=w(R),fe=i.get(se).__webglTexture;t.bindTexture(ce,fe),M(ce),t.unbindTexture()}}}let yt=[];function ht(R){if(R.samples>0){if(Oe(R)===!1){let b=R.textures,k=R.width,de=R.height,se=n.COLOR_BUFFER_BIT,ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(R),j=b.length>1;if(j)for(let te=0;te<b.length;te++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let te=0;te<b.length;te++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[te]);let I=i.get(b[te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,k,de,0,0,k,de,se,n.NEAREST),l===!0&&(yt.length=0,yt.push(n.COLOR_ATTACHMENT0+te),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&yt.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let te=0;te<b.length;te++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,fe.__webglColorRenderbuffer[te]);let I=i.get(b[te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function rt(R){return Math.min(s.maxSamples,R.samples)}function Oe(R){let b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function J(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function K(R,b){let k=R.colorSpace,de=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==nl&&k!==lr&&(jt.getTransfer(k)===un?(de!==ls||se!==Wi)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",k)),b}function ie(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=re,this.getTextureUnits=le,this.setTextureUnits=Ge,this.setTexture2D=Pe,this.setTexture2DArray=we,this.setTexture3D=He,this.setTextureCube=_e,this.rebindTextures=nt,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Oe,this.dispose=H}function FE(n,e){function t(i,s=lr){let r,o=jt.getTransfer(s);if(i===Wi)return n.UNSIGNED_BYTE;if(i===Bh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gf)return n.BYTE;if(i===yf)return n.SHORT;if(i===la)return n.UNSIGNED_SHORT;if(i===Oh)return n.INT;if(i===Ss)return n.UNSIGNED_INT;if(i===es)return n.FLOAT;if(i===Ts)return n.HALF_FLOAT;if(i===_f)return n.ALPHA;if(i===vf)return n.RGB;if(i===ls)return n.RGBA;if(i===js)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===kh)return n.RED;if(i===Gh)return n.RED_INTEGER;if(i===Lr)return n.RG;if(i===Vh)return n.RG_INTEGER;if(i===Wh)return n.RGBA_INTEGER;if(i===Dl||i===Nl||i===Ul||i===Hl)if(o===un)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xh||i===qh||i===Yh||i===Zh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$h||i===Jh||i===Kh||i===jh||i===Qh||i===Fl||i===eu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$h||i===Jh)return o===un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jh)return r.COMPRESSED_R11_EAC;if(i===Qh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fl)return r.COMPRESSED_RG11_EAC;if(i===eu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===tu||i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===hu||i===uu||i===du||i===fu||i===pu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===iu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===su)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ru)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ou)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===au)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===du)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mu||i===gu||i===yu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===mu)return o===un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xu||i===Mu||i===Ol||i===_u)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===xu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_u)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var OE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BE=`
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

}`,Wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new pl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new vi({vertexShader:OE,fragmentShader:BE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ve(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xf=class extends Ds{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",p=new Wf,g={},_=t.getContextAttributes(),S=null,M=null,w=[],E=[],x=new Fe,v=null,P=null,C=new Zt;C.viewport=new yn;let L=new Zt;L.viewport=new yn;let N=[C,L],V=new Dh,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Pe=w[oe];return Pe===void 0&&(Pe=new Jo,w[oe]=Pe),Pe.getTargetRaySpace()},this.getControllerGrip=function(oe){let Pe=w[oe];return Pe===void 0&&(Pe=new Jo,w[oe]=Pe),Pe.getGripSpace()},this.getHand=function(oe){let Pe=w[oe];return Pe===void 0&&(Pe=new Jo,w[oe]=Pe),Pe.getHandSpace()};function $(oe){let Pe=E.indexOf(oe.inputSource);if(Pe===-1)return;let we=w[Pe];we!==void 0&&(we.update(oe.inputSource,oe.frame,c||o),we.dispatchEvent({type:oe.type,data:oe.inputSource}))}function G(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ae);for(let oe=0;oe<w.length;oe++){let Pe=E[oe];Pe!==null&&(E[oe]=null,w[oe].disconnect(Pe))}D=null,H=null,p.reset();for(let oe in g)delete g[oe];if(e.setRenderTarget(S),f=null,d=null,u=null,s=null,M=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),P!==null){let oe=P.camera;oe.fov=P.fov,oe.zoom=P.zoom,oe.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,i.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,i.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,He=null,_e=null;_.depth&&(_e=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=_.stencil?ar:js,He=_.stencil?lo:Ss);let Ve={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ki(d.textureWidth,d.textureHeight,{format:ls,type:Wi,depthTexture:new er(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ki(f.framebufferWidth,f.framebufferHeight,{format:ls,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ae(oe){for(let Pe=0;Pe<oe.removed.length;Pe++){let we=oe.removed[Pe],He=E.indexOf(we);He>=0&&(E[He]=null,w[He].disconnect(we))}for(let Pe=0;Pe<oe.added.length;Pe++){let we=oe.added[Pe],He=E.indexOf(we);if(He===-1){for(let Ve=0;Ve<w.length;Ve++)if(Ve>=E.length){E.push(we),He=Ve;break}else if(E[Ve]===null){E[Ve]=we,He=Ve;break}if(He===-1)break}let _e=w[He];_e&&_e.connect(we)}}function ee(oe,Pe){Pe===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Pe.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Pe=oe.near,we=oe.far;p.texture!==null&&(p.depthNear>0&&(Pe=p.depthNear),p.depthFar>0&&(we=p.depthFar)),V.near=L.near=C.near=Pe,V.far=L.far=C.far=we,(D!==V.near||H!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,H=V.far),V.layers.mask=oe.layers.mask|6,C.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;let He=oe.parent,_e=V.cameras;ee(V,He);for(let Ve=0;Ve<_e.length;Ve++)ee(_e[Ve],He);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&oe.isPerspectiveCamera&&(P={camera:oe,fov:oe.fov,zoom:oe.zoom}),re(oe,V,He)};function re(oe,Pe,we){we===null?oe.matrix.copy(Pe.matrixWorld):(oe.matrix.copy(we.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Pe.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Pe.projectionMatrix),oe.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Yo*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(oe){l=oe,d!==null&&(d.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(oe){return g[oe]};let le=null;function Ge(oe,Pe){if(h=Pe.getViewerPose(c||o),m=Pe,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let He=!1;we.length!==V.cameras.length&&(V.cameras.length=0,He=!0);for(let Be=0;Be<we.length;Be++){let Ye=we[Be],je=null;if(f!==null)je=f.getViewport(Ye);else{let Ce=u.getViewSubImage(d,Ye);je=Ce.viewport,Be===0&&(e.setRenderTargetTextures(M,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(M))}let ue=N[Be];ue===void 0&&(ue=new Zt,ue.layers.enable(Be),ue.viewport=new yn,N[Be]=ue),ue.matrix.fromArray(Ye.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Ye.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(je.x,je.y,je.width,je.height),Be===0&&(V.matrix.copy(ue.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),He===!0&&V.cameras.push(ue)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Be=u.getDepthInformation(we[0]);Be&&Be.isValid&&Be.texture&&p.init(Be,s.renderState)}if(_e&&_e.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let Be=0;Be<we.length;Be++){let Ye=we[Be].camera;if(Ye){let je=g[Ye];je||(je=new pl,g[Ye]=je);let ue=u.getCameraImage(Ye);je.sourceTexture=ue}}}}for(let we=0;we<w.length;we++){let He=E[we],_e=w[we];He!==null&&_e!==void 0&&_e.update(He,Pe,c||o)}le&&le(oe,Pe),Pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Pe}),m=null}let qe=new eg;qe.setAnimationLoop(Ge),this.setAnimationLoop=function(oe){le=oe},this.dispose=function(){}}},zE=new It,hg=new Bt;hg.set(-1,0,0,0,1,0,0,0,1);function kE(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Lf(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,_,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ei&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ei&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=e.get(g),S=_.envMap,M=_.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(zE.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(hg),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=S*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ei&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function GE(n,e,t,i){let s={},r={};function o(_,S){let M=S.program;i.uniformBlockBinding(_,M,s[_.id])}function a(_,S){let M=s[_.id];M===void 0&&(m(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let w=S.program;i.updateUBOMapping(_,w);let E=e.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let S=n.createBuffer(),M=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],M=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let E=0,x=M.length;E<x;E++){let v=M[E];if(Array.isArray(v))for(let P=0,C=v.length;P<C;P++)h(v[P],E,P,w);else h(v,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,S,M,w){if(d(_,S,M,w)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let v=0;for(let P=0;P<x.length;P++){let C=x[P],L=y(C,!0);u(C,_.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}function u(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function d(_,S,M,w){let E=_.value,x=S+"_"+M;if(Array.isArray(E)){w[x]===void 0&&(w[x]=[]);let v=w[x],P=!1;for(let C=0;C<E.length;C++)f(E[C],v,C)===!0&&(P=!0);return P}return f(E,w,x)}function f(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{let w=S[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function m(_){let S=_.uniforms,M=0,w=16;for(let x=0,v=S.length;x<v;x++){let P=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,L=P.length;C<L;C++){let N=P[C],V=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(S[x])||Array.isArray(N.value),H=M;for(let G=0,ae=V.length;G<ae;G++){let ee=V[G],re=y(ee,D),le=M%w,Ge=le%re.boundary,qe=le+Ge;M+=Ge,qe!==0&&w-qe<re.storage&&(M+=w-qe),G===0&&(H=M),M+=re.storage}let $=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new $((M-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let E=M%w;return E>0&&(M+=w-E),_.__size=M,_.__cache={},this}function y(_,S){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let S=_.target;S.removeEventListener("dispose",p),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var VE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hs=null;function WE(){return Hs===null&&(Hs=new jo(VE,16,16,Lr,Ts),Hs.name="DFG_LUT",Hs.minFilter=ci,Hs.magFilter=ci,Hs.wrapS=rs,Hs.wrapT=rs,Hs.generateMipmaps=!1,Hs.needsUpdate=!0),Hs}var Tu=class{constructor(e={}){let{canvas:t=vm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Wi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=f,p=new Set([Wh,Vh,Gh]),g=new Set([Wi,Ss,la,lo,Bh,zh]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,E=null,x=[],v=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,N=null,V=null,D=null,H=null;this._outputColorSpace=Qt;let $=0,G=0,ae=null,ee=-1,re=null,le=new yn,Ge=new yn,qe=null,oe=new Se(0),Pe=0,we=t.width,He=t.height,_e=1,Ve=null,ft=null,Be=new yn(0,0,we,He),Ye=new yn(0,0,we,He),je=!1,ue=new Rr,Ce=new xh,Ee=!1,Ze=!1,me=new It,be=new z,Le=new yn,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function $e(){return ae===null?_e:1}let O=i;function yt(T,A){return t.getContext(T,A)}let ht,rt,Oe,J,K,ie,R,b,k,de,se,ce,fe,j,U,te,I,B,X,he,xe,pe,ke;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){let A="webgl2";if(O=yt(A,T),O===null)throw yt(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(T){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ut("WebGLRenderer: "+T.message),T}function Je(){ht=new tv(O),ht.init(),xe=new FE(O,ht),rt=new W_(O,ht,e,xe),Oe=new UE(O,ht),rt.reversedDepthBuffer&&d&&Oe.buffers.depth.setReversed(!0),V=O.createFramebuffer(),D=O.createFramebuffer(),H=O.createFramebuffer(),J=new sv(O),K=new vE,ie=new HE(O,ht,Oe,K,rt,xe,J),R=new ev(C),b=new o1(O),pe=new G_(O,b),k=new nv(O,b,J,pe),de=new ov(O,k,b,pe,J),B=new rv(O,rt,ie),U=new X_(K),se=new _E(C,R,ht,rt,pe,U),ce=new kE(C,K),fe=new bE,j=new CE(ht),I=new k_(C,R,Oe,de,m,l),te=new NE(C,de,rt),ke=new GE(O,J,rt,Oe),X=new V_(O,ht,J),he=new iv(O,ht,J),J.programs=se.programs,C.capabilities=rt,C.extensions=ht,C.properties=K,C.renderLists=fe,C.shadowMap=te,C.state=Oe,C.info=J}y!==Wi&&(P=new lv(y,t.width,t.height,a,s,r));let Ie=new Xf(C,O);this.xr=Ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=ht.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ht.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(T){T!==void 0&&(_e=T,this.setSize(we,He,!1))},this.getSize=function(T){return T.set(we,He)},this.setSize=function(T,A,F=!0){if(Ie.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}we=T,He=A,t.width=Math.floor(T*_e),t.height=Math.floor(A*_e),F===!0&&(t.style.width=T+"px",t.style.height=A+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,A)},this.getDrawingBufferSize=function(T){return T.set(we*_e,He*_e).floor()},this.setDrawingBufferSize=function(T,A,F){we=T,He=A,_e=F,t.width=Math.floor(T*F),t.height=Math.floor(A*F),this.setViewport(0,0,T,A)},this.setEffects=function(T){if(y===Wi){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let A=0;A<T.length;A++)if(T[A].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(le)},this.getViewport=function(T){return T.copy(Be)},this.setViewport=function(T,A,F,W){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,A,F,W),Oe.viewport(le.copy(Be).multiplyScalar($e()).round())},this.getScissor=function(T){return T.copy(Ye)},this.setScissor=function(T,A,F,W){T.isVector4?Ye.set(T.x,T.y,T.z,T.w):Ye.set(T,A,F,W),Oe.scissor(Ge.copy(Ye).multiplyScalar($e()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(T){Oe.setScissorTest(je=T)},this.setOpaqueSort=function(T){Ve=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(T=!0,A=!0,F=!0){let W=0;if(T){let q=!1;if(ae!==null){let ye=ae.texture.format;q=p.has(ye)}if(q){let ye=ae.texture.type,Me=g.has(ye),Ne=I.getClearColor(),ze=I.getClearAlpha(),it=Ne.r,_t=Ne.g,St=Ne.b;Me?(_[0]=it,_[1]=_t,_[2]=St,_[3]=ze,O.clearBufferuiv(O.COLOR,0,_)):(S[0]=it,S[1]=_t,S[2]=St,S[3]=ze,O.clearBufferiv(O.COLOR,0,S))}else W|=O.COLOR_BUFFER_BIT}A&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),I.dispose(),fe.dispose(),j.dispose(),ie.dispose(),K.dispose(),R.dispose(),de.dispose(),k.dispose(),pe.dispose(),ke.dispose(),se.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",Hn),Ie.removeEventListener("sessionend",Fn),An.stop()};function Ke(T){T.preventDefault(),rl("WebGLRenderer: Context Lost."),L=!0}function ot(){rl("WebGLRenderer: Context Restored."),L=!1;let T=J.autoReset,A=te.enabled,F=te.autoUpdate,W=te.needsUpdate,q=te.type;Je(),J.autoReset=T,te.enabled=A,te.autoUpdate=F,te.needsUpdate=W,te.type=q}function ge(T){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xe(T){let A=T.target;A.removeEventListener("dispose",Xe),gt(A)}function gt(T){cn(T),K.remove(T)}function cn(T){let A=K.get(T).programs;A!==void 0&&(A.forEach(function(F){se.releaseProgram(F)}),T.isShaderMaterial&&se.releaseShaderCache(T))}this.renderBufferDirect=function(T,A,F,W,q,ye){A===null&&(A=st);let Me=q.isMesh&&q.matrixWorld.determinantAffine()<0,Ne=Pi(T,A,F,W,q);Oe.setMaterial(W,Me);let ze=F.index,it=1;if(W.wireframe===!0){if(ze=k.getWireframeAttribute(F),ze===void 0)return;it=2}let _t=F.drawRange,St=F.attributes.position,tt=_t.start*it,Ot=(_t.start+_t.count)*it;ye!==null&&(tt=Math.max(tt,ye.start*it),Ot=Math.min(Ot,(ye.start+ye.count)*it)),ze!==null?(tt=Math.max(tt,0),Ot=Math.min(Ot,ze.count)):St!=null&&(tt=Math.max(tt,0),Ot=Math.min(Ot,St.count));let pn=Ot-tt;if(pn<0||pn===1/0)return;pe.setup(q,W,Ne,F,ze);let ut,Mt=X;if(ze!==null&&(ut=b.get(ze),Mt=he,Mt.setIndex(ut)),q.isMesh)W.wireframe===!0?(Oe.setLineWidth(W.wireframeLinewidth*$e()),Mt.setMode(O.LINES)):Mt.setMode(O.TRIANGLES);else if(q.isLine){let kt=W.linewidth;kt===void 0&&(kt=1),Oe.setLineWidth(kt*$e()),q.isLineSegments?Mt.setMode(O.LINES):q.isLineLoop?Mt.setMode(O.LINE_LOOP):Mt.setMode(O.LINE_STRIP)}else q.isPoints?Mt.setMode(O.POINTS):q.isSprite&&Mt.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))Mt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let kt=q._multiDrawStarts,Qe=q._multiDrawCounts,Wn=q._multiDrawCount,Z=ze?b.get(ze).bytesPerElement:1,Q=K.get(W).currentProgram.getUniforms();for(let Re=0;Re<Wn;Re++)Q.setValue(O,"_gl_DrawID",Re),Mt.render(kt[Re]/Z,Qe[Re])}else if(q.isInstancedMesh)Mt.renderInstances(tt,pn,q.count);else if(F.isInstancedBufferGeometry){let kt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Qe=Math.min(F.instanceCount,kt);Mt.renderInstances(tt,pn,Qe)}else Mt.render(tt,pn)};function on(T,A,F,W){N!==null&&T.isNodeMaterial&&N.setObject(W,T),Ee===!0&&U.setState(T,F,!1),T.transparent===!0&&T.side===sn&&T.forceSinglePass===!1?(T.side=ei,T.needsUpdate=!0,tn(T,A,W),T.side=Ir,T.needsUpdate=!0,tn(T,A,W),T.side=sn):tn(T,A,W)}this.compile=function(T,A,F=null){F===null&&(F=T),N!==null&&N.renderStart(T,A,F),E=j.get(F),E.init(A),v.push(E),F.traverseVisible(function(q){q.isLight&&q.layers.test(A.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),T!==F&&T.traverseVisible(function(q){q.isLight&&q.layers.test(A.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),Ze=this.localClippingEnabled,Ee=U.init(this.clippingPlanes,Ze),Ee===!0&&U.setGlobalState(this.clippingPlanes,A),N!==null&&te.render(E.state.shadowsArray,F,A);let W=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ye=q.material;if(ye)if(Array.isArray(ye))for(let Me=0;Me<ye.length;Me++){let Ne=ye[Me];on(Ne,F,A,q),W.add(Ne)}else on(ye,F,A,q),W.add(ye)}),E=v.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(T,A,F=null){let W=this.compile(T,A,F);return new Promise(q=>{function ye(){if(W.forEach(function(Me){let ze=K.get(Me).currentProgram;(ze===void 0||ze.isReady())&&W.delete(Me)}),W.size===0){q(T);return}setTimeout(ye,10)}ht.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let vt=null;function gi(T){vt&&vt(T)}function Hn(){An.stop()}function Fn(){An.start()}let An=new eg;An.setAnimationLoop(gi),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(T){vt=T,Ie.setAnimationLoop(T),T===null?An.stop():An.start()},Ie.addEventListener("sessionstart",Hn),Ie.addEventListener("sessionend",Fn),this.render=function(T,A){if(A!==void 0&&A.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(T,A);let F=Ie.enabled===!0&&Ie.isPresenting===!0,W=P!==null&&(ae===null||F)&&P.begin(C,ae);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(A),A=Ie.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,A,ae),E=j.get(T,v.length),E.init(A),E.state.textureUnits=ie.getTextureUnits(),v.push(E),me.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?Ce.setFromArrayCamera(A):ue.setFromProjectionMatrix(me,os,A.reversedDepth),Ze=this.localClippingEnabled,Ee=U.init(this.clippingPlanes,Ze),w=fe.get(T,x.length),w.init(),x.push(w),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let Me=C.xr.getDepthSensingMesh();Me!==null&&Te(Me,A,-1/0,C.sortObjects)}Te(T,A,0,C.sortObjects),w.finish(),N!==null&&N.updateLights(E.state.lightsArray),C.sortObjects===!0&&w.sort(Ve,ft),nt=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,nt&&I.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&U.beginShadows();let q=E.state.shadowsArray;if(te.render(q,T,A),Ee===!0&&U.endShadows(),(W&&P.hasRenderPass())===!1){let Me=w.opaque,Ne=w.transmissive;if(E.setupLights(),A.isArrayCamera){let ze=A.cameras;if(Ne.length>0)for(let it=0,_t=ze.length;it<_t;it++){let St=ze[it];lt(Me,Ne,T,St)}nt&&I.render(T);for(let it=0,_t=ze.length;it<_t;it++){let St=ze[it];Ae(w,T,St,St.viewport)}}else Ne.length>0&&lt(Me,Ne,T,A),nt&&I.render(T),Ae(w,T,A)}ae!==null&&G===0&&(ie.updateMultisampleRenderTarget(ae),ie.updateRenderTargetMipmap(ae)),W&&P.end(C),T.isScene===!0&&T.onAfterRender(C,T,A),pe.resetDefaultState(),ee=-1,re=null,v.pop(),v.length>0?(E=v[v.length-1],ie.setTextureUnits(E.state.textureUnits),Ee===!0&&U.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,N!==null&&N.renderEnd()};function Te(T,A,F,W){if(T.visible===!1)return;if(T.layers.test(A.layers)){if(T.isGroup)F=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(A);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let Me=A.isArrayCamera?Ce:ue;if(!T.frustumCulled||T.intersectsFrustum(Me)){W&&Le.setFromMatrixPosition(T.matrixWorld).applyMatrix4(me);let Ne=de.update(T),ze=T.material;ze.visible&&w.push(T,Ne,ze,F,Le.z,null,A)}}else if(T.isMesh||T.isLine||T.isPoints){let Me=A.isArrayCamera?Ce:ue;if(!T.frustumCulled||T.intersectsFrustum(Me)){let Ne=de.update(T),ze=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Le.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Le.copy(Ne.boundingSphere.center)),Le.applyMatrix4(T.matrixWorld).applyMatrix4(me)),Array.isArray(ze)){let it=Ne.groups;for(let _t=0,St=it.length;_t<St;_t++){let tt=it[_t],Ot=ze[tt.materialIndex];Ot&&Ot.visible&&w.push(T,Ne,Ot,F,Le.z,tt,A)}}else ze.visible&&w.push(T,Ne,ze,F,Le.z,null,A)}}}let ye=T.children;for(let Me=0,Ne=ye.length;Me<Ne;Me++)Te(ye[Me],A,F,W)}function Ae(T,A,F,W){let{opaque:q,transmissive:ye,transparent:Me}=T;E.setupLightsView(F),Ee===!0&&U.setGlobalState(C.clippingPlanes,F),W&&Oe.viewport(le.copy(W)),q.length>0&&xt(q,A,F),ye.length>0&&xt(ye,A,F),Me.length>0&&xt(Me,A,F),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function lt(T,A,F,W){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let tt=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new Ki(1,1,{generateMipmaps:!0,type:tt?Ts:Wi,minFilter:or,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let ye=E.state.transmissionRenderTarget[W.id],Me=W.viewport||le;ye.setSize(Me.z*C.transmissionResolutionScale,Me.w*C.transmissionResolutionScale);let Ne=C.getRenderTarget(),ze=C.getActiveCubeFace(),it=C.getActiveMipmapLevel();C.setRenderTarget(ye),C.getClearColor(oe),Pe=C.getClearAlpha(),Pe<1&&C.setClearColor(16777215,.5),C.clear(),nt&&I.render(F);let _t=C.toneMapping;C.toneMapping=Us;let St=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Ee===!0&&U.setGlobalState(C.clippingPlanes,W),xt(T,F,W),ie.updateMultisampleRenderTarget(ye),ie.updateRenderTargetMipmap(ye),ht.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Ot=0,pn=A.length;Ot<pn;Ot++){let ut=A[Ot],{object:Mt,geometry:kt,material:Qe,group:Wn}=ut;if(Qe.side===sn&&Mt.layers.test(W.layers)){let Z=Qe.side;Qe.side=ei,Qe.needsUpdate=!0,wt(Mt,F,W,kt,Qe,Wn),Qe.side=Z,Qe.needsUpdate=!0,tt=!0}}tt===!0&&(ie.updateMultisampleRenderTarget(ye),ie.updateRenderTargetMipmap(ye))}C.setRenderTarget(Ne,ze,it),C.setClearColor(oe,Pe),St!==void 0&&(W.viewport=St),C.toneMapping=_t}function xt(T,A,F){let W=A.isScene===!0?A.overrideMaterial:null;for(let q=0,ye=T.length;q<ye;q++){let Me=T[q],{object:Ne,geometry:ze,group:it}=Me,_t=Me.material;_t.allowOverride===!0&&W!==null&&(_t=W),Ne.layers.test(F.layers)&&wt(Ne,A,F,ze,_t,it)}}function wt(T,A,F,W,q,ye){N!==null&&q.isNodeMaterial&&N.setObject(T,q),T.onBeforeRender(C,A,F,W,q,ye),T.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(C,A,F,W,T,ye),q.transparent===!0&&q.side===sn&&q.forceSinglePass===!1?(q.side=ei,q.needsUpdate=!0,C.renderBufferDirect(F,A,W,q,T,ye),q.side=Ir,q.needsUpdate=!0,C.renderBufferDirect(F,A,W,q,T,ye),q.side=sn):C.renderBufferDirect(F,A,W,q,T,ye),T.onAfterRender(C,A,F,W,q,ye)}function et(T){let A=0;for(let F of T)F.texture!==null&&A++;return A}function tn(T,A,F){A.isScene!==!0&&(A=st);let W=K.get(T),q=E.state.lights,ye=E.state.shadowsArray,Me=q.state.version,Ne=se.getParameters(T,q.state,ye,A,F,E.state.lightProbeGridArray),ze=se.getProgramCacheKey(Ne),it=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?A.environment:null,W.fog=A.fog;let _t=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=R.get(T.envMap||W.environment,_t),W.envMapRotation=W.environment!==null&&T.envMap===null?A.environmentRotation:T.envMapRotation,it===void 0&&(T.addEventListener("dispose",Xe),it=new Map,W.programs=it,W.programVariants=new Map);let St=it.get(ze);if(St!==void 0){if(W.currentProgram===St&&W.lightsStateVersion===Me)return li(T,Ne),St}else Ne.uniforms=se.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,F,Ne),T.onBeforeCompile(Ne,C),St=se.acquireProgram(Ne,ze),it.set(ze,St),W.uniforms=Ne.uniforms;let tt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(tt.clippingPlanes=U.uniform),li(T,Ne),W.needsLights=ne(T),W.lightsStateVersion=Me,W.needsLights&&(tt.ambientLightColor.value=q.state.ambient,tt.lightProbe.value=q.state.probe,tt.sunLights.value=q.state.sun,tt.sunLightShadows.value=q.state.sunShadow,tt.directionalLights.value=q.state.directional,tt.directionalLightShadows.value=q.state.directionalShadow,tt.spotLights.value=q.state.spot,tt.spotLightShadows.value=q.state.spotShadow,tt.rectAreaLights.value=q.state.rectArea,tt.ltc_1.value=q.state.rectAreaLTC1,tt.ltc_2.value=q.state.rectAreaLTC2,tt.pointLights.value=q.state.point,tt.pointLightShadows.value=q.state.pointShadow,tt.hemisphereLights.value=q.state.hemi,tt.sunShadowMatrix.value=q.state.sunShadowMatrix,tt.sunShadowCascade.value=q.state.sunShadowCascade,tt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,tt.spotLightMatrix.value=q.state.spotLightMatrix,tt.spotLightMap.value=q.state.spotLightMap,tt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=et(E.state.lightProbeGridArray),W.currentProgram=St,W.uniformsList=null,St}function Bn(T,A,F,W,q){let ye=K.get(T),Me=ye.currentProgram.id+","+W+","+q,Ne=ye.programVariants.get(Me);return Ne===void 0?(Ne=tn(T,A,F),ye.programVariants.set(Me,Ne)):(ye.currentProgram=Ne,ye.uniformsList=null,ye.outputColorSpace=W,ye.toneMapping=q),Ne}function Vn(T){if(T.uniformsList===null){let A=T.currentProgram.getUniforms();T.uniformsList=ua.seqWithValue(A.seq,T.uniforms)}return T.uniformsList}function li(T,A){let F=K.get(T);F.outputColorSpace=A.outputColorSpace,F.batching=A.batching,F.batchingColor=A.batchingColor,F.instancing=A.instancing,F.instancingColor=A.instancingColor,F.instancingMorph=A.instancingMorph,F.skinning=A.skinning,F.morphTargets=A.morphTargets,F.morphNormals=A.morphNormals,F.morphColors=A.morphColors,F.morphTargetsCount=A.morphTargetsCount,F.numClippingPlanes=A.numClippingPlanes,F.numIntersection=A.numClipIntersection,F.vertexAlphas=A.vertexAlphas,F.vertexTangents=A.vertexTangents,F.toneMapping=A.toneMapping}function Pi(T,A,F,W,q){A.isScene!==!0&&(A=st),ie.resetTextureUnits();let ye=A.fog,Me=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?A.environment:null,Ne=ae===null?C.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:jt.workingColorSpace,ze=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,it=R.get(W.envMap||Me,ze),_t=W.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,St=!!F.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),tt=!!F.morphAttributes.position,Ot=!!F.morphAttributes.normal,pn=!!F.morphAttributes.color,ut=Us;W.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ut=C.toneMapping);let Mt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,kt=Mt!==void 0?Mt.length:0,Qe=K.get(W),Wn=E.state.lights;if(Ee===!0&&(Ze===!0||T!==re)){let Wt=T===re&&W.id===ee;U.setState(W,T,Wt)}let Z=!1,Q=!1;W.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Wn.state.version||q.isBatchedMesh&&Qe.batching===!1||!q.isBatchedMesh&&Qe.batching===!0||q.isBatchedMesh&&Qe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Qe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Qe.instancing===!1||!q.isInstancedMesh&&Qe.instancing===!0||q.isSkinnedMesh&&Qe.skinning===!1||!q.isSkinnedMesh&&Qe.skinning===!0||q.isInstancedMesh&&Qe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Qe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Qe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Qe.instancingMorph===!1&&q.morphTexture!==null||Qe.envMap!==it||W.fog===!0&&Qe.fog!==ye||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==U.numPlanes||Qe.numIntersection!==U.numIntersection)||Qe.vertexAlphas!==_t||Qe.vertexTangents!==St||Qe.morphTargets!==tt||Qe.morphNormals!==Ot||Qe.morphColors!==pn||Qe.morphTargetsCount!==kt||Qe.numLightProbeGrids!==et(E.state.lightProbeGridArray)?Z=!0:(Qe.outputColorSpace!==Ne||Qe.toneMapping!==ut)&&(Q=!0):(Z=!0,Qe.__version=W.version);let Re=Qe.currentProgram;(Z===!0||Q===!0)&&(Re=Q===!0?Bn(W,A,q,Ne,ut):tn(W,A,q),N&&W.isNodeMaterial&&N.onUpdateProgram(W,Re,Qe));let Ue=!1,dt=!1,Tt=!1,at=Re.getUniforms(),Pt=Qe.uniforms;if(Oe.useProgram(Re.program)&&(Ue=!0,dt=!0,Tt=!0),W.id!==ee&&(ee=W.id,dt=!0),Ue||re!==T){Oe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),at.setValue(O,"projectionMatrix",T.projectionMatrix),at.setValue(O,"viewMatrix",T.matrixWorldInverse);let gn=at.map.cameraPosition;gn!==void 0&&gn.setValue(O,be.setFromMatrixPosition(T.matrixWorld)),rt.logarithmicDepthBuffer&&at.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&at.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),re!==T&&(re=T,dt=!0,Tt=!0)}if(Qe.needsLights&&(Wn.state.sunShadowMap.length>0&&at.setValue(O,"sunShadowMap",Wn.state.sunShadowMap,ie),Wn.state.directionalShadowMap.length>0&&at.setValue(O,"directionalShadowMap",Wn.state.directionalShadowMap,ie),Wn.state.spotShadowMap.length>0&&at.setValue(O,"spotShadowMap",Wn.state.spotShadowMap,ie),Wn.state.pointShadowMap.length>0&&at.setValue(O,"pointShadowMap",Wn.state.pointShadowMap,ie)),q.isSkinnedMesh){at.setOptional(O,q,"bindMatrix"),at.setOptional(O,q,"bindMatrixInverse");let Wt=q.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),at.setValue(O,"boneTexture",Wt.boneTexture,ie))}q.isBatchedMesh&&(at.setOptional(O,q,"batchingTexture"),at.setValue(O,"batchingTexture",q._matricesTexture,ie),at.setOptional(O,q,"batchingIdTexture"),at.setValue(O,"batchingIdTexture",q._indirectTexture,ie),at.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&at.setValue(O,"batchingColorTexture",q._colorsTexture,ie));let mn=F.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&B.update(q,F,Re),(dt||Qe.receiveShadow!==q.receiveShadow)&&(Qe.receiveShadow=q.receiveShadow,at.setValue(O,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&A.environment!==null&&(Pt.envMapIntensity.value=A.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=WE()),dt){if(at.setValue(O,"toneMappingExposure",C.toneMappingExposure),Qe.needsLights&&We(Pt,Tt),ye&&W.fog===!0&&ce.refreshFogUniforms(Pt,ye),ce.refreshMaterialUniforms(Pt,W,_e,He,E.state.transmissionRenderTarget[T.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let Wt=M,gn=0;for(let Dt of E.state.lightProbeGridArray)Dt.texture!==null&&(Wt.textures[gn]=Dt.texture,Wt.min[gn]=Dt.boundingBox.min,Wt.max[gn]=Dt.boundingBox.max,Wt.resolution[gn]=Dt.resolution,gn++);for(let Dt in Wt)Wt[Dt].length=gn;Pt.probesSH.value=Wt.textures,Pt.probesMin.value=Wt.min,Pt.probesMax.value=Wt.max,Pt.probesResolution.value=Wt.resolution}ua.upload(O,Vn(Qe),Pt,ie)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ua.upload(O,Vn(Qe),Pt,ie),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&at.setValue(O,"center",q.center),at.setValue(O,"modelViewMatrix",q.modelViewMatrix),at.setValue(O,"normalMatrix",q.normalMatrix),at.setValue(O,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Wt=W.uniformsGroups;for(let gn=0,Dt=Wt.length;gn<Dt;gn++){let Zn=Wt[gn];ke.update(Zn,Re),ke.bind(Zn,Re)}}return Re}function We(T,A){T.ambientLightColor.needsUpdate=A,T.lightProbe.needsUpdate=A,T.sunLights.needsUpdate=A,T.sunLightShadows.needsUpdate=A,T.directionalLights.needsUpdate=A,T.directionalLightShadows.needsUpdate=A,T.pointLights.needsUpdate=A,T.pointLightShadows.needsUpdate=A,T.spotLights.needsUpdate=A,T.spotLightShadows.needsUpdate=A,T.rectAreaLights.needsUpdate=A,T.hemisphereLights.needsUpdate=A}function ne(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(T,A,F){let W=K.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),K.get(T.texture).__webglTexture=A,K.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:F,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,A){let F=K.get(T);F.__webglFramebuffer=A,F.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(T,A=0,F=0){ae=T,$=A,G=F;let W=null,q=!1,ye=!1;if(T){let Ne=K.get(T);if(Ne.__useDefaultFramebuffer!==void 0){Oe.bindFramebuffer(O.FRAMEBUFFER,Ne.__webglFramebuffer),le.copy(T.viewport),Ge.copy(T.scissor),qe=T.scissorTest,Oe.viewport(le),Oe.scissor(Ge),Oe.setScissorTest(qe),ee=-1;return}else if(Ne.__webglFramebuffer===void 0)ie.setupRenderTarget(T);else if(Ne.__hasExternalTextures)ie.rebindTextures(T,K.get(T.texture).__webglTexture,K.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let _t=T.depthTexture;if(Ne.__boundDepthTexture!==_t){if(_t!==null&&K.has(_t)&&(T.width!==_t.image.width||T.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(T)}}let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ye=!0);let it=K.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(it[A])?W=it[A][F]:W=it[A],q=!0):T.samples>0&&ie.useMultisampledRTT(T)===!1?W=K.get(T).__webglMultisampledFramebuffer:Array.isArray(it)?W=it[F]:W=it,le.copy(T.viewport),Ge.copy(T.scissor),qe=T.scissorTest}else le.copy(Be).multiplyScalar(_e).floor(),Ge.copy(Ye).multiplyScalar(_e).floor(),qe=je;if(F!==0&&(W=V),Oe.bindFramebuffer(O.FRAMEBUFFER,W)&&Oe.drawBuffers(T,W),Oe.viewport(le),Oe.scissor(Ge),Oe.setScissorTest(qe),q){let Ne=K.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+A,Ne.__webglTexture,F)}else if(ye){let Ne=A;for(let ze=0;ze<T.textures.length;ze++){let it=K.get(T.textures[ze]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ze,it.__webglTexture,F,Ne)}}else if(T!==null&&F!==0){let Ne=K.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ne.__webglTexture,F)}ee=-1};function Y(T){let A=K.get(T);return(A.__readFormat!==T.format||A.__readType!==T.type)&&(A.__readFormat=T.format,A.__readType=T.type,A.__formatReadable=rt.textureFormatReadable(T.format),A.__typeReadable=rt.textureTypeReadable(T.type)),A}this.readRenderTargetPixels=function(T,A,F,W,q,ye,Me,Ne=0){if(!(T&&T.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=K.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(ze=ze[Me],Array.isArray(ze)&&(ze=ze[0])),ze){Oe.bindFramebuffer(O.FRAMEBUFFER,ze);try{let it=T.textures[Ne],_t=it.format,St=it.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ne);let tt=Y(it);if(tt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=T.width-W&&F>=0&&F<=T.height-q&&O.readPixels(A,F,W,q,xe.convert(_t),xe.convert(St),ye)}finally{let it=ae!==null?K.get(ae).__webglFramebuffer:null;Oe.bindFramebuffer(O.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(T,A,F,W,q,ye,Me,Ne=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=K.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(ze=ze[Me],Array.isArray(ze)&&(ze=ze[0])),ze)if(A>=0&&A<=T.width-W&&F>=0&&F<=T.height-q){Oe.bindFramebuffer(O.FRAMEBUFFER,ze);let it=T.textures[Ne],_t=it.format,St=it.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ne);let tt=Y(it);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ot),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(A,F,W,q,xe.convert(_t),xe.convert(St),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let pn=ae!==null?K.get(ae).__webglFramebuffer:null;Oe.bindFramebuffer(O.FRAMEBUFFER,pn);let ut=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await bm(O,ut,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ot),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ot),O.deleteSync(ut),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,A=null,F=0){let W=Math.pow(2,-F),q=Math.floor(T.image.width*W),ye=Math.floor(T.image.height*W),Me=A!==null?A.x:0,Ne=A!==null?A.y:0;ie.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,F,0,0,Me,Ne,q,ye),Oe.unbindTexture()},this.copyTextureToTexture=function(T,A,F=null,W=null,q=0,ye=0){let Me,Ne,ze,it,_t,St,tt,Ot,pn,ut=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(F!==null)Me=F.max.x-F.min.x,Ne=F.max.y-F.min.y,ze=F.isBox3?F.max.z-F.min.z:1,it=F.min.x,_t=F.min.y,St=F.isBox3?F.min.z:0;else{let at=Math.pow(2,-q);Me=Math.floor(ut.width*at),Ne=Math.floor(ut.height*at),T.isDataArrayTexture?ze=ut.depth:T.isData3DTexture?ze=Math.floor(ut.depth*at):ze=1,it=0,_t=0,St=0}W!==null?(tt=W.x,Ot=W.y,pn=W.z):(tt=0,Ot=0,pn=0);let Mt=xe.convert(A.format),kt=xe.convert(A.type),Qe;A.isData3DTexture?(ie.setTexture3D(A,0),Qe=O.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(ie.setTexture2DArray(A,0),Qe=O.TEXTURE_2D_ARRAY):(ie.setTexture2D(A,0),Qe=O.TEXTURE_2D),Oe.activeTexture(O.TEXTURE0),Oe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,A.flipY),Oe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),Oe.pixelStorei(O.UNPACK_ALIGNMENT,A.unpackAlignment);let Wn=Oe.getParameter(O.UNPACK_ROW_LENGTH),Z=Oe.getParameter(O.UNPACK_IMAGE_HEIGHT),Q=Oe.getParameter(O.UNPACK_SKIP_PIXELS),Re=Oe.getParameter(O.UNPACK_SKIP_ROWS),Ue=Oe.getParameter(O.UNPACK_SKIP_IMAGES);Oe.pixelStorei(O.UNPACK_ROW_LENGTH,ut.width),Oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ut.height),Oe.pixelStorei(O.UNPACK_SKIP_PIXELS,it),Oe.pixelStorei(O.UNPACK_SKIP_ROWS,_t),Oe.pixelStorei(O.UNPACK_SKIP_IMAGES,St);let dt=T.isDataArrayTexture||T.isData3DTexture,Tt=A.isDataArrayTexture||A.isData3DTexture;if(T.isDepthTexture){let at=K.get(T),Pt=K.get(A),mn=K.get(at.__renderTarget),Wt=K.get(Pt.__renderTarget);Oe.bindFramebuffer(O.READ_FRAMEBUFFER,mn.__webglFramebuffer),Oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let gn=0;gn<ze;gn++)dt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,K.get(T).__webglTexture,q,St+gn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,K.get(A).__webglTexture,ye,pn+gn)),O.blitFramebuffer(it,_t,it+Me,_t+Ne,tt,Ot,tt+Me,Ot+Ne,O.DEPTH_BUFFER_BIT,O.NEAREST);Oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||K.has(T)){let at=K.get(T),Pt=K.get(A);Oe.bindFramebuffer(O.READ_FRAMEBUFFER,D),Oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let mn=0;mn<ze;mn++)dt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,at.__webglTexture,q,St+mn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,at.__webglTexture,q),Tt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.__webglTexture,ye,pn+mn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pt.__webglTexture,ye),q!==0?O.blitFramebuffer(it,_t,it+Me,_t+Ne,tt,Ot,tt+Me,Ot+Ne,O.COLOR_BUFFER_BIT,O.NEAREST):Tt?O.copyTexSubImage3D(Qe,ye,tt,Ot,pn+mn,it,_t,Me,Ne):O.copyTexSubImage2D(Qe,ye,tt,Ot,it,_t,Me,Ne);Oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Tt?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Qe,ye,tt,Ot,pn,Me,Ne,ze,Mt,kt,ut.data):A.isCompressedArrayTexture?O.compressedTexSubImage3D(Qe,ye,tt,Ot,pn,Me,Ne,ze,Mt,ut.data):O.texSubImage3D(Qe,ye,tt,Ot,pn,Me,Ne,ze,Mt,kt,ut):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,tt,Ot,Me,Ne,Mt,kt,ut.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,tt,Ot,ut.width,ut.height,Mt,ut.data):O.texSubImage2D(O.TEXTURE_2D,ye,tt,Ot,Me,Ne,Mt,kt,ut);Oe.pixelStorei(O.UNPACK_ROW_LENGTH,Wn),Oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Z),Oe.pixelStorei(O.UNPACK_SKIP_PIXELS,Q),Oe.pixelStorei(O.UNPACK_SKIP_ROWS,Re),Oe.pixelStorei(O.UNPACK_SKIP_IMAGES,Ue),ye===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&O.generateMipmap(Qe),Oe.unbindTexture()},this.initRenderTarget=function(T){K.get(T).__webglFramebuffer===void 0&&ie.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ie.setTextureCube(T,0):T.isData3DTexture?ie.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ie.setTexture2DArray(T,0):ie.setTexture2D(T,0),Oe.unbindTexture()},this.resetState=function(){$=0,G=0,ae=null,Oe.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=jt._getUnpackColorSpace()}};var XE=Math.PI*2,Au=()=>({y:0,x:0,rx:0,ry:0,rz:0,sq:0,t:[0,0,0],tp:[0,0,0],h:[0,0,0],hp:[0,0,0],lh:[-.56,.06,.1],rh:[.56,.06,.1],lhs:"t",rhs:"t",le:[-1,0,-.5],re:[1,0,-.5],lf:[-.23,.12,.07],rf:[.23,.12,.07],lfr:[0,-.2,0],rfr:[0,.2,0],lk:[-.2,.3,1],rk:[.2,.3,1],point:0}),Jn=n=>e=>{let t=(e%4+4)%4,i=(o,a=0)=>Math.sin(XE*(o*t/4+a)),s=o=>{let a=o*t/4%1;return 4*a*(1-a)},r=(o,a)=>{let l=Math.min(1,Math.max(0,(t-o)/(a-o)));return l*l*(3-2*l)};return Object.assign(Au(),n({t,S:i,hop:s,ease:r}))},pa=[{id:"happy",name:"Happy",face:{eyes:"arc",mouth:"open"},fx:["sparkL"],pose:Jn(({S:n})=>({sq:.025*n(4),h:[.02*n(4),0,.09*n(2)],t:[0,0,.04*n(2)],hp:[0,.015*n(4,-.1),0],lh:[-.58-.04*n(2),.09+.05*n(4),.1],rh:[.58-.04*n(2),.09+.05*n(4),.1]}))},{id:"excited",name:"Excited",face:{eyes:"chev",mouth:"laugh"},fx:["sparkR","waves"],pose:Jn(({S:n,hop:e})=>{let t=e(5),i=Math.min(1,t*1.6);return{y:.5*t,sq:.1*t-.1*Math.max(0,1-t*4),rz:.06*n(2.5*2/5*1),h:[-.06,0,-.1+.06*n(5)],t:[-.05,0,.03*n(5)],lh:[-.76,.66+.1*n(10),.46],rh:[.76,.66+.1*n(10,.5),.46],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12-.05*i,.1+.16*i],rf:[.28,.12+.05*i,.05-.1*i],lfr:[-.75*i,-.2,0],rfr:[.5*i,.25,0]}})},{id:"laughing",name:"Laughing",face:{eyes:"chev",mouth:"laugh"},fx:["sparkL","sparkR"],pose:Jn(({S:n})=>({tp:[0,-.15+.02*n(12),-.05],t:[-.16+.05*n(12),0,.05*n(2)],rz:.05*n(2),sq:.02*n(12,.25),h:[-.16+.07*n(12,.1),0,.22+.06*n(2)],hp:[0,.02*n(12),0],lh:[-.5,-.02,.28],rh:[.1,.22+.03*n(12),.5],re:[1,-.2,.2],lf:[-.3,.2,.52],rf:[.32,.2+.04*Math.max(0,n(6)),.52],lfr:[-1.25,-.25,0],rfr:[-1.25,.25,0]}))},{id:"winking",name:"Winking",face:{eyes:"wink",mouth:"smile"},fx:["sparkPoint"],pose:Jn(({S:n})=>({sq:.015*n(4),t:[0,.1,-.04],h:[.02,.08,-.1+.05*n(2)],rh:[.8,.42+.03*n(4),.45],re:[.6,-1,0],point:1,lh:[-.56,.08,.08]}))},{id:"cool",name:"Cool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:["star"],pose:Jn(({S:n})=>({sq:.012*n(2),t:[-.06,0,.02*n(2)],h:[-.04+.05*n(4),.1*n(1),.06],lh:[.2,.3,.46],rh:[-.22,.36,.56],le:[-1,-1.1,.6],re:[1,-1.1,.7],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*n(4),.3,0]}))},{id:"thinking",name:"Thinking",face:{eyes:"round",mouth:"hmm",look:[26,-34]},fx:["question"],pose:Jn(({S:n})=>({sq:.012*n(2),t:[.03,0,.03],h:[0,.1+.06*n(1),.16+.04*n(1,.2)],rh:[.12+.02*n(4),-.62,.6],rhs:"h",re:[.9,-.9,.2],lh:[.12,.22,.5],le:[-1,-.4,.3],rfr:[-.15-.15*n(4),.25,0]}))},{id:"curious",name:"Curious",face:{eyes:"round",mouth:"o",look:[10,-8]},fx:["sparkR"],pose:Jn(({S:n})=>({tp:[0,-.04,-.28],t:[.62,0,.03*n(2)],h:[-.02+.03*n(2),.14*n(1),.17*n(1,.12)],hp:[0,-.02+.015*n(4),.02],lh:[-.24,.15,.55],rh:[.24,.15,.55],lhs:"r",rhs:"r",le:[-1,0,0],re:[1,0,0],lf:[-.4,.12,-.15],rf:[.4,.12,-.15],lfr:[0,-.5,0],rfr:[0,.5,0]}))},{id:"surprised",name:"Surprised",face:{eyes:"big",mouth:"gasp"},fx:["exclaim"],pose:Jn(({S:n,hop:e})=>{let t=e(2)**3;return{y:.1*t,sq:.04*t,t:[-.08,0,0],h:[-.05,0,.02*n(16)],hp:[0,.03,0],lh:[-.47,-.52+.01*n(16),.72],rh:[.47,-.52+.01*n(16),.72],lhs:"h",rhs:"h",le:[-1,-.7,.3],re:[1,-.7,.3]}})},{id:"angry",name:"Angry",face:{eyes:"angry",mouth:"frown"},fx:["cloud"],pose:Jn(({S:n})=>{let e=Math.max(0,n(4))**2;return{sq:-.02+.01*n(16),x:.008*n(24),t:[.1,0,.02*n(24)],h:[.12,.02*n(24),-.05*n(2)],hp:[0,-.04,.02],lh:[-.62,0+.04*n(4),.16],rh:[.62,0-.04*n(4),.16],le:[-1,.5,-.5],re:[1,.5,-.5],lf:[-.28,.12,.09],rf:[.28,.12+.16*e,.1],rfr:[-.3*e,.2,0]}})},{id:"sad",name:"Sad",face:{eyes:"closed",mouth:"frown"},fx:["tear"],pose:Jn(({S:n})=>({tp:[0,-.16,-.12],t:[.16,0,0],sq:.012*n(2),h:[.2+.03*n(2),.04*n(1),.02],hp:[0,-.03,.02],lh:[-.12,.36,.56],rh:[.13,.33,.6],lhs:"r",rhs:"r",le:[-1,.2,.2],re:[1,.2,.2],lf:[-.17,.12,.42],rf:[.17,.12,.42],lfr:[0,-.1,0],rfr:[0,.1,0],lk:[0,1,.8],rk:[0,1,.8]}))},{id:"sleepy",name:"Sleepy",face:{eyes:"closed",mouth:"sleep"},fx:["zzz"],pose:Jn(({S:n})=>({x:-.02,tp:[.62,.07+.012*n(1),-.1],t:[.25,0,1.28],sq:.018*n(1),h:[.02,0,.14+.02*n(1)],hp:[-.46,-.33+.02*n(1,-.1),.15],lh:[-.12,.14,.86],rh:[.8,.3,.36],lhs:"r",rhs:"r",le:[1,.2,.6],re:[0,.6,1],lf:[1.06,.16,.22],rf:[1.1,.16,-.16],lfr:[.5,1.3,0],rfr:[.5,1.5,0],lk:[0,0,1],rk:[0,1,0]}))},{id:"love",name:"In Love",face:{eyes:"heart",mouth:"smile"},fx:["hearts"],pose:Jn(({S:n})=>({sq:.02*n(4),rz:.04*n(2),t:[0,0,.05*n(2)],h:[.03,.05*n(1),.12*n(2,.05)],lh:[-.38,-.56,.72],rh:[.38,-.56,.72],lhs:"h",rhs:"h",le:[-1,-.8,.2],re:[1,-.8,.2],rf:[.22,.12+.05*Math.max(0,n(2)),.05]}))},{id:"celebrating",name:"Celebrating",face:{eyes:"arc",mouth:"open"},props:["hat"],fx:["confetti"],pose:Jn(({S:n,hop:e})=>{let t=e(4),i=n(2),s=Math.max(0,i),r=Math.max(0,-i);return{y:.26*t,sq:.06*t-.07*Math.max(0,1-t*4),rz:.1*i,ry:.25*n(1),t:[-.03,0,.06*i],h:[-.03,0,-.13*i],lh:[-.76,.56+.16*n(4),.44],rh:[.76,.56+.16*n(4,.5),.44],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12+.1*s,.07+.26*s],rf:[.25,.12+.1*r,.07+.26*r],lfr:[-.8*s,-.2,0],rfr:[-.8*r,.2,0]}})},{id:"working",name:"Coding",face:{eyes:"focus",mouth:"flat",look:[0,26]},props:["laptop"],fx:[],pose:Jn(({S:n})=>({ry:-.5,tp:[0,-.15,-.16],t:[.14,0,0],sq:.008*n(2),h:[.08+.02*n(8),.18+.09*n(1),.03*n(2)],lh:[-.22,.2+.035*n(16),.66],rh:[.22,.2+.035*n(16,.5),.66],lhs:"r",rhs:"r",le:[-1,.2,0],re:[1,.2,0],lf:[-.42,.14,.3],rf:[.42,.14,.3],lfr:[-.3,-.6,0],rfr:[-.3,.6,0]}))},{id:"charging",name:"Charging",face:{eyes:"battery",mouth:"none"},props:["cable"],fx:["sparkR"],pose:Jn(({S:n})=>({sq:.022*n(2),h:[.02*n(2),.04*n(1),.03*n(2,.1)],hp:[0,.015*n(2),0],lh:[-.56,.07+.02*n(2),.08],rh:[.56,.07+.02*n(2),.08]}))}],Cu=[{id:"wave",face:{eyes:"round",mouth:"smile"},fx:["sparkL"],pose:Jn(({S:n,hop:e})=>({y:.05*e(4),sq:.03*n(4),rz:.04,t:[0,0,.1+.03*n(2)],h:[0,-.04,.1+.04*n(2)],rh:[.84+.2*n(6),.8-.1*n(6),.42],re:[1,-1.2,0],lh:[-.6,.1+.03*n(4),.12]}))},{id:"juggle",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:Jn(({S:n})=>({sq:.025*n(8),t:[-.03,0,.04*n(4)],h:[-.05+.03*n(8),.07*n(2),.08*n(4)],lh:[-.66,.2+.1*n(8),.44],rh:[.66,.2+.1*n(8,.5),.44],le:[-1,-.6,-.3],re:[1,-.6,-.3],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*n(8),.3,0]}))},{id:"leap",face:{eyes:"arc",mouth:"laugh"},fx:[],pose:Jn(({S:n})=>({sq:.05,h:[-.06,0,.04*n(4)],lh:[-.8,.62,.4],rh:[.8,.62,.4],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.28,.2,.28],rf:[.28,.14,-.12],lfr:[-.6,-.2,0],rfr:[.6,.2,0]}))},{id:"toss",face:{eyes:"round",mouth:"open"},fx:[],pose:n=>{let e=Math.min(1,n/.22),t=Math.min(1,Math.max(0,(n-.2)/.22)),i=t*t*(3-2*t);return Object.assign(Au(),{y:.1*Math.sin(Math.PI*t),sq:-.06*e*(1-t)+.05*t,ry:.2,t:[-.08*e+.2*i,.25*i-.1*e,.04],h:[.02,.1,.04],rh:[.7-.05*e+.15*i,.75*e-.3*i,.3+.35*i],re:[1,-1,0],lh:[-.62,.1+.2*i,.1]})}},{id:"present",face:{eyes:"round",mouth:"smile"},fx:["sparkR"],pose:Jn(({S:n})=>({ry:.28,sq:.02*n(4),t:[0,.15,-.06],h:[-.04,.12,-.05+.04*n(2)],rh:[.84+.04*n(4),.46+.1*n(4),.4],re:[.8,-1,0],point:1,lh:[-.6,.14+.04*n(4),.14]}))}],ug=Jn(({S:n})=>({tp:[0,-.12+.02*n(4),0],ry:.3,t:[.04,.1,-.08+.05*n(2)],sq:.015*n(4),h:[0,.1,.06-.05*n(2)],lh:[-.84,.36+.14*n(2),.12],rh:[.84,.36-.14*n(2),.3],le:[-1,-.6,0],re:[1,-.6,0],lf:[-.42,.12,0],rf:[.42,.12,.06],lfr:[0,-.5,0],rfr:[0,.5,0],lk:[-.7,.3,.8],rk:[.7,.3,.8]}));Cu.push({id:"surf",face:{eyes:"round",mouth:"open"},fx:[],pose:ug},{id:"surfcool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:ug});Cu.push({...pa.find(n=>n.id==="celebrating"),id:"win",props:[],fx:["sparkL","sparkR"]});var qf={happy:["#1e7ccb","#5ae1ff",1],excited:["#7b3fe4","#d9a6ff",5],laughing:["#0d8a7b","#8dffd8",3],winking:["#9a3bb5","#ffb0f2",1.5],cool:["#34507a","#7fd4ff",.7],thinking:["#6a43b5","#b9a5ff",.6],curious:["#4c5fd6","#a9c4ff",1.2],surprised:["#c4412f","#ffc2a0",6],angry:["#b3161f","#ff7a5c",4],sad:["#3f6180","#9cc3dd",.25],sleepy:["#2a3590","#8c93ff",.2],love:["#b0305f","#ffa6cd",1.2],celebrating:["#ad2fb3","#ffc4f4",5],working:["#14634f","#5dffc0",.8],charging:["#2a8a35","#b6ff8a",2]};var qE={happy:["#d96c00","#ffd65c"],excited:["#e0312b","#ffb13d"],laughing:["#c9940a","#ffe98a"],winking:["#c93a4a","#ffb487"],cool:["#70412a","#ffb35c"],thinking:["#8f3d4f","#ffb48f"],curious:["#b8641a","#ffd48a"],surprised:["#d1263b","#ffc27a"],angry:["#a80f12","#ff6a3c"],sad:["#75564a","#dcae8c"],sleepy:["#57264a","#e08a6a"],love:["#bf2350","#ffa3a0"],celebrating:["#c22a78","#ffc46b"],working:["#6b3a12","#ffb03a"],charging:["#55851f","#e2ff8a"]},Yn={blue:{brand:"#00b6d6",skin:"#00b6d6",sheen:1,coat:.22,film:!0,sole:"#0a86b4",dark:"#141c2e",glow:"#0b3550",glowE:"#3fe3ff",shine:"#bff4ff",shineE:"#8fe9ff",frame:"#232c44",frame2:"#4a5878",screen:"#05222e",screenE:"#19b9e6",slate:"#5a6886",gold:"#ffab00",goldE:"#ff9500",hatA:"#1177c9",hatB:"#59c8ff",ink:"#8df5ff",mouth:"#8df5ff",halo:"#12d6ff",bounce:"#1d8fc4",rim:"#9feaff",shade:["#04062e","#040526"],rays:qf},orange:{brand:"#FF8303",skin:"#e87300",sheen:.2,coat:.1,film:!1,sole:"#a84a00",dark:"#26242a",glow:"#4a2006",glowE:"#ffa02e",shine:"#ffe9b0",shineE:"#ffc04d",frame:"#3a2f2a",frame2:"#6b5648",screen:"#2e1505",screenE:"#f08a19",slate:"#5c5a62",gold:"#ffb515",goldE:"#ff9500",hatA:"#e8391c",hatB:"#ff9a3c",ink:"#ffe68f",mouth:"#ffb84a",halo:"#ff9412",bounce:"#FF8303",rim:"#ffd9a0",shade:["#380306","#2a0206"],rays:Object.fromEntries(Object.entries(qf).map(([n,e])=>[n,[...qE[n],e[2]]]))}};var Pu=class extends Ln{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Kt;e.deleteAttribute("uv");let t=new Gt({side:ei}),i=new Gt,s=new Vi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ve(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new qn(e,i,6),a=new $t;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ve(e,ma(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ve(e,ma(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ve(e,ma(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ve(e,ma(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ve(e,ma(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ve(e,ma(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ma(n){return new Sl({color:0,emissive:16777215,emissiveIntensity:n})}var Sn=null,Wl=null,Yf=0,pg=[1,.85,.72,.6,.5],YE=.75,mg="sg:gfx",Zf=36,cs=0,dg=0,Lu=pg.length-1,fg=0,Iu=1/0,Kf=0,$f=1/0,ga=0,Dr=-1,ya=[],jf=new Set;try{cs=Math.min(Lu,Math.max(0,Math.round(+localStorage.getItem(mg))||0))}catch{}function Jf(n){if(n!==cs){cs=n,ya.length=0,Kf=0;try{localStorage.setItem(mg,String(n))}catch{}jf.forEach(e=>e())}}function ZE(){let n=performance.now(),e=n-fg;if(e<3)return;if(fg=n,e>250){ya.length=0,ga=0,Dr=-1;return}if(ya.push(e),ya.length<Zf)return;let t=ya.slice().sort((a,l)=>a-l),i=t[Zf>>1],s=t[Math.floor(Zf*.8)];ya.length=0,$f++,Iu=Math.min(Iu,Math.max(i,1e3/144));let r=Math.min(Iu*1.45,20),o=Math.min(Iu*1.15,1e3/57);if(ga){if(s<ga*.92)ga=0,Dr=-1;else if(cs-Dr>=2||cs>=Lu){Lu=Dr,ga=0;let a=Dr;Dr=-1,Jf(a);return}}s>r&&cs<Lu?($f<=2&&(dg=cs+1),Dr<0&&(Dr=cs,ga=s),Jf(cs+1)):s<o&&cs>dg&&++Kf>=5?($f=0,Jf(cs-1)):s>=o&&(Kf=0)}var $E=n=>Math.max(Math.min(n,YE),n*pg[cs]),JE=700;function gg(){Sn=new Tu({antialias:!0,alpha:!0,canvas:document.createElement("canvas")}),Sn.setPixelRatio(1),Sn.setSize(2,2,!1),Sn.debug.checkShaderErrors=!1,Sn.toneMapping=Il,Sn.shadowMap.enabled=!0,Sn.shadowMap.type=so;let n=new Pu,e=new da(Sn);Wl=e.fromScene(n,.04).texture,n.dispose(),e.dispose(),Sn.setScissorTest(!0)}function yg(n,e,t,i){Sn||gg(),n.environment??=Wl;let s=Sn.domElement;(s.width<t||s.height<i)&&Sn.setSize(Math.max(s.width,t),Math.max(s.height,i),!1),Sn.setViewport(0,0,t,i),Sn.setScissor(0,0,t,i),Sn.setClearColor(0,0),Sn.clear(),Sn.render(n,e);let r=document.createElement("canvas");return r.width=t,r.height=i,r.getContext("2d").drawImage(s,0,s.height-i,t,i,0,0,t,i),r.toDataURL("image/png")}function fi(n){Sn||gg(),Yf++;let e=n.getContext("2d"),t=1,i=!1,s=!1,r=null,o=0,a=0,l=()=>{!o||s||(c.setSize(o,a),r&&c.render(...r))};jf.add(l);let c={env:Wl,setPixelRatio(h){t=h},setSize(h,u){o=h,a=u;let d=$E(t),f=Math.round(h*d),m=Math.round(u*d);n.width!==f&&(n.width=f),n.height!==m&&(n.height=m)},render(h,u){if(r=[h,u],!i||s)return;ZE();let d=n.width,f=n.height,m=Sn.domElement;(m.width<d||m.height<f)&&Sn.setSize(Math.max(m.width,d),Math.max(m.height,f),!1),Sn.setViewport(0,0,d,f),Sn.setScissor(0,0,d,f),Sn.render(h,u),e.clearRect(0,0,d,f),e.drawImage(m,0,m.height-f,d,f,0,0,d,f)},softStart(h,u){let d=[];h.traverse(p=>{p.visible||(d.push(p),p.visible=!0)});let f=Sn.compileAsync(h,u);d.forEach(p=>{p.visible=!1});let m=()=>{s||i||(i=!0,clearTimeout(y),r&&c.render(...r))},y=setTimeout(m,JE);f.then(m,m)},get ready(){return i},dispose(){s||(s=!0,jf.delete(l),--Yf||setTimeout(()=>{!Yf&&Sn&&(Wl.dispose(),Sn.dispose(),Sn=Wl=null)},2e3))}};return c}var xg=(n,e,t)=>Math.max(e,Math.min(t,n)),Mg=34;function _g(n){let e=new De,t=new De,i=new De,s=new De;e.add(t),t.add(i),i.add(s),n.object.position.y=-1.15,s.position.y=1.15,s.add(n.object);let r=0,o=0,a=0,l=0,c=0,h=0,u=1,d=null,f=null,m=!1,y=null,p={x:0,y:0},g=0,_=0,S=[];function M(E){o=Math.sqrt(2*Mg*Math.max(.05,E)),m=!0,l+=7}let w={root:e,mascot:n,get airborne(){return m},hop(E=.45,x){if(m){d=[E,x];return}l-=5,f=x??null,setTimeout(()=>M(E),70)},jump(E="celebrating"){m||(n.set("leap"),l-=6,f=E,h=1e-4,u=Math.random()<.5?-1:1,setTimeout(()=>M(1.25),90))},enter(E="wave",x=6){r=x,o=0,m=!0,f=E,n.set("leap",!0)},say(E){c=Math.max(c,E/1e3)},hush(){c=0},mood(E){m?f=E:n.set(E)},face(E){_=E},look(E,x){y=E==null?null:{x:E,y:x}},pointer(E,x){p.x=E,p.y=x},poke(){n.poke(),l+=4},onLand(E){S.push(E)},update(E,x){if(m&&(o-=Mg*E,r+=o*E,h&&(h=Math.min(1,h+E/.62)),r<=0&&o<0&&(r=0,m=!1,l-=Math.min(16,4+Math.abs(o)*.75),o=0,h=0,f&&(n.set(f),f=null),n.poke(),S.forEach(N=>N()),d))){let[N,V]=d;d=null,w.hop(N,V)}l+=-a*260*E,l*=Math.exp(-11*E),a=xg(a+l*E,-.3,.3);let v=m?xg(o/40,-.08,.12):0,P=a+v;t.position.y=r,i.scale.set(1-P*.5,1+P,1-P*.5);let C=h?h*h*(3-2*h):0;g+=(_-g)*(1-Math.exp(-6*E)),s.rotation.set(0,g+u*C*Math.PI*2,0),c=Math.max(0,c-E),n.talk(c>0);let L=y??p;n.lookAt(L.x,L.y),n.update(E,x)}};return w}function Eg(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),m=Math.pow(10,f),y=d*m;for(let g=0;g<r;g++){let _=i?i.getX(g):g,S="";for(let M=0,w=a.length;M<w;M++){let E=a[M],x=n.getAttribute(E),v=x.itemSize;for(let P=0;P<v;P++)S+=`${Math.trunc(x[u[P]](_)*m+y)},`}S in t?h.push(t[S]):(l.push(_),t[S]=o,h.push(o),o++)}let p=n.clone();for(let g in n.attributes)p.setAttribute(g,vg(n.attributes[g],l,c));for(let g in n.morphAttributes)p.morphAttributes[g]=n.morphAttributes[g].map(_=>vg(_,l,c));return p.setIndex(h),p}function vg(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var rn=(n=0,e=0,t=0)=>new z(n,e,t),_n=(n,e,t)=>n+(e-n)*t,KE=n=>Math.min(1,Math.max(0,n)),Nr=(n,e,t)=>{let i=KE((t-n)/(e-n));return i*i*(3-2*i)},jE=n=>n*n*(3-2*n);function Qf(n,e){if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++){let[i,s]=n[t];if(e<=i){let[r,o]=n[t-1],a=(e-r)/(i-r);return _n(o,s,jE(a))}}return n[n.length-1][1]}function Xl(n,e=96){let t=new ln(1,e,Math.round(e*.75));t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=Eg(t,1e-5);let i=t.attributes.position,s=rn();for(let r=0;r<i.count;r++){s.set(i.getX(r),i.getY(r),i.getZ(r)).normalize();let o=n(s);i.setXYZ(r,o.x,o.y,o.z)}return t.computeVertexNormals(),t}function ql(n,e,t,i=40){let s=new ln(1,i,Math.round(i*.7));return s.scale(n,e,t),s}function ho(n,e=18){let t=[],i=[],s=n.length,r=rn(),o=rn(),a=rn(),l=rn();for(let h=0;h<s;h++){let u=n[h],d=n[Math.max(0,h-1)].p,f=n[Math.min(s-1,h+1)].p;r.copy(f).sub(d).normalize(),a.copy(u.n).normalize(),o.crossVectors(a,r).normalize(),a.crossVectors(r,o).normalize(),l.copy(u.p).addScaledVector(a,u.d*.55);for(let m=0;m<e;m++){let y=m/e*Math.PI*2;t.push(...l.clone().addScaledVector(o,Math.cos(y)*u.w).addScaledVector(a,Math.sin(y)*u.d).toArray())}}for(let h=0;h<s-1;h++)for(let u=0;u<e;u++){let d=h*e+u,f=h*e+(u+1)%e,m=d+e,y=f+e;i.push(d,f,m,f,y,m)}for(let[h,u]of[[0,-1],[s-1,1]]){let d=n[h],f=n[h-u].p,m=d.p.clone().add(d.p.clone().sub(f).setLength(Math.min(d.w,d.d)*.9)).addScaledVector(d.n.clone().normalize(),d.d*.55),y=t.length/3;t.push(...m.toArray());for(let p=0;p<e;p++){let g=h*e+p,_=h*e+(p+1)%e;u<0?i.push(y,_,g):i.push(y,g,_)}}let c=new Ht;return c.setAttribute("position",new mt(t,3)),c.setIndex(i),c.computeVertexNormals(),c}function Yl(n,e,t,i,s,r=64,o=96,a=0){let l=[],c=[],h=o+1;for(let d=0;d<=r;d++){let f=_n(t,i,d/r),m=n(f)+(typeof a=="function"?a(f,0):a),[y,p]=s(f);for(let g=0;g<=o;g++){let _=_n(y,p,g/o),S=typeof a=="function"?a(f,(_-y)/(p-y||1))-a(f,0):0;l.push(Math.sin(_)*(m+S),f,Math.cos(_)*(m+S)*e)}}for(let d=0;d<r;d++)for(let f=0;f<o;f++){let m=d*h+f,y=m+1,p=m+h,g=p+1;c.push(m,y,p,y,g,p)}let u=new Ht;return u.setAttribute("position",new mt(l,3)),u.setIndex(c),u.computeVertexNormals(),u}function Ur(n,e,t=!1,i=96){return new _i(new Dn(n,t,"centripetal"),i,e,10,t)}function Du(n,e=48){return new zi(n.map(([t,i])=>new Fe(t,i)),e)}function Nt(n,e,t,{pos:i,rot:s,scale:r}={}){let o=new ve(n,e);return i&&o.position.set(...i),s&&o.rotation.set(...s),r&&(typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r)),o.castShadow=!0,o.receiveShadow=!0,t?.add(o),o}function Si(n,e={}){return new At({color:n,roughness:.5,clearcoat:.25,clearcoatRoughness:.4,...e})}function Nu(n,e,t={}){return new At({color:n,roughness:.68,sheen:.55,sheenColor:e,sheenRoughness:.55,...t})}var cr=n=>Math.exp(-n*n),Jl=(n,e)=>Math.sign(n)*Math.abs(n)**e,ii={skin:"#f7d3c0",blush:"#f2a994",inner:"#eeb3a0",hair:"#1f5ae6",orange:"#ff6b1c",lens:"#1c1416",navy:"#1d2263",navySheen:"#4c56a8",navyDk:"#181c55",shorts:"#1b205c",shoe:"#1f2568",sole:"#f6f4f0",clip:"#e4e4ea",strap:"#2a2a33",iris:"#3a2418",mouth:"#7a2a2c"},Ma=(n,e,t,i=.6,s=48)=>Xl(r=>rn(Jl(r.x,i)*n,Jl(r.y,i)*e,Jl(r.z,i)*t),s);function QE(n,e,t,i,s,r,o=24,a=64){let l=[],c=[],h=[],u=a+1;for(let f=0;f<=o;f++){let m=_n(t,i,f/o),y=n(m);for(let p=0;p<=a;p++){let g=_n(s,r,p/a);l.push(Math.sin(g)*y,m,Math.cos(g)*y*e),c.push(p/a,f/o)}}for(let f=0;f<o;f++)for(let m=0;m<a;m++){let y=f*u+m;h.push(y,y+1,y+u,y+1,y+u+1,y+u)}let d=new Ht;return d.setAttribute("position",new mt(l,3)),d.setAttribute("uv",new mt(c,2)),d.setIndex(h),d.computeVertexNormals(),d}function Sg(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Tg=2,eb=1.17,wg=.5,ip=.49,tb=.47;function Hu(n){let t=1-.08*Math.max(0,-n.y)**2.2,i=cr((n.y+.38)/.28)*.045*Math.max(0,n.z+.3),s=n.z;return s>0&&(s*=.95),rn(n.x*t*wg*(1+i),n.y*ip*(n.y<0?1.13:1),s*tb*t*(1+i*.6))}var sp=n=>n>=0?_n(.12,.42,Nr(0,1,n)):_n(.12,-.46,Nr(0,1,-n)),nb=(()=>{let n=Sg(7),e=[];return[[.26,12,.33,.3],[.66,10,.31,.31],[1.04,7,.21,.3],[1.38,3,.16,.32]].forEach(([i,s,r,o],a)=>{let l=Math.PI*2/s;for(let c=0;c<s;c++){let h=c*l+a*l*.5+.13+(n()-.5)*.12,u=i+(n()-.5)*.06,d=rn(Math.cos(u)*Math.sin(h),Math.sin(u),Math.cos(u)*Math.cos(h));d.y<sp(Math.cos(h))+.07||e.push({d,h:r*(.88+n()*.24),w:o*(.92+n()*.16)})}}),e.push({d:rn(.05,1,-.08).normalize(),h:.15,w:.3}),e})();function Rg(n){let e=Math.hypot(n.x,n.z)||1e-6,t=sp(n.z/e);return _n(-.06,.04+.045*Nr(-.2,1,n.y),Nr(t-.02,t+.07,n.y))}function ib(n){let e=Math.hypot(n.x,n.z)||1e-6,t=sp(n.z/e),i=45,s=.14,r=Math.sqrt(1+s*s),o=r-s,a=0;for(let c of nb){let h=n.dot(c.d);if(h<Math.cos(c.w*1.02))continue;let u=Math.acos(Math.min(1,h))/c.w,d=(r-Math.sqrt(u*u+s*s))/o;d>0&&(a+=Math.exp(i*c.h*d**1.15)-1)}let l=a>0?Math.log(1+a)/i:0;return Rg(n)+l*Nr(t-.15,t+.02,n.y)}var hs={Uw:1.08,Vh:.25,v0:-.01,Rx:.585,Rz:.55,kv:.55},ep=(n,e)=>{let t=hs.kv*e*e;return rn(Math.sin(n)*(hs.Rx-t),e+hs.v0,Math.cos(n)*(hs.Rz-t))},tp=(n,e)=>rn(Math.sin(n)/hs.Rx,e*1.6,Math.cos(n)/hs.Rz).normalize();function bg(n){let e=Math.cos(n),t=Math.sin(n),i=3.4,s=hs.Uw*Jl(e,2/i),r=hs.Vh*Jl(t,2/i)*(1-.1*(s/hs.Uw)**2);return t<0&&(r+=.11*cr(s/.2)*Math.min(1,-t*1.6)),[s,r]}function sb(n){let e=n.attributes.position,t=n.index,i=96;n.computeBoundingBox();let{min:s,max:r}=n.boundingBox,o=i/(r.x-s.x),a=i/(r.y-s.y),l=Array.from({length:i*i},()=>[]),c=t?t.count/3:e.count/3,h=(S,M)=>t?t.getX(S*3+M):S*3+M,u=S=>Math.max(0,Math.min(i-1,S));for(let S=0;S<c;S++){let M=1/0,w=-1/0,E=1/0,x=-1/0;for(let v=0;v<3;v++){let P=h(S,v),C=e.getX(P),L=e.getY(P);M=Math.min(M,C),w=Math.max(w,C),E=Math.min(E,L),x=Math.max(x,L)}for(let v=u(Math.floor((E-s.y)*a));v<=u(Math.floor((x-s.y)*a));v++)for(let P=u(Math.floor((M-s.x)*o));P<=u(Math.floor((w-s.x)*o));P++)l[v*i+P].push(S)}let d=new Qs,f=rn(),m=rn(),y=rn(),p=rn(),g=rn(),_=rn();return(S,M)=>{d.set(rn(S,M,3),rn(0,0,-1));let w=1/0;for(let E of l[u(Math.floor((M-s.y)*a))*i+u(Math.floor((S-s.x)*o))]){if(f.fromBufferAttribute(e,h(E,0)),m.fromBufferAttribute(e,h(E,1)),y.fromBufferAttribute(e,h(E,2)),!d.intersectTriangle(f,m,y,!0,p))continue;let x=3-p.z;x<w&&(w=x,g.copy(p),bs.getNormal(f,m,y,_))}return{p:g.clone(),n:_.clone()}}}function rb(n){let e=new De;e.name="head",e.position.y=Tg,e.scale.setScalar(eb);let t=Xl(Hu,128),i=t.attributes.position,s=[],r=new Se(ii.skin),o=new Se(ii.blush),a=new Se;for(let E=0;E<i.count;E++){let x=i.getX(E)/wg,v=i.getY(E)/ip,C=i.getZ(E)>0?Math.max(cr((x-.56)/.2)*cr((v+.5)/.17),cr((x+.56)/.2)*cr((v+.5)/.17)):0;a.copy(r).lerp(o,Math.min(.6,C*.6)),s.push(a.r,a.g,a.b)}t.setAttribute("color",new mt(s,3));let l=n.skin.clone();l.vertexColors=!0,l.color.set("#ffffff");let c=Nt(t,l,e);c.name="skin";let h=Nt(Xl(E=>Hu(E).addScaledVector(E,ib(E)),240),n.hair,e);h.name="hair";let u=sb(t),d=(E,x,v,P=28)=>Array.from({length:P+1},(C,L)=>E(_n(x,v,L/P),L/P));for(let E of[-1,1]){let x=new De;x.position.set(E*.45,-.27,-.03),x.rotation.set(0,E*-.35,E*-.1),x.scale.setScalar(.78),e.add(x),Nt(ql(.08,.125,.115),n.skin,x,{pos:[E*.04,0,0]}),Nt(ql(.035,.08,.07),n.inner,x,{pos:[E*.093,-.005,.01]})}let f=.105,m=.1,y=[],p=(E,x)=>{let v=f*Math.cos(E),P=Math.sin(E);if(P<=0)return[v,m*P];let C=v/f;return x?[v,(.09+.006*C)*P**.8]:[v,Math.max(.012,.052+.04*C)*P**.3]};for(let E of[-1,1]){let x=[E*.245,-.07],v=u(x[0],x[1]).p,P=new De;P.position.copy(v),e.add(P);let C=(oe,Pe)=>u(x[0]+E*oe,x[1]+Pe),L=72,N=10,V=oe=>{let Pe=[],we=[],He=(_e,Ve,ft)=>{let{p:Be,n:Ye}=C(_e,Ve);Be.addScaledVector(Ye,.003+.03*Math.sqrt(Math.max(0,1-ft*ft))).sub(v),Pe.push(Be.x,Be.y,Be.z),we.push((E*_e/f+1)/2,(Ve+m)/(m+.095))};He(0,0,0);for(let _e=1;_e<=N;_e++)for(let Ve=0;Ve<L;Ve++){let ft=_e/N,[Be,Ye]=p(Ve/L*Math.PI*2,oe);He(Be*ft,Ye*ft,ft)}return{pos:Pe,uv:we}},D=[];for(let oe=0;oe<L;oe++)D.push(0,1+oe,1+(oe+1)%L);for(let oe=1;oe<N;oe++)for(let Pe=0;Pe<L;Pe++){let we=1+(oe-1)*L+Pe,He=1+(oe-1)*L+(Pe+1)%L;D.push(we,we+L,He,He,we+L,He+L)}E<0&&D.reverse();let H=V(!1),$=V(!0),G=new Ht;G.setAttribute("position",new mt(H.pos,3)),G.setAttribute("uv",new mt(H.uv,2)),G.setIndex(D),G.computeVertexNormals();let ae=G.clone();ae.setAttribute("position",new mt($.pos,3)),ae.computeVertexNormals(),G.morphAttributes.position=[ae.attributes.position],G.morphAttributes.normal=[ae.attributes.normal];let ee=ab(),re=Nt(G,new At({map:ee,roughness:.1,clearcoat:1,clearcoatRoughness:.04}),P),le=oe=>ho(Array.from({length:33},(Pe,we)=>{let[He,_e]=p(_n(.02,Math.PI-.02,we/32),oe),{p:Ve,n:ft}=C(He*1.02,_e+.004);return Ve.addScaledVector(ft,.006).sub(v),{p:Ve,n:ft,w:.012+.004*Math.sin(we/32*Math.PI),d:.012}}),14),Ge=le(!1);Ge.morphAttributes.position=[le(!0).attributes.position];let qe=Nt(Ge,n.lash,P);y.push({eye:P,tex:ee,morphs:[re,qe]})}let g=[-1,1].map(E=>{let x=u(E*.25,.085).p,v=new De;v.position.copy(x),e.add(v);let P=d((C,L)=>{let{p:N,n:V}=u(E*C,.085+.006*Math.sin(L*Math.PI));return N.sub(x),{p:N,n:V,w:.03*Math.min(1,Math.sin(L*Math.PI)*2.2+.25),d:.016}},.155,.345,24);return Nt(ho(P),n.brow,v),{sx:E,grp:v,y:x.y}});{let E=u(0,-.285);Nt(ql(.04,.03,.03),n.skin,e,{pos:E.p.clone().addScaledVector(E.n,-.008).toArray()})}let _=Nt(ho(d(E=>{let{p:x,n:v}=u(E*.052,-.4+.016*(1-E*E));return{p:x,n:v,w:.0075,d:.006}},-1,1,20)),n.lip,e),S=ob(u,0,-.405,.15,.08,lb(),e);S.visible=!1;let M=new De;M.position.copy(u(0,-.405).p),e.add(M),M.add(S),S.position.copy(M.position).negate();{let E=hs.Uw+.06,x=Math.PI*2-E,v=hs.v0,P=[];for(let C=0;C<=64;C++){let L=_n(E,x,C/64),N=rn(Math.sin(L),v/ip,Math.cos(L)).normalize(),V=Hu(N).addScaledVector(N,Math.max(0,Rg(N))),D=Math.hypot(V.x,V.z)+.016+.065*(cr((L-E)/.22)+cr((L-x)/.22)),H=rn(Math.sin(L),0,Math.cos(L));P.push({p:rn(Math.sin(L)*D,v,Math.cos(L)*D),n:H,w:.048,d:.012})}Nt(ho(P,12),n.strap,e)}let w=cb(n);return e.add(w.group),{head:e,eyes:y,brows:g,frown:_,grin:S,mouth:M,goggles:w}}function ob(n,e,t,i,s,r,o){let l=[],c=[],h=[];for(let d=0;d<=12;d++)for(let f=0;f<=12;f++){let{p:m,n:y}=n(e+(f/12-.5)*i,t+(d/12-.5)*s);m.addScaledVector(y,.003),l.push(m.x,m.y,m.z),c.push(f/12,d/12)}for(let d=0;d<12;d++)for(let f=0;f<12;f++){let m=d*13+f;h.push(m,m+1,m+12+1,m+1,m+12+2,m+12+1)}let u=new Ht;return u.setAttribute("position",new mt(l,3)),u.setAttribute("uv",new mt(c,2)),u.setIndex(h),u.computeVertexNormals(),Nt(u,new At({map:r,alphaTest:.5,roughness:.4,clearcoat:.4,polygonOffset:!0,polygonOffsetFactor:-2}),o)}function rp(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new an(i);return s.colorSpace=Qt,s.anisotropy=8,s}function ab(){let n=rp(256,256,(e,t)=>{e.fillStyle="#fbf8f4",e.fillRect(0,0,t,t);let i=t*.5,s=t*.42,r=t*.42,o=t*.55,a=e.createRadialGradient(i,s+o*.3,0,i,s,o);a.addColorStop(0,"#4a2c1e"),a.addColorStop(.55,"#2a170f"),a.addColorStop(1,"#120906"),e.fillStyle=a,e.beginPath(),e.ellipse(i,s,r,o,0,0,Math.PI*2),e.fill(),e.fillStyle="#070303",e.beginPath(),e.ellipse(i,s+6,r*.5,o*.5,0,0,Math.PI*2),e.fill(),e.fillStyle="#fff",e.beginPath(),e.ellipse(i+r*.38,s+o*.05,r*.2,o*.15,-.5,0,Math.PI*2),e.fill(),e.globalAlpha=.8,e.beginPath(),e.ellipse(i-r*.4,s-o*.5,r*.08,o*.06,0,0,Math.PI*2),e.fill()});return n.wrapS=n.wrapT=rs,n}function lb(){return rp(256,128,n=>{n.beginPath(),n.moveTo(36,22),n.quadraticCurveTo(128,40,220,22),n.bezierCurveTo(212,92,170,120,128,120),n.bezierCurveTo(86,120,44,92,36,22),n.closePath(),n.fillStyle=ii.mouth,n.fill(),n.save(),n.clip(),n.fillStyle="#f07c84",n.beginPath(),n.ellipse(128,124,62,34,0,0,Math.PI*2),n.fill(),n.fillStyle="#fffaf6",n.beginPath(),n.moveTo(40,18),n.quadraticCurveTo(128,36,216,18),n.lineTo(214,34),n.quadraticCurveTo(128,54,42,34),n.fill(),n.restore()})}function cb(n){let e=new De;e.name="goggles";let t=128,i=16,s=[],r=[],o=[],a=new Se,l=new Se("#0e0a0b"),c=new Se("#4a2e2a"),h=(m,y,p)=>{let g=ep(m,y).addScaledVector(tp(m,y),.035*(1-p*p)-.006);s.push(g.x,g.y,g.z),a.copy(c).lerp(l,Nr(-.25,.22,y)),r.push(a.r,a.g,a.b)};h(0,0,0);for(let m=1;m<=i;m++)for(let y=0;y<t;y++){let p=m/i,[g,_]=bg(y/t*Math.PI*2);h(g*p,_*p,p)}for(let m=0;m<t;m++)o.push(0,1+m,1+(m+1)%t);for(let m=1;m<i;m++)for(let y=0;y<t;y++){let p=1+(m-1)*t+y,g=1+(m-1)*t+(y+1)%t;o.push(p,p+t,g,g,p+t,g+t)}let u=new Ht;u.setAttribute("position",new mt(s,3)),u.setAttribute("color",new mt(r,3)),u.setIndex(o),u.computeVertexNormals();let d=Nt(u,n.lens,e);d.name="lens",d.castShadow=!1;let f=Array.from({length:t+3},(m,y)=>{let[p,g]=bg(y/t*Math.PI*2);return{u:p,v:g,p:ep(p,g),n:tp(p,g)}});Nt(ho(f.map(({p:m,n:y})=>({p:m,n:y,w:.05,d:.048})),20),n.frame,e);{let m=[],y=[],p=t+1;for(let _=0;_<=t;_++){let{p:S}=f[_],M=S.clone().normalize(),w=Hu(M).multiplyScalar(.985);for(let E=0;E<=4;E++){let x=E/4,v=S.clone().lerp(w,x).addScaledVector(M,.02*Math.sin(x*Math.PI));m.push(v.x,v.y,v.z)}}for(let _=0;_<t;_++)for(let S=0;S<4;S++){let M=_*5+S,w=M+5;y.push(M,w,M+1,w,w+1,M+1)}let g=new Ht;g.setAttribute("position",new mt(m,3)),g.setIndex(y),g.computeVertexNormals(),Nt(g,n.frameBack,e)}for(let m of[-1,1]){let y=m*(hs.Uw+.035),p=ep(y,0),g=tp(y,0),_=new De;_.position.copy(p).addScaledVector(g,.004),_.lookAt(_.position.clone().add(g)),e.add(_),Nt(Ma(.038,.072,.045,.55,32),n.clip,_),Nt(Ma(.022,.05,.02,.5,24),n.strap,_,{pos:[0,0,.032]})}return{group:e,lens:d}}var xa=.78,$l=n=>Qf([[.56,.392],[.68,.405],[.78,.42],[.95,.428],[1.12,.422],[1.24,.41],[1.32,.385],[1.39,.33],[1.45,.24],[1.5,.14]],n),Uu=(n,e,t=0)=>{let i=$l(n)+t;return rn(Math.sin(e)*i,n,Math.cos(e)*i*xa)};function hb(n){let e=new De;e.name="body";let t=new De;t.name="torso",e.add(t);let i=r=>Qf([[1.26,0],[1.33,.32],[1.46,.6]],r);Nt(Yl($l,xa,.665,1.5,r=>[i(r),Math.PI*2-i(r)],72,128),n.hoodie,t),Nt(Yl(r=>$l(.67)-.006-.012*Nr(.64,.56,r),xa,.56,.675,()=>[-Math.PI,Math.PI],10,288,(r,o)=>.004*Math.cos(o*Math.PI*2*72)),n.rib,t),Nt(Ur(Array.from({length:49},(r,o)=>Uu(.67,o/48*Math.PI*2,.002)),.012,!0),n.hoodie,t),Nt(Ur(Array.from({length:49},(r,o)=>Uu(.56,o/48*Math.PI*2,-.018)),.012,!0),n.rib,t),Nt(new Jt(.13,.14,.32,32),n.skin,e,{pos:[0,1.46,.02]});{let r=[];for(let o=0;o<=64;o++){let a=_n(.36,Math.PI*2-.36,o/64),l=Math.min(a,Math.PI*2-a),c=cr(l/.75),h=rn(Math.sin(a)*.27*(1-.62*c),1.45+.05*(1-Math.cos(a))/2-.15*c,_n(Math.cos(a)*.23-.02,.27,c));r.push({p:h,n:rn(Math.sin(a),.55,Math.cos(a)),w:.085+.02*(1-c),d:.07})}Nt(ho(r,20),n.hoodie,t),Nt(Xl(o=>rn(o.x*.29,o.y*.2-.04*o.z,o.z*.14),48),n.hoodie,t,{pos:[0,1.5,-.27],rot:[.45,0,0]})}for(let r of[-1,1]){let o=Array.from({length:14},(h,u)=>{let d=u/13,f=_n(1.36,.99+(r>0?.01:0),d);return Uu(f,r*(.2-.025*d),.026+.045*(1-d)**3)});Nt(Ur(o,.017,!1,48),n.orange,t);let a=o[13],l=a.clone().sub(o[12]).normalize();Nt(new Qn(.02,.045,6,16),n.aglet,t,{pos:a.clone().addScaledVector(l,.04).toArray()}).quaternion.setFromUnitVectors(rn(0,1,0),l)}Nt(QE(r=>$l(r)+.003,xa,.99,1.23,-.64,.64),new At({map:ub(),alphaTest:.45,roughness:.6,sheen:.3,sheenColor:"#ffd2b0",polygonOffset:!0,polygonOffsetFactor:-2}),t);{let r=a=>_n(.8,.52,(a-.7)/.25);Nt(Yl(a=>$l(a)+.004,xa,.7,.95,a=>[-r(a),r(a)],16,48,(a,l)=>.016*Math.sin(l*Math.PI)**.4*Math.sin((a-.7)/.25*Math.PI)**.3),n.hoodie,t);let o=(a,l)=>Uu(a,l,.008);Nt(Ur(Array.from({length:25},(a,l)=>o(.95,_n(-.52,.52,l/24))),.008),n.hoodie,t),Nt(Ur(Array.from({length:25},(a,l)=>o(.7,_n(-.8,.8,l/24))),.008),n.hoodie,t);for(let a of[-1,1])Nt(Ur(Array.from({length:14},(l,c)=>{let h=_n(.7,.95,c/13);return o(h,a*r(h))}),.011),n.hoodie,t)}Nt(Yl(()=>.375,xa,.46,.64,()=>[-Math.PI,Math.PI],4,64),n.shorts,e);for(let r of[-1,1]){let o=new De;o.position.set(r*.175,0,0),e.add(o),Nt(Du([[.18,.37],[.182,.45],[.17,.56]],48),n.shorts,o,{scale:[1,1,.92]}),Nt(new kn(.179,.012,10,48),n.shorts,o,{pos:[0,.372,0],rot:[Math.PI/2,0,0],scale:[1,.92,1]});let a=r*1.25;Nt(Ur([rn(Math.sin(a)*.188,.37,Math.cos(a)*.188*.92),rn(Math.sin(a)*.19,.46,Math.cos(a)*.19*.92),rn(Math.sin(a)*.18,.56,Math.cos(a)*.18*.92)],.011,!1,12),n.orange,o),Nt(new Jt(.085,.085,.16,24),n.skin,o,{pos:[0,.34,0]});let l=new De;l.position.set(r*.015,0,.02),o.add(l),Nt(Ma(.17,.048,.245,.55),n.sole,l,{pos:[0,.048,.05]}),Nt(Ma(.158,.105,.22,.7),n.shoe,l,{pos:[0,.13,.055]}),Nt(new Jt(.128,.138,.2,40),n.shoe,l,{pos:[0,.22,-.035]}),Nt(new kn(.122,.032,14,40),n.shoe,l,{pos:[0,.322,-.035],rot:[Math.PI/2,0,0]}),Nt(Ma(.07,.09,.03,.6,32),n.shoe,l,{pos:[0,.24,.1],rot:[-.3,0,0]});for(let[c,h]of[[.205,.128],[.255,.11]])Nt(new Qn(.016,.12,6,12),n.orange,l,{pos:[0,c,h],rot:[-.3,0,Math.PI/2]});Nt(Ma(.03,.05,.015,.6,24),n.orange,l,{pos:[0,.31,-.168]})}let s=[-1,1].map(r=>{let o=new De;o.position.set(r*.37,1.27,0),t.add(o),Nt(new ln(.14,28,18),n.hoodie,o),Nt(Du([[.137,.02],[.142,-.1],[.135,-.22],[.126,-.31]],32),n.hoodie,o);let a=new De;a.position.y=-.3,o.add(a),Nt(new ln(.127,28,18),n.hoodie,a),Nt(Du([[.127,0],[.132,-.1],[.138,-.19],[.13,-.245],[.112,-.265]],32),n.hoodie,a);let l=new Jt(.108,.104,.075,96,2),c=l.attributes.position;for(let u=0;u<c.count;u++){let d=c.getX(u),f=c.getZ(u),m=1+.035*Math.cos(Math.atan2(d,f)*30);c.setX(u,d*m),c.setZ(u,f*m)}l.computeVertexNormals(),Nt(l,n.rib,a,{pos:[0,-.29,0]});let h=new De;h.position.y=-.33,a.add(h),Nt(ql(.072,.085,.082),n.skin,h,{pos:[0,-.07,0]});for(let u=0;u<4;u++)Nt(new Qn(.026,.06,6,12),n.skin,h,{pos:[r*-.038,-.045-u*.034,.012],rot:[Math.PI/2,0,0]});return Nt(new Qn(.026,.045,6,12),n.skin,h,{pos:[r*-.012,-.06,.07],rot:[.5,0,r*-.5]}),o.rotation.set(0,0,r*.12),a.rotation.set(-.1,0,0),{sx:r,shoulder:o,elbow:a,hand:h}});return{body:e,torso:t,arms:s}}function ub(){return rp(1024,470,(n,e,t)=>{n.fillStyle=ii.orange,n.textAlign="center",n.textBaseline="middle",n.font="900 330px 'Arial Black', Impact, 'Helvetica Neue', sans-serif";let i=n.measureText("NIKO"),s=Math.min(1,e*.86/i.width);n.save(),n.translate(e/2,t/2+10),n.scale(s,1.25),n.transform(1,0,-.14,1,0,0),n.fillText("NIKO",0,0),n.restore(),n.globalCompositeOperation="destination-out";let r=Sg(3);for(let o=0;o<900;o++)n.globalAlpha=.25+r()*.5,n.beginPath(),n.arc(r()*e,r()*t,1+r()*3.5,0,Math.PI*2),n.fill()})}var np={L:[0,.12,-.1,0],R:[0,-.12,-.1,0],head:[0,0,0],mood:0,clear:0,hop:0,wink:0,sad:0,crouch:0,glow:0,shake:0,gasp:0,turn:0},db=["mood","clear","hop","wink","sad","crouch","glow","shake","gasp","turn"],Kn=n=>({...np,...n,L:[...n.L??np.L,0,0,0,0].slice(0,4),R:[...n.R??np.R,0,0,0,0].slice(0,4)}),Zl={idle:Kn({}),smile:Kn({head:[-.03,0,.03],mood:1}),think:Kn({R:[-.9,-.3,-2.2],head:[.02,.12,.08]}),wave:Kn({R:[0,-2.6,-.35],head:[.04,-.12,-.06],mood:1}),clear:Kn({L:[0,.16,-.1],R:[0,-.16,-.1],head:[-.06,.08,.07],mood:1,clear:1}),cheer:Kn({L:[0,2.5,-.25],R:[0,-2.5,-.25],head:[-.14,0,0],mood:1,hop:1}),excited:Kn({L:[-.5,.55,-1.9],R:[-.5,-.55,-1.9],head:[-.08,0,0],mood:1,hop:.6}),laugh:Kn({L:[-.55,.3,-1.35,-.4],R:[-.55,-.3,-1.35,.4],head:[-.26,0,.06],mood:1,shake:1}),wink:Kn({R:[-.45,-.25,-2],head:[-.04,-.08,-.12],mood:1,wink:1,clear:.85}),love:Kn({L:[-.75,.05,-2.05,-.55],R:[-.75,-.05,-2.05,.55],head:[-.05,0,-.16],mood:1,clear:.6}),cool:Kn({L:[-.3,.1,-1.7,-1.15],R:[-.3,-.1,-1.7,1.15],head:[-.08,-.15,0]}),curious:Kn({R:[-.9,-.3,-2.2],head:[.04,.18,.22],mood:.6,clear:.5,crouch:.3}),surprised:Kn({L:[-.4,1.5,-1.3],R:[-.4,-1.5,-1.3],head:[-.12,0,0],mood:.45,clear:1,gasp:1}),sad:Kn({L:[-.15,.05,-.2],R:[-.15,-.05,-.2],head:[.12,0,.08],mood:.45,sad:1,crouch:.3,clear:.8}),win:Kn({L:[-.5,.5,-1.9],R:[0,-2.75,-.15],head:[-.12,0,0],mood:1,hop:.5}),leap:Kn({L:[0,2,-.1],R:[0,-2,-.1],head:[-.1,0,0],mood:1}),charging:Kn({L:[.55,.3,-.7],R:[.55,-.3,-.7],head:[.1,0,0],crouch:1,glow:1}),present:Kn({R:[-1,-.95,-.45],head:[0,-.22,-.05],mood:1}),surf:Kn({L:[-.1,1.25,-.25],R:[-.1,-1.25,-.25],head:[-.05,-.25,0],mood:1,crouch:.45,turn:.35,gasp:.6}),surfcool:Kn({L:[-.1,1.15,-.3],R:[-1.1,-.5,-.5],head:[-.05,-.25,0],crouch:.4,turn:.35})};function Ag(){let n={skin:Si(ii.skin,{roughness:.5,clearcoat:.2}),inner:Si(ii.inner,{roughness:.6}),hair:Si(ii.hair,{roughness:.42,clearcoat:.35,clearcoatRoughness:.3}),brow:Si("#3a2a28",{roughness:.5}),eyeWhite:Si("#fbf8f4",{roughness:.12,clearcoat:1,clearcoatRoughness:.05}),lip:Si("#9a5a52",{roughness:.5}),lash:Si("#1e1414",{roughness:.4}),lens:new At({color:"#ffffff",vertexColors:!0,roughness:.04,metalness:.1,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.93,emissive:"#3aa0ff",emissiveIntensity:0}),frame:Si(ii.orange,{roughness:.35,clearcoat:.6,clearcoatRoughness:.2}),frameBack:Si("#e65a14",{roughness:.45,clearcoat:.3,side:sn}),clip:Si(ii.clip,{roughness:.3,clearcoat:.7}),strap:Si(ii.strap,{roughness:.6,side:sn}),hoodie:Nu(ii.navy,ii.navySheen,{side:sn}),rib:Nu(ii.navyDk,ii.navySheen,{side:sn}),shorts:Nu(ii.shorts,ii.navySheen,{side:sn}),orange:Si(ii.orange,{roughness:.4,clearcoat:.4}),aglet:Si("#f5f5f7",{roughness:.25,clearcoat:.8}),shoe:Si(ii.shoe,{roughness:.4,clearcoat:.5,clearcoatRoughness:.25}),sole:Si(ii.sole,{roughness:.45,clearcoat:.3})},e=new De;e.name="Nikolas";let{body:t,torso:i,arms:s}=hb(n);e.add(t);let{head:r,eyes:o,brows:a,frown:l,grin:c,mouth:h,goggles:u}=rb(n);i.add(r);let d=new Se("#ffffff"),f=new Se("#bfe6ff"),m="idle",y=2,p=-1,g=0,_=0,S=!1,M=0,w={x:0,y:0},E={x:0,y:0},x=rn(),v=rn(),P=JSON.parse(JSON.stringify(Zl.idle));function C(L){_+=L;let N=Zl[m],V=1-Math.exp(-L*7);for(let ee of["L","R"])for(let re=0;re<4;re++)P[ee][re]=_n(P[ee][re],N[ee][re],V);for(let ee=0;ee<3;ee++)P.head[ee]=_n(P.head[ee],N.head[ee],V);for(let ee of db)P[ee]=_n(P[ee],N[ee],1-Math.exp(-L*(ee==="clear"?4:ee==="wink"||ee==="gasp"?16:9)));let D=Math.sin(_*1.9);i.position.y=D*.006,i.scale.set(1+D*.004,1,1+D*.006),i.rotation.z=Math.sin(_*.7)*.012,i.rotation.x=P.crouch*.22+P.shake*Math.abs(Math.sin(_*9))*-.05,t.position.y=P.hop*Math.abs(Math.sin(_*5.5))*.1,t.scale.y=1-P.crouch*.05,t.rotation.y=P.turn;for(let ee of s){let re=ee.sx<0?P.R:P.L,le=P.hop*Math.sin(_*11)*.12*ee.sx;ee.shoulder.rotation.set(re[0],re[3],re[1]+ee.sx*Math.sin(_*1.9+1)*.012+le),ee.elbow.rotation.set(re[2],0,0),ee.hand.rotation.set(0,0,0)}if(m==="wave"){let ee=s[0];ee.elbow.rotation.z=Math.sin(_*9)*.35,ee.hand.rotation.y=-1.5}let H=1-Math.exp(-L*6);w.x=_n(w.x,E.x,H),w.y=_n(w.y,E.y,H),M=S?.5+.5*Math.abs(Math.sin(_*13)*Math.sin(_*4.7+1)):_n(M,0,1-Math.exp(-L*14)),r.rotation.set(P.head[0]+Math.sin(_*.9)*.02+w.y*.08+(S?Math.sin(_*6)*.025:0)+P.shake*Math.sin(_*18)*.05,P.head[1]+Math.sin(_*.45)*.08*(1-Math.abs(w.x))+w.x*.4,P.head[2]+Math.sin(_*.6)*.03),r.position.y=Tg+D*.004;let $=S||M>.05,G=!$&&P.gasp>.4;l.visible=!$&&!G&&P.mood<.5,c.visible=!l.visible,$?h.scale.set(1-M*.12,.3+M*.8,1):G?h.scale.set(.45+.1*(1-P.gasp),.75+.35*P.gasp,1):h.scale.set(1,1+P.shake*.25*Math.abs(Math.sin(_*18)),1);for(let ee of a)ee.grp.rotation.z=ee.sx*(_n(_n(.36,-.08,P.mood),-.15,P.gasp)*(1-P.sad)-.4*P.sad),ee.grp.position.y=ee.y+.025*P.mood+.03*P.gasp+.015*P.sad;u.lens.material.opacity=_n(.93,.16,P.clear),u.lens.material.color.copy(d).lerp(f,P.clear),u.lens.material.emissiveIntensity=.12*P.clear+(.45+.2*Math.sin(_*14))*P.glow,g-=L,g<=0&&(g=1.2+Math.random()*2.4,v.set((Math.random()-.5)*.02,(Math.random()-.5)*.012,0)),x.lerp(rn(v.x+w.x*.03,v.y-w.y*.02,0),1-Math.exp(-L*18)),y-=L,y<=0&&(p=0,y=2.5+Math.random()*3);let ae=1;if(p>=0){p+=L;let ee=p/.16;ae=ee<1?1-Math.sin(ee*Math.PI)*.92:1,ee>=1&&(p=-1)}o.forEach((ee,re)=>{ee.tex.offset.set(-x.x*4,-x.y*4),ee.eye.scale.y=ae*(re===1?1-P.wink*.88:1);for(let le of ee.morphs)le.morphTargetInfluences[0]=P.mood})}return{object:e,update:C,pose(L,N=!1){Zl[L]&&(m=L,N&&Object.assign(P,JSON.parse(JSON.stringify(Zl[L]))))},talk(L){S=L},lookAt(L,N){E.x=Math.max(-1,Math.min(1,L)),E.y=Math.max(-1,Math.min(1,N))},poke(){y=.01},moods:{happy:"smile",excited:"excited",laughing:"laugh",winking:"wink",cool:"cool",thinking:"think",curious:"curious",surprised:"surprised",sad:"sad",love:"love",celebrating:"cheer",charging:"charging",wave:"wave",leap:"leap",present:"present",win:"win",surf:"surf",surfcool:"surfcool"},rest(){m="idle",Object.assign(P,JSON.parse(JSON.stringify(Zl.idle))),p=-1,v.set(0,0,0),x.set(0,0,0),_=0,C(0);for(let L of o)L.eye.scale.y=1},get current(){return m},poses:[{id:"idle",name:"Hello"},{id:"wave",name:"Wave"},{id:"clear",name:"Clear lens"},{id:"cheer",name:"Cheer"}],name:"Nikolas",tagline:"Builds anything with a battery"}}var Fu=class{};var Kl=new z;function us(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Kl.copy(e),Kl[i]=0,Kl.normalize();let c=.5*o/(o+a),h=1-Kl.angleTo(n)/l;return Math.sign(Kl[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Tn=class n extends Kt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new z,c=new z,h=new z(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,y=new z,p=.5/o;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:y.set(1,0,0),f[_+0]=us(y,c,"z","y",r,i),f[_+1]=1-us(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[_+0]=1-us(y,c,"z","y",r,i),f[_+1]=1-us(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[_+0]=1-us(y,c,"x","z",r,e),f[_+1]=us(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),f[_+0]=1-us(y,c,"x","z",r,e),f[_+1]=1-us(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),f[_+0]=1-us(y,c,"x","y",r,e),f[_+1]=1-us(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[_+0]=us(y,c,"x","y",r,e),f[_+1]=1-us(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Pg(n,e,t={}){let{t:i=0,eye:s=1,mouth:r=1,gx:o=0,gy:a=0,bg:l="#04070c",glow:c=!0,ink:h="#8df5ff",mouthInk:u=h,halo:d="#12d6ff"}=t;if(n.save(),n.setTransform(n.canvas.width/1024,0,0,n.canvas.height/650,0,0),n.fillStyle=l,n.fillRect(0,0,1024,650),n.lineCap=n.lineJoin="round",n.fillStyle=n.strokeStyle=h,c&&(n.shadowColor=d,n.shadowBlur=34*n.canvas.width/1024),e.eyes==="battery")mb(n,i,s);else if(e.eyes!=="none")for(let f of[-1,1])n.save(),n.translate(512+f*200+o,268+a),n.scale(1.18,1.18*Math.max(.04,s)),fb(n,e.eyes,f,i),n.restore();n.save(),n.translate(512+o*.7,452+a*.6),n.scale(1.3*(.6+.4*r),1.3*Math.max(.04,r)),n.fillStyle=n.strokeStyle=u,pb(n,e.mouth,i),n.restore(),n.restore()}function Ig(n,e){n.beginPath(),e.forEach(([t,i],s)=>s?n.lineTo(t,i):n.moveTo(t,i)),n.stroke()}function uo(n,e,t,i,s){n.beginPath(),n.ellipse(e,t,i,s,0,0,Math.PI*2),n.fill()}function fb(n,e,t,i){switch(n.lineWidth=30,e==="wink"&&(e=t<0?"round":"chev"),e){case"round":uo(n,0,0,82,92),Cg(n,.9);break;case"big":uo(n,0,0,92,98),Cg(n,1);break;case"arc":n.beginPath(),n.arc(0,34,72,Math.PI*1.08,Math.PI*1.92),n.stroke();break;case"closed":n.beginPath(),n.arc(0,-28,70,Math.PI*.12,Math.PI*.88),n.stroke();break;case"chev":Ig(n,[[-52*-t,-48],[48*-t,0],[-52*-t,48]].map(([s,r])=>[s*1,r]));break;case"angry":case"focus":{let s=e==="angry";n.scale(t,1),n.beginPath(),n.moveTo(-92,s?8:6),n.lineTo(94,s?-78:-42),n.bezierCurveTo(108,s?30:34,60,s?84:58,0,s?80:54),n.bezierCurveTo(-50,s?78:52,-84,50,-92,s?8:6),n.fill();break}case"heart":{let s=1.05+.1*Math.sin(i*Math.PI*3);n.scale(s,s),n.fillStyle="#ff5a5f",n.shadowColor="#ff3040",n.beginPath(),n.moveTo(0,88),n.bezierCurveTo(-150,-10,-92,-128,0,-48),n.bezierCurveTo(92,-128,150,-10,0,88),n.fill(),n.shadowBlur=0,n.fillStyle="rgba(255,255,255,.35)",uo(n,-46,-40,20,14);break}}}function Cg(n,e){n.save(),n.shadowBlur=0,n.fillStyle="rgba(255,255,255,.75)",uo(n,26*e,-38*e,20*e,24*e),n.restore()}function pb(n,e,t){switch(n.lineWidth=20,e){case"open":case"laugh":{let i=e==="laugh"?1.15+.22*Math.sin(t*Math.PI*8):1;n.beginPath(),n.moveTo(-62,-32),n.quadraticCurveTo(0,-22,62,-32),n.bezierCurveTo(66,24*i,36,60*i,0,60*i),n.bezierCurveTo(-36,60*i,-66,24*i,-62,-32),n.fill();break}case"smile":n.beginPath(),n.arc(0,-42,56,Math.PI*.15,Math.PI*.85),n.stroke();break;case"frown":n.beginPath(),n.arc(0,46,54,Math.PI*1.17,Math.PI*1.83),n.stroke();break;case"o":uo(n,0,0,24,30);break;case"gasp":uo(n,0,6,38,50+4*Math.sin(t*Math.PI*3));break;case"flat":Ig(n,[[-36,0],[36,0]]);break;case"hmm":n.beginPath(),n.moveTo(-48,20),n.bezierCurveTo(-20,-26,24,-14,50,4),n.stroke();break;case"sleep":uo(n,0,0,24+5*Math.sin(t*Math.PI/2),12+8*(1+Math.sin(t*Math.PI/2)));break}}function mb(n,e,t){n.save(),n.translate(512,315),n.scale(1,Math.max(.04,t));let i=470,s=230;n.lineWidth=18,n.strokeStyle="#eafcff",n.beginPath(),n.roundRect(-i/2,-s/2,i,s,46),n.stroke(),n.fillStyle="#eafcff",n.beginPath(),n.roundRect(i/2+16,-44,28,88,14),n.fill();let r=Math.floor(e%4/.8);n.shadowColor="#4dff3a";for(let o=0;o<4;o++)n.globalAlpha=o<r?1:o===r?.35+.35*Math.sin(e*8):.13,n.fillStyle="#6bea3b",n.beginPath(),n.roundRect(-i/2+26+o*106,-s/2+26,98,s-52,18),n.fill();n.globalAlpha=1,n.fillStyle="#fff",n.shadowColor="rgba(0,60,0,.6)",n.beginPath(),[[16,-84],[-50,14],[-6,14],[-18,84],[52,-20],[6,-20]].forEach(([o,a],l)=>l?n.lineTo(o,a):n.moveTo(o,a)),n.closePath(),n.fill(),n.restore()}var ai=(n=0,e=0,t=0)=>new z(n,e,t),Ou=n=>new z(n[0],n[1],n[2]),zu=(n,e,t)=>n+(e-n)*t,xb=(n,e,t)=>n.map((i,s)=>zu(i,e[s],t)),op=n=>1+2.2*(n-1)**3+1.2*(n-1)**2,Mb=(n,e,t)=>new Lt().setFromEuler(new Mi(n,e,t)),fo=2.6,ts={a:.98,b:.71,c:.76},po={x:.755,y:.49,cy:-.02,n:3.2};function jl(n,e,t,i,s=72){let r=new ln(1,s,Math.round(s*.7)),o=r.attributes.position,a=r.attributes.normal,l=ai();for(let c=0;c<o.count;c++){let h=o.getX(c),u=o.getY(c),d=o.getZ(c),f=(Math.abs(h/n)**i+Math.abs(u/e)**i+Math.abs(d/t)**i)**(-1/i);o.setXYZ(c,h*f,u*f,d*f);let m=(y,p)=>Math.sign(y)*Math.abs(y*f/p)**(i-1)/p;l.set(m(h,n),m(u,e),m(d,t)).normalize(),a.setXYZ(c,l.x,l.y,l.z)}return r}var va=(n,e)=>ts.c*Math.max(0,1-Math.abs(n/ts.a)**fo-Math.abs(e/ts.b)**fo)**(1/fo);function Ng(n,e=1){let t=Math.cos(n),i=Math.sin(n),s=2/po.n;return[Math.sign(t)*Math.abs(t)**s*po.x*e,Math.sign(i)*Math.abs(i)**s*po.y*e]}function _b(){let t=[],i=[],s=[],r=[],o=ai();for(let l=0;l<=24;l++)for(let c=0;c<=128;c++){let[h,u]=Ng(c/128*Math.PI*2,l/24),d=u+po.cy,f=va(h,d);t.push(h,d,f+.012),i.push(h/(2*po.x)+.5,u/(2*po.y)+.5);let m=(y,p)=>Math.sign(y)*Math.abs(y/p)**(fo-1)/p;if(o.set(m(h,ts.a),m(d,ts.b),m(f,ts.c)).normalize(),s.push(o.x,o.y,o.z),l<24&&c<128){let y=l*129+c,p=y+128+1;r.push(y,p,y+1,p,p+1,y+1)}}let a=new Ht;return a.setAttribute("position",new mt(t,3)),a.setAttribute("normal",new mt(s,3)),a.setAttribute("uv",new mt(i,2)),a.setIndex(r),a}function Ea(n,e=48){return new zi(n.map(([t,i])=>new Fe(t,i)),e)}function Bu(n,e,t=!1,i=64){return new _i(new Dn(n.map(s=>ai(...s)),t,"centripetal"),i,e,12,t)}function Dg(n,e){let t=new De;return n.forEach((i,s)=>{let r=new ve(new ln(e,16,12));if(r.position.set(...i),t.add(r),!s)return;let o=ai(...n[s-1]),a=ai(...i),l=new ve(new Jt(e,e,o.distanceTo(a),16));l.position.copy(o).lerp(a,.5),l.quaternion.setFromUnitVectors(ai(0,1,0),a.clone().sub(o).normalize()),t.add(l)}),t}var _a=(n,e)=>(n.traverse(t=>{t.isMesh&&(t.material=e,t.castShadow=!0)}),n),ku=class{constructor(e,t,i,s,r,o=7){this.L=s,this.n=o,this.bones=[];for(let y=0;y<o;y++){let p=new Ko;p.name=`${e}_${y}`,p.position.y=-s*y/(o-1),t.add(p),this.bones.push(p)}let a=[],l=26,c=r(0),h=r(1);for(let y=0;y<=8;y++){let p=y/8*Math.PI/2;a.push([Math.max(1e-4,c*Math.sin(p)),c*Math.cos(p)])}for(let y=1;y<=l;y++)a.push([r(y/l),-s*y/l]);for(let y=1;y<=8;y++){let p=y/8*Math.PI/2;a.push([Math.max(1e-4,h*Math.cos(p)),-s-h*Math.sin(p)])}let u=Ea(a.reverse(),28),d=u.attributes.position,f=[],m=[];for(let y=0;y<d.count;y++){let p=Math.min(o-1.0001,Math.max(0,-d.getY(y)/s*(o-1))),g=Math.floor(p),_=p-g,S=_*_*(3-2*_);f.push(g,g+1,0,0),m.push(1-S,S,0,0)}u.setAttribute("skinIndex",new jr(f,4)),u.setAttribute("skinWeight",new mt(m,4)),this.mesh=new hl(u,i),this.mesh.name=e,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),t.updateMatrixWorld(!0),this.mesh.bind(new ul(this.bones))}pose(e,t,i){let s=t.clone().sub(e),r=s.length(),o=s.clone().normalize(),a=i.clone().addScaledVector(o,-i.dot(o));a.lengthSq()<1e-6&&a.set(0,0,1),a.normalize();let l=Math.sqrt(Math.max(0,(this.L/2)**2-(r/2)**2))*.95+.02,c=e.clone().lerp(t,.5).addScaledVector(a,l*1.7),h=ai(),u=ai(0,-1,0),d=new Lt,f=new Lt;for(let m=0;m<this.n;m++){let y=m/(this.n-1),p=1-y;this.bones[m].position.set(0,0,0).addScaledVector(e,p*p).addScaledVector(c,2*y*p).addScaledVector(t,y*y),h.set(0,0,0).addScaledVector(c,2*p).addScaledVector(e,-2*p).addScaledVector(t,2*y).addScaledVector(c,-2*y).normalize(),f.setFromUnitVectors(u,h),d.premultiply(f),u.copy(h),this.bones[m].quaternion.copy(d)}return u.clone()}};function ap(){let n={skin:new At({name:"skin",color:"#00b6d6",roughness:.4,clearcoat:.22,clearcoatRoughness:.35}),sole:new At({name:"sole",color:"#0a86b4",roughness:.6}),dark:new At({name:"dark",color:"#141c2e",roughness:.3,clearcoat:.8,clearcoatRoughness:.25}),glow:new Gt({name:"glow",color:"#0b3550",emissive:"#3fe3ff",emissiveIntensity:1.1}),gold:new At({name:"gold",color:"#ffab00",roughness:.35,clearcoat:.5,emissive:"#ff9500",emissiveIntensity:.22}),red:new At({color:"#ff2f45",roughness:.25,clearcoat:.8,emissive:"#ff1030",emissiveIntensity:.15}),blue:new At({color:"#1496dd",roughness:.4,clearcoat:.4}),water:new At({color:"#3fd0ff",roughness:.1,clearcoat:1,emissive:"#1aa9f0",emissiveIntensity:.3}),slate:new At({color:"#5a6886",roughness:.45}),shine:new Gt({color:"#bff4ff",emissive:"#8fe9ff",emissiveIntensity:.6}),screen:new Gt({color:"#05222e",emissive:"#19b9e6",emissiveIntensity:.6}),frame:new Gt({color:"#232c44",roughness:.7}),white:new Gt({color:"#f4fbff",roughness:.5})},e=new De;e.name="Mascot";let t=new De;t.name="Rig",e.add(t);let i=(J,K,ie,R)=>{let b=new ve(K,ie);return b.castShadow=b.receiveShadow=!0,R&&(b.name=R),J.add(b),b},s=new De;s.name="Torso",t.add(s);let r=jl(.43,.46,.39,2.25,56);{let J=r.attributes.position;for(let R=0;R<J.count;R++){let b=1-.2*(J.getY(R)/.46);J.setX(R,J.getX(R)*b),J.setZ(R,J.getZ(R)*b)}r.computeVertexNormals();let K=r.attributes.normal,ie=r.parameters.widthSegments+1;for(let R=0;R*ie<K.count;R++){let b=R*ie,k=b+ie-1,de=ai().fromBufferAttribute(K,b).add(ai().fromBufferAttribute(K,k)).normalize();K.setXYZ(b,de.x,de.y,de.z),K.setXYZ(k,de.x,de.y,de.z)}}let o=i(s,r,n.skin,"Body");o.position.y=.29;let a=ai(0,.64,0),l=ai(.3,.47,.02),c=ai(.2,.06,.02),h=.3,u=.6,d=new De;d.name="Head",t.add(d);let f=new De;f.name="Skull",f.position.y=u,d.add(f);let m=i(f,jl(ts.a,ts.b,ts.c,fo,96),n.skin,"Shell"),y=document.createElement("canvas");y.width=720,y.height=Math.round(720*650/1024);let p=y.getContext("2d",{willReadFrequently:!0}),g=new an(y);g.colorSpace=Qt,g.generateMipmaps=!1,g.minFilter=ci;let _=new At({name:"face",color:"#020306",roughness:.3,specularIntensity:.45,emissive:"#ffffff",emissiveMap:g,emissiveIntensity:1}),S=i(f,_b(),_,"Screen");S.castShadow=!1;let M=[];for(let J=0;J<160;J++){let[K,ie]=Ng(J/160*Math.PI*2),R=ie+po.cy;M.push([K,R,va(K,R)+.004])}i(f,Bu(M,.052,!0,320),n.skin,"Rim");let w=[];for(let J of[-1,1]){let K=new De;K.name=J<0?"Ear_L":"Ear_R",K.position.set(J*(ts.a-.03),-.04,0),K.rotation.z=-J*Math.PI/2,f.add(K),i(K,Ea([[1e-4,-.06],[.3,-.06],[.335,-.02],[.335,.06],[.305,.105],[.25,.125],[1e-4,.125]]),n.dark);let ie=i(K,new kn(.185,.03,16,56),n.glow);ie.rotation.x=Math.PI/2,ie.position.y=.125,i(K,Ea([[1e-4,.155],[.09,.15],[.13,.12]].reverse()),n.dark);let R=new De;R.name=J<0?"Antenna_L":"Antenna_R";let b=J*.5;R.position.set(b,ts.b*(1-Math.abs(b/ts.a)**fo)**(1/fo)-.02,0),f.add(R),i(R,Ea([[1e-4,.09],[.045,.085],[.075,.04],[.1,-.02],[.1,-.06]].reverse()),n.dark),i(R,new Jt(.024,.028,.2,14),n.dark).position.y=.14,i(R,new ln(.085,28,20),n.dark).position.y=.27,w.push({g:R,s:J,base:-J*.2,x:0,z:0,vx:0,vz:0})}let E={},x={},v={},P={};for(let J of["l","r"]){let K=J==="l"?-1:1,ie=J.toUpperCase();E[J+"a"]=new ku("Arm_"+ie,t,n.skin,.56,se=>zu(.15,.132,se)),E[J+"l"]=new ku("Leg_"+ie,t,n.skin,.34,se=>zu(.185,.155,se),5);let R=new De;R.name="Hand_"+ie,t.add(R),i(R,jl(.17,.17,.145,2.2,32),n.skin).position.y=-.05,P[J]=[];for(let se=0;se<3;se++){let ce=new De;ce.name=`Finger_${ie}${se}`,ce.position.set((se-1)*.082,-.125,0),ce.rotation.z=(se-1)*.16,i(ce,new Qn(.068,.05,8,18),n.skin).position.y=-.015,R.add(ce),P[J].push(ce)}let b=i(R,new Qn(.052,.08,8,18),n.skin,"Thumb_"+ie);b.position.set(-K*.145,-.03,.02),b.rotation.z=-K*.75,x[J]=R;let k=new De;k.name="Foot_"+ie,t.add(k),i(k,jl(.195,.125,.25,2.5,40),n.skin).position.z=.03,i(k,jl(.135,.02,.18,2.3,32),n.sole).position.set(0,-.116,.03),v[J]=k}let C,L={},N=(J,K,ie)=>{let R=new De;R.name="Prop_"+J,ie(R),R.visible=!1,K.add(R),L[J]={g:R,k:0}};N("glasses",f,J=>{let ie=["########################","########################",".##########..##########.",".##########..##########.","..########....########..","...######......######..."],R=new Set(["1,3","1,4","2,4","2,5","2,7","3,5","3,6","3,8","1,15","1,16","2,16","2,17","2,19","3,17","3,18","3,20"]),b=new Kt(.062*1.01,.062*1.01,.07),k=[n.frame,n.shine];ie.forEach((de,se)=>[...de].forEach((ce,fe)=>{if(ce!=="#")return;let j=(fe-11.5)*.062,U=.24-se*.062,te=new ve(b,k[R.has(`${se},${fe}`)?1:0]);te.castShadow=!0,te.position.set(j,U,va(j,U)+.06),te.rotation.y=Math.atan2(va(j-.02,U)-va(j+.02,U),.04),J.add(te)}))}),N("hat",f,J=>{let K=document.createElement("canvas");K.width=16,K.height=128;let ie=K.getContext("2d"),R=new an(K);R.colorSpace=Qt,C=b=>{for(let k=0;k<5;k++)ie.fillStyle=k%2?b.hatB:b.hatA,ie.fillRect(0,k*25.6,16,26);R.needsUpdate=!0},C(Yn.blue),i(J,new ml(.27,.6,40,1,!0),new At({map:R,roughness:.4,side:sn})).position.y=.3,i(J,new ln(.085,24,18),n.gold).position.y=.62,J.position.set(.16,ts.b-.05,.02),J.rotation.z=-.2}),N("laptop",t,J=>{i(J,new Tn(.96,.045,.56,4,.02),n.slate).position.set(0,.03,.78),i(J,new Tn(.86,.012,.28,2,.005),n.dark).position.set(0,.056,.74);let ie=new De;ie.position.set(0,.05,1.07),ie.rotation.x=.28,J.add(ie),i(ie,new Tn(.96,.54,.04,4,.02),n.slate).position.y=.27;let R=i(ie,new xn(.88,.46),n.screen);R.position.set(0,.27,-.022),R.rotation.y=Math.PI}),N("cable",t,J=>{i(J,Bu([[.18,.42,-.36],[.42,.42,-.52],[.72,.3,-.42],[.82,.12,-.15],[.66,.045,.06],[.9,.045,.3],[1.5,.045,.2],[2.1,.045,-.5]],.042,!1,120),n.dark);let K=i(J,new Jt(.09,.07,.16,24),n.dark);K.position.set(.18,.42,-.36),K.rotation.set(Math.PI/2,0,-.5)});let V=new De;V.name="FX",t.add(V);let D={},H=(J,K)=>{let ie=new De;ie.visible=!1,V.add(ie),D[J]={g:ie,k:0,...K(ie)}},$=(J,K,ie,R)=>b=>{let k=[-.55,0,.55].map(de=>{let se=i(b,new Qn(.04,.16,8,16),n.gold);se.receiveShadow=!1;let ce=R+de;return se.userData={ang:ce},se.rotation.z=ce-Math.PI/2,se});return b.position.set(J,K,ie),{tick(de){k.forEach((se,ce)=>{let fe=(de*1.5+ce*.12)%1,j=.16+.12*fe;se.position.set(Math.cos(se.userData.ang)*j,Math.sin(se.userData.ang)*j,0);let U=Math.sin(Math.PI*fe)**.6;se.scale.setScalar(.35+.65*U)})}}};H("sparkL",$(-1.18,.42,.1,2.75)),H("sparkR",$(1.02,.72,.1,.75)),H("sparkPoint",$(1.12,-.42,.6,.5)),H("waves",J=>{let K=[0,1,2].map(ie=>{let R=.2+ie*.09,b=i(J,new kn(R,.018,10,30,1.5),n.white);return b.rotation.z=Math.PI-.75,b});return J.position.set(-1.12,.05,0),{tick(ie){K.forEach((R,b)=>R.scale.setScalar(.85+.2*Math.sin(ie*9-b*1.2)))}}});let G=[],ae=(J,K)=>(G.push(K),J.add(K),K);H("question",J=>{let K=new De;K.add(new ve(Bu([[-.14,.2,0],[-.1,.32,0],[.02,.37,0],[.14,.3,0],[.15,.18,0],[.04,.08,0],[0,-.04,0]],.05)));for(let[ie,R,b]of[[-.14,.2,.05],[0,-.04,.05],[0,-.17,.062]]){let k=new ve(new ln(b,20,16));k.position.set(ie,R,0),K.add(k)}return ae(J,_a(K,n.gold)),J.position.set(.98,.82,.1),{tick(ie){K.position.y=.05*Math.sin(ie*2.5),K.userData.rz=-.15+.15*Math.sin(ie*1.8)}}}),H("exclaim",J=>{let K=new De;K.add(new ve(Ea([[1e-4,-.02],[.04,0],[.055,.06],[.1,.36],[.085,.42],[1e-4,.45]],28)));let ie=new ve(new ln(.065,20,16));return ie.position.y=-.13,K.add(ie),ae(J,_a(K,n.gold)),J.position.set(1.02,.72,.1),{tick(R){let b=R*1.5%1;K.scale.setScalar(1+.2*Math.exp(-b*5)*Math.cos(b*20)),K.userData.rz=-.28+.06*Math.sin(R*20)*Math.exp(-b*4)}}}),H("star",J=>{let K=new di;K.moveTo(0,.26);for(let[b,k,de,se]of[[.04,.04,.2,0],[.04,-.04,0,-.26],[-.04,-.04,-.2,0],[-.04,.04,0,.26]])K.quadraticCurveTo(b,k,de,se);let ie=new ve(new Ns(K,{depth:.04,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:4})),R=new De;return ie.position.z=-.02,R.add(ie),ae(J,_a(R,n.gold)),J.position.set(1.2,.55,.15),{tick(b){let k=b*.7%1;R.scale.setScalar(.25+.8*Math.sin(Math.PI*k)),R.userData.rz=k*1.5}}}),H("cloud",J=>{let K=[];for(let R=0;R<80;R++){let b=R/80*Math.PI*2,k=.2+.065*Math.abs(Math.sin(b*2.5));K.push([Math.cos(b)*k*1.15,Math.sin(b)*k,0])}let ie=new De;return ie.add(new ve(Bu(K,.026,!0,160))),ie.add(Dg([[-.16,-.22,0],[-.24,-.32,0]],.026)),ae(J,_a(ie,n.white)),J.position.set(1.02,.8,.1),{tick(R){ie.scale.setScalar(1+.1*Math.sin(R*7)),ie.position.x=.015*Math.sin(R*31)}}}),H("tear",J=>{let K=[0,1].map(ie=>{let R=i(J,Ea([[1e-4,-.075],[.04,-.068],[.066,-.035],[.07,0],[.045,.06],[.02,.11],[1e-4,.16]],24),n.water);return R.userData.i=ie,R});return{head:!0,tick(ie){K.forEach((R,b)=>{let k=(ie/2+b*.5)%1,de=b?-.37:.37,se=-.08-.42*k*k;R.position.set(de,se,va(de,se)+.06-.02*k),R.scale.setScalar(k<.2?k/.2:Math.max(.001,1-Math.max(0,(k-.85)/.15)))})}}}),H("zzz",J=>{let K=[0,1,2].map(()=>ae(J,_a(Dg([[-.1,.11,0],[.1,.11,0],[-.1,-.11,0],[.1,-.11,0]],.032),n.gold)));return J.position.set(.6,.5,.1),{tick(ie){K.forEach((R,b)=>{let k=(ie/4+b/3)%1;R.position.set(.55*k+.06*Math.sin(k*9),.95*k,0),R.scale.setScalar((.5+.75*k)*Math.min(1,k*6,(1-k)*5)),R.userData.rz=-.2+.2*Math.sin(k*8)})}}}),H("hearts",J=>{let K=new di;K.moveTo(0,-.2),K.bezierCurveTo(-.34,.04,-.2,.3,0,.12),K.bezierCurveTo(.2,.3,.34,.04,0,-.2);let ie=new Ns(K,{depth:.06,bevelEnabled:!0,bevelSize:.035,bevelThickness:.05,bevelSegments:6,curveSegments:20});ie.translate(0,0,-.03);let R=[0,1,2,3].map(()=>{let b=new De;return b.add(new ve(ie)),ae(J,_a(b,n.red))});return{tick(b){R.forEach((k,de)=>{let se=(b/4+de/4)%1,ce=de%2?-1:1;k.position.set(ce*(1+.14*Math.sin(se*8+de)),.25+1*se,.15),k.scale.setScalar((.55+de%3*.2)*Math.min(1,se*6,(1-se)*5)),k.userData.rz=ce*-.25+.2*Math.sin(se*9)})}}}),H("confetti",J=>{let ie=["#ffab00","#ff3d71","#7c4dff","#2fd15b","#18c5f4","#ff7a1a"],R=new qn(new Qn(.026,.06,4,10),new Gt({roughness:.4}),70);R.frustumCulled=!1,J.add(R);let b=Array.from({length:70},(de,se)=>{let ce=fe=>{let j=Math.sin(se*127.1+fe*311.7)*43758.5;return j-Math.floor(j)};return R.setColorAt(se,new Se(ie[se%ie.length])),[ce(1),ce(2),ce(3),ce(4)]}),k=new $t;return{ground:!0,tick(de){b.forEach(([se,ce,fe,j],U)=>{let te=(de/4*(1+U%2)+j)%1,I=se*6.283,B=.8+1.1*ce;k.position.set(Math.cos(I)*B+.1*Math.sin(de*3+U),3-3*te,Math.sin(I)*B*.8),k.rotation.set(de*3*(fe+.3)+U,de*2+U,de*4*ce),k.scale.setScalar(Math.min(1,te*8,(1-te)*8)),k.updateMatrix(),R.setMatrixAt(U,k.matrix)}),R.instanceMatrix.needsUpdate=!0}}}),V.traverse(J=>{J.castShadow=J.receiveShadow=!1});let ee=["y","x","rx","ry","rz","sq","point"],re=["t","tp","h","hp","le","re","lf","rf","lfr","rfr","lk","rk"],le=pa[0],Ge=le.face,qe=0,oe=null,Pe=1,we=9,He=0,_e=0,Ve=2,ft={x:0,y:0},Be={x:0,y:0},Ye=0,je=null,ue="",Ce=new Lt;function Ee(J){t.position.set(J.x,J.y,0),t.rotation.set(J.rx,J.ry+Ye,J.rz);let K=J.sq+He;t.scale.set(1-K*.55,1+K,1-K*.55),s.position.set(J.tp[0],h+J.tp[1],J.tp[2]),s.rotation.set(...J.t),s.updateMatrix(),d.position.copy(a).applyMatrix4(s.matrix).add(Ou(J.hp)),d.rotation.set(J.h[0]+Be.y,J.h[1]+Be.x,J.h[2]),d.updateMatrix()}let Ze=(J,K)=>{let ie=Ou(J);return K==="t"&&ie.applyMatrix4(s.matrix),K==="h"&&ie.add(ai(0,u,0)).applyMatrix4(d.matrix),ie};function me(J){for(let K of["l","r"]){let ie=K==="l"?-1:1,R=ai(l.x*ie,l.y,l.z).applyMatrix4(s.matrix),b=J[K+"hw"],de=E[K+"a"].pose(R,b,Ou(J[K+"e"])).clone().negate(),se=b.clone().sub(R).setY(0).add(ai(0,0,.6)).normalize(),ce=de.clone().cross(se);ce.lengthSq()<1e-4&&ce.set(1,0,0),ce.normalize();let fe=ce.clone().cross(de).normalize();x[K].quaternion.setFromRotationMatrix(new It().makeBasis(ce,de,fe)),x[K].position.copy(b);let j=K==="r"?J.point:0;P[K].forEach((I,B)=>I.scale.set(1,B===0&&j?1+1.5*j:1-.3*j,1)),v[K].position.set(...J[K+"f"]),v[K].rotation.set(...J[K+"fr"],"YXZ"),v[K].updateMatrix();let U=ai(c.x*ie,c.y,c.z).applyMatrix4(s.matrix),te=ai(0,.03,-.06).applyMatrix4(v[K].matrix);E[K+"l"].pose(U,te,Ou(J[K+"k"]))}}let be=(J,K)=>(J.lhw=Ze(J.lh,J.lhs),J.rhw=Ze(J.rh,J.rhs),J);function Le(J){let K={x:d.rotation.z*1,z:d.rotation.x*1,y:t.position.y};for(let ie of w){ie.px??=K.x,ie.pz??=K.z,ie.py??=K.y,ie.vx+=-(K.x-ie.px)*26-ie.x*160*J,ie.vz+=-(K.z-ie.pz)*26-ie.z*160*J-(K.y-ie.py)*8;let R=Math.exp(-6*J);ie.vx*=R,ie.vz*=R,ie.x=ha.clamp(ie.x+ie.vx*J,-.6,.6),ie.z=ha.clamp(ie.z+ie.vz*J,-.6,.6),ie.px=K.x,ie.pz=K.z,ie.py=K.y,ie.g.rotation.set(ie.z,0,ie.base+ie.x)}}let st={ink:new Se,mouth:new Se,halo:new Se},nt=[[n.skin.color,"skin"],[n.sole.color,"sole"],[n.dark.color,"dark"],[n.slate.color,"slate"],[n.gold.color,"gold"],[n.gold.emissive,"goldE"],[n.glow.color,"glow"],[n.glow.emissive,"glowE"],[n.frame.color,"frame"],[n.shine.color,"shine"],[n.shine.emissive,"shineE"],[n.screen.color,"screen"],[n.screen.emissive,"screenE"],[st.ink,"ink"],[st.mouth,"mouth"],[st.halo,"halo"]].map(([J,K])=>({c:J,key:K,from:new Se,to:new Se})),$e=1,O,yt=!1,ht=J=>{for(let K of nt)K.c.lerpColors(K.from,K.to,J)},rt={theme(J,K=!1){let ie=Yn[J];O=ie.brand,$e=K?1:0,C(ie),n.skin.specularIntensity=ie.sheen,n.skin.clearcoat=ie.coat,n.skin.toneMapped!==ie.film&&(n.skin.toneMapped=ie.film,n.skin.needsUpdate=!0);for(let R of nt)R.from.copy(R.c),R.to.set(ie[R.key]);K&&ht(1)},object:e,emotions:pa,pickables:[m,S,o],head:d,get emotion(){return le.id},set(J,K=!1){let ie=pa.find(R=>R.id===J)??Cu.find(R=>R.id===J);ie&&(oe=K?null:je,Pe=K?1:0,we=K?9:0,le=ie,qe=0,K?Ge=le.face:_e-=1.3)},talk(J){yt=J},still(){He=_e=0},poke(){_e+=_e>0?2:3.2,Ve=.01},twirl(){rt.twirling||(rt.twirling=1e-4)},lookAt(J,K){ft.x=J,ft.y=K},update(J,K){if(J=Math.min(Math.max(J,0),.05),qe+=J,we+=J,Pe=Math.min(1,Pe+J/.6),_e+=-He*190*J,_e*=Math.exp(-7*J),He=ha.clamp(He+_e*J,-.22,.22),rt.twirling){rt.twirling=Math.min(1,rt.twirling+J/.9);let ce=rt.twirling;Ye=ce*ce*(3-2*ce)*Math.PI*2,ce>=1&&(rt.twirling=0,Ye=0)}$e<1&&($e=Math.min(1,$e+J/.5),ht($e*$e*(3-2*$e)));let ie=le.id==="sleepy"?0:1,R=1-Math.exp(-6*J);Be.x+=(ft.x*.28*ie-Be.x)*R,Be.y+=(ft.y*.16*ie-Be.y)*R;let b=le.pose(qe);if(oe&&Pe<1){let ce=op(Pe),fe={...b};for(let j of ee)fe[j]=zu(oe[j],b[j],ce);for(let j of re)fe[j]=xb(oe[j],b[j],ce);Ee(fe),be(b);for(let j of["lhw","rhw"]){fe[j]=oe[j].clone().lerp(b[j],ce);let U=Math.sin(Math.PI*Pe);fe[j].x+=(j==="lhw"?-1:1)*.16*U,fe[j].z+=.14*U}me(fe),je=fe}else Ee(b),be(b),me(b),je=b;Le(J);for(let[ce,fe]of[...Object.entries(L),...Object.entries(D)]){let j=(le.props??[]).includes(ce)||(le.fx??[]).includes(ce);fe.k=ha.clamp(fe.k+J*(j?we>.2?3.2:0:-7),0,1),fe.g.visible=fe.k>0,fe.g.scale.setScalar(Math.max(.001,j?op(fe.k):fe.k)),fe.tick&&fe.g.visible&&fe.tick(qe)}if(V.position.copy(f.position).applyMatrix4(d.matrix),V.quaternion.identity(),D.tear.g.quaternion.copy(d.quaternion),D.confetti.g.position.copy(V.position).negate(),K){e.updateMatrixWorld(!0);for(let ce of G)ce.parent.getWorldQuaternion(Ce).invert(),ce.quaternion.copy(Ce).multiply(K.quaternion).multiply(Mb(0,0,ce.userData.rz??0))}let k=1,de=1;if(we<.13?k=de=1-we/.13:(Ge!==le.face&&(Ge=le.face),we<.4&&(k=de=op((we-.13)/.27))),Ve-=J,Ve<0){let ce=-Ve/.16;ce>=1?Ve=1.8+Math.random()*3:["round","big","angry","focus","wink"].includes(Ge.eyes)&&(k*=Math.abs(1-2*ce))}let se=Ge.look??[0,0];Oe({t:qe,eye:k,mouth:de,gx:se[0]+Be.x/.28*34,gy:se[1]+Be.y/.16*24})},resetFace(){ue=""},async exportGLB(){let J=le.id,K=[t,s,d,...w.map(fe=>fe.g),...Object.values(x),...Object.values(v),...P.r,...Object.values(E).flatMap(fe=>fe.bones)],ie=[],R=24,b=4*R;He=_e=0,Ye=0,Be.x=Be.y=0,ft.x=ft.y=0,rt.twirling=0;for(let fe of pa){rt.set(fe.id,!0);let j=K.map(()=>({p:[],q:[],s:[]})),U=[];for(let I=0;I<b;I++)rt.update(1/R);for(let I=0;I<=b;I++)I&&rt.update(1/R),U.push(I/R),K.forEach((B,X)=>{let he=j[X];he.p.push(...B.position.toArray()),he.q.push(...B.quaternion.toArray()),he.s.push(...B.scale.toArray())});let te=K.flatMap((I,B)=>{let X=[new Cr(I.name+".quaternion",U,j[B].q),new Pr(I.name+".position",U,j[B].p)];return(I===t||P.r.includes(I))&&X.push(new Pr(I.name+".scale",U,j[B].s)),X});ie.push(new wl(fe.name,4,te))}rt.set("happy",!0),rt.update(.001);let k=[V,...Object.values(L).map(fe=>fe.g)],de=k.map(fe=>fe.visible);k.forEach(fe=>{fe.visible=!1});let se=n.skin.color.clone();n.skin.color.set(O);let ce=await new Fu().parseAsync(e,{binary:!0,onlyVisible:!0,animations:ie});return n.skin.color.copy(se),k.forEach((fe,j)=>{fe.visible=de[j]}),rt.set(J,!0),ce}};function Oe(J){J.ink="#"+st.ink.getHexString(),J.mouthInk="#"+st.mouth.getHexString(),J.halo="#"+st.halo.getHexString();let K=yt?{...Ge,mouth:"open"}:Ge;yt&&(J.mouth*=.22+.5*Math.abs(Math.sin(J.t*11))+.28*Math.abs(Math.sin(J.t*6.3)));let ie=[J.ink,K.eyes,K.mouth,J.eye.toFixed(2),J.mouth.toFixed(2),J.gx.toFixed(0),J.gy.toFixed(0),/laugh|gasp|sleep/.test(Ge.mouth)||/heart|battery/.test(Ge.eyes)?J.t.toFixed(2):""].join();ie!==ue&&(ue=ie,Pg(p,K,J),g.needsUpdate=!0)}return rt.theme("blue",!0),je=be(Object.assign(Au())),rt}var vb={nikolas:Ag},Eb=2.45;function bb(n){let e=vb[n];if(!e)return null;let t=e(),i=new De;i.name="buddy";let s=new ui().setFromObject(t.object);t.object.scale.setScalar(Eb/Math.max(.1,s.max.y-s.min.y)),i.add(t.object);let r=[];t.object.traverse(a=>{a.isMesh&&r.push(a)});let o="happy";return{object:i,pickables:r,name:t.name,get emotion(){return o},set(a,l=!1){o=a,t.pose(t.moods?.[a]??"idle",l)},talk:a=>t.talk?.(a),lookAt:(a,l)=>t.lookAt?.(a,l),poke:()=>t.poke?.(),update:a=>t.update(a),theme(){},still(){},twirl(){},resetFace(){}}}var Xi=n=>n&&n!=="max"&&bb(n)||ap();var lp=(n,e,t)=>Math.max(e,Math.min(t,n)),cp=["laughing","love","surprised","winking","cool","excited","celebrating","charging","thinking"];function Rs(n){let s=Math.tan(11*Math.PI/180),r=Math.max((3.55- -.3)/(2*s),2.9/(2*s*n.aspect)),o=(3.55+-.3)/2;n.position.set(0,o+.6,r),n.lookAt(0,o,0),n.updateProjectionMatrix(),n.updateMatrixWorld()}function Sb(n,{theme:e="orange",still:t=!1,onTap:i,character:s}={}){let r=Yn[e],o=fi(n);o.setPixelRatio(Math.min(devicePixelRatio,2));let a=new Ln;a.environment=o.env,a.environmentIntensity=.55;let l=new dn("#ffffff",2.1),c=new dn(r.rim,1.1);l.position.set(-1.6,7,4.4),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.radius=8,l.shadow.normalBias=.03,l.shadow.bias=-4e-4,Object.assign(l.shadow.camera,{left:-3,right:3,top:4,bottom:-2,near:1,far:16}),c.position.set(3,4,-4),a.add(new Gn("#ffffff","#ffd2a8",.85),l,c);let h=new ve(new tr(2.2,48),new no({color:"#5a3a24",opacity:.16}));h.rotation.x=-Math.PI/2,h.receiveShadow=!0,a.add(h);let u=Xi(s);u.theme(e,!0),u.object.traverse(H=>{H.isMesh&&(H.castShadow=!0)});let d=_g(u);a.add(d.root);let f=new Zt(22,1,.1,60);function m(){let H=n.clientWidth,$=n.clientHeight;!H||!$||(o.setSize(H,$,!1),f.aspect=H/$,Rs(f))}let y=H=>{let $=n.getBoundingClientRect();$.width&&d.pointer(lp((H.clientX-($.left+$.width/2))/600,-1,1),lp((H.clientY-($.top+$.height*.35))/500,-1,1))},p=new io,g=new Fe,_=-1,S=0,M=H=>{let $=n.getBoundingClientRect();if(g.set((H.clientX-$.left)/$.width*2-1,1-(H.clientY-$.top)/$.height*2),p.setFromCamera(g,f),!p.intersectObjects(u.pickables,!0).length)return;let G=Math.floor(Math.random()*(_<0?cp.length:cp.length-1));_>=0&&G>=_&&G++,_=G;let ae=S?S.was:u.emotion;clearTimeout(S?.t),d.poke(),d.hop(.35,cp[G]),S={was:ae,t:setTimeout(()=>{S=0,u.emotion!==ae&&d.mood(ae)},2200)},i?.()};addEventListener("pointermove",y),n.addEventListener("click",M);let w=0,E=!1,x=0,v=!1,P=!0,C=H=>{d.update(H,f),a.updateMatrixWorld(!0)},L=H=>{let $=lp((H-w)/1e3,0,.05);w=H,o.ready&&C($),o.render(a,f),E&&(x=requestAnimationFrame(L))},N=()=>{let H=P&&!v&&!document.hidden&&!t;H!==E&&(E=H,cancelAnimationFrame(x),H&&(w=performance.now(),x=requestAnimationFrame(L)))},V=new ResizeObserver(()=>{m(),o.render(a,f)}),D=new IntersectionObserver(H=>{P=H[H.length-1].isIntersecting,N()});return m(),u.set("happy",!0),u.still(),C(0),o.render(a,f),o.softStart(a,f),V.observe(n),D.observe(n),document.addEventListener("visibilitychange",N),N(),{mood:H=>d.mood(H),say:H=>d.say(H),hush:()=>d.hush(),hop:(H,$)=>d.hop(H,$),jump:H=>d.jump(H),enter:H=>{if(t){d.mood(H??"wave");return}d.enter(H)},look:(H,$)=>d.look(H,$),face:H=>d.face(H),pause(H){v=H,N()},get ready(){return o.ready},get emotion(){return u.emotion},destroy(){P=!1,N(),V.disconnect(),D.disconnect(),document.removeEventListener("visibilitychange",N),removeEventListener("pointermove",y),n.removeEventListener("click",M),a.traverse(H=>{H.geometry?.dispose();for(let $ of[H.material].flat())$?.dispose?.()}),o.dispose()}}}var hp={brightness:0,damaged:!1,pressed:!1,highlight:!1,legHighlight:null};function Ug(n,e){let t=e.length;for(let s=0;s<t;s++){let r=s,o=Math.abs(n[s][s]);for(let c=s+1;c<t;c++){let h=Math.abs(n[c][s]);h>o&&(o=h,r=c)}if(!(o>1e-30))return null;r!==s&&([n[s],n[r]]=[n[r],n[s]],[e[s],e[r]]=[e[r],e[s]]);let a=n[s],l=a[s];for(let c=s+1;c<t;c++){let h=n[c][s]/l;if(h===0)continue;let u=n[c];for(let d=s;d<t;d++)u[d]-=h*a[d];e[c]-=h*e[s]}}let i=new Float64Array(t);for(let s=t-1;s>=0;s--){let r=e[s],o=n[s];for(let a=s+1;a<t;a++)r-=o[a]*i[a];i[s]=r/o[s]}for(let s=0;s<t;s++)if(!Number.isFinite(i[s]))return null;return i}var Hg={red:{vf:1.9,n:2,Rs:10},yellow:{vf:2,n:2,Rs:10},green:{vf:2.1,n:2,Rs:10},blue:{vf:3,n:2.6,Rs:12},white:{vf:3,n:2.6,Rs:12}},Ql=Object.fromEntries(Object.keys(Hg).map(n=>{let{vf:e,n:t,Rs:i}=Hg[n],s=.02/(Math.exp((e-.02*i)/(t*.02585))-1);return[n,{Is:s,n:t,Rs:i}]}));function up(n){return n>5e-5?Math.min(1,Math.sqrt(n/.02)):0}function Fg(n,e,t,i){let s=t*Math.log(t/(Math.SQRT2*i));if(n>s&&Math.abs(n-e)>2*t){if(e>0){let r=1+(n-e)/t;return{v:r>0?e+t*Math.log(r):s,limited:!0}}return{v:t*Math.log(n/t),limited:!0}}return{v:n,limited:!1}}function Og(n,e,t){let s=n/t;if(s>40){let o=Math.exp(40);return{i:e*(o*(1+s-40)-1),g:e*o/t}}let r=Math.exp(s);return{i:e*(r-1),g:e*r/t}}function Bg(n,e,t,i,s){let r=[];for(let o of n){if(s[o.id])continue;let a=e[o.id];if(a)if(o.kind==="led")i[o.id]=a.current>.05?(i[o.id]??0)+t:0,i[o.id]>=.1-1e-9&&(s[o.id]=!0,r.push({id:o.id,kind:"pop"}));else if(o.kind==="resistor"){let l=a.power>(o.ratingW??.25);i[o.id]=Math.max(0,(i[o.id]??0)+(l?t:-t)),i[o.id]>=.5-1e-9&&(s[o.id]=!0,r.push({id:o.id,kind:"burn"}))}else o.kind==="capacitor"&&o.polarized&&(a.voltage<-1||a.voltage>o.ratedVolts)&&(s[o.id]=!0,r.push({id:o.id,kind:"pop"}))}return r}var Gg=1e-12,ba=.001,Gu=1e12,Vg=1,Tb=100,kg=1e-6,Vu=n=>n+"#j",Wg=.25,Xg=.001,Wu=1e-9,ec=class{specs;index=new Map;nets=[];sources=[];_time=0;vj=new Map;h=Wu;capVolts={};damaged={};heat={};constructor(e,t){this.specs=e.map(o=>({...o})),t&&(this._time=t.time,this.capVolts={...t.capVolts},this.damaged={...t.damaged},this.heat={...t.heat});let i=[],s=o=>{i.includes(o)||i.push(o)},r=this.specs.find(o=>o.kind==="battery");r&&r.kind==="battery"&&s(r.neg);for(let o of this.specs)for(let a of dp(o))s(a);for(let o of this.specs)o.kind==="led"&&s(Vu(o.id));this.nets=i,i.slice(1).forEach((o,a)=>this.index.set(o,a));for(let o of this.specs)o.kind==="battery"&&o.internalOhms<=0&&this.sources.push(o.id)}get time(){return this._time}set(e,t){let i=this.specs.find(s=>s.id===e);if(!i)throw new Error(`circuit: no element "${e}"`);t.closed!==void 0&&i.kind==="switch"&&(i.closed=t.closed),t.ohms!==void 0&&i.kind==="resistor"&&(i.ohms=t.ohms)}getState(){return{time:this._time,capVolts:{...this.capVolts},damaged:{...this.damaged},heat:{...this.heat}}}solve(){this.h=Wu;let{x:e,converged:t}=this.operatingPoint();return this.snapshot(e,t,[])}step(e){let t=Math.min(Math.max(e,0),Wg),i=Math.max(1,Math.ceil(t/Xg-1e-9)),s=[],r=new Float64Array(0),o=!0,a={};for(let c=0;c<i;c++){this.h=t/i||Wu;let h=this.operatingPoint();r=h.x,o&&=h.converged;let u=this.states(r);for(let d of this.specs)d.kind==="capacitor"&&(a[d.id]=u[d.id]);for(let d of this.specs)d.kind==="capacitor"&&!this.damaged[d.id]&&(this.capVolts[d.id]=u[d.id].voltage);s.push(...Bg(this.specs,u,this.h,this.heat,this.damaged)),this._time+=t/i}this.h=Wu;let l=this.snapshot(r,o,s);for(let[c,h]of Object.entries(a))l.elements[c].damaged||(l.elements[c]={...h,damaged:!1});return l}operatingPoint(){let e=new Map(this.vj),t=this.newton(0);if(t)return{x:t,converged:!0};this.vj=new Map(e);let i=null;for(let s=.001;s>=1e-11&&(i=this.newton(s),!!i);s/=10);if(i){let s=this.newton(0);if(s)return{x:s,converged:!0}}return this.vj=e,{x:new Float64Array(this.index.size+this.sources.length),converged:!1}}newton(e){let t=this.index.size,i=t+this.sources.length;if(!i)return new Float64Array(0);let s=null;for(let r=0;r<Tb;r++){let o={G:Array.from({length:i},()=>new Float64Array(i)),rhs:new Float64Array(i)};for(let h=0;h<t;h++)o.G[h][h]+=Gg+e;for(let h of this.specs)this.stamp(o,h);let a=Ug(o.G,o.rhs);if(!a)return null;let l=!1;for(let h of this.specs){if(h.kind!=="led"||this.damaged[h.id])continue;let u=Ql[h.color],d=u.n*.02585,f=this.vj.get(h.id)??0,m=this.at(a,h.anode)-this.at(a,Vu(h.id)),y=Fg(m,f,d,u.Is);(y.limited||Math.abs(y.v-f)>kg)&&(l=!0),this.vj.set(h.id,y.v)}let c=s===null;if(s){for(let h=0;h<i;h++)if(Math.abs(a[h]-s[h])>kg*(1+Math.abs(a[h]))){c=!0;break}}if(!l&&!c||!l&&!this.specs.some(h=>h.kind==="led"))return a;s=a}return null}at(e,t){let i=this.row(t);return i>=0?e[i]:0}row(e){return this.index.get(e)??-1}conductance(e,t,i,s){let r=this.row(t),o=this.row(i);r>=0&&(e.G[r][r]+=s),o>=0&&(e.G[o][o]+=s),r>=0&&o>=0&&(e.G[r][o]-=s,e.G[o][r]-=s)}current(e,t,i,s){let r=this.row(t),o=this.row(i);r>=0&&(e.rhs[r]-=s),o>=0&&(e.rhs[o]+=s)}stamp(e,t){if(this.damaged[t.id]){let[i,s]=dp(t);this.conductance(e,i,s,1/Gu);return}switch(t.kind){case"capacitor":{let i=t.farads/this.h;this.conductance(e,t.pos,t.neg,i),this.current(e,t.neg,t.pos,i*(this.capVolts[t.id]??0));break}case"resistor":this.conductance(e,t.a,t.b,1/Math.max(t.ohms,ba));break;case"wire":this.conductance(e,t.a,t.b,1/ba);break;case"switch":this.conductance(e,t.a,t.b,1/(t.closed?ba:Gu));break;case"battery":{if(t.internalOhms>0)this.conductance(e,t.pos,t.neg,1/t.internalOhms),this.current(e,t.neg,t.pos,t.volts/t.internalOhms);else{let i=this.index.size+this.sources.indexOf(t.id),s=this.row(t.pos),r=this.row(t.neg);s>=0&&(e.G[s][i]+=1,e.G[i][s]+=1),r>=0&&(e.G[r][i]-=1,e.G[i][r]-=1),e.rhs[i]+=t.volts}break}case"led":{let i=Ql[t.color],s=i.n*.02585,r=Vu(t.id),o=this.vj.get(t.id)??0,{i:a,g:l}=Og(o,i.Is,s);this.conductance(e,t.anode,r,l),this.current(e,t.anode,r,a-l*o),this.conductance(e,r,t.cathode,1/i.Rs);break}default:break}}snapshot(e,t,i){let s={};for(let a of this.nets)a.includes("#")||(s[a]=this.at(e,a));let r=this.states(e),o=!1;for(let a of this.specs)a.kind==="battery"&&r[a.id].current>Vg&&(o=!0);return{time:this._time,voltages:s,elements:r,events:i,shortCircuit:o,converged:t}}states(e){let t=s=>this.at(e,s),i={};for(let s of this.specs){let r=0,o=0,a=!!this.damaged[s.id];if(a){let[c,h]=dp(s);o=t(c)-t(h),r=o/Gu}else switch(s.kind){case"capacitor":o=t(s.pos)-t(s.neg),r=s.farads/this.h*(o-(this.capVolts[s.id]??0));break;case"resistor":o=t(s.a)-t(s.b),r=o/Math.max(s.ohms,ba);break;case"wire":o=t(s.a)-t(s.b),r=o/ba;break;case"switch":o=t(s.a)-t(s.b),r=o/(s.closed?ba:Gu);break;case"battery":o=t(s.pos)-t(s.neg),r=s.internalOhms>0?(s.volts-o)/s.internalOhms:-(e[this.index.size+this.sources.indexOf(s.id)]??0);break;case"led":o=t(s.anode)-t(s.cathode),r=(t(Vu(s.id))-t(s.cathode))/Ql[s.color].Rs;break;default:break}let l={current:r,voltage:o,power:Math.abs(r*o),damaged:a};s.kind==="switch"&&(l.closed=s.closed),s.kind==="led"&&(l.brightness=a?0:up(r)),i[s.id]=l}return i}};function dp(n){switch(n.kind){case"battery":case"capacitor":return[n.pos,n.neg];case"led":return[n.anode,n.cathode];default:return[n.a,n.b]}}var mo={columns:30,rows:"abcdefghij",railHoles:25,pitch:2.54};var wb=[10,12,15,18,22,27,33,39,47,56,68,82],Rb=[...[1,10,100,1e3,1e4].flatMap(n=>wb.map(e=>e*n)),1e6],fp=["black","brown","red","orange","yellow","green","blue","violet","grey","white"];function pp(n){let e=Math.floor(Math.log10(n)+1e-9)-1,t=Math.round(n/10**e);return[fp[Math.floor(t/10)],fp[t%10],fp[e],"gold"]}var ds={};Cy(ds,{HIGHLIGHT:()=>Xu,SHARED:()=>Yu,canvasTexture:()=>Hr,disposeTree:()=>xp,insulation:()=>qu,markShared:()=>tc,metalAluminium:()=>mp,metalSteel:()=>Os,metalTin:()=>pi,plasticBlack:()=>go,plasticBoard:()=>gp,rubber:()=>yp});var pi=new Gt({color:13949149,metalness:1,roughness:.3,name:"tin"}),Os=new Gt({color:12107462,metalness:1,roughness:.38,name:"steel"}),mp=new Gt({color:14672872,metalness:1,roughness:.25,name:"aluminium"}),gp=new At({color:15987179,roughness:.62,clearcoat:.08,name:"board"}),go=new At({color:1842207,roughness:.42,clearcoat:.25,clearcoatRoughness:.4,name:"black"}),yp=new Gt({color:2829102,roughness:.85,name:"rubber"}),Xu=new Se(2854143),Yg=new Map,Db={red:15020589,black:2302758,yellow:16041008,green:2269274,blue:2781147,orange:15895070,white:15921903};function qu(n){let e=Yg.get(n);return e||(e=new At({color:Db[n]??8947848,roughness:.45,clearcoat:.35,clearcoatRoughness:.35,name:`wire-${n}`}),e.userData.shared=!0,Yg.set(n,e)),e}function Hr(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"));let r=new an(s);return i&&(r.colorSpace=Qt),r.anisotropy=8,r}function tc(n){return n.userData.shared=!0,n}function xp(n,e=Yu){let t=i=>!!i.userData?.shared;n.traverse(i=>{let s=i;s.geometry&&!(i instanceof zn)&&!t(s.geometry)&&s.geometry.dispose();let r=s.material?Array.isArray(s.material)?s.material:[s.material]:[];for(let o of r)if(!(e.has(o)||t(o))){for(let a of Object.values(o))a instanceof hi&&!t(a)&&a.dispose();o.dispose()}})}var Yu=new Set([pi,Os,mp,gp,go,yp]);var VR=mo.pitch,Mp={width:82.5,depth:54.5,height:8.5},Zg=1.2,WR={width:Mp.width-2*Zg,depth:Mp.depth-2*Zg};var As=6,nc={side:2.5,height:14},Nb=.8,$g=new Kt(.64,As+1,.64);$g.userData.shared=!0;var Jg=new Tn(nc.side,nc.height,nc.side,2,.35);Jg.userData.shared=!0;function Kg(n,e,t){let i=n.distanceTo(e),s=t+.2*i,r=new z(0,1,0),o=n.clone().lerp(e,.5).addScaledVector(r,s);return new Dn([n.clone(),n.clone().addScaledVector(r,s*.55),o,e.clone().addScaledVector(r,s*.55),e.clone()],!1,"centripetal")}function _p(n,e,t){let i=new De;i.name=`jumper-${n}`;let s=[0,1].map(()=>{let l=new De,c=new ve($g,pi);c.position.y=-(As+1)/2+.5,l.add(c);let h=new ve(Jg,go);return h.position.y=nc.height/2+.05,l.add(h),i.add(l),l}),r=new ve(new Ht,qu(n));i.add(r);let o={a:new z,b:new z},a=(l,c)=>{s[0].position.copy(l),s[1].position.copy(c),o.a.copy(l).setY(l.y-As),o.b.copy(c).setY(c.y-As);let h=new z(0,nc.height-.5,0);r.geometry.dispose(),r.geometry=new _i(Kg(l.clone().add(h),c.clone().add(h),4),72,Nb,10,!1)};return a(e,t),{group:i,legTips:o,setEnds:a,setState:()=>{},update:()=>{},dispose:()=>{r.geometry.dispose(),i.removeFromParent()}}}var jg=new Gt({color:13949149,metalness:.6,roughness:.3,emissive:Xu,emissiveIntensity:.9,name:"leg-lit"});function Fr(n){let e={...hp},t=n.body.map(s=>s.emissive.clone()),i=new Map;for(let s of Object.values(n.legs))for(let r of s)i.set(r,r.material);return{group:n.group,legTips:n.legTips,setState(s,r=!1){let o=e;if(e={...e,...s},e.highlight!==o.highlight&&n.body.forEach((a,l)=>{e.highlight?a.emissive.copy(Xu).multiplyScalar(.16):a.emissive.copy(t[l])}),e.legHighlight!==o.legHighlight)for(let[a,l]of Object.entries(n.legs))for(let c of l)c.material=a===e.legHighlight?jg:i.get(c)??pi;n.onState?.(e,o,r)},update(s){n.onUpdate?.(s)},dispose(){n.onDispose?.();for(let[s,r]of i)s.material=r;xp(n.group,new Set([...Yu,jg])),n.group.removeFromParent()}}}function Qg(n,e){let t=new ea,i=n[0].clone();for(let s=1;s<n.length-1;s++){let r=n[s],o=r.clone().sub(n[s-1]).normalize(),a=n[s+1].clone().sub(r).normalize(),l=r.clone().addScaledVector(o,-e),c=r.clone().addScaledVector(a,e);t.add(new eo(i,l)),t.add(new nr(l,r.clone(),c)),i=c}return t.add(new eo(i,n[n.length-1].clone())),t}var Ub=null,Hb=()=>Ub??=tc(Hr(64,64,n=>{let e=n.createRadialGradient(32,32,2,32,32,32);e.addColorStop(0,"rgba(120,118,115,0.85)"),e.addColorStop(.5,"rgba(140,138,134,0.35)"),e.addColorStop(1,"rgba(150,148,144,0)"),n.fillStyle=e,n.fillRect(0,0,64,64)})),ey=1.8;function Sa(n,e,t=1){let i=new De;i.position.copy(e),n.add(i);let s=Array.from({length:14},(o,a)=>{let l=new Xn({map:Hb(),transparent:!0,depthWrite:!1,opacity:0}),c=new zn(l);return i.add(c),{s:c,m:l,delay:a*.05,v:new z((Math.random()-.5)*3,6+Math.random()*5,(Math.random()-.5)*3).multiplyScalar(t),spin:Math.random()}}),r=0;return{update(o){r+=o;for(let a of s){let l=r-a.delay;if(l<0)continue;let c=l/ey;a.s.position.copy(a.v).multiplyScalar(l*(1-.35*c)),a.s.scale.setScalar(t*(1.5+7*c)),a.m.opacity=Math.max(0,c<.12?c/.12:1-(c-.12)/.88)*.8,a.m.rotation=a.spin+l*.6}return r<ey+.7},dispose(){s.forEach(o=>o.m.dispose()),i.removeFromParent()}}}var yo=class{list=[];add(e){this.list.push(e)}update(e){this.list=this.list.filter(t=>{let i=t.update(e);return i||t.dispose(),i})}dispose(){this.list.forEach(e=>e.dispose()),this.list=[]}};var Fb={red:13111324,yellow:15773184,green:959816,blue:1788120,white:15659770},Zu={red:16726830,yellow:16765498,green:4587386,blue:5211903,white:16777215},ic={anode:28,cathode:26},Bs=2.54,jn={r:2.9,h:1,flat:2.45},zs={r:2.5,h:5.3},ty=n=>{let e=new Kt(.5,n,.5);return e.translate(0,-n/2,0),e};function Ob(){let n=new di,e=Math.acos(jn.flat/jn.r);n.absarc(0,0,jn.r,e,Math.PI*2-e,!1),n.lineTo(jn.flat,jn.r*Math.sin(e));let t=new Ns(n,{depth:jn.h,bevelEnabled:!0,bevelThickness:.12,bevelSize:.12,bevelSegments:3,curveSegments:48});return t.rotateX(-Math.PI/2),t.translate(0,.12,0),t}function Bb(){let n=[new Fe(.001,jn.h),new Fe(zs.r,jn.h)];n.push(new Fe(zs.r,jn.h+zs.h));for(let e=1;e<=16;e++){let t=e/16*Math.PI/2;n.push(new Fe(zs.r*Math.cos(t)+.001,jn.h+zs.h+zs.r*Math.sin(t)))}return new zi(n,48)}var zb=null,kb=()=>zb??=tc(Hr(128,128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.25,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}));function sc(n){let e=new De;e.name=`led-${n}`;let t=new Se(Fb[n]),i=new At({color:t,roughness:.12,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:n==="white"?.6:.9,emissive:new Se(Zu[n]),emissiveIntensity:0,depthWrite:!1,name:"epoxy"}),s=new ve(Ob(),i);s.renderOrder=2,e.add(s);let r=new ve(Bb(),i);r.renderOrder=2,e.add(r);let o=new De;e.add(o);let a=new ve(new Kt(.9,4.4,.45),Os);a.position.set(Bs/2-.35,jn.h+2,0),o.add(a);let l=new ve(new Jt(.8,.5,.6,20,1,!0),Os);l.position.set(Bs/2-.55,jn.h+4.45,0),o.add(l);let c=new ve(new Kt(.5,4.2,.45),Os);c.position.set(-Bs/2+.3,jn.h+1.9,0),o.add(c);let h=new ve(new Kt(.32,.12,.32),new Gt({color:2763306,emissive:new Se(Zu[n]),emissiveIntensity:0}));h.position.set(Bs/2-.55,jn.h+4.55,0),o.add(h);let u=new ve(new _i(new nr(new z(Bs/2-.55,jn.h+4.6,0),new z(0,jn.h+5.6,0),new z(-Bs/2+.3,jn.h+4,0)),16,.03,4),pi);o.add(u);let d=new ve(ty(ic.anode),pi);d.position.x=-Bs/2,e.add(d);let f=new ve(ty(ic.cathode),pi);f.position.x=Bs/2,e.add(f);let m={anode:new z(-Bs/2,-ic.anode,0),cathode:new z(Bs/2,-ic.cathode,0)},y=new zn(new Xn({map:kb(),color:Zu[n],transparent:!0,depthWrite:!1,blending:En,opacity:0}));y.position.y=jn.h+zs.h+.6,e.add(y);let p=new ve(new _i(new Dn([[.4,9,.6],[1.2,8.1,1.7],[1.9,7,1.4],[2.3,5.6,1],[2.5,4.6,.3]].map(E=>new z(E[0],E[1],E[2]))),24,.11,5),new Gt({color:1708556,roughness:.9}));p.visible=!1,e.add(p);let g=new ve(new ln(zs.r+.03,32,10,0,Math.PI*2,0,Math.PI*.42),new Gt({color:1313800,roughness:.95,transparent:!0,opacity:.85}));g.position.y=jn.h+zs.h,g.visible=!1,e.add(g);let _=new yo,S=0,M=0;return Fr({group:e,legTips:m,legs:{anode:[d],cathode:[f]},body:[],onState(E,x,v){M=E.damaged?0:E.brightness,i.color.copy(t).multiplyScalar(E.damaged?.2:1),i.roughness=E.damaged?.6:.12,p.visible=E.damaged,g.visible=E.damaged,E.damaged&&!x.damaged&&!v&&_.add(Sa(e,new z(0,jn.h+zs.h+2,0),1)),i.emissive.set(E.highlight&&!M?2854143:Zu[n]),E.highlight&&!M&&(i.emissiveIntensity=.15)},onUpdate(E){S+=E;let x=M*(1+.015*Math.sin(S*47));(x>0||i.emissiveIntensity>0)&&(i.emissiveIntensity=x>0?.15+x*.95:i.emissive.getHex()===2854143?.15:0,i.opacity=x>0?.9+.08*x:n==="white"?.6:.9,h.material.emissiveIntensity=x*6),y.material.opacity=Math.min(.85,x*.95),y.scale.setScalar(8+22*x),_.update(E)},onDispose(){_.dispose(),y.material.dispose()}})}var rc=6.3;function Gb(n){let e=Math.abs(n)/(rc/2);return e>.94?1.2*Math.sqrt(Math.max(0,1-((e-.94)/.06)**2))*.9+.12:e>.62?1.2:e>.5?1+.2*(.5-.5*Math.cos(Math.PI*(e-.5)/.12)):1}function ny(n,e,t,i){let s=[];for(let o=0;o<=i;o++){let a=n+(e-n)*(o/i);s.push(new Fe(Math.max(.001,Gb(a)*t),a))}let r=new zi(s,40);return r.rotateZ(-Math.PI/2),r}var Vb={black:1776411,brown:8011031,red:13773346,orange:15759890,yellow:16109337,green:2398780,blue:2381769,violet:8077252,grey:9079434,white:15987696},iy=new Map,Wb=n=>{let e=iy.get(n);return e||(e=n==="gold"?new At({color:14198330,metalness:.85,roughness:.35,name:"band-gold"}):new At({color:Vb[n],roughness:.5,clearcoat:.3,name:`band-${n}`}),e.userData.shared=!0,iy.set(n,e)),e},$u=9.4;function vp(n,e=4){let t=Math.max(3,Math.min(8,e))*mo.pitch,i=t/2,s=new De;s.name=`resistor-${n}`;let r=new At({color:14468506,roughness:.55,clearcoat:.25,clearcoatRoughness:.5,name:"resistor-body"}),o=new ve(ny(-rc/2,rc/2,1,80),r);s.add(o);let[a,l,c,h]=pp(n),u=[[a,-2.15],[l,-1.3],[c,-.45],[h,2.15]].map(([M,w])=>{let E=new ve(ny(w-.3,w+.3,1.012,6),Wb(M));return s.add(E),E}),d=u.map(M=>M.material),f=new At({color:2759184,roughness:.95,name:"scorched"}),m=Math.min(.9,i-rc/2-.15),y=M=>new ve(new _i(Qg([new z(M*(rc/2-.4),0,0),new z(M*i,0,0),new z(M*i,-$u,0)],m),48,.3,8),pi),p=y(-1),g=y(1);s.add(p,g);let _={a:new z(-i,-$u,0),b:new z(i,-$u,0)},S=new yo;return Fr({group:s,legTips:_,legs:{a:[p],b:[g]},body:[r],onState(M,w,E){r.color.set(M.damaged?3810326:14468506),r.roughness=M.damaged?.95:.55,r.clearcoat=M.damaged?0:.25,u.forEach((x,v)=>{x.material=M.damaged?f:d[v]}),M.damaged&&!w.damaged&&!E&&S.add(Sa(s,new z(0,1.5,0),.8))},onUpdate:M=>S.update(M),onDispose(){S.dispose(),f.dispose()}})}var Ju=mo.pitch,fs={w:6,h:3.4,d:6},Xb={black:2763310,red:14693935,blue:3107800,yellow:15909166},sy=.6;function Ep(n="black"){let e=new De;e.name=`button-${n}`;let t=new z(Ju,0,1.5*Ju),i=new ve(new Tn(fs.w,fs.h,fs.d,3,.35),go);i.position.set(t.x,fs.h/2+.25,t.z),e.add(i);let s=new ve(new Kt(fs.w+.1,.22,fs.d+.1),Os);s.position.set(t.x,fs.h+.36,t.z),e.add(s);for(let d of[-1,1]){let f=new ve(new Kt(.2,2.2,1.6),Os);f.position.set(t.x+d*(fs.w/2+.1),fs.h-.6,t.z),e.add(f)}let r=new At({color:Xb[n],roughness:.35,clearcoat:.5,clearcoatRoughness:.3,name:"button-cap"}),o=new De;o.position.set(t.x,fs.h+.47,t.z),e.add(o);let a=new ve(new Jt(1.75,1.75,1.3,40),r);a.position.y=.65,o.add(a);let l=new ve(new ln(1.75,40,10,0,Math.PI*2,0,Math.PI*.18),r);l.position.y=1.3-1.75*Math.cos(Math.PI*.18),o.add(l);let c={},h={},u=[["1",0,0],["2",0,3],["3",2,0],["4",2,3]];for(let[d,f,m]of u){let y=f*Ju,p=m*Ju,g=m===0?-1:1,_=t.z+g*(fs.d/2-.2),S=.9,M=new ve(new Kt(.7,.3,Math.abs(p-_)+.3),pi);M.position.set(y,S,(p+_)/2),e.add(M);let w=new ve(new Kt(.7,S+As+.15,.3),pi);w.position.set(y,(S-As)/2,p),e.add(w),c[d]=[M,w],h[d]=new z(y,-As,p)}return Fr({group:e,legTips:h,legs:c,body:[r],onState(d){o.position.y=fs.h+.47-(d.pressed?sy:0)}})}var ry={volts:3,internalOhms:50},Ta={w:28,h:4.4,d:36},bp=12,Sp=3.2;function qb(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d"),t=e.createRadialGradient(200,190,20,256,256,256);t.addColorStop(0,"#f4f6f9"),t.addColorStop(.7,"#cfd4db"),t.addColorStop(1,"#a9b0ba"),e.fillStyle=t,e.beginPath(),e.arc(256,256,256,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(80, 88, 100, .35)",e.lineWidth=10,e.beginPath(),e.arc(256,256,226,0,Math.PI*2),e.stroke(),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#e3262d",e.font="800 150px Poppins, Arial, sans-serif",e.fillText("+",256,112),e.fillStyle="#4b5361",e.font="800 150px Poppins, Arial, sans-serif",e.fillText("3V",256,290),e.fillStyle="#6b7380",e.font="700 56px Poppins, Arial, sans-serif",e.fillText("CR2032",256,400);let i=new an(n);return i.colorSpace=Qt,i.anisotropy=8,i}function Ku(){let n=[],e=a=>(n.push(a),a),t=new De;t.name="coin-cell";let i=new ve(e(new Tn(Ta.w,Ta.h,Ta.d,4,2)),ds.plasticBlack);i.position.y=Ta.h/2,t.add(i);let s=new ve(e(new Jt(bp,bp,Sp,64,1,!0)),ds.metalSteel);s.position.y=Ta.h+Sp/2,t.add(s);let r=new ve(e(new tr(bp,64)),e(new At({map:e(qb()),metalness:.6,roughness:.32,clearcoat:.3})));r.rotation.x=-Math.PI/2,r.position.y=Ta.h+Sp+.01,t.add(r);let o=e(new Kt(6,.8,10));for(let a of[-1,1]){let l=new ve(o,ds.metalTin);l.position.set(0,.5,a*21),t.add(l)}return t.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),{group:t,dispose(){n.forEach(a=>a.dispose()),t.removeFromParent()}}}var Et=(n=0,e=0,t=0)=>new z(n,e,t),wa=(n,e,t)=>Math.max(e,Math.min(t,n)),Yb=n=>n*n*(3-2*n),Tp=n=>1-(1-n)**3,oy=n=>n*n*n,Ft={x:62,z:32},wp=3.4,Zb=2.6,mi={battery:{at:Et(-Ft.x,0,0),gap:[Et(-Ft.x,0,-25),Et(-Ft.x,0,25)],box:[30,62]},wire:{at:Et(0,0,-Ft.z),gap:[Et(-17,0,-Ft.z),Et(17,0,-Ft.z)],box:[46,18]},led:{at:Et(Ft.x,0,0),gap:[Et(Ft.x,0,-3.3),Et(Ft.x,0,3.3)],box:[22,28]}},hr={at:Et(0,0,Ft.z),half:11},Rp={wide:{battery:Et(136,0,-26),wire:Et(136,0,2),led:Et(136,0,28),panel:[104,-48,64,96]},tall:{battery:Et(-46,0,64),wire:Et(4,0,64),led:Et(48,0,64),panel:[-80,48,160,32]}},Or={x0:-Ft.x-50,x1:Ft.x+34,z0:-Ft.z-22,z1:Ft.z+34},Ra=["battery","wire","led"],$b=[[Et(-Ft.x,0,-25),Et(-Ft.x,0,-Ft.z),Et(-17,0,-Ft.z)],[Et(17,0,-Ft.z),Et(Ft.x,0,-Ft.z),Et(Ft.x,0,-3.3)],[Et(Ft.x,0,3.3),Et(Ft.x,0,Ft.z),Et(hr.half,0,Ft.z)],[Et(-hr.half,0,Ft.z),Et(-Ft.x,0,Ft.z),Et(-Ft.x,0,25)]];function Cp(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new an(i);return s.colorSpace=Qt,s.anisotropy=8,s}var qi={x0:-120,x1:120,z0:-60,z1:56};function Jb(){let e=(qi.x1-qi.x0)*8,t=(qi.z1-qi.z0)*8,i=r=>(r-qi.x0)*8,s=r=>(r-qi.z0)*8;return Cp(e,t,r=>{let o=(a,l,c,h,u)=>{r.beginPath(),r.roundRect(a,l,c,h,u)};r.setLineDash([24,2.2*8]),r.lineWidth=1.1*8,r.strokeStyle="#94a0b4";for(let a of Object.values(mi)){let[l,c]=a.box;o(i(a.at.x-l/2),s(a.at.z-c/2),l*8,c*8,32),r.stroke()}r.setLineDash([]),r.textAlign="center",r.textBaseline="middle",r.fillStyle="#5f6878",r.font="800 48px Poppins, Arial, sans-serif",r.fillText("BATTERY",i(-Ft.x-34),s(0)),r.fillText("WIRE",i(0),s(-Ft.z-15)),r.fillText("LED",i(Ft.x+22),s(0)),r.fillText("SWITCH",i(0),s(Ft.z+13)),r.font="800 64px Poppins, Arial, sans-serif",r.fillStyle="#e3262d",r.fillText("+",i(-Ft.x-9),s(-24)),r.fillText("+",i(Ft.x+9),s(-6)),r.fillStyle="#4b5361",r.fillText("\u2212",i(-Ft.x-9),s(24)),r.fillText("\u2212",i(Ft.x+9),s(6))})}var Kb=()=>{let n=Cp(64,64,e=>{e.fillStyle="#ffffff",e.fillRect(0,0,64,64),e.fillStyle="#dde2ea",e.beginPath(),e.arc(32,32,4.5,0,Math.PI*2),e.fill()});return n.wrapS=n.wrapT=wr,n.repeat.set(250,250),n},jb=(n,e)=>Cp(n*8,e*8,t=>{t.fillStyle="#eef1f6",t.beginPath(),t.roundRect(0,0,n*8,e*8,72),t.fill(),t.fillStyle="#9ca5b4",t.font="800 40px Poppins, Arial, sans-serif",t.textAlign="left",t.textBaseline="top",t.fillText("PARTS",40,30)}),Ap=class{constructor(e){this.pts=e,this.cum=[0];for(let t=1;t<e.length;t++)this.cum.push(this.cum[t-1]+e[t].distanceTo(e[t-1]))}get length(){return this.cum[this.cum.length-1]||0}at(e,t){let i=this.cum,s=i.length,r=i[s-1];e=(e%r+r)%r;let o=0,a=s-1;for(;a-o>1;){let l=o+a>>1;i[l]<=e?o=l:a=l}return t.lerpVectors(this.pts[o],this.pts[a],(e-i[o])/(i[a]-i[o]||1))}};function Qb(n,{theme:e="orange",still:t=!1,onEvent:i=()=>{}}={}){let s=Yn[e]??Yn.orange,r=fi(n),o=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;r.setPixelRatio(Math.min(devicePixelRatio,2));let a=[],l=Y=>(a.push(Y),Y),c=new Ln;c.environment=r.env,c.environmentIntensity=.85;let h=new dn("#ffffff",1.6),u=new dn(s.rim,.5);h.position.set(-60,220,90),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.radius=6,h.shadow.normalBias=.5,h.shadow.bias=-5e-4,Object.assign(h.shadow.camera,{left:-140,right:140,top:130,bottom:-130,near:20,far:500}),u.position.set(90,120,-140),c.add(new Gn("#ffffff","#ffe8d2",.6),h,u);let d=Y=>Y.traverse(T=>{T.isMesh&&(T.castShadow=!0)}),f=new ve(l(new xn(2e3,2e3)),l(new Gt({map:l(Kb()),roughness:.9})));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,c.add(f);let m=new ve(l(new xn(qi.x1-qi.x0,qi.z1-qi.z0)),l(new Gt({map:l(Jb()),transparent:!0,roughness:.8,depthWrite:!1})));m.rotation.x=-Math.PI/2,m.position.set((qi.x0+qi.x1)/2,.03,(qi.z0+qi.z1)/2),m.receiveShadow=!0,c.add(m);let y={};for(let[Y,T]of Object.entries(Rp)){let[A,F,W,q]=T.panel,ye=new ve(l(new xn(W,q)),l(new Gt({map:l(jb(W,q)),transparent:!0,roughness:.8,depthWrite:!1})));ye.rotation.x=-Math.PI/2,ye.position.set(A+W/2,.05,F+q/2),ye.receiveShadow=!0,ye.visible=!1,c.add(ye),y[Y]=ye}let p="wide",g=Rp.wide,_=1,S=l(new Gt({color:"#2f3542",roughness:.5,emissive:"#ffb000",emissiveIntensity:0})),M=l(new Jt(wp/2,wp/2,.6,24));for(let Y of $b)for(let T=0;T<Y.length;T++){let A=new ve(M,S);if(A.position.copy(Y[T]).setY(.3),A.receiveShadow=!0,c.add(A),T===Y.length-1)break;let F=Y[T],W=Y[T+1],q=F.distanceTo(W),ye=new ve(l(new Kt(q,.6,wp)),S);ye.position.copy(F).lerp(W,.5).setY(.3),ye.rotation.y=-Math.atan2(W.z-F.z,W.x-F.x),ye.receiveShadow=!0,c.add(ye)}let w=l(new Jt(3.1,3.1,.9,28)),E=[];for(let[Y,T]of Object.entries(mi))for(let A of T.gap){let F=new ve(w,l(new Gt({color:"#d4d8dd",metalness:1,roughness:.3,emissive:"#22c55e",emissiveIntensity:0})));F.position.copy(A).setY(.45),c.add(F),E.push({m:F,id:Y,flash:0})}for(let Y of Object.values(mi)){let[T,A]=Y.box;Y.glow=l(new zt({color:"#1c9bf0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));let F=new ve(l(new xn(T+4,A+4)),Y.glow);F.rotation.x=-Math.PI/2,F.position.copy(Y.at).setY(.08),c.add(F),Y.on=0,Y.want=0,Y.near=0}let x={closed:!1,angle:.95,glow:0,busy:!1},v=new De;v.position.copy(hr.at),c.add(v);let P=new ve(l(new Tn(30,2.4,9,3,1)),l(new At({color:"#ffffff",roughness:.45,clearcoat:.4})));P.position.y=1.2,v.add(P);let C=l(new Tn(3.2,7,4.2,2,.6)),L=new ve(C,ds.metalSteel);L.position.set(-hr.half,5.5,0),v.add(L);let N=new ve(C,ds.metalSteel);N.position.set(hr.half,5.5,0),v.add(N);let V=new De;V.position.set(-hr.half,7.6,0),v.add(V);let D=new ve(l(new Tn(hr.half*2+2,1.1,2.6,2,.4)),ds.metalAluminium);D.position.x=hr.half,V.add(D);let H=l(new At({color:"#e3262d",roughness:.35,clearcoat:.6,emissive:"#ff6a4a",emissiveIntensity:0})),$=new ve(l(new Qn(2.2,5,8,20)),H);$.rotation.z=Math.PI/2,$.position.set(hr.half*2+4.5,0,0),V.add($);let G=new ve(l(new Kt(46,30,22)),l(new zt({visible:!1})));G.position.set(3,10,0),v.add(G),d(v);let ae={},ee=l(new ln(1,12,10)),re=l(new zt({visible:!1}));function le(Y,T,A,F,W){let q=new De;q.add(T),c.add(q);let ye=new ve(ee,re);ye.scale.setScalar(A),ye.position.y=4,q.add(ye);let Me={id:Y,g:q,obj:T,grab:ye,placedTurn:F,trayTurn:W,state:"tray",pos:g[Y].clone(),turn:W,hover:0,pop:0,bob:Math.random()*6};return ae[Y]=Me,Me}let Ge=Ku();d(Ge.group),le("battery",Ge.group,26,0,Math.PI/2);let qe=new De;{let F=ds.insulation("yellow"),W=new Dn([Et(-17+4.5,1.7,0),Et(-7,1.7+2.2,-3.5),Et(0,1.7+3,-4.5),Et(7,1.7+2.2,-3.5),Et(17-4.5,1.7,0)],!1,"centripetal");qe.add(new ve(l(new _i(W,48,1.7,14,!1)),F));let q=l(new ln(1.7,14,10)),ye=l(new Jt(.75,.75,4.5+.6,12));for(let Me of[-1,1]){let Ne=new ve(q,F);Ne.position.set(Me*(17-4.5),1.7,0),qe.add(Ne);let ze=new ve(ye,ds.metalTin);ze.rotation.z=Math.PI/2,ze.position.set(Me*(17-4.5/2),.9,0),qe.add(ze)}d(qe)}le("wire",qe,22,0,0);let oe=sc("red");oe.group.scale.setScalar(Zb),oe.group.position.y=1.2,d(oe.group),oe.group.traverse(Y=>{Y.isMesh&&Y.geometry?.parameters?.height>=20&&(Y.scale.y=.06)}),le("led",oe.group,20,-Math.PI/2,-Math.PI/2);let Pe=new Vi("#ff3b2e",0,110,1.6);Pe.position.set(Ft.x,26,0),c.add(Pe);let we=new ve(l(new ir(14,16.5,48)),l(new zt({color:"#1c9bf0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1})));we.rotation.x=-Math.PI/2,we.position.y=.12,c.add(we);let He=Y=>{Y.g.position.copy(Y.pos),Y.g.rotation.y=Y.turn,Y.g.scale.setScalar(1+.07*Y.hover+.1*Y.pop)};Object.values(ae).forEach(He);let _e=new Ap([Et(-Ft.x,0,-25),Et(-Ft.x,0,-Ft.z),Et(Ft.x,0,-Ft.z),Et(Ft.x,0,Ft.z),Et(-Ft.x,0,Ft.z),Et(-Ft.x,0,25),Et(-Ft.x,0,-25)].map(Y=>Y.setY(1.6))),Ve=54,ft=l(new zt({color:"#ffc21a",toneMapped:!1,transparent:!0})),Be=new qn(l(new ln(1.25,12,10)),ft,Ve);Be.frustumCulled=!1,Be.visible=!1,c.add(Be);let Ye=new $t,je=Et(),ue=null,Ce=null,Ee=0,Ze=!1,me=!1,be=Y=>ae[Y].state==="in",Le=()=>Ra.every(be);function st(){let Y=[{kind:"switch",id:"sw",a:"S1",b:"S2",closed:x.closed},{kind:"wire",id:"l1",a:"P",b:"WA"},{kind:"wire",id:"l2",a:"WB",b:"LA"},{kind:"wire",id:"l3",a:"LK",b:"S1"},{kind:"wire",id:"l4",a:"S2",b:"N"}];return be("battery")&&Y.push({kind:"battery",id:"bat",pos:"P",neg:"N",...ry}),be("wire")&&Y.push({kind:"wire",id:"w",a:"WA",b:"WB"}),be("led")&&Y.push({kind:"led",id:"led",anode:"LA",cathode:"LK",color:"red"}),Y}let nt=Y=>{ue=new ec(st(),Y),Ce=ue.solve()},$e=[],O=(Y,T,A)=>{$e.push({t:0,dur:Y,fn:T,done:A})},yt=(Y,T)=>O(Y,()=>{},T);function ht(Y){let T=mi[Y.id],A=Y.pos.clone(),F=T.at.clone().setY(10),W=Y.turn;Y.state="fly",O(.16,q=>{let ye=Tp(q);Y.pos.lerpVectors(A,F,ye),Y.turn=W+(Y.placedTurn-W)*ye},()=>O(.12,q=>{Y.pos.lerpVectors(F,T.at,oy(q))},()=>{Y.pos.copy(T.at),Y.turn=Y.placedTurn,Y.state="in",Y.pop=1,T.want=0,E.filter(q=>q.id===Y.id).forEach(q=>{q.flash=1}),Hn(.7),nt(ue.getState()),i("placed",Y.id),Le()&&!me&&(me=!0,yt(.4,()=>i("ready")))}))}function rt(Y){let T=mi[Y.id],A=Y.pos.clone(),F=T.at.clone().setY(10),W=Y.turn;Y.state="fly",T.want=1,O(.6,q=>{let ye=Yb(q);Y.pos.lerpVectors(A,F,ye),Y.pos.y+=22*Math.sin(Math.PI*q),Y.turn=W+(Y.placedTurn-W)*ye},()=>ht(Y))}function Oe(Y){let T=Y.pos.clone(),A=g[Y.id].clone(),F=Y.turn;Y.state="fly",O(.45,W=>{let q=Tp(W);Y.pos.lerpVectors(T,A,q),Y.pos.y+=12*Math.sin(Math.PI*W),Y.turn=F+(Y.trayTurn-F)*q},()=>{Y.state="tray"})}function J(Y=!x.closed){if(!Le()||x.busy)return;x.busy=!0;let T=x.angle,A=Y?0:.95;O(.24,F=>{x.angle=T+(A-T)*(Y?oy(F):Tp(F))},()=>{x.angle=A,x.closed=Y,x.busy=!1,Hn(Y?.9:.4),nt(ue.getState()),i("switch",Y?"on":"off")})}let K=new io,ie=new Fe,R=new Ji(Et(0,1,0),0),b=Et(),k=Y=>{let T=n.getBoundingClientRect();ie.set((Y.clientX-T.left)/T.width*2-1,1-(Y.clientY-T.top)/T.height*2),K.setFromCamera(ie,pe)},de=(Y=0)=>(R.constant=-Y,K.ray.intersectPlane(R,b)?b:null),se={x:0,y:0},ce=null,fe=null,j=null,U=null;function te(){for(let Y of Object.values(ae))if(Y.state==="tray"&&K.intersectObject(Y.grab).length)return{kind:"part",p:Y};return Le()&&K.intersectObject(G).length?{kind:"switch"}:null}let I=(Y,T)=>{let A=null,F=1e9;for(let[W,q]of Object.entries(mi)){if(be(W))continue;let ye=Math.hypot((Y-q.at.x)/(q.box[0]/2+10),(T-q.at.z)/(q.box[1]/2+10));ye<F&&(F=ye,A=W)}return A&&F<1?A:null};function B(Y){if(!t&&(k(Y),j={x:Y.clientX,y:Y.clientY,moved:0},U=te(),U?.kind==="part")){let T=U.p;T.state="drag",fe={p:T,to:T.pos.clone().setY(14),over:null},mi[T.id].want=1,n.setPointerCapture(Y.pointerId),n.style.cursor="grabbing",i("grab",T.id)}}function X(Y){let T=n.getBoundingClientRect();if(se.x=wa((Y.clientX-T.left)/T.width*2-1,-1,1),se.y=wa((Y.clientY-T.top)/T.height*2-1,-1,1),j&&(j.moved=Math.max(j.moved,Math.hypot(Y.clientX-j.x,Y.clientY-j.y))),k(Y),fe){let A=de(8);if(!A)return;let F=wa(A.x,-160,160),W=wa(A.z,-90,100),q=I(F,W),ye=q===fe.p.id;fe.to.set(ye?mi[q].at.x:F,ye?7:14,ye?mi[q].at.z:W),ye&&fe.over!==q&&i("near",fe.p.id),fe.over=q,mi[fe.p.id].near=ye?1:0;return}Y.pointerType!=="touch"&&(ce=t?null:te(),n.style.cursor=ce?ce.kind==="part"?"grab":"pointer":"")}function he(Y){let T=!j||j.moved<6;if(j=null,fe){let{p:F,over:W}=fe;fe=null,n.style.cursor="",mi[F.id].near=0,W===F.id?ht(F):T?rt(F):(mi[F.id].want=0,Oe(F),W?i("wrong",W):i("drop",F.id));return}if(!T||!U)return;k(Y);let A=te();A?.kind===U.kind&&(A.kind==="switch"&&J(),U=null)}function xe(){fe||(ce=null,n.style.cursor="")}n.addEventListener("pointerdown",B),n.addEventListener("pointermove",X),n.addEventListener("pointerup",he),n.addEventListener("pointercancel",he),n.addEventListener("pointerleave",xe);let pe=new Zt(24,1,1,4e3),ke=Et(),Je=Et(),Ie=Et(0,1,0),Ke=Et(),ot=Et(),ge=Et(),Xe=null,gt=!1,cn=()=>Object.values(ae).some(Y=>Y.state!=="in");function on(){let Y=[[Or.x0,Or.z0],[Or.x1,Or.z0],[Or.x0,Or.z1],[Or.x1,Or.z1]];if(cn()){let[ze,it,_t,St]=g.panel;Y.push([ze,it],[ze+_t,it],[ze,it+St],[ze+_t,it+St])}let T=Y.map(([ze,it])=>Et(ze,0,it)),A=new ui;T.forEach(ze=>A.expandByPoint(ze));let F=A.getCenter(Et()).setY(0),W=(gt?62:55)*Math.PI/180;Je.set(0,Math.sin(W),Math.cos(W));let q=Math.tan(pe.fov*Math.PI/360)*.95,ye=q*pe.aspect*.97,Me=40,Ne=5e3;for(let ze=0;ze<30;ze++){let it=(Me+Ne)/2;pe.position.copy(F).addScaledVector(Je,it),pe.lookAt(F),pe.updateMatrixWorld(),T.every(St=>{ke.copy(St).applyMatrix4(pe.matrixWorldInverse);let tt=-ke.z;return tt>0&&Math.abs(ke.x)/tt<=ye&&Math.abs(ke.y)/tt<=q})?Ne=it:Me=it}return{look:F,pos:F.clone().addScaledVector(Je,Ne)}}let vt={pos:Et(),look:Et(),vp:Et(),vl:Et(),lean:Et(),vlean:Et(),dolly:0,shake:0,set:!1,focus:null,focusUntil:0},gi=(Y,T,A,F,W)=>{for(let q=0,ye=Math.ceil(W/.008);q<ye;q++){let Me=W/ye;T.addScaledVector(ke.copy(A).sub(Y).multiplyScalar(F*F).addScaledVector(T,-2*F),Me),Y.addScaledVector(T,Me)}},Hn=(Y=1)=>{o||(vt.shake=Math.max(vt.shake,Y))},Fn=(Y,T)=>{vt.focus=Y.clone(),vt.focusUntil=Ae+T};function An(){let Y=n.clientWidth,T=n.clientHeight;if(!Y||!T)return;r.setSize(Y,T,!1),pe.aspect=Y/T,gt=pe.aspect<1.25;let A=gt?"tall":"wide";if(A!==p||!y[A].visible){p=A,g=Rp[A],y.wide.visible=A==="wide",y.tall.visible=A==="tall";for(let F of Object.values(ae))F.state==="tray"&&F.pos.copy(g[F.id])}pe.fov=gt?28:22,pe.updateProjectionMatrix(),Xe=on(),vt.set||(vt.set=!0,vt.look.copy(Xe.look),vt.pos.copy(Xe.pos),o||vt.pos.sub(Xe.look).multiplyScalar(1.3).applyAxisAngle(Ie,.3).add(Xe.look)),Te(0)}function Te(Y){ge.set(0,0,0);let T=0;if(fe?(ge.copy(fe.p.pos).sub(Xe.look).multiplyScalar(.12),T=.06):vt.focus&&Ae<vt.focusUntil?(ge.copy(vt.focus).sub(Xe.look).multiplyScalar(.3),T=.16):ce?.kind==="part"&&(ge.copy(ce.p.pos).sub(Xe.look).multiplyScalar(.04),T=.02),ge.y=0,o&&(ge.multiplyScalar(.3),T*=.3),Y>0&&(gi(vt.lean,vt.vlean,ge,3,Y),vt.dolly+=(T-vt.dolly)*(1-Math.exp(-3.5*Y)),gi(vt.look,vt.vl,Xe.look,o?6:2.4,Y),gi(vt.pos,vt.vp,Xe.pos,o?6:2.4,Y)),ot.copy(vt.look).add(vt.lean),Ke.copy(vt.pos).sub(vt.look).multiplyScalar(1-vt.dolly),o||Ke.applyAxisAngle(Ie,.018*Math.sin(Ae*.3)+se.x*.03),pe.position.copy(ot).add(Ke),vt.shake>.001){let F=vt.shake*.8;pe.position.x+=F*Math.sin(Ae*47),pe.position.z+=F*Math.sin(Ae*39+1),vt.shake*=Math.exp(-9*Y)}pe.lookAt(ot);let A=Ke.length();pe.near=A/10,pe.far=A*4,pe.updateProjectionMatrix(),pe.updateMatrixWorld()}let Ae=0,lt=0,xt=0;function wt(Y){Ae+=Y;for(let Me=$e.length-1;Me>=0;Me--){let Ne=$e[Me];Ne.t+=Y;let ze=Math.min(1,Ne.t/Ne.dur);Ne.fn(ze),ze>=1&&($e.splice(Me,1),Ne.done?.())}for(let Me of Object.values(ae)){Me.state==="drag"&&(Me.pos.lerp(fe.to,1-Math.exp(-18*Y)),Me.turn+=((fe.over===Me.id?Me.placedTurn:Me.trayTurn)-Me.turn)*(1-Math.exp(-10*Y))),Me.state==="tray"&&!o&&(Me.pos.y=1.2*Math.max(0,Math.sin(Ae*2.6+Me.bob))**2);let Ne=ce?.kind==="part"&&ce.p===Me||Me.state==="drag"?1:0;Me.hover+=(Ne-Me.hover)*(1-Math.exp(-12*Y)),Me.pop=Math.max(0,Me.pop-Y*4),He(Me)}let T=cn();(T?1:0)!==Math.round(_)&&(_===0||_===1)&&(Xe=on()),_+=((T?1:0)-_)*(1-Math.exp(-4*Y)),Math.abs(_-(T?1:0))<.01&&(_=T?1:0),y[p].material.opacity=_;let A=fe?null:Ra.find(Me=>ae[Me].state==="tray");we.material.opacity=A?.55+.35*Math.sin(Ae*4):Math.max(0,we.material.opacity-Y*3),A&&(we.position.x=ae[A].pos.x,we.position.z=ae[A].pos.z,we.scale.setScalar(1+.08*Math.sin(Ae*4)));for(let Me of Ra)!fe&&mi[Me].want<1&&(mi[Me].want=Me===A?.6:0);for(let Me of Object.values(mi))Me.on+=(Me.want-Me.on)*(1-Math.exp(-8*Y)),Me.glow.opacity=Me.on*(.1+.07*Math.sin(Ae*5)+.2*Me.near);for(let Me of E)Me.flash=Math.max(0,Me.flash-Y*2.2),Me.m.material.emissiveIntensity=Me.flash*1.4;V.rotation.z=x.angle;let F=me&&!x.closed;x.glow+=((F?1:0)-x.glow)*(1-Math.exp(-6*Y)),H.emissiveIntensity=x.glow*(.3+.35*Math.sin(Ae*6)),v.scale.setScalar(1+.05*(ce?.kind==="switch"?1:0)+.03*x.glow*Math.max(0,Math.sin(Ae*6))),Ce=ue.step(Y);let W=Ce.elements.led,q=W&&!W.damaged?W.brightness??0:0;Ee+=(q-Ee)*(1-Math.exp(-(q>Ee?7:12)*Y)),oe.setState({brightness:Ee,damaged:!!W?.damaged}),oe.update(Y),Pe.intensity=Ee*3200,!Ze&&q>.3&&(Ze=!0,Hn(.5),Fn(mi.led.at,1.6),i("lit"));let ye=W&&!W.damaged?W.current:0;if(lt+=((ye>.002?1:0)-lt)*(1-Math.exp(-5*Y)),S.emissiveIntensity=lt*.6,Be.visible=lt>.02,ft.opacity=lt,Be.visible){xt=(xt+Y*.06*wa(ye/.015,.3,3))%1;for(let Me=0;Me<Ve;Me++)_e.at((xt+Me/Ve)*_e.length,je),Ye.position.copy(je),Ye.scale.setScalar(.85+.2*Math.sin(Ae*6+Me)),Ye.updateMatrix(),Be.setMatrixAt(Me,Ye.matrix);Be.instanceMatrix.needsUpdate=!0}Te(Y),c.updateMatrixWorld(!0)}let et=0,tn=!1,Bn=0,Vn=!0,li=Y=>{let T=wa((Y-et)/1e3,0,.05);et=Y,r.ready&&wt(T),r.render(c,pe),tn&&(Bn=requestAnimationFrame(li))},Pi=()=>{let Y=Vn&&!document.hidden;Y!==tn&&(tn=Y,cancelAnimationFrame(Bn),Y&&(et=performance.now(),Bn=requestAnimationFrame(li)))},We=new ResizeObserver(()=>{An(),r.render(c,pe)}),ne=new IntersectionObserver(Y=>{Vn=Y[Y.length-1].isIntersecting,Pi()});return nt(),An(),wt(0),r.render(c,pe),r.softStart(c,pe),We.observe(n),ne.observe(n),document.addEventListener("visibilitychange",Pi),Pi(),{get stage(){return Ra.find(Y=>!be(Y))??(x.closed?"done":"switch")},get ready(){return r.ready},get reading(){let Y=Ce?.elements.led;return{ma:Y?Y.current*1e3:0,lit:Ee>.3}},auto(){let Y=Ra.find(T=>ae[T].state==="tray");Y?rt(ae[Y]):Le()&&!x.closed&&J(!0)},nudge(){let Y=Ra.find(T=>ae[T].state==="tray");Y&&(mi[Y].want=1,ae[Y].pop=1)},flow(){},destroy(){Vn=!1,Pi(),We.disconnect(),ne.disconnect(),document.removeEventListener("visibilitychange",Pi),n.removeEventListener("pointerdown",B),n.removeEventListener("pointermove",X),n.removeEventListener("pointerup",he),n.removeEventListener("pointercancel",he),n.removeEventListener("pointerleave",xe),Ge.dispose(),oe.dispose(),a.forEach(Y=>Y.dispose?.()),r.dispose()}}}var ay={battery:{make:()=>Ku(),yaw:.45,pitch:.62,zoom:1.05},led:{make:()=>sc("red"),yaw:.6,pitch:.22,zoom:1.08},resistor:{make:()=>vp(470,4),yaw:.35,pitch:.5,zoom:.96},wire:{make:()=>_p("yellow",new z(-13,0,0),new z(13,0,0)),yaw:.3,pitch:.38,zoom:1},button:{make:()=>Ep("black"),yaw:.5,pitch:.55,zoom:1.05}};function eS(n=320,e=Object.keys(ay)){let t={};for(let i of e){let s=ay[i];if(!s)continue;let r=s.make(),o=new Ln;o.environmentIntensity=.95;let a=new dn("#ffffff",1.3);a.position.set(-1,2.2,1.6);let l=new Gn("#ffffff","#ffe2c4",.5);o.add(r.group,a,l),r.group.updateMatrixWorld(!0);let c=new ui().setFromObject(r.group),h=c.getBoundingSphere(new ji),u=new Zt(24,1,.1,5e3),d=h.radius/Math.sin(12*Math.PI/180)/s.zoom;u.position.set(Math.sin(s.yaw)*Math.cos(s.pitch),Math.sin(s.pitch),Math.cos(s.yaw)*Math.cos(s.pitch)).multiplyScalar(d).add(h.center),u.lookAt(h.center),u.near=d/20,u.far=d*4,u.updateProjectionMatrix(),t[i]=yg(o,u,n,n),r.dispose()}return t}var tS=[[0,-1],[.5,-.9],[.84,-.5],[.92,0],[.86,.4],[.74,.78],[.46,.56],[.34,.92],[.02,1.5],[-.22,.98],[-.5,.56],[-.76,.22],[-.9,-.12],[-.84,-.5],[-.5,-.9]];function Br(n=88,e=12){let t=new Dn(tS.map(([u,d])=>new z(u,d,0)),!0,"centripetal").getPoints(n).slice(0,n),i=[],s=[],r=-.3,o=(u,d)=>{let f=Math.sin(d/e*Math.PI/2),m=Math.cos(d/e*Math.PI/2);for(let y of t)i.push(y.x*f,r+(y.y-r)*f,u*.5*m*(1-.35*Math.max(0,f*y.y)))};i.push(0,r,.5);for(let u=1;u<=e;u++)o(1,u);for(let u=e-1;u>=1;u--)o(-1,u);i.push(0,r,-.5);let a=e*2-1,l=i.length/3-1,c=(u,d)=>1+u*n+d%n;for(let u=0;u<n;u++){s.push(0,c(0,u),c(0,u+1),l,c(a-1,u+1),c(a-1,u));for(let d=0;d<a-1;d++)s.push(c(d,u),c(d+1,u),c(d+1,u+1),c(d,u),c(d+1,u+1),c(d,u+1))}let h=new Ht;return h.setAttribute("position",new mt(i,3)),h.setIndex(s),h.computeVertexNormals(),h.userData.rest=Float32Array.from(i),h}function zr(n,e,t){let i=n.attributes.position.array,s=n.userData.rest;for(let r=0;r<i.length;r+=3){let o=s[r],a=s[r+1],l=Math.max(0,(a+.85)/2.35),c=l*l*t;i[r]=o*(1+.05*t*Math.sin(e*5+a*2.5))+c*(.3*Math.sin(e*4.2-a*2.6)+.12*Math.sin(e*9.1-a*5+o*3)),i[r+1]=a+c*(.16*Math.sin(e*6.3+o*4.5)+.08*Math.sin(e*11+o*7)),i[r+2]=s[r+2]+c*.1*Math.sin(e*5-a*3)}n.attributes.position.needsUpdate=!0,n.computeVertexNormals()}var ly=()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.45)"),t.addColorStop(.6,"rgba(255,255,255,.1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new an(n)};var Pp=(n,e)=>new At({color:n,roughness:.4,clearcoat:.3,specularIntensity:.5,toneMapped:!1,...e});function nS(n){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d"),i=(c,h,u,d,f,m)=>{t.fillStyle=m,t.beginPath(),t.roundRect(c,h,u,d,f),t.fill()},s=(c,h,u,d)=>{t.fillStyle=d,t.beginPath(),[[8,-56],[-36,10],[-5,10],[-12,56],[36,-14],[4,-14]].forEach(([f,m],y)=>t[y?"lineTo":"moveTo"](c+f*u,h+m*u)),t.fill()},[r,o,a]=[["#FF9A2E","#ffffff","#24150C"],["#DDF3FF","#2B8CFF","#ffffff"],["#EBDFFF","#8B4DFF","#ffffff"],["#D8FBE8","#12B76A","#ffffff"]][n];t.fillStyle=r,t.fillRect(0,0,1024,512),i(70,60,700,34,17,"#ffffff99"),i(70,60,420,34,17,n?o:"#24150C"),n?([0,1,2].forEach(c=>i(70+c*305,140,275,300,44,o)),s(207,290,1.8,a),t.lineWidth=26,t.strokeStyle=a,t.beginPath(),t.arc(512,290,66,0,7),t.stroke(),t.beginPath(),t.moveTo(745,290),t.lineTo(790,290),t.lineTo(805,235),t.lineTo(830,345),t.lineTo(850,290),t.lineTo(890,290),t.lineJoin="round",t.stroke()):(i(70,135,270,300,40,o),s(205,285,2,"#FF8303"),i(380,135,270,300,40,o),t.fillStyle="#ff3346",t.beginPath(),t.arc(515,270,72,Math.PI,0),t.rect(443,270,144,70),t.fill(),i(428,335,174,26,10,"#ff3346"),i(690,135,270,300,40,"#24150C"),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(785,220),t.lineTo(785,350),t.lineTo(895,285),t.fill());let l=new an(e);return l.colorSpace=Qt,l.anisotropy=8,l}function cy(n,e){let t=new De,i=new ve(new Tn(2.5,.16,1.25,6,.08),Pp(e,{roughness:.25,clearcoat:.8}));t.add(i);let s=new di,r=1.17,o=.545,a=.13;s.moveTo(-r+a,-o),s.lineTo(r-a,-o),s.quadraticCurveTo(r,-o,r,-o+a),s.lineTo(r,o-a),s.quadraticCurveTo(r,o,r-a,o),s.lineTo(-r+a,o),s.quadraticCurveTo(-r,o,-r,o-a),s.lineTo(-r,-o+a),s.quadraticCurveTo(-r,-o,-r+a,-o);let l=new ki(s,10),c=l.attributes.position,h=l.attributes.uv;for(let f=0;f<c.count;f++)h.setXY(f,(c.getX(f)+r)/(2*r),(c.getY(f)+o)/(2*o));let u=new ve(l,new zt({map:nS(n),toneMapped:!1}));u.rotation.x=-Math.PI/2,u.position.y=.0815,t.add(u);let d=new ve(new Tn(.5,.05,.5,4,.02),Pp("#3a2f2a"));d.position.set(.85,-.09,-.25),t.add(d);for(let[f,m]of[[-.1,-.1],[.1,.1]]){let y=new ve(new Jt(.08,.08,.06,24),Pp("#0c0c10",{roughness:.1}));y.position.set(.85+f,-.12,-.25+m),t.add(y)}return t.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),t}var Aa=(n,e,t)=>Math.max(e,Math.min(t,n)),Pn=n=>n*n*(3-2*n),ur=(n,e,t)=>n+(e-n)*t,Nn=(n,e,t)=>Aa((n-e)/(t-e),0,1),iS=n=>1-(1-n)**3,sS=n=>1+2.7*(n-1)**3+1.7*(n-1)**2,bt=(n=0,e=0,t=0)=>new z(n,e,t),Ct=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},rS=["#ff2a4d","#ff7a00","#ffcc00","#22c55e","#0ea5ff","#4f46e5","#a43cf5"],oS=["#ffffff","#ffd23a","#ff9d00","#ffe26a","#ff6a1a"],xo=10,Yi=1.15,Di=bt(0,1,0),Ip=(n,e)=>new At({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e});function ac(n=1,e=.28){let t=new di;for(let i=0;i<8;i++){let s=i/8*Math.PI*2+Math.PI/2,r=i%2?n*e:n;t[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function Lp(n=1,e=.46){let t=new di;for(let i=0;i<10;i++){let s=i/10*Math.PI*2+Math.PI/2,r=i%2?n*e:n;t[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function aS(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(90,58,36,1)"),t.addColorStop(.45,"rgba(90,58,36,.55)"),t.addColorStop(1,"rgba(90,58,36,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new an(n)}var oc=["#ff2a4d","#ff7a00","#ffcc00","#22c55e","#0ea5ff","#4f46e5","#a43cf5"];function ju(n=260,e=8){let t=oc.length,i=n*t*e,s=new Float32Array(i*3),r=new Float32Array(i*3),o=new Float32Array(i*3),a=[],l=new Se;for(let v=0;v<n;v++)for(let P=0;P<t;P++){l.set(oc[P]);for(let C=0;C<e;C++){let L=(v*t+P)*e+C;o.set([l.r,l.g,l.b],L*3)}}for(let v=0;v<n-1;v++)for(let P=0;P<t;P++)for(let C=0;C<e;C++){let L=(v*t+P)*e,N=((v+1)*t+P)*e,V=(C+1)%e;a.push(L+C,N+C,N+V,L+C,N+V,L+V)}let c=new Ht;c.setAttribute("position",new hn(s,3).setUsage(ca)),c.setAttribute("normal",new hn(r,3).setUsage(ca)),c.setAttribute("color",new hn(o,3)),c.setIndex(a),c.setDrawRange(0,0);let h=new At({vertexColors:!0,roughness:.3,clearcoat:.35,clearcoatRoughness:.25,specularIntensity:.4,emissive:"#ffffff",emissiveIntensity:.42,toneMapped:!1});h.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("vec3 totalEmissiveRadiance = emissive;","vec3 totalEmissiveRadiance = emissive * vColor.rgb;")};let u=new ve(c,h);u.frustumCulled=!1;let d=[],f=bt(),m=bt(),y=bt(),p=bt(),g=bt(),_=bt(),S=Array.from({length:e},(v,P)=>Math.cos(P/e*Math.PI*2)),M=S.map((v,P)=>Math.sin(P/e*Math.PI*2)),w=.12,E=.9,x=null;return{mesh:u,set(v,P){w=v,E=P},thick(v){w=v},clear(){d.length=0,x=null,c.setDrawRange(0,0)},lay(v,P,C,L,N){let V=d[0],D=ae=>{let ee=_.copy(P).normalize(),re=new z().subVectors(C,ae).normalize().cross(ee);re.lengthSq()<1e-4&&re.copy(x??bt(1,0,0)),re.normalize(),(x?re.dot(x)<0:re.y<0)&&re.negate(),x=re,d.unshift({p:ae.clone(),side:re,t:L,w}),d.length>n&&(d.length=n)};if(!V){D(v);return}let H=V.p.distanceTo(v);if(H<N)return;let $=Math.min(12,Math.floor(H/N)),G=V.p.clone();for(let ae=1;ae<=$;ae++)D(g.lerpVectors(G,v,ae/$))},update(v){for(;d.length&&v-d[d.length-1].t>E;)d.pop();let P=d.length;if(P<2){c.setDrawRange(0,0);return}for(let C=0;C<P;C++){let L=d[Math.max(0,C-1)].p,N=d[Math.min(P-1,C+1)].p;f.subVectors(L,N),f.lengthSq()<1e-8&&f.copy(Di),f.normalize(),y.crossVectors(d[C].side,f).normalize(),m.crossVectors(f,y).normalize();let V=(v-d[C].t)/E,D=d[C].w*Pn(Aa(1-V,0,1))*Pn(Math.min(1,(C+1)/4)),H=D*.62;for(let $=0;$<oc.length;$++){g.copy(d[C].p).addScaledVector(m,(3-$)*D*1.04);for(let G=0;G<e;G++){p.copy(m).multiplyScalar(S[G]).addScaledVector(y,M[G]);let ae=((C*oc.length+$)*e+G)*3;s[ae]=g.x+p.x*H,s[ae+1]=g.y+p.y*H,s[ae+2]=g.z+p.z*H,r[ae]=p.x,r[ae+1]=p.y,r[ae+2]=p.z}}}c.attributes.position.needsUpdate=!0,c.attributes.normal.needsUpdate=!0,c.setDrawRange(0,(P-1)*oc.length*e*6)},get alive(){return d.length>1}}}function ks(n,e,t,{colors:i,gravity:s=0,drag:r=0,face:o=!1,swell:a=!1}={}){let l=new qn(n,e,t);l.frustumCulled=!1,l.count=t;let c=new Se,h=new $t,u=new Lt,d=new Lt,f=bt(0,0,1),m=Array.from({length:t},(_,S)=>(i&&l.setColorAt(S,c.set(i[S%i.length])),{on:!1,p:bt(),v:bt(),r:bt(),w:bt(),age:0,life:1,s:1}));i&&(l.instanceColor.needsUpdate=!0);let y=0,p=0,g=()=>{h.position.set(0,0,0),h.scale.setScalar(0),h.updateMatrix();for(let _=0;_<t;_++)l.setMatrixAt(_,h.matrix);l.instanceMatrix.needsUpdate=!0};return g(),{mesh:l,emit(_,S,{life:M=1,s:w=1,spin:E=4}={}){let x=m[y];y=(y+1)%t,x.on=!0,x.p.copy(_),x.v.copy(S),x.age=0,x.life=M,x.s=w,x.r.set(Ct(y*3.1)*6,Ct(y*5.7)*6,Ct(y*7.3)*6),x.w.set((Ct(y)-.5)*E*2,(Ct(y+9)-.5)*E*2,(Ct(y+19)-.5)*E*2)},update(_,S,M){p=0;for(let w=0;w<t;w++){let E=m[w];if(!E.on)continue;if(E.age+=_,E.age>=E.life){E.on=!1,h.scale.setScalar(0),h.updateMatrix(),l.setMatrixAt(w,h.matrix);continue}p++,E.v.y-=s*_,E.v.multiplyScalar(Math.exp(-r*_)),E.p.addScaledVector(E.v,_),E.r.addScaledVector(E.w,_);let x=E.age/E.life,v=a?E.s*.65*(.6+x*1.2)*(1-Pn(Nn(x,.5,1))):E.s*Math.min(1,E.age*14)*(x>.7?1-Pn((x-.7)/.3):1);h.position.copy(E.p),h.scale.setScalar(Math.max(1e-4,v)),o?(d.setFromAxisAngle(f,E.r.z),h.quaternion.copy(S.quaternion).multiply(d)):h.rotation.set(E.r.x,E.r.y,E.r.z),h.updateMatrix(),l.setMatrixAt(w,h.matrix)}l.instanceMatrix.needsUpdate=!0},clear(){m.forEach(_=>{_.on=!1}),g(),p=0},get live(){return p}}}function lS(n,{theme:e="orange",onEvent:t,character:i}={}){let s=Yn[e],r=fi(n);r.setPixelRatio(Math.min(devicePixelRatio,1.5));let o=new Ln;o.environment=r.env,o.environmentIntensity=.55;let a=new dn("#ffffff",2.1),l=new dn(s.rim,1.1);a.position.set(-1.6,7,4.4),l.position.set(3,4,-4),o.add(new Gn("#ffffff","#ffd2a8",.85),a,l,a.target),a.castShadow=!0,a.shadow.mapSize.set(2048,1024),a.shadow.radius=3.5,a.shadow.normalBias=.03,a.shadow.bias=-4e-4;let c=bt(-1.6,7,4.4).normalize(),h=Xi(i);h.theme(e,!0);let u=new De,d=new De,f=new De;u.add(d),d.add(f),f.position.y=-Yi,f.add(h.object),o.add(u),u.visible=!1;let m=Br(40,6),y=["#ff4a10","#ff9d00","#ffe26a"].map(Z=>Ip(new Se(Z).multiplyScalar(.45),{emissive:Z,emissiveIntensity:.65,clearcoat:0})),p=new ki(ac(1,.26)),g=ks(p,new zt({toneMapped:!1,side:sn}),240,{colors:oS,drag:2.2,face:!0}),_=new Ns(Lp(1,.48),{depth:.3,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3});_.center();let S=ks(_,Ip("#ffc21a",{emissive:"#ff9d00",emissiveIntensity:.25,metalness:.15}),40,{gravity:9,drag:1.2}),M=ks(new Kt(1,.55,.06),new Gt({roughness:.45,side:sn,toneMapped:!1}),260,{colors:rS,gravity:7,drag:2.4}),w=new na(1,3),E=new Gt({color:"#efe9e4",roughness:1}),x=ks(w,E,40,{drag:3.5});[g,S,M,x].forEach(Z=>o.add(Z.mesh));let v=new ve(new ki(Lp(1,.62)),new zt({color:"#ffd84a",toneMapped:!1,transparent:!0,depthWrite:!1})),P=new ve(new ki(Lp(.62,.6)),new zt({color:"#ffffff",toneMapped:!1,transparent:!0,depthWrite:!1}));P.position.z=.01,v.add(P),o.add(v),v.visible=!1;let C=new ve(p,new zt({color:"#ffc21a",toneMapped:!1,side:sn})),L=new ve(p,new zt({color:"#ffffff",toneMapped:!1,side:sn}));L.scale.setScalar(.55),L.position.z=.01,C.add(L),o.add(C),C.visible=!1;let N=new ve(new xn(1,1),new zt({map:aS(),transparent:!0,depthWrite:!1,opacity:0}));N.renderOrder=-1,o.add(N);let V=new De,D=new De,H=new $t;D.position.y=-Yi,V.add(D),D.add(H),o.add(V),V.visible=!1;let $=new ve(new xn(60,20),new no({color:"#5a3a24",opacity:.16}));$.rotation.x=-Math.PI/2,$.receiveShadow=!0,D.add($);let G=cy(0,"#2a211d");D.add(G);let ae=[-.3,.3].map(Z=>{let Q=new De;return Q.position.set(-1.28,0,Z),Q.rotation.z=Math.PI/2,[1,.68,.4].forEach((Re,Ue)=>{let dt=new ve(m,y[Ue]);dt.scale.setScalar(Re),dt.position.set(0,-(1-Re)*.9,Ue*.2),Q.add(dt)}),G.add(Q),Q});[-.3,.3].forEach(Z=>{let Q=new ve(new Jt(.13,.17,.2,24),Ip("#5a4a42",{metalness:.4}));Q.rotation.z=-Math.PI/2,Q.position.set(-1.27,0,Z),G.add(Q)});let ee=Z=>{ae.forEach((Q,Re)=>{let Ue=(.34+.05*Math.sin(te*31+Re))*Z;Q.visible=Ue>.02,Q.scale.set(.2+.03*Math.sin(te*27+Re),Ue,.2),Q.position.x=-1.36-Ue*.9}),re.material.opacity=.35*Math.min(1,Z)},re=new zn(new Xn({map:ly(),depthWrite:!1,transparent:!0,color:"#ff9a3a",toneMapped:!1,opacity:.35}));re.position.set(-1.9,0,0),re.scale.setScalar(2.2),G.add(re);let le=14,Ge=new qn(new Qn(.03,1,3,8),new zt({color:"#ffb36b",transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}),le);Ge.frustumCulled=!1,D.add(Ge);let qe=ks(w,E,40,{drag:3.5,swell:!0});D.add(qe.mesh);let oe=[];[h.object,G].forEach(Z=>Z.traverse(Q=>{Q.isMesh&&oe.push(Q)}));let Pe=Z=>oe.forEach(Q=>{Q.castShadow=Z});Pe(!1);let we=new Zt(30,1,.1,400),He=xo/2/Math.tan(15*Math.PI/180),_e=1,Ve=1,ft=.01,Be=5;function Ye(){_e=n.clientWidth,Ve=n.clientHeight,!(!_e||!Ve)&&(r.setSize(_e,Ve,!1),we.aspect=_e/Ve,ft=xo/Ve,Be=xo/2*we.aspect,we.position.set(0,0,He),we.lookAt(0,0,0),we.updateProjectionMatrix(),we.updateMatrixWorld())}let je=(Z,Q)=>bt((Z-_e/2)*ft,(Ve/2-Q)*ft,0),ue=new Zt(22,1,.1,60);Rs(ue);function Ce(Z){let Q=gn=>{let Dt=bt(0,gn,0).project(ue);return[Z.left+(Dt.x+1)/2*Z.width,Z.top+(1-Dt.y)/2*Z.height]},[Re,Ue]=Q(0),[,dt]=Q(Yi*2),Tt=(Ue-dt)/(Yi*2)*ft,at=je(Re,Ue),Pt=at.clone().addScaledVector(Di,Yi*Tt),mn=bt(0,Yi,0).sub(ue.position).normalize(),Wt=Pt.clone().sub(we.position).normalize();return{feet:at,mid:Pt,s:Tt,align:new Lt().setFromUnitVectors(mn,Wt)}}function Ee(Z){V.position.copy(Z.mid),V.quaternion.copy(Z.align),V.scale.setScalar(Z.s),a.target.position.copy(Z.feet),a.position.copy(Z.feet).addScaledVector(c,20);let Q=a.shadow.camera,Re=Be+Math.abs(Z.feet.x)+2*Z.s,Ue=5*Z.s+.3*Re;Object.assign(Q,{left:-Re,right:Re,top:Ue,bottom:-Ue,near:1,far:45}),Q.updateProjectionMatrix()}let Ze=Z=>[(-Be-Z.mid.x)/Z.s,(Be-Z.mid.x)/Z.s],me=new Lt,be=new Lt,Le=new Lt,st=new It,nt=bt(),$e=bt(),O=bt(),yt=bt(1,0,0),ht=bt(),rt=bt(),Oe=bt(),J=bt(),K=bt(1,0,0),ie=0,R=0,b=.25,k=new Mi;function de(Z,Q){return ht.lengthSq()===0&&ht.copy(Z),Q>0&&(rt.lerp(Oe.subVectors(Z,ht).divideScalar(Q),1-Math.exp(-6*Q)),ht.copy(Z)),nt.set(Z.x,Z.y*.45,Z.z*.35),nt.lengthSq()<1e-6&&nt.copy(yt),nt.normalize(),yt.copy(nt),Oe.copy(rt).addScaledVector(nt,-rt.dot(nt)).clampLength(0,40),$e.copy(Di).addScaledVector(Oe,.025).normalize(),O.crossVectors(nt,$e).normalize(),$e.crossVectors(O,nt),me.setFromRotationMatrix(st.makeBasis(nt,$e,O))}function se(Z,Q,Re,Ue,dt,Tt){de(Q,dt);let at=O.dot(J.subVectors(we.position,Z).normalize());at<-.25?R=Math.PI:at>.25&&(R=0),ie+=(R-ie)*(1-Math.exp(-9*dt)),me.multiply(Le.setFromAxisAngle(K,Re)),Ue>=1?be.copy(me):be.slerp(me,1-Math.exp(-Ue*dt)),u.position.copy(Z),u.quaternion.copy(be).multiply(Le.setFromAxisAngle(Di,ie)),d.rotation.set(0,0,0),G.quaternion.copy(be).multiply(Le.setFromAxisAngle(K,b*Math.cos(ie))),G.scale.setScalar(Tt),G.position.copy(Z).addScaledVector(J.set(0,1,0).applyQuaternion(be),-(Yi+.1)*Tt)}function ce(Z,Q,Re){de(Z,Re),G.quaternion.slerp(me,1-Math.exp(-Q*Re))}function fe(Z){if(!G.visible||B<.5)return;G.updateMatrixWorld(!0);let Q=G.localToWorld(Vn.set(-1.75,0,0)),Re=J.set(-1,0,0).applyQuaternion(G.quaternion);ot(Q,Z,2),Ct(te*57)<.45&&x.emit(Q.clone(),Re.clone().multiplyScalar((2+Ct(te*5)*2)*Z).add(bt(0,Ct(te*9)*Z,0)),{life:.45+Ct(te*3)*.3,s:(.12+Ct(te*7)*.1)*Z,spin:1})}function j(Z,Q){for(let Re=0;Re<18;Re++){let Ue=Re/18*Math.PI*2;x.emit(Z.clone().add(bt(Math.cos(Ue)*.3*Q,.1*Q,Math.sin(Ue)*.2*Q)),bt(Math.cos(Ue)*5.5*Q,(.4+Ct(Re)*.9)*Q,Math.sin(Ue)*2.5*Q),{life:.75+Ct(Re)*.3,s:(.24+Ct(Re*3)*.16)*Q,spin:1})}}let U=null,te=0,I=0,B=0,X=0,he=0,xe=1,pe={x:0,y:0},ke=()=>we.aspect<.8?1.22:1.5,Je=(Z,Q)=>{U.fired.has(Z)||(U.fired.add(Z),Q?.())},Ie=Z=>t?.(Z);function Ke(Z,Q,Re){for(let Ue=0;Ue<(Re?22:10);Ue++){let dt=Re?22:10,Tt=Ue/dt*Math.PI*2+Ct(Ue)*.3,at=.5+Ct(Ue+3)*.8;S.emit(Z.clone().addScaledVector(Di,Yi*Q),bt(Math.cos(Tt)*7.5*Q,at*8.5*Q,Math.sin(Tt)*3.5*Q),{life:1.2+Ct(Ue)*.5,s:(.2+Ct(Ue+7)*.13)*Q,spin:7})}if(Re)for(let Ue=0;Ue<200;Ue++){let dt=Ct(Ue*1.7)*Math.PI*2,Tt=3.5+Ct(Ue*2.3)*8.5;M.emit(Z.clone().addScaledVector(Di,Yi*Q*.8),bt(Math.cos(dt)*Tt*.8*Q,(7+Ct(Ue*3.1)*9)*Q,Math.sin(dt)*Tt*.5*Q),{life:1.8+Ct(Ue)*1,s:(.11+Ct(Ue*4.9)*.07)*Q,spin:12})}for(let Ue=0;Ue<26;Ue++){let dt=Ct(Ue*9.1)*Math.PI*2,Tt=3+Ct(Ue*4.4)*5;g.emit(Z.clone().addScaledVector(Di,Yi*Q),bt(Math.cos(dt)*Tt*Q,Math.sin(dt)*Tt*Q,0),{life:.5+Ct(Ue)*.4,s:(.08+Ct(Ue*2)*.1)*Q})}U.pow={t:0,at:Z.clone().addScaledVector(Di,Yi*Q).add(bt(0,0,-.9*Q)),s:Q*(Re?1:.7)},I=Re?1:.7}function ot(Z,Q,Re=2){for(let Ue=0;Ue<Re;Ue++){let dt=Ct(te*91+Ue*13);g.emit(Z.clone().add(bt((dt-.5)*.9*Q,(Ct(dt*7)-.5)*.9*Q,0)),bt((Ct(dt*3)-.5)*2*Q,(Ct(dt*5)-.5)*2*Q,0),{life:.45+dt*.4,s:(.06+Ct(dt*11)*.09)*Q})}}let ge=2.2,Xe=.4,gt=.9,cn=1;function on(Z){let{mid:Q,s:Re}=Z,Ue=Be,dt=xo/2,Tt=Math.min(Ue*.62,6.2*Re),at=Math.min(Q.y+3.2,dt*.92),Pt=Q.clone().addScaledVector(Di,1*Re),mn=Aa(we.aspect,.5,1),Wt=[bt(-Ue-4,-dt-2.5,3*mn),bt(-Ue*.04,dt*.62,1),bt(Ue*.6,dt*.32,-3.5),bt(Ue*.04,-dt*.72,7.5*mn),bt(-Tt*1.25+Q.x,at*.65,2*mn)],gn=Wt.length-1,Dt=18,Zn=1.25;for(let Mr=0;Mr<=Dt;Mr++){let gd=Mr/Dt,Zp=-Math.PI/2+gd*Zn*Math.PI*2,$p=Tt*(1-gd)**1.15;Wt.push(bt(Q.x+Math.sin(Zp)*$p,ur(at,Pt.y,Pn(gd)),Math.cos(Zp)*$p*.85))}let Ii=new Dn(Wt,!1,"centripetal");return Ii.arcLengthDivisions=600,{path:Ii,hover:Pt,helixAt:gn/(Wt.length-1)}}let vt=.45,gi=.4,Hn=[.08,.45],Fn=1.2,An=1.2,Te=.86,Ae=.55,lt=Z=>Z.mid.clone().addScaledVector(Di,Ae*Z.s),xt=(Z,Q,Re)=>bt(Z*(He-Re)/He,Q*(He-Re)/He,Re);function wt(Z){let Q=lt(Z),{s:Re}=Z,Ue=Be,dt=xo/2,Tt=Math.min(Ue*.3,2.8*Re),at=dt*.9,Pt=[Q.clone()],mn=18;for(let gn=1;gn<=mn;gn++){let Dt=gn/mn,Zn=Math.PI/2+Dt*1.25*Math.PI*2,Ii=Tt*Pn(Math.min(1,Dt*1.6));Pt.push(bt(Q.x+Math.sin(Zn)*Ii,ur(Q.y,at,Dt**.8),Math.cos(Zn)*Ii*.85))}Pt.push(xt(Ue*.5,dt*1.02,-4),xt(Ue*.5,dt*.86,-40),xt(Ue*.42,dt*.78,-160));let Wt=new Dn(Pt,!1,"centripetal");return Wt.arcLengthDivisions=800,{path:Wt}}let et=bt(),tn=bt(),Bn=bt(),Vn=bt(),li=new Lt;function Pi(Z){let Q=Z.spot.s,Re=G.position.clone(),Ue=bt(1,0,0).applyQuaternion(G.quaternion).setY(0);Ue.lengthSq()<1e-4&&Ue.set(1,0,0),Ue.normalize();let dt=Math.sign(Ue.x)||1,Tt=Re.clone().addScaledVector(Ue,2.4*Q).addScaledVector(Di,.8*Q);Z.boardPath=new Dn([Re,Tt,xt(dt*Be*.55,xo/2*.95,-12),xt(dt*Be*.45,xo/2*.85,-110)],!1,"centripetal")}function We(Z,Q,Re){if(!Z.boardPath||!G.visible)return;let Ue=Math.min(1,Q/cn),dt=Ue*Ue;tn.copy(G.position),G.position.copy(Z.boardPath.getPointAt(dt)),et.subVectors(G.position,tn).divideScalar(Math.max(Re,.001)),ce(et,10,Re),G.scale.setScalar(Z.spot.s),B=ur(B,1.3,1-Math.exp(-10*Re)),Ue>=1&&(G.visible=!1)}let ne=1.75,Y=1.95,T=2.6,A=.65,F=bt(),W=new Lt,q=new $t;function ye(Z,Q){Z.leapt=!0,Z.x0=Q,Z.from.copy(H.position),Z.fromQ.copy(H.quaternion),h.set("leap"),he+=7}function Me(Z){let Q=Z.t;Je("whoosh",()=>{let Dt=Z.where();Dt&&(Z.spot=Ce(Dt),Ee(Z.spot)),Ie("whoosh")});let[Re,Ue]=Ze(Z.spot),dt,Tt,at,Pt,mn=.22,Wt;if(Z.leapt){let Dt=Q-Y;dt=Z.x0+.9*Dt+26*Math.max(0,Dt-.45)**2,Tt=.42+2.2*Dt*Math.exp(-3.2*Dt)+.6*Math.max(0,Dt-.45),at=-1.03+.85*Pn(Nn(Dt,.25,.6)),Pt=.18-.3*Pn(Nn(Dt,.3,.7)),mn=.22+Math.PI*2*Pn(Nn(Dt,0,.5)),Wt=Dt<.4?.1:1.3,Dt>.4&&Je("pass",()=>Ie("pass")),Dt>.4&&Dt<.5&&Ct(te*33)<.8&&qe.emit(bt(dt-1.3,Tt,0),bt(-2-Ct(te)*2,Ct(te*5)*1.2,Ct(te*8)-.5),{life:.5,s:.2,spin:0})}else{let Dt=1-(1-Nn(Q,0,ne))**3,Zn=Pn(Nn(Q,ne-.55,ne));dt=ur(Re-3.5,-.55,Dt),Tt=.42+(.08*Math.sin(te*9)+.1*Math.sin(Math.PI*Nn(Q,.2,.9)))*(1-Zn),at=-.18+.12*Math.sin(Q*5)*(1-Zn)-.85*Zn,Pt=.06-.06*Zn+.24*Math.sin(Math.PI*Nn(Q,ne-.55,ne+.25)),Wt=1-Zn*.92,Zn>.05&&Zn<.98&&Ct(te*50)<.55&&qe.emit(bt(dt+1,.08,.2+(Ct(te)-.5)*.6),bt(1.6+Ct(te*3)*1.6,.6+Ct(te*7)*.8,(Ct(te*9)-.5)*1.2),{life:.55+Ct(te*2)*.3,s:.22+Ct(te*4)*.18,spin:0}),Q>=Y&&ye(Z,dt)}G.position.set(dt,Tt,0),G.rotation.set(mn,at,Pt,"ZYX"),G.visible=!Z.noBoard&&dt<Ue+5,ee(Wt);let gn=Z.leapt?Q-Y>.45?1:0:1-Pn(Nn(Q,ne-.7,ne-.1));for(let Dt=0;Dt<le;Dt++){let Zn=.6+Ct(Dt)*1.4,Ii=(te*9+Ct(Dt+5)*6)%6;q.position.set(dt-2.2-Ii*.9,.25+Ct(Dt+9)*2.6,-.6+Ct(Dt+2)*1.2),q.rotation.set(0,0,Math.PI/2),q.scale.set(1,Math.max(.001,Zn*gn*(1-Ii/6)),1),q.updateMatrix(),Ge.setMatrixAt(Dt,q.matrix)}if(Ge.instanceMatrix.needsUpdate=!0,Ge.visible=gn>.01&&G.visible,!Z.leapt)G.updateMatrix(),H.position.set(0,.1,0).applyMatrix4(G.matrix),H.quaternion.copy(G.quaternion),H.rotateX(-.2),pe.x=.5,pe.y=.05;else{let Dt=Nn(Q,Y,T);if(Dt<1)H.position.lerpVectors(Z.from,F,Dt),H.position.y+=1.7*Math.sin(Math.PI*Dt),H.quaternion.slerpQuaternions(Z.fromQ,W,Pn(Dt)).multiply(li.setFromAxisAngle(Di,Pn(Dt)*Math.PI*2));else if(H.position.set(0,0,0),H.quaternion.identity(),!Z.landed){let Zn=Z.where();Zn&&(Z.spot=Ce(Zn),Ee(Z.spot)),Z.landed=!0,Z.landT=Q,he-=12,h.set("wave"),h.poke(),Ie("land"),Z.cb.land?.();for(let Ii=0;Ii<14;Ii++){let Mr=Ii/14*Math.PI*2;qe.emit(bt(Math.cos(Mr)*.4,.08,Math.sin(Mr)*.3),bt(Math.cos(Mr)*3.2,.3+Ct(Ii)*.6,Math.sin(Mr)*1.6),{life:.6+Ct(Ii)*.25,s:.2+Ct(Ii*3)*.12,spin:0})}}pe.x=Z.landed?0:.3,pe.y=0}H.updateWorldMatrix(!0,!1),H.getWorldPosition(u.position),H.getWorldQuaternion(u.quaternion),u.position.add(tn.set(0,Yi*Z.spot.s,0).applyQuaternion(u.quaternion)),d.rotation.set(0,0,0),Z.landed&&Q-Z.landT>A&&Je("done",()=>{u.visible=!1,Z.cb.done?.()})}function Ne(Z){let Q=U;Q.t+=Z;let Re=Q.t,Ue=Q.spot.s;if(Q.kind==="hello"){Me(Q);return}if(Q.kind==="arrive"){if(Re<ge){let Tt=Re/ge,at=1-(1-Tt)**1.55;xe=ur(ke(),1,Pn(Nn(at,.84,1))),tn.copy(u.position),Bn.copy(Q.path.getPointAt(at)),et.subVectors(Bn,tn).divideScalar(Math.max(Z,.001)),Tt<.02&&et.copy(Q.path.getTangentAt(at));let Pt=Pn(Nn(at,.2,.33))*Math.PI*2-Pn(Nn(at,.5,.6))*Math.PI*2;se(Bn,et,Pt,Tt<.02?1:12,Z,Ue*xe),B=ur(B,at>.95?.3:1,1-Math.exp(-10*Z)),Je("whoosh",()=>Ie("whoosh")),at>.5&&Je("pass",()=>Ie("pass")),at>Q.helixAt&&Je("spiral",()=>Ie("spiral"))}else if(Q.landed)u.position.copy(Q.spot.mid),u.quaternion.slerp(Q.spot.align,1-Math.exp(-16*Z)),d.rotation.set(0,0,0),Re-Q.landT>gt&&Je("done",()=>{u.visible=!1,Q.cb.done?.()});else{Je("hop",()=>{let at=Q.where();at&&(Q.spot=Ce(at)),Q.from=u.position.clone(),Q.fromQ=u.quaternion.clone(),xe=1,h.set("leap"),he+=6,Pi(Q)});let Tt=Nn(Re,ge,ge+Xe);u.position.lerpVectors(Q.from,Q.spot.mid,Tt),u.position.y+=.9*Ue*Math.sin(Math.PI*Tt),u.quaternion.slerpQuaternions(Q.fromQ,Q.spot.align,Pn(Tt)).multiply(li.setFromAxisAngle(Di,Pn(Tt)*Math.PI*2)),d.rotation.set(0,0,0),Tt>=1&&(u.position.copy(Q.spot.mid),u.quaternion.copy(Q.spot.align),Q.landed=!0,Q.landT=Re,he-=6,h.set("celebrating"),h.poke(),Ke(Q.spot.feet,Ue,!0),j(Q.spot.feet,Ue),Ie("land"),Q.cb.land?.())}Re>=ge&&We(Q,Re-ge,Z);let dt=1-Nn(u.position.distanceTo(Q.spot.mid),.1*Ue,2.5*Ue);N.material.opacity=.17*(Q.landed&&!u.visible?0:dt),fe(Re<ge?Ue*xe:Ue)}else{let dt=lt(Q.spot),Tt=dt.y-(Yi+.1)*Ue;if(Re<Fn){if(Re>=vt&&Je("swap",()=>{u.visible=!0,G.visible=!0,Q.cb.swap?.(),Ie("whoosh"),G.position.set(-Be-3.5*Ue,Tt,Q.spot.mid.z),be.identity(),G.quaternion.identity(),G.scale.setScalar(Ue)}),G.visible){let Pt=iS(Nn(Re,vt,vt+gi));G.position.set(ur(-Be-3.5*Ue,Q.spot.mid.x,Pt),Tt,Q.spot.mid.z),be.setFromEuler(k.set(0,0,.12*Math.sin(Math.PI*Pt))),G.quaternion.copy(be).multiply(li.setFromAxisAngle(K,b)),Pt<1&&(B=.9*(1-Pt)+.15)}let at=Nn(Re,vt+Hn[0],vt+Hn[1]);if(u.position.lerpVectors(Q.spot.mid,dt,Pn(at)),u.position.y+=.75*Ue*Math.sin(Math.PI*at),u.quaternion.slerpQuaternions(Q.spot.align,be,Pn(at)),d.rotation.set(0,0,0),et.set(0,0,0),at>0&&at<1&&Je("hopOn",()=>{he+=5}),at>=1){Je("onBoard",()=>{he-=5,h.set("surfcool"),h.poke()});let Pt=Pn(Nn(Re,vt+Hn[1],Fn));X+=(-.16*Pt-X)*(1-Math.exp(-18*Z)),he=0,B=.25+.2*Math.sin(Re*60)*Math.sin(Re*23)+.35*Pt,Je("ignite",()=>Ie("ignite")),u.position.x+=(Ct(Re*300)-.5)*.05*Ue*Pt,u.position.y+=(Ct(Re*410)-.5)*.03*Ue*Pt,G.position.set(u.position.x,u.position.y-(Yi+.1)*Ue,Q.spot.mid.z)}N.material.opacity=u.visible?.17*(1-Nn(u.position.y-Q.spot.mid.y,0,1.2*Ue)):0}else{Je("launch",()=>{X=-.2,he=9,Ie("launch"),Ke(Q.spot.feet,Ue,!1),j(Q.spot.feet,Ue),ie=R=0,ht.set(0,0,0),rt.set(0,0,0)});let at=Aa((Re-Fn)/An,0,1),Pt=at**1.75;xe=ur(1,ke(),Pn(Nn(at,0,.3))),tn.copy(u.position),Bn.copy(Q.path.getPointAt(Pt)),et.subVectors(Bn,tn).divideScalar(Math.max(Z,.001)),et.lengthSq()<1e-6&&et.copy(Di),se(Bn,et,Pn(Nn(Pt,.55,.75))*Math.PI*2,12,Z,Ue*xe),B=ur(B,1.25,1-Math.exp(-12*Z)),N.material.opacity=.17*(1-Nn(u.position.y-Q.spot.mid.y,0,1.2*Ue)),at>=Te&&Je("gone",()=>Q.cb.gone?.()),at>=1&&Je("twinkle",()=>{u.visible=!1,G.visible=!1,Q.twinkle={t:0,at:u.position.clone()},Ie("twinkle")})}fe(Ue*xe)}}function ze(Z){U&&u.scale.setScalar(U.spot.s*xe),U&&U.kind!=="hello"&&ee(B),he+=-X*230*Z,he*=Math.exp(-10*Z),X=Aa(X+he*Z,-.32,.32),f.scale.set(1-X*.5,1+X,1-X*.5),zr(m,te*1.8,.9),h.lookAt(pe.x,pe.y),h.update(Z,we),[g,S,M,x,qe].forEach(Re=>Re.update(Z,we,te));let Q=U;if(Q?.pow){let Re=Q.pow,Ue=Re.t/.42;Re.t+=Z,v.visible=Ue<1,v.visible&&(v.position.copy(Re.at),v.quaternion.copy(we.quaternion),v.rotateZ(Ue*.6),v.scale.setScalar(Re.s*1.7*sS(Math.min(1,Ue*2.5))*(1-Pn(Nn(Ue,.55,1)))),v.material.opacity=P.material.opacity=1-Pn(Nn(Ue,.6,1)))}if(Q?.twinkle){let Re=Q.twinkle,Ue=Re.t/.6;Re.t+=Z,C.visible=Ue<1,C.visible&&(C.position.copy(Re.at),C.quaternion.copy(we.quaternion),C.rotateZ(Ue*2.4),C.scale.setScalar(Math.max(.001,Math.sin(Math.PI*Ue)**.7*3.4)))}Q&&(N.position.copy(Q.spot.feet).addScaledVector(Di,.01),N.rotation.set(-Math.PI/2+.42,0,0),N.scale.set(2.6*Q.spot.s,1.3*Q.spot.s,1)),I=Math.max(0,I-Z*3.2),we.position.set((Ct(te*97)-.5)*.22*I*I,(Ct(te*131)-.5)*.22*I*I,He),we.updateMatrixWorld(),o.updateMatrixWorld(!0)}let it=()=>U&&(!U.over||g.live||S.live||M.live||x.live||qe.live||v.visible||C.visible),_t=Z=>Z.kind==="leave"?Z.fired.has("twinkle"):Z.fired.has("done")&&!G.visible,St=0,tt=0,Ot=!1,pn=Z=>{let Q=Aa((Z-St)/1e3,0,.05);if(St=Z,r.ready&&(te+=Q,U&&!U.over&&Ne(Q),ze(Q)),U&&!U.over){let Re=U.t;_t(U)&&(U.over=!0),Re>8&&(U.over=!0)}r.render(o,we),it()?tt=requestAnimationFrame(pn):Mt()};function ut(){Ot||(Ot=!0,Ye(),St=performance.now(),tt=requestAnimationFrame(pn))}function Mt(){Ot=!1,cancelAnimationFrame(tt),u.visible=!1,G.visible=!1,N.material.opacity=0,V.visible=!1,qe.clear(),Pe(!1),[v,C].forEach(Z=>{Z.visible=!1}),[g,S,M,x].forEach(Z=>Z.clear()),r.render(o,we),U=null}let kt=new ResizeObserver(()=>{let Z=_e,Q=Ve;Ye(),(Z!==_e||Q!==Ve)&&U&&!U.over&&Wn.skip()});Ye(),u.visible=!1,h.set("happy",!0),h.still(),r.render(o,we),[u,v,C,V].forEach(Z=>{Z.visible=!0}),r.softStart(o,we),[u,v,C,V].forEach(Z=>{Z.visible=!1}),kt.observe(n);function Qe(Z,Q,Re){U&&Mt(),Ye();let Ue=Ce(Q());return U={kind:Z,t:0,spot:Ue,where:Q,cb:Re,fired:new Set,over:!1,landed:!1},pe.x=pe.y=0,Pe(Z==="hello"),V.visible=Z==="hello",N.material.opacity=0,(Z==="hello"?D:o).add(G),G.visible=Z==="arrive",G.position.set(0,0,0),G.quaternion.identity(),G.scale.setScalar(1),be.identity(),ie=R=0,yt.set(1,0,0),ht.set(0,0,0),rt.set(0,0,0),X=0,he=0,B=0,xe=Z==="arrive"?ke():1,u.scale.setScalar(Ue.s),U}let Wn={arrive(Z,Q={}){let Re=Qe("arrive",Z,Q);Object.assign(Re,on(Re.spot)),u.position.copy(Re.path.getPointAt(0)),u.visible=!0,h.set("surf",!0),ut()},leave(Z,Q={}){let Re=Qe("leave",Z,Q);Object.assign(Re,wt(Re.spot)),u.position.copy(Re.spot.mid),u.quaternion.copy(Re.spot.align),u.visible=!1,h.set("celebrating",!0),h.set("cool"),ut()},hello(Z,Q={}){let Re=Qe("hello",Z,Q);Object.assign(Re,{leapt:!1,x0:0,from:bt(),fromQ:new Lt,noBoard:!1}),Ee(Re.spot),u.visible=!0,h.set("surf",!0),h.still(),ut()},skip(){let Z=U;if(!(!Z||Z.over)){if(Z.kind==="hello"){if(Z.landed){Z.t=Math.max(Z.t,Z.landT+A);return}Z.leapt||(ye(Z,G.position.x),Z.noBoard=!0),Z.t=Math.max(Z.t,T);return}Z.kind==="arrive"?!Z.landed&&Z.t<ge?Z.t=ge:Z.landed&&(Z.t=Math.max(Z.t,Z.landT+gt)):(Z.fired.has("swap")||(Z.fired.add("swap"),Z.cb.swap?.()),u.visible=!1,G.visible=!1,Z.over=!0,Z.fired.add("twinkle"),Z.fired.has("gone")||(Z.fired.add("gone"),Z.cb.gone?.()))}},cancel(Z){U&&(!Z||U.kind===Z)&&Mt()},get busy(){return!!U&&!U.over},destroy(){U&&Mt(),kt.disconnect(),o.traverse(Z=>{Z.geometry?.dispose();for(let Q of[Z.material].flat())Q?.map?.dispose(),Q?.dispose?.()}),r.dispose()}};return Wn}var cS=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)};function Qu(n,[e,t,i]){let s=c=>(c*n).toFixed(3),r=(c,h)=>Math.round(c+(255-c)*h),[o,a,l]=[r(e,.55),r(t,.55),r(i,.55)];return`radial-gradient(circle 24vmax at 84% 8%, rgba(255,252,236,${s(1)}) 0%, rgba(${o},${a},${l},${s(.75)}) 22%, rgba(${o},${a},${l},${s(.22)}) 48%, rgba(${o},${a},${l},0) 70%), linear-gradient(180deg, rgba(143,208,255,${s(1)}) 0%, rgba(191,230,255,${s(1)}) 34%, rgba(228,244,255,${s(1)}) 70%, rgba(246,251,255,${s(1)}) 100%)`}function hS(){let t=document.createElement("canvas");t.width=256,t.height=160;let i=t.getContext("2d"),s=[[70,100,46],[118,78,58],[170,92,48],[206,108,34],[40,114,30],[140,112,44]];for(let[a,l,c]of s){let h=i.createRadialGradient(a,l-c*.35,c*.1,a,l,c);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.72,"rgba(255,255,255,.96)"),h.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=h,i.beginPath(),i.arc(a,l,c,0,Math.PI*2),i.fill()}i.globalCompositeOperation="source-atop";let r=i.createLinearGradient(0,70,0,160);r.addColorStop(0,"rgba(190,214,238,0)"),r.addColorStop(1,"rgba(170,198,228,.55)"),i.fillStyle=r,i.fillRect(0,0,256,160);let o=new an(t);return o.colorSpace=Qt,o}function dr(n,e){let t=new Xn({map:hS(),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0,fog:!1}),i=new De,s=Array.from({length:n},(r,o)=>{let a=new zn(t),l={s:a,i:o,flip:cS(o*9.7)<.5,...e(o)};return a.position.copy(l.pos),a.scale.set(l.size*(l.flip?-1:1),l.size*.62,1),a.renderOrder=-2,i.add(a),l});return{group:i,mat:t,puffs:s}}var Np=(n,e,t)=>Math.max(e,Math.min(t,n)),ps=n=>n*n*(3-2*n),Ni=(n,e,t)=>n+(e-n)*t,ms=(n,e,t)=>Np((n-e)/(t-e),0,1),Ti=(n=0,e=0,t=0)=>new z(n,e,t),In=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},hy=10,Ca=1.15,ed=Ti(0,1,0),fr=.75,kr=3,lc=3.28,Dp=3.9,td=-300,cc=.9,Pa=9,uS=4.6,dS=[8,7,26],fS=(n,e)=>new At({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e});function nd(n,e,t,i){let s=n.getContext("2d"),r=n.width,o=n.height,a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,i),a.addColorStop(.22,t),a.addColorStop(.5,e),a.addColorStop(.78,t),a.addColorStop(1,i),s.fillStyle=a,s.fillRect(0,0,r,o);for(let l=0;l<16;l++){let c=In(l*3.7)*o,h=4+In(l*5.1)*18;s.globalAlpha=.12+In(l*7.3)*.18,s.fillStyle=l%3?"#ffffff":i,s.beginPath(),s.moveTo(0,c);for(let u=0;u<=r;u+=16)s.lineTo(u,c+Math.sin(u/r*Math.PI*4+l)*h*.35);s.lineTo(r,c+h),s.lineTo(0,c+h),s.closePath(),s.fill()}s.globalAlpha=1}function hc(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new an(n)}var pS=n=>{let e=new Se(n);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]};function mS(n,{onEvent:e,character:t}={}){let i=Yn.orange,s=fi(n);s.setPixelRatio(Math.min(devicePixelRatio,1.5));let r=new Ln;r.environment=s.env,r.environmentIntensity=.55;let o=new dn("#ffffff",2.1),a=new dn(i.rim,1.1);o.position.set(-1.6,7,4.4),a.position.set(3,4,-4),r.add(new Gn("#ffffff","#ffd2a8",.85),o,a);let l=Xi(t);l.theme("orange",!0);let c=new De,h=new De,u=new De;c.add(h),h.add(u),u.position.y=-Ca,u.add(l.object),r.add(c),c.visible=!1;let d=Br(40,6),f=["#ff4a10","#ff9d00","#ffe26a"].map(U=>fS(new Se(U).multiplyScalar(.45),{emissive:U,emissiveIntensity:.65,clearcoat:0})),m=[-.24,.24].map(U=>{let te=new De;return te.position.set(U,.02,.04),[1,.66,.38].forEach((I,B)=>{let X=new ve(d,f[B]);X.scale.setScalar(I),X.position.set(0,(1-I)*.9,.01*B),X.rotation.z=Math.PI,te.add(X)}),u.add(te),te}),y=ju();r.add(y.mesh);let p=ks(new ki(ac(1,.26)),new zt({toneMapped:!1,side:sn}),220,{colors:["#ffffff","#ffd23a","#ff9d00","#ffffff","#ffe68f"],drag:1.6,face:!0});r.add(p.mesh);let g=document.createElement("canvas");g.width=512,g.height=256,nd(g,"#f7c948","#ff9f1c","#c9921a");let _=new an(g);_.colorSpace=Qt;let S=new De;S.position.set(0,cc,td),r.add(S);let M=new Gt({map:_,roughness:.75,emissive:"#f7c948",emissiveIntensity:.16,transparent:!0}),w=new ve(new ln(Pa,64,40),M);w.rotation.z=.32,S.add(w);let E=new Xn({map:hc(),color:"#f7c948",blending:En,depthWrite:!1,transparent:!0,toneMapped:!1}),x=new zn(E);x.scale.setScalar(Pa*4.4),x.renderOrder=-1,S.add(x);let v=new De;v.rotation.set(1.22,0,-.3),S.add(v);let P=[0,1,2,3].map(U=>{let te=new zt({color:"#f7c948",transparent:!0,opacity:.5,toneMapped:!1,depthWrite:!1});return v.add(new ve(new kn(Pa*(1.42+U*.16),.06,8,180),te)),te}),C=380,L=new zt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),N=new qn(new Kt(.06,.06,1),L,C);N.frustumCulled=!1,r.add(N);let V=Array.from({length:C},(U,te)=>{let I=In(te*1.3)*Math.PI*2,B=3+In(te*2.9)**.7*22;return{x:Math.cos(I)*B,y:cc+Math.sin(I)*B*.7,z:Ni(-330,18,In(te*4.1))}}),D=new Se,H=new Float32Array(900*3);for(let U=0;U<900;U++)H.set([(In(U*1.1)-.5)*1800,(In(U*2.2)-.5)*1100,-900-In(U*3.3)*500],U*3);let $=new Ht;$.setAttribute("position",new hn(H,3));let G=new Oi({color:"#ffffff",size:2,sizeAttenuation:!1,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),ae=new Qi($,G);ae.frustumCulled=!1,r.add(ae);let ee=dr(64,U=>{let te=In(U*5.3)*Math.PI*2,I=7+In(U*6.1)**.8*30;return{x:Math.cos(te)*I*1.25,y:cc+Math.sin(te)*I*.7-2,z0:Ni(-280,-24,In(U*7.7)),size:9+In(U*8.9)*16,pos:Ti(0,0,-400)}});r.add(ee.group);let re=new Zt(30,1,.1,2600),le=hy/2/Math.tan(15*Math.PI/180),Ge=new zt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),qe=new ve(new xn(4,4),Ge);qe.position.z=-.3,qe.renderOrder=999,re.add(qe),r.add(re);let oe=1,Pe=1,we=.01;function He(){oe=n.clientWidth,Pe=n.clientHeight,!(!oe||!Pe)&&(s.setSize(oe,Pe,!1),re.aspect=oe/Pe,we=hy/Pe,(!Ye||Ye.t<fr)&&(re.position.set(0,0,le),re.fov=30,re.lookAt(0,0,0)),re.updateProjectionMatrix(),re.updateMatrixWorld())}let _e=(U,te)=>Ti((U-oe/2)*we,(Pe/2-te)*we,0),Ve=new Zt(22,1,.1,60);Rs(Ve);function ft(U){let te=Ie=>{let Ke=Ti(0,Ie,0).project(Ve);return[U.left+(Ke.x+1)/2*U.width,U.top+(1-Ke.y)/2*U.height]},[I,B]=te(0),[,X]=te(Ca*2),he=(B-X)/(Ca*2)*we,xe=_e(I,B),pe=xe.clone().addScaledVector(ed,Ca*he),ke=Ti(0,Ca,0).sub(Ve.position).normalize(),Je=pe.clone().sub(re.position).normalize();return{feet:xe,mid:pe,s:he,align:new Lt().setFromUnitVectors(ke,Je)}}let Be=new Lt().setFromEuler(new Mi(-.8,Math.PI,0,"XYZ")),Ye=null,je=0,ue=0,Ce=0,Ee=0,Ze=U=>e?.(U),me=(U,te)=>{Ye.fired.has(U)||(Ye.fired.add(U),te?.())},be=Ti(),Le=Ti(),st=Ti(),nt=new Lt,$e=new Se,O=new Se,yt=Ti(),ht=Ti(),rt=Ti(),Oe=new $t,J=Ti(0,cc+Pa*.1,td+Pa*.96);function K(U){if(Ye.day){n.style.background=Qu(U,Ye.tone);return}let[te,I,B]=Ye.tone;n.style.background=`radial-gradient(90% 70% at 50% 42%, rgba(${te},${I},${B},${(.2*U).toFixed(3)}), rgba(${te},${I},${B},0) 72%), rgba(${dS},${U.toFixed(3)})`}function ie(U){let te=Ye;te.t+=U;let I=te.t,B=te.spot.s;I>.04&&me("swap",()=>te.cb.swap?.());let X=ps(ms(I,0,.2));K(X),w.rotation.y+=U*.18,M.opacity=X,E.opacity=X*(te.day?.28:.75);let he=ps(ms(I,kr-.05,kr+.2));P.forEach(ge=>{ge.opacity=X*Ni(.45,1,he)}),v.scale.setScalar(1+.14*he);let xe=0;if(I<fr){let ge=ps(ms(I,.02,.26));I<.3&&(Ce+=(-.18*ge-Ce)*(1-Math.exp(-18*U)),Ee=0),I>.1&&me("ignite",()=>{Ze("ignite"),l.set("excited")}),I>.3&&me("launch",()=>{Ze("launch"),Ee=8,l.set("leap")});let Xe=1-(1-ps(ms(I,.3,fr)))**2;Le.copy(c.position),c.position.copy(te.spot.mid).addScaledVector(ed,1.2*B*Xe),I<.3&&(c.position.x+=(In(I*300)-.5)*.04*B*ge),be.subVectors(c.position,Le).divideScalar(Math.max(U,.001)),be.lengthSq()<1e-6&&be.copy(ed),c.quaternion.copy(te.spot.align).slerp(Be,ps(ms(I,.3,fr))),ue=Ni(ue,I>.3?1.1:I>.1?.35:0,1-Math.exp(-12*U)),te.L=c.position.clone()}else if(I<kr){me("whoosh",()=>Ze("whoosh")),xe=ms(I,fr,kr);let ge=xe**1.7,Xe=ps(xe);Le.copy(c.position),c.position.set(Ni(te.L.x,J.x,Xe)+Math.sin(xe*Math.PI*2)*.35*B*(1-xe),Ni(te.L.y,J.y,Xe)+Math.sin(xe*Math.PI)*.5*B,Ni(te.L.z,J.z,ge)),be.subVectors(c.position,Le).divideScalar(Math.max(U,.001)),c.quaternion.copy(Be),h.rotation.y=ps(ms(xe,.3,.55))*Math.PI*2,ue=Ni(ue,1.25,1-Math.exp(-10*U)),xe>.55&&me("pass",()=>Ze("pass"))}else xe=1,me("arrive",()=>{c.visible=!1,ue=0,Ze("twinkle");for(let ge=0;ge<50;ge++){let Xe=In(ge*9.1)*Math.PI*2,gt=4+In(ge*4.4)*10;p.emit(J.clone(),Ti(Math.cos(Xe)*gt,Math.sin(Xe)*gt,In(ge)*2),{life:.45+In(ge)*.4,s:.06+In(ge*2)*.12})}});if(I>=fr){let ge=ps(ms(xe,0,.32)),Xe=ps(ms(I,kr,lc+.25)),gt=Ni(le-te.L.z,uS,ge),cn=I<kr?c.position.x:J.x,on=I<kr?c.position.y:J.y,vt=I<kr?c.position.z:J.z;yt.set(Ni(0,cn,ge),Ni(0,on+.7*B,ge),vt+gt),Xe>0&&yt.lerp(Ti(J.x,J.y,td+Pa*.55),Xe),ht.set(Ni(0,J.x,ge),Ni(0,cc+.4,ge),Ni(0,td,ge)),re.position.copy(yt),re.lookAt(ht),re.fov=30+12*ps(ms(xe,.05,.45))+18*Xe,re.updateProjectionMatrix(),re.updateMatrixWorld()}let pe=ps(ms(I,lc,lc+.18)),ke=ps(ms(I,Dp-.24,Dp-.06));if(Ge.opacity=pe,Ge.color.copy($e).lerp(O,ke),I>=Dp&&me("done",()=>{n.style.background=te.end,te.over=!0,te.cb.done?.()}),c.visible&&ue>.5){let ge=B;st.set(0,-Ca*.78,0).applyQuaternion(nt.copy(c.quaternion)).multiplyScalar(ge).add(c.position),y.thick(.1*ge),y.lay(st,be.lengthSq()>1e-6?be:ed,re.position,je,.16*ge);for(let Xe=0;Xe<2;Xe++){let gt=In(je*91+Xe*13);p.emit(st.clone().add(Ti((gt-.5)*.7*ge,(In(gt*7)-.5)*.7*ge,0)),Ti((In(gt*3)-.5)*2*ge,(In(gt*5)-.5)*2*ge,0),{life:.4+gt*.35,s:(.06+In(gt*11)*.08)*ge})}}let Je=I>=fr?rt.distanceTo(re.position)/Math.max(U,.001):0;rt.copy(re.position);let Ie=.3+Math.min(Je,260)*.05,Ke=I>=fr*.6?30:0;L.opacity=X*Math.min(1,(Je+Ke)/60)*(1-pe),G.opacity=te.day?0:X*.8*(1-pe),ee.mat.opacity=te.day?X*(1-pe):0;let ot=re.position.z;if(te.day)for(let ge of ee.puffs)ge.z+=Ke*U,ge.z>ot+6&&(ge.z-=340),ge.s.position.set(ge.x,ge.y,ge.z);for(let ge=0;ge<C;ge++){let Xe=V[ge];Xe.z+=Ke*U,Xe.z>ot+2&&(Xe.z-=340),Oe.position.set(Xe.x,Xe.y,Xe.z),Oe.scale.set(1,1,Ie),Oe.updateMatrix(),N.setMatrixAt(ge,Oe.matrix)}N.instanceMatrix.needsUpdate=!0}function R(U){Ee+=-Ce*230*U,Ee*=Math.exp(-10*U),Ce=Np(Ce+Ee*U,-.32,.32),u.scale.set(1-Ce*.5,1+Ce,1-Ce*.5),zr(d,je*1.8,.9),m.forEach((te,I)=>{let B=ue*(.95+.12*Math.sin(je*37+I*2)+.06*Math.sin(je*71+I));te.visible=B>.02,te.scale.set(.2*Math.min(1,ue*2+.3),.42*B,.2*Math.min(1,ue*2+.3))}),l.lookAt(0,0),l.update(U,re),y.update(je),p.update(U,re,je),r.updateMatrixWorld(!0)}let b=0,k=0,de=!1,se=U=>{let te=Np((U-b)/1e3,0,.05);b=U,s.ready&&Ye&&!Ye.over&&(je+=te,ie(te),R(te)),s.render(r,re),Ye&&!Ye.over?k=requestAnimationFrame(se):de=!1},ce=new ResizeObserver(()=>{He(),de||s.render(r,re)});He(),l.set("happy",!0),l.still();let fe=[c,S,N,ae,ee.group];return fe.forEach(U=>{U.visible=!1}),s.softStart(r,re),ce.observe(n),{play(U,{color:te="#f7c948",color2:I="#ff9f1c",dark:B="#c9921a",end:X="#0f0d1c",day:he=!1}={},xe={}){let pe=U?.();if(!pe){xe.swap?.(),xe.done?.();return}cancelAnimationFrame(k),Ye={t:0,cb:xe,fired:new Set,over:!1,tone:pS(te),end:X,day:he,L:null,spot:null},He(),Ye.spot=ft(pe),nd(g,te,I,B),_.needsUpdate=!0,M.emissive.set(te),E.color.set(te),P.forEach(ke=>ke.color.set(te)),$e.set(te).lerp(new Se("#ffffff"),.55),O.set(X),V.forEach((ke,Je)=>{D.set(Je%4?he&&Je%3===0?"#4aa3e3":"#ffffff":te),N.setColorAt(Je,D)}),ee.puffs.forEach(ke=>{ke.z=ke.z0,ke.s.position.set(ke.x,ke.y,ke.z)}),N.instanceColor.needsUpdate=!0,y.clear(),p.clear(),ue=0,Ce=0,Ee=0,h.rotation.set(0,0,0),rt.set(0,0,le),V.forEach((ke,Je)=>{ke.z=Ni(-330,18,In(Je*4.1))}),c.position.copy(Ye.spot.mid),c.quaternion.copy(Ye.spot.align),c.scale.setScalar(Ye.spot.s),fe.forEach(ke=>{ke.visible=!0}),l.set("happy",!0),de=!0,b=performance.now(),k=requestAnimationFrame(se)},skip(){let U=Ye;!U||U.over||U.t>=lc||(me("swap",()=>U.cb.swap?.()),U.fired.add("arrive"),c.visible=!1,y.clear(),ue=0,U.t<fr&&(U.L=c.position.clone()),U.t=lc)},get busy(){return!!Ye&&!Ye.over},destroy(){cancelAnimationFrame(k),ce.disconnect(),Ye=null,r.traverse(U=>{U.geometry?.dispose();for(let te of[U.material].flat())te?.map?.dispose(),te?.dispose?.()}),s.dispose()}}}var rd=(n,e,t)=>Math.max(e,Math.min(t,n)),si=n=>n*n*(3-2*n),Ui=(n,e,t)=>n+(e-n)*t,gS=n=>n*n*n*(n*(n*6-15)+10),wn=(n,e,t)=>rd((n-e)/(t-e),0,1),Yt=(n=0,e=0,t=0)=>new z(n,e,t),Vt=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},mr=6,uc=.62,id=1.15,wi=Yt(0,1,0),Ia=Yt(0,mr,0),Up=[.45,.72,.99,1.26],sd=[[1.7,2.08,.75],[2.12,2.55,1.05]],dc=2.62,Ri=3.05,Cs=[3.1,3.44],gs=3.46,fc=4.35,Gs=6,Mo=7.15,pr=7.45,Gr=8.75,yS=9.2,Hi=Yt(.42,.2,-1).normalize(),xS=[8,7,26],MS=(n,e)=>new At({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e}),_S=n=>{let e=new Se(n);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]};function vS(n,e,t,i){let s=n.getContext("2d"),r=n.width,o=n.height,a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,i),a.addColorStop(.22,t),a.addColorStop(.5,e),a.addColorStop(.78,t),a.addColorStop(1,i),s.fillStyle=a,s.fillRect(0,0,r,o);for(let l=0;l<18;l++){let c=Vt(l*3.7)*o,h=4+Vt(l*5.1)*18;s.globalAlpha=.12+Vt(l*7.3)*.18,s.fillStyle=l%3?"#ffffff":i,s.beginPath(),s.moveTo(0,c);for(let u=0;u<=r;u+=16)s.lineTo(u,c+Math.sin(u/r*Math.PI*4+l)*h*.35);s.lineTo(r,c+h),s.lineTo(0,c+h),s.closePath(),s.fill()}s.globalAlpha=1}function ES(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new an(n)}function bS(n=1,e=.46){let t=new di;for(let i=0;i<10;i++){let s=i/10*Math.PI*2+Math.PI/2,r=i%2?n*e:n;t[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function uy(n,e){let t=document.createElement("canvas");t.width=512,t.height=256;let i=new an(t);i.colorSpace=Qt;let s=new De,r=new Gt({map:i,roughness:.78,emissive:"#ffffff",emissiveIntensity:.14}),o=new ve(new ln(n,72,48),r);o.rotation.z=.28,s.add(o);let a=new Xn({map:e,blending:En,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:.7}),l=new zn(a);return l.scale.setScalar(n*4.2),l.renderOrder=-1,s.add(l),{g:s,ball:o,mat:r,glowMat:a,paint(c,h,u){vS(t,c,h,u),i.needsUpdate=!0,r.emissive.set(c),a.color.set(c)}}}function SS(n,{onEvent:e,character:t}={}){let i=Yn.orange,s=fi(n);s.setPixelRatio(Math.min(devicePixelRatio,1.5));let r=new Ln;r.environment=s.env,r.environmentIntensity=.55;let o=new dn("#ffffff",2.2),a=new dn(i.rim,1.2);o.position.set(-6,10,8),a.position.set(6,4,-8),r.add(new Gn("#ffffff","#ffd2a8",.8),o,a);let l=ES(),c=uy(mr,l);r.add(c.g);let h=new De;h.rotation.set(Math.PI/2-.32,0,.18),r.add(h);let u=[],d=[],f=[];for(let Te=0;Te<4;Te++){let Ae=new zt({color:"#ffffff",transparent:!0,opacity:.15,toneMapped:!1,depthWrite:!1}),lt=mr*(1.42+Te*.17),xt=new ve(new kn(lt,.075,8,200),Ae);h.add(xt),u.push(Ae),d.push(xt);let wt=new zn(new Xn({map:l,blending:En,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:0}));wt.scale.setScalar(1.1),h.add(wt),f.push({s:wt,R:lt,a:Vt(Te*3.3)*Math.PI*2,w:.5+Te*.12})}let m=new zt({color:"#ffffff",transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,side:sn,blending:En}),y=new ve(new ir(.86,1,96),m);y.rotation.x=-Math.PI/2,y.position.copy(Ia).y+=.04,r.add(y);let p=m.clone(),g=new ve(new kn(mr*1.9,.16,8,200),p);h.add(g);let _=uy(14,l);r.add(_.g);let S=Xi(t);S.theme("orange",!0);let M=new De,w=new De,E=new De;M.add(w),w.add(E),E.position.y=-id,E.add(S.object),r.add(M),M.scale.setScalar(uc);let x=Br(40,6),v=["#ff4a10","#ff9d00","#ffe26a"].map(Te=>MS(new Se(Te).multiplyScalar(.45),{emissive:Te,emissiveIntensity:.65,clearcoat:0})),P=[-.24,.24].map(Te=>{let Ae=new De;return Ae.position.set(Te,.02,.04),[1,.66,.38].forEach((lt,xt)=>{let wt=new ve(x,v[xt]);wt.scale.setScalar(lt),wt.position.set(0,(1-lt)*.9,.01*xt),wt.rotation.z=Math.PI,Ae.add(wt)}),E.add(Ae),Ae}),C=new Xn({map:l,blending:En,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:0}),L=new zn(C);L.scale.setScalar(3.4),M.add(L);let N=ju();r.add(N.mesh);let V=ks(new ki(ac(1,.26)),new zt({toneMapped:!1,side:sn}),320,{colors:["#ffffff","#ffd23a","#ff9d00","#ffffff","#ffe68f"],drag:1.2,face:!0}),D=ks(new ki(bS(1)),new zt({toneMapped:!1,side:sn}),90,{colors:["#ff2a4d","#ffcc00","#22c55e","#0ea5ff","#a43cf5","#ffffff"],drag:1.4,gravity:2,face:!0});r.add(V.mesh,D.mesh);let H=new Float32Array(1400*3);for(let Te=0;Te<1400;Te++){let Ae=Vt(Te*1.7)*2-1,lt=Vt(Te*2.3)*Math.PI*2,xt=700+Vt(Te*3.1)*300,wt=Math.sqrt(1-Ae*Ae);H.set([Math.cos(lt)*wt*xt,Ae*xt,Math.sin(lt)*wt*xt],Te*3)}let $=new Ht;$.setAttribute("position",new hn(H,3));let G=new Oi({color:"#ffffff",size:1.8,sizeAttenuation:!1,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),ae=new Qi($,G);ae.frustumCulled=!1,r.add(ae);let ee=Yt(13,mr+19,-15),re=Yt().crossVectors(Hi,wi).normalize(),le=Yt().crossVectors(re,Hi).normalize(),Ge=dr(96,Te=>{if(Te<26){let wt=Vt(Te*3.9)*Math.PI*2,et=11+Vt(Te*4.4)*60;return{pos:Yt(Math.cos(wt)*et,-mr-4-Vt(Te*5.5)*6,Math.sin(wt)*et),size:16+Vt(Te*6.6)*22}}if(Te<52){let wt=Vt(Te*7.1)*Math.PI*2,et=170+Vt(Te*2.7)*90;return{pos:Yt(Math.cos(wt)*et,-30+Vt(Te*8.3)*60,Math.sin(wt)*et),size:50+Vt(Te*9.1)*60}}let Ae=14+Vt(Te*1.9)*290,lt=Vt(Te*6.3)*Math.PI*2,xt=7+Vt(Te*3.3)*26;return{pos:ee.clone().addScaledVector(Hi,Ae).addScaledVector(re,Math.cos(lt)*xt).addScaledVector(le,Math.sin(lt)*xt*.8),size:10+Vt(Te*4.8)*16}});r.add(Ge.group);let qe=320,oe=new zt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),Pe=new qn(new Kt(.07,.07,1),oe,qe);Pe.frustumCulled=!1,r.add(Pe);let we=Array.from({length:qe},(Te,Ae)=>({a:Vt(Ae*1.3)*Math.PI*2,r:2.5+Vt(Ae*2.9)**.7*26,d:Vt(Ae*4.1)*300})),He=new Se,_e=new Zt(36,1,.1,3e3),Ve=new zt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),ft=new ve(new xn(4,4),Ve);ft.position.z=-.3,ft.renderOrder=999,_e.add(ft),r.add(_e);function Be(){let Te=n.clientWidth,Ae=n.clientHeight;!Te||!Ae||(s.setSize(Te,Ae,!1),_e.aspect=Te/Ae,Ye=Te/Ae<1?rd(1/(Te/Ae),1,1.8):1,_e.updateProjectionMatrix())}let Ye=1,je=Yt(),ue=Yt(),Ce=Yt(),Ee=Yt(),Ze=Yt(),me=Yt(),be=Yt(),Le=Yt();function st(Te,Ae){let lt=1-Te;return Ae.set(0,0,0).addScaledVector(je,lt*lt*lt).addScaledVector(ue,3*lt*lt*Te).addScaledVector(Ce,3*lt*Te*Te).addScaledVector(Ee,Te*Te*Te)}let nt=Te=>{let Ae=Te-Ri;return Ia.y+id*uc+9.5*Ae-5*Ae*Ae};function $e(Te,Ae){if(Te<Ri){let lt=0;for(let[xt,wt,et]of sd){let tn=wn(Te,xt,wt);tn>0&&tn<1&&(lt+=4*tn*(1-tn)*et)}return Ae.copy(Ia).addScaledVector(wi,id*uc+lt)}if(Te<gs)return Ae.set(0,nt(Te),0);if(Te<Gs){let lt=gS(wn(Te,gs,Gs)),xt=lt*Math.PI*2*2.2,wt=Math.sin(Math.PI*lt)*1.1*(1-lt*.6);return st(lt,Ae),Ae.add(be.set(Math.cos(xt)*wt,0,Math.sin(xt)*wt))}return Te<pr?Ae.copy(Ee).addScaledVector(Hi,2.6*(1-(1-wn(Te,Gs,pr))**2)):Ae.copy(Ze).addScaledVector(Hi,300*wn(Te,pr,Gr+.3)**2.3)}let O=Yt(),yt=Yt(),ht=Yt(),rt=Yt(),Oe=[{at:0,blend:0,f:(Te,Ae)=>{let lt=si(wn(Te,0,1.6)),xt=-1.05+.55*lt,wt=Ui(42,30,lt);Ae.pos.set(Math.sin(xt)*wt,Ui(10,6.5,lt),Math.cos(xt)*wt),Ae.look.set(0,Ui(1.5,3.5,lt),0),Ae.fov=34}},{at:1.2,blend:.85,f:(Te,Ae)=>{let lt=si(wn(Te,1.5,3));Ae.pos.copy(Ia).add(Le.set(Ui(-3.6,-1.6,lt),Ui(1.6,.2,lt),Ui(4.8,2.6,lt))),Ae.look.copy(O).addScaledVector(wi,Ui(.15,.45,lt)),Ae.fov=Ui(36,44,lt)}},{at:Cs[0]-.04,blend:.14,f:(Te,Ae)=>{let lt=si(wn(Te,Cs[0],Cs[1]+.02)),xt=Math.atan2(-1.6,2.6)+lt*Math.PI*1.15,wt=4.4;Ae.pos.set(O.x+Math.sin(xt)*wt,O.y+.35+Math.sin(lt*Math.PI)*.9,O.z+Math.cos(xt)*wt),Ae.look.copy(O),Ae.fov=40}},{at:gs,blend:.3,f:(Te,Ae)=>{Ae.pos.copy(O).add(Le.set(1.6,-3.4,4.4)),Ae.look.copy(O).addScaledVector(yt,.12),Ae.fov=52}},{at:fc,blend:.75,f:(Te,Ae)=>{let lt=si(wn(Te,fc,Gs));Ae.pos.copy(O).add(Le.set(Ui(-7,-11,lt),Ui(-1,-2.5,lt),Ui(6.5,9,lt))),Ae.look.copy(O).addScaledVector(be.copy(O).negate().normalize(),Ui(1.2,2.6,lt)),Ae.fov=44}},{at:Gs-.1,blend:.9,f:(Te,Ae)=>{Ae.pos.copy(O).addScaledVector(Hi,6.2).addScaledVector(wi,1.2),Ae.look.copy(O).lerp(be.set(0,2,0),.1),Ae.fov=38}},{at:Mo+.1,blend:.55,f:(Te,Ae)=>{let lt=wn(Te,pr,Gr);Ae.pos.copy(O).addScaledVector(Hi,-5).addScaledVector(wi,1.4),Ae.look.copy(me),Ae.fov=46+30*si(lt)}}],J={pos:Yt(),look:Yt(),fov:36},K={pos:Yt(),look:Yt(),fov:36},ie=Yt();function R(Te){let Ae=0;for(;Ae+1<Oe.length&&Te>=Oe[Ae+1].at;)Ae++;let lt=Oe[Ae];lt.f(Te,K);let xt=Ae?si(wn(Te,lt.at,lt.at+lt.blend)):1;if(xt<1){Oe[Ae-1].f(Te,J),ht.lerpVectors(J.pos,K.pos,xt),rt.lerpVectors(J.look,K.look,xt),_e.fov=Ui(J.fov,K.fov,xt),ie.subVectors(K.pos,J.pos);let wt=ie.length();wt>.001&&(ie.cross(wi),ie.lengthSq()<1e-6&&ie.set(1,0,0),ht.addScaledVector(ie.normalize(),Math.sin(Math.PI*xt)*wt*.45))}else ht.copy(K.pos),rt.copy(K.look),_e.fov=K.fov;_e.fov=Math.min(100,_e.fov*Ye**.6)}let b=Yt(),k=Yt(),de=Yt(),se=new It,ce=new Lt;function fe(Te,Ae,lt){return k.copy(Te).normalize(),de.copy(Ae).addScaledVector(k,-Ae.dot(k)),de.lengthSq()<1e-6&&de.set(0,0,1).addScaledVector(k,-k.z),de.normalize(),b.crossVectors(k,de).normalize(),de.crossVectors(b,k),lt.setFromRotationMatrix(se.makeBasis(b,k,de))}let j=null,U=0,te=0,I=0,B=0,X=0,he=Te=>e?.(Te),xe=(Te,Ae)=>{j.fired.has(Te)||(j.fired.add(Te),Ae?.())},pe=Yt(),ke=Yt(),Je=new Lt,Ie=Yt(1,0,0),Ke=new Se,ot=new Se;function ge(Te){if(j.day){n.style.background=Qu(Te,j.tone);return}let[Ae,lt,xt]=j.tone;n.style.background=`radial-gradient(80% 70% at 50% 40%, rgba(${Ae},${lt},${xt},${(.16*Te).toFixed(3)}), rgba(${Ae},${lt},${xt},0) 70%), rgba(${xS},${Te.toFixed(3)})`}function Xe(Te){let Ae=j,xt=1-.8*(si(wn(Ae.\u03C4,Cs[0]-.05,Cs[0]+.02))*(1-si(wn(Ae.\u03C4,Cs[1]-.03,Cs[1]+.04)))),wt=Te*xt;Ae.\u03C4+=wt;let et=Ae.\u03C4,tn=si(wn(Ae.t+=Te,0,.35));ge(tn),pe.copy(O),$e(et,O),yt.subVectors(O,pe).divideScalar(Math.max(wt,1e-4)),c.ball.rotation.y+=wt*.12,_.ball.rotation.y+=wt*.1,c.mat.opacity=1,c.glowMat.opacity=(Ae.day?.25:.75)*tn,Up.forEach((A,F)=>{let W=si(wn(et,A,A+.25)),q=Math.max(0,1-Math.abs(et-A-.05)/.3),ye=Math.max(0,1-Math.abs(et-Ri-.05)/.35);et>=A&&xe(`ring${F}`,()=>he("ring")),u[F].opacity=tn*Ui(.14,.95,W),u[F].color.copy(Ae.c).lerp(Ke.set("#ffffff"),Math.max(q,ye)*.85),d[F].scale.setScalar(1+.08*q+.1*ye)});let Bn=si(wn(et,dc-.15,Ri));f.forEach((A,F)=>{A.a+=wt*A.w*(1+6*Bn);let W=si(wn(et,Up[F],Up[F]+.3));A.s.position.set(Math.cos(A.a)*A.R,Math.sin(A.a)*A.R,0),A.s.material.opacity=W*tn,A.s.material.color.copy(Ae.c).lerp(Ke.set("#ffffff"),.5)});let Vn=wn(et,Ri,Ri+.32),li=wn(et,Ri+.02,Ri+.42);if(y.scale.setScalar(.3+11*(1-(1-Vn)**2)),m.opacity=Vn>0&&Vn<1?(1-Vn)*.95:0,m.color.copy(Ae.c).lerp(Ke.set("#ffffff"),.5),g.scale.setScalar(.7+1.6*(1-(1-li)**2)),p.opacity=li>0&&li<1?(1-li)*.8:0,p.color.copy(Ae.c),et>.05&&xe("wave0",()=>S.set("wave")),et>sd[0][0]&&xe("hop0",()=>{S.set("excited"),he("hop"),B=5}),et>sd[1][0]&&xe("hop1",()=>{he("hop"),B=6}),et>dc&&xe("charge",()=>{S.set("charging"),he("charge")}),et<Ri){for(let[A,F]of sd)Math.abs(et-F)<.02&&(B=-4);if(et>dc&&(I+=(-.24*si(wn(et,dc,Ri-.08))-I)*(1-Math.exp(-16*Te)),B=0),et>dc-.15)for(let A=0;A<3;A++){let F=Vt(U*53+A*7.7),W=d[Math.floor(F*4)],q=Vt(F*13)*Math.PI*2,ye=mr*(1.42+Math.floor(F*4)*.17),Me=be.set(Math.cos(q)*ye,Math.sin(q)*ye,0).applyMatrix4(W.matrixWorld).clone(),Ne=.45;V.emit(Me,Le.subVectors(O,Me).divideScalar(Ne),{life:Ne,s:.12+Vt(F*5)*.1})}}et>=Ri&&xe("jump",()=>{he("launch"),S.set("leap"),B=9,I=-.2;for(let A=0;A<70;A++){let F=Vt(A*9.1)*Math.PI*2,W=4+Vt(A*4.4)*9;V.emit(Ia.clone().addScaledVector(wi,.2),Yt(Math.cos(F)*W,1+Vt(A)*5,Math.sin(F)*W),{life:.6+Vt(A)*.6,s:.08+Vt(A*2)*.14})}for(let A=0;A<40;A++){let F=Vt(A*3.1)*Math.PI*2,W=4+Vt(A*6.4)*5;D.emit(Ia.clone().addScaledVector(wi,.3),Yt(Math.cos(F)*W,1+Vt(A*2)*3,Math.sin(F)*W),{life:1+Vt(A)*.6,s:.05+Vt(A*3)*.06,spin:6})}}),et>=Cs[0]&&xe("slow",()=>he("slow")),et>=gs&&xe("boost",()=>{he("ignite"),setTimeout(()=>he("whoosh"),120)}),et>=fc&&xe("surf",()=>S.set("surfcool")),et>=Gs+.25&&xe("waveBye",()=>{S.set("wave"),he("wave")}),et>=Mo&&xe("turn",()=>S.set("excited")),et>=pr&&xe("warp",()=>{he("warp"),S.set("leap")}),et>=Gr&&xe("flash",()=>he("flash")),R(et);let Pi=wi,We=Le.subVectors(ht,O);if(et>=gs&&et<Gs&&(Pi=be.copy(wi).lerp(yt.lengthSq()>1e-4?be.copy(yt).normalize():wi,.45).normalize()),et>=Gs&&et<Mo&&(Pi=be.copy(wi).addScaledVector(Hi,.15).normalize()),et>=Mo){let A=si(wn(et,Mo,pr+.1));Pi=be.copy(wi).lerp(Hi,A).normalize(),We=Le.copy(ht).sub(O).lerp(Yt(0,-1,0),A)}fe(Pi,We,ce);let ne=et>=Cs[0]-.02&&et<gs+.05?si(wn(et,Cs[0]-.02,Cs[1])):0;if(ne>0&&ce.multiply(Je.setFromAxisAngle(Ie,-ne*Math.PI*2)),M.quaternion.slerp(ce,et<Ri+.01||ne>0?1:1-Math.exp(-9*Te)),M.position.copy(O),w.rotation.y=et>=gs?si(wn(et,gs+.15,gs+.9))*Math.PI*2:0,C.opacity=Bn*(.55+.25*Math.sin(U*30))*(1-wn(et,Ri,Ri+.3)),C.color.copy(Ae.c),X=.05*Bn*(et<Ri?1:0)+.12*Math.max(0,1-Math.abs(et-Ri)/.15)+.06*Math.max(0,1-Math.abs(et-gs)/.25),te=Ui(te,et<gs?0:et<fc?1.3:et<Gs?.95:et<Mo?.3:1.4,1-Math.exp(-10*Te)),_e.position.copy(ht).add(be.set((Vt(U*91)-.5)*X,(Vt(U*57)-.5)*X,0)),_e.lookAt(rt),_e.updateProjectionMatrix(),_e.updateMatrixWorld(),_.g.visible=et>fc,_.glowMat.opacity=(Ae.day?.35:.8)*si(wn(et,Gs,Mo+.5)),te>.25){ke.set(0,-id*.78,0).applyQuaternion(M.quaternion).multiplyScalar(uc).add(M.position),N.thick(.13*uc*1.6),N.lay(ke,yt.lengthSq()>1e-6?yt:wi,_e.position,U,.1);for(let A=0;A<2;A++){let F=Vt(U*91+A*13);V.emit(ke.clone().add(Yt((F-.5)*.5,(Vt(F*7)-.5)*.5,(Vt(F*3)-.5)*.5)),Yt((Vt(F*3)-.5)*2,-1-Vt(F*5)*2,(Vt(F*9)-.5)*2),{life:.4+F*.35,s:.06+Vt(F*11)*.08})}}let Y=si(wn(et,pr,pr+.5)),T=si(wn(et,Gr,Gr+.35));if(oe.opacity=Y*(1-T),G.opacity=Ae.day?0:tn*.85*(1-Y*.6),Ge.mat.opacity=Ae.day?tn*(1-T):0,Y>0){let A=wn(et,pr,Gr)**1.3,F=1+A*26;b.crossVectors(Hi,wi).normalize(),k.crossVectors(b,Hi).normalize();for(let W=0;W<qe;W++){let q=we[W];q.d-=wt*(40+A*380),q.d<-10&&(q.d+=300),gt.position.copy(_e.position).addScaledVector(Hi,q.d).addScaledVector(b,Math.cos(q.a)*q.r).addScaledVector(k,Math.sin(q.a)*q.r),gt.lookAt(be.copy(gt.position).add(Hi)),gt.scale.set(1,1,F),gt.updateMatrix(),Pe.setMatrixAt(W,gt.matrix)}Pe.instanceMatrix.needsUpdate=!0}Ve.opacity=T,Ve.color.copy(ot),et>=yS&&xe("done",()=>{Ae.over=!0,Ae.cb.done?.()})}let gt=new $t;function cn(Te){B+=-I*220*Te,B*=Math.exp(-9*Te),I=rd(I+B*Te,-.32,.32),E.scale.set(1-I*.5,1+I,1-I*.5),zr(x,U*1.8,.9),P.forEach((Ae,lt)=>{let xt=te*(.95+.12*Math.sin(U*37+lt*2)+.06*Math.sin(U*71+lt));Ae.visible=xt>.02,Ae.scale.set(.2*Math.min(1,te*2+.3),.42*xt,.2*Math.min(1,te*2+.3))}),S.lookAt(0,0),S.update(Te,_e),N.update(U),V.update(Te,_e,U),D.update(Te,_e,U),r.updateMatrixWorld(!0)}let on=0,vt=0,gi=!1,Hn=Te=>{let Ae=rd((Te-on)/1e3,0,.05);on=Te,s.ready&&j&&!j.over&&(U+=Ae,Xe(Ae),cn(Ae)),s.render(r,_e),j&&!j.over?vt=requestAnimationFrame(Hn):gi=!1},Fn=new ResizeObserver(()=>{Be(),gi||s.render(r,_e)});Be(),S.set("happy",!0),S.still(),_e.position.set(0,10,42),_e.lookAt(0,2,0);let An=[M,c.g,h,_.g,Pe,ae,y,Ge.group];return An.forEach(Te=>{Te.visible=!1}),s.softStart(r,_e),Fn.observe(n),{play({color:Te="#f7c948",color2:Ae="#ff9f1c",dark:lt="#c9921a",next:xt="#e8833a",day:wt=!1}={},et={}){cancelAnimationFrame(vt),j={t:0,\u03C4:0,cb:et,fired:new Set,over:!1,tone:_S(Te),c:new Se(Te),day:wt},Be(),c.paint(Te,Ae,lt);let tn=new Se(xt);_.paint(xt,"#"+tn.clone().lerp(new Se("#ffffff"),.25).getHexString(),"#"+tn.clone().multiplyScalar(.6).getHexString()),ot.set(Te).lerp(new Se("#ffffff"),.6),je.set(0,nt(gs),0),ue.copy(je).add(Yt(0,7,0)),Ce.set(7,mr+14,-5),Ee.set(13,mr+19,-15),Ze.copy(Ee).addScaledVector(Hi,2.6),me.copy(Ee).addScaledVector(Hi,330),_.g.position.copy(me),we.forEach((Bn,Vn)=>{He.set(Vn%3?wt&&Vn%2?"#4aa3e3":"#ffffff":Te),Pe.setColorAt(Vn,He)}),Pe.instanceColor.needsUpdate=!0,N.clear(),V.clear(),D.clear(),te=0,I=0,B=0,w.rotation.set(0,0,0),$e(0,O),M.position.copy(O),pe.copy(O),R(0),fe(wi,Le.subVectors(Yt(-3.6,0,4.8),Yt()),M.quaternion),An.forEach(Bn=>{Bn.visible=!0}),_.g.visible=!1,S.set("wave",!0),gi=!0,on=performance.now(),vt=requestAnimationFrame(Hn)},skip(){let Te=j;!Te||Te.over||Te.\u03C4>=Gr||(["jump","boost","surf","waveBye","turn","warp","slow","charge","hop0","hop1","ring0","ring1","ring2","ring3"].forEach(Ae=>Te.fired.add(Ae)),N.clear(),V.clear(),D.clear(),M.visible=!1,Te.\u03C4=Gr,Te.t=1)},get busy(){return!!j&&!j.over},destroy(){cancelAnimationFrame(vt),Fn.disconnect(),j=null,r.traverse(Te=>{Te.geometry?.dispose();for(let Ae of[Te.material].flat())Ae?.map?.dispose(),Ae?.dispose?.()}),s.dispose()}}}var Mc=(n,e,t)=>Math.max(e,Math.min(t,n)),Mn=n=>n*n*(3-2*n),Ai=(n,e,t)=>n+(e-n)*t,nn=(n,e,t)=>Mc((n-e)/(t-e),0,1),pt=(n=0,e=0,t=0)=>new z(n,e,t),vn=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},dy=10,pc=1.15,gr=.27,en=pt(0,1,0),ld=pt(0,0,1),mc=.16,gc=.56,TS=.66,yc=.78,Hp=1.08,La=1.14,fn=1.62,xc=4.55,yr=5.2,Vr=[5.28,5.65],Ps=5.87,od=6.3,fy=6.85,ad=pt(0,0,-170),Fp=7,py=Fp*1.58,_o=pt(0,3,-100),vc=6.5,_c=(n,e)=>new At({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e}),wS=`
float hsh(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hsh(i), hsh(i + vec3(1, 0, 0)), f.x), mix(hsh(i + vec3(0, 1, 0)), hsh(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hsh(i + vec3(0, 0, 1)), hsh(i + vec3(1, 0, 1)), f.x), mix(hsh(i + vec3(0, 1, 1)), hsh(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * n3(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }`;function Op(){let n={uA:{value:0},uMix:{value:0},uT:{value:0},uDir:{value:pt(0,0,-1)},aC:{value:new Se},aC2:{value:new Se},aDk:{value:new Se},aDay:{value:0},bC:{value:new Se},bC2:{value:new Se},bDk:{value:new Se},bDay:{value:0}},e=new vi({uniforms:n,side:ei,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
uniform float uA, uMix, uT, aDay, bDay; uniform vec3 uDir, aC, aC2, aDk, bC, bC2, bDk; varying vec3 vD;
${wS}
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
}`}),t=new ve(new ln(1e3,48,32),e);return t.renderOrder=-10,t.frustumCulled=!1,{mesh:t,u:n}}function Ec(n){let e=new xn(1,1),t=new Pl;t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("uv",e.attributes.uv);let i=new Float32Array(n*3),s=new Float32Array(n*3),r=new Float32Array(n),o=new Float32Array(n),a=new Float32Array(n),l=(w,E)=>new Qr(w,E).setUsage(ca),c=l(i,3),h=l(s,3),u=l(r,1),d=l(o,1),f=l(a,1);t.setAttribute("iPos",c),t.setAttribute("iCol",h),t.setAttribute("iA",u),t.setAttribute("iSize",d),t.setAttribute("iRot",f),t.instanceCount=n;let m=new vi({transparent:!0,depthWrite:!1,blending:En,vertexShader:`attribute vec3 iPos, iCol; attribute float iA, iSize, iRot; varying vec2 vUv; varying vec3 vCol; varying float vA;
      void main() { vUv = uv; vCol = iCol; vA = iA; vec4 mv = modelViewMatrix * vec4(iPos, 1.0); float c = cos(iRot), s = sin(iRot);
        mv.xy += mat2(c, s, -s, c) * position.xy * iSize; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vUv; varying vec3 vCol; varying float vA;
      void main() { vec2 p = vUv - 0.5; p.y *= 0.8; float m = smoothstep(0.5, 0.0, length(p)); m *= m;
        gl_FragColor = vec4(vCol, vA * m); if (gl_FragColor.a < 0.004) discard;
        #include <colorspace_fragment>
      }`}),y=new ve(t,m);y.frustumCulled=!1,y.renderOrder=6;let p=Array.from({length:n},()=>({on:!1,p:pt(),v:pt(),age:0,life:1,s0:1,s1:1,kind:0,rot:0,w:0,g:0,drag:0})),g=0,_=new Se("#fff6d8"),S=new Se,M=new Se("#ffffff");return{mesh:y,mat:m,fireA:new Se,fireB:new Se,emit(w,E,{life:x=.5,s0:v=.3,s1:P=1,kind:C=0,g:L=0,drag:N=1.5}={}){let V=p[g];g=(g+1)%n,V.on=!0,V.p.copy(w),V.v.copy(E),V.age=0,V.life=x,V.s0=v,V.s1=P,V.kind=C,V.g=L,V.drag=N,V.rot=vn(g*1.7)*6.3,V.w=(vn(g*3.1)-.5)*6},update(w){for(let E=0;E<n;E++){let x=p[E];if(!x.on){r[E]&&(r[E]=0,o[E]=0);continue}if(x.age+=w,x.age>=x.life){x.on=!1,r[E]=0,o[E]=0;continue}x.v.y+=x.g*w,x.v.multiplyScalar(Math.exp(-x.drag*w)),x.p.addScaledVector(x.v,w),x.rot+=x.w*w;let v=x.age/x.life;x.kind===0?(v<.18?S.lerpColors(_,this.fireA,v/.18):v<.55?S.lerpColors(this.fireA,this.fireB,(v-.18)/.37):S.copy(this.fireB),r[E]=(1-v)**1.4*Math.min(1,x.age*25)):(v<.3?S.lerpColors(M,_,v/.3):S.lerpColors(_,this.fireA,(v-.3)/.7),r[E]=1-v*v),i[E*3]=x.p.x,i[E*3+1]=x.p.y,i[E*3+2]=x.p.z,s[E*3]=S.r,s[E*3+1]=S.g,s[E*3+2]=S.b,o[E]=Ai(x.s0,x.s1,v),a[E]=x.rot}c.needsUpdate=h.needsUpdate=u.needsUpdate=d.needsUpdate=f.needsUpdate=!0},clear(){p.forEach(w=>{w.on=!1}),r.fill(0),o.fill(0),u.needsUpdate=d.needsUpdate=!0}}}function RS(n){let e=new ir(.82,1,96),t=new De,i=Array.from({length:n},()=>{let r=new zt({transparent:!0,opacity:0,depthWrite:!1,side:sn,toneMapped:!1,blending:En}),o=new ve(e,r);return o.visible=!1,o.renderOrder=7,t.add(o),{m:o,mat:r,age:0,life:1,size:1,on:!1}}),s=0;return{group:t,list:i,fire(r,o,a,l,c=.7){let h=i[s];s=(s+1)%n,h.on=!0,h.age=0,h.life=c,h.size=a,h.m.visible=!0,h.m.position.copy(r),h.m.quaternion.setFromUnitVectors(ld,o),h.mat.color.copy(l)},update(r){for(let o of i){if(!o.on)continue;o.age+=r;let a=o.age/o.life;if(a>=1){o.on=!1,o.m.visible=!1;continue}o.m.scale.setScalar(o.size*(.08+.92*(1-(1-a)**3))),o.mat.opacity=(1-a)**1.5}},clear(){i.forEach(r=>{r.on=!1,r.m.visible=!1})},blend(r){i.forEach(o=>{o.mat.blending=r})}}}function cd(n){let e=document.createElement("canvas");e.width=512,e.height=256;let t=new an(e);t.colorSpace=Qt;let i=new De,s=new Gt({map:t,roughness:.75,emissiveIntensity:.16,transparent:!0}),r=new ve(new ln(n,64,40),s);r.rotation.z=.32,i.add(r);let o=new Xn({map:hc(),blending:En,depthWrite:!1,transparent:!0,toneMapped:!1}),a=new zn(o);a.scale.setScalar(n*4.4),a.renderOrder=-1,i.add(a);let l=new De;l.rotation.set(1.22,0,-.3),i.add(l);let c=[],h=[0,1,2,3].map(f=>{let m=new zt({transparent:!0,opacity:.8,toneMapped:!1,depthWrite:!1}),y=new ve(new kn(n*(1.42+f*.16),n*(f===1?.02:.012),8,200),m);return l.add(y),c.push(y),m}),u=new Se,d=new Se("#ffffff");return{group:i,ball:r,ballMat:s,glowMat:o,rings:l,ringMats:h,ringMeshes:c,paint({color:f,color2:m,dark:y}){nd(e,f,m,y),t.needsUpdate=!0,u.set(f),s.emissive.set(f),o.color.set(f),h.forEach(p=>p.color.set(f))},fade(f,m){s.opacity=f,o.opacity=f*(m?.3:.75),h.forEach(y=>{y.opacity=f*.9})},flare(f){h.forEach(m=>m.color.copy(u).lerp(d,f*.8)),c.forEach((m,y)=>m.scale.setScalar(1+f*(.06+y*.03)))}}}function bc(){let n=new De,e=_c("#2b2733"),t=_c("#17151c",{roughness:.9,clearcoat:0}),i=_c("#c9ced8",{metalness:.7,roughness:.3}),s=_c("#ffe9a8",{emissive:"#ffd23a",emissiveIntensity:0}),r=new zt({color:"#ff9a2a",toneMapped:!1}),o=new ve(new Tn(1.1,.07,.46,3,.03),e);o.position.y=-.035,n.add(o);let a=new ve(new Tn(1.06,.012,.42,2,.005),t);a.position.y=.002,n.add(a);let l=new ve(new Tn(1.12,.03,.48,2,.012),r);l.position.y=-.05,n.add(l);for(let c of[-1,1]){let h=new De;h.position.set(c*.55,-.035,0),h.rotation.z=c*.36,n.add(h);let u=new ve(new Tn(.34,.07,.46,3,.03),e);u.position.x=c*.15,h.add(u);let d=new ve(new Tn(.32,.012,.42,2,.005),t);d.position.set(c*.15,.037,0),h.add(d);let f=new ve(new Tn(.34,.03,.48,2,.012),r);f.position.set(c*.15,-.015,0),h.add(f);let m=new ve(new Tn(.12,.09,.42,2,.02),i);m.position.set(c*.4,-.12,0),n.add(m);for(let y of[-1,1]){let p=new ve(new Jt(.085,.085,.08,20),s);p.rotation.x=Math.PI/2,p.position.set(c*.4,-.17,y*.2),n.add(p)}}return{group:n,deckMat:e,wheelMat:s,rimMat:r}}function AS(){let n=new De,e=new zt({toneMapped:!1,transparent:!0}),t=new zt({toneMapped:!1,transparent:!0}),i=new ve(new kn(vc,.28,16,160),e),s=new ve(new kn(vc*1.08,.09,8,160),t),r={uT:{value:0},uA:{value:0},uC:{value:new Se},uC2:{value:new Se}},o=new vi({uniforms:r,transparent:!0,depthWrite:!1,side:sn,blending:En,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uT, uA; uniform vec3 uC, uC2; varying vec2 vUv;
      void main() { vec2 p = vUv - 0.5; float r = length(p) * 2.0, a = atan(p.y, p.x);
        float s = 0.5 + 0.5 * sin(a * 5.0 + r * 16.0 - uT * 9.0), s2 = 0.5 + 0.5 * sin(-a * 3.0 + r * 9.0 - uT * 5.0);
        vec3 col = mix(uC2, uC, s) + vec3(1.0, 0.95, 0.85) * exp(-r * 5.0) * 0.8 + uC * s2 * 0.3;
        gl_FragColor = vec4(col, uA * smoothstep(1.0, 0.82, r) * (0.18 + 0.32 * s + 0.4 * exp(-r * 3.0)));
        #include <colorspace_fragment>
      }`}),a=new ve(new tr(vc,96),o);return n.add(i,s,a),{group:n,ring:i,ring2:s,ringMat:e,ring2Mat:t,skinMat:o,u:r}}function CS(n,{onEvent:e,character:t}={}){let i=Yn.orange,s=fi(n);s.setPixelRatio(Math.min(devicePixelRatio,1.5));let r=new Ln;r.environment=s.env,r.environmentIntensity=.55;let o=new dn("#ffffff",2.1),a=new dn(i.rim,1.1),l=new Gn("#ffffff","#ffd2a8",.85);o.position.set(-1.6,7,4.4),a.position.set(3,4,-4),r.add(l,o,a);let c=new Vi("#ff8a2a",0,0,1.3);r.add(c);let h=Xi(t);h.theme("orange",!0);let u=new De,d=new De,f=new De,m=new De;u.add(d),d.add(h.object),u.add(f),f.add(m),r.add(u);let y=bc();m.add(y.group);let p=Br(40,6),g=[0,1,2].map(()=>_c("#000000",{emissiveIntensity:.75,clearcoat:0,roughness:.6})),_=[1,.62].map(We=>{let ne=new De;return ne.userData.size=We,[1,.68,.4].forEach((Y,T)=>{let A=new ve(p,g[T]);A.scale.setScalar(Y),A.position.set(0,.95*Y,.18*T),ne.add(A)}),r.add(ne),ne}),S=Ec(1800);r.add(S.mesh);let M=RS(8);r.add(M.group);let w=Op();r.add(w.mesh);let E=cd(1),x=cd(Fp);x.group.position.copy(ad),r.add(E.group,x.group);let v=AS();r.add(v.group);let P=1400,C=new Float32Array(P*3),L=new Float32Array(P*3);for(let We=0;We<P;We++){let ne=vn(We*1.1)*2-1,Y=vn(We*2.2)*Math.PI*2,T=Math.sqrt(1-ne*ne);C.set([Math.cos(Y)*T*800,ne*800,Math.sin(Y)*T*800],We*3)}let N=new Ht;N.setAttribute("position",new hn(C,3)),N.setAttribute("color",new hn(L,3));let V=new Oi({size:2.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),D=new Qi(N,V);D.frustumCulled=!1,D.renderOrder=-9,r.add(D);let H=dr(26,()=>({pos:pt(),size:10})),$=dr(30,()=>({pos:pt(),size:10}));r.add(H.group,$.group);let G=320,ae=new zt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),ee=new qn(new Kt(.07,.07,1),ae,G);ee.frustumCulled=!1,r.add(ee);let re=Array.from({length:G},()=>({p:pt(),q:new Lt,u:0})),le=new Zt(30,1,.1,2600),Ge=dy/2/Math.tan(15*Math.PI/180),qe=new zt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),oe=new ve(new xn(4,4),qe);oe.position.z=-.3,oe.renderOrder=999,le.add(oe),r.add(le);let Pe=pt(0,0,Ge),we=1,He=1,_e=.01;function Ve(){we=n.clientWidth,He=n.clientHeight,!(!we||!He)&&(s.setSize(we,He,!1),le.aspect=we/He,_e=dy/He,b||(le.position.copy(Pe),le.fov=30,le.lookAt(0,0,0)),le.updateProjectionMatrix(),le.updateMatrixWorld())}let ft=(We,ne)=>pt((We-we/2)*_e,(He/2-ne)*_e,0),Be=new Zt(22,1,.1,60);Rs(Be);function Ye(We){let ne=Me=>{let Ne=pt(0,Me,0).project(Be);return[We.left+(Ne.x+1)/2*We.width,We.top+(1-Ne.y)/2*We.height]},[Y,T]=ne(0),[,A]=ne(pc*2),F=(T-A)/(pc*2)*_e,W=ft(Y,T),q=pt(0,pc,0).sub(Be.position).normalize(),ye=W.clone().addScaledVector(en,pc*F).sub(Pe).normalize();return{feet:W,s:F,align:new Lt().setFromUnitVectors(q,ye)}}let je=(We,ne=pt())=>ne.set(Math.cos(We)*py,Math.sin(We)*py,0).applyMatrix4(x.rings.matrixWorld),ue=pt(),Ce=pt(),Ee=pt(),Ze=new It;function me(We,ne,Y){return ue.copy(We).normalize(),Ee.crossVectors(ue,ne),Ee.lengthSq()<1e-8&&Ee.set(0,0,1),Ee.normalize(),Ce.crossVectors(Ee,ue),Y.setFromRotationMatrix(Ze.makeBasis(ue,Ce,Ee))}function be(We,ne,Y){return Ce.copy(We).normalize(),Ee.copy(ne).addScaledVector(Ce,-ne.dot(Ce)),Ee.lengthSq()<1e-6&&Ee.set(0,0,1),Ee.normalize(),ue.crossVectors(Ce,Ee).normalize(),Ee.crossVectors(ue,Ce),Y.setFromRotationMatrix(Ze.makeBasis(ue,Ce,Ee))}let Le=pt(),st=pt(0,0,-1),nt=pt(1,0,0),$e=pt(),O=pt(),yt=pt(),ht=pt(),rt=[{at:0,blend:0,f:(We,ne,Y)=>{let T=Mn(nn(We,.25,yc))*.3;ne.pos.copy(Pe).lerp(Le,T*.45),ne.look.set(0,0,0).lerp(Le,T*2),ne.fov=30,ne.roll=0}},{at:yc-.06,blend:.5,f:(We,ne,Y)=>{let T=Y.spot.s,A=Mn(nn(We,yc,fn));ne.pos.copy(Y.spot.feet).add(yt.set(Ai(2.6,1.9,A),Ai(1.3,.9,A),Ai(7.2,5.6,A)).multiplyScalar(T)),ne.look.copy(Y.spot.feet).addScaledVector(en,1.1*T),ne.fov=44,ne.roll=-.05*A}},{at:fn-.03,blend:.14,f:(We,ne,Y)=>{let T=Y.scl;ne.pos.copy(Le).addScaledVector(st,-5*T).addScaledVector(en,1.3*T).addScaledVector(nt,-.7*T),ne.look.copy(Le).addScaledVector(st,5*T),ne.fov=60,ne.roll=.06*Math.sin(We*3)}},{at:fn+.5,blend:.45,f:(We,ne,Y)=>{let T=Y.scl;ne.pos.copy(Le).addScaledVector(nt,4.2*T).addScaledVector(st,3.2*T).addScaledVector(en,.6*T),ne.look.copy(Le).addScaledVector(en,.15*T).addScaledVector(st,-.5*T),ne.fov=40,ne.roll=-.12}},{at:0,gate:-.42,blend:.32,f:(We,ne,Y)=>{ne.pos.copy(_o).addScaledVector(Y.gateN,10).addScaledVector(Y.gateSide,8.5).addScaledVector(en,2.2),ne.look.copy(Le).lerp(_o,.15),ne.fov=48,ne.roll=.08}},{at:0,gate:.3,blend:.5,f:(We,ne,Y)=>{let T=Y.scl;ne.pos.copy(Le).addScaledVector(st,-6*T).addScaledVector(en,2.3*T).addScaledVector(nt,-1.6*T),ne.look.copy(Le).lerp(ad,.42),ne.fov=50,ne.roll=0}},{at:xc-.08,blend:.32,f:(We,ne,Y)=>{ne.pos.copy(Le).addScaledVector(nt,5.6).addScaledVector(en,1.6).addScaledVector(st,-2.2),ne.look.copy(Le).addScaledVector(st,.8),ne.fov=40,ne.roll=.07}},{at:yr-.02,blend:.2,f:(We,ne,Y)=>{let T=Mn(nn(We,yr,Ps-.04)),A=Y.a0-1.25+T*2.4,F=6.8;ne.pos.set(Le.x+Math.sin(A)*F,Le.y+.4+Math.sin(T*Math.PI)*1.3,Le.z+Math.cos(A)*F),ne.look.copy(Le),ne.fov=42,ne.roll=0}},{at:Ps-.1,blend:.22,f:(We,ne,Y)=>{ne.pos.copy(Y.top).add(Y.landCam),ne.look.copy(Y.top).addScaledVector(en,1.1),ne.fov=46,ne.roll=0}}],Oe={pos:pt(),look:pt(),fov:30,roll:0},J={pos:pt(),look:pt(),fov:30,roll:0},K=pt(),ie=0;function R(We,ne){let Y=W=>W.gate!==void 0?ne.\u03C4Gate+W.gate:W.at,T=0;for(;T+1<rt.length&&We>=Y(rt[T+1]);)T++;let A=rt[T];A.f(We,J,ne);let F=T?Mn(nn(We,Y(A),Y(A)+A.blend)):1;if(F<1){rt[T-1].f(We,Oe,ne),$e.lerpVectors(Oe.pos,J.pos,F),O.lerpVectors(Oe.look,J.look,F),le.fov=Ai(Oe.fov,J.fov,F),ie=Ai(Oe.roll,J.roll,F),K.subVectors(J.pos,Oe.pos);let W=K.length();W>.001&&(K.cross(en),K.lengthSq()<1e-6&&K.set(1,0,0),$e.addScaledVector(K.normalize(),Math.sin(Math.PI*F)*Math.min(W,12)*.35))}else $e.copy(J.pos),O.copy(J.look),le.fov=J.fov,ie=J.roll}let b=null,k=0,de=0,se=0,ce=0,fe=0,j=0,U=0,te=We=>e?.(We),I=(We,ne)=>{b.fired.has(We)||(b.fired.add(We),ne?.())},B=pt(),X=pt(),he=pt(),xe=pt(),pe=pt(),ke=pt(),Je=pt(),Ie=pt(),Ke=pt(),ot=pt(),ge=new Lt,Xe=new Lt,gt=new Lt,cn=new $t,on=new Se,vt=new Se,gi=new Se,Hn=new Se,Fn=new Se("#ffffff"),An=(We,ne,Y,{s:T=1,kind:A=0,up:F=.6,life:W=.6,g:q}={})=>{for(let ye=0;ye<ne;ye++){let Me=vn(k*13+ye*7.7),Ne=Me*Math.PI*2,ze=(vn(Me*9+ye)-.3)*1.4,it=Y*(.4+vn(Me*5+ye)*.8);ke.set(Math.cos(Ne)*Math.cos(ze),Math.abs(Math.sin(ze))*F+.1,Math.sin(Ne)*Math.cos(ze)).multiplyScalar(it),S.emit(We,ke,A?{life:W*(.6+Me*.6),s0:.12*T,s1:.04*T,kind:1,g:q??-9*T,drag:1.2}:{life:W*(.6+Me*.7),s0:.35*T,s1:1.4*T,g:q??2*T,drag:2.4})}},Te=We=>({c:new Se(We.color),c2:new Se(We.color2),dk:new Se(We.dark),day:We.day});function Ae(We){let ne=b;ne.t+=We;let Y=Mn(nn(ne.\u03C4,Vr[0]-.05,Vr[0]+.02))*(1-Mn(nn(ne.\u03C4,Vr[1]-.03,Vr[1]+.05))),T=We*(1-.74*Y);ne.\u03C4+=T,ne.sdt=T;let A=ne.\u03C4,F=ne.spot.s;ne.t>.04&&I("swap",()=>ne.cb.swap?.());let W=Mn(nn(ne.t,0,.3)),q=Mn(nn(A,ne.\u03C4Gate-.04,ne.\u03C4Gate+.5)),ye=Mn(nn(A,ne.\u03C4Gate-.05,ne.\u03C4Gate+.2)),Me=Ai(ne.A.day?1:0,ne.B.day?1:0,q);w.u.uA.value=W,w.u.uMix.value=q,w.u.uT.value=k,vt.copy(ne.A.c).lerp(ne.B.c,ye),gi.copy(ne.A.c2).lerp(ne.B.c2,ye),S.fireA.copy(vt),S.fireB.copy(gi),S.mat.blending=Me>.5?Ei:En,M.blend(Me>.5?Ei:En),E.group.position.copy(ne.oldAt).addScaledVector(en,-ne.sink*Mn(nn(A,.15,.55))),E.fade(W*(1-Mn(nn(A,ne.\u03C4Gate,ne.\u03C4Gate+.3))),ne.A.day),E.ball.rotation.y+=T*.25,x.fade(Mn(nn(A,fn+.4,ne.\u03C4Gate)),ne.B.day),x.ball.rotation.y+=T*.12,E.flare(Math.max(0,1-Math.abs(A-fn-.08)/.35)),x.flare(Math.max(Math.max(0,1-Math.abs(A-Ps-.08)/.45),.35*Mn(nn(A,Ps,od)))),x.group.updateMatrixWorld(!0);let Ne=nn(A,ne.\u03C4Gate,ne.\u03C4Gate+.4);v.u.uT.value=k,v.u.uA.value=Mn(nn(A,fn+.2,fn+.9))*(1-Mn(nn(A,ne.\u03C4Gate-.03,ne.\u03C4Gate+.08))),v.group.scale.setScalar(1+1.8*Mn(Ne)),v.ringMat.opacity=v.ring2Mat.opacity=Mn(nn(A,fn+.2,fn+.9))*(1-Ne),v.ring.rotation.z+=T*1.5,v.ring2.rotation.z-=T*2.4,v.group.visible=A>fn&&Ne<1,X.copy(B);let ze=0;if(A<fn){B.copy(ne.spot.feet),u.quaternion.copy(ne.spot.align),ne.scl=F;let ut=nn(A,mc,gc),Mt=Mn(nn(A,TS,Hp-.04));if(y.group.visible=A>mc,A<gc){let Qe=ut*ut;f.position.set(Ai(-6,-2.3,Qe),Ai(12,gr,Qe),Ai(-3,0,Qe)),m.rotation.set(0,0,(1-Qe)*8)}else f.position.set(Ai(-2.3,0,Mt),gr,0),m.rotation.set(0,0,0);A>mc&&I("whoosh",()=>{te("whoosh"),h.set("surprised"),h.lookAt(-.8,.9)}),A>gc&&I("slam",()=>{te("slam"),ce=.55,se=-4,u.updateMatrixWorld(!0),y.group.getWorldPosition(pe),M.fire(pe.clone().addScaledVector(en,-.1*F),en,3.2*F,Hn.copy(vt).lerp(Fn,.3),.6),An(pe,40,6*F,{s:F}),An(pe,30,9*F,{s:F,kind:1})}),A>gc+.14&&I("shades",()=>{h.set("cool"),h.lookAt(0,0)});let kt=nn(A,yc,Hp);A>yc&&I("hop",()=>{te("hop"),h.set("excited"),se=5}),d.position.y=Ai(0,gr,Mn(kt))+Math.sin(Math.PI*kt)*.75,A>Hp&&I("on",()=>{te("land"),se=-6}),A>La&&I("ignite",()=>{te("ignite"),h.set("charging"),ce=.35,j=1.8,u.updateMatrixWorld(!0),y.group.getWorldPosition(pe),An(pe,70,4*F,{s:F*1.2,up:1.4,life:.7}),M.fire(pe.clone().addScaledVector(en,-.12*F),en,2.4*F,vt,.5)}),A>La&&A<fn-.04&&(de+=(-.24-de)*(1-Math.exp(-14*We)),ce=Math.max(ce,.12*nn(A,La,fn)))}else if(A<xc){I("ollie",()=>{te("ollie"),h.set("leap"),se=9,ce=.6,fe=16,M.fire(ne.spot.feet.clone(),en,3.6*F,Hn.copy(vt).lerp(Fn,.4),.7),M.fire(ne.spot.feet.clone(),en,6*F,gi,1),An(ne.spot.feet,60,7*F,{s:F*1.2})}),A>fn+.18&&I("launch",()=>{te("launch"),h.set("surfcool")});let ut=nn(A,fn,xc);ne.curve.getPointAt(ut,B),ne.curve.getTangentAt(ut,he),ne.scl=Ai(F,1,Mn(nn(A,fn,fn+.5)));let Mt=nn(A,fn,fn+.42);B.addScaledVector(en,Math.sin(Math.PI*Mt)*1.1*ne.scl),m.rotation.set(Mn(nn(A,fn+.02,fn+.36))*Math.PI*2,0,0),f.position.set(0,gr,0),d.position.y=gr;let kt=Mn(nn(A,ne.\u03C4Gate-.2,ne.\u03C4Gate+.24))*Math.PI*2,Qe=-he.x*.9*(1-Mn(nn(ut,.85,1)));xe.copy(en).applyAxisAngle(he,kt+Qe),me(he,xe,ge),u.quaternion.copy(ne.spot.align).slerp(ge,Mn(nn(A,fn,fn+.3))),ze=Math.sin(Math.PI*Mc(ut*1.15,0,1))*.6+.4,A>ne.\u03C4Gate-.2&&I("portal",()=>{te("portal"),h.set("excited")}),A>ne.\u03C4Gate&&I("through",()=>{fe=20,ce=.4,M.fire(_o,ne.gateN,vc*1.4,Hn.copy(ne.B.c).lerp(Fn,.3),.9),M.fire(_o,ne.gateN,vc*2.4,ne.B.c2,1.3),An(B,80,12,{s:1.4,life:.8}),An(B,60,16,{kind:1,g:-3})}),A>ne.\u03C4Gate+.32&&I("awe",()=>h.set("surf"))}else if(A<yr){I("grind",()=>{te("grind"),h.set("excited"),se=-4,ce=.25});let ut=nn(A,xc,yr),Mt=Ai(ne.th0,ne.th1,ut);je(Mt,B).addScaledVector(ne.nrm,.05),pe.copy(je(Mt+ne.dir*.05,pt())).sub(je(Mt,ke)).normalize(),me(pe,ne.nrm,ge),u.quaternion.slerp(ge,1-Math.exp(-16*We)),ne.scl=1,f.position.set(0,gr,0),d.position.y=gr,m.rotation.set(0,0,0),ce=Math.max(ce,.08);for(let kt=0;kt<6;kt++){let Qe=vn(k*71+kt*17);S.emit(ke.copy(B).addScaledVector(ne.nrm,-.15),pt((vn(Qe*3)-.5)*7,vn(Qe*5)*6,(vn(Qe*7)-.5)*7),{life:.35+Qe*.35,s0:.14,s1:.04,kind:1,g:-12,drag:.8})}ze=.7}else if(A<Ps){I("jump",()=>{te("jump"),se=9,h.set("leap"),An(B,40,6,{kind:1})}),A>Vr[0]&&I("slow",()=>te("slow")),A>Vr[0]+.09&&I("wink",()=>h.set("winking")),A>Vr[1]-.04&&I("dive",()=>{h.set("excited"),fe=10});let ut=nn(A,yr,Ps),Mt=Mn(ut);B.lerpVectors(ne.g1,ne.top,Mt).addScaledVector(en,4*ut*(1-ut)*5.5),be(en,ne.landCam,Xe),gt.setFromAxisAngle(en,(1-Mn(nn(A,yr+.02,Vr[1])))*Math.PI*2),ge.copy(Xe).premultiply(gt),u.quaternion.slerp(ge,1-Math.exp(-18*T)),m.rotation.set(Mn(nn(A,yr+.03,Ps-.06))*Math.PI*4,0,0),ne.scl=1,f.position.set(0,gr,0),d.position.y=gr}else I("touch",()=>{te("land"),se=-9,ce=1.1,fe=-6,j=1.2,h.set("celebrating"),M.fire(ne.top.clone().addScaledVector(en,.05),en,6,Hn.copy(ne.B.c).lerp(Fn,.4),.7),M.fire(ne.top.clone().addScaledVector(en,.05),en,10,ne.B.c2,1),An(ne.top,60,8,{s:.9,up:1.2,life:.55}),An(ne.top,110,15,{kind:1,s:1.4})}),B.copy(ne.top),be(en,ne.landCam,Xe),u.quaternion.copy(Xe),m.rotation.set(0,0,0);u.position.copy(B),u.scale.setScalar(ne.scl),u.updateMatrixWorld(!0),Le.set(0,pc,0).applyQuaternion(u.quaternion).multiplyScalar(ne.scl).add(B),pe.subVectors(B,X),A>=fn&&pe.lengthSq()>1e-6&&st.lerp(pe.normalize(),1-Math.exp(-10*We)).normalize(),pe.copy(ld).applyQuaternion(u.quaternion),(A>=fn&&A<ne.\u03C4Gate-.22||A>ne.\u03C4Gate+.3)&&nt.lerp(pe,1-Math.exp(-6*We)).normalize();let it=A<mc?0:A<gc?.8:A<La?.3:A<Ps?1:.25;j=Math.max(it,j-We*1.5),U=Ai(U,A>La?1:A>mc?.4:0,1-Math.exp(-8*We)),y.wheelMat.emissive.copy(vt),y.wheelMat.emissiveIntensity=U*1.6,y.rimMat.color.copy(vt).lerp(Fn,.2*U),g[0].emissive.copy(gi),g[1].emissive.copy(vt),g[2].emissive.copy(vt).lerp(Fn,.75),g.forEach(ut=>ut.color.copy(ut.emissive).multiplyScalar(.4)),zr(p,k*2.2,1),Ke.copy(Je),y.group.localToWorld(Je.set(-.62,.02,0)),y.group.localToWorld(Ie.set(.62,.02,0)),ot.subVectors(Je,Ke).divideScalar(Math.max(T,1e-4)),ne.t<.05&&ot.set(0,0,0);let _t=ot.length(),St=Mc(_t/(8*ne.scl),0,1);if(_.forEach((ut,Mt)=>{ut.visible=j>.01,ut.position.copy(Mt?Ie:Je),pe.copy(ot).normalize().multiplyScalar(-St).addScaledVector(en,.5+(1-St)),pe.lengthSq()<1e-6&&pe.copy(en),pe.normalize(),Ce.copy(pe),Ee.subVectors(le.position,ut.position),Ee.addScaledVector(Ce,-Ee.dot(Ce)),Ee.lengthSq()<1e-6&&Ee.set(0,0,1),Ee.normalize(),ue.crossVectors(Ce,Ee),ut.quaternion.setFromRotationMatrix(Ze.makeBasis(ue,Ce,Ee));let kt=ut.userData.size*ne.scl*.42*j*(A<fn?1:1.2);ut.scale.set(kt,kt*(1+St*1.6+ze*.6),kt)}),j>.05){let ut=Math.round(j*(2+St*9));for(let Mt=0;Mt<ut;Mt++){let kt=vn(k*37+Mt*3.3),Qe=(Mt+kt)/ut;pe.lerpVectors(Ke.lengthSq()?Ke:Je,Je,Qe).addScaledVector(pt(vn(kt*3)-.5,vn(kt*5)-.5,vn(kt*7)-.5),.35*ne.scl),ke.copy(ot).multiplyScalar(.12).add(pt((vn(kt*11)-.5)*1.6,1+vn(kt*13)*1.5,(vn(kt*17)-.5)*1.6).multiplyScalar(ne.scl)),S.emit(pe,ke,{life:.35+kt*.35+St*.25,s0:.45*ne.scl*j,s1:(1.1+St)*ne.scl,g:2*ne.scl,drag:2.2})}A>La&&S.emit(Ie,pt(vn(k)-.5,1.4,0).multiplyScalar(ne.scl),{life:.4,s0:.3*ne.scl,s1:.8*ne.scl,g:2*ne.scl})}if(c.position.copy(Je).addScaledVector(en,.5*ne.scl),c.color.copy(vt),c.intensity=j*(Me>.5?3:7)*ne.scl*ne.scl,R(A,ne),ce*=Math.exp(-5*We),fe*=Math.exp(-4*We),ce>.002){let ut=k*61,Mt=ce*.18*Math.max(ne.scl,.6);$e.add(pe.set(Math.sin(ut*1.3),Math.sin(ut*1.7+1),Math.sin(ut*1.1+2)).multiplyScalar(Mt)),O.add(pe.set(Math.sin(ut*1.9+3),Math.sin(ut*1.5+4),0).multiplyScalar(Mt*.6))}le.position.copy($e),le.up.copy(en),le.lookAt(O),le.rotateZ(ie),le.fov=Math.min(95,le.fov+fe),le.updateProjectionMatrix(),le.updateMatrixWorld(),w.mesh.position.copy(le.position),D.position.copy(le.position);let tt=Mn(nn(A,Ps+.16,od));qe.opacity=tt,qe.color.copy(on),A>=od&&I("turn",()=>{te("flash"),ne.cb.turn?.()}),n.style.opacity=String(1-Mn(nn(A,od+.08,fy))),A>=fy&&I("done",()=>{ne.over=!0,qe.opacity=0,w.u.uA.value=0,Vn.forEach(ut=>{ut.visible=!1}),S.clear(),M.clear(),n.style.opacity="",ne.cb.done?.()}),V.opacity=W*(1-Me)*.9*(1-tt),H.mat.opacity=W*(ne.A.day?1:0)*(1-q)*(1-tt)*.95,$.mat.opacity=(ne.B.day?1:0)*q*(1-tt)*.95;let Ot=A>fn&&A<yr?Math.sin(Math.PI*nn(A,fn,yr)):0;ae.opacity=W*Math.min(1,Ot*1.6)*(1-tt)*(Me>.5?.85:.95);let pn=.5+Ot*7;for(let ut=0;ut<G;ut++){let Mt=re[ut];cn.position.copy(Mt.p),cn.quaternion.copy(Mt.q),cn.scale.set(1,1,pn),cn.updateMatrix(),ee.setMatrixAt(ut,cn.matrix)}ee.instanceMatrix.needsUpdate=!0}function lt(We,ne){se+=-de*230*We,se*=Math.exp(-10*We),de=Mc(de+se*We,-.32,.32),d.scale.set(1-de*.5,1+de,1-de*.5),h.update(ne,le),S.update(ne),M.update(ne),r.updateMatrixWorld(!0)}let xt=0,wt=0,et=!1,tn=We=>{let ne=Mc((We-xt)/1e3,0,.05);xt=We,s.ready&&b&&!b.over&&(k+=ne,Ae(ne),lt(ne,b.sdt)),s.render(r,le),b&&!b.over?wt=requestAnimationFrame(tn):et=!1},Bn=new ResizeObserver(()=>{Ve(),et||s.render(r,le)});Ve(),h.set("happy",!0),h.still();let Vn=[u,E.group,x.group,ee,D,H.group,$.group,w.mesh,S.mesh,M.group,v.group,..._];Vn.forEach(We=>{We.visible=!1}),s.softStart(r,le),Bn.observe(n);let li=We=>({color:We?.color??"#f7c948",color2:We?.color2??"#ff9f1c",dark:We?.dark??"#c9921a",day:!!We?.day});return{play(We,{from:ne,to:Y,planet:T}={},A={}){let F=We?.();if(!F){A.swap?.(),A.turn?.(),A.done?.();return}cancelAnimationFrame(wt);let W=li(ne),q=li(Y);b={t:0,\u03C4:0,sdt:0,cb:A,fired:new Set,over:!1,A:Te(W),B:Te(q),spot:null,scl:1},Ve(),le.position.copy(Pe),le.fov=30,le.lookAt(0,0,0),le.updateProjectionMatrix(),le.updateMatrixWorld();let ye=b.spot=Ye(F);b.scl=ye.s;let Me=T?.();Me&&Me.width>0?(E.group.scale.setScalar(Me.width*(34/180)*_e),E.group.position.copy(ft(Me.left+Me.width/2,Me.top+Me.height/2))):(E.group.scale.setScalar(2.2),E.group.position.copy(ye.feet).add(pt(3.2,.6,0))),b.oldAt=E.group.position.clone(),b.sink=Math.max(0,b.oldAt.y+E.group.scale.x*1-ye.feet.y+.04*ye.s),E.paint(W),x.paint(q);let Ne=w.u;Ne.aC.value.copy(b.A.c),Ne.aC2.value.copy(b.A.c2),Ne.aDk.value.copy(b.A.dk),Ne.aDay.value=W.day?1:0,Ne.bC.value.copy(b.B.c),Ne.bC2.value.copy(b.B.c2),Ne.bDk.value.copy(b.B.dk),Ne.bDay.value=q.day?1:0;for(let Q=0;Q<P;Q++)Hn.copy(Fn).lerp(Q%2?b.B.c:b.A.c,vn(Q*4.4)*.6),L.set([Hn.r,Hn.g,Hn.b],Q*3);N.attributes.color.needsUpdate=!0,x.group.updateMatrixWorld(!0);let ze=0,it=-1/0;for(let Q=0;Q<96;Q++){let Re=Q/96*Math.PI*2,Ue=je(Re,pt()).z;Ue>it&&(it=Ue,ze=Re)}let _t=b.nrm=pt(0,0,1).transformDirection(x.rings.matrixWorld);_t.y<0&&_t.negate();let St=je(ze,pt()),tt=St.clone().sub(ad).normalize(),Ot=1;{let Q=je(ze+.05,pt()).sub(St).normalize();pt().crossVectors(Q,_t).dot(tt)<0&&(Ot=-1)}b.dir=Ot,b.th0=ze-Ot*1.1,b.th1=ze+Ot*1;let pn=je(b.th0,pt()).addScaledVector(_t,.05),ut=je(b.th0+Ot*.05,pt()).sub(je(b.th0,pt())).normalize();b.g1=je(b.th1,pt()).addScaledVector(_t,.05),b.top=ad.clone().addScaledVector(en,Fp*.99),b.landCam=pt(4.2,2,9.5),b.a0=Math.atan2(tt.x,tt.z);let Mt=ye.feet;b.curve=new Dn([Mt.clone(),Mt.clone().add(pt(1.2,1.6,-2.5)),Mt.clone().add(pt(5,3,-14)),pt(10,4.5,-38),pt(-7,1.5,-66),_o.clone(),pt(8,6,-126),pn.clone().addScaledVector(ut,-16).addScaledVector(en,2.5),pn.clone().addScaledVector(ut,-5),pn],!1,"centripetal");let kt=400,Qe=0,Wn=1/0;for(let Q=0;Q<=kt;Q++){let Re=b.curve.getPointAt(Q/kt,pe).distanceToSquared(_o);Re<Wn&&(Wn=Re,Qe=Q/kt)}b.uGate=Qe,b.\u03C4Gate=fn+Qe*(xc-fn),b.gateN=b.curve.getTangentAt(Qe,pt()).normalize(),b.gateSide=pt().crossVectors(b.gateN,en).normalize(),v.group.position.copy(_o),v.group.quaternion.setFromUnitVectors(ld,b.gateN),v.group.scale.setScalar(1),v.ringMat.color.copy(b.B.c).lerp(Fn,.15),v.ring2Mat.color.copy(b.B.c2),v.u.uC.value.copy(b.B.c),v.u.uC2.value.copy(b.B.c2),re.forEach((Q,Re)=>{Q.u=.04+vn(Re*4.1)*.96,b.curve.getPointAt(Q.u,Q.p);let Ue=b.curve.getTangentAt(Q.u,pt()),dt=pt().crossVectors(Ue,en).normalize(),Tt=pt().crossVectors(dt,Ue).normalize(),at=vn(Re*2.9)*Math.PI*2,Pt=3+vn(Re*6.1)**.7*18;Q.p.addScaledVector(dt,Math.cos(at)*Pt).addScaledVector(Tt,Math.sin(at)*Pt),Q.q.setFromUnitVectors(ld,Ue);let mn=Q.u>b.uGate?b.B:b.A;ee.setColorAt(Re,Re%3?Hn.set(mn.day&&Re%2?"#4aa3e3":"#ffffff"):mn.c)}),ee.instanceColor.needsUpdate=!0;let Z=(Q,Re,Ue)=>Q.puffs.forEach((dt,Tt)=>{let at=Ai(Re,Ue,vn(Tt*5.3+Re*9));b.curve.getPointAt(at,dt.s.position);let Pt=vn(Tt*7.7+Re)*Math.PI*2,mn=24+vn(Tt*6.1)*34;dt.s.position.add(pt(Math.cos(Pt)*mn*1.3,Math.sin(Pt)*mn*.5-4,(vn(Tt*2.3)-.5)*10));let Wt=12+vn(Tt*8.9)*22;dt.s.scale.set(Wt*(dt.flip?-1:1),Wt*.62,1)});Z(H,.2,b.uGate),Z($,b.uGate,1),H.mat.color.copy(Fn).lerp(b.A.c,.12),$.mat.color.copy(Fn).lerp(b.B.c,.12),on.copy(b.B.c).lerp(Fn,.5),S.clear(),M.clear(),de=0,se=0,ce=0,fe=0,j=0,U=0,m.rotation.set(0,0,0),f.position.set(-6,12,0),d.position.set(0,0,0),B.copy(ye.feet),X.copy(B),Je.set(0,0,0),st.set(0,0,-1),nt.set(1,0,0),u.position.copy(ye.feet),u.quaternion.copy(ye.align),u.scale.setScalar(ye.s),n.style.opacity="1",n.style.background="",Vn.forEach(Q=>{Q.visible=!0}),y.group.visible=!1,h.set("happy",!0),h.lookAt(0,0),et=!0,xt=performance.now(),wt=requestAnimationFrame(tn)},skip(){let We=b;!We||We.over||We.\u03C4>=Ps-.02||(I("swap",()=>We.cb.swap?.()),["whoosh","slam","shades","hop","on","ignite","ollie","launch","portal","through","awe","grind","jump","slow","wink","dive"].forEach(ne=>We.fired.add(ne)),S.clear(),M.clear(),We.t=Math.max(We.t,.3),We.\u03C4=Ps-.02,We.scl=1,j=1,U=1,be(en,We.landCam,Xe),u.quaternion.copy(Xe),B.copy(We.top),X.copy(B))},get busy(){return!!b&&!b.over},destroy(){cancelAnimationFrame(wt),Bn.disconnect(),b=null,r.traverse(We=>{We.geometry?.dispose();for(let ne of[We.material].flat())ne?.map?.dispose(),ne?.dispose?.()}),s.dispose()}}}var zp=(n,e,t)=>Math.max(e,Math.min(t,n)),gy=n=>n*n*(3-2*n),Xr=(n,e,t)=>n+(e-n)*t,PS=(n,e,t)=>zp((n-e)/(t-e),0,1),Da=(n=0,e=0,t=0)=>new z(n,e,t),Rn=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},hd=(n,e)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Wr(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return Xr(Xr(hd(t,i),hd(t+1,i),o),Xr(hd(t,i+1),hd(t+1,i+1),o),a)}var Bp=(n,e)=>Wr(n,e)*.55+Wr(n*2.1+5.2,e*2.1+3.1)*.3+Wr(n*4.3+1.7,e*4.3+7.3)*.15,kp=-230,ud=9,Na=2;function Ws(n,e=Da()){let t=1-gy(PS(-n,140,212));return e.set(2.5*Math.sin(n*.025)*t,Na+.9*Math.sin(n*.017+1.2)*t,n)}var xs=(n,e)=>new At({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,...e}),IS=Da(0,0,1),ns=new $t,vo=Da(),xr=new Se("#ffffff");function Vs(n,e,t,i,s,r,o=r,a=r,l=null){ns.position.set(t,i,s),l?ns.quaternion.copy(l):ns.quaternion.identity(),ns.scale.set(r,o,a),ns.updateMatrix(),n.setMatrixAt(e,ns.matrix)}var ys=(n,e,t)=>{let i=new qn(n,e,t);i.frustumCulled=!1;for(let s=0;s<t;s++)i.setColorAt(s,xr);return i},dd=(n,e)=>{let t=new Ht;t.setAttribute("position",new hn(new Float32Array(n*3),3)),e.vertexColors&&t.setAttribute("color",new hn(new Float32Array(n*3),3));let i=new Oi({map:hc(),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,...e}),s=new Qi(t,i);return s.frustumCulled=!1,{pts:s,mat:i,pos:t.attributes.position,col:t.attributes.color}};function yy(n,e){let t=dr(n,()=>({pos:Da(),size:10}));return t.puffs.forEach((i,s)=>{let r=Xr(-4,-236,Rn(s*3.1+e)),o=Ws(r),a=s%6===0;i.s.position.set(o.x+(Rn(s*5.7+e)-.5)*(a?130:110),a?o.y+11+Rn(s*2.3)*16:o.y-13-Rn(s*4.9+e)*5,r);let l=(a?12:22)+Rn(s*8.3+e)*18;i.s.scale.set(l*(i.flip?-1:1),l*.62,1)}),{group:t.group,mat:t.mat,paint(i){t.mat.color.copy(xr).lerp(i.c,.08)}}}function LS(){let e=new De,t=new Jt(1,1,1,48),i=new Jt(1.012,1.012,1,48,1,!0),s=new zi([[1,0],[.995,.05],[.93,.115],[.78,.14],[0,.14]].map(([v,P])=>new Fe(v,P)),48),r=new Jt(.34,.38,.3,32),o=xs("#ffffff",{roughness:.3,clearcoat:.9}),a=xs("#ffffff",{roughness:.26,clearcoat:1}),l=xs("#ffffff",{roughness:.3}),c=xs("#e2e6ee",{metalness:.9,roughness:.2,clearcoat:0}),h=document.createElement("canvas");h.width=h.height=128;{let v=h.getContext("2d");v.fillStyle="#fff",v.beginPath(),v.roundRect(52,18,24,92,8),v.roundRect(18,52,92,24,8),v.fill()}let u=new an(h);u.colorSpace=Qt;let d=new zt({map:u,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.92}),f=ys(t,o,16),m=ys(t,a,16),y=ys(i,l,16),p=ys(s,c,16),g=ys(r,c,16),_=ys(new xn(1,1),d,16),S=dd(16,{size:9,blending:Ei}),M=yy(56,1.3);e.add(f,m,y,p,g,_,S.pts,M.group);let w=[],E=new Lt;for(let v=0;v<16;v++){let P=v%2?1:-1,C=-24-v*12-Rn(v*1.7)*3,L=Ws(C),N=1.9+Rn(v*2.3)*1.7,V=18+Rn(v*3.1)*26,D=8+N+Rn(v*4.7)*14+(v%3===2?16:0)+(C>-50?7:0),H=L.x+P*D,$=L.y-3+Rn(v*5.3)*13,G=$-V;Vs(f,v,H,G+V*.34,C,N,V*.68,N),Vs(m,v,H,G+V*.84,C,N,V*.32,N),Vs(y,v,H,G+V*.68,C,N,.55,N),Vs(p,v,H,$,C,N),Vs(g,v,H,$+.29*N,C,N);let ae=Da(L.x-H,0,16).normalize();E.setFromUnitVectors(IS,ae),Vs(_,v,H+ae.x*N*1.03,G+V*.84,C+ae.z*N*1.03,N*.95,N*.95,1,E),S.pos.setXYZ(v,H,$+.5*N,C),w.push({x:H,y:$+.45*N,z:C,R:N})}S.pos.needsUpdate=!0;let x=new Se;return{group:e,layout(v){for(let P=0;P<16;P++)f.setColorAt(P,x.copy(v.dk).lerp(new Se("#1c1922"),.72)),m.setColorAt(P,x.copy(P%3===1?v.c2:v.c)),y.setColorAt(P,P%3===1?xr:x.copy(v.c2).lerp(xr,.2));f.instanceColor.needsUpdate=m.instanceColor.needsUpdate=y.instanceColor.needsUpdate=!0,S.mat.color.copy(v.c).lerp(xr,.55),M.paint(v)},fade(v){M.mat.opacity=v*.96,S.mat.opacity=v*.85,d.opacity=.92*Math.min(1,v*1.5)},update(v){S.mat.size=9+Math.sin(v*2.5)*1.2}}}function DS(){let t=new De,i=new kn(1,.03,10,120,Math.PI),s=new kn(1,.046,14,120,Math.PI*.74);s.rotateZ(Math.PI*.13);let r=new Jt(.075,.075,.24,20),o=xs("#e3894c",{metalness:.85,roughness:.26,clearcoat:0}),a=xs("#ffffff",{roughness:.32,clearcoat:.8}),l=xs("#e2e6ee",{metalness:.9,roughness:.2,clearcoat:0}),c=ys(i,o,7),h=ys(s,a,7),u=ys(r,l,14),d=ys(new ln(1,16,12),new zt({color:"#ffffff",toneMapped:!1}),14),f=dd(14,{size:5,blending:Ei}),m=yy(56,4.1);t.add(c,h,u,d,f.pts,m.group);let y=[];for(let g=0;g<7;g++){let _=-30-g*26-Rn(g*2.2)*4,S=Ws(_),M=10+Rn(g*3.3)*4;ns.position.set(S.x,S.y-M*.36,_),ns.rotation.set(0,(Rn(g*4.4)-.5)*.25,(Rn(g*5.5)-.5)*.35),ns.scale.setScalar(M),ns.updateMatrix(),c.setMatrixAt(g,ns.matrix),h.setMatrixAt(g,ns.matrix);let w=ns.matrix.clone();y.push(w),[-1,1].forEach((E,x)=>{let v=new It().makeTranslation(E,-.1,0);u.setMatrixAt(g*2+x,w.clone().multiply(v))})}let p=new Se;return{group:t,layout(g){for(let _=0;_<7;_++)h.setColorAt(_,_%3===0?p.copy(g.c2):_%3===1?p.copy(g.c):p.set("#2f7de1"));h.instanceColor.needsUpdate=!0;for(let _=0;_<14;_++)d.setColorAt(_,p.copy(xr).lerp(g.c,.25));d.instanceColor.needsUpdate=!0,f.mat.color.copy(g.c).lerp(xr,.35),m.paint(g)},fade(g){m.mat.opacity=g*.96,f.mat.opacity=g*.9},update(g){let _=0;for(let S=0;S<7;S++)for(let M=0;M<2;M++){let w=(g*.35+M/2+S*.37)%1*Math.PI;vo.set(Math.cos(w),Math.sin(w),0).applyMatrix4(y[S]),Vs(d,_,vo.x,vo.y,vo.z,.42),f.pos.setXYZ(_,vo.x,vo.y,vo.z),_++}d.instanceMatrix.needsUpdate=!0,f.pos.needsUpdate=!0}}}var NS=`
#include <common>
#include <fog_pars_vertex>
varying vec3 vN, vV, vCol; varying float vY;
void main() {
  vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * mat3(instanceMatrix) * normal); vV = -mvPosition.xyz; vCol = instanceColor; vY = position.y;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,US=`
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
}`;function HS(){let e=Na-10,t=new De,i=[[0,0],[1.18,0],[1.18,.2],[1,.22],[1,2.2]];for(let y=1;y<=12;y++){let p=y/12*Math.PI/2;i.push([Math.cos(p),2.2+Math.sin(p)])}let s=new zi(i.map(([y,p])=>new Fe(Math.max(0,y),p)),40),r=new vi({uniforms:Eu.clone(ct.fog),vertexShader:NS,fragmentShader:US,fog:!0}),o=ys(s,r,32),a=ys(new Jt(.09,.09,1,10),xs("#dfe3ea",{metalness:.9,roughness:.25,clearcoat:0}),64),l=dd(32,{size:15,vertexColors:!0,blending:En}),c=document.createElement("canvas");c.width=c.height=64;{let y=c.getContext("2d");y.fillStyle="#000",y.fillRect(0,0,64,64),y.fillStyle="#fff",y.fillRect(0,0,64,2),y.fillRect(0,0,2,64)}let h=new an(c);h.wrapS=h.wrapT=wr,h.repeat.set(40,38),h.anisotropy=4;let u=new Gt({color:"#0b0812",roughness:.35,metalness:.4,emissive:"#ffffff",emissiveMap:h,emissiveIntensity:.7}),d=new ve(new xn(320,300),u);d.rotation.x=-Math.PI/2,d.position.set(0,e,-120),t.add(d,o,a,l.pts);let f=[];for(let y=0;y<32;y++){let p=y%2?1:-1,g=(y>>1)%2,_=-16-(y>>1)*12.5-Rn(y*1.9)*3,S=Ws(_),M=1.7+g*.85+Rn(y*2.7)*.6,w=S.x+p*(8+g*9+Rn(y*3.9)*3),E=e+(2.5+Rn(y*6.1))*M;f.push({x:w,z:_,sc:M,base:E,on:0,tone:new Se}),Vs(a,y*2,w-.42*M,(e+E)/2,_,M,E-e,M),Vs(a,y*2+1,w+.42*M,(e+E)/2-.25*M,_,M,E-e+.5*M,M)}let m=new Se;return{group:t,layout(y){let p=[y.c,y.c2,m.copy(y.c).lerp(xr,.45).clone()];f.forEach((g,_)=>{let S=p[Math.floor(Rn(_*9.1+.3)*3)];g.tone.copy(S).multiplyScalar(1/Math.max(S.r,S.g,S.b,.001)),g.on=0}),u.emissive.copy(y.c).multiplyScalar(.9)},fade(y){l.mat.opacity=y},update(y,p,g,_,S){f.forEach((M,w)=>{let E=p.z-M.z,x=S?zp(1-(E-8)/34,0,1):0;M.on+=(x-M.on)*(1-Math.exp(-(x>M.on?14:4)*g));let v=1+.14*Math.sin(Math.PI*zp(M.on*1.4,0,1));Vs(o,w,M.x,M.base,M.z,M.sc*v,M.sc*v,M.sc*v),o.setColorAt(w,m.copy(M.tone).multiplyScalar(Xr(.3,1,gy(M.on)))),l.pos.setXYZ(w,M.x,M.base+2.5*M.sc,M.z),l.col.setXYZ(w,M.tone.r*M.on*.85,M.tone.g*M.on*.85,M.tone.b*M.on*.85)}),o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0,l.pos.needsUpdate=l.col.needsUpdate=!0,l.mat.size=15}}}var my=["#6b3f22","#2a2230","#b8402f","#d9772e","#d9b44a","#6a4bb0","#9a8fa8","#e9dcc4"].map(n=>new Se(n)),FS=[["#6b3f22","#2a2230","#d9772e"],["#d9b44a","#6a4bb0","#6b3f22"],["#b8402f","#b8402f","#6b3f22"],["#6b3f22","#2a2230","#b8402f"]];function OS(){let n=new De,e=Na-18,t=150,i=44,s=8,r=-222,o=46,a=new Gt({vertexColors:!0,flatShading:!0,roughness:.92,side:sn}),l=[-1,1].map(S=>{let M=new Float32Array((t+1)*(i+1)*3),w=new Float32Array(M.length),E=new Uint8Array((t+1)*(i+1)),x=new Float32Array(E.length);for(let L=0,N=0;L<=t;L++)for(let V=0;V<=i;V++,N++){let D=Xr(s,r,L/t),H=V/i*o,$=e+H,G=Ws(D),ae=8.6+H*.21+(Bp(D*.09+S*9,$*.13)-.5)*5.5+(Wr(D*.55,$*.7)-.5)*.9+(Math.sin($*.95+Bp(D*.03,1)*4)>.75?-.7:0);M.set([G.x+S*ae,$+(Wr(D*.3,$*.4)-.5)*.6,D+(Wr($*.3,D*.2)-.5)*.8],N*3);let ee=Math.floor(($+(Bp(D*.02+S,$*.05)-.5)*5)/2.3);E[N]=Math.floor(Rn(ee*1.37+.5)*my.length),x[N]=Xr(.45,1,Math.pow(H/o,.7))*(.85+.15*Wr(D*.4,$*.4))}let v=[];for(let L=0;L<t;L++)for(let N=0;N<i;N++){let V=L*(i+1)+N,D=V+i+1;v.push(V,D,V+1,D,D+1,V+1)}let P=new Ht;P.setAttribute("position",new hn(M,3)),P.setAttribute("color",new hn(w,3)),P.setIndex(v);let C=new ve(P,a);return C.frustumCulled=!1,n.add(C),{geo:P,col:w,band:E,shade:x}}),c=new ve(new xn(44,240,22,60),new Gt({color:"#2a1d2e",roughness:1,flatShading:!0}));{let S=c.geometry.attributes.position;for(let M=0;M<S.count;M++)S.setZ(M,(Wr(S.getX(M)*.4,S.getY(M)*.4)-.5)*1.6)}c.rotation.x=-Math.PI/2,c.position.set(0,e+.4,-107),n.add(c);let h=xs("#e4c99b",{roughness:.5,clearcoat:.6}),u=xs("#dfe3ea",{metalness:.9,roughness:.25,clearcoat:0}),d=xs("#e8c15a",{metalness:.8,roughness:.3,clearcoat:0}),f=new Qn(1.7,8.4,8,28).rotateZ(Math.PI/2),m=new Jt(1.78,1.78,.62,32).rotateZ(Math.PI/2),y=new Jt(.24,.24,9.5,14).rotateZ(Math.PI/2);[-80,-160].forEach((S,M)=>{let w=new De,E=Ws(S);w.add(new ve(f,h)),FS[M].forEach((v,P)=>{let C=new ve(m,xs(v,{roughness:.45}));C.position.x=-2.9+P*1.45,w.add(C)});let x=new ve(m,d);x.position.x=2.9,w.add(x),[-1,1].forEach(v=>{let P=new ve(y,u);P.position.x=v*10.4,w.add(P)}),w.position.set(E.x,E.y+5.6+Rn(M*3.3)*2.4,S),w.rotation.set(0,(Rn(M*4.4)-.5)*.35,(Rn(M*5.5)-.5)*.16),n.add(w)});let p=dd(90,{size:.9,blending:En}),g=Array.from({length:90},(S,M)=>{let w=Xr(4,-215,Rn(M*1.3)),E=Ws(w);return Da(E.x+(Rn(M*2.7)-.5)*20,E.y+(Rn(M*3.9)-.5)*18,w)});n.add(p.pts);let _=new Se;return{group:n,layout(S){for(let M of l){for(let w=0;w<M.band.length;w++)_.copy(my[M.band[w]]).lerp(S.c,.2).multiplyScalar(M.shade[w]),M.col.set([_.r,_.g,_.b],w*3);M.geo.attributes.color.needsUpdate=!0}c.material.color.copy(S.dk).lerp(new Se("#2a1d2e"),.75),p.mat.color.copy(S.c2).lerp(xr,.4)},fade(S){p.mat.opacity=S*.8},update(S){g.forEach((M,w)=>p.pos.setXYZ(w,M.x+Math.sin(S*.4+w)*.5,M.y+Math.sin(S*.5+w*1.7)*.4,M.z)),p.pos.needsUpdate=!0}}}function xy(){return{battery:LS(),wire:DS(),led:HS(),resistor:OS()}}var Vp=(n,e,t)=>Math.max(e,Math.min(t,n)),Fi=n=>n*n*(3-2*n),Eo=(n,e,t)=>n+(e-n)*t,Ci=(n,e,t)=>Vp((n-e)/(t-e),0,1),Un=(n=0,e=0,t=0)=>new z(n,e,t),qr=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},My=10,Sc=1.15,Tc=.27,bo=Un(0,1,0),Ua=[.3,1.25],_y=1.3,vy=1.62,Ey=[1.6,2.4],is=2.2,fd=4.5,Xs=5.35,by=5.3,Gp=6,Sy=Un(0,Na,kp),pd=Un(0,Na+ud*.1,kp+ud*.97),wc=.35,BS=n=>{let e=Ci(n,is,Xs);return(e<wc?e*e/(2*wc):wc/2+(e-wc))/(1-wc/2)};function zS(n,{onEvent:e,character:t}={}){let i=Yn.orange,s=fi(n);s.setPixelRatio(Math.min(devicePixelRatio,1.5));let r=new Ln;r.environment=s.env,r.environmentIntensity=.55;let o=new al("#000000",1,2);r.fog=o;let a=new dn("#ffffff",2.1),l=new dn(i.rim,1.1),c=new Gn("#ffffff","#ffd2a8",.85);a.position.set(-1.6,7,4.4),l.position.set(3,4,-4),r.add(c,a,l);let h=new Vi("#ffffff",0,0,1.3);r.add(h);let u=Xi(t);u.theme("orange",!0);let d=new De,f=new De,m=new De;d.add(f),f.add(u.object),d.add(m),r.add(d);let y=bc();y.group.rotation.y=Math.PI/2,m.add(y.group);let p=Ec(500);r.add(p.mesh);let g=Op();r.add(g.mesh);let _=cd(ud);_.group.position.copy(Sy),r.add(_.group);let S=xy();Object.values(S).forEach(B=>{B.group.visible=!1,r.add(B.group)});let M=1200,w=new Float32Array(M*3),E=new Float32Array(M*3);for(let B=0;B<M;B++){let X=qr(B*1.1)*2-1,he=qr(B*2.2)*Math.PI*2,xe=Math.sqrt(1-X*X);w.set([Math.cos(he)*xe*800,X*800,Math.sin(he)*xe*800],B*3)}let x=new Ht;x.setAttribute("position",new hn(w,3)),x.setAttribute("color",new hn(E,3));let v=new Oi({size:2.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),P=new Qi(x,v);P.frustumCulled=!1,P.renderOrder=-9,r.add(P);let C=new Zt(30,1,.1,2600),L=My/2/Math.tan(15*Math.PI/180),N=new zt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),V=new ve(new xn(4,4),N);V.position.z=-.3,V.renderOrder=999,C.add(V),r.add(C);let D=Un(0,0,L);[d,_.group,P,C].forEach(B=>B.traverse(X=>[X.material].flat().forEach(he=>{he&&(he.fog=!1)})));let H=1,$=1,G=.01;function ae(){H=n.clientWidth,$=n.clientHeight,!(!H||!$)&&(s.setSize(H,$,!1),C.aspect=H/$,G=My/$,He||(C.position.copy(D),C.fov=30,C.lookAt(0,0,0)),C.updateProjectionMatrix(),C.updateMatrixWorld())}let ee=(B,X)=>Un((B-H/2)*G,($/2-X)*G,0),re=new Zt(22,1,.1,60);Rs(re);function le(B){let X=ot=>{let ge=Un(0,ot,0).project(re);return[B.left+(ge.x+1)/2*B.width,B.top+(1-ge.y)/2*B.height]},[he,xe]=X(0),[,pe]=X(Sc*2),ke=(xe-pe)/(Sc*2)*G,Je=ee(he,xe),Ie=Un(0,Sc,0).sub(re.position).normalize(),Ke=Je.clone().addScaledVector(bo,Sc*ke).sub(D).normalize();return{feet:Je,s:ke,align:new Lt().setFromUnitVectors(Ie,Ke)}}let Ge=Un(),qe=Un(),oe=Un(),Pe=new It;function we(B,X,he){return qe.copy(X).normalize(),oe.copy(B).addScaledVector(qe,-B.dot(qe)),oe.lengthSq()<1e-6&&oe.set(0,0,-1),oe.normalize(),Ge.crossVectors(qe,oe).normalize(),he.setFromRotationMatrix(Pe.makeBasis(Ge,qe,oe))}let He=null,_e=0,Ve=0,ft=0,Be=0,Ye=B=>e?.(B),je=(B,X)=>{He.fired.has(B)||(He.fired.add(B),X?.())},ue=Un(),Ce=Un(),Ee=Un(),Ze=Un(),me=Un(),be=Un(),Le=Un(),st=Un(),nt=Un(0,0,-1),$e=Un(),O=Un(),yt=Un(),ht=Un(),rt=new Lt,Oe=new Lt,J=new Se,K=new Se,ie=new Se,R=new Se("#ffffff");function b(B){let X=He;X.t+=B,X.\u03C4+=B;let he=X.\u03C4,xe=X.spot.s,pe=X.A.day;X.t>.04&&je("swap",()=>X.cb.swap?.());let ke=Fi(Ci(X.t,0,.4)),Je=Fi(Ci(he,by,by+.4));g.u.uA.value=ke,g.u.uT.value=_e,p.mat.blending=pe?Ei:En;let Ie=Fi(Ci(X.t,.3,1.8));if(o.far=Eo(2,330,Ie),o.near=o.far*.3,X.w&&(X.w.group.visible=X.t>.28,X.w.fade(Ie*(1-Je)),X.w.update(_e,ue,B,p,he>is)),_.fade(ke,pe),_.ball.rotation.y+=B*.12,_.flare(.6*Fi(Ci(he,Xs-.5,Xs))),Ce.copy(ue),he<is){ue.copy(X.spot.feet),X.scl=xe;let Xe=Fi(Ci(he,Ua[0],Ua[1]));y.group.visible=he>Ua[0],m.position.set(Eo(-5,.05,Xe),Tc+.5*(1-Xe)+Math.sin(_e*3.2)*.04,Eo(.8,0,Xe)),m.rotation.y=(1-Xe)*.6,he>Ua[0]&&je("whoosh",()=>{Ye("whoosh"),u.lookAt(-.7,.4)}),he>Ua[1]-.15&&je("look",()=>{u.set("excited"),u.lookAt(0,0)});let gt=Ci(he,_y,vy);he>_y&&je("hop",()=>{Ye("hop"),ft=4}),f.position.y=Eo(0,Tc,Fi(gt))+Math.sin(Math.PI*gt)*.55,he>vy&&je("on",()=>{Ye("land"),ft=-4,u.set("happy")});let cn=Fi(Ci(he,Ey[0],Ey[1]));d.quaternion.copy(X.spot.align).slerp(Oe,cn)}else if(he<Xs){je("launch",()=>{Ye("launch"),u.set("surf")});let Xe=BS(he);X.curve.getPointAt(Xe,ue),X.curve.getTangentAt(Xe,Ee),X.scl=Eo(xe,1,Fi(Ci(he,is,is+1.2))),m.position.set(0,Tc+Math.sin(_e*3.2)*.03,0),m.rotation.y=0,f.position.y=Tc,Ze.copy(bo).applyAxisAngle(Ee,-Ee.x*.6),we(Ee,Ze,rt),d.quaternion.copy(Oe).slerp(rt,Fi(Ci(he,is,is+.6)))}else je("arrive",()=>{Ye("twinkle"),d.visible=!1;for(let Xe=0;Xe<30;Xe++){let gt=qr(Xe*7.7),cn=gt*Math.PI*2;p.emit(pd,be.set(Math.cos(cn)*3,Math.sin(cn)*3,1),{life:.6+gt*.4,s0:.5,s1:1.6,g:0,drag:1.5})}}),ue.copy(pd);if(d.position.copy(ue),d.scale.setScalar(X.scl),d.updateMatrixWorld(!0),st.set(0,Sc,0).applyQuaternion(d.quaternion).multiplyScalar(X.scl).add(ue),me.subVectors(ue,Ce),he>=is&&he<Xs&&me.lengthSq()>1e-6&&nt.lerp(me.normalize(),1-Math.exp(-4*B)).normalize(),Be=Eo(Be,he>Ua[0]&&he<Xs?1:0,1-Math.exp(-5*B)),y.wheelMat.emissive.copy(X.A.c),y.wheelMat.emissiveIntensity=Be*1.4,y.rimMat.color.copy(X.A.c).lerp(R,.25),y.group.localToWorld(Le.set(-.6,0,0)),he>is+.2&&he<Xs)for(let Xe=0;Xe<2;Xe++){let gt=qr(_e*37+Xe*3.3);p.emit(Le,be.set((qr(gt*3)-.5)*.6,(qr(gt*5)-.2)*.6,(qr(gt*7)-.5)*.6).multiplyScalar(X.scl),{life:.7+gt*.4,s0:.22*X.scl,s1:.7*X.scl,g:.3,drag:2})}h.position.copy(Le).addScaledVector(bo,.4*X.scl),h.color.copy(X.A.c),h.intensity=Be*(pe?1.5:4)*X.scl*X.scl,yt.copy(D).lerp(st,.08*Fi(Ci(he,.2,is))),ht.set(0,0,0).lerp(st,.6*Fi(Ci(he,.4,is)));let Ke=X.scl;$e.copy(st).addScaledVector(nt,-7*Ke).addScaledVector(bo,2.5*Ke),O.copy(st).addScaledVector(nt,14).addScaledVector(bo,1.4*Ke);let ot=Fi(Ci(he,is-.1,is+1.3));if($e.lerpVectors(yt,$e,ot),O.lerpVectors(ht,O,ot),he>=fd){je("hold",()=>{X.hold=$e.clone(),X.holdLook=O.clone()});let Xe=Fi(Ci(he,fd,fd+.5));$e.lerp(X.hold,Xe),O.lerpVectors(X.holdLook,me.copy(Sy).lerp(pd,.5),Fi(Ci(he,fd,Xs)))}C.position.copy($e),C.up.copy(bo),C.lookAt(O),C.fov=Eo(30,46,ot),C.updateProjectionMatrix(),C.updateMatrixWorld(),g.mesh.position.copy(C.position),P.position.copy(C.position);let ge=Fi(Ci(he,Gp-.3,Gp-.05));N.opacity=Je,N.color.copy(J).lerp(K,ge),he>=Gp&&je("done",()=>{n.style.background=X.end,X.over=!0,X.cb.done?.()}),v.opacity=ke*(pe?0:.9)*(1-Je)}function k(B){ft+=-Ve*230*B,ft*=Math.exp(-10*B),Ve=Vp(Ve+ft*B,-.3,.3),f.scale.set(1-Ve*.5,1+Ve,1-Ve*.5),u.update(B,C),p.update(B),r.updateMatrixWorld(!0)}let de=0,se=0,ce=!1,fe=B=>{let X=Vp((B-de)/1e3,0,.05);de=B,s.ready&&He&&!He.over&&(_e+=X,b(X),k(X)),s.render(r,C),He&&!He.over?se=requestAnimationFrame(fe):ce=!1},j=new ResizeObserver(()=>{ae(),ce||s.render(r,C)});ae(),u.set("happy",!0),u.still();let U=[d,_.group,P,g.mesh,p.mesh];U.forEach(B=>{B.visible=!1}),s.softStart(r,C),j.observe(n);let te=B=>({c:new Se(B.color),c2:new Se(B.color2),dk:new Se(B.dark),day:!!B.day});return{play(B,{color:X="#f7c948",color2:he="#ff9f1c",dark:xe="#c9921a",end:pe="#0f0d1c",day:ke=!1,world:Je}={},Ie={}){let Ke=B?.();if(!Ke){Ie.swap?.(),Ie.done?.();return}cancelAnimationFrame(se);let ot=te({color:X,color2:he,dark:xe,day:ke});He={t:0,\u03C4:0,cb:Ie,fired:new Set,over:!1,A:ot,end:pe,spot:null,scl:1,w:S[Je]??null,hold:null,holdLook:null},ae(),C.position.copy(D),C.fov=30,C.lookAt(0,0,0),C.updateProjectionMatrix(),C.updateMatrixWorld();let ge=He.spot=le(Ke);He.scl=ge.s,Oe.copy(ge.align).multiply(new Lt().setFromAxisAngle(bo,Math.PI)),_.paint({color:X,color2:he,dark:xe}),p.fireA.copy(ot.c).lerp(R,.3),p.fireB.copy(ot.c2);let Xe=g.u;for(let on of["a","b"])Xe[on+"C"].value.copy(ot.c),Xe[on+"C2"].value.copy(ot.c2),Xe[on+"Dk"].value.copy(ot.dk),Xe[on+"Day"].value=ke?1:0;Xe.uMix.value=0;for(let on=0;on<M;on++)ie.copy(R).lerp(on%2?ot.c2:ot.c,qr(on*4.4)*.6),E.set([ie.r,ie.g,ie.b],on*3);x.attributes.color.needsUpdate=!0,ke?o.color.setRGB(.95,.97,1).lerp(ot.c,.3):o.color.setRGB(.006,.005,.02).add(ie.copy(ot.dk).multiplyScalar(.05)).add(ie.copy(ot.c).multiplyScalar(.05));let gt=ge.feet,cn=[gt.clone(),gt.clone().add(Un(0,.5,-4)),gt.clone().lerp(Ws(-14),.6).setZ(-14)];for(let on of[-34,-64,-96,-128,-160,-190,-210])cn.push(Ws(on));cn.push(pd.clone()),He.curve=new Dn(cn,!1,"centripetal"),Object.values(S).forEach(on=>{on.group.visible=!1}),He.w?.layout(ot),He.w?.fade(0),J.copy(ot.c).lerp(R,.55),K.set(pe),p.clear(),Ve=0,ft=0,Be=0,m.position.set(-5,Tc+.5,.8),f.position.set(0,0,0),ue.copy(ge.feet),Ce.copy(ue),nt.set(0,0,-1),d.position.copy(ge.feet),d.quaternion.copy(ge.align),d.scale.setScalar(ge.s),n.style.opacity="1",n.style.background="",U.forEach(on=>{on.visible=!0}),y.group.visible=!1,u.set("happy",!0),u.lookAt(0,0),ce=!0,de=performance.now(),se=requestAnimationFrame(fe)},skip(){let B=He;!B||B.over||B.\u03C4>=Xs||(je("swap",()=>B.cb.swap?.()),["whoosh","look","hop","on","launch"].forEach(X=>B.fired.add(X)),B.hold||(B.hold=C.position.clone(),B.holdLook=O.clone(),B.fired.add("hold")),B.t=Math.max(B.t,1.8),B.\u03C4=Xs)},clear(){He&&(He.over=!0,cancelAnimationFrame(se),ce=!1,N.opacity=0,g.u.uA.value=0,U.forEach(B=>{B.visible=!1}),Object.values(S).forEach(B=>{B.group.visible=!1}),p.clear(),n.style.background="",n.style.opacity="",s.render(r,C))},get busy(){return!!He&&!He.over},destroy(){cancelAnimationFrame(se),j.disconnect(),He=null,r.traverse(B=>{B.geometry?.dispose();for(let X of[B.material].flat())X?.map?.dispose(),X?.dispose?.()}),s.dispose()}}}var Yp=(n,e,t)=>Math.max(e,Math.min(t,n)),Ha=n=>n*n*(3-2*n),Fa=(n,e,t)=>n+(e-n)*t,So=(n,e,t)=>Yp((n-e)/(t-e),0,1),kS=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2,Ms=(n=0,e=0,t=0)=>new z(n,e,t),Rc=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Ty=10,md=1.15,Ac=.27,To=Ms(0,1,0),GS=Ms(1,0,0),wy=[.05,.42],Wp=.4,Xp=.6,Ry=.6,Oa=1.55,qp=1.72,VS=1.95;function WS(n,{onEvent:e,character:t}={}){let i=Yn.orange,s=fi(n);s.setPixelRatio(Math.min(devicePixelRatio,1.5));let r=new Ln;r.environment=s.env,r.environmentIntensity=.55;let o=new dn("#ffffff",2.1),a=new dn(i.rim,1.1),l=new Gn("#ffffff","#ffd2a8",.85);o.position.set(-1.6,7,4.4),a.position.set(3,4,-4),r.add(l,o,a);let c=new Vi("#ffffff",0,0,1.3);r.add(c);let h=Xi(t);h.theme("orange",!0);let u=new De,d=new De,f=new De;u.add(d),d.add(h.object),u.add(f),r.add(u);let m=bc();m.group.rotation.y=Math.PI/2,f.add(m.group);let y=Ec(260);r.add(y.mesh);let p=new Zt(30,1,.1,200),g=Ty/2/Math.tan(15*Math.PI/180),_=Ms(0,0,g),S=1,M=1,w=.01;function E(){S=n.clientWidth,M=n.clientHeight,!(!S||!M)&&(s.setSize(S,M,!1),p.aspect=S/M,w=Ty/M,p.position.copy(_),p.lookAt(0,0,0),p.updateProjectionMatrix(),p.updateMatrixWorld())}let x=(me,be,Le=Ms())=>Le.set((me-S/2)*w,(M/2-be)*w,0),v=new Zt(22,1,.1,60);Rs(v);function P(me){let be=rt=>{let Oe=Ms(0,rt,0).project(v);return[me.left+(Oe.x+1)/2*me.width,me.top+(1-Oe.y)/2*me.height]},[Le,st]=be(0),[,nt]=be(md*2),$e=(st-nt)/(md*2)*w,O=x(Le,st),yt=Ms(0,md,0).sub(v.position).normalize(),ht=O.clone().addScaledVector(To,md*$e).sub(_).normalize();return{feet:O,s:$e,align:new Lt().setFromUnitVectors(yt,ht)}}let C=null,L=0,N=0,V=0,D=0,H=me=>e?.(me),$=(me,be)=>{C.fired.has(me)||(C.fired.add(me),be?.())},G=Ms(),ae=Ms(),ee=Ms(),re=Ms(),le=Ms(),Ge=Ms(),qe=new Lt,oe=new Lt,Pe=new Lt,we=new Lt,He=new Se("#ffffff");function _e(){let me=C.to?.();return me&&me.width&&(x(me.left+me.width/2,me.top+me.height/2,ae),C.gr=me.height*w*.27),ae}function Ve(me){let be=C;be.\u03C4+=me;let Le=be.\u03C4,st=be.spot.s,nt=be.spot.feet;if(Le>.03&&$("swap",()=>be.cb.swap?.()),_e(),Le<Ry){G.copy(nt),be.scl=st;let $e=Ha(So(Le,wy[0],wy[1]));m.group.visible=!0,f.position.set(Fa(-3.2*be.dir,.05,$e),Ac+.4*(1-$e)+Math.sin(L*3.2)*.04,Fa(.6,0,$e)),f.rotation.y=(1-$e)*.5*be.dir,$("whoosh",()=>{H("whoosh"),h.set("excited"),h.lookAt(be.dir*.6,.2)});let O=So(Le,Wp,Xp);Le>Wp&&$("hop",()=>{H("hop"),V=4}),d.position.y=Fa(0,Ac,Ha(O))+Math.sin(Math.PI*O)*.6,Le>Xp-.02&&$("on",()=>{H("land"),V=-3}),u.quaternion.copy(be.spot.align).slerp(qe,Ha(So(Le,Wp,Xp)))}else if(Le<Oa){$("launch",()=>{H("launch"),h.set("surf"),h.lookAt(0,0)});let $e=kS(So(Le,Ry,Oa));ee.copy(nt).lerp(ae,.5).addScaledVector(To,2.4+Math.abs(ae.x-nt.x)*.12),ee.z+=1.2,le.copy(ae).addScaledVector(To,(be.gr??1)*.15),G.set(0,0,0).addScaledVector(nt,(1-$e)**2).addScaledVector(ee,2*$e*(1-$e)).addScaledVector(le,$e*$e),be.scl=st*(1+.22*Math.sin(Math.PI*$e))*Fa(1,.6,Ha(So($e,.55,1))),f.position.set(0,Ac+Math.sin(L*3.2)*.03,0),f.rotation.y=0,d.position.y=Ac,we.setFromAxisAngle(GS,Fa(-.18,.42,Ha(So($e,.25,.95)))),oe.copy(qe).multiply(we),u.quaternion.copy(oe),m.group.localToWorld(re.set(-.6,0,0));for(let O=0;O<2;O++){let yt=Rc(L*37+O*3.3);y.emit(re,Ge.set((Rc(yt*3)-.5)*.5,(Rc(yt*5)-.3)*.5,(Rc(yt*7)-.5)*.5).multiplyScalar(be.scl),{life:.5+yt*.35,s0:.2*be.scl,s1:.6*be.scl,g:.2,drag:2})}}else{let $e=Ha(So(Le,Oa,qp));G.copy(ae).addScaledVector(To,(be.gr??1)*.15*(1-$e)),be.scl=st*.6*(1-$e),Pe.setFromAxisAngle(To,$e*Math.PI*1.2),u.quaternion.copy(oe).premultiply(Pe),Le>Oa+.12&&$("enter",()=>{H("twinkle"),be.cb.enter?.()}),Le>=qp&&$("in",()=>{u.visible=!1;for(let O=0;O<26;O++){let yt=Rc(O*7.7),ht=yt*Math.PI*2;y.emit(ae,Ge.set(Math.cos(ht)*2.6,Math.sin(ht)*2.6,.6),{life:.45+yt*.3,s0:.35,s1:1.1,g:0,drag:2.2})}})}u.position.copy(G),u.scale.setScalar(Math.max(1e-4,be.scl)),D=Fa(D,Le<qp?1:0,1-Math.exp(-6*me)),m.wheelMat.emissive.copy(be.A.c),m.wheelMat.emissiveIntensity=D*1.4,m.rimMat.color.copy(be.A.c).lerp(He,.25),m.group.localToWorld(re.set(-.3,0,0)),c.position.copy(re).addScaledVector(To,.4*be.scl),c.color.copy(be.A.c),c.intensity=D*(be.A.day?1.2:3)*be.scl*be.scl,Le>=VS&&$("done",()=>{be.over=!0,be.cb.done?.()})}function ft(me){V+=-N*230*me,V*=Math.exp(-10*me),N=Yp(N+V*me,-.3,.3),d.scale.set(1-N*.5,1+N,1-N*.5),h.update(me,p),y.update(me),r.updateMatrixWorld(!0)}let Be=0,Ye=0,je=!1,ue=me=>{let be=Yp((me-Be)/1e3,0,.05);Be=me,s.ready&&C&&!C.over?(L+=be,Ve(be),ft(be)):C?.over&&(y.update(be),r.updateMatrixWorld(!0)),s.render(r,p),C&&(!C.over||(C.tail-=be)>0)?Ye=requestAnimationFrame(ue):je=!1},Ce=new ResizeObserver(()=>{E(),je||s.render(r,p)});E(),h.set("happy",!0),h.still();let Ee=[u,y.mesh];return Ee.forEach(me=>{me.visible=!1}),s.softStart(r,p),Ce.observe(n),{play(me,be,{color:Le="#f7c948",color2:st="#ff9f1c",dark:nt="#c9921a",day:$e=!1}={},O={}){let yt=me?.();if(!yt){O.swap?.(),O.enter?.(),O.done?.();return}cancelAnimationFrame(Ye);let ht={c:new Se(Le),c2:new Se(st),dk:new Se(nt),day:!!$e};C={\u03C4:0,cb:O,to:be,fired:new Set,over:!1,tail:.6,A:ht,spot:null,scl:1,gr:1,dir:1},E();let rt=C.spot=P(yt);C.scl=rt.s,_e(),C.dir=ae.x>=rt.feet.x?1:-1,qe.copy(rt.align).multiply(new Lt().setFromAxisAngle(To,C.dir*1.05)),oe.copy(qe),y.fireA.copy(ht.c).lerp(He,.3),y.fireB.copy(ht.c2),y.mat.blending=$e?Ei:En,y.clear(),N=0,V=0,D=0,f.position.set(-3.2*C.dir,Ac+.4,.6),d.position.set(0,0,0),G.copy(rt.feet),u.position.copy(rt.feet),u.quaternion.copy(rt.align),u.scale.setScalar(rt.s),Ee.forEach(Oe=>{Oe.visible=!0}),m.group.visible=!1,h.set("happy",!0),h.lookAt(0,0),je=!0,Be=performance.now(),Ye=requestAnimationFrame(ue)},skip(){let me=C;!me||me.over||me.\u03C4>=Oa||($("swap",()=>me.cb.swap?.()),["whoosh","hop","on","launch"].forEach(be=>me.fired.add(be)),me.\u03C4=Oa)},get busy(){return!!C&&!C.over},destroy(){cancelAnimationFrame(Ye),Ce.disconnect(),C=null,r.traverse(me=>{me.geometry?.dispose();for(let be of[me.material].flat())be?.map?.dispose(),be?.dispose?.()}),s.dispose()}}}export{Qb as bench,SS as depart,WS as enter,Sb as guide,lS as party,eS as portraits,zS as ride,CS as skate,mS as warp};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
