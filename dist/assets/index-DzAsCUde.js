(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Qc="188",Gd=0,zu=1,Vd=2,Ma=1,Wd=2,xa=3,Ss=0,ii=1,Dn=2,Lr=0,ya=1,ko=2,ku=3,Hu=4,Xd=5,Rr=100,qd=101,Yd=102,Zd=103,$d=104,Kd=200,Jd=201,Qd=202,jd=203,ph=204,mh=205,e0=206,t0=207,n0=208,i0=209,s0=210,r0=211,a0=212,o0=213,l0=214,ic=0,sc=1,rc=2,Ra=3,ac=4,oc=5,lc=6,cc=7,gh=0,c0=1,u0=2,vs=0,xh=1,vh=2,_h=3,jc=4,Sh=5,Mh=6,yh=7,wh=300,Hs=301,er=302,Io=303,Do=304,Ms=1e3,xs=1001,uc=1002,An=1003,gl=1004,Gu=1005,hi=1006,f0=1007,tr=1008,_i=1009,bh=1010,Eh=1011,Ca=1012,eu=1013,ts=1014,Ei=1015,Gi=1016,tu=1017,nu=1018,Dr=1020,Th=35902,Ah=35899,Rh=1021,Ch=1022,ji=1023,ys=1026,ms=1027,sl=1028,iu=1029,nr=1030,su=1031,ru=1033,No=33776,Uo=33777,Fo=33778,Oo=33779,fc=35840,hc=35841,dc=35842,pc=35843,mc=36196,gc=37492,xc=37496,vc=37488,_c=37489,Ho=37490,Sc=37491,Mc=37808,yc=37809,wc=37810,bc=37811,Ec=37812,Tc=37813,Ac=37814,Rc=37815,Cc=37816,Pc=37817,Lc=37818,Ic=37819,Dc=37820,Nc=37821,Uc=36492,Fc=36494,Oc=36495,Bc=36283,zc=36284,Go=36285,kc=36286,h0=3200,Hc=0,d0=1,Ds="",li="srgb",Vo="srgb-linear",Wo="linear",nn="srgb",xl=7680,p0=519,m0=512,g0=513,x0=514,Ph=515,v0=516,_0=517,Lh=518,Ih=519,Dh=35044,S0=35048,Vu="300 es",zi=2e3,Pa=2001;function M0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function y0(){const i=Xo("canvas");return i.style.display="block",i}const Wu={};function qo(...i){const e="THREE."+i.shift();console.log(e,...i)}function Nh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Rt(...i){i=Nh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Kt(...i){i=Nh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ti(...i){const e=i.join(" ");e in Wu||(Wu[e]=!0,Rt(...i))}function w0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const b0={[ic]:ic,[rc]:lc,[ac]:ac,[Ra]:oc,[sc]:sc,[lc]:rc,[cc]:cc,[oc]:Ra};class sr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xu=1234567;const wa=Math.PI/180,La=180/Math.PI;function bs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]+"-"+jn[e&255]+jn[e>>8&255]+"-"+jn[e>>16&15|64]+jn[e>>24&255]+"-"+jn[t&63|128]+jn[t>>8&255]+"-"+jn[t>>16&255]+jn[t>>24&255]+jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]).toLowerCase()}function kt(i,e,t){return Math.max(e,Math.min(t,i))}function au(i,e){return(i%e+e)%e}function E0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function T0(i,e,t){return i!==e?(t-i)/(e-i):0}function ba(i,e,t){return(1-t)*i+t*e}function A0(i,e,t,n){return ba(i,e,1-Math.exp(-t*n))}function R0(i,e=1){return e-Math.abs(au(i,e*2)-e)}function C0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function P0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function L0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function I0(i,e){return i+Math.random()*(e-i)}function D0(i){return i*(.5-Math.random())}function N0(i){i!==void 0&&(Xu=i);let e=Xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function U0(i){return i*wa}function F0(i){return i*La}function O0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function B0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Yo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function z0(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),f=a((e+n)/2),p=r((e-n)/2),d=a((e-n)/2),h=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*f,l*p,l*d,o*c);break;case"YZY":i.set(l*d,o*f,l*p,o*c);break;case"ZXZ":i.set(l*p,l*d,o*f,o*c);break;case"XZX":i.set(o*f,l*m,l*h,o*c);break;case"YXY":i.set(l*h,o*f,l*m,o*c);break;case"ZYZ":i.set(l*m,l*h,o*f,o*c);break;default:Rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ou(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function lu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Jn={DEG2RAD:wa,RAD2DEG:La,generateUUID:bs,clamp:kt,euclideanModulo:au,mapLinear:E0,inverseLerp:T0,lerp:ba,damp:A0,pingpong:R0,smoothstep:C0,smootherstep:P0,randInt:L0,randFloat:I0,randFloatSpread:D0,seededRandom:N0,degToRad:U0,radToDeg:F0,isPowerOfTwo:O0,ceilPowerOfTwo:B0,floorPowerOfTwo:Yo,setQuaternionFromProperEuler:z0,normalize:lu,denormalize:ou};class Ee{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Br{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],p=n[s+3],d=r[a+0],h=r[a+1],m=r[a+2],_=r[a+3];if(p!==_||l!==d||c!==h||f!==m){let u=l*d+c*h+f*m+p*_;u<0&&(d=-d,h=-h,m=-m,_=-_,u=-u);let g=1-o;if(u<.9995){const v=Math.acos(u),E=Math.sin(v);g=Math.sin(g*v)/E,o=Math.sin(o*v)/E,l=l*g+d*o,c=c*g+h*o,f=f*g+m*o,p=p*g+_*o}else{l=l*g+d*o,c=c*g+h*o,f=f*g+m*o,p=p*g+_*o;const v=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=v,c*=v,f*=v,p*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],p=r[a],d=r[a+1],h=r[a+2],m=r[a+3];return e[t]=o*m+f*p+l*h-c*d,e[t+1]=l*m+f*d+c*p-o*h,e[t+2]=c*m+f*h+o*d-l*p,e[t+3]=f*m-o*p-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),p=o(r/2),d=l(n/2),h=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*f*p+c*h*m,this._y=c*h*p-d*f*m,this._z=c*f*m+d*h*p,this._w=c*f*p-d*h*m;break;case"YXZ":this._x=d*f*p+c*h*m,this._y=c*h*p-d*f*m,this._z=c*f*m-d*h*p,this._w=c*f*p+d*h*m;break;case"ZXY":this._x=d*f*p-c*h*m,this._y=c*h*p+d*f*m,this._z=c*f*m+d*h*p,this._w=c*f*p-d*h*m;break;case"ZYX":this._x=d*f*p-c*h*m,this._y=c*h*p+d*f*m,this._z=c*f*m-d*h*p,this._w=c*f*p+d*h*m;break;case"YZX":this._x=d*f*p+c*h*m,this._y=c*h*p+d*f*m,this._z=c*f*m-d*h*p,this._w=c*f*p-d*h*m;break;case"XZY":this._x=d*f*p-c*h*m,this._y=c*h*p-d*f*m,this._z=c*f*m+d*h*p,this._w=c*f*p+d*h*m;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],p=t[10],d=n+o+p;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(n>o&&n>p){const h=2*Math.sqrt(1+n-o-p);this._w=(f-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>p){const h=2*Math.sqrt(1+o-n-p);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+f)/h}else{const h=2*Math.sqrt(1+p-n-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),f=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*f,this.y=n+l*f+o*c-r*p,this.z=s+l*p+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vl.copy(this).projectOnVector(e),this.sub(vl)}reflect(e){return this.sub(vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vl=new k,qu=new Br;class It{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],p=n[7],d=n[2],h=n[5],m=n[8],_=s[0],u=s[3],g=s[6],v=s[1],E=s[4],S=s[7],T=s[2],w=s[5],x=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*u+o*E+l*w,r[6]=a*g+o*S+l*x,r[1]=c*_+f*v+p*T,r[4]=c*u+f*E+p*w,r[7]=c*g+f*S+p*x,r[2]=d*_+h*v+m*T,r[5]=d*u+h*E+m*w,r[8]=d*g+h*S+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=f*a-o*c,d=o*l-f*r,h=c*r-a*l,m=t*p+n*d+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=p*_,e[1]=(s*c-f*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(f*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_l.makeScale(e,t)),this}rotate(e){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _l=new It,Yu=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k0(){const i={enabled:!0,workingColorSpace:Vo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nn&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nn&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ds?Wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vo]:{primaries:e,whitePoint:n,transfer:Wo,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:e,whitePoint:n,transfer:nn,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),i}const Yt=k0();function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let lr;class H0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=Xo("canvas")),lr.width=e.width,lr.height=e.height;const s=lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_s(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_s(t[n]/255)*255):t[n]=_s(t[n]);return{data:t,width:e.width,height:e.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let G0=0;class cu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sl(s[a].image)):r.push(Sl(s[a]))}else r=Sl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?H0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}let V0=0;const Ml=new k;class si extends sr{constructor(e=si.DEFAULT_IMAGE,t=si.DEFAULT_MAPPING,n=xs,s=xs,r=hi,a=tr,o=ji,l=_i,c=si.DEFAULT_ANISOTROPY,f=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=bs(),this.name="",this.source=new cu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case uc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case uc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=wh;si.DEFAULT_ANISOTROPY=1;class _n{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=kt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],f=l[4],p=l[8],d=l[1],h=l[5],m=l[9],_=l[2],u=l[6],g=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-_)<.01&&Math.abs(m-u)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+_)<.1&&Math.abs(m+u)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,S=(h+1)/2,T=(g+1)/2,w=(f+d)/4,x=(p+_)/4,y=(m+u)/4;return E>S&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=x/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=y/r),this.set(n,s,r,t),this}let v=Math.sqrt((u-m)*(u-m)+(p-_)*(p-_)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(u-m)/v,this.y=(p-_)/v,this.z=(d-f)/v,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this.w=kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this.w=kt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class W0 extends sr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _n(0,0,e,t),this.scissorTest=!1,this.viewport=new _n(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new si({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new cu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends W0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Uh extends si{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class X0 extends si{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class rn{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,f,p,d,h,m,_,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,f,p,d,h,m,_,u)}set(e,t,n,s,r,a,o,l,c,f,p,d,h,m,_,u){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=p,g[14]=d,g[3]=h,g[7]=m,g[11]=_,g[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){const d=a*f,h=a*p,m=o*f,_=o*p;t[0]=l*f,t[4]=-l*p,t[8]=c,t[1]=h+m*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=m+h*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*f,h=l*p,m=c*f,_=c*p;t[0]=d+_*o,t[4]=m*o-h,t[8]=a*c,t[1]=a*p,t[5]=a*f,t[9]=-o,t[2]=h*o-m,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*f,h=l*p,m=c*f,_=c*p;t[0]=d-_*o,t[4]=-a*p,t[8]=m+h*o,t[1]=h+m*o,t[5]=a*f,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*f,h=a*p,m=o*f,_=o*p;t[0]=l*f,t[4]=m*c-h,t[8]=d*c+_,t[1]=l*p,t[5]=_*c+d,t[9]=h*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,h=a*c,m=o*l,_=o*c;t[0]=l*f,t[4]=_-d*p,t[8]=m*p+h,t[1]=p,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=h*p+m,t[10]=d-_*p}else if(e.order==="XZY"){const d=a*l,h=a*c,m=o*l,_=o*c;t[0]=l*f,t[4]=-p,t[8]=c*f,t[1]=d*p+_,t[5]=a*f,t[9]=h*p-m,t[2]=m*p-h,t[6]=o*f,t[10]=_*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q0,e,Y0)}lookAt(e,t,n){const s=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Rs.crossVectors(n,mi),Rs.lengthSq()===0&&(Math.abs(n.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Rs.crossVectors(n,mi)),Rs.normalize(),Ka.crossVectors(mi,Rs),s[0]=Rs.x,s[4]=Ka.x,s[8]=mi.x,s[1]=Rs.y,s[5]=Ka.y,s[9]=mi.y,s[2]=Rs.z,s[6]=Ka.z,s[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],p=n[5],d=n[9],h=n[13],m=n[2],_=n[6],u=n[10],g=n[14],v=n[3],E=n[7],S=n[11],T=n[15],w=s[0],x=s[4],y=s[8],D=s[12],A=s[1],L=s[5],U=s[9],I=s[13],F=s[2],V=s[6],ee=s[10],W=s[14],re=s[3],J=s[7],oe=s[11],Te=s[15];return r[0]=a*w+o*A+l*F+c*re,r[4]=a*x+o*L+l*V+c*J,r[8]=a*y+o*U+l*ee+c*oe,r[12]=a*D+o*I+l*W+c*Te,r[1]=f*w+p*A+d*F+h*re,r[5]=f*x+p*L+d*V+h*J,r[9]=f*y+p*U+d*ee+h*oe,r[13]=f*D+p*I+d*W+h*Te,r[2]=m*w+_*A+u*F+g*re,r[6]=m*x+_*L+u*V+g*J,r[10]=m*y+_*U+u*ee+g*oe,r[14]=m*D+_*I+u*W+g*Te,r[3]=v*w+E*A+S*F+T*re,r[7]=v*x+E*L+S*V+T*J,r[11]=v*y+E*U+S*ee+T*oe,r[15]=v*D+E*I+S*W+T*Te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],p=e[6],d=e[10],h=e[14],m=e[3],_=e[7],u=e[11],g=e[15],v=l*h-c*d,E=o*h-c*p,S=o*d-l*p,T=a*h-c*f,w=a*d-l*f,x=a*p-o*f;return t*(_*v-u*E+g*S)-n*(m*v-u*T+g*w)+s*(m*E-_*T+g*x)-r*(m*S-_*w+u*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=e[9],d=e[10],h=e[11],m=e[12],_=e[13],u=e[14],g=e[15],v=t*o-n*a,E=t*l-s*a,S=t*c-r*a,T=n*l-s*o,w=n*c-r*o,x=s*c-r*l,y=f*_-p*m,D=f*u-d*m,A=f*g-h*m,L=p*u-d*_,U=p*g-h*_,I=d*g-h*u,F=v*I-E*U+S*L+T*A-w*D+x*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/F;return e[0]=(o*I-l*U+c*L)*V,e[1]=(s*U-n*I-r*L)*V,e[2]=(_*x-u*w+g*T)*V,e[3]=(d*w-p*x-h*T)*V,e[4]=(l*A-a*I-c*D)*V,e[5]=(t*I-s*A+r*D)*V,e[6]=(u*S-m*x-g*E)*V,e[7]=(f*x-d*S+h*E)*V,e[8]=(a*U-o*A+c*y)*V,e[9]=(n*A-t*U-r*y)*V,e[10]=(m*w-_*S+g*v)*V,e[11]=(p*S-f*w-h*v)*V,e[12]=(o*D-a*L-l*y)*V,e[13]=(t*L-n*D+s*y)*V,e[14]=(_*E-m*T-u*v)*V,e[15]=(f*T-p*E+d*v)*V,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,p=o+o,d=r*c,h=r*f,m=r*p,_=a*f,u=a*p,g=o*p,v=l*c,E=l*f,S=l*p,T=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*T,s[1]=(h+S)*T,s[2]=(m-E)*T,s[3]=0,s[4]=(h-S)*w,s[5]=(1-(d+g))*w,s[6]=(u+v)*w,s[7]=0,s[8]=(m+E)*x,s[9]=(u-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(s[0],s[1],s[2]).length();const o=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ui.copy(this);const c=1/a,f=1/o,p=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=f,Ui.elements[5]*=f,Ui.elements[6]*=f,Ui.elements[8]*=p,Ui.elements[9]*=p,Ui.elements[10]*=p,t.setFromRotationMatrix(Ui),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=zi,l=!1){const c=this.elements,f=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s);let m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===zi)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Pa)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zi,l=!1){const c=this.elements,f=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s);let m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===zi)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Pa)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const cr=new k,Ui=new rn,q0=new k(0,0,0),Y0=new k(1,1,1),Rs=new k,Ka=new k,mi=new k,$u=new rn,Ku=new Br;class Gs{constructor(e=0,t=0,n=0,s=Gs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $u.makeRotationFromQuaternion(e),this.setFromRotationMatrix($u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gs.DEFAULT_ORDER="XYZ";class Fh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Z0=0;const Ju=new k,ur=new Br,cs=new rn,Ja=new k,ea=new k,$0=new k,K0=new Br,Qu=new k(1,0,0),ju=new k(0,1,0),ef=new k(0,0,1),tf={type:"added"},J0={type:"removed"},fr={type:"childadded",child:null},yl={type:"childremoved",child:null};let wl=!0,bl=!0;class Qn extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qn.DEFAULT_UP.clone();const e=new k,t=new Gs,n=new Br,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rn},normalMatrix:{value:new It}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=wl,this.matrixWorldAutoUpdate=bl,this.matrixWorldNeedsUpdate=!1,this.layers=new Fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(Qu,e)}rotateY(e){return this.rotateOnAxis(ju,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return Ju.copy(e).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qu,e)}translateY(e){return this.translateOnAxis(ju,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(ea,Ja,this.up):cs.lookAt(Ja,ea,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(cs),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Kt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),fr.child=e,this.dispatchEvent(fr),fr.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J0),yl.child=e,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,$0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,K0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),p=a(e.shapes),d=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl=e}}Qn.DEFAULT_UP=new k(0,1,0);class Nt extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Q0={type:"move"};class El{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const u=t.getJointPose(_,n),g=this._getHandJoint(c,_);u!==null&&(g.matrix.fromArray(u.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=u.radius),g.visible=u!==null}const f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=f.position.distanceTo(p.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function Tl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ht{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Yt.workingColorSpace){if(e=au(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Tl(a,r,e+1/3),this.g=Tl(a,r,e),this.b=Tl(a,r,e-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(e,t=li){function n(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=li){const n=Oh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return Yt.workingToColorSpace(ei.copy(this),e),Math.round(kt(ei.r*255,0,255))*65536+Math.round(kt(ei.g*255,0,255))*256+Math.round(kt(ei.b*255,0,255))}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yt.workingColorSpace){Yt.workingToColorSpace(ei.copy(this),t);const n=ei.r,s=ei.g,r=ei.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const p=a-o;switch(c=f<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Yt.workingColorSpace){return Yt.workingToColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=li){Yt.workingToColorSpace(ei.copy(this),e);const t=ei.r,n=ei.g,s=ei.b;return e!==li?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(Xs),Fi.s===0&&(Fi.h=Xs.h),Xs.s===0&&(Xs.h=Fi.h);const n=ba(Fi.h,Xs.h,t),s=ba(Fi.s,Xs.s,t),r=ba(Fi.l,Xs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ei=new ht;ht.NAMES=Oh;class uu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ht(e),this.density=t}clone(){return new uu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bh extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gs,this.environmentIntensity=1,this.environmentRotation=new Gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Oi=new k,us=new k,Al=new k,fs=new k,hr=new k,dr=new k,nf=new k,Rl=new k,Cl=new k,Pl=new k,Ll=new _n,Il=new _n,Dl=new _n;class gs{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Oi.subVectors(e,t),s.cross(Oi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Oi.subVectors(s,t),us.subVectors(n,t),Al.subVectors(e,t);const a=Oi.dot(Oi),o=Oi.dot(us),l=Oi.dot(Al),c=us.dot(us),f=us.dot(Al),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;const d=1/p,h=(c*l-o*f)*d,m=(a*f-o*l)*d;return r.set(1-h-m,m,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(a,fs.y),l.addScaledVector(o,fs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ll.setScalar(0),Il.setScalar(0),Dl.setScalar(0),Ll.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,n),Dl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ll,r.x),a.addScaledVector(Il,r.y),a.addScaledVector(Dl,r.z),a}static isFrontFacing(e,t,n,s){return Oi.subVectors(n,t),us.subVectors(e,t),Oi.cross(us).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Oi.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gs.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gs.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return gs.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return gs.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gs.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;hr.subVectors(s,n),dr.subVectors(r,n),Rl.subVectors(e,n);const l=hr.dot(Rl),c=dr.dot(Rl);if(l<=0&&c<=0)return t.copy(n);Cl.subVectors(e,s);const f=hr.dot(Cl),p=dr.dot(Cl);if(f>=0&&p<=f)return t.copy(s);const d=l*p-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(n).addScaledVector(hr,a);Pl.subVectors(e,r);const h=hr.dot(Pl),m=dr.dot(Pl);if(m>=0&&h<=m)return t.copy(r);const _=h*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(dr,o);const u=f*m-h*p;if(u<=0&&p-f>=0&&h-m>=0)return nf.subVectors(r,s),o=(p-f)/(p-f+(h-m)),t.copy(s).addScaledVector(nf,o);const g=1/(u+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(hr,a).addScaledVector(dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class rr{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bi):Bi.fromBufferAttribute(r,a),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ta),ja.subVectors(this.max,ta),pr.subVectors(e.a,ta),mr.subVectors(e.b,ta),gr.subVectors(e.c,ta),!Nl(j0,pr,mr,gr,ja)))return!1;Cs.subVectors(mr,pr),Ps.subVectors(gr,mr),qs.subVectors(pr,gr);let t=[0,-Cs.z,Cs.y,0,-Ps.z,Ps.y,0,-qs.z,qs.y,Cs.z,0,-Cs.x,Ps.z,0,-Ps.x,qs.z,0,-qs.x,-Cs.y,Cs.x,0,-Ps.y,Ps.x,0,-qs.y,qs.x,0];return Nl(t,pr,mr,gr,ja)?(eo.crossVectors(Cs,Ps),t=[eo.x,eo.y,eo.z],Nl(t,pr,mr,gr,ja)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hs=[new k,new k,new k,new k,new k,new k,new k,new k],Bi=new k,Qa=new rr,pr=new k,mr=new k,gr=new k,Cs=new k,Ps=new k,qs=new k,ta=new k,ja=new k,eo=new k,Ys=new k,j0=[1,0,0,0,1,0,0,0,1];function Nl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ys.fromArray(i,r);const o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=e.dot(Ys),c=t.dot(Ys),f=n.dot(Ys);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const In=new k,to=new Ee;let ep=0;class $n extends sr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dh,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=e!==void 0?rl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ou(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):lu(e,this.array)}}class zh extends $n{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class kh extends $n{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Jt extends $n{constructor(e,t,n){super(new Float32Array(e),t,n)}}const tp=new rr,na=new k,Ul=new k;class Ha{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):tp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);const t=na.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(na,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(Ul)),this.expandByPoint(na.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let np=0;const Mi=new rn,Fl=new Qn,xr=new k,gi=new rr,ia=new rr,Yi=new k,no=new k,io=new k;class kn extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(M0(e)?kh:zh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new It().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,gi.min),io.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ha);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(no.addVectors(gi.min,ia.min),io.addVectors(gi.max,ia.max),gi.expandByPoint(no),gi.expandByPoint(io)):(gi.expandByPoint(ia.min),gi.expandByPoint(ia.max))}gi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yi));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Yi.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(e,c),Yi.add(xr)),s=Math.max(s,n.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $n(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new k,l[D]=new k;const f=new k,p=new k,d=new k,h=new Ee,m=new Ee,_=new Ee,u=new k,g=new k;function v(D,A,L){c[D]=c[A]=c[L]=1,f.fromBufferAttribute(n,D),p.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),h.fromBufferAttribute(r,D),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),p.sub(f),d.sub(f),m.sub(h),_.sub(h);const U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(u.copy(p).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(U),g.copy(d).multiplyScalar(m.x).addScaledVector(p,-_.x).multiplyScalar(U),o[D].add(u),o[A].add(u),o[L].add(u),l[D].add(g),l[A].add(g),l[L].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,A=E.length;D<A;++D){const L=E[D],U=L.start,I=L.count;for(let F=U,V=Math.min(e.count,U+I);F<V;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const S=new k,T=new k,w=new k,x=new k;function y(D){w.fromBufferAttribute(s,D),x.copy(w);const A=o[D];S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),T.crossVectors(x,A);const U=T.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,U)}for(let D=0,A=n.count;D<A;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,f=new k,p=new k;if(e)for(let d=0,h=e.count;d<h;d+=3){const m=e.getX(d+0),_=e.getX(d+1),u=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,u),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,u),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yi.fromBufferAttribute(e,t),Yi.normalize(),e.setXYZ(t,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,p=o.normalized,d=new c.constructor(l.length*f);let h=0,m=0;for(let _=0,u=l.length;_<u;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*f;for(let g=0;g<f;g++)d[m++]=c[h++]}return new $n(d,f,p)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let f=0,p=c.length;f<p;f++){const d=c[f],h=e(d,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let p=0,d=c.length;p<d;p++){const h=c[p];f.push(h.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],p=r[c];for(let d=0,h=p.length;d<h;d++)f.push(p[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,f=a.length;c<f;c++){const p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ip{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dh,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function sf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const ri=new k;class Zo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?rl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $n(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ou(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):lu(e,this.data.array)}}const Ol=new k,sp=new k,rp=new It;class Is{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ol.subVectors(n,t).cross(sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ol),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||rp.getNormalMatrix(e),s=this.coplanarPoint(Ol).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ap=0;class zr extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=ya,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Rt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Is().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class $o extends zr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let vr;const sa=new k,_r=new k,Sr=new k,Mr=new Ee,ra=new Ee,Hh=new rn,so=new k,aa=new k,ro=new k,rf=new Ee,Bl=new Ee,af=new Ee;class Gc extends Qn{constructor(e=new $o){if(super(),this.isSprite=!0,this.type="Sprite",vr===void 0){vr=new kn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ip(t,5);vr.setIndex([0,1,2,0,2,3]),vr.setAttribute("position",new Zo(n,3,0,!1)),vr.setAttribute("uv",new Zo(n,2,3,!1))}this.geometry=vr,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_r.setFromMatrixScale(this.matrixWorld),Hh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_r.multiplyScalar(-Sr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ao(so.set(-.5,-.5,0),Sr,a,_r,s,r),ao(aa.set(.5,-.5,0),Sr,a,_r,s,r),ao(ro.set(.5,.5,0),Sr,a,_r,s,r),rf.set(0,0),Bl.set(1,0),af.set(1,1);let o=e.ray.intersectTriangle(so,aa,ro,!1,sa);if(o===null&&(ao(aa.set(-.5,.5,0),Sr,a,_r,s,r),Bl.set(0,1),o=e.ray.intersectTriangle(so,ro,aa,!1,sa),o===null))return;const l=e.ray.origin.distanceTo(sa);l<e.near||l>e.far||t.push({distance:l,point:sa.clone(),uv:gs.getInterpolation(sa,so,aa,ro,rf,Bl,af,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function ao(i,e,t,n,s,r){Mr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ra.x=r*Mr.x-s*Mr.y,ra.y=s*Mr.x+r*Mr.y):ra.copy(Mr),i.copy(e),i.x+=ra.x,i.y+=ra.y,i.applyMatrix4(Hh)}const ds=new k,zl=new k,oo=new k,lo=new k;class op{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zl.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),lo.copy(this.origin).sub(zl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=lo.dot(this.direction),l=-lo.dot(oo),c=lo.lengthSq(),f=Math.abs(1-a*a);let p,d,h,m;if(f>0)if(p=a*l-o,d=a*o-l,m=r*f,p>=0)if(d>=-m)if(d<=m){const _=1/f;p*=_,d*=_,h=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d<=-m?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c):d<=m?(p=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(zl).addScaledVector(oo,d),h}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);const n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=e.x-a.x,d=e.y-a.y,h=e.z-a.z,m=t.x-a.x,_=t.y-a.y,u=t.z-a.z,g=n.x-a.x,v=n.y-a.y,E=n.z-a.z,S=Math.abs(l),T=Math.abs(c),w=Math.abs(f);let x,y,D,A,L,U,I,F,V,ee,W,re;if(S>=T&&S>=w?(D=l,U=p,V=m,re=g,l>=0?(x=c,y=f,A=d,L=h,I=_,F=u,ee=v,W=E):(x=f,y=c,A=h,L=d,I=u,F=_,ee=E,W=v)):T>=w?(D=c,U=d,V=_,re=v,c>=0?(x=f,y=l,A=h,L=p,I=u,F=m,ee=E,W=g):(x=l,y=f,A=p,L=h,I=m,F=u,ee=g,W=E)):(D=f,U=h,V=u,re=E,f>=0?(x=l,y=c,A=p,L=d,I=m,F=_,ee=g,W=v):(x=c,y=l,A=d,L=p,I=_,F=m,ee=v,W=g)),D===0)return null;const J=x/D,oe=y/D,Te=1/D,Ve=A-J*U,dt=L-oe*U,te=I-J*V,he=F-oe*V,qe=ee-J*re,ot=W-oe*re,Ue=qe*he-ot*te,lt=Ve*ot-dt*qe,Fe=te*dt-he*Ve;if(s){if(Ue<0||lt<0||Fe<0)return null}else if((Ue<0||lt<0||Fe<0)&&(Ue>0||lt>0||Fe>0))return null;const Le=Ue+lt+Fe;if(Le===0)return null;const Ye=Te*(Ue*U+lt*V+Fe*re);return(Le>0?Ye<0:Ye>0)?null:this.at(Ye/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Et extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const of=new rn,Zs=new op,co=new Ha,lf=new k,uo=new k,fo=new k,ho=new k,cf=new k,uf=new k,ff=new k,po=new Ee,mo=new Ee,go=new Ee,kl=new _n,xo=new _n,hf=new k,vo=new k;class P extends Qn{constructor(e=new kn,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){xo.setScalar(0);for(let c=0,f=a.length;c<f;c++){const p=l[c];p!==0&&(kl.fromBufferAttribute(a[c],t),o?xo.addScaledVector(kl,p):xo.addScaledVector(kl.sub(n),p))}n.add(xo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Zs.copy(e.ray).recast(e.near),!(co.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(co,lf)===null||Zs.origin.distanceToSquared(lf)>(e.far-e.near)**2))&&(of.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(of),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const u=d[m],g=a[u.materialIndex],v=Math.max(u.start,h.start),E=Math.min(o.count,Math.min(u.start+u.count,h.start+h.count));for(let S=v,T=E;S<T;S+=3){const w=o.getX(S),x=o.getX(S+1),y=o.getX(S+2);s=_o(this,g,e,n,c,f,p,w,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let u=m,g=_;u<g;u+=3){const v=o.getX(u),E=o.getX(u+1),S=o.getX(u+2);s=_o(this,a,e,n,c,f,p,v,E,S),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const u=d[m],g=a[u.materialIndex],v=Math.max(u.start,h.start),E=Math.min(l.count,Math.min(u.start+u.count,h.start+h.count));for(let S=v,T=E;S<T;S+=3){const w=S,x=S+1,y=S+2;s=_o(this,g,e,n,c,f,p,w,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let u=m,g=_;u<g;u+=3){const v=u,E=u+1,S=u+2;s=_o(this,a,e,n,c,f,p,v,E,S),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}}function lp(i,e,t,n,s,r,a,o){let l;if(e.side===ii?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ss,o),l===null)return null;vo.copy(o),vo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(vo);return c<t.near||c>t.far?null:{distance:c,point:vo.clone(),object:i}}function _o(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,uo),i.getVertexAttribute("position",l,fo),i.getVertexAttribute("position",c,ho);const f=lp(i,e,t,n,uo,fo,ho,hf);if(f){const p=new k;gs.getBarycoord(hf,uo,fo,ho,p),s&&(i.getVertexAttribute("uv",o,po),i.getVertexAttribute("uv",l,mo),i.getVertexAttribute("uv",c,go),f.uv=new Ee().addScaledVector(po,p.x).addScaledVector(mo,p.y).addScaledVector(go,p.z)),r&&(i.getVertexAttribute("uv1",o,po),i.getVertexAttribute("uv1",l,mo),i.getVertexAttribute("uv1",c,go),f.uv1=new Ee().addScaledVector(po,p.x).addScaledVector(mo,p.y).addScaledVector(go,p.z)),a&&(i.getVertexAttribute("normal",o,cf),i.getVertexAttribute("normal",l,uf),i.getVertexAttribute("normal",c,ff),f.normal=new k().addScaledVector(cf,p.x).addScaledVector(uf,p.y).addScaledVector(ff,p.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new k,materialIndex:0};gs.getNormal(uo,fo,ho,d.normal),f.face=d,f.barycoord=p}return f}class Gh extends si{constructor(e=null,t=1,n=1,s,r,a,o,l,c=An,f=An,p,d){super(null,a,o,l,c,f,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class df extends $n{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const yr=new rn,pf=new rn,So=[],mf=new rr,cp=new rn,oa=new P,la=new Ha;class oi extends P{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new df(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),mf.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(mf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ha),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),la.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),e.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),pf.multiplyMatrices(n,yr),oa.matrixWorld=pf,oa.raycast(e,So);for(let a=0,o=So.length;a<o;a++){const l=So[a];l.instanceId=r,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new df(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gh(new Float32Array(s*this.count),s,this.count,sl,Ei));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const $s=new Ha,up=new Ee(.5,.5),Mo=new k;class Ia{constructor(e=new Is,t=new Is,n=new Is,s=new Is,r=new Is,a=new Is){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zi,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],p=r[5],d=r[6],h=r[7],m=r[8],_=r[9],u=r[10],g=r[11],v=r[12],E=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,h-f,g-m,T-v).normalize(),s[1].setComponents(c+a,h+f,g+m,T+v).normalize(),s[2].setComponents(c+o,h+p,g+_,T+E).normalize(),s[3].setComponents(c-o,h-p,g-_,T-E).normalize(),n)s[4].setComponents(l,d,u,S).normalize(),s[5].setComponents(c-l,h-d,g-u,T-S).normalize();else if(s[4].setComponents(c-l,h-d,g-u,T-S).normalize(),t===zi)s[5].setComponents(c+l,h+d,g+u,T+S).normalize();else if(t===Pa)s[5].setComponents(l,d,u,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);const t=up.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Mo.x=s.normal.x>0?e.max.x:e.min.x,Mo.y=s.normal.y>0?e.max.y:e.min.y,Mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const gf=new rn;class fu{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ia),n[s].setFromProjectionMatrix(gf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ia),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new fu().copy(this)}}class Vh extends si{constructor(e=[],t=Hs,n,s,r,a,o,l,c,f){super(e,t,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wh extends si{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nr extends si{constructor(e,t,n=ts,s,r,a,o=An,l=An,c,f=ys,p=1){if(f!==ys&&f!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:p};super(d,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Xh extends Nr{constructor(e,t=ts,n=Hs,s,r,a=An,o=An,l,c=ys){const f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class qh extends si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ge extends kn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],f=[],p=[];let d=0,h=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(p,2));function m(_,u,g,v,E,S,T,w,x,y,D){const A=S/x,L=T/y,U=S/2,I=T/2,F=w/2,V=x+1,ee=y+1;let W=0,re=0;const J=new k;for(let oe=0;oe<ee;oe++){const Te=oe*L-I;for(let Ve=0;Ve<V;Ve++){const dt=Ve*A-U;J[_]=dt*v,J[u]=Te*E,J[g]=F,c.push(J.x,J.y,J.z),J[_]=0,J[u]=0,J[g]=w>0?1:-1,f.push(J.x,J.y,J.z),p.push(Ve/x),p.push(1-oe/y),W+=1}}for(let oe=0;oe<y;oe++)for(let Te=0;Te<x;Te++){const Ve=d+Te+V*oe,dt=d+Te+V*(oe+1),te=d+(Te+1)+V*(oe+1),he=d+(Te+1)+V*oe;l.push(Ve,dt,he),l.push(dt,te,he),re+=6}o.addGroup(h,re,D),h+=re,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ge(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class al extends kn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new k,f=new Ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){const h=n+p/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[d]/e+1)/2,f.y=(a[d+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class it extends kn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],p=[],d=[],h=[];let m=0;const _=[],u=n/2;let g=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(f),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(h,2));function v(){const S=new k,T=new k;let w=0;const x=(t-e)/n;for(let y=0;y<=r;y++){const D=[],A=y/r,L=A*(t-e)+e;for(let U=0;U<=s;U++){const I=U/s,F=I*l+o,V=Math.sin(F),ee=Math.cos(F);T.x=L*V,T.y=-A*n+u,T.z=L*ee,p.push(T.x,T.y,T.z),S.set(V,x,ee).normalize(),d.push(S.x,S.y,S.z),h.push(I,1-A),D.push(m++)}_.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){const A=_[D][y],L=_[D+1][y],U=_[D+1][y+1],I=_[D][y+1];(e>0||D!==0)&&(f.push(A,L,I),w+=3),(t>0||D!==r-1)&&(f.push(L,U,I),w+=3)}c.addGroup(g,w,0),g+=w}function E(S){const T=m,w=new Ee,x=new k;let y=0;const D=S===!0?e:t,A=S===!0?1:-1;for(let U=1;U<=s;U++)p.push(0,u*A,0),d.push(0,A,0),h.push(.5,.5),m++;const L=m;for(let U=0;U<=s;U++){const F=U/s*l+o,V=Math.cos(F),ee=Math.sin(F);x.x=D*ee,x.y=u*A,x.z=D*V,p.push(x.x,x.y,x.z),d.push(0,A,0),w.x=V*.5+.5,w.y=ee*.5*A+.5,h.push(w.x,w.y),m++}for(let U=0;U<s;U++){const I=T+U,F=L+U;S===!0?f.push(F,F+1,I):f.push(F+1,F,I),y+=3}c.addGroup(g,y,S===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new it(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ks extends it{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ks(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hu extends kn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const E=new k,S=new k,T=new k;for(let w=0;w<t.length;w+=3)h(t[w+0],E),h(t[w+1],S),h(t[w+2],T),l(E,S,T,v)}function l(v,E,S,T){const w=T+1,x=[];for(let y=0;y<=w;y++){x[y]=[];const D=v.clone().lerp(S,y/w),A=E.clone().lerp(S,y/w),L=w-y;for(let U=0;U<=L;U++)U===0&&y===w?x[y][U]=D:x[y][U]=D.clone().lerp(A,U/L)}for(let y=0;y<w;y++)for(let D=0;D<2*(w-y)-1;D++){const A=Math.floor(D/2);D%2===0?(d(x[y][A+1]),d(x[y+1][A]),d(x[y][A])):(d(x[y][A+1]),d(x[y+1][A+1]),d(x[y+1][A]))}}function c(v){const E=new k;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(v),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function f(){const v=new k;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];const S=u(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(S,1-T)}m(),p()}function p(){for(let v=0;v<a.length;v+=6){const E=a[v+0],S=a[v+2],T=a[v+4],w=Math.max(E,S,T),x=Math.min(E,S,T);w>.9&&x<.1&&(E<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function h(v,E){const S=v*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function m(){const v=new k,E=new k,S=new k,T=new k,w=new Ee,x=new Ee,y=new Ee;for(let D=0,A=0;D<r.length;D+=9,A+=6){v.set(r[D+0],r[D+1],r[D+2]),E.set(r[D+3],r[D+4],r[D+5]),S.set(r[D+6],r[D+7],r[D+8]),w.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),T.copy(v).add(E).add(S).divideScalar(3);const L=u(T);_(w,A+0,v,L),_(x,A+2,E,L),_(y,A+4,S,L)}}function _(v,E,S,T){T<0&&v.x===1&&(a[E]=v.x-1),S.x===0&&S.z===0&&(a[E]=T/2/Math.PI+.5)}function u(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hu(e.vertices,e.indices,e.radius,e.detail)}}class ss{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const f=n[s],d=n[s+1]-f,h=(a-f)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new k,s=[],r=[],a=[],o=new k,l=new rn;for(let h=0;h<=e;h++){const m=h/e;s[h]=this.getTangentAt(m,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(kt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,m))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(kt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],h*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class du extends ss{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*f-h*p+this.aX,c=d*p+h*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class fp extends du{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function pu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,p){let d=(a-r)/c-(o-r)/(c+f)+(o-a)/f,h=(o-a)/f-(l-a)/(f+p)+(l-o)/p;d*=f,h*=f,s(a,o,d,h)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const xf=new k,vf=new k,Hl=new pu,Gl=new pu,Vl=new pu;class hp extends ss{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(vf.subVectors(s[0],s[1]).add(s[0]),c=vf);const p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(xf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=xf),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(p),h),_=Math.pow(p.distanceToSquared(d),h),u=Math.pow(d.distanceToSquared(f),h);_<1e-4&&(_=1),m<1e-4&&(m=_),u<1e-4&&(u=_),Hl.initNonuniformCatmullRom(c.x,p.x,d.x,f.x,m,_,u),Gl.initNonuniformCatmullRom(c.y,p.y,d.y,f.y,m,_,u),Vl.initNonuniformCatmullRom(c.z,p.z,d.z,f.z,m,_,u)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,p.x,d.x,f.x,this.tension),Gl.initCatmullRom(c.y,p.y,d.y,f.y,this.tension),Vl.initCatmullRom(c.z,p.z,d.z,f.z,this.tension));return n.set(Hl.calc(l),Gl.calc(l),Vl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function _f(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function dp(i,e){const t=1-i;return t*t*e}function pp(i,e){return 2*(1-i)*i*e}function mp(i,e){return i*i*e}function Ea(i,e,t,n){return dp(i,e)+pp(i,t)+mp(i,n)}function gp(i,e){const t=1-i;return t*t*t*e}function xp(i,e){const t=1-i;return 3*t*t*i*e}function vp(i,e){return 3*(1-i)*i*i*e}function _p(i,e){return i*i*i*e}function Ta(i,e,t,n,s){return gp(i,e)+xp(i,t)+vp(i,n)+_p(i,s)}class Yh extends ss{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ta(e,s.x,r.x,a.x,o.x),Ta(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sp extends ss{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ta(e,s.x,r.x,a.x,o.x),Ta(e,s.y,r.y,a.y,o.y),Ta(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zh extends ss{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mp extends ss{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $h extends ss{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ea(e,s.x,r.x,a.x),Ea(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yp extends ss{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ea(e,s.x,r.x,a.x),Ea(e,s.y,r.y,a.y),Ea(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kh extends ss{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(_f(o,l.x,c.x,f.x,p.x),_f(o,l.y,c.y,f.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}}var Vc=Object.freeze({__proto__:null,ArcCurve:fp,CatmullRomCurve3:hp,CubicBezierCurve:Yh,CubicBezierCurve3:Sp,EllipseCurve:du,LineCurve:Zh,LineCurve3:Mp,QuadraticBezierCurve:$h,QuadraticBezierCurve3:yp,SplineCurve:Kh});class wp extends ss{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Vc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Sf extends wp{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Zh(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new $h(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Yh(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Kh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new du(e,t,n,s,r,a,o,l);if(this.curves.length>0){const p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class mu extends Sf{constructor(e){super(e),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Sf().fromJSON(s))}return this}}function bp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Jh(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Cp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let f=o,p=l;for(let d=t;d<s;d+=t){const h=i[d],m=i[d+1];h<o&&(o=h),m<l&&(l=m),h>f&&(f=h),m>p&&(p=m)}c=Math.max(f-o,p-l),c=c!==0?32767/c:0}return Da(r,a,t,o,l,c,0),a}function Jh(i,e,t,n,s){let r;if(s===kp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Mf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Mf(a/n|0,i[a],i[a+1],r);return r&&Ur(r,r.next)&&(Ua(r),r=r.next),r}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ur(t,t.next)||bn(t.prev,t,t.next)===0)){if(Ua(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Da(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Np(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Tp(i,n,s,r):Ep(i)){e.push(l.i,i.i,c.i),Ua(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ap(ir(i),e),Da(i,e,t,n,s,r,2)):a===2&&Rp(i,e,t,n,s,r):Da(ir(i),e,t,n,s,r,1);break}}}function Ep(i){const e=i.prev,t=i,n=i.next;if(bn(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,f=Math.min(s,r,a),p=Math.min(o,l,c),d=Math.max(s,r,a),h=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=f&&m.x<=d&&m.y>=p&&m.y<=h&&va(s,o,r,l,a,c,m.x,m.y)&&bn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tp(i,e,t,n){const s=i.prev,r=i,a=i.next;if(bn(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,f=s.y,p=r.y,d=a.y,h=Math.min(o,l,c),m=Math.min(f,p,d),_=Math.max(o,l,c),u=Math.max(f,p,d),g=Wc(h,m,e,t,n),v=Wc(_,u,e,t,n);let E=i.prevZ,S=i.nextZ;for(;E&&E.z>=g&&S&&S.z<=v;){if(E.x>=h&&E.x<=_&&E.y>=m&&E.y<=u&&E!==s&&E!==a&&va(o,f,l,p,c,d,E.x,E.y)&&bn(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=h&&S.x<=_&&S.y>=m&&S.y<=u&&S!==s&&S!==a&&va(o,f,l,p,c,d,S.x,S.y)&&bn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=g;){if(E.x>=h&&E.x<=_&&E.y>=m&&E.y<=u&&E!==s&&E!==a&&va(o,f,l,p,c,d,E.x,E.y)&&bn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=v;){if(S.x>=h&&S.x<=_&&S.y>=m&&S.y<=u&&S!==s&&S!==a&&va(o,f,l,p,c,d,S.x,S.y)&&bn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Ap(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ur(n,s)&&jh(n,t,t.next,s)&&Na(n,s)&&Na(s,n)&&(e.push(n.i,t.i,s.i),Ua(t),Ua(t.next),t=i=s),t=t.next}while(t!==i);return ir(t)}function Rp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Op(a,o)){let l=ed(a,o);a=ir(a,a.next),l=ir(l,l.next),Da(a,e,t,n,s,r,0),Da(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Cp(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Jh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Fp(c))}s.sort(Pp);for(let r=0;r<s.length;r++)t=Lp(s[r],t);return t}function Pp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Lp(i,e){const t=Ip(i,e);if(!t)return e;const n=ed(t,i);return ir(n,n.next),ir(t,t.next)}function Ip(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ur(i,t))return t;do{if(Ur(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let f=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Qh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const p=Math.abs(s-t.y)/(n-t.x);Na(t,i)&&(p<f||p===f&&(t.x>a.x||t.x===a.x&&Dp(a,t)))&&(a=t,f=p)}t=t.next}while(t!==o);return a}function Dp(i,e){return bn(i.prev,i,e.prev)<0&&bn(e.next,i,i.next)<0}function Np(i,e,t,n){let s=i;do s.z===0&&(s.z=Wc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Up(s)}function Up(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Wc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Fp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function va(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Qh(i,e,t,n,s,r,a,o)}function Op(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Bp(i,e)&&(Na(i,e)&&Na(e,i)&&zp(i,e)&&(bn(i.prev,i,e.prev)||bn(i,e.prev,e))||Ur(i,e)&&bn(i.prev,i,i.next)>0&&bn(e.prev,e,e.next)>0)}function bn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ur(i,e){return i.x===e.x&&i.y===e.y}function jh(i,e,t,n){const s=wo(bn(i,e,t)),r=wo(bn(i,e,n)),a=wo(bn(t,n,i)),o=wo(bn(t,n,e));return!!(s!==r&&a!==o||s===0&&yo(i,t,e)||r===0&&yo(i,n,e)||a===0&&yo(t,i,n)||o===0&&yo(t,e,n))}function yo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wo(i){return i>0?1:i<0?-1:0}function Bp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Na(i,e){return bn(i.prev,i,i.next)<0?bn(i,e,i.next)>=0&&bn(i,i.prev,e)>=0:bn(i,e,i.prev)<0||bn(i,i.next,e)<0}function zp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ed(i,e){const t=Xc(i.i,i.x,i.y),n=Xc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Mf(i,e,t,n){const s=Xc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Hp{static triangulate(e,t,n=2){return bp(e,t,n)}}class Pr{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Pr.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];yf(e),wf(n,e);let a=e.length;t.forEach(yf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,wf(n,t[l]);const o=Hp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function yf(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function wf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ol extends kn{constructor(e=new mu([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Gp;let E,S=!1,T,w,x,y;if(g){E=g.getSpacedPoints(f),S=!0,d=!1;const ne=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(f,ne),w=new k,x=new k,y=new k}d||(u=0,h=0,m=0,_=0);const D=o.extractPoints(c);let A=D.shape;const L=D.holes;!Pr.isClockWise(A)&&(A=A.reverse());for(let ne=0,Se=L.length;ne<Se;ne++){const de=L[ne];Pr.isClockWise(de)&&(L[ne]=de.reverse())}function I(ne){const de=10000000000000001e-36;let We=ne[0];for(let Me=1;Me<=ne.length;Me++){const xt=Me%ne.length,Qe=ne[xt],Tt=Qe.x-We.x,Ut=Qe.y-We.y,Wt=Tt*Tt+Ut*Ut,B=Math.max(Math.abs(Qe.x),Math.abs(Qe.y),Math.abs(We.x),Math.abs(We.y)),hn=de*B*B;if(Wt<=hn){ne.splice(xt,1),Me--;continue}We=Qe}}I(A),L.forEach(I);const F=L.length,V=A;for(let ne=0;ne<F;ne++){const Se=L[ne];A=A.concat(Se)}function ee(ne,Se,de){return Se||Kt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(Se,de)}const W=A.length;function re(ne,Se,de){let We,Me,xt;const Qe=ne.x-Se.x,Tt=ne.y-Se.y,Ut=de.x-ne.x,Wt=de.y-ne.y,B=Qe*Qe+Tt*Tt,hn=Qe*Wt-Tt*Ut;if(Math.abs(hn)>Number.EPSILON){const yt=Math.sqrt(B),jt=Math.sqrt(Ut*Ut+Wt*Wt),be=Se.x-Tt/yt,dn=Se.y+Qe/yt,ut=de.x-Wt/jt,St=de.y+Ut/jt,C=((ut-be)*Wt-(St-dn)*Ut)/(Qe*Wt-Tt*Ut);We=be+Qe*C-ne.x,Me=dn+Tt*C-ne.y;const M=We*We+Me*Me;if(M<=2)return new Ee(We,Me);xt=Math.sqrt(M/2)}else{let yt=!1;Qe>Number.EPSILON?Ut>Number.EPSILON&&(yt=!0):Qe<-Number.EPSILON?Ut<-Number.EPSILON&&(yt=!0):Math.sign(Tt)===Math.sign(Wt)&&(yt=!0),yt?(We=-Tt,Me=Qe,xt=Math.sqrt(B)):(We=Qe,Me=Tt,xt=Math.sqrt(B/2))}return new Ee(We/xt,Me/xt)}const J=[];for(let ne=0,Se=V.length,de=Se-1,We=ne+1;ne<Se;ne++,de++,We++)de===Se&&(de=0),We===Se&&(We=0),J[ne]=re(V[ne],V[de],V[We]);const oe=[];let Te,Ve=J.concat();for(let ne=0,Se=F;ne<Se;ne++){const de=L[ne];Te=[];for(let We=0,Me=de.length,xt=Me-1,Qe=We+1;We<Me;We++,xt++,Qe++)xt===Me&&(xt=0),Qe===Me&&(Qe=0),Te[We]=re(de[We],de[xt],de[Qe]);oe.push(Te),Ve=Ve.concat(Te)}let dt;if(u===0)dt=Pr.triangulateShape(V,L);else{const ne=[],Se=[];for(let de=0;de<u;de++){const We=de/u,Me=h*Math.cos(We*Math.PI/2),xt=m*Math.sin(We*Math.PI/2)+_;for(let Qe=0,Tt=V.length;Qe<Tt;Qe++){const Ut=ee(V[Qe],J[Qe],xt);lt(Ut.x,Ut.y,-Me),We===0&&ne.push(Ut)}for(let Qe=0,Tt=F;Qe<Tt;Qe++){const Ut=L[Qe];Te=oe[Qe];const Wt=[];for(let B=0,hn=Ut.length;B<hn;B++){const yt=ee(Ut[B],Te[B],xt);lt(yt.x,yt.y,-Me),We===0&&Wt.push(yt)}We===0&&Se.push(Wt)}}dt=Pr.triangulateShape(ne,Se)}const te=dt.length,he=m+_;for(let ne=0;ne<W;ne++){const Se=d?ee(A[ne],Ve[ne],he):A[ne];S?(x.copy(T.normals[0]).multiplyScalar(Se.x),w.copy(T.binormals[0]).multiplyScalar(Se.y),y.copy(E[0]).add(x).add(w),lt(y.x,y.y,y.z)):lt(Se.x,Se.y,0)}for(let ne=1;ne<=f;ne++)for(let Se=0;Se<W;Se++){const de=d?ee(A[Se],Ve[Se],he):A[Se];S?(x.copy(T.normals[ne]).multiplyScalar(de.x),w.copy(T.binormals[ne]).multiplyScalar(de.y),y.copy(E[ne]).add(x).add(w),lt(y.x,y.y,y.z)):lt(de.x,de.y,p/f*ne)}for(let ne=u-1;ne>=0;ne--){const Se=ne/u,de=h*Math.cos(Se*Math.PI/2),We=m*Math.sin(Se*Math.PI/2)+_;for(let Me=0,xt=V.length;Me<xt;Me++){const Qe=ee(V[Me],J[Me],We);lt(Qe.x,Qe.y,p+de)}for(let Me=0,xt=L.length;Me<xt;Me++){const Qe=L[Me];Te=oe[Me];for(let Tt=0,Ut=Qe.length;Tt<Ut;Tt++){const Wt=ee(Qe[Tt],Te[Tt],We);S?lt(Wt.x,Wt.y+E[f-1].y,E[f-1].x+de):lt(Wt.x,Wt.y,p+de)}}}qe(),ot();function qe(){const ne=s.length/3;if(d){let Se=0,de=W*Se;for(let We=0;We<te;We++){const Me=dt[We];Fe(Me[2]+de,Me[1]+de,Me[0]+de)}Se=f+u*2,de=W*Se;for(let We=0;We<te;We++){const Me=dt[We];Fe(Me[0]+de,Me[1]+de,Me[2]+de)}}else{for(let Se=0;Se<te;Se++){const de=dt[Se];Fe(de[2],de[1],de[0])}for(let Se=0;Se<te;Se++){const de=dt[Se];Fe(de[0]+W*f,de[1]+W*f,de[2]+W*f)}}n.addGroup(ne,s.length/3-ne,0)}function ot(){const ne=s.length/3;let Se=0;Ue(V,Se),Se+=V.length;for(let de=0,We=L.length;de<We;de++){const Me=L[de];Ue(Me,Se),Se+=Me.length}n.addGroup(ne,s.length/3-ne,1)}function Ue(ne,Se){let de=ne.length;for(;--de>=0;){const We=de;let Me=de-1;Me<0&&(Me=ne.length-1);for(let xt=0,Qe=f+u*2;xt<Qe;xt++){const Tt=W*xt,Ut=W*(xt+1),Wt=Se+We+Tt,B=Se+Me+Tt,hn=Se+Me+Ut,yt=Se+We+Ut;Le(Wt,B,hn,yt)}}}function lt(ne,Se,de){l.push(ne),l.push(Se),l.push(de)}function Fe(ne,Se,de){Ye(ne),Ye(Se),Ye(de);const We=s.length/3,Me=v.generateTopUV(n,s,We-3,We-2,We-1);pt(Me[0]),pt(Me[1]),pt(Me[2])}function Le(ne,Se,de,We){Ye(ne),Ye(Se),Ye(We),Ye(Se),Ye(de),Ye(We);const Me=s.length/3,xt=v.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);pt(xt[0]),pt(xt[1]),pt(xt[3]),pt(xt[1]),pt(xt[2]),pt(xt[3])}function Ye(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function pt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Vp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vc[s.type]().fromJSON(s)),new ol(n,e.options)}}const Gp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],f=e[s*3+1];return[new Ee(r,a),new Ee(o,l),new Ee(c,f)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],p=e[n*3+2],d=e[s*3],h=e[s*3+1],m=e[s*3+2],_=e[r*3],u=e[r*3+1],g=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Ee(a,1-l),new Ee(c,1-p),new Ee(d,1-m),new Ee(_,1-g)]:[new Ee(o,1-l),new Ee(f,1-p),new Ee(h,1-m),new Ee(u,1-g)]}};function Vp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class gu extends hu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gu(e.radius,e.detail)}}class Ct extends kn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,p=e/o,d=t/l,h=[],m=[],_=[],u=[];for(let g=0;g<f;g++){const v=g*d-a;for(let E=0;E<c;E++){const S=E*p-r;m.push(S,-v,0),_.push(0,0,1),u.push(E/o),u.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){const E=v+c*g,S=v+c*(g+1),T=v+1+c*(g+1),w=v+1+c*g;h.push(E,S,w),h.push(S,T,w)}this.setIndex(h),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ko extends kn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],f=[];let p=e;const d=(t-e)/s,h=new k,m=new Ee;for(let _=0;_<=s;_++){for(let u=0;u<=n;u++){const g=r+u/n*a;h.x=p*Math.cos(g),h.y=p*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),m.x=(h.x/t+1)/2,m.y=(h.y/t+1)/2,f.push(m.x,m.y)}p+=d}for(let _=0;_<s;_++){const u=_*(n+1);for(let g=0;g<n;g++){const v=g+u,E=v,S=v+n+1,T=v+n+2,w=v+1;o.push(E,S,w),o.push(S,T,w)}}this.setIndex(o),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ko(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ni extends kn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const f=[],p=new k,d=new k,h=[],m=[],_=[],u=[];for(let g=0;g<=n;g++){const v=[],E=g/n,S=a+E*o,T=e*Math.cos(S),w=Math.sqrt(e*e-T*T);let x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){const D=y/t,A=s+D*r;p.x=-w*Math.cos(A),p.y=T,p.z=w*Math.sin(A),m.push(p.x,p.y,p.z),d.copy(p).normalize(),_.push(d.x,d.y,d.z),u.push(D+x,1-E),v.push(c++)}f.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){const E=f[g][v+1],S=f[g][v],T=f[g+1][v],w=f[g+1][v+1];(g!==0||a>0)&&h.push(E,S,w),(g!==n-1||l<Math.PI)&&h.push(S,T,w)}this.setIndex(h),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wi extends kn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],f=[],p=[],d=new k,h=new k,m=new k;for(let _=0;_<=n;_++){const u=a+_/n*o;for(let g=0;g<=s;g++){const v=g/s*r;h.x=(e+t*Math.cos(u))*Math.cos(v),h.y=(e+t*Math.cos(u))*Math.sin(v),h.z=t*Math.sin(u),c.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(h,d).normalize(),f.push(m.x,m.y,m.z),p.push(g/s),p.push(_/n)}}for(let _=1;_<=n;_++)for(let u=1;u<=s;u++){const g=(s+1)*_+u-1,v=(s+1)*(_-1)+u-1,E=(s+1)*(_-1)+u,S=(s+1)*_+u;l.push(g,v,S),l.push(v,E,S)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Fr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(bf(s))s.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bf(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ai(i){const e={};for(let t=0;t<i.length;t++){const n=Fr(i[t]);for(const s in n)e[s]=n[s]}return e}function bf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function td(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Yt.workingColorSpace}const nd={clone:Fr,merge:ai};var Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ns extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=Wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _n().fromArray(s.value);break;case"m3":this.uniforms[n].value=new It().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Yp extends ns{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ce extends zr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pi extends ce{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Zp extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $p extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class xu extends Qn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Kp extends xu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Wl=new rn,Ef=new k,Tf=new k;class id{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ia,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new _n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ef),Tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Pa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const bo=new k,Eo=new Br,Zi=new k;class sd extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bo,Eo,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,Eo,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bo,Eo,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,Eo,Zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Ls=new k,Af=new Ee,Rf=new Ee;class bi extends sd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=La*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return La*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,Af,Rf),t.subVectors(Rf,Af)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Jp extends id{constructor(){super(new bi(90,1,.5,500)),this.isPointLightShadow=!0}}class Qp extends xu{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class vu extends sd{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class jp extends id{constructor(){super(new vu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cf extends xu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qn.DEFAULT_UP),this.updateMatrix(),this.target=new Qn,this.shadow=new jp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const wr=-90,br=1;class _u extends Qn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bi(wr,br,e,t);s.layers=this.layers,this.add(s);const r=new bi(wr,br,e,t);r.layers=this.layers,this.add(r);const a=new bi(wr,br,e,t);a.layers=this.layers,this.add(a);const o=new bi(wr,br,e,t);o.layers=this.layers,this.add(o);const l=new bi(wr,br,e,t);l.layers=this.layers,this.add(l);const c=new bi(wr,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,d,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class em extends bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Pf(i,e,t,n){const s=tm(n);switch(t){case Rh:return i*e;case sl:return i*e/s.components*s.byteLength;case iu:return i*e/s.components*s.byteLength;case nr:return i*e*2/s.components*s.byteLength;case su:return i*e*2/s.components*s.byteLength;case Ch:return i*e*3/s.components*s.byteLength;case ji:return i*e*4/s.components*s.byteLength;case ru:return i*e*4/s.components*s.byteLength;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:case pc:return Math.max(i,16)*Math.max(e,8)/4;case fc:case dc:return Math.max(i,8)*Math.max(e,8)/2;case mc:case gc:case vc:case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xc:case Ho:case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Fc:case Oc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Go:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tm(i){switch(i){case _i:case bh:return{byteLength:1,components:1};case Ca:case Eh:case Gi:return{byteLength:2,components:1};case tu:case nu:return{byteLength:2,components:4};case ts:case eu:case Ei:return{byteLength:4,components:1};case Th:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qc}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qc);function rd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nm(i){const e=new WeakMap;function t(l,c){const f=l.array,p=l.usage,d=f.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,f,p),l.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:h,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){const p=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,p);else{d.sort(s);let h=0;for(let m=1;m<d.length;m++){const _=d[h],u=d[m];u.start<=_.start+_.count+1?_.count=Math.max(_.count,u.start+u.count-_.start):(++h,d[h]=u)}d.length=h+1;for(let m=0,_=d.length;m<_;m++){const u=d[m];i.bufferSubData(f,u.start*p.BYTES_PER_ELEMENT,p,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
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
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zm=`#ifdef USE_ANISOTROPY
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
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,eg=`uniform sampler2D dfgLUT;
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
}`,tg=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`#ifdef USE_MORPHTARGETS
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
#endif`,_g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform float backgroundBlurriness;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
}`,ux=`#define DISTANCE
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
}`,fx=`#define DISTANCE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,vx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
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
}`,Sx=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,yx=`#define NORMAL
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
}`,wx=`#define NORMAL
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
}`,bx=`#define PHONG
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
}`,Ex=`#define PHONG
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Px=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Nx=`uniform float rotation;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:im,alphahash_pars_fragment:sm,alphamap_fragment:rm,alphamap_pars_fragment:am,alphatest_fragment:om,alphatest_pars_fragment:lm,aomap_fragment:cm,aomap_pars_fragment:um,batching_pars_vertex:fm,batching_vertex:hm,begin_vertex:dm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:xm,clipping_planes_fragment:vm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:Mm,color_fragment:ym,color_pars_fragment:wm,color_pars_vertex:bm,color_vertex:Em,common:Tm,defaultnormal_vertex:Am,displacementmap_pars_vertex:Rm,displacementmap_vertex:Cm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Lm,colorspace_fragment:Im,colorspace_pars_fragment:Dm,envmap_fragment:Nm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:Zm,envmap_vertex:Bm,fog_vertex:zm,fog_pars_vertex:km,fog_fragment:Hm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Vm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:qm,lights_pars_begin:Ym,lights_toon_fragment:$m,lights_toon_pars_fragment:Km,lights_phong_fragment:Jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:jm,lights_physical_pars_fragment:eg,lights_fragment_begin:tg,lights_fragment_maps:ng,lights_fragment_end:ig,lightprobes_pars_fragment:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:ag,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:lg,map_fragment:cg,map_pars_fragment:ug,map_particle_fragment:fg,map_particle_pars_fragment:hg,metalnessmap_fragment:dg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:xg,morphtarget_pars_vertex:vg,morphtarget_vertex:_g,normal_fragment_begin:Sg,normal_fragment_maps:Mg,normal_pars_fragment:yg,normal_pars_vertex:wg,normal_vertex:bg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Pg,packing:Lg,premultiplied_alpha_fragment:Ig,project_vertex:Dg,dithering_fragment:Ng,dithering_pars_fragment:Ug,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:zg,shadowmap_vertex:kg,shadowmask_pars_fragment:Hg,skinbase_vertex:Gg,skinning_pars_vertex:Vg,skinning_vertex:Wg,skinnormal_vertex:Xg,specularmap_fragment:qg,specularmap_pars_fragment:Yg,tonemapping_fragment:Zg,tonemapping_pars_fragment:$g,transmission_fragment:Kg,transmission_pars_fragment:Jg,uv_pars_fragment:Qg,uv_pars_vertex:jg,uv_vertex:ex,worldpos_vertex:tx,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ax,cube_frag:ox,depth_vert:lx,depth_frag:cx,distance_vert:ux,distance_frag:fx,equirect_vert:hx,equirect_frag:dx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:xx,meshlambert_vert:vx,meshlambert_frag:_x,meshmatcap_vert:Sx,meshmatcap_frag:Mx,meshnormal_vert:yx,meshnormal_frag:wx,meshphong_vert:bx,meshphong_frag:Ex,meshphysical_vert:Tx,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Px,points_frag:Lx,shadow_vert:Ix,shadow_frag:Dx,sprite_vert:Nx,sprite_frag:Ux};class Su extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ge(5,5,5),r=new ns({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ii,blending:Lr});r.uniforms.tEquirect.value=t;const a=new P(s,r),o=t.minFilter;return t.minFilter===tr&&(t.minFilter=hi),new _u(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class ad{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _u(1,10,null),this._boxMesh=new P(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Hs||e.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Jo(i,e,t){return new Su(i,{minFilter:tr,generateMipmaps:e,type:Gi,colorSpace:Vo,depthBuffer:t})}function kr(i,e,t){return new ns({name:i,uniforms:e,vertexShader:zt.cube_vert,fragmentShader:t,side:ii,blending:Lr,depthTest:!1,depthWrite:!1})}function Lf(i){return kr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function If(i){return kr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Fx=256,Df=256,Ox=512;class Bx{constructor(e){this._cubeMapGenerator=new ad(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yo(6/r),16),Fx),o=Math.min(2*a,Df),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Jo(a,!1,!1),n.texture.minFilter=hi);const p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=zx());const d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Hs||e.mapping===er?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Yo(s),Df),Ox);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function zx(){return kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Xe={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},Ki={basic:{uniforms:ai([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:ai([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:ai([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:ai([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:ai([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:ai([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:ai([Xe.points,Xe.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:ai([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:ai([Xe.common,Xe.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:ai([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:ai([Xe.sprite,Xe.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:ai([Xe.common,Xe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:ai([Xe.lights,Xe.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Ki.physical={uniforms:ai([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const To={r:0,b:0,g:0},kx=new rn,od=new It;od.set(-1,0,0,0,1,0,0,0,1);function Hx(i,e,t,n,s,r){const a=new ht(0);let o=s===!0?0:1,l,c,f=null,p=0,d=null,h=new WeakMap,m=null;function _(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){const x=w.mapping;(x===Hs||x===er||x===Io||x===Do)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=u(T):w=e.get(w)}return w}function u(T){const w=T.background;let x=h.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},h.set(T,x));const y=T.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==y){const D=w.image;if(!(D&&(w.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new Bx(i)),x.renderTarget=m.fromTexture(w,y,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(T){let w=!1;const x=_(T);x===null?E(a,o):x&&x.isColor&&(E(x,1),w=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,w){const x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new P(new Ge(1,1,1),new ns({name:"BackgroundCubeMaterial",uniforms:Fr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=Yt.getTransfer(x.colorSpace)!==nn,(f!==x||p!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,p=x.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new P(new Ct(2,2),new ns({name:"BackgroundMaterial",uniforms:Fr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(x.colorSpace)!==nn,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||p!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,p=x.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,w){T.getRGB(To,td(i)),t.buffers.color.setClear(To.r,To.g,To.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:g,addToRenderList:v,dispose:S}}function Gx(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(L,U,I,F,V){let ee=!1;const W=p(L,F,I,U);r!==W&&(r=W,c(r.object)),ee=h(L,F,I,V),ee&&m(L,F,I,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,S(L,U,I,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function p(L,U,I,F){const V=F.wireframe===!0;let ee=n[U.id];ee===void 0&&(ee={},n[U.id]=ee);const W=L.isInstancedMesh===!0?L.id:0;let re=ee[W];re===void 0&&(re={},ee[W]=re);let J=re[I.id];J===void 0&&(J={},re[I.id]=J);let oe=J[V];return oe===void 0&&(oe=d(l()),J[V]=oe),oe}function d(L){const U=[],I=[],F=[];for(let V=0;V<t;V++)U[V]=0,I[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:F,object:L,attributes:{},index:null}}function h(L,U,I,F){const V=r.attributes,ee=U.attributes;let W=0;const re=I.getAttributes();for(const J in re)if(re[J].location>=0){const Te=V[J];let Ve=ee[J];if(Ve===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(Ve=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(Ve=L.instanceColor)),Te===void 0||Te.attribute!==Ve||Ve&&Te.data!==Ve.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function m(L,U,I,F){const V={},ee=U.attributes;let W=0;const re=I.getAttributes();for(const J in re)if(re[J].location>=0){let Te=ee[J];Te===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(Te=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(Te=L.instanceColor));const Ve={};Ve.attribute=Te,Te&&Te.data&&(Ve.data=Te.data),V[J]=Ve,W++}r.attributes=V,r.attributesNum=W,r.index=F}function _(){const L=r.newAttributes;for(let U=0,I=L.length;U<I;U++)L[U]=0}function u(L){g(L,0)}function g(L,U){const I=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;I[L]=1,F[L]===0&&(i.enableVertexAttribArray(L),F[L]=1),V[L]!==U&&(i.vertexAttribDivisor(L,U),V[L]=U)}function v(){const L=r.newAttributes,U=r.enabledAttributes;for(let I=0,F=U.length;I<F;I++)U[I]!==L[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function E(L,U,I,F,V,ee,W){W===!0?i.vertexAttribIPointer(L,U,I,V,ee):i.vertexAttribPointer(L,U,I,F,V,ee)}function S(L,U,I,F){_();const V=F.attributes,ee=I.getAttributes(),W=U.defaultAttributeValues;for(const re in ee){const J=ee[re];if(J.location>=0){let oe=V[re];if(oe===void 0&&(re==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),re==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor)),oe!==void 0){const Te=oe.normalized,Ve=oe.itemSize,dt=e.get(oe);if(dt===void 0)continue;const te=dt.buffer,he=dt.type,qe=dt.bytesPerElement,ot=he===i.INT||he===i.UNSIGNED_INT||oe.gpuType===eu;if(oe.isInterleavedBufferAttribute){const Ue=oe.data,lt=Ue.isInterleavedBuffer===!0?Ue.stride:Ue.itemSize,Fe=oe.offset;if(Ue.isInstancedInterleavedBuffer||Ue.isInstancedBufferAttribute){for(let Le=0;Le<J.locationSize;Le++)g(J.location+Le,Ue.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let Le=0;Le<J.locationSize;Le++)u(J.location+Le);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Le=0;Le<J.locationSize;Le++)E(J.location+Le,Ve/J.locationSize,he,Te,lt*qe,(Fe+Ve/J.locationSize*Le)*qe,ot)}else{if(oe.isInstancedBufferAttribute){for(let Ue=0;Ue<J.locationSize;Ue++)g(J.location+Ue,oe.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ue=0;Ue<J.locationSize;Ue++)u(J.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Ue=0;Ue<J.locationSize;Ue++)E(J.location+Ue,Ve/J.locationSize,he,Te,Ve*qe,Ve/J.locationSize*Ue*qe,ot)}}else if(W!==void 0){const Te=W[re];if(Te!==void 0)switch(Te.length){case 2:i.vertexAttrib2fv(J.location,Te);break;case 3:i.vertexAttrib3fv(J.location,Te);break;case 4:i.vertexAttrib4fv(J.location,Te);break;default:i.vertexAttrib1fv(J.location,Te)}}}}v()}function T(){D();for(const L in n){const U=n[L];for(const I in U){const F=U[I];for(const V in F){const ee=F[V];for(const W in ee)f(ee[W].object),delete ee[W];delete F[V]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;const U=n[L.id];for(const I in U){const F=U[I];for(const V in F){const ee=F[V];for(const W in ee)f(ee[W].object),delete ee[W];delete F[V]}}delete n[L.id]}function x(L){for(const U in n){const I=n[U];for(const F in I){const V=I[F];if(V[L.id]===void 0)continue;const ee=V[L.id];for(const W in ee)f(ee[W].object),delete ee[W];delete V[L.id]}}}function y(L){for(const U in n){const I=n[U],F=L.isInstancedMesh===!0?L.id:0,V=I[F];if(V!==void 0){for(const ee in V){const W=V[ee];for(const re in W)f(W[re].object),delete W[re];delete V[ee]}delete I[F],Object.keys(I).length===0&&delete n[U]}}}function D(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:u,disableUnusedAttributes:v}}function Vx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let h=0;h<f;h++)d+=c[h];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ji&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const y=x===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==_i&&x!==Ei&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(Rt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:u,maxAttributes:g,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:S,maxSamples:T,samples:w}}function Xx(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Is,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){const h=p.length!==0||d||n!==0||s;return s=d,n=p.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=f(p,d,0)},this.setState=function(p,d,h){const m=p.clippingPlanes,_=p.clipIntersection,u=p.clipShadows,g=i.get(p);if(!s||m===null||m.length===0||r&&!u)r?f(null):c();else{const v=r?0:n,E=v*4;let S=g.clippingState||null;l.value=S,S=f(m,d,E,h);for(let T=0;T!==E;++T)S[T]=t[T];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,d,h,m){const _=p!==null?p.length:0;let u=null;if(_!==0){if(u=l.value,m!==!0||u===null){const g=h+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(u===null||u.length<g)&&(u=new Float32Array(g));for(let E=0,S=h;E!==_;++E,S+=4)a.copy(p[E]).applyMatrix4(v,o),a.normal.toArray(u,S),u[S+3]=a.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,u}}const Nf=256,qx=3,Yx=20,ld=256,cd=16,Zx=3,$x=new k,Kx=new ht;class Fa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ad(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=$x}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Kx));const u=new _u(n,s,f);return u.position.copy(o),u.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=m,e.background=_,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nf,Yo(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===er?this._setSize(e.image.length===0?Nf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Jo(e,!1,!1),n=Math.log2(e)-qx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jx(),this._integrationMaterial=Qx());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cd);for(let a=0;a<=n;a++){const o=Fa.lodToRoughness(a,n);if(a>n-Zx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jx());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function Jx(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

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
	`)}function Qx(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function jx(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yx}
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
	`)}function e1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===Io||h===Do)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new Su(m.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,m=h===Io||h===Do,_=h===Hs||h===er;if(m||_){let u=t.get(d);const g=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Fa(i)),u=m?n.fromEquirectangular(d,u):n.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),u.texture;if(u!==void 0)return u.texture;{const v=d.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Fa(i)),u=m?n.fromEquirectangular(d):n.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),d.addEventListener("dispose",f),u.texture):null}}}return d}function o(d,h){return h===Io?d.mapping=Hs:h===Do&&(d.mapping=er),d}function l(d){let h=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&h++;return h===m}function c(d){const h=d.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function f(d){const h=d.target;h.removeEventListener("dispose",f);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function t1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ti("WebGLRenderer: "+n+" extension not supported."),s}}}function n1(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const u in m.attributes)e.remove(m.attributes[u]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function f(m){const _=m.attributes;for(const u in _)e.update(_[u],i.ARRAY_BUFFER)}function p(m){const _=m.index,u=m.attributes.position;let g=0;if(u===void 0)return;const v=_!==null?_.count:u.count-1,E=u.count>=65535?kh:zh,S=new E(Math.ceil(v/3)*6,1),T=S.array;if(_!==null){const x=_.array;g=_.version;for(let y=0,D=0;y<v;y+=3){const A=x[y+0],L=x[y+1],U=x[y+2];T[D++]=A,T[D++]=L,T[D++]=L,T[D++]=U,T[D++]=U,T[D++]=A}}else{g=u.version;for(let x=0,y=0;x<v;x+=3){const D=x+0,A=x+1,L=x+2;T[y++]=D,T[y++]=A,T[y++]=A,T[y++]=L,T[y++]=L,T[y++]=D}}S.version=g;const w=r.get(m);w&&e.remove(w),r.set(m,S)}function d(m){const _=r.get(m);if(_){const u=m.index;u!==null&&_.version<u.version&&p(m)}else p(m);return r.get(m)}function h(){for(const m in s){const _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:f,getWireframeAttribute:d,dispose:h}}function i1(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function c(p,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,p*a,h),t.update(d,n,h))}function f(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,h);let _=0;for(let u=0;u<h;u++)_+=d[u];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function s1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function r1(i,e,t){const n=new WeakMap,s=new _n;function r(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0;let d=n.get(o);if(d===void 0||d.count!==p){let A=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",A)};var h=A;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,u=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let S=0;m===!0&&(S=1),_===!0&&(S=2),u===!0&&(S=3);let T=o.attributes.position.count*S,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const x=new Float32Array(T*w*4*p),y=new Uh(x,T,w,p);y.type=Ei,y.needsUpdate=!0;const D=S*4;for(let L=0;L<p;L++){const U=g[L],I=v[L],F=E[L],V=T*w*4*L;for(let ee=0;ee<U.count;ee++){const W=ee*D;m===!0&&(s.fromBufferAttribute(U,ee),x[V+W+0]=s.x,x[V+W+1]=s.y,x[V+W+2]=s.z,x[V+W+3]=0),_===!0&&(s.fromBufferAttribute(I,ee),x[V+W+4]=s.x,x[V+W+5]=s.y,x[V+W+6]=s.z,x[V+W+7]=0),u===!0&&(s.fromBufferAttribute(F,ee),x[V+W+8]=s.x,x[V+W+9]=s.y,x[V+W+10]=s.z,x[V+W+11]=F.itemSize===4?s.w:1)}}d={count:p,texture:y,size:new Ee(T,w)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let u=0;u<c.length;u++)m+=c[u];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function a1(i,e,t,n,s){let r=new WeakMap;function a(c){const f=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return d}function o(){r=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}const o1={[xh]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[jc]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[Sh]:"CUSTOM_TONE_MAPPING"};function l1(i,e,t,n,s,r){const a=new ki(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const f=new kn;f.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Jt([0,2,0,0,2,0],2));const p=new Yp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new P(f,p),h=new vu(-1,1,1,-1,0,1);let m=null,_=null,u=!1,g,v=null,E=[],S=!1,T=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let y=0;y<E.length;y++){const D=E[y];D.setSize&&D.setSize(w,x)}},this.setEffects=function(w){E=w,S=E.length>0&&E[0].isRenderPass===!0;const x=a.width,y=a.height;E.length>0&&o===null&&(o=new ki(x,y,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),l=new ki(x,y,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));const D=s===!0&&E.some(A=>A.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Nr(x,y),r===!0&&(c.format=ms,c.type=Dr)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let A=0;A<E.length;A++){const L=E[A];L.setSize&&L.setSize(x,y),D&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,x){if(u||w.toneMapping===vs&&E.length===0)return!1;if(v=x,x!==null){const y=x.width,D=x.height;(a.width!==y||a.height!==D)&&this.setSize(y,D)}return S===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=vs,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=g,u=!0;const x=performance.now(),y=(x-T)/1e3;T=x;let D=a,A=o;for(let L=0;L<E.length;L++){const U=E[L];U.enabled!==!1&&(U.render(w,A,D,y),U.needsSwap!==!1&&(D=A,A=A===o?l:o))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,p.defines={},Yt.getTransfer(m)===nn&&(p.defines.SRGB_TRANSFER="");const L=o1[_];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=D.texture,w.setRenderTarget(v),w.render(d,h),v=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),p.dispose()}}const ud=new si,fd=new Nr(1,1),hd=new Xh(1),dd=new Uh,pd=new X0,md=new Vh,Uf=[],Ff=[],Of=new Float32Array(16),Bf=new Float32Array(9),zf=new Float32Array(4);function Hr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Uf[s];if(r===void 0&&(r=new Float32Array(s),Uf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ll(i,e){let t=Ff[e];t===void 0&&(t=new Int32Array(e),Ff[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function c1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function u1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;i.uniform2fv(this.addr,e),Gn(t,e)}}function f1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Hn(t,e))return;i.uniform3fv(this.addr,e),Gn(t,e)}}function h1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;i.uniform4fv(this.addr,e),Gn(t,e)}}function d1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gn(t,e)}else{if(Hn(t,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),Gn(t,n)}}function p1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gn(t,e)}else{if(Hn(t,n))return;Bf.set(n),i.uniformMatrix3fv(this.addr,!1,Bf),Gn(t,n)}}function m1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gn(t,e)}else{if(Hn(t,n))return;Of.set(n),i.uniformMatrix4fv(this.addr,!1,Of),Gn(t,n)}}function g1(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function x1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;i.uniform2iv(this.addr,e),Gn(t,e)}}function v1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;i.uniform3iv(this.addr,e),Gn(t,e)}}function _1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;i.uniform4iv(this.addr,e),Gn(t,e)}}function S1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function M1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;i.uniform2uiv(this.addr,e),Gn(t,e)}}function y1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;i.uniform3uiv(this.addr,e),Gn(t,e)}}function w1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;i.uniform4uiv(this.addr,e),Gn(t,e)}}function cl(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function b1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cl(fd):r=ud,t.setTexture2D(e||r,s)}function E1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pd,s)}function T1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cl(hd):r=md,t.setTextureCube(e||r,s)}function A1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dd,s)}function R1(i){switch(i){case 5126:return c1;case 35664:return u1;case 35665:return f1;case 35666:return h1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return x1;case 35668:case 35672:return v1;case 35669:case 35673:return _1;case 5125:return S1;case 36294:return M1;case 36295:return y1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return A1}}function C1(i,e){i.uniform1fv(this.addr,e)}function P1(i,e){const t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function L1(i,e){const t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function I1(i,e){const t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function D1(i,e){const t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function N1(i,e){const t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function U1(i,e){const t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function F1(i,e){i.uniform1iv(this.addr,e)}function O1(i,e){i.uniform2iv(this.addr,e)}function B1(i,e){i.uniform3iv(this.addr,e)}function z1(i,e){i.uniform4iv(this.addr,e)}function k1(i,e){i.uniform1uiv(this.addr,e)}function H1(i,e){i.uniform2uiv(this.addr,e)}function G1(i,e){i.uniform3uiv(this.addr,e)}function V1(i,e){i.uniform4uiv(this.addr,e)}function W1(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cl(fd):a=ud;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function X1(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pd,r[a])}function q1(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cl(hd):a=md;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Y1(i,e,t){const n=this.cache,s=e.length,r=ll(t,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||dd,r[a])}function Z1(i){switch(i){case 5126:return C1;case 35664:return P1;case 35665:return L1;case 35666:return I1;case 35674:return D1;case 35675:return N1;case 35676:return U1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return z1;case 5125:return k1;case 36294:return H1;case 36295:return G1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}class $1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=R1(t.type)}}class K1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z1(t.type)}}class J1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Xl=/(\w+)(\])?(\[|\.)?/g;function kf(i,e){i.seq.push(e),i.map[e.id]=e}function Q1(i,e,t){const n=i.name,s=n.length;for(Xl.lastIndex=0;;){const r=Xl.exec(n),a=Xl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kf(t,c===void 0?new $1(o,i,e):new K1(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new J1(o),kf(t,p)),t=p}}}class Bo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Q1(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Hf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const j1=37297;let ev=0;function tv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Gf=new It;function nv(i){Yt._getMatrix(Gf,Yt.workingColorSpace,i);const e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(Yt.getTransfer(i)){case Wo:return[e,"LinearTransferOETF"];case nn:return[e,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+tv(i.getShaderSource(e),o)}else return r}function iv(i,e){const t=nv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const sv={[xh]:"Linear",[vh]:"Reinhard",[_h]:"Cineon",[jc]:"ACESFilmic",[Mh]:"AgX",[yh]:"Neutral",[Sh]:"Custom"};function rv(i,e){const t=sv[e];return t===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ao=new k;function av(){Yt.getLuminanceCoefficients(Ao);const i=Ao.x.toFixed(4),e=Ao.y.toFixed(4),t=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function lv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _a(i){return i!==""}function Wf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(uv,fv)}function fv(i,e){const t=zt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qc(t)}const hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(hv,dv)}function dv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const pv={[Ma]:"SHADOWMAP_TYPE_PCF",[xa]:"SHADOWMAP_TYPE_VSM"};function mv(i){return pv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const gv={[er]:"ENVMAP_MODE_REFRACTION"};function xv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vv={[gh]:"ENVMAP_BLENDING_MULTIPLY",[c0]:"ENVMAP_BLENDING_MIX",[u0]:"ENVMAP_BLENDING_ADD"};function _v(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vv[i.combine]||"ENVMAP_BLENDING_NONE"}function Sv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=mv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=xv(t),p=_v(t),d=ov(t),h=lv(r),m=s.createProgram();let _,u,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(_a).join(`
`),_.length>0&&(_+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(_a).join(`
`),u.length>0&&(u+=`
`)):(_=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),u=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vs?"#define TONE_MAPPING":"",t.toneMapping!==vs?zt.tonemapping_pars_fragment:"",t.toneMapping!==vs?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,iv("linearToOutputTexel",t.outputColorSpace),av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),a=qc(a),a=Wf(a,t),a=Xf(a,t),o=qc(o),o=Wf(o,t),o=Xf(o,t),a=qf(a),o=qf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,u=["#define varying in",t.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const v=g+_+a,E=g+u+o,S=Hf(s,s.VERTEX_SHADER,v),T=Hf(s,s.FRAGMENT_SHADER,E);s.attachShader(m,S),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(A){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(T)||"",F=L.trim(),V=U.trim(),ee=I.trim();let W=!0,re=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,T);else{const J=Vf(s,S,"vertex"),oe=Vf(s,T,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+J+`
`+oe)}else F!==""?Rt("WebGLProgram: Program Info Log:",F):(V===""||ee==="")&&(re=!1);re&&(A.diagnostics={runnable:W,programLog:F,vertexShader:{log:V,prefix:_},fragmentShader:{log:ee,prefix:u}})}s.deleteShader(S),s.deleteShader(T),x=new Bo(s,m),y=cv(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,j1)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ev++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}let Mv=0;class yv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new wv(e),t.set(e,n)),n}}class wv{constructor(e){this.id=Mv++,this.code=e,this.usedTimes=0}}function bv(i){return i===nr||i===Ho||i===Go}function Ev(i,e,t,n,s,r){const a=new Fh,o=new yv,l=new Set,c=[],f=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,y,D,A,L,U){const I=A.fog,F=L.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,ee=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||V,ee),re=d[x.type];let J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&Rt("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));const oe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Te=oe!==void 0?oe.length:0;let Ve=0;F.morphAttributes.position!==void 0&&(Ve=1),F.morphAttributes.normal!==void 0&&(Ve=2),F.morphAttributes.color!==void 0&&(Ve=3);let dt,te,he,qe;if(re){const ke=Ki[re];dt=ke.vertexShader,te=ke.fragmentShader}else{dt=x.vertexShader,te=x.fragmentShader;const ke=o.getVertexShaderStage(x),Lt=o.getFragmentShaderStage(x);o.update(x,ke,Lt),he=ke.id,qe=Lt.id}const ot=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),lt=L.isInstancedMesh===!0,Fe=L.isBatchedMesh===!0,Le=!!x.map,Ye=!!x.matcap,pt=!!W,ne=pt&&W.isPMREMTexture===!0,Se=!!x.aoMap,de=!!x.lightMap,We=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,xt=!!x.displacementMap,Qe=!!x.emissiveMap,Tt=!!x.metalnessMap,Ut=!!x.roughnessMap,Wt=x.anisotropy>0,B=x.clearcoat>0,hn=x.diffuseRoughness>0,yt=x.dispersion>0,jt=x.retroreflectivity>0,be=x.iridescence>0,dn=x.sheen>0,ut=x.transmission>0,St=Wt&&!!x.anisotropyMap,C=B&&!!x.clearcoatMap,M=B&&!!x.clearcoatNormalMap,X=B&&!!x.clearcoatRoughnessMap,ge=hn&&!!x.diffuseRoughnessMap,ae=be&&!!x.iridescenceMap,Ae=be&&!!x.iridescenceThicknessMap,De=dn&&!!x.sheenColorMap,ie=dn&&!!x.sheenRoughnessMap,se=!!x.specularMap,Ie=!!x.specularColorMap,Ke=!!x.specularIntensityMap,N=ut&&!!x.transmissionMap,K=ut&&!!x.thicknessMap,pe=!!x.gradientMap,we=!!x.alphaMap,Oe=x.alphaTest>0,ze=!!x.alphaHash,mt=!!x.extensions;let xe=vs;x.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(xe=i.toneMapping);const Pt=ne?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,st={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:dt,fragmentShader:te,defines:x.defines,customVertexShaderID:he,customFragmentShaderID:qe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:Fe,batchingColor:Fe&&L._colorsTexture!==null,instancing:lt,instancingColor:lt&&L.instanceColor!==null,instancingMorph:lt&&L.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:Ye,envMap:pt,envMapMode:pt&&W.mapping,envMapPMREM:ne,envMapMaxLod:ne?Pt.length-1:null,envMapSize:ne?Pt[0].width:null,aoMap:Se,lightMap:de,bumpMap:We,normalMap:Me,displacementMap:xt,emissiveMap:Qe,normalMapObjectSpace:Me&&x.normalMapType===d0,normalMapTangentSpace:Me&&x.normalMapType===Hc,packedNormalMap:Me&&x.normalMapType===Hc&&bv(x.normalMap.format),metalnessMap:Tt,roughnessMap:Ut,anisotropy:Wt,anisotropyMap:St,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:X,diffuseRoughness:hn,diffuseRoughnessMap:ge,dispersion:yt,retroreflection:jt,iridescence:be,iridescenceMap:ae,iridescenceThicknessMap:Ae,sheen:dn,sheenColorMap:De,sheenRoughnessMap:ie,specularMap:se,specularColorMap:Ie,specularIntensityMap:Ke,transmission:ut,transmissionMap:N,thicknessMap:K,gradientMap:pe,opaque:x.transparent===!1&&x.blending===ya&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Oe,alphaHash:ze,combine:x.combine,mapUv:Le&&h(x.map.channel),aoMapUv:Se&&h(x.aoMap.channel),lightMapUv:de&&h(x.lightMap.channel),bumpMapUv:We&&h(x.bumpMap.channel),normalMapUv:Me&&h(x.normalMap.channel),displacementMapUv:xt&&h(x.displacementMap.channel),emissiveMapUv:Qe&&h(x.emissiveMap.channel),metalnessMapUv:Tt&&h(x.metalnessMap.channel),roughnessMapUv:Ut&&h(x.roughnessMap.channel),anisotropyMapUv:St&&h(x.anisotropyMap.channel),clearcoatMapUv:C&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:De&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&h(x.sheenRoughnessMap.channel),specularMapUv:se&&h(x.specularMap.channel),specularColorMapUv:Ie&&h(x.specularColorMap.channel),specularIntensityMapUv:Ke&&h(x.specularIntensityMap.channel),transmissionMapUv:N&&h(x.transmissionMap.channel),thicknessMapUv:K&&h(x.thicknessMap.channel),alphaMapUv:we&&h(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Me||Wt),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Le||we),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ue,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Ve,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&Yt.getTransfer(x.map.colorSpace)===nn,decodeVideoTextureEmissive:Qe&&x.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(x.emissiveMap.colorSpace)===nn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Dn,flipSided:x.side===ii,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:mt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&x.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function _(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)y.push(D),y.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(u(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function u(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const y=d[x.type];let D;if(y){const A=Ki[y];D=nd.clone(A.uniforms)}else D=x.uniforms;return D}function E(x,y){let D=f.get(y);return D!==void 0?++D.usedTimes:(D=new Sv(i,y,x,s),c.push(D),f.set(y,D)),D}function S(x){if(--x.usedTimes===0){const y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:w}}function Tv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Av(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $f(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,m,_,u,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:u,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=m,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=u,v.group=g),e++,v}function l(d,h,m,_,u,g,v){v.reversedDepth===!0&&(u=-u);const E=o(d,h,m,_,u,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(d,h,m,_,u,g){const v=o(d,h,m,_,u,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function f(d,h){t.length>1&&t.sort(d||Av),n.length>1&&n.sort(h||Zf),s.length>1&&s.sort(h||Zf)}function p(){for(let d=e,h=i.length;d<h;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:f}}function Rv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new $f,i.set(n,[a])):s>=r.length?(a=new $f,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new ht};break;case"SpotLight":t={position:new k,direction:new k,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Pv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Lv=0;function Iv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dv(i){const e=new Cv,t=Pv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new rn,a=new rn;function o(c){let f=0,p=0,d=0,h=0,m=0,_=0,u=0,g=0,v=0,E=0,S=0,T=0,w=0,x=0,y=0,D=0;c.sort(Iv);for(let L=0,U=c.length;L<U;L++){const I=c[L],F=I.color,V=I.intensity,ee=I.distance;let W=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===nr?W=I.shadow.map.texture:W=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=F.r*V,p+=F.g*V,d+=F.b*V;else if(I.isSunLight){const re=e.get(I);if(re.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const J=I.shadow,oe=t.get(I);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[m]=oe,n.sunShadowMap[m]=W;const Te=J.getViewportCount();for(let Ve=0;Ve<Te;Ve++)n.sunShadowMatrix[_+Ve]=J.getMatrix(Ve),n.sunShadowCascade[_+Ve]=J._cascadeData[Ve];_+=Te,m++}n.sun[h]=re,h++}else if(I.isDirectionalLight){const re=e.get(I);if(re.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const J=I.shadow,oe=t.get(I);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,n.directionalShadow[u]=oe,n.directionalShadowMap[u]=W,n.directionalShadowMatrix[u]=I.shadow.matrix,T++}n.directional[u]=re,u++}else if(I.isSpotLight){const re=e.get(I);re.position.setFromMatrixPosition(I.matrixWorld),re.color.copy(F).multiplyScalar(V),re.distance=ee,re.coneCos=Math.cos(I.angle),re.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),re.decay=I.decay,n.spot[v]=re;const J=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,J.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[v]=J.matrix,I.castShadow){const oe=t.get(I);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,n.spotShadow[v]=oe,n.spotShadowMap[v]=W,x++}v++}else if(I.isRectAreaLight){const re=e.get(I);re.color.copy(F).multiplyScalar(V),re.halfWidth.set(I.width*.5,0,0),re.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=re,E++}else if(I.isPointLight){const re=e.get(I);if(re.color.copy(I.color).multiplyScalar(I.intensity),re.distance=I.distance,re.decay=I.decay,I.castShadow){const J=I.shadow,oe=t.get(I);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,oe.shadowCameraNear=J.camera.near,oe.shadowCameraFar=J.camera.far,n.pointShadow[g]=oe,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=re,g++}else if(I.isHemisphereLight){const re=e.get(I);re.skyColor.copy(I.color).multiplyScalar(V),re.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[S]=re,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=d;const A=n.hash;(A.sunLength!==h||A.directionalLength!==u||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==E||A.hemiLength!==S||A.numSunShadows!==m||A.numDirectionalShadows!==T||A.numPointShadows!==w||A.numSpotShadows!==x||A.numSpotMaps!==y)&&(n.sun.length=h,n.directional.length=u,n.spot.length=v,n.rectArea.length=E,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,A.sunLength=h,A.directionalLength=u,A.pointLength=g,A.spotLength=v,A.rectAreaLength=E,A.hemiLength=S,A.numSunShadows=m,A.numDirectionalShadows=T,A.numPointShadows=w,A.numSpotShadows=x,A.numSpotMaps=y,n.version=Lv++)}function l(c,f){let p=0,d=0,h=0,m=0,_=0,u=0;const g=f.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){const S=c[v];if(S.isSunLight){const T=n.sun[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),p++}else if(S.isDirectionalLight){const T=n.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(S.isSpotLight){const T=n.spot[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const T=n.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const T=n.point[h];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){const T=n.hemi[u];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),u++}}}return{setup:o,setupView:l,state:n}}function Kf(i){const e=new Dv(i),t=[],n=[],s=[];function r(p){f.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Nv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Kf(i),e.set(s,[o])):r>=a.length?(o=new Kf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Uv=`void main() {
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
}`,Ov=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Bv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Jf=new rn,ca=new k,ql=new k;function zv(i,e,t){let n=new Ia;const s=new Ee,r=new Ee,a=new _n,o=new Zp,l=new $p,c={},f=t.maxTextureSize,p={[Ss]:ii,[ii]:Ss,[Dn]:Dn},d=new ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Uv,fragmentShader:Fv}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const m=new kn;m.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new P(m,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let g=this.type;this.render=function(w,x,y){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||w.length===0)return;this.type===Wd&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ma);const D=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Lr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=g!==this.type;I&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=w.length;F<V;F++){const ee=w[F],W=ee.shadow;if(W===void 0){Rt("WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const re=W.getFrameExtents();s.multiply(re),r.copy(W.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/re.x),s.x=r.x*re.x,W.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/re.y),s.y=r.y*re.y,W.mapSize.y=r.y));const J=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=J,W.map===null||I===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===xa){if(ee.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new ki(s.x,s.y,{format:nr,type:Gi,minFilter:hi,magFilter:hi,generateMipmaps:!1}),W.map.texture.name=ee.name+".shadowMap",W.map.depthTexture=new Nr(s.x,s.y,Ei),W.map.depthTexture.name=ee.name+".shadowMapDepth",W.map.depthTexture.format=ys,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=An,W.map.depthTexture.magFilter=An}else ee.isPointLight?(W.map=new Su(s.x),W.map.depthTexture=new Xh(s.x,ts)):(W.map=new ki(s.x,s.y),W.map.depthTexture=new Nr(s.x,s.y,ts)),W.map.depthTexture.name=ee.name+".shadowMap",W.map.depthTexture.format=ys,this.type===Ma?(W.map.depthTexture.compareFunction=J?Lh:Ph,W.map.depthTexture.minFilter=hi,W.map.depthTexture.magFilter=hi):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=An,W.map.depthTexture.magFilter=An);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const oe=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();ee.isPointLight!==!0&&W.updateMatrices(ee,y);const Te=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:y.layers;for(let Ve=0;Ve<oe;Ve++){const dt=W.getCamera(Ve);if(ee.isPointLight){const te=W.camera,he=W.matrix,qe=ee.distance||te.far;qe!==te.far&&(te.far=qe,te.updateProjectionMatrix()),ca.setFromMatrixPosition(ee.matrixWorld),te.position.copy(ca),ql.copy(te.position),ql.add(Ov[Ve]),te.up.copy(Bv[Ve]),te.lookAt(ql),te.updateMatrixWorld(),he.makeTranslation(-ca.x,-ca.y,-ca.z),Jf.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Jf,te.coordinateSystem,te.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Ve),i.clear();else{Ve===0&&(i.setRenderTarget(W.map),i.clear());const te=W.getViewport(Ve);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),U.viewport(a)}n=W.getFrustum(Ve),S(x,y,dt,ee,Te,this.type)}W.isPointLightShadow!==!0&&this.type===xa&&v(W,y),W.needsUpdate=!1}g=this.type,u.needsUpdate=!1,i.setRenderTarget(D,A,L)};function v(w,x){const y=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new ki(s.x,s.y,{format:nr,type:Gi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,y,d,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,y,h,_,null)}function E(w,x,y,D){let A=null;const L=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)A=L;else if(A=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=A.uuid,I=x.uuid;let F=c[U];F===void 0&&(F={},c[U]=F);let V=F[I];V===void 0&&(V=A.clone(),F[I]=V,x.addEventListener("dispose",T)),A=V}if(A.visible=x.visible,A.wireframe=x.wireframe,D===xa?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:p[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const U=i.properties.get(A);U.light=y}return A}function S(w,x,y,D,A,L){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===xa)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const F=e.update(w),V=w.material;if(Array.isArray(V)){const ee=F.groups;for(let W=0,re=ee.length;W<re;W++){const J=ee[W],oe=V[J.materialIndex];if(oe&&oe.visible){const Te=E(w,oe,D,L);w.onBeforeShadow(i,w,x,y,F,Te,J),i.renderBufferDirect(y,null,F,Te,w,J),w.onAfterShadow(i,w,x,y,F,Te,J)}}}else if(V.visible){const ee=E(w,V,D,L);w.onBeforeShadow(i,w,x,y,F,ee,null),i.renderBufferDirect(y,null,F,ee,w,null),w.onAfterShadow(i,w,x,y,F,ee,null)}}const I=w.children;for(let F=0,V=I.length;F<V;F++)S(I[F],x,y,D,A,L)}function T(w){w.target.removeEventListener("dispose",T);for(const y in c){const D=c[y],A=w.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function kv(i,e){function t(){let N=!1;const K=new _n;let pe=null;const we=new _n(0,0,0,0);return{setMask:function(Oe){pe!==Oe&&!N&&(i.colorMask(Oe,Oe,Oe,Oe),pe=Oe)},setLocked:function(Oe){N=Oe},setClear:function(Oe,ze,mt,xe,Pt){Pt===!0&&(Oe*=xe,ze*=xe,mt*=xe),K.set(Oe,ze,mt,xe),we.equals(K)===!1&&(i.clearColor(Oe,ze,mt,xe),we.copy(K))},reset:function(){N=!1,pe=null,we.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,pe=null,we=null,Oe=null;return{setReversed:function(ze){if(K!==ze){const mt=e.get("EXT_clip_control");ze?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),K=ze;const xe=Oe;Oe=null,this.setClear(xe)}},getReversed:function(){return K},setTest:function(ze){ze?Ue(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(ze){pe!==ze&&!N&&(i.depthMask(ze),pe=ze)},setFunc:function(ze){if(K&&(ze=b0[ze]),we!==ze){switch(ze){case ic:i.depthFunc(i.NEVER);break;case sc:i.depthFunc(i.ALWAYS);break;case rc:i.depthFunc(i.LESS);break;case Ra:i.depthFunc(i.LEQUAL);break;case ac:i.depthFunc(i.EQUAL);break;case oc:i.depthFunc(i.GEQUAL);break;case lc:i.depthFunc(i.GREATER);break;case cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=ze}},setLocked:function(ze){N=ze},setClear:function(ze){Oe!==ze&&(Oe=ze,K&&(ze=1-ze),i.clearDepth(ze))},reset:function(){N=!1,pe=null,we=null,Oe=null,K=!1}}}function s(){let N=!1,K=null,pe=null,we=null,Oe=null,ze=null,mt=null,xe=null,Pt=null;return{setTest:function(st){N||(st?Ue(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(st){K!==st&&!N&&(i.stencilMask(st),K=st)},setFunc:function(st,ke,Lt){(pe!==st||we!==ke||Oe!==Lt)&&(i.stencilFunc(st,ke,Lt),pe=st,we=ke,Oe=Lt)},setOp:function(st,ke,Lt){(ze!==st||mt!==ke||xe!==Lt)&&(i.stencilOp(st,ke,Lt),ze=st,mt=ke,xe=Lt)},setLocked:function(st){N=st},setClear:function(st){Pt!==st&&(i.clearStencil(st),Pt=st)},reset:function(){N=!1,K=null,pe=null,we=null,Oe=null,ze=null,mt=null,xe=null,Pt=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let f={},p={},d={},h=new WeakMap,m=[],_=null,u=!1,g=null,v=null,E=null,S=null,T=null,w=null,x=null,y=new ht(0,0,0),D=0,A=!1,L=null,U=null,I=null,F=null,V=null;const ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,re=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(J)[1]),W=re>=1):J.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),W=re>=2);let oe=null,Te={};const Ve=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),te=new _n().fromArray(Ve),he=new _n().fromArray(dt);function qe(N,K,pe,we){const Oe=new Uint8Array(4),ze=i.createTexture();i.bindTexture(N,ze),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<pe;mt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(K+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return ze}const ot={};ot[i.TEXTURE_2D]=qe(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ue(i.DEPTH_TEST),a.setFunc(Ra),Me(!1),xt(zu),Ue(i.CULL_FACE),de(Lr);function Ue(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function lt(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function Fe(N,K){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[N]===K?!1:(i.bindFramebuffer(N,K),d[N]=K,!0)}function Le(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Ye(N,K){let pe=m,we=!1;if(N){pe=h.get(K),pe===void 0&&(pe=[],h.set(K,pe));const Oe=N.textures;if(pe.length!==Oe.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,mt=Oe.length;ze<mt;ze++)pe[ze]=i.COLOR_ATTACHMENT0+ze;pe.length=Oe.length,we=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,we=!0);we&&i.drawBuffers(pe)}function pt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}const ne={[Rr]:i.FUNC_ADD,[qd]:i.FUNC_SUBTRACT,[Yd]:i.FUNC_REVERSE_SUBTRACT};ne[Zd]=i.MIN,ne[$d]=i.MAX;const Se={[Kd]:i.ZERO,[Jd]:i.ONE,[Qd]:i.SRC_COLOR,[ph]:i.SRC_ALPHA,[s0]:i.SRC_ALPHA_SATURATE,[n0]:i.DST_COLOR,[e0]:i.DST_ALPHA,[jd]:i.ONE_MINUS_SRC_COLOR,[mh]:i.ONE_MINUS_SRC_ALPHA,[i0]:i.ONE_MINUS_DST_COLOR,[t0]:i.ONE_MINUS_DST_ALPHA,[r0]:i.CONSTANT_COLOR,[a0]:i.ONE_MINUS_CONSTANT_COLOR,[o0]:i.CONSTANT_ALPHA,[l0]:i.ONE_MINUS_CONSTANT_ALPHA};function de(N,K,pe,we,Oe,ze,mt,xe,Pt,st){if(N===Lr){u===!0&&(lt(i.BLEND),u=!1);return}if(u===!1&&(Ue(i.BLEND),u=!0),N!==Xd){if(N!==g||st!==A){if((v!==Rr||T!==Rr)&&(i.blendEquation(i.FUNC_ADD),v=Rr,T=Rr),st)switch(N){case ya:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFunc(i.ONE,i.ONE);break;case ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",N);break}else switch(N){case ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ku:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hu:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",N);break}E=null,S=null,w=null,x=null,y.set(0,0,0),D=0,g=N,A=st}return}Oe=Oe||K,ze=ze||pe,mt=mt||we,(K!==v||Oe!==T)&&(i.blendEquationSeparate(ne[K],ne[Oe]),v=K,T=Oe),(pe!==E||we!==S||ze!==w||mt!==x)&&(i.blendFuncSeparate(Se[pe],Se[we],Se[ze],Se[mt]),E=pe,S=we,w=ze,x=mt),(xe.equals(y)===!1||Pt!==D)&&(i.blendColor(xe.r,xe.g,xe.b,Pt),y.copy(xe),D=Pt),g=N,A=!1}function We(N,K){N.side===Dn?lt(i.CULL_FACE):Ue(i.CULL_FACE);let pe=N.side===ii;K&&(pe=!pe),Me(pe),N.blending===ya&&N.transparent===!1?de(Lr):de(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const we=N.stencilWrite;o.setTest(we),we&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Tt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ue(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function xt(N){N!==Gd?(Ue(i.CULL_FACE),N!==U&&(N===zu?i.cullFace(i.BACK):N===Vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),U=N}function Qe(N){N!==I&&(W&&i.lineWidth(N),I=N)}function Tt(N,K,pe){N?(Ue(i.POLYGON_OFFSET_FILL),(F!==K||V!==pe)&&(F=K,V=pe,a.getReversed()&&(K=-K,pe=-pe),i.polygonOffset(K,pe))):lt(i.POLYGON_OFFSET_FILL)}function Ut(N){N?Ue(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function Wt(N){N===void 0&&(N=i.TEXTURE0+ee-1),oe!==N&&(i.activeTexture(N),oe=N)}function B(N,K,pe){pe===void 0&&(oe===null?pe=i.TEXTURE0+ee-1:pe=oe);let we=Te[pe];we===void 0&&(we={type:void 0,texture:void 0},Te[pe]=we),(we.type!==N||we.texture!==K)&&(oe!==pe&&(i.activeTexture(pe),oe=pe),i.bindTexture(N,K||ot[N]),we.type=N,we.texture=K)}function hn(){const N=Te[oe];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function yt(){try{i.compressedTexImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function jt(){try{i.compressedTexImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function be(){try{i.texSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function dn(){try{i.texSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function St(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function C(){try{i.texStorage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function M(){try{i.texStorage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function X(){try{i.texImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function ge(){try{i.texImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function ae(N){return p[N]!==void 0?p[N]:i.getParameter(N)}function Ae(N,K){p[N]!==K&&(i.pixelStorei(N,K),p[N]=K)}function De(N){te.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),te.copy(N))}function ie(N){he.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),he.copy(N))}function se(N,K){let pe=c.get(K);pe===void 0&&(pe=new WeakMap,c.set(K,pe));let we=pe.get(N);we===void 0&&(we=i.getUniformBlockIndex(K,N.name),i.uniformBlockBinding(K,we,we),pe.set(N,we))}function Ie(N,K,pe){const Oe=c.get(K).get(N);l[Oe]!==pe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Oe,pe),l[Oe]=pe)}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},oe=null,Te={},d={},l={},h=new WeakMap,m=[],_=null,u=!1,g=null,v=null,E=null,S=null,T=null,w=null,x=null,y=new ht(0,0,0),D=0,A=!1,L=null,U=null,I=null,F=null,V=null,te.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ue,disable:lt,bindFramebuffer:Fe,getBoundFramebuffer:Le,drawBuffers:Ye,useProgram:pt,setBlending:de,setMaterial:We,setFlipSided:Me,setCullFace:xt,setLineWidth:Qe,setPolygonOffset:Tt,setScissorTest:Ut,activeTexture:Wt,bindTexture:B,unbindTexture:hn,compressedTexImage2D:yt,compressedTexImage3D:jt,texImage2D:X,texImage3D:ge,pixelStorei:Ae,getParameter:ae,updateUBOMapping:se,uniformBlockBinding:Ie,texStorage2D:C,texStorage3D:M,texSubImage2D:be,texSubImage3D:dn,compressedTexSubImage2D:ut,compressedTexSubImage3D:St,scissor:De,viewport:ie,reset:Ke}}function Hv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,f=new WeakMap,p=new Set;let d;const h=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C));let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return u?new OffscreenCanvas(C,M):Xo("canvas")}function v(C,M,X){let ge=1;const ae=St(C);if((ae.width>X||ae.height>X)&&(ge=X/Math.max(ae.width,ae.height)),ge<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Ae=Math.floor(ge*ae.width),De=Math.floor(ge*ae.height);d===void 0&&(d=g(Ae,De));const ie=M?g(Ae,De):d;return ie.width=Ae,ie.height=De,ie.getContext("2d").drawImage(C,0,0,Ae,De),Rt("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Ae+"x"+De+")."),ie}else return"data"in C&&Rt("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),C;return C}function E(C){return C.type===Ei&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,M,X,ge,ae,Ae=!1){if(C!==null){if(i[C]!==void 0)return i[C];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let De;ge&&(De=e.get("EXT_texture_norm16"),De||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=M;if(M===i.RED&&(X===i.FLOAT&&(ie=i.R32F),X===i.HALF_FLOAT&&(ie=i.R16F),X===i.UNSIGNED_BYTE&&(ie=i.R8),X===i.UNSIGNED_SHORT&&De&&(ie=De.R16_EXT),X===i.SHORT&&De&&(ie=De.R16_SNORM_EXT)),M===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.R8UI),X===i.UNSIGNED_SHORT&&(ie=i.R16UI),X===i.UNSIGNED_INT&&(ie=i.R32UI),X===i.BYTE&&(ie=i.R8I),X===i.SHORT&&(ie=i.R16I),X===i.INT&&(ie=i.R32I)),M===i.RG&&(X===i.FLOAT&&(ie=i.RG32F),X===i.HALF_FLOAT&&(ie=i.RG16F),X===i.UNSIGNED_BYTE&&(ie=i.RG8),X===i.UNSIGNED_SHORT&&De&&(ie=De.RG16_EXT),X===i.SHORT&&De&&(ie=De.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RG8UI),X===i.UNSIGNED_SHORT&&(ie=i.RG16UI),X===i.UNSIGNED_INT&&(ie=i.RG32UI),X===i.BYTE&&(ie=i.RG8I),X===i.SHORT&&(ie=i.RG16I),X===i.INT&&(ie=i.RG32I)),M===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),X===i.UNSIGNED_INT&&(ie=i.RGB32UI),X===i.BYTE&&(ie=i.RGB8I),X===i.SHORT&&(ie=i.RGB16I),X===i.INT&&(ie=i.RGB32I)),M===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),X===i.UNSIGNED_INT&&(ie=i.RGBA32UI),X===i.BYTE&&(ie=i.RGBA8I),X===i.SHORT&&(ie=i.RGBA16I),X===i.INT&&(ie=i.RGBA32I)),M===i.RGB&&(X===i.UNSIGNED_SHORT&&De&&(ie=De.RGB16_EXT),X===i.SHORT&&De&&(ie=De.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),M===i.RGBA){const se=Ae?Wo:Yt.getTransfer(ae);X===i.FLOAT&&(ie=i.RGBA32F),X===i.HALF_FLOAT&&(ie=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ie=se===nn?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&De&&(ie=De.RGBA16_EXT),X===i.SHORT&&De&&(ie=De.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(C,M){let X;return C?M===null||M===ts||M===Dr?X=i.DEPTH24_STENCIL8:M===Ei?X=i.DEPTH32F_STENCIL8:M===Ca&&(X=i.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ts||M===Dr?X=i.DEPTH_COMPONENT24:M===Ei?X=i.DEPTH_COMPONENT32F:M===Ca&&(X=i.DEPTH_COMPONENT16),X}function y(C,M){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==An&&C.minFilter!==hi?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function D(C){const M=new WeakRef(C);n.get(C).__ref=M,m.add(M),_.register(C,M,M)}function A(C){const M=n.get(C).__ref;M!==void 0&&(m.delete(M),_.unregister(M))}function L(C){I(C.target)}function U(C){F(C.target)}function I(C){C.removeEventListener("dispose",L),A(C),ee(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&p.delete(C)}function F(C){C.removeEventListener("dispose",U),A(C),re(C)}function V(){for(const C of m){const M=C.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):I(M))}m.clear(),p.clear()}function ee(C){const M=n.get(C);if(M.__webglInit===void 0)return;const X=C.source,ge=h.get(X);if(ge){const ae=ge[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&W(C),Object.keys(ge).length===0&&h.delete(X)}n.remove(C)}function W(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const X=C.source,ge=h.get(X);delete ge[M.__cacheKey],a.memory.textures--}function re(C){const M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();const X=C.depthTexture;if(X&&X.renderTarget===C&&I(X),C.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(M.__webglFramebuffer[ae]))for(let Ae=0;Ae<M.__webglFramebuffer[ae].length;Ae++)i.deleteFramebuffer(M.__webglFramebuffer[ae][Ae]);else i.deleteFramebuffer(M.__webglFramebuffer[ae]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ae])}else{if(Array.isArray(M.__webglFramebuffer))for(let ae=0;ae<M.__webglFramebuffer.length;ae++)i.deleteFramebuffer(M.__webglFramebuffer[ae]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ae=0;ae<M.__webglColorRenderbuffer.length;ae++)M.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ae]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ge=C.textures;for(let ae=0,Ae=ge.length;ae<Ae;ae++){const De=n.get(ge[ae]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),a.memory.textures--),n.remove(ge[ae])}n.remove(C)}let J=0;function oe(){J=0}function Te(){return J}function Ve(C){J=C}function dt(){const C=J;return C>=s.maxTextures&&Rt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,C}function te(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function he(C,M){const X=n.get(C);if(C.isVideoTexture&&dn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){const ge=C.image;if(ge===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(X,C,M);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+M)}function qe(C,M){const X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){de(X,C,M);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+M)}function ot(C,M){const X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){de(X,C,M);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+M)}function Ue(C,M){const X=n.get(C);if(C.version>0&&X.__version!==C.version){We(X,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+M)}const lt={[Ms]:i.REPEAT,[xs]:i.CLAMP_TO_EDGE,[uc]:i.MIRRORED_REPEAT},Fe={[An]:i.NEAREST,[gl]:i.NEAREST_MIPMAP_NEAREST,[Gu]:i.NEAREST_MIPMAP_LINEAR,[hi]:i.LINEAR,[f0]:i.LINEAR_MIPMAP_NEAREST,[tr]:i.LINEAR_MIPMAP_LINEAR},Le={[m0]:i.NEVER,[Ih]:i.ALWAYS,[g0]:i.LESS,[Ph]:i.LEQUAL,[x0]:i.EQUAL,[Lh]:i.GEQUAL,[v0]:i.GREATER,[_0]:i.NOTEQUAL};function Ye(C,M){let X=M.magFilter,ge=M.minFilter;if(M.type===Ei&&M.format!==ys&&M.format!==ms&&e.has("OES_texture_float_linear")===!1&&((X!==An||ge!==An&&ge!==gl)&&Ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=An,ge=ge!==An&&ge!==hi&&M.mipmaps.length>0?gl:An),i.texParameteri(C,i.TEXTURE_WRAP_S,lt[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,lt[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,lt[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Fe[X]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Fe[ge]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Le[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===An||M.minFilter!==Gu&&M.minFilter!==tr||M.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function pt(C,M){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",L),D(M));const ge=M.source;let ae=h.get(ge);ae===void 0&&(ae={},h.set(ge,ae));const Ae=te(M);if(Ae!==C.__cacheKey){ae[Ae]===void 0&&(ae[Ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ae[Ae].usedTimes++;const De=ae[C.__cacheKey];De!==void 0&&(ae[C.__cacheKey].usedTimes--,De.usedTimes===0&&W(M)),C.__cacheKey=Ae,C.__webglTexture=ae[Ae].texture}return X}function ne(C,M,X){return Math.floor(Math.floor(C/X)/M)}function Se(C,M,X,ge){const Ae=C.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,X,ge,M.data);else{Ae.sort((Ke,N)=>Ke.start-N.start);let De=0;for(let Ke=1;Ke<Ae.length;Ke++){const N=Ae[De],K=Ae[Ke],pe=N.start+N.count,we=ne(K.start,M.width,4),Oe=ne(N.start,M.width,4);K.start<=pe+1&&we===Oe&&ne(K.start+K.count-1,M.width,4)===we?N.count=Math.max(N.count,K.start+K.count-N.start):(++De,Ae[De]=K)}Ae.length=De+1;const ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ke=0,N=Ae.length;Ke<N;Ke++){const K=Ae[Ke],pe=Math.floor(K.start/4),we=Math.ceil(K.count/4),Oe=pe%M.width,ze=Math.floor(pe/M.width),mt=we,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,Oe,ze,mt,xe,X,ge,M.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function de(C,M,X){let ge=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ge=i.TEXTURE_3D);const ae=pt(C,M),Ae=M.source;t.bindTexture(ge,C.__webglTexture,i.TEXTURE0+X);const De=n.get(Ae);if(Ae.version!==De.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const xe=Yt.getPrimaries(Yt.workingColorSpace),Pt=M.colorSpace===Ds?null:Yt.getPrimaries(M.colorSpace),st=M.colorSpace===Ds||xe===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let se=v(M.image,!1,s.maxTextureSize);se=ut(M,se);const Ie=r.convert(M.format,M.colorSpace),Ke=r.convert(M.type);let N=w(M.internalFormat,Ie,Ke,M.normalized,M.colorSpace,M.isVideoTexture);Ye(ge,M);let K;const pe=M.mipmaps,we=M.isVideoTexture!==!0,Oe=De.__version===void 0||ae===!0,ze=Ae.dataReady,mt=y(M,se);if(M.isDepthTexture)N=x(M.format===ms,M.type),Oe&&(we?t.texStorage2D(i.TEXTURE_2D,1,N,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,N,se.width,se.height,0,Ie,Ke,null));else if(M.isDataTexture)if(pe.length>0){we&&Oe&&t.texStorage2D(i.TEXTURE_2D,mt,N,pe[0].width,pe[0].height);for(let xe=0,Pt=pe.length;xe<Pt;xe++)K=pe[xe],we?ze&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,K.width,K.height,Ie,Ke,K.data):t.texImage2D(i.TEXTURE_2D,xe,N,K.width,K.height,0,Ie,Ke,K.data);M.generateMipmaps=!1}else we?(Oe&&t.texStorage2D(i.TEXTURE_2D,mt,N,se.width,se.height),ze&&Se(M,se,Ie,Ke)):t.texImage2D(i.TEXTURE_2D,0,N,se.width,se.height,0,Ie,Ke,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){we&&Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,N,pe[0].width,pe[0].height,se.depth);for(let xe=0,Pt=pe.length;xe<Pt;xe++)if(K=pe[xe],M.format!==ji)if(Ie!==null)if(we){if(ze)if(M.layerUpdates.size>0){const st=Pf(K.width,K.height,M.format,M.type);for(const ke of M.layerUpdates){const Lt=K.data.subarray(ke*st/K.data.BYTES_PER_ELEMENT,(ke+1)*st/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,ke,K.width,K.height,1,Ie,Lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,K.width,K.height,se.depth,Ie,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,N,K.width,K.height,se.depth,0,K.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,K.width,K.height,se.depth,Ie,Ke,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,N,K.width,K.height,se.depth,0,Ie,Ke,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{we&&Oe&&t.texStorage2D(i.TEXTURE_2D,mt,N,pe[0].width,pe[0].height);for(let xe=0,Pt=pe.length;xe<Pt;xe++)K=pe[xe],M.format!==ji?Ie!==null?we?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,K.width,K.height,Ie,K.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,N,K.width,K.height,0,K.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?ze&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,K.width,K.height,Ie,Ke,K.data):t.texImage2D(i.TEXTURE_2D,xe,N,K.width,K.height,0,Ie,Ke,K.data)}else if(M.isDataArrayTexture)if(we){if(Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,N,se.width,se.height,se.depth),ze)if(M.layerUpdates.size>0){const xe=Pf(se.width,se.height,M.format,M.type);for(const Pt of M.layerUpdates){const st=se.data.subarray(Pt*xe/se.data.BYTES_PER_ELEMENT,(Pt+1)*xe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,se.width,se.height,1,Ie,Ke,st)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ie,Ke,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,se.width,se.height,se.depth,0,Ie,Ke,se.data);else if(M.isData3DTexture)we?(Oe&&t.texStorage3D(i.TEXTURE_3D,mt,N,se.width,se.height,se.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ie,Ke,se.data)):t.texImage3D(i.TEXTURE_3D,0,N,se.width,se.height,se.depth,0,Ie,Ke,se.data);else if(M.isFramebufferTexture){if(Oe)if(we)t.texStorage2D(i.TEXTURE_2D,mt,N,se.width,se.height);else{let xe=se.width,Pt=se.height;for(let st=0;st<mt;st++)t.texImage2D(i.TEXTURE_2D,st,N,xe,Pt,0,Ie,Ke,null),xe>>=1,Pt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==xe){xe.appendChild(se),p.add(M),xe.onpaint=Lt=>{const En=Lt.changedElements;for(const di of p)En.includes(di.image)&&(di.needsUpdate=!0)},xe.requestPaint();return}let Pt;try{Pt=xe.getElementImageDefaultSize(se)}catch(Lt){if(Lt.name!=="InvalidStateError")throw Lt;xe.requestPaint();return}const st=Math.ceil(Pt.width),ke=Math.ceil(Pt.height);if(st===0||ke===0)return;(Oe||C.__width!==st||C.__height!==ke)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,st,ke,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=st,C.__height=ke),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:st,height:ke}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(we&&Oe){const xe=St(pe[0]);t.texStorage2D(i.TEXTURE_2D,mt,N,xe.width,xe.height)}for(let xe=0,Pt=pe.length;xe<Pt;xe++)K=pe[xe],we?ze&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ie,Ke,K):t.texImage2D(i.TEXTURE_2D,xe,N,Ie,Ke,K);M.generateMipmaps=!1}else if(we){if(Oe){const xe=St(se);t.texStorage2D(i.TEXTURE_2D,mt,N,xe.width,xe.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Ke,se)}else t.texImage2D(i.TEXTURE_2D,0,N,Ie,Ke,se);E(M)&&M.mipmapsAutoUpdate===!0&&S(ge),De.__version=Ae.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function We(C,M,X){if(M.image.length!==6)return;const ge=pt(C,M),ae=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);const Ae=n.get(ae);if(ae.version!==Ae.__version||ge===!0){t.activeTexture(i.TEXTURE0+X);const De=Yt.getPrimaries(Yt.workingColorSpace),ie=M.colorSpace===Ds?null:Yt.getPrimaries(M.colorSpace),se=M.colorSpace===Ds||De===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const Ie=M.isCompressedTexture||M.image[0].isCompressedTexture,Ke=M.image[0]&&M.image[0].isDataTexture,N=[];for(let ke=0;ke<6;ke++)!Ie&&!Ke?N[ke]=v(M.image[ke],!0,s.maxCubemapSize):N[ke]=Ke?M.image[ke].image:M.image[ke],N[ke]=ut(M,N[ke]);const K=N[0],pe=r.convert(M.format,M.colorSpace),we=r.convert(M.type);let Oe=w(M.internalFormat,pe,we,M.normalized,M.colorSpace);const ze=M.isVideoTexture!==!0,mt=Ae.__version===void 0||ge===!0,xe=ae.dataReady;let Pt=y(M,K);Ye(i.TEXTURE_CUBE_MAP,M);let st;if(M.isDepthTexture){if(Oe=x(M.format===ms,M.type),mt)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Oe,K.width,K.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Oe,K.width,K.height,0,pe,we,null)}else if(Ie){ze&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Oe,K.width,K.height);for(let ke=0;ke<6;ke++){st=N[ke].mipmaps;for(let Lt=0;Lt<st.length;Lt++){const En=st[Lt];M.format!==ji?pe!==null?ze?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt,0,0,En.width,En.height,pe,En.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt,Oe,En.width,En.height,0,En.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt,0,0,En.width,En.height,pe,we,En.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt,Oe,En.width,En.height,0,pe,we,En.data)}}}else{if(st=M.mipmaps,ze&&mt){st.length>0&&Pt++;const ke=St(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Oe,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Ke){ze?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,N[ke].width,N[ke].height,pe,we,N[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Oe,N[ke].width,N[ke].height,0,pe,we,N[ke].data);for(let Lt=0;Lt<st.length;Lt++){const di=st[Lt].image[ke].image;ze?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt+1,0,0,di.width,di.height,pe,we,di.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt+1,Oe,di.width,di.height,0,pe,we,di.data)}}else{ze?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,pe,we,N[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Oe,pe,we,N[ke]);for(let Lt=0;Lt<st.length;Lt++){const En=st[Lt];ze?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt+1,0,0,pe,we,En.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt+1,Oe,pe,we,En.image[ke])}}}E(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Ae.__version=ae.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Me(C,M,X,ge,ae,Ae){const De=r.convert(X.format,X.colorSpace),ie=r.convert(X.type),se=w(X.internalFormat,De,ie,X.normalized,X.colorSpace),Ie=n.get(M),Ke=n.get(X);if(Ke.__renderTarget=M,!Ie.__hasExternalTextures){const N=Math.max(1,M.width>>Ae),K=Math.max(1,M.height>>Ae);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,Ae,se,N,K,M.depth,0,De,ie,null):t.texImage2D(ae,Ae,se,N,K,0,De,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ae,Ke.__webglTexture,0,jt(M)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,ae,Ke.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(C,M,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const ge=M.depthTexture,ae=ge&&ge.isDepthTexture?ge.type:null,Ae=x(M.stencilBuffer,ae),De=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(M),Ae,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(M),Ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,C)}else{const ge=M.textures;for(let ae=0;ae<ge.length;ae++){const Ae=ge[ae],De=r.convert(Ae.format,Ae.colorSpace),ie=r.convert(Ae.type),se=w(Ae.internalFormat,De,ie,Ae.normalized,Ae.colorSpace);be(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(M),se,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(M),se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,se,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(C,M,X){const ge=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=n.get(M.depthTexture);ae.__renderTarget=M;const Ae=ge?M.depthTexture.image[0]:M.depthTexture.image;(!ae.__webglTexture||Ae.width!==M.width||Ae.height!==M.height)&&(Ae.width=M.width,Ae.height=M.height,M.depthTexture.needsUpdate=!0),ge?Ue(M.depthTexture,0):he(M.depthTexture,0);const De=ae.__webglTexture,ie=jt(M),se=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Ie=M.depthTexture.format===ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ys)be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,se,De,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,se,De,0);else if(M.depthTexture.format===ms)be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,se,De,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,se,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(C){const M=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const ge=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ge){const ae=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ge.removeEventListener("dispose",ae)};ge.addEventListener("dispose",ae),M.__depthDisposeCallback=ae}M.__boundDepthTexture=ge}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(X)for(let ge=0;ge<6;ge++)Qe(M.__webglFramebuffer[ge],C,ge);else C.texture.mipmaps.length>0?Qe(M.__webglFramebuffer[0],C,0):Qe(M.__webglFramebuffer,C,0);else if(X){M.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ge]),M.__webglDepthbuffer[ge]===void 0)M.__webglDepthbuffer[ge]=i.createRenderbuffer(),xt(M.__webglDepthbuffer[ge],C,!1);else{const ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=M.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Ae)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),xt(M.__webglDepthbuffer,C,!1);else{const ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(C,M,X){const ge=n.get(C);M!==void 0&&Me(ge.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Tt(C)}function Wt(C){const M=C.texture,X=n.get(C),ge=n.get(M);C.addEventListener("dispose",U),D(C);const ae=C.textures,Ae=C.isWebGLCubeRenderTarget===!0,De=ae.length>1;if(De||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=M.version,a.memory.textures++),Ae){X.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(M.mipmaps.length>0){X.__webglFramebuffer[ie]=[];for(let se=0;se<M.mipmaps.length;se++)X.__webglFramebuffer[ie][se]=i.createFramebuffer()}else X.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(M.mipmaps.length>0){X.__webglFramebuffer=[];for(let ie=0;ie<M.mipmaps.length;ie++)X.__webglFramebuffer[ie]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(De)for(let ie=0,se=ae.length;ie<se;ie++){const Ie=n.get(ae[ie]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&be(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ie=0;ie<ae.length;ie++){const se=ae[ie];X.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);const Ie=r.convert(se.format,se.colorSpace),Ke=r.convert(se.type),N=w(se.internalFormat,Ie,Ke,se.normalized,se.colorSpace,C.isXRRenderTarget===!0),K=jt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,N,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,X.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,M);for(let ie=0;ie<6;ie++)if(M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)Me(X.__webglFramebuffer[ie][se],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Me(X.__webglFramebuffer[ie],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);E(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(De){for(let ie=0,se=ae.length;ie<se;ie++){const Ie=ae[ie],Ke=n.get(Ie);let N=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Ke.__webglTexture),Ye(N,Ie),Me(X.__webglFramebuffer,C,Ie,i.COLOR_ATTACHMENT0+ie,N,0),E(Ie)&&S(N)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ge.__webglTexture),Ye(ie,M),M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)Me(X.__webglFramebuffer[se],C,M,i.COLOR_ATTACHMENT0,ie,se);else Me(X.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,ie,0);E(M)?S(ie):M.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Tt(C)}function B(C){const M=C.textures;for(let X=0,ge=M.length;X<ge;X++){const ae=M[X];if(E(ae)&&ae.mipmapsAutoUpdate===!0){const Ae=T(C),De=n.get(ae).__webglTexture;t.bindTexture(Ae,De),S(Ae),t.unbindTexture()}}}const hn=[];function yt(C){if(C.samples>0){if(be(C)===!1){const M=C.textures,X=C.width,ge=C.height;let ae=i.COLOR_BUFFER_BIT;const Ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(C),ie=M.length>1;if(ie)for(let Ie=0;Ie<M.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ie=0;Ie<M.length;Ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);const Ke=n.get(M[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,X,ge,0,0,X,ge,ae,i.NEAREST),l===!0&&(hn.length=0,hn.push(i.COLOR_ATTACHMENT0+Ie),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&hn.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,hn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Ie=0;Ie<M.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);const Ke=n.get(M[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function jt(C){return Math.min(s.maxSamples,C.samples)}function be(C){const M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function dn(C){const M=a.render.frame;f.get(C)!==M&&(f.set(C,M),C.update())}function ut(C,M){const X=C.colorSpace,ge=C.format,ae=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Vo&&X!==Ds&&(Yt.getTransfer(X)===nn?(ge!==ji||ae!==_i)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",X)),M}function St(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=oe,this.getTextureUnits=Te,this.setTextureUnits=Ve,this.setTexture2D=he,this.setTexture2DArray=qe,this.setTexture3D=ot,this.setTextureCube=Ue,this.rebindTextures=Ut,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=be,this.dispose=V}function Gv(i,e){function t(n,s=Ds){let r;const a=Yt.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===tu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===Eh)return i.SHORT;if(n===Ca)return i.UNSIGNED_SHORT;if(n===eu)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Ei)return i.FLOAT;if(n===Gi)return i.HALF_FLOAT;if(n===Rh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===ji)return i.RGBA;if(n===ys)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===iu)return i.RED_INTEGER;if(n===nr)return i.RG;if(n===su)return i.RG_INTEGER;if(n===ru)return i.RGBA_INTEGER;if(n===No||n===Uo||n===Fo||n===Oo)if(a===nn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===hc||n===dc||n===pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===xc||n===vc||n===_c||n===Ho||n===Sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return a===nn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vc)return r.COMPRESSED_R11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ho)return r.COMPRESSED_RG11_EAC;if(n===Sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===yc||n===wc||n===bc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Ic||n===Dc||n===Nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wc)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return a===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Fc||n===Oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uc)return a===nn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===zc||n===Go||n===kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Vv=`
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

}`;class Xv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new qh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ns({vertexShader:Vv,fragmentShader:Wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qv extends sr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,p=null,d=null,h=null,m=null;const _=typeof XRWebGLBinding<"u",u=new Xv,g={},v=t.getContextAttributes();let E=null,S=null;const T=[],w=[],x=new Ee;let y=null,D=null;const A=new bi;A.viewport=new _n;const L=new bi;L.viewport=new _n;const U=[A,L],I=new em;let F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let he=T[te];return he===void 0&&(he=new El,T[te]=he),he.getTargetRaySpace()},this.getControllerGrip=function(te){let he=T[te];return he===void 0&&(he=new El,T[te]=he),he.getGripSpace()},this.getHand=function(te){let he=T[te];return he===void 0&&(he=new El,T[te]=he),he.getHandSpace()};function ee(te){const he=w.indexOf(te.inputSource);if(he===-1)return;const qe=T[he];qe!==void 0&&(qe.update(te.inputSource,te.frame,c||a),qe.dispatchEvent({type:te.type,data:te.inputSource}))}function W(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",re);for(let te=0;te<T.length;te++){const he=w[te];he!==null&&(w[te]=null,T[te].disconnect(he))}F=null,V=null,u.reset();for(const te in g)delete g[te];if(e.setRenderTarget(E),h=null,d=null,p=null,s=null,S=null,dt.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),D!==null){const te=D.camera;te.fov=D.fov,te.zoom=D.zoom,te.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",W),s.addEventListener("inputsourceschange",re),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let qe=null,ot=null,Ue=null;v.depth&&(Ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,qe=v.stencil?ms:ys,ot=v.stencil?Dr:ts);const lt={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(lt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new ki(d.textureWidth,d.textureHeight,{format:ji,type:_i,depthTexture:new Nr(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,qe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const qe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,qe),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new ki(h.framebufferWidth,h.framebufferHeight,{format:ji,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function re(te){for(let he=0;he<te.removed.length;he++){const qe=te.removed[he],ot=w.indexOf(qe);ot>=0&&(w[ot]=null,T[ot].disconnect(qe))}for(let he=0;he<te.added.length;he++){const qe=te.added[he];let ot=w.indexOf(qe);if(ot===-1){for(let lt=0;lt<T.length;lt++)if(lt>=w.length){w.push(qe),ot=lt;break}else if(w[lt]===null){w[lt]=qe,ot=lt;break}if(ot===-1)break}const Ue=T[ot];Ue&&Ue.connect(qe)}}function J(te,he){he===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(he.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let he=te.near,qe=te.far;u.texture!==null&&(u.depthNear>0&&(he=u.depthNear),u.depthFar>0&&(qe=u.depthFar)),I.near=L.near=A.near=he,I.far=L.far=A.far=qe,(F!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,V=I.far),I.layers.mask=te.layers.mask|6,A.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;const ot=te.parent,Ue=I.cameras;J(I,ot);for(let lt=0;lt<Ue.length;lt++)J(Ue[lt],ot);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&te.isPerspectiveCamera&&(D={camera:te,fov:te.fov,zoom:te.zoom}),oe(te,I,ot)};function oe(te,he,qe){qe===null?te.matrix.copy(he.matrixWorld):(te.matrix.copy(qe.matrixWorld),te.matrix.invert(),te.matrix.multiply(he.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(he.projectionMatrix),te.projectionMatrixInverse.copy(he.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=La*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=te)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(I)},this.getCameraTexture=function(te){return g[te]};let Te=null;function Ve(te,he){if(f=he.getViewerPose(c||a),m=he,f!==null){const qe=f.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let ot=!1;qe.length!==I.cameras.length&&(I.cameras.length=0,ot=!0);for(let Le=0;Le<qe.length;Le++){const Ye=qe[Le];let pt=null;if(h!==null)pt=h.getViewport(Ye);else{const Se=p.getViewSubImage(d,Ye);pt=Se.viewport,Le===0&&(e.setRenderTargetTextures(S,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(S))}let ne=U[Le];ne===void 0&&(ne=new bi,ne.layers.enable(Le),ne.viewport=new _n,U[Le]=ne),ne.matrix.fromArray(Ye.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ye.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(pt.x,pt.y,pt.width,pt.height),Le===0&&(I.matrix.copy(ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ot===!0&&I.cameras.push(ne)}const Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=n.getBinding();const Le=p.getDepthInformation(qe[0]);Le&&Le.isValid&&Le.texture&&u.init(Le,s.renderState)}if(Ue&&Ue.includes("camera-access")&&_){e.state.unbindTexture(),p=n.getBinding();for(let Le=0;Le<qe.length;Le++){const Ye=qe[Le].camera;if(Ye){let pt=g[Ye];pt||(pt=new qh,g[Ye]=pt);const ne=p.getCameraImage(Ye);pt.sourceTexture=ne}}}}for(let qe=0;qe<T.length;qe++){const ot=w[qe],Ue=T[qe];ot!==null&&Ue!==void 0&&Ue.update(ot,he,c||a)}Te&&Te(te,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),m=null}const dt=new rd;dt.setAnimationLoop(Ve),this.setAnimationLoop=function(te){Te=te},this.dispose=function(){}}}const Yv=new rn,gd=new It;gd.set(-1,0,0,0,1,0,0,0,1);function Zv(i,e){function t(u,g){u.matrixAutoUpdate===!0&&u.updateMatrix(),g.value.copy(u.matrix)}function n(u,g){g.color.getRGB(u.fogColor.value,td(i)),g.isFog?(u.fogNear.value=g.near,u.fogFar.value=g.far):g.isFogExp2&&(u.fogDensity.value=g.density)}function s(u,g,v,E,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(u,g):g.isMeshLambertMaterial?(r(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(u,g),p(u,g)):g.isMeshPhongMaterial?(r(u,g),f(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(u,g),d(u,g),g.isMeshPhysicalMaterial&&h(u,g,S)):g.isMeshMatcapMaterial?(r(u,g),m(u,g)):g.isMeshDepthMaterial?r(u,g):g.isMeshDistanceMaterial?(r(u,g),_(u,g)):g.isMeshNormalMaterial?r(u,g):g.isLineBasicMaterial?(a(u,g),g.isLineDashedMaterial&&o(u,g)):g.isPointsMaterial?l(u,g,v,E):g.isSpriteMaterial?c(u,g):g.isShadowMaterial?(u.color.value.copy(g.color),u.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(u,g){u.opacity.value=g.opacity,g.color&&u.diffuse.value.copy(g.color),g.emissive&&u.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(u.map.value=g.map,t(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.bumpMap&&(u.bumpMap.value=g.bumpMap,t(g.bumpMap,u.bumpMapTransform),u.bumpScale.value=g.bumpScale,g.side===ii&&(u.bumpScale.value*=-1)),g.normalMap&&(u.normalMap.value=g.normalMap,t(g.normalMap,u.normalMapTransform),u.normalScale.value.copy(g.normalScale),g.side===ii&&u.normalScale.value.negate()),g.displacementMap&&(u.displacementMap.value=g.displacementMap,t(g.displacementMap,u.displacementMapTransform),u.displacementScale.value=g.displacementScale,u.displacementBias.value=g.displacementBias),g.emissiveMap&&(u.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,u.emissiveMapTransform)),g.specularMap&&(u.specularMap.value=g.specularMap,t(g.specularMap,u.specularMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest);const v=e.get(g),E=v.envMap,S=v.envMapRotation;E&&(u.envMap.value=E,u.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(gd),u.reflectivity.value=g.reflectivity,u.ior.value=g.ior,u.refractionRatio.value=g.refractionRatio),g.lightMap&&(u.lightMap.value=g.lightMap,u.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,u.lightMapTransform)),g.aoMap&&(u.aoMap.value=g.aoMap,u.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,u.aoMapTransform))}function a(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,g.map&&(u.map.value=g.map,t(g.map,u.mapTransform))}function o(u,g){u.dashSize.value=g.dashSize,u.totalSize.value=g.dashSize+g.gapSize,u.scale.value=g.scale}function l(u,g,v,E){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.size.value=g.size*v,u.scale.value=E*.5,g.map&&(u.map.value=g.map,t(g.map,u.uvTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function c(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.rotation.value=g.rotation,g.map&&(u.map.value=g.map,t(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function f(u,g){u.specular.value.copy(g.specular),u.shininess.value=Math.max(g.shininess,1e-4)}function p(u,g){g.gradientMap&&(u.gradientMap.value=g.gradientMap)}function d(u,g){u.metalness.value=g.metalness,g.metalnessMap&&(u.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,u.metalnessMapTransform)),u.roughness.value=g.roughness,g.roughnessMap&&(u.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,u.roughnessMapTransform)),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)}function h(u,g,v){u.ior.value=g.ior,g.diffuseRoughness>0&&(u.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),g.sheen>0&&(u.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),u.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(u.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,u.sheenColorMapTransform)),g.sheenRoughnessMap&&(u.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,u.sheenRoughnessMapTransform))),g.clearcoat>0&&(u.clearcoat.value=g.clearcoat,u.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(u.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,u.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(u.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ii&&u.clearcoatNormalScale.value.negate())),g.dispersion>0&&(u.dispersion.value=g.dispersion),g.retroreflectivity>0&&(u.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(u.iridescence.value=g.iridescence,u.iridescenceIOR.value=g.iridescenceIOR,u.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(u.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,u.iridescenceMapTransform)),g.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),g.transmission>0&&(u.transmission.value=g.transmission,u.transmissionSamplerMap.value=v.texture,u.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(u.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,u.transmissionMapTransform)),u.thickness.value=g.thickness,g.thicknessMap&&(u.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=g.attenuationDistance,u.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(u.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(u.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=g.specularIntensity,u.specularColor.value.copy(g.specularColor),g.specularColorMap&&(u.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,u.specularColorMapTransform)),g.specularIntensityMap&&(u.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,u.specularIntensityMapTransform))}function m(u,g){g.matcap&&(u.matcap.value=g.matcap)}function _(u,g){const v=e.get(g).light;u.referencePosition.value.setFromMatrixPosition(v.matrixWorld),u.nearDistance.value=v.shadow.camera.near,u.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $v(i,e,t,n){let s={},r={};function a(v,E){const S=E.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,E){let S=s[v.id];S===void 0&&(m(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",u));const T=E.program;n.updateUBOMapping(v,T);const w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){const E=i.createBuffer(),S=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){const E=s[v.id],S=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,x=S.length;w<x;w++){const y=S[w];if(Array.isArray(y))for(let D=0,A=y.length;D<A;D++)f(y[D],w,D,T);else f(y,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,E,S,T){if(d(v,E,S,T)===!0){const w=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let D=0;D<x.length;D++){const A=x[D],L=_(A,!0);p(A,v.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function p(v,E,S){typeof v=="number"||typeof v=="boolean"?E[S]=v:v.isMatrix3?(E[S]=v.elements[0],E[S+1]=v.elements[1],E[S+2]=v.elements[2],E[S+3]=0,E[S+4]=v.elements[3],E[S+5]=v.elements[4],E[S+6]=v.elements[5],E[S+7]=0,E[S+8]=v.elements[6],E[S+9]=v.elements[7],E[S+10]=v.elements[8],E[S+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-S),S):v.toArray(E,S)}function d(v,E,S,T){const w=v.value,x=E+"_"+S;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);const y=T[x];let D=!1;for(let A=0;A<w.length;A++)h(w[A],y,A)===!0&&(D=!0);return D}return h(w,T,x)}function h(v,E,S){if(E[S]===void 0)return typeof v=="number"||typeof v=="boolean"?E[S]=v:ArrayBuffer.isView(v)?E[S]=v.slice():E[S]=v.clone(),!0;{const T=E[S];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return E[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){const E=v.uniforms;let S=0;const T=16;for(let x=0,y=E.length;x<y;x++){const D=Array.isArray(E[x])?E[x]:[E[x]];for(let A=0,L=D.length;A<L;A++){const U=D[A],I=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(E[x])||Array.isArray(U.value);let V=S;for(let W=0,re=I.length;W<re;W++){const J=I[W],oe=_(J,F),Te=S%T,Ve=Te%oe.boundary,dt=Te+Ve;S+=Ve,dt!==0&&T-dt<oe.storage&&(S+=T-dt),W===0&&(V=S),S+=oe.storage}const ee=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new ee((S-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}const w=S%T;return w>0&&(S+=T-w),v.__size=S,v.__cache={},this}function _(v,E){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function u(v){const E=v.target;E.removeEventListener("dispose",u),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}const Kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let $i=null;function Jv(){return $i===null&&($i=new Gh(Kv,16,16,nr,Gi),$i.name="DFG_LUT",$i.minFilter=hi,$i.magFilter=hi,$i.wrapS=xs,$i.wrapT=xs,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}class Qv{constructor(e={}){const{canvas:t=y0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=_i}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=h,u=new Set([ru,su,iu]),g=new Set([_i,ts,Ca,Dr,tu,nu]),v=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,w=null;const x=[],y=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let L=!1,U=null,I=null,F=null,V=null;this._outputColorSpace=li;let ee=0,W=0,re=null,J=-1,oe=null;const Te=new _n,Ve=new _n;let dt=null;const te=new ht(0);let he=0,qe=t.width,ot=t.height,Ue=1,lt=null,Fe=null;const Le=new _n(0,0,qe,ot),Ye=new _n(0,0,qe,ot);let pt=!1;const ne=new Ia,Se=new fu;let de=!1,We=!1;const Me=new rn,xt=new k,Qe=new _n,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function Wt(){return re===null?Ue:1}let B=n;function hn(b,z){return t.getContext(b,z)}let yt,jt,be,dn,ut,St,C,M,X,ge,ae,Ae,De,ie,se,Ie,Ke,N,K,pe,we,Oe,ze;try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qc}`),t.addEventListener("webglcontextlost",Pt,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",ke,!1),B===null){const z="webgl2";if(B=hn(z,b),B===null)throw hn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(b){throw t.removeEventListener("webglcontextlost",Pt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Kt("WebGLRenderer: "+b.message),b}function mt(){yt=new t1(B),yt.init(),we=new Gv(B,yt),jt=new Wx(B,yt,e,we),be=new kv(B,yt),jt.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),I=B.createFramebuffer(),F=B.createFramebuffer(),V=B.createFramebuffer(),dn=new s1(B),ut=new Tv,St=new Hv(B,yt,be,ut,jt,we,dn),C=new e1(A),M=new nm(B),Oe=new Gx(B,M),X=new n1(B,M,dn,Oe),ge=new a1(B,X,M,Oe,dn),N=new r1(B,jt,St),se=new Xx(ut),ae=new Ev(A,C,yt,jt,Oe,se),Ae=new Zv(A,ut),De=new Rv,ie=new Nv(yt),Ke=new Hx(A,C,be,ge,m,l),Ie=new zv(A,ge,jt),ze=new $v(B,dn,jt,be),K=new Vx(B,yt,dn),pe=new i1(B,yt,dn),dn.programs=ae.programs,A.capabilities=jt,A.extensions=yt,A.properties=ut,A.renderLists=De,A.shadowMap=Ie,A.state=be,A.info=dn}_!==_i&&(D=new l1(_,t.width,t.height,o,s,r));const xe=new qv(A,B);this.xr=xe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const b=yt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=yt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Ue},this.setPixelRatio=function(b){b===void 0||b===Ue||(Ue=b,this.setSize(qe,ot,!1))},this.getSize=function(b){return b.set(qe,ot)},this.setSize=function(b,z,$=!0){if(xe.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}qe=b,ot=z,t.width=Math.floor(b*Ue),t.height=Math.floor(z*Ue),$===!0&&(t.style.width=b+"px",t.style.height=z+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(qe*Ue,ot*Ue).floor()},this.setDrawingBufferSize=function(b,z,$){qe=b,ot=z,Ue=$,t.width=Math.floor(b*$),t.height=Math.floor(z*$),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(_===_i){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Te)},this.getViewport=function(b){return b.copy(Le)},this.setViewport=function(b,z,$,q){b.isVector4?Le.set(b.x,b.y,b.z,b.w):Le.set(b,z,$,q),be.viewport(Te.copy(Le).multiplyScalar(Wt()).round())},this.getScissor=function(b){return b.copy(Ye)},this.setScissor=function(b,z,$,q){b.isVector4?Ye.set(b.x,b.y,b.z,b.w):Ye.set(b,z,$,q),be.scissor(Ve.copy(Ye).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(b){be.setScissorTest(pt=b)},this.setOpaqueSort=function(b){lt=b},this.setTransparentSort=function(b){Fe=b},this.getClearColor=function(b){return b.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,$=!0){let q=0;if(b){let Z=!1;if(re!==null){const Ne=re.texture.format;Z=u.has(Ne)}if(Z){const Ne=re.texture.type,$e=g.has(Ne),Ce=Ke.getClearColor(),He=Ke.getClearAlpha(),rt=Ce.r,Ze=Ce.g,Xt=Ce.b;$e?(v[0]=rt,v[1]=Ze,v[2]=Xt,v[3]=He,B.clearBufferuiv(B.COLOR,0,v)):(E[0]=rt,E[1]=Ze,E[2]=Xt,E[3]=He,B.clearBufferiv(B.COLOR,0,E))}else q|=B.COLOR_BUFFER_BIT}z&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Pt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),D!==null&&D.dispose(),Ke.dispose(),De.dispose(),ie.dispose(),St.dispose(),ut.dispose(),C.dispose(),ge.dispose(),X.dispose(),Oe.dispose(),ze.dispose(),ae.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Xa),xe.removeEventListener("sessionend",qa),Wi.stop()};function Pt(b){b.preventDefault(),qo("WebGLRenderer: Context Lost."),L=!0}function st(){qo("WebGLRenderer: Context Restored."),L=!1;const b=dn.autoReset,z=Ie.enabled,$=Ie.autoUpdate,q=Ie.needsUpdate,Z=Ie.type;mt(),dn.autoReset=b,Ie.enabled=z,Ie.autoUpdate=$,Ie.needsUpdate=q,Ie.type=Z}function ke(b){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Lt(b){const z=b.target;z.removeEventListener("dispose",Lt),En(z)}function En(b){di(b),ut.remove(b)}function di(b){const z=ut.get(b).programs;z!==void 0&&(z.forEach(function($){ae.releaseProgram($)}),(b.isShaderMaterial||b.isNodeMaterial)&&ae.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,$,q,Z,Ne){z===null&&(z=Tt);const $e=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ce=Kr(b,z,$,q,Z);be.setMaterial(q,$e);let He=$.index,rt=1;if(q.wireframe===!0){if(He=X.getWireframeAttribute($),He===void 0)return;rt=2}const Ze=$.drawRange,Xt=$.attributes.position;let at=Ze.start*rt,Bt=(Ze.start+Ze.count)*rt;Ne!==null&&(at=Math.max(at,Ne.start*rt),Bt=Math.min(Bt,(Ne.start+Ne.count)*rt)),He!==null?(at=Math.max(at,0),Bt=Math.min(Bt,He.count)):Xt!=null&&(at=Math.max(at,0),Bt=Math.min(Bt,Xt.count));const an=Bt-at;if(an<0||an===1/0)return;Oe.setup(Z,q,Ce,$,He);let on,Zt=K;if(He!==null&&(on=M.get(He),Zt=pe,Zt.setIndex(on)),Z.isMesh)q.wireframe===!0?(be.setLineWidth(q.wireframeLinewidth*Wt()),Zt.setMode(B.LINES)):Zt.setMode(B.TRIANGLES);else if(Z.isLine){let Pn=q.linewidth;Pn===void 0&&(Pn=1),be.setLineWidth(Pn*Wt()),Z.isLineSegments?Zt.setMode(B.LINES):Z.isLineLoop?Zt.setMode(B.LINE_LOOP):Zt.setMode(B.LINE_STRIP)}else Z.isPoints?Zt.setMode(B.POINTS):Z.isSprite&&Zt.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Pn=Z._multiDrawStarts,je=Z._multiDrawCounts,Bn=Z._multiDrawCount,qt=He?M.get(He).bytesPerElement:1,as=ut.get(q).currentProgram.getUniforms();for(let Vn=0;Vn<Bn;Vn++)as.setValue(B,"_gl_DrawID",Vn),Zt.render(Pn[Vn]/qt,je[Vn])}else if(Z.isInstancedMesh)Zt.renderInstances(at,an,Z.count);else if($.isInstancedBufferGeometry){const Pn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,je=Math.min($.instanceCount,Pn);Zt.renderInstances(at,an,je)}else Zt.render(at,an)};function Ws(b,z,$,q){U!==null&&b.isNodeMaterial&&U.setObject(q,b),de===!0&&se.setState(b,$,!1),b.transparent===!0&&b.side===Dn&&b.forceSinglePass===!1?(b.side=ii,b.needsUpdate=!0,Ts(b,z,q),b.side=Ss,b.needsUpdate=!0,Ts(b,z,q),b.side=Dn):Ts(b,z,q)}this.compile=function(b,z,$=null){$===null&&($=b),U!==null&&U.renderStart(b,z,$),w=ie.get($),w.init(z),y.push(w),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),b!==$&&b.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),We=this.localClippingEnabled,de=se.init(this.clippingPlanes,We),de===!0&&se.setGlobalState(this.clippingPlanes,z),U!==null&&Ie.render(w.state.shadowsArray,$,z);const q=new Set;return b.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Ne=Z.material;if(Ne)if(Array.isArray(Ne))for(let $e=0;$e<Ne.length;$e++){const Ce=Ne[$e];Ws(Ce,$,z,Z),q.add(Ce)}else Ws(Ne,$,z,Z),q.add(Ne)}),w=y.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(b,z,$=null){const q=this.compile(b,z,$);return new Promise(Z=>{function Ne(){if(q.forEach(function($e){const He=ut.get($e).currentProgram;(He===void 0||He.isReady())&&q.delete($e)}),q.size===0){Z(b);return}setTimeout(Ne,10)}yt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Vi=null;function qr(b){Vi&&Vi(b)}function Xa(){Wi.stop()}function qa(){Wi.start()}const Wi=new rd;Wi.setAnimationLoop(qr),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(b){Vi=b,xe.setAnimationLoop(b),b===null?Wi.stop():Wi.start()},xe.addEventListener("sessionstart",Xa),xe.addEventListener("sessionend",qa),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(b,z);const $=xe.enabled===!0&&xe.isPresenting===!0,q=D!==null&&(re===null||$)&&D.begin(A,re);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(z),z=xe.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,z,re),w=ie.get(b,y.length),w.init(z),w.state.textureUnits=St.getTextureUnits(),y.push(w),Me.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Se.setFromArrayCamera(z):ne.setFromProjectionMatrix(Me,zi,z.reversedDepth),We=this.localClippingEnabled,de=se.init(this.clippingPlanes,We),T=De.get(b,x.length),T.init(),x.push(T),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){const $e=A.xr.getDepthSensingMesh();$e!==null&&Yr($e,z,-1/0,A.sortObjects)}Yr(b,z,0,A.sortObjects),T.finish(),U!==null&&U.updateLights(w.state.lightsArray),A.sortObjects===!0&&T.sort(lt,Fe),Ut=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Ut&&Ke.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),de===!0&&se.beginShadows();const Z=w.state.shadowsArray;if(Ie.render(Z,b,z),de===!0&&se.endShadows(),(q&&D.hasRenderPass())===!1){const $e=T.opaque,Ce=T.transmissive;if(w.setupLights(),z.isArrayCamera){const He=z.cameras;if(Ce.length>0)for(let rt=0,Ze=He.length;rt<Ze;rt++){const Xt=He[rt];rs($e,Ce,b,Xt)}Ut&&Ke.render(b);for(let rt=0,Ze=He.length;rt<Ze;rt++){const Xt=He[rt];or(T,b,Xt,Xt.viewport)}}else Ce.length>0&&rs($e,Ce,b,z),Ut&&Ke.render(b),or(T,b,z)}re!==null&&W===0&&(St.updateMultisampleRenderTarget(re),St.updateRenderTargetMipmap(re)),q&&D.end(A),b.isScene===!0&&b.onAfterRender(A,b,z),Oe.resetDefaultState(),J=-1,oe=null,y.pop(),y.length>0?(w=y[y.length-1],St.setTextureUnits(w.state.textureUnits),de===!0&&se.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,U!==null&&U.renderEnd()};function Yr(b,z,$,q){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const $e=z.isArrayCamera?Se:ne;if(!b.frustumCulled||b.intersectsFrustum($e)){q&&Qe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Me);const Ce=ge.update(b),He=b.material;He.visible&&T.push(b,Ce,He,$,Qe.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){const $e=z.isArrayCamera?Se:ne;if(!b.frustumCulled||b.intersectsFrustum($e)){const Ce=ge.update(b),He=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Qe.copy(b.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Qe.copy(Ce.boundingSphere.center)),Qe.applyMatrix4(b.matrixWorld).applyMatrix4(Me)),Array.isArray(He)){const rt=Ce.groups;for(let Ze=0,Xt=rt.length;Ze<Xt;Ze++){const at=rt[Ze],Bt=He[at.materialIndex];Bt&&Bt.visible&&T.push(b,Ce,Bt,$,Qe.z,at,z)}}else He.visible&&T.push(b,Ce,He,$,Qe.z,null,z)}}}const Ne=b.children;for(let $e=0,Ce=Ne.length;$e<Ce;$e++)Yr(Ne[$e],z,$,q)}function or(b,z,$,q){const{opaque:Z,transmissive:Ne,transparent:$e}=b;w.setupLightsView($),de===!0&&se.setGlobalState(A.clippingPlanes,$),q&&be.viewport(Te.copy(q)),Z.length>0&&Xi(Z,z,$),Ne.length>0&&Xi(Ne,z,$),$e.length>0&&Xi($e,z,$),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function rs(b,z,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){const at=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new ki(1,1,{generateMipmaps:!0,type:at?Gi:_i,minFilter:tr,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}const Ne=w.state.transmissionRenderTarget[q.id],$e=q.viewport||Te;Ne.setSize($e.z*A.transmissionResolutionScale,$e.w*A.transmissionResolutionScale);const Ce=A.getRenderTarget(),He=A.getActiveCubeFace(),rt=A.getActiveMipmapLevel();A.setRenderTarget(Ne),A.getClearColor(te),he=A.getClearAlpha(),he<1&&A.setClearColor(16777215,.5),A.clear(),Ut&&Ke.render($);const Ze=A.toneMapping;A.toneMapping=vs;const Xt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),de===!0&&se.setGlobalState(A.clippingPlanes,q),Xi(b,$,q),St.updateMultisampleRenderTarget(Ne),St.updateRenderTargetMipmap(Ne),yt.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Bt=0,an=z.length;Bt<an;Bt++){const on=z[Bt],{object:Zt,geometry:Pn,material:je,group:Bn}=on;if(je.side===Dn&&Zt.layers.test(q.layers)){const qt=je.side;je.side=ii,je.needsUpdate=!0,Zr(Zt,$,q,Pn,je,Bn),je.side=qt,je.needsUpdate=!0,at=!0}}at===!0&&(St.updateMultisampleRenderTarget(Ne),St.updateRenderTargetMipmap(Ne))}A.setRenderTarget(Ce,He,rt),A.setClearColor(te,he),Xt!==void 0&&(q.viewport=Xt),A.toneMapping=Ze}function Xi(b,z,$){const q=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,Ne=b.length;Z<Ne;Z++){const $e=b[Z],{object:Ce,geometry:He,group:rt}=$e;let Ze=$e.material;Ze.allowOverride===!0&&q!==null&&(Ze=q),Ce.layers.test($.layers)&&Zr(Ce,z,$,He,Ze,rt)}}function Zr(b,z,$,q,Z,Ne){U!==null&&Z.isNodeMaterial&&U.setObject(b,Z),b.onBeforeRender(A,z,$,q,Z,Ne),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Z.onBeforeRender(A,z,$,q,b,Ne),Z.transparent===!0&&Z.side===Dn&&Z.forceSinglePass===!1?(Z.side=ii,Z.needsUpdate=!0,A.renderBufferDirect($,z,q,Z,b,Ne),Z.side=Ss,Z.needsUpdate=!0,A.renderBufferDirect($,z,q,Z,b,Ne),Z.side=Dn):A.renderBufferDirect($,z,q,Z,b,Ne),b.onAfterRender(A,z,$,q,Z,Ne)}function $r(b){let z=0;for(const $ of b)$.texture!==null&&z++;return z}function Ts(b,z,$){z.isScene!==!0&&(z=Tt);const q=ut.get(b),Z=w.state.lights,Ne=w.state.shadowsArray,$e=Z.state.version,Ce=ae.getParameters(b,Z.state,Ne,z,$,w.state.lightProbeGridArray),He=ae.getProgramCacheKey(Ce);let rt=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;const Ze=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=C.get(b.envMap||q.environment,Ze),q.envMapRotation=q.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,rt===void 0&&(b.addEventListener("dispose",Lt),rt=new Map,q.programs=rt,q.programVariants=new Map);let Xt=rt.get(He);if(Xt!==void 0){if(q.currentProgram===Xt&&q.lightsStateVersion===$e)return pi(b,Ce),Xt}else Ce.uniforms=ae.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,$,Ce),b.onBeforeCompile(Ce,A),Xt=ae.acquireProgram(Ce,He),rt.set(He,Xt),q.uniforms=Ce.uniforms;const at=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(at.clippingPlanes=se.uniform),pi(b,Ce),q.needsLights=Za(b),q.lightsStateVersion=$e,q.needsLights&&(at.ambientLightColor.value=Z.state.ambient,at.sunLights.value=Z.state.sun,at.sunLightShadows.value=Z.state.sunShadow,at.directionalLights.value=Z.state.directional,at.directionalLightShadows.value=Z.state.directionalShadow,at.spotLights.value=Z.state.spot,at.spotLightShadows.value=Z.state.spotShadow,at.rectAreaLights.value=Z.state.rectArea,at.ltc_1.value=Z.state.rectAreaLTC1,at.ltc_2.value=Z.state.rectAreaLTC2,at.pointLights.value=Z.state.point,at.pointLightShadows.value=Z.state.pointShadow,at.hemisphereLights.value=Z.state.hemi,at.sunShadowMatrix.value=Z.state.sunShadowMatrix,at.sunShadowCascade.value=Z.state.sunShadowCascade,at.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,at.spotLightMatrix.value=Z.state.spotLightMatrix,at.spotLightMap.value=Z.state.spotLightMap,at.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=$r(w.state.lightProbeGridArray),q.currentProgram=Xt,q.uniformsList=null,Xt}function Ii(b,z,$,q,Z){const Ne=ut.get(b),$e=Ne.currentProgram.id+","+q+","+Z;let Ce=Ne.programVariants.get($e);return Ce===void 0?(Ce=Ts(b,z,$),Ne.programVariants.set($e,Ce)):(Ne.currentProgram=Ce,Ne.uniformsList=null,Ne.outputColorSpace=q,Ne.toneMapping=Z),Ce}function Ya(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=Bo.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function pi(b,z){const $=ut.get(b);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Kr(b,z,$,q,Z){z.isScene!==!0&&(z=Tt),St.resetTextureUnits();const Ne=z.fog,$e=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,Ce=re===null?A.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Yt.workingColorSpace,He=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,rt=C.get(q.envMap||$e,He),Ze=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Xt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),at=!!$.morphAttributes.position,Bt=!!$.morphAttributes.normal,an=!!$.morphAttributes.color;let on=vs;q.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(on=A.toneMapping);const Zt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pn=Zt!==void 0?Zt.length:0,je=ut.get(q),Bn=w.state.lights;if(de===!0&&(We===!0||b!==oe)){const ue=b===oe&&q.id===J;se.setState(q,b,ue)}let qt=!1,as=!1;q.version===je.__version?je.needsLights&&je.lightsStateVersion!==Bn.state.version||Z.isBatchedMesh&&je.batching===!1||!Z.isBatchedMesh&&je.batching===!0||Z.isBatchedMesh&&je.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&je.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&je.instancing===!1||!Z.isInstancedMesh&&je.instancing===!0||Z.isSkinnedMesh&&je.skinning===!1||!Z.isSkinnedMesh&&je.skinning===!0||Z.isInstancedMesh&&je.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&je.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&je.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&je.instancingMorph===!1&&Z.morphTexture!==null||je.envMap!==rt||q.fog===!0&&je.fog!==Ne||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==se.numPlanes||je.numIntersection!==se.numIntersection)||je.vertexAlphas!==Ze||je.vertexTangents!==Xt||je.morphTargets!==at||je.morphNormals!==Bt||je.morphColors!==an||je.morphTargetsCount!==Pn||je.numLightProbeGrids!==$r(w.state.lightProbeGridArray)?qt=!0:(je.outputColorSpace!==Ce||je.toneMapping!==on)&&(as=!0):(qt=!0,je.__version=q.version);let Vn=je.currentProgram;(qt===!0||as===!0)&&(Vn=as===!0?Ii(q,z,Z,Ce,on):Ts(q,z,Z),U&&q.isNodeMaterial&&U.onUpdateProgram(q,Vn,je));let R=!1,Y=!1,j=!1;const O=Vn.getUniforms(),H=je.uniforms;if(be.useProgram(Vn.program)&&(R=!0,Y=!0,j=!0),q.id!==J&&(J=q.id,Y=!0),R||oe!==b){be.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),O.setValue(B,"projectionMatrix",b.projectionMatrix),O.setValue(B,"viewMatrix",b.matrixWorldInverse);const Q=O.map.cameraPosition;Q!==void 0&&Q.setValue(B,xt.setFromMatrixPosition(b.matrixWorld)),jt.logarithmicDepthBuffer&&O.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&O.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),oe!==b&&(oe=b,Y=!0,j=!0)}if(je.needsLights&&(Bn.state.sunShadowMap.length>0&&O.setValue(B,"sunShadowMap",Bn.state.sunShadowMap,St),Bn.state.directionalShadowMap.length>0&&O.setValue(B,"directionalShadowMap",Bn.state.directionalShadowMap,St),Bn.state.spotShadowMap.length>0&&O.setValue(B,"spotShadowMap",Bn.state.spotShadowMap,St),Bn.state.pointShadowMap.length>0&&O.setValue(B,"pointShadowMap",Bn.state.pointShadowMap,St)),Z.isSkinnedMesh){O.setOptional(B,Z,"bindMatrix"),O.setOptional(B,Z,"bindMatrixInverse");const ue=Z.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),O.setValue(B,"boneTexture",ue.boneTexture,St))}Z.isBatchedMesh&&(O.setOptional(B,Z,"batchingTexture"),O.setValue(B,"batchingTexture",Z._matricesTexture,St),O.setOptional(B,Z,"batchingIdTexture"),O.setValue(B,"batchingIdTexture",Z._indirectTexture,St),O.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&O.setValue(B,"batchingColorTexture",Z._colorsTexture,St));const le=$.morphAttributes;if((le.position!==void 0||le.normal!==void 0||le.color!==void 0)&&N.update(Z,$,Vn),(Y||je.receiveShadow!==Z.receiveShadow)&&(je.receiveShadow=Z.receiveShadow,O.setValue(B,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(H.envMapIntensity.value=z.environmentIntensity),H.dfgLUT!==void 0&&(H.dfgLUT.value=Jv()),Y){if(O.setValue(B,"toneMappingExposure",A.toneMappingExposure),je.needsLights&&pl(H,j),Ne&&q.fog===!0&&Ae.refreshFogUniforms(H,Ne),Ae.refreshMaterialUniforms(H,q,Ue,ot,w.state.transmissionRenderTarget[b.id]),je.needsLights&&je.numLightProbeGrids>0){const ue=S;let Q=0;for(const ve of w.state.lightProbeGridArray)ve.texture!==null&&(ue.textures[Q]=ve.texture,ue.min[Q]=ve.boundingBox.min,ue.max[Q]=ve.boundingBox.max,ue.resolution[Q]=ve.resolution,ue.intensity[Q]=ve.intensity,Q++);for(const ve in ue)ue[ve].length=Q;H.probesSH.value=ue.textures,H.probesMin.value=ue.min,H.probesMax.value=ue.max,H.probesResolution.value=ue.resolution,H.probesIntensity.value=ue.intensity}Bo.upload(B,Ya(je),H,St)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Bo.upload(B,Ya(je),H,St),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&O.setValue(B,"center",Z.center),O.setValue(B,"modelViewMatrix",Z.modelViewMatrix),O.setValue(B,"normalMatrix",Z.normalMatrix),O.setValue(B,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){const ue=q.uniformsGroups;for(let Q=0,ve=ue.length;Q<ve;Q++){const _e=ue[Q];ze.update(_e,Vn),ze.bind(_e,Vn)}}return Vn}function pl(b,z){b.ambientLightColor.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function Za(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(b,z,$){const q=ut.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ut.get(b.texture).__webglTexture=z,ut.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const $=ut.get(b);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,$=0){re=b,ee=z,W=$;let q=null,Z=!1,Ne=!1;if(b){const Ce=ut.get(b);if(Ce.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(B.FRAMEBUFFER,Ce.__webglFramebuffer),Te.copy(b.viewport),Ve.copy(b.scissor),dt=b.scissorTest,be.viewport(Te),be.scissor(Ve),be.setScissorTest(dt),J=-1;return}else if(Ce.__webglFramebuffer===void 0)St.setupRenderTarget(b);else if(Ce.__hasExternalTextures)St.rebindTextures(b,ut.get(b.texture).__webglTexture,ut.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ze=b.depthTexture;if(Ce.__boundDepthTexture!==Ze){if(Ze!==null&&ut.has(Ze)&&(b.width!==Ze.image.width||b.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(b)}}const He=b.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ne=!0);const rt=ut.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(rt[z])?q=rt[z][$]:q=rt[z],Z=!0):b.samples>0&&St.useMultisampledRTT(b)===!1?q=ut.get(b).__webglMultisampledFramebuffer:Array.isArray(rt)?q=rt[$]:q=rt,Te.copy(b.viewport),Ve.copy(b.scissor),dt=b.scissorTest}else Te.copy(Le).multiplyScalar(Ue).round(),Ve.copy(Ye).multiplyScalar(Ue).round(),dt=pt;if($!==0&&(q=I),be.bindFramebuffer(B.FRAMEBUFFER,q)&&be.drawBuffers(b,q),be.viewport(Te),be.scissor(Ve),be.setScissorTest(dt),Z){const Ce=ut.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ce.__webglTexture,$)}else if(Ne){const Ce=z;for(let He=0;He<b.textures.length;He++){const rt=ut.get(b.textures[He]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+He,rt.__webglTexture,$,Ce)}}else if(b!==null&&$!==0){const Ce=ut.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,$)}J=-1};function Jr(b){const z=ut.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=jt.textureFormatReadable(b.format),z.__typeReadable=jt.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,$,q,Z,Ne,$e,Ce=0){if(!(b&&b.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&$e!==void 0&&(He=He[$e]),Array.isArray(He)&&(He=He[0]),He){const rt=be.getBoundFramebuffer(B.READ_FRAMEBUFFER);be.bindFramebuffer(B.READ_FRAMEBUFFER,He);try{const Ze=b.textures[Ce],Xt=Ze.format,at=Ze.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ce);const Bt=Jr(Ze);if(Bt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-q&&$>=0&&$<=b.height-Z&&B.readPixels(z,$,q,Z,we.convert(Xt),we.convert(at),Ne)}finally{be.bindFramebuffer(B.READ_FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(b,z,$,q,Z,Ne,$e,Ce=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&$e!==void 0&&(He=He[$e]),Array.isArray(He)&&(He=He[0]),He)if(z>=0&&z<=b.width-q&&$>=0&&$<=b.height-Z){const rt=be.getBoundFramebuffer(B.READ_FRAMEBUFFER);be.bindFramebuffer(B.READ_FRAMEBUFFER,He);const Ze=b.textures[Ce],Xt=Ze.format,at=Ze.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ce);const Bt=Jr(Ze);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const an=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,an),B.bufferData(B.PIXEL_PACK_BUFFER,Ne.byteLength,B.STREAM_READ),B.readPixels(z,$,q,Z,we.convert(Xt),we.convert(at),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(B.READ_FRAMEBUFFER,rt);const on=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await w0(B,on,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,an),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ne),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(an),B.deleteSync(on),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,$=0){const q=Math.pow(2,-$),Z=Math.floor(b.image.width*q),Ne=Math.floor(b.image.height*q),$e=z!==null?z.x:0,Ce=z!==null?z.y:0;St.setTexture2D(b,0),be.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,$e,Ce,Z,Ne),be.unbindTexture()},this.copyTextureToTexture=function(b,z,$=null,q=null,Z=0,Ne=0){let $e,Ce,He,rt,Ze,Xt,at,Bt,an;const on=b.isCompressedTexture?b.mipmaps[Ne]:b.image;if($!==null)$e=$.max.x-$.min.x,Ce=$.max.y-$.min.y,He=$.isBox3?$.max.z-$.min.z:1,rt=$.min.x,Ze=$.min.y,Xt=$.isBox3?$.min.z:0;else{const O=Math.pow(2,-Z);$e=Math.floor(b.width*O),Ce=Math.floor(b.height*O),b.isDataArrayTexture?He=on.depth:b.isData3DTexture?He=Math.floor(on.depth*O):He=1,rt=0,Ze=0,Xt=0}q!==null?(at=q.x,Bt=q.y,an=q.z):(at=0,Bt=0,an=0);const Zt=we.convert(z.format),Pn=we.convert(z.type);let je;z.isData3DTexture?(St.setTexture3D(z,0),je=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(St.setTexture2DArray(z,0),je=B.TEXTURE_2D_ARRAY):(St.setTexture2D(z,0),je=B.TEXTURE_2D),be.activeTexture(B.TEXTURE0),be.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),be.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),be.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);const Bn=be.getParameter(B.UNPACK_ROW_LENGTH),qt=be.getParameter(B.UNPACK_IMAGE_HEIGHT),as=be.getParameter(B.UNPACK_SKIP_PIXELS),Vn=be.getParameter(B.UNPACK_SKIP_ROWS),R=be.getParameter(B.UNPACK_SKIP_IMAGES);be.pixelStorei(B.UNPACK_ROW_LENGTH,on.width),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,on.height),be.pixelStorei(B.UNPACK_SKIP_PIXELS,rt),be.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),be.pixelStorei(B.UNPACK_SKIP_IMAGES,Xt);const Y=b.isDataArrayTexture||b.isData3DTexture,j=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const O=ut.get(b),H=ut.get(z),le=ut.get(O.__renderTarget),ue=ut.get(H.__renderTarget);be.bindFramebuffer(B.READ_FRAMEBUFFER,le.__webglFramebuffer),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Q=0;Q<He;Q++)Y&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ut.get(b).__webglTexture,Z,Xt+Q),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ut.get(z).__webglTexture,Ne,an+Q)),B.blitFramebuffer(rt,Ze,rt+$e,Ze+Ce,at,Bt,at+$e,Bt+Ce,B.DEPTH_BUFFER_BIT,B.NEAREST);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||b.isRenderTargetTexture||ut.has(b)){const O=ut.get(b),H=ut.get(z);be.bindFramebuffer(B.READ_FRAMEBUFFER,F),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,V);for(let le=0;le<He;le++)Y?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,O.__webglTexture,Z,Xt+le):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,O.__webglTexture,Z),j?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.__webglTexture,Ne,an+le):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,H.__webglTexture,Ne),Z!==0?B.blitFramebuffer(rt,Ze,rt+$e,Ze+Ce,at,Bt,at+$e,Bt+Ce,B.COLOR_BUFFER_BIT,B.NEAREST):j?B.copyTexSubImage3D(je,Ne,at,Bt,an+le,rt,Ze,$e,Ce):B.copyTexSubImage2D(je,Ne,at,Bt,rt,Ze,$e,Ce);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else j?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(je,Ne,at,Bt,an,$e,Ce,He,Zt,Pn,on.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(je,Ne,at,Bt,an,on.width,on.height,He,Zt,on.data):B.texSubImage3D(je,Ne,at,Bt,an,$e,Ce,He,Zt,Pn,on):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ne,at,Bt,$e,Ce,Zt,Pn,on.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ne,at,Bt,on.width,on.height,Zt,on.data):B.texSubImage2D(B.TEXTURE_2D,Ne,at,Bt,$e,Ce,Zt,Pn,on);be.pixelStorei(B.UNPACK_ROW_LENGTH,Bn),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,qt),be.pixelStorei(B.UNPACK_SKIP_PIXELS,as),be.pixelStorei(B.UNPACK_SKIP_ROWS,Vn),be.pixelStorei(B.UNPACK_SKIP_IMAGES,R),Ne===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(je),be.unbindTexture()},this.initRenderTarget=function(b){ut.get(b).__webglFramebuffer===void 0&&St.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?St.setTextureCube(b,0):b.isData3DTexture?St.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?St.setTexture2DArray(b,0):St.setTexture2D(b,0),be.unbindTexture()},this.resetState=function(){ee=0,W=0,re=null,be.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yt._getUnpackColorSpace()}}const $t=[-440,-330,-220,-110,0,110,220,330,440,550],ln=[-495,-385,-275,-165,-55,55,165,275,385,495],vn=9,Kn=55,Yc=-448,Qf=-772,Bs=-440,jf=-530,vi=-558,ps={maxX:700,minZ:-540,maxZ:652},fe={nsX:634,ewZ:594,half:18,minZ:-540,minX:-448,maxX:690,maxZ:648},eh={x:-381,z:50},Nn={x:-366,z:52.75,heading:-Math.PI/2},jv=[{id:"santa-monica",name:"Santa Monica",test:(i,e)=>i<-330&&e<185},{id:"venice",name:"Venice Beach",test:(i,e)=>i<-330&&e>=185},{id:"hollywood",name:"Hollywood",test:(i,e)=>i<110&&e<-330},{id:"beverly-hills",name:"Beverly Hills",test:(i,e)=>i<110&&e>=-330&&e<55},{id:"downtown",name:"Downtown LA",test:(i,e)=>i>=110&&e<110},{id:"koreatown",name:"Koreatown",test:(i,e)=>i>=110&&e>=110&&e<280},{id:"arts",name:"Arts District",test:(i,e)=>i>=110&&e>=280},{id:"culver",name:"Culver City",test:(i,e)=>i<110&&e>=55&&e<280},{id:"inglewood",name:"Inglewood",test:(i,e)=>i<110&&e>=280}];function Mu(i,e){for(const t of jv)if(t.test(i,e))return t;return{id:"la",name:"Los Angeles"}}const zs=[{id:"pier",name:"Santa Monica Pier",tag:"Pacific Park",blurb:"Sunset rides above the Pacific.",x:-612,z:52.75,icon:"wheel"},{id:"venice",name:"Venice Beach",tag:"Boardwalk",blurb:"Palm trees, murals and ocean air.",x:-440,z:318,icon:"waves"},{id:"rodeo",name:"Rodeo Drive",tag:"Beverly Hills",blurb:"Golden hour on the famous golden mile.",x:0,z:-165,icon:"diamond"},{id:"hollywood-sign",name:"Hollywood Sign",tag:"Mount Lee",blurb:"The letters that made Los Angeles famous.",x:-220,z:-495,icon:"star"},{id:"walk-of-fame",name:"Walk of Fame",tag:"Hollywood Blvd",blurb:"Stars under your tires on Hollywood Boulevard.",x:-110,z:-385,icon:"star"},{id:"capitol",name:"Capitol Records",tag:"The House That Jazz Built",blurb:"A needle-topped icon of the Hollywood skyline.",x:55,z:-275,icon:"note"},{id:"griffith",name:"Griffith Observatory",tag:"Griffith Park",blurb:"The best view of the city and the stars.",x:55,z:-495,icon:"star"},{id:"downtown",name:"Downtown Skyline",tag:"DTLA",blurb:"Glass towers catching the last light.",x:330,z:-275,icon:"tower"},{id:"lalive",name:"LA Live",tag:"Crypto.com Arena",blurb:"Where the city comes out to play.",x:495,z:-55,icon:"trophy"},{id:"koreatown",name:"Koreatown",tag:"Wilshire Blvd",blurb:"Neon signs and late-night energy.",x:220,z:165,icon:"moon"},{id:"arts",name:"Arts District",tag:"Murals & Warehouses",blurb:"Color on every brick wall.",x:220,z:385,icon:"palette"},{id:"sofi",name:"SoFi Stadium",tag:"Inglewood",blurb:"The futuristic home of LA football.",x:55,z:385,icon:"trophy"}],is=[{id:"sunset",name:"Sunset Orange",hex:"#ff5a1f"},{id:"rosso",name:"Rosso Corsa",hex:"#c8101b"},{id:"electric",name:"Electric Blue",hex:"#1478ff"},{id:"pearl",name:"Pearl White",hex:"#e9e7e2"},{id:"midnight",name:"Midnight Black",hex:"#121418"},{id:"lime",name:"Acid Lime",hex:"#b6e320"},{id:"gold",name:"Bel Air Gold",hex:"#c9a24b"},{id:"navy",name:"Midnight Navy",hex:"#16305c"},{id:"silver",name:"Beverly Silver",hex:"#b9bec6"},{id:"forest",name:"Laurel Green",hex:"#2f5d46"},{id:"sunflower",name:"Taxi Yellow",hex:"#f2b632"},{id:"white",name:"Arctic White",hex:"#f5f3ee"}],js=[{id:"sunset-gt",name:"Sunset GT",type:"hero",klass:"Supercar",price:0,paint:"sunset",speed:152,accel:1,top:"68 m/s",blurb:"Mid-engine LA-built poster car. Your first set of keys."},{id:"bianco-s",name:"Bianco S",type:"sports",klass:"Sports Car",price:4200,paint:"pearl",speed:168,accel:1.06,blurb:"Low, wide and wrapped in pearl white — pure Sunset Strip."},{id:"rosso-coupe",name:"Rosso Coupe",type:"sports",klass:"Sports Car",price:3800,paint:"rosso",speed:160,accel:1.04,blurb:"A modern red coupe with a loud temper and grippy tyres."},{id:"belair-gt",name:"Bel Air GT",type:"luxury",klass:"Luxury Sedan",price:4800,paint:"gold",speed:150,accel:.96,blurb:"Champagne-gold grand tourer for Rodeo Drive valets."},{id:"midnight-540",name:"Midnight 540",type:"luxury",klass:"Luxury Sedan",price:4400,paint:"navy",speed:155,accel:1,blurb:"Dark blue executive sedan with a silky straight-six rumble."},{id:"vintage-cruiser",name:"Vintage Cruiser",type:"classic",klass:"Classic",price:3200,paint:"forest",speed:112,accel:.82,blurb:"Chrome bumpers, whitewall tyres and 1960s California cool."},{id:"la-sedan",name:"LA Sedan",type:"sedan",klass:"Sedan",price:1600,paint:"silver",speed:122,accel:.88,blurb:"The dependable commuter that blends into any freeway lane."},{id:"canyon-suv",name:"Canyon SUV",type:"suv",klass:"SUV",price:2400,paint:"white",speed:118,accel:.86,blurb:"Room for surfboards, beach chairs and the whole crew."},{id:"venice-pickup",name:"Venice Pickup",type:"pickup",klass:"Pickup",price:2200,paint:"electric",speed:120,accel:.87,blurb:"An open bed and enough torque to haul the whole boardwalk."},{id:"yellow-cab",name:"Yellow Cab",type:"taxi",klass:"Taxi",price:1800,paint:"sunflower",speed:126,accel:.9,blurb:"Official-looking LA taxi. Roof light and meter included."},{id:"surf-van",name:"Surf Van",type:"van",klass:"Van",price:2600,paint:"forest",speed:108,accel:.8,blurb:"A boxy old-school van with sliding doors and sunset miles."},{id:"auto-rickshaw",name:"Auto Rickshaw",type:"rickshaw",klass:"Three-Wheeler",price:1400,paint:"lime",speed:72,accel:.62,blurb:"Three wheels, a canopy and an unforgettable putt-putt."},{id:"metro-k9",name:"Metro K9 Bus",type:"bus",klass:"Electric Bus",price:6200,paint:"rosso",speed:86,accel:.6,blurb:"Zero-emission city bus in bold Metro red. Fits 80 of your closest friends."},{id:"lapd-interceptor",name:"LAPD Interceptor",type:"police",klass:"Emergency",price:5800,paint:"midnight",speed:162,accel:1.05,siren:!0,blurb:"Black-and-white patrol cruiser with a working light bar."},{id:"lafd-engine",name:"LAFD Engine 27",type:"fire",klass:"Emergency",price:7400,paint:"rosso",speed:96,accel:.66,siren:!0,blurb:"Red fire engine with ladder, hose beds and flashing beacons."},{id:"paramedic-rescue",name:"Paramedic Rescue",type:"ambulance",klass:"Emergency",price:5600,paint:"white",speed:112,accel:.78,siren:!0,blurb:"Box-style ambulance with red stripes and roof lights."},{id:"semi-red",name:"Longhaul Semi",type:"semi",klass:"Big Rig",price:7e3,paint:"rosso",speed:98,accel:.6,blurb:"Red cab-over tractor with a long white box trailer."},{id:"semi-white",name:"Hauler Semi",type:"semi",klass:"Big Rig",price:7200,paint:"white",speed:102,accel:.62,blurb:"Pearl-white freight hauler built for the 110 Freeway."}],Oa=Object.fromEntries(js.map(i=>[i.id,i])),Or={high:{pixelRatio:1.75,shadow:2048,palms:!0,antialias:!0},performance:{pixelRatio:1,shadow:1024,palms:!0,antialias:!1}},Zc=512,xd=32,th=new _n;function e_(i,e){let t=i.value;Object.defineProperty(i,"value",{get:()=>t,set:n=>{Ti(e),t=n}})}class Ba extends P{constructor(){const e=Ba.SkyShader,t=new ns({name:e.name,uniforms:nd.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:ii,depthWrite:!1});super(new Ge(1,1,1),t),e_(t.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new ki(Zc,Zc,{type:Gi,format:sl,depthBuffer:!1,generateMipmaps:!0,minFilter:tr,magFilter:hi,wrapS:Ms,wrapT:Ms});const n=new kn;n.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),n.setAttribute("uv",new Jt([0,2,0,0,2,0],2)),this._noiseMesh=new P(n,new ns({name:Yl.name,vertexShader:Yl.vertexShader,fragmentShader:Yl.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;const s=new vu(-1,1,1,-1,0,1),r=this._noiseTarget,a=this._noiseMesh;let o=!0;t.uniforms.noiseMap.value=r.texture,t.onBeforeRender=function(c,f,p){o===!0&&(o=!1,l(c,p)),c.getCurrentViewport(th),t.uniforms.pixelAngle.value=2/(p.projectionMatrix.elements[5]*th.w),t.uniforms.cameraDirection.value.setFromMatrixColumn(p.matrixWorld,2).negate()};function l(c,f){const p=c.getRenderTarget(),d=c.getActiveCubeFace(),h=c.getActiveMipmapLevel(),m=c.xr.enabled,_=c.shadowMap.autoUpdate;c.xr.enabled=!1,c.shadowMap.autoUpdate=!1,c.setRenderTarget(r),c.render(a,s),c.xr.enabled=m,c.shadowMap.autoUpdate=_,c.setRenderTarget(p,d,h);const u=f.viewport;u!==void 0&&c.state.viewport(u)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}}const Yl={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${xd}.0;

		// gradient at a lattice corner, wrapped so the texture tiles; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		void main() {

			gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );

		}`};Ba.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new ht(.451084,.681483,1)},mieAlbedo:{value:new ht(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new ht(.3125,1,.04375)},sunPosition:{value:new k},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new k(0,0,-1)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 mieColor;
		uniform vec3 mieAlbedo;
		uniform float absorptionScale;
		uniform vec3 absorptionColor;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const float MieConst = 4.0790479543861094E14;

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;
		const float ozoneExtinction = 0.016;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		float totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#ifdef USE_REVERSED_DEPTH_BUFFER

				gl_Position.z = 0.0; // set z to camera.far

			#else

				gl_Position.z = gl_Position.w; // set z to camera.far

			#endif

			vSunDirection = normalize( sunPosition );

			// stratospheric ozone (Chappuis band) absorption along incoming sun path
			float sunCos = max( 0.0, vSunDirection.y );
			float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
			vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );

			float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );

			float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients, the aerosols scatter mieAlbedo of the light they extinguish
			vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
			vBetaM = vBetaMExt * mieAlbedo;

			// sun-path transmittance through lower troposphere to cloud altitude (~2km)
			float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
			float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
			vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		uniform float mieDirectionalG;
		uniform float mieDirectionalGSpread;
		uniform float sunSize;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;
		uniform sampler2D noiseMap;
		uniform float pixelAngle;
		uniform vec3 cameraDirection;

		const float NOISE_SIZE = ${Zc}.0;
		const float NOISE_CELLS = ${xd}.0;
		const float OCTAVE_LEVEL = 1.0566; // log2( 2.08 ), the mipmap step between noise octaves

		// gradient noise baked into a tiling texture; level picks the mipmap that fits the pixel footprint
		float noise( vec2 p, float level ) {
			return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
		}

		// Fast scalar value noise for low-frequency macro weather modulation
		float hash( vec2 i ) {
			vec3 p = fract( vec3( i.xyx ) * 0.1031 );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.x + p.y ) * p.z );
		}

		float vnoise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * ( 3.0 - 2.0 * f );
			return mix(
				mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
				mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
				u.y
			) * 2.0 - 1.0;
		}

		// Advance one rotated FBM octave (3-4-5 Pythagorean rotation avoids grid alignment)
		vec2 nextOctave( vec2 p, float drift ) {
			return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
		}

		// 2-octave turret field for directional sun self-shadowing
		float cloudShadow( vec2 uv, float drift, float level ) {
			vec2 p = uv * 600.0;
			float base = 0.58 * noise( p, level );
			p = nextOctave( p, drift );
			base += 0.32 * noise( p, level + OCTAVE_LEVEL );
			return base * 0.72 + 0.5;
		}

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// angular radius of the sun disc in radians
		const float sunAngularRadius = 0.009308389071322325;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
		}

		vec3 hgPhase( float cosTheta, vec3 g ) {
			vec3 g2 = g * g;
			vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
			return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length (rational Kasten-Young air mass fit, <0.06% error on [0, 1])
			float cosZenith = max( 0.0, direction.y );
			float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );
			float horizonMask = smoothstep( -0.15, 0.0, direction.y );

			float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			// shorter wavelengths can scatter more strongly forward
			vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
			vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
			vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
			vec3 Lin = LinBase * sqrt( LinBase );
			float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
			float sunHorizon2 = sunHorizon * sunHorizon;
			Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );

			// nightsky
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc with photospheric limb darkening: a linear law per channel
			// ( u ~ 0.54, 0.62, 0.73 ), normalized so the disc keeps its average color
			// small angles: 1 - cos( x ) = x * x / 2
			float sunRadius = sunAngularRadius * sunSize;
			float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
			float mu = sqrt( mu2 );
			vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
			vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;

			// Volumetric Cloud Slab
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Intersect view ray with base and top of a curved planetary cloud slab
				float elevation = mix( 1.0, 0.1, cloudElevation );
				float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
				float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
				float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );

				vec2 driftUV = vec2( time * cloudSpeed );
				vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
				vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;

				// mipmap level of the cloud noise, from the footprint of one pixel on the cloud layer:
				// the larger of the tangential and radial rates at which the shell coordinates change with view angle
				float shell = sqrt( direction.y * direction.y + 0.015 );
				float tangentialRate = 0.5 * shellBase;
				float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
				float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
				float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );

				float evolve = time * cloudSpeed * 200.0;
				float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
				float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );

				// Evaluate 2-octave macro field at slab base first to reject clear sky in 2 noise calls
				vec2 pBase = uvBase * 600.0;
				float macroBase = 0.55 * noise( pBase, noiseLevel );
				pBase = nextOctave( pBase, evolve );
				macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

				if ( macroBase + 0.34 > minThreshold ) {

					// Subtle large-scale weather modulation for natural cloud banks and storm breaks
					float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
					float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
					float threshold = 1.0 - localCov;

					if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {

						vec2 pTop = uvTop * 600.0;
						float macroTop = 0.55 * noise( pTop, noiseLevel );
						pTop = nextOctave( pTop, evolve );
						macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

						if ( max( macroBase, macroTop ) + 0.24 > threshold ) {

							// Estimate smooth front-surface hit height to sample turret & billow detail once in 3D
							float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
							float slopeDiff = macroTop - macroBase;
							float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
							float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );

							vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
							float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
							pHit = nextOctave( pHit, evolve );
							float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );

							// Feathery fractal wisps at fringes, transitioning to cauliflower billows on cumulus bodies
							float detailFade = smoothstep( 0.025, 0.24, direction.y );
							float micro = 0.0;
							float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;

							if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {

								pHit = nextOctave( pHit, evolve );
								float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
								vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
								float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 ); // ep is scaled by 2.15, log2( 2.15 ) = 1.1043

								float wispy = 0.65 * n5 + 0.35 * n6;
								float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
								float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
								micro = mix( wispy * 0.09, billow * 0.16, bodyMask );

							}

							float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
							float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
							float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );

							if ( max( fieldBase, fieldTop ) > threshold ) {

								float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
								float pathStretch = 1.0 / max( direction.y, 0.28 );
								float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );

								float vis = 1.0;
								float densitySum = 0.0;
								float accumH = 0.0;
								float accumTower = 0.0;
								float accumField = 0.0;

								// Branchless 4-step slab integration (zero noise, sqrt, or exp inside loop)
								for ( int i = 0; i < 4; i ++ ) {

									float h = ( float( i ) + 0.5 ) * 0.25;
									float colNoise = mix( fieldBase, fieldTop, h );
									float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
									float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );

									float baseShape = smoothstep( 0.0, 0.13, h );
									float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
									float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;

									float x = localDensity * stepSigma;
									float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
									float w = vis * ( 1.0 - stepTrans );
									accumH += w * h;
									accumTower += w * towerHeight;
									accumField += w * colNoise;
									vis *= stepTrans;
									densitySum += localDensity;

								}

								float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
								float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;

								if ( alpha > 0.001 ) {

									float invW = 1.0 / max( 1.0 - vis, 1e-4 );
									float hEff = accumH * invW;
									float towerEff = accumTower * invW;
									float fieldEff = accumField * invW;

									// Project from 3D scattering point toward the sun for turret & belly self-shadowing
									vec2 uvHit = mix( uvBase, uvTop, hEff );
									float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
									vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
									float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
									float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
									float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );

									float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
									float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
									float slopeShadow = max( 0.0, sunRaw - fieldEff );
									float overheadDepth = max( 0.0, towerEff - hEff );
									float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
									float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );

									// Dual-lobe Henyey-Greenstein phase + Beer-powder multiple scattering
									float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
									float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
									float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
									float hgBack = 0.9375 * backInv * backInv * backInv;
									float phase = mix( hgBack, hgFwd, 0.6 );

									float optDepth = densitySum * stepSigma;
									float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
									// direct sunlight fades exponentially with depth; multiply scattered sunlight
									// fades with the slower two-stream law, which keeps thick clouds gray
									float scatter = exp( -tau ) * phase * powder
										+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );

									// Attenuate overhead sky ambient through column above hEff to shade flat cloud bases
									float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
									vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
									vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
									vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
									vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

									float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
									float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
									float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
									vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;

									// Composite through sub-cloud airlight while occluding solar disc and nightsky behind clouds
									float airFraction = mix( 0.35, 0.08, cloudElevation );
									float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
									float cloudTransmittance = exp( -cloudOpticalDepth );
									vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
									texColor = mix( texColor, aerialCloud, alpha );

								}

							}

						}

					}

				}

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const ua=new k;function yi(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ua.copy(e),ua[n]=0,ua.normalize();const c=.5*a/(a+o),f=1-ua.angleTo(i)/l;return Math.sign(ua[t])===1?f*c:o/(a+o)+c+c*(1-f)}class ct extends Ge{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new k,c=new k,f=new k(e,t,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,m=p.length/6,_=new k,u=.5/a;for(let g=0,v=0;g<p.length;g+=3,v+=2)switch(l.fromArray(p,g),c.copy(l),c.x-=Math.sign(c.x)*u,c.y-=Math.sign(c.y)*u,c.z-=Math.sign(c.z)*u,c.normalize(),p[g+0]=f.x*Math.sign(l.x)+c.x*r,p[g+1]=f.y*Math.sign(l.y)+c.y*r,p[g+2]=f.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:_.set(1,0,0),h[v+0]=yi(_,c,"z","y",r,n),h[v+1]=1-yi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),h[v+0]=1-yi(_,c,"z","y",r,n),h[v+1]=1-yi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),h[v+0]=1-yi(_,c,"x","z",r,e),h[v+1]=yi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),h[v+0]=1-yi(_,c,"x","z",r,e),h[v+1]=1-yi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),h[v+0]=1-yi(_,c,"x","y",r,e),h[v+1]=1-yi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),h[v+0]=yi(_,c,"x","y",r,e),h[v+1]=1-yi(_,c,"y","x",r,t);break}}static fromJSON(e){return new ct(e.width,e.height,e.depth,e.segments,e.radius)}}function Rn(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function cn(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function un(i,{repeat:e=!0,srgb:t=!0,aniso:n=8}={}){const s=new Wh(i);return t&&(s.colorSpace=li),e&&(s.wrapS=Ms,s.wrapT=Ms),s.anisotropy=n,s.needsUpdate=!0,s}function ui(i,e,t,n,s,r,a=1,o=3){for(let l=0;l<s;l++){i.fillStyle=r[n()*r.length|0];const c=a+n()*(o-a);i.beginPath(),i.arc(n()*e,n()*t,c,0,Math.PI*2),i.fill()}}function Js(i,e,t,n,s,r="rgba(0,0,0,0.08)"){for(let a=0;a<s;a++){const o=n()*e,l=n()*t,c=i.createLinearGradient(o,l,o+(n()-.5)*30,l+80+n()*160);c.addColorStop(0,r),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(o,l,4+n()*16,80+n()*180)}}function Zl(i,e,t,n=1){return`hsla(${i}, ${e}%, ${t}%, ${n})`}function $l(){const i=cn(256,256),e=i.getContext("2d"),t=Rn(11);e.fillStyle="#303237",e.fillRect(0,0,256,256),ui(e,256,256,t,2600,["rgba(255,255,255,0.035)","rgba(0,0,0,0.08)","rgba(190,180,165,0.05)"],.5,1.8),e.strokeStyle="rgba(15,15,18,0.35)",e.lineWidth=1.5;for(let n=0;n<3;n++){e.beginPath();let s=t()*256,r=t()*256;e.moveTo(s,r);for(let a=0;a<5;a++)s+=(t()-.5)*80,r+=(t()-.5)*80,e.lineTo(s,r);e.stroke()}return un(i)}function t_(){const t=cn(512,512),n=t.getContext("2d"),s=Rn(21);n.fillStyle="#2d2f34",n.fillRect(0,0,512,512),ui(n,512,512,s,4200,["rgba(255,255,255,0.04)","rgba(0,0,0,0.09)","rgba(200,185,160,0.045)"],.5,2.2),[128,384,64,192,320,448].forEach((a,o)=>{n.fillStyle=`rgba(12,13,16,${o<2?.16:.11})`,n.fillRect(a-22,0,20,512),n.fillRect(a+2,0,20,512)});for(let a=0;a<4;a++)n.fillStyle=`rgba(${20+s()*20},${22+s()*20},${26+s()*20},0.35)`,n.fillRect(s()*512,s()*512,30+s()*70,16+s()*40);n.fillStyle="rgba(235,232,220,0.82)",n.fillRect(18,0,5,512),n.fillRect(489,0,5,512),[128,384].forEach(a=>{n.fillStyle="rgba(240,236,222,0.86)";for(let o=18;o<512;o+=170)n.fillRect(a-3,o,6,82)}),n.fillStyle="#e0b23a",n.fillRect(512/2-10,0,7,512),n.fillRect(512/2+3,0,7,512);for(let a=0;a<220;a++)n.fillStyle="rgba(45,47,52,0.45)",n.fillRect(s()*512,s()*512,1+s()*5,1+s()*3);return un(t,{aniso:16})}function n_(){const e=cn(512,512),t=e.getContext("2d"),n=Rn(31);t.fillStyle="#2c2e33",t.fillRect(0,0,512,512),ui(t,512,512,n,3200,["rgba(255,255,255,0.04)","rgba(0,0,0,0.09)","rgba(200,185,160,0.04)"],.5,2);const s=58;t.fillStyle="rgba(238,234,222,0.85)";for(let r=0;r<9;r++){const a=36+r*52;t.fillRect(a,18,28,s),t.fillRect(a,494-s,28,s)}for(let r=0;r<9;r++){const a=36+r*52;t.fillRect(18,a,s,28),t.fillRect(494-s,a,s,28)}t.fillStyle="rgba(238,234,222,0.8)",t.fillRect(512/2,420,228,9),t.fillRect(30,84,228,9),t.fillRect(84,30,9,228),t.fillRect(419,512/2,9,228);for(let r=0;r<250;r++)t.fillStyle="rgba(44,46,51,0.36)",t.fillRect(n()*512,n()*512,2+n()*6,1+n()*4);return un(e,{repeat:!1,aniso:16})}function i_(){const e=cn(512,512),t=e.getContext("2d"),n=Rn(41);t.fillStyle="#b3aea4",t.fillRect(0,0,512,512),ui(t,512,512,n,5e3,["rgba(255,255,255,0.06)","rgba(0,0,0,0.055)","rgba(90,80,70,0.05)"],.5,2.2),t.strokeStyle="rgba(60,56,50,0.42)",t.lineWidth=5;for(let s=0;s<=2;s++)t.beginPath(),t.moveTo(s*256,0),t.lineTo(s*256,512),t.stroke(),t.beginPath(),t.moveTo(0,s*256),t.lineTo(512,s*256),t.stroke();t.strokeStyle="rgba(255,255,255,0.16)",t.lineWidth=2;for(let s=0;s<=2;s++)t.beginPath(),t.moveTo(s*256+4,0),t.lineTo(s*256+4,512),t.stroke();Js(t,512,512,n,14,"rgba(50,45,40,0.09)"),t.strokeStyle="rgba(45,40,35,0.35)",t.lineWidth=1.5;for(let s=0;s<5;s++){let r=n()*512,a=n()*512;t.beginPath(),t.moveTo(r,a);for(let o=0;o<5;o++)r+=(n()-.5)*60,a+=n()*30,t.lineTo(r,a);t.stroke()}return un(e,{aniso:16})}function s_(){const e=cn(256,256),t=e.getContext("2d"),n=Rn(51);return t.fillStyle="#5b6d3a",t.fillRect(0,0,256,256),ui(t,256,256,n,3600,["rgba(150,170,80,0.22)","rgba(40,58,25,0.28)","rgba(110,125,70,0.22)"],.5,2),un(e)}function r_(){const e=cn(512,512),t=e.getContext("2d"),n=Rn(61),s=t.createLinearGradient(0,0,512,0);s.addColorStop(0,"#dcc092"),s.addColorStop(.5,"#cfb083"),s.addColorStop(1,"#bfa074"),t.fillStyle=s,t.fillRect(0,0,512,512),ui(t,512,512,n,6e3,["rgba(255,244,220,0.2)","rgba(110,85,55,0.16)","rgba(255,230,190,0.14)"],.5,1.6);for(let r=0;r<28;r++){t.strokeStyle=`rgba(110,86,58,${.07+n()*.08})`,t.lineWidth=2+n()*3,t.beginPath();const a=n()*512;t.moveTo(0,a);for(let o=0;o<=512;o+=24)t.lineTo(o,a+Math.sin(o*.03+r)*8);t.stroke()}return un(e)}function a_(){const e=cn(512,512),t=e.getContext("2d"),n=Rn(71);t.fillStyle="#6f7441",t.fillRect(0,0,512,512),ui(t,512,512,n,7e3,["rgba(120,130,65,0.3)","rgba(70,75,40,0.28)","rgba(160,140,80,0.2)","rgba(55,70,40,0.25)"],.6,3.5);for(let s=0;s<50;s++)t.fillStyle=`rgba(${120+n()*40},${100+n()*30},${55+n()*20},${.08+n()*.1})`,t.beginPath(),t.ellipse(n()*512,n()*512,20+n()*70,8+n()*22,n()*3,0,Math.PI*2),t.fill();return un(e)}function o_(){const e=cn(512,512),t=e.getContext("2d"),n=Rn(81),s=10,r=512/s;for(let a=0;a<s;a++){const o=28+n()*12;t.fillStyle=`hsl(${24+n()*10}, ${32+n()*16}%, ${o}%)`,t.fillRect(0,a*r,512,r-3);for(let l=0;l<16;l++){t.strokeStyle=`rgba(${50+n()*30},${30+n()*15},10,${.08+n()*.12})`,t.lineWidth=1+n(),t.beginPath();const c=a*r+n()*r;t.moveTo(0,c);for(let f=0;f<=512;f+=32)t.lineTo(f,c+Math.sin(f*.03+l)*2.2);t.stroke()}t.fillStyle="rgba(20,14,10,0.75)",t.fillRect(0,a*r+r-3,512,3),t.fillStyle="rgba(25,18,12,0.6)";for(let l=0;l<2;l++)t.beginPath(),t.arc(20+l*472,a*r+r*.5,2.2,0,7),t.fill()}return un(e,{aniso:16})}const Er=512,Dt=128;function Tr(i,e,t,n,s,r,a,o,l,c=.2){const f=i.createLinearGradient(e,t,e+n*.8,t+s);f.addColorStop(0,Zl(r,a,o+16+l()*8)),f.addColorStop(.45,Zl(r+4,a,o+2)),f.addColorStop(1,Zl(r-4,a*.85,o-14)),i.fillStyle=f,i.fillRect(e,t,n,s),i.save(),i.beginPath(),i.rect(e,t,n,s),i.clip(),i.fillStyle=`rgba(255,${170+l()*50},${110+l()*40},${c*(.45+l()*.6)})`,i.beginPath(),i.moveTo(e+n*l()*.4,t),i.lineTo(e+n*(.6+l()*.4),t),i.lineTo(e+n*(.15+l()*.3),t+s),i.lineTo(e-n*.2,t+s),i.closePath(),i.fill(),i.fillStyle="rgba(255,255,255,0.13)",i.beginPath(),i.moveTo(e+n*.72,t),i.lineTo(e+n*.86,t),i.lineTo(e+n*.42,t+s),i.lineTo(e+n*.28,t+s),i.closePath(),i.fill(),i.restore()}function Ar(i,e,t,n,s,r,a,o=36){i.save(),i.fillStyle=`rgba(255,${190+a()*30},${110+a()*40},${.62+a()*.25})`,i.fillRect(t,n,s,r),i.fillStyle="rgba(60,35,20,0.25)",i.fillRect(t+s*(.15+a()*.2),n+r*.55,s*.18,r*.45),i.restore();const l=e.createLinearGradient(t,n,t,n+r);if(l.addColorStop(0,`hsla(${o}, 95%, 78%, 0.95)`),l.addColorStop(1,`hsla(${o-10}, 90%, 52%, 0.85)`),e.fillStyle=l,e.fillRect(t+3,n+3,s-6,r-6),e.fillStyle="rgba(40,20,5,0.35)",a()>.45)for(let c=n+12;c<n+r*.6;c+=9)e.fillRect(t+3,c,s-6,2.5);else e.fillRect(t+s*(.2+a()*.4),n+r*.5,s*.16,r*.5)}function fa(i,e,t,n,s,r){i.save(),i.shadowColor="rgba(255,170,90,0.55)",i.shadowBlur=10,i.fillStyle="rgba(255,200,120,0.15)",i.fillRect(e,t,n,s),i.restore()}function l_(i,e){const t=cn(Er,Er),n=cn(Er,Er),s=t.getContext("2d"),r=n.getContext("2d"),a=Rn(e);if(r.fillStyle="#000",r.fillRect(0,0,Er,Er),i==="glass"||i==="glassDark"||i==="glassTeal"){const o=i==="glassDark",l=i==="glassTeal";s.fillStyle=o?"#2a1e17":l?"#102324":"#152530",s.fillRect(0,0,512,512);for(let c=0;c<4;c++)for(let f=0;f<4;f++){const p=f*Dt,d=c*Dt,h=p+6,m=d+18,_=Dt-12,u=Dt-24,g=o?29:l?178:204,v=o?26:l?38:48,E=o?25+a()*9:l?27+a()*10:31+a()*12;Tr(s,h,m,_,u,g,v,E,a,o?.36:.24),s.fillStyle="rgba(0,0,0,0.3)",s.fillRect(p,d,Dt,7),s.fillStyle="rgba(255,255,255,0.12)",s.fillRect(p+4,d+8,Dt-8,2),a()<(o?.26:.2)&&(Ar(s,r,h+3,m+3,_-6,u-6,a,o?34:38),fa(s,h,m,_,u))}Js(s,512,512,a,6,"rgba(0,0,0,0.08)")}else if(i==="modern"){s.fillStyle="#c9c6bf",s.fillRect(0,0,512,512),ui(s,512,512,a,1500,["rgba(255,255,255,0.07)","rgba(0,0,0,0.04)"],.5,2);for(let o=0;o<4;o++)for(let l=0;l<4;l++){const c=l*Dt,f=o*Dt;s.fillStyle="rgba(50,48,45,0.35)",s.fillRect(c,f,Dt,3),s.fillRect(c,f,3,Dt),(l+o)%4===0&&(s.fillStyle=["#d15b2a","#2a7c8a","#c9a13b"][(l+o)%3],s.fillRect(c+8,f+16,Dt-16,24));const d=c+16,h=f+48,m=Dt-32,_=Dt-66;s.fillStyle="#1a2229",s.fillRect(d-4,h-4,m+8,_+8),Tr(s,d,h,m,_,203,36,28+a()*9,a,.2),s.fillStyle="rgba(230,230,225,0.8)",s.fillRect(d+m/2-2,h,4,_),a()<.15&&Ar(s,r,d+3,h+3,m-6,_-6,a,39)}}else if(i==="concrete"){s.fillStyle="#ada595",s.fillRect(0,0,512,512),ui(s,512,512,a,3800,["rgba(255,255,255,0.06)","rgba(0,0,0,0.05)","rgba(90,80,65,0.06)"],.5,2.6),Js(s,512,512,a,16,"rgba(60,52,40,0.1)");for(let o=0;o<4;o++)for(let l=0;l<4;l++){const c=l*Dt,f=o*Dt;s.fillStyle="rgba(60,54,46,0.35)",s.fillRect(c,f+Dt-8,Dt,5),s.fillStyle="rgba(255,255,255,0.18)",s.fillRect(c,f+Dt-12,Dt,2);const p=c+22,d=f+22,h=Dt-44,m=Dt-48;s.fillStyle="#d4cec1",s.fillRect(p-7,d-7,h+14,m+14),s.fillStyle="#5e5a53",s.fillRect(p-3,d-3,h+6,m+6),Tr(s,p,d,h,m,203,26,21+a()*8,a,.2),s.fillStyle="rgba(30,30,30,0.75)",s.fillRect(p+h/2-2,d,4,m),s.fillRect(p,d+m*.38,h,4),a()<.19&&(Ar(s,r,p+2,d+2,h-4,m-4,a,36),fa(s,p,d,h,m))}}else if(i==="deco"){s.fillStyle="#d6c5a2",s.fillRect(0,0,512,512),ui(s,512,512,a,2400,["rgba(255,250,235,0.09)","rgba(90,70,40,0.06)"],.5,2.2),Js(s,512,512,a,10,"rgba(80,60,35,0.08)");for(let o=0;o<4;o++)for(let l=0;l<4;l++){const c=l*Dt,f=o*Dt,p=s.createLinearGradient(c,0,c+18,0);p.addColorStop(0,"#b8a37c"),p.addColorStop(.45,"#f0e2c2"),p.addColorStop(1,"#cab68f"),s.fillStyle=p,s.fillRect(c,f,16,Dt),s.fillStyle="rgba(70,55,30,0.35)",s.fillRect(c+16,f,3,Dt),s.fillStyle="#b59a68",s.fillRect(c+20,f+Dt-26,Dt-22,10),s.fillStyle="#7d6642";for(let u=0;u<6;u++)s.beginPath(),s.moveTo(c+26+u*17,f+Dt-24),s.lineTo(c+35+u*17,f+Dt-16),s.lineTo(c+44+u*17,f+Dt-24),s.closePath(),s.fill();const d=c+36,h=f+26,m=Dt-56,_=Dt-62;s.fillStyle="#f3e8d1",s.fillRect(d-6,h-6,m+12,_+12),s.fillStyle="#5a5043",s.fillRect(d-2,h-2,m+4,_+4),Tr(s,d,h,m,_,192,32,22+a()*8,a,.26),s.fillStyle="rgba(40,35,28,0.85)",s.fillRect(d+m/2-2,h,4,_),s.fillRect(d,h+_*.42,m,4),a()<.22&&(Ar(s,r,d+2,h+2,m-4,_-4,a,35),fa(s,d,h,m,_))}}else if(i==="brick"){s.fillStyle="#6c5a4c",s.fillRect(0,0,512,512);const o=32,l=14;for(let c=0;c<512/l;c++){const f=c%2?-o/2:0;for(let p=-1;p<512/o+1;p++){const d=a(),h=125+d*45,m=62+d*28,_=44+d*22;s.fillStyle=`rgb(${h|0},${m|0},${_|0})`,s.fillRect(p*o+f+1.5,c*l+1.5,o-3,l-3)}}ui(s,512,512,a,1200,["rgba(0,0,0,0.1)","rgba(255,220,190,0.06)"],.5,2.5),Js(s,512,512,a,14,"rgba(25,15,10,0.14)");for(let c=0;c<4;c++)for(let f=0;f<4;f++){const p=f*Dt,d=c*Dt,h=p+24,m=d+20,_=Dt-48,u=Dt-42;s.fillStyle="#b8aa96",s.fillRect(h-10,m-12,_+20,10),s.fillRect(h-10,m+u+2,_+20,9),s.fillStyle="#211c19",s.fillRect(h-4,m-2,_+8,u+4),Tr(s,h,m,_,u,198,24,18+a()*8,a,.14),s.fillStyle="rgba(42,34,28,0.95)";for(let g=1;g<3;g++)s.fillRect(h+_/3*g-2,m,4,u);for(let g=1;g<4;g++)s.fillRect(h,m+u/4*g-2,_,4);if(a()<.24){Ar(s,r,h+2,m+2,_-4,u-4,a,33),r.fillStyle="rgba(20,10,0,0.55)";for(let g=1;g<3;g++)r.fillRect(h+_/3*g-2,m,4,u);for(let g=1;g<4;g++)r.fillRect(h,m+u/4*g-2,_,4);fa(s,h,m,_,u)}}}else{const o={stuccoPink:["#d9a08d","#c98c7a","#f1c6b4"],stuccoMint:["#9bb7a3","#82a18e","#c2d8c6"],stuccoCream:["#d6c39d","#c2ad83","#efe2c2"],stuccoBlue:["#92aec0","#7b98ab","#bdd3de"]},[l,c,f]=o[i]||o.stuccoCream;s.fillStyle=l,s.fillRect(0,0,512,512),ui(s,512,512,a,8e3,["rgba(255,255,255,0.07)","rgba(0,0,0,0.05)"],.5,1.8),Js(s,512,512,a,12,"rgba(60,40,25,0.08)");for(let p=0;p<4;p++)for(let d=0;d<4;d++){const h=d*Dt,m=p*Dt;s.fillStyle=c,s.fillRect(h,m,Dt,3),s.fillStyle=f,s.fillRect(h,m+4,Dt,5);const _=h+28,u=m+26,g=Dt-56,v=Dt-50;s.fillStyle="#f4ece0",s.fillRect(_-8,u-8,g+16,v+16),s.fillStyle="#4d4a45",s.fillRect(_-3,u-3,g+6,v+6),Tr(s,_,u,g,v,202,26,23+a()*8,a,.24),s.fillStyle="rgba(244,236,224,0.92)",s.fillRect(_+g/2-3,u,6,v),s.fillRect(_,u+v*.36,g,5),(d+p)%3===0&&(s.fillStyle=["#b84a3c","#2f6c78","#d39a3a"][(d+p)%3],s.beginPath(),s.moveTo(_-12,u-14),s.lineTo(_+g+12,u-14),s.lineTo(_+g+2,u-2),s.lineTo(_-2,u-2),s.closePath(),s.fill()),a()<.17&&(Ar(s,r,_+2,u+2,g-4,v-4,a,36),fa(s,_,u,g,v))}}return{map:un(t,{aniso:16}),emissiveMap:un(n,{aniso:8}),tileW:13.6,tileH:14.4}}function c_(){const i=[["glass","glass",101],["glassDark","glassDark",102],["glassTeal","glassTeal",103],["modern","modern",104],["concrete","concrete",105],["deco","deco",106],["brick","brick",107],["stuccoPink","stuccoPink",108],["stuccoMint","stuccoMint",109],["stuccoCream","stuccoCream",110],["stuccoBlue","stuccoBlue",111]],e={};for(const[t,n,s]of i){const r=l_(n,s),a=new ce({map:r.map,emissiveMap:r.emissiveMap,emissive:new ht(16777215),emissiveIntensity:.62,roughness:n.startsWith("glass")?.22:n==="modern"?.55:.86,metalness:n.startsWith("glass")?.62:n==="modern"?.18:.02,envMapIntensity:n.startsWith("glass")?1.2:.55});a.userData.tileW=r.tileW,a.userData.tileH=r.tileH,a.name=`facade-${t}`,e[t]=a}return e}const nh={retail:[["CAFE","#f1e4c8","#2a3a36"],["VINYL","#ffd35a","#221a2e"],["TACOS","#fff4e0","#b33b2b"],["BOOKS","#e9dcc0","#274a45"],["DINER","#f8e9d2","#a2312e"],["PIZZA","#ffe9b8","#24553b"],["RECORDS","#f6d365","#34213d"],["SUNSET","#f4e6d0","#c2502e"]],luxury:[["MAISON","#f3e8d3","#1c1a18"],["ATELIER","#d8b56a","#201d1a"],["MONCEAU","#f1e6d4","#22201d"],["LUXE","#e6c583","#1b1917"],["MODE","#efe4d2","#24211e"],["ORO","#dcb668","#1e1c19"],["RODEO","#f3e9d8","#26221e"],["NOIR","#e8d6ac","#1c1a18"]],beach:[["SURF SHACK","#f7f1de","#1c8f9c"],["TACOS","#fff3dc","#e2593c"],["SUNGLASSES","#fff8e8","#e07b2f"],["ICE CREAM","#fff2e8","#d9557e"],["BIKES","#f3f5e8","#2e7c62"],["JUICE","#fdf5d8","#d69a22"],["GIFTS","#f8f0e0","#4c7f9e"],["SKATE","#f6f0de","#333a40"]],brick:[["ARTS CO.","#e9d8b8","#2d2620"],["BREWERY","#f0deb4","#3a2a1d"],["STUDIO 7","#ecdcc0","#2a2a2a"],["ROASTERS","#f1e2c4","#3a2618"],["GALLERY","#efe9df","#232323"],["MAKER","#ead8b4","#27352e"],["FLOWERS","#f2e4cd","#3f5a3b"],["POTTERY","#ebd9b8","#4a3328"]],lobby:[["THE WILSHIRE","#e8dfcf","#1e2328"],["777 TOWER","#e4dccd","#1d2228"],["ONE CAL","#e9e1d2","#1b2126"],["GRAND LA","#e6dcc9","#20252a"],["PACIFIC","#e8e0d1","#1d2328"],["BROADWAY","#e4dbc9","#1f2429"],["GOLDEN","#ece3d2","#1c2126"],["METRO","#e6dfd0","#1e2325"]],hotel:[["HOTEL","#f4ead8","#3b5870"],["THE PALMS","#f2e7d4","#2f6a64"],["OCEAN VIEW","#f6ecdc","#3b6f8f"],["CASA DEL MAR","#f2e7d3","#376c7e"],["BEVERLY","#f4e9d6","#7b4b63"],["CHATEAU","#f1e6d2","#5a4d6e"],["MARMONT","#f4ead8","#4e5c6e"],["SHORE","#f4ead9","#3a7385"]]};function u_(i,e){const s=cn(1024,448),r=cn(1024,448),a=s.getContext("2d"),o=r.getContext("2d"),l=Rn(e);o.fillStyle="#000",o.fillRect(0,0,1024,448);const c={retail:{wall:"#bfb6a6",trim:"#544f49",base:"#4b4742",glassTop:"#365267",glassBot:"#1a2933"},luxury:{wall:"#d8ccb6",trim:"#2d2a26",base:"#282522",glassTop:"#3d3a3c",glassBot:"#1a1819"},beach:{wall:"#f0d9c2",trim:"#fbf4e5",base:"#6a9aa0",glassTop:"#4b8aa0",glassBot:"#1d4356"},brick:{wall:"#7c4a3b",trim:"#d9c9ae",base:"#3a2e28",glassTop:"#3d4d55",glassBot:"#1a2429"},lobby:{wall:"#b9b2a6",trim:"#2c2f33",base:"#25282c",glassTop:"#41637a",glassBot:"#101e29"},hotel:{wall:"#f2e7d5",trim:"#d9cbb6",base:"#62747d",glassTop:"#48748a",glassBot:"#1c3747"}},f=c[i]||c.retail;if(a.fillStyle=f.wall,a.fillRect(0,0,1024,448),ui(a,1024,448,l,2600,["rgba(255,255,255,0.05)","rgba(0,0,0,0.05)"],.5,2.2),i==="brick")for(let d=0;d<448/16;d++)for(let h=-1;h<1024/36+1;h++){const m=d%2?-18:0;a.fillStyle=`rgba(${100+l()*50},${55+l()*22},${40+l()*16},0.55)`,a.fillRect(h*36+m+1.5,d*16+1.5,33,13)}const p=nh[i]||nh.retail;for(let d=0;d<2;d++){const h=d*512,[m,_,u]=p[Math.floor(l()*p.length)%p.length];a.fillStyle=f.trim,a.fillRect(h,0,12,448),a.fillRect(h+500,0,12,448),a.fillStyle=i==="beach"?u:i==="luxury"?"#1f1c19":f.trim,a.fillRect(h+12,28,488,104),a.fillStyle="rgba(255,255,255,0.12)",a.fillRect(h+22,36,468,3);const g=m;let v=74;a.textAlign="center",a.textBaseline="middle";do a.font=`900 ${v}px "Arial Narrow", "Helvetica Neue", Arial, sans-serif`,v-=2;while(a.measureText(g).width>420&&v>28);if(a.fillStyle=i==="beach"?"#fff8ec":i==="luxury"?"#e2c07a":_,a.shadowColor="rgba(0,0,0,0.35)",a.shadowBlur=4,a.shadowOffsetY=3,a.fillText(g,h+256,84),a.shadowColor="transparent",a.shadowBlur=0,a.shadowOffsetY=0,o.font='900 74px "Arial Narrow", "Helvetica Neue", Arial, sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle=i==="luxury"?"rgba(255,215,150,0.35)":i==="beach"?"rgba(160,250,255,0.45)":"rgba(255,210,130,0.38)",o.fillText(g,h+256,84),i==="beach"||i==="retail"){const L=i==="beach"?u:"#e7d8b8",U=i==="beach"?"#fff7e8":u,I=16;for(let F=0;F<I;F++)a.fillStyle=F%2?L:U,a.beginPath(),a.moveTo(h+24+F*464/I,132),a.lineTo(h+24+(F+1)*464/I,132),a.lineTo(h+24+(F+1)*464/I+4,176),a.lineTo(h+24+F*464/I+4,176),a.closePath(),a.fill();a.fillStyle="rgba(0,0,0,0.25)",a.fillRect(h+20,176,472,8)}const S=h+34,T=192,w=332,x=196;a.fillStyle="#1c1c1c",a.fillRect(S-8,T-8,w+16,x+16);const y=a.createLinearGradient(S,T,S+w,T+x);y.addColorStop(0,f.glassTop),y.addColorStop(.5,f.glassBot),y.addColorStop(1,f.glassTop),a.fillStyle=y,a.fillRect(S,T,w,x),a.save(),a.beginPath(),a.rect(S,T,w,x),a.clip(),a.fillStyle="rgba(255,205,140,0.24)",a.beginPath(),a.moveTo(S+180,T),a.lineTo(S+300,T),a.lineTo(S+100,T+x),a.lineTo(S-20,T+x),a.closePath(),a.fill();const D=i!=="lobby"||l()<.6;if(D){a.fillStyle=i==="luxury"?"rgba(255,214,150,0.35)":"rgba(255,196,120,0.38)",a.fillRect(S,T,w,x),a.fillStyle="rgba(25,20,16,0.5)";for(let U=0;U<3;U++)i==="retail"||i==="beach"?(a.fillRect(S+30+U*96,T+105+l()*20,42,90),a.beginPath(),a.arc(S+51+U*96,T+94+l()*20,15,0,7),a.fill()):a.fillRect(S+28+U*98,T+120,56,76);a.fillStyle="rgba(255,238,190,0.9)";for(let U=0;U<4;U++)a.beginPath(),a.arc(S+46+U*80,T+30,8,0,7),a.fill();const L=o.createLinearGradient(S,T,S,T+x);L.addColorStop(0,"rgba(255,215,150,0.8)"),L.addColorStop(1,"rgba(255,160,80,0.55)"),o.fillStyle=L,o.fillRect(S+4,T+4,w-8,x-8),o.fillStyle="rgba(20,10,0,0.6)";for(let U=0;U<3;U++)i==="retail"||i==="beach"?o.fillRect(S+30+U*96,T+105+l()*20,42,90):o.fillRect(S+28+U*98,T+120,56,76)}a.fillStyle="rgba(240,240,235,0.2)",a.fillRect(S+w/2-2,T,4,x);const A=h+392;a.fillStyle="#222",a.fillRect(A-6,186,100,214),a.fillStyle=f.glassTop,a.fillRect(A,192,88,200),a.fillStyle="rgba(255,200,130,0.3)",a.fillRect(A,192,88,200),a.fillStyle="#d9c79a",a.fillRect(A+72,288,5,30),D&&(o.fillStyle="rgba(255,190,110,0.65)",o.fillRect(A+2,194,84,198)),a.fillStyle=f.base,a.fillRect(h,400,512,48),a.fillStyle="rgba(255,255,255,0.1)",a.fillRect(h,400,512,4)}return Js(a,1024,448,l,12,"rgba(20,15,10,0.08)"),{map:un(s,{aniso:16}),emissiveMap:un(r,{aniso:8}),tileW:10,tileH:4.2}}function f_(){const i=[["retail","retail",301],["luxury","luxury",302],["beach","beach",303],["brick","brick",304],["lobby","lobby",305],["hotel","hotel",306]],e={};for(const[t,n,s]of i){const r=u_(n,s),a=new ce({map:r.map,emissiveMap:r.emissiveMap,emissive:new ht(16777215),emissiveIntensity:.7,roughness:t==="lobby"?.25:.7,metalness:t==="lobby"?.45:.02,envMapIntensity:t==="lobby"?.9:.4});a.userData.tileW=r.tileW,a.userData.tileH=r.tileH,a.name=`storefront-${t}`,e[t]=a}return e}function h_(i,{w:e=1024,h:t=256,bg:n="#111",color:s="#fff",font:r='900 150px "Arial Narrow", Impact, sans-serif',border:a=null,sub:o=null,subColor:l=null,italic:c=!1,align:f="center",glow:p=null,pad:d=0}={}){const h=cn(e,t),m=h.getContext("2d");n?(m.fillStyle=n,m.fillRect(0,0,e,t)):m.clearRect(0,0,e,t),a&&(m.strokeStyle=a,m.lineWidth=Math.max(6,t*.035),m.strokeRect(m.lineWidth/2,m.lineWidth/2,e-m.lineWidth,t-m.lineWidth)),m.textAlign=f,m.textBaseline="middle",m.font=r,c&&(m.save(),m.transform(1,0,-.12,1,t*.06,0)),p&&(m.shadowColor=p,m.shadowBlur=28);let _=parseInt(r.match(/(\d+)px/)?.[1]||"150",10);do m.font=r.replace(/\d+px/,`${_}px`),_-=4;while(m.measureText(i).width>e-d*2-30&&_>24);const u=f==="center"?e/2:f==="left"?d+20:e-d-20,g=o?t*.43:t*.52;return m.fillStyle=s,m.fillText(i,u,g),p&&(m.shadowBlur=0,m.fillText(i,u,g)),c&&m.restore(),o&&(m.font=`700 ${Math.round(t*.16)}px "Helvetica Neue", Arial, sans-serif`,m.fillStyle=l||s,m.fillText(o,e/2,t*.8)),h}function Zn(i){const e=h_(i.text,i);return un(e,{repeat:!1,aniso:16})}function d_(){const t=cn(2048,512),n=t.getContext("2d");n.clearRect(0,0,2048,512);const s="HOLLYWOOD".split(""),r=400;return s.forEach((a,o)=>{const l=[150,165,130,130,160,150,170,165,150];let f=(2048-(l.reduce((h,m)=>h+m,0)+40*(s.length-1)))/2;for(let h=0;h<o;h++)f+=l[h]+40;const p=l[o],d=300+(o===4||o===5?10:0);n.save(),n.translate(f+p/2,r),n.transform(1,0,(o-4)*.012,1,0,0),n.font=`900 ${d}px "Arial Narrow", Impact, sans-serif`,n.textAlign="center",n.textBaseline="alphabetic",n.fillStyle="rgba(30,25,20,0.4)",n.fillText(a,8,8),n.fillStyle="#f4efe4",n.fillText(a,0,0),n.fillStyle="rgba(120,105,85,0.35)";for(let h=0;h<10;h++)n.fillRect(-p/2+(h*37+o*13)%p,-d*(.3+h*.19%.6),3+h*7%5,18+h*11%40);n.restore()}),un(t,{repeat:!1,aniso:16})}function p_(){const t=cn(1024,256),n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,"#f8f1df"),s.addColorStop(1,"#e8dcc0"),n.fillStyle=s,n.fillRect(0,0,1024,256),n.strokeStyle="#1d6a8a",n.lineWidth=14,n.strokeRect(7,7,1010,242),n.fillStyle="#1d5f83",n.textAlign="center",n.textBaseline="middle",n.font='900 112px "Arial Narrow", Impact, sans-serif',n.fillText("SANTA MONICA",1024/2,96),n.fillStyle="#c9512f",n.font='900 66px "Arial Narrow", Impact, sans-serif',n.fillText("YACHT HARBOR  ·  PIER",1024/2,190),n.strokeStyle="#1d6a8a",n.lineWidth=5;for(let r=0;r<2;r++){n.beginPath();for(let a=0;a<=1024;a+=8)n.lineTo(a,222+r*12+Math.sin(a*.04+r)*5);n.stroke()}return un(t,{repeat:!1,aniso:16})}function m_(){const t=cn(1024,256),n=t.getContext("2d");n.fillStyle="#101417",n.fillRect(0,0,1024,256),n.strokeStyle="#f4f1e8",n.lineWidth=8,n.strokeRect(10,10,1004,236),n.fillStyle="#f7f4ea",n.textAlign="center",n.textBaseline="middle",n.font='900 168px "Arial Narrow", Impact, sans-serif',n.letterSpacing="14px",n.fillText("VENICE",1024/2,124),n.strokeStyle="#44c2c9",n.lineWidth=7;for(let s=0;s<2;s++){n.beginPath();for(let r=150;r<=874;r+=8)n.lineTo(r,208+s*12+Math.sin(r*.045+s)*5);n.stroke()}return un(t,{repeat:!1,aniso:16})}function g_(){const t=cn(1024,256),n=t.getContext("2d");return n.fillStyle="#171513",n.fillRect(0,0,1024,256),n.strokeStyle="#d8b56a",n.lineWidth=10,n.strokeRect(12,12,1e3,232),n.strokeStyle="rgba(216,181,106,0.5)",n.lineWidth=3,n.strokeRect(28,28,968,200),n.fillStyle="#e7c881",n.textAlign="center",n.textBaseline="middle",n.font='900 150px "Arial Narrow", Impact, sans-serif',n.letterSpacing="8px",n.fillText("RODEO DRIVE",1024/2,118),n.font='700 44px "Helvetica Neue", Arial, sans-serif',n.letterSpacing="12px",n.fillStyle="#f1e5ca",n.fillText("BEVERLY HILLS",1024/2,210),un(t,{repeat:!1,aniso:16})}function x_(){const e=cn(256,256),t=e.getContext("2d");t.fillStyle="#b7afa2",t.fillRect(0,0,256,256),ui(t,256,256,v_(91),900,["rgba(255,255,255,0.08)","rgba(0,0,0,0.06)"],.5,2),t.fillStyle="#3b3936",t.fillRect(28,28,200,200),t.fillStyle="#c9a14a",t.strokeStyle="#e4c574",t.lineWidth=5,t.beginPath();for(let n=0;n<10;n++){const s=n%2?40:88,r=-Math.PI/2+n*Math.PI/5,a=128+Math.cos(r)*s,o=122+Math.sin(r)*s;n===0?t.moveTo(a,o):t.lineTo(a,o)}return t.closePath(),t.fill(),t.stroke(),t.fillStyle="#3b3936",t.font="900 22px Arial, sans-serif",t.textAlign="center",t.fillText("HOLLYWOOD",128,198),un(e,{repeat:!1,aniso:16})}function v_(i){return Rn(i)}function ih(i){const n=cn(1024,512),s=n.getContext("2d"),r=Rn(500+i*17);if(i===0){const a=s.createLinearGradient(0,0,1024,512);a.addColorStop(0,"#2a1a3e"),a.addColorStop(.5,"#c2443f"),a.addColorStop(1,"#ffb347"),s.fillStyle=a,s.fillRect(0,0,1024,512),s.fillStyle="#ffe08a",s.beginPath(),s.arc(760,300,150,0,7),s.fill(),s.fillStyle="#2a1a3e";for(let o=0;o<8;o++)s.fillRect(560,260+o*24,420,8+o*1.5);s.fillStyle="#160d20",s.fillRect(150,260,18,252);for(let o=0;o<8;o++)s.save(),s.translate(159,260),s.rotate((o-3.5)*.42),s.beginPath(),s.ellipse(0,-95,26,110,0,0,7),s.fill(),s.restore();s.fillStyle="#fff6e0",s.font='900 128px "Arial Narrow", Impact, sans-serif',s.textAlign="left",s.fillText("SUNSET",250,120),s.fillStyle="#ffe7b0",s.font='900 72px "Arial Narrow", Impact, sans-serif',s.fillText("DRIVE  LOS  ANGELES",254,190)}else if(i===1)s.fillStyle="#f4e7cf",s.fillRect(0,0,1024,512),s.fillStyle="#d8572f",s.fillRect(0,0,46,512),s.fillStyle="#b33b2b",s.font='900 170px "Arial Narrow", Impact, sans-serif',s.textAlign="center",s.fillText("LOS ANGELES",1024/2,200),s.fillStyle="#243b3e",s.font='900 92px "Arial Narrow", Impact, sans-serif',s.fillText("COME FOR THE GOLDEN HOUR",1024/2,322),s.fillStyle="#d8572f",s.fillRect(90,380,844,12),s.fillStyle="#243b3e",s.font="700 46px Georgia, serif",s.fillText("visit  ·  explore  ·  cruise",1024/2,450);else if(i===2){s.fillStyle="#0f4c63",s.fillRect(0,0,1024,512);const a=s.createLinearGradient(0,0,0,512);a.addColorStop(0,"#43b5c4"),a.addColorStop(1,"#f7c56b"),s.fillStyle=a,s.beginPath(),s.arc(820,256,250,0,7),s.fill(),s.strokeStyle="#ffffff",s.lineWidth=12,s.beginPath(),s.arc(820,256,170,0,7),s.stroke();for(let o=0;o<12;o++)s.save(),s.translate(820,256),s.rotate(o*Math.PI/6),s.beginPath(),s.moveTo(0,0),s.lineTo(0,-170),s.stroke(),s.fillStyle=["#ef5b5b","#f5c84c","#41a6b0"][o%3],s.beginPath(),s.arc(0,-170,15,0,7),s.fill(),s.restore();s.fillStyle="#fff7e4",s.textAlign="left",s.font='900 150px "Arial Narrow", Impact, sans-serif',s.fillText("PACIFIC",50,190),s.fillText("PARK",50,330),s.font="700 48px Arial, sans-serif",s.fillText("SANTA MONICA PIER",56,430)}else if(i===3)s.fillStyle="#14101f",s.fillRect(0,0,1024,512),s.strokeStyle="#45e0ea",s.lineWidth=10,s.shadowColor="#45e0ea",s.shadowBlur=26,s.strokeRect(36,36,952,440),s.fillStyle="#ff7ac8",s.font='900 152px "Arial Narrow", Impact, sans-serif',s.textAlign="center",s.fillText("K-TOWN",1024/2,232),s.shadowColor="#ffd166",s.fillStyle="#ffd166",s.font='900 76px "Arial Narrow", Impact, sans-serif',s.fillText("OPEN LATE  ·  WILSHIRE BLVD",1024/2,370),s.shadowBlur=0;else{s.fillStyle="#e9b94b",s.fillRect(0,0,1024,512);const a=["#d24b35","#2b7d87","#f4e6c8","#1f2d3a","#e07c9c","#6e9b5b"];for(let o=0;o<14;o++)s.fillStyle=a[r()*a.length|0],s.beginPath(),s.moveTo(r()*1024,r()*512),s.lineTo(r()*1024,r()*512),s.lineTo(r()*1024,r()*512),s.closePath(),s.fill();s.fillStyle="rgba(18,20,24,0.85)",s.fillRect(0,300,1024,212),s.fillStyle="#f7e9c9",s.font='900 138px "Arial Narrow", Impact, sans-serif',s.textAlign="center",s.fillText("ARTS DISTRICT",1024/2,420),s.font="700 38px Arial, sans-serif",s.fillText("CREATE  ·  DRIFT  ·  REPEAT",1024/2,480)}return un(n,{repeat:!1,aniso:16})}function Kl(i="LA LIVE  ·  CRYPTO.COM ARENA  ·  "){const n=cn(2048,128),s=n.getContext("2d");return s.fillStyle="#080b10",s.fillRect(0,0,2048,128),s.textBaseline="middle",s.textAlign="center",s.font='900 78px "Arial Narrow", Impact, sans-serif',s.fillStyle="#7ff4ff",s.shadowColor="#2ad4ff",s.shadowBlur=18,s.fillText(i,2048/2,128/2+4),s.fillStyle="#ffe27a",s.fillText(i,2048/2,128/2+4),s.shadowBlur=0,un(n,{repeat:!1,aniso:8})}function __(){const t=cn(2048,128),n=t.getContext("2d");return n.fillStyle="#090c12",n.fillRect(0,0,2048,128),n.fillStyle="#ffcf5a",n.font='900 64px "Arial Narrow", Impact, sans-serif',n.textBaseline="middle",n.fillText("LA LIVE  ★  CRYPTO.COM ARENA  ★  SUNSET DRIVE  ★  LOS ANGELES  ★  LA LIVE  ★  CRYPTO.COM ARENA  ★  SUNSET DRIVE  ★  LOS ANGELES  ★  ",20,128/2+4),un(t,{aniso:8})}function yu(i="SUNSET"){const n=cn(256,128),s=n.getContext("2d");return s.fillStyle="#f4f1e6",s.fillRect(0,0,256,128),s.strokeStyle="#1e3c6e",s.lineWidth=6,s.strokeRect(4,4,248,120),s.fillStyle="#b3261e",s.font="italic 700 26px Georgia, serif",s.textAlign="center",s.fillText("California",256/2,30),s.fillStyle="#17274d",s.font='900 62px "Arial Narrow", Impact, sans-serif',s.fillText(i,256/2,92),un(n,{repeat:!1})}function S_(){const e=cn(128,128),t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);return n.addColorStop(0,"rgba(255,255,255,0.85)"),n.addColorStop(.35,"rgba(240,235,228,0.5)"),n.addColorStop(.7,"rgba(230,225,218,0.16)"),n.addColorStop(1,"rgba(230,225,218,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),un(e,{repeat:!1,srgb:!0,aniso:1})}function M_(){const e=cn(256,256),t=e.getContext("2d");t.fillStyle="#0d0d0f",t.fillRect(0,0,256,256),t.fillStyle="#17181b",t.beginPath(),t.arc(128,128,126,0,7),t.fill(),t.fillStyle="#2a2c30",t.beginPath(),t.arc(128,128,98,0,7),t.fill();const n=t.createRadialGradient(118,112,8,128,128,92);n.addColorStop(0,"#e8eaee"),n.addColorStop(.45,"#9ca2ab"),n.addColorStop(1,"#3e4249"),t.fillStyle=n,t.beginPath(),t.arc(128,128,88,0,7),t.fill(),t.fillStyle="#1a1c20";for(let s=0;s<5;s++)t.save(),t.translate(128,128),t.rotate(s*Math.PI*2/5+.31),t.beginPath(),t.ellipse(0,-56,21,26,0,0,7),t.fill(),t.restore();return t.fillStyle="#777d87",t.beginPath(),t.arc(128,128,22,0,7),t.fill(),t.fillStyle="#d7dbe0",t.beginPath(),t.arc(128,128,10,0,7),t.fill(),un(e,{repeat:!1})}function y_(i=1){const n=cn(512,192),s=n.getContext("2d"),r=Rn(i*991+7);s.clearRect(0,0,512,192);for(let a=0;a<26;a++){const o=70+r()*372,l=85+(r()-.5)*55,c=50+r()*90,f=18+r()*26,p=s.createRadialGradient(o,l,2,o,l,c),d=l>95;p.addColorStop(0,d?"rgba(255,196,158,0.5)":"rgba(255,236,222,0.55)"),p.addColorStop(.5,d?"rgba(245,165,135,0.22)":"rgba(240,214,206,0.22)"),p.addColorStop(1,"rgba(240,210,200,0)"),s.save(),s.translate(o,l),s.scale(1,f/c),s.translate(-o,-l),s.fillStyle=p,s.beginPath(),s.arc(o,l,c,0,7),s.fill(),s.restore()}return un(n,{repeat:!1,aniso:2})}function w_(){const t=cn(1024,512),n=t.getContext("2d"),s=Rn(1201);n.fillStyle="#1f7f96",n.fillRect(0,0,1024,512);const r=["#ff7c57","#ffb44a","#ffe07d","#e6547c","#7d4ca8","#26a6b5","#f7ecd6","#1f3d56"];for(let a=0;a<22;a++)n.fillStyle=r[s()*r.length|0],n.globalAlpha=.9,a%3===0?(n.beginPath(),n.arc(100+s()*824,100+s()*312,40+s()*130,0,7),n.fill()):a%3===1?(n.beginPath(),n.moveTo(s()*1024,s()*512),n.lineTo(s()*1024,s()*512),n.lineTo(s()*1024,s()*512),n.closePath(),n.fill()):(n.save(),n.translate(s()*1024,s()*512),n.rotate(s()*3),n.fillRect(-120,-14,240,28),n.restore());n.globalAlpha=1,n.fillStyle="#ffe08a",n.beginPath(),n.arc(780,170,110,0,7),n.fill(),n.fillStyle="#122320",[150,910].forEach(a=>{n.fillRect(a-10,190,20,322);for(let o=0;o<9;o++)n.save(),n.translate(a,200),n.rotate((o-4)*.38),n.beginPath(),n.ellipse(0,-95,22,105,0,0,7),n.fill(),n.restore()});for(let a=0;a<4;a++){n.strokeStyle=["#f7ecd6","#44c2c9","#f7ecd6","#ffb44a"][a],n.lineWidth=14,n.beginPath();for(let o=0;o<=1024;o+=10)n.lineTo(o,380+a*28+Math.sin(o*.026+a*1.3)*16);n.stroke()}return n.fillStyle="rgba(10,24,28,0.82)",n.fillRect(200,36,624,86),n.fillStyle="#fff4de",n.font='900 62px "Arial Narrow", Impact, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("VENICE BEACH · CALIFORNIA",1024/2,82),un(t,{repeat:!1,aniso:16})}function b_(i="#ffd27a"){const t=cn(128,128),n=t.getContext("2d"),s=n.createRadialGradient(128/2,128/2,1,128/2,128/2,128/2);return s.addColorStop(0,i),s.addColorStop(.35,i),s.addColorStop(1,"rgba(0,0,0,0)"),n.globalAlpha=.45,n.fillStyle=s,n.fillRect(0,0,128,128),un(t,{repeat:!1,aniso:1})}function E_(){const e=cn(1024,1024),t=e.getContext("2d"),n=Rn(8181);t.fillStyle="#34363a",t.fillRect(0,0,1024,1024),ui(t,1024,1024,n,26e3,["rgba(255,255,255,0.055)","rgba(0,0,0,0.09)","rgba(190,180,165,0.05)"],.5,2);const s=[.115,.235,.355,.645,.765,.885];for(const a of s){const o=t.createLinearGradient((a-.045)*1024,0,(a+.045)*1024,0);o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.5,"rgba(12,12,14,0.22)"),o.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=o,t.fillRect((a-.045)*1024,0,.09*1024,1024)}t.fillStyle="#e8b83a",t.fillRect(1024*.5-10,0,6,1024),t.fillRect(1024*.5+4,0,6,1024),t.fillStyle="#dfe0dc";for(const a of[.055,.455,.545,.945])t.fillRect(a*1024-3,0,6,1024);for(const a of[.17,.29,.4,.6,.71,.83])for(let o=0;o<3;o++)t.fillStyle="rgba(238,238,232,0.9)",t.fillRect(a*1024-3,o*(1024/3)+1024*.05,6,1024*.2);t.strokeStyle="rgba(15,15,16,0.35)",t.lineWidth=3;for(let a=0;a<4;a++){const o=(.14+a*.27)*1024;t.beginPath(),t.moveTo(0,o),t.lineTo(1024,o+(n()-.5)*4),t.stroke()}t.fillStyle="rgba(160,154,144,0.18)",t.fillRect(0,0,.055*1024,1024),t.fillRect(.945*1024,0,.055*1024,1024);const r=un(e,{aniso:16});return r.wrapS=Ms,r.wrapT=Ms,r}function Qo(i,e,t=.05,n=3){const s=new mu;i.forEach(([o,l],c)=>{c===0?s.moveTo(o,l):s.lineTo(o,l)}),s.closePath();const r=new ol(s,{depth:e-t*2,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:n,curveSegments:8});r.rotateY(-Math.PI/2),r.computeBoundingBox();const a=r.boundingBox;return r.translate(-(a.min.x+a.max.x)/2,0,0),r}function vd(i,{frontAxle:e,rearAxle:t,wheelR:n,archR:s,floorY:r=.22}){const a=i.map(c=>[c[0],c[1]]),o=a[a.length-1],l=(c,f)=>{const d=Math.PI,h=12;if(f){a.push([c+s+.07,r]);for(let m=0;m<=h;m++){const _=0+(d-0)*m/h;a.push([c+Math.cos(_)*s,n+Math.sin(_)*s])}a.push([c-s-.02,r])}else{a.push([c+s,n]);for(let m=0;m<=h;m++){const _=0+(d-0)*m/h;a.push([c+Math.cos(_)*s,n+Math.sin(_)*s])}a.push([c-s-.07,r])}};return a.push([o[0]-.12,r+.02]),l(e,!0),l(t,!1),a}const T_=new Pi({color:659479,roughness:.05,metalness:.35,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.55});function A_(i="#ff5a1f"){const e=new Nt,t=new Nt;e.add(t);const n=new Pi({color:new ht(i),metalness:.66,roughness:.24,clearcoat:1,clearcoatRoughness:.045,envMapIntensity:1.35}),s=new Pi({color:new ht(i).multiplyScalar(.55),metalness:.6,roughness:.32,clearcoat:.8,envMapIntensity:1.1}),r=new ce({color:1053205,roughness:.36,metalness:.55,envMapIntensity:.9}),a=new ce({color:526603,roughness:.62,metalness:.15}),o=T_.clone(),l=new ce({color:789518,roughness:.9,metalness:.02}),c=new ce({color:13685978,roughness:.18,metalness:.96,envMapIntensity:1.5}),f=new ce({color:3356477,roughness:.35,metalness:.85}),p=new ce({color:14146528,roughness:.12,metalness:1,envMapIntensity:1.5}),d=new ce({color:14826012,roughness:.35,metalness:.4}),h=new ce({color:3277571,emissive:16718352,emissiveIntensity:2.1,roughness:.28,metalness:.1}),m=new ce({color:16777215,emissive:16773329,emissiveIntensity:2,roughness:.2}),_=new ce({map:yu("SUNSET"),roughness:.55,metalness:.1}),u=new ce({color:15909472,roughness:.25,metalness:.9}),g=.4,v=1.36,E=-1.36,w=vd([[-2.1,.27],[-2.21,.42],[-2.2,.64],[-2.11,.82],[-1.88,.91],[-1.4,.935],[-.7,.925],[0,.905],[.72,.875],[1.42,.825],[2.02,.715],[2.19,.56],[2.19,.38],[2.06,.25]],{frontAxle:v,rearAxle:E,wheelR:g,archR:.54,floorY:.225}),x=Qo(w,1.88,.07,4),y=new P(x,n);y.castShadow=!0,y.receiveShadow=!0,t.add(y);const D=[[-1.34,.9],[-.8,1.28],[-.56,1.345],[.08,1.345],[.3,1.3],[.98,.88],[-1.34,.88]],A=new P(Qo(D,1.44,.045,3),o);A.castShadow=!0,t.add(A);const L=new P(new ct(1.32,.065,.84,3,.032),n);L.position.set(0,1.395,-.235),L.castShadow=!0,t.add(L);for(const Fe of[-1,1]){const Le=new P(new ct(.075,.065,.76,2,.025),n);Le.position.set(Fe*.695,1.135,.64),Le.rotation.x=.6,t.add(Le);const Ye=new P(new ct(.07,.06,1,2,.025),n);Ye.position.set(Fe*.7,1.318,-.25),Ye.rotation.x=.035,t.add(Ye)}const U=new P(new ct(.98,.035,.46,2,.015),r);U.position.set(0,.978,-1.46),U.rotation.x=-.055,t.add(U);for(let Fe=0;Fe<4;Fe++){const Le=new P(new Ge(.82,.018,.045),s);Le.position.set(0,1.01-Fe*.011,-1.3-Fe*.1),Le.rotation.x=-.055,t.add(Le)}for(const Fe of[-1,1]){const Le=new P(new ct(.11,.13,2.55,2,.04),r);Le.position.set(Fe*.925,.225,0),Le.castShadow=!0,t.add(Le);const Ye=new P(new ct(.07,.22,.5,2,.035),r);Ye.position.set(Fe*.942,.65,-.42),Ye.rotation.x=-.1,t.add(Ye);const pt=new P(new Ge(.085,.035,.42),n);pt.position.set(Fe*.952,.68,-.42),t.add(pt);const ne=new P(new Ge(.015,.46,.018),a);ne.position.set(Fe*.945,.66,.58),t.add(ne);const Se=new P(new ct(.15,.045,.07,2,.018),r);Se.position.set(Fe*.965,.955,.7),t.add(Se);const de=new P(new ct(.21,.095,.16,3,.042),n);de.position.set(Fe*1.04,.995,.67),de.rotation.y=Fe*-.16,de.castShadow=!0,t.add(de);const We=new P(new Ct(.15,.062),p);We.position.set(Fe*1.04,.998,.586),We.rotation.y=Math.PI,t.add(We)}const I=new P(new ct(1.84,.055,.36,2,.025),r);I.position.set(0,.185,2.12),I.castShadow=!0,t.add(I);for(const Fe of[-1,1]){const Le=new P(new ct(.34,.035,.24,2,.015),r);Le.position.set(Fe*.82,.26,2.1),Le.rotation.y=Fe*.25,t.add(Le);const Ye=new P(new ct(.5,.11,.1,2,.035),r);Ye.position.set(Fe*.61,.68,2.2),Ye.rotation.y=Fe*.2,Ye.rotation.x=-.22,t.add(Ye);const pt=new P(new ct(.43,.05,.045,2,.02),m);pt.position.set(Fe*.61,.685,2.26),pt.rotation.y=Fe*.2,pt.rotation.x=-.22,t.add(pt);const ne=new P(new ct(.035,.11,.04,2,.015),m);ne.position.set(Fe*.835,.605,2.2),ne.rotation.y=Fe*.2,t.add(ne);const Se=new P(new ct(.34,.17,.08,2,.035),r);Se.position.set(Fe*.68,.42,2.235),Se.rotation.y=Fe*.22,t.add(Se)}const F=new P(new ct(1.02,.15,.09,2,.035),r);F.position.set(0,.415,2.265),t.add(F);const V=new P(new it(.055,.055,.025,16),u);V.rotation.x=Math.PI/2,V.position.set(0,.61,2.3),t.add(V);const ee=new P(new ct(1.62,.24,.07,2,.03),r);ee.position.set(0,.545,2.27*-1),t.add(ee);const W=new P(new ct(1.76,.165,.075,2,.035),a);W.position.set(0,.76,-2.275),t.add(W);const re=new P(new ct(1.62,.058,.035,2,.02),h);re.position.set(0,.79,-2.32),t.add(re);for(const Fe of[-1,1]){const Le=new P(new ct(.065,.22,.035,2,.02),h);Le.position.set(Fe*.77,.7,-2.32),Le.rotation.z=Fe*.2,t.add(Le);const Ye=new P(new ct(.3,.035,.035,2,.015),h);Ye.position.set(Fe*.3,.74,-2.318),t.add(Ye)}const J=new P(new ct(.55,.22,.035,2,.02),r);J.position.set(0,.545,-2.315),t.add(J);const oe=new P(new Ct(.46,.155),_);oe.position.set(0,.548,-2.336),oe.rotation.y=Math.PI,t.add(oe);const Te=new P(new ct(1.68,.19,.3,2,.04),r);Te.position.set(0,.24,-2.17),t.add(Te);for(const Fe of[-.58,-.3,.3,.58]){const Le=new P(new Ge(.035,.21,.42),r);Le.position.set(Fe,.22,-2.27),t.add(Le)}for(const Fe of[-.53,-.4,.4,.53]){const Le=new P(new it(.052,.058,.16,14,1,!0),p);Le.rotation.x=Math.PI/2,Le.position.set(Fe,.33,-2.33),t.add(Le);const Ye=new P(new al(.048,14),a);Ye.rotation.y=Math.PI,Ye.position.set(Fe,.33,-2.395),t.add(Ye)}const Ve=new P(new ct(1.84,.065,.44,3,.028),n);Ve.position.set(0,1.165,-2.02),Ve.rotation.x=.11,Ve.castShadow=!0,t.add(Ve);const dt=new P(new ct(1.8,.03,.05,2,.012),r);dt.position.set(0,1.2,-2.235),t.add(dt);for(const Fe of[-1,1]){const Le=new P(new ct(.055,.22,.54,2,.022),r);Le.position.set(Fe*.93,1.145,-2.03),t.add(Le);const Ye=new P(new ct(.075,.25,.22,2,.025),r);Ye.position.set(Fe*.57,1.03,-2),Ye.rotation.x=-.12,t.add(Ye)}const te=new P(new ct(.02,.07,.26,2,.01),u);te.position.set(-.947,.81,.75),t.add(te);const he=te.clone();he.position.x=.947,t.add(he);const qe=[],ot=(Fe,Le,Ye,pt)=>{const ne=new Nt;ne.position.set(Fe*.88,g,Ye);const Se=new Nt;ne.add(Se);const de=new Nt;Se.add(de);const We=new wi(g*.79,g*.21,14,32);We.rotateY(Math.PI/2),We.scale(pt/(g*.42),1,1);const Me=new P(We,l);Me.castShadow=!0,de.add(Me);const xt=new P(new it(.28,.28,pt*.62,24,1,!0),f);xt.rotation.z=Math.PI/2,de.add(xt);const Qe=Fe*(pt/2-.035),Tt=new P(new it(.255,.255,.03,24),new ce({color:9343641,roughness:.35,metalness:.9}));Tt.rotation.z=Math.PI/2,Tt.position.x=Fe*(pt/2-.12),de.add(Tt);const Ut=new P(new ct(.07,.17,.1,2,.025),d);Ut.position.set(Fe*(pt/2-.105),.13,-.1),de.add(Ut);const Wt=new P(new wi(.292,.02,8,32),c);Wt.rotation.y=Math.PI/2,Wt.position.x=Qe,de.add(Wt);for(let yt=0;yt<7;yt++){const jt=yt/7*Math.PI*2,be=new Nt;be.rotation.x=jt;for(const dn of[-.017,.017]){const ut=new P(new ct(.034,.265,.036,2,.012),c);ut.position.set(Qe,.155,dn),be.add(ut)}de.add(be)}const B=new P(new it(.075,.085,.06,18),c);B.rotation.z=Math.PI/2,B.position.x=Qe+Fe*.012,de.add(B);const hn=new P(new it(.04,.04,.02,14),u);hn.rotation.z=Math.PI/2,hn.position.x=Qe+Fe*.045,de.add(hn),e.add(ne),qe.push({pivot:ne,steer:Se,spin:de,isFront:Le})};ot(-1,!0,v,.32),ot(1,!0,v,.32),ot(-1,!1,E,.37),ot(1,!1,E,.37);const Ue={tailMat:h,headMat:m},lt=2.1;return{root:e,body:t,wheels:qe,paintMaterial:n,paintDarkMaterial:s,brakeTargets:Ue,setPaint(Fe){n.color.set(Fe),s.color.set(Fe).multiplyScalar(.55)},setBraking(Fe){h.emissiveIntensity=Fe?5.2:lt},updateVisual({speed:Fe=0,steer:Le=0,roll:Ye=0,pitch:pt=0,braking:ne=!1,dt:Se=1/60}={}){for(const de of qe)de.isFront&&(de.steer.rotation.y=Le*.48),de.spin.rotation.x+=Fe/g*Se;t.rotation.z=Jn.lerp(t.rotation.z,Ye,.12),t.rotation.x=Jn.lerp(t.rotation.x,pt,.1),t.position.y=Jn.lerp(t.position.y,pt===0&&Ye===0?0:.012,.1),h.emissiveIntensity=Jn.lerp(h.emissiveIntensity,ne?5.4:lt,.25)}}}const Li={sedan:{len:4.55,width:1.84,wheelR:.34,frontAxle:1.4,rearAxle:-1.38,track:.82,archR:.48,belt:[[-2.12,.27],[-2.26,.44],[-2.25,.78],[-2.1,.9],[-1.5,.93],[-.7,.925],[.15,.91],[.95,.88],[1.65,.8],[2.14,.7],[2.28,.54],[2.23,.34],[2.1,.24]],cabin:[[-1.48,.915],[-.98,1.29],[-.72,1.4],[.22,1.4],[.44,1.35],[1.02,.895],[-1.48,.875]],roof:{w:1.24,y:1.44,z:-.26,len:.92},glassW:1.48,bevel:.055,headY:.7,tailY:.82,seat:null},suv:{len:4.85,width:1.96,wheelR:.39,frontAxle:1.48,rearAxle:-1.46,track:.88,archR:.56,belt:[[-2.2,.32],[-2.36,.52],[-2.36,.98],[-2.2,1.08],[-1.2,1.08],[.4,1.06],[1.35,1],[2.05,.9],[2.3,.72],[2.34,.48],[2.2,.3],[2.1,.26]],cabin:[[-2.14,1.06],[-2.02,1.66],[-1.82,1.79],[.52,1.79],[.7,1.72],[1.34,1.05],[-2.14,1.02]],roof:{w:1.54,y:1.83,z:-.58,len:2.28},glassW:1.62,bevel:.06,headY:.9,tailY:1,seat:null,roofRails:!0},taxi:{len:4.55,width:1.84,wheelR:.34,frontAxle:1.4,rearAxle:-1.38,track:.82,archR:.48,taxi:!0,belt:[[-2.12,.27],[-2.26,.44],[-2.25,.78],[-2.1,.9],[-1.5,.93],[-.7,.925],[.15,.91],[.95,.88],[1.65,.8],[2.14,.7],[2.28,.54],[2.23,.34],[2.1,.24]],cabin:[[-1.48,.915],[-.98,1.29],[-.72,1.4],[.22,1.4],[.44,1.35],[1.02,.895],[-1.48,.875]],roof:{w:1.24,y:1.44,z:-.26,len:.92},glassW:1.48,bevel:.055,headY:.7,tailY:.82,seat:null},van:{len:5.15,width:2,wheelR:.38,frontAxle:1.6,rearAxle:-1.55,track:.9,archR:.55,belt:[[-2.38,.32],[-2.55,.5],[-2.55,1.05],[-2.42,1.12],[-1.2,1.12],[.6,1.1],[1.5,1.03],[2.2,.94],[2.42,.74],[2.46,.48],[2.32,.3],[2.2,.26]],cabin:[[-2.42,1.1],[-2.38,1.98],[-2.22,2.08],[1.05,2.02],[1.2,1.94],[1.52,1.08],[-2.42,1.06]],roof:{w:1.7,y:2.11,z:-.9,len:3},glassW:1.72,bevel:.06,headY:.92,tailY:1,seat:null,sidePanel:!0},classic:{len:5.05,width:1.94,wheelR:.355,frontAxle:1.62,rearAxle:-1.5,track:.86,archR:.5,classic:!0,belt:[[-2.42,.27],[-2.56,.44],[-2.55,.72],[-2.38,.84],[-1.6,.88],[-.7,.88],[.1,.87],[.95,.84],[1.75,.79],[2.32,.68],[2.48,.52],[2.4,.32],[2.25,.23]],cabin:[[-1.5,.865],[-1.08,1.24],[-.86,1.35],[.16,1.35],[.34,1.3],[.96,.85],[-1.5,.83]],roof:{w:1.34,y:1.39,z:-.36,len:1.02},glassW:1.52,bevel:.055,headY:.67,tailY:.76,seat:null,whiteWall:!0,chromeBumpers:!0},sports:{len:4.5,width:1.95,wheelR:.35,frontAxle:1.4,rearAxle:-1.36,track:.86,archR:.5,belt:[[-2.08,.22],[-2.22,.36],[-2.22,.6],[-2.06,.72],[-1.3,.8],[-.4,.82],[.5,.79],[1.2,.71],[1.95,.58],[2.18,.46],[2.18,.31],[2.05,.21]],cabin:[[-1.25,.8],[-.66,1.11],[-.36,1.17],[.24,1.15],[.48,1.08],[1.1,.76],[-1.25,.76]],roof:{w:1.2,y:1.21,z:-.2,len:.78},glassW:1.42,bevel:.065,headY:.58,tailY:.66,seat:null,sportsTrim:!0},luxury:{len:5.15,width:1.97,wheelR:.36,frontAxle:1.62,rearAxle:-1.58,track:.87,archR:.5,belt:[[-2.42,.28],[-2.58,.45],[-2.57,.76],[-2.42,.88],[-1.7,.92],[-.7,.93],[.3,.92],[1.15,.88],[1.9,.8],[2.42,.68],[2.58,.5],[2.5,.32],[2.36,.24]],cabin:[[-1.72,.9],[-1.05,1.3],[-.75,1.4],[.35,1.4],[.6,1.34],[1.2,.88],[-1.72,.86]],roof:{w:1.34,y:1.44,z:-.2,len:1.1},glassW:1.56,bevel:.055,headY:.68,tailY:.82,seat:null,luxuryTrim:!0},pickup:{len:5.3,width:2,wheelR:.4,frontAxle:1.68,rearAxle:-1.6,track:.9,archR:.56,pickup:!0,belt:[[-2.55,.36],[-2.68,.55],[-2.68,1.02],[-2.5,1.12],[-1.2,1.12],[.45,1.1],[1.25,1.04],[2,.95],[2.44,.8],[2.6,.6],[2.52,.38],[2.36,.3]],cabin:[[-1.28,1.1],[-1.18,1.78],[-.95,1.88],[.5,1.88],[.72,1.8],[1.35,1.08],[-1.28,1.06]],roof:{w:1.6,y:1.92,z:-.25,len:1.45},glassW:1.66,bevel:.06,headY:.95,tailY:.92,seat:null},police:{len:4.85,width:1.9,wheelR:.35,frontAxle:1.48,rearAxle:-1.46,track:.85,archR:.5,police:!0,siren:!0,roofWhite:!0,belt:[[-2.25,.27],[-2.4,.45],[-2.39,.8],[-2.24,.92],[-1.55,.95],[-.7,.95],[.2,.93],[1,.9],[1.72,.82],[2.26,.71],[2.4,.54],[2.34,.34],[2.2,.24]],cabin:[[-1.56,.935],[-1.04,1.31],[-.76,1.42],[.24,1.42],[.48,1.36],[1.08,.91],[-1.56,.895]],roof:{w:1.3,y:1.46,z:-.27,len:.96},glassW:1.52,bevel:.055,headY:.72,tailY:.84,seat:null}};Li.bus={len:11.3,width:2.55,wheelR:.5,track:1.08,custom:"bus",collRadius:4.4};Li.semi={len:15.2,width:2.55,wheelR:.52,track:1.1,custom:"semi",collRadius:4.8};Li.fire={len:9.4,width:2.5,wheelR:.5,track:1.08,custom:"fire",collRadius:3.8,siren:!0};Li.ambulance={len:7.4,width:2.4,wheelR:.44,track:1.02,custom:"ambulance",collRadius:3.2,siren:!0};Li.rickshaw={len:2.8,width:1.36,wheelR:.3,track:.62,custom:"rickshaw",collRadius:1.7};const R_=new ce({color:855311,roughness:.92}),Ga=new Pi({color:725529,roughness:.06,metalness:.4,clearcoat:1,envMapIntensity:1.4}),C_=new ce({color:15855592,roughness:.8}),qn=new ce({color:921361,roughness:.65,metalness:.15}),zn=new ce({color:14014942,roughness:.14,metalness:1,envMapIntensity:1.4}),Gr=new ce({color:16774880,emissive:16772552,emissiveIntensity:1.5,roughness:.3}),Vr=new ce({color:3998981,emissive:16719122,emissiveIntensity:1.7,roughness:.35}),sh=new ce({map:M_(),roughness:.42,metalness:.55}),Cr=new ce({color:12172996,roughness:.32,metalness:.8,envMapIntensity:1.1}),P_=new ce({color:1315862,roughness:.85}),L_=Zn({text:"TAXI",w:256,h:128,bg:"#ffe27a",color:"#151515",font:'900 92px "Arial Narrow", Impact, sans-serif'}),I_=Zn({text:"METRO  ·  K9 ELECTRIC",w:512,h:128,bg:"#0d1014",color:"#ffb347",font:'900 56px "Arial Narrow", Impact, sans-serif'}),D_=Zn({text:"LAFD 27",w:256,h:128,bg:"#a5170f",color:"#fff4d9",border:"#f2c35a",font:'900 68px "Arial Narrow", Impact, sans-serif'}),N_=Zn({text:"LAPD",w:256,h:128,bg:"#f4f4f0",color:"#141414",font:'900 84px "Arial Narrow", Impact, sans-serif'}),U_=Zn({text:"AMBULANCE",w:512,h:128,bg:"#f2f0ea",color:"#b6211a",font:'900 72px "Arial Narrow", Impact, sans-serif'});let Jl={};function F_(i,e){const t=`${i.toFixed(2)}_${e.toFixed(2)}`;if(!Jl[t]){const n=new wi(e*.8,e*.2,10,22);n.rotateY(Math.PI/2),n.scale(i/(e*.4),1,1),Jl[t]=n}return Jl[t]}function Wr(i,e,{tireWidth:t=.24,axles:n,whiteWall:s=!1}={}){const r=[],a=new it(e.wheelR*.98,e.wheelR*.98,.045,20);a.rotateZ(Math.PI/2);const o=n||[{z:e.frontAxle,steer:!0},{z:e.rearAxle,steer:!1}];for(const l of o){const c=l.single?[l.x??0]:[-1,1];for(const f of c){const p=l.single?1:f,d=l.dual?t*2.1:t,h=F_(d,e.wheelR),m=new Nt;m.position.set(l.single?f:f*(l.x??e.track),e.wheelR,l.z);const _=new Nt;m.add(_);const u=new Nt;_.add(u);const g=new P(h,R_);g.castShadow=!0,u.add(g);const v=new P(a,[zn,e.hubDark?qn:sh,e.hubDark?qn:sh]);if(v.position.x=p*(d*.14),u.add(v),s){const E=new P(new wi(e.wheelR*.72,.035,8,24),C_);E.rotation.y=Math.PI/2,E.position.x=p*(d*.42),u.add(E)}i.add(m),r.push({spin:u,steer:_,isFront:!!l.steer})}}return r}function ye(i,e,t,n,s,r,a,o,l=.06,c=!0){const f=new P(l>0?new ct(e,t,n,Math.max(2,Math.min(4,Math.round(l*12))),Math.min(l,e/2.2,t/2.2,n/2.2)):new Ge(e,t,n),s);return f.position.set(r,a,o),c&&(f.castShadow=!0),i.add(f),f}function jo(i,e,t,n,s,{width:r=1.35}={}){ye(i,r,.1,.34,qn,0,e,t,.04);const a=r*.4,o=new Et({color:16720920,toneMapped:!1}),l=new Et({color:2780159,toneMapped:!1}),c=ye(i,a,.15,.28,o,-r*.22,e+.11,t,.045,!1),f=ye(i,a,.15,.28,l,r*.22,e+.11,t,.045,!1);return s.push({mat:o,bright:16726566,dim:3803141,group:0}),s.push({mat:l,bright:4162303,dim:397875,group:1}),{red:c,blue:f}}function Xr(i,e,t,n,s,r,a,o,l={}){const f={phase:0};return{root:i,type:l.type,def:t,wheels:a,paintMaterial:n,_state:f,setPaint(p){n&&(n.color.set(p),l.paintDark&&l.paintDark.color.set(p).multiplyScalar(.55))},setBraking(p){s.emissiveIntensity=p?5:1.75},updateVisual({speed:p=0,steer:d=0,dt:h=1/60,braking:m=!1,roll:_=0,pitch:u=0,elapsed:g=0}={}){for(const v of a)v.isFront&&(v.steer.rotation.y=d*.4),v.spin.rotation.x+=p/t.wheelR*h;if(e&&(e.rotation.z=Jn.lerp(e.rotation.z,_,.12),e.rotation.x=Jn.lerp(e.rotation.x,u,.1)),s.emissiveIntensity=Jn.lerp(s.emissiveIntensity,m?4.9:1.75,.25),o&&o.length){const v=Math.floor(g*7+f.phase)%4,E=v===0||v===2,S=v===1||v===3;for(const T of o){const w=T.group===0?E:S;T.mat.color.setHex(w?T.bright:T.dim)}}}}}function O_(i,e,t){const n=new Nt,s=new Nt;n.add(s);const r=new Pi({color:e,metalness:.58,roughness:.3,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.2}),a=Vr.clone(),o=Gr.clone(),l=t.chromeBumpers||t.luxuryTrim?zn:qn,c=[],f=vd(t.belt,{frontAxle:t.frontAxle,rearAxle:t.rearAxle,wheelR:t.wheelR,archR:t.archR,floorY:.22}),p=new P(Qo(f,t.width-t.bevel*2,t.bevel,3),r);p.castShadow=!0,p.receiveShadow=!0,s.add(p);const d=new P(Qo(t.cabin,t.glassW,.04,2),Ga);d.castShadow=!0,s.add(d);const h=t.roof,m=t.roofWhite?new ce({color:15855850,roughness:.35,metalness:.2}):r,_=new P(new ct(h.w,.07,h.len,2,.035),m);if(_.position.set(0,h.y,h.z),_.castShadow=!0,s.add(_),t.roofRails)for(const A of[-1,1]){const L=new P(new ct(.06,.06,h.len*.86,2,.025),qn);L.position.set(A*(h.w/2-.1),h.y+.065,h.z),s.add(L)}if(t.sidePanel)for(const A of[-1,1]){const L=new P(new Ge(.02,1.15,.035),qn);L.position.set(A*(t.width/2+.002),1.15,.25),s.add(L);const U=L.clone();U.position.z=-.85,s.add(U);const I=new P(new ct(.035,.05,.24,2,.02),zn);I.position.set(A*(t.width/2+.02),1.18,0),s.add(I);const F=new P(new Ge(.015,.16,4.6),new ce({color:14721338,roughness:.6}));F.position.set(A*(t.width/2+.004),.86,-.05),s.add(F)}const u=t.len/2-.01,g=-t.len/2+.01,v=t.sportsTrim?qn:l,E=new P(new ct(t.width*.93,t.chromeBumpers?.16:.2,t.sportsTrim?.3:.24,2,.06),v);E.position.set(0,t.sportsTrim?.25:t.chromeBumpers?.46:.36,u-.04),s.add(E);const S=new P(new ct(t.width*.93,t.chromeBumpers?.16:.2,.22,2,.06),v);S.position.set(0,t.chromeBumpers?.46:t.sportsTrim?.3:.36,g+.02),s.add(S);const T=new P(new ct(t.width*(t.luxuryTrim?.5:.42),t.luxuryTrim?.24:.17,.06,2,.03),t.luxuryTrim?zn:qn);if(T.position.set(0,t.headY-.12,u+.035),s.add(T),t.luxuryTrim){for(let A=-2;A<=2;A++){const L=new P(new Ge(.025,.21,.075),qn);L.position.set(A*t.width*.055,t.headY-.12,u+.045),s.add(L)}for(const A of[-1,1]){const L=new P(new Ge(.02,.035,2.9),zn);L.position.set(A*(t.width/2+.004),h.y-.09,0),s.add(L)}}for(const A of[-1,1]){const L=new P(new ct(t.sportsTrim?.42:.4,t.sportsTrim?.075:.11,.07,2,.03),t.classic?zn:o);if(L.position.set(A*t.width*.31,t.headY,u+.035),s.add(L),t.classic){const I=new P(new ct(.32,.07,.03,2,.02),o);I.position.set(A*t.width*.31,t.headY,u+.08),s.add(I)}const U=new P(new ct(t.classic?.46:.4,t.classic?.1:.14,.06,2,.03),a);U.position.set(A*t.width*.3,t.tailY,g-.02),s.add(U)}const w=new P(new Ct(.42,.14),new ce({map:yu(i==="taxi"?"LA TAXI":i==="police"?"LAPD 1":"CALIFORNIA"),roughness:.6}));if(w.position.set(0,t.classic?.47:.5,g-.135),w.rotation.y=Math.PI,s.add(w),t.taxi){const A=new P(new ct(.62,.2,.26,2,.06),new ce({color:16769146,emissive:16765286,emissiveIntensity:.6,roughness:.4}));A.position.set(0,1.57,-.15),s.add(A);for(const L of[1,-1]){const U=new P(new Ct(.44,.18),new Et({map:L_,toneMapped:!0}));U.position.set(0,1.57,-.15+L*.135),L<0&&(U.rotation.y=Math.PI),s.add(U)}for(const L of[-1,1]){const U=new P(new Ge(.012,.14,2.4),qn);U.position.set(L*(t.width/2+.002),.7,0),s.add(U)}}if(t.sportsTrim){for(const U of[-1,1]){const I=new P(new ct(.09,.12,2.2,2,.035),qn);I.position.set(U*(t.width/2-.02),.2,0),s.add(I);const F=new P(new Ge(.06,.22,.14),qn);F.position.set(U*.55,.92,-1.92),s.add(F);const V=new P(new it(.055,.06,.16,12),zn);V.rotation.x=Math.PI/2,V.position.set(U*.45,.3,g-.08),s.add(V)}const A=new P(new ct(1.7,.055,.36,3,.024),r);A.position.set(0,1.04,-1.94),A.rotation.x=.12,A.castShadow=!0,s.add(A);const L=new P(new ct(t.width*.95,.045,.36,2,.02),qn);L.position.set(0,.17,u-.04),s.add(L)}if(t.pickup){const A=new P(new ct(t.width*.78,.08,2.5,2,.03),qn);A.position.set(0,1.165,-1.82),s.add(A);for(const U of[-1,1]){const I=new P(new Ge(.09,.09,2.5),zn);I.position.set(U*t.width*.4,1.19,-1.82),s.add(I);const F=new P(new it(.045,.045,.85,8),zn);F.position.set(U*t.width*.36,1.55,-1.05),s.add(F)}const L=new P(new it(.05,.05,t.width*.76,8),zn);L.rotation.z=Math.PI/2,L.position.set(0,1.96,-1.05),s.add(L);for(const U of[-1,1]){const I=new P(new ct(.13,.1,1.1,2,.04),qn);I.position.set(U*(t.width/2+.02),t.wheelR+t.archR+.05,t.frontAxle),s.add(I);const F=I.clone();F.position.z=t.rearAxle,s.add(F)}}if(t.police){for(const L of[-1,1]){const U=new P(new ct(.03,.56,2.15,2,.012),new ce({color:15855850,roughness:.32,metalness:.25}));U.position.set(L*(t.width/2+.012),.67,0),s.add(U);const I=new P(new Ct(.95,.3),new Et({map:N_,transparent:!0}));I.position.set(L*(t.width/2+.033),.74,.15),I.rotation.y=L*Math.PI/2,s.add(I);const F=new P(new it(.08,.09,.14,10),zn);F.rotation.x=Math.PI/2,F.position.set(L*.72,.96,.76),s.add(F)}const A=new P(new ct(1.45,.08,.08,2,.025),qn);A.position.set(0,.48,u+.2),s.add(A);for(const L of[-.55,.55]){const U=new P(new Ge(.07,.34,.08),qn);U.position.set(L,.52,u+.18),s.add(U)}jo(s,h.y+.11,h.z,1.1,c,{width:1.36})}if(!t.sportsTrim){const A=new P(new it(.045,.05,.18,8),qn);A.rotation.x=Math.PI/2,A.position.set(-t.width*.28,.22,g-.03),s.add(A)}const y=Wr(n,t,{tireWidth:i==="suv"||i==="van"||i==="pickup"?.26:.23,whiteWall:t.whiteWall}),D=Xr(n,s,t,r,a,o,y,c,{type:i});return D.paintDark=null,D}function B_(i){const e=Li.bus,t=new Nt,n=new Nt;t.add(n);const s=new Pi({color:i,metalness:.45,roughness:.32,clearcoat:.8,envMapIntensity:1.05}),r=new ce({color:15329507,roughness:.4,metalness:.25}),a=new ce({color:1316893,roughness:.4,metalness:.3}),o=Vr.clone(),l=Gr.clone(),c=Ga;ye(n,2.5,1.42,11.1,s,0,1.26,0,.26),ye(n,2.52,.98,10.9,c,0,2.3,0,.16);for(let h=-6;h<=6;h++)for(const m of[-1,1])ye(n,.06,1,.16,a,m*1.265,2.3,h*.82,.02,!1);ye(n,2.46,.84,11.08,s,0,3.06,0,.2),ye(n,2.3,.26,10.4,r,0,3.56,-.1,.15),ye(n,1.7,.22,4.8,r,0,3.76,-.6,.1),ye(n,1.4,.2,2.2,r,0,3.76,2.9,.1),ye(n,2.3,1.3,.12,c,0,2.42,5.56,.08),ye(n,2,.3,.1,z_(a,0),0,3.26,5.57,.04,!1);const f=new P(new Ct(1.8,.3),new Et({map:I_,toneMapped:!1}));f.position.set(0,3.26,5.63),n.add(f),ye(n,2.2,.95,.1,c,0,2.42,-5.56,.08);for(const h of[4.2,-.4])ye(n,.05,2.2,1.24,a,1.268,1.9,h,.03,!1),ye(n,.06,1.05,.92,c,1.28,2.35,h,.03,!1),ye(n,.05,1.05,.92,c,1.28,1.6,h,.03,!1);ye(n,2.5,.34,.26,a,0,.62,5.62,.1),ye(n,2.5,.3,.24,a,0,.62,-5.6,.1);for(const h of[-1,1])ye(n,.5,.18,.08,l,h*.85,.95,5.64,.04,!1),ye(n,.22,.42,.08,o,h*1.02,1.08,-5.63,.04,!1),ye(n,.16,.34,.7,a,h*1.38,2.55,5.35,.06),ye(n,.2,.12,.08,l,h*.85,.66,5.66,.03,!1);for(const h of[-3.2,1.2])ye(n,1.8,.26,1.5,r,0,3.9,h,.08);const p=Wr(t,e,{tireWidth:.3,axles:[{z:3.55,steer:!0},{z:-3.15,steer:!1}]}),d=Xr(t,n,e,s,o,l,p,[],{type:"bus"});return d.paintDark=null,d}function z_(i,e){const t=i.clone();return t.color.setHex(e),t}function k_(i){const e=Li.semi,t=new Nt,n=new Nt;t.add(n);const s=new Pi({color:i,metalness:.5,roughness:.3,clearcoat:.9,envMapIntensity:1.15}),r=new ce({color:15329507,roughness:.5,metalness:.25,envMapIntensity:.8}),a=new ce({color:10132639,roughness:.6,metalness:.3}),o=new ce({color:1316377,roughness:.55,metalness:.4}),l=Ga,c=Vr.clone(),f=Gr.clone();ye(n,1.2,.34,13.4,o,0,.86,0,.08),ye(n,2.42,2.35,2.85,s,0,2.12,5.45,.22),ye(n,2.46,.22,2.6,s,0,3.42,5.3,.14),ye(n,2.1,.75,.12,l,0,2.82,6.84,.08);for(const h of[-1,1]){ye(n,.1,.72,1.35,l,h*1.2,2.8,6.05,.06),ye(n,.16,.38,.5,o,h*1.38,2.92,6.6,.06);const m=new P(new it(.09,.09,3,10),zn);m.position.set(h*1.14,2.55,3.86),n.add(m),ye(n,.42,.5,1.8,zn,h*1.05,.78,4.7,.14)}ye(n,1.7,.85,.1,zn,0,1.75,6.87,.07),ye(n,2.46,.36,.26,o,0,.85,6.9,.1);for(const h of[-1,1])ye(n,.46,.2,.08,f,h*.88,1.2,6.89,.04,!1),ye(n,.3,.16,.08,f,h*.86,3,6.9,.04,!1);ye(n,2.3,.62,1.5,s,0,3.78,5,.2),ye(n,2.56,2.9,10.7,r,0,2.95,-2.45,.06);for(let h=0;h<12;h++)for(const m of[-1,1])ye(n,.03,2.78,.07,a,m*1.288,2.95,-7.5+h*.92,.01,!1);ye(n,2.5,.14,10.5,Cr,0,4.44,-2.45,.04),ye(n,2.56,.22,10.6,s,0,1.42,-2.45,.04),ye(n,2.48,2.72,.1,r,0,2.95,-7.83,.04);for(const h of[-1,1])ye(n,.2,.2,.08,c,h*1,1.32,-7.9,.04,!1),ye(n,.5,.55,.06,P_,h*.92,.6,-7,.02);ye(n,.06,2.6,.06,a,0,2.95,-7.9,.01,!1);const p=Wr(t,e,{tireWidth:.32,axles:[{z:5.75,steer:!0},{z:3.65,steer:!1,dual:!0},{z:-5.35,steer:!1,dual:!0},{z:-6.55,steer:!1,dual:!0}]}),d=Xr(t,n,e,s,c,f,p,[],{type:"semi"});return d.paintDark=null,d}function H_(i){const e=Li.fire,t=new Nt,n=new Nt;t.add(n);const s=new Pi({color:i,metalness:.4,roughness:.3,clearcoat:.85,envMapIntensity:1.1}),r=new ce({color:1382170,roughness:.6,metalness:.3}),a=Ga,o=Vr.clone(),l=Gr.clone(),c=[],f=new ce({color:15984584,roughness:.5,metalness:.25});ye(n,2.44,2.25,2.05,s,0,2,3.65,.22),ye(n,2.3,.82,.12,a,0,2.55,4.65,.08);for(const h of[-1,1])ye(n,.1,.72,1,a,h*1.21,2.55,3.85,.06);ye(n,2.46,2.55,7.25,s,0,2.08,-1.075,.16),ye(n,2.5,.28,7.2,Cr,0,3.46,-1.1,.08);for(const h of[-1,1]){for(let _=0;_<4;_++)ye(n,.04,1.15,1.42,Cr,h*1.245,1.6,.75-_*1.55,.05,!1),ye(n,.05,.1,1.3,r,h*1.25,2.24,.75-_*1.55,.02,!1);ye(n,.03,2.3,9.1,f,h*1.252,1.95,-.3,.01,!1),ye(n,.035,2.3,.28,f,h*1.255,1.95,2.3,.01,!1),ye(n,.035,2.3,.28,f,h*1.255,1.95,.78,.01,!1),ye(n,.035,2.3,.28,f,h*1.255,1.95,-.76,.01,!1),ye(n,.035,2.3,.28,f,h*1.255,1.95,-2.3,.01,!1),ye(n,.035,2.3,.28,f,h*1.255,1.95,-3.84,.01,!1);const m=new P(new Ct(1.5,.62),new Et({map:D_,transparent:!0}));m.position.set(h*1.27,2.92,3.7),m.rotation.y=h*Math.PI/2,n.add(m),ye(n,.16,.4,.5,r,h*1.38,2.72,4.42,.06),ye(n,.44,.2,.08,l,h*.86,1.28,4.7,.04,!1),ye(n,.24,.42,.08,o,h*1.02,1.2,-4.72,.04,!1)}ye(n,2.5,.38,.28,zn,0,.84,4.78,.1),ye(n,1.7,.55,.1,zn,0,1.55,4.69,.06),ye(n,2.44,.3,.34,Cr,0,.72,-4.74,.08);for(const h of[-.7,0,.7])ye(n,.42,.3,.05,new Et({color:15909690}),h,1.15,-4.73,.03,!1);for(const h of[-.42,.42]){const m=new P(new Ge(.09,.1,8.2),Cr);m.position.set(h,3.82,-.3),m.castShadow=!0,n.add(m)}for(let h=0;h<22;h++)ye(n,.86,.06,.07,Cr,0,3.82,-4.15+h*.36,.02,!1);for(const h of[-3.8,-.4,3])ye(n,.15,.42,.2,r,-.42,3.58,h,.03),ye(n,.15,.42,.2,r,.42,3.58,h,.03);ye(n,1.7,.32,2.2,r,0,3.64,-3.4,.08),ye(n,.9,.2,1.6,new ce({color:14734260,roughness:.9}),.2,3.84,-3.4,.08),jo(n,3.2,3.75,1.3,c,{width:1.6});for(const h of[-1,1]){const m=new Et({color:16726566,toneMapped:!1}),_=new P(new ni(.15,10,8),m);_.position.set(h*1.05,3.72,-4.3),n.add(_),c.push({mat:m,bright:16726566,dim:3803141,group:0})}const p=Wr(t,e,{tireWidth:.32,axles:[{z:3.55,steer:!0},{z:-2.5,steer:!1,dual:!0}]}),d=Xr(t,n,e,s,o,l,p,c,{type:"fire"});return d.paintDark=null,d}function G_(i){const e=Li.ambulance,t=new Nt,n=new Nt;t.add(n);const s=new Pi({color:i,metalness:.3,roughness:.35,clearcoat:.7,envMapIntensity:1}),r=new ce({color:1447963,roughness:.55,metalness:.3}),a=Ga,o=Vr.clone(),l=Gr.clone(),c=[],f=new ce({color:12721944,roughness:.45,metalness:.2}),p=new ce({color:15242798,roughness:.45,metalness:.2});ye(n,2.3,2.05,2.15,s,0,1.72,2.58,.22),ye(n,2.14,.8,.12,a,0,2.25,3.63,.08),ye(n,2.16,.34,2,s,0,2.92,2.45,.16);for(const m of[-1,1])ye(n,.1,.66,.95,a,m*1.14,2.24,2.72,.06),ye(n,.16,.36,.46,r,m*1.3,2.32,3.38,.06),ye(n,.38,.18,.08,l,m*.8,1.02,3.65,.04,!1),ye(n,.22,.4,.08,o,m*.95,1.2,-3.72,.04,!1);ye(n,2.34,.34,.24,r,0,.66,3.7,.09),ye(n,1.5,.34,.08,zn,0,1.2,3.64,.05),ye(n,2.42,2.5,5.1,s,0,2.12,-1.1,.16),ye(n,2.5,.2,5.15,zn,0,3.42,-1.1,.07);for(const m of[-1,1]){ye(n,.04,.42,5,f,m*1.225,1.72,-1.1,.01,!1),ye(n,.04,.16,5,p,m*1.225,2.02,-1.1,.01,!1),ye(n,.05,.72,1,a,m*1.228,2.72,.55,.05,!1);const _=new P(new Ct(2,.5),new Et({map:U_,transparent:!0}));_.position.set(m*1.248,2.72,-1.35),_.rotation.y=m*Math.PI/2,n.add(_)}ye(n,2.34,2.36,.1,s,0,2.12,-3.68,.05);for(const m of[-1,1])ye(n,.92,.8,.06,a,m*.56,2.68,-3.72,.05,!1),ye(n,.9,.2,.05,f,m*.56,1.72,-3.74,.01,!1),ye(n,.15,.15,.06,o,m*1.02,1.15,-3.72,.03,!1);jo(n,3.05,2.5,1.2,c,{width:1.5}),jo(n,3.55,-3.2,1,c,{width:1.3});for(const m of[-1,1]){const _=new Et({color:16726566,toneMapped:!1});for(const u of[-2.8,-1.1,.6])ye(n,.05,.14,.3,_,m*1.26,3.32,u,.03,!1);c.push({mat:_,bright:16726566,dim:3803141,group:m>0?0:1})}const d=Wr(t,e,{tireWidth:.28,axles:[{z:2.48,steer:!0},{z:-1.75,steer:!1}]}),h=Xr(t,n,e,s,o,l,d,c,{type:"ambulance"});return h.paintDark=null,h}function V_(i){const e=Li.rickshaw,t=new Nt,n=new Nt;t.add(n);const s=new Pi({color:i,metalness:.25,roughness:.45,clearcoat:.6}),r=new ce({color:15909424,roughness:.5,metalness:.2}),a=new ce({color:1447706,roughness:.65,metalness:.3}),o=new ce({color:3809814,roughness:.8}),l=Vr.clone(),c=Gr.clone();ye(n,1.22,.16,2.1,s,0,.48,0,.08),ye(n,.86,.86,.72,s,0,.95,1,.2),ye(n,.6,.36,.1,r,0,.98,1.38,.1),ye(n,.32,.16,.72,s,0,.66,1.06,.08);const f=new P(new ni(.12,12,10),c);f.position.set(0,1.15,1.4),n.add(f);const p=new P(new it(.045,.05,.76,8),a);p.position.set(0,1.38,1.12),p.rotation.x=-.3,n.add(p);const d=new P(new it(.035,.035,.86,8),a);d.rotation.z=Math.PI/2,d.position.set(0,1.66,1),n.add(d);for(const E of[-1,1]){const S=new P(new ni(.07,8,6),zn);S.position.set(E*.5,1.82,1),n.add(S);const T=new P(new it(.015,.015,.22,6),a);T.position.set(E*.48,1.73,1),n.add(T)}const h=new P(new it(.62,.62,.6,14,1,!0,-1.2,2.4),s);h.rotation.z=Math.PI/2,h.rotation.y=Math.PI/2,h.position.set(0,.98,.96),h.scale.set(1,1,1.15),n.add(h),ye(n,1.14,.24,.72,o,0,.86,-.42,.08);const m=ye(n,1.14,.7,.2,o,0,1.24,-.82,.08);m.rotation.x=-.12;for(const E of[-.56,.56]){for(const S of[.34,-.86]){const T=new P(new it(.035,.035,1.5,8),r);T.position.set(E,1.62,S),n.add(T)}ye(n,.06,.72,1.2,s,E*.58,1.34,-.26,.04)}const _=new P(new ct(1.32,.14,1.5,3,.07),r);_.position.set(0,2.38,-.26),_.castShadow=!0,n.add(_),ye(n,1.2,.16,.08,s,0,2.3,.44,.04);for(const E of[-1,1])ye(n,.2,.12,.06,l,E*.45,.68,-1.06,.03,!1);const u=new P(new Ct(.36,.12),new ce({map:yu("RICKSHAW"),roughness:.6}));u.position.set(0,.6,-1.085),u.rotation.y=Math.PI,n.add(u);const g=Wr(t,e,{tireWidth:.14,axles:[{x:0,z:1.08,steer:!0,single:!0},{x:.68,z:-.78,steer:!1,single:!0},{x:-.68,z:-.78,steer:!1,single:!0}]}),v=Xr(t,n,e,s,l,c,g,[],{type:"rickshaw"});return v.paintDark=null,v}function wu(i="sedan",e="#d9d9d9",t={}){const n=Li[i]||Li.sedan;let s;return n.custom==="bus"?s=B_(e):n.custom==="semi"?s=k_(e):n.custom==="fire"?s=H_(e):n.custom==="ambulance"?s=G_(e):n.custom==="rickshaw"?s=V_(e):s=O_(i,e,n),s._state&&(s._state.phase=t.phase??i.length*1.7%4),s}const Ft=.13,Ro=Math.PI/180;function ha(i,e,t,n,s){const r=new Ge(i,e,t),a=r.attributes.normal,o=r.attributes.uv;for(let l=0;l<o.count;l++){const c=Math.abs(a.getX(l)),f=Math.abs(a.getY(l));let p,d;f>.5?(p=i,d=t):c>.5?(p=t,d=e):(p=i,d=e),o.setXY(l,o.getX(l)*(p/n),o.getY(l)*(d/s))}return r.translate(0,e/2,0),r}function W_(i,e,t=.05,n=3){const s=new mu;i.forEach(([o,l],c)=>{c===0?s.moveTo(o,l):s.lineTo(o,l)}),s.closePath();const r=new ol(s,{depth:e-t*2,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:n,curveSegments:6});r.rotateY(-Math.PI/2),r.computeBoundingBox();const a=r.boundingBox;return r.translate(-(a.min.x+a.max.x)/2,0,0),r}function da(i,e,t){const n=i.userData.tileW||13.6,s=i.userData.tileH||14.4,r=i.clone();return r.map=i.map.clone(),r.map.repeat.set(Math.PI*2*e/n,t/s),r.map.needsUpdate=!0,r.emissiveMap=i.emissiveMap.clone(),r.emissiveMap.repeat.copy(r.map.repeat),r.emissiveMap.needsUpdate=!0,r}function rh(i,e){const t=Jn.clamp((-e-545)/360,0,2.1);let n=95*Math.pow(t,1.45);return n+=Math.sin(i*.0105+1.3)*12*t+Math.sin(i*.022+e*.004)*6*t+Math.sin(i*.0042+.4)*17*t,n+=Math.sin(i*.032+e*.021)*3.2*t,n}const Ns={x:55,z:-676,y:29};function Ql(i,e){let t=rh(i,e);const n=Math.hypot(i-Ns.x,(e-Ns.z)*1.25);if(n<46){const r=Jn.smoothstep(n,24,46);t=Jn.lerp(Ns.y,t,r)}const s=Math.hypot(i+222,(e+648)*1.4);if(s<42){const r=Jn.smoothstep(s,18,42),a=rh(-222,-648)+1.5;t=Jn.lerp(a,t,r)}return t}function X_(i,e,t={shadow:2048}){const n=Rn(20260728),s=[],r=c_(),a=f_(),o=(R,Y,j,O)=>{s.push({minX:R-j,maxX:R+j,minZ:Y-O,maxZ:Y+O})},l=new Ba;l.scale.setScalar(45e4);const c=l.material.uniforms;c.rayleigh.value=2.2,c.mieCoefficient.value=.012,c.mieDirectionalG.value=.86;const f=new k().setFromSphericalCoords(1,84*Ro,-74*Ro);c.sunPosition.value.copy(f);const p=new Bh,d=new Ba;d.scale.setScalar(45e4),d.material.uniforms.rayleigh.value=c.rayleigh.value,d.material.uniforms.mieCoefficient.value=c.mieCoefficient.value,d.material.uniforms.mieDirectionalG.value=c.mieDirectionalG.value,d.material.uniforms.sunPosition.value.copy(f),p.add(d);const h=new Fa(e),m=h.fromScene(p);i.environment=m.texture,i.environmentIntensity=.9,h.dispose(),i.fog=new uu(15184774,62e-5),i.add(l);const _=new Kp(11125738,12946013,.72);i.add(_);const u=new Cf(16760954,3.35);u.castShadow=!0,u.shadow.mapSize.set(t.shadow||2048,t.shadow||2048),u.shadow.camera.left=-105,u.shadow.camera.right=105,u.shadow.camera.top=105,u.shadow.camera.bottom=-105,u.shadow.camera.near=20,u.shadow.camera.far=460,u.shadow.bias=-5e-4,u.shadow.normalBias=.06,i.add(u),i.add(u.target);const g=new Cf(9415128,.55);g.position.set(80,120,-160),i.add(g);const v=[];for(let R=0;R<12;R++){const Y=y_(R+1),j=new $o({map:Y,transparent:!0,opacity:.42+n()*.2,depthWrite:!1,fog:!1}),O=new Gc(j),H=-140*Ro+(n()-.5)*125*Ro,le=1300+n()*900;O.position.set(Math.sin(H)*le-100,250+n()*280,-Math.cos(H)*le*.75-200),O.scale.set(520+n()*420,140+n()*90,1),i.add(O),v.push(O)}$l().repeat.set(60,46);const S=r_();S.repeat.set(4,36);const T=new P(new Ct(122,1500),new ce({map:S,roughness:1,metalness:0,color:16777215}));T.rotation.x=-Math.PI/2,T.position.set(-499,.012,0),T.receiveShadow=!0,i.add(T);const w=new P(new Ct(14,1500),new ce({color:9401945,roughness:.55,metalness:.05,envMapIntensity:.5}));w.rotation.x=-Math.PI/2,w.position.set(-555,.02,0),i.add(w);const x=$l();x.repeat.set(64,66);const y=new P(new Ct(1320,1350),new ce({map:x,roughness:.97,metalness:.02,color:9078144}));y.rotation.x=-Math.PI/2,y.position.set(195,-.03,40),y.receiveShadow=!0,i.add(y);const D=new P(new Ct(1500,2600),new ce({color:7827298,roughness:1}));D.rotation.x=-Math.PI/2,D.position.set(700,-.09,100),D.receiveShadow=!0,i.add(D);const A=new Ct(1500,1900,110,90);A.rotateX(-Math.PI/2);const L=new ns({uniforms:{uTime:{value:0},uSunDir:{value:f.clone()},uSunColor:{value:new ht(16761466)},uDeep:{value:new ht(1194059)},uShallow:{value:new ht(3046028)},uHorizon:{value:new ht(16102013)},uZenith:{value:new ht(5930933)},uFogColor:{value:new ht(15184774)},uFogDensity:{value:62e-5}},vertexShader:`
      uniform float uTime;
      varying vec3 vWorld;
      void main() {
        vec3 p = position;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        float w = sin(wp.x * 0.055 + uTime * 0.65) * 0.24
                + sin(wp.z * 0.09 - uTime * 0.95) * 0.16
                + sin((wp.x + wp.z) * 0.031 + uTime * 0.4) * 0.28;
        wp.y += w;
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uHorizon;
      uniform vec3 uZenith;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec3 vWorld;
      void main() {
        vec2 p = vWorld.xz;
        float t = uTime;
        float nx = cos(p.x * 0.055 + t * 0.65) * 0.34 + cos((p.x + p.y) * 0.031 + t * 0.4) * 0.22 + cos(p.x * 0.21 + p.y * 0.07 + t * 1.7) * 0.08;
        float nz = cos(p.y * 0.09 - t * 0.95) * 0.38 + cos((p.x + p.y) * 0.031 + t * 0.4) * 0.22 + cos(p.y * 0.24 - p.x * 0.04 - t * 1.5) * 0.09;
        vec3 n = normalize(vec3(nx, 1.0, nz));
        vec3 V = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - max(dot(n, V), 0.0), 4.5);
        vec3 R = reflect(-V, n);
        vec3 skyCol = mix(uHorizon, uZenith, smoothstep(-0.05, 0.55, R.y));
        skyCol = mix(skyCol, vec3(1.0, 0.72, 0.48), pow(max(dot(R, uSunDir), 0.0), 8.0) * 0.7);
        vec3 col = mix(uDeep, uShallow, clamp(1.0 - fres, 0.0, 1.0) * 0.5);
        col = mix(col, skyCol, clamp(fres * 1.08, 0.0, 0.94));
        vec3 H = normalize(uSunDir + V);
        float nh = max(dot(n, H), 0.0);
        float spec = pow(nh, 260.0) * 4.2 + pow(nh, 36.0) * 0.45;
        col += uSunColor * spec;
        // rolling foam lines near the shore
        float shore = smoothstep(-640.0, -562.0, vWorld.x);
        float band = sin(vWorld.x * 0.42 + t * 1.3 + sin(vWorld.z * 0.07) * 2.2);
        float foam = pow(clamp(band * 0.5 + 0.5, 0.0, 1.0), 7.0) * shore * (0.55 + 0.45 * sin(vWorld.z * 0.21 + t * 0.7));
        col = mix(col, vec3(1.0, 0.93, 0.84), clamp(foam, 0.0, 0.8));
        float dist = length(cameraPosition - vWorld);
        float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        col = mix(col, uFogColor, clamp(fogF, 0.0, 0.92));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),U=new P(A,L);U.position.set(-1310,-.34,0),i.add(U);const I=t_(),F=new ce({map:I,roughness:.93,metalness:.04,envMapIntensity:.35}),V=(R,Y)=>{const j=new Ct(R,Y);j.rotateX(-Math.PI/2);const O=j.attributes.uv;for(let H=0;H<O.count;H++)O.setY(H,O.getY(H)*(Y/18));return j},ee=V(18,1110);for(const R of $t){const Y=new P(ee,F);Y.position.set(R,.03,0),Y.receiveShadow=!0,i.add(Y)}const re=V(18,1066);re.rotateY(Math.PI/2);for(const R of ln){const Y=new P(re,F);Y.position.set(84,.032,R),Y.receiveShadow=!0,i.add(Y)}const J=V(18,68);for(const R of $t){const Y=new P(J,F);Y.position.set(R,.031,550),Y.receiveShadow=!0,i.add(Y)}const oe=n_(),Te=new ce({map:oe,roughness:.93,metalness:.04,envMapIntensity:.35}),Ve=new Ct(18,18);Ve.rotateX(-Math.PI/2);const dt=new oi(Ve,Te,$t.length*ln.length);dt.receiveShadow=!0;let te=0;const he=new Qn;for(const R of $t)for(const Y of ln)he.position.set(R,.052,Y),he.rotation.set(0,0,0),he.scale.set(1,1,1),he.updateMatrix(),dt.setMatrixAt(te++,he.matrix);dt.instanceMatrix.needsUpdate=!0,i.add(dt);{const R=E_(),Y=new ce({map:R,roughness:.9,metalness:.06,envMapIntensity:.4}),j=(bt,xn)=>{const pn=new Ct(bt,xn);pn.rotateX(-Math.PI/2);const Mn=pn.attributes.uv;for(let Yn=0;Yn<Mn.count;Yn++)Mn.setY(Yn,Mn.getY(Yn)*(xn/bt));return pn},O=fe.maxZ-fe.minZ,H=j(fe.half*2,O),le=new P(H,Y);le.position.set(fe.nsX,.042,(fe.maxZ+fe.minZ)/2),le.receiveShadow=!0,i.add(le);const ue=fe.maxX-fe.minX,Q=j(fe.half*2,ue);Q.rotateY(Math.PI/2);const ve=new P(Q,Y);ve.position.set((fe.maxX+fe.minX)/2,.044,fe.ewZ),ve.receiveShadow=!0,i.add(ve);const _e=new Ct(fe.half*2+1,fe.half*2+1);_e.rotateX(-Math.PI/2);const me=new P(_e,F);me.position.set(fe.nsX,.046,fe.ewZ),me.receiveShadow=!0,i.add(me),new ce({color:3816512,roughness:.92,metalness:.04});const et=$l();et.repeat.set(4,4);const Re=new ce({map:et,color:10131090,roughness:.92}),tt=(bt,xn,pn,Mn,Yn)=>{const Ln=new Ko(pn-3.6,pn+3.6,26,1,Mn,Yn);Ln.rotateX(-Math.PI/2);const yn=new P(Ln,Re);yn.position.set(bt,.041,xn),yn.receiveShadow=!0,i.add(yn)},nt=30,Be=24;tt(fe.nsX-nt,fe.ewZ-nt,nt,-Math.PI/2,Math.PI/2),tt(fe.nsX+fe.half+nt,fe.ewZ-nt,nt,Math.PI,Math.PI/2),tt(fe.nsX-Be,fe.ewZ+fe.half+Be,Be,0,Math.PI/2),tt(fe.nsX+fe.half+Be,fe.ewZ+fe.half+Be,Be,-Math.PI/2,Math.PI/2);const wt=[],Mt=(bt,xn,pn,Mn)=>{Math.abs(pn-bt)<.5&&Math.abs(Mn-xn)<.5||wt.push({x:(bt+pn)/2,z:(xn+Mn)/2,len:Math.hypot(pn-bt,Mn-xn),alongX:Math.abs(pn-bt)>Math.abs(Mn-xn)})};let ft=fe.minZ+2;for(const bt of ln)Mt(fe.nsX-fe.half-.4,ft,fe.nsX-fe.half-.4,bt-10.6),ft=bt+10.6;Mt(fe.nsX-fe.half-.4,ft,fe.nsX-fe.half-.4,fe.ewZ-fe.half-.5),Mt(fe.nsX+fe.half+.4,fe.minZ+2,fe.nsX+fe.half+.4,fe.maxZ-2),ft=fe.minX+2;for(const bt of $t)Mt(ft,fe.ewZ-fe.half-.4,bt-10.6,fe.ewZ-fe.half-.4),ft=bt+10.6;Mt(ft,fe.ewZ-fe.half-.4,fe.maxX-2,fe.ewZ-fe.half-.4),Mt(fe.minX+2,fe.ewZ+fe.half+.4,fe.maxX-2,fe.ewZ+fe.half+.4),Mt(fe.minX-.4,fe.ewZ-fe.half,fe.minX-.4,fe.ewZ+fe.half),Mt(fe.nsX-fe.half,fe.minZ+1,fe.nsX+fe.half,fe.minZ+1),Mt(fe.nsX-fe.half-.4,fe.ewZ+fe.half+.5,fe.nsX-fe.half-.4,fe.maxZ-2),Mt(fe.nsX+fe.half+.4,fe.ewZ+fe.half+.5,fe.nsX+fe.half+.4,fe.maxZ-2),Mt(fe.nsX+fe.half+.5,fe.ewZ-fe.half-.4,fe.maxX-2,fe.ewZ-fe.half-.4),Mt(fe.nsX+fe.half+.5,fe.ewZ+fe.half+.4,fe.maxX-2,fe.ewZ+fe.half+.4);const vt=new Ge(1,1,1),Ht=new ce({color:11117980,roughness:.92}),Gt=new oi(vt,Ht,wt.length);Gt.castShadow=!0,Gt.receiveShadow=!0,wt.forEach((bt,xn)=>{he.position.set(bt.x,.5,bt.z),he.rotation.set(0,bt.alongX?0:Math.PI/2,0),he.scale.set(bt.len,1,.55),he.updateMatrix(),Gt.setMatrixAt(xn,he.matrix)}),Gt.instanceMatrix.needsUpdate=!0,i.add(Gt);for(const bt of wt)bt.alongX?o(bt.x,bt.z,bt.len/2,.3):o(bt.x,bt.z,.3,bt.len/2);const en=(bt,xn,pn,Mn,Yn,Ln=26)=>{const yn=new Nt;yn.position.set(bt,0,xn);const Tn=8.4,tn=fe.half*2+3,Di=new ce({color:8159366,roughness:.5,metalness:.6}),os=new Et({map:Zn({text:Mn,sub:Yn,subColor:"#f2f4ee",w:1024,h:320,bg:"#0f6b3f",color:"#ffffff",border:"#f3f5ef",font:'900 128px "Arial Narrow", Impact, sans-serif'}),toneMapped:!0}),ls=new ce({color:1842978,roughness:.6,metalness:.4});if(pn==="z"){for(const Wn of[-1,1]){const Xn=new P(new it(.28,.34,Tn,10),Di);Xn.position.set(Wn*tn/2,Tn/2,0),yn.add(Xn)}const qi=new P(new Ge(tn+1,.42,.5),Di);qi.position.set(0,Tn-.4,0),yn.add(qi);const Ni=new P(new Ge(Ln+.5,Ln*.31+.5,.22),ls);Ni.position.set(0,Tn-2.4,0),yn.add(Ni);for(const Wn of[1,-1]){const Xn=new P(new Ct(Ln,Ln*.31),os);Xn.position.set(0,Tn-2.4,Wn*.13),Wn<0&&(Xn.rotation.y=Math.PI),yn.add(Xn)}}else{for(const Wn of[-1,1]){const Xn=new P(new it(.28,.34,Tn,10),Di);Xn.position.set(0,Tn/2,Wn*tn/2),yn.add(Xn)}const qi=new P(new Ge(.5,.42,tn+1),Di);qi.position.set(0,Tn-.4,0),yn.add(qi);const Ni=new P(new Ge(.22,Ln*.31+.5,Ln+.5),ls);Ni.position.set(0,Tn-2.4,0),yn.add(Ni);for(const Wn of[1,-1]){const Xn=new P(new Ct(Ln,Ln*.31),os);Xn.position.set(Wn*.13,Tn-2.4,0),Xn.rotation.y=Wn*Math.PI/2,yn.add(Xn)}}i.add(yn)};en(fe.nsX,-220,"z","I-110  HARBOR FWY","DOWNTOWN LA  ·  SOUTH BAY",24),en(fe.nsX,260,"z","I-110  NORTH","DOWNTOWN  ·  HOLLYWOOD",23),en(250,fe.ewZ,"x","I-10  SANTA MONICA FWY","SANTA MONICA  ←  →  DOWNTOWN LA",25),en(-90,fe.ewZ,"x","I-10  WEST","SANTA MONICA  ·  VENICE",22),en(fe.nsX+fe.half+41,594-fe.half-34,"x","EXIT 14  ·  LA LIVE","CITY CENTER",20)}const qe=i_(),ot=new ce({map:qe,roughness:.9,metalness:.02,envMapIntensity:.3,color:16777215}),Ue=ha(92,.26,92,4,4);Ue.translate(0,-.13,0);const lt=new Ct(82,82);lt.rotateX(-Math.PI/2);const Fe=s_();Fe.repeat.set(7,7);const Le=new ce({map:Fe,roughness:.98,color:16777215}),Ye=new ce({color:8223091,roughness:.95}),pt=new ce({color:3947584,roughness:.92}),ne=[];for(let R=0;R<$t.length-1;R++)for(let Y=0;Y<ln.length-1;Y++){const j=($t[R]+$t[R+1])/2,O=(ln[Y]+ln[Y+1])/2;ne.push({ix:R,jz:Y,cx:j,cz:O})}for(const R of ne){const Y=new P(Ue,ot);Y.position.set(R.cx,Ft,R.cz),Y.receiveShadow=!0,i.add(Y);const j=Mu(R.cx,R.cz).id,O=(R.ix+R.jz*3)%11===4&&j!=="downtown",H=O||j==="beverly-hills"||j==="hollywood"||j==="inglewood"?Le:j==="arts"||j==="downtown"||j==="culver"?Ye:pt,le=new P(lt,H);le.position.set(R.cx,Ft+.006,R.cz),le.receiveShadow=!0,i.add(le),R.district=j,R.park=O&&R.ix>=1&&R.ix<=7&&R.jz>=1&&R.jz<=7}const Se=new ce({color:3881530,roughness:.9,metalness:.1}),de=new ce({color:9341829,roughness:.85,metalness:.15}),We=new ce({color:7171953,roughness:.7,metalness:.35}),Me=new ce({color:2369581,roughness:.45,metalness:.7}),xt=new ce({color:15328472,roughness:.65,metalness:.05}),Qe=[0,1,2,3,4].map(R=>ih(R));let Tt=0;const Ut=(R,Y)=>{const j={downtown:[["glass",3],["glassTeal",3],["glassDark",2],["modern",2],["concrete",2],["deco",1]],hollywood:[["deco",4],["stuccoCream",3],["concrete",2],["brick",2],["stuccoPink",2],["modern",1]],"beverly-hills":[["stuccoCream",3],["stuccoPink",3],["deco",2],["modern",2],["concrete",1],["stuccoMint",1]],"santa-monica":[["stuccoBlue",3],["stuccoCream",3],["stuccoPink",2],["modern",2],["brick",1],["glassTeal",1]],venice:[["stuccoMint",3],["stuccoPink",3],["stuccoBlue",2],["brick",2],["stuccoCream",1]],koreatown:[["concrete",3],["modern",3],["deco",2],["glassTeal",2],["glass",1],["brick",1]],arts:[["brick",5],["concrete",2],["modern",2],["glassDark",1]],culver:[["modern",3],["glassTeal",2],["concrete",2],["stuccoCream",2],["brick",1]],inglewood:[["stuccoCream",3],["concrete",2],["modern",2],["brick",2],["stuccoMint",1]],la:[["stuccoCream",2],["concrete",2]]},O=j[R]||j.la,H=O.reduce((ue,[,Q])=>ue+Q,0);let le=Y()*H;for(const[ue,Q]of O)if(le-=Q,le<=0)return ue;return O[0][0]},Wt=(R,Y,j)=>R.startsWith("glass")?"lobby":R==="modern"?j()<.5?"lobby":Y==="santa-monica"||Y==="venice"?"beach":"retail":R==="brick"?"brick":R==="deco"?j()<.55?"luxury":j()<.5?"hotel":"retail":R==="concrete"?j()<.4?"lobby":"retail":R==="stuccoPink"||R==="stuccoBlue"?Y==="beverly-hills"||Y==="hollywood"||j()<.5?"hotel":"beach":R==="stuccoMint"?j()<.6?"beach":"retail":j()<.5?"retail":"hotel",B=(R,Y,j)=>{const O=j();return R==="downtown"?Y.startsWith("glass")?14+Math.floor(O*26):Y==="modern"?10+Math.floor(O*16):8+Math.floor(O*12):R==="koreatown"?Y.startsWith("glass")?8+Math.floor(O*10):4+Math.floor(O*8):R==="hollywood"?2+Math.floor(O*(Y==="deco"?9:6)):R==="beverly-hills"?2+Math.floor(O*5):R==="santa-monica"?2+Math.floor(O*6):R==="venice"||R==="arts"?1+Math.floor(O*4):R==="culver"?2+Math.floor(O*6):1+Math.floor(O*5)},hn=(R,Y,j,O=0)=>{const{w:H,d:le,topY:ue}=Y,Q=Math.min(H*.82,21),ve=Q*.48,_e=new Nt;_e.position.set(0,ue+1.6+ve/2,0),_e.rotation.y=O;const me=new P(new Ge(Q+.7,ve+.7,.34),Me);_e.add(me);const et=new P(new Ct(Q,ve),new Et({map:Qe[j%Qe.length],toneMapped:!0}));et.position.z=.18,_e.add(et);for(const tt of[-1,1]){const nt=new P(new Ge(.26,2.4,.26),Me);nt.position.set(tt*Q*.3,-ve/2-1,-.1),_e.add(nt)}const Re=new P(new Ge(Q*.7,.16,.2),new Et({color:16767392}));Re.position.set(0,-ve/2-.4,.3),_e.add(Re),R.add(_e)},yt=({cx:R,cz:Y,w:j,d:O,floors:H,style:le,storefront:ue,withRoof:Q=!0,baseH:ve=4.2})=>{const _e=new Nt;_e.position.set(R,0,Y);const me=r[le]||r.concrete,et=a[ue]||a.retail,Re=new P(ha(j,ve,O,et.userData.tileW,et.userData.tileH),et);Re.position.y=Ft,Re.castShadow=!0,Re.receiveShadow=!0,_e.add(Re);const tt=H*3.6,nt=new P(ha(j,tt,O,me.userData.tileW,me.userData.tileH),me);nt.position.y=Ft+ve,nt.castShadow=!0,nt.receiveShadow=!0,_e.add(nt);const Be=Ft+ve+tt;if(Q){const wt=new P(new Ge(j+.5,.34,O+.5),le.startsWith("glass")||le==="modern"?de:Se);if(wt.position.y=Be+.17,wt.castShadow=!0,wt.receiveShadow=!0,_e.add(wt),H<=10&&j>14&&O>14){const Mt=1+Math.floor(n()*3);for(let ft=0;ft<Mt;ft++){const vt=2+n()*3.5,Ht=.9+n()*1.8,Gt=2+n()*3,en=new P(new Ge(vt,Ht,Gt),We);en.position.set((n()-.5)*(j-vt-4),Be+.34+Ht/2,(n()-.5)*(O-Gt-4)),en.castShadow=!0,_e.add(en)}}}return i.add(_e),{group:_e,topY:Be+.34,w:j,d:O,floors:H,style:le}},jt=[w_(),ih(4)],be={"0,4":"dealer","4,1":"capitol","8,1":"usbank","7,2":"wilshire","6,2":"aon","8,4":"arena","4,8":"sofi"};for(const R of ne){const Y=`${R.ix},${R.jz}`,j=be[Y],O=R.district,H=(R.ix===3||R.ix===4)&&R.jz>=1&&R.jz<=4,le=R.jz===0&&R.ix>=1&&R.ix<=4,ue=R.ix===0,Q=Rn(9e3+R.ix*131+R.jz*37);if(j){dn(j,R);continue}if(R.park)continue;let ve="1";const _e=Q();H?ve="2z":O==="downtown"?ve=_e<.45?"1":_e<.8?"2x":"2z":O==="hollywood"||O==="koreatown"||O==="beverly-hills"?ve=_e<.22?"1":_e<.52?"2x":_e<.82?"2z":"4":ve=_e<.2?"1":_e<.48?"2x":_e<.76?"2z":"4";const me=3.2;let et=[];const Re=41;ve==="1"?et=[[-Re,Re,-Re,Re]]:ve==="2x"?et=[[-Re,-me/2,-Re,Re],[me/2,Re,-Re,Re]]:ve==="2z"?et=[[-Re,Re,-Re,-me/2],[-Re,Re,me/2,Re]]:et=[[-Re,-me/2,-Re,-me/2],[me/2,Re,-Re,-me/2],[-Re,-me/2,me/2,Re],[me/2,Re,me/2,Re]],et.length>1&&Q()<.35&&ve==="4"&&(et=[[-Re,-me/2,-Re,Re],[me/2,Re,-Re,me/2],[me/2,Re,me/2,Re]]);const tt=[];for(const[nt,Be,wt,Mt]of et){const ft=.8+Q()*2.2,vt=Be-nt-ft*2,Ht=Mt-wt-ft*2;if(vt<8||Ht<8)continue;let Gt;H?Gt=["deco","stuccoCream","deco","modern","stuccoPink"][Math.floor(Q()*5)]:Gt=Ut(O,Q);let en=B(O,Gt,Q);H&&(en=2+Math.floor(Q()*3)),le&&(en=2+Math.floor(Q()*5));let bt=H?"luxury":Wt(Gt,O,Q);ue&&Q()<.65&&(bt=Q()<.6?"beach":"hotel"),le&&Q()<.45&&(bt="luxury");const xn=R.cx+(nt+Be)/2,pn=R.cz+(wt+Mt)/2,Mn=yt({cx:xn,cz:pn,w:vt,d:Ht,floors:en,style:Gt,storefront:bt});if(o(xn,pn,vt/2,Ht/2),tt.push(Mn),Tt<9&&en<=7&&vt>15&&Ht>12&&Q()<.2&&!H){const Yn=Tt%5,Ln=Q()<.5?0:Math.PI/2;hn(Mn.group,Mn,Yn,Ln),Tt++}}if((O==="venice"||O==="arts")&&Q()<.55&&tt.length>0){const nt=jt[O==="venice"?0:1],Be=16+Q()*6,wt=6.2,Mt=Q()<.5?1:-1,ft=new P(new Ge(Be,wt,.5),[Me,Me,Me,Me,new ce({map:nt,roughness:.85}),new ce({map:nt,roughness:.85})]);Q()<.5?(ft.position.set(R.cx+(Q()-.5)*24,Ft+wt/2,R.cz+Mt*38.5),o(ft.position.x,ft.position.z,Be/2,.35)):(ft.rotation.y=Math.PI/2,ft.position.set(R.cx+Mt*38.5,Ft+wt/2,R.cz+(Q()-.5)*24),o(ft.position.x,ft.position.z,.35,Be/2)),ft.castShadow=!0,ft.receiveShadow=!0,i.add(ft)}}function dn(R,Y,j){const{cx:O,cz:H}=Y;if(R==="capitol"){yt({cx:O,cz:H,w:30,d:24,floors:2,style:"deco",storefront:"luxury"}),o(O,H,15,12);const le=da(r.deco,6.4,52),ue=new P(new it(6,6.7,52,24,1,!1),le);ue.position.set(O,11.9+26,H),ue.castShadow=!0,ue.receiveShadow=!0,i.add(ue);const Q=new ce({color:15128504,roughness:.6,metalness:.15}),ve=new P(new it(7.1,6.4,1.1,24),Q);ve.position.set(O,11.9+52+.4,H),i.add(ve);const _e=new P(new it(7.4,7.4,.6,24),Q);_e.position.set(O,11.9+53.4,H),i.add(_e);for(let nt=0;nt<5;nt++){const Be=new P(new it(6.72-nt*.045,6.74-nt*.045,.28,24),xt);Be.position.set(O,16+nt*10.4,H),i.add(Be)}const me=new P(new it(.12,.42,22,8),Me);me.position.set(O-1.2,11.9+53.4+11,H),i.add(me);const et=new P(new ni(.55,12,10),new Et({color:16726831,toneMapped:!1}));et.position.set(O-1.2,11.9+53.4+22.2,H),i.add(et);const Re=new P(new Ct(13,2.4),new Et({map:Zn({text:"CAPITOL",w:1024,h:192,bg:"#191512",color:"#f2dfb4",border:"#b9964f",font:'900 132px "Arial Narrow", Impact, sans-serif'}),toneMapped:!0}));Re.position.set(O,13.2,H+12.4),i.add(Re);const tt=new P(new Ct(12,3.4),new Et({color:16765846}));tt.position.set(O,Ft+2.3,H+12.06),tt.material.transparent=!0,tt.material.opacity=0,i.add(tt);return}if(R==="usbank"){yt({cx:O,cz:H,w:38,d:36,floors:3,style:"glassTeal",storefront:"lobby"}),o(O,H,19,18);const le=Ft+4.2+3*3.6,ue=152,Q=da(r.glassTeal,17,ue),ve=new P(new it(15.6,17.4,ue,28,1,!0),Q);ve.position.set(O,le+ue/2,H),ve.castShadow=!0,i.add(ve);const _e=new ce({color:15262421,roughness:.55,metalness:.3}),me=24,et=da(r.glass,14.3,me),Re=new P(new it(13.8,15.4,me,28,1,!0),et);Re.position.set(O,le+ue+me/2,H),Re.castShadow=!0,i.add(Re);const tt=12,nt=new P(new it(11.8,13.7,tt,28,1,!0),et);nt.position.set(O,le+ue+me+tt/2,H),nt.castShadow=!0,i.add(nt);const Be=10,wt=da(r.glass,10.5,Be),Mt=new P(new it(9.2,11.7,Be,28,1,!0),wt);Mt.position.set(O,le+ue+me+tt+Be/2,H),i.add(Mt);const ft=le+ue+me+tt+Be,vt=new P(new it(11.9,11.9,.8,28),_e);vt.position.set(O,le+ue+me+tt+.2,H),i.add(vt);const Ht=new P(new it(6.5,9.3,2.2,28),_e);Ht.position.set(O,ft+1.1,H),i.add(Ht);const Gt=new P(new it(15.55,15.9,.8,32,1,!0),new Et({color:16765562,toneMapped:!1,side:Dn}));Gt.position.set(O,le+ue-1.5,H),i.add(Gt);const en=new P(new it(.14,.5,30,8),_e);en.position.set(O,ft+2.2+15,H),i.add(en);const bt=new P(new ni(.55,10,8),new Et({color:16728371,toneMapped:!1}));bt.position.set(O,ft+32.5,H),i.add(bt);return}if(R==="wilshire"){yt({cx:O,cz:H,w:37,d:32,floors:3,style:"glass",storefront:"lobby"}),o(O,H,18.5,16);const le=Ft+4.2+3*3.6,ue=176,Q=new P(ha(26,ue,26,r.glass.userData.tileW,r.glass.userData.tileH),r.glass);Q.position.set(O,le,H),Q.castShadow=!0,i.add(Q);const ve=new ce({color:14149356,roughness:.18,metalness:.55,envMapIntensity:1.3}),_e=W_([[-13.1,0],[13.1,0],[13.1,10],[-13.1,27],[-13.1,0]],26.4,.25,2),me=new P(_e,ve);me.position.set(O,le+ue-.2,H),me.castShadow=!0,i.add(me);const et=le+ue+27,Re=new P(new it(.16,.55,44,8),new ce({color:15855076,roughness:.3,metalness:.7}));Re.position.set(O,et+21,H-8),i.add(Re);const tt=new P(new ni(.6,10,8),new Et({color:16773316,toneMapped:!1}));tt.position.set(O,et+43.2,H-8),i.add(tt);for(let nt=0;nt<4;nt++){const Be=new P(new Ge(.5,ue-14,.9),new Et({color:nt%2?16765562:12577023,toneMapped:!1}));Be.position.set(O+13.2,le+ue/2,H-11.5+nt*1.6),Be.scale.y=1,Be.material.transparent=!0,Be.material.opacity=.55,i.add(Be)}return}if(R==="aon"){const le=yt({cx:O,cz:H,w:34,d:30,floors:46,style:"glassDark",storefront:"lobby"});o(O,H,17,15),da(r.glassDark,11,26);const ue=new P(ha(20,26,18,13.6,14.4),r.glassDark);ue.position.set(O,le.topY+.3,H),ue.castShadow=!0,i.add(ue);const Q=new P(new Ge(22,.9,20),de);Q.position.set(O,le.topY+26.8,H),i.add(Q);for(const _e of[-1,1])for(const me of[-1,1]){const et=new P(new Ge(.5,8,.5),Me);et.position.set(O+_e*10.4,le.topY+30.5,H+me*9.4),i.add(et)}const ve=new P(new ni(.55,10,8),new Et({color:16728371,toneMapped:!1}));ve.position.set(O,le.topY+35.2,H),i.add(ve);return}if(R==="arena"){const Q=new ce({color:2764599,roughness:.42,metalness:.65,envMapIntensity:.9}),ve=new P(new it(26,27,25,56,1,!0),Q);ve.position.set(O,Ft+25/2,H),ve.castShadow=!0,ve.receiveShadow=!0,i.add(ve),o(O,H,27,27);const _e=__(),me=new P(new it(27+.15,27+.15,5.4,56,1,!0),new Et({map:_e,toneMapped:!1,side:Dn}));me.position.set(O,Ft+15.6,H),me.rotation.y=.4,i.add(me);const et=new P(new it(27+.05,27+.05,6.5,56,1,!0),new ce({color:4022391,roughness:.15,metalness:.6,emissive:16756832,emissiveIntensity:.45,envMapIntensity:1.2}));et.position.set(O,Ft+4.2,H),i.add(et);const Re=new P(new ni(27+.4,40,14,0,Math.PI*2,0,Math.PI/2),new ce({color:12173253,roughness:.38,metalness:.55,envMapIntensity:.8}));Re.scale.y=.24,Re.position.set(O,Ft+25,H),Re.castShadow=!0,i.add(Re);const tt=new P(new ct(17,2.2,9,3,.5),new ce({color:1975082,roughness:.35,metalness:.6}));tt.position.set(O,Ft+7.6,H+27+2.2),tt.castShadow=!0,i.add(tt);const nt=new P(new Ge(15,.25,6),new Et({color:16763258,toneMapped:!1}));nt.position.set(O,Ft+6.35,H+27+2.5),i.add(nt);for(const Ht of[-7.2,7.2]){const Gt=new P(new it(.45,.5,7,12),Me);Gt.position.set(O+Ht,Ft+3.5,H+27+5.8),i.add(Gt)}const Be=new Nt;Be.position.set(O+20,0,H+27);const wt=new P(new Ge(7.5,17,1),Me);wt.position.y=Ft+8.5,Be.add(wt);const Mt=Kl("LA LIVE  ·  CRYPTO.COM ARENA  ·  "),ft=new P(new Ct(7,15.5),new Et({map:Mt,toneMapped:!1}));ft.position.set(0,Ft+8.6,.53),ft.material.map=Zn({text:"LA LIVE",w:512,h:768,bg:"#0b0f16",color:"#f7f0d8",border:"#f1bf55",sub:"DOWNTOWN",subColor:"#63e8ff",font:'900 190px "Arial Narrow", Impact, sans-serif'}),Be.add(ft);const vt=ft.clone();vt.rotation.y=Math.PI,vt.position.z=-.53,Be.add(vt),i.add(Be);return}if(R==="sofi"){const le=new Nt;le.position.set(O,0,H);const ue=1.24,Q=.9,ve=new ce({color:12106944,roughness:.45,metalness:.35,envMapIntensity:.8,side:Dn}),_e=new Nt;_e.scale.set(ue,1,Q);const me=new P(new it(25,29,16,56,1,!0),ve);me.position.y=Ft+8,_e.add(me);for(let Ht=0;Ht<36;Ht++){const Gt=Ht/36*Math.PI*2,en=new P(new Ge(.55,15,1.1),xt);en.position.set(Math.sin(Gt)*26.9,Ft+7.8,Math.cos(Gt)*26.9),en.rotation.y=Gt,_e.add(en)}const et=new P(new it(24.2,24.8,15.5,48,1,!0),new ce({color:1845812,roughness:.2,metalness:.5,emissive:16754510,emissiveIntensity:.18,side:ii}));et.position.y=Ft+8,_e.add(et),le.add(_e);const Re=new Pi({color:15856886,roughness:.25,metalness:.15,transparent:!0,opacity:.7,side:Dn,envMapIntensity:1,clearcoat:.5}),tt=new wi(28.5,3.6,12,72);tt.rotateX(Math.PI/2),tt.scale(ue*1.06,.34,Q*1.06);const nt=new P(tt,Re);nt.position.y=Ft+27.5,le.add(nt);const Be=new P(new Ko(22,30.2,64,2),new ce({color:14278112,roughness:.4,metalness:.1,transparent:!0,opacity:.62,side:Dn}));Be.rotation.x=-Math.PI/2,Be.scale.set(ue*1.04,Q*1.04,1),Be.position.y=Ft+29.2,le.add(Be);const wt=Kl("SOFI STADIUM  ·  LOS ANGELES  ·  "),Mt=new P(new it(10.5,10.5,4.6,40,1,!0),new Et({map:wt,toneMapped:!1,side:Dn}));Mt.scale.set(ue*1.05,1,Q*1.05),Mt.position.y=Ft+21,le.add(Mt);for(const[Ht,Gt]of[[-38,-25],[38,-25],[-38,25],[38,25]]){const en=new P(new it(.35,.55,36,8),Me);en.position.set(Ht,Ft+18,Gt),le.add(en);const bt=new P(new Ge(4.4,1.4,.8),new Et({color:16773327,toneMapped:!1}));bt.position.set(Ht,Ft+36,Gt),bt.lookAt(O,Ft+36,H),le.add(bt)}i.add(le),o(O,H,36.5,26.5);const ft=new P(new Ct(30,5.8),new Et({map:Zn({text:"SOFI STADIUM",w:1024,h:192,bg:"#0d131b",color:"#ffffff",border:"#5ec8f2",sub:"INGLEWOOD · CALIFORNIA",subColor:"#8fd8f5",font:'900 118px "Arial Narrow", Impact, sans-serif'}),transparent:!0,toneMapped:!0}));ft.position.set(O,Ft+9.2,H-31.5),ft.rotation.y=Math.PI,i.add(ft);const vt=ft.clone();vt.position.set(O,Ft+9.2,H+31.5),vt.rotation.y=0,i.add(vt);return}if(R==="dealer"){const le=O+4,ue=H+23,Q=new Nt;Q.position.set(le,0,ue),i.add(Q);const ve=58,_e=18,me=Ft+.36,et=7.8,Re=me+et,tt=me,nt=new ce({color:14275526,roughness:.28,metalness:.3,envMapIntensity:.9}),Be=new ce({color:2435117,roughness:.55,metalness:.35}),wt=new ce({color:15525852,roughness:.45,metalness:.2}),Mt=new Pi({color:10408674,roughness:.04,metalness:.2,clearcoat:1,transparent:!0,opacity:.2,depthWrite:!1,side:Dn,envMapIntensity:1.3}),ft=new Et({color:16773590,toneMapped:!1}),vt=new ce({color:14263621,roughness:.3,metalness:.85,envMapIntensity:1.2}),Ht=new ce({color:1382170,roughness:.4,metalness:.6}),Gt=new ce({color:12104359,roughness:.9,metalness:.05}),en=new P(new ct(ve,.36,_e,2,.08),nt);en.position.set(0,Ft+.18,0),en.receiveShadow=!0,Q.add(en);const bt=new P(new ct(ve+6,.12,9.2,2,.06),Gt);bt.position.set(0,Ft+.06,_e/2+4.7),bt.receiveShadow=!0,Q.add(bt);const xn=new Et({color:16764794,transparent:!0,opacity:.55,toneMapped:!0});for(const _t of[-27.2,27.2]){const At=new P(new Ct(.16,8.6),xn);At.rotation.x=-Math.PI/2,At.position.set(_t,Ft+.125,_e/2+4.7),Q.add(At)}const pn=new P(new Ge(ve,et,.5),Be);pn.position.set(0,me+et/2,-_e/2+.25),pn.castShadow=!0,pn.receiveShadow=!0,Q.add(pn);for(const _t of[-1,1]){const At=new P(new Ge(.5,et,_e),Be);At.position.set(_t*(ve/2-.25),me+et/2,0),At.castShadow=!0,At.receiveShadow=!0,Q.add(At);const mn=new P(new Ge(.1,et-1.2,.22),vt);mn.position.set(_t*(ve/2-.02),me+et/2,_e/2-.8),Q.add(mn)}const Mn=Kl("SUNSET MOTORS  ·  SPORTS  ·  LUXURY  ·  CLASSIC  ·  ELECTRIC  ·  EMERGENCY  ·  "),Yn=new P(new Ct(ve-8,1.15),new Et({map:Mn,toneMapped:!1}));Yn.position.set(0,me+et-1.25,-_e/2+.52),Q.add(Yn);for(let _t=-2;_t<=2;_t++){const At=new P(new Ct(5.2,3),new ce({color:_t%2?1847106:3810328,emissive:_t%2?1454410:4859664,emissiveIntensity:.9,roughness:.5}));At.position.set(_t*9.5,me+3.4,-_e/2+.52),Q.add(At);const mn=new P(new Ge(5.5,3.3,.08),vt);mn.position.set(_t*9.5,me+3.4,-_e/2+.47),Q.add(mn)}for(const _t of[-ve/2+2.2,-ve/6,ve/6,ve/2-2.2]){const At=new P(new Ge(.9,et,.9),wt);At.position.set(_t,me+et/2,-_e/2+2),At.castShadow=!0,Q.add(At)}for(let _t=-3;_t<=3;_t++){const At=new P(new Ge(5.4,.1,1.1),ft);At.position.set(_t*7.8,Re-.12,.5),Q.add(At);const mn=new P(new Ge(6.2,.06,1.9),new Et({color:16768432,transparent:!0,opacity:.18,depthWrite:!1,toneMapped:!1}));mn.position.copy(At.position).setY(Re-.02),Q.add(mn)}for(const _t of[-19,0,19]){const At=new Qp(16769204,26,26,1.8);At.position.set(_t,me+6.2,1),Q.add(At)}const Ln=new P(new ct(ve+2.4,.8,_e+2.2,2,.16),wt);Ln.position.set(0,Re+.4,.1),Ln.castShadow=!0,Ln.receiveShadow=!0,Q.add(Ln);const yn=new P(new Ge(ve+2.6,.28,_e+2.4),Ht);yn.position.set(0,Re+.84,.1),Q.add(yn);const Tn=new P(new Ct(ve-1,et-.5),Mt);Tn.position.set(0,me+(et-.5)/2+.1,_e/2-.02),Q.add(Tn);const tn=11;for(let _t=0;_t<=tn;_t++){const At=-ve/2+.5+_t/tn*(ve-1),mn=new P(new Ge(.15,et,.24),Ht);mn.position.set(At,me+et/2,_e/2-.02),Q.add(mn)}const Di=new P(new Ge(ve,.18,.26),Ht);Di.position.set(0,me+3.1,_e/2-.02),Q.add(Di);const os=new P(new Ge(ve,.32,.34),vt);os.position.set(0,me+.16,_e/2-.02),Q.add(os);const ls=new P(new Ge(ve+.6,.42,.5),Ht);ls.position.set(0,Re-.2,_e/2-.02),Q.add(ls);const qi=new ce({color:1319726,roughness:.12,metalness:.6,envMapIntensity:1.2});for(const _t of[-.78,.78]){const At=new P(new Ge(1.5,2.75,.08),qi);At.position.set(_t,me+1.4,_e/2+.04),Q.add(At);const mn=new P(new Ge(.06,.7,.1),vt);mn.position.set(_t*.82,me+1.35,_e/2+.13),Q.add(mn)}const Ni=Re+2.55,Wn=new P(new Ge(36.4,4.2,.6),Ht);Wn.position.set(0,Ni,_e/2+.9),Wn.castShadow=!0,Q.add(Wn);const Xn=Zn({text:"SUNSET MOTORS",sub:"LOS ANGELES  ·  NEW & PRE-OWNED  ·  TEST DRIVES DAILY",w:1536,h:208,bg:"#0c0f14",color:"#fff7e8",border:"#ffb347",subColor:"#ffc45c",font:'900 124px "Arial Narrow", Impact, sans-serif'}),Qr=new Et({map:Xn,toneMapped:!0});for(const _t of[1,-1]){const At=new P(new Ct(35.4,3.5),Qr);At.position.set(0,Ni,_e/2+.9+_t*.33),_t<0&&(At.rotation.y=Math.PI),Q.add(At)}for(const _t of[-14,-7,0,7,14]){const At=new P(new Ge(2.6,.1,.22),new Et({color:16769968,toneMapped:!1}));At.position.set(_t,Ni+2.22,_e/2+1.5),Q.add(At);const mn=new P(new Ge(.14,1.2,.14),Ht);mn.position.set(_t,Re+1.1,_e/2+1.45),Q.add(mn)}const As=new ce({color:2040617,roughness:.22,metalness:.65,envMapIntensity:1}),Fu=new Et({color:16761957,toneMapped:!1}),Ou=(_t,At,mn,zd,kd,Hd)=>{const $a=wu(_t,At);return $a.root.position.set(mn,zd,kd),$a.root.rotation.y=Hd,Q.add($a.root),$a},Od=[{type:"sports",color:"#e9e7e2",x:-19.2,rot:-.55},{type:"luxury",color:"#c9a24b",x:0,rot:.18},{type:"classic",color:"#2f5d46",x:19.2,rot:.55}];for(const _t of Od){const At=new P(new it(3.5,3.7,.22,36),As);At.position.set(_t.x,tt+.11,1.6),At.receiveShadow=!0,Q.add(At);const mn=new P(new wi(3.52,.06,6,46),Fu);mn.rotation.x=Math.PI/2,mn.position.set(_t.x,tt+.235,1.6),Q.add(mn),Ou(_t.type,_t.color,_t.x,tt+.23,1.6,_t.rot)}const Bd=[{type:"suv",color:"#f2efe8",x:-23.8,rot:Math.PI/2},{type:"pickup",color:"#1478ff",x:-16.7,rot:Math.PI/2},{type:"taxi",color:"#f2b632",x:-9.7,rot:Math.PI/2},{type:"police",color:"#14161b",x:-2.9,rot:Math.PI/2},{type:"rickshaw",color:"#9ccf37",x:2.6,rot:Math.PI/2},{type:"bus",color:"#c92a22",x:13.6,rot:Math.PI/2},{type:"van",color:"#2f5d46",x:23.2,rot:Math.PI/2}];for(const _t of Bd)Ou(_t.type,_t.color,_t.x,Ft+.12,_e/2+4.7,_t.rot);for(const _t of[-27,-18,-9,0,9,18,27]){const At=new P(new it(.14,.16,.95,10),Ht);At.position.set(_t,Ft+.48,_e/2+9),Q.add(At);const mn=new P(new ni(.16,10,8),Fu);mn.position.set(_t,Ft+1,_e/2+9),Q.add(mn)}const jr=new Nt;jr.position.set(-ve/2-2,0,_e/2+2.6);for(const _t of[-1.1,1.1]){const At=new P(new it(.22,.28,8.8,10),Ht);At.position.set(_t,4.4,0),At.castShadow=!0,jr.add(At)}const ml=new P(new Ge(5.2,3,.34),Ht);ml.position.set(0,8.1,0),ml.castShadow=!0,jr.add(ml);const Bu=new P(new Ct(4.9,2.7),new Et({map:Zn({text:"SUNSET",sub:"MOTORS · LA",w:512,h:288,bg:"#0c0f14",color:"#ffc45c",border:"#ffb347",subColor:"#fff4de",font:'900 148px "Arial Narrow", Impact, sans-serif'}),toneMapped:!0}));Bu.position.set(0,8.1,.18),jr.add(Bu),Q.add(jr),o(le,ue,ve/2,_e/2),o(le-ve/2-2,ue+_e/2+2.6,2.4,.5);return}}const ut=a_();ut.repeat.set(16,9);const St=1900,C=760,M=new Ct(St,C,110,50);M.rotateX(-Math.PI/2);const X=M.attributes.position,ge=-120,ae=-925,Ae=new ht,De=new Float32Array(X.count*3);for(let R=0;R<X.count;R++){const Y=X.getX(R)+ge,j=X.getZ(R)+ae,O=Ql(Y,j);X.setY(R,O);const H=.5+.5*Math.sin(Y*.03+j*.017)*Math.cos(Y*.011-.7);Ae.setRGB(.78+H*.26,.84+H*.16,.62+H*.22),De[R*3]=Ae.r,De[R*3+1]=Ae.g,De[R*3+2]=Ae.b}M.setAttribute("color",new $n(De,3)),M.computeVertexNormals();const ie=new P(M,new ce({map:ut,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.35}));ie.position.set(ge,0,ae),i.add(ie);const se=-222,Ie=-650,Ke=Ql(se,Ie)+25,N=new P(new Ct(126,31.5),new Et({map:d_(),transparent:!0,depthWrite:!1,toneMapped:!0,fog:!0}));N.position.set(se,Ke,Ie),N.rotation.x=-.1,N.rotation.y=.08,i.add(N);for(let R=0;R<9;R++){const Y=new P(new Ge(.8,12,.8),xt);Y.position.set(se-52+R*13,Ke-19,Ie-.8),i.add(Y)}const K=new Nt;K.position.set(Ns.x,Ns.y+.2,Ns.z);const pe=new ce({color:15196110,roughness:.78,metalness:.02}),we=new ce({color:5003862,roughness:.5,metalness:.45,envMapIntensity:.8}),Oe=new P(new it(38,40,2.2,40),new ce({color:12103325,roughness:.9}));Oe.position.y=-.9,K.add(Oe);const ze=new P(new it(11.5,12,10,28),pe);ze.position.y=5.2,K.add(ze);const mt=new P(new ni(11.5,28,14,0,Math.PI*2,0,Math.PI/2),we);mt.position.y=10.2,K.add(mt);const xe=new P(new it(.2,.7,4,8),we);xe.position.y=23,K.add(xe);for(const R of[-1,1]){const Y=new P(new Ge(22,8.2,12),pe);Y.position.set(R*18,4.3,0),K.add(Y);const j=new P(new it(5.4,5.8,6.5,20),pe);j.position.set(R*21,11.2,0),K.add(j);const O=new P(new ni(5.4,20,10,0,Math.PI*2,0,Math.PI/2),we);O.position.set(R*21,14.4,0),K.add(O)}const Pt=new P(new Ge(17,9.2,3),pe);Pt.position.set(0,4.8,9.5),K.add(Pt);for(let R=-3;R<=3;R++){const Y=new P(new it(.65,.75,8.6,10),pe);Y.position.set(R*2.5,4.6,11.2),Y.castShadow=!0,K.add(Y)}const st=new P(new Ge(24,1.2,6),pe);st.position.set(0,.5,14.5),K.add(st);const ke=new P(new Ct(21,2.6),new Et({map:Zn({text:"GRIFFITH OBSERVATORY",w:1024,h:128,bg:"#e9e2d3",color:"#2f3338",font:'900 78px "Arial Narrow", Impact, sans-serif'}),toneMapped:!0}));ke.position.set(0,9.4,11.08),K.add(ke),i.add(K);const Lt=new Ks(2.2,6,6);Lt.translate(0,3,0);const En=new ce({color:5070398,roughness:1}),di=130,Ws=new oi(Lt,En,di),Vi=Rn(777);let qr=0;for(let R=0;R<800&&qr<di;R++){const Y=-820+Vi()*1500,j=-600-Vi()*540;if(Math.hypot(Y-Ns.x,j-Ns.z)<52||Math.abs(Y+222)<80&&Math.abs(j+650)<30)continue;const O=Ql(Y,j),H=.7+Vi()*1.5;he.position.set(Y,O-.4,j),he.rotation.set(0,Vi()*6.28,0),he.scale.set(H*(.8+Vi()*.5),H,H*(.8+Vi()*.5)),he.updateMatrix(),Ws.setMatrixAt(qr++,he.matrix)}Ws.count=qr,Ws.instanceMatrix.needsUpdate=!0,i.add(Ws);const Xa=o_(),qa=new ce({map:Xa,roughness:.86,metalness:.02,envMapIntensity:.3}),Wi=(R,Y,j,O,H)=>{const le=new Ct(R,Y);le.rotateX(-Math.PI/2),le.rotateY(Math.PI/2);const ue=le.attributes.uv;for(let ve=0;ve<ue.count;ve++)ue.setXY(ve,ue.getX(ve)*R/8,ue.getY(ve)*Y/8);const Q=new P(le,qa);Q.position.set(j,H,O),Q.receiveShadow=!0,i.add(Q)},Yr=Yc-Qf;Wi(26,Yr,(Yc+Qf)/2,Kn,.085),Wi(76,136,-712,79,.072);for(let R=-760;R<=-455;R+=22)for(const Y of[Kn-11,Kn+11]){const j=new P(new it(.45,.45,3.2,8),Me);j.position.set(R,-1.2,Y),i.add(j)}const or=new ce({color:14673892,roughness:.5,metalness:.4}),rs=(R,Y,j,O,H=.1,le=1.15)=>{const ue=Math.hypot(j-R,O-Y),Q=Math.atan2(j-R,O-Y),ve=new Nt,_e=new P(new Ge(.14,.12,ue),or);_e.position.y=H+le,ve.add(_e);const me=new P(new Ge(.08,.08,ue),or);me.position.y=H+le*.55,ve.add(me);const et=Math.max(2,Math.round(ue/7));for(let Re=0;Re<=et;Re++){const tt=new P(new Ge(.13,le+.1,.13),or);tt.position.set(0,H+le/2,-ue/2+Re*ue/et),ve.add(tt)}ve.position.set((R+j)/2,0,(Y+O)/2),ve.rotation.y=Q,i.add(ve)};rs(-452,42,-648,42),rs(-452,68,-648,68),rs(-772,41,-648,41),rs(-772,108,-650,108),rs(-772,41,-772,108),rs(-650,68,-650,108),Ce({axis:"x",roadCenter:Kn,along:-466,texture:p_(),signW:20,signH:5,postH:8.4,signY:9,postColor:2060165,frameColor:15327695});const Xi=new Nt,Zr=-708,$r=89,Ts=27;Xi.position.set(Zr,0,$r);const Ii=20,Ya=new ce({color:15199468,roughness:.5,metalness:.45});for(const R of[-1.3,1.3])for(const Y of[-1,1]){const j=new P(new it(.34,.46,34,8),Ya),O=new k(R,Ts+2,0),H=new k(R,.2,Y*12);j.position.copy(O).add(H).multiplyScalar(.5),j.lookAt(H),j.rotateX(Math.PI/2),Xi.add(j)}const pi=new Nt;pi.position.y=Ts,Xi.add(pi);const Kr=new ce({color:16052711,roughness:.4,metalness:.5});for(const R of[-1.05,1.05]){const Y=new P(new wi(Ii,.28,8,72),Kr);Y.rotation.y=Math.PI/2,Y.position.x=R,pi.add(Y);const j=new P(new wi(Ii*.74,.16,8,56),Kr);j.rotation.y=Math.PI/2,j.position.x=R,pi.add(j)}const pl=new ce({color:15789540,roughness:.4,metalness:.5});for(let R=0;R<16;R++){const Y=R/16*Math.PI*2,j=new P(new it(.09,.09,Ii,6),pl);j.position.set(0,Math.cos(Y)*Ii*.5,Math.sin(Y)*Ii*.5),j.rotation.x=Y,pi.add(j)}const Za=new P(new it(2.4,2.4,8,20),new ce({color:15043422,roughness:.45,metalness:.4}));Za.rotation.z=Math.PI/2,pi.add(Za);const Jr=[16735354,16765286,5759978,16747586,16777215,11766015];for(let R=0;R<32;R++){const Y=R/32*Math.PI*2;for(const j of[-1.33,1.33]){const O=new P(new ni(.3,8,6),new Et({color:Jr[R%Jr.length],toneMapped:!1}));O.position.set(j,Math.cos(Y)*Ii,Math.sin(Y)*Ii),pi.add(O)}}const b=[],z=[15226442,15906116,2988710,9329592,4099949,14711371];for(let R=0;R<12;R++){const Y=R/12*Math.PI*2,j=new Nt;j.position.set(0,Math.cos(Y)*Ii,Math.sin(Y)*Ii);const O=new P(new ct(2.3,2.2,2.4,2,.35),new ce({color:z[R%z.length],roughness:.45,metalness:.2}));O.position.y=-1.7,j.add(O);const H=new P(new Ks(1.9,.8,4),Kr);H.position.y=-.35,H.rotation.y=Math.PI/4,j.add(H),j.userData.baseAngle=Y,pi.add(j),b.push(j)}const $=new P(new Ct(17,4.2),new Et({map:Zn({text:"PACIFIC PARK",w:1024,h:256,bg:"#102c3d",color:"#ffdc6e",border:"#54d7e4",sub:"SANTA MONICA",subColor:"#ff8d8d",font:'900 132px "Arial Narrow", Impact, sans-serif'}),side:Dn,toneMapped:!0}));$.position.set(Zr+2.2,7.2,$r),$.rotation.y=Math.PI/2,Xi.add($),i.add(Xi);const q=[{x:-484,z:73.5,color:15179855,label:"TICKETS",w:4.4,d:3.2},{x:-522,z:73.5,color:4168358,label:"ICE CREAM",w:4.4,d:3.2},{x:-686,z:99,color:14179677,label:"GIFTS",w:5,d:3.6},{x:-730,z:99,color:15778138,label:"SNACKS",w:5,d:3.6}];for(const R of q){const Y=new Nt;Y.position.set(R.x,0,R.z);const j=new P(new Ge(R.w,3.2,R.d),new ce({color:R.color,roughness:.7}));j.position.y=.1+1.6,j.castShadow=!0,Y.add(j);const O=new P(new Ge(R.w+1,.28,R.d+1),new ce({color:16052194,roughness:.6}));O.position.y=3.55,Y.add(O);const H=new P(new Ct(R.w*.9,1.1),new Et({map:Zn({text:R.label,w:512,h:128,bg:"#1a1d20",color:"#ffe9bb",font:'900 86px "Arial Narrow", Impact, sans-serif'})}));H.position.set(0,3,R.d/2+.01),Y.add(H);const le=new P(new Ks(R.w*.72,1.5,8,1,!0,0,Math.PI),new ce({color:16249315,roughness:.8,side:Dn}));le.position.set(0,3.7,R.d/2+.5),le.rotation.x=-.12,Y.add(le),i.add(Y)}Ce({axis:"z",roadCenter:Bs,along:300,texture:m_(),signW:19,signH:4.7,postH:8.2,signY:8.9,postColor:1448477,frameColor:15855332});const Z=(R,Y,j)=>{const O=new Nt;O.position.set(R,.02,Y);const H=new ce({color:9402978,roughness:.85}),le=new ce({color:j,roughness:.7});for(const me of[-1.3,1.3])for(const et of[-1.3,1.3]){const Re=new P(new it(.12,.15,2.2,6),H);Re.position.set(me,1.1,et),O.add(Re)}const ue=new P(new Ge(4.2,.25,4.6),H);ue.position.set(0,2.25,.4),O.add(ue);const Q=new P(new Ge(3,2.4,3),le);Q.position.set(0,3.55,0),Q.castShadow=!0,O.add(Q);const ve=new P(new Ks(2.7,1.1,4),new ce({color:15854816,roughness:.7}));ve.position.set(0,5.3,0),ve.rotation.y=Math.PI/4,ve.castShadow=!0,O.add(ve);const _e=new P(new Ge(1.2,.16,5.2),H);_e.position.set(0,1.25,4.2),_e.rotation.x=.42,O.add(_e),i.add(O),o(R,Y,2.2,2.5)};Z(-497,202,5486786),Z(-492,352,15633514),Z(-502,452,15909198);const Ne=[15226442,15906116,2988710,15830180,6795887,9329592],$e=Rn(919);for(let R=0;R<16;R++){const Y=-486-$e()*30,j=178+$e()*300;if(Math.abs(j-300)<16)continue;const O=Ne[R%Ne.length],H=new P(new it(.05,.06,2.7,6),new ce({color:15131352,roughness:.6}));H.position.set(Y,1.3,j),H.rotation.z=($e()-.5)*.25,i.add(H);const le=new P(new Ks(1.7,.65,10),new ce({color:O,roughness:.8}));le.position.set(Y,2.6,j),le.rotation.z=H.rotation.z,i.add(le);const ue=new P(new Ct(.9,1.9),new ce({color:R%2?15983555:4030353,roughness:.95}));ue.rotation.x=-Math.PI/2,ue.rotation.z=$e()*3,ue.position.set(Y+1.2,.035,j+.5),i.add(ue)}function Ce({axis:R,roadCenter:Y,along:j,texture:O,signW:H,signH:le,postH:ue,signY:Q,postColor:ve=2501166,frameColor:_e=2501166}){const me=new Nt,et=new ce({color:ve,roughness:.5,metalness:.45}),Re=new ce({color:_e,roughness:.5,metalness:.35}),tt=21.6;if(R==="x"){me.position.set(j,0,Y);for(const ft of[-1,1]){const vt=new P(new Ge(.75,ue,.75),et);vt.position.set(0,ue/2,ft*(tt/2-.6)),vt.castShadow=!0,me.add(vt),o(j,Y+ft*(tt/2-.6),.4,.4)}const nt=new P(new Ge(.9,.45,tt+.8),Re);nt.position.set(0,Q+le/2+.35,0),me.add(nt);const Be=new P(new Ge(.28,le+.35,H+.35),Re);Be.position.set(.08,Q,0),me.add(Be);const wt=new P(new Ct(H,le),new Et({map:O,side:Ss,toneMapped:!0}));wt.rotation.y=Math.PI/2,wt.position.set(.24,Q,0),me.add(wt);const Mt=wt.clone();Mt.rotation.y=-Math.PI/2,Mt.position.x=-.08,me.add(Mt)}else{me.position.set(Y,0,j);for(const Mt of[-1,1]){const ft=new P(new Ge(.75,ue,.75),et);ft.position.set(Mt*(tt/2-.6),ue/2,0),ft.castShadow=!0,me.add(ft),o(Y+Mt*(tt/2-.6),j,.4,.4)}const nt=new P(new Ge(tt+.8,.45,.9),Re);nt.position.set(0,Q+le/2+.35,0),me.add(nt);const Be=new P(new Ge(H+.35,le+.35,.28),Re);Be.position.set(0,Q,0),me.add(Be);const wt=new P(new Ct(H,le),new Et({map:O,side:Ss,toneMapped:!0}));wt.position.set(0,Q,.22),me.add(wt)}i.add(me)}Ce({axis:"z",roadCenter:0,along:-38,texture:g_(),signW:18.5,signH:4.6,postH:8,signY:8.8,postColor:1775637,frameColor:2761757});{const R=Zn({text:"HOLLYWOOD",w:1024,h:192,bg:"#17171d",color:"#ffd86b",border:"#e0564a",sub:"WALK OF FAME",subColor:"#f5ecdc",font:'900 128px "Arial Narrow", Impact, sans-serif'});Ce({axis:"x",roadCenter:-385,along:-72,texture:R,signW:19,signH:4.8,postH:8,signY:8.9,postColor:1776674,frameColor:2632241})}{const R=Zn({text:"KOREATOWN",w:1024,h:192,bg:"#100d1a",color:"#ff7ac8",border:"#54e3ee",sub:"WILSHIRE  ·  LOS ANGELES",subColor:"#ffe27a",font:'900 128px "Arial Narrow", Impact, sans-serif',glow:"#ff5cc0"});Ce({axis:"x",roadCenter:165,along:176,texture:R,signW:19,signH:4.8,postH:8,signY:8.9,postColor:1315612,frameColor:2105388})}{const R=Zn({text:"ARTS DISTRICT",w:1024,h:192,bg:"#1a1b1e",color:"#f6e6c4",border:"#e0a646",sub:"BREWERIES · GALLERIES · MURALS",subColor:"#e0a646",font:'900 118px "Arial Narrow", Impact, sans-serif'});Ce({axis:"z",roadCenter:220,along:320,texture:R,signW:19,signH:4.8,postH:8,signY:8.9,postColor:2236446,frameColor:3813930})}{const R=x_(),Y=new Ct(424,4.4);Y.rotateX(-Math.PI/2);const j=Y.attributes.uv;for(let H=0;H<j.count;H++)j.setXY(H,j.getX(H)*424/4.4,j.getY(H));const O=new ce({map:R,roughness:.75,metalness:.1,envMapIntensity:.5});for(const H of[-385+11.9,-385-11.9]){const le=new P(Y,O);le.position.set(-112,Ft+.018,H),le.receiveShadow=!0,i.add(le)}}const He=[],rt=Rn(4242),Ze=(R,Y,j=1)=>{for(const O of He)if(Math.abs(O.x-R)<2&&Math.abs(O.z-Y)<2)return;He.push({x:R,z:Y,s:j*(.78+rt()*.5),rot:rt()*Math.PI*2,lean:(rt()-.5)*.12})};for(let R=-470;R<=480;R+=32)Math.abs(R-Kn)>15&&Ze(Bs-11.7,R,1.06);for(let R=-452;R<=480;R+=38)Math.abs(R-Kn)>15&&Ze(Bs+11.8,R,1);for(let R=-300;R<=90;R+=28)Ze(R,55-11.9,1.02),Ze(R+14,55+11.9,1);for(let R=-320;R<=100;R+=30)Ze(R,-385-12.2,1.04),Ze(R+15,-385+12.2,1.02);for(let R=-330;R<=-40;R+=25)Ze(-11.9,R,1.04),Ze(11.9,R+12,1.04);for(let R=-320;R<=0;R+=44)Ze(-122,R,1),Ze(122,R+18,1);for(let R=-300;R<=60;R+=46)Ze(R,-165-11.9,1),Ze(R,165-11.9,1);for(let R=130;R<=530;R+=54)Ze(R,-55+11.8,1.04),Ze(R+26,-55-11.8,1.04);for(let R=140;R<=470;R+=58)Ze(220-11.9,R,.95),Ze(110+11.9,R+22,.95);for(let R=-100;R<=80;R+=46)Ze(R,275-11.9,.95),Ze(R+20,385-11.9,.95);for(let R=178;R<=490;R+=44)Ze(-474-R%3*4,R+R%5*1.5,1.08);for(let R=130;R<=530;R+=62)Ze(R,275-11.9,.95),Ze(R+24,495-11.9,.98);function Xt(){const R=[],Y=(Be,wt)=>{const Mt=Be.attributes.position,ft=Be.attributes.normal,vt=new Float32Array(Mt.count*3),Ht=new ht;for(let Gt=0;Gt<Mt.count;Gt++)wt(Gt,Ht,Mt,ft),vt[Gt*3]=Ht.r,vt[Gt*3+1]=Ht.g,vt[Gt*3+2]=Ht.b;return Be.setAttribute("color",new $n(vt,3)),Be.attributes.uv&&Be.deleteAttribute("uv"),Be},O=new it(.16,.32,8.6,7,10,!1);O.translate(0,8.6/2,0),Y(O,(Be,wt,Mt)=>{const ft=Mt.getY(Be),vt=.5+.5*Math.sin(ft*7);wt.setRGB(.27+vt*.08,.2+vt*.05,.13+vt*.03)}),R.push(O);const H=new gu(.48,0);H.translate(0,8.6-.1,0),Y(H,(Be,wt)=>wt.setRGB(.24,.22,.12)),R.push(H);const le=15;for(let Be=0;Be<le;Be++){const wt=Be/le*Math.PI*2+rt()*.25,Mt=3.3+rt()*.8,ft=.9+rt()*.7,vt=2.3+rt()*.8,Ht=Math.cos(wt),Gt=Math.sin(wt),en=-Gt,bt=Ht,xn=12,pn=[],Mn=[],Yn=[],Ln=8.6+.15;for(let Tn=0;Tn<=xn;Tn++){const tn=Tn/xn,Di=Ht*(.3+tn*Mt),os=Gt*(.3+tn*Mt),ls=Ln+ft*tn-vt*tn*tn,qi=Math.sin(Math.PI*Math.min(1,tn*1.06))**.55,Ni=.55+.45*Math.abs(Math.sin(tn*Math.PI*6.5+Be)),Wn=.56*qi*Ni,Xn=.12*qi;pn.push(Di+en*Wn,ls+Xn,os+bt*Wn),pn.push(Di,ls,os),pn.push(Di-en*Wn,ls+Xn,os-bt*Wn);const Qr=.3+tn*.1,As=Tn%2===0?.82:1;Mn.push(.11*As,Qr*.78*As,.085*As),Mn.push(.14,Qr*.88,.08),Mn.push(.11*As,Qr*.78*As,.085*As)}for(let Tn=0;Tn<xn;Tn++){const tn=Tn*3;Yn.push(tn,tn+1,tn+3,tn+1,tn+4,tn+3),Yn.push(tn+1,tn+2,tn+4,tn+2,tn+5,tn+4)}const yn=new kn;yn.setAttribute("position",new Jt(pn,3)),yn.setAttribute("color",new Jt(Mn,3)),yn.setIndex(Yn),yn.computeVertexNormals(),R.push(yn)}let ue=0,Q=0;for(const Be of R)ue+=Be.attributes.position.count,Q+=Be.index?Be.index.count:Be.attributes.position.count;const ve=new Float32Array(ue*3),_e=new Float32Array(ue*3),me=new Float32Array(ue*3),et=new Uint32Array(Q);let Re=0,tt=0;for(const Be of R){const wt=Be.attributes.position,Mt=Be.attributes.normal,ft=Be.attributes.color;if(ve.set(wt.array,Re*3),_e.set(Mt.array,Re*3),me.set(ft.array,Re*3),Be.index){for(let vt=0;vt<Be.index.count;vt++)et[tt+vt]=Be.index.getX(vt)+Re;tt+=Be.index.count}else{for(let vt=0;vt<wt.count;vt++)et[tt+vt]=vt+Re;tt+=wt.count}Re+=wt.count}const nt=new kn;return nt.setAttribute("position",new $n(ve,3)),nt.setAttribute("normal",new $n(_e,3)),nt.setAttribute("color",new $n(me,3)),nt.setIndex(new $n(et,1)),nt.computeBoundingSphere(),nt}const at=Xt(),Bt=new ce({vertexColors:!0,roughness:.82,metalness:.02,side:Dn,envMapIntensity:.35}),an=new oi(at,Bt,He.length);an.castShadow=!0,an.receiveShadow=!1,He.forEach((R,Y)=>{he.position.set(R.x,Ft+.005,R.z),he.rotation.set(R.lean,R.rot,R.lean*.6),he.scale.set(R.s,R.s,R.s),he.updateMatrix(),an.setMatrixAt(Y,he.matrix),R.x>-535&&o(R.x,R.z,.34,.34)}),an.instanceMatrix.needsUpdate=!0,i.add(an);function on(){const R=[],Y=new it(.075,.11,6.8,7);Y.translate(0,3.4,0),R.push(Y);const j=new Ge(.08,.08,1.8);j.translate(0,6.95,.85),R.push(j);const O=new Ge(.06,.06,1.15);O.rotateX(-.65),O.translate(0,6.6,.45),R.push(O);const H=R.map(me=>me.index?me.toNonIndexed():me);let le=0;H.forEach(me=>le+=me.attributes.position.count);const ue=new Float32Array(le*3),Q=new Float32Array(le*3);let ve=0;for(const me of H)ue.set(me.attributes.position.array,ve*3),Q.set(me.attributes.normal.array,ve*3),ve+=me.attributes.position.count;const _e=new kn;return _e.setAttribute("position",new $n(ue,3)),_e.setAttribute("normal",new $n(Q,3)),_e}const Zt=[];for(const R of $t)for(const Y of ln)Zt.push({x:R+10.6,z:Y+10.6,rot:-Math.PI*.75}),Zt.push({x:R-10.6,z:Y-10.6,rot:Math.PI*.25});const Pn=new oi(on(),Me,Zt.length),je=new ct(.3,.14,.7,2,.05),Bn=new oi(je,new Et({color:16769454,toneMapped:!1}),Zt.length);Zt.forEach((R,Y)=>{he.position.set(R.x,Ft,R.z),he.rotation.set(0,R.rot,0),he.scale.set(1,1,1),he.updateMatrix(),Pn.setMatrixAt(Y,he.matrix);const j=R.x+Math.sin(R.rot)*1.7,O=R.z+Math.cos(R.rot)*1.7;he.position.set(j,Ft+6.86,O),he.rotation.set(0,R.rot,0),he.updateMatrix(),Bn.setMatrixAt(Y,he.matrix)}),Pn.instanceMatrix.needsUpdate=!0,Bn.instanceMatrix.needsUpdate=!0,i.add(Pn),i.add(Bn);const qt=[],as=R=>{const O=document.createElement("canvas");O.width=512,O.height=256;const H=O.getContext("2d");H.clearRect(0,0,512,256);const le=34;H.beginPath(),H.moveTo(24+le,22),H.arcTo(488,22,488,234,le),H.arcTo(488,234,24,234,le),H.arcTo(24,234,24,22,le),H.arcTo(24,22,488,22,le),H.closePath();const ue=H.createLinearGradient(0,0,0,256);ue.addColorStop(0,"rgba(18,22,28,0.88)"),ue.addColorStop(1,"rgba(10,12,16,0.88)"),H.fillStyle=ue,H.fill(),H.strokeStyle="#f6c866",H.lineWidth=5,H.stroke(),H.save(),H.translate(92,128),H.fillStyle="#f6c866",H.beginPath();for(let tt=0;tt<10;tt++){const nt=tt%2?24:52,Be=-Math.PI/2+tt*Math.PI/5;H.lineTo(Math.cos(Be)*nt,Math.sin(Be)*nt)}H.closePath(),H.fill(),H.restore(),H.textAlign="left",H.textBaseline="middle",H.fillStyle="#f8ecd4",H.font="700 22px Arial, sans-serif",H.fillStyle="#f6c866",H.fillText(R.tag.toUpperCase(),165,68),H.fillStyle="#fff8ea";const Q=R.name.split(" ");let ve=Q.length>2?58:64;H.font=`900 ${ve}px "Arial Narrow", Impact, sans-serif`;const _e=[];let me="";for(const tt of Q){const nt=me?`${me} ${tt}`:tt;H.measureText(nt).width>320&&me?(_e.push(me),me=tt):me=nt}me&&_e.push(me);const et=_e.length>1?122:136;_e.forEach((tt,nt)=>H.fillText(tt,165,et+nt*58)),H.fillStyle="#c8d1dc",H.font="600 22px Arial, sans-serif",H.fillText("DISCOVER  +$500",165,208);const Re=new Wh(O);return Re.colorSpace=li,Re.anisotropy=8,Re};for(const R of zs){const Y=new Nt;Y.position.set(R.x,.06,R.z);const j=new Et({color:16763226,toneMapped:!1}),O=new P(new wi(5.6,.2,8,52),j);O.rotation.x=Math.PI/2,O.position.y=.16,Y.add(O);const H=new P(new wi(4.6,.08,6,40),new Et({color:16773314,toneMapped:!1}));H.rotation.x=Math.PI/2,H.position.y=.16,Y.add(H);const le=new P(new al(5.4,40),new Et({map:b_("#ffb347"),transparent:!0,opacity:.34,depthWrite:!1,blending:ko,toneMapped:!1}));le.rotation.x=-Math.PI/2,le.position.y=.1,Y.add(le);const ue=new Gc(new $o({map:as(R),transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1}));ue.scale.set(10.5,5.25,1),ue.position.y=6.6,Y.add(ue);const Q=new P(new it(.5,3.6,15,16,1,!0),new Et({color:16761946,transparent:!0,opacity:.1,depthWrite:!1,side:Dn,blending:ko,toneMapped:!1}));Q.position.y=7.5,Y.add(Q),i.add(Y),qt.push({group:Y,ring:O,ring2:H,badge:ue,lm:R,collected:!1})}function Vn(R,Y,j){L.uniforms.uTime.value=Y,pi.rotation.x=Y*.24;for(const O of b)O.rotation.x=-pi.rotation.x;for(let O=0;O<qt.length;O++){const H=qt[O];if(H.collected)continue;H.badge.position.y=6.6+Math.sin(Y*2.2+O)*.25,H.ring.rotation.z=Y*.5+O,H.ring2.rotation.z=-Y*.8;const le=1+Math.sin(Y*2.6+O*1.3)*.04;H.group.scale.set(le,1,le)}v.forEach((O,H)=>{O.position.x+=R*(.7+H%3*.25),O.position.x>1600&&(O.position.x=-1800)}),j&&(u.position.copy(j).addScaledVector(f,230),u.target.position.set(j.x,0,j.z),u.target.updateMatrixWorld())}return{colliders:s,landmarkGroups:qt,sun:u,sunDir:f,sky:l,oceanMat:L,mulberry32:Rn,update:Vn,heroBlocks:be,stats:{palms:He.length,buildings:void 0,lamps:Zt.length,billboards:Tt}}}const xi=Jn.clamp,ah=Jn.lerp,Sa={wheelbase:2.72,reverseMax:13,engineAccel:16.5,reverseAccel:9,aeroDrag:85e-5};class q_{constructor(e){this.spawn={...e},this.configure({}),this.reset()}configure({speedMph:e=152,accel:t=1,reverseMax:n=13,brakeDecel:s=30,collRadius:r=2.45}={}){this.maxSpeed=xi(e/2.236936,20,90),this.engineAccel=Sa.engineAccel*t,this.reverseMax=n,this.brakeDecel=s,this.reverseAccel=Sa.reverseAccel,this.collRadius=r,this.speedMphCap=e}reset(e=this.spawn){this.x=e.x,this.z=e.z,this.heading=e.heading,this.vx=0,this.vz=0,this.steer=0,this.steerTarget=0,this.throttle=0,this.brake=0,this.handbrake=!1,this.braking=!1,this.vLong=0,this.vLat=0,this.yawRate=0,this.speedMs=0,this.speedMph=0,this.driftAngle=0,this.isDrifting=!1,this.accelLong=0,this.wheelSpin=0,this.impact=0,this.collided=!1,this._lastLong=0}forward(){return{x:Math.sin(this.heading),z:Math.cos(this.heading)}}right(){return{x:-Math.cos(this.heading),z:Math.sin(this.heading)}}step(e,t,n){e=Math.min(e,1/30);const s=xi(t.steer||0,-1,1),a=(s===0||Math.sign(s)!==Math.sign(this.steerTarget)?9.5:7)*e;this.steer+=xi(s-this.steer,-a,a),this.steerTarget=s;const o=xi(t.throttle||0,0,1),l=xi(t.brake||0,0,1),c=!!t.handbrake;this.throttle=o,this.brake=l,this.handbrake=c;let f=Math.sin(this.heading),p=Math.cos(this.heading),d=-Math.cos(this.heading),h=Math.sin(this.heading),m=this.vx*f+this.vz*p,_=this.vx*d+this.vz*h;const u=m;let g=0;if(l>.02&&(m>.6?g-=l*this.brakeDecel:m>-this.reverseMax&&(g-=l*this.reverseAccel*(1-xi(-m/this.reverseMax,0,1)*.8))),o>.02)if(m<-.6)g+=o*this.brakeDecel*.8;else{const Te=xi(m/this.maxSpeed,0,1);g+=o*this.engineAccel*(1-Te*Te)*(c?.78:1)}o<.02&&l<.02&&(g-=Math.sign(m)*Math.min(Math.abs(m)/e,1.4+Math.abs(m)*.045)),c&&(g-=Math.sign(m)*Math.min(Math.abs(m)/e,4.6)),g-=Math.sign(m)*m*m*Sa.aeroDrag,m+=g*e,Math.abs(m)<.06&&o<.02&&(m=0),m>this.maxSpeed&&(m=this.maxSpeed),m<-this.reverseMax&&(m=-this.reverseMax),this.braking=l>.05&&u>.4||c;const v=Math.abs(m),E=xi(v/55,0,1);let S=ah(.52,.09,Math.pow(E,.8));c&&(S*=1.12);let T=m/Sa.wheelbase*Math.tan(this.steer*S);const w=23+5*(1-E),y=(c?46:w)/Math.max(v,1.8);T=xi(T,-y,y),c&&(T*=1.16);const D=1-Math.exp(-e*(c?8.5:11));this.yawRate+=(T-this.yawRate)*D;const A=xi(v/1.2,0,1);this.yawRate*=A>0?1:0,this.heading+=this.yawRate*e*A,this.heading>Math.PI&&(this.heading-=Math.PI*2),this.heading<-Math.PI&&(this.heading+=Math.PI*2),f=Math.sin(this.heading),p=Math.cos(this.heading),d=-Math.cos(this.heading),h=Math.sin(this.heading);const L=this.yawRate*e*A,U=Math.cos(L),I=Math.sin(L);let F=m*U-_*I;const V=m*I+_*U,ee=ah(10.5,6.4,E),re=V*Math.exp(-(c?1.1:ee)*e);F*=1-Math.min(.4,Math.abs(V)*.008*e*60),this.vx=f*F+d*re,this.vz=p*F+h*re,this.vLong=F,this.vLat=re,this.accelLong=(F-u)/e,this.x+=this.vx*e,this.z+=this.vz*e,this.impact=0,this.collided=!1,this.resolveStaticCollisions(n),this.resolveWorldBounds();const J=Math.sin(this.heading),oe=Math.cos(this.heading);this.vLong=this.vx*J+this.vz*oe,this.vLat=this.vx*-Math.cos(this.heading)+this.vz*Math.sin(this.heading),this.speedMs=Math.hypot(this.vx,this.vz),this.speedMph=this.speedMs*2.236936,this.driftAngle=Math.atan2(this.vLat,Math.max(Math.abs(this.vLong),.4)),this.isDrifting=this.speedMs>7.5&&Math.abs(this.driftAngle)>.17&&(c||Math.abs(this.driftAngle)>.24),this.wheelSpin+=this.vLong/.4*e}resolveStaticCollisions(e){const n=[1.42,0,-1.42];for(let s=0;s<2;s++){let r=!1;const a=Math.sin(this.heading),o=Math.cos(this.heading);for(const l of n){const c=this.x+a*l,f=this.z+o*l;for(const p of e){if(c<p.minX-.84||c>p.maxX+.84||f<p.minZ-.84||f>p.maxZ+.84)continue;const d=xi(c,p.minX,p.maxX),h=xi(f,p.minZ,p.maxZ);let m=c-d,_=f-h,u=Math.hypot(m,_),g=.84-u;if(g<=0)continue;if(u<1e-5){const E=c-p.minX,S=p.maxX-c,T=f-p.minZ,w=p.maxZ-f,x=Math.min(E,S,T,w);x===E?(m=-1,_=0,g=E+.84):x===S?(m=1,_=0,g=S+.84):x===T?(m=0,_=-1,g=T+.84):(m=0,_=1,g=w+.84)}else m/=u,_/=u;this.x+=m*g,this.z+=_*g;const v=this.vx*m+this.vz*_;if(v<0){const E=-v,S=.12,T=this.vx-v*m,w=this.vz-v*_,x=1-Math.min(.35,E*.03);this.vx=T*x+m*(-v*S),this.vz=w*x+_*(-v*S),E>this.impact&&(this.impact=E),this.vx*=.86,this.vz*=.86;const y=a*l,D=o*l,A=y*_-D*m;this.heading+=xi(A*E*.012,-.09,.09)*-1,this.yawRate*=.55,this.collided=!0,r=!0}}}if(!r)break}}resolveWorldBounds(){const e=n=>{this.vx*n>0&&(this.vx=0)},t=n=>{this.vz*n>0&&(this.vz=0)};if(this.x>ps.maxX&&(this.x=ps.maxX,e(1)),this.z>ps.maxZ&&(this.z=ps.maxZ,t(1)),this.z<ps.minZ&&(this.z=ps.minZ,t(-1)),this.x<Yc){const n=this.z-Kn,s=10;Math.abs(n)<=s+.35?(n>s&&(this.z=Kn+s,t(1)),n<-s&&(this.z=Kn-s,t(-1)),this.x<-760&&(this.x=-760,e(-1))):this.x<jf?(this.x=jf,e(-1)):this.z<Kn-s-.3||this.z>Kn+s+.3}}}const gt={white:"#ecebe6",silver:"#b9bdc3",grey:"#7a8088",black:"#202328",red:"#a9241d",brightRed:"#d13a2a",blue:"#28507f",navy:"#1a2c4c",green:"#395a45",teal:"#2c7d82",yellow:"#f0b429",orange:"#e2762c",beige:"#c9b48f",cream:"#e7d9bf",maroon:"#6e2626",pink:"#d98da0",taxi:"#f4c430"};function Je(i,e,t,n,s,r,a,o,l={}){return{type:i,axis:e,road:t,dir:n,offset:s,start:r,speed:a,color:o,...l}}const Y_=[Je("taxi","x",55,-1,-6.4,-132,10.2,gt.taxi,{pier:!0}),Je("sports","x",55,-1,-2.3,240,13.5,gt.brightRed),Je("sedan","x",55,1,6.4,-640,9.4,gt.white),Je("sedan","x",55,1,2.3,-180,11.4,gt.blue),Je("bus","x",55,1,6.4,-360,8.8,"#c92a22",{pier:!0}),Je("luxury","x",55,1,2.3,40,11.8,gt.navy),Je("rickshaw","z",-440,1,-2.3,-20,6.4,"#7fc23a"),Je("sedan","z",-440,1,-2.3,-250,10.4,"#c9ccd1"),Je("suv","z",-440,-1,2.3,205,9.6,"#3e5c46"),Je("van","z",-440,-1,6.4,330,9.4,gt.teal),Je("police","z",-440,1,-6.4,410,15.5,gt.black),Je("pickup","z",-440,-1,2.3,100,9.8,gt.orange),Je("sedan","x",-55,-1,-2.3,310,11,"#23262b"),Je("van","x",-55,1,2.3,-280,9.8,"#e8e3d8"),Je("taxi","x",-55,-1,-6.4,40,11.5,gt.taxi),Je("sports","x",-55,1,6.4,-120,13,gt.yellow),Je("sedan","x",165,-1,-6.4,110,8.8,"#6e2c8f"),Je("suv","x",165,1,2.3,-120,10.2,gt.silver),Je("classic","x",165,1,6.4,360,9.2,"#1c7a86"),Je("sedan","x",-165,1,2.3,-310,12,"#b7342a"),Je("luxury","x",-165,-1,-2.3,130,11.2,gt.black),Je("ambulance","x",-165,1,6.4,20,14,gt.white),Je("taxi","x",-385,1,6.4,-230,10,gt.taxi),Je("sports","x",-385,-1,-2.3,-60,13.2,gt.white),Je("classic","x",-385,1,2.3,200,9,gt.pink),Je("suv","x",-275,-1,-6.4,-180,10.6,gt.navy),Je("sedan","x",-275,1,2.3,330,11,gt.cream),Je("sedan","x",275,-1,-2.3,380,11.8,gt.silver),Je("pickup","x",275,1,6.4,40,10.2,gt.green),Je("van","x",385,1,6.4,180,10,"#c7d1dc"),Je("fire","x",385,-1,-2.3,420,12,"#c21f18"),Je("sedan","x",385,-1,-6.4,-40,11.2,gt.maroon),Je("suv","x",495,1,2.3,260,10.4,gt.white),Je("luxury","x",495,-1,-2.3,120,11.6,gt.gold||gt.beige),Je("taxi","x",495,1,-6.4,-240,10.8,gt.taxi,{skip:!1}),Je("suv","z",0,-1,2.3,44,9.2,"#e9e7e2"),Je("classic","z",0,-1,6.4,20,8.2,"#1c7a86"),Je("sports","z",0,1,-2.3,-140,12.8,gt.orange),Je("sedan","z",0,1,-6.4,300,10.5,gt.grey),Je("sedan","z",330,1,-6.4,-340,11.6,"#d8d5cf"),Je("bus","z",330,-1,6.4,-100,9,"#c92a22"),Je("suv","z",330,-1,2.3,120,10,gt.blue),Je("police","z",110,-1,6.4,280,15.2,gt.black),Je("sedan","z",110,1,-2.3,-380,11.4,"#7a2f2a"),Je("pickup","z",110,-1,2.3,-60,10.1,gt.silver),Je("van","z",-110,1,6.4,-420,9.6,gt.white),Je("sedan","z",-110,-1,-2.3,260,11,gt.teal),Je("ambulance","z",-110,1,-6.4,-120,14.2,gt.white),Je("sedan","z",-220,-1,2.3,-80,10.4,gt.beige),Je("suv","z",-220,1,-6.4,360,10.8,gt.black),Je("sports","z",-330,1,-2.3,150,12.6,gt.red),Je("van","z",-330,-1,6.4,-300,9.8,gt.cream),Je("sedan","z",220,1,-2.3,420,10.6,gt.silver),Je("suv","z",220,-1,6.4,-150,9.9,gt.green),Je("luxury","z",440,-1,2.3,60,11.2,gt.white),Je("taxi","z",440,1,-6.4,-300,11,gt.taxi),Je("semi","z",634,-1,-11.5,-320,17,gt.red,{freeway:!0}),Je("sedan","z",634,-1,-4,60,21,gt.white,{freeway:!0}),Je("sports","z",634,-1,4,280,24,gt.orange,{freeway:!0}),Je("suv","z",634,1,-4,-160,20,gt.navy,{freeway:!0}),Je("semi","z",634,1,4,150,16.5,gt.white,{freeway:!0}),Je("luxury","z",634,1,11,-420,22,gt.silver,{freeway:!0}),Je("semi","x",594,-1,-11,380,16.8,gt.white,{freeway:!0}),Je("sedan","x",594,-1,-3.5,120,21,gt.red,{freeway:!0}),Je("suv","x",594,1,3.5,-260,20,gt.black,{freeway:!0}),Je("semi","x",594,1,11,40,16.2,gt.blue,{freeway:!0}),Je("sports","x",594,1,3.5,500,23,gt.white,{freeway:!0})];class Z_{constructor(e){this.scene=e,this.cars=[];for(const t of Y_){const n=wu(t.type,t.color,{phase:this.cars.length*.73%4}),s=t.axis==="x",r=t.road+t.offset;let a;s?a=t.dir>0?Math.PI/2:-Math.PI/2:a=t.dir>0?0:Math.PI;let o,l;t.freeway?(o=s?fe.minX:fe.minZ,l=s?fe.maxX:fe.maxZ):s?(o=t.road===55&&t.pier?-748:-444,l=608):(o=-546,l=546);const c={...t,car:n,laneCoord:r,heading:a,pos:t.start,min:o,max:l,curSpeed:t.speed,pause:0,x:0,z:0,fx:0,fz:0,radius:n.def&&n.def.collRadius||2.45};this.computePos(c),n.root.position.set(c.x,.036,c.z),n.root.rotation.y=a,e.add(n.root),this.cars.push(c)}}computePos(e){e.axis==="x"?(e.x=e.pos,e.z=e.laneCoord,e.fx=Math.sign(e.dir),e.fz=0):(e.x=e.laneCoord,e.z=e.pos,e.fx=0,e.fz=Math.sign(e.dir))}update(e,t,n=0,s=0){for(let r=0;r<this.cars.length;r++){const a=this.cars[r],o=a.fx,l=a.fz;if(a.pause>0)a.pause-=e,a.curSpeed=Jn.lerp(a.curSpeed,0,.2);else{const f=t.x-a.x,p=t.z-a.z,d=f*o+p*l,h=Math.abs(f*-l+p*o);let m=a.speed;const _=a.type==="semi"||a.type==="bus"?20:13;d>0&&d<_&&h<3&&(m=.5);for(let g=0;g<this.cars.length;g++){if(r===g)continue;const v=this.cars[g];if(v.axis!==a.axis||Math.abs(v.laneCoord-a.laneCoord)>1.2)continue;const E=(v.x-a.x)*o+(v.z-a.z)*l;E>0&&E<16&&(m=Math.min(m,v.curSpeed*.82))}const u=m<a.curSpeed?4.2:2;a.curSpeed+=(m-a.curSpeed)*Math.min(1,e*u),a.pos+=a.dir*a.curSpeed*e,a.pos>a.max?a.pos=a.min:a.pos<a.min&&(a.pos=a.max)}this.computePos(a),a.car.root.position.set(a.x,.036,a.z),a.car.root.rotation.y=a.heading;const c=a.curSpeed<a.speed*.8;a.car.updateVisual({speed:a.curSpeed*Math.sign(a.curSpeed<2&&a.pause>0?0:1),steer:0,dt:e,elapsed:s,braking:c})}}collidePlayer(e){let t=0;const n=e.x,s=e.z,r=(e.collRadius||2.45)-2.45;for(const a of this.cars){const o=n-a.x,l=s-a.z,c=Math.hypot(o,l),f=a.radius+r*.7;if(c>=f)continue;let p=o/(c||1),d=l/(c||1);c<1e-4&&(p=1,d=0);const h=f-c;e.x+=p*h,e.z+=d*h;const m=a.fx*a.curSpeed,_=a.fz*a.curSpeed,u=e.vx-m,g=e.vz-_,v=u*p+g*d;if(v<0){const E=-v;e.vx-=1.25*v*p,e.vz-=1.25*v*d,e.vx*=.7,e.vz*=.7,E>e.impact&&(e.impact=E),e.collided=!0,e.yawRate+=(Math.random()-.5)*Math.min(1.2,E*.08),t=Math.max(t,E)}a.pause=Math.max(a.pause,1.6),a.curSpeed*=.5}return t}}const $_=[15226442,2988710,15906116,16052454,2764083,4157360,15239844,6534281,14842428,8281008,15847786,12860754,4033419,14275525,2374499,16747625],K_=[2833756,2105894,9075298,14341836,4478015,5922664,3229035,12165757,1711136,7027507],J_=[15976868,15052936,13208931,10775365,8014382,16242617,9394743],Q_=[1775122,3810840,7031338,12159562,14268282,9211020,2759700,1446416],j_=[15853e3,2764083,13851205,3898764,14725198],e2=[14272931,3229035,2105894,15161677,5016463,15853257],pa=new Qn,ma=new Qn,oh=new rn;function jl(i,e,t,n){const s=t*2,r=s*4;let a=(n%r+r)%r,o,l,c=0,f=0;return a<s?(o=i-t+a,l=e-t,c=1):a<s*2?(a-=s,o=i+t,l=e-t+a,f=1):a<s*3?(a-=s*2,o=i+t-a,l=e+t,c=-1):(a-=s*3,o=i-t,l=e+t-a,f=-1),{x:o,z:l,dx:c,dz:f}}function t2(i){const e=Rn(424242),t=[],n=u=>u[Math.floor(e()*u.length)%u.length],s=()=>({shirt:n($_),pants:n(K_),skin:n(J_),hair:n(Q_),hat:e()<.2?n(j_):null,shorts:e()<.32,scale:.9+e()*.18}),r=(u,g,v)=>{const E=s();a({x:u,z:g,y:v.y??.13,heading:v.heading??e()*Math.PI*2,mode:v.mode||"ring",ring:v.ring||null,line:v.line||null,speed:v.speed??1.2+e()*.5,phase:e()*10,dir:v.dir??(e()<.5?1:-1),stride:v.stride??1,look:E,hop:0,panic:0,sy:1,idleYaw:0,...v.extra})},a=u=>t.push(u);for(let u=0;u<$t.length-1;u++)for(let g=0;g<ln.length-1;g++){const v=($t[u]+$t[u+1])/2,E=(ln[g]+ln[g+1])/2,S=43.4,T=5+(e()<.5?1:0)+(u===0&&g===4||u===5&&g===3?4:0);for(let w=0;w<T;w++){const x=e()*S*8,y=e()<.5?1:-1,D=1.05+e()*.55,A=jl(v,E,S,x);r(A.x,A.z,{mode:"ring",ring:{cx:v,cz:E,h:S,s:x},dir:y,speed:D,heading:Math.atan2(A.dx*y,A.dz*y),extra:{pauseTimer:e()<.18?2+e()*5:0,sightsee:e()<.3}})}}for(let u=0;u<16;u++){const g=u<5,v=g?-470+e()*420:170+e()*320,E=-470-e()*52;Math.abs(v-202)<5||Math.abs(v-352)<5||Math.abs(v-452)<5||r(E,v,{mode:"line",y:.05,line:{axis:"z",min:g?-495:150,max:g?25:505,x:E,wobble:1.5+e()*3},dir:e()<.5?1:-1,speed:.9+e()*.55,heading:0})}for(let u=0;u<6;u++){const g=-420+e()*860;Math.abs(g-Kn)<16||r(-458.2,g,{mode:"line",y:.13,line:{axis:"z",min:-480,max:480,x:-458.2,wobble:.4},dir:e()<.5?1:-1,speed:1.15+e()*.4})}for(let u=0;u<9;u++){const g=182+e()*300,v=-512+e()*38,E=s();t.push({x:v,z:g,y:.06,heading:e()*Math.PI*2,mode:"idle",speed:0,phase:e()*10,dir:1,stride:1,look:E,hop:0,panic:0,sy:e()<.65?.58:1,sit:!0,idleYaw:0,sway:.05+e()*.06})}for(let u=0;u<5;u++){const g=165+e()*320;t.push({x:-531+e()*5,z:g,y:.05,heading:-Math.PI/2+(e()-.5)*.5,mode:"idle",speed:0,phase:e()*10,dir:1,stride:1,look:s(),hop:0,panic:0,sy:1,idleYaw:0,sway:.04})}for(let u=0;u<8;u++){const g=-745+e()*280,v=e()<.5?-1:1,E=Kn+v*(4+e()*6.5);r(g,E,{mode:"line",y:.09,line:{axis:"x",min:-752,max:-456,x:E,wobble:1.2},dir:e()<.5?1:-1,speed:.85+e()*.5})}for(let u=0;u<6;u++){const g=e()*60*4,v=-712,E=74,S=34,T=jl(v,E,34,g);r(T.x,T.z,{mode:"ring",y:.09,ring:{cx:v,cz:E,h:S,s:g},dir:e()<.5?1:-1,speed:.75+e()*.5})}for(let u=0;u<5;u++)t.push({x:-712+u%2*1.2+(e()-.5)*.3,z:60-u*1.3,y:.09,heading:Math.PI+(e()-.5)*.3,mode:"idle",speed:0,phase:e()*10,dir:1,stride:1,look:s(),hop:0,panic:0,sy:1,idleYaw:0,sway:.06});const o=t.length,l=new ce({color:16777215,roughness:.82,metalness:.02});new ce({color:16777215,roughness:.35,metalness:.1});const c={torso:new ct(.42,.6,.24,2,.085),leg:new ct(.155,.86,.185,2,.055).translate(0,-.43,0),arm:new ct(.115,.62,.13,2,.05).translate(0,-.31,0),head:new ni(.15,12,10).scale(.96,1.1,.98),hair:new ni(.162,12,8,0,Math.PI*2,0,Math.PI*.56),brim:new it(.235,.245,.025,12),crown:new it(.125,.15,.13,12)},f={torso:new oi(c.torso,l,o),legL:new oi(c.leg,l,o),legR:new oi(c.leg,l,o),armL:new oi(c.arm,l,o),armR:new oi(c.arm,l,o),head:new oi(c.head,l,o),hair:new oi(c.hair,l,o),hatBrim:new oi(c.brim,l,o),hatCrown:new oi(c.crown,l,o)},p=new ht;for(let u=0;u<o;u++){const v=t[u].look;for(const[E,S]of[["torso",v.shirt],["armL",v.shirt],["armR",v.shirt],["legL",(v.shorts,v.pants)],["legR",v.pants],["head",v.skin],["hair",v.hair],["hatBrim",v.hat??0],["hatCrown",v.hat??0]])p.setHex(S),f[E].setColorAt(u,p);v.shorts&&(p.setHex(n(e2)),f.legL.setColorAt(u,p),f.legR.setColorAt(u,p))}for(const u of Object.keys(f)){const g=f[u];g.instanceMatrix.setUsage(S0),g.frustumCulled=!1,g.castShadow=u!=="hatBrim"&&u!=="hatCrown",g.receiveShadow=!1,g.instanceColor.needsUpdate=!0,i.add(g)}function d(u,g,v,E,S,T,w=0,x=0,y=1,D=1,A=1){pa.position.set(E,S,T),pa.rotation.set(w,0,x),pa.scale.set(y,D,A),pa.updateMatrix(),oh.multiplyMatrices(v,pa.matrix),u.setMatrixAt(g,oh)}function h(u,g,v,E,S,T){if(u.mode==="ring")if(u.pauseTimer>0)u.pauseTimer-=v,u.moving=!1,u.sightsee&&(u.idleYaw=Math.sin(E*.7+u.phase)*.5);else{u.moving=!0;const F=u.ring;F.s+=u.speed*u.dir*v;const V=jl(F.cx,F.cz,F.h,F.s);u.x=V.x,u.z=V.z;let W=Math.atan2(V.dx*u.dir,V.dz*u.dir)-u.heading;for(;W>Math.PI;)W-=Math.PI*2;for(;W<-Math.PI;)W+=Math.PI*2;u.heading+=W*Math.min(1,v*6),m(u,v)&&Math.random()<.004&&(u.pauseTimer=2+Math.random()*4)}else if(u.mode==="line"){u.moving=!0;const F=u.line,V=(F.speed??u.speed)*u.dir*v;if(F.axis==="z"){u.z+=V,u.z>F.max&&(u.z=F.max,u.dir=-1),u.z<F.min&&(u.z=F.min,u.dir=1),u.x=F.x+Math.sin(u.z*.045+u.phase)*F.wobble;const ee=Math.cos(u.z*.045+u.phase)*F.wobble*.045*u.dir;u.heading=Math.atan2(ee,u.dir)}else{u.x+=V,u.x>F.max&&(u.x=F.max,u.dir=-1),u.x<F.min&&(u.x=F.min,u.dir=1),u.z=F.x+Math.sin(u.x*.05+u.phase)*F.wobble;const ee=Math.cos(u.x*.05+u.phase)*F.wobble*.05*u.dir;u.heading=Math.atan2(u.dir,ee)}}else u.moving=!1,u.idleYaw=Math.sin(E*.6+u.phase)*(u.sway||0);if(S&&T>3.5){const F=u.x-S.x,V=u.z-S.z;F*F+V*V<34&&(u.panic=.65)}if(u.panic>0){u.panic=Math.max(0,u.panic-v);const F=1-u.panic/.65;u.hop=Math.sin(Math.min(1,F*1.15)*Math.PI)*.42}else u.hop=0;const w=u.moving&&!u.panic,x=u.speed*2.45*u.stride;w&&(u.phase+=v*x);const y=w?.62:.04,D=Math.sin(u.phase)*y,A=-Math.sin(u.phase)*y*.8,L=w?Math.abs(Math.sin(u.phase))*.045:Math.sin(E*1.3+g)*.012;ma.position.set(u.x,u.y+u.hop+L,u.z),ma.rotation.set(0,u.heading+u.idleYaw,0),ma.scale.set(u.look.scale,u.look.scale*u.sy,u.look.scale),ma.updateMatrix();const U=ma.matrix,I=u.sit&&u.sy<.9?0:1;d(f.torso,g,U,0,1.17,0,0,0),d(f.legL,g,U,-.105,.88,0,u.sit?-1.35*I-.05*(1-I)+D*I:D,0,1,1,1),d(f.legR,g,U,.105,.88,0,u.sit?-1.35*I-.05*(1-I)-D*I:-D,0,1,1,1),d(f.armL,g,U,-.285,1.4,0,A,.09,1,1,1),d(f.armR,g,U,.285,1.4,0,-A,-.09,1,1,1),d(f.head,g,U,0,1.64,.01,0,0),d(f.hair,g,U,0,1.655,-.012,-.12,0),u.look.hat?(d(f.hatBrim,g,U,0,1.755,0,0,0),d(f.hatCrown,g,U,0,1.82,0,0,0)):(d(f.hatBrim,g,U,0,1.75,0,0,0,0,0,0),d(f.hatCrown,g,U,0,1.82,0,0,0,0,0,0))}function m(u,g){return u._t=(u._t||0)+g,u._t>.5}function _(u,g,v,E=0){for(let S=0;S<o;S++)h(t[S],S,u,g,v,E);for(const S of Object.keys(f))f[S].instanceMatrix.needsUpdate=!0}return _(0,0,null,0),{update:_,count:o,npcs:t}}class n2{constructor(){this.ctx=null,this.enabled=!0,this.started=!1,this.nodes=null,this.skidGain=0}init(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t;const n=t.createGain();n.gain.value=this.enabled?.55:0,n.connect(t.destination),this.master=n;const s=t.createGain();s.gain.value=0;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=420,r.Q.value=1.2;const a=t.createOscillator();a.type="sawtooth",a.frequency.value=55;const o=t.createOscillator();o.type="square",o.frequency.value=27.5;const l=t.createGain();l.gain.value=.35,a.connect(r),o.connect(l),l.connect(r),r.connect(s),s.connect(n),a.start(),o.start();const c=t.sampleRate*2,f=t.createBuffer(1,c,t.sampleRate),p=f.getChannelData(0);let d=0;for(let v=0;v<c;v++){const E=Math.random()*2-1;d=(d+.04*E)/1.04,p[v]=d*3.2}const h=t.createBufferSource();h.buffer=f,h.loop=!0;const m=t.createBiquadFilter();m.type="bandpass",m.frequency.value=1600,m.Q.value=2.2;const _=t.createGain();_.gain.value=0,h.connect(m),m.connect(_),_.connect(n),h.start();const u=t.createOscillator();u.type="triangle",u.frequency.value=920;const g=t.createGain();g.gain.value=0,u.connect(g),g.connect(n),u.start(),this.nodes={engGain:s,engFilter:r,osc1:a,osc2:o,skidGain:_,skidFilter:m,squeal:u,squealGain:g},this.started=!0}catch{this.started=!1}}setEnabled(e){this.enabled=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?.55:0,this.ctx.currentTime,.05)}update({rpm:e=.25,throttle:t=0,speed:n=0,drifting:s=!1,handbrake:r=!1,active:a=!0,dt:o=.016}){if(!this.started||!this.nodes||!this.ctx)return;const l=this.ctx.currentTime,c=this.nodes;if(!a||!this.enabled){c.engGain.gain.setTargetAtTime(0,l,.08),c.skidGain.gain.setTargetAtTime(0,l,.08),c.squealGain.gain.setTargetAtTime(0,l,.08);return}const f=48+e*155+n*.45;c.osc1.frequency.setTargetAtTime(f,l,.04),c.osc2.frequency.setTargetAtTime(f*.5,l,.04),c.engFilter.frequency.setTargetAtTime(300+t*620+e*500,l,.08),c.engGain.gain.setTargetAtTime(.085+t*.075+e*.035,l,.08);const p=s&&n>6?1:0,d=p?.25+Math.min(.35,Math.abs(n)*.006):r&&n>3?.12:0;c.skidGain.gain.setTargetAtTime(d,l,.06),c.skidFilter.frequency.setTargetAtTime(1200+n*12,l,.1),c.squealGain.gain.setTargetAtTime(p?.035+Math.min(.05,Math.abs(n)*.001):0,l,.07),c.squeal.frequency.setTargetAtTime(780+n*9,l,.1)}chime(e=!1){if(!(!this.started||!this.ctx||!this.enabled))try{const t=this.ctx,n=t.currentTime;(e?[523.25,659.25,783.99,1046.5]:[783.99,1046.5]).forEach((r,a)=>{const o=t.createOscillator(),l=t.createGain();o.type="triangle",o.frequency.setValueAtTime(r,n+a*.09),l.gain.setValueAtTime(1e-4,n+a*.09),l.gain.exponentialRampToValueAtTime(.16,n+a*.09+.015),l.gain.exponentialRampToValueAtTime(1e-4,n+a*.09+.42),o.connect(l),l.connect(this.master),o.start(n+a*.09),o.stop(n+a*.09+.5)})}catch{}}thud(e=.5){if(!(!this.started||!this.ctx||!this.enabled))try{const t=this.ctx,n=t.currentTime,s=t.createOscillator(),r=t.createGain();s.type="sine",s.frequency.setValueAtTime(95+e*50,n),s.frequency.exponentialRampToValueAtTime(38,n+.22),r.gain.setValueAtTime(Math.min(.6,.18+e*.05),n),r.gain.exponentialRampToValueAtTime(.001,n+.26),s.connect(r),r.connect(this.master),s.start(n),s.stop(n+.3)}catch{}}}const wn=Jn.clamp,zo=Jn.lerp,Pe=i=>document.getElementById(i),Si=Pe("app"),i2=Pe("scene");function Co(){return new Promise(i=>requestAnimationFrame(()=>i()))}function Ri(i){return Math.round(i).toLocaleString("en-US")}const _d="sunset-drive-la-v1",ec={steer:"wheel",paint:"sunset",quality:"high",audio:!0,bestDrift:0,score:0,discovered:[],bonus:!1,owned:["sunset-gt"],activeVehicle:"sunset-gt"};function s2(){try{const i=localStorage.getItem(_d);if(!i)return{...ec,discovered:[]};const e=JSON.parse(i),t={...ec,...e};return["wheel","buttons"].includes(t.steer)||(t.steer="wheel"),is.some(n=>n.id===t.paint)||(t.paint="sunset"),Or[t.quality]||(t.quality="high"),Array.isArray(t.discovered)||(t.discovered=[]),t.discovered=t.discovered.filter(n=>zs.some(s=>s.id===n)),t.bestDrift=Number(t.bestDrift)||0,t.score=Number(t.score)||0,t.audio=t.audio!==!1,t.bonus=!!t.bonus,Array.isArray(t.owned)||(t.owned=["sunset-gt"]),t.owned=[...new Set(t.owned.filter(n=>Oa[n]))],t.owned.includes("sunset-gt")||t.owned.unshift("sunset-gt"),(!Oa[t.activeVehicle]||!t.owned.includes(t.activeVehicle))&&(t.activeVehicle="sunset-gt"),t}catch{return{...ec,discovered:[]}}}const Ji=s2(),Ot={steer:Ji.steer,paint:Ji.paint,quality:Ji.quality,audio:Ji.audio,owned:[...Ji.owned],activeVehicle:Ji.activeVehicle},Qt={bestDrift:Ji.bestDrift,score:Ji.score,discovered:new Set(Ji.discovered),bonus:Ji.bonus};function Es(){try{localStorage.setItem(_d,JSON.stringify({...Ot,owned:[...Ot.owned],bestDrift:Qt.bestDrift,score:Qt.score,discovered:[...Qt.discovered],bonus:Qt.bonus}))}catch{}}let Fn="loading";const Un=[],ul={settings:"settings-overlay",pause:"pause-overlay",map:"map-overlay",dealership:"dealer-overlay"};let ci,Qi,sn,gn,ks,el,G,Sn,bu,Qs=null;const lh=new Map;let Us="all",Eu=!1,fi=0,tc=0;const Vt={active:!1,score:0,mult:1,time:0,hold:0,bankedTimer:0,bankPts:0,bankMult:1};let Aa=0,Fs=0,Po=0,tl="";const es=new k,Vs=new k,ga=new k,ch=new k;function r2(){ci=new Qv({canvas:i2,antialias:!0,powerPreference:"high-performance",stencil:!1}),ci.toneMapping=jc,ci.toneMappingExposure=1.04,ci.outputColorSpace=li,ci.shadowMap.enabled=!0,ci.shadowMap.type=Ma,Qi=new Bh,sn=new bi(56,16/9,.3,2600),sn.position.set(Nn.x+8,2,Nn.z),Tu()}function Tu(){if(!ci)return;const i=Or[Ot.quality]||Or.high,e=Math.min(window.devicePixelRatio||1,i.pixelRatio);ci.setPixelRatio(e);const t=Si.clientWidth||window.innerWidth,n=Si.clientHeight||window.innerHeight;if(ci.setSize(t,n,!1),sn&&(sn.aspect=t/n,sn.updateProjectionMatrix()),gn&&gn.sun){const s=i.shadow;gn.sun.shadow.mapSize.x!==s&&(gn.sun.shadow.mapSize.set(s,s),gn.sun.shadow.map&&(gn.sun.shadow.map.dispose(),gn.sun.shadow.map=null))}}function Sd(){ci&&(Tu(),Dd(),Un.includes("map")&&Nd())}Si.addEventListener("scroll",()=>{Si.scrollTop!==0&&(Si.scrollTop=0),Si.scrollLeft!==0&&(Si.scrollLeft=0)});window.addEventListener("resize",Sd);window.addEventListener("orientationchange",()=>setTimeout(Sd,200));const On={gas:!1,brake:!1,drift:!1,left:!1,right:!1},Cn={gas:!1,brake:!1,drift:!1,left:!1,right:!1},$c=Math.PI*.72,fn={angle:0,dragging:!1,pointerId:null,startPointer:0,startAngle:0,visual:999},Hi=Pe("steering-wheel"),a2=Pe("wheel-rotor"),o2=Hi,Au=Pe("btn-left"),Ru=Pe("btn-right"),Md=Pe("btn-gas"),yd=Pe("btn-brake"),wd=Pe("btn-drift");function l2(){const i=(On.left?1:0)-(On.right?1:0);return i!==0?i:Ot.steer==="buttons"?(Cn.left?1:0)-(Cn.right?1:0):wn(-fn.angle/$c,-1,1)}function c2(){return{throttle:On.gas||Cn.gas?1:0,brake:On.brake||Cn.brake?1:0,handbrake:!!(On.drift||Cn.drift),steer:l2()}}function Va(i,e,t,n={}){if(!i)return;const s=a=>{if(!(a.button!==void 0&&a.button!==0&&a.pointerType==="mouse")){a.preventDefault();try{i.setPointerCapture(a.pointerId)}catch{}i.classList.add("held"),Sn?.init(),e(a)}},r=a=>{if(a&&a.pointerId!==void 0&&i.hasPointerCapture?.(a.pointerId))try{i.releasePointerCapture(a.pointerId)}catch{}i.classList.remove("held"),t(a)};i.addEventListener("pointerdown",s),i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),i.addEventListener("lostpointercapture",()=>{i.classList.remove("held"),t()}),i.addEventListener("contextmenu",a=>a.preventDefault())}Va(Md,()=>{Cn.gas=!0},()=>{Cn.gas=!1});Va(yd,()=>{Cn.brake=!0},()=>{Cn.brake=!1});Va(wd,()=>{Cn.drift=!0},()=>{Cn.drift=!1});Va(Au,()=>{Cn.left=!0},()=>{Cn.left=!1});Va(Ru,()=>{Cn.right=!0},()=>{Cn.right=!1});function bd(i){const e=o2.getBoundingClientRect();return{cx:e.left+e.width/2,cy:e.top+e.height/2}}Hi.addEventListener("pointerdown",i=>{if(Ot.steer!=="wheel")return;i.preventDefault(),Sn?.init();try{Hi.setPointerCapture(i.pointerId)}catch{}const{cx:e,cy:t}=bd();fn.dragging=!0,fn.pointerId=i.pointerId,fn.startPointer=Math.atan2(i.clientY-t,i.clientX-e),fn.startAngle=fn.angle,Hi.classList.add("grabbing")});Hi.addEventListener("pointermove",i=>{if(!fn.dragging||i.pointerId!==fn.pointerId)return;i.preventDefault();const{cx:e,cy:t}=bd();let s=Math.atan2(i.clientY-t,i.clientX-e)-fn.startPointer;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;fn.angle=wn(fn.startAngle+s,-$c,$c)});const Cu=i=>{i&&i.pointerId!==void 0&&fn.pointerId!==null&&i.pointerId!==fn.pointerId||(fn.dragging=!1,fn.pointerId=null,Hi.classList.remove("grabbing"))};Hi.addEventListener("pointerup",Cu);Hi.addEventListener("pointercancel",Cu);Hi.addEventListener("lostpointercapture",Cu);Hi.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("keydown",i=>{const e=i.code;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)&&i.preventDefault(),!i.repeat)switch(e){case"KeyW":case"ArrowUp":On.gas=!0,Sn?.init();break;case"KeyS":case"ArrowDown":On.brake=!0,Sn?.init();break;case"KeyA":case"ArrowLeft":On.left=!0,Sn?.init();break;case"KeyD":case"ArrowRight":On.right=!0,Sn?.init();break;case"Space":On.drift=!0,Sn?.init();break;case"Enter":Fn==="landing"&&Un.length===0&&Du();break;case"KeyM":Fn==="playing"&&(Un.includes("map")?Ci("map"):Un.length===0&&Ai("map"));break;case"KeyB":Fn==="playing"&&(Un.includes("dealership")?Ci("dealership"):Un.length===0&&Ai("dealership"));break;case"KeyE":Fn==="playing"&&Un.length===0&&Eu&&Ai("dealership");break;case"Escape":Un.length>0?Ci():Fn==="playing"&&Ai("pause");break;case"KeyR":Fn==="playing"&&Un.length===0&&_2();break}});window.addEventListener("keyup",i=>{switch(i.code){case"KeyW":case"ArrowUp":On.gas=!1;break;case"KeyS":case"ArrowDown":On.brake=!1;break;case"KeyA":case"ArrowLeft":On.left=!1;break;case"KeyD":case"ArrowRight":On.right=!1;break;case"Space":On.drift=!1;break}});function Wa(){On.gas=On.brake=On.drift=On.left=On.right=!1,Cn.gas=Cn.brake=Cn.drift=Cn.left=Cn.right=!1,fn.dragging=!1,fn.pointerId=null,Hi.classList.remove("grabbing"),[Md,yd,wd,Au,Ru].forEach(i=>i?.classList.remove("held"))}window.addEventListener("blur",Wa);document.addEventListener("visibilitychange",()=>{document.hidden&&Wa()});function Ai(i){if(Un.includes(i)||(i==="pause"||i==="map"||i==="dealership")&&Fn!=="playing")return;Un.push(i);const e=Pe(ul[i]);e&&e.classList.remove("hidden"),i==="pause"&&Pu(),i==="map"&&Nd(),i==="dealership"&&za(),Wa(),fl()}function Ci(i){let e=i;if(e||(e=Un[Un.length-1]),!e)return;const t=Un.lastIndexOf(e);t>=0&&Un.splice(t,1);const n=Pe(ul[e]);n&&n.classList.add("hidden"),e==="settings"&&dl(),fl()}function Ed(){[...Un].forEach(i=>{const e=Pe(ul[i]);e&&e.classList.add("hidden")}),Un.length=0,dl(),fl()}function fl(){const i=Pe("dealer-prompt");if(!i)return;const e=Fn==="playing"&&Un.length===0&&Eu;i.classList.toggle("hidden",!e)}function u2(){return Fn==="playing"&&!Un.some(i=>i==="pause"||i==="map"||i==="dealership")}function Pu(){const i=Mu(G.x,G.z);Pe("pause-sub").textContent=`${i.name} · ${Qt.discovered.size} of ${zs.length} icons found`,Pe("pause-score").textContent=Ri(Qt.score),Pe("pause-best").textContent=Ri(Qt.bestDrift),Pe("pause-icons").textContent=`${Qt.discovered.size}/${zs.length}`}function hl(){Pe("landing-best").textContent=Ri(Qt.bestDrift)}Pe("landing-settings-btn").addEventListener("click",()=>Ai("settings"));Pe("open-settings-btn").addEventListener("click",()=>Ai("settings"));Pe("pause-settings-btn").addEventListener("click",()=>Ai("settings"));Pe("settings-close").addEventListener("click",()=>Ci("settings"));Pe("settings-done").addEventListener("click",()=>Ci("settings"));Pe("pause-btn").addEventListener("click",()=>{Fn==="playing"&&Ai("pause")});Pe("resume-btn").addEventListener("click",()=>Ci("pause"));Pe("map-btn").addEventListener("click",()=>{Fn==="playing"&&Ai("map")});Pe("dealer-btn").addEventListener("click",()=>{Fn==="playing"&&Ai("dealership")});Pe("dealer-prompt").addEventListener("click",()=>{Fn==="playing"&&Ai("dealership")});Pe("dealer-done").addEventListener("click",()=>Ci("dealership"));Pe("restart-btn").addEventListener("click",()=>{Rd(),Ed(),Cd()});Pe("quit-btn").addEventListener("click",()=>{Ed(),v2()});for(const[i,e]of Object.entries(ul)){const t=Pe(e);t.addEventListener("pointerdown",n=>{n.target===t&&i!=="pause"&&Ci(i)})}document.querySelectorAll("[data-close]").forEach(i=>{i.addEventListener("click",()=>Ci(i.dataset.close.replace("-overlay","")))});function f2(){const i=Pe("paint-row");i.innerHTML="";for(const e of is){const t=document.createElement("button");t.type="button",t.className="swatch",t.dataset.paint=e.id,t.style.background=`radial-gradient(circle at 35% 28%, rgba(255,255,255,0.55), transparent 42%), ${e.hex}`,t.title=e.name,t.setAttribute("aria-label",`Paint: ${e.name}`),t.addEventListener("click",()=>Td(e.id)),i.appendChild(t)}}function Td(i,e=!1){const t=is.find(n=>n.id===i)||is[0];Ot.paint=t.id,ks?.setPaint(t.hex),Qs&&(Qs.paintHex=t.hex),document.querySelectorAll(".swatch").forEach(n=>n.classList.toggle("active",n.dataset.paint===t.id)),Pe("paint-name").textContent=t.name,Un.includes("dealership")&&za(),e||Es()}function Lu(i){return(is.find(e=>e.id===i)||is[0]).hex}function h2(i){return(is.find(e=>e.id===i)||is[0]).name}function ws(){const i=Qs?.def?.len??4.4;return Math.max(0,(i-4.4)*.85)}function d2(i){let e=lh.get(i);if(!e){const t=Oa[i]||js[0],n=Lu(Ot.paint),s=t.type==="hero"?A_(n):wu(t.type,n);s.root.visible=!1,s.root.position.set(Nn.x,.04,Nn.z),s.root.rotation.y=Nn.heading,Qi.add(s.root),e={id:t.id,def:t,model:s,radius:s.def?.collRadius||2.45,paintHex:n},lh.set(i,e)}return e}function nl(i,{silent:e=!1,announce:t=!1}={}){const n=Oa[i];if(!n||!Ot.owned.includes(i)||!G)return!1;const s=d2(i),r=Lu(Ot.paint);if(Qs&&Qs.id!==i&&(Qs.model.root.visible=!1),s.model.setPaint(r),s.paintHex=r,s.model.root.visible=!0,s.model.root.position.set(G.x,.04,G.z),s.model.root.rotation.y=G.heading,Qs=s,ks=s.model,Ot.activeVehicle=i,G.configure({speedMph:n.speed,accel:n.accel,collRadius:s.radius}),!e){const a=Math.sin(G.heading),o=Math.cos(G.heading),l=8.4+ws();es.set(G.x-a*l,3.5+ws()*.3,G.z-o*l),Vs.set(G.x+a*3,1.05,G.z+o*3)}return e||Es(),t&&ka("NOW DRIVING",n.name,n.klass),ar(!0),!0}function p2(i){const e=document.querySelector(`.vehicle-card[data-id="${i}"]`);e&&(e.classList.remove("denied"),e.offsetWidth,e.classList.add("denied"))}function m2(i){const e=Oa[i];if(!e||!G)return!1;if(!Ot.owned.includes(i)){if(Qt.score<e.price){const n=e.price-Qt.score;return Sn?.chime(!1),ka("SUNSET MOTORS",`Need $${Ri(n)} more for the ${e.name}`,""),p2(i),!1}return Qt.score-=e.price,Ot.owned.push(i),nl(i,{silent:!0,announce:!1}),Es(),za(),ar(!0),Pu(),Sn?.chime(!0),Nu(.22),ka("KEYS HANDED OVER",e.name,`-$${Ri(e.price)}`),Ci("dealership"),!0}return Ot.activeVehicle!==i&&nl(i,{silent:!1,announce:!0}),za(),Ci("dealership"),!0}function g2(){const i=Pe("dealer-filters");if(!i)return;const e=[];for(const n of js)e.includes(n.klass)||e.push(n.klass);const t=[{id:"all",label:"All Rides"},{id:"owned",label:"My Garage"},...e.map(n=>({id:n,label:n}))];t.some(n=>n.id===Us)||(Us="all"),i.innerHTML=t.map(n=>{const s=n.id==="all"?js.length:n.id==="owned"?Ot.owned.length:js.filter(r=>r.klass===n.id).length;return`<button type="button" class="dealer-chip${Us===n.id?" active":""}" data-filter="${n.id}" role="tab" aria-selected="${Us===n.id}">${n.label}<span>${s}</span></button>`}).join("")}function za(){if(!Pe("dealer-overlay"))return;Pe("dealer-balance").textContent=`$${Ri(Qt.score)}`,Pe("dealer-owned").textContent=`${Ot.owned.length} / ${js.length} owned`,g2();const i=Pe("dealer-grid"),e=js.filter(t=>Us==="all"?!0:Us==="owned"?Ot.owned.includes(t.id):t.klass===Us);i.innerHTML=e.map(t=>{const n=Ot.owned.includes(t.id),s=Ot.activeVehicle===t.id,r=Qt.score>=t.price,a=Lu(t.paint),o=s?"DRIVING":n?"OWNED":r?"AVAILABLE":"LOCKED",l=s?"active":n?"owned":r?"available":"locked",c=s?"Driving":n?"Drive":r?"Buy & Drive":`Need $${Ri(t.price-Qt.score)}`;return`
      <article class="vehicle-card${s?" is-active":""}${n?" is-owned":""}${!n&&!r?" is-locked":""}" data-id="${t.id}">
        <div class="vehicle-visual" style="--vehicle-paint:${a}">
          <span class="vehicle-class">${t.klass}</span>
          <span class="vehicle-paint">${h2(t.paint)}</span>
          <svg class="vehicle-art" viewBox="0 0 180 62" aria-hidden="true">
            <path d="M8 42c1-8 5-12 14-14l16-2 12-11c5-4 12-6 22-6h28c10 0 18 3 24 9l9 9 22 4c7 1 11 5 11 11v4c0 3-2 5-5 5h-12a13 13 0 0 0-26 0H62a13 13 0 0 0-26 0H13c-3 0-5-2-5-5Z" fill="var(--vehicle-paint)" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
            <path d="M56 25l9-8c4-3 9-4 16-4h13v13H56Zm44-12h13c8 0 14 2 18 7l5 5H100Z" fill="rgba(140,205,230,0.55)"/>
            <circle cx="49" cy="46" r="10" fill="#121418" stroke="#aeb4bc" stroke-width="3"/>
            <circle cx="49" cy="46" r="4" fill="#8b9199"/>
            <circle cx="131" cy="46" r="10" fill="#121418" stroke="#aeb4bc" stroke-width="3"/>
            <circle cx="131" cy="46" r="4" fill="#8b9199"/>
          </svg>
        </div>
        <div class="vehicle-body">
          <div class="vehicle-title-row">
            <h3>${t.name}</h3>
            <span class="vehicle-state ${l}">${o}</span>
          </div>
          <p>${t.blurb}</p>
          <div class="vehicle-stats">
            <div><span>TOP SPEED</span><b>${t.speed} MPH</b><i><u style="width:${wn(t.speed/175*100,12,100)}%"></u></i></div>
            <div><span>ACCELERATION</span><b>${Math.round(t.accel*100)}%</b><i><u style="width:${wn(t.accel/1.1*100,12,100)}%"></u></i></div>
          </div>
        </div>
        <div class="vehicle-buy-row">
          <span class="vehicle-price">${n?s?"In your garage":"Owned":`$${Ri(t.price)}`}</span>
          <button class="vehicle-btn${s?" is-active":n?" is-owned":" is-buy"}" type="button" data-vehicle-action="select" data-id="${t.id}" ${s?"disabled":""}>${c}</button>
        </div>
      </article>`}).join(""),e.length||(i.innerHTML='<div class="dealer-empty">No vehicles in this category yet — check another tab.</div>')}Pe("dealer-filters")&&(Pe("dealer-filters").addEventListener("click",i=>{const e=i.target.closest("[data-filter]");e&&(Us=e.dataset.filter,za())}),Pe("dealer-grid").addEventListener("click",i=>{const e=i.target.closest("[data-vehicle-action]");e&&(Sn?.init(),m2(e.dataset.id))}));function Ad(i,e=!1){["wheel","buttons"].includes(i)&&(Ot.steer=i,document.querySelectorAll("[data-steer-setting]").forEach(t=>{t.classList.toggle("active",t.dataset.steerSetting===i)}),Pe("steering-wheel").classList.toggle("hidden",i!=="wheel"),Pe("steer-buttons").classList.toggle("hidden",i!=="buttons"),fn.angle=0,Cn.left=Cn.right=!1,Au?.classList.remove("held"),Ru?.classList.remove("held"),e||Es())}function Iu(i,e=!1){Ot.audio=i,Sn?.setEnabled(i),i&&!e&&Sn?.init(),Pe("audio-switch").classList.toggle("on",i),Pe("audio-switch").setAttribute("aria-checked",String(i)),Pe("sound-btn").classList.toggle("sound-off",!i),Pe("sound-btn").setAttribute("aria-label",i?"Mute sound":"Unmute sound"),e||Es()}function x2(i,e=!1){Or[i]&&(Ot.quality=i,Tu(),Pe("quality-switch").classList.toggle("on",i==="high"),Pe("quality-switch").setAttribute("aria-checked",String(i==="high")),e||Es())}function dl(){document.querySelectorAll("[data-steer-setting]").forEach(e=>{e.classList.toggle("active",e.dataset.steerSetting===Ot.steer)}),Pe("steering-wheel").classList.toggle("hidden",Ot.steer!=="wheel"),Pe("steer-buttons").classList.toggle("hidden",Ot.steer!=="buttons"),document.querySelectorAll(".swatch").forEach(e=>e.classList.toggle("active",e.dataset.paint===Ot.paint));const i=is.find(e=>e.id===Ot.paint)||is[0];Pe("paint-name").textContent=i.name,Pe("quality-switch").classList.toggle("on",Ot.quality==="high"),Pe("quality-switch").setAttribute("aria-checked",String(Ot.quality==="high")),Pe("audio-switch").classList.toggle("on",Ot.audio),Pe("audio-switch").setAttribute("aria-checked",String(Ot.audio)),Pe("sound-btn").classList.toggle("sound-off",!Ot.audio),hl()}document.querySelectorAll("[data-steer-setting]").forEach(i=>{i.addEventListener("click",()=>{Sn?.init(),Ad(i.dataset.steerSetting)})});Pe("quality-switch").addEventListener("click",()=>x2(Ot.quality==="high"?"performance":"high"));Pe("audio-switch").addEventListener("click",()=>Iu(!Ot.audio));Pe("sound-btn").addEventListener("click",()=>{Sn?.init(),Iu(!Ot.audio)});Pe("reset-progress-btn").addEventListener("click",i=>{Rd();const e=i.currentTarget,t=e.textContent;e.textContent="Progress reset ✓",setTimeout(()=>{e.textContent=t},1600)});function Rd(){Qt.score=0,Qt.bestDrift=0,Qt.discovered=new Set,Qt.bonus=!1;for(const i of gn.landmarkGroups)i.collected=!1,i.group.visible=!0,i.group.scale.set(1,1,1);Es(),ar(!0),Pu(),hl()}function Du(){Sn?.init(),Cd()}function Cd(i){Fn="playing",Si.dataset.state="playing",Pe("landing").classList.add("hidden"),Pe("hud").classList.remove("hidden"),Sn?.init(),G.reset(Nn),Uu(),Wa(),fn.angle=0,Fs=0,Aa=0;const e=Math.sin(G.heading),t=Math.cos(G.heading),n=8.4+ws();es.set(G.x-e*n,3.5+ws()*.3,G.z-t*n),Vs.set(G.x+e*3,1.05,G.z+t*3),sn.position.copy(es),sn.lookAt(Vs),sn.fov=56,sn.updateProjectionMatrix(),tl="",ar(!0)}function v2(){Fn="landing",Si.dataset.state="landing",Pe("hud").classList.add("hidden"),Pe("landing").classList.remove("hidden"),G.reset(Nn),Uu(),Wa(),fn.angle=0,hl(),dl()}function _2(){if(!G)return;if(G.x<-452&&Math.abs(G.z-Kn)<18)G.x=wn(G.x,-750,-470),G.z=Kn-2.25,G.heading=-Math.PI/2;else{const n=[],s=ps.minZ+6,r=ps.maxZ-6,a=Bs+14,o=ps.maxX-6,l=d=>wn(d,s,r),c=d=>wn(d,a,o);for(const d of ln)n.push({x:c(G.x),z:l(d-2.25),heading:-Math.PI/2}),n.push({x:c(G.x),z:l(d+2.25),heading:Math.PI/2});for(const d of $t)d<Bs+12||(n.push({x:c(d-2.25),z:l(G.z),heading:0}),n.push({x:c(d+2.25),z:l(G.z),heading:Math.PI}));let f=null,p=1/0;for(const d of n){const h=Math.hypot(d.x-G.x,d.z-G.z);h<p&&(p=h,f=d)}f&&(G.x=f.x,G.z=f.z,G.heading=f.heading)}G.vx=0,G.vz=0,G.vLong=0,G.vLat=0,G.yawRate=0,G.steer=0,G.steerTarget=0,G.speedMs=0,G.speedMph=0,Uu();const i=Math.sin(G.heading),e=Math.cos(G.heading),t=8.4+ws();es.set(G.x-i*t,3.5+ws()*.3,G.z-e*t),Vs.set(G.x+i*3,1.05,G.z+e*3),ka("TOW TRUCK","Back on the road","")}let uh=0;function ka(i,e,t){const n=Pe("toast");Pe("toast-kicker").textContent=i,Pe("toast-title").textContent=e,Pe("toast-reward").textContent=t||"",n.classList.add("show"),clearTimeout(uh),uh=setTimeout(()=>n.classList.remove("show"),3e3)}let fh=0,hh=0;function S2(){const i=Pe("banner");i.classList.remove("hidden","leaving"),clearTimeout(fh),clearTimeout(hh),fh=setTimeout(()=>{i.classList.add("leaving"),hh=setTimeout(()=>i.classList.add("hidden"),650)},4200)}let dh=0;function Nu(i=.4){const e=Pe("flash");e.style.opacity=String(wn(i,0,.9)),clearTimeout(dh),dh=setTimeout(()=>{e.style.opacity="0"},90)}function Uu(){Vt.active=!1,Vt.score=0,Vt.mult=1,Vt.time=0,Vt.hold=0,Vt.bankedTimer=0,Pe("drift-meter").classList.remove("show","banked"),Pe("drift-label").textContent="DRIFT"}function M2(i){i.collected||(i.collected=!0,Qt.discovered.add(i.lm.id),i.group.visible=!1,Kc(500),Sn?.chime(Qt.discovered.size>=zs.length),ka("ICON DISCOVERED",i.lm.name,"+$500"),Nu(.28),Qt.discovered.size>=zs.length&&!Qt.bonus&&(Qt.bonus=!0,Kc(5e3),Pe("banner-sub").textContent=`All ${zs.length} icons discovered · +$5,000 bonus`,S2(),Sn?.chime(!0)),Es(),ar(!0))}function Kc(i){Qt.score+=Math.round(i)}function y2(){let i=null,e=1/0;for(const t of gn.landmarkGroups){if(t.collected)continue;const n=Math.hypot(t.lm.x-G.x,t.lm.z-G.z);n<e&&(e=n,i=t)}return i?{entry:i,dist:e}:null}const w2=Pe("rpm-arc"),Os={};function ti(i,e){if(Os[i]===e)return;Os[i]=e;const t=Pe(i);t&&(t.textContent=e)}const Lo=[0,32,58,86,114,140,175];function ar(i=!1){if(i)for(const s of Object.keys(Os))delete Os[s];const e=Qt.discovered.size;ti("icon-count",`${e}/${zs.length}`),ti("score-total",Ri(Qt.score)),ti("best-drift",Ri(Qt.bestDrift));const t=y2();t?ti("objective-hint",`Next: ${t.entry.lm.name} · ${Math.round(t.dist)} m`):ti("objective-hint","All icons found — free roam");const n=Mu(G.x,G.z);if(n.id!==tl){tl=n.id,ti("district-name",n.name);const s=document.querySelector(".district-pill");s&&Fn==="playing"&&(s.classList.remove("bump"),s.offsetWidth,s.classList.add("bump"))}}function b2(i){const e=Math.round(G.speedMph);ti("speed-value",String(e));let t="N",n=.1;if(G.vLong<-.4)t="R",n=wn(Math.abs(G.vLong)/Sa.reverseMax,.12,1);else if(e<1&&G.throttle<.05)t="N",n=.1;else{let l=1;for(let d=1;d<Lo.length-1;d++)e>=Lo[d]&&(l=d+1);t=`D${l}`;const c=Lo[l-1],f=Lo[l],p=wn((e-c)/(f-c),0,1);n=wn(.18+p*.72+G.throttle*.09,.1,1)}const s=(100-n*100).toFixed(1);Os.rpm!==s&&(Os.rpm=s,w2.style.strokeDashoffset=s),ti("gear-value",t);let r="CRUISE",a="";if(Aa>.05?(r="IMPACT",a="impact"):Vt.active?(r="DRIFTING",a="drift"):G.handbrake&&G.speedMs>3?(r="HANDBRAKE",a="drift"):G.braking?(r="BRAKING",a="brake"):G.speedMs>44?r="FLAT OUT":G.throttle>.1&&G.speedMs<55&&(r="ACCEL"),ti("traction-label",r),Os.tractionCls!==a){Os.tractionCls=a;const l=Pe("traction-label");l.className=`traction${a?" "+a:""}`}const o=Pe("drift-meter");Vt.active?(o.classList.add("show"),o.classList.remove("banked"),ti("drift-label","DRIFT"),ti("drift-score",Ri(Vt.score)),ti("drift-mult",`x${Vt.mult.toFixed(1)}`),Pe("drift-bar-fill").style.width=`${wn(Vt.time/4.5,0,1)*100}%`):Vt.bankedTimer>0?(o.classList.add("show","banked"),ti("drift-label","BANKED"),ti("drift-score",`+${Ri(Vt.bankPts)}`),ti("drift-mult",`x${Vt.bankMult.toFixed(1)}`),Pe("drift-bar-fill").style.width="100%"):(o.classList.remove("show","banked"),ti("drift-label","DRIFT"))}function E2(){if(Vt.score>=10){const i=Math.round(Vt.score);Kc(i),Vt.bankPts=i,Vt.bankMult=Vt.mult,Vt.bankedTimer=1.25,i>Qt.bestDrift&&(Qt.bestDrift=i),Es(),Sn?.chime(!1)}Vt.active=!1,Vt.score=0,Vt.mult=1,Vt.time=0,Vt.hold=0}function T2(i){if(Vt.bankedTimer>0&&(Vt.bankedTimer=Math.max(0,Vt.bankedTimer-i)),G.isDrifting&&G.speedMs>7&&!G.collided){Vt.active=!0,Vt.time+=i,Vt.hold=0;const t=Math.abs(G.driftAngle),n=wn(1+t*2.4+G.speedMs*.008,1,5);Vt.mult+=(n-Vt.mult)*Math.min(1,i*3),Vt.score+=i*(G.speedMs*3.4+16)*Vt.mult,Vt.bankedTimer=0}else Vt.active&&(Vt.hold+=i,(Vt.hold>.5||G.speedMs<5)&&E2())}const Pd=30;let il=[],A2=0,nc=0;function R2(){const i=S_();il=[];for(let e=0;e<Pd;e++){const t=new $o({map:i,transparent:!0,opacity:0,depthWrite:!1,color:16773341,toneMapped:!0}),n=new Gc(t);n.visible=!1,n.renderOrder=3,Qi.add(n),il.push({sp:n,life:0,max:1,vx:0,vy:0,vz:0,s0:1,s1:3,baseOpacity:.4})}}function C2(i,e,t,n,s){const r=il[A2++%Pd];r.life=r.max=.7+Math.random()*.55,r.vx=t*.22+(Math.random()-.5)*1.3,r.vy=.45+Math.random()*.75,r.vz=n*.22+(Math.random()-.5)*1.3,r.s0=.7+Math.random()*.5,r.s1=2.8+Math.random()*1.8,r.baseOpacity=.34+.16*s,r.sp.position.set(i,.32+Math.random()*.22,e),r.sp.scale.set(r.s0,r.s0,1),r.sp.material.rotation=Math.random()*Math.PI*2,r.sp.material.opacity=r.baseOpacity,r.sp.visible=!0}function Ld(i){for(const e of il){if(e.life<=0)continue;if(e.life-=i,e.life<=0){e.sp.visible=!1,e.sp.material.opacity=0;continue}const t=1-e.life/e.max;e.sp.position.x+=e.vx*i,e.sp.position.y+=e.vy*i,e.sp.position.z+=e.vz*i,e.vy*=Math.exp(-i*1.6),e.sp.material.rotation+=i*.7;const n=zo(e.s0,e.s1,Math.pow(t,.7));e.sp.scale.set(n,n,1),e.sp.material.opacity=e.baseOpacity*(1-t)*Math.min(1,t*8+.35)}}function P2(i){if(!(G.isDrifting&&G.speedMs>6||G.handbrake&&G.speedMs>5)||G.collided)return;const t=wn(.45+Math.abs(G.driftAngle)*.9+G.speedMs*.006,.4,1.3);nc+=i*(16+22*t);const n=Math.sin(G.heading),s=Math.cos(G.heading),r=-Math.cos(G.heading),a=Math.sin(G.heading);for(;nc>=1;){nc-=1;const l=(Math.random()<.5?-1:1)*.86,c=-1.42,f=G.x+r*l+n*c,p=G.z+a*l+s*c;C2(f,p,G.vx,G.vz,t)}}const L2=Pe("minimap"),I2=L2.getContext("2d"),D2=360;function Id(i,e,t,n,s=1){i.save(),i.translate(e,t),i.rotate(Math.PI-n),i.scale(s,s);const r=i.createLinearGradient(0,-34,0,10);r.addColorStop(0,"rgba(255, 190, 90, 0)"),r.addColorStop(1,"rgba(255, 190, 90, 0.38)"),i.fillStyle=r,i.beginPath(),i.moveTo(0,-36),i.lineTo(20,8),i.lineTo(-20,8),i.closePath(),i.fill(),i.shadowColor="rgba(0,0,0,0.7)",i.shadowBlur=8,i.fillStyle="#fffaf0",i.strokeStyle="#1a1208",i.lineWidth=2.2,i.beginPath(),i.moveTo(0,-13),i.lineTo(8.5,9),i.lineTo(0,4.5),i.lineTo(-8.5,9),i.closePath(),i.fill(),i.stroke(),i.restore()}function Dd(){if(!G||!gn)return;const i=I2,e=D2,t=e/2,n=.62,s=G.x,r=G.z,a=p=>t+(p-s)*n,o=p=>t+(p-r)*n;i.clearRect(0,0,e,e),i.save(),i.beginPath(),i.arc(t,t,t+2,0,Math.PI*2),i.clip(),i.fillStyle="#0c121a",i.fillRect(0,0,e,e),i.fillStyle="#0f3447",i.fillRect(a(-2200),0,(vi+2200)*n,e);const l=i.createLinearGradient(a(vi),0,a(vi+16),0);l.addColorStop(0,"rgba(190,235,240,0.35)"),l.addColorStop(1,"rgba(190,235,240,0)"),i.fillStyle=l,i.fillRect(a(vi),0,16*n,e),i.fillStyle="#8d7553",i.fillRect(a(vi),0,(Bs-vn-vi)*n,e),i.fillStyle="#1b2430";for(let p=0;p<$t.length;p++){let d,h;if(p===0?(d=$t[0]+vn,h=$t[1]-vn):(d=$t[p]+vn,h=($t[p+1]??$t[p]+92)-vn),!(h<=d))for(let m=0;m<ln.length-1;m++){const _=ln[m]+vn,u=ln[m+1]-vn;i.fillRect(a(d),o(_),(h-d)*n,(u-_)*n)}}i.fillStyle="rgba(92, 122, 74, 0.35)";for(let p=0;p<$t.length-1;p++)for(let d=0;d<ln.length-1;d++)if((p+d*3)%11===4){const h=$t[p]+vn,m=$t[p+1]-vn,_=ln[d]+vn,u=ln[d+1]-vn;i.fillRect(a(h)+10,o(_)+10,(m-h)*n-20,(u-_)*n-20)}i.fillStyle="#a98a63",i.fillRect(a(-772),o(Kn-13),324*n,26*n),i.fillRect(a(-750),o(47),76*n,70*n),i.lineCap="butt",i.strokeStyle="#3d4857",i.lineWidth=vn*2*n;for(const p of $t)i.beginPath(),i.moveTo(a(p),o(-556)),i.lineTo(a(p),o(556)),i.stroke();for(const p of ln)i.beginPath(),i.moveTo(a(-449),o(p)),i.lineTo(a(592),o(p)),i.stroke();i.strokeStyle="rgba(255, 218, 150, 0.3)",i.lineWidth=1.4;for(const p of $t)i.beginPath(),i.moveTo(a(p),o(-556)),i.lineTo(a(p),o(556)),i.stroke();for(const p of ln)i.beginPath(),i.moveTo(a(-449),o(p)),i.lineTo(a(592),o(p)),i.stroke();const c=1+.22*Math.sin(fi*4.2);for(const p of gn.landmarkGroups){const d=a(p.lm.x),h=o(p.lm.z),m=Math.hypot(d-t,h-t),_=t-14;if(m>_){if(p.collected)continue;const u=Math.atan2(h-t,d-t),g=t+Math.cos(u)*(t-13),v=t+Math.sin(u)*(t-13);i.save(),i.translate(g,v),i.rotate(u),i.fillStyle="rgba(255, 196, 92, 0.9)",i.beginPath(),i.moveTo(7,0),i.lineTo(-5,-5),i.lineTo(-5,5),i.closePath(),i.fill(),i.restore();continue}p.collected?(i.fillStyle="rgba(255,255,255,0.1)",i.beginPath(),i.arc(d,h,6,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255,255,255,0.55)",i.beginPath(),i.arc(d,h,3.2,0,Math.PI*2),i.fill()):(i.fillStyle="rgba(255, 179, 71, 0.22)",i.beginPath(),i.arc(d,h,11*c,0,Math.PI*2),i.fill(),i.fillStyle="#ffc45c",i.beginPath(),i.arc(d,h,5,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(20, 12, 4, 0.8)",i.lineWidth=1.6,i.stroke())}Id(i,t,t,G.heading,1.05),i.restore();const f=i.createRadialGradient(t,t,t*.62,t,t,t);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(4,7,12,0.55)"),i.fillStyle=f,i.beginPath(),i.arc(t,t,t,0,Math.PI*2),i.fill()}const N2=Pe("bigmap"),U2=N2.getContext("2d");function Nd(){if(!G||!gn)return;const i=U2,e=1e3,t=1e3;i.clearRect(0,0,e,t);const n=-800,s=600,r=-560,a=560,o=Math.min((e-50)/(s-n),(t-50)/(a-r)),l=(e-(s-n)*o)/2-n*o,c=(t-(a-r)*o)/2-r*o,f=S=>l+S*o,p=S=>c+S*o,d=i.createLinearGradient(0,0,0,t);d.addColorStop(0,"#0d1622"),d.addColorStop(1,"#090d14"),i.fillStyle=d,i.fillRect(0,0,e,t);const h=i.createLinearGradient(0,0,f(vi),t);h.addColorStop(0,"#0d2b3c"),h.addColorStop(1,"#12384c"),i.fillStyle=h,i.fillRect(0,0,f(vi),t),i.strokeStyle="rgba(150, 215, 235, 0.1)",i.lineWidth=2;for(let S=0;S<12;S++){const T=vi-40-S*24;i.beginPath();for(let w=20;w<=t-20;w+=18){const x=f(T)+Math.sin(w*.035+S*1.3)*6;w===20?i.moveTo(x,w):i.lineTo(x,w)}i.stroke()}i.fillStyle="#a58a66",i.fillRect(f(vi),0,(Bs-vn-vi)*o,t),i.strokeStyle="rgba(230, 245, 245, 0.4)",i.lineWidth=2.5,i.beginPath(),i.moveTo(f(vi),0),i.lineTo(f(vi),t),i.stroke(),i.fillStyle="#0c121a",i.fillRect(f(Bs-vn),0,e,t),i.fillStyle="#18222f";for(let S=0;S<$t.length;S++){let T,w;S<$t.length-1?(T=$t[S]+vn,w=$t[S+1]-vn):(T=$t[S]+vn,w=s+30);for(let x=0;x<ln.length-1;x++){const y=ln[x]+vn,D=ln[x+1]-vn;i.fillRect(f(T),p(y),(w-T)*o,(D-y)*o)}}i.fillStyle="rgba(88, 122, 72, 0.42)";for(let S=0;S<$t.length-1;S++)for(let T=0;T<ln.length-1;T++)if((S+T*3)%11===4){const w=$t[S]+vn,x=$t[S+1]-vn,y=ln[T]+vn,D=ln[T+1]-vn;i.fillRect(f(w)+8,p(y)+8,(x-w)*o-16,(D-y)*o-16)}const m=i.createLinearGradient(0,0,0,p(-500));m.addColorStop(0,"rgba(94, 108, 64, 0.55)"),m.addColorStop(1,"rgba(94, 108, 64, 0)"),i.fillStyle=m,i.fillRect(0,0,e,Math.max(0,p(-500))),i.fillStyle="rgba(255,255,255,0.4)",i.font='700 16px "Barlow Condensed", sans-serif',i.textAlign="center",i.fillText("HOLLYWOOD HILLS",f(-200),Math.max(24,p(-536))),i.fillStyle="#a98a63",i.fillRect(f(-772),p(Kn-13),324*o,26*o),i.fillRect(f(-750),p(47),76*o,70*o),i.fillStyle="#ffd27a",i.beginPath(),i.arc(f(-708),p(89),7,0,Math.PI*2),i.fill(),i.strokeStyle="#1a1208",i.lineWidth=2,i.stroke(),i.lineCap="butt",i.strokeStyle="#3c4756",i.lineWidth=vn*2*o;for(const S of $t)i.beginPath(),i.moveTo(f(S),p(-556)),i.lineTo(f(S),p(556)),i.stroke();for(const S of ln)i.beginPath(),i.moveTo(f(-449),p(S)),i.lineTo(f(592),p(S)),i.stroke();i.strokeStyle="rgba(255, 214, 140, 0.38)",i.lineWidth=1.6,i.setLineDash([8,10]);for(const S of $t)i.beginPath(),i.moveTo(f(S),p(-552)),i.lineTo(f(S),p(552)),i.stroke();for(const S of ln)i.beginPath(),i.moveTo(f(-445),p(S)),i.lineTo(f(588),p(S)),i.stroke();i.setLineDash([]),i.save(),i.translate(f(-680),p(210)),i.rotate(-Math.PI/2),i.fillStyle="rgba(150, 215, 240, 0.45)",i.font='700 30px "Barlow Condensed", sans-serif',i.textAlign="center",i.fillText("P A C I F I C   O C E A N",0,0),i.restore();const _=[["SANTA MONICA",-372,-262],["VENICE",-372,242],["HOLLYWOOD",-265,-440],["BEVERLY HILLS",-178,-108],["DOWNTOWN LA",386,-168],["KOREATOWN",300,228],["ARTS DISTRICT",400,350],["CULVER CITY",-38,228],["INGLEWOOD",-38,442]];i.font='700 19px "Barlow Condensed", sans-serif',i.textAlign="center",i.fillStyle="rgba(255, 255, 255, 0.3)";for(const[S,T,w]of _)i.fillText(S,f(T),p(w));const u=1+.14*Math.sin(fi*4);i.font='600 16px "Inter", sans-serif',i.textAlign="left";const g=[],v=S=>g.some(T=>S.x<T.x+T.w&&S.x+S.w>T.x&&S.y<T.y+T.h&&S.y+S.h>T.y),E=gn.landmarkGroups.map(S=>({x:f(S.lm.x),y:p(S.lm.z)}));for(let S=0;S<gn.landmarkGroups.length;S++){const T=gn.landmarkGroups[S],{x:w,y:x}=E[S],y=T.collected;y||(i.fillStyle="rgba(255, 179, 71, 0.24)",i.beginPath(),i.arc(w,x,17*u,0,Math.PI*2),i.fill()),i.fillStyle=y?"rgba(255,255,255,0.34)":"#ffc45c",i.beginPath(),i.arc(w,x,8,0,Math.PI*2),i.fill(),i.strokeStyle=y?"rgba(255,255,255,0.25)":"rgba(20,12,4,0.85)",i.lineWidth=2,i.stroke(),g.push({x:w-12,y:x-12,w:24,h:24})}for(let S=0;S<gn.landmarkGroups.length;S++){const T=gn.landmarkGroups[S],{x:w,y:x}=E[S],y=T.collected,D=T.lm.name,A=i.measureText(D).width,L=19,U=[{lx:w+16,ly:x+5,r:{x:w+14,y:x-L/2,w:A+4,h:L}},{lx:w-16-A,ly:x+5,r:{x:w-18-A,y:x-L/2,w:A+4,h:L}},{lx:w-A/2,ly:x-18,r:{x:w-A/2-2,y:x-34,w:A+4,h:L}},{lx:w-A/2,ly:x+27,r:{x:w-A/2-2,y:x+12,w:A+4,h:L}}];let I=U[0];for(const F of U)if(F.r.x>=8&&F.r.x+F.r.w<=e-8&&F.r.y>=8&&F.r.y+F.r.h<=t-8&&!v(F.r)){I=F;break}g.push(I.r),i.lineWidth=4,i.strokeStyle="rgba(7, 10, 15, 0.85)",i.strokeText(D,I.lx,I.ly),i.fillStyle=y?"rgba(235, 238, 244, 0.55)":"#fff8ea",i.fillText(D,I.lx,I.ly)}Id(i,f(G.x),p(G.z),G.heading,1.55),i.strokeStyle="rgba(255,255,255,0.08)",i.lineWidth=2,i.strokeRect(1,1,e-2,t-2)}function F2(i,e,t){const n=gn.colliders;for(let s=0;s<n.length;s++){const r=n[s];if(i>r.minX-t&&i<r.maxX+t&&e>r.minZ-t&&e<r.maxZ+t)return!0}return!1}function Ud(){const i=(Si.clientWidth||16)/(Si.clientHeight||9),e=1.05+fi*.085,t=8.4,n=Nn.x,s=Nn.z,r=n+Math.sin(e)*t,a=s+Math.cos(e)*t,o=1.72+Math.sin(fi*.23)*.16;sn.position.set(r,o,a);const l=i>1.05?2.35:i>.8?1.1:.35;sn.lookAt(n-Math.cos(e)*l,.9,s+Math.sin(e)*l),Math.abs(sn.fov-47)>.01&&(sn.fov=47,sn.updateProjectionMatrix())}function O2(i){const e=Math.sin(G.heading),t=Math.cos(G.heading),n=wn(G.speedMs/60,0,1),s=ws(),r=8.5+s+n*2.3,a=3.35+s*.3+n*.45;let o=-e,l=-t;if(G.speedMs>5){const h=1/Math.max(.001,Math.hypot(G.vx,G.vz)),m=G.vx*h,_=G.vz*h,u=G.isDrifting?.42:.14;o=zo(o,-m,u),l=zo(l,-_,u);const g=Math.hypot(o,l)||1;o/=g,l/=g}ga.set(G.x+o*r,a,G.z+l*r),F2(ga.x,ga.z,.7)&&ga.set(G.x+o*(4.4+s*.5),4.9+s*.25,G.z+l*(4.4+s*.5));const c=1-Math.exp(-i*(G.isDrifting?4.2:5.2));es.lerp(ga,c),es.y<1.5&&(es.y=1.5);const f=2.6+s*.35+n*4.8;ch.set(G.x+e*f,1.08+s*.08,G.z+t*f),Vs.lerp(ch,1-Math.exp(-i*6.5)),sn.position.copy(es),Fs>.002&&(sn.position.x+=(Math.random()-.5)*Fs,sn.position.y+=(Math.random()-.5)*Fs*.7,sn.position.z+=(Math.random()-.5)*Fs),sn.lookAt(Vs);const p=56+wn(G.speedMs/62,0,1)*13+(G.isDrifting?2.5:0),d=zo(sn.fov,p,1-Math.exp(-i*3));Math.abs(d-sn.fov)>.01&&(sn.fov=d,sn.updateProjectionMatrix())}function B2(i){fi+=i,Aa=Math.max(0,Aa-i),Po=Math.max(0,Po-i),Fs*=Math.exp(-i*6.5),Ot.steer==="wheel"?fn.dragging||(fn.angle*=Math.exp(-i*6.5),Math.abs(fn.angle)<.004&&(fn.angle=0)):fn.angle=0;const e=c2();G.step(i,e,gn.colliders),el.update(i,G,G.speedMs,fi);const t=el.collidePlayer(G);if(bu?.update(i,fi,G,G.speedMs),t>0||G.collided){const c=Math.sin(G.heading),f=Math.cos(G.heading);G.vLong=G.vx*c+G.vz*f,G.vLat=G.vx*-Math.cos(G.heading)+G.vz*Math.sin(G.heading),G.speedMs=Math.hypot(G.vx,G.vz),G.speedMph=G.speedMs*2.236936,G.driftAngle=Math.atan2(G.vLat,Math.max(Math.abs(G.vLong),.4)),G.isDrifting=G.speedMs>7.5&&Math.abs(G.driftAngle)>.17&&(G.handbrake||Math.abs(G.driftAngle)>.24)}G.impact>2.2&&(Aa=.75,Fs=Math.min(.5,.09+G.impact*.028),Nu(wn(.16+G.impact*.03,0,.6)),Po<=0&&(Sn?.thud(wn(G.impact/16,.2,1)),Po=.25)),T2(i),P2(i);for(const c of gn.landmarkGroups){if(c.collected)continue;const f=c.lm.x-G.x,p=c.lm.z-G.z;f*f+p*p<6.8*6.8&&M2(c)}const n=G.steer,s=wn(-n*wn(G.speedMs/45,0,1)*.055,-.07,.07)-wn(G.vLat*.0022,-.05,.05),r=wn(-G.accelLong*.0022,-.035,.035);ks.root.position.set(G.x,.04,G.z),ks.root.rotation.y=G.heading,ks.updateVisual({speed:G.vLong,steer:n,roll:s,pitch:r,braking:G.braking,dt:i,elapsed:fi});const a=-n*138,o=Math.round(a*10)/10;o!==fn.visual&&(fn.visual=o,a2.style.transform=`rotate(${o}deg)`),gn.update(i,fi,G),Ld(i);const l=wn(.2+Math.abs(G.vLong)/Math.max(18,G.maxSpeed)*.7+G.throttle*.15,0,1);Sn?.update({rpm:l,throttle:G.throttle,speed:G.speedMs,drifting:G.isDrifting,handbrake:G.handbrake,active:!0,dt:i}),Eu=Math.hypot(G.x-eh.x,G.z-eh.z)<32,fl(),b2(),tc+=i,tc>.25&&(tc=0,ar()),Dd()}function z2(i){fi+=i,el.update(i,{x:Nn.x,z:Nn.z},0,fi),bu?.update(i,fi,{x:Nn.x,z:Nn.z},0),ks.root.position.set(Nn.x,.04,Nn.z),ks.root.rotation.y=Nn.heading,ks.updateVisual({speed:0,steer:0,roll:0,pitch:0,braking:!1,dt:i,elapsed:fi}),gn.update(i,fi,{x:Nn.x,z:Nn.z}),Ld(i),Sn?.update({active:!1,dt:i}),Ud()}async function k2(){try{r2();const i=Pe("loading-text");i.textContent="Paving the streets of Los Angeles…",await Co(),gn=X_(Qi,ci,Or[Ot.quality]||Or.high),i.textContent="Filling the sidewalks and showroom…",await Co(),el=new Z_(Qi),G=new q_(Nn),bu=t2(Qi),Sn=new n2,R2(),nl(Ot.activeVehicle,{silent:!0})||nl("sunset-gt",{silent:!0}),i.textContent="Handing over the keys…",await Co();for(const e of gn.landmarkGroups)Qt.discovered.has(e.lm.id)&&(e.collected=!0,e.group.visible=!1);f2(),dl(),Ad(Ot.steer,!0),Td(Ot.paint,!0),Iu(Ot.audio,!0),hl(),fi=0,Ud(),gn.update(0,0,Nn),ci.compile(Qi,sn),ci.render(Qi,sn),await Co(),await document.fonts.ready.catch(()=>{}),Fn="landing",Si.dataset.state="landing",Pe("loading").classList.add("hidden"),Pe("landing").classList.remove("hidden"),Jc=performance.now(),requestAnimationFrame(Fd)}catch(i){console.error("Sunset Drive failed to start:",i);const e=Pe("loading-text");e&&(e.textContent="Could not start the 3D scene. Please enable WebGL / hardware acceleration and reload."),Si.dataset.state="error"}}let Jc=performance.now();function Fd(i){requestAnimationFrame(Fd);let e=(i-Jc)/1e3;if(Jc=i,!(!Number.isFinite(e)||e<=0)){if(e=Math.min(e,.05),Fn==="landing"){z2(e),ci.render(Qi,sn);return}Fn==="playing"&&(u2()?(B2(e),O2(e)):(Fs*=Math.exp(-e*6),Sn?.update({active:!1,dt:e})),ci.render(Qi,sn))}}Pe("start-btn").addEventListener("click",Du);k2();window.__sunsetDrive={get state(){return Fn},get physics(){return G},get settings(){return Ot},get progress(){return Qt},get world(){return gn},teleport(i,e,t=G.heading){if(!G)return;G.x=i,G.z=e,G.heading=t,G.vx=0,G.vz=0,G.vLong=0,G.vLat=0,G.yawRate=0,G.speedMs=0,G.speedMph=0;const n=Math.sin(t),s=Math.cos(t),r=8.5+ws();es.set(i-n*r,3.5+ws()*.3,e-s*r),Vs.set(i+n*3,1.05,e+s*3),sn.position.copy(es),sn.lookAt(Vs),tl="",ar(!0)},openModal:Ai,closeModal:Ci,startGame:Du};
