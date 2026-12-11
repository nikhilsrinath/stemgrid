var Kg=Object.defineProperty;var jg=(n,e)=>{for(var t in e)Kg(n,t,{get:e[t],enumerable:!0})};var g0=0,zd=1,y0=2;var to=1,x0=2,ta=3,Cr=0,Qn=1,sn=2,no=0,Gi=1,Cn=2,kd=3,Gd=4,M0=5;var io=100,_0=101,v0=102,E0=103,b0=104,S0=200,T0=201,w0=202,R0=203,Vd=204,Wd=205,A0=206,C0=207,P0=208,I0=209,L0=210,D0=211,N0=212,U0=213,F0=214,Xc=0,qc=1,Yc=2,Bo=3,Zc=4,$c=5,Jc=6,Kc=7,_h=0,H0=1,O0=2,Ls=0,Xd=1,qd=2,Yd=3,Zd=4,$d=5,Jd=6,vl=7,wd="attached",B0="detached",Kd=300,so=301,na=302,vh=303,Eh=304,Sr=1e3,is=1001,jc=1002,oi=1003,z0=1004;var El=1005;var ci=1006,bh=1007;var ir=1008;var Vi=1009,jd=1010,Qd=1011,ia=1012,Sh=1013,Es=1014,ji=1015,bs=1016,Th=1017,wh=1018,ro=1020,ef=35902,tf=35899,nf=1021,sf=1022,as=1023,$s=1026,sr=1027,Rh=1028,Ah=1029,Pr=1030,Ch=1031;var Ph=1033,bl=33776,Sl=33777,Tl=33778,wl=33779,Ih=35840,Lh=35841,Dh=35842,Nh=35843,Uh=36196,Fh=37492,Hh=37496,Oh=37488,Bh=37489,Rl=37490,zh=37491,kh=37808,Gh=37809,Vh=37810,Wh=37811,Xh=37812,qh=37813,Yh=37814,Zh=37815,$h=37816,Jh=37817,Kh=37818,jh=37819,Qh=37820,eu=37821,tu=36492,nu=36494,iu=36495,su=36283,ru=36284,Al=36285,ou=36286;var Xa=2300,Qc=2301,Vc=2302,Rd=2303,Ad=2400,Cd=2401,Pd=2402,k0=2500;var G0=3200;var Cl=0,V0=1,rr="",jt="srgb",qa="srgb-linear",Ya="linear",un="srgb";var Wc=7680;var W0=519,X0=512,q0=513,Y0=514,rf=515,Z0=516,$0=517,of=518,af=519,lf=35044,sa=35048;var cf="300 es",ss=2e3,zo=2001;function Qg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ey(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function J0(){let n=Za("canvas");return n.style.display="block",n}var Tp={},ko=null;function $a(...n){let e="THREE."+n.shift();ko?ko("log",e,...n):console.log(e,...n)}function K0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function wt(...n){n=K0(n);let e="THREE."+n.shift();if(ko)ko("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Dt(...n){n=K0(n);let e="THREE."+n.shift();if(ko)ko("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Zr(...n){let e=n.join(" ");e in Tp||(Tp[e]=!0,wt(...n))}function j0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Q0={[Xc]:Xc,[Yc]:Jc,[Zc]:Zc,[Bo]:$c,[qc]:qc,[Jc]:Yc,[Kc]:Kc,[$c]:Bo},Ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wp=1234567,ka=Math.PI/180,Go=180/Math.PI;function Ss(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gi[n&255]+gi[n>>8&255]+gi[n>>16&255]+gi[n>>24&255]+"-"+gi[e&255]+gi[e>>8&255]+"-"+gi[e>>16&15|64]+gi[e>>24&255]+"-"+gi[t&63|128]+gi[t>>8&255]+"-"+gi[t>>16&255]+gi[t>>24&255]+gi[i&255]+gi[i>>8&255]+gi[i>>16&255]+gi[i>>24&255]).toLowerCase()}function Xt(n,e,t){return Math.max(e,Math.min(t,n))}function hf(n,e){return(n%e+e)%e}function ty(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ny(n,e,t){return n!==e?(t-n)/(e-n):0}function Ga(n,e,t){return(1-t)*n+t*e}function iy(n,e,t,i){return Ga(n,e,1-Math.exp(-t*i))}function sy(n,e=1){return e-Math.abs(hf(n,e*2)-e)}function ry(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function oy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ay(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ly(n,e){return n+Math.random()*(e-n)}function cy(n){return n*(.5-Math.random())}function hy(n){n!==void 0&&(wp=n);let e=wp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function uy(n){return n*ka}function dy(n){return n*Go}function fy(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function py(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function uf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function my(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function au(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function df(n,e){if(e.constructor===Float32Array)return n;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ff(n,e){if(e.constructor===Float32Array)return n;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ra={DEG2RAD:ka,RAD2DEG:Go,generateUUID:Ss,clamp:Xt,euclideanModulo:hf,mapLinear:ty,inverseLerp:ny,lerp:Ga,damp:iy,pingpong:sy,smoothstep:ry,smootherstep:oy,randInt:ay,randFloat:ly,randFloatSpread:cy,seededRandom:hy,degToRad:uy,radToDeg:dy,isPowerOfTwo:fy,ceilPowerOfTwo:py,floorPowerOfTwo:uf,setQuaternionFromProperEuler:my,normalize:ff,denormalize:df},De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xt(this.x,e.x,t.x),this.y=Xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xt(this.x,e,t),this.y=Xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*x;p<0&&(d=-d,f=-f,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),T=Math.sin(_);m=Math.sin(m*_)/T,a=Math.sin(a*_)/T,l=l*m+d*a,c=c*m+f*a,h=h*m+g*a,u=u*m+x*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+g*a,u=u*m+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xt(this.x,e.x,t.x),this.y=Xt(this.y,e.y,t.y),this.z=Xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xt(this.x,e,t),this.y=Xt(this.y,e,t),this.z=Xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ed.copy(this).projectOnVector(e),this.sub(ed)}reflect(e){return this.sub(ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ed=new O,Rp=new kt,Ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],p=s[3],m=s[6],_=s[1],T=s[4],M=s[7],w=s[2],E=s[5],y=s[8];return r[0]=o*x+a*_+l*w,r[3]=o*p+a*T+l*E,r[6]=o*m+a*M+l*y,r[1]=c*x+h*_+u*w,r[4]=c*p+h*T+u*E,r[7]=c*m+h*M+u*y,r[2]=d*x+f*_+g*w,r[5]=d*p+f*T+g*E,r[8]=d*m+f*M+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(td.makeScale(e,t)),this}rotate(e){return Zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(td.makeRotation(-e)),this}translate(e,t){return Zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(td.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},td=new Ot,Ap=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cp=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gy(){let n={enabled:!0,workingColorSpace:qa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===un&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===un&&(s.r=Oo(s.r),s.g=Oo(s.g),s.b=Oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rr?Ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qa]:{primaries:e,whitePoint:i,transfer:Ya,toXYZ:Ap,fromXYZ:Cp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:un,toXYZ:Ap,fromXYZ:Cp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),n}var Kt=gy();function Zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vo,eh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vo===void 0&&(vo=Za("canvas")),vo.width=e.width,vo.height=e.height;let s=vo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=vo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Za("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zs(t[i]/255)*255):t[i]=Zs(t[i]);return{data:t,width:e.width,height:e.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yy=0,Vo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=Ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nd(s[o].image)):r.push(nd(s[o]))}else r=nd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function nd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?eh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}var xy=0,id=new O,hi=class n extends Ps{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=is,s=is,r=ci,o=ir,a=as,l=Vi,c=n.DEFAULT_ANISOTROPY,h=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=Ss(),this.name="",this.source=new Vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(id).x}get height(){return this.source.getSize(id).y}get depth(){return this.source.getSize(id).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){wt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sr:e.x=e.x-Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sr:e.y=e.y-Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=Kd;hi.DEFAULT_ANISOTROPY=1;var gn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(f+1)/2,w=(m+1)/2,E=(h+d)/4,y=(u+x)/4,v=(g+p)/4;return T>M&&T>w?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=y/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=E/s,r=v/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=y/r,s=v/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xt(this.x,e.x,t.x),this.y=Xt(this.y,e.y,t.y),this.z=Xt(this.z,e.z,t.z),this.w=Xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xt(this.x,e,t),this.y=Xt(this.y,e,t),this.z=Xt(this.z,e,t),this.w=Xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},th=class extends Ps{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gn(0,0,e,t),this.scissorTest=!1,this.viewport=new gn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new hi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$i=class extends th{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ja=class extends hi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nh=class extends hi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,x,p)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Eo.setFromMatrixColumn(e,0).length(),r=1/Eo.setFromMatrixColumn(e,1).length(),o=1/Eo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(My,e,_y)}lookAt(e,t,i){let s=this.elements;return qi.subVectors(e,t),qi.lengthSq()===0&&(qi.z=1),qi.normalize(),xr.crossVectors(i,qi),xr.lengthSq()===0&&(Math.abs(i.z)===1?qi.x+=1e-4:qi.z+=1e-4,qi.normalize(),xr.crossVectors(i,qi)),xr.normalize(),mc.crossVectors(qi,xr),s[0]=xr.x,s[4]=mc.x,s[8]=qi.x,s[1]=xr.y,s[5]=mc.y,s[9]=qi.y,s[2]=xr.z,s[6]=mc.z,s[10]=qi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],_=i[3],T=i[7],M=i[11],w=i[15],E=s[0],y=s[4],v=s[8],P=s[12],C=s[1],D=s[5],U=s[9],W=s[13],I=s[2],G=s[6],ie=s[10],X=s[14],pe=s[3],ee=s[7],re=s[11],ce=s[15];return r[0]=o*E+a*C+l*I+c*pe,r[4]=o*y+a*D+l*G+c*ee,r[8]=o*v+a*U+l*ie+c*re,r[12]=o*P+a*W+l*X+c*ce,r[1]=h*E+u*C+d*I+f*pe,r[5]=h*y+u*D+d*G+f*ee,r[9]=h*v+u*U+d*ie+f*re,r[13]=h*P+u*W+d*X+f*ce,r[2]=g*E+x*C+p*I+m*pe,r[6]=g*y+x*D+p*G+m*ee,r[10]=g*v+x*U+p*ie+m*re,r[14]=g*P+x*W+p*X+m*ce,r[3]=_*E+T*C+M*I+w*pe,r[7]=_*y+T*D+M*G+w*ee,r[11]=_*v+T*U+M*ie+w*re,r[15]=_*P+T*W+M*X+w*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],_=l*f-c*d,T=a*f-c*u,M=a*d-l*u,w=o*f-c*h,E=o*d-l*h,y=o*u-a*h;return t*(x*_-p*T+m*M)-i*(g*_-p*w+m*E)+s*(g*T-x*w+m*y)-r*(g*M-x*E+p*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],_=t*a-i*o,T=t*l-s*o,M=t*c-r*o,w=i*l-s*a,E=i*c-r*a,y=s*c-r*l,v=h*x-u*g,P=h*p-d*g,C=h*m-f*g,D=u*p-d*x,U=u*m-f*x,W=d*m-f*p,I=_*W-T*U+M*D+w*C-E*P+y*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/I;return e[0]=(a*W-l*U+c*D)*G,e[1]=(s*U-i*W-r*D)*G,e[2]=(x*y-p*E+m*w)*G,e[3]=(d*E-u*y-f*w)*G,e[4]=(l*C-o*W-c*P)*G,e[5]=(t*W-s*C+r*P)*G,e[6]=(p*M-g*y-m*T)*G,e[7]=(h*y-d*M+f*T)*G,e[8]=(o*U-a*C+c*v)*G,e[9]=(i*C-t*U-r*v)*G,e[10]=(g*E-x*M+m*_)*G,e[11]=(u*M-h*E-f*_)*G,e[12]=(a*P-o*D-l*v)*G,e[13]=(t*D-i*P+s*v)*G,e[14]=(x*T-g*w-p*_)*G,e[15]=(h*w-u*T+d*_)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,p=o*u,m=a*u,_=l*c,T=l*h,M=l*u,w=i.x,E=i.y,y=i.z;return s[0]=(1-(x+m))*w,s[1]=(f+M)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+m))*E,s[6]=(p+_)*E,s[7]=0,s[8]=(g+T)*y,s[9]=(p-_)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Eo.set(s[0],s[1],s[2]).length(),a=Eo.set(s[4],s[5],s[6]).length(),l=Eo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xs.copy(this);let c=1/o,h=1/a,u=1/l;return xs.elements[0]*=c,xs.elements[1]*=c,xs.elements[2]*=c,xs.elements[4]*=h,xs.elements[5]*=h,xs.elements[6]*=h,xs.elements[8]*=u,xs.elements[9]*=u,xs.elements[10]*=u,t.setFromRotationMatrix(xs),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=ss,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ss)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===zo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ss,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ss)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===zo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Eo=new O,xs=new Pt,My=new O(0,0,0),_y=new O(1,1,1),xr=new O,mc=new O,qi=new O,Pp=new Pt,Ip=new kt,xi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ip.setFromEuler(this),this.setFromQuaternion(Ip,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vy=0,Lp=new O,bo=new kt,Vs=new Pt,gc=new O,Ca=new O,Ey=new O,by=new kt,Dp=new O(1,0,0),Np=new O(0,1,0),Up=new O(0,0,1),Fp={type:"added"},Sy={type:"removed"},So={type:"childadded",child:null},sd={type:"childremoved",child:null},Zt=class n extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new xi,i=new kt,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Ot}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bo.setFromAxisAngle(e,t),this.quaternion.multiply(bo),this}rotateOnWorldAxis(e,t){return bo.setFromAxisAngle(e,t),this.quaternion.premultiply(bo),this}rotateX(e){return this.rotateOnAxis(Dp,e)}rotateY(e){return this.rotateOnAxis(Np,e)}rotateZ(e){return this.rotateOnAxis(Up,e)}translateOnAxis(e,t){return Lp.copy(e).applyQuaternion(this.quaternion),this.position.add(Lp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dp,e)}translateY(e){return this.translateOnAxis(Np,e)}translateZ(e){return this.translateOnAxis(Up,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gc.copy(e):gc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vs.lookAt(Ca,gc,this.up):Vs.lookAt(gc,Ca,this.up),this.quaternion.setFromRotationMatrix(Vs),s&&(Vs.extractRotation(s.matrixWorld),bo.setFromRotationMatrix(Vs),this.quaternion.premultiply(bo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fp),So.child=e,this.dispatchEvent(So),So.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sy),sd.child=e,this.dispatchEvent(sd),sd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fp),So.child=e,this.dispatchEvent(So),So.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,Ey),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,by,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new O(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Le=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ty={type:"move"},Xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ty)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},yc={h:0,s:0,l:0};function rd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Kt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Kt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Kt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Kt.workingColorSpace){if(e=hf(e,1),t=Xt(t,0,1),i=Xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=rd(o,r,e+1/3),this.g=rd(o,r,e),this.b=rd(o,r,e-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function i(r){r!==void 0&&parseFloat(r)<1&&wt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:wt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);wt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=em[e.toLowerCase()];return i!==void 0?this.setHex(i,t):wt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}copyLinearToSRGB(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return Kt.workingToColorSpace(yi.copy(this),e),Math.round(Xt(yi.r*255,0,255))*65536+Math.round(Xt(yi.g*255,0,255))*256+Math.round(Xt(yi.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Kt.workingColorSpace){Kt.workingToColorSpace(yi.copy(this),t);let i=yi.r,s=yi.g,r=yi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Kt.workingColorSpace){return Kt.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=jt){Kt.workingToColorSpace(yi.copy(this),e);let t=yi.r,i=yi.g,s=yi.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(yc);let i=Ga(Mr.h,yc.h,t),s=Ga(Mr.s,yc.s,t),r=Ga(Mr.l,yc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new Se;Se.NAMES=em;var Ka=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Se(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bn=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ms=new O,Ws=new O,od=new O,Xs=new O,To=new O,wo=new O,Hp=new O,ad=new O,ld=new O,cd=new O,hd=new gn,ud=new gn,dd=new gn,vs=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ms.subVectors(e,t),s.cross(Ms);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ms.subVectors(s,t),Ws.subVectors(i,t),od.subVectors(e,t);let o=Ms.dot(Ms),a=Ms.dot(Ws),l=Ms.dot(od),c=Ws.dot(Ws),h=Ws.dot(od),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Xs)===null?!1:Xs.x>=0&&Xs.y>=0&&Xs.x+Xs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xs.x),l.addScaledVector(o,Xs.y),l.addScaledVector(a,Xs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return hd.setScalar(0),ud.setScalar(0),dd.setScalar(0),hd.fromBufferAttribute(e,t),ud.fromBufferAttribute(e,i),dd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hd,r.x),o.addScaledVector(ud,r.y),o.addScaledVector(dd,r.z),o}static isFrontFacing(e,t,i,s){return Ms.subVectors(i,t),Ws.subVectors(e,t),Ms.cross(Ws).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ms.subVectors(this.c,this.b),Ws.subVectors(this.a,this.b),Ms.cross(Ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;To.subVectors(s,i),wo.subVectors(r,i),ad.subVectors(e,i);let l=To.dot(ad),c=wo.dot(ad);if(l<=0&&c<=0)return t.copy(i);ld.subVectors(e,s);let h=To.dot(ld),u=wo.dot(ld);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(To,o);cd.subVectors(e,r);let f=To.dot(cd),g=wo.dot(cd);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(wo,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Hp.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Hp,a);let m=1/(p+x+d);return o=x*m,a=d*m,t.copy(i).addScaledVector(To,o).addScaledVector(wo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ui=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_s.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_s.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_s.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_s):_s.fromBufferAttribute(r,o),_s.applyMatrix4(e.matrixWorld),this.expandByPoint(_s);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xc.copy(i.boundingBox)),xc.applyMatrix4(e.matrixWorld),this.union(xc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_s),_s.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pa),Mc.subVectors(this.max,Pa),Ro.subVectors(e.a,Pa),Ao.subVectors(e.b,Pa),Co.subVectors(e.c,Pa),_r.subVectors(Ao,Ro),vr.subVectors(Co,Ao),Wr.subVectors(Ro,Co);let t=[0,-_r.z,_r.y,0,-vr.z,vr.y,0,-Wr.z,Wr.y,_r.z,0,-_r.x,vr.z,0,-vr.x,Wr.z,0,-Wr.x,-_r.y,_r.x,0,-vr.y,vr.x,0,-Wr.y,Wr.x,0];return!fd(t,Ro,Ao,Co,Mc)||(t=[1,0,0,0,1,0,0,0,1],!fd(t,Ro,Ao,Co,Mc))?!1:(_c.crossVectors(_r,vr),t=[_c.x,_c.y,_c.z],fd(t,Ro,Ao,Co,Mc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_s).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_s).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qs=[new O,new O,new O,new O,new O,new O,new O,new O],_s=new O,xc=new ui,Ro=new O,Ao=new O,Co=new O,_r=new O,vr=new O,Wr=new O,Pa=new O,Mc=new O,_c=new O,Xr=new O;function fd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Xr.fromArray(n,r);let a=s.x*Math.abs(Xr.x)+s.y*Math.abs(Xr.y)+s.z*Math.abs(Xr.z),l=e.dot(Xr),c=t.dot(Xr),h=i.dot(Xr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Yn=new O,vc=new De,wy=0,hn=class extends Ps{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lf,this.updateRanges=[],this.gpuType=ji,this.version=0,this._normalizationScale=e!==void 0?au(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vc.fromBufferAttribute(this,t),vc.applyMatrix3(e),this.setXY(t,vc.x,vc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix3(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):df(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ff(e,this.array)}};var $r=class extends hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ja=class extends hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends hn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ry=new ui,Ia=new O,pd=new O,Ji=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ry.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);let t=Ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ia,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(pd)),this.expandByPoint(Ia.copy(e.center).sub(pd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ay=0,ns=new Pt,md=new Zt,Po=new O,Yi=new ui,La=new ui,ri=new O,Nt=class n extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ay++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qg(e)?ja:$r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ns.makeRotationFromQuaternion(e),this.applyMatrix4(ns),this}rotateX(e){return ns.makeRotationX(e),this.applyMatrix4(ns),this}rotateY(e){return ns.makeRotationY(e),this.applyMatrix4(ns),this}rotateZ(e){return ns.makeRotationZ(e),this.applyMatrix4(ns),this}translate(e,t,i){return ns.makeTranslation(e,t,i),this.applyMatrix4(ns),this}scale(e,t,i){return ns.makeScale(e,t,i),this.applyMatrix4(ns),this}lookAt(e){return md.lookAt(e),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Po).negate(),this.translate(Po.x,Po.y,Po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Yi.setFromBufferAttribute(r),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,Yi.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,Yi.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint(Yi.min),this.boundingBox.expandByPoint(Yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Yi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];La.setFromBufferAttribute(a),this.morphTargetsRelative?(ri.addVectors(Yi.min,La.min),Yi.expandByPoint(ri),ri.addVectors(Yi.max,La.max),Yi.expandByPoint(ri)):(Yi.expandByPoint(La.min),Yi.expandByPoint(La.max))}Yi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ri.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ri));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ri.fromBufferAttribute(a,c),l&&(Po.fromBufferAttribute(e,c),ri.add(Po)),s=Math.max(s,i.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new O,l[P]=new O;let h=new O,u=new O,d=new O,f=new De,g=new De,x=new De,p=new O,m=new O;function _(P,C,D){c[P]=c[C]=c[D]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(f),x.sub(f);let U=1/(g.x*x.y-x.x*g.y);isFinite(U)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(U),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(U),a[P].add(p),a[C].add(p),a[D].add(p),l[P].add(m),l[C].add(m),l[D].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,C=T.length;P<C;++P){let D=T[P],U=D.start,W=D.count;for(let I=U,G=U+W;I<G;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new O,w=new O,E=new O,y=new O;function v(P){E.fromBufferAttribute(s,P),y.copy(E);let C=a[P];M.copy(C),M.sub(E.multiplyScalar(E.dot(C))).normalize(),w.crossVectors(y,C);let U=w.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,U)}for(let P=0,C=i.count;P<C;++P)c[P]&&v(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ri.fromBufferAttribute(e,t),ri.normalize(),e.setXYZ(t,ri.x,ri.y,ri.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new hn(d,h,u)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ih=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lf,this.updateRanges=[],this.version=0,this.uuid=Ss()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Op(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Op(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Op(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ss()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Pi=new O,Qa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?au(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Pi.fromBufferAttribute(this,t),Pi.applyMatrix4(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pi.fromBufferAttribute(this,t),Pi.applyNormalMatrix(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pi.fromBufferAttribute(this,t),Pi.transformDirection(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):df(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ff(e,this.data.array)}},gd=new O,Cy=new O,Py=new Ot,Zi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=gd.subVectors(i,t).cross(Cy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(gd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Py.getNormalMatrix(e),s=this.coplanarPoint(gd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Iy=0,rs=class extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=Gi,this.side=Cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vd,this.blendDst=Wd,this.blendEquation=io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=W0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wc,this.stencilZFail=Wc,this.stencilZPass=Wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){wt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Zi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new De().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wn=class extends rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Io,Da=new O,Lo=new O,Do=new O,No=new De,Na=new De,tm=new Pt,Ec=new O,Ua=new O,bc=new O,Bp=new De,yd=new De,zp=new De,zn=class extends Zt{constructor(e=new Wn){if(super(),this.isSprite=!0,this.type="Sprite",Io===void 0){Io=new Nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ih(t,5);Io.setIndex([0,1,2,0,2,3]),Io.setAttribute("position",new Qa(i,3,0,!1)),Io.setAttribute("uv",new Qa(i,2,3,!1))}this.geometry=Io,this.material=e,this.center=new De(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lo.setFromMatrixScale(this.matrixWorld),tm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Do.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lo.multiplyScalar(-Do.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Sc(Ec.set(-.5,-.5,0),Do,o,Lo,s,r),Sc(Ua.set(.5,-.5,0),Do,o,Lo,s,r),Sc(bc.set(.5,.5,0),Do,o,Lo,s,r),Bp.set(0,0),yd.set(1,0),zp.set(1,1);let a=e.ray.intersectTriangle(Ec,Ua,bc,!1,Da);if(a===null&&(Sc(Ua.set(-.5,.5,0),Do,o,Lo,s,r),yd.set(0,1),a=e.ray.intersectTriangle(Ec,bc,Ua,!1,Da),a===null))return;let l=e.ray.origin.distanceTo(Da);l<e.near||l>e.far||t.push({distance:l,point:Da.clone(),uv:vs.getInterpolation(Da,Ec,Ua,bc,Bp,yd,zp,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Sc(n,e,t,i,s,r){No.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Na.x=r*No.x-s*No.y,Na.y=s*No.x+r*No.y):Na.copy(No),n.copy(e),n.x+=Na.x,n.y+=Na.y,n.applyMatrix4(tm)}var Ys=new O,xd=new O,Tc=new O,wc=new O,Js=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ys.copy(this.origin).addScaledVector(this.direction,t),Ys.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xd.copy(e).add(t).multiplyScalar(.5),Tc.copy(t).sub(e).normalize(),wc.copy(this.origin).sub(xd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Tc),a=wc.dot(this.direction),l=-wc.dot(Tc),c=wc.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xd).addScaledVector(Tc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ys.subVectors(e.center,this.origin);let i=Ys.dot(this.direction),s=Ys.dot(Ys)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ys)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,x=t.y-o.y,p=t.z-o.z,m=i.x-o.x,_=i.y-o.y,T=i.z-o.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(h),y,v,P,C,D,U,W,I,G,ie,X,pe;if(M>=w&&M>=E?(P=l,U=u,G=g,pe=m,l>=0?(y=c,v=h,C=d,D=f,W=x,I=p,ie=_,X=T):(y=h,v=c,C=f,D=d,W=p,I=x,ie=T,X=_)):w>=E?(P=c,U=d,G=x,pe=_,c>=0?(y=h,v=l,C=f,D=u,W=p,I=g,ie=T,X=m):(y=l,v=h,C=u,D=f,W=g,I=p,ie=m,X=T)):(P=h,U=f,G=p,pe=T,h>=0?(y=l,v=c,C=u,D=d,W=g,I=x,ie=m,X=_):(y=c,v=l,C=d,D=u,W=x,I=g,ie=_,X=m)),P===0)return null;let ee=y/P,re=v/P,ce=1/P,Ve=C-ee*U,Xe=D-re*U,oe=W-ee*G,Ce=I-re*G,we=ie-ee*pe,Ne=X-re*pe,_e=we*Ce-Ne*oe,Ge=Ve*Ne-Xe*we,ft=oe*Xe-Ce*Ve;if(s){if(_e<0||Ge<0||ft<0)return null}else if((_e<0||Ge<0||ft<0)&&(_e>0||Ge>0||ft>0))return null;let Be=_e+Ge+ft;if(Be===0)return null;let Ye=ce*(_e*U+Ge*G+ft*pe);return(Be>0?Ye<0:Ye>0)?null:this.at(Ye/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kp=new Pt,qr=new Js,Rc=new Ji,Gp=new O,Ac=new O,Cc=new O,Pc=new O,Md=new O,Ic=new O,Vp=new O,Lc=new O,Me=class extends Zt{constructor(e=new Nt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ic.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Md.fromBufferAttribute(u,e),o?Ic.addScaledVector(Md,h):Ic.addScaledVector(Md.sub(t),h))}t.add(Ic)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rc.copy(i.boundingSphere),Rc.applyMatrix4(r),qr.copy(e.ray).recast(e.near),!(Rc.containsPoint(qr.origin)===!1&&(qr.intersectSphere(Rc,Gp)===null||qr.origin.distanceToSquared(Gp)>(e.far-e.near)**2))&&(kp.copy(r).invert(),qr.copy(e.ray).applyMatrix4(kp),!(i.boundingBox!==null&&qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],_=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,w=T;M<w;M+=3){let E=a.getX(M),y=a.getX(M+1),v=a.getX(M+2);s=Dc(this,m,e,i,c,h,u,E,y,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let _=a.getX(p),T=a.getX(p+1),M=a.getX(p+2);s=Dc(this,o,e,i,c,h,u,_,T,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],_=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,w=T;M<w;M+=3){let E=M,y=M+1,v=M+2;s=Dc(this,m,e,i,c,h,u,E,y,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let _=p,T=p+1,M=p+2;s=Dc(this,o,e,i,c,h,u,_,T,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Ly(n,e,t,i,s,r,o,a){let l;if(e.side===Qn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Cr,a),l===null)return null;Lc.copy(a),Lc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Lc);return c<t.near||c>t.far?null:{distance:c,point:Lc.clone(),object:n}}function Dc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Ac),n.getVertexPosition(l,Cc),n.getVertexPosition(c,Pc);let h=Ly(n,e,t,i,Ac,Cc,Pc,Vp);if(h){let u=new O;vs.getBarycoord(Vp,Ac,Cc,Pc,u),s&&(h.uv=vs.getInterpolatedAttribute(s,a,l,c,u,new De)),r&&(h.uv1=vs.getInterpolatedAttribute(r,a,l,c,u,new De)),o&&(h.normal=vs.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};vs.getNormal(Ac,Cc,Pc,d.normal),h.face=d,h.barycoord=u}return h}var Fa=new gn,Wp=new gn,Xp=new gn,Dy=new gn,qp=new Pt,Nc=new O,_d=new Ji,Yp=new Pt,vd=new Js,el=class extends Me{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wd,this.bindMatrix=new Pt,this.bindMatrixInverse=new Pt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Nc),this.boundingBox.expandByPoint(Nc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ji),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Nc),this.boundingSphere.expandByPoint(Nc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_d.copy(this.boundingSphere),_d.applyMatrix4(s),e.ray.intersectsSphere(_d)!==!1&&(Yp.copy(s).invert(),vd.copy(e.ray).applyMatrix4(Yp),!(this.boundingBox!==null&&vd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gn,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===B0?this.bindMatrixInverse.copy(this.bindMatrix).invert():wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Wp.fromBufferAttribute(s.attributes.skinIndex,e),Xp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Fa.copy(t),t.set(0,0,0,0)):(Fa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Fa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Xp.getComponent(r);if(o!==0){let a=Wp.getComponent(r);qp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Dy.copy(Fa).applyMatrix4(qp),o)}}return t.isVector4&&(t.w=Fa.w),t.applyMatrix4(this.bindMatrixInverse)}},qo=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yo=class extends hi{constructor(e=null,t=1,i=1,s,r,o,a,l,c=oi,h=oi,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zp=new Pt,Ny=new Pt,tl=class n{constructor(e=[],t=[]){this.uuid=Ss(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Pt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Pt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ny;Zp.multiplyMatrices(a,t[r]),Zp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Yo(t,e,e,as,ji);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(wt("Skeleton: No bone found with UUID:",r),o=new qo),this.bones.push(o),this.boneInverses.push(new Pt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Jr=class extends hn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Uo=new Pt,$p=new Pt,Uc=[],Jp=new ui,Uy=new Pt,Ha=new Me,Oa=new Ji,Xn=class extends Me{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Uy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Uo),Jp.copy(e.boundingBox).applyMatrix4(Uo),this.boundingBox.union(Jp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Uo),Oa.copy(e.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(Oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(i),e.ray.intersectsSphere(Oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Uo),$p.multiplyMatrices(i,Uo),Ha.matrixWorld=$p,Ha.raycast(e,Uc);for(let o=0,a=Uc.length;o<a;o++){let l=Uc[o];l.instanceId=r,l.object=this,t.push(l)}Uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yo(new Float32Array(s*this.count),s,this.count,Rh,ji));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yr=new Ji,Fy=new De(.5,.5),Fc=new O,Tr=class{constructor(e=new Zi,t=new Zi,i=new Zi,s=new Zi,r=new Zi,o=new Zi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ss,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],_=r[12],T=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,m-g,w-_).normalize(),s[1].setComponents(c+o,f+h,m+g,w+_).normalize(),s[2].setComponents(c+a,f+u,m+x,w+T).normalize(),s[3].setComponents(c-a,f-u,m-x,w-T).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,m-p,w-M).normalize();else if(s[4].setComponents(c-l,f-d,m-p,w-M).normalize(),t===ss)s[5].setComponents(c+l,f+d,m+p,w+M).normalize();else if(t===zo)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);let t=Fy.distanceTo(e.center);return Yr.radius=.7071067811865476+t,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Fc.x=s.normal.x>0?e.max.x:e.min.x,Fc.y=s.normal.y>0?e.max.y:e.min.y,Fc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kp=new Pt,sh=class n{constructor(){this.coordinateSystem=ss,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Kp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Tr),i[s].setFromProjectionMatrix(Kp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Tr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Hi=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jp=new Pt,Id=new Js,Hc=new Ji,Oc=new O,Ki=class extends Zt{constructor(e=new Nt,t=new Hi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hc.copy(i.boundingSphere),Hc.applyMatrix4(s),Hc.radius+=r,e.ray.intersectsSphere(Hc)===!1)return;jp.copy(s).invert(),Id.copy(e.ray).applyMatrix4(jp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let p=c.getX(g);Oc.fromBufferAttribute(u,p),Qp(Oc,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Oc.fromBufferAttribute(u,g),Qp(Oc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qp(n,e,t,i,s,r,o){let a=Id.distanceSqToPoint(n);if(a<t){let l=new O;Id.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var nl=class extends hi{constructor(e=[],t=so,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},an=class extends hi{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ks=class extends hi{constructor(e,t,i=Es,s,r,o,a=oi,l=oi,c,h=$s,u=1){if(h!==$s&&h!==sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},il=class extends Ks{constructor(e,t=Es,i=so,s,r,o=oi,a=oi,l,c=$s){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sl=class extends hi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jt=class n extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function g(x,p,m,_,T,M,w,E,y,v,P){let C=M/y,D=w/v,U=M/2,W=w/2,I=E/2,G=y+1,ie=v+1,X=0,pe=0,ee=new O;for(let re=0;re<ie;re++){let ce=re*D-W;for(let Ve=0;Ve<G;Ve++){let Xe=Ve*C-U;ee[x]=Xe*_,ee[p]=ce*T,ee[m]=I,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[p]=0,ee[m]=E>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(Ve/y),u.push(1-re/v),X+=1}}for(let re=0;re<v;re++)for(let ce=0;ce<y;ce++){let Ve=d+ce+G*re,Xe=d+ce+G*(re+1),oe=d+(ce+1)+G*(re+1),Ce=d+(ce+1)+G*re;l.push(Ve,Xe,Ce),l.push(Xe,oe,Ce),pe+=6}a.addGroup(f,pe,P),f+=pe,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},jn=class n extends Nt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=i*2+r,x=s+1,p=new O,m=new O;for(let _=0;_<=g;_++){let T=0,M=0,w=0,E=0;if(_<=i){let P=_/i,C=P*Math.PI/2;M=-h-e*Math.cos(C),w=e*Math.sin(C),E=-e*Math.cos(C),T=P*u}else if(_<=i+r){let P=(_-i)/r;M=-h+P*t,w=e,E=0,T=u+P*d}else{let P=(_-i-r)/i,C=P*Math.PI/2;M=h+e*Math.sin(C),w=e*Math.cos(C),E=e*Math.sin(C),T=u+d+P*u}let y=Math.max(0,Math.min(1,T/f)),v=0;_===0?v=.5/s:_===g&&(v=-.5/s);for(let P=0;P<=s;P++){let C=P/s,D=C*Math.PI*2,U=Math.sin(D),W=Math.cos(D);m.x=-w*W,m.y=M,m.z=w*U,a.push(m.x,m.y,m.z),p.set(-w*W,E,w*U),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+v,y)}if(_>0){let P=(_-1)*x;for(let C=0;C<s;C++){let D=P+C,U=P+C+1,W=_*x+C,I=_*x+C+1;o.push(D,U,W),o.push(U,I,W)}}}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},js=class n extends Nt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,h=new De;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class n extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],p=i/2,m=0;_(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function _(){let M=new O,w=new O,E=0,y=(t-e)/i;for(let v=0;v<=r;v++){let P=[],C=v/r,D=C*(t-e)+e;for(let U=0;U<=s;U++){let W=U/s,I=W*l+a,G=Math.sin(I),ie=Math.cos(I);w.x=D*G,w.y=-C*i+p,w.z=D*ie,u.push(w.x,w.y,w.z),M.set(G,y,ie).normalize(),d.push(M.x,M.y,M.z),f.push(W,1-C),P.push(g++)}x.push(P)}for(let v=0;v<s;v++)for(let P=0;P<r;P++){let C=x[P][v],D=x[P+1][v],U=x[P+1][v+1],W=x[P][v+1];(e>0||P!==0)&&(h.push(C,D,W),E+=3),(t>0||P!==r-1)&&(h.push(D,U,W),E+=3)}c.addGroup(m,E,0),m+=E}function T(M){let w=g,E=new De,y=new O,v=0,P=M===!0?e:t,C=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*C,0),d.push(0,C,0),f.push(.5,.5),g++;let D=g;for(let U=0;U<=s;U++){let I=U/s*l+a,G=Math.cos(I),ie=Math.sin(I);y.x=P*ie,y.y=p*C,y.z=P*G,u.push(y.x,y.y,y.z),d.push(0,C,0),E.x=G*.5+.5,E.y=ie*.5*C+.5,f.push(E.x,E.y),g++}for(let U=0;U<s;U++){let W=w+U,I=D+U;M===!0?h.push(I,I+1,W):h.push(I+1,I,W),v+=3}c.addGroup(m,v,M===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rl=class n extends $t{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rh=class n extends Nt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let T=new O,M=new O,w=new O;for(let E=0;E<t.length;E+=3)f(t[E+0],T),f(t[E+1],M),f(t[E+2],w),l(T,M,w,_)}function l(_,T,M,w){let E=w+1,y=[];for(let v=0;v<=E;v++){y[v]=[];let P=_.clone().lerp(M,v/E),C=T.clone().lerp(M,v/E),D=E-v;for(let U=0;U<=D;U++)U===0&&v===E?y[v][U]=P:y[v][U]=P.clone().lerp(C,U/D)}for(let v=0;v<E;v++)for(let P=0;P<2*(E-v)-1;P++){let C=Math.floor(P/2);P%2===0?(d(y[v][C+1]),d(y[v+1][C]),d(y[v][C])):(d(y[v][C+1]),d(y[v+1][C+1]),d(y[v+1][C]))}}function c(_){let T=new O;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(_),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function h(){let _=new O;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let M=p(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;o.push(M,1-w)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let T=o[_+0],M=o[_+2],w=o[_+4],E=Math.max(T,M,w),y=Math.min(T,M,w);E>.9&&y<.1&&(T<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,T){let M=_*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function g(){let _=new O,T=new O,M=new O,w=new O,E=new De,y=new De,v=new De;for(let P=0,C=0;P<r.length;P+=9,C+=6){_.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),E.set(o[C+0],o[C+1]),y.set(o[C+2],o[C+3]),v.set(o[C+4],o[C+5]),w.copy(_).add(T).add(M).divideScalar(3);let D=p(w);x(E,C+0,_,D),x(y,C+2,T,D),x(v,C+4,M,D)}}function x(_,T,M,w){w<0&&_.x===1&&(o[T]=_.x-1),M.x===0&&M.z===0&&(o[T]=w/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){wt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new De:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new Pt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zo=class extends Oi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new De){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oh=class extends Zo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pf(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var e0=new O,t0=new O,Ed=new pf,bd=new pf,Sd=new pf,Ln=class extends Oi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(t0.subVectors(s[0],s[1]).add(s[0]),c=t0);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(e0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=e0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Ed.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,p),bd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,p),Sd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Ed.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),bd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Sd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ed.calc(l),bd.calc(l),Sd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function n0(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Hy(n,e){let t=1-n;return t*t*e}function Oy(n,e){return 2*(1-n)*n*e}function By(n,e){return n*n*e}function Va(n,e,t,i){return Hy(n,e)+Oy(n,t)+By(n,i)}function zy(n,e){let t=1-n;return t*t*t*e}function ky(n,e){let t=1-n;return 3*t*t*n*e}function Gy(n,e){return 3*(1-n)*n*n*e}function Vy(n,e){return n*n*n*e}function Wa(n,e,t,i,s){return zy(n,e)+ky(n,t)+Gy(n,i)+Vy(n,s)}var ol=class extends Oi{constructor(e=new De,t=new De,i=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new De){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Wa(e,s.x,r.x,o.x,a.x),Wa(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ah=class extends Oi{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Wa(e,s.x,r.x,o.x,a.x),Wa(e,s.y,r.y,o.y,a.y),Wa(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends Oi{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends Oi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends Oi{constructor(e=new De,t=new De,i=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new De){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Va(e,s.x,r.x,o.x),Va(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends Oi{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Va(e,s.x,r.x,o.x),Va(e,s.y,r.y,o.y),Va(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(n0(a,l.x,c.x,h.x,u.x),n0(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},lh=Object.freeze({__proto__:null,ArcCurve:oh,CatmullRomCurve3:Ln,CubicBezierCurve:ol,CubicBezierCurve3:ah,EllipseCurve:Zo,LineCurve:al,LineCurve3:Kr,QuadraticBezierCurve:ll,QuadraticBezierCurve3:Qs,SplineCurve:cl}),$o=class extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new lh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},hl=class extends $o{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new al(this.currentPoint.clone(),new De(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ll(this.currentPoint.clone(),new De(e,t),new De(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ol(this.currentPoint.clone(),new De(e,t),new De(i,s),new De(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new cl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Zo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},di=class extends hl{constructor(e){super(e),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new hl().fromJSON(s))}return this}};function Wy(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=nm(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=$y(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=n[d],g=n[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ul(r,o,t,a,l,c,0),o}function nm(n,e,t,i,s){let r;if(s===ox(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=i0(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=i0(o/i|0,n[o],n[o+1],r);return r&&Jo(r,r.next)&&(fl(r),r=r.next),r}function jr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Jo(t,t.next)||Hn(t.prev,t,t.next)===0)){if(fl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ul(n,e,t,i,s,r,o){if(!n)return;!o&&r&&ex(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?qy(n,i,s,r):Xy(n)){e.push(l.i,n.i,c.i),fl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Yy(jr(n),e),ul(n,e,t,i,s,r,2)):o===2&&Zy(n,e,t,i,s,r):ul(jr(n),e,t,i,s,r,1);break}}}function Xy(n){let e=n.prev,t=n,i=n.next;if(Hn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ba(s,a,r,l,o,c,g.x,g.y)&&Hn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qy(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Hn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),p=Math.max(h,u,d),m=Ld(f,g,e,t,i),_=Ld(x,p,e,t,i),T=n.prevZ,M=n.nextZ;for(;T&&T.z>=m&&M&&M.z<=_;){if(T.x>=f&&T.x<=x&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&Ba(a,h,l,u,c,d,T.x,T.y)&&Hn(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Ba(a,h,l,u,c,d,M.x,M.y)&&Hn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=x&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&Ba(a,h,l,u,c,d,T.x,T.y)&&Hn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Ba(a,h,l,u,c,d,M.x,M.y)&&Hn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Yy(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Jo(i,s)&&sm(i,t,t.next,s)&&dl(i,s)&&dl(s,i)&&(e.push(i.i,t.i,s.i),fl(t),fl(t.next),t=n=s),t=t.next}while(t!==n);return jr(t)}function Zy(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ix(o,a)){let l=rm(o,a);o=jr(o,o.next),l=jr(l,l.next),ul(o,e,t,i,s,r,0),ul(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function $y(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=nm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(nx(c))}s.sort(Jy);for(let r=0;r<s.length;r++)t=Ky(s[r],t);return t}function Jy(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Ky(n,e){let t=jy(n,e);if(!t)return e;let i=rm(t,n);return jr(i,i.next),jr(t,t.next)}function jy(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Jo(n,t))return t;do{if(Jo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&im(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);dl(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Qy(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Qy(n,e){return Hn(n.prev,n,e.prev)<0&&Hn(e.next,n,n.next)<0}function ex(n,e,t,i){let s=n;do s.z===0&&(s.z=Ld(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tx(s)}function tx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Ld(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function nx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function im(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ba(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&im(n,e,t,i,s,r,o,a)}function ix(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!sx(n,e)&&(dl(n,e)&&dl(e,n)&&rx(n,e)&&(Hn(n.prev,n,e.prev)||Hn(n,e.prev,e))||Jo(n,e)&&Hn(n.prev,n,n.next)>0&&Hn(e.prev,e,e.next)>0)}function Hn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Jo(n,e){return n.x===e.x&&n.y===e.y}function sm(n,e,t,i){let s=zc(Hn(n,e,t)),r=zc(Hn(n,e,i)),o=zc(Hn(t,i,n)),a=zc(Hn(t,i,e));return!!(s!==r&&o!==a||s===0&&Bc(n,t,e)||r===0&&Bc(n,i,e)||o===0&&Bc(t,n,i)||a===0&&Bc(t,e,i))}function Bc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function zc(n){return n>0?1:n<0?-1:0}function sx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function dl(n,e){return Hn(n.prev,n,n.next)<0?Hn(n,e,n.next)>=0&&Hn(n,n.prev,e)>=0:Hn(n,e,n.prev)<0||Hn(n,n.next,e)<0}function rx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function rm(n,e){let t=Dd(n.i,n.x,n.y),i=Dd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function i0(n,e,t,i){let s=Dd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Dd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ox(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Nd=class{static triangulate(e,t,i=2){return Wy(e,t,i)}},Cs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];s0(e),r0(i,e);let o=e.length;t.forEach(s0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,r0(i,t[l]);let a=Nd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function s0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function r0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Is=class n extends Nt{constructor(e=new di([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:ax,T,M=!1,w,E,y,v;if(m){T=m.getSpacedPoints(h),M=!0,d=!1;let fe=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,fe),E=new O,y=new O,v=new O}d||(p=0,f=0,g=0,x=0);let P=a.extractPoints(c),C=P.shape,D=P.holes;if(!Cs.isClockWise(C)){C=C.reverse();for(let fe=0,Re=D.length;fe<Re;fe++){let ve=D[fe];Cs.isClockWise(ve)&&(D[fe]=ve.reverse())}}function W(fe){let ve=10000000000000001e-36,qe=fe[0];for(let Ue=1;Ue<=fe.length;Ue++){let $e=Ue%fe.length,ze=fe[$e],ct=ze.x-qe.x,at=ze.y-qe.y,ht=ct*ct+at*at,z=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(qe.x),Math.abs(qe.y)),Ht=ve*z*z;if(ht<=Ht){fe.splice($e,1),Ue--;continue}qe=ze}}W(C),D.forEach(W);let I=D.length,G=C;for(let fe=0;fe<I;fe++){let Re=D[fe];C=C.concat(Re)}function ie(fe,Re,ve){return Re||Dt("ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(Re,ve)}let X=C.length;function pe(fe,Re,ve){let qe,Ue,$e,ze=fe.x-Re.x,ct=fe.y-Re.y,at=ve.x-fe.x,ht=ve.y-fe.y,z=ze*ze+ct*ct,Ht=ze*ht-ct*at;if(Math.abs(Ht)>Number.EPSILON){let mt=Math.sqrt(z),ut=Math.sqrt(at*at+ht*ht),Fe=Re.x-ct/mt,$=Re.y+ze/mt,J=ve.x-ht/ut,ne=ve.y+at/ut,R=((J-Fe)*ht-(ne-$)*at)/(ze*ht-ct*at);qe=Fe+ze*R-fe.x,Ue=$+ct*R-fe.y;let b=qe*qe+Ue*Ue;if(b<=2)return new De(qe,Ue);$e=Math.sqrt(b/2)}else{let mt=!1;ze>Number.EPSILON?at>Number.EPSILON&&(mt=!0):ze<-Number.EPSILON?at<-Number.EPSILON&&(mt=!0):Math.sign(ct)===Math.sign(ht)&&(mt=!0),mt?(qe=-ct,Ue=ze,$e=Math.sqrt(z)):(qe=ze,Ue=ct,$e=Math.sqrt(z/2))}return new De(qe/$e,Ue/$e)}let ee=[];for(let fe=0,Re=G.length,ve=Re-1,qe=fe+1;fe<Re;fe++,ve++,qe++)ve===Re&&(ve=0),qe===Re&&(qe=0),ee[fe]=pe(G[fe],G[ve],G[qe]);let re=[],ce,Ve=ee.concat();for(let fe=0,Re=I;fe<Re;fe++){let ve=D[fe];ce=[];for(let qe=0,Ue=ve.length,$e=Ue-1,ze=qe+1;qe<Ue;qe++,$e++,ze++)$e===Ue&&($e=0),ze===Ue&&(ze=0),ce[qe]=pe(ve[qe],ve[$e],ve[ze]);re.push(ce),Ve=Ve.concat(ce)}let Xe;if(p===0)Xe=Cs.triangulateShape(G,D);else{let fe=[],Re=[];for(let ve=0;ve<p;ve++){let qe=ve/p,Ue=f*Math.cos(qe*Math.PI/2),$e=g*Math.sin(qe*Math.PI/2)+x;for(let ze=0,ct=G.length;ze<ct;ze++){let at=ie(G[ze],ee[ze],$e);Ge(at.x,at.y,-Ue),qe===0&&fe.push(at)}for(let ze=0,ct=I;ze<ct;ze++){let at=D[ze];ce=re[ze];let ht=[];for(let z=0,Ht=at.length;z<Ht;z++){let mt=ie(at[z],ce[z],$e);Ge(mt.x,mt.y,-Ue),qe===0&&ht.push(mt)}qe===0&&Re.push(ht)}}Xe=Cs.triangulateShape(fe,Re)}let oe=Xe.length,Ce=g+x;for(let fe=0;fe<X;fe++){let Re=d?ie(C[fe],Ve[fe],Ce):C[fe];M?(y.copy(w.normals[0]).multiplyScalar(Re.x),E.copy(w.binormals[0]).multiplyScalar(Re.y),v.copy(T[0]).add(y).add(E),Ge(v.x,v.y,v.z)):Ge(Re.x,Re.y,0)}for(let fe=1;fe<=h;fe++)for(let Re=0;Re<X;Re++){let ve=d?ie(C[Re],Ve[Re],Ce):C[Re];M?(y.copy(w.normals[fe]).multiplyScalar(ve.x),E.copy(w.binormals[fe]).multiplyScalar(ve.y),v.copy(T[fe]).add(y).add(E),Ge(v.x,v.y,v.z)):Ge(ve.x,ve.y,u/h*fe)}for(let fe=p-1;fe>=0;fe--){let Re=fe/p,ve=f*Math.cos(Re*Math.PI/2),qe=g*Math.sin(Re*Math.PI/2)+x;for(let Ue=0,$e=G.length;Ue<$e;Ue++){let ze=ie(G[Ue],ee[Ue],qe);Ge(ze.x,ze.y,u+ve)}for(let Ue=0,$e=D.length;Ue<$e;Ue++){let ze=D[Ue];ce=re[Ue];for(let ct=0,at=ze.length;ct<at;ct++){let ht=ie(ze[ct],ce[ct],qe);M?Ge(ht.x,ht.y+T[h-1].y,T[h-1].x+ve):Ge(ht.x,ht.y,u+ve)}}}we(),Ne();function we(){let fe=s.length/3;if(d){let Re=0,ve=X*Re;for(let qe=0;qe<oe;qe++){let Ue=Xe[qe];ft(Ue[2]+ve,Ue[1]+ve,Ue[0]+ve)}Re=h+p*2,ve=X*Re;for(let qe=0;qe<oe;qe++){let Ue=Xe[qe];ft(Ue[0]+ve,Ue[1]+ve,Ue[2]+ve)}}else{for(let Re=0;Re<oe;Re++){let ve=Xe[Re];ft(ve[2],ve[1],ve[0])}for(let Re=0;Re<oe;Re++){let ve=Xe[Re];ft(ve[0]+X*h,ve[1]+X*h,ve[2]+X*h)}}i.addGroup(fe,s.length/3-fe,0)}function Ne(){let fe=s.length/3,Re=0;_e(G,Re),Re+=G.length;for(let ve=0,qe=D.length;ve<qe;ve++){let Ue=D[ve];_e(Ue,Re),Re+=Ue.length}i.addGroup(fe,s.length/3-fe,1)}function _e(fe,Re){let ve=fe.length;for(;--ve>=0;){let qe=ve,Ue=ve-1;Ue<0&&(Ue=fe.length-1);for(let $e=0,ze=h+p*2;$e<ze;$e++){let ct=X*$e,at=X*($e+1),ht=Re+qe+ct,z=Re+Ue+ct,Ht=Re+Ue+at,mt=Re+qe+at;Be(ht,z,Ht,mt)}}}function Ge(fe,Re,ve){l.push(fe),l.push(Re),l.push(ve)}function ft(fe,Re,ve){Ye(fe),Ye(Re),Ye(ve);let qe=s.length/3,Ue=_.generateTopUV(i,s,qe-3,qe-2,qe-1);Qe(Ue[0]),Qe(Ue[1]),Qe(Ue[2])}function Be(fe,Re,ve,qe){Ye(fe),Ye(Re),Ye(qe),Ye(Re),Ye(ve),Ye(qe);let Ue=s.length/3,$e=_.generateSideWallUV(i,s,Ue-6,Ue-3,Ue-2,Ue-1);Qe($e[0]),Qe($e[1]),Qe($e[3]),Qe($e[1]),Qe($e[2]),Qe($e[3])}function Ye(fe){s.push(l[fe*3+0]),s.push(l[fe*3+1]),s.push(l[fe*3+2])}function Qe(fe){r.push(fe.x),r.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return lx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new lh[s.type]().fromJSON(s)),new n(i,e.options)}},ax={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new De(r,o),new De(a,l),new De(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new De(o,1-l),new De(c,1-u),new De(d,1-g),new De(x,1-m)]:[new De(a,1-l),new De(h,1-u),new De(f,1-g),new De(p,1-m)]}};function lx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ko=class n extends rh{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Bi=class n extends Nt{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Xt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new O,d=new De,f=new O,g=new O,x=new O,p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=t;_++){let T=i+_*h*s,M=Math.sin(T),w=Math.cos(T);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*M,u.y=e[E].y,u.z=e[E].x*w,o.push(u.x,u.y,u.z),d.x=_/t,d.y=E/(e.length-1),a.push(d.x,d.y);let y=l[3*E+0]*M,v=l[3*E+1],P=l[3*E+0]*w;c.push(y,v,P)}}for(let _=0;_<t;_++)for(let T=0;T<e.length-1;T++){let M=T+_*e.length,w=M,E=M+e.length,y=M+e.length+1,v=M+1;r.push(w,E,v),r.push(y,v,E)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var yn=class n extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let _=m*d-o;for(let T=0;T<c;T++){let M=T*u-r;g.push(M,-_,0),x.push(0,0,1),p.push(T/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let T=_+c*m,M=_+c*(m+1),w=_+1+c*(m+1),E=_+1+c*m;f.push(T,M,E),f.push(M,w,E)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},er=class n extends Nt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new O,g=new De;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let m=r+p/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let p=x*(i+1);for(let m=0;m<i;m++){let _=m+p,T=_,M=_+i+1,w=_+i+2,E=_+1;a.push(T,M,E),a.push(M,w,E)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},zi=class n extends Nt{constructor(e=new di([new De(0,.5),new De(-.5,-.5),new De(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(r,3)),this.setAttribute("uv",new pt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;Cs.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];Cs.isClockWise(_)===!0&&(g[p]=_.reverse())}let x=Cs.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];f=f.concat(_)}for(let p=0,m=f.length;p<m;p++){let _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=x.length;p<m;p++){let _=x[p],T=_[0]+u,M=_[1]+u,w=_[2]+u;i.push(T,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return cx(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function cx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var ln=class n extends Nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,d=new O,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let _=[],T=m/i,M=o+T*a,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w),y=0;m===0&&o===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let v=0;v<=t;v++){let P=v/t,C=s+P*r;u.x=-E*Math.cos(C),u.y=w,u.z=E*Math.sin(C),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(P+y,1-T),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let T=h[m][_+1],M=h[m][_],w=h[m+1][_],E=h[m+1][_+1];(m!==0||o>0)&&f.push(T,M,E),(m!==i-1||l<Math.PI)&&f.push(M,w,E)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kn=class n extends Nt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new O,f=new O,g=new O;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,_=(s+1)*(x-1)+p-1,T=(s+1)*(x-1)+p,M=(s+1)*x+p;l.push(m,_,M),l.push(_,T,M)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Mi=class n extends Nt{constructor(e=new Qs(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new De,h=new O,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function x(){for(let T=0;T<t;T++)p(T);p(r===!1?t:0),_(),m()}function p(T){h=e.getPointAt(T/t,h);let M=o.normals[T],w=o.binormals[T];for(let E=0;E<=s;E++){let y=E/s*Math.PI*2,v=Math.sin(y),P=-Math.cos(y);l.x=P*M.x+v*w.x,l.y=P*M.y+v*w.y,l.z=P*M.z+v*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let T=1;T<=t;T++)for(let M=1;M<=s;M++){let w=(s+1)*(T-1)+(M-1),E=(s+1)*T+(M-1),y=(s+1)*T+M,v=(s+1)*(T-1)+M;g.push(w,E,v),g.push(E,y,v)}}function _(){for(let T=0;T<=t;T++)for(let M=0;M<=s;M++)c.x=T/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new lh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Qr=class extends rs{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Se(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function oo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(o0(s))s.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(o0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function vi(n){let e={};for(let t=0;t<n.length;t++){let i=oo(n[t]);for(let s in i)e[s]=i[s]}return e}function o0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function mf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Kt.workingColorSpace}var lu={clone:oo,merge:vi},ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ux,this.fragmentShader=dx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=hx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Se().setHex(s.value);break;case"v2":this.uniforms[i].value=new De().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new gn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ch=class extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gt=class extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rt=class extends Gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Zr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Zr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var pl=class extends rs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=_h,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hh=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=G0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uh=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function br(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function za(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function fx(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function a0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function px(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var wr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dh=class extends wr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ad,endingEnd:Ad}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cd:r=e,a=2*t-i;break;case Pd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cd:o=e,l=2*i-t;break;case Pd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,_=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,T=(-1-f)*p+(1.5+f)*x+.5*g,M=f*p-f*x;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+_*o[c+w]+T*o[l+w]+M*o[u+w];return r}},fh=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ph=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mh=class extends wr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-t)/(s-t),x=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],m=f*d+g*2,_=u[m],T=u[m+1],M=e*d+g*2,w=h[M],E=h[M+1],y=gx(i,t,_,w,s);r[g]=om(y,x,T,E,p)}return r}};function om(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function mx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function gx(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=om(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=mx(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ki=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),za(e.settings)&&(i.settings={inTangents:br(e.settings.inTangents,Array),outTangents:br(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xa:t=this.InterpolantFactoryMethodDiscrete;break;case Qc:t=this.InterpolantFactoryMethodLinear;break;case Vc:t=this.InterpolantFactoryMethodSmooth;break;case Rd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return wt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return Qc;case this.InterpolantFactoryMethodSmooth:return Vc;case this.InterpolantFactoryMethodBezier:return Rd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;za(this.settings)&&(l0(this.settings.inTangents,e),l0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;za(this.settings)&&(c0(this.settings.inTangents,e),c0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Dt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ey(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function l0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function c0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=Qc;var tr=class extends ki{constructor(e,t,i){super(e,t,i)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Xa;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}};ml.prototype.ValueTypeName="color";var jo=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}};jo.prototype.ValueTypeName="number";var gh=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)kt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Rr=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new gh(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends ki{constructor(e,t,i){super(e,t,i)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Xa;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}};Ar.prototype.ValueTypeName="vector";var gl=class{constructor(e="",t=-1,i=[],s=k0){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Ss(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(xx(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(ki.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=fx(l);l=a0(l,1,h),c=a0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new jo(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function yx(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return jo;case"vector":case"vector2":case"vector3":case"vector4":return Ar;case"color":return ml;case"quaternion":return Rr;case"bool":case"boolean":return tr;case"string":return nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function xx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=yx(n.type);if(n.times===void 0){let i=[],s=[];px(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),za(n.settings)&&(t.settings={inTangents:br(n.settings.inTangents,Float32Array),outTangents:br(n.settings.outTangents,Float32Array)}),t}var yh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},am=new yh,xh=class{constructor(e){this.manager=e!==void 0?e:am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qo=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zn=class extends Qo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Td=new Pt,h0=new O,u0=new O,yl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Vi,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;h0.setFromMatrixPosition(e.matrixWorld),t.position.copy(h0),u0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(u0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Td,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===zo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Td)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kc=new O,Gc=new kt,As=new O,xl=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=ss,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kc,Gc,As),As.x===1&&As.y===1&&As.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Gc,As.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(kc,Gc,As),As.x===1&&As.y===1&&As.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Gc,As.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Er=new O,d0=new De,f0=new De,tn=class extends xl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,t){return this.getViewBounds(e,d0,f0),t.subVectors(f0,d0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ka*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ud=class extends yl{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},os=class extends Qo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ud}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ml=class extends xl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fd=class extends yl{constructor(){super(new Ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vn=class extends Qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Fd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _l=class extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Fo=-90,Ho=1,ea=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Fo,Ho,e,t);s.layers=this.layers,this.add(s);let r=new tn(Fo,Ho,e,t);r.layers=this.layers,this.add(r);let o=new tn(Fo,Ho,e,t);o.layers=this.layers,this.add(o);let a=new tn(Fo,Ho,e,t);a.layers=this.layers,this.add(a);let l=new tn(Fo,Ho,e,t);l.layers=this.layers,this.add(l);let c=new tn(Fo,Ho,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ss)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Mh=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var gf="\\[\\]\\.:\\/",Mx=new RegExp("["+gf+"]","g"),yf="[^"+gf+"]",_x="[^"+gf.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",yf),Ex=/(WCOD+)?/.source.replace("WCOD",_x),bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),Sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),Tx=new RegExp("^"+vx+Ex+bx+Sx+"$"),wx=["material","materials","bones","map"],Hd=class{constructor(e,t,i){let s=i||An.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},An=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mx,"")}static parseTrackName(e){let t=Tx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};An.Composite=Hd;An.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};An.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};An.prototype.GetterByBindingType=[An.prototype._getValue_direct,An.prototype._getValue_array,An.prototype._getValue_arrayElement,An.prototype._getValue_toArray];An.prototype.SetterByBindingTypeAndVersioning=[[An.prototype._setValue_direct,An.prototype._setValue_direct_setNeedsUpdate,An.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[An.prototype._setValue_array,An.prototype._setValue_array_setNeedsUpdate,An.prototype._setValue_array_setMatrixWorldNeedsUpdate],[An.prototype._setValue_arrayElement,An.prototype._setValue_arrayElement_setNeedsUpdate,An.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[An.prototype._setValue_fromArray,An.prototype._setValue_fromArray_setNeedsUpdate,An.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lS=new Float32Array(1);var p0=new Pt,eo=class{constructor(e,t,i=0,s=1/0){this.ray=new Js(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return p0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(p0),this}intersectObject(e,t=!0,i=[]){return Od(e,this,i,t),i.sort(m0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Od(e[s],this,i,t);return i.sort(m0),i}};function m0(n,e){return n.distance-e.distance}function Od(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Od(r[o],e,t,!0)}}var Bd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function xf(n,e,t,i){let s=Rx(i);switch(t){case nf:return n*e;case Rh:return n*e/s.components*s.byteLength;case Ah:return n*e/s.components*s.byteLength;case Pr:return n*e*2/s.components*s.byteLength;case Ch:return n*e*2/s.components*s.byteLength;case sf:return n*e*3/s.components*s.byteLength;case as:return n*e*4/s.components*s.byteLength;case Ph:return n*e*4/s.components*s.byteLength;case bl:case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tl:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lh:case Nh:return Math.max(n,16)*Math.max(e,8)/4;case Ih:case Dh:return Math.max(n,8)*Math.max(e,8)/2;case Uh:case Fh:case Oh:case Bh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hh:case Rl:case zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $h:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case tu:case nu:case iu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case su:case ru:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Al:case ou:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rx(n){switch(n){case Vi:case jd:return{byteLength:1,components:1};case ia:case Qd:case bs:return{byteLength:2,components:1};case Th:case wh:return{byteLength:2,components:4};case Es:case Sh:case ji:return{byteLength:4,components:1};case ef:case tf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cm(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Cx(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ix=`#ifdef USE_ALPHAHASH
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
#endif`,Lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fx=`#ifdef USE_AOMAP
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
#endif`,Hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ox=`#ifdef USE_BATCHING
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
#endif`,Bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vx=`#ifdef USE_IRIDESCENCE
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
#endif`,Wx=`#ifdef USE_BUMPMAP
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qx=`#define PI 3.141592653589793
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
} // validated`,e1=`vec3 transformedNormal = objectNormal;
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
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r1="gl_FragColor = linearToOutputTexel( gl_FragColor );",o1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g1=`#ifdef USE_GRADIENTMAP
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
}`,y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v1=`#ifdef USE_ENVMAP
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
#endif`,E1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w1=`PhysicalMaterial material;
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
#endif`,R1=`uniform sampler2D dfgLUT;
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
}`,A1=`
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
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
#endif`,P1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,L1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B1=`#if defined( USE_POINTS_UV )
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
#endif`,z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V1=`#if defined( USE_MORPHCOLORS )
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
#endif`,W1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X1=`#ifdef USE_MORPHTARGETS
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
#endif`,q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j1=`#ifdef USE_NORMALMAP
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
#endif`,Q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pM=`float getShadowMask() {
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
}`,mM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gM=`#ifdef USE_SKINNING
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
#endif`,yM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xM=`#ifdef USE_SKINNING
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
#endif`,MM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_M=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,EM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bM=`#ifdef USE_TRANSMISSION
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
#endif`,SM=`#ifdef USE_TRANSMISSION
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
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,CM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PM=`uniform sampler2D t2D;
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
}`,IM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LM=`uniform float backgroundBlurriness;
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
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UM=`#include <common>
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
}`,FM=`#if DEPTH_PACKING == 3200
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
}`,HM=`#define DISTANCE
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
}`,OM=`#define DISTANCE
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
}`,BM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`uniform float scale;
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
}`,GM=`uniform vec3 diffuse;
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
}`,VM=`#include <common>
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
}`,WM=`uniform vec3 diffuse;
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
}`,XM=`#define LAMBERT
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
}`,qM=`#define LAMBERT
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
}`,YM=`#define MATCAP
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
}`,ZM=`#define MATCAP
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
}`,$M=`#define NORMAL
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
}`,JM=`#define NORMAL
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
}`,KM=`#define PHONG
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
}`,jM=`#define PHONG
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
}`,QM=`#define STANDARD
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
}`,o_=`uniform vec3 color;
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
}`,a_=`uniform float rotation;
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
}`,qt={alphahash_fragment:Px,alphahash_pars_fragment:Ix,alphamap_fragment:Lx,alphamap_pars_fragment:Dx,alphatest_fragment:Nx,alphatest_pars_fragment:Ux,aomap_fragment:Fx,aomap_pars_fragment:Hx,batching_pars_vertex:Ox,batching_vertex:Bx,begin_vertex:zx,beginnormal_vertex:kx,bsdfs:Gx,iridescence_fragment:Vx,bumpmap_pars_fragment:Wx,clipping_planes_fragment:Xx,clipping_planes_pars_fragment:qx,clipping_planes_pars_vertex:Yx,clipping_planes_vertex:Zx,color_fragment:$x,color_pars_fragment:Jx,color_pars_vertex:Kx,color_vertex:jx,common:Qx,defaultnormal_vertex:e1,displacementmap_pars_vertex:t1,displacementmap_vertex:n1,emissivemap_fragment:i1,emissivemap_pars_fragment:s1,colorspace_fragment:r1,colorspace_pars_fragment:o1,envmap_fragment:a1,envmap_common_pars_fragment:l1,envmap_pars_fragment:c1,envmap_pars_vertex:h1,envmap_physical_pars_fragment:v1,envmap_vertex:u1,fog_vertex:d1,fog_pars_vertex:f1,fog_fragment:p1,fog_pars_fragment:m1,gradientmap_pars_fragment:g1,lightmap_pars_fragment:y1,lights_lambert_fragment:x1,lights_lambert_pars_fragment:M1,lights_pars_begin:_1,lights_toon_fragment:E1,lights_toon_pars_fragment:b1,lights_phong_fragment:S1,lights_phong_pars_fragment:T1,lights_physical_fragment:w1,lights_physical_pars_fragment:R1,lights_fragment_begin:A1,lights_fragment_maps:C1,lights_fragment_end:P1,lightprobes_pars_fragment:I1,logdepthbuf_fragment:L1,logdepthbuf_pars_fragment:D1,logdepthbuf_pars_vertex:N1,logdepthbuf_vertex:U1,map_fragment:F1,map_pars_fragment:H1,map_particle_fragment:O1,map_particle_pars_fragment:B1,metalnessmap_fragment:z1,metalnessmap_pars_fragment:k1,morphinstance_vertex:G1,morphcolor_vertex:V1,morphnormal_vertex:W1,morphtarget_pars_vertex:X1,morphtarget_vertex:q1,normal_fragment_begin:Y1,normal_fragment_maps:Z1,normal_pars_fragment:$1,normal_pars_vertex:J1,normal_vertex:K1,normalmap_pars_fragment:j1,clearcoat_normal_fragment_begin:Q1,clearcoat_normal_fragment_maps:eM,clearcoat_pars_fragment:tM,iridescence_pars_fragment:nM,opaque_fragment:iM,packing:sM,premultiplied_alpha_fragment:rM,project_vertex:oM,dithering_fragment:aM,dithering_pars_fragment:lM,roughnessmap_fragment:cM,roughnessmap_pars_fragment:hM,shadowmap_pars_fragment:uM,shadowmap_pars_vertex:dM,shadowmap_vertex:fM,shadowmask_pars_fragment:pM,skinbase_vertex:mM,skinning_pars_vertex:gM,skinning_vertex:yM,skinnormal_vertex:xM,specularmap_fragment:MM,specularmap_pars_fragment:_M,tonemapping_fragment:vM,tonemapping_pars_fragment:EM,transmission_fragment:bM,transmission_pars_fragment:SM,uv_pars_fragment:TM,uv_pars_vertex:wM,uv_vertex:RM,worldpos_vertex:AM,background_vert:CM,background_frag:PM,backgroundCube_vert:IM,backgroundCube_frag:LM,cube_vert:DM,cube_frag:NM,depth_vert:UM,depth_frag:FM,distance_vert:HM,distance_frag:OM,equirect_vert:BM,equirect_frag:zM,linedashed_vert:kM,linedashed_frag:GM,meshbasic_vert:VM,meshbasic_frag:WM,meshlambert_vert:XM,meshlambert_frag:qM,meshmatcap_vert:YM,meshmatcap_frag:ZM,meshnormal_vert:$M,meshnormal_frag:JM,meshphong_vert:KM,meshphong_frag:jM,meshphysical_vert:QM,meshphysical_frag:e_,meshtoon_vert:t_,meshtoon_frag:n_,points_vert:i_,points_frag:s_,shadow_vert:r_,shadow_frag:o_,sprite_vert:a_,sprite_frag:l_},rt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Ns={basic:{uniforms:vi([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:vi([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:vi([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:vi([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:vi([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Se(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:vi([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:vi([rt.points,rt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:vi([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:vi([rt.common,rt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:vi([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:vi([rt.sprite,rt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:vi([rt.common,rt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:vi([rt.lights,rt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ns.physical={uniforms:vi([Ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var cu={r:0,b:0,g:0},c_=new Pt,Pm=new Ot;Pm.set(-1,0,0,0,1,0,0,0,1);function h_(n,e,t,i,s,r){let o=new Se(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let T=_.isScene===!0?_.background:null;if(T&&T.isTexture){let M=_.backgroundBlurriness>0;T=e.get(T,M)}return T}function g(_){let T=!1,M=f(_);M===null?p(o,a):M&&M.isColor&&(p(M,1),T=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,T){let M=f(T);M&&M.isCubeTexture?(c===void 0&&(c=new Me(new Jt(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:oo(Ns.backgroundCube.uniforms),vertexShader:Ns.backgroundCube.vertexShader,fragmentShader:Ns.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(c_.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pm),c.material.toneMapped=Kt.getTransfer(M.colorSpace)!==un,(h!==M||u!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Me(new yn(2,2),new _i({name:"BackgroundMaterial",uniforms:oo(Ns.background.uniforms),vertexShader:Ns.background.vertexShader,fragmentShader:Ns.background.fragmentShader,side:Cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(M.colorSpace)!==un,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,T){_.getRGB(cu,mf(n)),t.buffers.color.setClear(cu.r,cu.g,cu.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,T=1){o.set(_),a=T,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:x,dispose:m}}function u_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(D,U,W,I,G){let ie=!1,X=u(D,I,W,U);r!==X&&(r=X,c(r.object)),ie=f(D,I,W,G),ie&&g(D,I,W,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,M(D,U,W,I),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,U,W,I){let G=I.wireframe===!0,ie=i[U.id];ie===void 0&&(ie={},i[U.id]=ie);let X=D.isInstancedMesh===!0?D.id:0,pe=ie[X];pe===void 0&&(pe={},ie[X]=pe);let ee=pe[W.id];ee===void 0&&(ee={},pe[W.id]=ee);let re=ee[G];return re===void 0&&(re=d(l()),ee[G]=re),re}function d(D){let U=[],W=[],I=[];for(let G=0;G<t;G++)U[G]=0,W[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,U,W,I){let G=r.attributes,ie=U.attributes,X=0,pe=W.getAttributes();for(let ee in pe)if(pe[ee].location>=0){let ce=G[ee],Ve=ie[ee];if(Ve===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(Ve=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(Ve=D.instanceColor)),ce===void 0||ce.attribute!==Ve||Ve&&ce.data!==Ve.data)return!0;X++}return r.attributesNum!==X||r.index!==I}function g(D,U,W,I){let G={},ie=U.attributes,X=0,pe=W.getAttributes();for(let ee in pe)if(pe[ee].location>=0){let ce=ie[ee];ce===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(ce=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(ce=D.instanceColor));let Ve={};Ve.attribute=ce,ce&&ce.data&&(Ve.data=ce.data),G[ee]=Ve,X++}r.attributes=G,r.attributesNum=X,r.index=I}function x(){let D=r.newAttributes;for(let U=0,W=D.length;U<W;U++)D[U]=0}function p(D){m(D,0)}function m(D,U){let W=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;W[D]=1,I[D]===0&&(n.enableVertexAttribArray(D),I[D]=1),G[D]!==U&&(n.vertexAttribDivisor(D,U),G[D]=U)}function _(){let D=r.newAttributes,U=r.enabledAttributes;for(let W=0,I=U.length;W<I;W++)U[W]!==D[W]&&(n.disableVertexAttribArray(W),U[W]=0)}function T(D,U,W,I,G,ie,X){X===!0?n.vertexAttribIPointer(D,U,W,G,ie):n.vertexAttribPointer(D,U,W,I,G,ie)}function M(D,U,W,I){x();let G=I.attributes,ie=W.getAttributes(),X=U.defaultAttributeValues;for(let pe in ie){let ee=ie[pe];if(ee.location>=0){let re=G[pe];if(re===void 0&&(pe==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),pe==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),re!==void 0){let ce=re.normalized,Ve=re.itemSize,Xe=e.get(re);if(Xe===void 0)continue;let oe=Xe.buffer,Ce=Xe.type,we=Xe.bytesPerElement,Ne=Ce===n.INT||Ce===n.UNSIGNED_INT||re.gpuType===Sh;if(re.isInterleavedBufferAttribute){let _e=re.data,Ge=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,ft=re.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Be=0;Be<ee.locationSize;Be++)m(ee.location+Be,_e.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Be=0;Be<ee.locationSize;Be++)p(ee.location+Be);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Be=0;Be<ee.locationSize;Be++)T(ee.location+Be,Ve/ee.locationSize,Ce,ce,Ge*we,(ft+Ve/ee.locationSize*Be)*we,Ne)}else{if(re.isInstancedBufferAttribute){for(let _e=0;_e<ee.locationSize;_e++)m(ee.location+_e,re.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let _e=0;_e<ee.locationSize;_e++)p(ee.location+_e);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let _e=0;_e<ee.locationSize;_e++)T(ee.location+_e,Ve/ee.locationSize,Ce,ce,Ve*we,Ve/ee.locationSize*_e*we,Ne)}}else if(X!==void 0){let ce=X[pe];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(ee.location,ce);break;case 3:n.vertexAttrib3fv(ee.location,ce);break;case 4:n.vertexAttrib4fv(ee.location,ce);break;default:n.vertexAttrib1fv(ee.location,ce)}}}}_()}function w(){P();for(let D in i){let U=i[D];for(let W in U){let I=U[W];for(let G in I){let ie=I[G];for(let X in ie)h(ie[X].object),delete ie[X];delete I[G]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let W in U){let I=U[W];for(let G in I){let ie=I[G];for(let X in ie)h(ie[X].object),delete ie[X];delete I[G]}}delete i[D.id]}function y(D){for(let U in i){let W=i[U];for(let I in W){let G=W[I];if(G[D.id]===void 0)continue;let ie=G[D.id];for(let X in ie)h(ie[X].object),delete ie[X];delete G[D.id]}}}function v(D){for(let U in i){let W=i[U],I=D.isInstancedMesh===!0?D.id:0,G=W[I];if(G!==void 0){for(let ie in G){let X=G[ie];for(let pe in X)h(X[pe].object),delete X[pe];delete G[ie]}delete W[I],Object.keys(W).length===0&&delete i[U]}}}function P(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function d_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function f_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==as&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let v=y===bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Vi&&y!==ji&&!v&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:M,maxSamples:w,samples:E}}function p_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Zi,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,T=_*4,M=m.clippingState||null;l.value=M,M=h(g,d,T,f);for(let w=0;w!==T;++w)M[w]=t[w];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,M=f;T!==x;++T,M+=4)o.copy(u[T]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Ll=class extends $i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new nl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jt(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:oo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qn,blending:no});r.uniforms.tEquirect.value=t;let o=new Me(s,r),a=t.minFilter;return t.minFilter===ir&&(t.minFilter=ci),new ea(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},lm=256,m_=3,g_=20,Im=256,Lm=16,y_=3,x_=new O,M_=new Se,aa=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ea(1,10,null),this._boxMesh=new Me(new Jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=x_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(M_));let p=new ea(i,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lm,uf(e))}_fromTexture(e,t){e.mapping===so||e.mapping===na?this._setSize(e.image.length===0?lm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=cm(e,!1,!1),i=Math.log2(e)-m_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===so||e.mapping===na?(this._cubemapMaterial===null&&(this._cubemapMaterial=um()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=__(),this._integrationMaterial=v_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-y_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Im*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function cm(n,e,t){return new Ll(n,{minFilter:ir,generateMipmaps:e,type:bs,colorSpace:qa,depthBuffer:t})}function Dl(n,e,t){return new _i({name:n,uniforms:e,vertexShader:qt.cube_vert,fragmentShader:t,side:Qn,blending:no,depthTest:!1,depthWrite:!1})}function __(){return Dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Im}u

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
	`)}function v_(){return Dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lm}},`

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
	`)}function E_(){return Dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function hm(){return Dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function um(){return Dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function b_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===vh||f===Eh)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new Ll(g.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===vh||f===Eh,x=f===so||f===na;if(g||x){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new aa(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return g&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new aa(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===vh?d.mapping=so:f===Eh&&(d.mapping=na),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function S_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Zr("WebGLRenderer: "+i+" extension not supported."),s}}}function T_(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=x!==null?x.array.length:p.array.length/3-1,T=p.count>=65535?ja:$r,M=new T(Math.ceil(_/3)*6,1),w=M.array;if(x!==null){let y=x.array;m=x.version;for(let v=0,P=0;v<_;v+=3){let C=y[v+0],D=y[v+1],U=y[v+2];w[P++]=C,w[P++]=D,w[P++]=D,w[P++]=U,w[P++]=U,w[P++]=C}}else{m=p.version;for(let y=0,v=0;y<_;y+=3){let P=y+0,C=y+1,D=y+2;w[v++]=P,w[v++]=C,w[v++]=C,w[v++]=D,w[v++]=D,w[v++]=P}}M.version=m;let E=r.get(g);E&&e.remove(E),r.set(g,M)}function d(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function w_(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*o,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function R_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Dt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function A_(n,e,t){let i=new WeakMap,s=new gn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let P=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let M=a.attributes.position.count*T,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*w*4*u),y=new Ja(E,M,w,u);y.type=ji,y.needsUpdate=!0;let v=T*4;for(let C=0;C<u;C++){let D=p[C],U=m[C],W=_[C],I=M*w*4*C;for(let G=0;G<D.count;G++){let ie=G*v;f===!0&&(s.fromBufferAttribute(D,G),E[I+ie+0]=s.x,E[I+ie+1]=s.y,E[I+ie+2]=s.z,E[I+ie+3]=0),g===!0&&(s.fromBufferAttribute(U,G),E[I+ie+4]=s.x,E[I+ie+5]=s.y,E[I+ie+6]=s.z,E[I+ie+7]=0),x===!0&&(s.fromBufferAttribute(W,G),E[I+ie+8]=s.x,E[I+ie+9]=s.y,E[I+ie+10]=s.z,E[I+ie+11]=W.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new De(M,w)},i.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function C_(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var P_={[Xd]:"LINEAR_TONE_MAPPING",[qd]:"REINHARD_TONE_MAPPING",[Yd]:"CINEON_TONE_MAPPING",[Zd]:"ACES_FILMIC_TONE_MAPPING",[Jd]:"AGX_TONE_MAPPING",[vl]:"NEUTRAL_TONE_MAPPING",[$d]:"CUSTOM_TONE_MAPPING"};function I_(n,e,t,i,s,r){let o=new $i(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Nt;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let u=new ch({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Me(h,u),f=new Ml(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,_=null,T=[],M=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let y=0;y<T.length;y++){let v=T[y];v.setSize&&v.setSize(w,E)}},this.setEffects=function(w){T=w,M=T.length>0&&T[0].isRenderPass===!0;let E=o.width,y=o.height;T.length>0&&a===null&&(a=new $i(E,y,{type:bs,depthBuffer:!1,stencilBuffer:!1}),l=new $i(E,y,{type:bs,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&T.some(P=>P.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new Ks(E,y),r===!0&&(c.format=sr,c.type=ro)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let P=0;P<T.length;P++){let C=T[P];C.setSize&&C.setSize(E,y),v&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,E){if(p||w.toneMapping===Ls&&T.length===0)return!1;if(_=E,E!==null){let y=E.width,v=E.height;(o.width!==y||o.height!==v)&&this.setSize(y,v)}return M===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=Ls,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=m,p=!0;let y=o,v=a;for(let P=0;P<T.length;P++){let C=T[P];C.enabled!==!1&&(C.render(w,v,y,E),C.needsSwap!==!1&&(y=v,v=v===a?l:a))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,u.defines={},Kt.getTransfer(g)===un&&(u.defines.SRGB_TRANSFER="");let P=P_[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(_),w.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Dm=new hi,Nm=new Ks(1,1),Um=new il(1),Fm=new Ja,Hm=new nh,Om=new nl,dm=[],fm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);function la(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=dm[s];if(r===void 0&&(r=new Float32Array(s),dm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function ei(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ti(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function du(n,e){let t=fm[e];t===void 0&&(t=new Int32Array(e),fm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function L_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;n.uniform2fv(this.addr,e),ti(t,e)}}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ei(t,e))return;n.uniform3fv(this.addr,e),ti(t,e)}}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;n.uniform4fv(this.addr,e),ti(t,e)}}function F_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ei(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,i))return;gm.set(i),n.uniformMatrix2fv(this.addr,!1,gm),ti(t,i)}}function H_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ei(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,i))return;mm.set(i),n.uniformMatrix3fv(this.addr,!1,mm),ti(t,i)}}function O_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ei(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,i))return;pm.set(i),n.uniformMatrix4fv(this.addr,!1,pm),ti(t,i)}}function B_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;n.uniform2iv(this.addr,e),ti(t,e)}}function k_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ei(t,e))return;n.uniform3iv(this.addr,e),ti(t,e)}}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;n.uniform4iv(this.addr,e),ti(t,e)}}function V_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function W_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;n.uniform2uiv(this.addr,e),ti(t,e)}}function X_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ei(t,e))return;n.uniform3uiv(this.addr,e),ti(t,e)}}function q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;n.uniform4uiv(this.addr,e),ti(t,e)}}function fu(n){return n.version===0&&(n.compareFunction=af,n.needsUpdate=!0),n}function Y_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=fu(Nm):r=Dm,t.setTexture2D(e||r,s)}function Z_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Hm,s)}function $_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=fu(Um):r=Om,t.setTextureCube(e||r,s)}function J_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Fm,s)}function K_(n){switch(n){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return U_;case 35674:return F_;case 35675:return H_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return z_;case 35668:case 35672:return k_;case 35669:case 35673:return G_;case 5125:return V_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return J_}}function j_(n,e){n.uniform1fv(this.addr,e)}function Q_(n,e){let t=la(e,this.size,2);n.uniform2fv(this.addr,t)}function ev(n,e){let t=la(e,this.size,3);n.uniform3fv(this.addr,t)}function tv(n,e){let t=la(e,this.size,4);n.uniform4fv(this.addr,t)}function nv(n,e){let t=la(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function iv(n,e){let t=la(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sv(n,e){let t=la(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rv(n,e){n.uniform1iv(this.addr,e)}function ov(n,e){n.uniform2iv(this.addr,e)}function av(n,e){n.uniform3iv(this.addr,e)}function lv(n,e){n.uniform4iv(this.addr,e)}function cv(n,e){n.uniform1uiv(this.addr,e)}function hv(n,e){n.uniform2uiv(this.addr,e)}function uv(n,e){n.uniform3uiv(this.addr,e)}function dv(n,e){n.uniform4uiv(this.addr,e)}function fv(n,e,t){let i=this.cache,s=e.length,r=du(t,s);ei(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=fu(Nm):o=Dm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function pv(n,e,t){let i=this.cache,s=e.length,r=du(t,s);ei(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hm,r[o])}function mv(n,e,t){let i=this.cache,s=e.length,r=du(t,s);ei(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=fu(Um):o=Om;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function gv(n,e,t){let i=this.cache,s=e.length,r=du(t,s);ei(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fm,r[o])}function yv(n){switch(n){case 5126:return j_;case 35664:return Q_;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return ov;case 35668:case 35672:return av;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}var vf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=K_(t.type)}},Ef=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yv(t.type)}},bf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Mf=/(\w+)(\])?(\[|\.)?/g;function ym(n,e){n.seq.push(e),n.map[e.id]=e}function xv(n,e,t){let i=n.name,s=i.length;for(Mf.lastIndex=0;;){let r=Mf.exec(i),o=Mf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ym(t,c===void 0?new vf(a,n,e):new Ef(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new bf(a),ym(t,u)),t=u}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);xv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function xm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Mv=37297,_v=0;function vv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Mm=new Ot;function Ev(n){Kt._getMatrix(Mm,Kt.workingColorSpace,n);let e=`mat3( ${Mm.elements.map(t=>t.toFixed(4))} )`;switch(Kt.getTransfer(n)){case Ya:return[e,"LinearTransferOETF"];case un:return[e,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _m(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+vv(n.getShaderSource(e),a)}else return r}function bv(n,e){let t=Ev(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sv={[Xd]:"Linear",[qd]:"Reinhard",[Yd]:"Cineon",[Zd]:"ACESFilmic",[Jd]:"AgX",[vl]:"Neutral",[$d]:"Custom"};function Tv(n,e){let t=Sv[e];return t===void 0?(wt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hu=new O;function wv(){Kt.getLuminanceCoefficients(hu);let n=hu.x.toFixed(4),e=hu.y.toFixed(4),t=hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function Av(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Il(n){return n!==""}function vm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Em(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sf(n){return n.replace(Pv,Iv)}function Iv(n,e){let t=qt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sf(t)}var Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bm(n){return n.replace(Lv,Dv)}function Dv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Nv={[to]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function Uv(n){return Nv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fv={[na]:"ENVMAP_MODE_REFRACTION"};function Hv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Fv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ov={[_h]:"ENVMAP_BLENDING_MULTIPLY",[H0]:"ENVMAP_BLENDING_MIX",[O0]:"ENVMAP_BLENDING_ADD"};function Bv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ov[n.combine]||"ENVMAP_BLENDING_NONE"}function zv(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Uv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Hv(t),u=Bv(t),d=Rv(t),f=Av(r),g=s.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Il).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Il).join(`
`),p.length>0&&(p+=`
`)):(x=[Sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),p=[Sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ls?"#define TONE_MAPPING":"",t.toneMapping!==Ls?qt.tonemapping_pars_fragment:"",t.toneMapping!==Ls?Tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,bv("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Il).join(`
`)),o=Sf(o),o=vm(o,t),o=Em(o,t),a=Sf(a),a=vm(a,t),a=Em(a,t),o=bm(o),a=bm(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+x+o,T=m+p+a,M=xm(s,s.VERTEX_SHADER,_),w=xm(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(w)||"",I=D.trim(),G=U.trim(),ie=W.trim(),X=!0,pe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,w);else{let ee=_m(s,M,"vertex"),re=_m(s,w,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+ee+`
`+re)}else I!==""?wt("WebGLProgram: Program Info Log:",I):(G===""||ie==="")&&(pe=!1);pe&&(C.diagnostics={runnable:X,programLog:I,vertexShader:{log:G,prefix:x},fragmentShader:{log:ie,prefix:p}})}s.deleteShader(M),s.deleteShader(w),y=new oa(s,g),v=Cv(s,g)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,Mv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_v++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var kv=0,Tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wf(e),t.set(e,i)),i}},wf=class{constructor(e){this.id=kv++,this.code=e,this.usedTimes=0}};function Gv(n){return n===Pr||n===Rl||n===Al}function Vv(n,e,t,i,s,r){let o=new Wo,a=new Tf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,v,P,C,D,U){let W=C.fog,I=D.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,ie=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||G,ie),pe=d[y.type],ee=i.precision;y.precision!==null&&(ee=i.getMaxPrecision(y.precision),ee!==y.precision&&wt("WebGLProgram.getParameters:",y.precision,"not supported, using",ee,"instead."));let re=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ce=re!==void 0?re.length:0,Ve=0;I.morphAttributes.position!==void 0&&(Ve=1),I.morphAttributes.normal!==void 0&&(Ve=2),I.morphAttributes.color!==void 0&&(Ve=3);let Xe,oe,Ce,we;if(pe){let me=Ns[pe];Xe=me.vertexShader,oe=me.fragmentShader}else{Xe=y.vertexShader,oe=y.fragmentShader;let me=a.getVertexShaderStage(y),We=a.getFragmentShaderStage(y);a.update(y,me,We),Ce=me.id,we=We.id}let Ne=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Ge=D.isInstancedMesh===!0,ft=D.isBatchedMesh===!0,Be=!!y.map,Ye=!!y.matcap,Qe=!!X,fe=Qe&&X.isPMREMTexture===!0,Re=!!y.aoMap,ve=!!y.lightMap,qe=!!y.bumpMap&&y.wireframe===!1,Ue=!!y.normalMap,$e=!!y.displacementMap,ze=!!y.emissiveMap,ct=!!y.metalnessMap,at=!!y.roughnessMap,ht=y.anisotropy>0,z=y.clearcoat>0,Ht=y.diffuseRoughness>0,mt=y.dispersion>0,ut=y.retroreflectivity>0,Fe=y.iridescence>0,$=y.sheen>0,J=y.transmission>0,ne=ht&&!!y.anisotropyMap,R=z&&!!y.clearcoatMap,b=z&&!!y.clearcoatNormalMap,B=z&&!!y.clearcoatRoughnessMap,he=Ht&&!!y.diffuseRoughnessMap,se=Fe&&!!y.iridescenceMap,ae=Fe&&!!y.iridescenceThicknessMap,ue=$&&!!y.sheenColorMap,K=$&&!!y.sheenRoughnessMap,N=!!y.specularMap,Q=!!y.specularColorMap,L=!!y.specularIntensityMap,H=J&&!!y.transmissionMap,V=J&&!!y.thicknessMap,le=!!y.gradientMap,ye=!!y.alphaMap,de=y.alphaTest>0,Oe=!!y.alphaHash,Ze=!!y.extensions,Ae=Ls;y.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(Ae=n.toneMapping);let Je=fe?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,nt={shaderID:pe,shaderType:y.type,shaderName:y.name,vertexShader:Xe,fragmentShader:oe,defines:y.defines,customVertexShaderID:Ce,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:ee,batching:ft,batchingColor:ft&&D._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&D.instanceColor!==null,instancingMorph:Ge&&D.morphTexture!==null,outputColorSpace:Ne===null?n.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Be,matcap:Ye,envMap:Qe,envMapMode:Qe&&X.mapping,envMapPMREM:fe,envMapMaxLod:fe?Je.length-1:null,envMapSize:fe?Je[0].width:null,aoMap:Re,lightMap:ve,bumpMap:qe,normalMap:Ue,displacementMap:$e,emissiveMap:ze,normalMapObjectSpace:Ue&&y.normalMapType===V0,normalMapTangentSpace:Ue&&y.normalMapType===Cl,packedNormalMap:Ue&&y.normalMapType===Cl&&Gv(y.normalMap.format),metalnessMap:ct,roughnessMap:at,anisotropy:ht,anisotropyMap:ne,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:Ht,diffuseRoughnessMap:he,dispersion:mt,retroreflection:ut,iridescence:Fe,iridescenceMap:se,iridescenceThicknessMap:ae,sheen:$,sheenColorMap:ue,sheenRoughnessMap:K,specularMap:N,specularColorMap:Q,specularIntensityMap:L,transmission:J,transmissionMap:H,thicknessMap:V,gradientMap:le,opaque:y.transparent===!1&&y.blending===Gi&&y.alphaToCoverage===!1,alphaMap:ye,alphaTest:de,alphaHash:Oe,combine:y.combine,mapUv:Be&&f(y.map.channel),aoMapUv:Re&&f(y.aoMap.channel),lightMapUv:ve&&f(y.lightMap.channel),bumpMapUv:qe&&f(y.bumpMap.channel),normalMapUv:Ue&&f(y.normalMap.channel),displacementMapUv:$e&&f(y.displacementMap.channel),emissiveMapUv:ze&&f(y.emissiveMap.channel),metalnessMapUv:ct&&f(y.metalnessMap.channel),roughnessMapUv:at&&f(y.roughnessMap.channel),anisotropyMapUv:ne&&f(y.anisotropyMap.channel),clearcoatMapUv:R&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(y.sheenRoughnessMap.channel),specularMapUv:N&&f(y.specularMap.channel),specularColorMapUv:Q&&f(y.specularColorMap.channel),specularIntensityMapUv:L&&f(y.specularIntensityMap.channel),transmissionMapUv:H&&f(y.transmissionMap.channel),thicknessMapUv:V&&f(y.thicknessMap.channel),alphaMapUv:ye&&f(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ue||ht),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Be||ye),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&Ue===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ve,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:U.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Be&&y.map.isVideoTexture===!0&&Kt.getTransfer(y.map.colorSpace)===un,decodeVideoTextureEmissive:ze&&y.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(y.emissiveMap.colorSpace)===un,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===Qn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ze&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&y.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function x(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)v.push(P),v.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(p(v,y),m(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function p(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapPMREM),y.push(v.envMapMaxLod),y.push(v.envMapSize),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.diffuseRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.numLightProbeGrids),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function m(y,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let v=d[y.type],P;if(v){let C=Ns[v];P=lu.clone(C.uniforms)}else P=y.uniforms;return P}function T(y,v){let P=h.get(v);return P!==void 0?++P.usedTimes:(P=new zv(n,v,y,s),c.push(P),h.set(v,P)),P}function M(y){if(--y.usedTimes===0){let v=c.indexOf(y);c[v]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function Wv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Xv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Tm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,x,p,m){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},n[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=p,_.group=m),e++,_}function l(d,f,g,x,p,m,_){_.reversedDepth===!0&&(p=-p);let T=a(d,f,g,x,p,m);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(d,f,g,x,p,m){let _=a(d,f,g,x,p,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||Xv),i.length>1&&i.sort(f||Tm),s.length>1&&s.sort(f||Tm)}function u(){for(let d=e,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function qv(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new wm,n.set(i,[o])):s>=r.length?(o=new wm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Yv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Se};break;case"SpotLight":t={position:new O,direction:new O,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function Zv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $v=0;function Jv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Kv(n){let e=new Yv,t=Zv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new Pt,o=new Pt;function a(c){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,_=0,T=0,M=0,w=0,E=0,y=0,v=0,P=0,C=0;c.sort(Jv);for(let U=0,W=c.length;U<W;U++){let I=c[U],G=I.color,ie=I.intensity,X=I.distance,pe=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Pr?pe=I.shadow.map.texture:pe=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=G.r*ie,u+=G.g*ie,d+=G.b*ie;else if(I.isLightProbe){for(let ee=0;ee<9;ee++)i.probe[ee].addScaledVector(I.sh.coefficients[ee],ie);C++}else if(I.isSunLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let re=I.shadow,ce=t.get(I);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[g]=ce,i.sunShadowMap[g]=pe;let Ve=re.getViewportCount();for(let Xe=0;Xe<Ve;Xe++)i.sunShadowMatrix[x+Xe]=re.getMatrix(Xe),i.sunShadowCascade[x+Xe]=re._cascadeData[Xe];x+=Ve,g++}i.sun[f]=ee,f++}else if(I.isDirectionalLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let re=I.shadow,ce=t.get(I);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,i.directionalShadow[p]=ce,i.directionalShadowMap[p]=pe,i.directionalShadowMatrix[p]=I.shadow.matrix,w++}i.directional[p]=ee,p++}else if(I.isSpotLight){let ee=e.get(I);ee.position.setFromMatrixPosition(I.matrixWorld),ee.color.copy(G).multiplyScalar(ie),ee.distance=X,ee.coneCos=Math.cos(I.angle),ee.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ee.decay=I.decay,i.spot[_]=ee;let re=I.shadow;if(I.map&&(i.spotLightMap[v]=I.map,v++,re.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[_]=re.matrix,I.castShadow){let ce=t.get(I);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,i.spotShadow[_]=ce,i.spotShadowMap[_]=pe,y++}_++}else if(I.isRectAreaLight){let ee=e.get(I);ee.color.copy(G).multiplyScalar(ie),ee.halfWidth.set(I.width*.5,0,0),ee.halfHeight.set(0,I.height*.5,0),i.rectArea[T]=ee,T++}else if(I.isPointLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),ee.distance=I.distance,ee.decay=I.decay,I.castShadow){let re=I.shadow,ce=t.get(I);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,ce.shadowCameraNear=re.camera.near,ce.shadowCameraFar=re.camera.far,i.pointShadow[m]=ce,i.pointShadowMap[m]=pe,i.pointShadowMatrix[m]=I.shadow.matrix,E++}i.point[m]=ee,m++}else if(I.isHemisphereLight){let ee=e.get(I);ee.skyColor.copy(I.color).multiplyScalar(ie),ee.groundColor.copy(I.groundColor).multiplyScalar(ie),i.hemi[M]=ee,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==T||D.hemiLength!==M||D.numSunShadows!==g||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==y||D.numSpotMaps!==v||D.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=p,i.spot.length=_,i.rectArea.length=T,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+v-P,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,D.sunLength=f,D.directionalLength=p,D.pointLength=m,D.spotLength=_,D.rectAreaLength=T,D.hemiLength=M,D.numSunShadows=g,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=y,D.numSpotMaps=v,D.numLightProbes=C,i.version=$v++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let M=c[_];if(M.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(M.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Rm(n){let e=new Kv(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jv(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Rm(n),e.set(s,[a])):r>=o.length?(a=new Rm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eE=`uniform sampler2D shadow_pass;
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
}`,tE=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],nE=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Am=new Pt,Pl=new O,_f=new O;function iE(n,e,t){let i=new Tr,s=new De,r=new De,o=new gn,a=new hh,l=new uh,c={},h=t.maxTextureSize,u={[Cr]:Qn,[Qn]:Cr,[sn]:sn},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Qv,fragmentShader:eE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Me(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let m=this.type;this.render=function(E,y,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===x0&&(wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(no),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let W=m!==this.type;W&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=E.length;I<G;I++){let ie=E[I],X=ie.shadow;if(X===void 0){wt("WebGLShadowMap:",ie,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let pe=X.getFrameExtents();s.multiply(pe),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pe.x),s.x=r.x*pe.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pe.y),s.y=r.y*pe.y,X.mapSize.y=r.y));let ee=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=ee,X.map===null||W===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ta){if(ie.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new $i(s.x,s.y,{format:Pr,type:bs,minFilter:ci,magFilter:ci,generateMipmaps:!1}),X.map.texture.name=ie.name+".shadowMap",X.map.depthTexture=new Ks(s.x,s.y,ji),X.map.depthTexture.name=ie.name+".shadowMapDepth",X.map.depthTexture.format=$s,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=oi,X.map.depthTexture.magFilter=oi}else ie.isPointLight?(X.map=new Ll(s.x),X.map.depthTexture=new il(s.x,Es)):(X.map=new $i(s.x,s.y),X.map.depthTexture=new Ks(s.x,s.y,Es)),X.map.depthTexture.name=ie.name+".shadowMap",X.map.depthTexture.format=$s,this.type===to?(X.map.depthTexture.compareFunction=ee?of:rf,X.map.depthTexture.minFilter=ci,X.map.depthTexture.magFilter=ci):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=oi,X.map.depthTexture.magFilter=oi);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let re=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();ie.isPointLight!==!0&&X.updateMatrices(ie,v);let ce=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:v.layers;for(let Ve=0;Ve<re;Ve++){let Xe=X.getCamera(Ve);if(ie.isPointLight){let oe=X.camera,Ce=X.matrix,we=ie.distance||oe.far;we!==oe.far&&(oe.far=we,oe.updateProjectionMatrix()),Pl.setFromMatrixPosition(ie.matrixWorld),oe.position.copy(Pl),_f.copy(oe.position),_f.add(tE[Ve]),oe.up.copy(nE[Ve]),oe.lookAt(_f),oe.updateMatrixWorld(),Ce.makeTranslation(-Pl.x,-Pl.y,-Pl.z),Am.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Am,oe.coordinateSystem,oe.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ve),n.clear();else{Ve===0&&(n.setRenderTarget(X.map),n.clear());let oe=X.getViewport(Ve);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),U.viewport(o)}i=X.getFrustum(Ve),M(y,v,Xe,ie,ce,this.type)}X.isPointLightShadow!==!0&&this.type===ta&&_(X,v),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(P,C,D)};function _(E,y){let v=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new $i(s.x,s.y,{format:Pr,type:bs}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(y,null,v,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(y,null,v,f,x,null)}function T(E,y,v,P){let C=null,D=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)C=D;else if(C=v.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=C.uuid,W=y.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let G=I[W];G===void 0&&(G=C.clone(),I[W]=G,y.addEventListener("dispose",w)),C=G}if(C.visible=y.visible,C.wireframe=y.wireframe,P===ta?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:u[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=v}return C}function M(E,y,v,P,C,D){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===ta)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let I=e.update(E),G=E.material;if(Array.isArray(G)){let ie=I.groups;for(let X=0,pe=ie.length;X<pe;X++){let ee=ie[X],re=G[ee.materialIndex];if(re&&re.visible){let ce=T(E,re,P,D);E.onBeforeShadow(n,E,y,v,I,ce,ee),n.renderBufferDirect(v,null,I,ce,E,ee),E.onAfterShadow(n,E,y,v,I,ce,ee)}}}else if(G.visible){let ie=T(E,G,P,D);E.onBeforeShadow(n,E,y,v,I,ie,null),n.renderBufferDirect(v,null,I,ie,E,null),E.onAfterShadow(n,E,y,v,I,ie,null)}}let W=E.children;for(let I=0,G=W.length;I<G;I++)M(W[I],y,v,P,C,D)}function w(E){E.target.removeEventListener("dispose",w);for(let v in c){let P=c[v],C=E.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function sE(n,e){function t(){let L=!1,H=new gn,V=null,le=new gn(0,0,0,0);return{setMask:function(ye){V!==ye&&!L&&(n.colorMask(ye,ye,ye,ye),V=ye)},setLocked:function(ye){L=ye},setClear:function(ye,de,Oe,Ze,Ae){Ae===!0&&(ye*=Ze,de*=Ze,Oe*=Ze),H.set(ye,de,Oe,Ze),le.equals(H)===!1&&(n.clearColor(ye,de,Oe,Ze),le.copy(H))},reset:function(){L=!1,V=null,le.set(-1,0,0,0)}}}function i(){let L=!1,H=!1,V=null,le=null,ye=null;return{setReversed:function(de){if(H!==de){let Oe=e.get("EXT_clip_control");de?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),H=de;let Ze=ye;ye=null,this.setClear(Ze)}},getReversed:function(){return H},setTest:function(de){de?_e(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(de){V!==de&&!L&&(n.depthMask(de),V=de)},setFunc:function(de){if(H&&(de=Q0[de]),le!==de){switch(de){case Xc:n.depthFunc(n.NEVER);break;case qc:n.depthFunc(n.ALWAYS);break;case Yc:n.depthFunc(n.LESS);break;case Bo:n.depthFunc(n.LEQUAL);break;case Zc:n.depthFunc(n.EQUAL);break;case $c:n.depthFunc(n.GEQUAL);break;case Jc:n.depthFunc(n.GREATER);break;case Kc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=de}},setLocked:function(de){L=de},setClear:function(de){ye!==de&&(ye=de,H&&(de=1-de),n.clearDepth(de))},reset:function(){L=!1,V=null,le=null,ye=null,H=!1}}}function s(){let L=!1,H=null,V=null,le=null,ye=null,de=null,Oe=null,Ze=null,Ae=null;return{setTest:function(Je){L||(Je?_e(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(Je){H!==Je&&!L&&(n.stencilMask(Je),H=Je)},setFunc:function(Je,nt,me){(V!==Je||le!==nt||ye!==me)&&(n.stencilFunc(Je,nt,me),V=Je,le=nt,ye=me)},setOp:function(Je,nt,me){(de!==Je||Oe!==nt||Ze!==me)&&(n.stencilOp(Je,nt,me),de=Je,Oe=nt,Ze=me)},setLocked:function(Je){L=Je},setClear:function(Je){Ae!==Je&&(n.clearStencil(Je),Ae=Je)},reset:function(){L=!1,H=null,V=null,le=null,ye=null,de=null,Oe=null,Ze=null,Ae=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,p=!1,m=null,_=null,T=null,M=null,w=null,E=null,y=null,v=new Se(0,0,0),P=0,C=!1,D=null,U=null,W=null,I=null,G=null,ie=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,pe=0,ee=n.getParameter(n.VERSION);ee.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(ee)[1]),X=pe>=1):ee.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),X=pe>=2);let re=null,ce={},Ve=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),oe=new gn().fromArray(Ve),Ce=new gn().fromArray(Xe);function we(L,H,V,le){let ye=new Uint8Array(4),de=n.createTexture();n.bindTexture(L,de),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<V;Oe++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(H,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(H+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return de}let Ne={};Ne[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Ne[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ne[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(n.DEPTH_TEST),o.setFunc(Bo),qe(!1),Ue(zd),_e(n.CULL_FACE),Re(no);function _e(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Ge(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function ft(L,H){return d[L]!==H?(n.bindFramebuffer(L,H),d[L]=H,L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=H),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=H),!0):!1}function Be(L,H){let V=g,le=!1;if(L){V=f.get(H),V===void 0&&(V=[],f.set(H,V));let ye=L.textures;if(V.length!==ye.length||V[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Oe=ye.length;de<Oe;de++)V[de]=n.COLOR_ATTACHMENT0+de;V.length=ye.length,le=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,le=!0);le&&n.drawBuffers(V)}function Ye(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let Qe={[io]:n.FUNC_ADD,[_0]:n.FUNC_SUBTRACT,[v0]:n.FUNC_REVERSE_SUBTRACT};Qe[E0]=n.MIN,Qe[b0]=n.MAX;let fe={[S0]:n.ZERO,[T0]:n.ONE,[w0]:n.SRC_COLOR,[Vd]:n.SRC_ALPHA,[L0]:n.SRC_ALPHA_SATURATE,[P0]:n.DST_COLOR,[A0]:n.DST_ALPHA,[R0]:n.ONE_MINUS_SRC_COLOR,[Wd]:n.ONE_MINUS_SRC_ALPHA,[I0]:n.ONE_MINUS_DST_COLOR,[C0]:n.ONE_MINUS_DST_ALPHA,[D0]:n.CONSTANT_COLOR,[N0]:n.ONE_MINUS_CONSTANT_COLOR,[U0]:n.CONSTANT_ALPHA,[F0]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(L,H,V,le,ye,de,Oe,Ze,Ae,Je){if(L===no){p===!0&&(Ge(n.BLEND),p=!1);return}if(p===!1&&(_e(n.BLEND),p=!0),L!==M0){if(L!==m||Je!==C){if((_!==io||w!==io)&&(n.blendEquation(n.FUNC_ADD),_=io,w=io),Je)switch(L){case Gi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cn:n.blendFunc(n.ONE,n.ONE);break;case kd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Dt("WebGLState: Invalid blending: ",L);break}else switch(L){case Gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kd:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gd:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",L);break}T=null,M=null,E=null,y=null,v.set(0,0,0),P=0,m=L,C=Je}return}ye=ye||H,de=de||V,Oe=Oe||le,(H!==_||ye!==w)&&(n.blendEquationSeparate(Qe[H],Qe[ye]),_=H,w=ye),(V!==T||le!==M||de!==E||Oe!==y)&&(n.blendFuncSeparate(fe[V],fe[le],fe[de],fe[Oe]),T=V,M=le,E=de,y=Oe),(Ze.equals(v)===!1||Ae!==P)&&(n.blendColor(Ze.r,Ze.g,Ze.b,Ae),v.copy(Ze),P=Ae),m=L,C=!1}function ve(L,H){L.side===sn?Ge(n.CULL_FACE):_e(n.CULL_FACE);let V=L.side===Qn;H&&(V=!V),qe(V),L.blending===Gi&&L.transparent===!1?Re(no):Re(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let le=L.stencilWrite;a.setTest(le),le&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ze(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(L){D!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),D=L)}function Ue(L){L!==g0?(_e(n.CULL_FACE),L!==U&&(L===zd?n.cullFace(n.BACK):L===y0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),U=L}function $e(L){L!==W&&(X&&n.lineWidth(L),W=L)}function ze(L,H,V){L?(_e(n.POLYGON_OFFSET_FILL),(I!==H||G!==V)&&(I=H,G=V,o.getReversed()&&(H=-H,V=-V),n.polygonOffset(H,V))):Ge(n.POLYGON_OFFSET_FILL)}function ct(L){L?_e(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function at(L){L===void 0&&(L=n.TEXTURE0+ie-1),re!==L&&(n.activeTexture(L),re=L)}function ht(L,H,V){V===void 0&&(re===null?V=n.TEXTURE0+ie-1:V=re);let le=ce[V];le===void 0&&(le={type:void 0,texture:void 0},ce[V]=le),(le.type!==L||le.texture!==H)&&(re!==V&&(n.activeTexture(V),re=V),n.bindTexture(L,H||Ne[L]),le.type=L,le.texture=H)}function z(){let L=ce[re];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ht(){try{n.compressedTexImage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function mt(){try{n.compressedTexImage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function ut(){try{n.texSubImage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function Fe(){try{n.texSubImage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function J(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function ne(){try{n.texStorage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function R(){try{n.texStorage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function b(){try{n.texImage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function B(){try{n.texImage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function he(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function se(L,H){u[L]!==H&&(n.pixelStorei(L,H),u[L]=H)}function ae(L){oe.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),oe.copy(L))}function ue(L){Ce.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Ce.copy(L))}function K(L,H){let V=c.get(H);V===void 0&&(V=new WeakMap,c.set(H,V));let le=V.get(L);le===void 0&&(le=n.getUniformBlockIndex(H,L.name),n.uniformBlockBinding(H,le,le),V.set(L,le))}function N(L,H,V){let ye=c.get(H).get(L);l[ye]!==V&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,V),l[ye]=V)}function Q(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},re=null,ce={},d={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,_=null,T=null,M=null,w=null,E=null,y=null,v=new Se(0,0,0),P=0,C=!1,D=null,U=null,W=null,I=null,G=null,oe.set(0,0,n.canvas.width,n.canvas.height),Ce.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:Ge,bindFramebuffer:ft,drawBuffers:Be,useProgram:Ye,setBlending:Re,setMaterial:ve,setFlipSided:qe,setCullFace:Ue,setLineWidth:$e,setPolygonOffset:ze,setScissorTest:ct,activeTexture:at,bindTexture:ht,unbindTexture:z,compressedTexImage2D:Ht,compressedTexImage3D:mt,texImage2D:b,texImage3D:B,pixelStorei:se,getParameter:he,updateUBOMapping:K,uniformBlockBinding:N,texStorage2D:ne,texStorage3D:R,texSubImage2D:ut,texSubImage3D:Fe,compressedTexSubImage2D:$,compressedTexSubImage3D:J,scissor:ae,viewport:ue,reset:Q}}function rE(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return p?new OffscreenCanvas(R,b):Za("canvas")}function _(R,b,B){let he=1,se=ne(R);if((se.width>B||se.height>B)&&(he=B/Math.max(se.width,se.height)),he<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ae=Math.floor(he*se.width),ue=Math.floor(he*se.height);d===void 0&&(d=m(ae,ue));let K=b?m(ae,ue):d;return K.width=ae,K.height=ue,K.getContext("2d").drawImage(R,0,0,ae,ue),wt("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ae+"x"+ue+")."),K}else return"data"in R&&wt("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function T(R){return R.generateMipmaps}function M(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,b,B,he,se,ae=!1){if(R!==null){if(n[R]!==void 0)return n[R];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ue;he&&(ue=e.get("EXT_texture_norm16"),ue||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===n.RED&&(B===n.FLOAT&&(K=n.R32F),B===n.HALF_FLOAT&&(K=n.R16F),B===n.UNSIGNED_BYTE&&(K=n.R8),B===n.UNSIGNED_SHORT&&ue&&(K=ue.R16_EXT),B===n.SHORT&&ue&&(K=ue.R16_SNORM_EXT)),b===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.R8UI),B===n.UNSIGNED_SHORT&&(K=n.R16UI),B===n.UNSIGNED_INT&&(K=n.R32UI),B===n.BYTE&&(K=n.R8I),B===n.SHORT&&(K=n.R16I),B===n.INT&&(K=n.R32I)),b===n.RG&&(B===n.FLOAT&&(K=n.RG32F),B===n.HALF_FLOAT&&(K=n.RG16F),B===n.UNSIGNED_BYTE&&(K=n.RG8),B===n.UNSIGNED_SHORT&&ue&&(K=ue.RG16_EXT),B===n.SHORT&&ue&&(K=ue.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.RG8UI),B===n.UNSIGNED_SHORT&&(K=n.RG16UI),B===n.UNSIGNED_INT&&(K=n.RG32UI),B===n.BYTE&&(K=n.RG8I),B===n.SHORT&&(K=n.RG16I),B===n.INT&&(K=n.RG32I)),b===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.RGB8UI),B===n.UNSIGNED_SHORT&&(K=n.RGB16UI),B===n.UNSIGNED_INT&&(K=n.RGB32UI),B===n.BYTE&&(K=n.RGB8I),B===n.SHORT&&(K=n.RGB16I),B===n.INT&&(K=n.RGB32I)),b===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),B===n.UNSIGNED_INT&&(K=n.RGBA32UI),B===n.BYTE&&(K=n.RGBA8I),B===n.SHORT&&(K=n.RGBA16I),B===n.INT&&(K=n.RGBA32I)),b===n.RGB&&(B===n.UNSIGNED_SHORT&&ue&&(K=ue.RGB16_EXT),B===n.SHORT&&ue&&(K=ue.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),b===n.RGBA){let N=ae?Ya:Kt.getTransfer(se);B===n.FLOAT&&(K=n.RGBA32F),B===n.HALF_FLOAT&&(K=n.RGBA16F),B===n.UNSIGNED_BYTE&&(K=N===un?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&ue&&(K=ue.RGBA16_EXT),B===n.SHORT&&ue&&(K=ue.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(R,b){let B;return R?b===null||b===Es||b===ro?B=n.DEPTH24_STENCIL8:b===ji?B=n.DEPTH32F_STENCIL8:b===ia&&(B=n.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Es||b===ro?B=n.DEPTH_COMPONENT24:b===ji?B=n.DEPTH_COMPONENT32F:b===ia&&(B=n.DEPTH_COMPONENT16),B}function v(R,b){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==oi&&R.minFilter!==ci?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);i.get(R).__ref=b,g.add(b),x.register(R,b,b)}function C(R){let b=i.get(R).__ref;b!==void 0&&(g.delete(b),x.unregister(b))}function D(R){W(R.target)}function U(R){I(R.target)}function W(R){R.removeEventListener("dispose",D),C(R),ie(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function I(R){R.removeEventListener("dispose",U),C(R),pe(R)}function G(){for(let R of g){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):W(b))}g.clear(),u.clear()}function ie(R){let b=i.get(R);if(b.__webglInit===void 0)return;let B=R.source,he=f.get(B);if(he){let se=he[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&X(R),Object.keys(he).length===0&&f.delete(B)}i.remove(R)}function X(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let B=R.source,he=f.get(B);delete he[b.__cacheKey],o.memory.textures--}function pe(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&W(B),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(b.__webglFramebuffer[se]))for(let ae=0;ae<b.__webglFramebuffer[se].length;ae++)n.deleteFramebuffer(b.__webglFramebuffer[se][ae]);else n.deleteFramebuffer(b.__webglFramebuffer[se]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[se])}else{if(Array.isArray(b.__webglFramebuffer))for(let se=0;se<b.__webglFramebuffer.length;se++)n.deleteFramebuffer(b.__webglFramebuffer[se]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let se=0;se<b.__webglColorRenderbuffer.length;se++)b.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[se]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let he=R.textures;for(let se=0,ae=he.length;se<ae;se++){let ue=i.get(he[se]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(he[se])}i.remove(R)}let ee=0;function re(){ee=0}function ce(){return ee}function Ve(R){ee=R}function Xe(){let R=ee;return R>=s.maxTextures&&wt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,R}function oe(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Ce(R,b){let B=i.get(R);if(R.isVideoTexture&&$(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let he=R.image;if(he===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(B,R,b);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+b)}function we(R,b){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){ve(B,R,b);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+b)}function Ne(R,b){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){ve(B,R,b);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+b)}function _e(R,b){let B=i.get(R);if(R.version>0&&B.__version!==R.version){qe(B,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+b)}let Ge={[Sr]:n.REPEAT,[is]:n.CLAMP_TO_EDGE,[jc]:n.MIRRORED_REPEAT},ft={[oi]:n.NEAREST,[z0]:n.NEAREST_MIPMAP_NEAREST,[El]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[bh]:n.LINEAR_MIPMAP_NEAREST,[ir]:n.LINEAR_MIPMAP_LINEAR},Be={[X0]:n.NEVER,[af]:n.ALWAYS,[q0]:n.LESS,[rf]:n.LEQUAL,[Y0]:n.EQUAL,[of]:n.GEQUAL,[Z0]:n.GREATER,[$0]:n.NOTEQUAL};function Ye(R,b){if(b.type===ji&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ci||b.magFilter===bh||b.magFilter===El||b.magFilter===ir||b.minFilter===ci||b.minFilter===bh||b.minFilter===El||b.minFilter===ir)&&wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ge[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ge[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ge[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ft[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ft[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Be[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===oi||b.minFilter!==El&&b.minFilter!==ir||b.type===ji&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Qe(R,b){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",D),P(b));let he=b.source,se=f.get(he);se===void 0&&(se={},f.set(he,se));let ae=oe(b);if(ae!==R.__cacheKey){se[ae]===void 0&&(se[ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),se[ae].usedTimes++;let ue=se[R.__cacheKey];ue!==void 0&&(se[R.__cacheKey].usedTimes--,ue.usedTimes===0&&X(b)),R.__cacheKey=ae,R.__webglTexture=se[ae].texture}return B}function fe(R,b,B){return Math.floor(Math.floor(R/B)/b)}function Re(R,b,B,he){let ae=R.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,B,he,b.data);else{ae.sort((L,H)=>L.start-H.start);let ue=0;for(let L=1;L<ae.length;L++){let H=ae[ue],V=ae[L],le=H.start+H.count,ye=fe(V.start,b.width,4),de=fe(H.start,b.width,4);V.start<=le+1&&ye===de&&fe(V.start+V.count-1,b.width,4)===ye?H.count=Math.max(H.count,V.start+V.count-H.start):(++ue,ae[ue]=V)}ae.length=ue+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),N=t.getParameter(n.UNPACK_SKIP_PIXELS),Q=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let L=0,H=ae.length;L<H;L++){let V=ae[L],le=Math.floor(V.start/4),ye=Math.ceil(V.count/4),de=le%b.width,Oe=Math.floor(le/b.width),Ze=ye,Ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,de,Oe,Ze,Ae,B,he,b.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,N),t.pixelStorei(n.UNPACK_SKIP_ROWS,Q)}}function ve(R,b,B){let he=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(he=n.TEXTURE_3D);let se=Qe(R,b),ae=b.source;t.bindTexture(he,R.__webglTexture,n.TEXTURE0+B);let ue=i.get(ae);if(ae.version!==ue.__version||se===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Ae=Kt.getPrimaries(Kt.workingColorSpace),Je=b.colorSpace===rr?null:Kt.getPrimaries(b.colorSpace),nt=b.colorSpace===rr||Ae===Je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let N=_(b.image,!1,s.maxTextureSize);N=J(b,N);let Q=r.convert(b.format,b.colorSpace),L=r.convert(b.type),H=E(b.internalFormat,Q,L,b.normalized,b.colorSpace,b.isVideoTexture);Ye(he,b);let V,le=b.mipmaps,ye=b.isVideoTexture!==!0,de=ue.__version===void 0||se===!0,Oe=ae.dataReady,Ze=v(b,N);if(b.isDepthTexture)H=y(b.format===sr,b.type),de&&(ye?t.texStorage2D(n.TEXTURE_2D,1,H,N.width,N.height):t.texImage2D(n.TEXTURE_2D,0,H,N.width,N.height,0,Q,L,null));else if(b.isDataTexture)if(le.length>0){ye&&de&&t.texStorage2D(n.TEXTURE_2D,Ze,H,le[0].width,le[0].height);for(let Ae=0,Je=le.length;Ae<Je;Ae++)V=le[Ae],ye?Oe&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,V.width,V.height,Q,L,V.data):t.texImage2D(n.TEXTURE_2D,Ae,H,V.width,V.height,0,Q,L,V.data);b.generateMipmaps=!1}else ye?(de&&t.texStorage2D(n.TEXTURE_2D,Ze,H,N.width,N.height),Oe&&Re(b,N,Q,L)):t.texImage2D(n.TEXTURE_2D,0,H,N.width,N.height,0,Q,L,N.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ye&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,H,le[0].width,le[0].height,N.depth);for(let Ae=0,Je=le.length;Ae<Je;Ae++)if(V=le[Ae],b.format!==as)if(Q!==null)if(ye){if(Oe)if(b.layerUpdates.size>0){let nt=xf(V.width,V.height,b.format,b.type);for(let me of b.layerUpdates){let We=V.data.subarray(me*nt/V.data.BYTES_PER_ELEMENT,(me+1)*nt/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,me,V.width,V.height,1,Q,We)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,V.width,V.height,N.depth,Q,V.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ae,H,V.width,V.height,N.depth,0,V.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,V.width,V.height,N.depth,Q,L,V.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ae,H,V.width,V.height,N.depth,0,Q,L,V.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ye&&de&&t.texStorage2D(n.TEXTURE_2D,Ze,H,le[0].width,le[0].height);for(let Ae=0,Je=le.length;Ae<Je;Ae++)V=le[Ae],b.format!==as?Q!==null?ye?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ae,0,0,V.width,V.height,Q,V.data):t.compressedTexImage2D(n.TEXTURE_2D,Ae,H,V.width,V.height,0,V.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Oe&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,V.width,V.height,Q,L,V.data):t.texImage2D(n.TEXTURE_2D,Ae,H,V.width,V.height,0,Q,L,V.data)}else if(b.isDataArrayTexture)if(ye){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,H,N.width,N.height,N.depth),Oe)if(b.layerUpdates.size>0){let Ae=xf(N.width,N.height,b.format,b.type);for(let Je of b.layerUpdates){let nt=N.data.subarray(Je*Ae/N.data.BYTES_PER_ELEMENT,(Je+1)*Ae/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,N.width,N.height,1,Q,L,nt)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,Q,L,N.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,H,N.width,N.height,N.depth,0,Q,L,N.data);else if(b.isData3DTexture)ye?(de&&t.texStorage3D(n.TEXTURE_3D,Ze,H,N.width,N.height,N.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,Q,L,N.data)):t.texImage3D(n.TEXTURE_3D,0,H,N.width,N.height,N.depth,0,Q,L,N.data);else if(b.isFramebufferTexture){if(de)if(ye)t.texStorage2D(n.TEXTURE_2D,Ze,H,N.width,N.height);else{let Ae=N.width,Je=N.height;for(let nt=0;nt<Ze;nt++)t.texImage2D(n.TEXTURE_2D,nt,H,Ae,Je,0,Q,L,null),Ae>>=1,Je>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let Ae=n.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),N.parentNode!==Ae){Ae.appendChild(N),u.add(b),Ae.onpaint=Je=>{let nt=Je.changedElements;for(let me of u)nt.includes(me.image)&&(me.needsUpdate=!0)},Ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,N);else{let nt=n.RGBA,me=n.RGBA,We=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,nt,me,We,N)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(ye&&de){let Ae=ne(le[0]);t.texStorage2D(n.TEXTURE_2D,Ze,H,Ae.width,Ae.height)}for(let Ae=0,Je=le.length;Ae<Je;Ae++)V=le[Ae],ye?Oe&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,Q,L,V):t.texImage2D(n.TEXTURE_2D,Ae,H,Q,L,V);b.generateMipmaps=!1}else if(ye){if(de){let Ae=ne(N);t.texStorage2D(n.TEXTURE_2D,Ze,H,Ae.width,Ae.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q,L,N)}else t.texImage2D(n.TEXTURE_2D,0,H,Q,L,N);T(b)&&b.mipmapsAutoUpdate===!0&&M(he),ue.__version=ae.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function qe(R,b,B){if(b.image.length!==6)return;let he=Qe(R,b),se=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);let ae=i.get(se);if(se.version!==ae.__version||he===!0){t.activeTexture(n.TEXTURE0+B);let ue=Kt.getPrimaries(Kt.workingColorSpace),K=b.colorSpace===rr?null:Kt.getPrimaries(b.colorSpace),N=b.colorSpace===rr||ue===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let Q=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,H=[];for(let me=0;me<6;me++)!Q&&!L?H[me]=_(b.image[me],!0,s.maxCubemapSize):H[me]=L?b.image[me].image:b.image[me],H[me]=J(b,H[me]);let V=H[0],le=r.convert(b.format,b.colorSpace),ye=r.convert(b.type),de=E(b.internalFormat,le,ye,b.normalized,b.colorSpace),Oe=b.isVideoTexture!==!0,Ze=ae.__version===void 0||he===!0,Ae=se.dataReady,Je=v(b,V);Ye(n.TEXTURE_CUBE_MAP,b);let nt;if(b.isDepthTexture){if(de=y(b.format===sr,b.type),Ze)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,V.width,V.height);else for(let me=0;me<6;me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,V.width,V.height,0,le,ye,null)}else if(Q){Oe&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,de,V.width,V.height);for(let me=0;me<6;me++){nt=H[me].mipmaps;for(let We=0;We<nt.length;We++){let gt=nt[We];b.format!==as?le!==null?Oe?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,0,0,gt.width,gt.height,le,gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,de,gt.width,gt.height,0,gt.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,0,0,gt.width,gt.height,le,ye,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,de,gt.width,gt.height,0,le,ye,gt.data)}}}else{if(nt=b.mipmaps,Oe&&Ze){nt.length>0&&Je++;let me=ne(H[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,de,me.width,me.height)}for(let me=0;me<6;me++)if(L){Oe?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,H[me].width,H[me].height,le,ye,H[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,H[me].width,H[me].height,0,le,ye,H[me].data);for(let We=0;We<nt.length;We++){let cn=nt[We].image[me].image;Oe?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,0,0,cn.width,cn.height,le,ye,cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,de,cn.width,cn.height,0,le,ye,cn.data)}}else{Oe?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,le,ye,H[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,le,ye,H[me]);for(let We=0;We<nt.length;We++){let gt=nt[We];Oe?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,0,0,le,ye,gt.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,de,le,ye,gt.image[me])}}}T(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ae.__version=se.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ue(R,b,B,he,se,ae){let ue=r.convert(B.format,B.colorSpace),K=r.convert(B.type),N=E(B.internalFormat,ue,K,B.normalized,B.colorSpace),Q=i.get(b),L=i.get(B);if(L.__renderTarget=b,!Q.__hasExternalTextures){let H=Math.max(1,b.width>>ae),V=Math.max(1,b.height>>ae);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ae,N,H,V,b.depth,0,ue,K,null):t.texImage2D(se,ae,N,H,V,0,ue,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Fe(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,se,L.__webglTexture,0,ut(b)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,se,L.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(R,b,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let he=b.depthTexture,se=he&&he.isDepthTexture?he.type:null,ae=y(b.stencilBuffer,se),ue=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Fe(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(b),ae,b.width,b.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(b),ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ae,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,R)}else{let he=b.textures;for(let se=0;se<he.length;se++){let ae=he[se],ue=r.convert(ae.format,ae.colorSpace),K=r.convert(ae.type),N=E(ae.internalFormat,ue,K,ae.normalized,ae.colorSpace);Fe(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(b),N,b.width,b.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(b),N,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,N,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(R,b,B){let he=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(b.depthTexture);se.__renderTarget=b;let ae=he?b.depthTexture.image[0]:b.depthTexture.image;(!se.__webglTexture||ae.width!==b.width||ae.height!==b.height)&&(ae.width=b.width,ae.height=b.height,b.depthTexture.needsUpdate=!0),he?_e(b.depthTexture,0):Ce(b.depthTexture,0);let ue=se.__webglTexture,K=ut(b),N=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,Q=b.depthTexture.format===sr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===$s)Fe(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,N,ue,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,Q,N,ue,0);else if(b.depthTexture.format===sr)Fe(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,N,ue,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,Q,N,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(R){let b=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let he=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),he){let se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,he.removeEventListener("dispose",se)};he.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=he}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let he=0;he<6;he++)ze(b.__webglFramebuffer[he],R,he);else R.texture.mipmaps.length>0?ze(b.__webglFramebuffer[0],R,0):ze(b.__webglFramebuffer,R,0);else if(B){b.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[he]),b.__webglDepthbuffer[he]===void 0)b.__webglDepthbuffer[he]=n.createRenderbuffer(),$e(b.__webglDepthbuffer[he],R,!1);else{let se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ae)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),$e(b.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(R,b,B){let he=i.get(R);b!==void 0&&Ue(he.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ct(R)}function ht(R){let b=R.texture,B=i.get(R),he=i.get(b);R.addEventListener("dispose",U),P(R);let se=R.textures,ae=R.isWebGLCubeRenderTarget===!0,ue=se.length>1;if(ue||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=b.version,o.memory.textures++),ae){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let N=0;N<b.mipmaps.length;N++)B.__webglFramebuffer[K][N]=n.createFramebuffer()}else B.__webglFramebuffer[K]=n.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)B.__webglFramebuffer[K]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(ue)for(let K=0,N=se.length;K<N;K++){let Q=i.get(se[K]);Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Fe(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<se.length;K++){let N=se[K];B.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[K]);let Q=r.convert(N.format,N.colorSpace),L=r.convert(N.type),H=E(N.internalFormat,Q,L,N.normalized,N.colorSpace,R.isXRRenderTarget===!0),V=ut(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,V,H,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,B.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),$e(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let N=0;N<b.mipmaps.length;N++)Ue(B.__webglFramebuffer[K][N],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,N);else Ue(B.__webglFramebuffer[K],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let K=0,N=se.length;K<N;K++){let Q=se[K],L=i.get(Q),H=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(H=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(H,L.__webglTexture),Ye(H,Q),Ue(B.__webglFramebuffer,R,Q,n.COLOR_ATTACHMENT0+K,H,0),T(Q)&&M(H)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,he.__webglTexture),Ye(K,b),b.mipmaps.length>0)for(let N=0;N<b.mipmaps.length;N++)Ue(B.__webglFramebuffer[N],R,b,n.COLOR_ATTACHMENT0,K,N);else Ue(B.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,K,0);T(b)?M(K):b.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ct(R)}function z(R){let b=R.textures;for(let B=0,he=b.length;B<he;B++){let se=b[B];if(T(se)&&se.mipmapsAutoUpdate===!0){let ae=w(R),ue=i.get(se).__webglTexture;t.bindTexture(ae,ue),M(ae),t.unbindTexture()}}}let Ht=[];function mt(R){if(R.samples>0){if(Fe(R)===!1){let b=R.textures,B=R.width,he=R.height,se=n.COLOR_BUFFER_BIT,ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(R),K=b.length>1;if(K)for(let Q=0;Q<b.length;Q++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Q=0;Q<b.length;Q++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[Q]);let L=i.get(b[Q]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,B,he,0,0,B,he,se,n.NEAREST),l===!0&&(Ht.length=0,Ht.push(n.COLOR_ATTACHMENT0+Q),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ht.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let Q=0;Q<b.length;Q++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,ue.__webglColorRenderbuffer[Q]);let L=i.get(b[Q]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ut(R){return Math.min(s.maxSamples,R.samples)}function Fe(R){let b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function $(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function J(R,b){let B=R.colorSpace,he=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==qa&&B!==rr&&(Kt.getTransfer(B)===un?(he!==as||se!==Vi)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",B)),b}function ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Xe,this.resetTextureUnits=re,this.getTextureUnits=ce,this.setTextureUnits=Ve,this.setTexture2D=Ce,this.setTexture2DArray=we,this.setTexture3D=Ne,this.setTextureCube=_e,this.rebindTextures=at,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Fe,this.dispose=G}function oE(n,e){function t(i,s=rr){let r,o=Kt.getTransfer(s);if(i===Vi)return n.UNSIGNED_BYTE;if(i===Th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jd)return n.BYTE;if(i===Qd)return n.SHORT;if(i===ia)return n.UNSIGNED_SHORT;if(i===Sh)return n.INT;if(i===Es)return n.UNSIGNED_INT;if(i===ji)return n.FLOAT;if(i===bs)return n.HALF_FLOAT;if(i===nf)return n.ALPHA;if(i===sf)return n.RGB;if(i===as)return n.RGBA;if(i===$s)return n.DEPTH_COMPONENT;if(i===sr)return n.DEPTH_STENCIL;if(i===Rh)return n.RED;if(i===Ah)return n.RED_INTEGER;if(i===Pr)return n.RG;if(i===Ch)return n.RG_INTEGER;if(i===Ph)return n.RGBA_INTEGER;if(i===bl||i===Sl||i===Tl||i===wl)if(o===un)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ih||i===Lh||i===Dh||i===Nh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uh||i===Fh||i===Hh||i===Oh||i===Bh||i===Rl||i===zh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uh||i===Fh)return o===un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Oh)return r.COMPRESSED_R11_EAC;if(i===Bh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Rl)return r.COMPRESSED_RG11_EAC;if(i===zh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kh||i===Gh||i===Vh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===$h||i===Jh||i===Kh||i===jh||i===Qh||i===eu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$h)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tu||i===nu||i===iu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===tu)return o===un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===su||i===ru||i===Al||i===ou)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===su)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ro?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var aE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lE=`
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

}`,Rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _i({vertexShader:aE,fragmentShader:lE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Me(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Af=class extends Ps{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new Rf,m={},_=t.getContextAttributes(),T=null,M=null,w=[],E=[],y=new De,v=null,P=null,C=new tn;C.viewport=new gn;let D=new tn;D.viewport=new gn;let U=[C,D],W=new Mh,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Ce=w[oe];return Ce===void 0&&(Ce=new Xo,w[oe]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(oe){let Ce=w[oe];return Ce===void 0&&(Ce=new Xo,w[oe]=Ce),Ce.getGripSpace()},this.getHand=function(oe){let Ce=w[oe];return Ce===void 0&&(Ce=new Xo,w[oe]=Ce),Ce.getHandSpace()};function ie(oe){let Ce=E.indexOf(oe.inputSource);if(Ce===-1)return;let we=w[Ce];we!==void 0&&(we.update(oe.inputSource,oe.frame,c||o),we.dispatchEvent({type:oe.type,data:oe.inputSource}))}function X(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",pe);for(let oe=0;oe<w.length;oe++){let Ce=E[oe];Ce!==null&&(E[oe]=null,w[oe].disconnect(Ce))}I=null,G=null,p.reset();for(let oe in m)delete m[oe];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,M=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(y.width,y.height,!1),P!==null){let oe=P.camera;oe.fov=P.fov,oe.zoom=P.zoom,oe.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,i.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,i.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",X),s.addEventListener("inputsourceschange",pe),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ne=null,_e=null;_.depth&&(_e=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=_.stencil?sr:$s,Ne=_.stencil?ro:Es);let Ge={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new $i(d.textureWidth,d.textureHeight,{format:as,type:Vi,depthTexture:new Ks(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new $i(f.framebufferWidth,f.framebufferHeight,{format:as,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function pe(oe){for(let Ce=0;Ce<oe.removed.length;Ce++){let we=oe.removed[Ce],Ne=E.indexOf(we);Ne>=0&&(E[Ne]=null,w[Ne].disconnect(we))}for(let Ce=0;Ce<oe.added.length;Ce++){let we=oe.added[Ce],Ne=E.indexOf(we);if(Ne===-1){for(let Ge=0;Ge<w.length;Ge++)if(Ge>=E.length){E.push(we),Ne=Ge;break}else if(E[Ge]===null){E[Ge]=we,Ne=Ge;break}if(Ne===-1)break}let _e=w[Ne];_e&&_e.connect(we)}}function ee(oe,Ce){Ce===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Ce.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Ce=oe.near,we=oe.far;p.texture!==null&&(p.depthNear>0&&(Ce=p.depthNear),p.depthFar>0&&(we=p.depthFar)),W.near=D.near=C.near=Ce,W.far=D.far=C.far=we,(I!==W.near||G!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),I=W.near,G=W.far),W.layers.mask=oe.layers.mask|6,C.layers.mask=W.layers.mask&-5,D.layers.mask=W.layers.mask&-3;let Ne=oe.parent,_e=W.cameras;ee(W,Ne);for(let Ge=0;Ge<_e.length;Ge++)ee(_e[Ge],Ne);W.projectionMatrix.copy(C.projectionMatrix),W.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&oe.isPerspectiveCamera&&(P={camera:oe,fov:oe.fov,zoom:oe.zoom}),re(oe,W,Ne)};function re(oe,Ce,we){we===null?oe.matrix.copy(Ce.matrixWorld):(oe.matrix.copy(we.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Ce.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Ce.projectionMatrix),oe.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Go*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(oe){l=oe,d!==null&&(d.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(oe){return m[oe]};let ce=null;function Ve(oe,Ce){if(h=Ce.getViewerPose(c||o),g=Ce,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ne=!1;we.length!==W.cameras.length&&(W.cameras.length=0,Ne=!0);for(let Be=0;Be<we.length;Be++){let Ye=we[Be],Qe=null;if(f!==null)Qe=f.getViewport(Ye);else{let Re=u.getViewSubImage(d,Ye);Qe=Re.viewport,Be===0&&(e.setRenderTargetTextures(M,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(M))}let fe=U[Be];fe===void 0&&(fe=new tn,fe.layers.enable(Be),fe.viewport=new gn,U[Be]=fe),fe.matrix.fromArray(Ye.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Ye.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Be===0&&(W.matrix.copy(fe.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ne===!0&&W.cameras.push(fe)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Be=u.getDepthInformation(we[0]);Be&&Be.isValid&&Be.texture&&p.init(Be,s.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Be=0;Be<we.length;Be++){let Ye=we[Be].camera;if(Ye){let Qe=m[Ye];Qe||(Qe=new sl,m[Ye]=Qe);let fe=u.getCameraImage(Ye);Qe.sourceTexture=fe}}}}for(let we=0;we<w.length;we++){let Ne=E[we],_e=w[we];Ne!==null&&_e!==void 0&&_e.update(Ne,Ce,c||o)}ce&&ce(oe,Ce),Ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ce}),g=null}let Xe=new Cm;Xe.setAnimationLoop(Ve),this.setAnimationLoop=function(oe){ce=oe},this.dispose=function(){}}},cE=new Pt,Bm=new Ot;Bm.set(-1,0,0,0,1,0,0,0,1);function hE(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,mf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Qn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Qn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),T=_.envMap,M=_.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(cE.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Bm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uE(n,e,t,i){let s={},r={};function o(_,T){let M=T.program;i.uniformBlockBinding(_,M,s[_.id])}function a(_,T){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let w=T.program;i.updateUBOMapping(_,w);let E=e.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let T=n.createBuffer(),M=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],M=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,y=M.length;E<y;E++){let v=M[E];if(Array.isArray(v))for(let P=0,C=v.length;P<C;P++)h(v[P],E,P,w);else h(v,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,T,M,w){if(d(_,T,M,w)===!0){let E=_.__offset,y=_.value;if(Array.isArray(y)){let v=0;for(let P=0;P<y.length;P++){let C=y[P],D=x(C,!0);u(C,_.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}function u(_,T,M){typeof _=="number"||typeof _=="boolean"?T[M]=_:_.isMatrix3?(T[M]=_.elements[0],T[M+1]=_.elements[1],T[M+2]=_.elements[2],T[M+3]=0,T[M+4]=_.elements[3],T[M+5]=_.elements[4],T[M+6]=_.elements[5],T[M+7]=0,T[M+8]=_.elements[6],T[M+9]=_.elements[7],T[M+10]=_.elements[8],T[M+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-M),M):_.toArray(T,M)}function d(_,T,M,w){let E=_.value,y=T+"_"+M;if(Array.isArray(E)){w[y]===void 0&&(w[y]=[]);let v=w[y],P=!1;for(let C=0;C<E.length;C++)f(E[C],v,C)===!0&&(P=!0);return P}return f(E,w,y)}function f(_,T,M){if(T[M]===void 0)return typeof _=="number"||typeof _=="boolean"?T[M]=_:ArrayBuffer.isView(_)?T[M]=_.slice():T[M]=_.clone(),!0;{let w=T[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return T[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function g(_){let T=_.uniforms,M=0,w=16;for(let y=0,v=T.length;y<v;y++){let P=Array.isArray(T[y])?T[y]:[T[y]];for(let C=0,D=P.length;C<D;C++){let U=P[C],W=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(T[y])||Array.isArray(U.value),G=M;for(let X=0,pe=W.length;X<pe;X++){let ee=W[X],re=x(ee,I),ce=M%w,Ve=ce%re.boundary,Xe=ce+Ve;M+=Ve,Xe!==0&&w-Xe<re.storage&&(M+=w-Xe),X===0&&(G=M),M+=re.storage}let ie=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new ie((M-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let E=M%w;return E>0&&(M+=w-E),_.__size=M,_.__cache={},this}function x(_,T){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let T=_.target;T.removeEventListener("dispose",p),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var dE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ds=null;function fE(){return Ds===null&&(Ds=new Yo(dE,16,16,Pr,bs),Ds.name="DFG_LUT",Ds.minFilter=ci,Ds.magFilter=ci,Ds.wrapS=is,Ds.wrapT=is,Ds.generateMipmaps=!1,Ds.needsUpdate=!0),Ds}var uu=class{constructor(e={}){let{canvas:t=J0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Vi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=f,p=new Set([Ph,Ch,Ah]),m=new Set([Vi,Es,ia,ro,Th,wh]),_=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,E=null,y=[],v=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,U=null,W=null,I=null,G=null;this._outputColorSpace=jt;let ie=0,X=0,pe=null,ee=-1,re=null,ce=new gn,Ve=new gn,Xe=null,oe=new Se(0),Ce=0,we=t.width,Ne=t.height,_e=1,Ge=null,ft=null,Be=new gn(0,0,we,Ne),Ye=new gn(0,0,we,Ne),Qe=!1,fe=new Tr,Re=new sh,ve=!1,qe=!1,Ue=new Pt,$e=new O,ze=new gn,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ht(){return pe===null?_e:1}let z=i;function Ht(S,A){return t.getContext(S,A)}let mt,ut,Fe,$,J,ne,R,b,B,he,se,ae,ue,K,N,Q,L,H,V,le,ye,de,Oe;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",me,!1),z===null){let A="webgl2";if(z=Ht(A,S),z===null)throw Ht(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(S){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Dt("WebGLRenderer: "+S.message),S}function Ze(){mt=new S_(z),mt.init(),ye=new oE(z,mt),ut=new f_(z,mt,e,ye),Fe=new sE(z,mt),ut.reversedDepthBuffer&&d&&Fe.buffers.depth.setReversed(!0),W=z.createFramebuffer(),I=z.createFramebuffer(),G=z.createFramebuffer(),$=new R_(z),J=new Wv,ne=new rE(z,mt,Fe,J,ut,ye,$),R=new b_(C),b=new Cx(z),de=new u_(z,b),B=new T_(z,b,$,de),he=new C_(z,B,b,de,$),H=new A_(z,ut,ne),N=new p_(J),se=new Vv(C,R,mt,ut,de,N),ae=new hE(C,J),ue=new qv,K=new jv(mt),L=new h_(C,R,Fe,he,g,l),Q=new iE(C,he,ut),Oe=new uE(z,$,ut,Fe),V=new d_(z,mt,$),le=new w_(z,mt,$),$.programs=se.programs,C.capabilities=ut,C.extensions=mt,C.properties=J,C.renderLists=ue,C.shadowMap=Q,C.state=Fe,C.info=$}x!==Vi&&(P=new I_(x,t.width,t.height,a,s,r));let Ae=new Af(C,z);this.xr=Ae,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=mt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=mt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(S){S!==void 0&&(_e=S,this.setSize(we,Ne,!1))},this.getSize=function(S){return S.set(we,Ne)},this.setSize=function(S,A,F=!0){if(Ae.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}we=S,Ne=A,t.width=Math.floor(S*_e),t.height=Math.floor(A*_e),F===!0&&(t.style.width=S+"px",t.style.height=A+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,A)},this.getDrawingBufferSize=function(S){return S.set(we*_e,Ne*_e).floor()},this.setDrawingBufferSize=function(S,A,F){we=S,Ne=A,_e=F,t.width=Math.floor(S*F),t.height=Math.floor(A*F),this.setViewport(0,0,S,A)},this.setEffects=function(S){if(x===Vi){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let A=0;A<S.length;A++)if(S[A].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ce)},this.getViewport=function(S){return S.copy(Be)},this.setViewport=function(S,A,F,k){S.isVector4?Be.set(S.x,S.y,S.z,S.w):Be.set(S,A,F,k),Fe.viewport(ce.copy(Be).multiplyScalar(ht()).round())},this.getScissor=function(S){return S.copy(Ye)},this.setScissor=function(S,A,F,k){S.isVector4?Ye.set(S.x,S.y,S.z,S.w):Ye.set(S,A,F,k),Fe.scissor(Ve.copy(Ye).multiplyScalar(ht()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(S){Fe.setScissorTest(Qe=S)},this.setOpaqueSort=function(S){Ge=S},this.setTransparentSort=function(S){ft=S},this.getClearColor=function(S){return S.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(S=!0,A=!0,F=!0){let k=0;if(S){let q=!1;if(pe!==null){let ge=pe.texture.format;q=p.has(ge)}if(q){let ge=pe.texture.type,xe=m.has(ge),Pe=L.getClearColor(),He=L.getClearAlpha(),tt=Pe.r,Mt=Pe.g,bt=Pe.b;xe?(_[0]=tt,_[1]=Mt,_[2]=bt,_[3]=He,z.clearBufferuiv(z.COLOR,0,_)):(T[0]=tt,T[1]=Mt,T[2]=bt,T[3]=He,z.clearBufferiv(z.COLOR,0,T))}else k|=z.COLOR_BUFFER_BIT}A&&(k|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(k|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&z.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",me,!1),L.dispose(),ue.dispose(),K.dispose(),ne.dispose(),J.dispose(),R.dispose(),he.dispose(),B.dispose(),de.dispose(),Oe.dispose(),se.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Un),Ae.removeEventListener("sessionend",Fn),Rn.stop()};function Je(S){S.preventDefault(),$a("WebGLRenderer: Context Lost."),D=!0}function nt(){$a("WebGLRenderer: Context Restored."),D=!1;let S=$.autoReset,A=Q.enabled,F=Q.autoUpdate,k=Q.needsUpdate,q=Q.type;Ze(),$.autoReset=S,Q.enabled=A,Q.autoUpdate=F,Q.needsUpdate=k,Q.type=q}function me(S){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function We(S){let A=S.target;A.removeEventListener("dispose",We),gt(A)}function gt(S){cn(S),J.remove(S)}function cn(S){let A=J.get(S).programs;A!==void 0&&(A.forEach(function(F){se.releaseProgram(F)}),S.isShaderMaterial&&se.releaseShaderCache(S))}this.renderBufferDirect=function(S,A,F,k,q,ge){A===null&&(A=ct);let xe=q.isMesh&&q.matrixWorld.determinantAffine()<0,Pe=Ai(S,A,F,k,q);Fe.setMaterial(k,xe);let He=F.index,tt=1;if(k.wireframe===!0){if(He=B.getWireframeAttribute(F),He===void 0)return;tt=2}let Mt=F.drawRange,bt=F.attributes.position,et=Mt.start*tt,Ft=(Mt.start+Mt.count)*tt;ge!==null&&(et=Math.max(et,ge.start*tt),Ft=Math.min(Ft,(ge.start+ge.count)*tt)),He!==null?(et=Math.max(et,0),Ft=Math.min(Ft,He.count)):bt!=null&&(et=Math.max(et,0),Ft=Math.min(Ft,bt.count));let fn=Ft-et;if(fn<0||fn===1/0)return;de.setup(q,k,Pe,F,He);let ot,xt=V;if(He!==null&&(ot=b.get(He),xt=le,xt.setIndex(ot)),q.isMesh)k.wireframe===!0?(Fe.setLineWidth(k.wireframeLinewidth*ht()),xt.setMode(z.LINES)):xt.setMode(z.TRIANGLES);else if(q.isLine){let zt=k.linewidth;zt===void 0&&(zt=1),Fe.setLineWidth(zt*ht()),q.isLineSegments?xt.setMode(z.LINES):q.isLineLoop?xt.setMode(z.LINE_LOOP):xt.setMode(z.LINE_STRIP)}else q.isPoints?xt.setMode(z.POINTS):q.isSprite&&xt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))xt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let zt=q._multiDrawStarts,Ke=q._multiDrawCounts,Vn=q._multiDrawCount,Z=He?b.get(He).bytesPerElement:1,j=J.get(k).currentProgram.getUniforms();for(let be=0;be<Vn;be++)j.setValue(z,"_gl_DrawID",be),xt.render(zt[be]/Z,Ke[be])}else if(q.isInstancedMesh)xt.renderInstances(et,fn,q.count);else if(F.isInstancedBufferGeometry){let zt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Ke=Math.min(F.instanceCount,zt);xt.renderInstances(et,fn,Ke)}else xt.render(et,fn)};function on(S,A,F,k){U!==null&&S.isNodeMaterial&&U.setObject(k,S),ve===!0&&N.setState(S,F,!1),S.transparent===!0&&S.side===sn&&S.forceSinglePass===!1?(S.side=Qn,S.needsUpdate=!0,en(S,A,k),S.side=Cr,S.needsUpdate=!0,en(S,A,k),S.side=sn):en(S,A,k)}this.compile=function(S,A,F=null){F===null&&(F=S),U!==null&&U.renderStart(S,A,F),E=K.get(F),E.init(A),v.push(E),F.traverseVisible(function(q){q.isLight&&q.layers.test(A.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),S!==F&&S.traverseVisible(function(q){q.isLight&&q.layers.test(A.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),qe=this.localClippingEnabled,ve=N.init(this.clippingPlanes,qe),ve===!0&&N.setGlobalState(this.clippingPlanes,A),U!==null&&Q.render(E.state.shadowsArray,F,A);let k=new Set;return S.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ge=q.material;if(ge)if(Array.isArray(ge))for(let xe=0;xe<ge.length;xe++){let Pe=ge[xe];on(Pe,F,A,q),k.add(Pe)}else on(ge,F,A,q),k.add(ge)}),E=v.pop(),U!==null&&U.renderEnd(),k},this.compileAsync=function(S,A,F=null){let k=this.compile(S,A,F);return new Promise(q=>{function ge(){if(k.forEach(function(xe){let He=J.get(xe).currentProgram;(He===void 0||He.isReady())&&k.delete(xe)}),k.size===0){q(S);return}setTimeout(ge,10)}mt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let _t=null;function mi(S){_t&&_t(S)}function Un(){Rn.stop()}function Fn(){Rn.start()}let Rn=new Cm;Rn.setAnimationLoop(mi),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(S){_t=S,Ae.setAnimationLoop(S),S===null?Rn.stop():Rn.start()},Ae.addEventListener("sessionstart",Un),Ae.addEventListener("sessionend",Fn),this.render=function(S,A){if(A!==void 0&&A.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(S,A);let F=Ae.enabled===!0&&Ae.isPresenting===!0,k=P!==null&&(pe===null||F)&&P.begin(C,pe);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(A),A=Ae.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,A,pe),E=K.get(S,v.length),E.init(A),E.state.textureUnits=ne.getTextureUnits(),v.push(E),Ue.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?Re.setFromArrayCamera(A):fe.setFromProjectionMatrix(Ue,ss,A.reversedDepth),qe=this.localClippingEnabled,ve=N.init(this.clippingPlanes,qe),w=ue.get(S,y.length),w.init(),y.push(w),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let xe=C.xr.getDepthSensingMesh();xe!==null&&Ee(xe,A,-1/0,C.sortObjects)}Ee(S,A,0,C.sortObjects),w.finish(),U!==null&&U.updateLights(E.state.lightsArray),C.sortObjects===!0&&w.sort(Ge,ft),at=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,at&&L.addToRenderList(w,S),this.info.autoReset===!0&&this.info.reset(),ve===!0&&N.beginShadows();let q=E.state.shadowsArray;if(Q.render(q,S,A),ve===!0&&N.endShadows(),(k&&P.hasRenderPass())===!1){let xe=w.opaque,Pe=w.transmissive;if(E.setupLights(),A.isArrayCamera){let He=A.cameras;if(Pe.length>0)for(let tt=0,Mt=He.length;tt<Mt;tt++){let bt=He[tt];st(xe,Pe,S,bt)}at&&L.render(S);for(let tt=0,Mt=He.length;tt<Mt;tt++){let bt=He[tt];Te(w,S,bt,bt.viewport)}}else Pe.length>0&&st(xe,Pe,S,A),at&&L.render(S),Te(w,S,A)}pe!==null&&X===0&&(ne.updateMultisampleRenderTarget(pe),ne.updateRenderTargetMipmap(pe)),k&&P.end(C),S.isScene===!0&&S.onAfterRender(C,S,A),de.resetDefaultState(),ee=-1,re=null,v.pop(),v.length>0?(E=v[v.length-1],ne.setTextureUnits(E.state.textureUnits),ve===!0&&N.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,U!==null&&U.renderEnd()};function Ee(S,A,F,k){if(S.visible===!1)return;if(S.layers.test(A.layers)){if(S.isGroup)F=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(A);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let xe=A.isArrayCamera?Re:fe;if(!S.frustumCulled||S.intersectsFrustum(xe)){k&&ze.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ue);let Pe=he.update(S),He=S.material;He.visible&&w.push(S,Pe,He,F,ze.z,null,A)}}else if(S.isMesh||S.isLine||S.isPoints){let xe=A.isArrayCamera?Re:fe;if(!S.frustumCulled||S.intersectsFrustum(xe)){let Pe=he.update(S),He=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ze.copy(S.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ze.copy(Pe.boundingSphere.center)),ze.applyMatrix4(S.matrixWorld).applyMatrix4(Ue)),Array.isArray(He)){let tt=Pe.groups;for(let Mt=0,bt=tt.length;Mt<bt;Mt++){let et=tt[Mt],Ft=He[et.materialIndex];Ft&&Ft.visible&&w.push(S,Pe,Ft,F,ze.z,et,A)}}else He.visible&&w.push(S,Pe,He,F,ze.z,null,A)}}}let ge=S.children;for(let xe=0,Pe=ge.length;xe<Pe;xe++)Ee(ge[xe],A,F,k)}function Te(S,A,F,k){let{opaque:q,transmissive:ge,transparent:xe}=S;E.setupLightsView(F),ve===!0&&N.setGlobalState(C.clippingPlanes,F),k&&Fe.viewport(ce.copy(k)),q.length>0&&yt(q,A,F),ge.length>0&&yt(ge,A,F),xe.length>0&&yt(xe,A,F),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function st(S,A,F,k){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){let et=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new $i(1,1,{generateMipmaps:!0,type:et?bs:Vi,minFilter:ir,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let ge=E.state.transmissionRenderTarget[k.id],xe=k.viewport||ce;ge.setSize(xe.z*C.transmissionResolutionScale,xe.w*C.transmissionResolutionScale);let Pe=C.getRenderTarget(),He=C.getActiveCubeFace(),tt=C.getActiveMipmapLevel();C.setRenderTarget(ge),C.getClearColor(oe),Ce=C.getClearAlpha(),Ce<1&&C.setClearColor(16777215,.5),C.clear(),at&&L.render(F);let Mt=C.toneMapping;C.toneMapping=Ls;let bt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),E.setupLightsView(k),ve===!0&&N.setGlobalState(C.clippingPlanes,k),yt(S,F,k),ne.updateMultisampleRenderTarget(ge),ne.updateRenderTargetMipmap(ge),mt.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Ft=0,fn=A.length;Ft<fn;Ft++){let ot=A[Ft],{object:xt,geometry:zt,material:Ke,group:Vn}=ot;if(Ke.side===sn&&xt.layers.test(k.layers)){let Z=Ke.side;Ke.side=Qn,Ke.needsUpdate=!0,Tt(xt,F,k,zt,Ke,Vn),Ke.side=Z,Ke.needsUpdate=!0,et=!0}}et===!0&&(ne.updateMultisampleRenderTarget(ge),ne.updateRenderTargetMipmap(ge))}C.setRenderTarget(Pe,He,tt),C.setClearColor(oe,Ce),bt!==void 0&&(k.viewport=bt),C.toneMapping=Mt}function yt(S,A,F){let k=A.isScene===!0?A.overrideMaterial:null;for(let q=0,ge=S.length;q<ge;q++){let xe=S[q],{object:Pe,geometry:He,group:tt}=xe,Mt=xe.material;Mt.allowOverride===!0&&k!==null&&(Mt=k),Pe.layers.test(F.layers)&&Tt(Pe,A,F,He,Mt,tt)}}function Tt(S,A,F,k,q,ge){U!==null&&q.isNodeMaterial&&U.setObject(S,q),S.onBeforeRender(C,A,F,k,q,ge),S.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(C,A,F,k,S,ge),q.transparent===!0&&q.side===sn&&q.forceSinglePass===!1?(q.side=Qn,q.needsUpdate=!0,C.renderBufferDirect(F,A,k,q,S,ge),q.side=Cr,q.needsUpdate=!0,C.renderBufferDirect(F,A,k,q,S,ge),q.side=sn):C.renderBufferDirect(F,A,k,q,S,ge),S.onAfterRender(C,A,F,k,q,ge)}function je(S){let A=0;for(let F of S)F.texture!==null&&A++;return A}function en(S,A,F){A.isScene!==!0&&(A=ct);let k=J.get(S),q=E.state.lights,ge=E.state.shadowsArray,xe=q.state.version,Pe=se.getParameters(S,q.state,ge,A,F,E.state.lightProbeGridArray),He=se.getProgramCacheKey(Pe),tt=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?A.environment:null,k.fog=A.fog;let Mt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=R.get(S.envMap||k.environment,Mt),k.envMapRotation=k.environment!==null&&S.envMap===null?A.environmentRotation:S.envMapRotation,tt===void 0&&(S.addEventListener("dispose",We),tt=new Map,k.programs=tt,k.programVariants=new Map);let bt=tt.get(He);if(bt!==void 0){if(k.currentProgram===bt&&k.lightsStateVersion===xe)return li(S,Pe),bt}else Pe.uniforms=se.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,F,Pe),S.onBeforeCompile(Pe,C),bt=se.acquireProgram(Pe,He),tt.set(He,bt),k.uniforms=Pe.uniforms;let et=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(et.clippingPlanes=N.uniform),li(S,Pe),k.needsLights=te(S),k.lightsStateVersion=xe,k.needsLights&&(et.ambientLightColor.value=q.state.ambient,et.lightProbe.value=q.state.probe,et.sunLights.value=q.state.sun,et.sunLightShadows.value=q.state.sunShadow,et.directionalLights.value=q.state.directional,et.directionalLightShadows.value=q.state.directionalShadow,et.spotLights.value=q.state.spot,et.spotLightShadows.value=q.state.spotShadow,et.rectAreaLights.value=q.state.rectArea,et.ltc_1.value=q.state.rectAreaLTC1,et.ltc_2.value=q.state.rectAreaLTC2,et.pointLights.value=q.state.point,et.pointLightShadows.value=q.state.pointShadow,et.hemisphereLights.value=q.state.hemi,et.sunShadowMatrix.value=q.state.sunShadowMatrix,et.sunShadowCascade.value=q.state.sunShadowCascade,et.directionalShadowMatrix.value=q.state.directionalShadowMatrix,et.spotLightMatrix.value=q.state.spotLightMatrix,et.spotLightMap.value=q.state.spotLightMap,et.pointShadowMatrix.value=q.state.pointShadowMatrix),k.numLightProbeGrids=je(E.state.lightProbeGridArray),k.currentProgram=bt,k.uniformsList=null,bt}function On(S,A,F,k,q){let ge=J.get(S),xe=ge.currentProgram.id+","+k+","+q,Pe=ge.programVariants.get(xe);return Pe===void 0?(Pe=en(S,A,F),ge.programVariants.set(xe,Pe)):(ge.currentProgram=Pe,ge.uniformsList=null,ge.outputColorSpace=k,ge.toneMapping=q),Pe}function Gn(S){if(S.uniformsList===null){let A=S.currentProgram.getUniforms();S.uniformsList=oa.seqWithValue(A.seq,S.uniforms)}return S.uniformsList}function li(S,A){let F=J.get(S);F.outputColorSpace=A.outputColorSpace,F.batching=A.batching,F.batchingColor=A.batchingColor,F.instancing=A.instancing,F.instancingColor=A.instancingColor,F.instancingMorph=A.instancingMorph,F.skinning=A.skinning,F.morphTargets=A.morphTargets,F.morphNormals=A.morphNormals,F.morphColors=A.morphColors,F.morphTargetsCount=A.morphTargetsCount,F.numClippingPlanes=A.numClippingPlanes,F.numIntersection=A.numClipIntersection,F.vertexAlphas=A.vertexAlphas,F.vertexTangents=A.vertexTangents,F.toneMapping=A.toneMapping}function Ai(S,A,F,k,q){A.isScene!==!0&&(A=ct),ne.resetTextureUnits();let ge=A.fog,xe=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?A.environment:null,Pe=pe===null?C.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Kt.workingColorSpace,He=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,tt=R.get(k.envMap||xe,He),Mt=k.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,bt=!!F.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),et=!!F.morphAttributes.position,Ft=!!F.morphAttributes.normal,fn=!!F.morphAttributes.color,ot=Ls;k.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(ot=C.toneMapping);let xt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,zt=xt!==void 0?xt.length:0,Ke=J.get(k),Vn=E.state.lights;if(ve===!0&&(qe===!0||S!==re)){let Wt=S===re&&k.id===ee;N.setState(k,S,Wt)}let Z=!1,j=!1;k.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Vn.state.version||q.isBatchedMesh&&Ke.batching===!1||!q.isBatchedMesh&&Ke.batching===!0||q.isBatchedMesh&&Ke.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ke.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ke.instancing===!1||!q.isInstancedMesh&&Ke.instancing===!0||q.isSkinnedMesh&&Ke.skinning===!1||!q.isSkinnedMesh&&Ke.skinning===!0||q.isInstancedMesh&&Ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ke.instancingMorph===!1&&q.morphTexture!==null||Ke.envMap!==tt||k.fog===!0&&Ke.fog!==ge||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==N.numPlanes||Ke.numIntersection!==N.numIntersection)||Ke.vertexAlphas!==Mt||Ke.vertexTangents!==bt||Ke.morphTargets!==et||Ke.morphNormals!==Ft||Ke.morphColors!==fn||Ke.morphTargetsCount!==zt||Ke.numLightProbeGrids!==je(E.state.lightProbeGridArray)?Z=!0:(Ke.outputColorSpace!==Pe||Ke.toneMapping!==ot)&&(j=!0):(Z=!0,Ke.__version=k.version);let be=Ke.currentProgram;(Z===!0||j===!0)&&(be=j===!0?On(k,A,q,Pe,ot):en(k,A,q),U&&k.isNodeMaterial&&U.onUpdateProgram(k,be,Ke));let Ie=!1,lt=!1,St=!1,it=be.getUniforms(),Ct=Ke.uniforms;if(Fe.useProgram(be.program)&&(Ie=!0,lt=!0,St=!0),k.id!==ee&&(ee=k.id,lt=!0),Ie||re!==S){Fe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),it.setValue(z,"projectionMatrix",S.projectionMatrix),it.setValue(z,"viewMatrix",S.matrixWorldInverse);let mn=it.map.cameraPosition;mn!==void 0&&mn.setValue(z,$e.setFromMatrixPosition(S.matrixWorld)),ut.logarithmicDepthBuffer&&it.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&it.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),re!==S&&(re=S,lt=!0,St=!0)}if(Ke.needsLights&&(Vn.state.sunShadowMap.length>0&&it.setValue(z,"sunShadowMap",Vn.state.sunShadowMap,ne),Vn.state.directionalShadowMap.length>0&&it.setValue(z,"directionalShadowMap",Vn.state.directionalShadowMap,ne),Vn.state.spotShadowMap.length>0&&it.setValue(z,"spotShadowMap",Vn.state.spotShadowMap,ne),Vn.state.pointShadowMap.length>0&&it.setValue(z,"pointShadowMap",Vn.state.pointShadowMap,ne)),q.isSkinnedMesh){it.setOptional(z,q,"bindMatrix"),it.setOptional(z,q,"bindMatrixInverse");let Wt=q.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),it.setValue(z,"boneTexture",Wt.boneTexture,ne))}q.isBatchedMesh&&(it.setOptional(z,q,"batchingTexture"),it.setValue(z,"batchingTexture",q._matricesTexture,ne),it.setOptional(z,q,"batchingIdTexture"),it.setValue(z,"batchingIdTexture",q._indirectTexture,ne),it.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&it.setValue(z,"batchingColorTexture",q._colorsTexture,ne));let pn=F.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&H.update(q,F,be),(lt||Ke.receiveShadow!==q.receiveShadow)&&(Ke.receiveShadow=q.receiveShadow,it.setValue(z,"receiveShadow",q.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&A.environment!==null&&(Ct.envMapIntensity.value=A.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=fE()),lt){if(it.setValue(z,"toneMappingExposure",C.toneMappingExposure),Ke.needsLights&&ke(Ct,St),ge&&k.fog===!0&&ae.refreshFogUniforms(Ct,ge),ae.refreshMaterialUniforms(Ct,k,_e,Ne,E.state.transmissionRenderTarget[S.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Wt=M,mn=0;for(let It of E.state.lightProbeGridArray)It.texture!==null&&(Wt.textures[mn]=It.texture,Wt.min[mn]=It.boundingBox.min,Wt.max[mn]=It.boundingBox.max,Wt.resolution[mn]=It.resolution,mn++);for(let It in Wt)Wt[It].length=mn;Ct.probesSH.value=Wt.textures,Ct.probesMin.value=Wt.min,Ct.probesMax.value=Wt.max,Ct.probesResolution.value=Wt.resolution}oa.upload(z,Gn(Ke),Ct,ne)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(oa.upload(z,Gn(Ke),Ct,ne),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&it.setValue(z,"center",q.center),it.setValue(z,"modelViewMatrix",q.modelViewMatrix),it.setValue(z,"normalMatrix",q.normalMatrix),it.setValue(z,"modelMatrix",q.matrixWorld),k.uniformsGroups!==void 0){let Wt=k.uniformsGroups;for(let mn=0,It=Wt.length;mn<It;mn++){let qn=Wt[mn];Oe.update(qn,be),Oe.bind(qn,be)}}return be}function ke(S,A){S.ambientLightColor.needsUpdate=A,S.lightProbe.needsUpdate=A,S.sunLights.needsUpdate=A,S.sunLightShadows.needsUpdate=A,S.directionalLights.needsUpdate=A,S.directionalLightShadows.needsUpdate=A,S.pointLights.needsUpdate=A,S.pointLightShadows.needsUpdate=A,S.spotLights.needsUpdate=A,S.spotLightShadows.needsUpdate=A,S.rectAreaLights.needsUpdate=A,S.hemisphereLights.needsUpdate=A}function te(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(S,A,F){let k=J.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),J.get(S.texture).__webglTexture=A,J.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:F,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,A){let F=J.get(S);F.__webglFramebuffer=A,F.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(S,A=0,F=0){pe=S,ie=A,X=F;let k=null,q=!1,ge=!1;if(S){let Pe=J.get(S);if(Pe.__useDefaultFramebuffer!==void 0){Fe.bindFramebuffer(z.FRAMEBUFFER,Pe.__webglFramebuffer),ce.copy(S.viewport),Ve.copy(S.scissor),Xe=S.scissorTest,Fe.viewport(ce),Fe.scissor(Ve),Fe.setScissorTest(Xe),ee=-1;return}else if(Pe.__webglFramebuffer===void 0)ne.setupRenderTarget(S);else if(Pe.__hasExternalTextures)ne.rebindTextures(S,J.get(S.texture).__webglTexture,J.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Mt=S.depthTexture;if(Pe.__boundDepthTexture!==Mt){if(Mt!==null&&J.has(Mt)&&(S.width!==Mt.image.width||S.height!==Mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(S)}}let He=S.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(ge=!0);let tt=J.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(tt[A])?k=tt[A][F]:k=tt[A],q=!0):S.samples>0&&ne.useMultisampledRTT(S)===!1?k=J.get(S).__webglMultisampledFramebuffer:Array.isArray(tt)?k=tt[F]:k=tt,ce.copy(S.viewport),Ve.copy(S.scissor),Xe=S.scissorTest}else ce.copy(Be).multiplyScalar(_e).floor(),Ve.copy(Ye).multiplyScalar(_e).floor(),Xe=Qe;if(F!==0&&(k=W),Fe.bindFramebuffer(z.FRAMEBUFFER,k)&&Fe.drawBuffers(S,k),Fe.viewport(ce),Fe.scissor(Ve),Fe.setScissorTest(Xe),q){let Pe=J.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+A,Pe.__webglTexture,F)}else if(ge){let Pe=A;for(let He=0;He<S.textures.length;He++){let tt=J.get(S.textures[He]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+He,tt.__webglTexture,F,Pe)}}else if(S!==null&&F!==0){let Pe=J.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pe.__webglTexture,F)}ee=-1};function Y(S){let A=J.get(S);return(A.__readFormat!==S.format||A.__readType!==S.type)&&(A.__readFormat=S.format,A.__readType=S.type,A.__formatReadable=ut.textureFormatReadable(S.format),A.__typeReadable=ut.textureTypeReadable(S.type)),A}this.readRenderTargetPixels=function(S,A,F,k,q,ge,xe,Pe=0){if(!(S&&S.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=J.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(He=He[xe],Array.isArray(He)&&(He=He[0])),He){Fe.bindFramebuffer(z.FRAMEBUFFER,He);try{let tt=S.textures[Pe],Mt=tt.format,bt=tt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe);let et=Y(tt);if(et.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=S.width-k&&F>=0&&F<=S.height-q&&z.readPixels(A,F,k,q,ye.convert(Mt),ye.convert(bt),ge)}finally{let tt=pe!==null?J.get(pe).__webglFramebuffer:null;Fe.bindFramebuffer(z.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(S,A,F,k,q,ge,xe,Pe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=J.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(He=He[xe],Array.isArray(He)&&(He=He[0])),He)if(A>=0&&A<=S.width-k&&F>=0&&F<=S.height-q){Fe.bindFramebuffer(z.FRAMEBUFFER,He);let tt=S.textures[Pe],Mt=tt.format,bt=tt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe);let et=Y(tt);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ft),z.bufferData(z.PIXEL_PACK_BUFFER,ge.byteLength,z.STREAM_READ),z.readPixels(A,F,k,q,ye.convert(Mt),ye.convert(bt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let fn=pe!==null?J.get(pe).__webglFramebuffer:null;Fe.bindFramebuffer(z.FRAMEBUFFER,fn);let ot=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await j0(z,ot,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ft),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ge),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ft),z.deleteSync(ot),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,A=null,F=0){let k=Math.pow(2,-F),q=Math.floor(S.image.width*k),ge=Math.floor(S.image.height*k),xe=A!==null?A.x:0,Pe=A!==null?A.y:0;ne.setTexture2D(S,0),z.copyTexSubImage2D(z.TEXTURE_2D,F,0,0,xe,Pe,q,ge),Fe.unbindTexture()},this.copyTextureToTexture=function(S,A,F=null,k=null,q=0,ge=0){let xe,Pe,He,tt,Mt,bt,et,Ft,fn,ot=S.isCompressedTexture?S.mipmaps[ge]:S.image;if(F!==null)xe=F.max.x-F.min.x,Pe=F.max.y-F.min.y,He=F.isBox3?F.max.z-F.min.z:1,tt=F.min.x,Mt=F.min.y,bt=F.isBox3?F.min.z:0;else{let it=Math.pow(2,-q);xe=Math.floor(ot.width*it),Pe=Math.floor(ot.height*it),S.isDataArrayTexture?He=ot.depth:S.isData3DTexture?He=Math.floor(ot.depth*it):He=1,tt=0,Mt=0,bt=0}k!==null?(et=k.x,Ft=k.y,fn=k.z):(et=0,Ft=0,fn=0);let xt=ye.convert(A.format),zt=ye.convert(A.type),Ke;A.isData3DTexture?(ne.setTexture3D(A,0),Ke=z.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(ne.setTexture2DArray(A,0),Ke=z.TEXTURE_2D_ARRAY):(ne.setTexture2D(A,0),Ke=z.TEXTURE_2D),Fe.activeTexture(z.TEXTURE0),Fe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,A.flipY),Fe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),Fe.pixelStorei(z.UNPACK_ALIGNMENT,A.unpackAlignment);let Vn=Fe.getParameter(z.UNPACK_ROW_LENGTH),Z=Fe.getParameter(z.UNPACK_IMAGE_HEIGHT),j=Fe.getParameter(z.UNPACK_SKIP_PIXELS),be=Fe.getParameter(z.UNPACK_SKIP_ROWS),Ie=Fe.getParameter(z.UNPACK_SKIP_IMAGES);Fe.pixelStorei(z.UNPACK_ROW_LENGTH,ot.width),Fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ot.height),Fe.pixelStorei(z.UNPACK_SKIP_PIXELS,tt),Fe.pixelStorei(z.UNPACK_SKIP_ROWS,Mt),Fe.pixelStorei(z.UNPACK_SKIP_IMAGES,bt);let lt=S.isDataArrayTexture||S.isData3DTexture,St=A.isDataArrayTexture||A.isData3DTexture;if(S.isDepthTexture){let it=J.get(S),Ct=J.get(A),pn=J.get(it.__renderTarget),Wt=J.get(Ct.__renderTarget);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,pn.__webglFramebuffer),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let mn=0;mn<He;mn++)lt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,J.get(S).__webglTexture,q,bt+mn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,J.get(A).__webglTexture,ge,fn+mn)),z.blitFramebuffer(tt,Mt,tt+xe,Mt+Pe,et,Ft,et+xe,Ft+Pe,z.DEPTH_BUFFER_BIT,z.NEAREST);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||S.isRenderTargetTexture||J.has(S)){let it=J.get(S),Ct=J.get(A);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,I),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let pn=0;pn<He;pn++)lt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,it.__webglTexture,q,bt+pn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,it.__webglTexture,q),St?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.__webglTexture,ge,fn+pn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ct.__webglTexture,ge),q!==0?z.blitFramebuffer(tt,Mt,tt+xe,Mt+Pe,et,Ft,et+xe,Ft+Pe,z.COLOR_BUFFER_BIT,z.NEAREST):St?z.copyTexSubImage3D(Ke,ge,et,Ft,fn+pn,tt,Mt,xe,Pe):z.copyTexSubImage2D(Ke,ge,et,Ft,tt,Mt,xe,Pe);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else St?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Ke,ge,et,Ft,fn,xe,Pe,He,xt,zt,ot.data):A.isCompressedArrayTexture?z.compressedTexSubImage3D(Ke,ge,et,Ft,fn,xe,Pe,He,xt,ot.data):z.texSubImage3D(Ke,ge,et,Ft,fn,xe,Pe,He,xt,zt,ot):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ge,et,Ft,xe,Pe,xt,zt,ot.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ge,et,Ft,ot.width,ot.height,xt,ot.data):z.texSubImage2D(z.TEXTURE_2D,ge,et,Ft,xe,Pe,xt,zt,ot);Fe.pixelStorei(z.UNPACK_ROW_LENGTH,Vn),Fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Z),Fe.pixelStorei(z.UNPACK_SKIP_PIXELS,j),Fe.pixelStorei(z.UNPACK_SKIP_ROWS,be),Fe.pixelStorei(z.UNPACK_SKIP_IMAGES,Ie),ge===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&z.generateMipmap(Ke),Fe.unbindTexture()},this.initRenderTarget=function(S){J.get(S).__webglFramebuffer===void 0&&ne.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ne.setTextureCube(S,0):S.isData3DTexture?ne.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ne.setTexture2DArray(S,0):ne.setTexture2D(S,0),Fe.unbindTexture()},this.resetState=function(){ie=0,X=0,pe=null,Fe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Kt._getUnpackColorSpace()}};var pE=Math.PI*2,pu=()=>({y:0,x:0,rx:0,ry:0,rz:0,sq:0,t:[0,0,0],tp:[0,0,0],h:[0,0,0],hp:[0,0,0],lh:[-.56,.06,.1],rh:[.56,.06,.1],lhs:"t",rhs:"t",le:[-1,0,-.5],re:[1,0,-.5],lf:[-.23,.12,.07],rf:[.23,.12,.07],lfr:[0,-.2,0],rfr:[0,.2,0],lk:[-.2,.3,1],rk:[.2,.3,1],point:0}),$n=n=>e=>{let t=(e%4+4)%4,i=(o,a=0)=>Math.sin(pE*(o*t/4+a)),s=o=>{let a=o*t/4%1;return 4*a*(1-a)},r=(o,a)=>{let l=Math.min(1,Math.max(0,(t-o)/(a-o)));return l*l*(3-2*l)};return Object.assign(pu(),n({t,S:i,hop:s,ease:r}))},ca=[{id:"happy",name:"Happy",face:{eyes:"arc",mouth:"open"},fx:["sparkL"],pose:$n(({S:n})=>({sq:.025*n(4),h:[.02*n(4),0,.09*n(2)],t:[0,0,.04*n(2)],hp:[0,.015*n(4,-.1),0],lh:[-.58-.04*n(2),.09+.05*n(4),.1],rh:[.58-.04*n(2),.09+.05*n(4),.1]}))},{id:"excited",name:"Excited",face:{eyes:"chev",mouth:"laugh"},fx:["sparkR","waves"],pose:$n(({S:n,hop:e})=>{let t=e(5),i=Math.min(1,t*1.6);return{y:.5*t,sq:.1*t-.1*Math.max(0,1-t*4),rz:.06*n(2.5*2/5*1),h:[-.06,0,-.1+.06*n(5)],t:[-.05,0,.03*n(5)],lh:[-.76,.66+.1*n(10),.46],rh:[.76,.66+.1*n(10,.5),.46],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12-.05*i,.1+.16*i],rf:[.28,.12+.05*i,.05-.1*i],lfr:[-.75*i,-.2,0],rfr:[.5*i,.25,0]}})},{id:"laughing",name:"Laughing",face:{eyes:"chev",mouth:"laugh"},fx:["sparkL","sparkR"],pose:$n(({S:n})=>({tp:[0,-.15+.02*n(12),-.05],t:[-.16+.05*n(12),0,.05*n(2)],rz:.05*n(2),sq:.02*n(12,.25),h:[-.16+.07*n(12,.1),0,.22+.06*n(2)],hp:[0,.02*n(12),0],lh:[-.5,-.02,.28],rh:[.1,.22+.03*n(12),.5],re:[1,-.2,.2],lf:[-.3,.2,.52],rf:[.32,.2+.04*Math.max(0,n(6)),.52],lfr:[-1.25,-.25,0],rfr:[-1.25,.25,0]}))},{id:"winking",name:"Winking",face:{eyes:"wink",mouth:"smile"},fx:["sparkPoint"],pose:$n(({S:n})=>({sq:.015*n(4),t:[0,.1,-.04],h:[.02,.08,-.1+.05*n(2)],rh:[.8,.42+.03*n(4),.45],re:[.6,-1,0],point:1,lh:[-.56,.08,.08]}))},{id:"cool",name:"Cool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:["star"],pose:$n(({S:n})=>({sq:.012*n(2),t:[-.06,0,.02*n(2)],h:[-.04+.05*n(4),.1*n(1),.06],lh:[.2,.3,.46],rh:[-.22,.36,.56],le:[-1,-1.1,.6],re:[1,-1.1,.7],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*n(4),.3,0]}))},{id:"thinking",name:"Thinking",face:{eyes:"round",mouth:"hmm",look:[26,-34]},fx:["question"],pose:$n(({S:n})=>({sq:.012*n(2),t:[.03,0,.03],h:[0,.1+.06*n(1),.16+.04*n(1,.2)],rh:[.12+.02*n(4),-.62,.6],rhs:"h",re:[.9,-.9,.2],lh:[.12,.22,.5],le:[-1,-.4,.3],rfr:[-.15-.15*n(4),.25,0]}))},{id:"curious",name:"Curious",face:{eyes:"round",mouth:"o",look:[10,-8]},fx:["sparkR"],pose:$n(({S:n})=>({tp:[0,-.04,-.28],t:[.62,0,.03*n(2)],h:[-.02+.03*n(2),.14*n(1),.17*n(1,.12)],hp:[0,-.02+.015*n(4),.02],lh:[-.24,.15,.55],rh:[.24,.15,.55],lhs:"r",rhs:"r",le:[-1,0,0],re:[1,0,0],lf:[-.4,.12,-.15],rf:[.4,.12,-.15],lfr:[0,-.5,0],rfr:[0,.5,0]}))},{id:"surprised",name:"Surprised",face:{eyes:"big",mouth:"gasp"},fx:["exclaim"],pose:$n(({S:n,hop:e})=>{let t=e(2)**3;return{y:.1*t,sq:.04*t,t:[-.08,0,0],h:[-.05,0,.02*n(16)],hp:[0,.03,0],lh:[-.47,-.52+.01*n(16),.72],rh:[.47,-.52+.01*n(16),.72],lhs:"h",rhs:"h",le:[-1,-.7,.3],re:[1,-.7,.3]}})},{id:"angry",name:"Angry",face:{eyes:"angry",mouth:"frown"},fx:["cloud"],pose:$n(({S:n})=>{let e=Math.max(0,n(4))**2;return{sq:-.02+.01*n(16),x:.008*n(24),t:[.1,0,.02*n(24)],h:[.12,.02*n(24),-.05*n(2)],hp:[0,-.04,.02],lh:[-.62,0+.04*n(4),.16],rh:[.62,0-.04*n(4),.16],le:[-1,.5,-.5],re:[1,.5,-.5],lf:[-.28,.12,.09],rf:[.28,.12+.16*e,.1],rfr:[-.3*e,.2,0]}})},{id:"sad",name:"Sad",face:{eyes:"closed",mouth:"frown"},fx:["tear"],pose:$n(({S:n})=>({tp:[0,-.16,-.12],t:[.16,0,0],sq:.012*n(2),h:[.2+.03*n(2),.04*n(1),.02],hp:[0,-.03,.02],lh:[-.12,.36,.56],rh:[.13,.33,.6],lhs:"r",rhs:"r",le:[-1,.2,.2],re:[1,.2,.2],lf:[-.17,.12,.42],rf:[.17,.12,.42],lfr:[0,-.1,0],rfr:[0,.1,0],lk:[0,1,.8],rk:[0,1,.8]}))},{id:"sleepy",name:"Sleepy",face:{eyes:"closed",mouth:"sleep"},fx:["zzz"],pose:$n(({S:n})=>({x:-.02,tp:[.62,.07+.012*n(1),-.1],t:[.25,0,1.28],sq:.018*n(1),h:[.02,0,.14+.02*n(1)],hp:[-.46,-.33+.02*n(1,-.1),.15],lh:[-.12,.14,.86],rh:[.8,.3,.36],lhs:"r",rhs:"r",le:[1,.2,.6],re:[0,.6,1],lf:[1.06,.16,.22],rf:[1.1,.16,-.16],lfr:[.5,1.3,0],rfr:[.5,1.5,0],lk:[0,0,1],rk:[0,1,0]}))},{id:"love",name:"In Love",face:{eyes:"heart",mouth:"smile"},fx:["hearts"],pose:$n(({S:n})=>({sq:.02*n(4),rz:.04*n(2),t:[0,0,.05*n(2)],h:[.03,.05*n(1),.12*n(2,.05)],lh:[-.38,-.56,.72],rh:[.38,-.56,.72],lhs:"h",rhs:"h",le:[-1,-.8,.2],re:[1,-.8,.2],rf:[.22,.12+.05*Math.max(0,n(2)),.05]}))},{id:"celebrating",name:"Celebrating",face:{eyes:"arc",mouth:"open"},props:["hat"],fx:["confetti"],pose:$n(({S:n,hop:e})=>{let t=e(4),i=n(2),s=Math.max(0,i),r=Math.max(0,-i);return{y:.26*t,sq:.06*t-.07*Math.max(0,1-t*4),rz:.1*i,ry:.25*n(1),t:[-.03,0,.06*i],h:[-.03,0,-.13*i],lh:[-.76,.56+.16*n(4),.44],rh:[.76,.56+.16*n(4,.5),.44],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.25,.12+.1*s,.07+.26*s],rf:[.25,.12+.1*r,.07+.26*r],lfr:[-.8*s,-.2,0],rfr:[-.8*r,.2,0]}})},{id:"working",name:"Coding",face:{eyes:"focus",mouth:"flat",look:[0,26]},props:["laptop"],fx:[],pose:$n(({S:n})=>({ry:-.5,tp:[0,-.15,-.16],t:[.14,0,0],sq:.008*n(2),h:[.08+.02*n(8),.18+.09*n(1),.03*n(2)],lh:[-.22,.2+.035*n(16),.66],rh:[.22,.2+.035*n(16,.5),.66],lhs:"r",rhs:"r",le:[-1,.2,0],re:[1,.2,0],lf:[-.42,.14,.3],rf:[.42,.14,.3],lfr:[-.3,-.6,0],rfr:[-.3,.6,0]}))},{id:"charging",name:"Charging",face:{eyes:"battery",mouth:"none"},props:["cable"],fx:["sparkR"],pose:$n(({S:n})=>({sq:.022*n(2),h:[.02*n(2),.04*n(1),.03*n(2,.1)],hp:[0,.015*n(2),0],lh:[-.56,.07+.02*n(2),.08],rh:[.56,.07+.02*n(2),.08]}))}],mu=[{id:"wave",face:{eyes:"round",mouth:"smile"},fx:["sparkL"],pose:$n(({S:n,hop:e})=>({y:.05*e(4),sq:.03*n(4),rz:.04,t:[0,0,.1+.03*n(2)],h:[0,-.04,.1+.04*n(2)],rh:[.84+.2*n(6),.8-.1*n(6),.42],re:[1,-1.2,0],lh:[-.6,.1+.03*n(4),.12]}))},{id:"juggle",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:$n(({S:n})=>({sq:.025*n(8),t:[-.03,0,.04*n(4)],h:[-.05+.03*n(8),.07*n(2),.08*n(4)],lh:[-.66,.2+.1*n(8),.44],rh:[.66,.2+.1*n(8,.5),.44],le:[-1,-.6,-.3],re:[1,-.6,-.3],lf:[-.28,.12,.09],rf:[.28,.12,.09],rfr:[-.12-.12*n(8),.3,0]}))},{id:"leap",face:{eyes:"arc",mouth:"laugh"},fx:[],pose:$n(({S:n})=>({sq:.05,h:[-.06,0,.04*n(4)],lh:[-.8,.62,.4],rh:[.8,.62,.4],le:[-1,-1.2,0],re:[1,-1.2,0],lf:[-.28,.2,.28],rf:[.28,.14,-.12],lfr:[-.6,-.2,0],rfr:[.6,.2,0]}))},{id:"toss",face:{eyes:"round",mouth:"open"},fx:[],pose:n=>{let e=Math.min(1,n/.22),t=Math.min(1,Math.max(0,(n-.2)/.22)),i=t*t*(3-2*t);return Object.assign(pu(),{y:.1*Math.sin(Math.PI*t),sq:-.06*e*(1-t)+.05*t,ry:.2,t:[-.08*e+.2*i,.25*i-.1*e,.04],h:[.02,.1,.04],rh:[.7-.05*e+.15*i,.75*e-.3*i,.3+.35*i],re:[1,-1,0],lh:[-.62,.1+.2*i,.1]})}},{id:"present",face:{eyes:"round",mouth:"smile"},fx:["sparkR"],pose:$n(({S:n})=>({ry:.28,sq:.02*n(4),t:[0,.15,-.06],h:[-.04,.12,-.05+.04*n(2)],rh:[.84+.04*n(4),.46+.1*n(4),.4],re:[.8,-1,0],point:1,lh:[-.6,.14+.04*n(4),.14]}))}],zm=$n(({S:n})=>({tp:[0,-.12+.02*n(4),0],ry:.3,t:[.04,.1,-.08+.05*n(2)],sq:.015*n(4),h:[0,.1,.06-.05*n(2)],lh:[-.84,.36+.14*n(2),.12],rh:[.84,.36-.14*n(2),.3],le:[-1,-.6,0],re:[1,-.6,0],lf:[-.42,.12,0],rf:[.42,.12,.06],lfr:[0,-.5,0],rfr:[0,.5,0],lk:[-.7,.3,.8],rk:[.7,.3,.8]}));mu.push({id:"surf",face:{eyes:"round",mouth:"open"},fx:[],pose:zm},{id:"surfcool",face:{eyes:"none",mouth:"smile"},props:["glasses"],fx:[],pose:zm});mu.push({...ca.find(n=>n.id==="celebrating"),id:"win",props:[],fx:["sparkL","sparkR"]});var Cf={happy:["#1e7ccb","#5ae1ff",1],excited:["#7b3fe4","#d9a6ff",5],laughing:["#0d8a7b","#8dffd8",3],winking:["#9a3bb5","#ffb0f2",1.5],cool:["#34507a","#7fd4ff",.7],thinking:["#6a43b5","#b9a5ff",.6],curious:["#4c5fd6","#a9c4ff",1.2],surprised:["#c4412f","#ffc2a0",6],angry:["#b3161f","#ff7a5c",4],sad:["#3f6180","#9cc3dd",.25],sleepy:["#2a3590","#8c93ff",.2],love:["#b0305f","#ffa6cd",1.2],celebrating:["#ad2fb3","#ffc4f4",5],working:["#14634f","#5dffc0",.8],charging:["#2a8a35","#b6ff8a",2]};var mE={happy:["#d96c00","#ffd65c"],excited:["#e0312b","#ffb13d"],laughing:["#c9940a","#ffe98a"],winking:["#c93a4a","#ffb487"],cool:["#70412a","#ffb35c"],thinking:["#8f3d4f","#ffb48f"],curious:["#b8641a","#ffd48a"],surprised:["#d1263b","#ffc27a"],angry:["#a80f12","#ff6a3c"],sad:["#75564a","#dcae8c"],sleepy:["#57264a","#e08a6a"],love:["#bf2350","#ffa3a0"],celebrating:["#c22a78","#ffc46b"],working:["#6b3a12","#ffb03a"],charging:["#55851f","#e2ff8a"]},ni={blue:{brand:"#00b6d6",skin:"#00b6d6",sheen:1,coat:.22,film:!0,sole:"#0a86b4",dark:"#141c2e",glow:"#0b3550",glowE:"#3fe3ff",shine:"#bff4ff",shineE:"#8fe9ff",frame:"#232c44",frame2:"#4a5878",screen:"#05222e",screenE:"#19b9e6",slate:"#5a6886",gold:"#ffab00",goldE:"#ff9500",hatA:"#1177c9",hatB:"#59c8ff",ink:"#8df5ff",mouth:"#8df5ff",halo:"#12d6ff",bounce:"#1d8fc4",rim:"#9feaff",shade:["#04062e","#040526"],rays:Cf},orange:{brand:"#FF8303",skin:"#e87300",sheen:.2,coat:.1,film:!1,sole:"#a84a00",dark:"#26242a",glow:"#4a2006",glowE:"#ffa02e",shine:"#ffe9b0",shineE:"#ffc04d",frame:"#3a2f2a",frame2:"#6b5648",screen:"#2e1505",screenE:"#f08a19",slate:"#5c5a62",gold:"#ffb515",goldE:"#ff9500",hatA:"#e8391c",hatB:"#ff9a3c",ink:"#ffe68f",mouth:"#ffb84a",halo:"#ff9412",bounce:"#FF8303",rim:"#ffd9a0",shade:["#380306","#2a0206"],rays:Object.fromEntries(Object.entries(Cf).map(([n,e])=>[n,[...mE[n],e[2]]]))}};var gu=class extends Bn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Jt;e.deleteAttribute("uv");let t=new Gt({side:Qn}),i=new Gt,s=new os(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Me(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Xn(e,i,6),a=new Zt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Me(e,ha(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Me(e,ha(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Me(e,ha(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Me(e,ha(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Me(e,ha(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Me(e,ha(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ha(n){return new pl({color:0,emissive:16777215,emissiveIntensity:n})}var En=null,Nl=null,Pf=0,gE=700;function km(){En=new uu({antialias:!0,alpha:!0,canvas:document.createElement("canvas")}),En.setPixelRatio(1),En.setSize(2,2,!1),En.debug.checkShaderErrors=!1,En.toneMapping=vl,En.shadowMap.enabled=!0,En.shadowMap.type=to;let n=new gu,e=new aa(En);Nl=e.fromScene(n,.04).texture,n.dispose(),e.dispose(),En.setScissorTest(!0)}function Gm(n,e,t,i){En||km(),n.environment??=Nl;let s=En.domElement;(s.width<t||s.height<i)&&En.setSize(Math.max(s.width,t),Math.max(s.height,i),!1),En.setViewport(0,0,t,i),En.setScissor(0,0,t,i),En.setClearColor(0,0),En.clear(),En.render(n,e);let r=document.createElement("canvas");return r.width=t,r.height=i,r.getContext("2d").drawImage(s,0,s.height-i,t,i,0,0,t,i),r.toDataURL("image/png")}function Ii(n){En||km(),Pf++;let e=n.getContext("2d"),t=1,i=!1,s=!1,r=null,o={env:Nl,setPixelRatio(a){t=a},setSize(a,l){let c=Math.round(a*t),h=Math.round(l*t);n.width!==c&&(n.width=c),n.height!==h&&(n.height=h)},render(a,l){if(r=[a,l],!i||s)return;let c=n.width,h=n.height,u=En.domElement;(u.width<c||u.height<h)&&En.setSize(Math.max(u.width,c),Math.max(u.height,h),!1),En.setViewport(0,0,c,h),En.setScissor(0,0,c,h),En.render(a,l),e.clearRect(0,0,c,h),e.drawImage(u,0,u.height-h,c,h,0,0,c,h)},softStart(a,l){let c=[];a.traverse(f=>{f.visible||(c.push(f),f.visible=!0)});let h=En.compileAsync(a,l);c.forEach(f=>{f.visible=!1});let u=()=>{s||i||(i=!0,clearTimeout(d),r&&o.render(...r))},d=setTimeout(u,gE);h.then(u,u)},get ready(){return i},dispose(){s||(s=!0,--Pf||setTimeout(()=>{!Pf&&En&&(Nl.dispose(),En.dispose(),En=Nl=null)},2e3))}};return o}var Vm=(n,e,t)=>Math.max(e,Math.min(t,n)),Wm=34;function Xm(n){let e=new Le,t=new Le,i=new Le,s=new Le;e.add(t),t.add(i),i.add(s),n.object.position.y=-1.15,s.position.y=1.15,s.add(n.object);let r=0,o=0,a=0,l=0,c=0,h=0,u=1,d=null,f=null,g=!1,x=null,p={x:0,y:0},m=0,_=0,T=[];function M(E){o=Math.sqrt(2*Wm*Math.max(.05,E)),g=!0,l+=7}let w={root:e,mascot:n,get airborne(){return g},hop(E=.45,y){if(g){d=[E,y];return}l-=5,f=y??null,setTimeout(()=>M(E),70)},jump(E="celebrating"){g||(n.set("leap"),l-=6,f=E,h=1e-4,u=Math.random()<.5?-1:1,setTimeout(()=>M(1.25),90))},enter(E="wave",y=6){r=y,o=0,g=!0,f=E,n.set("leap",!0)},say(E){c=Math.max(c,E/1e3)},hush(){c=0},mood(E){g?f=E:n.set(E)},face(E){_=E},look(E,y){x=E==null?null:{x:E,y}},pointer(E,y){p.x=E,p.y=y},poke(){n.poke(),l+=4},onLand(E){T.push(E)},update(E,y){if(g&&(o-=Wm*E,r+=o*E,h&&(h=Math.min(1,h+E/.62)),r<=0&&o<0&&(r=0,g=!1,l-=Math.min(16,4+Math.abs(o)*.75),o=0,h=0,f&&(n.set(f),f=null),n.poke(),T.forEach(U=>U()),d))){let[U,W]=d;d=null,w.hop(U,W)}l+=-a*260*E,l*=Math.exp(-11*E),a=Vm(a+l*E,-.3,.3);let v=g?Vm(o/40,-.08,.12):0,P=a+v;t.position.y=r,i.scale.set(1-P*.5,1+P,1-P*.5);let C=h?h*h*(3-2*h):0;m+=(_-m)*(1-Math.exp(-6*E)),s.rotation.set(0,m+u*C*Math.PI*2,0),c=Math.max(0,c-E),n.talk(c>0);let D=x??p;n.lookAt(D.x,D.y),n.update(E,y)}};return w}function Ym(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),g=Math.pow(10,f),x=d*g;for(let m=0;m<r;m++){let _=i?i.getX(m):m,T="";for(let M=0,w=a.length;M<w;M++){let E=a[M],y=n.getAttribute(E),v=y.itemSize;for(let P=0;P<v;P++)T+=`${Math.trunc(y[u[P]](_)*g+x)},`}T in t?h.push(t[T]):(l.push(_),t[T]=o,h.push(o),o++)}let p=n.clone();for(let m in n.attributes)p.setAttribute(m,qm(n.attributes[m],l,c));for(let m in n.morphAttributes)p.morphAttributes[m]=n.morphAttributes[m].map(_=>qm(_,l,c));return p.setIndex(h),p}function qm(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var rn=(n=0,e=0,t=0)=>new O(n,e,t),Mn=(n,e,t)=>n+(e-n)*t,yE=n=>Math.min(1,Math.max(0,n)),Ir=(n,e,t)=>{let i=yE((t-n)/(e-n));return i*i*(3-2*i)},xE=n=>n*n*(3-2*n);function If(n,e){if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++){let[i,s]=n[t];if(e<=i){let[r,o]=n[t-1],a=(e-r)/(i-r);return Mn(o,s,xE(a))}}return n[n.length-1][1]}function Ul(n,e=96){let t=new ln(1,e,Math.round(e*.75));t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=Ym(t,1e-5);let i=t.attributes.position,s=rn();for(let r=0;r<i.count;r++){s.set(i.getX(r),i.getY(r),i.getZ(r)).normalize();let o=n(s);i.setXYZ(r,o.x,o.y,o.z)}return t.computeVertexNormals(),t}function Fl(n,e,t,i=40){let s=new ln(1,i,Math.round(i*.7));return s.scale(n,e,t),s}function ao(n,e=18){let t=[],i=[],s=n.length,r=rn(),o=rn(),a=rn(),l=rn();for(let h=0;h<s;h++){let u=n[h],d=n[Math.max(0,h-1)].p,f=n[Math.min(s-1,h+1)].p;r.copy(f).sub(d).normalize(),a.copy(u.n).normalize(),o.crossVectors(a,r).normalize(),a.crossVectors(r,o).normalize(),l.copy(u.p).addScaledVector(a,u.d*.55);for(let g=0;g<e;g++){let x=g/e*Math.PI*2;t.push(...l.clone().addScaledVector(o,Math.cos(x)*u.w).addScaledVector(a,Math.sin(x)*u.d).toArray())}}for(let h=0;h<s-1;h++)for(let u=0;u<e;u++){let d=h*e+u,f=h*e+(u+1)%e,g=d+e,x=f+e;i.push(d,f,g,f,x,g)}for(let[h,u]of[[0,-1],[s-1,1]]){let d=n[h],f=n[h-u].p,g=d.p.clone().add(d.p.clone().sub(f).setLength(Math.min(d.w,d.d)*.9)).addScaledVector(d.n.clone().normalize(),d.d*.55),x=t.length/3;t.push(...g.toArray());for(let p=0;p<e;p++){let m=h*e+p,_=h*e+(p+1)%e;u<0?i.push(x,_,m):i.push(x,m,_)}}let c=new Nt;return c.setAttribute("position",new pt(t,3)),c.setIndex(i),c.computeVertexNormals(),c}function Hl(n,e,t,i,s,r=64,o=96,a=0){let l=[],c=[],h=o+1;for(let d=0;d<=r;d++){let f=Mn(t,i,d/r),g=n(f)+(typeof a=="function"?a(f,0):a),[x,p]=s(f);for(let m=0;m<=o;m++){let _=Mn(x,p,m/o),T=typeof a=="function"?a(f,(_-x)/(p-x||1))-a(f,0):0;l.push(Math.sin(_)*(g+T),f,Math.cos(_)*(g+T)*e)}}for(let d=0;d<r;d++)for(let f=0;f<o;f++){let g=d*h+f,x=g+1,p=g+h,m=p+1;c.push(g,x,p,x,m,p)}let u=new Nt;return u.setAttribute("position",new pt(l,3)),u.setIndex(c),u.computeVertexNormals(),u}function Lr(n,e,t=!1,i=96){return new Mi(new Ln(n,t,"centripetal"),i,e,10,t)}function yu(n,e=48){return new Bi(n.map(([t,i])=>new De(t,i)),e)}function Lt(n,e,t,{pos:i,rot:s,scale:r}={}){let o=new Me(n,e);return i&&o.position.set(...i),s&&o.rotation.set(...s),r&&(typeof r=="number"?o.scale.setScalar(r):o.scale.set(...r)),o.castShadow=!0,o.receiveShadow=!0,t?.add(o),o}function Ei(n,e={}){return new Rt({color:n,roughness:.5,clearcoat:.25,clearcoatRoughness:.4,...e})}function xu(n,e,t={}){return new Rt({color:n,roughness:.68,sheen:.55,sheenColor:e,sheenRoughness:.55,...t})}var or=n=>Math.exp(-n*n),zl=(n,e)=>Math.sign(n)*Math.abs(n)**e,ii={skin:"#f7d3c0",blush:"#f2a994",inner:"#eeb3a0",hair:"#1f5ae6",orange:"#ff6b1c",lens:"#1c1416",navy:"#1d2263",navySheen:"#4c56a8",navyDk:"#181c55",shorts:"#1b205c",shoe:"#1f2568",sole:"#f6f4f0",clip:"#e4e4ea",strap:"#2a2a33",iris:"#3a2418",mouth:"#7a2a2c"},da=(n,e,t,i=.6,s=48)=>Ul(r=>rn(zl(r.x,i)*n,zl(r.y,i)*e,zl(r.z,i)*t),s);function ME(n,e,t,i,s,r,o=24,a=64){let l=[],c=[],h=[],u=a+1;for(let f=0;f<=o;f++){let g=Mn(t,i,f/o),x=n(g);for(let p=0;p<=a;p++){let m=Mn(s,r,p/a);l.push(Math.sin(m)*x,g,Math.cos(m)*x*e),c.push(p/a,f/o)}}for(let f=0;f<o;f++)for(let g=0;g<a;g++){let x=f*u+g;h.push(x,x+1,x+u,x+1,x+u+1,x+u)}let d=new Nt;return d.setAttribute("position",new pt(l,3)),d.setAttribute("uv",new pt(c,2)),d.setIndex(h),d.computeVertexNormals(),d}function $m(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Jm=2,_E=1.17,Km=.5,Uf=.49,vE=.47;function _u(n){let t=1-.08*Math.max(0,-n.y)**2.2,i=or((n.y+.38)/.28)*.045*Math.max(0,n.z+.3),s=n.z;return s>0&&(s*=.95),rn(n.x*t*Km*(1+i),n.y*Uf*(n.y<0?1.13:1),s*vE*t*(1+i*.6))}var Ff=n=>n>=0?Mn(.12,.42,Ir(0,1,n)):Mn(.12,-.46,Ir(0,1,-n)),EE=(()=>{let n=$m(7),e=[];return[[.26,12,.33,.3],[.66,10,.31,.31],[1.04,7,.21,.3],[1.38,3,.16,.32]].forEach(([i,s,r,o],a)=>{let l=Math.PI*2/s;for(let c=0;c<s;c++){let h=c*l+a*l*.5+.13+(n()-.5)*.12,u=i+(n()-.5)*.06,d=rn(Math.cos(u)*Math.sin(h),Math.sin(u),Math.cos(u)*Math.cos(h));d.y<Ff(Math.cos(h))+.07||e.push({d,h:r*(.88+n()*.24),w:o*(.92+n()*.16)})}}),e.push({d:rn(.05,1,-.08).normalize(),h:.15,w:.3}),e})();function jm(n){let e=Math.hypot(n.x,n.z)||1e-6,t=Ff(n.z/e);return Mn(-.06,.04+.045*Ir(-.2,1,n.y),Ir(t-.02,t+.07,n.y))}function bE(n){let e=Math.hypot(n.x,n.z)||1e-6,t=Ff(n.z/e),i=45,s=.14,r=Math.sqrt(1+s*s),o=r-s,a=0;for(let c of EE){let h=n.dot(c.d);if(h<Math.cos(c.w*1.02))continue;let u=Math.acos(Math.min(1,h))/c.w,d=(r-Math.sqrt(u*u+s*s))/o;d>0&&(a+=Math.exp(i*c.h*d**1.15)-1)}let l=a>0?Math.log(1+a)/i:0;return jm(n)+l*Ir(t-.15,t+.02,n.y)}var ls={Uw:1.08,Vh:.25,v0:-.01,Rx:.585,Rz:.55,kv:.55},Lf=(n,e)=>{let t=ls.kv*e*e;return rn(Math.sin(n)*(ls.Rx-t),e+ls.v0,Math.cos(n)*(ls.Rz-t))},Df=(n,e)=>rn(Math.sin(n)/ls.Rx,e*1.6,Math.cos(n)/ls.Rz).normalize();function Zm(n){let e=Math.cos(n),t=Math.sin(n),i=3.4,s=ls.Uw*zl(e,2/i),r=ls.Vh*zl(t,2/i)*(1-.1*(s/ls.Uw)**2);return t<0&&(r+=.11*or(s/.2)*Math.min(1,-t*1.6)),[s,r]}function SE(n){let e=n.attributes.position,t=n.index,i=96;n.computeBoundingBox();let{min:s,max:r}=n.boundingBox,o=i/(r.x-s.x),a=i/(r.y-s.y),l=Array.from({length:i*i},()=>[]),c=t?t.count/3:e.count/3,h=(T,M)=>t?t.getX(T*3+M):T*3+M,u=T=>Math.max(0,Math.min(i-1,T));for(let T=0;T<c;T++){let M=1/0,w=-1/0,E=1/0,y=-1/0;for(let v=0;v<3;v++){let P=h(T,v),C=e.getX(P),D=e.getY(P);M=Math.min(M,C),w=Math.max(w,C),E=Math.min(E,D),y=Math.max(y,D)}for(let v=u(Math.floor((E-s.y)*a));v<=u(Math.floor((y-s.y)*a));v++)for(let P=u(Math.floor((M-s.x)*o));P<=u(Math.floor((w-s.x)*o));P++)l[v*i+P].push(T)}let d=new Js,f=rn(),g=rn(),x=rn(),p=rn(),m=rn(),_=rn();return(T,M)=>{d.set(rn(T,M,3),rn(0,0,-1));let w=1/0;for(let E of l[u(Math.floor((M-s.y)*a))*i+u(Math.floor((T-s.x)*o))]){if(f.fromBufferAttribute(e,h(E,0)),g.fromBufferAttribute(e,h(E,1)),x.fromBufferAttribute(e,h(E,2)),!d.intersectTriangle(f,g,x,!0,p))continue;let y=3-p.z;y<w&&(w=y,m.copy(p),vs.getNormal(f,g,x,_))}return{p:m.clone(),n:_.clone()}}}function TE(n){let e=new Le;e.name="head",e.position.y=Jm,e.scale.setScalar(_E);let t=Ul(_u,128),i=t.attributes.position,s=[],r=new Se(ii.skin),o=new Se(ii.blush),a=new Se;for(let E=0;E<i.count;E++){let y=i.getX(E)/Km,v=i.getY(E)/Uf,C=i.getZ(E)>0?Math.max(or((y-.56)/.2)*or((v+.5)/.17),or((y+.56)/.2)*or((v+.5)/.17)):0;a.copy(r).lerp(o,Math.min(.6,C*.6)),s.push(a.r,a.g,a.b)}t.setAttribute("color",new pt(s,3));let l=n.skin.clone();l.vertexColors=!0,l.color.set("#ffffff");let c=Lt(t,l,e);c.name="skin";let h=Lt(Ul(E=>_u(E).addScaledVector(E,bE(E)),240),n.hair,e);h.name="hair";let u=SE(t),d=(E,y,v,P=28)=>Array.from({length:P+1},(C,D)=>E(Mn(y,v,D/P),D/P));for(let E of[-1,1]){let y=new Le;y.position.set(E*.45,-.27,-.03),y.rotation.set(0,E*-.35,E*-.1),y.scale.setScalar(.78),e.add(y),Lt(Fl(.08,.125,.115),n.skin,y,{pos:[E*.04,0,0]}),Lt(Fl(.035,.08,.07),n.inner,y,{pos:[E*.093,-.005,.01]})}let f=.105,g=.1,x=[],p=(E,y)=>{let v=f*Math.cos(E),P=Math.sin(E);if(P<=0)return[v,g*P];let C=v/f;return y?[v,(.09+.006*C)*P**.8]:[v,Math.max(.012,.052+.04*C)*P**.3]};for(let E of[-1,1]){let y=[E*.245,-.07],v=u(y[0],y[1]).p,P=new Le;P.position.copy(v),e.add(P);let C=(oe,Ce)=>u(y[0]+E*oe,y[1]+Ce),D=72,U=10,W=oe=>{let Ce=[],we=[],Ne=(_e,Ge,ft)=>{let{p:Be,n:Ye}=C(_e,Ge);Be.addScaledVector(Ye,.003+.03*Math.sqrt(Math.max(0,1-ft*ft))).sub(v),Ce.push(Be.x,Be.y,Be.z),we.push((E*_e/f+1)/2,(Ge+g)/(g+.095))};Ne(0,0,0);for(let _e=1;_e<=U;_e++)for(let Ge=0;Ge<D;Ge++){let ft=_e/U,[Be,Ye]=p(Ge/D*Math.PI*2,oe);Ne(Be*ft,Ye*ft,ft)}return{pos:Ce,uv:we}},I=[];for(let oe=0;oe<D;oe++)I.push(0,1+oe,1+(oe+1)%D);for(let oe=1;oe<U;oe++)for(let Ce=0;Ce<D;Ce++){let we=1+(oe-1)*D+Ce,Ne=1+(oe-1)*D+(Ce+1)%D;I.push(we,we+D,Ne,Ne,we+D,Ne+D)}E<0&&I.reverse();let G=W(!1),ie=W(!0),X=new Nt;X.setAttribute("position",new pt(G.pos,3)),X.setAttribute("uv",new pt(G.uv,2)),X.setIndex(I),X.computeVertexNormals();let pe=X.clone();pe.setAttribute("position",new pt(ie.pos,3)),pe.computeVertexNormals(),X.morphAttributes.position=[pe.attributes.position],X.morphAttributes.normal=[pe.attributes.normal];let ee=RE(),re=Lt(X,new Rt({map:ee,roughness:.1,clearcoat:1,clearcoatRoughness:.04}),P),ce=oe=>ao(Array.from({length:33},(Ce,we)=>{let[Ne,_e]=p(Mn(.02,Math.PI-.02,we/32),oe),{p:Ge,n:ft}=C(Ne*1.02,_e+.004);return Ge.addScaledVector(ft,.006).sub(v),{p:Ge,n:ft,w:.012+.004*Math.sin(we/32*Math.PI),d:.012}}),14),Ve=ce(!1);Ve.morphAttributes.position=[ce(!0).attributes.position];let Xe=Lt(Ve,n.lash,P);x.push({eye:P,tex:ee,morphs:[re,Xe]})}let m=[-1,1].map(E=>{let y=u(E*.25,.085).p,v=new Le;v.position.copy(y),e.add(v);let P=d((C,D)=>{let{p:U,n:W}=u(E*C,.085+.006*Math.sin(D*Math.PI));return U.sub(y),{p:U,n:W,w:.03*Math.min(1,Math.sin(D*Math.PI)*2.2+.25),d:.016}},.155,.345,24);return Lt(ao(P),n.brow,v),{sx:E,grp:v,y:y.y}});{let E=u(0,-.285);Lt(Fl(.04,.03,.03),n.skin,e,{pos:E.p.clone().addScaledVector(E.n,-.008).toArray()})}let _=Lt(ao(d(E=>{let{p:y,n:v}=u(E*.052,-.4+.016*(1-E*E));return{p:y,n:v,w:.0075,d:.006}},-1,1,20)),n.lip,e),T=wE(u,0,-.405,.15,.08,AE(),e);T.visible=!1;let M=new Le;M.position.copy(u(0,-.405).p),e.add(M),M.add(T),T.position.copy(M.position).negate();{let E=ls.Uw+.06,y=Math.PI*2-E,v=ls.v0,P=[];for(let C=0;C<=64;C++){let D=Mn(E,y,C/64),U=rn(Math.sin(D),v/Uf,Math.cos(D)).normalize(),W=_u(U).addScaledVector(U,Math.max(0,jm(U))),I=Math.hypot(W.x,W.z)+.016+.065*(or((D-E)/.22)+or((D-y)/.22)),G=rn(Math.sin(D),0,Math.cos(D));P.push({p:rn(Math.sin(D)*I,v,Math.cos(D)*I),n:G,w:.048,d:.012})}Lt(ao(P,12),n.strap,e)}let w=CE(n);return e.add(w.group),{head:e,eyes:x,brows:m,frown:_,grin:T,mouth:M,goggles:w}}function wE(n,e,t,i,s,r,o){let l=[],c=[],h=[];for(let d=0;d<=12;d++)for(let f=0;f<=12;f++){let{p:g,n:x}=n(e+(f/12-.5)*i,t+(d/12-.5)*s);g.addScaledVector(x,.003),l.push(g.x,g.y,g.z),c.push(f/12,d/12)}for(let d=0;d<12;d++)for(let f=0;f<12;f++){let g=d*13+f;h.push(g,g+1,g+12+1,g+1,g+12+2,g+12+1)}let u=new Nt;return u.setAttribute("position",new pt(l,3)),u.setAttribute("uv",new pt(c,2)),u.setIndex(h),u.computeVertexNormals(),Lt(u,new Rt({map:r,alphaTest:.5,roughness:.4,clearcoat:.4,polygonOffset:!0,polygonOffsetFactor:-2}),o)}function Hf(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new an(i);return s.colorSpace=jt,s.anisotropy=8,s}function RE(){let n=Hf(256,256,(e,t)=>{e.fillStyle="#fbf8f4",e.fillRect(0,0,t,t);let i=t*.5,s=t*.42,r=t*.42,o=t*.55,a=e.createRadialGradient(i,s+o*.3,0,i,s,o);a.addColorStop(0,"#4a2c1e"),a.addColorStop(.55,"#2a170f"),a.addColorStop(1,"#120906"),e.fillStyle=a,e.beginPath(),e.ellipse(i,s,r,o,0,0,Math.PI*2),e.fill(),e.fillStyle="#070303",e.beginPath(),e.ellipse(i,s+6,r*.5,o*.5,0,0,Math.PI*2),e.fill(),e.fillStyle="#fff",e.beginPath(),e.ellipse(i+r*.38,s+o*.05,r*.2,o*.15,-.5,0,Math.PI*2),e.fill(),e.globalAlpha=.8,e.beginPath(),e.ellipse(i-r*.4,s-o*.5,r*.08,o*.06,0,0,Math.PI*2),e.fill()});return n.wrapS=n.wrapT=is,n}function AE(){return Hf(256,128,n=>{n.beginPath(),n.moveTo(36,22),n.quadraticCurveTo(128,40,220,22),n.bezierCurveTo(212,92,170,120,128,120),n.bezierCurveTo(86,120,44,92,36,22),n.closePath(),n.fillStyle=ii.mouth,n.fill(),n.save(),n.clip(),n.fillStyle="#f07c84",n.beginPath(),n.ellipse(128,124,62,34,0,0,Math.PI*2),n.fill(),n.fillStyle="#fffaf6",n.beginPath(),n.moveTo(40,18),n.quadraticCurveTo(128,36,216,18),n.lineTo(214,34),n.quadraticCurveTo(128,54,42,34),n.fill(),n.restore()})}function CE(n){let e=new Le;e.name="goggles";let t=128,i=16,s=[],r=[],o=[],a=new Se,l=new Se("#0e0a0b"),c=new Se("#4a2e2a"),h=(g,x,p)=>{let m=Lf(g,x).addScaledVector(Df(g,x),.035*(1-p*p)-.006);s.push(m.x,m.y,m.z),a.copy(c).lerp(l,Ir(-.25,.22,x)),r.push(a.r,a.g,a.b)};h(0,0,0);for(let g=1;g<=i;g++)for(let x=0;x<t;x++){let p=g/i,[m,_]=Zm(x/t*Math.PI*2);h(m*p,_*p,p)}for(let g=0;g<t;g++)o.push(0,1+g,1+(g+1)%t);for(let g=1;g<i;g++)for(let x=0;x<t;x++){let p=1+(g-1)*t+x,m=1+(g-1)*t+(x+1)%t;o.push(p,p+t,m,m,p+t,m+t)}let u=new Nt;u.setAttribute("position",new pt(s,3)),u.setAttribute("color",new pt(r,3)),u.setIndex(o),u.computeVertexNormals();let d=Lt(u,n.lens,e);d.name="lens",d.castShadow=!1;let f=Array.from({length:t+3},(g,x)=>{let[p,m]=Zm(x/t*Math.PI*2);return{u:p,v:m,p:Lf(p,m),n:Df(p,m)}});Lt(ao(f.map(({p:g,n:x})=>({p:g,n:x,w:.05,d:.048})),20),n.frame,e);{let g=[],x=[],p=t+1;for(let _=0;_<=t;_++){let{p:T}=f[_],M=T.clone().normalize(),w=_u(M).multiplyScalar(.985);for(let E=0;E<=4;E++){let y=E/4,v=T.clone().lerp(w,y).addScaledVector(M,.02*Math.sin(y*Math.PI));g.push(v.x,v.y,v.z)}}for(let _=0;_<t;_++)for(let T=0;T<4;T++){let M=_*5+T,w=M+5;x.push(M,w,M+1,w,w+1,M+1)}let m=new Nt;m.setAttribute("position",new pt(g,3)),m.setIndex(x),m.computeVertexNormals(),Lt(m,n.frameBack,e)}for(let g of[-1,1]){let x=g*(ls.Uw+.035),p=Lf(x,0),m=Df(x,0),_=new Le;_.position.copy(p).addScaledVector(m,.004),_.lookAt(_.position.clone().add(m)),e.add(_),Lt(da(.038,.072,.045,.55,32),n.clip,_),Lt(da(.022,.05,.02,.5,24),n.strap,_,{pos:[0,0,.032]})}return{group:e,lens:d}}var ua=.78,Bl=n=>If([[.56,.392],[.68,.405],[.78,.42],[.95,.428],[1.12,.422],[1.24,.41],[1.32,.385],[1.39,.33],[1.45,.24],[1.5,.14]],n),Mu=(n,e,t=0)=>{let i=Bl(n)+t;return rn(Math.sin(e)*i,n,Math.cos(e)*i*ua)};function PE(n){let e=new Le;e.name="body";let t=new Le;t.name="torso",e.add(t);let i=r=>If([[1.26,0],[1.33,.32],[1.46,.6]],r);Lt(Hl(Bl,ua,.665,1.5,r=>[i(r),Math.PI*2-i(r)],72,128),n.hoodie,t),Lt(Hl(r=>Bl(.67)-.006-.012*Ir(.64,.56,r),ua,.56,.675,()=>[-Math.PI,Math.PI],10,288,(r,o)=>.004*Math.cos(o*Math.PI*2*72)),n.rib,t),Lt(Lr(Array.from({length:49},(r,o)=>Mu(.67,o/48*Math.PI*2,.002)),.012,!0),n.hoodie,t),Lt(Lr(Array.from({length:49},(r,o)=>Mu(.56,o/48*Math.PI*2,-.018)),.012,!0),n.rib,t),Lt(new $t(.13,.14,.32,32),n.skin,e,{pos:[0,1.46,.02]});{let r=[];for(let o=0;o<=64;o++){let a=Mn(.36,Math.PI*2-.36,o/64),l=Math.min(a,Math.PI*2-a),c=or(l/.75),h=rn(Math.sin(a)*.27*(1-.62*c),1.45+.05*(1-Math.cos(a))/2-.15*c,Mn(Math.cos(a)*.23-.02,.27,c));r.push({p:h,n:rn(Math.sin(a),.55,Math.cos(a)),w:.085+.02*(1-c),d:.07})}Lt(ao(r,20),n.hoodie,t),Lt(Ul(o=>rn(o.x*.29,o.y*.2-.04*o.z,o.z*.14),48),n.hoodie,t,{pos:[0,1.5,-.27],rot:[.45,0,0]})}for(let r of[-1,1]){let o=Array.from({length:14},(h,u)=>{let d=u/13,f=Mn(1.36,.99+(r>0?.01:0),d);return Mu(f,r*(.2-.025*d),.026+.045*(1-d)**3)});Lt(Lr(o,.017,!1,48),n.orange,t);let a=o[13],l=a.clone().sub(o[12]).normalize();Lt(new jn(.02,.045,6,16),n.aglet,t,{pos:a.clone().addScaledVector(l,.04).toArray()}).quaternion.setFromUnitVectors(rn(0,1,0),l)}Lt(ME(r=>Bl(r)+.003,ua,.99,1.23,-.64,.64),new Rt({map:IE(),alphaTest:.45,roughness:.6,sheen:.3,sheenColor:"#ffd2b0",polygonOffset:!0,polygonOffsetFactor:-2}),t);{let r=a=>Mn(.8,.52,(a-.7)/.25);Lt(Hl(a=>Bl(a)+.004,ua,.7,.95,a=>[-r(a),r(a)],16,48,(a,l)=>.016*Math.sin(l*Math.PI)**.4*Math.sin((a-.7)/.25*Math.PI)**.3),n.hoodie,t);let o=(a,l)=>Mu(a,l,.008);Lt(Lr(Array.from({length:25},(a,l)=>o(.95,Mn(-.52,.52,l/24))),.008),n.hoodie,t),Lt(Lr(Array.from({length:25},(a,l)=>o(.7,Mn(-.8,.8,l/24))),.008),n.hoodie,t);for(let a of[-1,1])Lt(Lr(Array.from({length:14},(l,c)=>{let h=Mn(.7,.95,c/13);return o(h,a*r(h))}),.011),n.hoodie,t)}Lt(Hl(()=>.375,ua,.46,.64,()=>[-Math.PI,Math.PI],4,64),n.shorts,e);for(let r of[-1,1]){let o=new Le;o.position.set(r*.175,0,0),e.add(o),Lt(yu([[.18,.37],[.182,.45],[.17,.56]],48),n.shorts,o,{scale:[1,1,.92]}),Lt(new kn(.179,.012,10,48),n.shorts,o,{pos:[0,.372,0],rot:[Math.PI/2,0,0],scale:[1,.92,1]});let a=r*1.25;Lt(Lr([rn(Math.sin(a)*.188,.37,Math.cos(a)*.188*.92),rn(Math.sin(a)*.19,.46,Math.cos(a)*.19*.92),rn(Math.sin(a)*.18,.56,Math.cos(a)*.18*.92)],.011,!1,12),n.orange,o),Lt(new $t(.085,.085,.16,24),n.skin,o,{pos:[0,.34,0]});let l=new Le;l.position.set(r*.015,0,.02),o.add(l),Lt(da(.17,.048,.245,.55),n.sole,l,{pos:[0,.048,.05]}),Lt(da(.158,.105,.22,.7),n.shoe,l,{pos:[0,.13,.055]}),Lt(new $t(.128,.138,.2,40),n.shoe,l,{pos:[0,.22,-.035]}),Lt(new kn(.122,.032,14,40),n.shoe,l,{pos:[0,.322,-.035],rot:[Math.PI/2,0,0]}),Lt(da(.07,.09,.03,.6,32),n.shoe,l,{pos:[0,.24,.1],rot:[-.3,0,0]});for(let[c,h]of[[.205,.128],[.255,.11]])Lt(new jn(.016,.12,6,12),n.orange,l,{pos:[0,c,h],rot:[-.3,0,Math.PI/2]});Lt(da(.03,.05,.015,.6,24),n.orange,l,{pos:[0,.31,-.168]})}let s=[-1,1].map(r=>{let o=new Le;o.position.set(r*.37,1.27,0),t.add(o),Lt(new ln(.14,28,18),n.hoodie,o),Lt(yu([[.137,.02],[.142,-.1],[.135,-.22],[.126,-.31]],32),n.hoodie,o);let a=new Le;a.position.y=-.3,o.add(a),Lt(new ln(.127,28,18),n.hoodie,a),Lt(yu([[.127,0],[.132,-.1],[.138,-.19],[.13,-.245],[.112,-.265]],32),n.hoodie,a);let l=new $t(.108,.104,.075,96,2),c=l.attributes.position;for(let u=0;u<c.count;u++){let d=c.getX(u),f=c.getZ(u),g=1+.035*Math.cos(Math.atan2(d,f)*30);c.setX(u,d*g),c.setZ(u,f*g)}l.computeVertexNormals(),Lt(l,n.rib,a,{pos:[0,-.29,0]});let h=new Le;h.position.y=-.33,a.add(h),Lt(Fl(.072,.085,.082),n.skin,h,{pos:[0,-.07,0]});for(let u=0;u<4;u++)Lt(new jn(.026,.06,6,12),n.skin,h,{pos:[r*-.038,-.045-u*.034,.012],rot:[Math.PI/2,0,0]});return Lt(new jn(.026,.045,6,12),n.skin,h,{pos:[r*-.012,-.06,.07],rot:[.5,0,r*-.5]}),o.rotation.set(0,0,r*.12),a.rotation.set(-.1,0,0),{sx:r,shoulder:o,elbow:a,hand:h}});return{body:e,torso:t,arms:s}}function IE(){return Hf(1024,470,(n,e,t)=>{n.fillStyle=ii.orange,n.textAlign="center",n.textBaseline="middle",n.font="900 330px 'Arial Black', Impact, 'Helvetica Neue', sans-serif";let i=n.measureText("NIKO"),s=Math.min(1,e*.86/i.width);n.save(),n.translate(e/2,t/2+10),n.scale(s,1.25),n.transform(1,0,-.14,1,0,0),n.fillText("NIKO",0,0),n.restore(),n.globalCompositeOperation="destination-out";let r=$m(3);for(let o=0;o<900;o++)n.globalAlpha=.25+r()*.5,n.beginPath(),n.arc(r()*e,r()*t,1+r()*3.5,0,Math.PI*2),n.fill()})}var Nf={L:[0,.12,-.1,0],R:[0,-.12,-.1,0],head:[0,0,0],mood:0,clear:0,hop:0,wink:0,sad:0,crouch:0,glow:0,shake:0,gasp:0,turn:0},LE=["mood","clear","hop","wink","sad","crouch","glow","shake","gasp","turn"],Jn=n=>({...Nf,...n,L:[...n.L??Nf.L,0,0,0,0].slice(0,4),R:[...n.R??Nf.R,0,0,0,0].slice(0,4)}),Ol={idle:Jn({}),smile:Jn({head:[-.03,0,.03],mood:1}),think:Jn({R:[-.9,-.3,-2.2],head:[.02,.12,.08]}),wave:Jn({R:[0,-2.6,-.35],head:[.04,-.12,-.06],mood:1}),clear:Jn({L:[0,.16,-.1],R:[0,-.16,-.1],head:[-.06,.08,.07],mood:1,clear:1}),cheer:Jn({L:[0,2.5,-.25],R:[0,-2.5,-.25],head:[-.14,0,0],mood:1,hop:1}),excited:Jn({L:[-.5,.55,-1.9],R:[-.5,-.55,-1.9],head:[-.08,0,0],mood:1,hop:.6}),laugh:Jn({L:[-.55,.3,-1.35,-.4],R:[-.55,-.3,-1.35,.4],head:[-.26,0,.06],mood:1,shake:1}),wink:Jn({R:[-.45,-.25,-2],head:[-.04,-.08,-.12],mood:1,wink:1,clear:.85}),love:Jn({L:[-.75,.05,-2.05,-.55],R:[-.75,-.05,-2.05,.55],head:[-.05,0,-.16],mood:1,clear:.6}),cool:Jn({L:[-.3,.1,-1.7,-1.15],R:[-.3,-.1,-1.7,1.15],head:[-.08,-.15,0]}),curious:Jn({R:[-.9,-.3,-2.2],head:[.04,.18,.22],mood:.6,clear:.5,crouch:.3}),surprised:Jn({L:[-.4,1.5,-1.3],R:[-.4,-1.5,-1.3],head:[-.12,0,0],mood:.45,clear:1,gasp:1}),sad:Jn({L:[-.15,.05,-.2],R:[-.15,-.05,-.2],head:[.12,0,.08],mood:.45,sad:1,crouch:.3,clear:.8}),win:Jn({L:[-.5,.5,-1.9],R:[0,-2.75,-.15],head:[-.12,0,0],mood:1,hop:.5}),leap:Jn({L:[0,2,-.1],R:[0,-2,-.1],head:[-.1,0,0],mood:1}),charging:Jn({L:[.55,.3,-.7],R:[.55,-.3,-.7],head:[.1,0,0],crouch:1,glow:1}),present:Jn({R:[-1,-.95,-.45],head:[0,-.22,-.05],mood:1}),surf:Jn({L:[-.1,1.25,-.25],R:[-.1,-1.25,-.25],head:[-.05,-.25,0],mood:1,crouch:.45,turn:.35,gasp:.6}),surfcool:Jn({L:[-.1,1.15,-.3],R:[-1.1,-.5,-.5],head:[-.05,-.25,0],crouch:.4,turn:.35})};function Qm(){let n={skin:Ei(ii.skin,{roughness:.5,clearcoat:.2}),inner:Ei(ii.inner,{roughness:.6}),hair:Ei(ii.hair,{roughness:.42,clearcoat:.35,clearcoatRoughness:.3}),brow:Ei("#3a2a28",{roughness:.5}),eyeWhite:Ei("#fbf8f4",{roughness:.12,clearcoat:1,clearcoatRoughness:.05}),lip:Ei("#9a5a52",{roughness:.5}),lash:Ei("#1e1414",{roughness:.4}),lens:new Rt({color:"#ffffff",vertexColors:!0,roughness:.04,metalness:.1,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.93,emissive:"#3aa0ff",emissiveIntensity:0}),frame:Ei(ii.orange,{roughness:.35,clearcoat:.6,clearcoatRoughness:.2}),frameBack:Ei("#e65a14",{roughness:.45,clearcoat:.3,side:sn}),clip:Ei(ii.clip,{roughness:.3,clearcoat:.7}),strap:Ei(ii.strap,{roughness:.6,side:sn}),hoodie:xu(ii.navy,ii.navySheen,{side:sn}),rib:xu(ii.navyDk,ii.navySheen,{side:sn}),shorts:xu(ii.shorts,ii.navySheen,{side:sn}),orange:Ei(ii.orange,{roughness:.4,clearcoat:.4}),aglet:Ei("#f5f5f7",{roughness:.25,clearcoat:.8}),shoe:Ei(ii.shoe,{roughness:.4,clearcoat:.5,clearcoatRoughness:.25}),sole:Ei(ii.sole,{roughness:.45,clearcoat:.3})},e=new Le;e.name="Nikolas";let{body:t,torso:i,arms:s}=PE(n);e.add(t);let{head:r,eyes:o,brows:a,frown:l,grin:c,mouth:h,goggles:u}=TE(n);i.add(r);let d=new Se("#ffffff"),f=new Se("#bfe6ff"),g="idle",x=2,p=-1,m=0,_=0,T=!1,M=0,w={x:0,y:0},E={x:0,y:0},y=rn(),v=rn(),P=JSON.parse(JSON.stringify(Ol.idle));function C(D){_+=D;let U=Ol[g],W=1-Math.exp(-D*7);for(let ee of["L","R"])for(let re=0;re<4;re++)P[ee][re]=Mn(P[ee][re],U[ee][re],W);for(let ee=0;ee<3;ee++)P.head[ee]=Mn(P.head[ee],U.head[ee],W);for(let ee of LE)P[ee]=Mn(P[ee],U[ee],1-Math.exp(-D*(ee==="clear"?4:ee==="wink"||ee==="gasp"?16:9)));let I=Math.sin(_*1.9);i.position.y=I*.006,i.scale.set(1+I*.004,1,1+I*.006),i.rotation.z=Math.sin(_*.7)*.012,i.rotation.x=P.crouch*.22+P.shake*Math.abs(Math.sin(_*9))*-.05,t.position.y=P.hop*Math.abs(Math.sin(_*5.5))*.1,t.scale.y=1-P.crouch*.05,t.rotation.y=P.turn;for(let ee of s){let re=ee.sx<0?P.R:P.L,ce=P.hop*Math.sin(_*11)*.12*ee.sx;ee.shoulder.rotation.set(re[0],re[3],re[1]+ee.sx*Math.sin(_*1.9+1)*.012+ce),ee.elbow.rotation.set(re[2],0,0),ee.hand.rotation.set(0,0,0)}if(g==="wave"){let ee=s[0];ee.elbow.rotation.z=Math.sin(_*9)*.35,ee.hand.rotation.y=-1.5}let G=1-Math.exp(-D*6);w.x=Mn(w.x,E.x,G),w.y=Mn(w.y,E.y,G),M=T?.5+.5*Math.abs(Math.sin(_*13)*Math.sin(_*4.7+1)):Mn(M,0,1-Math.exp(-D*14)),r.rotation.set(P.head[0]+Math.sin(_*.9)*.02+w.y*.08+(T?Math.sin(_*6)*.025:0)+P.shake*Math.sin(_*18)*.05,P.head[1]+Math.sin(_*.45)*.08*(1-Math.abs(w.x))+w.x*.4,P.head[2]+Math.sin(_*.6)*.03),r.position.y=Jm+I*.004;let ie=T||M>.05,X=!ie&&P.gasp>.4;l.visible=!ie&&!X&&P.mood<.5,c.visible=!l.visible,ie?h.scale.set(1-M*.12,.3+M*.8,1):X?h.scale.set(.45+.1*(1-P.gasp),.75+.35*P.gasp,1):h.scale.set(1,1+P.shake*.25*Math.abs(Math.sin(_*18)),1);for(let ee of a)ee.grp.rotation.z=ee.sx*(Mn(Mn(.36,-.08,P.mood),-.15,P.gasp)*(1-P.sad)-.4*P.sad),ee.grp.position.y=ee.y+.025*P.mood+.03*P.gasp+.015*P.sad;u.lens.material.opacity=Mn(.93,.16,P.clear),u.lens.material.color.copy(d).lerp(f,P.clear),u.lens.material.emissiveIntensity=.12*P.clear+(.45+.2*Math.sin(_*14))*P.glow,m-=D,m<=0&&(m=1.2+Math.random()*2.4,v.set((Math.random()-.5)*.02,(Math.random()-.5)*.012,0)),y.lerp(rn(v.x+w.x*.03,v.y-w.y*.02,0),1-Math.exp(-D*18)),x-=D,x<=0&&(p=0,x=2.5+Math.random()*3);let pe=1;if(p>=0){p+=D;let ee=p/.16;pe=ee<1?1-Math.sin(ee*Math.PI)*.92:1,ee>=1&&(p=-1)}o.forEach((ee,re)=>{ee.tex.offset.set(-y.x*4,-y.y*4),ee.eye.scale.y=pe*(re===1?1-P.wink*.88:1);for(let ce of ee.morphs)ce.morphTargetInfluences[0]=P.mood})}return{object:e,update:C,pose(D,U=!1){Ol[D]&&(g=D,U&&Object.assign(P,JSON.parse(JSON.stringify(Ol[D]))))},talk(D){T=D},lookAt(D,U){E.x=Math.max(-1,Math.min(1,D)),E.y=Math.max(-1,Math.min(1,U))},poke(){x=.01},moods:{happy:"smile",excited:"excited",laughing:"laugh",winking:"wink",cool:"cool",thinking:"think",curious:"curious",surprised:"surprised",sad:"sad",love:"love",celebrating:"cheer",charging:"charging",wave:"wave",leap:"leap",present:"present",win:"win",surf:"surf",surfcool:"surfcool"},rest(){g="idle",Object.assign(P,JSON.parse(JSON.stringify(Ol.idle))),p=-1,v.set(0,0,0),y.set(0,0,0),_=0,C(0);for(let D of o)D.eye.scale.y=1},get current(){return g},poses:[{id:"idle",name:"Hello"},{id:"wave",name:"Wave"},{id:"clear",name:"Clear lens"},{id:"cheer",name:"Cheer"}],name:"Nikolas",tagline:"Builds anything with a battery"}}var vu=class{};var kl=new O;function cs(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;kl.copy(e),kl[i]=0,kl.normalize();let c=.5*o/(o+a),h=1-kl.angleTo(n)/l;return Math.sign(kl[t])===1?h*c:a/(o+a)+c+c*(1-h)}var bn=class n extends Jt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,h=new O(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new O,p=.5/o;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),f[_+0]=cs(x,c,"z","y",r,i),f[_+1]=1-cs(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[_+0]=1-cs(x,c,"z","y",r,i),f[_+1]=1-cs(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[_+0]=1-cs(x,c,"x","z",r,e),f[_+1]=cs(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[_+0]=1-cs(x,c,"x","z",r,e),f[_+1]=1-cs(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[_+0]=1-cs(x,c,"x","y",r,e),f[_+1]=1-cs(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[_+0]=cs(x,c,"x","y",r,e),f[_+1]=1-cs(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function tg(n,e,t={}){let{t:i=0,eye:s=1,mouth:r=1,gx:o=0,gy:a=0,bg:l="#04070c",glow:c=!0,ink:h="#8df5ff",mouthInk:u=h,halo:d="#12d6ff"}=t;if(n.save(),n.setTransform(n.canvas.width/1024,0,0,n.canvas.height/650,0,0),n.fillStyle=l,n.fillRect(0,0,1024,650),n.lineCap=n.lineJoin="round",n.fillStyle=n.strokeStyle=h,c&&(n.shadowColor=d,n.shadowBlur=34*n.canvas.width/1024),e.eyes==="battery")UE(n,i,s);else if(e.eyes!=="none")for(let f of[-1,1])n.save(),n.translate(512+f*200+o,268+a),n.scale(1.18,1.18*Math.max(.04,s)),DE(n,e.eyes,f,i),n.restore();n.save(),n.translate(512+o*.7,452+a*.6),n.scale(1.3*(.6+.4*r),1.3*Math.max(.04,r)),n.fillStyle=n.strokeStyle=u,NE(n,e.mouth,i),n.restore(),n.restore()}function ng(n,e){n.beginPath(),e.forEach(([t,i],s)=>s?n.lineTo(t,i):n.moveTo(t,i)),n.stroke()}function lo(n,e,t,i,s){n.beginPath(),n.ellipse(e,t,i,s,0,0,Math.PI*2),n.fill()}function DE(n,e,t,i){switch(n.lineWidth=30,e==="wink"&&(e=t<0?"round":"chev"),e){case"round":lo(n,0,0,82,92),eg(n,.9);break;case"big":lo(n,0,0,92,98),eg(n,1);break;case"arc":n.beginPath(),n.arc(0,34,72,Math.PI*1.08,Math.PI*1.92),n.stroke();break;case"closed":n.beginPath(),n.arc(0,-28,70,Math.PI*.12,Math.PI*.88),n.stroke();break;case"chev":ng(n,[[-52*-t,-48],[48*-t,0],[-52*-t,48]].map(([s,r])=>[s*1,r]));break;case"angry":case"focus":{let s=e==="angry";n.scale(t,1),n.beginPath(),n.moveTo(-92,s?8:6),n.lineTo(94,s?-78:-42),n.bezierCurveTo(108,s?30:34,60,s?84:58,0,s?80:54),n.bezierCurveTo(-50,s?78:52,-84,50,-92,s?8:6),n.fill();break}case"heart":{let s=1.05+.1*Math.sin(i*Math.PI*3);n.scale(s,s),n.fillStyle="#ff5a5f",n.shadowColor="#ff3040",n.beginPath(),n.moveTo(0,88),n.bezierCurveTo(-150,-10,-92,-128,0,-48),n.bezierCurveTo(92,-128,150,-10,0,88),n.fill(),n.shadowBlur=0,n.fillStyle="rgba(255,255,255,.35)",lo(n,-46,-40,20,14);break}}}function eg(n,e){n.save(),n.shadowBlur=0,n.fillStyle="rgba(255,255,255,.75)",lo(n,26*e,-38*e,20*e,24*e),n.restore()}function NE(n,e,t){switch(n.lineWidth=20,e){case"open":case"laugh":{let i=e==="laugh"?1.15+.22*Math.sin(t*Math.PI*8):1;n.beginPath(),n.moveTo(-62,-32),n.quadraticCurveTo(0,-22,62,-32),n.bezierCurveTo(66,24*i,36,60*i,0,60*i),n.bezierCurveTo(-36,60*i,-66,24*i,-62,-32),n.fill();break}case"smile":n.beginPath(),n.arc(0,-42,56,Math.PI*.15,Math.PI*.85),n.stroke();break;case"frown":n.beginPath(),n.arc(0,46,54,Math.PI*1.17,Math.PI*1.83),n.stroke();break;case"o":lo(n,0,0,24,30);break;case"gasp":lo(n,0,6,38,50+4*Math.sin(t*Math.PI*3));break;case"flat":ng(n,[[-36,0],[36,0]]);break;case"hmm":n.beginPath(),n.moveTo(-48,20),n.bezierCurveTo(-20,-26,24,-14,50,4),n.stroke();break;case"sleep":lo(n,0,0,24+5*Math.sin(t*Math.PI/2),12+8*(1+Math.sin(t*Math.PI/2)));break}}function UE(n,e,t){n.save(),n.translate(512,315),n.scale(1,Math.max(.04,t));let i=470,s=230;n.lineWidth=18,n.strokeStyle="#eafcff",n.beginPath(),n.roundRect(-i/2,-s/2,i,s,46),n.stroke(),n.fillStyle="#eafcff",n.beginPath(),n.roundRect(i/2+16,-44,28,88,14),n.fill();let r=Math.floor(e%4/.8);n.shadowColor="#4dff3a";for(let o=0;o<4;o++)n.globalAlpha=o<r?1:o===r?.35+.35*Math.sin(e*8):.13,n.fillStyle="#6bea3b",n.beginPath(),n.roundRect(-i/2+26+o*106,-s/2+26,98,s-52,18),n.fill();n.globalAlpha=1,n.fillStyle="#fff",n.shadowColor="rgba(0,60,0,.6)",n.beginPath(),[[16,-84],[-50,14],[-6,14],[-18,84],[52,-20],[6,-20]].forEach(([o,a],l)=>l?n.lineTo(o,a):n.moveTo(o,a)),n.closePath(),n.fill(),n.restore()}var ai=(n=0,e=0,t=0)=>new O(n,e,t),Eu=n=>new O(n[0],n[1],n[2]),Su=(n,e,t)=>n+(e-n)*t,OE=(n,e,t)=>n.map((i,s)=>Su(i,e[s],t)),Of=n=>1+2.2*(n-1)**3+1.2*(n-1)**2,BE=(n,e,t)=>new kt().setFromEuler(new xi(n,e,t)),co=2.6,Qi={a:.98,b:.71,c:.76},ho={x:.755,y:.49,cy:-.02,n:3.2};function Gl(n,e,t,i,s=72){let r=new ln(1,s,Math.round(s*.7)),o=r.attributes.position,a=r.attributes.normal,l=ai();for(let c=0;c<o.count;c++){let h=o.getX(c),u=o.getY(c),d=o.getZ(c),f=(Math.abs(h/n)**i+Math.abs(u/e)**i+Math.abs(d/t)**i)**(-1/i);o.setXYZ(c,h*f,u*f,d*f);let g=(x,p)=>Math.sign(x)*Math.abs(x*f/p)**(i-1)/p;l.set(g(h,n),g(u,e),g(d,t)).normalize(),a.setXYZ(c,l.x,l.y,l.z)}return r}var pa=(n,e)=>Qi.c*Math.max(0,1-Math.abs(n/Qi.a)**co-Math.abs(e/Qi.b)**co)**(1/co);function rg(n,e=1){let t=Math.cos(n),i=Math.sin(n),s=2/ho.n;return[Math.sign(t)*Math.abs(t)**s*ho.x*e,Math.sign(i)*Math.abs(i)**s*ho.y*e]}function zE(){let t=[],i=[],s=[],r=[],o=ai();for(let l=0;l<=24;l++)for(let c=0;c<=128;c++){let[h,u]=rg(c/128*Math.PI*2,l/24),d=u+ho.cy,f=pa(h,d);t.push(h,d,f+.012),i.push(h/(2*ho.x)+.5,u/(2*ho.y)+.5);let g=(x,p)=>Math.sign(x)*Math.abs(x/p)**(co-1)/p;if(o.set(g(h,Qi.a),g(d,Qi.b),g(f,Qi.c)).normalize(),s.push(o.x,o.y,o.z),l<24&&c<128){let x=l*129+c,p=x+128+1;r.push(x,p,x+1,p,p+1,x+1)}}let a=new Nt;return a.setAttribute("position",new pt(t,3)),a.setAttribute("normal",new pt(s,3)),a.setAttribute("uv",new pt(i,2)),a.setIndex(r),a}function ma(n,e=48){return new Bi(n.map(([t,i])=>new De(t,i)),e)}function bu(n,e,t=!1,i=64){return new Mi(new Ln(n.map(s=>ai(...s)),t,"centripetal"),i,e,12,t)}function sg(n,e){let t=new Le;return n.forEach((i,s)=>{let r=new Me(new ln(e,16,12));if(r.position.set(...i),t.add(r),!s)return;let o=ai(...n[s-1]),a=ai(...i),l=new Me(new $t(e,e,o.distanceTo(a),16));l.position.copy(o).lerp(a,.5),l.quaternion.setFromUnitVectors(ai(0,1,0),a.clone().sub(o).normalize()),t.add(l)}),t}var fa=(n,e)=>(n.traverse(t=>{t.isMesh&&(t.material=e,t.castShadow=!0)}),n),Tu=class{constructor(e,t,i,s,r,o=7){this.L=s,this.n=o,this.bones=[];for(let x=0;x<o;x++){let p=new qo;p.name=`${e}_${x}`,p.position.y=-s*x/(o-1),t.add(p),this.bones.push(p)}let a=[],l=26,c=r(0),h=r(1);for(let x=0;x<=8;x++){let p=x/8*Math.PI/2;a.push([Math.max(1e-4,c*Math.sin(p)),c*Math.cos(p)])}for(let x=1;x<=l;x++)a.push([r(x/l),-s*x/l]);for(let x=1;x<=8;x++){let p=x/8*Math.PI/2;a.push([Math.max(1e-4,h*Math.cos(p)),-s-h*Math.sin(p)])}let u=ma(a.reverse(),28),d=u.attributes.position,f=[],g=[];for(let x=0;x<d.count;x++){let p=Math.min(o-1.0001,Math.max(0,-d.getY(x)/s*(o-1))),m=Math.floor(p),_=p-m,T=_*_*(3-2*_);f.push(m,m+1,0,0),g.push(1-T,T,0,0)}u.setAttribute("skinIndex",new $r(f,4)),u.setAttribute("skinWeight",new pt(g,4)),this.mesh=new el(u,i),this.mesh.name=e,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),t.updateMatrixWorld(!0),this.mesh.bind(new tl(this.bones))}pose(e,t,i){let s=t.clone().sub(e),r=s.length(),o=s.clone().normalize(),a=i.clone().addScaledVector(o,-i.dot(o));a.lengthSq()<1e-6&&a.set(0,0,1),a.normalize();let l=Math.sqrt(Math.max(0,(this.L/2)**2-(r/2)**2))*.95+.02,c=e.clone().lerp(t,.5).addScaledVector(a,l*1.7),h=ai(),u=ai(0,-1,0),d=new kt,f=new kt;for(let g=0;g<this.n;g++){let x=g/(this.n-1),p=1-x;this.bones[g].position.set(0,0,0).addScaledVector(e,p*p).addScaledVector(c,2*x*p).addScaledVector(t,x*x),h.set(0,0,0).addScaledVector(c,2*p).addScaledVector(e,-2*p).addScaledVector(t,2*x).addScaledVector(c,-2*x).normalize(),f.setFromUnitVectors(u,h),d.premultiply(f),u.copy(h),this.bones[g].quaternion.copy(d)}return u.clone()}};function Bf(){let n={skin:new Rt({name:"skin",color:"#00b6d6",roughness:.4,clearcoat:.22,clearcoatRoughness:.35}),sole:new Rt({name:"sole",color:"#0a86b4",roughness:.6}),dark:new Rt({name:"dark",color:"#141c2e",roughness:.3,clearcoat:.8,clearcoatRoughness:.25}),glow:new Gt({name:"glow",color:"#0b3550",emissive:"#3fe3ff",emissiveIntensity:1.1}),gold:new Rt({name:"gold",color:"#ffab00",roughness:.35,clearcoat:.5,emissive:"#ff9500",emissiveIntensity:.22}),red:new Rt({color:"#ff2f45",roughness:.25,clearcoat:.8,emissive:"#ff1030",emissiveIntensity:.15}),blue:new Rt({color:"#1496dd",roughness:.4,clearcoat:.4}),water:new Rt({color:"#3fd0ff",roughness:.1,clearcoat:1,emissive:"#1aa9f0",emissiveIntensity:.3}),slate:new Rt({color:"#5a6886",roughness:.45}),shine:new Gt({color:"#bff4ff",emissive:"#8fe9ff",emissiveIntensity:.6}),screen:new Gt({color:"#05222e",emissive:"#19b9e6",emissiveIntensity:.6}),frame:new Gt({color:"#232c44",roughness:.7}),white:new Gt({color:"#f4fbff",roughness:.5})},e=new Le;e.name="Mascot";let t=new Le;t.name="Rig",e.add(t);let i=($,J,ne,R)=>{let b=new Me(J,ne);return b.castShadow=b.receiveShadow=!0,R&&(b.name=R),$.add(b),b},s=new Le;s.name="Torso",t.add(s);let r=Gl(.43,.46,.39,2.25,56);{let $=r.attributes.position;for(let R=0;R<$.count;R++){let b=1-.2*($.getY(R)/.46);$.setX(R,$.getX(R)*b),$.setZ(R,$.getZ(R)*b)}r.computeVertexNormals();let J=r.attributes.normal,ne=r.parameters.widthSegments+1;for(let R=0;R*ne<J.count;R++){let b=R*ne,B=b+ne-1,he=ai().fromBufferAttribute(J,b).add(ai().fromBufferAttribute(J,B)).normalize();J.setXYZ(b,he.x,he.y,he.z),J.setXYZ(B,he.x,he.y,he.z)}}let o=i(s,r,n.skin,"Body");o.position.y=.29;let a=ai(0,.64,0),l=ai(.3,.47,.02),c=ai(.2,.06,.02),h=.3,u=.6,d=new Le;d.name="Head",t.add(d);let f=new Le;f.name="Skull",f.position.y=u,d.add(f);let g=i(f,Gl(Qi.a,Qi.b,Qi.c,co,96),n.skin,"Shell"),x=document.createElement("canvas");x.width=720,x.height=Math.round(720*650/1024);let p=x.getContext("2d",{willReadFrequently:!0}),m=new an(x);m.colorSpace=jt,m.generateMipmaps=!1,m.minFilter=ci;let _=new Rt({name:"face",color:"#020306",roughness:.3,specularIntensity:.45,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:1}),T=i(f,zE(),_,"Screen");T.castShadow=!1;let M=[];for(let $=0;$<160;$++){let[J,ne]=rg($/160*Math.PI*2),R=ne+ho.cy;M.push([J,R,pa(J,R)+.004])}i(f,bu(M,.052,!0,320),n.skin,"Rim");let w=[];for(let $ of[-1,1]){let J=new Le;J.name=$<0?"Ear_L":"Ear_R",J.position.set($*(Qi.a-.03),-.04,0),J.rotation.z=-$*Math.PI/2,f.add(J),i(J,ma([[1e-4,-.06],[.3,-.06],[.335,-.02],[.335,.06],[.305,.105],[.25,.125],[1e-4,.125]]),n.dark);let ne=i(J,new kn(.185,.03,16,56),n.glow);ne.rotation.x=Math.PI/2,ne.position.y=.125,i(J,ma([[1e-4,.155],[.09,.15],[.13,.12]].reverse()),n.dark);let R=new Le;R.name=$<0?"Antenna_L":"Antenna_R";let b=$*.5;R.position.set(b,Qi.b*(1-Math.abs(b/Qi.a)**co)**(1/co)-.02,0),f.add(R),i(R,ma([[1e-4,.09],[.045,.085],[.075,.04],[.1,-.02],[.1,-.06]].reverse()),n.dark),i(R,new $t(.024,.028,.2,14),n.dark).position.y=.14,i(R,new ln(.085,28,20),n.dark).position.y=.27,w.push({g:R,s:$,base:-$*.2,x:0,z:0,vx:0,vz:0})}let E={},y={},v={},P={};for(let $ of["l","r"]){let J=$==="l"?-1:1,ne=$.toUpperCase();E[$+"a"]=new Tu("Arm_"+ne,t,n.skin,.56,se=>Su(.15,.132,se)),E[$+"l"]=new Tu("Leg_"+ne,t,n.skin,.34,se=>Su(.185,.155,se),5);let R=new Le;R.name="Hand_"+ne,t.add(R),i(R,Gl(.17,.17,.145,2.2,32),n.skin).position.y=-.05,P[$]=[];for(let se=0;se<3;se++){let ae=new Le;ae.name=`Finger_${ne}${se}`,ae.position.set((se-1)*.082,-.125,0),ae.rotation.z=(se-1)*.16,i(ae,new jn(.068,.05,8,18),n.skin).position.y=-.015,R.add(ae),P[$].push(ae)}let b=i(R,new jn(.052,.08,8,18),n.skin,"Thumb_"+ne);b.position.set(-J*.145,-.03,.02),b.rotation.z=-J*.75,y[$]=R;let B=new Le;B.name="Foot_"+ne,t.add(B),i(B,Gl(.195,.125,.25,2.5,40),n.skin).position.z=.03,i(B,Gl(.135,.02,.18,2.3,32),n.sole).position.set(0,-.116,.03),v[$]=B}let C,D={},U=($,J,ne)=>{let R=new Le;R.name="Prop_"+$,ne(R),R.visible=!1,J.add(R),D[$]={g:R,k:0}};U("glasses",f,$=>{let ne=["########################","########################",".##########..##########.",".##########..##########.","..########....########..","...######......######..."],R=new Set(["1,3","1,4","2,4","2,5","2,7","3,5","3,6","3,8","1,15","1,16","2,16","2,17","2,19","3,17","3,18","3,20"]),b=new Jt(.062*1.01,.062*1.01,.07),B=[n.frame,n.shine];ne.forEach((he,se)=>[...he].forEach((ae,ue)=>{if(ae!=="#")return;let K=(ue-11.5)*.062,N=.24-se*.062,Q=new Me(b,B[R.has(`${se},${ue}`)?1:0]);Q.castShadow=!0,Q.position.set(K,N,pa(K,N)+.06),Q.rotation.y=Math.atan2(pa(K-.02,N)-pa(K+.02,N),.04),$.add(Q)}))}),U("hat",f,$=>{let J=document.createElement("canvas");J.width=16,J.height=128;let ne=J.getContext("2d"),R=new an(J);R.colorSpace=jt,C=b=>{for(let B=0;B<5;B++)ne.fillStyle=B%2?b.hatB:b.hatA,ne.fillRect(0,B*25.6,16,26);R.needsUpdate=!0},C(ni.blue),i($,new rl(.27,.6,40,1,!0),new Rt({map:R,roughness:.4,side:sn})).position.y=.3,i($,new ln(.085,24,18),n.gold).position.y=.62,$.position.set(.16,Qi.b-.05,.02),$.rotation.z=-.2}),U("laptop",t,$=>{i($,new bn(.96,.045,.56,4,.02),n.slate).position.set(0,.03,.78),i($,new bn(.86,.012,.28,2,.005),n.dark).position.set(0,.056,.74);let ne=new Le;ne.position.set(0,.05,1.07),ne.rotation.x=.28,$.add(ne),i(ne,new bn(.96,.54,.04,4,.02),n.slate).position.y=.27;let R=i(ne,new yn(.88,.46),n.screen);R.position.set(0,.27,-.022),R.rotation.y=Math.PI}),U("cable",t,$=>{i($,bu([[.18,.42,-.36],[.42,.42,-.52],[.72,.3,-.42],[.82,.12,-.15],[.66,.045,.06],[.9,.045,.3],[1.5,.045,.2],[2.1,.045,-.5]],.042,!1,120),n.dark);let J=i($,new $t(.09,.07,.16,24),n.dark);J.position.set(.18,.42,-.36),J.rotation.set(Math.PI/2,0,-.5)});let W=new Le;W.name="FX",t.add(W);let I={},G=($,J)=>{let ne=new Le;ne.visible=!1,W.add(ne),I[$]={g:ne,k:0,...J(ne)}},ie=($,J,ne,R)=>b=>{let B=[-.55,0,.55].map(he=>{let se=i(b,new jn(.04,.16,8,16),n.gold);se.receiveShadow=!1;let ae=R+he;return se.userData={ang:ae},se.rotation.z=ae-Math.PI/2,se});return b.position.set($,J,ne),{tick(he){B.forEach((se,ae)=>{let ue=(he*1.5+ae*.12)%1,K=.16+.12*ue;se.position.set(Math.cos(se.userData.ang)*K,Math.sin(se.userData.ang)*K,0);let N=Math.sin(Math.PI*ue)**.6;se.scale.setScalar(.35+.65*N)})}}};G("sparkL",ie(-1.18,.42,.1,2.75)),G("sparkR",ie(1.02,.72,.1,.75)),G("sparkPoint",ie(1.12,-.42,.6,.5)),G("waves",$=>{let J=[0,1,2].map(ne=>{let R=.2+ne*.09,b=i($,new kn(R,.018,10,30,1.5),n.white);return b.rotation.z=Math.PI-.75,b});return $.position.set(-1.12,.05,0),{tick(ne){J.forEach((R,b)=>R.scale.setScalar(.85+.2*Math.sin(ne*9-b*1.2)))}}});let X=[],pe=($,J)=>(X.push(J),$.add(J),J);G("question",$=>{let J=new Le;J.add(new Me(bu([[-.14,.2,0],[-.1,.32,0],[.02,.37,0],[.14,.3,0],[.15,.18,0],[.04,.08,0],[0,-.04,0]],.05)));for(let[ne,R,b]of[[-.14,.2,.05],[0,-.04,.05],[0,-.17,.062]]){let B=new Me(new ln(b,20,16));B.position.set(ne,R,0),J.add(B)}return pe($,fa(J,n.gold)),$.position.set(.98,.82,.1),{tick(ne){J.position.y=.05*Math.sin(ne*2.5),J.userData.rz=-.15+.15*Math.sin(ne*1.8)}}}),G("exclaim",$=>{let J=new Le;J.add(new Me(ma([[1e-4,-.02],[.04,0],[.055,.06],[.1,.36],[.085,.42],[1e-4,.45]],28)));let ne=new Me(new ln(.065,20,16));return ne.position.y=-.13,J.add(ne),pe($,fa(J,n.gold)),$.position.set(1.02,.72,.1),{tick(R){let b=R*1.5%1;J.scale.setScalar(1+.2*Math.exp(-b*5)*Math.cos(b*20)),J.userData.rz=-.28+.06*Math.sin(R*20)*Math.exp(-b*4)}}}),G("star",$=>{let J=new di;J.moveTo(0,.26);for(let[b,B,he,se]of[[.04,.04,.2,0],[.04,-.04,0,-.26],[-.04,-.04,-.2,0],[-.04,.04,0,.26]])J.quadraticCurveTo(b,B,he,se);let ne=new Me(new Is(J,{depth:.04,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:4})),R=new Le;return ne.position.z=-.02,R.add(ne),pe($,fa(R,n.gold)),$.position.set(1.2,.55,.15),{tick(b){let B=b*.7%1;R.scale.setScalar(.25+.8*Math.sin(Math.PI*B)),R.userData.rz=B*1.5}}}),G("cloud",$=>{let J=[];for(let R=0;R<80;R++){let b=R/80*Math.PI*2,B=.2+.065*Math.abs(Math.sin(b*2.5));J.push([Math.cos(b)*B*1.15,Math.sin(b)*B,0])}let ne=new Le;return ne.add(new Me(bu(J,.026,!0,160))),ne.add(sg([[-.16,-.22,0],[-.24,-.32,0]],.026)),pe($,fa(ne,n.white)),$.position.set(1.02,.8,.1),{tick(R){ne.scale.setScalar(1+.1*Math.sin(R*7)),ne.position.x=.015*Math.sin(R*31)}}}),G("tear",$=>{let J=[0,1].map(ne=>{let R=i($,ma([[1e-4,-.075],[.04,-.068],[.066,-.035],[.07,0],[.045,.06],[.02,.11],[1e-4,.16]],24),n.water);return R.userData.i=ne,R});return{head:!0,tick(ne){J.forEach((R,b)=>{let B=(ne/2+b*.5)%1,he=b?-.37:.37,se=-.08-.42*B*B;R.position.set(he,se,pa(he,se)+.06-.02*B),R.scale.setScalar(B<.2?B/.2:Math.max(.001,1-Math.max(0,(B-.85)/.15)))})}}}),G("zzz",$=>{let J=[0,1,2].map(()=>pe($,fa(sg([[-.1,.11,0],[.1,.11,0],[-.1,-.11,0],[.1,-.11,0]],.032),n.gold)));return $.position.set(.6,.5,.1),{tick(ne){J.forEach((R,b)=>{let B=(ne/4+b/3)%1;R.position.set(.55*B+.06*Math.sin(B*9),.95*B,0),R.scale.setScalar((.5+.75*B)*Math.min(1,B*6,(1-B)*5)),R.userData.rz=-.2+.2*Math.sin(B*8)})}}}),G("hearts",$=>{let J=new di;J.moveTo(0,-.2),J.bezierCurveTo(-.34,.04,-.2,.3,0,.12),J.bezierCurveTo(.2,.3,.34,.04,0,-.2);let ne=new Is(J,{depth:.06,bevelEnabled:!0,bevelSize:.035,bevelThickness:.05,bevelSegments:6,curveSegments:20});ne.translate(0,0,-.03);let R=[0,1,2,3].map(()=>{let b=new Le;return b.add(new Me(ne)),pe($,fa(b,n.red))});return{tick(b){R.forEach((B,he)=>{let se=(b/4+he/4)%1,ae=he%2?-1:1;B.position.set(ae*(1+.14*Math.sin(se*8+he)),.25+1*se,.15),B.scale.setScalar((.55+he%3*.2)*Math.min(1,se*6,(1-se)*5)),B.userData.rz=ae*-.25+.2*Math.sin(se*9)})}}}),G("confetti",$=>{let ne=["#ffab00","#ff3d71","#7c4dff","#2fd15b","#18c5f4","#ff7a1a"],R=new Xn(new jn(.026,.06,4,10),new Gt({roughness:.4}),70);R.frustumCulled=!1,$.add(R);let b=Array.from({length:70},(he,se)=>{let ae=ue=>{let K=Math.sin(se*127.1+ue*311.7)*43758.5;return K-Math.floor(K)};return R.setColorAt(se,new Se(ne[se%ne.length])),[ae(1),ae(2),ae(3),ae(4)]}),B=new Zt;return{ground:!0,tick(he){b.forEach(([se,ae,ue,K],N)=>{let Q=(he/4*(1+N%2)+K)%1,L=se*6.283,H=.8+1.1*ae;B.position.set(Math.cos(L)*H+.1*Math.sin(he*3+N),3-3*Q,Math.sin(L)*H*.8),B.rotation.set(he*3*(ue+.3)+N,he*2+N,he*4*ae),B.scale.setScalar(Math.min(1,Q*8,(1-Q)*8)),B.updateMatrix(),R.setMatrixAt(N,B.matrix)}),R.instanceMatrix.needsUpdate=!0}}}),W.traverse($=>{$.castShadow=$.receiveShadow=!1});let ee=["y","x","rx","ry","rz","sq","point"],re=["t","tp","h","hp","le","re","lf","rf","lfr","rfr","lk","rk"],ce=ca[0],Ve=ce.face,Xe=0,oe=null,Ce=1,we=9,Ne=0,_e=0,Ge=2,ft={x:0,y:0},Be={x:0,y:0},Ye=0,Qe=null,fe="",Re=new kt;function ve($){t.position.set($.x,$.y,0),t.rotation.set($.rx,$.ry+Ye,$.rz);let J=$.sq+Ne;t.scale.set(1-J*.55,1+J,1-J*.55),s.position.set($.tp[0],h+$.tp[1],$.tp[2]),s.rotation.set(...$.t),s.updateMatrix(),d.position.copy(a).applyMatrix4(s.matrix).add(Eu($.hp)),d.rotation.set($.h[0]+Be.y,$.h[1]+Be.x,$.h[2]),d.updateMatrix()}let qe=($,J)=>{let ne=Eu($);return J==="t"&&ne.applyMatrix4(s.matrix),J==="h"&&ne.add(ai(0,u,0)).applyMatrix4(d.matrix),ne};function Ue($){for(let J of["l","r"]){let ne=J==="l"?-1:1,R=ai(l.x*ne,l.y,l.z).applyMatrix4(s.matrix),b=$[J+"hw"],he=E[J+"a"].pose(R,b,Eu($[J+"e"])).clone().negate(),se=b.clone().sub(R).setY(0).add(ai(0,0,.6)).normalize(),ae=he.clone().cross(se);ae.lengthSq()<1e-4&&ae.set(1,0,0),ae.normalize();let ue=ae.clone().cross(he).normalize();y[J].quaternion.setFromRotationMatrix(new Pt().makeBasis(ae,he,ue)),y[J].position.copy(b);let K=J==="r"?$.point:0;P[J].forEach((L,H)=>L.scale.set(1,H===0&&K?1+1.5*K:1-.3*K,1)),v[J].position.set(...$[J+"f"]),v[J].rotation.set(...$[J+"fr"],"YXZ"),v[J].updateMatrix();let N=ai(c.x*ne,c.y,c.z).applyMatrix4(s.matrix),Q=ai(0,.03,-.06).applyMatrix4(v[J].matrix);E[J+"l"].pose(N,Q,Eu($[J+"k"]))}}let $e=($,J)=>($.lhw=qe($.lh,$.lhs),$.rhw=qe($.rh,$.rhs),$);function ze($){let J={x:d.rotation.z*1,z:d.rotation.x*1,y:t.position.y};for(let ne of w){ne.px??=J.x,ne.pz??=J.z,ne.py??=J.y,ne.vx+=-(J.x-ne.px)*26-ne.x*160*$,ne.vz+=-(J.z-ne.pz)*26-ne.z*160*$-(J.y-ne.py)*8;let R=Math.exp(-6*$);ne.vx*=R,ne.vz*=R,ne.x=ra.clamp(ne.x+ne.vx*$,-.6,.6),ne.z=ra.clamp(ne.z+ne.vz*$,-.6,.6),ne.px=J.x,ne.pz=J.z,ne.py=J.y,ne.g.rotation.set(ne.z,0,ne.base+ne.x)}}let ct={ink:new Se,mouth:new Se,halo:new Se},at=[[n.skin.color,"skin"],[n.sole.color,"sole"],[n.dark.color,"dark"],[n.slate.color,"slate"],[n.gold.color,"gold"],[n.gold.emissive,"goldE"],[n.glow.color,"glow"],[n.glow.emissive,"glowE"],[n.frame.color,"frame"],[n.shine.color,"shine"],[n.shine.emissive,"shineE"],[n.screen.color,"screen"],[n.screen.emissive,"screenE"],[ct.ink,"ink"],[ct.mouth,"mouth"],[ct.halo,"halo"]].map(([$,J])=>({c:$,key:J,from:new Se,to:new Se})),ht=1,z,Ht=!1,mt=$=>{for(let J of at)J.c.lerpColors(J.from,J.to,$)},ut={theme($,J=!1){let ne=ni[$];z=ne.brand,ht=J?1:0,C(ne),n.skin.specularIntensity=ne.sheen,n.skin.clearcoat=ne.coat,n.skin.toneMapped!==ne.film&&(n.skin.toneMapped=ne.film,n.skin.needsUpdate=!0);for(let R of at)R.from.copy(R.c),R.to.set(ne[R.key]);J&&mt(1)},object:e,emotions:ca,pickables:[g,T,o],head:d,get emotion(){return ce.id},set($,J=!1){let ne=ca.find(R=>R.id===$)??mu.find(R=>R.id===$);ne&&(oe=J?null:Qe,Ce=J?1:0,we=J?9:0,ce=ne,Xe=0,J?Ve=ce.face:_e-=1.3)},talk($){Ht=$},still(){Ne=_e=0},poke(){_e+=_e>0?2:3.2,Ge=.01},twirl(){ut.twirling||(ut.twirling=1e-4)},lookAt($,J){ft.x=$,ft.y=J},update($,J){if($=Math.min(Math.max($,0),.05),Xe+=$,we+=$,Ce=Math.min(1,Ce+$/.6),_e+=-Ne*190*$,_e*=Math.exp(-7*$),Ne=ra.clamp(Ne+_e*$,-.22,.22),ut.twirling){ut.twirling=Math.min(1,ut.twirling+$/.9);let ae=ut.twirling;Ye=ae*ae*(3-2*ae)*Math.PI*2,ae>=1&&(ut.twirling=0,Ye=0)}ht<1&&(ht=Math.min(1,ht+$/.5),mt(ht*ht*(3-2*ht)));let ne=ce.id==="sleepy"?0:1,R=1-Math.exp(-6*$);Be.x+=(ft.x*.28*ne-Be.x)*R,Be.y+=(ft.y*.16*ne-Be.y)*R;let b=ce.pose(Xe);if(oe&&Ce<1){let ae=Of(Ce),ue={...b};for(let K of ee)ue[K]=Su(oe[K],b[K],ae);for(let K of re)ue[K]=OE(oe[K],b[K],ae);ve(ue),$e(b);for(let K of["lhw","rhw"]){ue[K]=oe[K].clone().lerp(b[K],ae);let N=Math.sin(Math.PI*Ce);ue[K].x+=(K==="lhw"?-1:1)*.16*N,ue[K].z+=.14*N}Ue(ue),Qe=ue}else ve(b),$e(b),Ue(b),Qe=b;ze($);for(let[ae,ue]of[...Object.entries(D),...Object.entries(I)]){let K=(ce.props??[]).includes(ae)||(ce.fx??[]).includes(ae);ue.k=ra.clamp(ue.k+$*(K?we>.2?3.2:0:-7),0,1),ue.g.visible=ue.k>0,ue.g.scale.setScalar(Math.max(.001,K?Of(ue.k):ue.k)),ue.tick&&ue.g.visible&&ue.tick(Xe)}if(W.position.copy(f.position).applyMatrix4(d.matrix),W.quaternion.identity(),I.tear.g.quaternion.copy(d.quaternion),I.confetti.g.position.copy(W.position).negate(),J){e.updateMatrixWorld(!0);for(let ae of X)ae.parent.getWorldQuaternion(Re).invert(),ae.quaternion.copy(Re).multiply(J.quaternion).multiply(BE(0,0,ae.userData.rz??0))}let B=1,he=1;if(we<.13?B=he=1-we/.13:(Ve!==ce.face&&(Ve=ce.face),we<.4&&(B=he=Of((we-.13)/.27))),Ge-=$,Ge<0){let ae=-Ge/.16;ae>=1?Ge=1.8+Math.random()*3:["round","big","angry","focus","wink"].includes(Ve.eyes)&&(B*=Math.abs(1-2*ae))}let se=Ve.look??[0,0];Fe({t:Xe,eye:B,mouth:he,gx:se[0]+Be.x/.28*34,gy:se[1]+Be.y/.16*24})},resetFace(){fe=""},async exportGLB(){let $=ce.id,J=[t,s,d,...w.map(ue=>ue.g),...Object.values(y),...Object.values(v),...P.r,...Object.values(E).flatMap(ue=>ue.bones)],ne=[],R=24,b=4*R;Ne=_e=0,Ye=0,Be.x=Be.y=0,ft.x=ft.y=0,ut.twirling=0;for(let ue of ca){ut.set(ue.id,!0);let K=J.map(()=>({p:[],q:[],s:[]})),N=[];for(let L=0;L<b;L++)ut.update(1/R);for(let L=0;L<=b;L++)L&&ut.update(1/R),N.push(L/R),J.forEach((H,V)=>{let le=K[V];le.p.push(...H.position.toArray()),le.q.push(...H.quaternion.toArray()),le.s.push(...H.scale.toArray())});let Q=J.flatMap((L,H)=>{let V=[new Rr(L.name+".quaternion",N,K[H].q),new Ar(L.name+".position",N,K[H].p)];return(L===t||P.r.includes(L))&&V.push(new Ar(L.name+".scale",N,K[H].s)),V});ne.push(new gl(ue.name,4,Q))}ut.set("happy",!0),ut.update(.001);let B=[W,...Object.values(D).map(ue=>ue.g)],he=B.map(ue=>ue.visible);B.forEach(ue=>{ue.visible=!1});let se=n.skin.color.clone();n.skin.color.set(z);let ae=await new vu().parseAsync(e,{binary:!0,onlyVisible:!0,animations:ne});return n.skin.color.copy(se),B.forEach((ue,K)=>{ue.visible=he[K]}),ut.set($,!0),ae}};function Fe($){$.ink="#"+ct.ink.getHexString(),$.mouthInk="#"+ct.mouth.getHexString(),$.halo="#"+ct.halo.getHexString();let J=Ht?{...Ve,mouth:"open"}:Ve;Ht&&($.mouth*=.22+.5*Math.abs(Math.sin($.t*11))+.28*Math.abs(Math.sin($.t*6.3)));let ne=[$.ink,J.eyes,J.mouth,$.eye.toFixed(2),$.mouth.toFixed(2),$.gx.toFixed(0),$.gy.toFixed(0),/laugh|gasp|sleep/.test(Ve.mouth)||/heart|battery/.test(Ve.eyes)?$.t.toFixed(2):""].join();ne!==fe&&(fe=ne,tg(p,J,$),m.needsUpdate=!0)}return ut.theme("blue",!0),Qe=$e(Object.assign(pu())),ut}var kE={nikolas:Qm},GE=2.45;function VE(n){let e=kE[n];if(!e)return null;let t=e(),i=new Le;i.name="buddy";let s=new ui().setFromObject(t.object);t.object.scale.setScalar(GE/Math.max(.1,s.max.y-s.min.y)),i.add(t.object);let r=[];t.object.traverse(a=>{a.isMesh&&r.push(a)});let o="happy";return{object:i,pickables:r,name:t.name,get emotion(){return o},set(a,l=!1){o=a,t.pose(t.moods?.[a]??"idle",l)},talk:a=>t.talk?.(a),lookAt:(a,l)=>t.lookAt?.(a,l),poke:()=>t.poke?.(),update:a=>t.update(a),theme(){},still(){},twirl(){},resetFace(){}}}var hs=n=>n&&n!=="max"&&VE(n)||Bf();var zf=(n,e,t)=>Math.max(e,Math.min(t,n)),og=["laughing","love","surprised","winking"];function ar(n){let s=Math.tan(11*Math.PI/180),r=Math.max((3.55- -.3)/(2*s),2.9/(2*s*n.aspect)),o=(3.55+-.3)/2;n.position.set(0,o+.6,r),n.lookAt(0,o,0),n.updateProjectionMatrix(),n.updateMatrixWorld()}function WE(n,{theme:e="orange",still:t=!1,onTap:i,character:s}={}){let r=ni[e],o=Ii(n);o.setPixelRatio(Math.min(devicePixelRatio,2));let a=new Bn;a.environment=o.env,a.environmentIntensity=.55;let l=new vn("#ffffff",2.1),c=new vn(r.rim,1.1);l.position.set(-1.6,7,4.4),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.radius=8,l.shadow.normalBias=.03,l.shadow.bias=-4e-4,Object.assign(l.shadow.camera,{left:-3,right:3,top:4,bottom:-2,near:1,far:16}),c.position.set(3,4,-4),a.add(new Zn("#ffffff","#ffd2a8",.85),l,c);let h=new Me(new js(2.2,48),new Qr({color:"#5a3a24",opacity:.16}));h.rotation.x=-Math.PI/2,h.receiveShadow=!0,a.add(h);let u=hs(s);u.theme(e,!0),u.object.traverse(I=>{I.isMesh&&(I.castShadow=!0)});let d=Xm(u);a.add(d.root);let f=new tn(22,1,.1,60);function g(){let I=n.clientWidth,G=n.clientHeight;!I||!G||(o.setSize(I,G,!1),f.aspect=I/G,ar(f))}let x=I=>{let G=n.getBoundingClientRect();G.width&&d.pointer(zf((I.clientX-(G.left+G.width/2))/600,-1,1),zf((I.clientY-(G.top+G.height*.35))/500,-1,1))},p=new eo,m=new De,_=0,T=I=>{let G=n.getBoundingClientRect();if(m.set((I.clientX-G.left)/G.width*2-1,1-(I.clientY-G.top)/G.height*2),p.setFromCamera(m,f),!p.intersectObjects(u.pickables,!0).length)return;let ie=u.emotion;d.poke(),d.hop(.35,og[_++%og.length]),setTimeout(()=>{u.emotion!==ie&&d.mood(ie)},1600),i?.()};addEventListener("pointermove",x),n.addEventListener("click",T);let M=0,w=!1,E=0,y=!1,v=!0,P=I=>{d.update(I,f),a.updateMatrixWorld(!0)},C=I=>{let G=zf((I-M)/1e3,0,.05);M=I,o.ready&&P(G),o.render(a,f),w&&(E=requestAnimationFrame(C))},D=()=>{let I=v&&!y&&!document.hidden&&!t;I!==w&&(w=I,cancelAnimationFrame(E),I&&(M=performance.now(),E=requestAnimationFrame(C)))},U=new ResizeObserver(()=>{g(),o.render(a,f)}),W=new IntersectionObserver(I=>{v=I[I.length-1].isIntersecting,D()});return g(),u.set("happy",!0),u.still(),P(0),o.render(a,f),o.softStart(a,f),U.observe(n),W.observe(n),document.addEventListener("visibilitychange",D),D(),{mood:I=>d.mood(I),say:I=>d.say(I),hush:()=>d.hush(),hop:(I,G)=>d.hop(I,G),jump:I=>d.jump(I),enter:I=>{if(t){d.mood(I??"wave");return}d.enter(I)},look:(I,G)=>d.look(I,G),face:I=>d.face(I),pause(I){y=I,D()},get ready(){return o.ready},get emotion(){return u.emotion},destroy(){v=!1,D(),U.disconnect(),W.disconnect(),document.removeEventListener("visibilitychange",D),removeEventListener("pointermove",x),n.removeEventListener("click",T),a.traverse(I=>{I.geometry?.dispose();for(let G of[I.material].flat())G?.dispose?.()}),o.dispose()}}}var kf={brightness:0,damaged:!1,pressed:!1,highlight:!1,legHighlight:null};function ag(n,e){let t=e.length;for(let s=0;s<t;s++){let r=s,o=Math.abs(n[s][s]);for(let c=s+1;c<t;c++){let h=Math.abs(n[c][s]);h>o&&(o=h,r=c)}if(!(o>1e-30))return null;r!==s&&([n[s],n[r]]=[n[r],n[s]],[e[s],e[r]]=[e[r],e[s]]);let a=n[s],l=a[s];for(let c=s+1;c<t;c++){let h=n[c][s]/l;if(h===0)continue;let u=n[c];for(let d=s;d<t;d++)u[d]-=h*a[d];e[c]-=h*e[s]}}let i=new Float64Array(t);for(let s=t-1;s>=0;s--){let r=e[s],o=n[s];for(let a=s+1;a<t;a++)r-=o[a]*i[a];i[s]=r/o[s]}for(let s=0;s<t;s++)if(!Number.isFinite(i[s]))return null;return i}var lg={red:{vf:1.9,n:2,Rs:10},yellow:{vf:2,n:2,Rs:10},green:{vf:2.1,n:2,Rs:10},blue:{vf:3,n:2.6,Rs:12},white:{vf:3,n:2.6,Rs:12}},Vl=Object.fromEntries(Object.keys(lg).map(n=>{let{vf:e,n:t,Rs:i}=lg[n],s=.02/(Math.exp((e-.02*i)/(t*.02585))-1);return[n,{Is:s,n:t,Rs:i}]}));function Gf(n){return n>5e-5?Math.min(1,Math.sqrt(n/.02)):0}function cg(n,e,t,i){let s=t*Math.log(t/(Math.SQRT2*i));if(n>s&&Math.abs(n-e)>2*t){if(e>0){let r=1+(n-e)/t;return{v:r>0?e+t*Math.log(r):s,limited:!0}}return{v:t*Math.log(n/t),limited:!0}}return{v:n,limited:!1}}function hg(n,e,t){let s=n/t;if(s>40){let o=Math.exp(40);return{i:e*(o*(1+s-40)-1),g:e*o/t}}let r=Math.exp(s);return{i:e*(r-1),g:e*r/t}}function ug(n,e,t,i,s){let r=[];for(let o of n){if(s[o.id])continue;let a=e[o.id];if(a)if(o.kind==="led")i[o.id]=a.current>.05?(i[o.id]??0)+t:0,i[o.id]>=.1-1e-9&&(s[o.id]=!0,r.push({id:o.id,kind:"pop"}));else if(o.kind==="resistor"){let l=a.power>(o.ratingW??.25);i[o.id]=Math.max(0,(i[o.id]??0)+(l?t:-t)),i[o.id]>=.5-1e-9&&(s[o.id]=!0,r.push({id:o.id,kind:"burn"}))}else o.kind==="capacitor"&&o.polarized&&(a.voltage<-1||a.voltage>o.ratedVolts)&&(s[o.id]=!0,r.push({id:o.id,kind:"pop"}))}return r}var pg=1e-12,ga=.001,wu=1e12,mg=1,XE=100,fg=1e-6,Ru=n=>n+"#j",gg=.25,yg=.001,Au=1e-9,Wl=class{specs;index=new Map;nets=[];sources=[];_time=0;vj=new Map;h=Au;capVolts={};damaged={};heat={};constructor(e,t){this.specs=e.map(o=>({...o})),t&&(this._time=t.time,this.capVolts={...t.capVolts},this.damaged={...t.damaged},this.heat={...t.heat});let i=[],s=o=>{i.includes(o)||i.push(o)},r=this.specs.find(o=>o.kind==="battery");r&&r.kind==="battery"&&s(r.neg);for(let o of this.specs)for(let a of Vf(o))s(a);for(let o of this.specs)o.kind==="led"&&s(Ru(o.id));this.nets=i,i.slice(1).forEach((o,a)=>this.index.set(o,a));for(let o of this.specs)o.kind==="battery"&&o.internalOhms<=0&&this.sources.push(o.id)}get time(){return this._time}set(e,t){let i=this.specs.find(s=>s.id===e);if(!i)throw new Error(`circuit: no element "${e}"`);t.closed!==void 0&&i.kind==="switch"&&(i.closed=t.closed),t.ohms!==void 0&&i.kind==="resistor"&&(i.ohms=t.ohms)}getState(){return{time:this._time,capVolts:{...this.capVolts},damaged:{...this.damaged},heat:{...this.heat}}}solve(){this.h=Au;let{x:e,converged:t}=this.operatingPoint();return this.snapshot(e,t,[])}step(e){let t=Math.min(Math.max(e,0),gg),i=Math.max(1,Math.ceil(t/yg-1e-9)),s=[],r=new Float64Array(0),o=!0,a={};for(let c=0;c<i;c++){this.h=t/i||Au;let h=this.operatingPoint();r=h.x,o&&=h.converged;let u=this.states(r);for(let d of this.specs)d.kind==="capacitor"&&(a[d.id]=u[d.id]);for(let d of this.specs)d.kind==="capacitor"&&!this.damaged[d.id]&&(this.capVolts[d.id]=u[d.id].voltage);s.push(...ug(this.specs,u,this.h,this.heat,this.damaged)),this._time+=t/i}this.h=Au;let l=this.snapshot(r,o,s);for(let[c,h]of Object.entries(a))l.elements[c].damaged||(l.elements[c]={...h,damaged:!1});return l}operatingPoint(){let e=new Map(this.vj),t=this.newton(0);if(t)return{x:t,converged:!0};this.vj=new Map(e);let i=null;for(let s=.001;s>=1e-11&&(i=this.newton(s),!!i);s/=10);if(i){let s=this.newton(0);if(s)return{x:s,converged:!0}}return this.vj=e,{x:new Float64Array(this.index.size+this.sources.length),converged:!1}}newton(e){let t=this.index.size,i=t+this.sources.length;if(!i)return new Float64Array(0);let s=null;for(let r=0;r<XE;r++){let o={G:Array.from({length:i},()=>new Float64Array(i)),rhs:new Float64Array(i)};for(let h=0;h<t;h++)o.G[h][h]+=pg+e;for(let h of this.specs)this.stamp(o,h);let a=ag(o.G,o.rhs);if(!a)return null;let l=!1;for(let h of this.specs){if(h.kind!=="led"||this.damaged[h.id])continue;let u=Vl[h.color],d=u.n*.02585,f=this.vj.get(h.id)??0,g=this.at(a,h.anode)-this.at(a,Ru(h.id)),x=cg(g,f,d,u.Is);(x.limited||Math.abs(x.v-f)>fg)&&(l=!0),this.vj.set(h.id,x.v)}let c=s===null;if(s){for(let h=0;h<i;h++)if(Math.abs(a[h]-s[h])>fg*(1+Math.abs(a[h]))){c=!0;break}}if(!l&&!c||!l&&!this.specs.some(h=>h.kind==="led"))return a;s=a}return null}at(e,t){let i=this.row(t);return i>=0?e[i]:0}row(e){return this.index.get(e)??-1}conductance(e,t,i,s){let r=this.row(t),o=this.row(i);r>=0&&(e.G[r][r]+=s),o>=0&&(e.G[o][o]+=s),r>=0&&o>=0&&(e.G[r][o]-=s,e.G[o][r]-=s)}current(e,t,i,s){let r=this.row(t),o=this.row(i);r>=0&&(e.rhs[r]-=s),o>=0&&(e.rhs[o]+=s)}stamp(e,t){if(this.damaged[t.id]){let[i,s]=Vf(t);this.conductance(e,i,s,1/wu);return}switch(t.kind){case"capacitor":{let i=t.farads/this.h;this.conductance(e,t.pos,t.neg,i),this.current(e,t.neg,t.pos,i*(this.capVolts[t.id]??0));break}case"resistor":this.conductance(e,t.a,t.b,1/Math.max(t.ohms,ga));break;case"wire":this.conductance(e,t.a,t.b,1/ga);break;case"switch":this.conductance(e,t.a,t.b,1/(t.closed?ga:wu));break;case"battery":{if(t.internalOhms>0)this.conductance(e,t.pos,t.neg,1/t.internalOhms),this.current(e,t.neg,t.pos,t.volts/t.internalOhms);else{let i=this.index.size+this.sources.indexOf(t.id),s=this.row(t.pos),r=this.row(t.neg);s>=0&&(e.G[s][i]+=1,e.G[i][s]+=1),r>=0&&(e.G[r][i]-=1,e.G[i][r]-=1),e.rhs[i]+=t.volts}break}case"led":{let i=Vl[t.color],s=i.n*.02585,r=Ru(t.id),o=this.vj.get(t.id)??0,{i:a,g:l}=hg(o,i.Is,s);this.conductance(e,t.anode,r,l),this.current(e,t.anode,r,a-l*o),this.conductance(e,r,t.cathode,1/i.Rs);break}default:break}}snapshot(e,t,i){let s={};for(let a of this.nets)a.includes("#")||(s[a]=this.at(e,a));let r=this.states(e),o=!1;for(let a of this.specs)a.kind==="battery"&&r[a.id].current>mg&&(o=!0);return{time:this._time,voltages:s,elements:r,events:i,shortCircuit:o,converged:t}}states(e){let t=s=>this.at(e,s),i={};for(let s of this.specs){let r=0,o=0,a=!!this.damaged[s.id];if(a){let[c,h]=Vf(s);o=t(c)-t(h),r=o/wu}else switch(s.kind){case"capacitor":o=t(s.pos)-t(s.neg),r=s.farads/this.h*(o-(this.capVolts[s.id]??0));break;case"resistor":o=t(s.a)-t(s.b),r=o/Math.max(s.ohms,ga);break;case"wire":o=t(s.a)-t(s.b),r=o/ga;break;case"switch":o=t(s.a)-t(s.b),r=o/(s.closed?ga:wu);break;case"battery":o=t(s.pos)-t(s.neg),r=s.internalOhms>0?(s.volts-o)/s.internalOhms:-(e[this.index.size+this.sources.indexOf(s.id)]??0);break;case"led":o=t(s.anode)-t(s.cathode),r=(t(Ru(s.id))-t(s.cathode))/Vl[s.color].Rs;break;default:break}let l={current:r,voltage:o,power:Math.abs(r*o),damaged:a};s.kind==="switch"&&(l.closed=s.closed),s.kind==="led"&&(l.brightness=a?0:Gf(r)),i[s.id]=l}return i}};function Vf(n){switch(n.kind){case"battery":case"capacitor":return[n.pos,n.neg];case"led":return[n.anode,n.cathode];default:return[n.a,n.b]}}var uo={columns:30,rows:"abcdefghij",railHoles:25,pitch:2.54};var qE=[10,12,15,18,22,27,33,39,47,56,68,82],YE=[...[1,10,100,1e3,1e4].flatMap(n=>qE.map(e=>e*n)),1e6],Wf=["black","brown","red","orange","yellow","green","blue","violet","grey","white"];function Xf(n){let e=Math.floor(Math.log10(n)+1e-9)-1,t=Math.round(n/10**e);return[Wf[Math.floor(t/10)],Wf[t%10],Wf[e],"gold"]}var us={};jg(us,{HIGHLIGHT:()=>Cu,SHARED:()=>Iu,canvasTexture:()=>Dr,disposeTree:()=>$f,insulation:()=>Pu,markShared:()=>Xl,metalAluminium:()=>qf,metalSteel:()=>Us,metalTin:()=>fi,plasticBlack:()=>fo,plasticBoard:()=>Yf,rubber:()=>Zf});var fi=new Gt({color:13949149,metalness:1,roughness:.3,name:"tin"}),Us=new Gt({color:12107462,metalness:1,roughness:.38,name:"steel"}),qf=new Gt({color:14672872,metalness:1,roughness:.25,name:"aluminium"}),Yf=new Rt({color:15987179,roughness:.62,clearcoat:.08,name:"board"}),fo=new Rt({color:1842207,roughness:.42,clearcoat:.25,clearcoatRoughness:.4,name:"black"}),Zf=new Gt({color:2829102,roughness:.85,name:"rubber"}),Cu=new Se(2854143),Mg=new Map,QE={red:15020589,black:2302758,yellow:16041008,green:2269274,blue:2781147,orange:15895070,white:15921903};function Pu(n){let e=Mg.get(n);return e||(e=new Rt({color:QE[n]??8947848,roughness:.45,clearcoat:.35,clearcoatRoughness:.35,name:`wire-${n}`}),e.userData.shared=!0,Mg.set(n,e)),e}function Dr(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"));let r=new an(s);return i&&(r.colorSpace=jt),r.anisotropy=8,r}function Xl(n){return n.userData.shared=!0,n}function $f(n,e=Iu){let t=i=>!!i.userData?.shared;n.traverse(i=>{let s=i;s.geometry&&!(i instanceof zn)&&!t(s.geometry)&&s.geometry.dispose();let r=s.material?Array.isArray(s.material)?s.material:[s.material]:[];for(let o of r)if(!(e.has(o)||t(o))){for(let a of Object.values(o))a instanceof hi&&!t(a)&&a.dispose();o.dispose()}})}var Iu=new Set([fi,Us,qf,Yf,fo,Zf]);var rR=uo.pitch,Jf={width:82.5,depth:54.5,height:8.5},_g=1.2,oR={width:Jf.width-2*_g,depth:Jf.depth-2*_g};var Ts=6,ql={side:2.5,height:14},eb=.8,vg=new Jt(.64,Ts+1,.64);vg.userData.shared=!0;var Eg=new bn(ql.side,ql.height,ql.side,2,.35);Eg.userData.shared=!0;function bg(n,e,t){let i=n.distanceTo(e),s=t+.2*i,r=new O(0,1,0),o=n.clone().lerp(e,.5).addScaledVector(r,s);return new Ln([n.clone(),n.clone().addScaledVector(r,s*.55),o,e.clone().addScaledVector(r,s*.55),e.clone()],!1,"centripetal")}function Kf(n,e,t){let i=new Le;i.name=`jumper-${n}`;let s=[0,1].map(()=>{let l=new Le,c=new Me(vg,fi);c.position.y=-(Ts+1)/2+.5,l.add(c);let h=new Me(Eg,fo);return h.position.y=ql.height/2+.05,l.add(h),i.add(l),l}),r=new Me(new Nt,Pu(n));i.add(r);let o={a:new O,b:new O},a=(l,c)=>{s[0].position.copy(l),s[1].position.copy(c),o.a.copy(l).setY(l.y-Ts),o.b.copy(c).setY(c.y-Ts);let h=new O(0,ql.height-.5,0);r.geometry.dispose(),r.geometry=new Mi(bg(l.clone().add(h),c.clone().add(h),4),72,eb,10,!1)};return a(e,t),{group:i,legTips:o,setEnds:a,setState:()=>{},update:()=>{},dispose:()=>{r.geometry.dispose(),i.removeFromParent()}}}var Sg=new Gt({color:13949149,metalness:.6,roughness:.3,emissive:Cu,emissiveIntensity:.9,name:"leg-lit"});function Nr(n){let e={...kf},t=n.body.map(s=>s.emissive.clone()),i=new Map;for(let s of Object.values(n.legs))for(let r of s)i.set(r,r.material);return{group:n.group,legTips:n.legTips,setState(s,r=!1){let o=e;if(e={...e,...s},e.highlight!==o.highlight&&n.body.forEach((a,l)=>{e.highlight?a.emissive.copy(Cu).multiplyScalar(.16):a.emissive.copy(t[l])}),e.legHighlight!==o.legHighlight)for(let[a,l]of Object.entries(n.legs))for(let c of l)c.material=a===e.legHighlight?Sg:i.get(c)??fi;n.onState?.(e,o,r)},update(s){n.onUpdate?.(s)},dispose(){n.onDispose?.();for(let[s,r]of i)s.material=r;$f(n.group,new Set([...Iu,Sg])),n.group.removeFromParent()}}}function Tg(n,e){let t=new $o,i=n[0].clone();for(let s=1;s<n.length-1;s++){let r=n[s],o=r.clone().sub(n[s-1]).normalize(),a=n[s+1].clone().sub(r).normalize(),l=r.clone().addScaledVector(o,-e),c=r.clone().addScaledVector(a,e);t.add(new Kr(i,l)),t.add(new Qs(l,r.clone(),c)),i=c}return t.add(new Kr(i,n[n.length-1].clone())),t}var tb=null,nb=()=>tb??=Xl(Dr(64,64,n=>{let e=n.createRadialGradient(32,32,2,32,32,32);e.addColorStop(0,"rgba(120,118,115,0.85)"),e.addColorStop(.5,"rgba(140,138,134,0.35)"),e.addColorStop(1,"rgba(150,148,144,0)"),n.fillStyle=e,n.fillRect(0,0,64,64)})),wg=1.8;function ya(n,e,t=1){let i=new Le;i.position.copy(e),n.add(i);let s=Array.from({length:14},(o,a)=>{let l=new Wn({map:nb(),transparent:!0,depthWrite:!1,opacity:0}),c=new zn(l);return i.add(c),{s:c,m:l,delay:a*.05,v:new O((Math.random()-.5)*3,6+Math.random()*5,(Math.random()-.5)*3).multiplyScalar(t),spin:Math.random()}}),r=0;return{update(o){r+=o;for(let a of s){let l=r-a.delay;if(l<0)continue;let c=l/wg;a.s.position.copy(a.v).multiplyScalar(l*(1-.35*c)),a.s.scale.setScalar(t*(1.5+7*c)),a.m.opacity=Math.max(0,c<.12?c/.12:1-(c-.12)/.88)*.8,a.m.rotation=a.spin+l*.6}return r<wg+.7},dispose(){s.forEach(o=>o.m.dispose()),i.removeFromParent()}}}var po=class{list=[];add(e){this.list.push(e)}update(e){this.list=this.list.filter(t=>{let i=t.update(e);return i||t.dispose(),i})}dispose(){this.list.forEach(e=>e.dispose()),this.list=[]}};var ib={red:13111324,yellow:15773184,green:959816,blue:1788120,white:15659770},Lu={red:16726830,yellow:16765498,green:4587386,blue:5211903,white:16777215},Yl={anode:28,cathode:26},Fs=2.54,Kn={r:2.9,h:1,flat:2.45},Hs={r:2.5,h:5.3},Rg=n=>{let e=new Jt(.5,n,.5);return e.translate(0,-n/2,0),e};function sb(){let n=new di,e=Math.acos(Kn.flat/Kn.r);n.absarc(0,0,Kn.r,e,Math.PI*2-e,!1),n.lineTo(Kn.flat,Kn.r*Math.sin(e));let t=new Is(n,{depth:Kn.h,bevelEnabled:!0,bevelThickness:.12,bevelSize:.12,bevelSegments:3,curveSegments:48});return t.rotateX(-Math.PI/2),t.translate(0,.12,0),t}function rb(){let n=[new De(.001,Kn.h),new De(Hs.r,Kn.h)];n.push(new De(Hs.r,Kn.h+Hs.h));for(let e=1;e<=16;e++){let t=e/16*Math.PI/2;n.push(new De(Hs.r*Math.cos(t)+.001,Kn.h+Hs.h+Hs.r*Math.sin(t)))}return new Bi(n,48)}var ob=null,ab=()=>ob??=Xl(Dr(128,128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.25,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}));function Zl(n){let e=new Le;e.name=`led-${n}`;let t=new Se(ib[n]),i=new Rt({color:t,roughness:.12,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:n==="white"?.6:.9,emissive:new Se(Lu[n]),emissiveIntensity:0,depthWrite:!1,name:"epoxy"}),s=new Me(sb(),i);s.renderOrder=2,e.add(s);let r=new Me(rb(),i);r.renderOrder=2,e.add(r);let o=new Le;e.add(o);let a=new Me(new Jt(.9,4.4,.45),Us);a.position.set(Fs/2-.35,Kn.h+2,0),o.add(a);let l=new Me(new $t(.8,.5,.6,20,1,!0),Us);l.position.set(Fs/2-.55,Kn.h+4.45,0),o.add(l);let c=new Me(new Jt(.5,4.2,.45),Us);c.position.set(-Fs/2+.3,Kn.h+1.9,0),o.add(c);let h=new Me(new Jt(.32,.12,.32),new Gt({color:2763306,emissive:new Se(Lu[n]),emissiveIntensity:0}));h.position.set(Fs/2-.55,Kn.h+4.55,0),o.add(h);let u=new Me(new Mi(new Qs(new O(Fs/2-.55,Kn.h+4.6,0),new O(0,Kn.h+5.6,0),new O(-Fs/2+.3,Kn.h+4,0)),16,.03,4),fi);o.add(u);let d=new Me(Rg(Yl.anode),fi);d.position.x=-Fs/2,e.add(d);let f=new Me(Rg(Yl.cathode),fi);f.position.x=Fs/2,e.add(f);let g={anode:new O(-Fs/2,-Yl.anode,0),cathode:new O(Fs/2,-Yl.cathode,0)},x=new zn(new Wn({map:ab(),color:Lu[n],transparent:!0,depthWrite:!1,blending:Cn,opacity:0}));x.position.y=Kn.h+Hs.h+.6,e.add(x);let p=new Me(new Mi(new Ln([[.4,9,.6],[1.2,8.1,1.7],[1.9,7,1.4],[2.3,5.6,1],[2.5,4.6,.3]].map(E=>new O(E[0],E[1],E[2]))),24,.11,5),new Gt({color:1708556,roughness:.9}));p.visible=!1,e.add(p);let m=new Me(new ln(Hs.r+.03,32,10,0,Math.PI*2,0,Math.PI*.42),new Gt({color:1313800,roughness:.95,transparent:!0,opacity:.85}));m.position.y=Kn.h+Hs.h,m.visible=!1,e.add(m);let _=new po,T=0,M=0;return Nr({group:e,legTips:g,legs:{anode:[d],cathode:[f]},body:[],onState(E,y,v){M=E.damaged?0:E.brightness,i.color.copy(t).multiplyScalar(E.damaged?.2:1),i.roughness=E.damaged?.6:.12,p.visible=E.damaged,m.visible=E.damaged,E.damaged&&!y.damaged&&!v&&_.add(ya(e,new O(0,Kn.h+Hs.h+2,0),1)),i.emissive.set(E.highlight&&!M?2854143:Lu[n]),E.highlight&&!M&&(i.emissiveIntensity=.15)},onUpdate(E){T+=E;let y=M*(1+.015*Math.sin(T*47));(y>0||i.emissiveIntensity>0)&&(i.emissiveIntensity=y>0?.15+y*.95:i.emissive.getHex()===2854143?.15:0,i.opacity=y>0?.9+.08*y:n==="white"?.6:.9,h.material.emissiveIntensity=y*6),x.material.opacity=Math.min(.85,y*.95),x.scale.setScalar(8+22*y),_.update(E)},onDispose(){_.dispose(),x.material.dispose()}})}var $l=6.3;function lb(n){let e=Math.abs(n)/($l/2);return e>.94?1.2*Math.sqrt(Math.max(0,1-((e-.94)/.06)**2))*.9+.12:e>.62?1.2:e>.5?1+.2*(.5-.5*Math.cos(Math.PI*(e-.5)/.12)):1}function Ag(n,e,t,i){let s=[];for(let o=0;o<=i;o++){let a=n+(e-n)*(o/i);s.push(new De(Math.max(.001,lb(a)*t),a))}let r=new Bi(s,40);return r.rotateZ(-Math.PI/2),r}var cb={black:1776411,brown:8011031,red:13773346,orange:15759890,yellow:16109337,green:2398780,blue:2381769,violet:8077252,grey:9079434,white:15987696},Cg=new Map,hb=n=>{let e=Cg.get(n);return e||(e=n==="gold"?new Rt({color:14198330,metalness:.85,roughness:.35,name:"band-gold"}):new Rt({color:cb[n],roughness:.5,clearcoat:.3,name:`band-${n}`}),e.userData.shared=!0,Cg.set(n,e)),e},Du=9.4;function jf(n,e=4){let t=Math.max(3,Math.min(8,e))*uo.pitch,i=t/2,s=new Le;s.name=`resistor-${n}`;let r=new Rt({color:14468506,roughness:.55,clearcoat:.25,clearcoatRoughness:.5,name:"resistor-body"}),o=new Me(Ag(-$l/2,$l/2,1,80),r);s.add(o);let[a,l,c,h]=Xf(n),u=[[a,-2.15],[l,-1.3],[c,-.45],[h,2.15]].map(([M,w])=>{let E=new Me(Ag(w-.3,w+.3,1.012,6),hb(M));return s.add(E),E}),d=u.map(M=>M.material),f=new Rt({color:2759184,roughness:.95,name:"scorched"}),g=Math.min(.9,i-$l/2-.15),x=M=>new Me(new Mi(Tg([new O(M*($l/2-.4),0,0),new O(M*i,0,0),new O(M*i,-Du,0)],g),48,.3,8),fi),p=x(-1),m=x(1);s.add(p,m);let _={a:new O(-i,-Du,0),b:new O(i,-Du,0)},T=new po;return Nr({group:s,legTips:_,legs:{a:[p],b:[m]},body:[r],onState(M,w,E){r.color.set(M.damaged?3810326:14468506),r.roughness=M.damaged?.95:.55,r.clearcoat=M.damaged?0:.25,u.forEach((y,v)=>{y.material=M.damaged?f:d[v]}),M.damaged&&!w.damaged&&!E&&T.add(ya(s,new O(0,1.5,0),.8))},onUpdate:M=>T.update(M),onDispose(){T.dispose(),f.dispose()}})}var Nu=uo.pitch,ds={w:6,h:3.4,d:6},ub={black:2763310,red:14693935,blue:3107800,yellow:15909166},Pg=.6;function Qf(n="black"){let e=new Le;e.name=`button-${n}`;let t=new O(Nu,0,1.5*Nu),i=new Me(new bn(ds.w,ds.h,ds.d,3,.35),fo);i.position.set(t.x,ds.h/2+.25,t.z),e.add(i);let s=new Me(new Jt(ds.w+.1,.22,ds.d+.1),Us);s.position.set(t.x,ds.h+.36,t.z),e.add(s);for(let d of[-1,1]){let f=new Me(new Jt(.2,2.2,1.6),Us);f.position.set(t.x+d*(ds.w/2+.1),ds.h-.6,t.z),e.add(f)}let r=new Rt({color:ub[n],roughness:.35,clearcoat:.5,clearcoatRoughness:.3,name:"button-cap"}),o=new Le;o.position.set(t.x,ds.h+.47,t.z),e.add(o);let a=new Me(new $t(1.75,1.75,1.3,40),r);a.position.y=.65,o.add(a);let l=new Me(new ln(1.75,40,10,0,Math.PI*2,0,Math.PI*.18),r);l.position.y=1.3-1.75*Math.cos(Math.PI*.18),o.add(l);let c={},h={},u=[["1",0,0],["2",0,3],["3",2,0],["4",2,3]];for(let[d,f,g]of u){let x=f*Nu,p=g*Nu,m=g===0?-1:1,_=t.z+m*(ds.d/2-.2),T=.9,M=new Me(new Jt(.7,.3,Math.abs(p-_)+.3),fi);M.position.set(x,T,(p+_)/2),e.add(M);let w=new Me(new Jt(.7,T+Ts+.15,.3),fi);w.position.set(x,(T-Ts)/2,p),e.add(w),c[d]=[M,w],h[d]=new O(x,-Ts,p)}return Nr({group:e,legTips:h,legs:c,body:[r],onState(d){o.position.y=ds.h+.47-(d.pressed?Pg:0)}})}var Ig={volts:3,internalOhms:50},xa={w:28,h:4.4,d:36},ep=12,tp=3.2;function db(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d"),t=e.createRadialGradient(200,190,20,256,256,256);t.addColorStop(0,"#f4f6f9"),t.addColorStop(.7,"#cfd4db"),t.addColorStop(1,"#a9b0ba"),e.fillStyle=t,e.beginPath(),e.arc(256,256,256,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(80, 88, 100, .35)",e.lineWidth=10,e.beginPath(),e.arc(256,256,226,0,Math.PI*2),e.stroke(),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#e3262d",e.font="800 150px Poppins, Arial, sans-serif",e.fillText("+",256,112),e.fillStyle="#4b5361",e.font="800 150px Poppins, Arial, sans-serif",e.fillText("3V",256,290),e.fillStyle="#6b7380",e.font="700 56px Poppins, Arial, sans-serif",e.fillText("CR2032",256,400);let i=new an(n);return i.colorSpace=jt,i.anisotropy=8,i}function Uu(){let n=[],e=a=>(n.push(a),a),t=new Le;t.name="coin-cell";let i=new Me(e(new bn(xa.w,xa.h,xa.d,4,2)),us.plasticBlack);i.position.y=xa.h/2,t.add(i);let s=new Me(e(new $t(ep,ep,tp,64,1,!0)),us.metalSteel);s.position.y=xa.h+tp/2,t.add(s);let r=new Me(e(new js(ep,64)),e(new Rt({map:e(db()),metalness:.6,roughness:.32,clearcoat:.3})));r.rotation.x=-Math.PI/2,r.position.y=xa.h+tp+.01,t.add(r);let o=e(new Jt(6,.8,10));for(let a of[-1,1]){let l=new Me(o,us.metalTin);l.position.set(0,.5,a*21),t.add(l)}return t.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),{group:t,dispose(){n.forEach(a=>a.dispose()),t.removeFromParent()}}}var vt=(n=0,e=0,t=0)=>new O(n,e,t),Ma=(n,e,t)=>Math.max(e,Math.min(t,n)),fb=n=>n*n*(3-2*n),np=n=>1-(1-n)**3,Lg=n=>n*n*n,Ut={x:62,z:32},ip=3.4,pb=2.6,pi={battery:{at:vt(-Ut.x,0,0),gap:[vt(-Ut.x,0,-25),vt(-Ut.x,0,25)],box:[30,62]},wire:{at:vt(0,0,-Ut.z),gap:[vt(-17,0,-Ut.z),vt(17,0,-Ut.z)],box:[46,18]},led:{at:vt(Ut.x,0,0),gap:[vt(Ut.x,0,-3.3),vt(Ut.x,0,3.3)],box:[22,28]}},lr={at:vt(0,0,Ut.z),half:11},sp={wide:{battery:vt(136,0,-26),wire:vt(136,0,2),led:vt(136,0,28),panel:[104,-48,64,96]},tall:{battery:vt(-46,0,64),wire:vt(4,0,64),led:vt(48,0,64),panel:[-80,48,160,32]}},Ur={x0:-Ut.x-50,x1:Ut.x+34,z0:-Ut.z-22,z1:Ut.z+34},_a=["battery","wire","led"],mb=[[vt(-Ut.x,0,-25),vt(-Ut.x,0,-Ut.z),vt(-17,0,-Ut.z)],[vt(17,0,-Ut.z),vt(Ut.x,0,-Ut.z),vt(Ut.x,0,-3.3)],[vt(Ut.x,0,3.3),vt(Ut.x,0,Ut.z),vt(lr.half,0,Ut.z)],[vt(-lr.half,0,Ut.z),vt(-Ut.x,0,Ut.z),vt(-Ut.x,0,25)]];function op(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new an(i);return s.colorSpace=jt,s.anisotropy=8,s}var Wi={x0:-120,x1:120,z0:-60,z1:56};function gb(){let e=(Wi.x1-Wi.x0)*8,t=(Wi.z1-Wi.z0)*8,i=r=>(r-Wi.x0)*8,s=r=>(r-Wi.z0)*8;return op(e,t,r=>{let o=(a,l,c,h,u)=>{r.beginPath(),r.roundRect(a,l,c,h,u)};r.setLineDash([24,2.2*8]),r.lineWidth=1.1*8,r.strokeStyle="#94a0b4";for(let a of Object.values(pi)){let[l,c]=a.box;o(i(a.at.x-l/2),s(a.at.z-c/2),l*8,c*8,32),r.stroke()}r.setLineDash([]),r.textAlign="center",r.textBaseline="middle",r.fillStyle="#5f6878",r.font="800 48px Poppins, Arial, sans-serif",r.fillText("BATTERY",i(-Ut.x-34),s(0)),r.fillText("WIRE",i(0),s(-Ut.z-15)),r.fillText("LED",i(Ut.x+22),s(0)),r.fillText("SWITCH",i(0),s(Ut.z+13)),r.font="800 64px Poppins, Arial, sans-serif",r.fillStyle="#e3262d",r.fillText("+",i(-Ut.x-9),s(-24)),r.fillText("+",i(Ut.x+9),s(-6)),r.fillStyle="#4b5361",r.fillText("\u2212",i(-Ut.x-9),s(24)),r.fillText("\u2212",i(Ut.x+9),s(6))})}var yb=()=>{let n=op(64,64,e=>{e.fillStyle="#ffffff",e.fillRect(0,0,64,64),e.fillStyle="#dde2ea",e.beginPath(),e.arc(32,32,4.5,0,Math.PI*2),e.fill()});return n.wrapS=n.wrapT=Sr,n.repeat.set(250,250),n},xb=(n,e)=>op(n*8,e*8,t=>{t.fillStyle="#eef1f6",t.beginPath(),t.roundRect(0,0,n*8,e*8,72),t.fill(),t.fillStyle="#9ca5b4",t.font="800 40px Poppins, Arial, sans-serif",t.textAlign="left",t.textBaseline="top",t.fillText("PARTS",40,30)}),rp=class{constructor(e){this.pts=e,this.cum=[0];for(let t=1;t<e.length;t++)this.cum.push(this.cum[t-1]+e[t].distanceTo(e[t-1]))}get length(){return this.cum[this.cum.length-1]||0}at(e,t){let i=this.cum,s=i.length,r=i[s-1];e=(e%r+r)%r;let o=0,a=s-1;for(;a-o>1;){let l=o+a>>1;i[l]<=e?o=l:a=l}return t.lerpVectors(this.pts[o],this.pts[a],(e-i[o])/(i[a]-i[o]||1))}};function Mb(n,{theme:e="orange",still:t=!1,onEvent:i=()=>{}}={}){let s=ni[e]??ni.orange,r=Ii(n),o=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;r.setPixelRatio(Math.min(devicePixelRatio,2));let a=[],l=Y=>(a.push(Y),Y),c=new Bn;c.environment=r.env,c.environmentIntensity=.85;let h=new vn("#ffffff",1.6),u=new vn(s.rim,.5);h.position.set(-60,220,90),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.radius=6,h.shadow.normalBias=.5,h.shadow.bias=-5e-4,Object.assign(h.shadow.camera,{left:-140,right:140,top:130,bottom:-130,near:20,far:500}),u.position.set(90,120,-140),c.add(new Zn("#ffffff","#ffe8d2",.6),h,u);let d=Y=>Y.traverse(S=>{S.isMesh&&(S.castShadow=!0)}),f=new Me(l(new yn(2e3,2e3)),l(new Gt({map:l(yb()),roughness:.9})));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,c.add(f);let g=new Me(l(new yn(Wi.x1-Wi.x0,Wi.z1-Wi.z0)),l(new Gt({map:l(gb()),transparent:!0,roughness:.8,depthWrite:!1})));g.rotation.x=-Math.PI/2,g.position.set((Wi.x0+Wi.x1)/2,.03,(Wi.z0+Wi.z1)/2),g.receiveShadow=!0,c.add(g);let x={};for(let[Y,S]of Object.entries(sp)){let[A,F,k,q]=S.panel,ge=new Me(l(new yn(k,q)),l(new Gt({map:l(xb(k,q)),transparent:!0,roughness:.8,depthWrite:!1})));ge.rotation.x=-Math.PI/2,ge.position.set(A+k/2,.05,F+q/2),ge.receiveShadow=!0,ge.visible=!1,c.add(ge),x[Y]=ge}let p="wide",m=sp.wide,_=1,T=l(new Gt({color:"#2f3542",roughness:.5,emissive:"#ffb000",emissiveIntensity:0})),M=l(new $t(ip/2,ip/2,.6,24));for(let Y of mb)for(let S=0;S<Y.length;S++){let A=new Me(M,T);if(A.position.copy(Y[S]).setY(.3),A.receiveShadow=!0,c.add(A),S===Y.length-1)break;let F=Y[S],k=Y[S+1],q=F.distanceTo(k),ge=new Me(l(new Jt(q,.6,ip)),T);ge.position.copy(F).lerp(k,.5).setY(.3),ge.rotation.y=-Math.atan2(k.z-F.z,k.x-F.x),ge.receiveShadow=!0,c.add(ge)}let w=l(new $t(3.1,3.1,.9,28)),E=[];for(let[Y,S]of Object.entries(pi))for(let A of S.gap){let F=new Me(w,l(new Gt({color:"#d4d8dd",metalness:1,roughness:.3,emissive:"#22c55e",emissiveIntensity:0})));F.position.copy(A).setY(.45),c.add(F),E.push({m:F,id:Y,flash:0})}for(let Y of Object.values(pi)){let[S,A]=Y.box;Y.glow=l(new Bt({color:"#1c9bf0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));let F=new Me(l(new yn(S+4,A+4)),Y.glow);F.rotation.x=-Math.PI/2,F.position.copy(Y.at).setY(.08),c.add(F),Y.on=0,Y.want=0,Y.near=0}let y={closed:!1,angle:.95,glow:0,busy:!1},v=new Le;v.position.copy(lr.at),c.add(v);let P=new Me(l(new bn(30,2.4,9,3,1)),l(new Rt({color:"#ffffff",roughness:.45,clearcoat:.4})));P.position.y=1.2,v.add(P);let C=l(new bn(3.2,7,4.2,2,.6)),D=new Me(C,us.metalSteel);D.position.set(-lr.half,5.5,0),v.add(D);let U=new Me(C,us.metalSteel);U.position.set(lr.half,5.5,0),v.add(U);let W=new Le;W.position.set(-lr.half,7.6,0),v.add(W);let I=new Me(l(new bn(lr.half*2+2,1.1,2.6,2,.4)),us.metalAluminium);I.position.x=lr.half,W.add(I);let G=l(new Rt({color:"#e3262d",roughness:.35,clearcoat:.6,emissive:"#ff6a4a",emissiveIntensity:0})),ie=new Me(l(new jn(2.2,5,8,20)),G);ie.rotation.z=Math.PI/2,ie.position.set(lr.half*2+4.5,0,0),W.add(ie);let X=new Me(l(new Jt(46,30,22)),l(new Bt({visible:!1})));X.position.set(3,10,0),v.add(X),d(v);let pe={},ee=l(new ln(1,12,10)),re=l(new Bt({visible:!1}));function ce(Y,S,A,F,k){let q=new Le;q.add(S),c.add(q);let ge=new Me(ee,re);ge.scale.setScalar(A),ge.position.y=4,q.add(ge);let xe={id:Y,g:q,obj:S,grab:ge,placedTurn:F,trayTurn:k,state:"tray",pos:m[Y].clone(),turn:k,hover:0,pop:0,bob:Math.random()*6};return pe[Y]=xe,xe}let Ve=Uu();d(Ve.group),ce("battery",Ve.group,26,0,Math.PI/2);let Xe=new Le;{let F=us.insulation("yellow"),k=new Ln([vt(-17+4.5,1.7,0),vt(-7,1.7+2.2,-3.5),vt(0,1.7+3,-4.5),vt(7,1.7+2.2,-3.5),vt(17-4.5,1.7,0)],!1,"centripetal");Xe.add(new Me(l(new Mi(k,48,1.7,14,!1)),F));let q=l(new ln(1.7,14,10)),ge=l(new $t(.75,.75,4.5+.6,12));for(let xe of[-1,1]){let Pe=new Me(q,F);Pe.position.set(xe*(17-4.5),1.7,0),Xe.add(Pe);let He=new Me(ge,us.metalTin);He.rotation.z=Math.PI/2,He.position.set(xe*(17-4.5/2),.9,0),Xe.add(He)}d(Xe)}ce("wire",Xe,22,0,0);let oe=Zl("red");oe.group.scale.setScalar(pb),oe.group.position.y=1.2,d(oe.group),oe.group.traverse(Y=>{Y.isMesh&&Y.geometry?.parameters?.height>=20&&(Y.scale.y=.06)}),ce("led",oe.group,20,-Math.PI/2,-Math.PI/2);let Ce=new os("#ff3b2e",0,110,1.6);Ce.position.set(Ut.x,26,0),c.add(Ce);let we=new Me(l(new er(14,16.5,48)),l(new Bt({color:"#1c9bf0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1})));we.rotation.x=-Math.PI/2,we.position.y=.12,c.add(we);let Ne=Y=>{Y.g.position.copy(Y.pos),Y.g.rotation.y=Y.turn,Y.g.scale.setScalar(1+.07*Y.hover+.1*Y.pop)};Object.values(pe).forEach(Ne);let _e=new rp([vt(-Ut.x,0,-25),vt(-Ut.x,0,-Ut.z),vt(Ut.x,0,-Ut.z),vt(Ut.x,0,Ut.z),vt(-Ut.x,0,Ut.z),vt(-Ut.x,0,25),vt(-Ut.x,0,-25)].map(Y=>Y.setY(1.6))),Ge=54,ft=l(new Bt({color:"#ffc21a",toneMapped:!1,transparent:!0})),Be=new Xn(l(new ln(1.25,12,10)),ft,Ge);Be.frustumCulled=!1,Be.visible=!1,c.add(Be);let Ye=new Zt,Qe=vt(),fe=null,Re=null,ve=0,qe=!1,Ue=!1,$e=Y=>pe[Y].state==="in",ze=()=>_a.every($e);function ct(){let Y=[{kind:"switch",id:"sw",a:"S1",b:"S2",closed:y.closed},{kind:"wire",id:"l1",a:"P",b:"WA"},{kind:"wire",id:"l2",a:"WB",b:"LA"},{kind:"wire",id:"l3",a:"LK",b:"S1"},{kind:"wire",id:"l4",a:"S2",b:"N"}];return $e("battery")&&Y.push({kind:"battery",id:"bat",pos:"P",neg:"N",...Ig}),$e("wire")&&Y.push({kind:"wire",id:"w",a:"WA",b:"WB"}),$e("led")&&Y.push({kind:"led",id:"led",anode:"LA",cathode:"LK",color:"red"}),Y}let at=Y=>{fe=new Wl(ct(),Y),Re=fe.solve()},ht=[],z=(Y,S,A)=>{ht.push({t:0,dur:Y,fn:S,done:A})},Ht=(Y,S)=>z(Y,()=>{},S);function mt(Y){let S=pi[Y.id],A=Y.pos.clone(),F=S.at.clone().setY(10),k=Y.turn;Y.state="fly",z(.16,q=>{let ge=np(q);Y.pos.lerpVectors(A,F,ge),Y.turn=k+(Y.placedTurn-k)*ge},()=>z(.12,q=>{Y.pos.lerpVectors(F,S.at,Lg(q))},()=>{Y.pos.copy(S.at),Y.turn=Y.placedTurn,Y.state="in",Y.pop=1,S.want=0,E.filter(q=>q.id===Y.id).forEach(q=>{q.flash=1}),Un(.7),at(fe.getState()),i("placed",Y.id),ze()&&!Ue&&(Ue=!0,Ht(.4,()=>i("ready")))}))}function ut(Y){let S=pi[Y.id],A=Y.pos.clone(),F=S.at.clone().setY(10),k=Y.turn;Y.state="fly",S.want=1,z(.6,q=>{let ge=fb(q);Y.pos.lerpVectors(A,F,ge),Y.pos.y+=22*Math.sin(Math.PI*q),Y.turn=k+(Y.placedTurn-k)*ge},()=>mt(Y))}function Fe(Y){let S=Y.pos.clone(),A=m[Y.id].clone(),F=Y.turn;Y.state="fly",z(.45,k=>{let q=np(k);Y.pos.lerpVectors(S,A,q),Y.pos.y+=12*Math.sin(Math.PI*k),Y.turn=F+(Y.trayTurn-F)*q},()=>{Y.state="tray"})}function $(Y=!y.closed){if(!ze()||y.busy)return;y.busy=!0;let S=y.angle,A=Y?0:.95;z(.24,F=>{y.angle=S+(A-S)*(Y?Lg(F):np(F))},()=>{y.angle=A,y.closed=Y,y.busy=!1,Un(Y?.9:.4),at(fe.getState()),i("switch",Y?"on":"off")})}let J=new eo,ne=new De,R=new Zi(vt(0,1,0),0),b=vt(),B=Y=>{let S=n.getBoundingClientRect();ne.set((Y.clientX-S.left)/S.width*2-1,1-(Y.clientY-S.top)/S.height*2),J.setFromCamera(ne,de)},he=(Y=0)=>(R.constant=-Y,J.ray.intersectPlane(R,b)?b:null),se={x:0,y:0},ae=null,ue=null,K=null,N=null;function Q(){for(let Y of Object.values(pe))if(Y.state==="tray"&&J.intersectObject(Y.grab).length)return{kind:"part",p:Y};return ze()&&J.intersectObject(X).length?{kind:"switch"}:null}let L=(Y,S)=>{let A=null,F=1e9;for(let[k,q]of Object.entries(pi)){if($e(k))continue;let ge=Math.hypot((Y-q.at.x)/(q.box[0]/2+10),(S-q.at.z)/(q.box[1]/2+10));ge<F&&(F=ge,A=k)}return A&&F<1?A:null};function H(Y){if(!t&&(B(Y),K={x:Y.clientX,y:Y.clientY,moved:0},N=Q(),N?.kind==="part")){let S=N.p;S.state="drag",ue={p:S,to:S.pos.clone().setY(14),over:null},pi[S.id].want=1,n.setPointerCapture(Y.pointerId),n.style.cursor="grabbing",i("grab",S.id)}}function V(Y){let S=n.getBoundingClientRect();if(se.x=Ma((Y.clientX-S.left)/S.width*2-1,-1,1),se.y=Ma((Y.clientY-S.top)/S.height*2-1,-1,1),K&&(K.moved=Math.max(K.moved,Math.hypot(Y.clientX-K.x,Y.clientY-K.y))),B(Y),ue){let A=he(8);if(!A)return;let F=Ma(A.x,-160,160),k=Ma(A.z,-90,100),q=L(F,k),ge=q===ue.p.id;ue.to.set(ge?pi[q].at.x:F,ge?7:14,ge?pi[q].at.z:k),ge&&ue.over!==q&&i("near",ue.p.id),ue.over=q,pi[ue.p.id].near=ge?1:0;return}Y.pointerType!=="touch"&&(ae=t?null:Q(),n.style.cursor=ae?ae.kind==="part"?"grab":"pointer":"")}function le(Y){let S=!K||K.moved<6;if(K=null,ue){let{p:F,over:k}=ue;ue=null,n.style.cursor="",pi[F.id].near=0,k===F.id?mt(F):S?ut(F):(pi[F.id].want=0,Fe(F),k?i("wrong",k):i("drop",F.id));return}if(!S||!N)return;B(Y);let A=Q();A?.kind===N.kind&&(A.kind==="switch"&&$(),N=null)}function ye(){ue||(ae=null,n.style.cursor="")}n.addEventListener("pointerdown",H),n.addEventListener("pointermove",V),n.addEventListener("pointerup",le),n.addEventListener("pointercancel",le),n.addEventListener("pointerleave",ye);let de=new tn(24,1,1,4e3),Oe=vt(),Ze=vt(),Ae=vt(0,1,0),Je=vt(),nt=vt(),me=vt(),We=null,gt=!1,cn=()=>Object.values(pe).some(Y=>Y.state!=="in");function on(){let Y=[[Ur.x0,Ur.z0],[Ur.x1,Ur.z0],[Ur.x0,Ur.z1],[Ur.x1,Ur.z1]];if(cn()){let[He,tt,Mt,bt]=m.panel;Y.push([He,tt],[He+Mt,tt],[He,tt+bt],[He+Mt,tt+bt])}let S=Y.map(([He,tt])=>vt(He,0,tt)),A=new ui;S.forEach(He=>A.expandByPoint(He));let F=A.getCenter(vt()).setY(0),k=(gt?62:55)*Math.PI/180;Ze.set(0,Math.sin(k),Math.cos(k));let q=Math.tan(de.fov*Math.PI/360)*.95,ge=q*de.aspect*.97,xe=40,Pe=5e3;for(let He=0;He<30;He++){let tt=(xe+Pe)/2;de.position.copy(F).addScaledVector(Ze,tt),de.lookAt(F),de.updateMatrixWorld(),S.every(bt=>{Oe.copy(bt).applyMatrix4(de.matrixWorldInverse);let et=-Oe.z;return et>0&&Math.abs(Oe.x)/et<=ge&&Math.abs(Oe.y)/et<=q})?Pe=tt:xe=tt}return{look:F,pos:F.clone().addScaledVector(Ze,Pe)}}let _t={pos:vt(),look:vt(),vp:vt(),vl:vt(),lean:vt(),vlean:vt(),dolly:0,shake:0,set:!1,focus:null,focusUntil:0},mi=(Y,S,A,F,k)=>{for(let q=0,ge=Math.ceil(k/.008);q<ge;q++){let xe=k/ge;S.addScaledVector(Oe.copy(A).sub(Y).multiplyScalar(F*F).addScaledVector(S,-2*F),xe),Y.addScaledVector(S,xe)}},Un=(Y=1)=>{o||(_t.shake=Math.max(_t.shake,Y))},Fn=(Y,S)=>{_t.focus=Y.clone(),_t.focusUntil=Te+S};function Rn(){let Y=n.clientWidth,S=n.clientHeight;if(!Y||!S)return;r.setSize(Y,S,!1),de.aspect=Y/S,gt=de.aspect<1.25;let A=gt?"tall":"wide";if(A!==p||!x[A].visible){p=A,m=sp[A],x.wide.visible=A==="wide",x.tall.visible=A==="tall";for(let F of Object.values(pe))F.state==="tray"&&F.pos.copy(m[F.id])}de.fov=gt?28:22,de.updateProjectionMatrix(),We=on(),_t.set||(_t.set=!0,_t.look.copy(We.look),_t.pos.copy(We.pos),o||_t.pos.sub(We.look).multiplyScalar(1.3).applyAxisAngle(Ae,.3).add(We.look)),Ee(0)}function Ee(Y){me.set(0,0,0);let S=0;if(ue?(me.copy(ue.p.pos).sub(We.look).multiplyScalar(.12),S=.06):_t.focus&&Te<_t.focusUntil?(me.copy(_t.focus).sub(We.look).multiplyScalar(.3),S=.16):ae?.kind==="part"&&(me.copy(ae.p.pos).sub(We.look).multiplyScalar(.04),S=.02),me.y=0,o&&(me.multiplyScalar(.3),S*=.3),Y>0&&(mi(_t.lean,_t.vlean,me,3,Y),_t.dolly+=(S-_t.dolly)*(1-Math.exp(-3.5*Y)),mi(_t.look,_t.vl,We.look,o?6:2.4,Y),mi(_t.pos,_t.vp,We.pos,o?6:2.4,Y)),nt.copy(_t.look).add(_t.lean),Je.copy(_t.pos).sub(_t.look).multiplyScalar(1-_t.dolly),o||Je.applyAxisAngle(Ae,.018*Math.sin(Te*.3)+se.x*.03),de.position.copy(nt).add(Je),_t.shake>.001){let F=_t.shake*.8;de.position.x+=F*Math.sin(Te*47),de.position.z+=F*Math.sin(Te*39+1),_t.shake*=Math.exp(-9*Y)}de.lookAt(nt);let A=Je.length();de.near=A/10,de.far=A*4,de.updateProjectionMatrix(),de.updateMatrixWorld()}let Te=0,st=0,yt=0;function Tt(Y){Te+=Y;for(let xe=ht.length-1;xe>=0;xe--){let Pe=ht[xe];Pe.t+=Y;let He=Math.min(1,Pe.t/Pe.dur);Pe.fn(He),He>=1&&(ht.splice(xe,1),Pe.done?.())}for(let xe of Object.values(pe)){xe.state==="drag"&&(xe.pos.lerp(ue.to,1-Math.exp(-18*Y)),xe.turn+=((ue.over===xe.id?xe.placedTurn:xe.trayTurn)-xe.turn)*(1-Math.exp(-10*Y))),xe.state==="tray"&&!o&&(xe.pos.y=1.2*Math.max(0,Math.sin(Te*2.6+xe.bob))**2);let Pe=ae?.kind==="part"&&ae.p===xe||xe.state==="drag"?1:0;xe.hover+=(Pe-xe.hover)*(1-Math.exp(-12*Y)),xe.pop=Math.max(0,xe.pop-Y*4),Ne(xe)}let S=cn();(S?1:0)!==Math.round(_)&&(_===0||_===1)&&(We=on()),_+=((S?1:0)-_)*(1-Math.exp(-4*Y)),Math.abs(_-(S?1:0))<.01&&(_=S?1:0),x[p].material.opacity=_;let A=ue?null:_a.find(xe=>pe[xe].state==="tray");we.material.opacity=A?.55+.35*Math.sin(Te*4):Math.max(0,we.material.opacity-Y*3),A&&(we.position.x=pe[A].pos.x,we.position.z=pe[A].pos.z,we.scale.setScalar(1+.08*Math.sin(Te*4)));for(let xe of _a)!ue&&pi[xe].want<1&&(pi[xe].want=xe===A?.6:0);for(let xe of Object.values(pi))xe.on+=(xe.want-xe.on)*(1-Math.exp(-8*Y)),xe.glow.opacity=xe.on*(.1+.07*Math.sin(Te*5)+.2*xe.near);for(let xe of E)xe.flash=Math.max(0,xe.flash-Y*2.2),xe.m.material.emissiveIntensity=xe.flash*1.4;W.rotation.z=y.angle;let F=Ue&&!y.closed;y.glow+=((F?1:0)-y.glow)*(1-Math.exp(-6*Y)),G.emissiveIntensity=y.glow*(.3+.35*Math.sin(Te*6)),v.scale.setScalar(1+.05*(ae?.kind==="switch"?1:0)+.03*y.glow*Math.max(0,Math.sin(Te*6))),Re=fe.step(Y);let k=Re.elements.led,q=k&&!k.damaged?k.brightness??0:0;ve+=(q-ve)*(1-Math.exp(-(q>ve?7:12)*Y)),oe.setState({brightness:ve,damaged:!!k?.damaged}),oe.update(Y),Ce.intensity=ve*3200,!qe&&q>.3&&(qe=!0,Un(.5),Fn(pi.led.at,1.6),i("lit"));let ge=k&&!k.damaged?k.current:0;if(st+=((ge>.002?1:0)-st)*(1-Math.exp(-5*Y)),T.emissiveIntensity=st*.6,Be.visible=st>.02,ft.opacity=st,Be.visible){yt=(yt+Y*.06*Ma(ge/.015,.3,3))%1;for(let xe=0;xe<Ge;xe++)_e.at((yt+xe/Ge)*_e.length,Qe),Ye.position.copy(Qe),Ye.scale.setScalar(.85+.2*Math.sin(Te*6+xe)),Ye.updateMatrix(),Be.setMatrixAt(xe,Ye.matrix);Be.instanceMatrix.needsUpdate=!0}Ee(Y),c.updateMatrixWorld(!0)}let je=0,en=!1,On=0,Gn=!0,li=Y=>{let S=Ma((Y-je)/1e3,0,.05);je=Y,r.ready&&Tt(S),r.render(c,de),en&&(On=requestAnimationFrame(li))},Ai=()=>{let Y=Gn&&!document.hidden;Y!==en&&(en=Y,cancelAnimationFrame(On),Y&&(je=performance.now(),On=requestAnimationFrame(li)))},ke=new ResizeObserver(()=>{Rn(),r.render(c,de)}),te=new IntersectionObserver(Y=>{Gn=Y[Y.length-1].isIntersecting,Ai()});return at(),Rn(),Tt(0),r.render(c,de),r.softStart(c,de),ke.observe(n),te.observe(n),document.addEventListener("visibilitychange",Ai),Ai(),{get stage(){return _a.find(Y=>!$e(Y))??(y.closed?"done":"switch")},get ready(){return r.ready},get reading(){let Y=Re?.elements.led;return{ma:Y?Y.current*1e3:0,lit:ve>.3}},auto(){let Y=_a.find(S=>pe[S].state==="tray");Y?ut(pe[Y]):ze()&&!y.closed&&$(!0)},nudge(){let Y=_a.find(S=>pe[S].state==="tray");Y&&(pi[Y].want=1,pe[Y].pop=1)},flow(){},destroy(){Gn=!1,Ai(),ke.disconnect(),te.disconnect(),document.removeEventListener("visibilitychange",Ai),n.removeEventListener("pointerdown",H),n.removeEventListener("pointermove",V),n.removeEventListener("pointerup",le),n.removeEventListener("pointercancel",le),n.removeEventListener("pointerleave",ye),Ve.dispose(),oe.dispose(),a.forEach(Y=>Y.dispose?.()),r.dispose()}}}var Dg={battery:{make:()=>Uu(),yaw:.45,pitch:.62,zoom:1.05},led:{make:()=>Zl("red"),yaw:.6,pitch:.22,zoom:1.08},resistor:{make:()=>jf(470,4),yaw:.35,pitch:.5,zoom:.96},wire:{make:()=>Kf("yellow",new O(-13,0,0),new O(13,0,0)),yaw:.3,pitch:.38,zoom:1},button:{make:()=>Qf("black"),yaw:.5,pitch:.55,zoom:1.05}};function _b(n=320,e=Object.keys(Dg)){let t={};for(let i of e){let s=Dg[i];if(!s)continue;let r=s.make(),o=new Bn;o.environmentIntensity=.95;let a=new vn("#ffffff",1.3);a.position.set(-1,2.2,1.6);let l=new Zn("#ffffff","#ffe2c4",.5);o.add(r.group,a,l),r.group.updateMatrixWorld(!0);let c=new ui().setFromObject(r.group),h=c.getBoundingSphere(new Ji),u=new tn(24,1,.1,5e3),d=h.radius/Math.sin(12*Math.PI/180)/s.zoom;u.position.set(Math.sin(s.yaw)*Math.cos(s.pitch),Math.sin(s.pitch),Math.cos(s.yaw)*Math.cos(s.pitch)).multiplyScalar(d).add(h.center),u.lookAt(h.center),u.near=d/20,u.far=d*4,u.updateProjectionMatrix(),t[i]=Gm(o,u,n,n),r.dispose()}return t}var vb=[[0,-1],[.5,-.9],[.84,-.5],[.92,0],[.86,.4],[.74,.78],[.46,.56],[.34,.92],[.02,1.5],[-.22,.98],[-.5,.56],[-.76,.22],[-.9,-.12],[-.84,-.5],[-.5,-.9]];function Fr(n=88,e=12){let t=new Ln(vb.map(([u,d])=>new O(u,d,0)),!0,"centripetal").getPoints(n).slice(0,n),i=[],s=[],r=-.3,o=(u,d)=>{let f=Math.sin(d/e*Math.PI/2),g=Math.cos(d/e*Math.PI/2);for(let x of t)i.push(x.x*f,r+(x.y-r)*f,u*.5*g*(1-.35*Math.max(0,f*x.y)))};i.push(0,r,.5);for(let u=1;u<=e;u++)o(1,u);for(let u=e-1;u>=1;u--)o(-1,u);i.push(0,r,-.5);let a=e*2-1,l=i.length/3-1,c=(u,d)=>1+u*n+d%n;for(let u=0;u<n;u++){s.push(0,c(0,u),c(0,u+1),l,c(a-1,u+1),c(a-1,u));for(let d=0;d<a-1;d++)s.push(c(d,u),c(d+1,u),c(d+1,u+1),c(d,u),c(d+1,u+1),c(d,u+1))}let h=new Nt;return h.setAttribute("position",new pt(i,3)),h.setIndex(s),h.computeVertexNormals(),h.userData.rest=Float32Array.from(i),h}function Hr(n,e,t){let i=n.attributes.position.array,s=n.userData.rest;for(let r=0;r<i.length;r+=3){let o=s[r],a=s[r+1],l=Math.max(0,(a+.85)/2.35),c=l*l*t;i[r]=o*(1+.05*t*Math.sin(e*5+a*2.5))+c*(.3*Math.sin(e*4.2-a*2.6)+.12*Math.sin(e*9.1-a*5+o*3)),i[r+1]=a+c*(.16*Math.sin(e*6.3+o*4.5)+.08*Math.sin(e*11+o*7)),i[r+2]=s[r+2]+c*.1*Math.sin(e*5-a*3)}n.attributes.position.needsUpdate=!0,n.computeVertexNormals()}var Ng=()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.45)"),t.addColorStop(.6,"rgba(255,255,255,.1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new an(n)};var ap=(n,e)=>new Rt({color:n,roughness:.4,clearcoat:.3,specularIntensity:.5,toneMapped:!1,...e});function Eb(n){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d"),i=(c,h,u,d,f,g)=>{t.fillStyle=g,t.beginPath(),t.roundRect(c,h,u,d,f),t.fill()},s=(c,h,u,d)=>{t.fillStyle=d,t.beginPath(),[[8,-56],[-36,10],[-5,10],[-12,56],[36,-14],[4,-14]].forEach(([f,g],x)=>t[x?"lineTo":"moveTo"](c+f*u,h+g*u)),t.fill()},[r,o,a]=[["#FF9A2E","#ffffff","#24150C"],["#DDF3FF","#2B8CFF","#ffffff"],["#EBDFFF","#8B4DFF","#ffffff"],["#D8FBE8","#12B76A","#ffffff"]][n];t.fillStyle=r,t.fillRect(0,0,1024,512),i(70,60,700,34,17,"#ffffff99"),i(70,60,420,34,17,n?o:"#24150C"),n?([0,1,2].forEach(c=>i(70+c*305,140,275,300,44,o)),s(207,290,1.8,a),t.lineWidth=26,t.strokeStyle=a,t.beginPath(),t.arc(512,290,66,0,7),t.stroke(),t.beginPath(),t.moveTo(745,290),t.lineTo(790,290),t.lineTo(805,235),t.lineTo(830,345),t.lineTo(850,290),t.lineTo(890,290),t.lineJoin="round",t.stroke()):(i(70,135,270,300,40,o),s(205,285,2,"#FF8303"),i(380,135,270,300,40,o),t.fillStyle="#ff3346",t.beginPath(),t.arc(515,270,72,Math.PI,0),t.rect(443,270,144,70),t.fill(),i(428,335,174,26,10,"#ff3346"),i(690,135,270,300,40,"#24150C"),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(785,220),t.lineTo(785,350),t.lineTo(895,285),t.fill());let l=new an(e);return l.colorSpace=jt,l.anisotropy=8,l}function Ug(n,e){let t=new Le,i=new Me(new bn(2.5,.16,1.25,6,.08),ap(e,{roughness:.25,clearcoat:.8}));t.add(i);let s=new di,r=1.17,o=.545,a=.13;s.moveTo(-r+a,-o),s.lineTo(r-a,-o),s.quadraticCurveTo(r,-o,r,-o+a),s.lineTo(r,o-a),s.quadraticCurveTo(r,o,r-a,o),s.lineTo(-r+a,o),s.quadraticCurveTo(-r,o,-r,o-a),s.lineTo(-r,-o+a),s.quadraticCurveTo(-r,-o,-r+a,-o);let l=new zi(s,10),c=l.attributes.position,h=l.attributes.uv;for(let f=0;f<c.count;f++)h.setXY(f,(c.getX(f)+r)/(2*r),(c.getY(f)+o)/(2*o));let u=new Me(l,new Bt({map:Eb(n),toneMapped:!1}));u.rotation.x=-Math.PI/2,u.position.y=.0815,t.add(u);let d=new Me(new bn(.5,.05,.5,4,.02),ap("#3a2f2a"));d.position.set(.85,-.09,-.25),t.add(d);for(let[f,g]of[[-.1,-.1],[.1,.1]]){let x=new Me(new $t(.08,.08,.06,24),ap("#0c0c10",{roughness:.1}));x.position.set(.85+f,-.12,-.25+g),t.add(x)}return t.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),t}var va=(n,e,t)=>Math.max(e,Math.min(t,n)),Pn=n=>n*n*(3-2*n),cr=(n,e,t)=>n+(e-n)*t,Dn=(n,e,t)=>va((n-e)/(t-e),0,1),bb=n=>1-(1-n)**3,Sb=n=>1+2.7*(n-1)**3+1.7*(n-1)**2,Et=(n=0,e=0,t=0)=>new O(n,e,t),At=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Tb=["#ff2a4d","#ff7a00","#ffcc00","#22c55e","#0ea5ff","#4f46e5","#a43cf5"],wb=["#ffffff","#ffd23a","#ff9d00","#ffe26a","#ff6a1a"],mo=10,Xi=1.15,Li=Et(0,1,0),lp=(n,e)=>new Rt({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e});function Kl(n=1,e=.28){let t=new di;for(let i=0;i<8;i++){let s=i/8*Math.PI*2+Math.PI/2,r=i%2?n*e:n;t[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function cp(n=1,e=.46){let t=new di;for(let i=0;i<10;i++){let s=i/10*Math.PI*2+Math.PI/2,r=i%2?n*e:n;t[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function Rb(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(90,58,36,1)"),t.addColorStop(.45,"rgba(90,58,36,.55)"),t.addColorStop(1,"rgba(90,58,36,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new an(n)}var Jl=["#ff2a4d","#ff7a00","#ffcc00","#22c55e","#0ea5ff","#4f46e5","#a43cf5"];function Fu(n=260,e=8){let t=Jl.length,i=n*t*e,s=new Float32Array(i*3),r=new Float32Array(i*3),o=new Float32Array(i*3),a=[],l=new Se;for(let v=0;v<n;v++)for(let P=0;P<t;P++){l.set(Jl[P]);for(let C=0;C<e;C++){let D=(v*t+P)*e+C;o.set([l.r,l.g,l.b],D*3)}}for(let v=0;v<n-1;v++)for(let P=0;P<t;P++)for(let C=0;C<e;C++){let D=(v*t+P)*e,U=((v+1)*t+P)*e,W=(C+1)%e;a.push(D+C,U+C,U+W,D+C,U+W,D+W)}let c=new Nt;c.setAttribute("position",new hn(s,3).setUsage(sa)),c.setAttribute("normal",new hn(r,3).setUsage(sa)),c.setAttribute("color",new hn(o,3)),c.setIndex(a),c.setDrawRange(0,0);let h=new Rt({vertexColors:!0,roughness:.3,clearcoat:.35,clearcoatRoughness:.25,specularIntensity:.4,emissive:"#ffffff",emissiveIntensity:.42,toneMapped:!1});h.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("vec3 totalEmissiveRadiance = emissive;","vec3 totalEmissiveRadiance = emissive * vColor.rgb;")};let u=new Me(c,h);u.frustumCulled=!1;let d=[],f=Et(),g=Et(),x=Et(),p=Et(),m=Et(),_=Et(),T=Array.from({length:e},(v,P)=>Math.cos(P/e*Math.PI*2)),M=T.map((v,P)=>Math.sin(P/e*Math.PI*2)),w=.12,E=.9,y=null;return{mesh:u,set(v,P){w=v,E=P},thick(v){w=v},clear(){d.length=0,y=null,c.setDrawRange(0,0)},lay(v,P,C,D,U){let W=d[0],I=pe=>{let ee=_.copy(P).normalize(),re=new O().subVectors(C,pe).normalize().cross(ee);re.lengthSq()<1e-4&&re.copy(y??Et(1,0,0)),re.normalize(),(y?re.dot(y)<0:re.y<0)&&re.negate(),y=re,d.unshift({p:pe.clone(),side:re,t:D,w}),d.length>n&&(d.length=n)};if(!W){I(v);return}let G=W.p.distanceTo(v);if(G<U)return;let ie=Math.min(12,Math.floor(G/U)),X=W.p.clone();for(let pe=1;pe<=ie;pe++)I(m.lerpVectors(X,v,pe/ie))},update(v){for(;d.length&&v-d[d.length-1].t>E;)d.pop();let P=d.length;if(P<2){c.setDrawRange(0,0);return}for(let C=0;C<P;C++){let D=d[Math.max(0,C-1)].p,U=d[Math.min(P-1,C+1)].p;f.subVectors(D,U),f.lengthSq()<1e-8&&f.copy(Li),f.normalize(),x.crossVectors(d[C].side,f).normalize(),g.crossVectors(f,x).normalize();let W=(v-d[C].t)/E,I=d[C].w*Pn(va(1-W,0,1))*Pn(Math.min(1,(C+1)/4)),G=I*.62;for(let ie=0;ie<Jl.length;ie++){m.copy(d[C].p).addScaledVector(g,(3-ie)*I*1.04);for(let X=0;X<e;X++){p.copy(g).multiplyScalar(T[X]).addScaledVector(x,M[X]);let pe=((C*Jl.length+ie)*e+X)*3;s[pe]=m.x+p.x*G,s[pe+1]=m.y+p.y*G,s[pe+2]=m.z+p.z*G,r[pe]=p.x,r[pe+1]=p.y,r[pe+2]=p.z}}}c.attributes.position.needsUpdate=!0,c.attributes.normal.needsUpdate=!0,c.setDrawRange(0,(P-1)*Jl.length*e*6)},get alive(){return d.length>1}}}function Os(n,e,t,{colors:i,gravity:s=0,drag:r=0,face:o=!1,swell:a=!1}={}){let l=new Xn(n,e,t);l.frustumCulled=!1,l.count=t;let c=new Se,h=new Zt,u=new kt,d=new kt,f=Et(0,0,1),g=Array.from({length:t},(_,T)=>(i&&l.setColorAt(T,c.set(i[T%i.length])),{on:!1,p:Et(),v:Et(),r:Et(),w:Et(),age:0,life:1,s:1}));i&&(l.instanceColor.needsUpdate=!0);let x=0,p=0,m=()=>{h.position.set(0,0,0),h.scale.setScalar(0),h.updateMatrix();for(let _=0;_<t;_++)l.setMatrixAt(_,h.matrix);l.instanceMatrix.needsUpdate=!0};return m(),{mesh:l,emit(_,T,{life:M=1,s:w=1,spin:E=4}={}){let y=g[x];x=(x+1)%t,y.on=!0,y.p.copy(_),y.v.copy(T),y.age=0,y.life=M,y.s=w,y.r.set(At(x*3.1)*6,At(x*5.7)*6,At(x*7.3)*6),y.w.set((At(x)-.5)*E*2,(At(x+9)-.5)*E*2,(At(x+19)-.5)*E*2)},update(_,T,M){p=0;for(let w=0;w<t;w++){let E=g[w];if(!E.on)continue;if(E.age+=_,E.age>=E.life){E.on=!1,h.scale.setScalar(0),h.updateMatrix(),l.setMatrixAt(w,h.matrix);continue}p++,E.v.y-=s*_,E.v.multiplyScalar(Math.exp(-r*_)),E.p.addScaledVector(E.v,_),E.r.addScaledVector(E.w,_);let y=E.age/E.life,v=a?E.s*.65*(.6+y*1.2)*(1-Pn(Dn(y,.5,1))):E.s*Math.min(1,E.age*14)*(y>.7?1-Pn((y-.7)/.3):1);h.position.copy(E.p),h.scale.setScalar(Math.max(1e-4,v)),o?(d.setFromAxisAngle(f,E.r.z),h.quaternion.copy(T.quaternion).multiply(d)):h.rotation.set(E.r.x,E.r.y,E.r.z),h.updateMatrix(),l.setMatrixAt(w,h.matrix)}l.instanceMatrix.needsUpdate=!0},clear(){g.forEach(_=>{_.on=!1}),m(),p=0},get live(){return p}}}function Ab(n,{theme:e="orange",onEvent:t,character:i}={}){let s=ni[e],r=Ii(n);r.setPixelRatio(Math.min(devicePixelRatio,1.5));let o=new Bn;o.environment=r.env,o.environmentIntensity=.55;let a=new vn("#ffffff",2.1),l=new vn(s.rim,1.1);a.position.set(-1.6,7,4.4),l.position.set(3,4,-4),o.add(new Zn("#ffffff","#ffd2a8",.85),a,l,a.target),a.castShadow=!0,a.shadow.mapSize.set(2048,1024),a.shadow.radius=3.5,a.shadow.normalBias=.03,a.shadow.bias=-4e-4;let c=Et(-1.6,7,4.4).normalize(),h=hs(i);h.theme(e,!0);let u=new Le,d=new Le,f=new Le;u.add(d),d.add(f),f.position.y=-Xi,f.add(h.object),o.add(u),u.visible=!1;let g=Fr(40,6),x=["#ff4a10","#ff9d00","#ffe26a"].map(Z=>lp(new Se(Z).multiplyScalar(.45),{emissive:Z,emissiveIntensity:.65,clearcoat:0})),p=new zi(Kl(1,.26)),m=Os(p,new Bt({toneMapped:!1,side:sn}),240,{colors:wb,drag:2.2,face:!0}),_=new Is(cp(1,.48),{depth:.3,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3});_.center();let T=Os(_,lp("#ffc21a",{emissive:"#ff9d00",emissiveIntensity:.25,metalness:.15}),40,{gravity:9,drag:1.2}),M=Os(new Jt(1,.55,.06),new Gt({roughness:.45,side:sn,toneMapped:!1}),260,{colors:Tb,gravity:7,drag:2.4}),w=new Ko(1,3),E=new Gt({color:"#efe9e4",roughness:1}),y=Os(w,E,40,{drag:3.5});[m,T,M,y].forEach(Z=>o.add(Z.mesh));let v=new Me(new zi(cp(1,.62)),new Bt({color:"#ffd84a",toneMapped:!1,transparent:!0,depthWrite:!1})),P=new Me(new zi(cp(.62,.6)),new Bt({color:"#ffffff",toneMapped:!1,transparent:!0,depthWrite:!1}));P.position.z=.01,v.add(P),o.add(v),v.visible=!1;let C=new Me(p,new Bt({color:"#ffc21a",toneMapped:!1,side:sn})),D=new Me(p,new Bt({color:"#ffffff",toneMapped:!1,side:sn}));D.scale.setScalar(.55),D.position.z=.01,C.add(D),o.add(C),C.visible=!1;let U=new Me(new yn(1,1),new Bt({map:Rb(),transparent:!0,depthWrite:!1,opacity:0}));U.renderOrder=-1,o.add(U);let W=new Le,I=new Le,G=new Zt;I.position.y=-Xi,W.add(I),I.add(G),o.add(W),W.visible=!1;let ie=new Me(new yn(60,20),new Qr({color:"#5a3a24",opacity:.16}));ie.rotation.x=-Math.PI/2,ie.receiveShadow=!0,I.add(ie);let X=Ug(0,"#2a211d");I.add(X);let pe=[-.3,.3].map(Z=>{let j=new Le;return j.position.set(-1.28,0,Z),j.rotation.z=Math.PI/2,[1,.68,.4].forEach((be,Ie)=>{let lt=new Me(g,x[Ie]);lt.scale.setScalar(be),lt.position.set(0,-(1-be)*.9,Ie*.2),j.add(lt)}),X.add(j),j});[-.3,.3].forEach(Z=>{let j=new Me(new $t(.13,.17,.2,24),lp("#5a4a42",{metalness:.4}));j.rotation.z=-Math.PI/2,j.position.set(-1.27,0,Z),X.add(j)});let ee=Z=>{pe.forEach((j,be)=>{let Ie=(.34+.05*Math.sin(Q*31+be))*Z;j.visible=Ie>.02,j.scale.set(.2+.03*Math.sin(Q*27+be),Ie,.2),j.position.x=-1.36-Ie*.9}),re.material.opacity=.35*Math.min(1,Z)},re=new zn(new Wn({map:Ng(),depthWrite:!1,transparent:!0,color:"#ff9a3a",toneMapped:!1,opacity:.35}));re.position.set(-1.9,0,0),re.scale.setScalar(2.2),X.add(re);let ce=14,Ve=new Xn(new jn(.03,1,3,8),new Bt({color:"#ffb36b",transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}),ce);Ve.frustumCulled=!1,I.add(Ve);let Xe=Os(w,E,40,{drag:3.5,swell:!0});I.add(Xe.mesh);let oe=[];[h.object,X].forEach(Z=>Z.traverse(j=>{j.isMesh&&oe.push(j)}));let Ce=Z=>oe.forEach(j=>{j.castShadow=Z});Ce(!1);let we=new tn(30,1,.1,400),Ne=mo/2/Math.tan(15*Math.PI/180),_e=1,Ge=1,ft=.01,Be=5;function Ye(){_e=n.clientWidth,Ge=n.clientHeight,!(!_e||!Ge)&&(r.setSize(_e,Ge,!1),we.aspect=_e/Ge,ft=mo/Ge,Be=mo/2*we.aspect,we.position.set(0,0,Ne),we.lookAt(0,0,0),we.updateProjectionMatrix(),we.updateMatrixWorld())}let Qe=(Z,j)=>Et((Z-_e/2)*ft,(Ge/2-j)*ft,0),fe=new tn(22,1,.1,60);ar(fe);function Re(Z){let j=mn=>{let It=Et(0,mn,0).project(fe);return[Z.left+(It.x+1)/2*Z.width,Z.top+(1-It.y)/2*Z.height]},[be,Ie]=j(0),[,lt]=j(Xi*2),St=(Ie-lt)/(Xi*2)*ft,it=Qe(be,Ie),Ct=it.clone().addScaledVector(Li,Xi*St),pn=Et(0,Xi,0).sub(fe.position).normalize(),Wt=Ct.clone().sub(we.position).normalize();return{feet:it,mid:Ct,s:St,align:new kt().setFromUnitVectors(pn,Wt)}}function ve(Z){W.position.copy(Z.mid),W.quaternion.copy(Z.align),W.scale.setScalar(Z.s),a.target.position.copy(Z.feet),a.position.copy(Z.feet).addScaledVector(c,20);let j=a.shadow.camera,be=Be+Math.abs(Z.feet.x)+2*Z.s,Ie=5*Z.s+.3*be;Object.assign(j,{left:-be,right:be,top:Ie,bottom:-Ie,near:1,far:45}),j.updateProjectionMatrix()}let qe=Z=>[(-Be-Z.mid.x)/Z.s,(Be-Z.mid.x)/Z.s],Ue=new kt,$e=new kt,ze=new kt,ct=new Pt,at=Et(),ht=Et(),z=Et(),Ht=Et(1,0,0),mt=Et(),ut=Et(),Fe=Et(),$=Et(),J=Et(1,0,0),ne=0,R=0,b=.25,B=new xi;function he(Z,j){return mt.lengthSq()===0&&mt.copy(Z),j>0&&(ut.lerp(Fe.subVectors(Z,mt).divideScalar(j),1-Math.exp(-6*j)),mt.copy(Z)),at.set(Z.x,Z.y*.45,Z.z*.35),at.lengthSq()<1e-6&&at.copy(Ht),at.normalize(),Ht.copy(at),Fe.copy(ut).addScaledVector(at,-ut.dot(at)).clampLength(0,40),ht.copy(Li).addScaledVector(Fe,.025).normalize(),z.crossVectors(at,ht).normalize(),ht.crossVectors(z,at),Ue.setFromRotationMatrix(ct.makeBasis(at,ht,z))}function se(Z,j,be,Ie,lt,St){he(j,lt);let it=z.dot($.subVectors(we.position,Z).normalize());it<-.25?R=Math.PI:it>.25&&(R=0),ne+=(R-ne)*(1-Math.exp(-9*lt)),Ue.multiply(ze.setFromAxisAngle(J,be)),Ie>=1?$e.copy(Ue):$e.slerp(Ue,1-Math.exp(-Ie*lt)),u.position.copy(Z),u.quaternion.copy($e).multiply(ze.setFromAxisAngle(Li,ne)),d.rotation.set(0,0,0),X.quaternion.copy($e).multiply(ze.setFromAxisAngle(J,b*Math.cos(ne))),X.scale.setScalar(St),X.position.copy(Z).addScaledVector($.set(0,1,0).applyQuaternion($e),-(Xi+.1)*St)}function ae(Z,j,be){he(Z,be),X.quaternion.slerp(Ue,1-Math.exp(-j*be))}function ue(Z){if(!X.visible||H<.5)return;X.updateMatrixWorld(!0);let j=X.localToWorld(Gn.set(-1.75,0,0)),be=$.set(-1,0,0).applyQuaternion(X.quaternion);nt(j,Z,2),At(Q*57)<.45&&y.emit(j.clone(),be.clone().multiplyScalar((2+At(Q*5)*2)*Z).add(Et(0,At(Q*9)*Z,0)),{life:.45+At(Q*3)*.3,s:(.12+At(Q*7)*.1)*Z,spin:1})}function K(Z,j){for(let be=0;be<18;be++){let Ie=be/18*Math.PI*2;y.emit(Z.clone().add(Et(Math.cos(Ie)*.3*j,.1*j,Math.sin(Ie)*.2*j)),Et(Math.cos(Ie)*5.5*j,(.4+At(be)*.9)*j,Math.sin(Ie)*2.5*j),{life:.75+At(be)*.3,s:(.24+At(be*3)*.16)*j,spin:1})}}let N=null,Q=0,L=0,H=0,V=0,le=0,ye=1,de={x:0,y:0},Oe=()=>we.aspect<.8?1.22:1.5,Ze=(Z,j)=>{N.fired.has(Z)||(N.fired.add(Z),j?.())},Ae=Z=>t?.(Z);function Je(Z,j,be){for(let Ie=0;Ie<(be?22:10);Ie++){let lt=be?22:10,St=Ie/lt*Math.PI*2+At(Ie)*.3,it=.5+At(Ie+3)*.8;T.emit(Z.clone().addScaledVector(Li,Xi*j),Et(Math.cos(St)*7.5*j,it*8.5*j,Math.sin(St)*3.5*j),{life:1.2+At(Ie)*.5,s:(.2+At(Ie+7)*.13)*j,spin:7})}if(be)for(let Ie=0;Ie<200;Ie++){let lt=At(Ie*1.7)*Math.PI*2,St=3.5+At(Ie*2.3)*8.5;M.emit(Z.clone().addScaledVector(Li,Xi*j*.8),Et(Math.cos(lt)*St*.8*j,(7+At(Ie*3.1)*9)*j,Math.sin(lt)*St*.5*j),{life:1.8+At(Ie)*1,s:(.11+At(Ie*4.9)*.07)*j,spin:12})}for(let Ie=0;Ie<26;Ie++){let lt=At(Ie*9.1)*Math.PI*2,St=3+At(Ie*4.4)*5;m.emit(Z.clone().addScaledVector(Li,Xi*j),Et(Math.cos(lt)*St*j,Math.sin(lt)*St*j,0),{life:.5+At(Ie)*.4,s:(.08+At(Ie*2)*.1)*j})}N.pow={t:0,at:Z.clone().addScaledVector(Li,Xi*j).add(Et(0,0,-.9*j)),s:j*(be?1:.7)},L=be?1:.7}function nt(Z,j,be=2){for(let Ie=0;Ie<be;Ie++){let lt=At(Q*91+Ie*13);m.emit(Z.clone().add(Et((lt-.5)*.9*j,(At(lt*7)-.5)*.9*j,0)),Et((At(lt*3)-.5)*2*j,(At(lt*5)-.5)*2*j,0),{life:.45+lt*.4,s:(.06+At(lt*11)*.09)*j})}}let me=2.2,We=.4,gt=.9,cn=1;function on(Z){let{mid:j,s:be}=Z,Ie=Be,lt=mo/2,St=Math.min(Ie*.62,6.2*be),it=Math.min(j.y+3.2,lt*.92),Ct=j.clone().addScaledVector(Li,1*be),pn=va(we.aspect,.5,1),Wt=[Et(-Ie-4,-lt-2.5,3*pn),Et(-Ie*.04,lt*.62,1),Et(Ie*.6,lt*.32,-3.5),Et(Ie*.04,-lt*.72,7.5*pn),Et(-St*1.25+j.x,it*.65,2*pn)],mn=Wt.length-1,It=18,qn=1.25;for(let yr=0;yr<=It;yr++){let Qu=yr/It,bp=-Math.PI/2+Qu*qn*Math.PI*2,Sp=St*(1-Qu)**1.15;Wt.push(Et(j.x+Math.sin(bp)*Sp,cr(it,Ct.y,Pn(Qu)),Math.cos(bp)*Sp*.85))}let Ci=new Ln(Wt,!1,"centripetal");return Ci.arcLengthDivisions=600,{path:Ci,hover:Ct,helixAt:mn/(Wt.length-1)}}let _t=.45,mi=.4,Un=[.08,.45],Fn=1.2,Rn=1.2,Ee=.86,Te=.55,st=Z=>Z.mid.clone().addScaledVector(Li,Te*Z.s),yt=(Z,j,be)=>Et(Z*(Ne-be)/Ne,j*(Ne-be)/Ne,be);function Tt(Z){let j=st(Z),{s:be}=Z,Ie=Be,lt=mo/2,St=Math.min(Ie*.3,2.8*be),it=lt*.9,Ct=[j.clone()],pn=18;for(let mn=1;mn<=pn;mn++){let It=mn/pn,qn=Math.PI/2+It*1.25*Math.PI*2,Ci=St*Pn(Math.min(1,It*1.6));Ct.push(Et(j.x+Math.sin(qn)*Ci,cr(j.y,it,It**.8),Math.cos(qn)*Ci*.85))}Ct.push(yt(Ie*.5,lt*1.02,-4),yt(Ie*.5,lt*.86,-40),yt(Ie*.42,lt*.78,-160));let Wt=new Ln(Ct,!1,"centripetal");return Wt.arcLengthDivisions=800,{path:Wt}}let je=Et(),en=Et(),On=Et(),Gn=Et(),li=new kt;function Ai(Z){let j=Z.spot.s,be=X.position.clone(),Ie=Et(1,0,0).applyQuaternion(X.quaternion).setY(0);Ie.lengthSq()<1e-4&&Ie.set(1,0,0),Ie.normalize();let lt=Math.sign(Ie.x)||1,St=be.clone().addScaledVector(Ie,2.4*j).addScaledVector(Li,.8*j);Z.boardPath=new Ln([be,St,yt(lt*Be*.55,mo/2*.95,-12),yt(lt*Be*.45,mo/2*.85,-110)],!1,"centripetal")}function ke(Z,j,be){if(!Z.boardPath||!X.visible)return;let Ie=Math.min(1,j/cn),lt=Ie*Ie;en.copy(X.position),X.position.copy(Z.boardPath.getPointAt(lt)),je.subVectors(X.position,en).divideScalar(Math.max(be,.001)),ae(je,10,be),X.scale.setScalar(Z.spot.s),H=cr(H,1.3,1-Math.exp(-10*be)),Ie>=1&&(X.visible=!1)}let te=1.75,Y=1.95,S=2.6,A=.65,F=Et(),k=new kt,q=new Zt;function ge(Z,j){Z.leapt=!0,Z.x0=j,Z.from.copy(G.position),Z.fromQ.copy(G.quaternion),h.set("leap"),le+=7}function xe(Z){let j=Z.t;Ze("whoosh",()=>{let It=Z.where();It&&(Z.spot=Re(It),ve(Z.spot)),Ae("whoosh")});let[be,Ie]=qe(Z.spot),lt,St,it,Ct,pn=.22,Wt;if(Z.leapt){let It=j-Y;lt=Z.x0+.9*It+26*Math.max(0,It-.45)**2,St=.42+2.2*It*Math.exp(-3.2*It)+.6*Math.max(0,It-.45),it=-1.03+.85*Pn(Dn(It,.25,.6)),Ct=.18-.3*Pn(Dn(It,.3,.7)),pn=.22+Math.PI*2*Pn(Dn(It,0,.5)),Wt=It<.4?.1:1.3,It>.4&&Ze("pass",()=>Ae("pass")),It>.4&&It<.5&&At(Q*33)<.8&&Xe.emit(Et(lt-1.3,St,0),Et(-2-At(Q)*2,At(Q*5)*1.2,At(Q*8)-.5),{life:.5,s:.2,spin:0})}else{let It=1-(1-Dn(j,0,te))**3,qn=Pn(Dn(j,te-.55,te));lt=cr(be-3.5,-.55,It),St=.42+(.08*Math.sin(Q*9)+.1*Math.sin(Math.PI*Dn(j,.2,.9)))*(1-qn),it=-.18+.12*Math.sin(j*5)*(1-qn)-.85*qn,Ct=.06-.06*qn+.24*Math.sin(Math.PI*Dn(j,te-.55,te+.25)),Wt=1-qn*.92,qn>.05&&qn<.98&&At(Q*50)<.55&&Xe.emit(Et(lt+1,.08,.2+(At(Q)-.5)*.6),Et(1.6+At(Q*3)*1.6,.6+At(Q*7)*.8,(At(Q*9)-.5)*1.2),{life:.55+At(Q*2)*.3,s:.22+At(Q*4)*.18,spin:0}),j>=Y&&ge(Z,lt)}X.position.set(lt,St,0),X.rotation.set(pn,it,Ct,"ZYX"),X.visible=!Z.noBoard&&lt<Ie+5,ee(Wt);let mn=Z.leapt?j-Y>.45?1:0:1-Pn(Dn(j,te-.7,te-.1));for(let It=0;It<ce;It++){let qn=.6+At(It)*1.4,Ci=(Q*9+At(It+5)*6)%6;q.position.set(lt-2.2-Ci*.9,.25+At(It+9)*2.6,-.6+At(It+2)*1.2),q.rotation.set(0,0,Math.PI/2),q.scale.set(1,Math.max(.001,qn*mn*(1-Ci/6)),1),q.updateMatrix(),Ve.setMatrixAt(It,q.matrix)}if(Ve.instanceMatrix.needsUpdate=!0,Ve.visible=mn>.01&&X.visible,!Z.leapt)X.updateMatrix(),G.position.set(0,.1,0).applyMatrix4(X.matrix),G.quaternion.copy(X.quaternion),G.rotateX(-.2),de.x=.5,de.y=.05;else{let It=Dn(j,Y,S);if(It<1)G.position.lerpVectors(Z.from,F,It),G.position.y+=1.7*Math.sin(Math.PI*It),G.quaternion.slerpQuaternions(Z.fromQ,k,Pn(It)).multiply(li.setFromAxisAngle(Li,Pn(It)*Math.PI*2));else if(G.position.set(0,0,0),G.quaternion.identity(),!Z.landed){let qn=Z.where();qn&&(Z.spot=Re(qn),ve(Z.spot)),Z.landed=!0,Z.landT=j,le-=12,h.set("wave"),h.poke(),Ae("land"),Z.cb.land?.();for(let Ci=0;Ci<14;Ci++){let yr=Ci/14*Math.PI*2;Xe.emit(Et(Math.cos(yr)*.4,.08,Math.sin(yr)*.3),Et(Math.cos(yr)*3.2,.3+At(Ci)*.6,Math.sin(yr)*1.6),{life:.6+At(Ci)*.25,s:.2+At(Ci*3)*.12,spin:0})}}de.x=Z.landed?0:.3,de.y=0}G.updateWorldMatrix(!0,!1),G.getWorldPosition(u.position),G.getWorldQuaternion(u.quaternion),u.position.add(en.set(0,Xi*Z.spot.s,0).applyQuaternion(u.quaternion)),d.rotation.set(0,0,0),Z.landed&&j-Z.landT>A&&Ze("done",()=>{u.visible=!1,Z.cb.done?.()})}function Pe(Z){let j=N;j.t+=Z;let be=j.t,Ie=j.spot.s;if(j.kind==="hello"){xe(j);return}if(j.kind==="arrive"){if(be<me){let St=be/me,it=1-(1-St)**1.55;ye=cr(Oe(),1,Pn(Dn(it,.84,1))),en.copy(u.position),On.copy(j.path.getPointAt(it)),je.subVectors(On,en).divideScalar(Math.max(Z,.001)),St<.02&&je.copy(j.path.getTangentAt(it));let Ct=Pn(Dn(it,.2,.33))*Math.PI*2-Pn(Dn(it,.5,.6))*Math.PI*2;se(On,je,Ct,St<.02?1:12,Z,Ie*ye),H=cr(H,it>.95?.3:1,1-Math.exp(-10*Z)),Ze("whoosh",()=>Ae("whoosh")),it>.5&&Ze("pass",()=>Ae("pass")),it>j.helixAt&&Ze("spiral",()=>Ae("spiral"))}else if(j.landed)u.position.copy(j.spot.mid),u.quaternion.slerp(j.spot.align,1-Math.exp(-16*Z)),d.rotation.set(0,0,0),be-j.landT>gt&&Ze("done",()=>{u.visible=!1,j.cb.done?.()});else{Ze("hop",()=>{let it=j.where();it&&(j.spot=Re(it)),j.from=u.position.clone(),j.fromQ=u.quaternion.clone(),ye=1,h.set("leap"),le+=6,Ai(j)});let St=Dn(be,me,me+We);u.position.lerpVectors(j.from,j.spot.mid,St),u.position.y+=.9*Ie*Math.sin(Math.PI*St),u.quaternion.slerpQuaternions(j.fromQ,j.spot.align,Pn(St)).multiply(li.setFromAxisAngle(Li,Pn(St)*Math.PI*2)),d.rotation.set(0,0,0),St>=1&&(u.position.copy(j.spot.mid),u.quaternion.copy(j.spot.align),j.landed=!0,j.landT=be,le-=6,h.set("celebrating"),h.poke(),Je(j.spot.feet,Ie,!0),K(j.spot.feet,Ie),Ae("land"),j.cb.land?.())}be>=me&&ke(j,be-me,Z);let lt=1-Dn(u.position.distanceTo(j.spot.mid),.1*Ie,2.5*Ie);U.material.opacity=.17*(j.landed&&!u.visible?0:lt),ue(be<me?Ie*ye:Ie)}else{let lt=st(j.spot),St=lt.y-(Xi+.1)*Ie;if(be<Fn){if(be>=_t&&Ze("swap",()=>{u.visible=!0,X.visible=!0,j.cb.swap?.(),Ae("whoosh"),X.position.set(-Be-3.5*Ie,St,j.spot.mid.z),$e.identity(),X.quaternion.identity(),X.scale.setScalar(Ie)}),X.visible){let Ct=bb(Dn(be,_t,_t+mi));X.position.set(cr(-Be-3.5*Ie,j.spot.mid.x,Ct),St,j.spot.mid.z),$e.setFromEuler(B.set(0,0,.12*Math.sin(Math.PI*Ct))),X.quaternion.copy($e).multiply(li.setFromAxisAngle(J,b)),Ct<1&&(H=.9*(1-Ct)+.15)}let it=Dn(be,_t+Un[0],_t+Un[1]);if(u.position.lerpVectors(j.spot.mid,lt,Pn(it)),u.position.y+=.75*Ie*Math.sin(Math.PI*it),u.quaternion.slerpQuaternions(j.spot.align,$e,Pn(it)),d.rotation.set(0,0,0),je.set(0,0,0),it>0&&it<1&&Ze("hopOn",()=>{le+=5}),it>=1){Ze("onBoard",()=>{le-=5,h.set("surfcool"),h.poke()});let Ct=Pn(Dn(be,_t+Un[1],Fn));V+=(-.16*Ct-V)*(1-Math.exp(-18*Z)),le=0,H=.25+.2*Math.sin(be*60)*Math.sin(be*23)+.35*Ct,Ze("ignite",()=>Ae("ignite")),u.position.x+=(At(be*300)-.5)*.05*Ie*Ct,u.position.y+=(At(be*410)-.5)*.03*Ie*Ct,X.position.set(u.position.x,u.position.y-(Xi+.1)*Ie,j.spot.mid.z)}U.material.opacity=u.visible?.17*(1-Dn(u.position.y-j.spot.mid.y,0,1.2*Ie)):0}else{Ze("launch",()=>{V=-.2,le=9,Ae("launch"),Je(j.spot.feet,Ie,!1),K(j.spot.feet,Ie),ne=R=0,mt.set(0,0,0),ut.set(0,0,0)});let it=va((be-Fn)/Rn,0,1),Ct=it**1.75;ye=cr(1,Oe(),Pn(Dn(it,0,.3))),en.copy(u.position),On.copy(j.path.getPointAt(Ct)),je.subVectors(On,en).divideScalar(Math.max(Z,.001)),je.lengthSq()<1e-6&&je.copy(Li),se(On,je,Pn(Dn(Ct,.55,.75))*Math.PI*2,12,Z,Ie*ye),H=cr(H,1.25,1-Math.exp(-12*Z)),U.material.opacity=.17*(1-Dn(u.position.y-j.spot.mid.y,0,1.2*Ie)),it>=Ee&&Ze("gone",()=>j.cb.gone?.()),it>=1&&Ze("twinkle",()=>{u.visible=!1,X.visible=!1,j.twinkle={t:0,at:u.position.clone()},Ae("twinkle")})}ue(Ie*ye)}}function He(Z){N&&u.scale.setScalar(N.spot.s*ye),N&&N.kind!=="hello"&&ee(H),le+=-V*230*Z,le*=Math.exp(-10*Z),V=va(V+le*Z,-.32,.32),f.scale.set(1-V*.5,1+V,1-V*.5),Hr(g,Q*1.8,.9),h.lookAt(de.x,de.y),h.update(Z,we),[m,T,M,y,Xe].forEach(be=>be.update(Z,we,Q));let j=N;if(j?.pow){let be=j.pow,Ie=be.t/.42;be.t+=Z,v.visible=Ie<1,v.visible&&(v.position.copy(be.at),v.quaternion.copy(we.quaternion),v.rotateZ(Ie*.6),v.scale.setScalar(be.s*1.7*Sb(Math.min(1,Ie*2.5))*(1-Pn(Dn(Ie,.55,1)))),v.material.opacity=P.material.opacity=1-Pn(Dn(Ie,.6,1)))}if(j?.twinkle){let be=j.twinkle,Ie=be.t/.6;be.t+=Z,C.visible=Ie<1,C.visible&&(C.position.copy(be.at),C.quaternion.copy(we.quaternion),C.rotateZ(Ie*2.4),C.scale.setScalar(Math.max(.001,Math.sin(Math.PI*Ie)**.7*3.4)))}j&&(U.position.copy(j.spot.feet).addScaledVector(Li,.01),U.rotation.set(-Math.PI/2+.42,0,0),U.scale.set(2.6*j.spot.s,1.3*j.spot.s,1)),L=Math.max(0,L-Z*3.2),we.position.set((At(Q*97)-.5)*.22*L*L,(At(Q*131)-.5)*.22*L*L,Ne),we.updateMatrixWorld(),o.updateMatrixWorld(!0)}let tt=()=>N&&(!N.over||m.live||T.live||M.live||y.live||Xe.live||v.visible||C.visible),Mt=Z=>Z.kind==="leave"?Z.fired.has("twinkle"):Z.fired.has("done")&&!X.visible,bt=0,et=0,Ft=!1,fn=Z=>{let j=va((Z-bt)/1e3,0,.05);if(bt=Z,r.ready&&(Q+=j,N&&!N.over&&Pe(j),He(j)),N&&!N.over){let be=N.t;Mt(N)&&(N.over=!0),be>8&&(N.over=!0)}r.render(o,we),tt()?et=requestAnimationFrame(fn):xt()};function ot(){Ft||(Ft=!0,Ye(),bt=performance.now(),et=requestAnimationFrame(fn))}function xt(){Ft=!1,cancelAnimationFrame(et),u.visible=!1,X.visible=!1,U.material.opacity=0,W.visible=!1,Xe.clear(),Ce(!1),[v,C].forEach(Z=>{Z.visible=!1}),[m,T,M,y].forEach(Z=>Z.clear()),r.render(o,we),N=null}let zt=new ResizeObserver(()=>{let Z=_e,j=Ge;Ye(),(Z!==_e||j!==Ge)&&N&&!N.over&&Vn.skip()});Ye(),u.visible=!1,h.set("happy",!0),h.still(),r.render(o,we),[u,v,C,W].forEach(Z=>{Z.visible=!0}),r.softStart(o,we),[u,v,C,W].forEach(Z=>{Z.visible=!1}),zt.observe(n);function Ke(Z,j,be){N&&xt(),Ye();let Ie=Re(j());return N={kind:Z,t:0,spot:Ie,where:j,cb:be,fired:new Set,over:!1,landed:!1},de.x=de.y=0,Ce(Z==="hello"),W.visible=Z==="hello",U.material.opacity=0,(Z==="hello"?I:o).add(X),X.visible=Z==="arrive",X.position.set(0,0,0),X.quaternion.identity(),X.scale.setScalar(1),$e.identity(),ne=R=0,Ht.set(1,0,0),mt.set(0,0,0),ut.set(0,0,0),V=0,le=0,H=0,ye=Z==="arrive"?Oe():1,u.scale.setScalar(Ie.s),N}let Vn={arrive(Z,j={}){let be=Ke("arrive",Z,j);Object.assign(be,on(be.spot)),u.position.copy(be.path.getPointAt(0)),u.visible=!0,h.set("surf",!0),ot()},leave(Z,j={}){let be=Ke("leave",Z,j);Object.assign(be,Tt(be.spot)),u.position.copy(be.spot.mid),u.quaternion.copy(be.spot.align),u.visible=!1,h.set("celebrating",!0),h.set("cool"),ot()},hello(Z,j={}){let be=Ke("hello",Z,j);Object.assign(be,{leapt:!1,x0:0,from:Et(),fromQ:new kt,noBoard:!1}),ve(be.spot),u.visible=!0,h.set("surf",!0),h.still(),ot()},skip(){let Z=N;if(!(!Z||Z.over)){if(Z.kind==="hello"){if(Z.landed){Z.t=Math.max(Z.t,Z.landT+A);return}Z.leapt||(ge(Z,X.position.x),Z.noBoard=!0),Z.t=Math.max(Z.t,S);return}Z.kind==="arrive"?!Z.landed&&Z.t<me?Z.t=me:Z.landed&&(Z.t=Math.max(Z.t,Z.landT+gt)):(Z.fired.has("swap")||(Z.fired.add("swap"),Z.cb.swap?.()),u.visible=!1,X.visible=!1,Z.over=!0,Z.fired.add("twinkle"),Z.fired.has("gone")||(Z.fired.add("gone"),Z.cb.gone?.()))}},cancel(Z){N&&(!Z||N.kind===Z)&&xt()},get busy(){return!!N&&!N.over},destroy(){N&&xt(),zt.disconnect(),o.traverse(Z=>{Z.geometry?.dispose();for(let j of[Z.material].flat())j?.map?.dispose(),j?.dispose?.()}),r.dispose()}};return Vn}var Cb=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)};function Hu(n,[e,t,i]){let s=c=>(c*n).toFixed(3),r=(c,h)=>Math.round(c+(255-c)*h),[o,a,l]=[r(e,.55),r(t,.55),r(i,.55)];return`radial-gradient(circle 24vmax at 84% 8%, rgba(255,252,236,${s(1)}) 0%, rgba(${o},${a},${l},${s(.75)}) 22%, rgba(${o},${a},${l},${s(.22)}) 48%, rgba(${o},${a},${l},0) 70%), linear-gradient(180deg, rgba(143,208,255,${s(1)}) 0%, rgba(191,230,255,${s(1)}) 34%, rgba(228,244,255,${s(1)}) 70%, rgba(246,251,255,${s(1)}) 100%)`}function Pb(){let t=document.createElement("canvas");t.width=256,t.height=160;let i=t.getContext("2d"),s=[[70,100,46],[118,78,58],[170,92,48],[206,108,34],[40,114,30],[140,112,44]];for(let[a,l,c]of s){let h=i.createRadialGradient(a,l-c*.35,c*.1,a,l,c);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.72,"rgba(255,255,255,.96)"),h.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=h,i.beginPath(),i.arc(a,l,c,0,Math.PI*2),i.fill()}i.globalCompositeOperation="source-atop";let r=i.createLinearGradient(0,70,0,160);r.addColorStop(0,"rgba(190,214,238,0)"),r.addColorStop(1,"rgba(170,198,228,.55)"),i.fillStyle=r,i.fillRect(0,0,256,160);let o=new an(t);return o.colorSpace=jt,o}function hr(n,e){let t=new Wn({map:Pb(),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0,fog:!1}),i=new Le,s=Array.from({length:n},(r,o)=>{let a=new zn(t),l={s:a,i:o,flip:Cb(o*9.7)<.5,...e(o)};return a.position.copy(l.pos),a.scale.set(l.size*(l.flip?-1:1),l.size*.62,1),a.renderOrder=-2,i.add(a),l});return{group:i,mat:t,puffs:s}}var up=(n,e,t)=>Math.max(e,Math.min(t,n)),fs=n=>n*n*(3-2*n),Di=(n,e,t)=>n+(e-n)*t,ps=(n,e,t)=>up((n-e)/(t-e),0,1),bi=(n=0,e=0,t=0)=>new O(n,e,t),In=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Fg=10,Ea=1.15,Ou=bi(0,1,0),ur=.75,Or=3,jl=3.28,hp=3.9,Bu=-300,Ql=.9,ba=9,Ib=4.6,Lb=[8,7,26],Db=(n,e)=>new Rt({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e});function zu(n,e,t,i){let s=n.getContext("2d"),r=n.width,o=n.height,a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,i),a.addColorStop(.22,t),a.addColorStop(.5,e),a.addColorStop(.78,t),a.addColorStop(1,i),s.fillStyle=a,s.fillRect(0,0,r,o);for(let l=0;l<16;l++){let c=In(l*3.7)*o,h=4+In(l*5.1)*18;s.globalAlpha=.12+In(l*7.3)*.18,s.fillStyle=l%3?"#ffffff":i,s.beginPath(),s.moveTo(0,c);for(let u=0;u<=r;u+=16)s.lineTo(u,c+Math.sin(u/r*Math.PI*4+l)*h*.35);s.lineTo(r,c+h),s.lineTo(0,c+h),s.closePath(),s.fill()}s.globalAlpha=1}function ec(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new an(n)}var Nb=n=>{let e=new Se(n);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]};function Ub(n,{onEvent:e,character:t}={}){let i=ni.orange,s=Ii(n);s.setPixelRatio(Math.min(devicePixelRatio,1.5));let r=new Bn;r.environment=s.env,r.environmentIntensity=.55;let o=new vn("#ffffff",2.1),a=new vn(i.rim,1.1);o.position.set(-1.6,7,4.4),a.position.set(3,4,-4),r.add(new Zn("#ffffff","#ffd2a8",.85),o,a);let l=hs(t);l.theme("orange",!0);let c=new Le,h=new Le,u=new Le;c.add(h),h.add(u),u.position.y=-Ea,u.add(l.object),r.add(c),c.visible=!1;let d=Fr(40,6),f=["#ff4a10","#ff9d00","#ffe26a"].map(N=>Db(new Se(N).multiplyScalar(.45),{emissive:N,emissiveIntensity:.65,clearcoat:0})),g=[-.24,.24].map(N=>{let Q=new Le;return Q.position.set(N,.02,.04),[1,.66,.38].forEach((L,H)=>{let V=new Me(d,f[H]);V.scale.setScalar(L),V.position.set(0,(1-L)*.9,.01*H),V.rotation.z=Math.PI,Q.add(V)}),u.add(Q),Q}),x=Fu();r.add(x.mesh);let p=Os(new zi(Kl(1,.26)),new Bt({toneMapped:!1,side:sn}),220,{colors:["#ffffff","#ffd23a","#ff9d00","#ffffff","#ffe68f"],drag:1.6,face:!0});r.add(p.mesh);let m=document.createElement("canvas");m.width=512,m.height=256,zu(m,"#f7c948","#ff9f1c","#c9921a");let _=new an(m);_.colorSpace=jt;let T=new Le;T.position.set(0,Ql,Bu),r.add(T);let M=new Gt({map:_,roughness:.75,emissive:"#f7c948",emissiveIntensity:.16,transparent:!0}),w=new Me(new ln(ba,64,40),M);w.rotation.z=.32,T.add(w);let E=new Wn({map:ec(),color:"#f7c948",blending:Cn,depthWrite:!1,transparent:!0,toneMapped:!1}),y=new zn(E);y.scale.setScalar(ba*4.4),y.renderOrder=-1,T.add(y);let v=new Le;v.rotation.set(1.22,0,-.3),T.add(v);let P=[0,1,2,3].map(N=>{let Q=new Bt({color:"#f7c948",transparent:!0,opacity:.5,toneMapped:!1,depthWrite:!1});return v.add(new Me(new kn(ba*(1.42+N*.16),.06,8,180),Q)),Q}),C=380,D=new Bt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),U=new Xn(new Jt(.06,.06,1),D,C);U.frustumCulled=!1,r.add(U);let W=Array.from({length:C},(N,Q)=>{let L=In(Q*1.3)*Math.PI*2,H=3+In(Q*2.9)**.7*22;return{x:Math.cos(L)*H,y:Ql+Math.sin(L)*H*.7,z:Di(-330,18,In(Q*4.1))}}),I=new Se,G=new Float32Array(900*3);for(let N=0;N<900;N++)G.set([(In(N*1.1)-.5)*1800,(In(N*2.2)-.5)*1100,-900-In(N*3.3)*500],N*3);let ie=new Nt;ie.setAttribute("position",new hn(G,3));let X=new Hi({color:"#ffffff",size:2,sizeAttenuation:!1,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),pe=new Ki(ie,X);pe.frustumCulled=!1,r.add(pe);let ee=hr(64,N=>{let Q=In(N*5.3)*Math.PI*2,L=7+In(N*6.1)**.8*30;return{x:Math.cos(Q)*L*1.25,y:Ql+Math.sin(Q)*L*.7-2,z0:Di(-280,-24,In(N*7.7)),size:9+In(N*8.9)*16,pos:bi(0,0,-400)}});r.add(ee.group);let re=new tn(30,1,.1,2600),ce=Fg/2/Math.tan(15*Math.PI/180),Ve=new Bt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Xe=new Me(new yn(4,4),Ve);Xe.position.z=-.3,Xe.renderOrder=999,re.add(Xe),r.add(re);let oe=1,Ce=1,we=.01;function Ne(){oe=n.clientWidth,Ce=n.clientHeight,!(!oe||!Ce)&&(s.setSize(oe,Ce,!1),re.aspect=oe/Ce,we=Fg/Ce,(!Ye||Ye.t<ur)&&(re.position.set(0,0,ce),re.fov=30,re.lookAt(0,0,0)),re.updateProjectionMatrix(),re.updateMatrixWorld())}let _e=(N,Q)=>bi((N-oe/2)*we,(Ce/2-Q)*we,0),Ge=new tn(22,1,.1,60);ar(Ge);function ft(N){let Q=Ae=>{let Je=bi(0,Ae,0).project(Ge);return[N.left+(Je.x+1)/2*N.width,N.top+(1-Je.y)/2*N.height]},[L,H]=Q(0),[,V]=Q(Ea*2),le=(H-V)/(Ea*2)*we,ye=_e(L,H),de=ye.clone().addScaledVector(Ou,Ea*le),Oe=bi(0,Ea,0).sub(Ge.position).normalize(),Ze=de.clone().sub(re.position).normalize();return{feet:ye,mid:de,s:le,align:new kt().setFromUnitVectors(Oe,Ze)}}let Be=new kt().setFromEuler(new xi(-.8,Math.PI,0,"XYZ")),Ye=null,Qe=0,fe=0,Re=0,ve=0,qe=N=>e?.(N),Ue=(N,Q)=>{Ye.fired.has(N)||(Ye.fired.add(N),Q?.())},$e=bi(),ze=bi(),ct=bi(),at=new kt,ht=new Se,z=new Se,Ht=bi(),mt=bi(),ut=bi(),Fe=new Zt,$=bi(0,Ql+ba*.1,Bu+ba*.96);function J(N){if(Ye.day){n.style.background=Hu(N,Ye.tone);return}let[Q,L,H]=Ye.tone;n.style.background=`radial-gradient(90% 70% at 50% 42%, rgba(${Q},${L},${H},${(.2*N).toFixed(3)}), rgba(${Q},${L},${H},0) 72%), rgba(${Lb},${N.toFixed(3)})`}function ne(N){let Q=Ye;Q.t+=N;let L=Q.t,H=Q.spot.s;L>.04&&Ue("swap",()=>Q.cb.swap?.());let V=fs(ps(L,0,.2));J(V),w.rotation.y+=N*.18,M.opacity=V,E.opacity=V*(Q.day?.28:.75);let le=fs(ps(L,Or-.05,Or+.2));P.forEach(me=>{me.opacity=V*Di(.45,1,le)}),v.scale.setScalar(1+.14*le);let ye=0;if(L<ur){let me=fs(ps(L,.02,.26));L<.3&&(Re+=(-.18*me-Re)*(1-Math.exp(-18*N)),ve=0),L>.1&&Ue("ignite",()=>{qe("ignite"),l.set("excited")}),L>.3&&Ue("launch",()=>{qe("launch"),ve=8,l.set("leap")});let We=1-(1-fs(ps(L,.3,ur)))**2;ze.copy(c.position),c.position.copy(Q.spot.mid).addScaledVector(Ou,1.2*H*We),L<.3&&(c.position.x+=(In(L*300)-.5)*.04*H*me),$e.subVectors(c.position,ze).divideScalar(Math.max(N,.001)),$e.lengthSq()<1e-6&&$e.copy(Ou),c.quaternion.copy(Q.spot.align).slerp(Be,fs(ps(L,.3,ur))),fe=Di(fe,L>.3?1.1:L>.1?.35:0,1-Math.exp(-12*N)),Q.L=c.position.clone()}else if(L<Or){Ue("whoosh",()=>qe("whoosh")),ye=ps(L,ur,Or);let me=ye**1.7,We=fs(ye);ze.copy(c.position),c.position.set(Di(Q.L.x,$.x,We)+Math.sin(ye*Math.PI*2)*.35*H*(1-ye),Di(Q.L.y,$.y,We)+Math.sin(ye*Math.PI)*.5*H,Di(Q.L.z,$.z,me)),$e.subVectors(c.position,ze).divideScalar(Math.max(N,.001)),c.quaternion.copy(Be),h.rotation.y=fs(ps(ye,.3,.55))*Math.PI*2,fe=Di(fe,1.25,1-Math.exp(-10*N)),ye>.55&&Ue("pass",()=>qe("pass"))}else ye=1,Ue("arrive",()=>{c.visible=!1,fe=0,qe("twinkle");for(let me=0;me<50;me++){let We=In(me*9.1)*Math.PI*2,gt=4+In(me*4.4)*10;p.emit($.clone(),bi(Math.cos(We)*gt,Math.sin(We)*gt,In(me)*2),{life:.45+In(me)*.4,s:.06+In(me*2)*.12})}});if(L>=ur){let me=fs(ps(ye,0,.32)),We=fs(ps(L,Or,jl+.25)),gt=Di(ce-Q.L.z,Ib,me),cn=L<Or?c.position.x:$.x,on=L<Or?c.position.y:$.y,_t=L<Or?c.position.z:$.z;Ht.set(Di(0,cn,me),Di(0,on+.7*H,me),_t+gt),We>0&&Ht.lerp(bi($.x,$.y,Bu+ba*.55),We),mt.set(Di(0,$.x,me),Di(0,Ql+.4,me),Di(0,Bu,me)),re.position.copy(Ht),re.lookAt(mt),re.fov=30+12*fs(ps(ye,.05,.45))+18*We,re.updateProjectionMatrix(),re.updateMatrixWorld()}let de=fs(ps(L,jl,jl+.18)),Oe=fs(ps(L,hp-.24,hp-.06));if(Ve.opacity=de,Ve.color.copy(ht).lerp(z,Oe),L>=hp&&Ue("done",()=>{n.style.background=Q.end,Q.over=!0,Q.cb.done?.()}),c.visible&&fe>.5){let me=H;ct.set(0,-Ea*.78,0).applyQuaternion(at.copy(c.quaternion)).multiplyScalar(me).add(c.position),x.thick(.1*me),x.lay(ct,$e.lengthSq()>1e-6?$e:Ou,re.position,Qe,.16*me);for(let We=0;We<2;We++){let gt=In(Qe*91+We*13);p.emit(ct.clone().add(bi((gt-.5)*.7*me,(In(gt*7)-.5)*.7*me,0)),bi((In(gt*3)-.5)*2*me,(In(gt*5)-.5)*2*me,0),{life:.4+gt*.35,s:(.06+In(gt*11)*.08)*me})}}let Ze=L>=ur?ut.distanceTo(re.position)/Math.max(N,.001):0;ut.copy(re.position);let Ae=.3+Math.min(Ze,260)*.05,Je=L>=ur*.6?30:0;D.opacity=V*Math.min(1,(Ze+Je)/60)*(1-de),X.opacity=Q.day?0:V*.8*(1-de),ee.mat.opacity=Q.day?V*(1-de):0;let nt=re.position.z;if(Q.day)for(let me of ee.puffs)me.z+=Je*N,me.z>nt+6&&(me.z-=340),me.s.position.set(me.x,me.y,me.z);for(let me=0;me<C;me++){let We=W[me];We.z+=Je*N,We.z>nt+2&&(We.z-=340),Fe.position.set(We.x,We.y,We.z),Fe.scale.set(1,1,Ae),Fe.updateMatrix(),U.setMatrixAt(me,Fe.matrix)}U.instanceMatrix.needsUpdate=!0}function R(N){ve+=-Re*230*N,ve*=Math.exp(-10*N),Re=up(Re+ve*N,-.32,.32),u.scale.set(1-Re*.5,1+Re,1-Re*.5),Hr(d,Qe*1.8,.9),g.forEach((Q,L)=>{let H=fe*(.95+.12*Math.sin(Qe*37+L*2)+.06*Math.sin(Qe*71+L));Q.visible=H>.02,Q.scale.set(.2*Math.min(1,fe*2+.3),.42*H,.2*Math.min(1,fe*2+.3))}),l.lookAt(0,0),l.update(N,re),x.update(Qe),p.update(N,re,Qe),r.updateMatrixWorld(!0)}let b=0,B=0,he=!1,se=N=>{let Q=up((N-b)/1e3,0,.05);b=N,s.ready&&Ye&&!Ye.over&&(Qe+=Q,ne(Q),R(Q)),s.render(r,re),Ye&&!Ye.over?B=requestAnimationFrame(se):he=!1},ae=new ResizeObserver(()=>{Ne(),he||s.render(r,re)});Ne(),l.set("happy",!0),l.still();let ue=[c,T,U,pe,ee.group];return ue.forEach(N=>{N.visible=!1}),s.softStart(r,re),ae.observe(n),{play(N,{color:Q="#f7c948",color2:L="#ff9f1c",dark:H="#c9921a",end:V="#0f0d1c",day:le=!1}={},ye={}){let de=N?.();if(!de){ye.swap?.(),ye.done?.();return}cancelAnimationFrame(B),Ye={t:0,cb:ye,fired:new Set,over:!1,tone:Nb(Q),end:V,day:le,L:null,spot:null},Ne(),Ye.spot=ft(de),zu(m,Q,L,H),_.needsUpdate=!0,M.emissive.set(Q),E.color.set(Q),P.forEach(Oe=>Oe.color.set(Q)),ht.set(Q).lerp(new Se("#ffffff"),.55),z.set(V),W.forEach((Oe,Ze)=>{I.set(Ze%4?le&&Ze%3===0?"#4aa3e3":"#ffffff":Q),U.setColorAt(Ze,I)}),ee.puffs.forEach(Oe=>{Oe.z=Oe.z0,Oe.s.position.set(Oe.x,Oe.y,Oe.z)}),U.instanceColor.needsUpdate=!0,x.clear(),p.clear(),fe=0,Re=0,ve=0,h.rotation.set(0,0,0),ut.set(0,0,ce),W.forEach((Oe,Ze)=>{Oe.z=Di(-330,18,In(Ze*4.1))}),c.position.copy(Ye.spot.mid),c.quaternion.copy(Ye.spot.align),c.scale.setScalar(Ye.spot.s),ue.forEach(Oe=>{Oe.visible=!0}),l.set("happy",!0),he=!0,b=performance.now(),B=requestAnimationFrame(se)},skip(){let N=Ye;!N||N.over||N.t>=jl||(Ue("swap",()=>N.cb.swap?.()),N.fired.add("arrive"),c.visible=!1,x.clear(),fe=0,N.t<ur&&(N.L=c.position.clone()),N.t=jl)},get busy(){return!!Ye&&!Ye.over},destroy(){cancelAnimationFrame(B),ae.disconnect(),Ye=null,r.traverse(N=>{N.geometry?.dispose();for(let Q of[N.material].flat())Q?.map?.dispose(),Q?.dispose?.()}),s.dispose()}}}var Vu=(n,e,t)=>Math.max(e,Math.min(t,n)),si=n=>n*n*(3-2*n),Ni=(n,e,t)=>n+(e-n)*t,Fb=n=>n*n*n*(n*(n*6-15)+10),Sn=(n,e,t)=>Vu((n-e)/(t-e),0,1),Yt=(n=0,e=0,t=0)=>new O(n,e,t),Vt=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},fr=6,tc=.62,ku=1.15,Si=Yt(0,1,0),Sa=Yt(0,fr,0),dp=[.45,.72,.99,1.26],Gu=[[1.7,2.08,.75],[2.12,2.55,1.05]],nc=2.62,Ti=3.05,ws=[3.1,3.44],ms=3.46,ic=4.35,Bs=6,go=7.15,dr=7.45,Br=8.75,Hb=9.2,Ui=Yt(.42,.2,-1).normalize(),Ob=[8,7,26],Bb=(n,e)=>new Rt({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e}),zb=n=>{let e=new Se(n);return[Math.round(e.r*255),Math.round(e.g*255),Math.round(e.b*255)]};function kb(n,e,t,i){let s=n.getContext("2d"),r=n.width,o=n.height,a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,i),a.addColorStop(.22,t),a.addColorStop(.5,e),a.addColorStop(.78,t),a.addColorStop(1,i),s.fillStyle=a,s.fillRect(0,0,r,o);for(let l=0;l<18;l++){let c=Vt(l*3.7)*o,h=4+Vt(l*5.1)*18;s.globalAlpha=.12+Vt(l*7.3)*.18,s.fillStyle=l%3?"#ffffff":i,s.beginPath(),s.moveTo(0,c);for(let u=0;u<=r;u+=16)s.lineTo(u,c+Math.sin(u/r*Math.PI*4+l)*h*.35);s.lineTo(r,c+h),s.lineTo(0,c+h),s.closePath(),s.fill()}s.globalAlpha=1}function Gb(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new an(n)}function Vb(n=1,e=.46){let t=new di;for(let i=0;i<10;i++){let s=i/10*Math.PI*2+Math.PI/2,r=i%2?n*e:n;t[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}return t}function Hg(n,e){let t=document.createElement("canvas");t.width=512,t.height=256;let i=new an(t);i.colorSpace=jt;let s=new Le,r=new Gt({map:i,roughness:.78,emissive:"#ffffff",emissiveIntensity:.14}),o=new Me(new ln(n,72,48),r);o.rotation.z=.28,s.add(o);let a=new Wn({map:e,blending:Cn,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:.7}),l=new zn(a);return l.scale.setScalar(n*4.2),l.renderOrder=-1,s.add(l),{g:s,ball:o,mat:r,glowMat:a,paint(c,h,u){kb(t,c,h,u),i.needsUpdate=!0,r.emissive.set(c),a.color.set(c)}}}function Wb(n,{onEvent:e,character:t}={}){let i=ni.orange,s=Ii(n);s.setPixelRatio(Math.min(devicePixelRatio,1.5));let r=new Bn;r.environment=s.env,r.environmentIntensity=.55;let o=new vn("#ffffff",2.2),a=new vn(i.rim,1.2);o.position.set(-6,10,8),a.position.set(6,4,-8),r.add(new Zn("#ffffff","#ffd2a8",.8),o,a);let l=Gb(),c=Hg(fr,l);r.add(c.g);let h=new Le;h.rotation.set(Math.PI/2-.32,0,.18),r.add(h);let u=[],d=[],f=[];for(let Ee=0;Ee<4;Ee++){let Te=new Bt({color:"#ffffff",transparent:!0,opacity:.15,toneMapped:!1,depthWrite:!1}),st=fr*(1.42+Ee*.17),yt=new Me(new kn(st,.075,8,200),Te);h.add(yt),u.push(Te),d.push(yt);let Tt=new zn(new Wn({map:l,blending:Cn,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:0}));Tt.scale.setScalar(1.1),h.add(Tt),f.push({s:Tt,R:st,a:Vt(Ee*3.3)*Math.PI*2,w:.5+Ee*.12})}let g=new Bt({color:"#ffffff",transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,side:sn,blending:Cn}),x=new Me(new er(.86,1,96),g);x.rotation.x=-Math.PI/2,x.position.copy(Sa).y+=.04,r.add(x);let p=g.clone(),m=new Me(new kn(fr*1.9,.16,8,200),p);h.add(m);let _=Hg(14,l);r.add(_.g);let T=hs(t);T.theme("orange",!0);let M=new Le,w=new Le,E=new Le;M.add(w),w.add(E),E.position.y=-ku,E.add(T.object),r.add(M),M.scale.setScalar(tc);let y=Fr(40,6),v=["#ff4a10","#ff9d00","#ffe26a"].map(Ee=>Bb(new Se(Ee).multiplyScalar(.45),{emissive:Ee,emissiveIntensity:.65,clearcoat:0})),P=[-.24,.24].map(Ee=>{let Te=new Le;return Te.position.set(Ee,.02,.04),[1,.66,.38].forEach((st,yt)=>{let Tt=new Me(y,v[yt]);Tt.scale.setScalar(st),Tt.position.set(0,(1-st)*.9,.01*yt),Tt.rotation.z=Math.PI,Te.add(Tt)}),E.add(Te),Te}),C=new Wn({map:l,blending:Cn,depthWrite:!1,transparent:!0,toneMapped:!1,opacity:0}),D=new zn(C);D.scale.setScalar(3.4),M.add(D);let U=Fu();r.add(U.mesh);let W=Os(new zi(Kl(1,.26)),new Bt({toneMapped:!1,side:sn}),320,{colors:["#ffffff","#ffd23a","#ff9d00","#ffffff","#ffe68f"],drag:1.2,face:!0}),I=Os(new zi(Vb(1)),new Bt({toneMapped:!1,side:sn}),90,{colors:["#ff2a4d","#ffcc00","#22c55e","#0ea5ff","#a43cf5","#ffffff"],drag:1.4,gravity:2,face:!0});r.add(W.mesh,I.mesh);let G=new Float32Array(1400*3);for(let Ee=0;Ee<1400;Ee++){let Te=Vt(Ee*1.7)*2-1,st=Vt(Ee*2.3)*Math.PI*2,yt=700+Vt(Ee*3.1)*300,Tt=Math.sqrt(1-Te*Te);G.set([Math.cos(st)*Tt*yt,Te*yt,Math.sin(st)*Tt*yt],Ee*3)}let ie=new Nt;ie.setAttribute("position",new hn(G,3));let X=new Hi({color:"#ffffff",size:1.8,sizeAttenuation:!1,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),pe=new Ki(ie,X);pe.frustumCulled=!1,r.add(pe);let ee=Yt(13,fr+19,-15),re=Yt().crossVectors(Ui,Si).normalize(),ce=Yt().crossVectors(re,Ui).normalize(),Ve=hr(96,Ee=>{if(Ee<26){let Tt=Vt(Ee*3.9)*Math.PI*2,je=11+Vt(Ee*4.4)*60;return{pos:Yt(Math.cos(Tt)*je,-fr-4-Vt(Ee*5.5)*6,Math.sin(Tt)*je),size:16+Vt(Ee*6.6)*22}}if(Ee<52){let Tt=Vt(Ee*7.1)*Math.PI*2,je=170+Vt(Ee*2.7)*90;return{pos:Yt(Math.cos(Tt)*je,-30+Vt(Ee*8.3)*60,Math.sin(Tt)*je),size:50+Vt(Ee*9.1)*60}}let Te=14+Vt(Ee*1.9)*290,st=Vt(Ee*6.3)*Math.PI*2,yt=7+Vt(Ee*3.3)*26;return{pos:ee.clone().addScaledVector(Ui,Te).addScaledVector(re,Math.cos(st)*yt).addScaledVector(ce,Math.sin(st)*yt*.8),size:10+Vt(Ee*4.8)*16}});r.add(Ve.group);let Xe=320,oe=new Bt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),Ce=new Xn(new Jt(.07,.07,1),oe,Xe);Ce.frustumCulled=!1,r.add(Ce);let we=Array.from({length:Xe},(Ee,Te)=>({a:Vt(Te*1.3)*Math.PI*2,r:2.5+Vt(Te*2.9)**.7*26,d:Vt(Te*4.1)*300})),Ne=new Se,_e=new tn(36,1,.1,3e3),Ge=new Bt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),ft=new Me(new yn(4,4),Ge);ft.position.z=-.3,ft.renderOrder=999,_e.add(ft),r.add(_e);function Be(){let Ee=n.clientWidth,Te=n.clientHeight;!Ee||!Te||(s.setSize(Ee,Te,!1),_e.aspect=Ee/Te,Ye=Ee/Te<1?Vu(1/(Ee/Te),1,1.8):1,_e.updateProjectionMatrix())}let Ye=1,Qe=Yt(),fe=Yt(),Re=Yt(),ve=Yt(),qe=Yt(),Ue=Yt(),$e=Yt(),ze=Yt();function ct(Ee,Te){let st=1-Ee;return Te.set(0,0,0).addScaledVector(Qe,st*st*st).addScaledVector(fe,3*st*st*Ee).addScaledVector(Re,3*st*Ee*Ee).addScaledVector(ve,Ee*Ee*Ee)}let at=Ee=>{let Te=Ee-Ti;return Sa.y+ku*tc+9.5*Te-5*Te*Te};function ht(Ee,Te){if(Ee<Ti){let st=0;for(let[yt,Tt,je]of Gu){let en=Sn(Ee,yt,Tt);en>0&&en<1&&(st+=4*en*(1-en)*je)}return Te.copy(Sa).addScaledVector(Si,ku*tc+st)}if(Ee<ms)return Te.set(0,at(Ee),0);if(Ee<Bs){let st=Fb(Sn(Ee,ms,Bs)),yt=st*Math.PI*2*2.2,Tt=Math.sin(Math.PI*st)*1.1*(1-st*.6);return ct(st,Te),Te.add($e.set(Math.cos(yt)*Tt,0,Math.sin(yt)*Tt))}return Ee<dr?Te.copy(ve).addScaledVector(Ui,2.6*(1-(1-Sn(Ee,Bs,dr))**2)):Te.copy(qe).addScaledVector(Ui,300*Sn(Ee,dr,Br+.3)**2.3)}let z=Yt(),Ht=Yt(),mt=Yt(),ut=Yt(),Fe=[{at:0,blend:0,f:(Ee,Te)=>{let st=si(Sn(Ee,0,1.6)),yt=-1.05+.55*st,Tt=Ni(42,30,st);Te.pos.set(Math.sin(yt)*Tt,Ni(10,6.5,st),Math.cos(yt)*Tt),Te.look.set(0,Ni(1.5,3.5,st),0),Te.fov=34}},{at:1.2,blend:.85,f:(Ee,Te)=>{let st=si(Sn(Ee,1.5,3));Te.pos.copy(Sa).add(ze.set(Ni(-3.6,-1.6,st),Ni(1.6,.2,st),Ni(4.8,2.6,st))),Te.look.copy(z).addScaledVector(Si,Ni(.15,.45,st)),Te.fov=Ni(36,44,st)}},{at:ws[0]-.04,blend:.14,f:(Ee,Te)=>{let st=si(Sn(Ee,ws[0],ws[1]+.02)),yt=Math.atan2(-1.6,2.6)+st*Math.PI*1.15,Tt=4.4;Te.pos.set(z.x+Math.sin(yt)*Tt,z.y+.35+Math.sin(st*Math.PI)*.9,z.z+Math.cos(yt)*Tt),Te.look.copy(z),Te.fov=40}},{at:ms,blend:.3,f:(Ee,Te)=>{Te.pos.copy(z).add(ze.set(1.6,-3.4,4.4)),Te.look.copy(z).addScaledVector(Ht,.12),Te.fov=52}},{at:ic,blend:.75,f:(Ee,Te)=>{let st=si(Sn(Ee,ic,Bs));Te.pos.copy(z).add(ze.set(Ni(-7,-11,st),Ni(-1,-2.5,st),Ni(6.5,9,st))),Te.look.copy(z).addScaledVector($e.copy(z).negate().normalize(),Ni(1.2,2.6,st)),Te.fov=44}},{at:Bs-.1,blend:.9,f:(Ee,Te)=>{Te.pos.copy(z).addScaledVector(Ui,6.2).addScaledVector(Si,1.2),Te.look.copy(z).lerp($e.set(0,2,0),.1),Te.fov=38}},{at:go+.1,blend:.55,f:(Ee,Te)=>{let st=Sn(Ee,dr,Br);Te.pos.copy(z).addScaledVector(Ui,-5).addScaledVector(Si,1.4),Te.look.copy(Ue),Te.fov=46+30*si(st)}}],$={pos:Yt(),look:Yt(),fov:36},J={pos:Yt(),look:Yt(),fov:36},ne=Yt();function R(Ee){let Te=0;for(;Te+1<Fe.length&&Ee>=Fe[Te+1].at;)Te++;let st=Fe[Te];st.f(Ee,J);let yt=Te?si(Sn(Ee,st.at,st.at+st.blend)):1;if(yt<1){Fe[Te-1].f(Ee,$),mt.lerpVectors($.pos,J.pos,yt),ut.lerpVectors($.look,J.look,yt),_e.fov=Ni($.fov,J.fov,yt),ne.subVectors(J.pos,$.pos);let Tt=ne.length();Tt>.001&&(ne.cross(Si),ne.lengthSq()<1e-6&&ne.set(1,0,0),mt.addScaledVector(ne.normalize(),Math.sin(Math.PI*yt)*Tt*.45))}else mt.copy(J.pos),ut.copy(J.look),_e.fov=J.fov;_e.fov=Math.min(100,_e.fov*Ye**.6)}let b=Yt(),B=Yt(),he=Yt(),se=new Pt,ae=new kt;function ue(Ee,Te,st){return B.copy(Ee).normalize(),he.copy(Te).addScaledVector(B,-Te.dot(B)),he.lengthSq()<1e-6&&he.set(0,0,1).addScaledVector(B,-B.z),he.normalize(),b.crossVectors(B,he).normalize(),he.crossVectors(b,B),st.setFromRotationMatrix(se.makeBasis(b,B,he))}let K=null,N=0,Q=0,L=0,H=0,V=0,le=Ee=>e?.(Ee),ye=(Ee,Te)=>{K.fired.has(Ee)||(K.fired.add(Ee),Te?.())},de=Yt(),Oe=Yt(),Ze=new kt,Ae=Yt(1,0,0),Je=new Se,nt=new Se;function me(Ee){if(K.day){n.style.background=Hu(Ee,K.tone);return}let[Te,st,yt]=K.tone;n.style.background=`radial-gradient(80% 70% at 50% 40%, rgba(${Te},${st},${yt},${(.16*Ee).toFixed(3)}), rgba(${Te},${st},${yt},0) 70%), rgba(${Ob},${Ee.toFixed(3)})`}function We(Ee){let Te=K,yt=1-.8*(si(Sn(Te.\u03C4,ws[0]-.05,ws[0]+.02))*(1-si(Sn(Te.\u03C4,ws[1]-.03,ws[1]+.04)))),Tt=Ee*yt;Te.\u03C4+=Tt;let je=Te.\u03C4,en=si(Sn(Te.t+=Ee,0,.35));me(en),de.copy(z),ht(je,z),Ht.subVectors(z,de).divideScalar(Math.max(Tt,1e-4)),c.ball.rotation.y+=Tt*.12,_.ball.rotation.y+=Tt*.1,c.mat.opacity=1,c.glowMat.opacity=(Te.day?.25:.75)*en,dp.forEach((A,F)=>{let k=si(Sn(je,A,A+.25)),q=Math.max(0,1-Math.abs(je-A-.05)/.3),ge=Math.max(0,1-Math.abs(je-Ti-.05)/.35);je>=A&&ye(`ring${F}`,()=>le("ring")),u[F].opacity=en*Ni(.14,.95,k),u[F].color.copy(Te.c).lerp(Je.set("#ffffff"),Math.max(q,ge)*.85),d[F].scale.setScalar(1+.08*q+.1*ge)});let On=si(Sn(je,nc-.15,Ti));f.forEach((A,F)=>{A.a+=Tt*A.w*(1+6*On);let k=si(Sn(je,dp[F],dp[F]+.3));A.s.position.set(Math.cos(A.a)*A.R,Math.sin(A.a)*A.R,0),A.s.material.opacity=k*en,A.s.material.color.copy(Te.c).lerp(Je.set("#ffffff"),.5)});let Gn=Sn(je,Ti,Ti+.32),li=Sn(je,Ti+.02,Ti+.42);if(x.scale.setScalar(.3+11*(1-(1-Gn)**2)),g.opacity=Gn>0&&Gn<1?(1-Gn)*.95:0,g.color.copy(Te.c).lerp(Je.set("#ffffff"),.5),m.scale.setScalar(.7+1.6*(1-(1-li)**2)),p.opacity=li>0&&li<1?(1-li)*.8:0,p.color.copy(Te.c),je>.05&&ye("wave0",()=>T.set("wave")),je>Gu[0][0]&&ye("hop0",()=>{T.set("excited"),le("hop"),H=5}),je>Gu[1][0]&&ye("hop1",()=>{le("hop"),H=6}),je>nc&&ye("charge",()=>{T.set("charging"),le("charge")}),je<Ti){for(let[A,F]of Gu)Math.abs(je-F)<.02&&(H=-4);if(je>nc&&(L+=(-.24*si(Sn(je,nc,Ti-.08))-L)*(1-Math.exp(-16*Ee)),H=0),je>nc-.15)for(let A=0;A<3;A++){let F=Vt(N*53+A*7.7),k=d[Math.floor(F*4)],q=Vt(F*13)*Math.PI*2,ge=fr*(1.42+Math.floor(F*4)*.17),xe=$e.set(Math.cos(q)*ge,Math.sin(q)*ge,0).applyMatrix4(k.matrixWorld).clone(),Pe=.45;W.emit(xe,ze.subVectors(z,xe).divideScalar(Pe),{life:Pe,s:.12+Vt(F*5)*.1})}}je>=Ti&&ye("jump",()=>{le("launch"),T.set("leap"),H=9,L=-.2;for(let A=0;A<70;A++){let F=Vt(A*9.1)*Math.PI*2,k=4+Vt(A*4.4)*9;W.emit(Sa.clone().addScaledVector(Si,.2),Yt(Math.cos(F)*k,1+Vt(A)*5,Math.sin(F)*k),{life:.6+Vt(A)*.6,s:.08+Vt(A*2)*.14})}for(let A=0;A<40;A++){let F=Vt(A*3.1)*Math.PI*2,k=4+Vt(A*6.4)*5;I.emit(Sa.clone().addScaledVector(Si,.3),Yt(Math.cos(F)*k,1+Vt(A*2)*3,Math.sin(F)*k),{life:1+Vt(A)*.6,s:.05+Vt(A*3)*.06,spin:6})}}),je>=ws[0]&&ye("slow",()=>le("slow")),je>=ms&&ye("boost",()=>{le("ignite"),setTimeout(()=>le("whoosh"),120)}),je>=ic&&ye("surf",()=>T.set("surfcool")),je>=Bs+.25&&ye("waveBye",()=>{T.set("wave"),le("wave")}),je>=go&&ye("turn",()=>T.set("excited")),je>=dr&&ye("warp",()=>{le("warp"),T.set("leap")}),je>=Br&&ye("flash",()=>le("flash")),R(je);let Ai=Si,ke=ze.subVectors(mt,z);if(je>=ms&&je<Bs&&(Ai=$e.copy(Si).lerp(Ht.lengthSq()>1e-4?$e.copy(Ht).normalize():Si,.45).normalize()),je>=Bs&&je<go&&(Ai=$e.copy(Si).addScaledVector(Ui,.15).normalize()),je>=go){let A=si(Sn(je,go,dr+.1));Ai=$e.copy(Si).lerp(Ui,A).normalize(),ke=ze.copy(mt).sub(z).lerp(Yt(0,-1,0),A)}ue(Ai,ke,ae);let te=je>=ws[0]-.02&&je<ms+.05?si(Sn(je,ws[0]-.02,ws[1])):0;if(te>0&&ae.multiply(Ze.setFromAxisAngle(Ae,-te*Math.PI*2)),M.quaternion.slerp(ae,je<Ti+.01||te>0?1:1-Math.exp(-9*Ee)),M.position.copy(z),w.rotation.y=je>=ms?si(Sn(je,ms+.15,ms+.9))*Math.PI*2:0,C.opacity=On*(.55+.25*Math.sin(N*30))*(1-Sn(je,Ti,Ti+.3)),C.color.copy(Te.c),V=.05*On*(je<Ti?1:0)+.12*Math.max(0,1-Math.abs(je-Ti)/.15)+.06*Math.max(0,1-Math.abs(je-ms)/.25),Q=Ni(Q,je<ms?0:je<ic?1.3:je<Bs?.95:je<go?.3:1.4,1-Math.exp(-10*Ee)),_e.position.copy(mt).add($e.set((Vt(N*91)-.5)*V,(Vt(N*57)-.5)*V,0)),_e.lookAt(ut),_e.updateProjectionMatrix(),_e.updateMatrixWorld(),_.g.visible=je>ic,_.glowMat.opacity=(Te.day?.35:.8)*si(Sn(je,Bs,go+.5)),Q>.25){Oe.set(0,-ku*.78,0).applyQuaternion(M.quaternion).multiplyScalar(tc).add(M.position),U.thick(.13*tc*1.6),U.lay(Oe,Ht.lengthSq()>1e-6?Ht:Si,_e.position,N,.1);for(let A=0;A<2;A++){let F=Vt(N*91+A*13);W.emit(Oe.clone().add(Yt((F-.5)*.5,(Vt(F*7)-.5)*.5,(Vt(F*3)-.5)*.5)),Yt((Vt(F*3)-.5)*2,-1-Vt(F*5)*2,(Vt(F*9)-.5)*2),{life:.4+F*.35,s:.06+Vt(F*11)*.08})}}let Y=si(Sn(je,dr,dr+.5)),S=si(Sn(je,Br,Br+.35));if(oe.opacity=Y*(1-S),X.opacity=Te.day?0:en*.85*(1-Y*.6),Ve.mat.opacity=Te.day?en*(1-S):0,Y>0){let A=Sn(je,dr,Br)**1.3,F=1+A*26;b.crossVectors(Ui,Si).normalize(),B.crossVectors(b,Ui).normalize();for(let k=0;k<Xe;k++){let q=we[k];q.d-=Tt*(40+A*380),q.d<-10&&(q.d+=300),gt.position.copy(_e.position).addScaledVector(Ui,q.d).addScaledVector(b,Math.cos(q.a)*q.r).addScaledVector(B,Math.sin(q.a)*q.r),gt.lookAt($e.copy(gt.position).add(Ui)),gt.scale.set(1,1,F),gt.updateMatrix(),Ce.setMatrixAt(k,gt.matrix)}Ce.instanceMatrix.needsUpdate=!0}Ge.opacity=S,Ge.color.copy(nt),je>=Hb&&ye("done",()=>{Te.over=!0,Te.cb.done?.()})}let gt=new Zt;function cn(Ee){H+=-L*220*Ee,H*=Math.exp(-9*Ee),L=Vu(L+H*Ee,-.32,.32),E.scale.set(1-L*.5,1+L,1-L*.5),Hr(y,N*1.8,.9),P.forEach((Te,st)=>{let yt=Q*(.95+.12*Math.sin(N*37+st*2)+.06*Math.sin(N*71+st));Te.visible=yt>.02,Te.scale.set(.2*Math.min(1,Q*2+.3),.42*yt,.2*Math.min(1,Q*2+.3))}),T.lookAt(0,0),T.update(Ee,_e),U.update(N),W.update(Ee,_e,N),I.update(Ee,_e,N),r.updateMatrixWorld(!0)}let on=0,_t=0,mi=!1,Un=Ee=>{let Te=Vu((Ee-on)/1e3,0,.05);on=Ee,s.ready&&K&&!K.over&&(N+=Te,We(Te),cn(Te)),s.render(r,_e),K&&!K.over?_t=requestAnimationFrame(Un):mi=!1},Fn=new ResizeObserver(()=>{Be(),mi||s.render(r,_e)});Be(),T.set("happy",!0),T.still(),_e.position.set(0,10,42),_e.lookAt(0,2,0);let Rn=[M,c.g,h,_.g,Ce,pe,x,Ve.group];return Rn.forEach(Ee=>{Ee.visible=!1}),s.softStart(r,_e),Fn.observe(n),{play({color:Ee="#f7c948",color2:Te="#ff9f1c",dark:st="#c9921a",next:yt="#e8833a",day:Tt=!1}={},je={}){cancelAnimationFrame(_t),K={t:0,\u03C4:0,cb:je,fired:new Set,over:!1,tone:zb(Ee),c:new Se(Ee),day:Tt},Be(),c.paint(Ee,Te,st);let en=new Se(yt);_.paint(yt,"#"+en.clone().lerp(new Se("#ffffff"),.25).getHexString(),"#"+en.clone().multiplyScalar(.6).getHexString()),nt.set(Ee).lerp(new Se("#ffffff"),.6),Qe.set(0,at(ms),0),fe.copy(Qe).add(Yt(0,7,0)),Re.set(7,fr+14,-5),ve.set(13,fr+19,-15),qe.copy(ve).addScaledVector(Ui,2.6),Ue.copy(ve).addScaledVector(Ui,330),_.g.position.copy(Ue),we.forEach((On,Gn)=>{Ne.set(Gn%3?Tt&&Gn%2?"#4aa3e3":"#ffffff":Ee),Ce.setColorAt(Gn,Ne)}),Ce.instanceColor.needsUpdate=!0,U.clear(),W.clear(),I.clear(),Q=0,L=0,H=0,w.rotation.set(0,0,0),ht(0,z),M.position.copy(z),de.copy(z),R(0),ue(Si,ze.subVectors(Yt(-3.6,0,4.8),Yt()),M.quaternion),Rn.forEach(On=>{On.visible=!0}),_.g.visible=!1,T.set("wave",!0),mi=!0,on=performance.now(),_t=requestAnimationFrame(Un)},skip(){let Ee=K;!Ee||Ee.over||Ee.\u03C4>=Br||(["jump","boost","surf","waveBye","turn","warp","slow","charge","hop0","hop1","ring0","ring1","ring2","ring3"].forEach(Te=>Ee.fired.add(Te)),U.clear(),W.clear(),I.clear(),M.visible=!1,Ee.\u03C4=Br,Ee.t=1)},get busy(){return!!K&&!K.over},destroy(){cancelAnimationFrame(_t),Fn.disconnect(),K=null,r.traverse(Ee=>{Ee.geometry?.dispose();for(let Te of[Ee.material].flat())Te?.map?.dispose(),Te?.dispose?.()}),s.dispose()}}}var cc=(n,e,t)=>Math.max(e,Math.min(t,n)),xn=n=>n*n*(3-2*n),wi=(n,e,t)=>n+(e-n)*t,nn=(n,e,t)=>cc((n-e)/(t-e),0,1),dt=(n=0,e=0,t=0)=>new O(n,e,t),_n=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Og=10,sc=1.15,pr=.27,Qt=dt(0,1,0),qu=dt(0,0,1),rc=.16,oc=.56,Xb=.66,ac=.78,fp=1.08,Ta=1.14,dn=1.62,lc=4.55,mr=5.2,zr=[5.28,5.65],Rs=5.87,Wu=6.3,Bg=6.85,Xu=dt(0,0,-170),pp=7,zg=pp*1.58,yo=dt(0,3,-100),uc=6.5,hc=(n,e)=>new Rt({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,toneMapped:!1,...e}),qb=`
float hsh(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hsh(i), hsh(i + vec3(1, 0, 0)), f.x), mix(hsh(i + vec3(0, 1, 0)), hsh(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hsh(i + vec3(0, 0, 1)), hsh(i + vec3(1, 0, 1)), f.x), mix(hsh(i + vec3(0, 1, 1)), hsh(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * n3(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }`;function mp(){let n={uA:{value:0},uMix:{value:0},uT:{value:0},uDir:{value:dt(0,0,-1)},aC:{value:new Se},aC2:{value:new Se},aDk:{value:new Se},aDay:{value:0},bC:{value:new Se},bC2:{value:new Se},bDk:{value:new Se},bDay:{value:0}},e=new _i({uniforms:n,side:Qn,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
uniform float uA, uMix, uT, aDay, bDay; uniform vec3 uDir, aC, aC2, aDk, bC, bC2, bDk; varying vec3 vD;
${qb}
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
}`}),t=new Me(new ln(1e3,48,32),e);return t.renderOrder=-10,t.frustumCulled=!1,{mesh:t,u:n}}function gp(n){let e=new yn(1,1),t=new _l;t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("uv",e.attributes.uv);let i=new Float32Array(n*3),s=new Float32Array(n*3),r=new Float32Array(n),o=new Float32Array(n),a=new Float32Array(n),l=(w,E)=>new Jr(w,E).setUsage(sa),c=l(i,3),h=l(s,3),u=l(r,1),d=l(o,1),f=l(a,1);t.setAttribute("iPos",c),t.setAttribute("iCol",h),t.setAttribute("iA",u),t.setAttribute("iSize",d),t.setAttribute("iRot",f),t.instanceCount=n;let g=new _i({transparent:!0,depthWrite:!1,blending:Cn,vertexShader:`attribute vec3 iPos, iCol; attribute float iA, iSize, iRot; varying vec2 vUv; varying vec3 vCol; varying float vA;
      void main() { vUv = uv; vCol = iCol; vA = iA; vec4 mv = modelViewMatrix * vec4(iPos, 1.0); float c = cos(iRot), s = sin(iRot);
        mv.xy += mat2(c, s, -s, c) * position.xy * iSize; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vUv; varying vec3 vCol; varying float vA;
      void main() { vec2 p = vUv - 0.5; p.y *= 0.8; float m = smoothstep(0.5, 0.0, length(p)); m *= m;
        gl_FragColor = vec4(vCol, vA * m); if (gl_FragColor.a < 0.004) discard;
        #include <colorspace_fragment>
      }`}),x=new Me(t,g);x.frustumCulled=!1,x.renderOrder=6;let p=Array.from({length:n},()=>({on:!1,p:dt(),v:dt(),age:0,life:1,s0:1,s1:1,kind:0,rot:0,w:0,g:0,drag:0})),m=0,_=new Se("#fff6d8"),T=new Se,M=new Se("#ffffff");return{mesh:x,mat:g,fireA:new Se,fireB:new Se,emit(w,E,{life:y=.5,s0:v=.3,s1:P=1,kind:C=0,g:D=0,drag:U=1.5}={}){let W=p[m];m=(m+1)%n,W.on=!0,W.p.copy(w),W.v.copy(E),W.age=0,W.life=y,W.s0=v,W.s1=P,W.kind=C,W.g=D,W.drag=U,W.rot=_n(m*1.7)*6.3,W.w=(_n(m*3.1)-.5)*6},update(w){for(let E=0;E<n;E++){let y=p[E];if(!y.on){r[E]&&(r[E]=0,o[E]=0);continue}if(y.age+=w,y.age>=y.life){y.on=!1,r[E]=0,o[E]=0;continue}y.v.y+=y.g*w,y.v.multiplyScalar(Math.exp(-y.drag*w)),y.p.addScaledVector(y.v,w),y.rot+=y.w*w;let v=y.age/y.life;y.kind===0?(v<.18?T.lerpColors(_,this.fireA,v/.18):v<.55?T.lerpColors(this.fireA,this.fireB,(v-.18)/.37):T.copy(this.fireB),r[E]=(1-v)**1.4*Math.min(1,y.age*25)):(v<.3?T.lerpColors(M,_,v/.3):T.lerpColors(_,this.fireA,(v-.3)/.7),r[E]=1-v*v),i[E*3]=y.p.x,i[E*3+1]=y.p.y,i[E*3+2]=y.p.z,s[E*3]=T.r,s[E*3+1]=T.g,s[E*3+2]=T.b,o[E]=wi(y.s0,y.s1,v),a[E]=y.rot}c.needsUpdate=h.needsUpdate=u.needsUpdate=d.needsUpdate=f.needsUpdate=!0},clear(){p.forEach(w=>{w.on=!1}),r.fill(0),o.fill(0),u.needsUpdate=d.needsUpdate=!0}}}function Yb(n){let e=new er(.82,1,96),t=new Le,i=Array.from({length:n},()=>{let r=new Bt({transparent:!0,opacity:0,depthWrite:!1,side:sn,toneMapped:!1,blending:Cn}),o=new Me(e,r);return o.visible=!1,o.renderOrder=7,t.add(o),{m:o,mat:r,age:0,life:1,size:1,on:!1}}),s=0;return{group:t,list:i,fire(r,o,a,l,c=.7){let h=i[s];s=(s+1)%n,h.on=!0,h.age=0,h.life=c,h.size=a,h.m.visible=!0,h.m.position.copy(r),h.m.quaternion.setFromUnitVectors(qu,o),h.mat.color.copy(l)},update(r){for(let o of i){if(!o.on)continue;o.age+=r;let a=o.age/o.life;if(a>=1){o.on=!1,o.m.visible=!1;continue}o.m.scale.setScalar(o.size*(.08+.92*(1-(1-a)**3))),o.mat.opacity=(1-a)**1.5}},clear(){i.forEach(r=>{r.on=!1,r.m.visible=!1})},blend(r){i.forEach(o=>{o.mat.blending=r})}}}function Yu(n){let e=document.createElement("canvas");e.width=512,e.height=256;let t=new an(e);t.colorSpace=jt;let i=new Le,s=new Gt({map:t,roughness:.75,emissiveIntensity:.16,transparent:!0}),r=new Me(new ln(n,64,40),s);r.rotation.z=.32,i.add(r);let o=new Wn({map:ec(),blending:Cn,depthWrite:!1,transparent:!0,toneMapped:!1}),a=new zn(o);a.scale.setScalar(n*4.4),a.renderOrder=-1,i.add(a);let l=new Le;l.rotation.set(1.22,0,-.3),i.add(l);let c=[],h=[0,1,2,3].map(f=>{let g=new Bt({transparent:!0,opacity:.8,toneMapped:!1,depthWrite:!1}),x=new Me(new kn(n*(1.42+f*.16),n*(f===1?.02:.012),8,200),g);return l.add(x),c.push(x),g}),u=new Se,d=new Se("#ffffff");return{group:i,ball:r,ballMat:s,glowMat:o,rings:l,ringMats:h,ringMeshes:c,paint({color:f,color2:g,dark:x}){zu(e,f,g,x),t.needsUpdate=!0,u.set(f),s.emissive.set(f),o.color.set(f),h.forEach(p=>p.color.set(f))},fade(f,g){s.opacity=f,o.opacity=f*(g?.3:.75),h.forEach(x=>{x.opacity=f*.9})},flare(f){h.forEach(g=>g.color.copy(u).lerp(d,f*.8)),c.forEach((g,x)=>g.scale.setScalar(1+f*(.06+x*.03)))}}}function yp(){let n=new Le,e=hc("#2b2733"),t=hc("#17151c",{roughness:.9,clearcoat:0}),i=hc("#c9ced8",{metalness:.7,roughness:.3}),s=hc("#ffe9a8",{emissive:"#ffd23a",emissiveIntensity:0}),r=new Bt({color:"#ff9a2a",toneMapped:!1}),o=new Me(new bn(1.1,.07,.46,3,.03),e);o.position.y=-.035,n.add(o);let a=new Me(new bn(1.06,.012,.42,2,.005),t);a.position.y=.002,n.add(a);let l=new Me(new bn(1.12,.03,.48,2,.012),r);l.position.y=-.05,n.add(l);for(let c of[-1,1]){let h=new Le;h.position.set(c*.55,-.035,0),h.rotation.z=c*.36,n.add(h);let u=new Me(new bn(.34,.07,.46,3,.03),e);u.position.x=c*.15,h.add(u);let d=new Me(new bn(.32,.012,.42,2,.005),t);d.position.set(c*.15,.037,0),h.add(d);let f=new Me(new bn(.34,.03,.48,2,.012),r);f.position.set(c*.15,-.015,0),h.add(f);let g=new Me(new bn(.12,.09,.42,2,.02),i);g.position.set(c*.4,-.12,0),n.add(g);for(let x of[-1,1]){let p=new Me(new $t(.085,.085,.08,20),s);p.rotation.x=Math.PI/2,p.position.set(c*.4,-.17,x*.2),n.add(p)}}return{group:n,deckMat:e,wheelMat:s,rimMat:r}}function Zb(){let n=new Le,e=new Bt({toneMapped:!1,transparent:!0}),t=new Bt({toneMapped:!1,transparent:!0}),i=new Me(new kn(uc,.28,16,160),e),s=new Me(new kn(uc*1.08,.09,8,160),t),r={uT:{value:0},uA:{value:0},uC:{value:new Se},uC2:{value:new Se}},o=new _i({uniforms:r,transparent:!0,depthWrite:!1,side:sn,blending:Cn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uT, uA; uniform vec3 uC, uC2; varying vec2 vUv;
      void main() { vec2 p = vUv - 0.5; float r = length(p) * 2.0, a = atan(p.y, p.x);
        float s = 0.5 + 0.5 * sin(a * 5.0 + r * 16.0 - uT * 9.0), s2 = 0.5 + 0.5 * sin(-a * 3.0 + r * 9.0 - uT * 5.0);
        vec3 col = mix(uC2, uC, s) + vec3(1.0, 0.95, 0.85) * exp(-r * 5.0) * 0.8 + uC * s2 * 0.3;
        gl_FragColor = vec4(col, uA * smoothstep(1.0, 0.82, r) * (0.18 + 0.32 * s + 0.4 * exp(-r * 3.0)));
        #include <colorspace_fragment>
      }`}),a=new Me(new js(uc,96),o);return n.add(i,s,a),{group:n,ring:i,ring2:s,ringMat:e,ring2Mat:t,skinMat:o,u:r}}function $b(n,{onEvent:e,character:t}={}){let i=ni.orange,s=Ii(n);s.setPixelRatio(Math.min(devicePixelRatio,1.5));let r=new Bn;r.environment=s.env,r.environmentIntensity=.55;let o=new vn("#ffffff",2.1),a=new vn(i.rim,1.1),l=new Zn("#ffffff","#ffd2a8",.85);o.position.set(-1.6,7,4.4),a.position.set(3,4,-4),r.add(l,o,a);let c=new os("#ff8a2a",0,0,1.3);r.add(c);let h=hs(t);h.theme("orange",!0);let u=new Le,d=new Le,f=new Le,g=new Le;u.add(d),d.add(h.object),u.add(f),f.add(g),r.add(u);let x=yp();g.add(x.group);let p=Fr(40,6),m=[0,1,2].map(()=>hc("#000000",{emissiveIntensity:.75,clearcoat:0,roughness:.6})),_=[1,.62].map(ke=>{let te=new Le;return te.userData.size=ke,[1,.68,.4].forEach((Y,S)=>{let A=new Me(p,m[S]);A.scale.setScalar(Y),A.position.set(0,.95*Y,.18*S),te.add(A)}),r.add(te),te}),T=gp(1800);r.add(T.mesh);let M=Yb(8);r.add(M.group);let w=mp();r.add(w.mesh);let E=Yu(1),y=Yu(pp);y.group.position.copy(Xu),r.add(E.group,y.group);let v=Zb();r.add(v.group);let P=1400,C=new Float32Array(P*3),D=new Float32Array(P*3);for(let ke=0;ke<P;ke++){let te=_n(ke*1.1)*2-1,Y=_n(ke*2.2)*Math.PI*2,S=Math.sqrt(1-te*te);C.set([Math.cos(Y)*S*800,te*800,Math.sin(Y)*S*800],ke*3)}let U=new Nt;U.setAttribute("position",new hn(C,3)),U.setAttribute("color",new hn(D,3));let W=new Hi({size:2.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),I=new Ki(U,W);I.frustumCulled=!1,I.renderOrder=-9,r.add(I);let G=hr(26,()=>({pos:dt(),size:10})),ie=hr(30,()=>({pos:dt(),size:10}));r.add(G.group,ie.group);let X=320,pe=new Bt({toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}),ee=new Xn(new Jt(.07,.07,1),pe,X);ee.frustumCulled=!1,r.add(ee);let re=Array.from({length:X},()=>({p:dt(),q:new kt,u:0})),ce=new tn(30,1,.1,2600),Ve=Og/2/Math.tan(15*Math.PI/180),Xe=new Bt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),oe=new Me(new yn(4,4),Xe);oe.position.z=-.3,oe.renderOrder=999,ce.add(oe),r.add(ce);let Ce=dt(0,0,Ve),we=1,Ne=1,_e=.01;function Ge(){we=n.clientWidth,Ne=n.clientHeight,!(!we||!Ne)&&(s.setSize(we,Ne,!1),ce.aspect=we/Ne,_e=Og/Ne,b||(ce.position.copy(Ce),ce.fov=30,ce.lookAt(0,0,0)),ce.updateProjectionMatrix(),ce.updateMatrixWorld())}let ft=(ke,te)=>dt((ke-we/2)*_e,(Ne/2-te)*_e,0),Be=new tn(22,1,.1,60);ar(Be);function Ye(ke){let te=xe=>{let Pe=dt(0,xe,0).project(Be);return[ke.left+(Pe.x+1)/2*ke.width,ke.top+(1-Pe.y)/2*ke.height]},[Y,S]=te(0),[,A]=te(sc*2),F=(S-A)/(sc*2)*_e,k=ft(Y,S),q=dt(0,sc,0).sub(Be.position).normalize(),ge=k.clone().addScaledVector(Qt,sc*F).sub(Ce).normalize();return{feet:k,s:F,align:new kt().setFromUnitVectors(q,ge)}}let Qe=(ke,te=dt())=>te.set(Math.cos(ke)*zg,Math.sin(ke)*zg,0).applyMatrix4(y.rings.matrixWorld),fe=dt(),Re=dt(),ve=dt(),qe=new Pt;function Ue(ke,te,Y){return fe.copy(ke).normalize(),ve.crossVectors(fe,te),ve.lengthSq()<1e-8&&ve.set(0,0,1),ve.normalize(),Re.crossVectors(ve,fe),Y.setFromRotationMatrix(qe.makeBasis(fe,Re,ve))}function $e(ke,te,Y){return Re.copy(ke).normalize(),ve.copy(te).addScaledVector(Re,-te.dot(Re)),ve.lengthSq()<1e-6&&ve.set(0,0,1),ve.normalize(),fe.crossVectors(Re,ve).normalize(),ve.crossVectors(fe,Re),Y.setFromRotationMatrix(qe.makeBasis(fe,Re,ve))}let ze=dt(),ct=dt(0,0,-1),at=dt(1,0,0),ht=dt(),z=dt(),Ht=dt(),mt=dt(),ut=[{at:0,blend:0,f:(ke,te,Y)=>{let S=xn(nn(ke,.25,ac))*.3;te.pos.copy(Ce).lerp(ze,S*.45),te.look.set(0,0,0).lerp(ze,S*2),te.fov=30,te.roll=0}},{at:ac-.06,blend:.5,f:(ke,te,Y)=>{let S=Y.spot.s,A=xn(nn(ke,ac,dn));te.pos.copy(Y.spot.feet).add(Ht.set(wi(2.6,1.9,A),wi(1.3,.9,A),wi(7.2,5.6,A)).multiplyScalar(S)),te.look.copy(Y.spot.feet).addScaledVector(Qt,1.1*S),te.fov=44,te.roll=-.05*A}},{at:dn-.03,blend:.14,f:(ke,te,Y)=>{let S=Y.scl;te.pos.copy(ze).addScaledVector(ct,-5*S).addScaledVector(Qt,1.3*S).addScaledVector(at,-.7*S),te.look.copy(ze).addScaledVector(ct,5*S),te.fov=60,te.roll=.06*Math.sin(ke*3)}},{at:dn+.5,blend:.45,f:(ke,te,Y)=>{let S=Y.scl;te.pos.copy(ze).addScaledVector(at,4.2*S).addScaledVector(ct,3.2*S).addScaledVector(Qt,.6*S),te.look.copy(ze).addScaledVector(Qt,.15*S).addScaledVector(ct,-.5*S),te.fov=40,te.roll=-.12}},{at:0,gate:-.42,blend:.32,f:(ke,te,Y)=>{te.pos.copy(yo).addScaledVector(Y.gateN,10).addScaledVector(Y.gateSide,8.5).addScaledVector(Qt,2.2),te.look.copy(ze).lerp(yo,.15),te.fov=48,te.roll=.08}},{at:0,gate:.3,blend:.5,f:(ke,te,Y)=>{let S=Y.scl;te.pos.copy(ze).addScaledVector(ct,-6*S).addScaledVector(Qt,2.3*S).addScaledVector(at,-1.6*S),te.look.copy(ze).lerp(Xu,.42),te.fov=50,te.roll=0}},{at:lc-.08,blend:.32,f:(ke,te,Y)=>{te.pos.copy(ze).addScaledVector(at,5.6).addScaledVector(Qt,1.6).addScaledVector(ct,-2.2),te.look.copy(ze).addScaledVector(ct,.8),te.fov=40,te.roll=.07}},{at:mr-.02,blend:.2,f:(ke,te,Y)=>{let S=xn(nn(ke,mr,Rs-.04)),A=Y.a0-1.25+S*2.4,F=6.8;te.pos.set(ze.x+Math.sin(A)*F,ze.y+.4+Math.sin(S*Math.PI)*1.3,ze.z+Math.cos(A)*F),te.look.copy(ze),te.fov=42,te.roll=0}},{at:Rs-.1,blend:.22,f:(ke,te,Y)=>{te.pos.copy(Y.top).add(Y.landCam),te.look.copy(Y.top).addScaledVector(Qt,1.1),te.fov=46,te.roll=0}}],Fe={pos:dt(),look:dt(),fov:30,roll:0},$={pos:dt(),look:dt(),fov:30,roll:0},J=dt(),ne=0;function R(ke,te){let Y=k=>k.gate!==void 0?te.\u03C4Gate+k.gate:k.at,S=0;for(;S+1<ut.length&&ke>=Y(ut[S+1]);)S++;let A=ut[S];A.f(ke,$,te);let F=S?xn(nn(ke,Y(A),Y(A)+A.blend)):1;if(F<1){ut[S-1].f(ke,Fe,te),ht.lerpVectors(Fe.pos,$.pos,F),z.lerpVectors(Fe.look,$.look,F),ce.fov=wi(Fe.fov,$.fov,F),ne=wi(Fe.roll,$.roll,F),J.subVectors($.pos,Fe.pos);let k=J.length();k>.001&&(J.cross(Qt),J.lengthSq()<1e-6&&J.set(1,0,0),ht.addScaledVector(J.normalize(),Math.sin(Math.PI*F)*Math.min(k,12)*.35))}else ht.copy($.pos),z.copy($.look),ce.fov=$.fov,ne=$.roll}let b=null,B=0,he=0,se=0,ae=0,ue=0,K=0,N=0,Q=ke=>e?.(ke),L=(ke,te)=>{b.fired.has(ke)||(b.fired.add(ke),te?.())},H=dt(),V=dt(),le=dt(),ye=dt(),de=dt(),Oe=dt(),Ze=dt(),Ae=dt(),Je=dt(),nt=dt(),me=new kt,We=new kt,gt=new kt,cn=new Zt,on=new Se,_t=new Se,mi=new Se,Un=new Se,Fn=new Se("#ffffff"),Rn=(ke,te,Y,{s:S=1,kind:A=0,up:F=.6,life:k=.6,g:q}={})=>{for(let ge=0;ge<te;ge++){let xe=_n(B*13+ge*7.7),Pe=xe*Math.PI*2,He=(_n(xe*9+ge)-.3)*1.4,tt=Y*(.4+_n(xe*5+ge)*.8);Oe.set(Math.cos(Pe)*Math.cos(He),Math.abs(Math.sin(He))*F+.1,Math.sin(Pe)*Math.cos(He)).multiplyScalar(tt),T.emit(ke,Oe,A?{life:k*(.6+xe*.6),s0:.12*S,s1:.04*S,kind:1,g:q??-9*S,drag:1.2}:{life:k*(.6+xe*.7),s0:.35*S,s1:1.4*S,g:q??2*S,drag:2.4})}},Ee=ke=>({c:new Se(ke.color),c2:new Se(ke.color2),dk:new Se(ke.dark),day:ke.day});function Te(ke){let te=b;te.t+=ke;let Y=xn(nn(te.\u03C4,zr[0]-.05,zr[0]+.02))*(1-xn(nn(te.\u03C4,zr[1]-.03,zr[1]+.05))),S=ke*(1-.74*Y);te.\u03C4+=S,te.sdt=S;let A=te.\u03C4,F=te.spot.s;te.t>.04&&L("swap",()=>te.cb.swap?.());let k=xn(nn(te.t,0,.3)),q=xn(nn(A,te.\u03C4Gate-.04,te.\u03C4Gate+.5)),ge=xn(nn(A,te.\u03C4Gate-.05,te.\u03C4Gate+.2)),xe=wi(te.A.day?1:0,te.B.day?1:0,q);w.u.uA.value=k,w.u.uMix.value=q,w.u.uT.value=B,_t.copy(te.A.c).lerp(te.B.c,ge),mi.copy(te.A.c2).lerp(te.B.c2,ge),T.fireA.copy(_t),T.fireB.copy(mi),T.mat.blending=xe>.5?Gi:Cn,M.blend(xe>.5?Gi:Cn),E.group.position.copy(te.oldAt).addScaledVector(Qt,-te.sink*xn(nn(A,.15,.55))),E.fade(k*(1-xn(nn(A,te.\u03C4Gate,te.\u03C4Gate+.3))),te.A.day),E.ball.rotation.y+=S*.25,y.fade(xn(nn(A,dn+.4,te.\u03C4Gate)),te.B.day),y.ball.rotation.y+=S*.12,E.flare(Math.max(0,1-Math.abs(A-dn-.08)/.35)),y.flare(Math.max(Math.max(0,1-Math.abs(A-Rs-.08)/.45),.35*xn(nn(A,Rs,Wu)))),y.group.updateMatrixWorld(!0);let Pe=nn(A,te.\u03C4Gate,te.\u03C4Gate+.4);v.u.uT.value=B,v.u.uA.value=xn(nn(A,dn+.2,dn+.9))*(1-xn(nn(A,te.\u03C4Gate-.03,te.\u03C4Gate+.08))),v.group.scale.setScalar(1+1.8*xn(Pe)),v.ringMat.opacity=v.ring2Mat.opacity=xn(nn(A,dn+.2,dn+.9))*(1-Pe),v.ring.rotation.z+=S*1.5,v.ring2.rotation.z-=S*2.4,v.group.visible=A>dn&&Pe<1,V.copy(H);let He=0;if(A<dn){H.copy(te.spot.feet),u.quaternion.copy(te.spot.align),te.scl=F;let ot=nn(A,rc,oc),xt=xn(nn(A,Xb,fp-.04));if(x.group.visible=A>rc,A<oc){let Ke=ot*ot;f.position.set(wi(-6,-2.3,Ke),wi(12,pr,Ke),wi(-3,0,Ke)),g.rotation.set(0,0,(1-Ke)*8)}else f.position.set(wi(-2.3,0,xt),pr,0),g.rotation.set(0,0,0);A>rc&&L("whoosh",()=>{Q("whoosh"),h.set("surprised"),h.lookAt(-.8,.9)}),A>oc&&L("slam",()=>{Q("slam"),ae=.55,se=-4,u.updateMatrixWorld(!0),x.group.getWorldPosition(de),M.fire(de.clone().addScaledVector(Qt,-.1*F),Qt,3.2*F,Un.copy(_t).lerp(Fn,.3),.6),Rn(de,40,6*F,{s:F}),Rn(de,30,9*F,{s:F,kind:1})}),A>oc+.14&&L("shades",()=>{h.set("cool"),h.lookAt(0,0)});let zt=nn(A,ac,fp);A>ac&&L("hop",()=>{Q("hop"),h.set("excited"),se=5}),d.position.y=wi(0,pr,xn(zt))+Math.sin(Math.PI*zt)*.75,A>fp&&L("on",()=>{Q("land"),se=-6}),A>Ta&&L("ignite",()=>{Q("ignite"),h.set("charging"),ae=.35,K=1.8,u.updateMatrixWorld(!0),x.group.getWorldPosition(de),Rn(de,70,4*F,{s:F*1.2,up:1.4,life:.7}),M.fire(de.clone().addScaledVector(Qt,-.12*F),Qt,2.4*F,_t,.5)}),A>Ta&&A<dn-.04&&(he+=(-.24-he)*(1-Math.exp(-14*ke)),ae=Math.max(ae,.12*nn(A,Ta,dn)))}else if(A<lc){L("ollie",()=>{Q("ollie"),h.set("leap"),se=9,ae=.6,ue=16,M.fire(te.spot.feet.clone(),Qt,3.6*F,Un.copy(_t).lerp(Fn,.4),.7),M.fire(te.spot.feet.clone(),Qt,6*F,mi,1),Rn(te.spot.feet,60,7*F,{s:F*1.2})}),A>dn+.18&&L("launch",()=>{Q("launch"),h.set("surfcool")});let ot=nn(A,dn,lc);te.curve.getPointAt(ot,H),te.curve.getTangentAt(ot,le),te.scl=wi(F,1,xn(nn(A,dn,dn+.5)));let xt=nn(A,dn,dn+.42);H.addScaledVector(Qt,Math.sin(Math.PI*xt)*1.1*te.scl),g.rotation.set(xn(nn(A,dn+.02,dn+.36))*Math.PI*2,0,0),f.position.set(0,pr,0),d.position.y=pr;let zt=xn(nn(A,te.\u03C4Gate-.2,te.\u03C4Gate+.24))*Math.PI*2,Ke=-le.x*.9*(1-xn(nn(ot,.85,1)));ye.copy(Qt).applyAxisAngle(le,zt+Ke),Ue(le,ye,me),u.quaternion.copy(te.spot.align).slerp(me,xn(nn(A,dn,dn+.3))),He=Math.sin(Math.PI*cc(ot*1.15,0,1))*.6+.4,A>te.\u03C4Gate-.2&&L("portal",()=>{Q("portal"),h.set("excited")}),A>te.\u03C4Gate&&L("through",()=>{ue=20,ae=.4,M.fire(yo,te.gateN,uc*1.4,Un.copy(te.B.c).lerp(Fn,.3),.9),M.fire(yo,te.gateN,uc*2.4,te.B.c2,1.3),Rn(H,80,12,{s:1.4,life:.8}),Rn(H,60,16,{kind:1,g:-3})}),A>te.\u03C4Gate+.32&&L("awe",()=>h.set("surf"))}else if(A<mr){L("grind",()=>{Q("grind"),h.set("excited"),se=-4,ae=.25});let ot=nn(A,lc,mr),xt=wi(te.th0,te.th1,ot);Qe(xt,H).addScaledVector(te.nrm,.05),de.copy(Qe(xt+te.dir*.05,dt())).sub(Qe(xt,Oe)).normalize(),Ue(de,te.nrm,me),u.quaternion.slerp(me,1-Math.exp(-16*ke)),te.scl=1,f.position.set(0,pr,0),d.position.y=pr,g.rotation.set(0,0,0),ae=Math.max(ae,.08);for(let zt=0;zt<6;zt++){let Ke=_n(B*71+zt*17);T.emit(Oe.copy(H).addScaledVector(te.nrm,-.15),dt((_n(Ke*3)-.5)*7,_n(Ke*5)*6,(_n(Ke*7)-.5)*7),{life:.35+Ke*.35,s0:.14,s1:.04,kind:1,g:-12,drag:.8})}He=.7}else if(A<Rs){L("jump",()=>{Q("jump"),se=9,h.set("leap"),Rn(H,40,6,{kind:1})}),A>zr[0]&&L("slow",()=>Q("slow")),A>zr[0]+.09&&L("wink",()=>h.set("winking")),A>zr[1]-.04&&L("dive",()=>{h.set("excited"),ue=10});let ot=nn(A,mr,Rs),xt=xn(ot);H.lerpVectors(te.g1,te.top,xt).addScaledVector(Qt,4*ot*(1-ot)*5.5),$e(Qt,te.landCam,We),gt.setFromAxisAngle(Qt,(1-xn(nn(A,mr+.02,zr[1])))*Math.PI*2),me.copy(We).premultiply(gt),u.quaternion.slerp(me,1-Math.exp(-18*S)),g.rotation.set(xn(nn(A,mr+.03,Rs-.06))*Math.PI*4,0,0),te.scl=1,f.position.set(0,pr,0),d.position.y=pr}else L("touch",()=>{Q("land"),se=-9,ae=1.1,ue=-6,K=1.2,h.set("celebrating"),M.fire(te.top.clone().addScaledVector(Qt,.05),Qt,6,Un.copy(te.B.c).lerp(Fn,.4),.7),M.fire(te.top.clone().addScaledVector(Qt,.05),Qt,10,te.B.c2,1),Rn(te.top,60,8,{s:.9,up:1.2,life:.55}),Rn(te.top,110,15,{kind:1,s:1.4})}),H.copy(te.top),$e(Qt,te.landCam,We),u.quaternion.copy(We),g.rotation.set(0,0,0);u.position.copy(H),u.scale.setScalar(te.scl),u.updateMatrixWorld(!0),ze.set(0,sc,0).applyQuaternion(u.quaternion).multiplyScalar(te.scl).add(H),de.subVectors(H,V),A>=dn&&de.lengthSq()>1e-6&&ct.lerp(de.normalize(),1-Math.exp(-10*ke)).normalize(),de.copy(qu).applyQuaternion(u.quaternion),(A>=dn&&A<te.\u03C4Gate-.22||A>te.\u03C4Gate+.3)&&at.lerp(de,1-Math.exp(-6*ke)).normalize();let tt=A<rc?0:A<oc?.8:A<Ta?.3:A<Rs?1:.25;K=Math.max(tt,K-ke*1.5),N=wi(N,A>Ta?1:A>rc?.4:0,1-Math.exp(-8*ke)),x.wheelMat.emissive.copy(_t),x.wheelMat.emissiveIntensity=N*1.6,x.rimMat.color.copy(_t).lerp(Fn,.2*N),m[0].emissive.copy(mi),m[1].emissive.copy(_t),m[2].emissive.copy(_t).lerp(Fn,.75),m.forEach(ot=>ot.color.copy(ot.emissive).multiplyScalar(.4)),Hr(p,B*2.2,1),Je.copy(Ze),x.group.localToWorld(Ze.set(-.62,.02,0)),x.group.localToWorld(Ae.set(.62,.02,0)),nt.subVectors(Ze,Je).divideScalar(Math.max(S,1e-4)),te.t<.05&&nt.set(0,0,0);let Mt=nt.length(),bt=cc(Mt/(8*te.scl),0,1);if(_.forEach((ot,xt)=>{ot.visible=K>.01,ot.position.copy(xt?Ae:Ze),de.copy(nt).normalize().multiplyScalar(-bt).addScaledVector(Qt,.5+(1-bt)),de.lengthSq()<1e-6&&de.copy(Qt),de.normalize(),Re.copy(de),ve.subVectors(ce.position,ot.position),ve.addScaledVector(Re,-ve.dot(Re)),ve.lengthSq()<1e-6&&ve.set(0,0,1),ve.normalize(),fe.crossVectors(Re,ve),ot.quaternion.setFromRotationMatrix(qe.makeBasis(fe,Re,ve));let zt=ot.userData.size*te.scl*.42*K*(A<dn?1:1.2);ot.scale.set(zt,zt*(1+bt*1.6+He*.6),zt)}),K>.05){let ot=Math.round(K*(2+bt*9));for(let xt=0;xt<ot;xt++){let zt=_n(B*37+xt*3.3),Ke=(xt+zt)/ot;de.lerpVectors(Je.lengthSq()?Je:Ze,Ze,Ke).addScaledVector(dt(_n(zt*3)-.5,_n(zt*5)-.5,_n(zt*7)-.5),.35*te.scl),Oe.copy(nt).multiplyScalar(.12).add(dt((_n(zt*11)-.5)*1.6,1+_n(zt*13)*1.5,(_n(zt*17)-.5)*1.6).multiplyScalar(te.scl)),T.emit(de,Oe,{life:.35+zt*.35+bt*.25,s0:.45*te.scl*K,s1:(1.1+bt)*te.scl,g:2*te.scl,drag:2.2})}A>Ta&&T.emit(Ae,dt(_n(B)-.5,1.4,0).multiplyScalar(te.scl),{life:.4,s0:.3*te.scl,s1:.8*te.scl,g:2*te.scl})}if(c.position.copy(Ze).addScaledVector(Qt,.5*te.scl),c.color.copy(_t),c.intensity=K*(xe>.5?3:7)*te.scl*te.scl,R(A,te),ae*=Math.exp(-5*ke),ue*=Math.exp(-4*ke),ae>.002){let ot=B*61,xt=ae*.18*Math.max(te.scl,.6);ht.add(de.set(Math.sin(ot*1.3),Math.sin(ot*1.7+1),Math.sin(ot*1.1+2)).multiplyScalar(xt)),z.add(de.set(Math.sin(ot*1.9+3),Math.sin(ot*1.5+4),0).multiplyScalar(xt*.6))}ce.position.copy(ht),ce.up.copy(Qt),ce.lookAt(z),ce.rotateZ(ne),ce.fov=Math.min(95,ce.fov+ue),ce.updateProjectionMatrix(),ce.updateMatrixWorld(),w.mesh.position.copy(ce.position),I.position.copy(ce.position);let et=xn(nn(A,Rs+.16,Wu));Xe.opacity=et,Xe.color.copy(on),A>=Wu&&L("turn",()=>{Q("flash"),te.cb.turn?.()}),n.style.opacity=String(1-xn(nn(A,Wu+.08,Bg))),A>=Bg&&L("done",()=>{te.over=!0,Xe.opacity=0,w.u.uA.value=0,Gn.forEach(ot=>{ot.visible=!1}),T.clear(),M.clear(),n.style.opacity="",te.cb.done?.()}),W.opacity=k*(1-xe)*.9*(1-et),G.mat.opacity=k*(te.A.day?1:0)*(1-q)*(1-et)*.95,ie.mat.opacity=(te.B.day?1:0)*q*(1-et)*.95;let Ft=A>dn&&A<mr?Math.sin(Math.PI*nn(A,dn,mr)):0;pe.opacity=k*Math.min(1,Ft*1.6)*(1-et)*(xe>.5?.85:.95);let fn=.5+Ft*7;for(let ot=0;ot<X;ot++){let xt=re[ot];cn.position.copy(xt.p),cn.quaternion.copy(xt.q),cn.scale.set(1,1,fn),cn.updateMatrix(),ee.setMatrixAt(ot,cn.matrix)}ee.instanceMatrix.needsUpdate=!0}function st(ke,te){se+=-he*230*ke,se*=Math.exp(-10*ke),he=cc(he+se*ke,-.32,.32),d.scale.set(1-he*.5,1+he,1-he*.5),h.update(te,ce),T.update(te),M.update(te),r.updateMatrixWorld(!0)}let yt=0,Tt=0,je=!1,en=ke=>{let te=cc((ke-yt)/1e3,0,.05);yt=ke,s.ready&&b&&!b.over&&(B+=te,Te(te),st(te,b.sdt)),s.render(r,ce),b&&!b.over?Tt=requestAnimationFrame(en):je=!1},On=new ResizeObserver(()=>{Ge(),je||s.render(r,ce)});Ge(),h.set("happy",!0),h.still();let Gn=[u,E.group,y.group,ee,I,G.group,ie.group,w.mesh,T.mesh,M.group,v.group,..._];Gn.forEach(ke=>{ke.visible=!1}),s.softStart(r,ce),On.observe(n);let li=ke=>({color:ke?.color??"#f7c948",color2:ke?.color2??"#ff9f1c",dark:ke?.dark??"#c9921a",day:!!ke?.day});return{play(ke,{from:te,to:Y,planet:S}={},A={}){let F=ke?.();if(!F){A.swap?.(),A.turn?.(),A.done?.();return}cancelAnimationFrame(Tt);let k=li(te),q=li(Y);b={t:0,\u03C4:0,sdt:0,cb:A,fired:new Set,over:!1,A:Ee(k),B:Ee(q),spot:null,scl:1},Ge(),ce.position.copy(Ce),ce.fov=30,ce.lookAt(0,0,0),ce.updateProjectionMatrix(),ce.updateMatrixWorld();let ge=b.spot=Ye(F);b.scl=ge.s;let xe=S?.();xe&&xe.width>0?(E.group.scale.setScalar(xe.width*(34/180)*_e),E.group.position.copy(ft(xe.left+xe.width/2,xe.top+xe.height/2))):(E.group.scale.setScalar(2.2),E.group.position.copy(ge.feet).add(dt(3.2,.6,0))),b.oldAt=E.group.position.clone(),b.sink=Math.max(0,b.oldAt.y+E.group.scale.x*1-ge.feet.y+.04*ge.s),E.paint(k),y.paint(q);let Pe=w.u;Pe.aC.value.copy(b.A.c),Pe.aC2.value.copy(b.A.c2),Pe.aDk.value.copy(b.A.dk),Pe.aDay.value=k.day?1:0,Pe.bC.value.copy(b.B.c),Pe.bC2.value.copy(b.B.c2),Pe.bDk.value.copy(b.B.dk),Pe.bDay.value=q.day?1:0;for(let j=0;j<P;j++)Un.copy(Fn).lerp(j%2?b.B.c:b.A.c,_n(j*4.4)*.6),D.set([Un.r,Un.g,Un.b],j*3);U.attributes.color.needsUpdate=!0,y.group.updateMatrixWorld(!0);let He=0,tt=-1/0;for(let j=0;j<96;j++){let be=j/96*Math.PI*2,Ie=Qe(be,dt()).z;Ie>tt&&(tt=Ie,He=be)}let Mt=b.nrm=dt(0,0,1).transformDirection(y.rings.matrixWorld);Mt.y<0&&Mt.negate();let bt=Qe(He,dt()),et=bt.clone().sub(Xu).normalize(),Ft=1;{let j=Qe(He+.05,dt()).sub(bt).normalize();dt().crossVectors(j,Mt).dot(et)<0&&(Ft=-1)}b.dir=Ft,b.th0=He-Ft*1.1,b.th1=He+Ft*1;let fn=Qe(b.th0,dt()).addScaledVector(Mt,.05),ot=Qe(b.th0+Ft*.05,dt()).sub(Qe(b.th0,dt())).normalize();b.g1=Qe(b.th1,dt()).addScaledVector(Mt,.05),b.top=Xu.clone().addScaledVector(Qt,pp*.99),b.landCam=dt(4.2,2,9.5),b.a0=Math.atan2(et.x,et.z);let xt=ge.feet;b.curve=new Ln([xt.clone(),xt.clone().add(dt(1.2,1.6,-2.5)),xt.clone().add(dt(5,3,-14)),dt(10,4.5,-38),dt(-7,1.5,-66),yo.clone(),dt(8,6,-126),fn.clone().addScaledVector(ot,-16).addScaledVector(Qt,2.5),fn.clone().addScaledVector(ot,-5),fn],!1,"centripetal");let zt=400,Ke=0,Vn=1/0;for(let j=0;j<=zt;j++){let be=b.curve.getPointAt(j/zt,de).distanceToSquared(yo);be<Vn&&(Vn=be,Ke=j/zt)}b.uGate=Ke,b.\u03C4Gate=dn+Ke*(lc-dn),b.gateN=b.curve.getTangentAt(Ke,dt()).normalize(),b.gateSide=dt().crossVectors(b.gateN,Qt).normalize(),v.group.position.copy(yo),v.group.quaternion.setFromUnitVectors(qu,b.gateN),v.group.scale.setScalar(1),v.ringMat.color.copy(b.B.c).lerp(Fn,.15),v.ring2Mat.color.copy(b.B.c2),v.u.uC.value.copy(b.B.c),v.u.uC2.value.copy(b.B.c2),re.forEach((j,be)=>{j.u=.04+_n(be*4.1)*.96,b.curve.getPointAt(j.u,j.p);let Ie=b.curve.getTangentAt(j.u,dt()),lt=dt().crossVectors(Ie,Qt).normalize(),St=dt().crossVectors(lt,Ie).normalize(),it=_n(be*2.9)*Math.PI*2,Ct=3+_n(be*6.1)**.7*18;j.p.addScaledVector(lt,Math.cos(it)*Ct).addScaledVector(St,Math.sin(it)*Ct),j.q.setFromUnitVectors(qu,Ie);let pn=j.u>b.uGate?b.B:b.A;ee.setColorAt(be,be%3?Un.set(pn.day&&be%2?"#4aa3e3":"#ffffff"):pn.c)}),ee.instanceColor.needsUpdate=!0;let Z=(j,be,Ie)=>j.puffs.forEach((lt,St)=>{let it=wi(be,Ie,_n(St*5.3+be*9));b.curve.getPointAt(it,lt.s.position);let Ct=_n(St*7.7+be)*Math.PI*2,pn=24+_n(St*6.1)*34;lt.s.position.add(dt(Math.cos(Ct)*pn*1.3,Math.sin(Ct)*pn*.5-4,(_n(St*2.3)-.5)*10));let Wt=12+_n(St*8.9)*22;lt.s.scale.set(Wt*(lt.flip?-1:1),Wt*.62,1)});Z(G,.2,b.uGate),Z(ie,b.uGate,1),G.mat.color.copy(Fn).lerp(b.A.c,.12),ie.mat.color.copy(Fn).lerp(b.B.c,.12),on.copy(b.B.c).lerp(Fn,.5),T.clear(),M.clear(),he=0,se=0,ae=0,ue=0,K=0,N=0,g.rotation.set(0,0,0),f.position.set(-6,12,0),d.position.set(0,0,0),H.copy(ge.feet),V.copy(H),Ze.set(0,0,0),ct.set(0,0,-1),at.set(1,0,0),u.position.copy(ge.feet),u.quaternion.copy(ge.align),u.scale.setScalar(ge.s),n.style.opacity="1",n.style.background="",Gn.forEach(j=>{j.visible=!0}),x.group.visible=!1,h.set("happy",!0),h.lookAt(0,0),je=!0,yt=performance.now(),Tt=requestAnimationFrame(en)},skip(){let ke=b;!ke||ke.over||ke.\u03C4>=Rs-.02||(L("swap",()=>ke.cb.swap?.()),["whoosh","slam","shades","hop","on","ignite","ollie","launch","portal","through","awe","grind","jump","slow","wink","dive"].forEach(te=>ke.fired.add(te)),T.clear(),M.clear(),ke.t=Math.max(ke.t,.3),ke.\u03C4=Rs-.02,ke.scl=1,K=1,N=1,$e(Qt,ke.landCam,We),u.quaternion.copy(We),H.copy(ke.top),V.copy(H))},get busy(){return!!b&&!b.over},destroy(){cancelAnimationFrame(Tt),On.disconnect(),b=null,r.traverse(ke=>{ke.geometry?.dispose();for(let te of[ke.material].flat())te?.map?.dispose(),te?.dispose?.()}),s.dispose()}}}var Mp=(n,e,t)=>Math.max(e,Math.min(t,n)),Gg=n=>n*n*(3-2*n),Gr=(n,e,t)=>n+(e-n)*t,Jb=(n,e,t)=>Mp((n-e)/(t-e),0,1),wa=(n=0,e=0,t=0)=>new O(n,e,t),wn=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Zu=(n,e)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function kr(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return Gr(Gr(Zu(t,i),Zu(t+1,i),o),Gr(Zu(t,i+1),Zu(t+1,i+1),o),a)}var xp=(n,e)=>kr(n,e)*.55+kr(n*2.1+5.2,e*2.1+3.1)*.3+kr(n*4.3+1.7,e*4.3+7.3)*.15,_p=-230,$u=9,Ra=2;function ks(n,e=wa()){let t=1-Gg(Jb(-n,140,212));return e.set(2.5*Math.sin(n*.025)*t,Ra+.9*Math.sin(n*.017+1.2)*t,n)}var ys=(n,e)=>new Rt({color:n,roughness:.35,clearcoat:.4,specularIntensity:.5,...e}),Kb=wa(0,0,1),es=new Zt,xo=wa(),gr=new Se("#ffffff");function zs(n,e,t,i,s,r,o=r,a=r,l=null){es.position.set(t,i,s),l?es.quaternion.copy(l):es.quaternion.identity(),es.scale.set(r,o,a),es.updateMatrix(),n.setMatrixAt(e,es.matrix)}var gs=(n,e,t)=>{let i=new Xn(n,e,t);i.frustumCulled=!1;for(let s=0;s<t;s++)i.setColorAt(s,gr);return i},Ju=(n,e)=>{let t=new Nt;t.setAttribute("position",new hn(new Float32Array(n*3),3)),e.vertexColors&&t.setAttribute("color",new hn(new Float32Array(n*3),3));let i=new Hi({map:ec(),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,...e}),s=new Ki(t,i);return s.frustumCulled=!1,{pts:s,mat:i,pos:t.attributes.position,col:t.attributes.color}};function Vg(n,e){let t=hr(n,()=>({pos:wa(),size:10}));return t.puffs.forEach((i,s)=>{let r=Gr(-4,-236,wn(s*3.1+e)),o=ks(r),a=s%6===0;i.s.position.set(o.x+(wn(s*5.7+e)-.5)*(a?130:110),a?o.y+11+wn(s*2.3)*16:o.y-13-wn(s*4.9+e)*5,r);let l=(a?12:22)+wn(s*8.3+e)*18;i.s.scale.set(l*(i.flip?-1:1),l*.62,1)}),{group:t.group,mat:t.mat,paint(i){t.mat.color.copy(gr).lerp(i.c,.08)}}}function jb(){let e=new Le,t=new $t(1,1,1,48),i=new $t(1.012,1.012,1,48,1,!0),s=new Bi([[1,0],[.995,.05],[.93,.115],[.78,.14],[0,.14]].map(([v,P])=>new De(v,P)),48),r=new $t(.34,.38,.3,32),o=ys("#ffffff",{roughness:.3,clearcoat:.9}),a=ys("#ffffff",{roughness:.26,clearcoat:1}),l=ys("#ffffff",{roughness:.3}),c=ys("#e2e6ee",{metalness:.9,roughness:.2,clearcoat:0}),h=document.createElement("canvas");h.width=h.height=128;{let v=h.getContext("2d");v.fillStyle="#fff",v.beginPath(),v.roundRect(52,18,24,92,8),v.roundRect(18,52,92,24,8),v.fill()}let u=new an(h);u.colorSpace=jt;let d=new Bt({map:u,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.92}),f=gs(t,o,16),g=gs(t,a,16),x=gs(i,l,16),p=gs(s,c,16),m=gs(r,c,16),_=gs(new yn(1,1),d,16),T=Ju(16,{size:9,blending:Gi}),M=Vg(56,1.3);e.add(f,g,x,p,m,_,T.pts,M.group);let w=[],E=new kt;for(let v=0;v<16;v++){let P=v%2?1:-1,C=-24-v*12-wn(v*1.7)*3,D=ks(C),U=1.9+wn(v*2.3)*1.7,W=18+wn(v*3.1)*26,I=8+U+wn(v*4.7)*14+(v%3===2?16:0)+(C>-50?7:0),G=D.x+P*I,ie=D.y-3+wn(v*5.3)*13,X=ie-W;zs(f,v,G,X+W*.34,C,U,W*.68,U),zs(g,v,G,X+W*.84,C,U,W*.32,U),zs(x,v,G,X+W*.68,C,U,.55,U),zs(p,v,G,ie,C,U),zs(m,v,G,ie+.29*U,C,U);let pe=wa(D.x-G,0,16).normalize();E.setFromUnitVectors(Kb,pe),zs(_,v,G+pe.x*U*1.03,X+W*.84,C+pe.z*U*1.03,U*.95,U*.95,1,E),T.pos.setXYZ(v,G,ie+.5*U,C),w.push({x:G,y:ie+.45*U,z:C,R:U})}T.pos.needsUpdate=!0;let y=new Se;return{group:e,layout(v){for(let P=0;P<16;P++)f.setColorAt(P,y.copy(v.dk).lerp(new Se("#1c1922"),.72)),g.setColorAt(P,y.copy(P%3===1?v.c2:v.c)),x.setColorAt(P,P%3===1?gr:y.copy(v.c2).lerp(gr,.2));f.instanceColor.needsUpdate=g.instanceColor.needsUpdate=x.instanceColor.needsUpdate=!0,T.mat.color.copy(v.c).lerp(gr,.55),M.paint(v)},fade(v){M.mat.opacity=v*.96,T.mat.opacity=v*.85,d.opacity=.92*Math.min(1,v*1.5)},update(v){T.mat.size=9+Math.sin(v*2.5)*1.2}}}function Qb(){let t=new Le,i=new kn(1,.03,10,120,Math.PI),s=new kn(1,.046,14,120,Math.PI*.74);s.rotateZ(Math.PI*.13);let r=new $t(.075,.075,.24,20),o=ys("#e3894c",{metalness:.85,roughness:.26,clearcoat:0}),a=ys("#ffffff",{roughness:.32,clearcoat:.8}),l=ys("#e2e6ee",{metalness:.9,roughness:.2,clearcoat:0}),c=gs(i,o,7),h=gs(s,a,7),u=gs(r,l,14),d=gs(new ln(1,16,12),new Bt({color:"#ffffff",toneMapped:!1}),14),f=Ju(14,{size:5,blending:Gi}),g=Vg(56,4.1);t.add(c,h,u,d,f.pts,g.group);let x=[];for(let m=0;m<7;m++){let _=-30-m*26-wn(m*2.2)*4,T=ks(_),M=10+wn(m*3.3)*4;es.position.set(T.x,T.y-M*.36,_),es.rotation.set(0,(wn(m*4.4)-.5)*.25,(wn(m*5.5)-.5)*.35),es.scale.setScalar(M),es.updateMatrix(),c.setMatrixAt(m,es.matrix),h.setMatrixAt(m,es.matrix);let w=es.matrix.clone();x.push(w),[-1,1].forEach((E,y)=>{let v=new Pt().makeTranslation(E,-.1,0);u.setMatrixAt(m*2+y,w.clone().multiply(v))})}let p=new Se;return{group:t,layout(m){for(let _=0;_<7;_++)h.setColorAt(_,_%3===0?p.copy(m.c2):_%3===1?p.copy(m.c):p.set("#2f7de1"));h.instanceColor.needsUpdate=!0;for(let _=0;_<14;_++)d.setColorAt(_,p.copy(gr).lerp(m.c,.25));d.instanceColor.needsUpdate=!0,f.mat.color.copy(m.c).lerp(gr,.35),g.paint(m)},fade(m){g.mat.opacity=m*.96,f.mat.opacity=m*.9},update(m){let _=0;for(let T=0;T<7;T++)for(let M=0;M<2;M++){let w=(m*.35+M/2+T*.37)%1*Math.PI;xo.set(Math.cos(w),Math.sin(w),0).applyMatrix4(x[T]),zs(d,_,xo.x,xo.y,xo.z,.42),f.pos.setXYZ(_,xo.x,xo.y,xo.z),_++}d.instanceMatrix.needsUpdate=!0,f.pos.needsUpdate=!0}}}var eS=`
#include <common>
#include <fog_pars_vertex>
varying vec3 vN, vV, vCol; varying float vY;
void main() {
  vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * mat3(instanceMatrix) * normal); vV = -mvPosition.xyz; vCol = instanceColor; vY = position.y;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,tS=`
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
}`;function nS(){let e=Ra-10,t=new Le,i=[[0,0],[1.18,0],[1.18,.2],[1,.22],[1,2.2]];for(let x=1;x<=12;x++){let p=x/12*Math.PI/2;i.push([Math.cos(p),2.2+Math.sin(p)])}let s=new Bi(i.map(([x,p])=>new De(Math.max(0,x),p)),40),r=new _i({uniforms:lu.clone(rt.fog),vertexShader:eS,fragmentShader:tS,fog:!0}),o=gs(s,r,32),a=gs(new $t(.09,.09,1,10),ys("#dfe3ea",{metalness:.9,roughness:.25,clearcoat:0}),64),l=Ju(32,{size:15,vertexColors:!0,blending:Cn}),c=document.createElement("canvas");c.width=c.height=64;{let x=c.getContext("2d");x.fillStyle="#000",x.fillRect(0,0,64,64),x.fillStyle="#fff",x.fillRect(0,0,64,2),x.fillRect(0,0,2,64)}let h=new an(c);h.wrapS=h.wrapT=Sr,h.repeat.set(40,38),h.anisotropy=4;let u=new Gt({color:"#0b0812",roughness:.35,metalness:.4,emissive:"#ffffff",emissiveMap:h,emissiveIntensity:.7}),d=new Me(new yn(320,300),u);d.rotation.x=-Math.PI/2,d.position.set(0,e,-120),t.add(d,o,a,l.pts);let f=[];for(let x=0;x<32;x++){let p=x%2?1:-1,m=(x>>1)%2,_=-16-(x>>1)*12.5-wn(x*1.9)*3,T=ks(_),M=1.7+m*.85+wn(x*2.7)*.6,w=T.x+p*(8+m*9+wn(x*3.9)*3),E=e+(2.5+wn(x*6.1))*M;f.push({x:w,z:_,sc:M,base:E,on:0,tone:new Se}),zs(a,x*2,w-.42*M,(e+E)/2,_,M,E-e,M),zs(a,x*2+1,w+.42*M,(e+E)/2-.25*M,_,M,E-e+.5*M,M)}let g=new Se;return{group:t,layout(x){let p=[x.c,x.c2,g.copy(x.c).lerp(gr,.45).clone()];f.forEach((m,_)=>{let T=p[Math.floor(wn(_*9.1+.3)*3)];m.tone.copy(T).multiplyScalar(1/Math.max(T.r,T.g,T.b,.001)),m.on=0}),u.emissive.copy(x.c).multiplyScalar(.9)},fade(x){l.mat.opacity=x},update(x,p,m,_,T){f.forEach((M,w)=>{let E=p.z-M.z,y=T?Mp(1-(E-8)/34,0,1):0;M.on+=(y-M.on)*(1-Math.exp(-(y>M.on?14:4)*m));let v=1+.14*Math.sin(Math.PI*Mp(M.on*1.4,0,1));zs(o,w,M.x,M.base,M.z,M.sc*v,M.sc*v,M.sc*v),o.setColorAt(w,g.copy(M.tone).multiplyScalar(Gr(.3,1,Gg(M.on)))),l.pos.setXYZ(w,M.x,M.base+2.5*M.sc,M.z),l.col.setXYZ(w,M.tone.r*M.on*.85,M.tone.g*M.on*.85,M.tone.b*M.on*.85)}),o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0,l.pos.needsUpdate=l.col.needsUpdate=!0,l.mat.size=15}}}var kg=["#6b3f22","#2a2230","#b8402f","#d9772e","#d9b44a","#6a4bb0","#9a8fa8","#e9dcc4"].map(n=>new Se(n)),iS=[["#6b3f22","#2a2230","#d9772e"],["#d9b44a","#6a4bb0","#6b3f22"],["#b8402f","#b8402f","#6b3f22"],["#6b3f22","#2a2230","#b8402f"]];function sS(){let n=new Le,e=Ra-18,t=150,i=44,s=8,r=-222,o=46,a=new Gt({vertexColors:!0,flatShading:!0,roughness:.92,side:sn}),l=[-1,1].map(T=>{let M=new Float32Array((t+1)*(i+1)*3),w=new Float32Array(M.length),E=new Uint8Array((t+1)*(i+1)),y=new Float32Array(E.length);for(let D=0,U=0;D<=t;D++)for(let W=0;W<=i;W++,U++){let I=Gr(s,r,D/t),G=W/i*o,ie=e+G,X=ks(I),pe=8.6+G*.21+(xp(I*.09+T*9,ie*.13)-.5)*5.5+(kr(I*.55,ie*.7)-.5)*.9+(Math.sin(ie*.95+xp(I*.03,1)*4)>.75?-.7:0);M.set([X.x+T*pe,ie+(kr(I*.3,ie*.4)-.5)*.6,I+(kr(ie*.3,I*.2)-.5)*.8],U*3);let ee=Math.floor((ie+(xp(I*.02+T,ie*.05)-.5)*5)/2.3);E[U]=Math.floor(wn(ee*1.37+.5)*kg.length),y[U]=Gr(.45,1,Math.pow(G/o,.7))*(.85+.15*kr(I*.4,ie*.4))}let v=[];for(let D=0;D<t;D++)for(let U=0;U<i;U++){let W=D*(i+1)+U,I=W+i+1;v.push(W,I,W+1,I,I+1,W+1)}let P=new Nt;P.setAttribute("position",new hn(M,3)),P.setAttribute("color",new hn(w,3)),P.setIndex(v);let C=new Me(P,a);return C.frustumCulled=!1,n.add(C),{geo:P,col:w,band:E,shade:y}}),c=new Me(new yn(44,240,22,60),new Gt({color:"#2a1d2e",roughness:1,flatShading:!0}));{let T=c.geometry.attributes.position;for(let M=0;M<T.count;M++)T.setZ(M,(kr(T.getX(M)*.4,T.getY(M)*.4)-.5)*1.6)}c.rotation.x=-Math.PI/2,c.position.set(0,e+.4,-107),n.add(c);let h=ys("#e4c99b",{roughness:.5,clearcoat:.6}),u=ys("#dfe3ea",{metalness:.9,roughness:.25,clearcoat:0}),d=ys("#e8c15a",{metalness:.8,roughness:.3,clearcoat:0}),f=new jn(1.7,8.4,8,28).rotateZ(Math.PI/2),g=new $t(1.78,1.78,.62,32).rotateZ(Math.PI/2),x=new $t(.24,.24,9.5,14).rotateZ(Math.PI/2);[-80,-160].forEach((T,M)=>{let w=new Le,E=ks(T);w.add(new Me(f,h)),iS[M].forEach((v,P)=>{let C=new Me(g,ys(v,{roughness:.45}));C.position.x=-2.9+P*1.45,w.add(C)});let y=new Me(g,d);y.position.x=2.9,w.add(y),[-1,1].forEach(v=>{let P=new Me(x,u);P.position.x=v*10.4,w.add(P)}),w.position.set(E.x,E.y+5.6+wn(M*3.3)*2.4,T),w.rotation.set(0,(wn(M*4.4)-.5)*.35,(wn(M*5.5)-.5)*.16),n.add(w)});let p=Ju(90,{size:.9,blending:Cn}),m=Array.from({length:90},(T,M)=>{let w=Gr(4,-215,wn(M*1.3)),E=ks(w);return wa(E.x+(wn(M*2.7)-.5)*20,E.y+(wn(M*3.9)-.5)*18,w)});n.add(p.pts);let _=new Se;return{group:n,layout(T){for(let M of l){for(let w=0;w<M.band.length;w++)_.copy(kg[M.band[w]]).lerp(T.c,.2).multiplyScalar(M.shade[w]),M.col.set([_.r,_.g,_.b],w*3);M.geo.attributes.color.needsUpdate=!0}c.material.color.copy(T.dk).lerp(new Se("#2a1d2e"),.75),p.mat.color.copy(T.c2).lerp(gr,.4)},fade(T){p.mat.opacity=T*.8},update(T){m.forEach((M,w)=>p.pos.setXYZ(w,M.x+Math.sin(T*.4+w)*.5,M.y+Math.sin(T*.5+w*1.7)*.4,M.z)),p.pos.needsUpdate=!0}}}function Wg(){return{battery:jb(),wire:Qb(),led:nS(),resistor:sS()}}var Ep=(n,e,t)=>Math.max(e,Math.min(t,n)),Fi=n=>n*n*(3-2*n),Mo=(n,e,t)=>n+(e-n)*t,Ri=(n,e,t)=>Ep((n-e)/(t-e),0,1),Nn=(n=0,e=0,t=0)=>new O(n,e,t),Vr=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Xg=10,dc=1.15,fc=.27,_o=Nn(0,1,0),Aa=[.3,1.25],qg=1.3,Yg=1.62,Zg=[1.6,2.4],ts=2.2,Ku=4.5,Gs=5.35,$g=5.3,vp=6,Jg=Nn(0,Ra,_p),ju=Nn(0,Ra+$u*.1,_p+$u*.97),pc=.35,rS=n=>{let e=Ri(n,ts,Gs);return(e<pc?e*e/(2*pc):pc/2+(e-pc))/(1-pc/2)};function oS(n,{onEvent:e,character:t}={}){let i=ni.orange,s=Ii(n);s.setPixelRatio(Math.min(devicePixelRatio,1.5));let r=new Bn;r.environment=s.env,r.environmentIntensity=.55;let o=new Ka("#000000",1,2);r.fog=o;let a=new vn("#ffffff",2.1),l=new vn(i.rim,1.1),c=new Zn("#ffffff","#ffd2a8",.85);a.position.set(-1.6,7,4.4),l.position.set(3,4,-4),r.add(c,a,l);let h=new os("#ffffff",0,0,1.3);r.add(h);let u=hs(t);u.theme("orange",!0);let d=new Le,f=new Le,g=new Le;d.add(f),f.add(u.object),d.add(g),r.add(d);let x=yp();x.group.rotation.y=Math.PI/2,g.add(x.group);let p=gp(500);r.add(p.mesh);let m=mp();r.add(m.mesh);let _=Yu($u);_.group.position.copy(Jg),r.add(_.group);let T=Wg();Object.values(T).forEach(H=>{H.group.visible=!1,r.add(H.group)});let M=1200,w=new Float32Array(M*3),E=new Float32Array(M*3);for(let H=0;H<M;H++){let V=Vr(H*1.1)*2-1,le=Vr(H*2.2)*Math.PI*2,ye=Math.sqrt(1-V*V);w.set([Math.cos(le)*ye*800,V*800,Math.sin(le)*ye*800],H*3)}let y=new Nt;y.setAttribute("position",new hn(w,3)),y.setAttribute("color",new hn(E,3));let v=new Hi({size:2.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1}),P=new Ki(y,v);P.frustumCulled=!1,P.renderOrder=-9,r.add(P);let C=new tn(30,1,.1,2600),D=Xg/2/Math.tan(15*Math.PI/180),U=new Bt({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),W=new Me(new yn(4,4),U);W.position.z=-.3,W.renderOrder=999,C.add(W),r.add(C);let I=Nn(0,0,D);[d,_.group,P,C].forEach(H=>H.traverse(V=>[V.material].flat().forEach(le=>{le&&(le.fog=!1)})));let G=1,ie=1,X=.01;function pe(){G=n.clientWidth,ie=n.clientHeight,!(!G||!ie)&&(s.setSize(G,ie,!1),C.aspect=G/ie,X=Xg/ie,Ne||(C.position.copy(I),C.fov=30,C.lookAt(0,0,0)),C.updateProjectionMatrix(),C.updateMatrixWorld())}let ee=(H,V)=>Nn((H-G/2)*X,(ie/2-V)*X,0),re=new tn(22,1,.1,60);ar(re);function ce(H){let V=nt=>{let me=Nn(0,nt,0).project(re);return[H.left+(me.x+1)/2*H.width,H.top+(1-me.y)/2*H.height]},[le,ye]=V(0),[,de]=V(dc*2),Oe=(ye-de)/(dc*2)*X,Ze=ee(le,ye),Ae=Nn(0,dc,0).sub(re.position).normalize(),Je=Ze.clone().addScaledVector(_o,dc*Oe).sub(I).normalize();return{feet:Ze,s:Oe,align:new kt().setFromUnitVectors(Ae,Je)}}let Ve=Nn(),Xe=Nn(),oe=Nn(),Ce=new Pt;function we(H,V,le){return Xe.copy(V).normalize(),oe.copy(H).addScaledVector(Xe,-H.dot(Xe)),oe.lengthSq()<1e-6&&oe.set(0,0,-1),oe.normalize(),Ve.crossVectors(Xe,oe).normalize(),le.setFromRotationMatrix(Ce.makeBasis(Ve,Xe,oe))}let Ne=null,_e=0,Ge=0,ft=0,Be=0,Ye=H=>e?.(H),Qe=(H,V)=>{Ne.fired.has(H)||(Ne.fired.add(H),V?.())},fe=Nn(),Re=Nn(),ve=Nn(),qe=Nn(),Ue=Nn(),$e=Nn(),ze=Nn(),ct=Nn(),at=Nn(0,0,-1),ht=Nn(),z=Nn(),Ht=Nn(),mt=Nn(),ut=new kt,Fe=new kt,$=new Se,J=new Se,ne=new Se,R=new Se("#ffffff");function b(H){let V=Ne;V.t+=H,V.\u03C4+=H;let le=V.\u03C4,ye=V.spot.s,de=V.A.day;V.t>.04&&Qe("swap",()=>V.cb.swap?.());let Oe=Fi(Ri(V.t,0,.4)),Ze=Fi(Ri(le,$g,$g+.4));m.u.uA.value=Oe,m.u.uT.value=_e,p.mat.blending=de?Gi:Cn;let Ae=Fi(Ri(V.t,.3,1.8));if(o.far=Mo(2,330,Ae),o.near=o.far*.3,V.w&&(V.w.group.visible=V.t>.28,V.w.fade(Ae*(1-Ze)),V.w.update(_e,fe,H,p,le>ts)),_.fade(Oe,de),_.ball.rotation.y+=H*.12,_.flare(.6*Fi(Ri(le,Gs-.5,Gs))),Re.copy(fe),le<ts){fe.copy(V.spot.feet),V.scl=ye;let We=Fi(Ri(le,Aa[0],Aa[1]));x.group.visible=le>Aa[0],g.position.set(Mo(-5,.05,We),fc+.5*(1-We)+Math.sin(_e*3.2)*.04,Mo(.8,0,We)),g.rotation.y=(1-We)*.6,le>Aa[0]&&Qe("whoosh",()=>{Ye("whoosh"),u.lookAt(-.7,.4)}),le>Aa[1]-.15&&Qe("look",()=>{u.set("excited"),u.lookAt(0,0)});let gt=Ri(le,qg,Yg);le>qg&&Qe("hop",()=>{Ye("hop"),ft=4}),f.position.y=Mo(0,fc,Fi(gt))+Math.sin(Math.PI*gt)*.55,le>Yg&&Qe("on",()=>{Ye("land"),ft=-4,u.set("happy")});let cn=Fi(Ri(le,Zg[0],Zg[1]));d.quaternion.copy(V.spot.align).slerp(Fe,cn)}else if(le<Gs){Qe("launch",()=>{Ye("launch"),u.set("surf")});let We=rS(le);V.curve.getPointAt(We,fe),V.curve.getTangentAt(We,ve),V.scl=Mo(ye,1,Fi(Ri(le,ts,ts+1.2))),g.position.set(0,fc+Math.sin(_e*3.2)*.03,0),g.rotation.y=0,f.position.y=fc,qe.copy(_o).applyAxisAngle(ve,-ve.x*.6),we(ve,qe,ut),d.quaternion.copy(Fe).slerp(ut,Fi(Ri(le,ts,ts+.6)))}else Qe("arrive",()=>{Ye("twinkle"),d.visible=!1;for(let We=0;We<30;We++){let gt=Vr(We*7.7),cn=gt*Math.PI*2;p.emit(ju,$e.set(Math.cos(cn)*3,Math.sin(cn)*3,1),{life:.6+gt*.4,s0:.5,s1:1.6,g:0,drag:1.5})}}),fe.copy(ju);if(d.position.copy(fe),d.scale.setScalar(V.scl),d.updateMatrixWorld(!0),ct.set(0,dc,0).applyQuaternion(d.quaternion).multiplyScalar(V.scl).add(fe),Ue.subVectors(fe,Re),le>=ts&&le<Gs&&Ue.lengthSq()>1e-6&&at.lerp(Ue.normalize(),1-Math.exp(-4*H)).normalize(),Be=Mo(Be,le>Aa[0]&&le<Gs?1:0,1-Math.exp(-5*H)),x.wheelMat.emissive.copy(V.A.c),x.wheelMat.emissiveIntensity=Be*1.4,x.rimMat.color.copy(V.A.c).lerp(R,.25),x.group.localToWorld(ze.set(-.6,0,0)),le>ts+.2&&le<Gs)for(let We=0;We<2;We++){let gt=Vr(_e*37+We*3.3);p.emit(ze,$e.set((Vr(gt*3)-.5)*.6,(Vr(gt*5)-.2)*.6,(Vr(gt*7)-.5)*.6).multiplyScalar(V.scl),{life:.7+gt*.4,s0:.22*V.scl,s1:.7*V.scl,g:.3,drag:2})}h.position.copy(ze).addScaledVector(_o,.4*V.scl),h.color.copy(V.A.c),h.intensity=Be*(de?1.5:4)*V.scl*V.scl,Ht.copy(I).lerp(ct,.08*Fi(Ri(le,.2,ts))),mt.set(0,0,0).lerp(ct,.6*Fi(Ri(le,.4,ts)));let Je=V.scl;ht.copy(ct).addScaledVector(at,-7*Je).addScaledVector(_o,2.5*Je),z.copy(ct).addScaledVector(at,14).addScaledVector(_o,1.4*Je);let nt=Fi(Ri(le,ts-.1,ts+1.3));if(ht.lerpVectors(Ht,ht,nt),z.lerpVectors(mt,z,nt),le>=Ku){Qe("hold",()=>{V.hold=ht.clone(),V.holdLook=z.clone()});let We=Fi(Ri(le,Ku,Ku+.5));ht.lerp(V.hold,We),z.lerpVectors(V.holdLook,Ue.copy(Jg).lerp(ju,.5),Fi(Ri(le,Ku,Gs)))}C.position.copy(ht),C.up.copy(_o),C.lookAt(z),C.fov=Mo(30,46,nt),C.updateProjectionMatrix(),C.updateMatrixWorld(),m.mesh.position.copy(C.position),P.position.copy(C.position);let me=Fi(Ri(le,vp-.3,vp-.05));U.opacity=Ze,U.color.copy($).lerp(J,me),le>=vp&&Qe("done",()=>{n.style.background=V.end,V.over=!0,V.cb.done?.()}),v.opacity=Oe*(de?0:.9)*(1-Ze)}function B(H){ft+=-Ge*230*H,ft*=Math.exp(-10*H),Ge=Ep(Ge+ft*H,-.3,.3),f.scale.set(1-Ge*.5,1+Ge,1-Ge*.5),u.update(H,C),p.update(H),r.updateMatrixWorld(!0)}let he=0,se=0,ae=!1,ue=H=>{let V=Ep((H-he)/1e3,0,.05);he=H,s.ready&&Ne&&!Ne.over&&(_e+=V,b(V),B(V)),s.render(r,C),Ne&&!Ne.over?se=requestAnimationFrame(ue):ae=!1},K=new ResizeObserver(()=>{pe(),ae||s.render(r,C)});pe(),u.set("happy",!0),u.still();let N=[d,_.group,P,m.mesh,p.mesh];N.forEach(H=>{H.visible=!1}),s.softStart(r,C),K.observe(n);let Q=H=>({c:new Se(H.color),c2:new Se(H.color2),dk:new Se(H.dark),day:!!H.day});return{play(H,{color:V="#f7c948",color2:le="#ff9f1c",dark:ye="#c9921a",end:de="#0f0d1c",day:Oe=!1,world:Ze}={},Ae={}){let Je=H?.();if(!Je){Ae.swap?.(),Ae.done?.();return}cancelAnimationFrame(se);let nt=Q({color:V,color2:le,dark:ye,day:Oe});Ne={t:0,\u03C4:0,cb:Ae,fired:new Set,over:!1,A:nt,end:de,spot:null,scl:1,w:T[Ze]??null,hold:null,holdLook:null},pe(),C.position.copy(I),C.fov=30,C.lookAt(0,0,0),C.updateProjectionMatrix(),C.updateMatrixWorld();let me=Ne.spot=ce(Je);Ne.scl=me.s,Fe.copy(me.align).multiply(new kt().setFromAxisAngle(_o,Math.PI)),_.paint({color:V,color2:le,dark:ye}),p.fireA.copy(nt.c).lerp(R,.3),p.fireB.copy(nt.c2);let We=m.u;for(let on of["a","b"])We[on+"C"].value.copy(nt.c),We[on+"C2"].value.copy(nt.c2),We[on+"Dk"].value.copy(nt.dk),We[on+"Day"].value=Oe?1:0;We.uMix.value=0;for(let on=0;on<M;on++)ne.copy(R).lerp(on%2?nt.c2:nt.c,Vr(on*4.4)*.6),E.set([ne.r,ne.g,ne.b],on*3);y.attributes.color.needsUpdate=!0,Oe?o.color.setRGB(.95,.97,1).lerp(nt.c,.3):o.color.setRGB(.006,.005,.02).add(ne.copy(nt.dk).multiplyScalar(.05)).add(ne.copy(nt.c).multiplyScalar(.05));let gt=me.feet,cn=[gt.clone(),gt.clone().add(Nn(0,.5,-4)),gt.clone().lerp(ks(-14),.6).setZ(-14)];for(let on of[-34,-64,-96,-128,-160,-190,-210])cn.push(ks(on));cn.push(ju.clone()),Ne.curve=new Ln(cn,!1,"centripetal"),Object.values(T).forEach(on=>{on.group.visible=!1}),Ne.w?.layout(nt),Ne.w?.fade(0),$.copy(nt.c).lerp(R,.55),J.set(de),p.clear(),Ge=0,ft=0,Be=0,g.position.set(-5,fc+.5,.8),f.position.set(0,0,0),fe.copy(me.feet),Re.copy(fe),at.set(0,0,-1),d.position.copy(me.feet),d.quaternion.copy(me.align),d.scale.setScalar(me.s),n.style.opacity="1",n.style.background="",N.forEach(on=>{on.visible=!0}),x.group.visible=!1,u.set("happy",!0),u.lookAt(0,0),ae=!0,he=performance.now(),se=requestAnimationFrame(ue)},skip(){let H=Ne;!H||H.over||H.\u03C4>=Gs||(Qe("swap",()=>H.cb.swap?.()),["whoosh","look","hop","on","launch"].forEach(V=>H.fired.add(V)),H.hold||(H.hold=C.position.clone(),H.holdLook=z.clone(),H.fired.add("hold")),H.t=Math.max(H.t,1.8),H.\u03C4=Gs)},clear(){Ne&&(Ne.over=!0,cancelAnimationFrame(se),ae=!1,U.opacity=0,m.u.uA.value=0,N.forEach(H=>{H.visible=!1}),Object.values(T).forEach(H=>{H.group.visible=!1}),p.clear(),n.style.background="",n.style.opacity="",s.render(r,C))},get busy(){return!!Ne&&!Ne.over},destroy(){cancelAnimationFrame(se),K.disconnect(),Ne=null,r.traverse(H=>{H.geometry?.dispose();for(let V of[H.material].flat())V?.map?.dispose(),V?.dispose?.()}),s.dispose()}}}export{Mb as bench,Wb as depart,WE as guide,Ab as party,_b as portraits,oS as ride,$b as skate,Ub as warp};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
