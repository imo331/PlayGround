(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const dc="188",$h=0,qc=1,Kh=2,Br=1,Jh=2,Ur=3,zi=0,Pn=1,_n=2,tr=0,zr=1,io=2,Yc=3,Zc=4,Qh=5,Qs=100,jh=101,td=102,ed=103,nd=104,id=200,sd=201,rd=202,ad=203,Mf=204,yf=205,od=206,ld=207,cd=208,ud=209,fd=210,hd=211,dd=212,pd=213,md=214,vl=0,_l=1,Sl=2,Xr=3,Ml=4,yl=5,bl=6,wl=7,bf=0,gd=1,xd=2,Oi=0,wf=1,Ef=2,Tf=3,pc=4,Af=5,Rf=6,Cf=7,Pf=300,is=301,xs=302,$a=303,Ka=304,vs=1e3,Ui=1001,El=1002,cn=1003,Do=1004,$c=1005,Bn=1006,vd=1007,_s=1008,$n=1009,Lf=1010,If=1011,qr=1012,mc=1013,yi=1014,ni=1015,pi=1016,gc=1017,xc=1018,nr=1020,Df=35902,Nf=35899,Uf=1021,Ff=1022,Mi=1023,ki=1026,Ii=1027,_o=1028,vc=1029,Ss=1030,_c=1031,Sc=1033,Ja=33776,Qa=33777,ja=33778,to=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Ll=37492,Il=37496,Dl=37488,Nl=37489,so=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,zl=37811,kl=37812,Hl=37813,Gl=37814,Vl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,$l=37821,Kl=36492,Jl=36494,Ql=36495,jl=36283,tc=36284,ro=36285,ec=36286,_d=3200,nc=0,Sd=1,Ki="",Un="srgb",ao="srgb-linear",oo="linear",He="srgb",No=7680,Md=519,yd=512,bd=513,wd=514,Of=515,Ed=516,Td=517,Bf=518,zf=519,kf=35044,Kc="300 es",ui=2e3,Yr=2001;function Ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){const i=lo("canvas");return i.style.display="block",i}const Jc={};function co(...i){const t="THREE."+i.shift();console.log(t,...i)}function Hf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function de(...i){i=Hf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ne(...i){i=Hf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ii(...i){const t=i.join(" ");t in Jc||(Jc[t]=!0,de(...i))}function Cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Pd={[vl]:vl,[Sl]:bl,[Ml]:Ml,[Xr]:yl,[_l]:_l,[bl]:Sl,[wl]:wl,[yl]:Xr};class ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qc=1234567;const kr=Math.PI/180,Zr=180/Math.PI;function Gi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function Mc(i,t){return(i%t+t)%t}function Ld(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Id(i,t,e){return i!==t?(e-i)/(t-i):0}function Hr(i,t,e){return(1-e)*i+e*t}function Dd(i,t,e,n){return Hr(i,t,1-Math.exp(-e*n))}function Nd(i,t=1){return t-Math.abs(Mc(i,t*2)-t)}function Ud(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Od(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bd(i,t){return i+Math.random()*(t-i)}function zd(i){return i*(.5-Math.random())}function kd(i){i!==void 0&&(Qc=i);let t=Qc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hd(i){return i*kr}function Gd(i){return i*Zr}function Vd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function uo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Xd(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),f=r((t-n)/2),h=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*u,o*c);break;default:de("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function So(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=So(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function bc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=So(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Vn={DEG2RAD:kr,RAD2DEG:Zr,generateUUID:Gi,clamp:Ce,euclideanModulo:Mc,mapLinear:Ld,inverseLerp:Id,lerp:Hr,damp:Dd,pingpong:Nd,smoothstep:Ud,smootherstep:Fd,randInt:Od,randFloat:Bd,randFloatSpread:zd,seededRandom:kd,degToRad:Hd,radToDeg:Gd,isPowerOfTwo:Vd,ceilPowerOfTwo:Wd,floorPowerOfTwo:uo,setQuaternionFromProperEuler:Xd,normalize:bc,denormalize:yc};class yt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*v;m<0&&(h=-h,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const S=Math.acos(m),A=Math.sin(S);g=Math.sin(g*S)/A,o=Math.sin(o*S)/A,l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+v*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+v*o;const S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-o*d,t[e+2]=c*p+u*d+o*h-l*f,t[e+3]=u*p-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uo.copy(this).projectOnVector(t),this.sub(Uo)}reflect(t){return this.sub(Uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Uo=new F,jc=new lr;class ye{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],S=s[1],A=s[4],_=s[7],E=s[2],w=s[5],x=s[8];return r[0]=a*v+o*S+l*E,r[3]=a*m+o*A+l*w,r[6]=a*g+o*_+l*x,r[1]=c*v+u*S+f*E,r[4]=c*m+u*A+f*w,r[7]=c*g+u*_+f*x,r[2]=h*v+d*S+p*E,r[5]=h*m+d*A+p*w,r[8]=h*g+d*_+p*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,p=e*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fo.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fo.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fo=new ye,tu=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){const i={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ao]:{primaries:t,whitePoint:n,transfer:oo,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:n,transfer:He,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}const Le=qd();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ls;class Yd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ls===void 0&&(Ls=lo("canvas")),Ls.width=t.width,Ls.height=t.height;const s=Ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zd=0;class wc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oo(s[a].image)):r.push(Oo(s[a]))}else r=Oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}let $d=0;const Bo=new F;class Ln extends ws{constructor(t=Ln.DEFAULT_IMAGE,e=Ln.DEFAULT_MAPPING,n=Ui,s=Ui,r=Bn,a=_s,o=Mi,l=$n,c=Ln.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Gi(),this.name="",this.source=new wc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bo).x}get height(){return this.source.getSize(Bo).y}get depth(){return this.source.getSize(Bo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vs:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case El:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vs:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case El:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Pf;Ln.DEFAULT_ANISOTROPY=1;class on{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Ce(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(c+1)/2,_=(d+1)/2,E=(g+1)/2,w=(u+h)/4,x=(f+v)/4,M=(p+m)/4;return A>_&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=x/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=M/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(f-v)/S,this.z=(h-u)/S,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kd extends ws{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new on(0,0,t,e),this.scissorTest=!1,this.viewport=new on(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new wc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends Kd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Gf extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jd extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ye{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,f,h,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,d,p,v,m)}set(t,e,n,s,r,a,o,l,c,u,f,h,d,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),a=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=a*u,d=a*f,p=o*u,v=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*u,d=l*f,p=c*u,v=c*f;e[0]=h+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*u,d=l*f,p=c*u,v=c*f;e[0]=h-v*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*u,d=a*f,p=o*u,v=o*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+v,e[1]=l*f,e[5]=v*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-h*f,e[8]=p*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-v*f}else if(t.order==="XZY"){const h=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+v,e[5]=a*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*u,e[10]=v*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qd,t,jd)}lookAt(t,e,n){const s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Xi.crossVectors(n,Xn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Xi.crossVectors(n,Xn)),Xi.normalize(),pa.crossVectors(Xn,Xi),s[0]=Xi.x,s[4]=pa.x,s[8]=Xn.x,s[1]=Xi.y,s[5]=pa.y,s[9]=Xn.y,s[2]=Xi.z,s[6]=pa.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],S=n[3],A=n[7],_=n[11],E=n[15],w=s[0],x=s[4],M=s[8],P=s[12],R=s[1],I=s[5],O=s[9],D=s[13],z=s[2],V=s[6],j=s[10],G=s[14],rt=s[3],K=s[7],st=s[11],bt=s[15];return r[0]=a*w+o*R+l*z+c*rt,r[4]=a*x+o*I+l*V+c*K,r[8]=a*M+o*O+l*j+c*st,r[12]=a*P+o*D+l*G+c*bt,r[1]=u*w+f*R+h*z+d*rt,r[5]=u*x+f*I+h*V+d*K,r[9]=u*M+f*O+h*j+d*st,r[13]=u*P+f*D+h*G+d*bt,r[2]=p*w+v*R+m*z+g*rt,r[6]=p*x+v*I+m*V+g*K,r[10]=p*M+v*O+m*j+g*st,r[14]=p*P+v*D+m*G+g*bt,r[3]=S*w+A*R+_*z+E*rt,r[7]=S*x+A*I+_*V+E*K,r[11]=S*M+A*O+_*j+E*st,r[15]=S*P+A*D+_*G+E*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],S=l*d-c*h,A=o*d-c*f,_=o*h-l*f,E=a*d-c*u,w=a*h-l*u,x=a*f-o*u;return e*(v*S-m*A+g*_)-n*(p*S-m*E+g*w)+s*(p*A-v*E+g*x)-r*(p*_-v*w+m*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],S=e*o-n*a,A=e*l-s*a,_=e*c-r*a,E=n*l-s*o,w=n*c-r*o,x=s*c-r*l,M=u*v-f*p,P=u*m-h*p,R=u*g-d*p,I=f*m-h*v,O=f*g-d*v,D=h*g-d*m,z=S*D-A*O+_*I+E*R-w*P+x*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/z;return t[0]=(o*D-l*O+c*I)*V,t[1]=(s*O-n*D-r*I)*V,t[2]=(v*x-m*w+g*E)*V,t[3]=(h*w-f*x-d*E)*V,t[4]=(l*R-a*D-c*P)*V,t[5]=(e*D-s*R+r*P)*V,t[6]=(m*_-p*x-g*A)*V,t[7]=(u*x-h*_+d*A)*V,t[8]=(a*O-o*R+c*M)*V,t[9]=(n*R-e*O-r*M)*V,t[10]=(p*w-v*_+g*S)*V,t[11]=(f*_-u*w-d*S)*V,t[12]=(o*P-a*I-l*M)*V,t[13]=(e*I-n*P+s*M)*V,t[14]=(v*A-p*E-m*S)*V,t[15]=(u*E-f*A+h*S)*V,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,p=r*f,v=a*u,m=a*f,g=o*f,S=l*c,A=l*u,_=l*f,E=n.x,w=n.y,x=n.z;return s[0]=(1-(v+g))*E,s[1]=(d+_)*E,s[2]=(p-A)*E,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(h+g))*w,s[6]=(m+S)*w,s[7]=0,s[8]=(p+A)*x,s[9]=(m-S)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Is.set(s[0],s[1],s[2]).length();const o=Is.set(s[4],s[5],s[6]).length(),l=Is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);const c=1/a,u=1/o,f=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,e.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ui,l=!1){const c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===ui)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Yr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ui,l=!1){const c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===ui)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Yr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Is=new F,si=new Ye,Qd=new F(0,0,0),jd=new F(1,1,1),Xi=new F,pa=new F,Xn=new F,nu=new Ye,iu=new lr;class ss{constructor(t=0,e=0,n=0,s=ss.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ss.DEFAULT_ORDER="XYZ";class Vf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tp=0;const su=new F,Ds=new lr,Ti=new Ye,ma=new F,_r=new F,ep=new F,np=new lr,ru=new F(1,0,0),au=new F(0,1,0),ou=new F(0,0,1),lu={type:"added"},ip={type:"removed"},Ns={type:"childadded",child:null},zo={type:"childremoved",child:null};let ko=!0,Ho=!0;class kn extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();const t=new F,e=new ss,n=new lr,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new ye}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=ko,this.matrixWorldAutoUpdate=Ho,this.matrixWorldNeedsUpdate=!1,this.layers=new Vf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,e){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ma.copy(t):ma.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(_r,ma,this.up):Ti.lookAt(ma,_r,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Ti),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),zo.child=t,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ko}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ko=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ho}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ho=t}}kn.DEFAULT_UP=new F(0,1,0);class Ge extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sp={type:"move"};class Go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},us={h:0,s:0,l:0};function Vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class re{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=Mc(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Vo(a,r,t+1/3),this.g=Vo(a,r,t),this.b=Vo(a,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=Un){function n(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){const n=Wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return Le.workingToColorSpace(Rn.copy(this),t),Math.round(Ce(Rn.r*255,0,255))*65536+Math.round(Ce(Rn.g*255,0,255))*256+Math.round(Ce(Rn.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(Rn.copy(this),e);const n=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=Un){Le.workingToColorSpace(Rn.copy(this),t);const e=Rn.r,n=Rn.g,s=Rn.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(us),ri.s===0&&(ri.h=us.h),us.s===0&&(us.h=ri.h);const n=Hr(ri.h,us.h,e),s=Hr(ri.s,us.s,e),r=Hr(ri.l,us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new re;re.NAMES=Wf;class Ec{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=e}clone(){return new Ec(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xf extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ai=new F,Ai=new F,Wo=new F,Ri=new F,Us=new F,Fs=new F,cu=new F,Xo=new F,qo=new F,Yo=new F,Zo=new on,$o=new on,Ko=new on;class Di{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Ai.subVectors(n,e),Wo.subVectors(t,e);const a=ai.dot(ai),o=ai.dot(Ai),l=ai.dot(Wo),c=Ai.dot(Ai),u=Ai.dot(Wo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Zo.setScalar(0),$o.setScalar(0),Ko.setScalar(0),Zo.fromBufferAttribute(t,e),$o.fromBufferAttribute(t,n),Ko.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zo,r.x),a.addScaledVector($o,r.y),a.addScaledVector(Ko,r.z),a}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Ai.subVectors(t,e),ai.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ai.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Di.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Di.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Us.subVectors(s,n),Fs.subVectors(r,n),Xo.subVectors(t,n);const l=Us.dot(Xo),c=Fs.dot(Xo);if(l<=0&&c<=0)return e.copy(n);qo.subVectors(t,s);const u=Us.dot(qo),f=Fs.dot(qo);if(u>=0&&f<=u)return e.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Us,a);Yo.subVectors(t,r);const d=Us.dot(Yo),p=Fs.dot(Yo);if(p>=0&&d<=p)return e.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Fs,o);const m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return cu.subVectors(r,s),o=(f-u)/(f-u+(d-p)),e.copy(s).addScaledVector(cu,o);const g=1/(m+v+h);return a=v*g,o=h*g,e.copy(n).addScaledVector(Us,a).addScaledVector(Fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Es{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Sr),xa.subVectors(this.max,Sr),Os.subVectors(t.a,Sr),Bs.subVectors(t.b,Sr),zs.subVectors(t.c,Sr),!Jo(rp,Os,Bs,zs,xa)))return!1;qi.subVectors(Bs,Os),Yi.subVectors(zs,Bs),fs.subVectors(Os,zs);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-fs.z,fs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,fs.z,0,-fs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-fs.y,fs.x,0];return Jo(e,Os,Bs,zs,xa)?(va.crossVectors(qi,Yi),e=[va.x,va.y,va.z],Jo(e,Os,Bs,zs,xa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ci=[new F,new F,new F,new F,new F,new F,new F,new F],oi=new F,ga=new Es,Os=new F,Bs=new F,zs=new F,qi=new F,Yi=new F,fs=new F,Sr=new F,xa=new F,va=new F,hs=new F,rp=[1,0,0,0,1,0,0,0,1];function Jo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);const o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=t.dot(hs),c=e.dot(hs),u=n.dot(hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const gn=new F,_a=new yt;let ap=0;class En extends ws{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kf,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=t!==void 0?So(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):bc(t,this.array)}}class qf extends En{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Yf extends En{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ue extends En{constructor(t,e,n){super(new Float32Array(t),e,n)}}const op=new Es,Mr=new F,Qo=new F;class ea{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);const e=Mr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(Qo)),this.expandByPoint(Mr.copy(t.center).sub(Qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let lp=0;const Qn=new Ye,jo=new kn,ks=new F,qn=new Es,yr=new Es,mi=new F,Sa=new F,Ma=new F;class Sn extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?Yf:qf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return jo.lookAt(t),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sa.addVectors(this.boundingBox.min,qn.min),Ma.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(Sa),this.boundingBox.expandByPoint(Ma)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ea);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Sa.addVectors(qn.min,yr.min),Ma.addVectors(qn.max,yr.max),qn.expandByPoint(Sa),qn.expandByPoint(Ma)):(qn.expandByPoint(yr.min),qn.expandByPoint(yr.max))}qn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mi));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)mi.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(t,c),mi.add(ks)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new En(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new F,l[P]=new F;const u=new F,f=new F,h=new F,d=new yt,p=new yt,v=new yt,m=new F,g=new F;function S(P,R,I){c[P]=c[R]=c[I]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),h.fromBufferAttribute(n,I),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,I),f.sub(u),h.sub(u),p.sub(d),v.sub(d);const O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(O),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(O),o[P].add(m),o[R].add(m),o[I].add(m),l[P].add(g),l[R].add(g),l[I].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let P=0,R=A.length;P<R;++P){const I=A[P],O=I.start,D=I.count;for(let z=O,V=Math.min(t.count,O+D);z<V;z+=3)S(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const _=new F,E=new F,w=new F,x=new F;function M(P){w.fromBufferAttribute(s,P),x.copy(w);const R=o[P];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),E.crossVectors(x,R);const O=E.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,O)}for(let P=0,R=n.count;P<R;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(t)for(let h=0,d=t.count;h<d;h+=3){const p=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new En(h,u,f)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Sn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kf,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=uu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=uu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function uu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Dn=new F;class fo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?So(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new En(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yc(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):bc(t,this.data.array)}}const tl=new F,up=new F,fp=new ye;class $i{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=tl.subVectors(n,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(tl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||fp.getNormalMatrix(t),s=this.coplanarPoint(tl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let hp=0;class cr extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=zr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mf,this.blendDst=yf,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $i().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ho extends cr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Hs;const br=new F,Gs=new F,Vs=new F,Ws=new yt,wr=new yt,Zf=new Ye,ya=new F,Er=new F,ba=new F,fu=new yt,el=new yt,hu=new yt;class ic extends kn{constructor(t=new ho){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new Sn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cp(e,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new fo(n,3,0,!1)),Hs.setAttribute("uv",new fo(n,2,3,!1))}this.geometry=Hs,this.material=t,this.center=new yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Zf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;wa(ya.set(-.5,-.5,0),Vs,a,Gs,s,r),wa(Er.set(.5,-.5,0),Vs,a,Gs,s,r),wa(ba.set(.5,.5,0),Vs,a,Gs,s,r),fu.set(0,0),el.set(1,0),hu.set(1,1);let o=t.ray.intersectTriangle(ya,Er,ba,!1,br);if(o===null&&(wa(Er.set(-.5,.5,0),Vs,a,Gs,s,r),el.set(0,1),o=t.ray.intersectTriangle(ya,ba,Er,!1,br),o===null))return;const l=t.ray.origin.distanceTo(br);l<t.near||l>t.far||e.push({distance:l,point:br.clone(),uv:Di.getInterpolation(br,ya,Er,ba,fu,el,hu,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function wa(i,t,e,n,s,r){Ws.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wr.x=r*Ws.x-s*Ws.y,wr.y=s*Ws.x+r*Ws.y):wr.copy(Ws),i.copy(t),i.x+=wr.x,i.y+=wr.y,i.applyMatrix4(Zf)}const Pi=new F,nl=new F,Ea=new F,Ta=new F;class dp{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nl.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Ta.copy(this.origin).sub(nl);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ea),o=Ta.dot(this.direction),l=-Ta.dot(Ea),c=Ta.lengthSq(),u=Math.abs(1-a*a);let f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=r*u,f>=0)if(h>=-p)if(h<=p){const v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nl).addScaledVector(Ea,h),d}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);const n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,S=n.y-a.y,A=n.z-a.z,_=Math.abs(l),E=Math.abs(c),w=Math.abs(u);let x,M,P,R,I,O,D,z,V,j,G,rt;if(_>=E&&_>=w?(P=l,O=f,V=p,rt=g,l>=0?(x=c,M=u,R=h,I=d,D=v,z=m,j=S,G=A):(x=u,M=c,R=d,I=h,D=m,z=v,j=A,G=S)):E>=w?(P=c,O=h,V=v,rt=S,c>=0?(x=u,M=l,R=d,I=f,D=m,z=p,j=A,G=g):(x=l,M=u,R=f,I=d,D=p,z=m,j=g,G=A)):(P=u,O=d,V=m,rt=A,u>=0?(x=l,M=c,R=f,I=h,D=p,z=v,j=g,G=S):(x=c,M=l,R=h,I=f,D=v,z=p,j=S,G=g)),P===0)return null;const K=x/P,st=M/P,bt=1/P,gt=R-K*O,le=I-st*O,tt=D-K*V,Ct=z-st*V,Gt=j-K*rt,Kt=G-st*rt,It=Gt*Ct-Kt*tt,jt=gt*Kt-le*Gt,Dt=tt*le-Ct*gt;if(s){if(It<0||jt<0||Dt<0)return null}else if((It<0||jt<0||Dt<0)&&(It>0||jt>0||Dt>0))return null;const wt=It+jt+Dt;if(wt===0)return null;const qt=bt*(It*O+jt*V+Dt*rt);return(wt>0?qt<0:qt>0)?null:this.at(qt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze extends cr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const du=new Ye,ds=new dp,Aa=new ea,pu=new F,Ra=new F,Ca=new F,Pa=new F,mu=new F,gu=new F,xu=new F,La=new yt,Ia=new yt,Da=new yt,il=new on,Na=new on,vu=new F,Ua=new F;class B extends kn{constructor(t=new Sn,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){Na.setScalar(0);for(let c=0,u=a.length;c<u;c++){const f=l[c];f!==0&&(il.fromBufferAttribute(a[c],e),o?Na.addScaledVector(il,f):Na.addScaledVector(il.sub(n),f))}n.add(Na)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(Aa.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Aa,pu)===null||ds.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(du.copy(r).invert(),ds.copy(t.ray).applyMatrix4(du),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){const m=h[p],g=a[m.materialIndex],S=Math.max(m.start,d.start),A=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=S,E=A;_<E;_+=3){const w=o.getX(_),x=o.getX(_+1),M=o.getX(_+2);s=Fa(this,g,t,n,c,u,f,w,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const S=o.getX(m),A=o.getX(m+1),_=o.getX(m+2);s=Fa(this,a,t,n,c,u,f,S,A,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){const m=h[p],g=a[m.materialIndex],S=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=S,E=A;_<E;_+=3){const w=_,x=_+1,M=_+2;s=Fa(this,g,t,n,c,u,f,w,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const S=m,A=m+1,_=m+2;s=Fa(this,a,t,n,c,u,f,S,A,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function pp(i,t,e,n,s,r,a,o){let l;if(t.side===Pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===zi,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ra),i.getVertexAttribute("position",l,Ca),i.getVertexAttribute("position",c,Pa);const u=pp(i,t,e,n,Ra,Ca,Pa,vu);if(u){const f=new F;Di.getBarycoord(vu,Ra,Ca,Pa,f),s&&(i.getVertexAttribute("uv",o,La),i.getVertexAttribute("uv",l,Ia),i.getVertexAttribute("uv",c,Da),u.uv=new yt().addScaledVector(La,f.x).addScaledVector(Ia,f.y).addScaledVector(Da,f.z)),r&&(i.getVertexAttribute("uv1",o,La),i.getVertexAttribute("uv1",l,Ia),i.getVertexAttribute("uv1",c,Da),u.uv1=new yt().addScaledVector(La,f.x).addScaledVector(Ia,f.y).addScaledVector(Da,f.z)),a&&(i.getVertexAttribute("normal",o,mu),i.getVertexAttribute("normal",l,gu),i.getVertexAttribute("normal",c,xu),u.normal=new F().addScaledVector(mu,f.x).addScaledVector(gu,f.y).addScaledVector(xu,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new F,materialIndex:0};Di.getNormal(Ra,Ca,Pa,h.normal),u.face=h,u.barycoord=f}return u}class $f extends Ln{constructor(t=null,e=1,n=1,s,r,a,o,l,c=cn,u=cn,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _u extends En{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xs=new Ye,Su=new Ye,Oa=[],Mu=new Es,mp=new Ye,Tr=new B,Ar=new ea;class Rr extends B{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _u(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Mu.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Mu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ea),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Ar.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),t.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),Su.multiplyMatrices(n,Xs),Tr.matrixWorld=Su,Tr.raycast(t,Oa);for(let a=0,o=Oa.length;a<o;a++){const l=Oa[a];l.instanceId=r,l.object=this,e.push(l)}Oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _u(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $f(new Float32Array(s*this.count),s,this.count,_o,ni));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const ps=new ea,gp=new yt(.5,.5),Ba=new F;class $r{constructor(t=new $i,e=new $i,n=new $i,s=new $i,r=new $i,a=new $i){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],S=r[12],A=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-a,d-u,g-p,E-S).normalize(),s[1].setComponents(c+a,d+u,g+p,E+S).normalize(),s[2].setComponents(c+o,d+f,g+v,E+A).normalize(),s[3].setComponents(c-o,d-f,g-v,E-A).normalize(),n)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,d-h,g-m,E-_).normalize();else if(s[4].setComponents(c-l,d-h,g-m,E-_).normalize(),e===ui)s[5].setComponents(c+l,d+h,g+m,E+_).normalize();else if(e===Yr)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);const e=gp.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const yu=new Ye;class Tc{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $r),n[s].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $r),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Tc().copy(this)}}class Kf extends Ln{constructor(t=[],e=is,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jf extends Ln{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ir extends Ln{constructor(t,e,n=yi,s,r,a,o=cn,l=cn,c,u=ki,f=1){if(u!==ki&&u!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Qf extends ir{constructor(t,e=yi,n=is,s,r,a=cn,o=cn,l,c=ki){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class jf extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class he extends Sn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(f,2));function p(v,m,g,S,A,_,E,w,x,M,P){const R=_/x,I=E/M,O=_/2,D=E/2,z=w/2,V=x+1,j=M+1;let G=0,rt=0;const K=new F;for(let st=0;st<j;st++){const bt=st*I-D;for(let gt=0;gt<V;gt++){const le=gt*R-O;K[v]=le*S,K[m]=bt*A,K[g]=z,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[g]=w>0?1:-1,u.push(K.x,K.y,K.z),f.push(gt/x),f.push(1-st/M),G+=1}}for(let st=0;st<M;st++)for(let bt=0;bt<x;bt++){const gt=h+bt+V*st,le=h+bt+V*(st+1),tt=h+(bt+1)+V*(st+1),Ct=h+(bt+1)+V*st;l.push(gt,le,Ct),l.push(le,tt,Ct),rt+=6}o.addGroup(d,rt,P),d+=rt,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Mo extends Sn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new F,u=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class fe extends Sn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],d=[];let p=0;const v=[],m=n/2;let g=0;S(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(d,2));function S(){const _=new F,E=new F;let w=0;const x=(e-t)/n;for(let M=0;M<=r;M++){const P=[],R=M/r,I=R*(e-t)+t;for(let O=0;O<=s;O++){const D=O/s,z=D*l+o,V=Math.sin(z),j=Math.cos(z);E.x=I*V,E.y=-R*n+m,E.z=I*j,f.push(E.x,E.y,E.z),_.set(V,x,j).normalize(),h.push(_.x,_.y,_.z),d.push(D,1-R),P.push(p++)}v.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){const R=v[P][M],I=v[P+1][M],O=v[P+1][M+1],D=v[P][M+1];(t>0||P!==0)&&(u.push(R,I,D),w+=3),(e>0||P!==r-1)&&(u.push(I,O,D),w+=3)}c.addGroup(g,w,0),g+=w}function A(_){const E=p,w=new yt,x=new F;let M=0;const P=_===!0?t:e,R=_===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*R,0),h.push(0,R,0),d.push(.5,.5),p++;const I=p;for(let O=0;O<=s;O++){const z=O/s*l+o,V=Math.cos(z),j=Math.sin(z);x.x=P*j,x.y=m*R,x.z=P*V,f.push(x.x,x.y,x.z),h.push(0,R,0),w.x=V*.5+.5,w.y=j*.5*R+.5,d.push(w.x,w.y),p++}for(let O=0;O<s;O++){const D=E+O,z=I+O;_===!0?u.push(z,z+1,D):u.push(z+1,z,D),M+=3}c.addGroup(g,M,_===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ms extends fe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ms(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ac extends Sn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(r.slice(),3)),this.setAttribute("uv",new Ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const A=new F,_=new F,E=new F;for(let w=0;w<e.length;w+=3)d(e[w+0],A),d(e[w+1],_),d(e[w+2],E),l(A,_,E,S)}function l(S,A,_,E){const w=E+1,x=[];for(let M=0;M<=w;M++){x[M]=[];const P=S.clone().lerp(_,M/w),R=A.clone().lerp(_,M/w),I=w-M;for(let O=0;O<=I;O++)O===0&&M===w?x[M][O]=P:x[M][O]=P.clone().lerp(R,O/I)}for(let M=0;M<w;M++)for(let P=0;P<2*(w-M)-1;P++){const R=Math.floor(P/2);P%2===0?(h(x[M][R+1]),h(x[M+1][R]),h(x[M][R])):(h(x[M][R+1]),h(x[M+1][R+1]),h(x[M+1][R]))}}function c(S){const A=new F;for(let _=0;_<r.length;_+=3)A.x=r[_+0],A.y=r[_+1],A.z=r[_+2],A.normalize().multiplyScalar(S),r[_+0]=A.x,r[_+1]=A.y,r[_+2]=A.z}function u(){const S=new F;for(let A=0;A<r.length;A+=3){S.x=r[A+0],S.y=r[A+1],S.z=r[A+2];const _=m(S)/2/Math.PI+.5,E=g(S)/Math.PI+.5;a.push(_,1-E)}p(),f()}function f(){for(let S=0;S<a.length;S+=6){const A=a[S+0],_=a[S+2],E=a[S+4],w=Math.max(A,_,E),x=Math.min(A,_,E);w>.9&&x<.1&&(A<.2&&(a[S+0]+=1),_<.2&&(a[S+2]+=1),E<.2&&(a[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function d(S,A){const _=S*3;A.x=t[_+0],A.y=t[_+1],A.z=t[_+2]}function p(){const S=new F,A=new F,_=new F,E=new F,w=new yt,x=new yt,M=new yt;for(let P=0,R=0;P<r.length;P+=9,R+=6){S.set(r[P+0],r[P+1],r[P+2]),A.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),w.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),E.copy(S).add(A).add(_).divideScalar(3);const I=m(E);v(w,R+0,S,I),v(x,R+2,A,I),v(M,R+4,_,I)}}function v(S,A,_,E){E<0&&S.x===1&&(a[A]=S.x-1),_.x===0&&_.z===0&&(a[A]=E/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ac(t.vertices,t.indices,t.radius,t.detail)}}class wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new yt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,s=[],r=[],a=[],o=new F,l=new Ye;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Rc extends wi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xp extends Rc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Cc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const bu=new F,wu=new F,sl=new Cc,rl=new Cc,al=new Cc;class vp extends wi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),c=wu);const f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=bu),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),sl.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,v,m),rl.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,v,m),al.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),rl.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),al.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(sl.calc(l),rl.calc(l),al.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Eu(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function _p(i,t){const e=1-i;return e*e*t}function Sp(i,t){return 2*(1-i)*i*t}function Mp(i,t){return i*i*t}function Gr(i,t,e,n){return _p(i,t)+Sp(i,e)+Mp(i,n)}function yp(i,t){const e=1-i;return e*e*e*t}function bp(i,t){const e=1-i;return 3*e*e*i*t}function wp(i,t){return 3*(1-i)*i*i*t}function Ep(i,t){return i*i*i*t}function Vr(i,t,e,n,s){return yp(i,t)+bp(i,e)+wp(i,n)+Ep(i,s)}class th extends wi{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tp extends wi{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y),Vr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class eh extends wi{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ap extends wi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nh extends wi{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rp extends wi{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y),Gr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ih extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Eu(o,l.x,c.x,u.x,f.x),Eu(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new yt().fromArray(s))}return this}}var sc=Object.freeze({__proto__:null,ArcCurve:xp,CatmullRomCurve3:vp,CubicBezierCurve:th,CubicBezierCurve3:Tp,EllipseCurve:Rc,LineCurve:eh,LineCurve3:Ap,QuadraticBezierCurve:nh,QuadraticBezierCurve3:Rp,SplineCurve:ih});class Cp extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new sc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Tu extends Cp{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new eh(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new nh(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new th(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ih(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Rc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Pc extends Tu{constructor(t){super(t),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Tu().fromJSON(s))}return this}}function Pp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=sh(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Up(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,f=l;for(let h=e;h<s;h+=e){const d=i[h],p=i[h+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Kr(r,a,e,o,l,c,0),a}function sh(i,t,e,n,s){let r;if(s===qp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Au(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Au(a/n|0,i[a],i[a+1],r);return r&&sr(r,r.next)&&(Qr(r),r=r.next),r}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||ln(e.prev,e,e.next)===0)){if(Qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&kp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Ip(i,n,s,r):Lp(i)){t.push(l.i,i.i,c.i),Qr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Dp(Ms(i),t),Kr(i,t,e,n,s,r,2)):a===2&&Np(i,t,e,n,s,r):Kr(Ms(i),t,e,n,s,r,1);break}}}function Lp(i){const t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Fr(s,o,r,l,a,c,p.x,p.y)&&ln(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ip(i,t,e,n){const s=i.prev,r=i,a=i.next;if(ln(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(u,f,h),v=Math.max(o,l,c),m=Math.max(u,f,h),g=rc(d,p,t,e,n),S=rc(v,m,t,e,n);let A=i.prevZ,_=i.nextZ;for(;A&&A.z>=g&&_&&_.z<=S;){if(A.x>=d&&A.x<=v&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&Fr(o,u,l,f,c,h,A.x,A.y)&&ln(A.prev,A,A.next)>=0||(A=A.prevZ,_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Fr(o,u,l,f,c,h,_.x,_.y)&&ln(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;A&&A.z>=g;){if(A.x>=d&&A.x<=v&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&Fr(o,u,l,f,c,h,A.x,A.y)&&ln(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;_&&_.z<=S;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Fr(o,u,l,f,c,h,_.x,_.y)&&ln(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Dp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!sr(n,s)&&ah(n,e,e.next,s)&&Jr(n,s)&&Jr(s,n)&&(t.push(n.i,e.i,s.i),Qr(e),Qr(e.next),e=i=s),e=e.next}while(e!==i);return Ms(e)}function Np(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vp(a,o)){let l=oh(a,o);a=Ms(a,a.next),l=Ms(l,l.next),Kr(a,t,e,n,s,r,0),Kr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Up(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=sh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Gp(c))}s.sort(Fp);for(let r=0;r<s.length;r++)e=Op(s[r],e);return e}function Fp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Op(i,t){const e=Bp(i,t);if(!e)return t;const n=oh(e,i);return Ms(n,n.next),Ms(e,e.next)}function Bp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(sr(i,e))return e;do{if(sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&rh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);Jr(e,i)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&zp(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function zp(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}function kp(i,t,e,n){let s=i;do s.z===0&&(s.z=rc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hp(s)}function Hp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function rc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Fr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&rh(i,t,e,n,s,r,a,o)}function Vp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wp(i,t)&&(Jr(i,t)&&Jr(t,i)&&Xp(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||sr(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sr(i,t){return i.x===t.x&&i.y===t.y}function ah(i,t,e,n){const s=ka(ln(i,t,e)),r=ka(ln(i,t,n)),a=ka(ln(e,n,i)),o=ka(ln(e,n,t));return!!(s!==r&&a!==o||s===0&&za(i,e,t)||r===0&&za(i,n,t)||a===0&&za(e,i,n)||o===0&&za(e,t,n))}function za(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ka(i){return i>0?1:i<0?-1:0}function Wp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ah(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jr(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}function Xp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function oh(i,t){const e=ac(i.i,i.x,i.y),n=ac(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Au(i,t,e,n){const s=ac(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ac(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Yp{static triangulate(t,e,n=2){return Pp(t,e,n)}}class js{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return js.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ru(t),Cu(n,t);let a=t.length;e.forEach(Ru);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Cu(n,e[l]);const o=Yp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Ru(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Cu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class yo extends Sn{constructor(t=new Pc([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Zp;let A,_=!1,E,w,x,M;if(g){A=g.getSpacedPoints(u),_=!0,h=!1;const nt=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,nt),w=new F,x=new F,M=new F}h||(m=0,d=0,p=0,v=0);const P=o.extractPoints(c);let R=P.shape;const I=P.holes;!js.isClockWise(R)&&(R=R.reverse());for(let nt=0,ct=I.length;nt<ct;nt++){const lt=I[nt];js.isClockWise(lt)&&(I[nt]=lt.reverse())}function D(nt){const lt=10000000000000001e-36;let Ot=nt[0];for(let Et=1;Et<=nt.length;Et++){const ue=Et%nt.length,Zt=nt[ue],xe=Zt.x-Ot.x,Te=Zt.y-Ot.y,be=xe*xe+Te*Te,N=Math.max(Math.abs(Zt.x),Math.abs(Zt.y),Math.abs(Ot.x),Math.abs(Ot.y)),Ze=lt*N*N;if(be<=Ze){nt.splice(ue,1),Et--;continue}Ot=Zt}}D(R),I.forEach(D);const z=I.length,V=R;for(let nt=0;nt<z;nt++){const ct=I[nt];R=R.concat(ct)}function j(nt,ct,lt){return ct||Ne("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ct,lt)}const G=R.length;function rt(nt,ct,lt){let Ot,Et,ue;const Zt=nt.x-ct.x,xe=nt.y-ct.y,Te=lt.x-nt.x,be=lt.y-nt.y,N=Zt*Zt+xe*xe,Ze=Zt*be-xe*Te;if(Math.abs(Ze)>Number.EPSILON){const ve=Math.sqrt(N),Fe=Math.sqrt(Te*Te+be*be),St=ct.x-xe/ve,tn=ct.y+Zt/ve,Qt=lt.x-be/Fe,ae=lt.y+Te/Fe,C=((Qt-St)*be-(ae-tn)*Te)/(Zt*be-xe*Te);Ot=St+Zt*C-nt.x,Et=tn+xe*C-nt.y;const y=Ot*Ot+Et*Et;if(y<=2)return new yt(Ot,Et);ue=Math.sqrt(y/2)}else{let ve=!1;Zt>Number.EPSILON?Te>Number.EPSILON&&(ve=!0):Zt<-Number.EPSILON?Te<-Number.EPSILON&&(ve=!0):Math.sign(xe)===Math.sign(be)&&(ve=!0),ve?(Ot=-xe,Et=Zt,ue=Math.sqrt(N)):(Ot=Zt,Et=xe,ue=Math.sqrt(N/2))}return new yt(Ot/ue,Et/ue)}const K=[];for(let nt=0,ct=V.length,lt=ct-1,Ot=nt+1;nt<ct;nt++,lt++,Ot++)lt===ct&&(lt=0),Ot===ct&&(Ot=0),K[nt]=rt(V[nt],V[lt],V[Ot]);const st=[];let bt,gt=K.concat();for(let nt=0,ct=z;nt<ct;nt++){const lt=I[nt];bt=[];for(let Ot=0,Et=lt.length,ue=Et-1,Zt=Ot+1;Ot<Et;Ot++,ue++,Zt++)ue===Et&&(ue=0),Zt===Et&&(Zt=0),bt[Ot]=rt(lt[Ot],lt[ue],lt[Zt]);st.push(bt),gt=gt.concat(bt)}let le;if(m===0)le=js.triangulateShape(V,I);else{const nt=[],ct=[];for(let lt=0;lt<m;lt++){const Ot=lt/m,Et=d*Math.cos(Ot*Math.PI/2),ue=p*Math.sin(Ot*Math.PI/2)+v;for(let Zt=0,xe=V.length;Zt<xe;Zt++){const Te=j(V[Zt],K[Zt],ue);jt(Te.x,Te.y,-Et),Ot===0&&nt.push(Te)}for(let Zt=0,xe=z;Zt<xe;Zt++){const Te=I[Zt];bt=st[Zt];const be=[];for(let N=0,Ze=Te.length;N<Ze;N++){const ve=j(Te[N],bt[N],ue);jt(ve.x,ve.y,-Et),Ot===0&&be.push(ve)}Ot===0&&ct.push(be)}}le=js.triangulateShape(nt,ct)}const tt=le.length,Ct=p+v;for(let nt=0;nt<G;nt++){const ct=h?j(R[nt],gt[nt],Ct):R[nt];_?(x.copy(E.normals[0]).multiplyScalar(ct.x),w.copy(E.binormals[0]).multiplyScalar(ct.y),M.copy(A[0]).add(x).add(w),jt(M.x,M.y,M.z)):jt(ct.x,ct.y,0)}for(let nt=1;nt<=u;nt++)for(let ct=0;ct<G;ct++){const lt=h?j(R[ct],gt[ct],Ct):R[ct];_?(x.copy(E.normals[nt]).multiplyScalar(lt.x),w.copy(E.binormals[nt]).multiplyScalar(lt.y),M.copy(A[nt]).add(x).add(w),jt(M.x,M.y,M.z)):jt(lt.x,lt.y,f/u*nt)}for(let nt=m-1;nt>=0;nt--){const ct=nt/m,lt=d*Math.cos(ct*Math.PI/2),Ot=p*Math.sin(ct*Math.PI/2)+v;for(let Et=0,ue=V.length;Et<ue;Et++){const Zt=j(V[Et],K[Et],Ot);jt(Zt.x,Zt.y,f+lt)}for(let Et=0,ue=I.length;Et<ue;Et++){const Zt=I[Et];bt=st[Et];for(let xe=0,Te=Zt.length;xe<Te;xe++){const be=j(Zt[xe],bt[xe],Ot);_?jt(be.x,be.y+A[u-1].y,A[u-1].x+lt):jt(be.x,be.y,f+lt)}}}Gt(),Kt();function Gt(){const nt=s.length/3;if(h){let ct=0,lt=G*ct;for(let Ot=0;Ot<tt;Ot++){const Et=le[Ot];Dt(Et[2]+lt,Et[1]+lt,Et[0]+lt)}ct=u+m*2,lt=G*ct;for(let Ot=0;Ot<tt;Ot++){const Et=le[Ot];Dt(Et[0]+lt,Et[1]+lt,Et[2]+lt)}}else{for(let ct=0;ct<tt;ct++){const lt=le[ct];Dt(lt[2],lt[1],lt[0])}for(let ct=0;ct<tt;ct++){const lt=le[ct];Dt(lt[0]+G*u,lt[1]+G*u,lt[2]+G*u)}}n.addGroup(nt,s.length/3-nt,0)}function Kt(){const nt=s.length/3;let ct=0;It(V,ct),ct+=V.length;for(let lt=0,Ot=I.length;lt<Ot;lt++){const Et=I[lt];It(Et,ct),ct+=Et.length}n.addGroup(nt,s.length/3-nt,1)}function It(nt,ct){let lt=nt.length;for(;--lt>=0;){const Ot=lt;let Et=lt-1;Et<0&&(Et=nt.length-1);for(let ue=0,Zt=u+m*2;ue<Zt;ue++){const xe=G*ue,Te=G*(ue+1),be=ct+Ot+xe,N=ct+Et+xe,Ze=ct+Et+Te,ve=ct+Ot+Te;wt(be,N,Ze,ve)}}}function jt(nt,ct,lt){l.push(nt),l.push(ct),l.push(lt)}function Dt(nt,ct,lt){qt(nt),qt(ct),qt(lt);const Ot=s.length/3,Et=S.generateTopUV(n,s,Ot-3,Ot-2,Ot-1);se(Et[0]),se(Et[1]),se(Et[2])}function wt(nt,ct,lt,Ot){qt(nt),qt(ct),qt(Ot),qt(ct),qt(lt),qt(Ot);const Et=s.length/3,ue=S.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);se(ue[0]),se(ue[1]),se(ue[3]),se(ue[1]),se(ue[2]),se(ue[3])}function qt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function se(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $p(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sc[s.type]().fromJSON(s)),new yo(n,t.options)}}const Zp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new yt(r,a),new yt(o,l),new yt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],h=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new yt(a,1-l),new yt(c,1-f),new yt(h,1-p),new yt(v,1-g)]:[new yt(o,1-l),new yt(u,1-f),new yt(d,1-p),new yt(m,1-g)]}};function $p(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Lc extends Ac{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lc(t.radius,t.detail)}}class ke extends Sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){const S=g*h-a;for(let A=0;A<c;A++){const _=A*f-r;p.push(_,-S,0),v.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){const A=S+c*g,_=S+c*(g+1),E=S+1+c*(g+1),w=S+1+c*g;d.push(A,_,w),d.push(_,E,w)}this.setIndex(d),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ic extends Sn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let f=t;const h=(e-t)/s,d=new F,p=new yt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}f+=h}for(let v=0;v<s;v++){const m=v*(n+1);for(let g=0;g<n;g++){const S=g+m,A=S,_=S+n+1,E=S+n+2,w=S+1;o.push(A,_,w),o.push(_,E,w)}}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ic(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class _i extends Sn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new F,h=new F,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const S=[],A=g/n,_=a+A*o,E=t*Math.cos(_),w=Math.sqrt(t*t-E*E);let x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){const P=M/e,R=s+P*r;f.x=-w*Math.cos(R),f.y=E,f.z=w*Math.sin(R),p.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(P+x,1-A),S.push(c++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){const A=u[g][S+1],_=u[g][S],E=u[g+1][S],w=u[g+1][S+1];(g!==0||a>0)&&d.push(A,_,w),(g!==n-1||l<Math.PI)&&d.push(_,E,w)}this.setIndex(d),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ci extends Sn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],h=new F,d=new F,p=new F;for(let v=0;v<=n;v++){const m=a+v/n*o;for(let g=0;g<=s;g++){const S=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(S),d.y=(t+e*Math.cos(m))*Math.sin(S),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),h.x=t*Math.cos(S),h.y=t*Math.sin(S),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,S=(s+1)*(v-1)+m-1,A=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(g,S,_),l.push(S,A,_)}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function rr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Pu(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Nn(i){const t={};for(let e=0;e<i.length;e++){const n=rr(i[e]);for(const s in n)t[s]=n[s]}return t}function Pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}const ch={clone:rr,merge:Nn};var Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bi extends cr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=Kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new on().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class jp extends bi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bt extends cr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ar extends Bt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class t0 extends cr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class e0 extends cr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class uh extends kn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class n0 extends uh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ol=new Ye,Lu=new F,Iu=new F;class i0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Iu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ol,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Yr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ol)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ha=new F,Ga=new lr,gi=new F;class fh extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ha,Ga,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ha,Ga,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Zi=new F,Du=new yt,Nu=new yt;class li extends fh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Nu),e.subVectors(Nu,Du)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Dc extends fh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class s0 extends i0{constructor(){super(new Dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Uu extends uh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new s0}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const qs=-90,Ys=1;class Nc extends kn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new li(qs,Ys,t,e);s.layers=this.layers,this.add(s);const r=new li(qs,Ys,t,e);r.layers=this.layers,this.add(r);const a=new li(qs,Ys,t,e);a.layers=this.layers,this.add(a);const o=new li(qs,Ys,t,e);o.layers=this.layers,this.add(o);const l=new li(qs,Ys,t,e);l.layers=this.layers,this.add(l);const c=new li(qs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class r0 extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Fu(i,t,e,n){const s=a0(n);switch(e){case Uf:return i*t;case _o:return i*t/s.components*s.byteLength;case vc:return i*t/s.components*s.byteLength;case Ss:return i*t*2/s.components*s.byteLength;case _c:return i*t*2/s.components*s.byteLength;case Ff:return i*t*3/s.components*s.byteLength;case Mi:return i*t*4/s.components*s.byteLength;case Sc:return i*t*4/s.components*s.byteLength;case Ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case Tl:case Rl:return Math.max(i,8)*Math.max(t,8)/2;case Pl:case Ll:case Dl:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Il:case so:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Kl:case Jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jl:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ro:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a0(i){switch(i){case $n:case Lf:return{byteLength:1,components:1};case qr:case If:case pi:return{byteLength:2,components:1};case gc:case xc:return{byteLength:2,components:4};case yi:case mc:case ni:return{byteLength:4,components:1};case Df:case Nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dc}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dc);function hh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function o0(i){const t=new WeakMap;function e(l,c){const u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){const f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){const v=h[d],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,v=h.length;p<v;p++){const m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,L0=`#define PI 3.141592653589793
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
} // validated`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j0=`#ifdef USE_ANISOTROPY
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
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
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
#endif`,rm=`uniform sampler2D dfgLUT;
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
}`,am=`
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xm=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mm=`#if defined( USE_MORPHCOLORS )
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
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`#ifdef USE_MORPHTARGETS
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
#endif`,wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pm=`#ifdef USE_NORMALMAP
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
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qm=`float getShadowMask() {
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lg=`uniform sampler2D t2D;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform float backgroundBlurriness;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,pg=`#if DEPTH_PACKING == 3200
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
}`,mg=`#define DISTANCE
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
}`,gg=`#define DISTANCE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,yg=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,wg=`#define LAMBERT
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
}`,Eg=`#define MATCAP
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define STANDARD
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
}`,Ig=`#define STANDARD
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
}`,Dg=`#define TOON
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
}`,Ng=`#define TOON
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
}`,Ug=`uniform float size;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,Bg=`uniform vec3 color;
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
}`,zg=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:u0,alphamap_pars_fragment:f0,alphatest_fragment:h0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:v0,beginnormal_vertex:_0,bsdfs:S0,iridescence_fragment:M0,bumpmap_pars_fragment:y0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:T0,color_fragment:A0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:P0,common:L0,defaultnormal_vertex:I0,displacementmap_pars_vertex:D0,displacementmap_vertex:N0,emissivemap_fragment:U0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:z0,envmap_common_pars_fragment:k0,envmap_pars_fragment:H0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:j0,envmap_vertex:V0,fog_vertex:W0,fog_pars_vertex:X0,fog_fragment:q0,fog_pars_fragment:Y0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:$0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:J0,lights_pars_begin:Q0,lights_toon_fragment:tm,lights_toon_pars_fragment:em,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:am,lights_fragment_maps:om,lights_fragment_end:lm,lightprobes_pars_fragment:cm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:dm,map_fragment:pm,map_pars_fragment:mm,map_particle_fragment:gm,map_particle_pars_fragment:xm,metalnessmap_fragment:vm,metalnessmap_pars_fragment:_m,morphinstance_vertex:Sm,morphcolor_vertex:Mm,morphnormal_vertex:ym,morphtarget_pars_vertex:bm,morphtarget_vertex:wm,normal_fragment_begin:Em,normal_fragment_maps:Tm,normal_pars_fragment:Am,normal_pars_vertex:Rm,normal_vertex:Cm,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Dm,iridescence_pars_fragment:Nm,opaque_fragment:Um,packing:Fm,premultiplied_alpha_fragment:Om,project_vertex:Bm,dithering_fragment:zm,dithering_pars_fragment:km,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Wm,shadowmap_vertex:Xm,shadowmask_pars_fragment:qm,skinbase_vertex:Ym,skinning_pars_vertex:Zm,skinning_vertex:$m,skinnormal_vertex:Km,specularmap_fragment:Jm,specularmap_pars_fragment:Qm,tonemapping_fragment:jm,tonemapping_pars_fragment:tg,transmission_fragment:eg,transmission_pars_fragment:ng,uv_pars_fragment:ig,uv_pars_vertex:sg,uv_vertex:rg,worldpos_vertex:ag,background_vert:og,background_frag:lg,backgroundCube_vert:cg,backgroundCube_frag:ug,cube_vert:fg,cube_frag:hg,depth_vert:dg,depth_frag:pg,distance_vert:mg,distance_frag:gg,equirect_vert:xg,equirect_frag:vg,linedashed_vert:_g,linedashed_frag:Sg,meshbasic_vert:Mg,meshbasic_frag:yg,meshlambert_vert:bg,meshlambert_frag:wg,meshmatcap_vert:Eg,meshmatcap_frag:Tg,meshnormal_vert:Ag,meshnormal_frag:Rg,meshphong_vert:Cg,meshphong_frag:Pg,meshphysical_vert:Lg,meshphysical_frag:Ig,meshtoon_vert:Dg,meshtoon_frag:Ng,points_vert:Ug,points_frag:Fg,shadow_vert:Og,shadow_frag:Bg,sprite_vert:zg,sprite_frag:kg};class Uc extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new he(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:tr});r.uniforms.tEquirect.value=e;const a=new B(s,r),o=e.minFilter;return e.minFilter===_s&&(e.minFilter=Bn),new Nc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class dh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Nc(1,10,null),this._boxMesh=new B(new he(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===is||t.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function po(i,t,e){return new Uc(i,{minFilter:_s,generateMipmaps:t,type:pi,colorSpace:ao,depthBuffer:e})}function ur(i,t,e){return new bi({name:i,uniforms:t,vertexShader:Re.cube_vert,fragmentShader:e,side:Pn,blending:tr,depthTest:!1,depthWrite:!1})}function Ou(i){return ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bu(i){return ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Hg=256,zu=256,Gg=512;class Vg{constructor(t){this._cubeMapGenerator=new dh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(uo(6/r),16),Hg),o=Math.min(2*a,zu),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=po(a,!1,!1),n.texture.minFilter=Bn);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Wg());const h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===is||t.mapping===xs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(uo(s),zu),Gg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=po(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Wg(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ht={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Si={basic:{uniforms:Nn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:Nn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:Nn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:Nn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:Nn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new re(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:Nn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:Nn([Ht.points,Ht.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:Nn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:Nn([Ht.common,Ht.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:Nn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:Nn([Ht.sprite,Ht.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:Nn([Ht.common,Ht.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:Nn([Ht.lights,Ht.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Si.physical={uniforms:Nn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};const Va={r:0,b:0,g:0},Xg=new Ye,ph=new ye;ph.set(-1,0,0,0,1,0,0,0,1);function qg(i,t,e,n,s,r){const a=new re(0);let o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function v(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){const x=w.mapping;(x===is||x===xs||x===$a||x===Ka)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(E):w=t.get(w)}return w}function m(E){const w=E.background;let x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));const M=E.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==M){const P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Vg(i)),x.renderTarget=p.fromTexture(w,M,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(E){let w=!1;const x=v(E);x===null?A(a,o):x&&x.isColor&&(A(x,1),w=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(E,w){const x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new B(new he(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:rr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ph),c.material.toneMapped=Le.getTransfer(x.colorSpace)!==He,(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new B(new ke(2,2),new bi({name:"BackgroundMaterial",uniforms:rr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Le.getTransfer(x.colorSpace)!==He,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,w){E.getRGB(Va,lh(i)),e.buffers.color.setClear(Va.r,Va.g,Va.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:g,addToRenderList:S,dispose:_}}function Yg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(I,O,D,z,V){let j=!1;const G=f(I,z,D,O);r!==G&&(r=G,c(r.object)),j=d(I,z,D,V),j&&p(I,z,D,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,_(I,O,D,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,O,D,z){const V=z.wireframe===!0;let j=n[O.id];j===void 0&&(j={},n[O.id]=j);const G=I.isInstancedMesh===!0?I.id:0;let rt=j[G];rt===void 0&&(rt={},j[G]=rt);let K=rt[D.id];K===void 0&&(K={},rt[D.id]=K);let st=K[V];return st===void 0&&(st=h(l()),K[V]=st),st}function h(I){const O=[],D=[],z=[];for(let V=0;V<e;V++)O[V]=0,D[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:z,object:I,attributes:{},index:null}}function d(I,O,D,z){const V=r.attributes,j=O.attributes;let G=0;const rt=D.getAttributes();for(const K in rt)if(rt[K].location>=0){const bt=V[K];let gt=j[K];if(gt===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(gt=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(gt=I.instanceColor)),bt===void 0||bt.attribute!==gt||gt&&bt.data!==gt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function p(I,O,D,z){const V={},j=O.attributes;let G=0;const rt=D.getAttributes();for(const K in rt)if(rt[K].location>=0){let bt=j[K];bt===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(bt=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(bt=I.instanceColor));const gt={};gt.attribute=bt,bt&&bt.data&&(gt.data=bt.data),V[K]=gt,G++}r.attributes=V,r.attributesNum=G,r.index=z}function v(){const I=r.newAttributes;for(let O=0,D=I.length;O<D;O++)I[O]=0}function m(I){g(I,0)}function g(I,O){const D=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;D[I]=1,z[I]===0&&(i.enableVertexAttribArray(I),z[I]=1),V[I]!==O&&(i.vertexAttribDivisor(I,O),V[I]=O)}function S(){const I=r.newAttributes,O=r.enabledAttributes;for(let D=0,z=O.length;D<z;D++)O[D]!==I[D]&&(i.disableVertexAttribArray(D),O[D]=0)}function A(I,O,D,z,V,j,G){G===!0?i.vertexAttribIPointer(I,O,D,V,j):i.vertexAttribPointer(I,O,D,z,V,j)}function _(I,O,D,z){v();const V=z.attributes,j=D.getAttributes(),G=O.defaultAttributeValues;for(const rt in j){const K=j[rt];if(K.location>=0){let st=V[rt];if(st===void 0&&(rt==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),rt==="instanceColor"&&I.instanceColor&&(st=I.instanceColor)),st!==void 0){const bt=st.normalized,gt=st.itemSize,le=t.get(st);if(le===void 0)continue;const tt=le.buffer,Ct=le.type,Gt=le.bytesPerElement,Kt=Ct===i.INT||Ct===i.UNSIGNED_INT||st.gpuType===mc;if(st.isInterleavedBufferAttribute){const It=st.data,jt=It.isInterleavedBuffer===!0?It.stride:It.itemSize,Dt=st.offset;if(It.isInstancedInterleavedBuffer||It.isInstancedBufferAttribute){for(let wt=0;wt<K.locationSize;wt++)g(K.location+wt,It.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let wt=0;wt<K.locationSize;wt++)m(K.location+wt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let wt=0;wt<K.locationSize;wt++)A(K.location+wt,gt/K.locationSize,Ct,bt,jt*Gt,(Dt+gt/K.locationSize*wt)*Gt,Kt)}else{if(st.isInstancedBufferAttribute){for(let It=0;It<K.locationSize;It++)g(K.location+It,st.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let It=0;It<K.locationSize;It++)m(K.location+It);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let It=0;It<K.locationSize;It++)A(K.location+It,gt/K.locationSize,Ct,bt,gt*Gt,gt/K.locationSize*It*Gt,Kt)}}else if(G!==void 0){const bt=G[rt];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(K.location,bt);break;case 3:i.vertexAttrib3fv(K.location,bt);break;case 4:i.vertexAttrib4fv(K.location,bt);break;default:i.vertexAttrib1fv(K.location,bt)}}}}S()}function E(){P();for(const I in n){const O=n[I];for(const D in O){const z=O[D];for(const V in z){const j=z[V];for(const G in j)u(j[G].object),delete j[G];delete z[V]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;const O=n[I.id];for(const D in O){const z=O[D];for(const V in z){const j=z[V];for(const G in j)u(j[G].object),delete j[G];delete z[V]}}delete n[I.id]}function x(I){for(const O in n){const D=n[O];for(const z in D){const V=D[z];if(V[I.id]===void 0)continue;const j=V[I.id];for(const G in j)u(j[G].object),delete j[G];delete V[I.id]}}}function M(I){for(const O in n){const D=n[O],z=I.isInstancedMesh===!0?I.id:0,V=D[z];if(V!==void 0){for(const j in V){const G=V[j];for(const rt in G)u(G[rt].object),delete G[rt];delete V[j]}delete D[z],Object.keys(D).length===0&&delete n[O]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function Zg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $g(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Mi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const M=x===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==$n&&x!==ni&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(de("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:_,maxSamples:E,samples:w}}function Kg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new $i,o=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{const S=r?0:n,A=S*4;let _=g.clippingState||null;l.value=_,_=u(p,h,A,d);for(let E=0;E!==A;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,p){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=d+v*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,_=d;A!==v;++A,_+=4)a.copy(f[A]).applyMatrix4(S,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}const ku=256,Jg=3,Qg=20,mh=256,gh=16,jg=3,tx=new F,ex=new re;class jr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=tx}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(ex));const m=new Nc(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ku,uo(t))}_fromTexture(t,e){t.mapping===is||t.mapping===xs?this._setSize(t.image.length===0?ku:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=po(t,!1,!1),n=Math.log2(t)-Jg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=po(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nx(),this._integrationMaterial=ix());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gh);for(let a=0;a<=n;a++){const o=jr.lodToRoughness(a,n);if(a>n-jg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(mh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=sx());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function nx(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mh}u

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
	`)}function ix(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gh}},`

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
	`)}function sx(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qg}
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
	`)}function rx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===$a||d===Ka)if(t.has(h)){const p=t.get(h).texture;return o(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const v=new Uc(p.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const d=h.mapping,p=d===$a||d===Ka,v=d===is||d===xs;if(p||v){let m=e.get(h);const g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new jr(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{const S=h.image;return p&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new jr(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===$a?h.mapping=is:d===Ka&&(h.mapping=xs),h}function l(h){let d=0;const p=6;for(let v=0;v<p;v++)h[v]!==void 0&&d++;return d===p}function c(h){const d=h.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){const d=h.target;d.removeEventListener("dispose",u);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ax(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function ox(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){const v=p.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const S=v!==null?v.count:m.count-1,A=m.count>=65535?Yf:qf,_=new A(Math.ceil(S/3)*6,1),E=_.array;if(v!==null){const x=v.array;g=v.version;for(let M=0,P=0;M<S;M+=3){const R=x[M+0],I=x[M+1],O=x[M+2];E[P++]=R,E[P++]=I,E[P++]=I,E[P++]=O,E[P++]=O,E[P++]=R}}else{g=m.version;for(let x=0,M=0;x<S;x+=3){const P=x+0,R=x+1,I=x+2;E[M++]=P,E[M++]=R,E[M++]=R,E[M++]=I,E[M++]=I,E[M++]=P}}_.version=g;const w=r.get(p);w&&t.remove(w),r.set(p,_)}function h(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function lx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function cx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ux(i,t,e){const n=new WeakMap,s=new on;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let R=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var d=R;h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let E=o.attributes.position.count*_,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const x=new Float32Array(E*w*4*f),M=new Gf(x,E,w,f);M.type=ni,M.needsUpdate=!0;const P=_*4;for(let I=0;I<f;I++){const O=g[I],D=S[I],z=A[I],V=E*w*4*I;for(let j=0;j<O.count;j++){const G=j*P;p===!0&&(s.fromBufferAttribute(O,j),x[V+G+0]=s.x,x[V+G+1]=s.y,x[V+G+2]=s.z,x[V+G+3]=0),v===!0&&(s.fromBufferAttribute(D,j),x[V+G+4]=s.x,x[V+G+5]=s.y,x[V+G+6]=s.z,x[V+G+7]=0),m===!0&&(s.fromBufferAttribute(z,j),x[V+G+8]=s.x,x[V+G+9]=s.y,x[V+G+10]=s.z,x[V+G+11]=z.itemSize===4?s.w:1)}}h={count:f,texture:M,size:new yt(E,w)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function fx(i,t,e,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const hx={[wf]:"LINEAR_TONE_MAPPING",[Ef]:"REINHARD_TONE_MAPPING",[Tf]:"CINEON_TONE_MAPPING",[pc]:"ACES_FILMIC_TONE_MAPPING",[Rf]:"AGX_TONE_MAPPING",[Cf]:"NEUTRAL_TONE_MAPPING",[Af]:"CUSTOM_TONE_MAPPING"};function dx(i,t,e,n,s,r){const a=new hi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Sn;u.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ue([0,2,0,0,2,0],2));const f=new jp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new B(u,f),d=new Dc(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,S=null,A=[],_=!1,E=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let M=0;M<A.length;M++){const P=A[M];P.setSize&&P.setSize(w,x)}},this.setEffects=function(w){A=w,_=A.length>0&&A[0].isRenderPass===!0;const x=a.width,M=a.height;A.length>0&&o===null&&(o=new hi(x,M,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new hi(x,M,{type:pi,depthBuffer:!1,stencilBuffer:!1}));const P=s===!0&&A.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new ir(x,M),r===!0&&(c.format=Ii,c.type=nr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<A.length;R++){const I=A[R];I.setSize&&I.setSize(x,M),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===Oi&&A.length===0)return!1;if(S=x,x!==null){const M=x.width,P=x.height;(a.width!==M||a.height!==P)&&this.setSize(M,P)}return _===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Oi,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;const x=performance.now(),M=(x-E)/1e3;E=x;let P=a,R=o;for(let I=0;I<A.length;I++){const O=A[I];O.enabled!==!1&&(O.render(w,R,P,M),O.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,f.defines={},Le.getTransfer(p)===He&&(f.defines.SRGB_TRANSFER="");const I=hx[v];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(S),w.render(h,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}const xh=new Ln,vh=new ir(1,1),_h=new Qf(1),Sh=new Gf,Mh=new Jd,yh=new Kf,Hu=[],Gu=[],Vu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function fr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bo(i,t){let e=Gu[t];e===void 0&&(e=new Int32Array(t),Gu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function px(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function gx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function xx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function vx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(Mn(e,n))return;Xu.set(n),i.uniformMatrix2fv(this.addr,!1,Xu),yn(e,n)}}function _x(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(Mn(e,n))return;Wu.set(n),i.uniformMatrix3fv(this.addr,!1,Wu),yn(e,n)}}function Sx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(Mn(e,n))return;Vu.set(n),i.uniformMatrix4fv(this.addr,!1,Vu),yn(e,n)}}function Mx(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function bx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function wx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function Ex(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function Ax(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function Rx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function wo(i){return i.version===0&&(i.compareFunction=zf,i.needsUpdate=!0),i}function Cx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wo(vh):r=xh,e.setTexture2D(t||r,s)}function Px(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mh,s)}function Lx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wo(_h):r=yh,e.setTextureCube(t||r,s)}function Ix(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sh,s)}function Dx(i){switch(i){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return vx;case 35675:return _x;case 35676:return Sx;case 5124:case 35670:return Mx;case 35667:case 35671:return yx;case 35668:case 35672:return bx;case 35669:case 35673:return wx;case 5125:return Ex;case 36294:return Tx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Ix}}function Nx(i,t){i.uniform1fv(this.addr,t)}function Ux(i,t){const e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function Fx(i,t){const e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ox(i,t){const e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function Bx(i,t){const e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zx(i,t){const e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kx(i,t){const e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hx(i,t){i.uniform1iv(this.addr,t)}function Gx(i,t){i.uniform2iv(this.addr,t)}function Vx(i,t){i.uniform3iv(this.addr,t)}function Wx(i,t){i.uniform4iv(this.addr,t)}function Xx(i,t){i.uniform1uiv(this.addr,t)}function qx(i,t){i.uniform2uiv(this.addr,t)}function Yx(i,t){i.uniform3uiv(this.addr,t)}function Zx(i,t){i.uniform4uiv(this.addr,t)}function $x(i,t,e){const n=this.cache,s=t.length,r=bo(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=wo(vh):a=xh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Kx(i,t,e){const n=this.cache,s=t.length,r=bo(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Mh,r[a])}function Jx(i,t,e){const n=this.cache,s=t.length,r=bo(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=wo(_h):a=yh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Qx(i,t,e){const n=this.cache,s=t.length,r=bo(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sh,r[a])}function jx(i){switch(i){case 5126:return Nx;case 35664:return Ux;case 35665:return Fx;case 35666:return Ox;case 35674:return Bx;case 35675:return zx;case 35676:return kx;case 5124:case 35670:return Hx;case 35667:case 35671:return Gx;case 35668:case 35672:return Vx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return qx;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Qx}}class tv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dx(e.type)}}class ev{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jx(e.type)}}class nv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ll=/(\w+)(\])?(\[|\.)?/g;function qu(i,t){i.seq.push(t),i.map[t.id]=t}function iv(i,t,e){const n=i.name,s=n.length;for(ll.lastIndex=0;;){const r=ll.exec(n),a=ll.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qu(e,c===void 0?new tv(o,i,t):new ev(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new nv(o),qu(e,f)),e=f}}}class eo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);iv(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Yu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const sv=37297;let rv=0;function av(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Zu=new ye;function ov(i){Le._getMatrix(Zu,Le.workingColorSpace,i);const t=`mat3( ${Zu.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case oo:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $u(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+av(i.getShaderSource(t),o)}else return r}function lv(i,t){const e=ov(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const cv={[wf]:"Linear",[Ef]:"Reinhard",[Tf]:"Cineon",[pc]:"ACESFilmic",[Rf]:"AgX",[Cf]:"Neutral",[Af]:"Custom"};function uv(i,t){const e=cv[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wa=new F;function fv(){Le.getLuminanceCoefficients(Wa);const i=Wa.x.toFixed(4),t=Wa.y.toFixed(4),e=Wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function dv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Or(i){return i!==""}function Ku(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ju(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(mv,gv)}function gv(i,t){const e=Re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return oc(e)}const xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(i){return i.replace(xv,vv)}function vv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const _v={[Br]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function Sv(i){return _v[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Mv={[xs]:"ENVMAP_MODE_REFRACTION"};function yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bv={[bf]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[xd]:"ENVMAP_BLENDING_ADD"};function wv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bv[i.combine]||"ENVMAP_BLENDING_NONE"}function Ev(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Sv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=yv(e),f=wv(e),h=hv(e),d=dv(r),p=s.createProgram();let v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Or).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Or).join(`
`),m.length>0&&(m+=`
`)):(v=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),m=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Re.tonemapping_pars_fragment:"",e.toneMapping!==Oi?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,lv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=oc(a),a=Ku(a,e),a=Ju(a,e),o=oc(o),o=Ku(o,e),o=Ju(o,e),a=Qu(a),o=Qu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=g+v+a,A=g+m+o,_=Yu(s,s.VERTEX_SHADER,S),E=Yu(s,s.FRAGMENT_SHADER,A);s.attachShader(p,_),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(E)||"",z=I.trim(),V=O.trim(),j=D.trim();let G=!0,rt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,E);else{const K=$u(s,_,"vertex"),st=$u(s,E,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+K+`
`+st)}else z!==""?de("WebGLProgram: Program Info Log:",z):(V===""||j==="")&&(rt=!1);rt&&(R.diagnostics={runnable:G,programLog:z,vertexShader:{log:V,prefix:v},fragmentShader:{log:j,prefix:m}})}s.deleteShader(_),s.deleteShader(E),x=new eo(s,p),M=pv(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,sv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}let Tv=0;class Av{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Rv(t),e.set(t,n)),n}}class Rv{constructor(t){this.id=Tv++,this.code=t,this.usedTimes=0}}function Cv(i){return i===Ss||i===so||i===ro}function Pv(i,t,e,n,s,r){const a=new Vf,o=new Av,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,P,R,I,O){const D=R.fog,z=I.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||V,j),rt=h[x.type];let K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&de("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));const st=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,bt=st!==void 0?st.length:0;let gt=0;z.morphAttributes.position!==void 0&&(gt=1),z.morphAttributes.normal!==void 0&&(gt=2),z.morphAttributes.color!==void 0&&(gt=3);let le,tt,Ct,Gt;if(rt){const Ut=Si[rt];le=Ut.vertexShader,tt=Ut.fragmentShader}else{le=x.vertexShader,tt=x.fragmentShader;const Ut=o.getVertexShaderStage(x),pe=o.getFragmentShaderStage(x);o.update(x,Ut,pe),Ct=Ut.id,Gt=pe.id}const Kt=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),jt=I.isInstancedMesh===!0,Dt=I.isBatchedMesh===!0,wt=!!x.map,qt=!!x.matcap,se=!!G,nt=se&&G.isPMREMTexture===!0,ct=!!x.aoMap,lt=!!x.lightMap,Ot=!!x.bumpMap&&x.wireframe===!1,Et=!!x.normalMap,ue=!!x.displacementMap,Zt=!!x.emissiveMap,xe=!!x.metalnessMap,Te=!!x.roughnessMap,be=x.anisotropy>0,N=x.clearcoat>0,Ze=x.diffuseRoughness>0,ve=x.dispersion>0,Fe=x.retroreflectivity>0,St=x.iridescence>0,tn=x.sheen>0,Qt=x.transmission>0,ae=be&&!!x.anisotropyMap,C=N&&!!x.clearcoatMap,y=N&&!!x.clearcoatNormalMap,W=N&&!!x.clearcoatRoughnessMap,ut=Ze&&!!x.diffuseRoughnessMap,at=St&&!!x.iridescenceMap,Tt=St&&!!x.iridescenceThicknessMap,Rt=tn&&!!x.sheenColorMap,it=tn&&!!x.sheenRoughnessMap,et=!!x.specularMap,vt=!!x.specularColorMap,Wt=!!x.specularIntensityMap,L=Qt&&!!x.transmissionMap,Q=Qt&&!!x.thicknessMap,dt=!!x.gradientMap,_t=!!x.alphaMap,Pt=x.alphaTest>0,Nt=!!x.alphaHash,oe=!!x.extensions;let pt=Oi;x.toneMapped&&(Kt===null||Kt.isXRRenderTarget===!0)&&(pt=i.toneMapping);const _e=nt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Jt={shaderID:rt,shaderType:x.type,shaderName:x.name,vertexShader:le,fragmentShader:tt,defines:x.defines,customVertexShaderID:Ct,customFragmentShaderID:Gt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Dt,batchingColor:Dt&&I._colorsTexture!==null,instancing:jt,instancingColor:jt&&I.instanceColor!==null,instancingMorph:jt&&I.morphTexture!==null,outputColorSpace:Kt===null?i.outputColorSpace:Kt.isXRRenderTarget===!0?Kt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:wt,matcap:qt,envMap:se,envMapMode:se&&G.mapping,envMapPMREM:nt,envMapMaxLod:nt?_e.length-1:null,envMapSize:nt?_e[0].width:null,aoMap:ct,lightMap:lt,bumpMap:Ot,normalMap:Et,displacementMap:ue,emissiveMap:Zt,normalMapObjectSpace:Et&&x.normalMapType===Sd,normalMapTangentSpace:Et&&x.normalMapType===nc,packedNormalMap:Et&&x.normalMapType===nc&&Cv(x.normalMap.format),metalnessMap:xe,roughnessMap:Te,anisotropy:be,anisotropyMap:ae,clearcoat:N,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:W,diffuseRoughness:Ze,diffuseRoughnessMap:ut,dispersion:ve,retroreflection:Fe,iridescence:St,iridescenceMap:at,iridescenceThicknessMap:Tt,sheen:tn,sheenColorMap:Rt,sheenRoughnessMap:it,specularMap:et,specularColorMap:vt,specularIntensityMap:Wt,transmission:Qt,transmissionMap:L,thicknessMap:Q,gradientMap:dt,opaque:x.transparent===!1&&x.blending===zr&&x.alphaToCoverage===!1,alphaMap:_t,alphaTest:Pt,alphaHash:Nt,combine:x.combine,mapUv:wt&&d(x.map.channel),aoMapUv:ct&&d(x.aoMap.channel),lightMapUv:lt&&d(x.lightMap.channel),bumpMapUv:Ot&&d(x.bumpMap.channel),normalMapUv:Et&&d(x.normalMap.channel),displacementMapUv:ue&&d(x.displacementMap.channel),emissiveMapUv:Zt&&d(x.emissiveMap.channel),metalnessMapUv:xe&&d(x.metalnessMap.channel),roughnessMapUv:Te&&d(x.roughnessMap.channel),anisotropyMapUv:ae&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(x.sheenRoughnessMap.channel),specularMapUv:et&&d(x.specularMap.channel),specularColorMapUv:vt&&d(x.specularColorMap.channel),specularIntensityMapUv:Wt&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:Q&&d(x.thicknessMap.channel),alphaMapUv:_t&&d(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Et||be),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(wt||_t),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&Et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:It,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:gt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:wt&&x.map.isVideoTexture===!0&&Le.getTransfer(x.map.colorSpace)===He,decodeVideoTextureEmissive:Zt&&x.emissiveMap.isVideoTexture===!0&&Le.getTransfer(x.emissiveMap.colorSpace)===He,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===Pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:oe&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&x.extensions.multiDraw===!0||Dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function v(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){const M=h[x.type];let P;if(M){const R=Si[M];P=ch.clone(R.uniforms)}else P=x.uniforms;return P}function A(x,M){let P=u.get(M);return P!==void 0?++P.usedTimes:(P=new Ev(i,M,x,s),c.push(P),u.set(M,P)),P}function _(x){if(--x.usedTimes===0){const M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:S,acquireProgram:A,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:w}}function Lv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function tf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ef(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,v,m,g){let S=i[t];return S===void 0?(S={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},i[t]=S):(S.id=h.id,S.object=h,S.geometry=d,S.material=p,S.materialVariant=a(h),S.groupOrder=v,S.renderOrder=h.renderOrder,S.z=m,S.group=g),t++,S}function l(h,d,p,v,m,g,S){S.reversedDepth===!0&&(m=-m);const A=o(h,d,p,v,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):e.push(A)}function c(h,d,p,v,m,g){const S=o(h,d,p,v,m,g);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function u(h,d){e.length>1&&e.sort(h||Iv),n.length>1&&n.sort(d||tf),s.length>1&&s.sort(d||tf)}function f(){for(let h=t,d=i.length;h<d;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Dv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new ef,i.set(n,[a])):s>=r.length?(a=new ef,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new re};break;case"SpotLight":e={position:new F,direction:new F,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Uv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Fv=0;function Ov(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bv(i){const t=new Nv,e=Uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Ye,a=new Ye;function o(c){let u=0,f=0,h=0,d=0,p=0,v=0,m=0,g=0,S=0,A=0,_=0,E=0,w=0,x=0,M=0,P=0;c.sort(Ov);for(let I=0,O=c.length;I<O;I++){const D=c[I],z=D.color,V=D.intensity,j=D.distance;let G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ss?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=z.r*V,f+=z.g*V,h+=z.b*V;else if(D.isSunLight){const rt=t.get(D);if(rt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,st=e.get(D);st.shadowIntensity=K.intensity,st.shadowBias=K.bias,st.shadowNormalBias=K.normalBias,st.shadowRadius=K.radius,st.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=st,n.sunShadowMap[p]=G;const bt=K.getViewportCount();for(let gt=0;gt<bt;gt++)n.sunShadowMatrix[v+gt]=K.getMatrix(gt),n.sunShadowCascade[v+gt]=K._cascadeData[gt];v+=bt,p++}n.sun[d]=rt,d++}else if(D.isDirectionalLight){const rt=t.get(D);if(rt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,st=e.get(D);st.shadowIntensity=K.intensity,st.shadowBias=K.bias,st.shadowNormalBias=K.normalBias,st.shadowRadius=K.radius,st.shadowMapSize=K.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=D.shadow.matrix,E++}n.directional[m]=rt,m++}else if(D.isSpotLight){const rt=t.get(D);rt.position.setFromMatrixPosition(D.matrixWorld),rt.color.copy(z).multiplyScalar(V),rt.distance=j,rt.coneCos=Math.cos(D.angle),rt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),rt.decay=D.decay,n.spot[S]=rt;const K=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,K.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[S]=K.matrix,D.castShadow){const st=e.get(D);st.shadowIntensity=K.intensity,st.shadowBias=K.bias,st.shadowNormalBias=K.normalBias,st.shadowRadius=K.radius,st.shadowMapSize=K.mapSize,n.spotShadow[S]=st,n.spotShadowMap[S]=G,x++}S++}else if(D.isRectAreaLight){const rt=t.get(D);rt.color.copy(z).multiplyScalar(V),rt.halfWidth.set(D.width*.5,0,0),rt.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=rt,A++}else if(D.isPointLight){const rt=t.get(D);if(rt.color.copy(D.color).multiplyScalar(D.intensity),rt.distance=D.distance,rt.decay=D.decay,D.castShadow){const K=D.shadow,st=e.get(D);st.shadowIntensity=K.intensity,st.shadowBias=K.bias,st.shadowNormalBias=K.normalBias,st.shadowRadius=K.radius,st.shadowMapSize=K.mapSize,st.shadowCameraNear=K.camera.near,st.shadowCameraFar=K.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=rt,g++}else if(D.isHemisphereLight){const rt=t.get(D);rt.skyColor.copy(D.color).multiplyScalar(V),rt.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[_]=rt,_++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==A||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=m,n.spot.length=S,n.rectArea.length=A,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=S,R.rectAreaLength=A,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=M,n.version=Fv++)}function l(c,u){let f=0,h=0,d=0,p=0,v=0,m=0;const g=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const _=c[S];if(_.isSunLight){const E=n.sun[f];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),f++}else if(_.isDirectionalLight){const E=n.directional[h];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(_.isSpotLight){const E=n.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const E=n.rectArea[v];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function nf(i){const t=new Bv(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new nf(i),t.set(s,[o])):r>=a.length?(o=new nf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hv=`uniform sampler2D shadow_pass;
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
}`,Gv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Vv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],sf=new Ye,Cr=new F,cl=new F;function Wv(i,t,e){let n=new $r;const s=new yt,r=new yt,a=new on,o=new t0,l=new e0,c={},u=e.maxTextureSize,f={[zi]:Pn,[Pn]:zi,[_n]:_n},h=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:kv,fragmentShader:Hv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const p=new Sn;p.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new B(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let g=this.type;this.render=function(w,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Jh&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Br);const P=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(tr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const D=g!==this.type;D&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(V=>V.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,V=w.length;z<V;z++){const j=w[z],G=j.shadow;if(G===void 0){de("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const rt=G.getFrameExtents();s.multiply(rt),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,G.mapSize.y=r.y));const K=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ur){if(j.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new hi(s.x,s.y,{format:Ss,type:pi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),G.map.texture.name=j.name+".shadowMap",G.map.depthTexture=new ir(s.x,s.y,ni),G.map.depthTexture.name=j.name+".shadowMapDepth",G.map.depthTexture.format=ki,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn}else j.isPointLight?(G.map=new Uc(s.x),G.map.depthTexture=new Qf(s.x,yi)):(G.map=new hi(s.x,s.y),G.map.depthTexture=new ir(s.x,s.y,yi)),G.map.depthTexture.name=j.name+".shadowMap",G.map.depthTexture.format=ki,this.type===Br?(G.map.depthTexture.compareFunction=K?Bf:Of,G.map.depthTexture.minFilter=Bn,G.map.depthTexture.magFilter=Bn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const st=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();j.isPointLight!==!0&&G.updateMatrices(j,M);const bt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let gt=0;gt<st;gt++){const le=G.getCamera(gt);if(j.isPointLight){const tt=G.camera,Ct=G.matrix,Gt=j.distance||tt.far;Gt!==tt.far&&(tt.far=Gt,tt.updateProjectionMatrix()),Cr.setFromMatrixPosition(j.matrixWorld),tt.position.copy(Cr),cl.copy(tt.position),cl.add(Gv[gt]),tt.up.copy(Vv[gt]),tt.lookAt(cl),tt.updateMatrixWorld(),Ct.makeTranslation(-Cr.x,-Cr.y,-Cr.z),sf.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(sf,tt.coordinateSystem,tt.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,gt),i.clear();else{gt===0&&(i.setRenderTarget(G.map),i.clear());const tt=G.getViewport(gt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),O.viewport(a)}n=G.getFrustum(gt),_(x,M,le,j,bt,this.type)}G.isPointLightShadow!==!0&&this.type===Ur&&S(G,M),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,I)};function S(w,x){const M=t.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new hi(s.x,s.y,{format:Ss,type:pi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,M,h,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,M,d,v,null)}function A(w,x,M,P){let R=null;const I=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const O=R.uuid,D=x.uuid;let z=c[O];z===void 0&&(z={},c[O]=z);let V=z[D];V===void 0&&(V=R.clone(),z[D]=V,x.addEventListener("dispose",E)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,P===Ur?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const O=i.properties.get(R);O.light=M}return R}function _(w,x,M,P,R,I){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Ur)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const z=t.update(w),V=w.material;if(Array.isArray(V)){const j=z.groups;for(let G=0,rt=j.length;G<rt;G++){const K=j[G],st=V[K.materialIndex];if(st&&st.visible){const bt=A(w,st,P,I);w.onBeforeShadow(i,w,x,M,z,bt,K),i.renderBufferDirect(M,null,z,bt,w,K),w.onAfterShadow(i,w,x,M,z,bt,K)}}}else if(V.visible){const j=A(w,V,P,I);w.onBeforeShadow(i,w,x,M,z,j,null),i.renderBufferDirect(M,null,z,j,w,null),w.onAfterShadow(i,w,x,M,z,j,null)}}const D=w.children;for(let z=0,V=D.length;z<V;z++)_(D[z],x,M,P,R,I)}function E(w){w.target.removeEventListener("dispose",E);for(const M in c){const P=c[M],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Xv(i,t){function e(){let L=!1;const Q=new on;let dt=null;const _t=new on(0,0,0,0);return{setMask:function(Pt){dt!==Pt&&!L&&(i.colorMask(Pt,Pt,Pt,Pt),dt=Pt)},setLocked:function(Pt){L=Pt},setClear:function(Pt,Nt,oe,pt,_e){_e===!0&&(Pt*=pt,Nt*=pt,oe*=pt),Q.set(Pt,Nt,oe,pt),_t.equals(Q)===!1&&(i.clearColor(Pt,Nt,oe,pt),_t.copy(Q))},reset:function(){L=!1,dt=null,_t.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,dt=null,_t=null,Pt=null;return{setReversed:function(Nt){if(Q!==Nt){const oe=t.get("EXT_clip_control");Nt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),Q=Nt;const pt=Pt;Pt=null,this.setClear(pt)}},getReversed:function(){return Q},setTest:function(Nt){Nt?It(i.DEPTH_TEST):jt(i.DEPTH_TEST)},setMask:function(Nt){dt!==Nt&&!L&&(i.depthMask(Nt),dt=Nt)},setFunc:function(Nt){if(Q&&(Nt=Pd[Nt]),_t!==Nt){switch(Nt){case vl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case Ml:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Nt}},setLocked:function(Nt){L=Nt},setClear:function(Nt){Pt!==Nt&&(Pt=Nt,Q&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){L=!1,dt=null,_t=null,Pt=null,Q=!1}}}function s(){let L=!1,Q=null,dt=null,_t=null,Pt=null,Nt=null,oe=null,pt=null,_e=null;return{setTest:function(Jt){L||(Jt?It(i.STENCIL_TEST):jt(i.STENCIL_TEST))},setMask:function(Jt){Q!==Jt&&!L&&(i.stencilMask(Jt),Q=Jt)},setFunc:function(Jt,Ut,pe){(dt!==Jt||_t!==Ut||Pt!==pe)&&(i.stencilFunc(Jt,Ut,pe),dt=Jt,_t=Ut,Pt=pe)},setOp:function(Jt,Ut,pe){(Nt!==Jt||oe!==Ut||pt!==pe)&&(i.stencilOp(Jt,Ut,pe),Nt=Jt,oe=Ut,pt=pe)},setLocked:function(Jt){L=Jt},setClear:function(Jt){_e!==Jt&&(i.clearStencil(Jt),_e=Jt)},reset:function(){L=!1,Q=null,dt=null,_t=null,Pt=null,Nt=null,oe=null,pt=null,_e=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let u={},f={},h={},d=new WeakMap,p=[],v=null,m=!1,g=null,S=null,A=null,_=null,E=null,w=null,x=null,M=new re(0,0,0),P=0,R=!1,I=null,O=null,D=null,z=null,V=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,rt=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=rt>=1):K.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=rt>=2);let st=null,bt={};const gt=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),tt=new on().fromArray(gt),Ct=new on().fromArray(le);function Gt(L,Q,dt,_t){const Pt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(L,Nt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<dt;oe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(Q+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Nt}const Kt={};Kt[i.TEXTURE_2D]=Gt(i.TEXTURE_2D,i.TEXTURE_2D,1),Kt[i.TEXTURE_CUBE_MAP]=Gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Kt[i.TEXTURE_2D_ARRAY]=Gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Kt[i.TEXTURE_3D]=Gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),It(i.DEPTH_TEST),a.setFunc(Xr),Et(!1),ue(qc),It(i.CULL_FACE),lt(tr);function It(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function jt(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Dt(L,Q){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Q&&h[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),h[i.DRAW_FRAMEBUFFER]=Q,h[i.READ_FRAMEBUFFER]=Q,!0):h[L]===Q?!1:(i.bindFramebuffer(L,Q),h[L]=Q,!0)}function wt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function qt(L,Q){let dt=p,_t=!1;if(L){dt=d.get(Q),dt===void 0&&(dt=[],d.set(Q,dt));const Pt=L.textures;if(dt.length!==Pt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,oe=Pt.length;Nt<oe;Nt++)dt[Nt]=i.COLOR_ATTACHMENT0+Nt;dt.length=Pt.length,_t=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,_t=!0);_t&&i.drawBuffers(dt)}function se(L){return v!==L?(i.useProgram(L),v=L,!0):!1}const nt={[Qs]:i.FUNC_ADD,[jh]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};nt[ed]=i.MIN,nt[nd]=i.MAX;const ct={[id]:i.ZERO,[sd]:i.ONE,[rd]:i.SRC_COLOR,[Mf]:i.SRC_ALPHA,[fd]:i.SRC_ALPHA_SATURATE,[cd]:i.DST_COLOR,[od]:i.DST_ALPHA,[ad]:i.ONE_MINUS_SRC_COLOR,[yf]:i.ONE_MINUS_SRC_ALPHA,[ud]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(L,Q,dt,_t,Pt,Nt,oe,pt,_e,Jt){if(L===tr){m===!0&&(jt(i.BLEND),m=!1);return}if(m===!1&&(It(i.BLEND),m=!0),L!==Qh){if(L!==g||Jt!==R){if((S!==Qs||E!==Qs)&&(i.blendEquation(i.FUNC_ADD),S=Qs,E=Qs),Jt)switch(L){case zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",L);break}else switch(L){case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",L);break}A=null,_=null,w=null,x=null,M.set(0,0,0),P=0,g=L,R=Jt}return}Pt=Pt||Q,Nt=Nt||dt,oe=oe||_t,(Q!==S||Pt!==E)&&(i.blendEquationSeparate(nt[Q],nt[Pt]),S=Q,E=Pt),(dt!==A||_t!==_||Nt!==w||oe!==x)&&(i.blendFuncSeparate(ct[dt],ct[_t],ct[Nt],ct[oe]),A=dt,_=_t,w=Nt,x=oe),(pt.equals(M)===!1||_e!==P)&&(i.blendColor(pt.r,pt.g,pt.b,_e),M.copy(pt),P=_e),g=L,R=!1}function Ot(L,Q){L.side===_n?jt(i.CULL_FACE):It(i.CULL_FACE);let dt=L.side===Pn;Q&&(dt=!dt),Et(dt),L.blending===zr&&L.transparent===!1?lt(tr):lt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const _t=L.stencilWrite;o.setTest(_t),_t&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),xe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function ue(L){L!==$h?(It(i.CULL_FACE),L!==O&&(L===qc?i.cullFace(i.BACK):L===Kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):jt(i.CULL_FACE),O=L}function Zt(L){L!==D&&(G&&i.lineWidth(L),D=L)}function xe(L,Q,dt){L?(It(i.POLYGON_OFFSET_FILL),(z!==Q||V!==dt)&&(z=Q,V=dt,a.getReversed()&&(Q=-Q,dt=-dt),i.polygonOffset(Q,dt))):jt(i.POLYGON_OFFSET_FILL)}function Te(L){L?It(i.SCISSOR_TEST):jt(i.SCISSOR_TEST)}function be(L){L===void 0&&(L=i.TEXTURE0+j-1),st!==L&&(i.activeTexture(L),st=L)}function N(L,Q,dt){dt===void 0&&(st===null?dt=i.TEXTURE0+j-1:dt=st);let _t=bt[dt];_t===void 0&&(_t={type:void 0,texture:void 0},bt[dt]=_t),(_t.type!==L||_t.texture!==Q)&&(st!==dt&&(i.activeTexture(dt),st=dt),i.bindTexture(L,Q||Kt[L]),_t.type=L,_t.texture=Q)}function Ze(){const L=bt[st];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Fe(){try{i.compressedTexImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function St(){try{i.texSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function tn(){try{i.texSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Qt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function W(){try{i.texImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function ut(){try{i.texImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function at(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function Tt(L,Q){f[L]!==Q&&(i.pixelStorei(L,Q),f[L]=Q)}function Rt(L){tt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),tt.copy(L))}function it(L){Ct.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ct.copy(L))}function et(L,Q){let dt=c.get(Q);dt===void 0&&(dt=new WeakMap,c.set(Q,dt));let _t=dt.get(L);_t===void 0&&(_t=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,_t,_t),dt.set(L,_t))}function vt(L,Q,dt){const Pt=c.get(Q).get(L);l[Pt]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,dt),l[Pt]=dt)}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},st=null,bt={},h={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,S=null,A=null,_=null,E=null,w=null,x=null,M=new re(0,0,0),P=0,R=!1,I=null,O=null,D=null,z=null,V=null,tt.set(0,0,i.canvas.width,i.canvas.height),Ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:It,disable:jt,bindFramebuffer:Dt,getBoundFramebuffer:wt,drawBuffers:qt,useProgram:se,setBlending:lt,setMaterial:Ot,setFlipSided:Et,setCullFace:ue,setLineWidth:Zt,setPolygonOffset:xe,setScissorTest:Te,activeTexture:be,bindTexture:N,unbindTexture:Ze,compressedTexImage2D:ve,compressedTexImage3D:Fe,texImage2D:W,texImage3D:ut,pixelStorei:Tt,getParameter:at,updateUBOMapping:et,uniformBlockBinding:vt,texStorage2D:C,texStorage3D:y,texSubImage2D:St,texSubImage3D:tn,compressedTexSubImage2D:Qt,compressedTexSubImage3D:ae,scissor:Rt,viewport:it,reset:Wt}}function qv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,u=new WeakMap,f=new Set;let h;const d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return m?new OffscreenCanvas(C,y):lo("canvas")}function S(C,y,W){let ut=1;const at=ae(C);if((at.width>W||at.height>W)&&(ut=W/Math.max(at.width,at.height)),ut<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Tt=Math.floor(ut*at.width),Rt=Math.floor(ut*at.height);h===void 0&&(h=g(Tt,Rt));const it=y?g(Tt,Rt):h;return it.width=Tt,it.height=Rt,it.getContext("2d").drawImage(C,0,0,Tt,Rt),de("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Tt+"x"+Rt+")."),it}else return"data"in C&&de("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),C;return C}function A(C){return C.type===ni&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,y,W,ut,at,Tt=!1){if(C!==null){if(i[C]!==void 0)return i[C];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Rt;ut&&(Rt=t.get("EXT_texture_norm16"),Rt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=y;if(y===i.RED&&(W===i.FLOAT&&(it=i.R32F),W===i.HALF_FLOAT&&(it=i.R16F),W===i.UNSIGNED_BYTE&&(it=i.R8),W===i.UNSIGNED_SHORT&&Rt&&(it=Rt.R16_EXT),W===i.SHORT&&Rt&&(it=Rt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.R8UI),W===i.UNSIGNED_SHORT&&(it=i.R16UI),W===i.UNSIGNED_INT&&(it=i.R32UI),W===i.BYTE&&(it=i.R8I),W===i.SHORT&&(it=i.R16I),W===i.INT&&(it=i.R32I)),y===i.RG&&(W===i.FLOAT&&(it=i.RG32F),W===i.HALF_FLOAT&&(it=i.RG16F),W===i.UNSIGNED_BYTE&&(it=i.RG8),W===i.UNSIGNED_SHORT&&Rt&&(it=Rt.RG16_EXT),W===i.SHORT&&Rt&&(it=Rt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.RG8UI),W===i.UNSIGNED_SHORT&&(it=i.RG16UI),W===i.UNSIGNED_INT&&(it=i.RG32UI),W===i.BYTE&&(it=i.RG8I),W===i.SHORT&&(it=i.RG16I),W===i.INT&&(it=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.RGB8UI),W===i.UNSIGNED_SHORT&&(it=i.RGB16UI),W===i.UNSIGNED_INT&&(it=i.RGB32UI),W===i.BYTE&&(it=i.RGB8I),W===i.SHORT&&(it=i.RGB16I),W===i.INT&&(it=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),W===i.UNSIGNED_INT&&(it=i.RGBA32UI),W===i.BYTE&&(it=i.RGBA8I),W===i.SHORT&&(it=i.RGBA16I),W===i.INT&&(it=i.RGBA32I)),y===i.RGB&&(W===i.UNSIGNED_SHORT&&Rt&&(it=Rt.RGB16_EXT),W===i.SHORT&&Rt&&(it=Rt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),y===i.RGBA){const et=Tt?oo:Le.getTransfer(at);W===i.FLOAT&&(it=i.RGBA32F),W===i.HALF_FLOAT&&(it=i.RGBA16F),W===i.UNSIGNED_BYTE&&(it=et===He?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Rt&&(it=Rt.RGBA16_EXT),W===i.SHORT&&Rt&&(it=Rt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(C,y){let W;return C?y===null||y===yi||y===nr?W=i.DEPTH24_STENCIL8:y===ni?W=i.DEPTH32F_STENCIL8:y===qr&&(W=i.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===yi||y===nr?W=i.DEPTH_COMPONENT24:y===ni?W=i.DEPTH_COMPONENT32F:y===qr&&(W=i.DEPTH_COMPONENT16),W}function M(C,y){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==Bn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function P(C){const y=new WeakRef(C);n.get(C).__ref=y,p.add(y),v.register(C,y,y)}function R(C){const y=n.get(C).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function I(C){D(C.target)}function O(C){z(C.target)}function D(C){C.removeEventListener("dispose",I),R(C),j(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function z(C){C.removeEventListener("dispose",O),R(C),rt(C)}function V(){for(const C of p){const y=C.deref();y!==void 0&&(y.isRenderTarget===!0?z(y):D(y))}p.clear(),f.clear()}function j(C){const y=n.get(C);if(y.__webglInit===void 0)return;const W=C.source,ut=d.get(W);if(ut){const at=ut[y.__cacheKey];at.usedTimes--,at.usedTimes===0&&G(C),Object.keys(ut).length===0&&d.delete(W)}n.remove(C)}function G(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const W=C.source,ut=d.get(W);delete ut[y.__cacheKey],a.memory.textures--}function rt(C){const y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();const W=C.depthTexture;if(W&&W.renderTarget===C&&D(W),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(y.__webglFramebuffer[at]))for(let Tt=0;Tt<y.__webglFramebuffer[at].length;Tt++)i.deleteFramebuffer(y.__webglFramebuffer[at][Tt]);else i.deleteFramebuffer(y.__webglFramebuffer[at]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[at])}else{if(Array.isArray(y.__webglFramebuffer))for(let at=0;at<y.__webglFramebuffer.length;at++)i.deleteFramebuffer(y.__webglFramebuffer[at]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let at=0;at<y.__webglColorRenderbuffer.length;at++)y.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[at]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const ut=C.textures;for(let at=0,Tt=ut.length;at<Tt;at++){const Rt=n.get(ut[at]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(ut[at])}n.remove(C)}let K=0;function st(){K=0}function bt(){return K}function gt(C){K=C}function le(){const C=K;return C>=s.maxTextures&&de("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,C}function tt(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Ct(C,y){const W=n.get(C);if(C.isVideoTexture&&tn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){const ut=C.image;if(ut===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(W,C,y);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function Gt(C,y){const W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){lt(W,C,y);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function Kt(C,y){const W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){lt(W,C,y);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function It(C,y){const W=n.get(C);if(C.version>0&&W.__version!==C.version){Ot(W,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}const jt={[vs]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[El]:i.MIRRORED_REPEAT},Dt={[cn]:i.NEAREST,[Do]:i.NEAREST_MIPMAP_NEAREST,[$c]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[vd]:i.LINEAR_MIPMAP_NEAREST,[_s]:i.LINEAR_MIPMAP_LINEAR},wt={[yd]:i.NEVER,[zf]:i.ALWAYS,[bd]:i.LESS,[Of]:i.LEQUAL,[wd]:i.EQUAL,[Bf]:i.GEQUAL,[Ed]:i.GREATER,[Td]:i.NOTEQUAL};function qt(C,y){let W=y.magFilter,ut=y.minFilter;if(y.type===ni&&y.format!==ki&&y.format!==Ii&&t.has("OES_texture_float_linear")===!1&&((W!==cn||ut!==cn&&ut!==Do)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=cn,ut=ut!==cn&&ut!==Bn&&y.mipmaps.length>0?Do:cn),i.texParameteri(C,i.TEXTURE_WRAP_S,jt[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,jt[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,jt[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Dt[W]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Dt[ut]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,wt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===cn||y.minFilter!==$c&&y.minFilter!==_s||y.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function se(C,y){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",I),P(y));const ut=y.source;let at=d.get(ut);at===void 0&&(at={},d.set(ut,at));const Tt=tt(y);if(Tt!==C.__cacheKey){at[Tt]===void 0&&(at[Tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),at[Tt].usedTimes++;const Rt=at[C.__cacheKey];Rt!==void 0&&(at[C.__cacheKey].usedTimes--,Rt.usedTimes===0&&G(y)),C.__cacheKey=Tt,C.__webglTexture=at[Tt].texture}return W}function nt(C,y,W){return Math.floor(Math.floor(C/W)/y)}function ct(C,y,W,ut){const Tt=C.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,W,ut,y.data);else{Tt.sort((Wt,L)=>Wt.start-L.start);let Rt=0;for(let Wt=1;Wt<Tt.length;Wt++){const L=Tt[Rt],Q=Tt[Wt],dt=L.start+L.count,_t=nt(Q.start,y.width,4),Pt=nt(L.start,y.width,4);Q.start<=dt+1&&_t===Pt&&nt(Q.start+Q.count-1,y.width,4)===_t?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++Rt,Tt[Rt]=Q)}Tt.length=Rt+1;const it=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Wt=0,L=Tt.length;Wt<L;Wt++){const Q=Tt[Wt],dt=Math.floor(Q.start/4),_t=Math.ceil(Q.count/4),Pt=dt%y.width,Nt=Math.floor(dt/y.width),oe=_t,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Nt,oe,pt,W,ut,y.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function lt(C,y,W){let ut=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ut=i.TEXTURE_3D);const at=se(C,y),Tt=y.source;e.bindTexture(ut,C.__webglTexture,i.TEXTURE0+W);const Rt=n.get(Tt);if(Tt.version!==Rt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const pt=Le.getPrimaries(Le.workingColorSpace),_e=y.colorSpace===Ki?null:Le.getPrimaries(y.colorSpace),Jt=y.colorSpace===Ki||pt===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let et=S(y.image,!1,s.maxTextureSize);et=Qt(y,et);const vt=r.convert(y.format,y.colorSpace),Wt=r.convert(y.type);let L=w(y.internalFormat,vt,Wt,y.normalized,y.colorSpace,y.isVideoTexture);qt(ut,y);let Q;const dt=y.mipmaps,_t=y.isVideoTexture!==!0,Pt=Rt.__version===void 0||at===!0,Nt=Tt.dataReady,oe=M(y,et);if(y.isDepthTexture)L=x(y.format===Ii,y.type),Pt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,L,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,L,et.width,et.height,0,vt,Wt,null));else if(y.isDataTexture)if(dt.length>0){_t&&Pt&&e.texStorage2D(i.TEXTURE_2D,oe,L,dt[0].width,dt[0].height);for(let pt=0,_e=dt.length;pt<_e;pt++)Q=dt[pt],_t?Nt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Q.width,Q.height,vt,Wt,Q.data):e.texImage2D(i.TEXTURE_2D,pt,L,Q.width,Q.height,0,vt,Wt,Q.data);y.generateMipmaps=!1}else _t?(Pt&&e.texStorage2D(i.TEXTURE_2D,oe,L,et.width,et.height),Nt&&ct(y,et,vt,Wt)):e.texImage2D(i.TEXTURE_2D,0,L,et.width,et.height,0,vt,Wt,et.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){_t&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,L,dt[0].width,dt[0].height,et.depth);for(let pt=0,_e=dt.length;pt<_e;pt++)if(Q=dt[pt],y.format!==Mi)if(vt!==null)if(_t){if(Nt)if(y.layerUpdates.size>0){const Jt=Fu(Q.width,Q.height,y.format,y.type);for(const Ut of y.layerUpdates){const pe=Q.data.subarray(Ut*Jt/Q.data.BYTES_PER_ELEMENT,(Ut+1)*Jt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Ut,Q.width,Q.height,1,vt,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Q.width,Q.height,et.depth,vt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,L,Q.width,Q.height,et.depth,0,Q.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Q.width,Q.height,et.depth,vt,Wt,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,L,Q.width,Q.height,et.depth,0,vt,Wt,Q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{_t&&Pt&&e.texStorage2D(i.TEXTURE_2D,oe,L,dt[0].width,dt[0].height);for(let pt=0,_e=dt.length;pt<_e;pt++)Q=dt[pt],y.format!==Mi?vt!==null?_t?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Q.width,Q.height,vt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,L,Q.width,Q.height,0,Q.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Nt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Q.width,Q.height,vt,Wt,Q.data):e.texImage2D(i.TEXTURE_2D,pt,L,Q.width,Q.height,0,vt,Wt,Q.data)}else if(y.isDataArrayTexture)if(_t){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,L,et.width,et.height,et.depth),Nt)if(y.layerUpdates.size>0){const pt=Fu(et.width,et.height,y.format,y.type);for(const _e of y.layerUpdates){const Jt=et.data.subarray(_e*pt/et.data.BYTES_PER_ELEMENT,(_e+1)*pt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,et.width,et.height,1,vt,Wt,Jt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,vt,Wt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,et.width,et.height,et.depth,0,vt,Wt,et.data);else if(y.isData3DTexture)_t?(Pt&&e.texStorage3D(i.TEXTURE_3D,oe,L,et.width,et.height,et.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,vt,Wt,et.data)):e.texImage3D(i.TEXTURE_3D,0,L,et.width,et.height,et.depth,0,vt,Wt,et.data);else if(y.isFramebufferTexture){if(Pt)if(_t)e.texStorage2D(i.TEXTURE_2D,oe,L,et.width,et.height);else{let pt=et.width,_e=et.height;for(let Jt=0;Jt<oe;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,L,pt,_e,0,vt,Wt,null),pt>>=1,_e>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==pt){pt.appendChild(et),f.add(y),pt.onpaint=pe=>{const $e=pe.changedElements;for(const In of f)$e.includes(In.image)&&(In.needsUpdate=!0)},pt.requestPaint();return}let _e;try{_e=pt.getElementImageDefaultSize(et)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;pt.requestPaint();return}const Jt=Math.ceil(_e.width),Ut=Math.ceil(_e.height);if(Jt===0||Ut===0)return;(Pt||C.__width!==Jt||C.__height!==Ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,Ut,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Jt,C.__height=Ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Jt,height:Ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(_t&&Pt){const pt=ae(dt[0]);e.texStorage2D(i.TEXTURE_2D,oe,L,pt.width,pt.height)}for(let pt=0,_e=dt.length;pt<_e;pt++)Q=dt[pt],_t?Nt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,vt,Wt,Q):e.texImage2D(i.TEXTURE_2D,pt,L,vt,Wt,Q);y.generateMipmaps=!1}else if(_t){if(Pt){const pt=ae(et);e.texStorage2D(i.TEXTURE_2D,oe,L,pt.width,pt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Wt,et)}else e.texImage2D(i.TEXTURE_2D,0,L,vt,Wt,et);A(y)&&y.mipmapsAutoUpdate===!0&&_(ut),Rt.__version=Tt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Ot(C,y,W){if(y.image.length!==6)return;const ut=se(C,y),at=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);const Tt=n.get(at);if(at.version!==Tt.__version||ut===!0){e.activeTexture(i.TEXTURE0+W);const Rt=Le.getPrimaries(Le.workingColorSpace),it=y.colorSpace===Ki?null:Le.getPrimaries(y.colorSpace),et=y.colorSpace===Ki||Rt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const vt=y.isCompressedTexture||y.image[0].isCompressedTexture,Wt=y.image[0]&&y.image[0].isDataTexture,L=[];for(let Ut=0;Ut<6;Ut++)!vt&&!Wt?L[Ut]=S(y.image[Ut],!0,s.maxCubemapSize):L[Ut]=Wt?y.image[Ut].image:y.image[Ut],L[Ut]=Qt(y,L[Ut]);const Q=L[0],dt=r.convert(y.format,y.colorSpace),_t=r.convert(y.type);let Pt=w(y.internalFormat,dt,_t,y.normalized,y.colorSpace);const Nt=y.isVideoTexture!==!0,oe=Tt.__version===void 0||ut===!0,pt=at.dataReady;let _e=M(y,Q);qt(i.TEXTURE_CUBE_MAP,y);let Jt;if(y.isDepthTexture){if(Pt=x(y.format===Ii,y.type),oe)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,Q.width,Q.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Pt,Q.width,Q.height,0,dt,_t,null)}else if(vt){Nt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Pt,Q.width,Q.height);for(let Ut=0;Ut<6;Ut++){Jt=L[Ut].mipmaps;for(let pe=0;pe<Jt.length;pe++){const $e=Jt[pe];y.format!==Mi?dt!==null?Nt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,0,0,$e.width,$e.height,dt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,Pt,$e.width,$e.height,0,$e.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,0,0,$e.width,$e.height,dt,_t,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,Pt,$e.width,$e.height,0,dt,_t,$e.data)}}}else{if(Jt=y.mipmaps,Nt&&oe){Jt.length>0&&_e++;const Ut=ae(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Pt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(Wt){Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,L[Ut].width,L[Ut].height,dt,_t,L[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Pt,L[Ut].width,L[Ut].height,0,dt,_t,L[Ut].data);for(let pe=0;pe<Jt.length;pe++){const In=Jt[pe].image[Ut].image;Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,0,0,In.width,In.height,dt,_t,In.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,Pt,In.width,In.height,0,dt,_t,In.data)}}else{Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,dt,_t,L[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Pt,dt,_t,L[Ut]);for(let pe=0;pe<Jt.length;pe++){const $e=Jt[pe];Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,0,0,dt,_t,$e.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,Pt,dt,_t,$e.image[Ut])}}}A(y)&&y.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Tt.__version=at.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Et(C,y,W,ut,at,Tt){const Rt=r.convert(W.format,W.colorSpace),it=r.convert(W.type),et=w(W.internalFormat,Rt,it,W.normalized,W.colorSpace),vt=n.get(y),Wt=n.get(W);if(Wt.__renderTarget=y,!vt.__hasExternalTextures){const L=Math.max(1,y.width>>Tt),Q=Math.max(1,y.height>>Tt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,Tt,et,L,Q,y.depth,0,Rt,it,null):e.texImage2D(at,Tt,et,L,Q,0,Rt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),St(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,at,Wt.__webglTexture,0,Fe(y)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,at,Wt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(C,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const ut=y.depthTexture,at=ut&&ut.isDepthTexture?ut.type:null,Tt=x(y.stencilBuffer,at),Rt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(y),Tt,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(y),Tt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,C)}else{const ut=y.textures;for(let at=0;at<ut.length;at++){const Tt=ut[at],Rt=r.convert(Tt.format,Tt.colorSpace),it=r.convert(Tt.type),et=w(Tt.internalFormat,Rt,it,Tt.normalized,Tt.colorSpace);St(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(y),et,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(y),et,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,et,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(C,y,W){const ut=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const at=n.get(y.depthTexture);at.__renderTarget=y;const Tt=ut?y.depthTexture.image[0]:y.depthTexture.image;(!at.__webglTexture||Tt.width!==y.width||Tt.height!==y.height)&&(Tt.width=y.width,Tt.height=y.height,y.depthTexture.needsUpdate=!0),ut?It(y.depthTexture,0):Ct(y.depthTexture,0);const Rt=at.__webglTexture,it=Fe(y),et=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,vt=y.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ki)St(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,et,Rt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,vt,et,Rt,0);else if(y.depthTexture.format===Ii)St(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,et,Rt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,vt,et,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(C){const y=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const ut=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ut){const at=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ut.removeEventListener("dispose",at)};ut.addEventListener("dispose",at),y.__depthDisposeCallback=at}y.__boundDepthTexture=ut}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(W)for(let ut=0;ut<6;ut++)Zt(y.__webglFramebuffer[ut],C,ut);else C.texture.mipmaps.length>0?Zt(y.__webglFramebuffer[0],C,0):Zt(y.__webglFramebuffer,C,0);else if(W){y.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ut]),y.__webglDepthbuffer[ut]===void 0)y.__webglDepthbuffer[ut]=i.createRenderbuffer(),ue(y.__webglDepthbuffer[ut],C,!1);else{const at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=y.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Tt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ue(y.__webglDepthbuffer,C,!1);else{const at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(C,y,W){const ut=n.get(C);y!==void 0&&Et(ut.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&xe(C)}function be(C){const y=C.texture,W=n.get(C),ut=n.get(y);C.addEventListener("dispose",O),P(C);const at=C.textures,Tt=C.isWebGLCubeRenderTarget===!0,Rt=at.length>1;if(Rt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=y.version,a.memory.textures++),Tt){W.__webglFramebuffer=[];for(let it=0;it<6;it++)if(y.mipmaps.length>0){W.__webglFramebuffer[it]=[];for(let et=0;et<y.mipmaps.length;et++)W.__webglFramebuffer[it][et]=i.createFramebuffer()}else W.__webglFramebuffer[it]=i.createFramebuffer()}else{if(y.mipmaps.length>0){W.__webglFramebuffer=[];for(let it=0;it<y.mipmaps.length;it++)W.__webglFramebuffer[it]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let it=0,et=at.length;it<et;it++){const vt=n.get(at[it]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&St(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let it=0;it<at.length;it++){const et=at[it];W.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[it]);const vt=r.convert(et.format,et.colorSpace),Wt=r.convert(et.type),L=w(et.internalFormat,vt,Wt,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),Q=Fe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,W.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),qt(i.TEXTURE_CUBE_MAP,y);for(let it=0;it<6;it++)if(y.mipmaps.length>0)for(let et=0;et<y.mipmaps.length;et++)Et(W.__webglFramebuffer[it][et],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,et);else Et(W.__webglFramebuffer[it],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);A(y)?_(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let it=0,et=at.length;it<et;it++){const vt=at[it],Wt=n.get(vt);let L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Wt.__webglTexture),qt(L,vt),Et(W.__webglFramebuffer,C,vt,i.COLOR_ATTACHMENT0+it,L,0),A(vt)&&_(L)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ut.__webglTexture),qt(it,y),y.mipmaps.length>0)for(let et=0;et<y.mipmaps.length;et++)Et(W.__webglFramebuffer[et],C,y,i.COLOR_ATTACHMENT0,it,et);else Et(W.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,it,0);A(y)?_(it):y.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&xe(C)}function N(C){const y=C.textures;for(let W=0,ut=y.length;W<ut;W++){const at=y[W];if(A(at)&&at.mipmapsAutoUpdate===!0){const Tt=E(C),Rt=n.get(at).__webglTexture;e.bindTexture(Tt,Rt),_(Tt),e.unbindTexture()}}}const Ze=[];function ve(C){if(C.samples>0){if(St(C)===!1){const y=C.textures,W=C.width,ut=C.height;let at=i.COLOR_BUFFER_BIT;const Tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(C),it=y.length>1;if(it)for(let vt=0;vt<y.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let vt=0;vt<y.length;vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[vt]);const Wt=n.get(y[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,W,ut,0,0,W,ut,at,i.NEAREST),l===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ze.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let vt=0;vt<y.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[vt]);const Wt=n.get(y[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Fe(C){return Math.min(s.maxSamples,C.samples)}function St(C){const y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function tn(C){const y=a.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function Qt(C,y){const W=C.colorSpace,ut=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==ao&&W!==Ki&&(Le.getTransfer(W)===He?(ut!==Mi||at!==$n)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",W)),y}function ae(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=st,this.getTextureUnits=bt,this.setTextureUnits=gt,this.setTexture2D=Ct,this.setTexture2DArray=Gt,this.setTexture3D=Kt,this.setTextureCube=It,this.rebindTextures=Te,this.setupRenderTarget=be,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=St,this.dispose=V}function Yv(i,t){function e(n,s=Ki){let r;const a=Le.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Df)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lf)return i.BYTE;if(n===If)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===Uf)return i.ALPHA;if(n===Ff)return i.RGB;if(n===Mi)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===_o)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===Ja||n===Qa||n===ja||n===to)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Ll||n===Il||n===Dl||n===Nl||n===so||n===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Ll)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===so)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===Jl||n===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===tc||n===ro||n===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$v=`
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

}`;class Kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new jf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new bi({vertexShader:Zv,fragmentShader:$v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new B(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jv extends ws{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",m=new Kv,g={},S=e.getContextAttributes();let A=null,_=null;const E=[],w=[],x=new yt;let M=null,P=null;const R=new li;R.viewport=new on;const I=new li;I.viewport=new on;const O=[R,I],D=new r0;let z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let Ct=E[tt];return Ct===void 0&&(Ct=new Go,E[tt]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(tt){let Ct=E[tt];return Ct===void 0&&(Ct=new Go,E[tt]=Ct),Ct.getGripSpace()},this.getHand=function(tt){let Ct=E[tt];return Ct===void 0&&(Ct=new Go,E[tt]=Ct),Ct.getHandSpace()};function j(tt){const Ct=w.indexOf(tt.inputSource);if(Ct===-1)return;const Gt=E[Ct];Gt!==void 0&&(Gt.update(tt.inputSource,tt.frame,c||a),Gt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function G(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",rt);for(let tt=0;tt<E.length;tt++){const Ct=w[tt];Ct!==null&&(w[tt]=null,E[tt].disconnect(Ct))}z=null,V=null,m.reset();for(const tt in g)delete g[tt];if(t.setRenderTarget(A),d=null,h=null,f=null,s=null,_=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),P!==null){const tt=P.camera;tt.fov=P.fov,tt.zoom=P.zoom,tt.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",G),s.addEventListener("inputsourceschange",rt),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Gt=null,Kt=null,It=null;S.depth&&(It=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Gt=S.stencil?Ii:ki,Kt=S.stencil?nr:yi);const jt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(jt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new hi(h.textureWidth,h.textureHeight,{format:Mi,type:$n,depthTexture:new ir(h.textureWidth,h.textureHeight,Kt,void 0,void 0,void 0,void 0,void 0,void 0,Gt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Gt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new hi(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(tt){for(let Ct=0;Ct<tt.removed.length;Ct++){const Gt=tt.removed[Ct],Kt=w.indexOf(Gt);Kt>=0&&(w[Kt]=null,E[Kt].disconnect(Gt))}for(let Ct=0;Ct<tt.added.length;Ct++){const Gt=tt.added[Ct];let Kt=w.indexOf(Gt);if(Kt===-1){for(let jt=0;jt<E.length;jt++)if(jt>=w.length){w.push(Gt),Kt=jt;break}else if(w[jt]===null){w[jt]=Gt,Kt=jt;break}if(Kt===-1)break}const It=E[Kt];It&&It.connect(Gt)}}function K(tt,Ct){Ct===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(Ct.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let Ct=tt.near,Gt=tt.far;m.texture!==null&&(m.depthNear>0&&(Ct=m.depthNear),m.depthFar>0&&(Gt=m.depthFar)),D.near=I.near=R.near=Ct,D.far=I.far=R.far=Gt,(z!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,V=D.far),D.layers.mask=tt.layers.mask|6,R.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;const Kt=tt.parent,It=D.cameras;K(D,Kt);for(let jt=0;jt<It.length;jt++)K(It[jt],Kt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&tt.isPerspectiveCamera&&(P={camera:tt,fov:tt.fov,zoom:tt.zoom}),st(tt,D,Kt)};function st(tt,Ct,Gt){Gt===null?tt.matrix.copy(Ct.matrixWorld):(tt.matrix.copy(Gt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(Ct.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(Ct.projectionMatrix),tt.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Zr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(tt){l=tt,h!==null&&(h.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(tt){return g[tt]};let bt=null;function gt(tt,Ct){if(u=Ct.getViewerPose(c||a),p=Ct,u!==null){const Gt=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Kt=!1;Gt.length!==D.cameras.length&&(D.cameras.length=0,Kt=!0);for(let wt=0;wt<Gt.length;wt++){const qt=Gt[wt];let se=null;if(d!==null)se=d.getViewport(qt);else{const ct=f.getViewSubImage(h,qt);se=ct.viewport,wt===0&&(t.setRenderTargetTextures(_,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(_))}let nt=O[wt];nt===void 0&&(nt=new li,nt.layers.enable(wt),nt.viewport=new on,O[wt]=nt),nt.matrix.fromArray(qt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(qt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(se.x,se.y,se.width,se.height),wt===0&&(D.matrix.copy(nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Kt===!0&&D.cameras.push(nt)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const wt=f.getDepthInformation(Gt[0]);wt&&wt.isValid&&wt.texture&&m.init(wt,s.renderState)}if(It&&It.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let wt=0;wt<Gt.length;wt++){const qt=Gt[wt].camera;if(qt){let se=g[qt];se||(se=new jf,g[qt]=se);const nt=f.getCameraImage(qt);se.sourceTexture=nt}}}}for(let Gt=0;Gt<E.length;Gt++){const Kt=w[Gt],It=E[Gt];Kt!==null&&It!==void 0&&It.update(Kt,Ct,c||a)}bt&&bt(tt,Ct),Ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ct}),p=null}const le=new hh;le.setAnimationLoop(gt),this.setAnimationLoop=function(tt){bt=tt},this.dispose=function(){}}}const Qv=new Ye,bh=new ye;bh.set(-1,0,0,0,1,0,0,0,1);function jv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,lh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,A,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const S=t.get(g),A=S.envMap,_=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(_)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const S=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t_(i,t,e,n){let s={},r={};function a(S,A){const _=A.program;n.uniformBlockBinding(S,_,s[S.id])}function o(S,A){let _=s[S.id];_===void 0&&(p(S),_=l(S),s[S.id]=_,S.addEventListener("dispose",m));const E=A.program;n.updateUBOMapping(S,E);const w=t.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){const A=i.createBuffer(),_=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(S){const A=s[S.id],_=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,x=_.length;w<x;w++){const M=_[w];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)u(M[P],w,P,E);else u(M,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,A,_,E){if(h(S,A,_,E)===!0){const w=S.__offset,x=S.value;if(Array.isArray(x)){let M=0;for(let P=0;P<x.length;P++){const R=x[P],I=v(R,!0);f(R,S.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function f(S,A,_){typeof S=="number"||typeof S=="boolean"?A[_]=S:S.isMatrix3?(A[_]=S.elements[0],A[_+1]=S.elements[1],A[_+2]=S.elements[2],A[_+3]=0,A[_+4]=S.elements[3],A[_+5]=S.elements[4],A[_+6]=S.elements[5],A[_+7]=0,A[_+8]=S.elements[6],A[_+9]=S.elements[7],A[_+10]=S.elements[8],A[_+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-_),_):S.toArray(A,_)}function h(S,A,_,E){const w=S.value,x=A+"_"+_;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);const M=E[x];let P=!1;for(let R=0;R<w.length;R++)d(w[R],M,R)===!0&&(P=!0);return P}return d(w,E,x)}function d(S,A,_){if(A[_]===void 0)return typeof S=="number"||typeof S=="boolean"?A[_]=S:ArrayBuffer.isView(S)?A[_]=S.slice():A[_]=S.clone(),!0;{const E=A[_];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return A[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function p(S){const A=S.uniforms;let _=0;const E=16;for(let x=0,M=A.length;x<M;x++){const P=Array.isArray(A[x])?A[x]:[A[x]];for(let R=0,I=P.length;R<I;R++){const O=P[R],D=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(A[x])||Array.isArray(O.value);let V=_;for(let G=0,rt=D.length;G<rt;G++){const K=D[G],st=v(K,z),bt=_%E,gt=bt%st.boundary,le=bt+gt;_+=gt,le!==0&&E-le<st.storage&&(_+=E-le),G===0&&(V=_),_+=st.storage}const j=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new j((_-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}const w=_%E;return w>0&&(_+=E-w),S.__size=_,S.__cache={},this}function v(S,A){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=16,_.storage=48):S.isMatrix4?(_.boundary=16,_.storage=64):S.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(_.boundary=16,_.storage=S.byteLength):de("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(S){const A=S.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}const e_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xi=null;function n_(){return xi===null&&(xi=new $f(e_,16,16,Ss,pi),xi.name="DFG_LUT",xi.minFilter=Bn,xi.magFilter=Bn,xi.wrapS=Ui,xi.wrapT=Ui,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}class i_{constructor(t={}){const{canvas:e=Rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=$n}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=d,m=new Set([Sc,_c,vc]),g=new Set([$n,yi,qr,nr,gc,xc]),S=new Uint32Array(4),A=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,w=null;const x=[],M=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,O=null,D=null,z=null,V=null;this._outputColorSpace=Un;let j=0,G=0,rt=null,K=-1,st=null;const bt=new on,gt=new on;let le=null;const tt=new re(0);let Ct=0,Gt=e.width,Kt=e.height,It=1,jt=null,Dt=null;const wt=new on(0,0,Gt,Kt),qt=new on(0,0,Gt,Kt);let se=!1;const nt=new $r,ct=new Tc;let lt=!1,Ot=!1;const Et=new Ye,ue=new F,Zt=new on,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Te=!1;function be(){return rt===null?It:1}let N=n;function Ze(b,U){return e.getContext(b,U)}let ve,Fe,St,tn,Qt,ae,C,y,W,ut,at,Tt,Rt,it,et,vt,Wt,L,Q,dt,_t,Pt,Nt;try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dc}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),N===null){const U="webgl2";if(N=Ze(U,b),N===null)throw Ze(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(b){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),Ne("WebGLRenderer: "+b.message),b}function oe(){ve=new ax(N),ve.init(),_t=new Yv(N,ve),Fe=new $g(N,ve,t,_t),St=new Xv(N,ve),Fe.reversedDepthBuffer&&h&&St.buffers.depth.setReversed(!0),D=N.createFramebuffer(),z=N.createFramebuffer(),V=N.createFramebuffer(),tn=new cx(N),Qt=new Lv,ae=new qv(N,ve,St,Qt,Fe,_t,tn),C=new rx(R),y=new o0(N),Pt=new Yg(N,y),W=new ox(N,y,tn,Pt),ut=new fx(N,W,y,Pt,tn),L=new ux(N,Fe,ae),et=new Kg(Qt),at=new Pv(R,C,ve,Fe,Pt,et),Tt=new jv(R,Qt),Rt=new Dv,it=new zv(ve),Wt=new qg(R,C,St,ut,p,l),vt=new Wv(R,ut,Fe),Nt=new t_(N,tn,Fe,St),Q=new Zg(N,ve,tn),dt=new lx(N,ve,tn),tn.programs=at.programs,R.capabilities=Fe,R.extensions=ve,R.properties=Qt,R.renderLists=Rt,R.shadowMap=vt,R.state=St,R.info=tn}v!==$n&&(P=new dx(v,e.width,e.height,o,s,r));const pt=new Jv(R,N);this.xr=pt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const b=ve.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ve.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(b){b===void 0||b===It||(It=b,this.setSize(Gt,Kt,!1))},this.getSize=function(b){return b.set(Gt,Kt)},this.setSize=function(b,U,$=!0){if(pt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}Gt=b,Kt=U,e.width=Math.floor(b*It),e.height=Math.floor(U*It),$===!0&&(e.style.width=b+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(Gt*It,Kt*It).floor()},this.setDrawingBufferSize=function(b,U,$){Gt=b,Kt=U,It=$,e.width=Math.floor(b*$),e.height=Math.floor(U*$),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(v===$n){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(bt)},this.getViewport=function(b){return b.copy(wt)},this.setViewport=function(b,U,$,X){b.isVector4?wt.set(b.x,b.y,b.z,b.w):wt.set(b,U,$,X),St.viewport(bt.copy(wt).multiplyScalar(be()).round())},this.getScissor=function(b){return b.copy(qt)},this.setScissor=function(b,U,$,X){b.isVector4?qt.set(b.x,b.y,b.z,b.w):qt.set(b,U,$,X),St.scissor(gt.copy(qt).multiplyScalar(be()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(b){St.setScissorTest(se=b)},this.setOpaqueSort=function(b){jt=b},this.setTransparentSort=function(b){Dt=b},this.getClearColor=function(b){return b.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,$=!0){let X=0;if(b){let Y=!1;if(rt!==null){const At=rt.texture.format;Y=m.has(At)}if(Y){const At=rt.texture.type,Xt=g.has(At),mt=Wt.getClearColor(),kt=Wt.getClearAlpha(),ee=mt.r,ce=mt.g,we=mt.b;Xt?(S[0]=ee,S[1]=ce,S[2]=we,S[3]=kt,N.clearBufferuiv(N.COLOR,0,S)):(A[0]=ee,A[1]=ce,A[2]=we,A[3]=kt,N.clearBufferiv(N.COLOR,0,A))}else X|=N.COLOR_BUFFER_BIT}U&&(X|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),P!==null&&P.dispose(),Wt.dispose(),Rt.dispose(),it.dispose(),ae.dispose(),Qt.dispose(),C.dispose(),ut.dispose(),W.dispose(),Pt.dispose(),Nt.dispose(),at.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",oa),pt.removeEventListener("sessionend",As),Hn.stop()};function _e(b){b.preventDefault(),co("WebGLRenderer: Context Lost."),I=!0}function Jt(){co("WebGLRenderer: Context Restored."),I=!1;const b=tn.autoReset,U=vt.enabled,$=vt.autoUpdate,X=vt.needsUpdate,Y=vt.type;oe(),tn.autoReset=b,vt.enabled=U,vt.autoUpdate=$,vt.needsUpdate=X,vt.type=Y}function Ut(b){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function pe(b){const U=b.target;U.removeEventListener("dispose",pe),$e(U)}function $e(b){In(b),Qt.remove(b)}function In(b){const U=Qt.get(b).programs;U!==void 0&&(U.forEach(function($){at.releaseProgram($)}),(b.isShaderMaterial||b.isNodeMaterial)&&at.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,$,X,Y,At){U===null&&(U=xe);const Xt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,mt=ua(b,U,$,X,Y);St.setMaterial(X,Xt);let kt=$.index,ee=1;if(X.wireframe===!0){if(kt=W.getWireframeAttribute($),kt===void 0)return;ee=2}const ce=$.drawRange,we=$.attributes.position;let $t=ce.start*ee,me=(ce.start+ce.count)*ee;At!==null&&($t=Math.max($t,At.start*ee),me=Math.min(me,(At.start+At.count)*ee)),kt!==null?($t=Math.max($t,0),me=Math.min(me,kt.count)):we!=null&&($t=Math.max($t,0),me=Math.min(me,we.count));const en=me-$t;if(en<0||en===1/0)return;Pt.setup(Y,X,mt,$,kt);let Xe,Oe=Q;if(kt!==null&&(Xe=y.get(kt),Oe=dt,Oe.setIndex(Xe)),Y.isMesh)X.wireframe===!0?(St.setLineWidth(X.wireframeLinewidth*be()),Oe.setMode(N.LINES)):Oe.setMode(N.TRIANGLES);else if(Y.isLine){let fn=X.linewidth;fn===void 0&&(fn=1),St.setLineWidth(fn*be()),Y.isLineSegments?Oe.setMode(N.LINES):Y.isLineLoop?Oe.setMode(N.LINE_LOOP):Oe.setMode(N.LINE_STRIP)}else Y.isPoints?Oe.setMode(N.POINTS):Y.isSprite&&Oe.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Oe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const fn=Y._multiDrawStarts,Yt=Y._multiDrawCounts,wn=Y._multiDrawCount,T=kt?y.get(kt).bytesPerElement:1,Z=Qt.get(X).currentProgram.getUniforms();for(let J=0;J<wn;J++)Z.setValue(N,"_gl_DrawID",J),Oe.render(fn[J]/T,Yt[J])}else if(Y.isInstancedMesh)Oe.renderInstances($t,en,Y.count);else if($.isInstancedBufferGeometry){const fn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Yt=Math.min($.instanceCount,fn);Oe.renderInstances($t,en,Yt)}else Oe.render($t,en)};function ra(b,U,$,X){O!==null&&b.isNodeMaterial&&O.setObject(X,b),lt===!0&&et.setState(b,$,!1),b.transparent===!0&&b.side===_n&&b.forceSinglePass===!1?(b.side=Pn,b.needsUpdate=!0,Tn(b,U,X),b.side=zi,b.needsUpdate=!0,Tn(b,U,X),b.side=_n):Tn(b,U,X)}this.compile=function(b,U,$=null){$===null&&($=b),O!==null&&O.renderStart(b,U,$),w=it.get($),w.init(U),M.push(w),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),b!==$&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Ot=this.localClippingEnabled,lt=et.init(this.clippingPlanes,Ot),lt===!0&&et.setGlobalState(this.clippingPlanes,U),O!==null&&vt.render(w.state.shadowsArray,$,U);const X=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const At=Y.material;if(At)if(Array.isArray(At))for(let Xt=0;Xt<At.length;Xt++){const mt=At[Xt];ra(mt,$,U,Y),X.add(mt)}else ra(At,$,U,Y),X.add(At)}),w=M.pop(),O!==null&&O.renderEnd(),X},this.compileAsync=function(b,U,$=null){const X=this.compile(b,U,$);return new Promise(Y=>{function At(){if(X.forEach(function(Xt){const kt=Qt.get(Xt).currentProgram;(kt===void 0||kt.isReady())&&X.delete(Xt)}),X.size===0){Y(b);return}setTimeout(At,10)}ve.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let hr=null;function aa(b){hr&&hr(b)}function oa(){Hn.stop()}function As(){Hn.start()}const Hn=new hh;Hn.setAnimationLoop(aa),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(b){hr=b,pt.setAnimationLoop(b),b===null?Hn.stop():Hn.start()},pt.addEventListener("sessionstart",oa),pt.addEventListener("sessionend",As),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(b,U);const $=pt.enabled===!0&&pt.isPresenting===!0,X=P!==null&&(rt===null||$)&&P.begin(R,rt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(U),U=pt.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,U,rt),w=it.get(b,M.length),w.init(U),w.state.textureUnits=ae.getTextureUnits(),M.push(w),Et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ct.setFromArrayCamera(U):nt.setFromProjectionMatrix(Et,ui,U.reversedDepth),Ot=this.localClippingEnabled,lt=et.init(this.clippingPlanes,Ot),E=Rt.get(b,x.length),E.init(),x.push(E),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){const Xt=R.xr.getDepthSensingMesh();Xt!==null&&Ei(Xt,U,-1/0,R.sortObjects)}Ei(b,U,0,R.sortObjects),E.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(jt,Dt),Te=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Te&&Wt.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),lt===!0&&et.beginShadows();const Y=w.state.shadowsArray;if(vt.render(Y,b,U),lt===!0&&et.endShadows(),(X&&P.hasRenderPass())===!1){const Xt=E.opaque,mt=E.transmissive;if(w.setupLights(),U.isArrayCamera){const kt=U.cameras;if(mt.length>0)for(let ee=0,ce=kt.length;ee<ce;ee++){const we=kt[ee];pr(Xt,mt,b,we)}Te&&Wt.render(b);for(let ee=0,ce=kt.length;ee<ce;ee++){const we=kt[ee];dr(E,b,we,we.viewport)}}else mt.length>0&&pr(Xt,mt,b,U),Te&&Wt.render(b),dr(E,b,U)}rt!==null&&G===0&&(ae.updateMultisampleRenderTarget(rt),ae.updateRenderTargetMipmap(rt)),X&&P.end(R),b.isScene===!0&&b.onAfterRender(R,b,U),Pt.resetDefaultState(),K=-1,st=null,M.pop(),M.length>0?(w=M[M.length-1],ae.setTextureUnits(w.state.textureUnits),lt===!0&&et.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,O!==null&&O.renderEnd()};function Ei(b,U,$,X){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const Xt=U.isArrayCamera?ct:nt;if(!b.frustumCulled||b.intersectsFrustum(Xt)){X&&Zt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Et);const mt=ut.update(b),kt=b.material;kt.visible&&E.push(b,mt,kt,$,Zt.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){const Xt=U.isArrayCamera?ct:nt;if(!b.frustumCulled||b.intersectsFrustum(Xt)){const mt=ut.update(b),kt=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Zt.copy(b.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Zt.copy(mt.boundingSphere.center)),Zt.applyMatrix4(b.matrixWorld).applyMatrix4(Et)),Array.isArray(kt)){const ee=mt.groups;for(let ce=0,we=ee.length;ce<we;ce++){const $t=ee[ce],me=kt[$t.materialIndex];me&&me.visible&&E.push(b,mt,me,$,Zt.z,$t,U)}}else kt.visible&&E.push(b,mt,kt,$,Zt.z,null,U)}}}const At=b.children;for(let Xt=0,mt=At.length;Xt<mt;Xt++)Ei(At[Xt],U,$,X)}function dr(b,U,$,X){const{opaque:Y,transmissive:At,transparent:Xt}=b;w.setupLightsView($),lt===!0&&et.setGlobalState(R.clippingPlanes,$),X&&St.viewport(bt.copy(X)),Y.length>0&&ls(Y,U,$),At.length>0&&ls(At,U,$),Xt.length>0&&ls(Xt,U,$),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function pr(b,U,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){const $t=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new hi(1,1,{generateMipmaps:!0,type:$t?pi:$n,minFilter:_s,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}const At=w.state.transmissionRenderTarget[X.id],Xt=X.viewport||bt;At.setSize(Xt.z*R.transmissionResolutionScale,Xt.w*R.transmissionResolutionScale);const mt=R.getRenderTarget(),kt=R.getActiveCubeFace(),ee=R.getActiveMipmapLevel();R.setRenderTarget(At),R.getClearColor(tt),Ct=R.getClearAlpha(),Ct<1&&R.setClearColor(16777215,.5),R.clear(),Te&&Wt.render($);const ce=R.toneMapping;R.toneMapping=Oi;const we=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),lt===!0&&et.setGlobalState(R.clippingPlanes,X),ls(b,$,X),ae.updateMultisampleRenderTarget(At),ae.updateRenderTargetMipmap(At),ve.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let me=0,en=U.length;me<en;me++){const Xe=U[me],{object:Oe,geometry:fn,material:Yt,group:wn}=Xe;if(Yt.side===_n&&Oe.layers.test(X.layers)){const T=Yt.side;Yt.side=Pn,Yt.needsUpdate=!0,Jn(Oe,$,X,fn,Yt,wn),Yt.side=T,Yt.needsUpdate=!0,$t=!0}}$t===!0&&(ae.updateMultisampleRenderTarget(At),ae.updateRenderTargetMipmap(At))}R.setRenderTarget(mt,kt,ee),R.setClearColor(tt,Ct),we!==void 0&&(X.viewport=we),R.toneMapping=ce}function ls(b,U,$){const X=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,At=b.length;Y<At;Y++){const Xt=b[Y],{object:mt,geometry:kt,group:ee}=Xt;let ce=Xt.material;ce.allowOverride===!0&&X!==null&&(ce=X),mt.layers.test($.layers)&&Jn(mt,U,$,kt,ce,ee)}}function Jn(b,U,$,X,Y,At){O!==null&&Y.isNodeMaterial&&O.setObject(b,Y),b.onBeforeRender(R,U,$,X,Y,At),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(R,U,$,X,b,At),Y.transparent===!0&&Y.side===_n&&Y.forceSinglePass===!1?(Y.side=Pn,Y.needsUpdate=!0,R.renderBufferDirect($,U,X,Y,b,At),Y.side=zi,Y.needsUpdate=!0,R.renderBufferDirect($,U,X,Y,b,At),Y.side=_n):R.renderBufferDirect($,U,X,Y,b,At),b.onAfterRender(R,U,$,X,Y,At)}function la(b){let U=0;for(const $ of b)$.texture!==null&&U++;return U}function Tn(b,U,$){U.isScene!==!0&&(U=xe);const X=Qt.get(b),Y=w.state.lights,At=w.state.shadowsArray,Xt=Y.state.version,mt=at.getParameters(b,Y.state,At,U,$,w.state.lightProbeGridArray),kt=at.getProgramCacheKey(mt);let ee=X.programs;X.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;const ce=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;X.envMap=C.get(b.envMap||X.environment,ce),X.envMapRotation=X.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,ee===void 0&&(b.addEventListener("dispose",pe),ee=new Map,X.programs=ee,X.programVariants=new Map);let we=ee.get(kt);if(we!==void 0){if(X.currentProgram===we&&X.lightsStateVersion===Xt)return gr(b,mt),we}else mt.uniforms=at.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,$,mt),b.onBeforeCompile(mt,R),we=at.acquireProgram(mt,kt),ee.set(kt,we),X.uniforms=mt.uniforms;const $t=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&($t.clippingPlanes=et.uniform),gr(b,mt),X.needsLights=ha(b),X.lightsStateVersion=Xt,X.needsLights&&($t.ambientLightColor.value=Y.state.ambient,$t.sunLights.value=Y.state.sun,$t.sunLightShadows.value=Y.state.sunShadow,$t.directionalLights.value=Y.state.directional,$t.directionalLightShadows.value=Y.state.directionalShadow,$t.spotLights.value=Y.state.spot,$t.spotLightShadows.value=Y.state.spotShadow,$t.rectAreaLights.value=Y.state.rectArea,$t.ltc_1.value=Y.state.rectAreaLTC1,$t.ltc_2.value=Y.state.rectAreaLTC2,$t.pointLights.value=Y.state.point,$t.pointLightShadows.value=Y.state.pointShadow,$t.hemisphereLights.value=Y.state.hemi,$t.sunShadowMatrix.value=Y.state.sunShadowMatrix,$t.sunShadowCascade.value=Y.state.sunShadowCascade,$t.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,$t.spotLightMatrix.value=Y.state.spotLightMatrix,$t.spotLightMap.value=Y.state.spotLightMap,$t.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=la(w.state.lightProbeGridArray),X.currentProgram=we,X.uniformsList=null,we}function mr(b,U,$,X,Y){const At=Qt.get(b),Xt=At.currentProgram.id+","+X+","+Y;let mt=At.programVariants.get(Xt);return mt===void 0?(mt=Tn(b,U,$),At.programVariants.set(Xt,mt)):(At.currentProgram=mt,At.uniformsList=null,At.outputColorSpace=X,At.toneMapping=Y),mt}function ca(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=eo.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function gr(b,U){const $=Qt.get(b);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function ua(b,U,$,X,Y){U.isScene!==!0&&(U=xe),ae.resetTextureUnits();const At=U.fog,Xt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,mt=rt===null?R.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Le.workingColorSpace,kt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,ee=C.get(X.envMap||Xt,kt),ce=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,we=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),$t=!!$.morphAttributes.position,me=!!$.morphAttributes.normal,en=!!$.morphAttributes.color;let Xe=Oi;X.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Xe=R.toneMapping);const Oe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,fn=Oe!==void 0?Oe.length:0,Yt=Qt.get(X),wn=w.state.lights;if(lt===!0&&(Ot===!0||b!==st)){const Mt=b===st&&X.id===K;et.setState(X,b,Mt)}let T=!1,Z=!1;X.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==wn.state.version||Y.isBatchedMesh&&Yt.batching===!1||!Y.isBatchedMesh&&Yt.batching===!0||Y.isBatchedMesh&&Yt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Yt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Yt.instancing===!1||!Y.isInstancedMesh&&Yt.instancing===!0||Y.isSkinnedMesh&&Yt.skinning===!1||!Y.isSkinnedMesh&&Yt.skinning===!0||Y.isInstancedMesh&&Yt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Yt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Yt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Yt.instancingMorph===!1&&Y.morphTexture!==null||Yt.envMap!==ee||X.fog===!0&&Yt.fog!==At||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==et.numPlanes||Yt.numIntersection!==et.numIntersection)||Yt.vertexAlphas!==ce||Yt.vertexTangents!==we||Yt.morphTargets!==$t||Yt.morphNormals!==me||Yt.morphColors!==en||Yt.morphTargetsCount!==fn||Yt.numLightProbeGrids!==la(w.state.lightProbeGridArray)?T=!0:(Yt.outputColorSpace!==mt||Yt.toneMapping!==Xe)&&(Z=!0):(T=!0,Yt.__version=X.version);let J=Yt.currentProgram;(T===!0||Z===!0)&&(J=Z===!0?mr(X,U,Y,mt,Xe):Tn(X,U,Y),O&&X.isNodeMaterial&&O.onUpdateProgram(X,J,Yt));let H=!1,k=!1,ft=!1;const ot=J.getUniforms(),xt=Yt.uniforms;if(St.useProgram(J.program)&&(H=!0,k=!0,ft=!0),X.id!==K&&(K=X.id,k=!0),H||st!==b){St.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ot.setValue(N,"projectionMatrix",b.projectionMatrix),ot.setValue(N,"viewMatrix",b.matrixWorldInverse);const ht=ot.map.cameraPosition;ht!==void 0&&ht.setValue(N,ue.setFromMatrixPosition(b.matrixWorld)),Fe.logarithmicDepthBuffer&&ot.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ot.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),st!==b&&(st=b,k=!0,ft=!0)}if(Yt.needsLights&&(wn.state.sunShadowMap.length>0&&ot.setValue(N,"sunShadowMap",wn.state.sunShadowMap,ae),wn.state.directionalShadowMap.length>0&&ot.setValue(N,"directionalShadowMap",wn.state.directionalShadowMap,ae),wn.state.spotShadowMap.length>0&&ot.setValue(N,"spotShadowMap",wn.state.spotShadowMap,ae),wn.state.pointShadowMap.length>0&&ot.setValue(N,"pointShadowMap",wn.state.pointShadowMap,ae)),Y.isSkinnedMesh){ot.setOptional(N,Y,"bindMatrix"),ot.setOptional(N,Y,"bindMatrixInverse");const Mt=Y.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),ot.setValue(N,"boneTexture",Mt.boneTexture,ae))}Y.isBatchedMesh&&(ot.setOptional(N,Y,"batchingTexture"),ot.setValue(N,"batchingTexture",Y._matricesTexture,ae),ot.setOptional(N,Y,"batchingIdTexture"),ot.setValue(N,"batchingIdTexture",Y._indirectTexture,ae),ot.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ot.setValue(N,"batchingColorTexture",Y._colorsTexture,ae));const Ft=$.morphAttributes;if((Ft.position!==void 0||Ft.normal!==void 0||Ft.color!==void 0)&&L.update(Y,$,J),(k||Yt.receiveShadow!==Y.receiveShadow)&&(Yt.receiveShadow=Y.receiveShadow,ot.setValue(N,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(xt.envMapIntensity.value=U.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=n_()),k){if(ot.setValue(N,"toneMappingExposure",R.toneMappingExposure),Yt.needsLights&&fa(xt,ft),At&&X.fog===!0&&Tt.refreshFogUniforms(xt,At),Tt.refreshMaterialUniforms(xt,X,It,Kt,w.state.transmissionRenderTarget[b.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){const Mt=_;let ht=0;for(const te of w.state.lightProbeGridArray)te.texture!==null&&(Mt.textures[ht]=te.texture,Mt.min[ht]=te.boundingBox.min,Mt.max[ht]=te.boundingBox.max,Mt.resolution[ht]=te.resolution,Mt.intensity[ht]=te.intensity,ht++);for(const te in Mt)Mt[te].length=ht;xt.probesSH.value=Mt.textures,xt.probesMin.value=Mt.min,xt.probesMax.value=Mt.max,xt.probesResolution.value=Mt.resolution,xt.probesIntensity.value=Mt.intensity}eo.upload(N,ca(Yt),xt,ae)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(eo.upload(N,ca(Yt),xt,ae),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ot.setValue(N,"center",Y.center),ot.setValue(N,"modelViewMatrix",Y.modelViewMatrix),ot.setValue(N,"normalMatrix",Y.normalMatrix),ot.setValue(N,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const Mt=X.uniformsGroups;for(let ht=0,te=Mt.length;ht<te;ht++){const Lt=Mt[ht];Nt.update(Lt,J),Nt.bind(Lt,J)}}return J}function fa(b,U){b.ambientLightColor.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function ha(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(b,U,$){const X=Qt.get(b);X.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Qt.get(b.texture).__webglTexture=U,Qt.get(b.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){const $=Qt.get(b);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,$=0){rt=b,j=U,G=$;let X=null,Y=!1,At=!1;if(b){const mt=Qt.get(b);if(mt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(N.FRAMEBUFFER,mt.__webglFramebuffer),bt.copy(b.viewport),gt.copy(b.scissor),le=b.scissorTest,St.viewport(bt),St.scissor(gt),St.setScissorTest(le),K=-1;return}else if(mt.__webglFramebuffer===void 0)ae.setupRenderTarget(b);else if(mt.__hasExternalTextures)ae.rebindTextures(b,Qt.get(b.texture).__webglTexture,Qt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ce=b.depthTexture;if(mt.__boundDepthTexture!==ce){if(ce!==null&&Qt.has(ce)&&(b.width!==ce.image.width||b.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(b)}}const kt=b.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(At=!0);const ee=Qt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ee[U])?X=ee[U][$]:X=ee[U],Y=!0):b.samples>0&&ae.useMultisampledRTT(b)===!1?X=Qt.get(b).__webglMultisampledFramebuffer:Array.isArray(ee)?X=ee[$]:X=ee,bt.copy(b.viewport),gt.copy(b.scissor),le=b.scissorTest}else bt.copy(wt).multiplyScalar(It).round(),gt.copy(qt).multiplyScalar(It).round(),le=se;if($!==0&&(X=D),St.bindFramebuffer(N.FRAMEBUFFER,X)&&St.drawBuffers(b,X),St.viewport(bt),St.scissor(gt),St.setScissorTest(le),Y){const mt=Qt.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,$)}else if(At){const mt=U;for(let kt=0;kt<b.textures.length;kt++){const ee=Qt.get(b.textures[kt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+kt,ee.__webglTexture,$,mt)}}else if(b!==null&&$!==0){const mt=Qt.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mt.__webglTexture,$)}K=-1};function Rs(b){const U=Qt.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=Fe.textureFormatReadable(b.format),U.__typeReadable=Fe.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,$,X,Y,At,Xt,mt=0){if(!(b&&b.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xt!==void 0&&(kt=kt[Xt]),Array.isArray(kt)&&(kt=kt[0]),kt){const ee=St.getBoundFramebuffer(N.READ_FRAMEBUFFER);St.bindFramebuffer(N.READ_FRAMEBUFFER,kt);try{const ce=b.textures[mt],we=ce.format,$t=ce.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+mt);const me=Rs(ce);if(me.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-X&&$>=0&&$<=b.height-Y&&N.readPixels(U,$,X,Y,_t.convert(we),_t.convert($t),At)}finally{St.bindFramebuffer(N.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(b,U,$,X,Y,At,Xt,mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xt!==void 0&&(kt=kt[Xt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(U>=0&&U<=b.width-X&&$>=0&&$<=b.height-Y){const ee=St.getBoundFramebuffer(N.READ_FRAMEBUFFER);St.bindFramebuffer(N.READ_FRAMEBUFFER,kt);const ce=b.textures[mt],we=ce.format,$t=ce.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+mt);const me=Rs(ce);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const en=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,en),N.bufferData(N.PIXEL_PACK_BUFFER,At.byteLength,N.STREAM_READ),N.readPixels(U,$,X,Y,_t.convert(we),_t.convert($t),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(N.READ_FRAMEBUFFER,ee);const Xe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Cd(N,Xe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,en),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,At),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(en),N.deleteSync(Xe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,$=0){const X=Math.pow(2,-$),Y=Math.floor(b.image.width*X),At=Math.floor(b.image.height*X),Xt=U!==null?U.x:0,mt=U!==null?U.y:0;ae.setTexture2D(b,0),St.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,Xt,mt,Y,At),St.unbindTexture()},this.copyTextureToTexture=function(b,U,$=null,X=null,Y=0,At=0){let Xt,mt,kt,ee,ce,we,$t,me,en;const Xe=b.isCompressedTexture?b.mipmaps[At]:b.image;if($!==null)Xt=$.max.x-$.min.x,mt=$.max.y-$.min.y,kt=$.isBox3?$.max.z-$.min.z:1,ee=$.min.x,ce=$.min.y,we=$.isBox3?$.min.z:0;else{const ot=Math.pow(2,-Y);Xt=Math.floor(b.width*ot),mt=Math.floor(b.height*ot),b.isDataArrayTexture?kt=Xe.depth:b.isData3DTexture?kt=Math.floor(Xe.depth*ot):kt=1,ee=0,ce=0,we=0}X!==null?($t=X.x,me=X.y,en=X.z):($t=0,me=0,en=0);const Oe=_t.convert(U.format),fn=_t.convert(U.type);let Yt;U.isData3DTexture?(ae.setTexture3D(U,0),Yt=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ae.setTexture2DArray(U,0),Yt=N.TEXTURE_2D_ARRAY):(ae.setTexture2D(U,0),Yt=N.TEXTURE_2D),St.activeTexture(N.TEXTURE0),St.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),St.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),St.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);const wn=St.getParameter(N.UNPACK_ROW_LENGTH),T=St.getParameter(N.UNPACK_IMAGE_HEIGHT),Z=St.getParameter(N.UNPACK_SKIP_PIXELS),J=St.getParameter(N.UNPACK_SKIP_ROWS),H=St.getParameter(N.UNPACK_SKIP_IMAGES);St.pixelStorei(N.UNPACK_ROW_LENGTH,Xe.width),St.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Xe.height),St.pixelStorei(N.UNPACK_SKIP_PIXELS,ee),St.pixelStorei(N.UNPACK_SKIP_ROWS,ce),St.pixelStorei(N.UNPACK_SKIP_IMAGES,we);const k=b.isDataArrayTexture||b.isData3DTexture,ft=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){const ot=Qt.get(b),xt=Qt.get(U),Ft=Qt.get(ot.__renderTarget),Mt=Qt.get(xt.__renderTarget);St.bindFramebuffer(N.READ_FRAMEBUFFER,Ft.__webglFramebuffer),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let ht=0;ht<kt;ht++)k&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qt.get(b).__webglTexture,Y,we+ht),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qt.get(U).__webglTexture,At,en+ht)),N.blitFramebuffer(ee,ce,ee+Xt,ce+mt,$t,me,$t+Xt,me+mt,N.DEPTH_BUFFER_BIT,N.NEAREST);St.bindFramebuffer(N.READ_FRAMEBUFFER,null),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||Qt.has(b)){const ot=Qt.get(b),xt=Qt.get(U);St.bindFramebuffer(N.READ_FRAMEBUFFER,z),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Ft=0;Ft<kt;Ft++)k?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ot.__webglTexture,Y,we+Ft):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ot.__webglTexture,Y),ft?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.__webglTexture,At,en+Ft):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xt.__webglTexture,At),Y!==0?N.blitFramebuffer(ee,ce,ee+Xt,ce+mt,$t,me,$t+Xt,me+mt,N.COLOR_BUFFER_BIT,N.NEAREST):ft?N.copyTexSubImage3D(Yt,At,$t,me,en+Ft,ee,ce,Xt,mt):N.copyTexSubImage2D(Yt,At,$t,me,ee,ce,Xt,mt);St.bindFramebuffer(N.READ_FRAMEBUFFER,null),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ft?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Yt,At,$t,me,en,Xt,mt,kt,Oe,fn,Xe.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Yt,At,$t,me,en,Xe.width,Xe.height,kt,Oe,Xe.data):N.texSubImage3D(Yt,At,$t,me,en,Xt,mt,kt,Oe,fn,Xe):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,At,$t,me,Xt,mt,Oe,fn,Xe.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,At,$t,me,Xe.width,Xe.height,Oe,Xe.data):N.texSubImage2D(N.TEXTURE_2D,At,$t,me,Xt,mt,Oe,fn,Xe);St.pixelStorei(N.UNPACK_ROW_LENGTH,wn),St.pixelStorei(N.UNPACK_IMAGE_HEIGHT,T),St.pixelStorei(N.UNPACK_SKIP_PIXELS,Z),St.pixelStorei(N.UNPACK_SKIP_ROWS,J),St.pixelStorei(N.UNPACK_SKIP_IMAGES,H),At===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(Yt),St.unbindTexture()},this.initRenderTarget=function(b){Qt.get(b).__webglFramebuffer===void 0&&ae.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ae.setTextureCube(b,0):b.isData3DTexture?ae.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ae.setTexture2DArray(b,0):ae.setTexture2D(b,0),St.unbindTexture()},this.resetState=function(){j=0,G=0,rt=null,St.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}}const Ve=[-440,-330,-220,-110,0,110,220,330,440,550],an=[-495,-385,-275,-165,-55,55,165,275,385,495],rn=9,Zn=55,lc=-448,rf=-772,es=-440,af=-530,Yn=-558,Li={maxX:590,minZ:-540,maxZ:540},bn={x:-366,z:52.75,heading:-Math.PI/2},s_=[{id:"santa-monica",name:"Santa Monica",test:(i,t)=>i<-330&&t<185},{id:"venice",name:"Venice Beach",test:(i,t)=>i<-330&&t>=185},{id:"hollywood",name:"Hollywood",test:(i,t)=>i<110&&t<-330},{id:"beverly-hills",name:"Beverly Hills",test:(i,t)=>i<110&&t>=-330&&t<55},{id:"downtown",name:"Downtown LA",test:(i,t)=>i>=110&&t<110},{id:"koreatown",name:"Koreatown",test:(i,t)=>i>=110&&t>=110&&t<280},{id:"arts",name:"Arts District",test:(i,t)=>i>=110&&t>=280},{id:"culver",name:"Culver City",test:(i,t)=>i<110&&t>=55&&t<280},{id:"inglewood",name:"Inglewood",test:(i,t)=>i<110&&t>=280}];function Fc(i,t){for(const e of s_)if(e.test(i,t))return e;return{id:"la",name:"Los Angeles"}}const ns=[{id:"pier",name:"Santa Monica Pier",tag:"Pacific Park",blurb:"Sunset rides above the Pacific.",x:-612,z:52.75,icon:"wheel"},{id:"venice",name:"Venice Beach",tag:"Boardwalk",blurb:"Palm trees, murals and ocean air.",x:-440,z:318,icon:"waves"},{id:"rodeo",name:"Rodeo Drive",tag:"Beverly Hills",blurb:"Golden hour on the famous golden mile.",x:0,z:-165,icon:"diamond"},{id:"hollywood-sign",name:"Hollywood Sign",tag:"Mount Lee",blurb:"The letters that made Los Angeles famous.",x:-220,z:-495,icon:"star"},{id:"walk-of-fame",name:"Walk of Fame",tag:"Hollywood Blvd",blurb:"Stars under your tires on Hollywood Boulevard.",x:-110,z:-385,icon:"star"},{id:"capitol",name:"Capitol Records",tag:"The House That Jazz Built",blurb:"A needle-topped icon of the Hollywood skyline.",x:55,z:-275,icon:"note"},{id:"griffith",name:"Griffith Observatory",tag:"Griffith Park",blurb:"The best view of the city and the stars.",x:55,z:-495,icon:"star"},{id:"downtown",name:"Downtown Skyline",tag:"DTLA",blurb:"Glass towers catching the last light.",x:330,z:-275,icon:"tower"},{id:"lalive",name:"LA Live",tag:"Crypto.com Arena",blurb:"Where the city comes out to play.",x:495,z:-55,icon:"trophy"},{id:"koreatown",name:"Koreatown",tag:"Wilshire Blvd",blurb:"Neon signs and late-night energy.",x:220,z:165,icon:"moon"},{id:"arts",name:"Arts District",tag:"Murals & Warehouses",blurb:"Color on every brick wall.",x:220,z:385,icon:"palette"},{id:"sofi",name:"SoFi Stadium",tag:"Inglewood",blurb:"The futuristic home of LA football.",x:55,z:385,icon:"trophy"}],rs=[{id:"sunset",name:"Sunset Orange",hex:"#ff5a1f"},{id:"rosso",name:"Rosso Corsa",hex:"#c8101b"},{id:"electric",name:"Electric Blue",hex:"#1478ff"},{id:"pearl",name:"Pearl White",hex:"#e9e7e2"},{id:"midnight",name:"Midnight Black",hex:"#121418"},{id:"lime",name:"Acid Lime",hex:"#b6e320"}],or={high:{pixelRatio:1.75,shadow:2048,palms:!0,antialias:!0},performance:{pixelRatio:1,shadow:1024,palms:!0,antialias:!1}},cc=512,wh=32,of=new on;function r_(i,t){let e=i.value;Object.defineProperty(i,"value",{get:()=>e,set:n=>{ii(t),e=n}})}class ta extends B{constructor(){const t=ta.SkyShader,e=new bi({name:t.name,uniforms:ch.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Pn,depthWrite:!1});super(new he(1,1,1),e),r_(e.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new hi(cc,cc,{type:pi,format:_o,depthBuffer:!1,generateMipmaps:!0,minFilter:_s,magFilter:Bn,wrapS:vs,wrapT:vs});const n=new Sn;n.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),n.setAttribute("uv",new Ue([0,2,0,0,2,0],2)),this._noiseMesh=new B(n,new bi({name:ul.name,vertexShader:ul.vertexShader,fragmentShader:ul.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;const s=new Dc(-1,1,1,-1,0,1),r=this._noiseTarget,a=this._noiseMesh;let o=!0;e.uniforms.noiseMap.value=r.texture,e.onBeforeRender=function(c,u,f){o===!0&&(o=!1,l(c,f)),c.getCurrentViewport(of),e.uniforms.pixelAngle.value=2/(f.projectionMatrix.elements[5]*of.w),e.uniforms.cameraDirection.value.setFromMatrixColumn(f.matrixWorld,2).negate()};function l(c,u){const f=c.getRenderTarget(),h=c.getActiveCubeFace(),d=c.getActiveMipmapLevel(),p=c.xr.enabled,v=c.shadowMap.autoUpdate;c.xr.enabled=!1,c.shadowMap.autoUpdate=!1,c.setRenderTarget(r),c.render(a,s),c.xr.enabled=p,c.shadowMap.autoUpdate=v,c.setRenderTarget(f,h,d);const m=u.viewport;m!==void 0&&c.state.viewport(m)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}}const ul={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${wh}.0;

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

		}`};ta.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new re(.451084,.681483,1)},mieAlbedo:{value:new re(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new re(.3125,1,.04375)},sunPosition:{value:new F},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new F(0,0,-1)}},vertexShader:`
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

		const float NOISE_SIZE = ${cc}.0;
		const float NOISE_CELLS = ${wh}.0;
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

		}`};const Pr=new F;function jn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Pr.copy(t),Pr[n]=0,Pr.normalize();const c=.5*a/(a+o),u=1-Pr.angleTo(i)/l;return Math.sign(Pr[e])===1?u*c:o/(a+o)+c+c*(1-u)}class Me extends he{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new F,c=new F,u=new F(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,v=new F,m=.5/a;for(let g=0,S=0;g<f.length;g+=3,S+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=u.x*Math.sign(l.x)+c.x*r,f[g+1]=u.y*Math.sign(l.y)+c.y*r,f[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),d[S+0]=jn(v,c,"z","y",r,n),d[S+1]=1-jn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[S+0]=1-jn(v,c,"z","y",r,n),d[S+1]=1-jn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[S+0]=1-jn(v,c,"x","z",r,t),d[S+1]=jn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[S+0]=1-jn(v,c,"x","z",r,t),d[S+1]=1-jn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[S+0]=1-jn(v,c,"x","y",r,t),d[S+1]=1-jn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[S+0]=jn(v,c,"x","y",r,t),d[S+1]=1-jn(v,c,"y","x",r,e);break}}static fromJSON(t){return new Me(t.width,t.height,t.depth,t.segments,t.radius)}}function xn(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Qe(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function je(i,{repeat:t=!0,srgb:e=!0,aniso:n=8}={}){const s=new Jf(i);return e&&(s.colorSpace=Un),t&&(s.wrapS=vs,s.wrapT=vs),s.anisotropy=n,s.needsUpdate=!0,s}function Gn(i,t,e,n,s,r,a=1,o=3){for(let l=0;l<s;l++){i.fillStyle=r[n()*r.length|0];const c=a+n()*(o-a);i.beginPath(),i.arc(n()*t,n()*e,c,0,Math.PI*2),i.fill()}}function gs(i,t,e,n,s,r="rgba(0,0,0,0.08)"){for(let a=0;a<s;a++){const o=n()*t,l=n()*e,c=i.createLinearGradient(o,l,o+(n()-.5)*30,l+80+n()*160);c.addColorStop(0,r),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(o,l,4+n()*16,80+n()*180)}}function fl(i,t,e,n=1){return`hsla(${i}, ${t}%, ${e}%, ${n})`}function a_(){const i=Qe(256,256),t=i.getContext("2d"),e=xn(11);t.fillStyle="#303237",t.fillRect(0,0,256,256),Gn(t,256,256,e,2600,["rgba(255,255,255,0.035)","rgba(0,0,0,0.08)","rgba(190,180,165,0.05)"],.5,1.8),t.strokeStyle="rgba(15,15,18,0.35)",t.lineWidth=1.5;for(let n=0;n<3;n++){t.beginPath();let s=e()*256,r=e()*256;t.moveTo(s,r);for(let a=0;a<5;a++)s+=(e()-.5)*80,r+=(e()-.5)*80,t.lineTo(s,r);t.stroke()}return je(i)}function o_(){const e=Qe(512,512),n=e.getContext("2d"),s=xn(21);n.fillStyle="#2d2f34",n.fillRect(0,0,512,512),Gn(n,512,512,s,4200,["rgba(255,255,255,0.04)","rgba(0,0,0,0.09)","rgba(200,185,160,0.045)"],.5,2.2),[128,384,64,192,320,448].forEach((a,o)=>{n.fillStyle=`rgba(12,13,16,${o<2?.16:.11})`,n.fillRect(a-22,0,20,512),n.fillRect(a+2,0,20,512)});for(let a=0;a<4;a++)n.fillStyle=`rgba(${20+s()*20},${22+s()*20},${26+s()*20},0.35)`,n.fillRect(s()*512,s()*512,30+s()*70,16+s()*40);n.fillStyle="rgba(235,232,220,0.82)",n.fillRect(18,0,5,512),n.fillRect(489,0,5,512),[128,384].forEach(a=>{n.fillStyle="rgba(240,236,222,0.86)";for(let o=18;o<512;o+=170)n.fillRect(a-3,o,6,82)}),n.fillStyle="#e0b23a",n.fillRect(512/2-10,0,7,512),n.fillRect(512/2+3,0,7,512);for(let a=0;a<220;a++)n.fillStyle="rgba(45,47,52,0.45)",n.fillRect(s()*512,s()*512,1+s()*5,1+s()*3);return je(e,{aniso:16})}function l_(){const t=Qe(512,512),e=t.getContext("2d"),n=xn(31);e.fillStyle="#2c2e33",e.fillRect(0,0,512,512),Gn(e,512,512,n,3200,["rgba(255,255,255,0.04)","rgba(0,0,0,0.09)","rgba(200,185,160,0.04)"],.5,2);const s=58;e.fillStyle="rgba(238,234,222,0.85)";for(let r=0;r<9;r++){const a=36+r*52;e.fillRect(a,18,28,s),e.fillRect(a,494-s,28,s)}for(let r=0;r<9;r++){const a=36+r*52;e.fillRect(18,a,s,28),e.fillRect(494-s,a,s,28)}e.fillStyle="rgba(238,234,222,0.8)",e.fillRect(512/2,420,228,9),e.fillRect(30,84,228,9),e.fillRect(84,30,9,228),e.fillRect(419,512/2,9,228);for(let r=0;r<250;r++)e.fillStyle="rgba(44,46,51,0.36)",e.fillRect(n()*512,n()*512,2+n()*6,1+n()*4);return je(t,{repeat:!1,aniso:16})}function c_(){const t=Qe(512,512),e=t.getContext("2d"),n=xn(41);e.fillStyle="#b3aea4",e.fillRect(0,0,512,512),Gn(e,512,512,n,5e3,["rgba(255,255,255,0.06)","rgba(0,0,0,0.055)","rgba(90,80,70,0.05)"],.5,2.2),e.strokeStyle="rgba(60,56,50,0.42)",e.lineWidth=5;for(let s=0;s<=2;s++)e.beginPath(),e.moveTo(s*256,0),e.lineTo(s*256,512),e.stroke(),e.beginPath(),e.moveTo(0,s*256),e.lineTo(512,s*256),e.stroke();e.strokeStyle="rgba(255,255,255,0.16)",e.lineWidth=2;for(let s=0;s<=2;s++)e.beginPath(),e.moveTo(s*256+4,0),e.lineTo(s*256+4,512),e.stroke();gs(e,512,512,n,14,"rgba(50,45,40,0.09)"),e.strokeStyle="rgba(45,40,35,0.35)",e.lineWidth=1.5;for(let s=0;s<5;s++){let r=n()*512,a=n()*512;e.beginPath(),e.moveTo(r,a);for(let o=0;o<5;o++)r+=(n()-.5)*60,a+=n()*30,e.lineTo(r,a);e.stroke()}return je(t,{aniso:16})}function u_(){const t=Qe(256,256),e=t.getContext("2d"),n=xn(51);return e.fillStyle="#5b6d3a",e.fillRect(0,0,256,256),Gn(e,256,256,n,3600,["rgba(150,170,80,0.22)","rgba(40,58,25,0.28)","rgba(110,125,70,0.22)"],.5,2),je(t)}function f_(){const t=Qe(512,512),e=t.getContext("2d"),n=xn(61),s=e.createLinearGradient(0,0,512,0);s.addColorStop(0,"#dcc092"),s.addColorStop(.5,"#cfb083"),s.addColorStop(1,"#bfa074"),e.fillStyle=s,e.fillRect(0,0,512,512),Gn(e,512,512,n,6e3,["rgba(255,244,220,0.2)","rgba(110,85,55,0.16)","rgba(255,230,190,0.14)"],.5,1.6);for(let r=0;r<28;r++){e.strokeStyle=`rgba(110,86,58,${.07+n()*.08})`,e.lineWidth=2+n()*3,e.beginPath();const a=n()*512;e.moveTo(0,a);for(let o=0;o<=512;o+=24)e.lineTo(o,a+Math.sin(o*.03+r)*8);e.stroke()}return je(t)}function h_(){const t=Qe(512,512),e=t.getContext("2d"),n=xn(71);e.fillStyle="#6f7441",e.fillRect(0,0,512,512),Gn(e,512,512,n,7e3,["rgba(120,130,65,0.3)","rgba(70,75,40,0.28)","rgba(160,140,80,0.2)","rgba(55,70,40,0.25)"],.6,3.5);for(let s=0;s<50;s++)e.fillStyle=`rgba(${120+n()*40},${100+n()*30},${55+n()*20},${.08+n()*.1})`,e.beginPath(),e.ellipse(n()*512,n()*512,20+n()*70,8+n()*22,n()*3,0,Math.PI*2),e.fill();return je(t)}function d_(){const t=Qe(512,512),e=t.getContext("2d"),n=xn(81),s=10,r=512/s;for(let a=0;a<s;a++){const o=28+n()*12;e.fillStyle=`hsl(${24+n()*10}, ${32+n()*16}%, ${o}%)`,e.fillRect(0,a*r,512,r-3);for(let l=0;l<16;l++){e.strokeStyle=`rgba(${50+n()*30},${30+n()*15},10,${.08+n()*.12})`,e.lineWidth=1+n(),e.beginPath();const c=a*r+n()*r;e.moveTo(0,c);for(let u=0;u<=512;u+=32)e.lineTo(u,c+Math.sin(u*.03+l)*2.2);e.stroke()}e.fillStyle="rgba(20,14,10,0.75)",e.fillRect(0,a*r+r-3,512,3),e.fillStyle="rgba(25,18,12,0.6)";for(let l=0;l<2;l++)e.beginPath(),e.arc(20+l*472,a*r+r*.5,2.2,0,7),e.fill()}return je(t,{aniso:16})}const Zs=512,Ee=128;function $s(i,t,e,n,s,r,a,o,l,c=.2){const u=i.createLinearGradient(t,e,t+n*.8,e+s);u.addColorStop(0,fl(r,a,o+16+l()*8)),u.addColorStop(.45,fl(r+4,a,o+2)),u.addColorStop(1,fl(r-4,a*.85,o-14)),i.fillStyle=u,i.fillRect(t,e,n,s),i.save(),i.beginPath(),i.rect(t,e,n,s),i.clip(),i.fillStyle=`rgba(255,${170+l()*50},${110+l()*40},${c*(.45+l()*.6)})`,i.beginPath(),i.moveTo(t+n*l()*.4,e),i.lineTo(t+n*(.6+l()*.4),e),i.lineTo(t+n*(.15+l()*.3),e+s),i.lineTo(t-n*.2,e+s),i.closePath(),i.fill(),i.fillStyle="rgba(255,255,255,0.13)",i.beginPath(),i.moveTo(t+n*.72,e),i.lineTo(t+n*.86,e),i.lineTo(t+n*.42,e+s),i.lineTo(t+n*.28,e+s),i.closePath(),i.fill(),i.restore()}function Ks(i,t,e,n,s,r,a,o=36){i.save(),i.fillStyle=`rgba(255,${190+a()*30},${110+a()*40},${.62+a()*.25})`,i.fillRect(e,n,s,r),i.fillStyle="rgba(60,35,20,0.25)",i.fillRect(e+s*(.15+a()*.2),n+r*.55,s*.18,r*.45),i.restore();const l=t.createLinearGradient(e,n,e,n+r);if(l.addColorStop(0,`hsla(${o}, 95%, 78%, 0.95)`),l.addColorStop(1,`hsla(${o-10}, 90%, 52%, 0.85)`),t.fillStyle=l,t.fillRect(e+3,n+3,s-6,r-6),t.fillStyle="rgba(40,20,5,0.35)",a()>.45)for(let c=n+12;c<n+r*.6;c+=9)t.fillRect(e+3,c,s-6,2.5);else t.fillRect(e+s*(.2+a()*.4),n+r*.5,s*.16,r*.5)}function Lr(i,t,e,n,s,r){i.save(),i.shadowColor="rgba(255,170,90,0.55)",i.shadowBlur=10,i.fillStyle="rgba(255,200,120,0.15)",i.fillRect(t,e,n,s),i.restore()}function p_(i,t){const e=Qe(Zs,Zs),n=Qe(Zs,Zs),s=e.getContext("2d"),r=n.getContext("2d"),a=xn(t);if(r.fillStyle="#000",r.fillRect(0,0,Zs,Zs),i==="glass"||i==="glassDark"||i==="glassTeal"){const o=i==="glassDark",l=i==="glassTeal";s.fillStyle=o?"#2a1e17":l?"#102324":"#152530",s.fillRect(0,0,512,512);for(let c=0;c<4;c++)for(let u=0;u<4;u++){const f=u*Ee,h=c*Ee,d=f+6,p=h+18,v=Ee-12,m=Ee-24,g=o?29:l?178:204,S=o?26:l?38:48,A=o?25+a()*9:l?27+a()*10:31+a()*12;$s(s,d,p,v,m,g,S,A,a,o?.36:.24),s.fillStyle="rgba(0,0,0,0.3)",s.fillRect(f,h,Ee,7),s.fillStyle="rgba(255,255,255,0.12)",s.fillRect(f+4,h+8,Ee-8,2),a()<(o?.26:.2)&&(Ks(s,r,d+3,p+3,v-6,m-6,a,o?34:38),Lr(s,d,p,v,m))}gs(s,512,512,a,6,"rgba(0,0,0,0.08)")}else if(i==="modern"){s.fillStyle="#c9c6bf",s.fillRect(0,0,512,512),Gn(s,512,512,a,1500,["rgba(255,255,255,0.07)","rgba(0,0,0,0.04)"],.5,2);for(let o=0;o<4;o++)for(let l=0;l<4;l++){const c=l*Ee,u=o*Ee;s.fillStyle="rgba(50,48,45,0.35)",s.fillRect(c,u,Ee,3),s.fillRect(c,u,3,Ee),(l+o)%4===0&&(s.fillStyle=["#d15b2a","#2a7c8a","#c9a13b"][(l+o)%3],s.fillRect(c+8,u+16,Ee-16,24));const h=c+16,d=u+48,p=Ee-32,v=Ee-66;s.fillStyle="#1a2229",s.fillRect(h-4,d-4,p+8,v+8),$s(s,h,d,p,v,203,36,28+a()*9,a,.2),s.fillStyle="rgba(230,230,225,0.8)",s.fillRect(h+p/2-2,d,4,v),a()<.15&&Ks(s,r,h+3,d+3,p-6,v-6,a,39)}}else if(i==="concrete"){s.fillStyle="#ada595",s.fillRect(0,0,512,512),Gn(s,512,512,a,3800,["rgba(255,255,255,0.06)","rgba(0,0,0,0.05)","rgba(90,80,65,0.06)"],.5,2.6),gs(s,512,512,a,16,"rgba(60,52,40,0.1)");for(let o=0;o<4;o++)for(let l=0;l<4;l++){const c=l*Ee,u=o*Ee;s.fillStyle="rgba(60,54,46,0.35)",s.fillRect(c,u+Ee-8,Ee,5),s.fillStyle="rgba(255,255,255,0.18)",s.fillRect(c,u+Ee-12,Ee,2);const f=c+22,h=u+22,d=Ee-44,p=Ee-48;s.fillStyle="#d4cec1",s.fillRect(f-7,h-7,d+14,p+14),s.fillStyle="#5e5a53",s.fillRect(f-3,h-3,d+6,p+6),$s(s,f,h,d,p,203,26,21+a()*8,a,.2),s.fillStyle="rgba(30,30,30,0.75)",s.fillRect(f+d/2-2,h,4,p),s.fillRect(f,h+p*.38,d,4),a()<.19&&(Ks(s,r,f+2,h+2,d-4,p-4,a,36),Lr(s,f,h,d,p))}}else if(i==="deco"){s.fillStyle="#d6c5a2",s.fillRect(0,0,512,512),Gn(s,512,512,a,2400,["rgba(255,250,235,0.09)","rgba(90,70,40,0.06)"],.5,2.2),gs(s,512,512,a,10,"rgba(80,60,35,0.08)");for(let o=0;o<4;o++)for(let l=0;l<4;l++){const c=l*Ee,u=o*Ee,f=s.createLinearGradient(c,0,c+18,0);f.addColorStop(0,"#b8a37c"),f.addColorStop(.45,"#f0e2c2"),f.addColorStop(1,"#cab68f"),s.fillStyle=f,s.fillRect(c,u,16,Ee),s.fillStyle="rgba(70,55,30,0.35)",s.fillRect(c+16,u,3,Ee),s.fillStyle="#b59a68",s.fillRect(c+20,u+Ee-26,Ee-22,10),s.fillStyle="#7d6642";for(let m=0;m<6;m++)s.beginPath(),s.moveTo(c+26+m*17,u+Ee-24),s.lineTo(c+35+m*17,u+Ee-16),s.lineTo(c+44+m*17,u+Ee-24),s.closePath(),s.fill();const h=c+36,d=u+26,p=Ee-56,v=Ee-62;s.fillStyle="#f3e8d1",s.fillRect(h-6,d-6,p+12,v+12),s.fillStyle="#5a5043",s.fillRect(h-2,d-2,p+4,v+4),$s(s,h,d,p,v,192,32,22+a()*8,a,.26),s.fillStyle="rgba(40,35,28,0.85)",s.fillRect(h+p/2-2,d,4,v),s.fillRect(h,d+v*.42,p,4),a()<.22&&(Ks(s,r,h+2,d+2,p-4,v-4,a,35),Lr(s,h,d,p,v))}}else if(i==="brick"){s.fillStyle="#6c5a4c",s.fillRect(0,0,512,512);const o=32,l=14;for(let c=0;c<512/l;c++){const u=c%2?-o/2:0;for(let f=-1;f<512/o+1;f++){const h=a(),d=125+h*45,p=62+h*28,v=44+h*22;s.fillStyle=`rgb(${d|0},${p|0},${v|0})`,s.fillRect(f*o+u+1.5,c*l+1.5,o-3,l-3)}}Gn(s,512,512,a,1200,["rgba(0,0,0,0.1)","rgba(255,220,190,0.06)"],.5,2.5),gs(s,512,512,a,14,"rgba(25,15,10,0.14)");for(let c=0;c<4;c++)for(let u=0;u<4;u++){const f=u*Ee,h=c*Ee,d=f+24,p=h+20,v=Ee-48,m=Ee-42;s.fillStyle="#b8aa96",s.fillRect(d-10,p-12,v+20,10),s.fillRect(d-10,p+m+2,v+20,9),s.fillStyle="#211c19",s.fillRect(d-4,p-2,v+8,m+4),$s(s,d,p,v,m,198,24,18+a()*8,a,.14),s.fillStyle="rgba(42,34,28,0.95)";for(let g=1;g<3;g++)s.fillRect(d+v/3*g-2,p,4,m);for(let g=1;g<4;g++)s.fillRect(d,p+m/4*g-2,v,4);if(a()<.24){Ks(s,r,d+2,p+2,v-4,m-4,a,33),r.fillStyle="rgba(20,10,0,0.55)";for(let g=1;g<3;g++)r.fillRect(d+v/3*g-2,p,4,m);for(let g=1;g<4;g++)r.fillRect(d,p+m/4*g-2,v,4);Lr(s,d,p,v,m)}}}else{const o={stuccoPink:["#d9a08d","#c98c7a","#f1c6b4"],stuccoMint:["#9bb7a3","#82a18e","#c2d8c6"],stuccoCream:["#d6c39d","#c2ad83","#efe2c2"],stuccoBlue:["#92aec0","#7b98ab","#bdd3de"]},[l,c,u]=o[i]||o.stuccoCream;s.fillStyle=l,s.fillRect(0,0,512,512),Gn(s,512,512,a,8e3,["rgba(255,255,255,0.07)","rgba(0,0,0,0.05)"],.5,1.8),gs(s,512,512,a,12,"rgba(60,40,25,0.08)");for(let f=0;f<4;f++)for(let h=0;h<4;h++){const d=h*Ee,p=f*Ee;s.fillStyle=c,s.fillRect(d,p,Ee,3),s.fillStyle=u,s.fillRect(d,p+4,Ee,5);const v=d+28,m=p+26,g=Ee-56,S=Ee-50;s.fillStyle="#f4ece0",s.fillRect(v-8,m-8,g+16,S+16),s.fillStyle="#4d4a45",s.fillRect(v-3,m-3,g+6,S+6),$s(s,v,m,g,S,202,26,23+a()*8,a,.24),s.fillStyle="rgba(244,236,224,0.92)",s.fillRect(v+g/2-3,m,6,S),s.fillRect(v,m+S*.36,g,5),(h+f)%3===0&&(s.fillStyle=["#b84a3c","#2f6c78","#d39a3a"][(h+f)%3],s.beginPath(),s.moveTo(v-12,m-14),s.lineTo(v+g+12,m-14),s.lineTo(v+g+2,m-2),s.lineTo(v-2,m-2),s.closePath(),s.fill()),a()<.17&&(Ks(s,r,v+2,m+2,g-4,S-4,a,36),Lr(s,v,m,g,S))}}return{map:je(e,{aniso:16}),emissiveMap:je(n,{aniso:8}),tileW:13.6,tileH:14.4}}function m_(){const i=[["glass","glass",101],["glassDark","glassDark",102],["glassTeal","glassTeal",103],["modern","modern",104],["concrete","concrete",105],["deco","deco",106],["brick","brick",107],["stuccoPink","stuccoPink",108],["stuccoMint","stuccoMint",109],["stuccoCream","stuccoCream",110],["stuccoBlue","stuccoBlue",111]],t={};for(const[e,n,s]of i){const r=p_(n,s),a=new Bt({map:r.map,emissiveMap:r.emissiveMap,emissive:new re(16777215),emissiveIntensity:.62,roughness:n.startsWith("glass")?.22:n==="modern"?.55:.86,metalness:n.startsWith("glass")?.62:n==="modern"?.18:.02,envMapIntensity:n.startsWith("glass")?1.2:.55});a.userData.tileW=r.tileW,a.userData.tileH=r.tileH,a.name=`facade-${e}`,t[e]=a}return t}const lf={retail:[["CAFE","#f1e4c8","#2a3a36"],["VINYL","#ffd35a","#221a2e"],["TACOS","#fff4e0","#b33b2b"],["BOOKS","#e9dcc0","#274a45"],["DINER","#f8e9d2","#a2312e"],["PIZZA","#ffe9b8","#24553b"],["RECORDS","#f6d365","#34213d"],["SUNSET","#f4e6d0","#c2502e"]],luxury:[["MAISON","#f3e8d3","#1c1a18"],["ATELIER","#d8b56a","#201d1a"],["MONCEAU","#f1e6d4","#22201d"],["LUXE","#e6c583","#1b1917"],["MODE","#efe4d2","#24211e"],["ORO","#dcb668","#1e1c19"],["RODEO","#f3e9d8","#26221e"],["NOIR","#e8d6ac","#1c1a18"]],beach:[["SURF SHACK","#f7f1de","#1c8f9c"],["TACOS","#fff3dc","#e2593c"],["SUNGLASSES","#fff8e8","#e07b2f"],["ICE CREAM","#fff2e8","#d9557e"],["BIKES","#f3f5e8","#2e7c62"],["JUICE","#fdf5d8","#d69a22"],["GIFTS","#f8f0e0","#4c7f9e"],["SKATE","#f6f0de","#333a40"]],brick:[["ARTS CO.","#e9d8b8","#2d2620"],["BREWERY","#f0deb4","#3a2a1d"],["STUDIO 7","#ecdcc0","#2a2a2a"],["ROASTERS","#f1e2c4","#3a2618"],["GALLERY","#efe9df","#232323"],["MAKER","#ead8b4","#27352e"],["FLOWERS","#f2e4cd","#3f5a3b"],["POTTERY","#ebd9b8","#4a3328"]],lobby:[["THE WILSHIRE","#e8dfcf","#1e2328"],["777 TOWER","#e4dccd","#1d2228"],["ONE CAL","#e9e1d2","#1b2126"],["GRAND LA","#e6dcc9","#20252a"],["PACIFIC","#e8e0d1","#1d2328"],["BROADWAY","#e4dbc9","#1f2429"],["GOLDEN","#ece3d2","#1c2126"],["METRO","#e6dfd0","#1e2325"]],hotel:[["HOTEL","#f4ead8","#3b5870"],["THE PALMS","#f2e7d4","#2f6a64"],["OCEAN VIEW","#f6ecdc","#3b6f8f"],["CASA DEL MAR","#f2e7d3","#376c7e"],["BEVERLY","#f4e9d6","#7b4b63"],["CHATEAU","#f1e6d2","#5a4d6e"],["MARMONT","#f4ead8","#4e5c6e"],["SHORE","#f4ead9","#3a7385"]]};function g_(i,t){const s=Qe(1024,448),r=Qe(1024,448),a=s.getContext("2d"),o=r.getContext("2d"),l=xn(t);o.fillStyle="#000",o.fillRect(0,0,1024,448);const c={retail:{wall:"#bfb6a6",trim:"#544f49",base:"#4b4742",glassTop:"#365267",glassBot:"#1a2933"},luxury:{wall:"#d8ccb6",trim:"#2d2a26",base:"#282522",glassTop:"#3d3a3c",glassBot:"#1a1819"},beach:{wall:"#f0d9c2",trim:"#fbf4e5",base:"#6a9aa0",glassTop:"#4b8aa0",glassBot:"#1d4356"},brick:{wall:"#7c4a3b",trim:"#d9c9ae",base:"#3a2e28",glassTop:"#3d4d55",glassBot:"#1a2429"},lobby:{wall:"#b9b2a6",trim:"#2c2f33",base:"#25282c",glassTop:"#41637a",glassBot:"#101e29"},hotel:{wall:"#f2e7d5",trim:"#d9cbb6",base:"#62747d",glassTop:"#48748a",glassBot:"#1c3747"}},u=c[i]||c.retail;if(a.fillStyle=u.wall,a.fillRect(0,0,1024,448),Gn(a,1024,448,l,2600,["rgba(255,255,255,0.05)","rgba(0,0,0,0.05)"],.5,2.2),i==="brick")for(let h=0;h<448/16;h++)for(let d=-1;d<1024/36+1;d++){const p=h%2?-18:0;a.fillStyle=`rgba(${100+l()*50},${55+l()*22},${40+l()*16},0.55)`,a.fillRect(d*36+p+1.5,h*16+1.5,33,13)}const f=lf[i]||lf.retail;for(let h=0;h<2;h++){const d=h*512,[p,v,m]=f[Math.floor(l()*f.length)%f.length];a.fillStyle=u.trim,a.fillRect(d,0,12,448),a.fillRect(d+500,0,12,448),a.fillStyle=i==="beach"?m:i==="luxury"?"#1f1c19":u.trim,a.fillRect(d+12,28,488,104),a.fillStyle="rgba(255,255,255,0.12)",a.fillRect(d+22,36,468,3);const g=p;let S=74;a.textAlign="center",a.textBaseline="middle";do a.font=`900 ${S}px "Arial Narrow", "Helvetica Neue", Arial, sans-serif`,S-=2;while(a.measureText(g).width>420&&S>28);if(a.fillStyle=i==="beach"?"#fff8ec":i==="luxury"?"#e2c07a":v,a.shadowColor="rgba(0,0,0,0.35)",a.shadowBlur=4,a.shadowOffsetY=3,a.fillText(g,d+256,84),a.shadowColor="transparent",a.shadowBlur=0,a.shadowOffsetY=0,o.font='900 74px "Arial Narrow", "Helvetica Neue", Arial, sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle=i==="luxury"?"rgba(255,215,150,0.35)":i==="beach"?"rgba(160,250,255,0.45)":"rgba(255,210,130,0.38)",o.fillText(g,d+256,84),i==="beach"||i==="retail"){const I=i==="beach"?m:"#e7d8b8",O=i==="beach"?"#fff7e8":m,D=16;for(let z=0;z<D;z++)a.fillStyle=z%2?I:O,a.beginPath(),a.moveTo(d+24+z*464/D,132),a.lineTo(d+24+(z+1)*464/D,132),a.lineTo(d+24+(z+1)*464/D+4,176),a.lineTo(d+24+z*464/D+4,176),a.closePath(),a.fill();a.fillStyle="rgba(0,0,0,0.25)",a.fillRect(d+20,176,472,8)}const _=d+34,E=192,w=332,x=196;a.fillStyle="#1c1c1c",a.fillRect(_-8,E-8,w+16,x+16);const M=a.createLinearGradient(_,E,_+w,E+x);M.addColorStop(0,u.glassTop),M.addColorStop(.5,u.glassBot),M.addColorStop(1,u.glassTop),a.fillStyle=M,a.fillRect(_,E,w,x),a.save(),a.beginPath(),a.rect(_,E,w,x),a.clip(),a.fillStyle="rgba(255,205,140,0.24)",a.beginPath(),a.moveTo(_+180,E),a.lineTo(_+300,E),a.lineTo(_+100,E+x),a.lineTo(_-20,E+x),a.closePath(),a.fill();const P=i!=="lobby"||l()<.6;if(P){a.fillStyle=i==="luxury"?"rgba(255,214,150,0.35)":"rgba(255,196,120,0.38)",a.fillRect(_,E,w,x),a.fillStyle="rgba(25,20,16,0.5)";for(let O=0;O<3;O++)i==="retail"||i==="beach"?(a.fillRect(_+30+O*96,E+105+l()*20,42,90),a.beginPath(),a.arc(_+51+O*96,E+94+l()*20,15,0,7),a.fill()):a.fillRect(_+28+O*98,E+120,56,76);a.fillStyle="rgba(255,238,190,0.9)";for(let O=0;O<4;O++)a.beginPath(),a.arc(_+46+O*80,E+30,8,0,7),a.fill();const I=o.createLinearGradient(_,E,_,E+x);I.addColorStop(0,"rgba(255,215,150,0.8)"),I.addColorStop(1,"rgba(255,160,80,0.55)"),o.fillStyle=I,o.fillRect(_+4,E+4,w-8,x-8),o.fillStyle="rgba(20,10,0,0.6)";for(let O=0;O<3;O++)i==="retail"||i==="beach"?o.fillRect(_+30+O*96,E+105+l()*20,42,90):o.fillRect(_+28+O*98,E+120,56,76)}a.fillStyle="rgba(240,240,235,0.2)",a.fillRect(_+w/2-2,E,4,x);const R=d+392;a.fillStyle="#222",a.fillRect(R-6,186,100,214),a.fillStyle=u.glassTop,a.fillRect(R,192,88,200),a.fillStyle="rgba(255,200,130,0.3)",a.fillRect(R,192,88,200),a.fillStyle="#d9c79a",a.fillRect(R+72,288,5,30),P&&(o.fillStyle="rgba(255,190,110,0.65)",o.fillRect(R+2,194,84,198)),a.fillStyle=u.base,a.fillRect(d,400,512,48),a.fillStyle="rgba(255,255,255,0.1)",a.fillRect(d,400,512,4)}return gs(a,1024,448,l,12,"rgba(20,15,10,0.08)"),{map:je(s,{aniso:16}),emissiveMap:je(r,{aniso:8}),tileW:10,tileH:4.2}}function x_(){const i=[["retail","retail",301],["luxury","luxury",302],["beach","beach",303],["brick","brick",304],["lobby","lobby",305],["hotel","hotel",306]],t={};for(const[e,n,s]of i){const r=g_(n,s),a=new Bt({map:r.map,emissiveMap:r.emissiveMap,emissive:new re(16777215),emissiveIntensity:.7,roughness:e==="lobby"?.25:.7,metalness:e==="lobby"?.45:.02,envMapIntensity:e==="lobby"?.9:.4});a.userData.tileW=r.tileW,a.userData.tileH=r.tileH,a.name=`storefront-${e}`,t[e]=a}return t}function v_(i,{w:t=1024,h:e=256,bg:n="#111",color:s="#fff",font:r='900 150px "Arial Narrow", Impact, sans-serif',border:a=null,sub:o=null,subColor:l=null,italic:c=!1,align:u="center",glow:f=null,pad:h=0}={}){const d=Qe(t,e),p=d.getContext("2d");n?(p.fillStyle=n,p.fillRect(0,0,t,e)):p.clearRect(0,0,t,e),a&&(p.strokeStyle=a,p.lineWidth=Math.max(6,e*.035),p.strokeRect(p.lineWidth/2,p.lineWidth/2,t-p.lineWidth,e-p.lineWidth)),p.textAlign=u,p.textBaseline="middle",p.font=r,c&&(p.save(),p.transform(1,0,-.12,1,e*.06,0)),f&&(p.shadowColor=f,p.shadowBlur=28);let v=parseInt(r.match(/(\d+)px/)?.[1]||"150",10);do p.font=r.replace(/\d+px/,`${v}px`),v-=4;while(p.measureText(i).width>t-h*2-30&&v>24);const m=u==="center"?t/2:u==="left"?h+20:t-h-20,g=o?e*.43:e*.52;return p.fillStyle=s,p.fillText(i,m,g),f&&(p.shadowBlur=0,p.fillText(i,m,g)),c&&p.restore(),o&&(p.font=`700 ${Math.round(e*.16)}px "Helvetica Neue", Arial, sans-serif`,p.fillStyle=l||s,p.fillText(o,t/2,e*.8)),d}function vi(i){const t=v_(i.text,i);return je(t,{repeat:!1,aniso:16})}function __(){const e=Qe(2048,512),n=e.getContext("2d");n.clearRect(0,0,2048,512);const s="HOLLYWOOD".split(""),r=400;return s.forEach((a,o)=>{const l=[150,165,130,130,160,150,170,165,150];let u=(2048-(l.reduce((d,p)=>d+p,0)+40*(s.length-1)))/2;for(let d=0;d<o;d++)u+=l[d]+40;const f=l[o],h=300+(o===4||o===5?10:0);n.save(),n.translate(u+f/2,r),n.transform(1,0,(o-4)*.012,1,0,0),n.font=`900 ${h}px "Arial Narrow", Impact, sans-serif`,n.textAlign="center",n.textBaseline="alphabetic",n.fillStyle="rgba(30,25,20,0.4)",n.fillText(a,8,8),n.fillStyle="#f4efe4",n.fillText(a,0,0),n.fillStyle="rgba(120,105,85,0.35)";for(let d=0;d<10;d++)n.fillRect(-f/2+(d*37+o*13)%f,-h*(.3+d*.19%.6),3+d*7%5,18+d*11%40);n.restore()}),je(e,{repeat:!1,aniso:16})}function S_(){const e=Qe(1024,256),n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,"#f8f1df"),s.addColorStop(1,"#e8dcc0"),n.fillStyle=s,n.fillRect(0,0,1024,256),n.strokeStyle="#1d6a8a",n.lineWidth=14,n.strokeRect(7,7,1010,242),n.fillStyle="#1d5f83",n.textAlign="center",n.textBaseline="middle",n.font='900 112px "Arial Narrow", Impact, sans-serif',n.fillText("SANTA MONICA",1024/2,96),n.fillStyle="#c9512f",n.font='900 66px "Arial Narrow", Impact, sans-serif',n.fillText("YACHT HARBOR  ·  PIER",1024/2,190),n.strokeStyle="#1d6a8a",n.lineWidth=5;for(let r=0;r<2;r++){n.beginPath();for(let a=0;a<=1024;a+=8)n.lineTo(a,222+r*12+Math.sin(a*.04+r)*5);n.stroke()}return je(e,{repeat:!1,aniso:16})}function M_(){const e=Qe(1024,256),n=e.getContext("2d");n.fillStyle="#101417",n.fillRect(0,0,1024,256),n.strokeStyle="#f4f1e8",n.lineWidth=8,n.strokeRect(10,10,1004,236),n.fillStyle="#f7f4ea",n.textAlign="center",n.textBaseline="middle",n.font='900 168px "Arial Narrow", Impact, sans-serif',n.letterSpacing="14px",n.fillText("VENICE",1024/2,124),n.strokeStyle="#44c2c9",n.lineWidth=7;for(let s=0;s<2;s++){n.beginPath();for(let r=150;r<=874;r+=8)n.lineTo(r,208+s*12+Math.sin(r*.045+s)*5);n.stroke()}return je(e,{repeat:!1,aniso:16})}function y_(){const e=Qe(1024,256),n=e.getContext("2d");return n.fillStyle="#171513",n.fillRect(0,0,1024,256),n.strokeStyle="#d8b56a",n.lineWidth=10,n.strokeRect(12,12,1e3,232),n.strokeStyle="rgba(216,181,106,0.5)",n.lineWidth=3,n.strokeRect(28,28,968,200),n.fillStyle="#e7c881",n.textAlign="center",n.textBaseline="middle",n.font='900 150px "Arial Narrow", Impact, sans-serif',n.letterSpacing="8px",n.fillText("RODEO DRIVE",1024/2,118),n.font='700 44px "Helvetica Neue", Arial, sans-serif',n.letterSpacing="12px",n.fillStyle="#f1e5ca",n.fillText("BEVERLY HILLS",1024/2,210),je(e,{repeat:!1,aniso:16})}function b_(){const t=Qe(256,256),e=t.getContext("2d");e.fillStyle="#b7afa2",e.fillRect(0,0,256,256),Gn(e,256,256,w_(91),900,["rgba(255,255,255,0.08)","rgba(0,0,0,0.06)"],.5,2),e.fillStyle="#3b3936",e.fillRect(28,28,200,200),e.fillStyle="#c9a14a",e.strokeStyle="#e4c574",e.lineWidth=5,e.beginPath();for(let n=0;n<10;n++){const s=n%2?40:88,r=-Math.PI/2+n*Math.PI/5,a=128+Math.cos(r)*s,o=122+Math.sin(r)*s;n===0?e.moveTo(a,o):e.lineTo(a,o)}return e.closePath(),e.fill(),e.stroke(),e.fillStyle="#3b3936",e.font="900 22px Arial, sans-serif",e.textAlign="center",e.fillText("HOLLYWOOD",128,198),je(t,{repeat:!1,aniso:16})}function w_(i){return xn(i)}function cf(i){const n=Qe(1024,512),s=n.getContext("2d"),r=xn(500+i*17);if(i===0){const a=s.createLinearGradient(0,0,1024,512);a.addColorStop(0,"#2a1a3e"),a.addColorStop(.5,"#c2443f"),a.addColorStop(1,"#ffb347"),s.fillStyle=a,s.fillRect(0,0,1024,512),s.fillStyle="#ffe08a",s.beginPath(),s.arc(760,300,150,0,7),s.fill(),s.fillStyle="#2a1a3e";for(let o=0;o<8;o++)s.fillRect(560,260+o*24,420,8+o*1.5);s.fillStyle="#160d20",s.fillRect(150,260,18,252);for(let o=0;o<8;o++)s.save(),s.translate(159,260),s.rotate((o-3.5)*.42),s.beginPath(),s.ellipse(0,-95,26,110,0,0,7),s.fill(),s.restore();s.fillStyle="#fff6e0",s.font='900 128px "Arial Narrow", Impact, sans-serif',s.textAlign="left",s.fillText("SUNSET",250,120),s.fillStyle="#ffe7b0",s.font='900 72px "Arial Narrow", Impact, sans-serif',s.fillText("DRIVE  LOS  ANGELES",254,190)}else if(i===1)s.fillStyle="#f4e7cf",s.fillRect(0,0,1024,512),s.fillStyle="#d8572f",s.fillRect(0,0,46,512),s.fillStyle="#b33b2b",s.font='900 170px "Arial Narrow", Impact, sans-serif',s.textAlign="center",s.fillText("LOS ANGELES",1024/2,200),s.fillStyle="#243b3e",s.font='900 92px "Arial Narrow", Impact, sans-serif',s.fillText("COME FOR THE GOLDEN HOUR",1024/2,322),s.fillStyle="#d8572f",s.fillRect(90,380,844,12),s.fillStyle="#243b3e",s.font="700 46px Georgia, serif",s.fillText("visit  ·  explore  ·  cruise",1024/2,450);else if(i===2){s.fillStyle="#0f4c63",s.fillRect(0,0,1024,512);const a=s.createLinearGradient(0,0,0,512);a.addColorStop(0,"#43b5c4"),a.addColorStop(1,"#f7c56b"),s.fillStyle=a,s.beginPath(),s.arc(820,256,250,0,7),s.fill(),s.strokeStyle="#ffffff",s.lineWidth=12,s.beginPath(),s.arc(820,256,170,0,7),s.stroke();for(let o=0;o<12;o++)s.save(),s.translate(820,256),s.rotate(o*Math.PI/6),s.beginPath(),s.moveTo(0,0),s.lineTo(0,-170),s.stroke(),s.fillStyle=["#ef5b5b","#f5c84c","#41a6b0"][o%3],s.beginPath(),s.arc(0,-170,15,0,7),s.fill(),s.restore();s.fillStyle="#fff7e4",s.textAlign="left",s.font='900 150px "Arial Narrow", Impact, sans-serif',s.fillText("PACIFIC",50,190),s.fillText("PARK",50,330),s.font="700 48px Arial, sans-serif",s.fillText("SANTA MONICA PIER",56,430)}else if(i===3)s.fillStyle="#14101f",s.fillRect(0,0,1024,512),s.strokeStyle="#45e0ea",s.lineWidth=10,s.shadowColor="#45e0ea",s.shadowBlur=26,s.strokeRect(36,36,952,440),s.fillStyle="#ff7ac8",s.font='900 152px "Arial Narrow", Impact, sans-serif',s.textAlign="center",s.fillText("K-TOWN",1024/2,232),s.shadowColor="#ffd166",s.fillStyle="#ffd166",s.font='900 76px "Arial Narrow", Impact, sans-serif',s.fillText("OPEN LATE  ·  WILSHIRE BLVD",1024/2,370),s.shadowBlur=0;else{s.fillStyle="#e9b94b",s.fillRect(0,0,1024,512);const a=["#d24b35","#2b7d87","#f4e6c8","#1f2d3a","#e07c9c","#6e9b5b"];for(let o=0;o<14;o++)s.fillStyle=a[r()*a.length|0],s.beginPath(),s.moveTo(r()*1024,r()*512),s.lineTo(r()*1024,r()*512),s.lineTo(r()*1024,r()*512),s.closePath(),s.fill();s.fillStyle="rgba(18,20,24,0.85)",s.fillRect(0,300,1024,212),s.fillStyle="#f7e9c9",s.font='900 138px "Arial Narrow", Impact, sans-serif',s.textAlign="center",s.fillText("ARTS DISTRICT",1024/2,420),s.font="700 38px Arial, sans-serif",s.fillText("CREATE  ·  DRIFT  ·  REPEAT",1024/2,480)}return je(n,{repeat:!1,aniso:16})}function uf(i="LA LIVE  ·  CRYPTO.COM ARENA  ·  "){const n=Qe(2048,128),s=n.getContext("2d");return s.fillStyle="#080b10",s.fillRect(0,0,2048,128),s.textBaseline="middle",s.textAlign="center",s.font='900 78px "Arial Narrow", Impact, sans-serif',s.fillStyle="#7ff4ff",s.shadowColor="#2ad4ff",s.shadowBlur=18,s.fillText(i,2048/2,128/2+4),s.fillStyle="#ffe27a",s.fillText(i,2048/2,128/2+4),s.shadowBlur=0,je(n,{repeat:!1,aniso:8})}function E_(){const e=Qe(2048,128),n=e.getContext("2d");return n.fillStyle="#090c12",n.fillRect(0,0,2048,128),n.fillStyle="#ffcf5a",n.font='900 64px "Arial Narrow", Impact, sans-serif',n.textBaseline="middle",n.fillText("LA LIVE  ★  CRYPTO.COM ARENA  ★  SUNSET DRIVE  ★  LOS ANGELES  ★  LA LIVE  ★  CRYPTO.COM ARENA  ★  SUNSET DRIVE  ★  LOS ANGELES  ★  ",20,128/2+4),je(e,{aniso:8})}function Eh(i="SUNSET"){const n=Qe(256,128),s=n.getContext("2d");return s.fillStyle="#f4f1e6",s.fillRect(0,0,256,128),s.strokeStyle="#1e3c6e",s.lineWidth=6,s.strokeRect(4,4,248,120),s.fillStyle="#b3261e",s.font="italic 700 26px Georgia, serif",s.textAlign="center",s.fillText("California",256/2,30),s.fillStyle="#17274d",s.font='900 62px "Arial Narrow", Impact, sans-serif',s.fillText(i,256/2,92),je(n,{repeat:!1})}function T_(){const t=Qe(128,128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);return n.addColorStop(0,"rgba(255,255,255,0.85)"),n.addColorStop(.35,"rgba(240,235,228,0.5)"),n.addColorStop(.7,"rgba(230,225,218,0.16)"),n.addColorStop(1,"rgba(230,225,218,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),je(t,{repeat:!1,srgb:!0,aniso:1})}function A_(){const t=Qe(256,256),e=t.getContext("2d");e.fillStyle="#0d0d0f",e.fillRect(0,0,256,256),e.fillStyle="#17181b",e.beginPath(),e.arc(128,128,126,0,7),e.fill(),e.fillStyle="#2a2c30",e.beginPath(),e.arc(128,128,98,0,7),e.fill();const n=e.createRadialGradient(118,112,8,128,128,92);n.addColorStop(0,"#e8eaee"),n.addColorStop(.45,"#9ca2ab"),n.addColorStop(1,"#3e4249"),e.fillStyle=n,e.beginPath(),e.arc(128,128,88,0,7),e.fill(),e.fillStyle="#1a1c20";for(let s=0;s<5;s++)e.save(),e.translate(128,128),e.rotate(s*Math.PI*2/5+.31),e.beginPath(),e.ellipse(0,-56,21,26,0,0,7),e.fill(),e.restore();return e.fillStyle="#777d87",e.beginPath(),e.arc(128,128,22,0,7),e.fill(),e.fillStyle="#d7dbe0",e.beginPath(),e.arc(128,128,10,0,7),e.fill(),je(t,{repeat:!1})}function R_(i=1){const n=Qe(512,192),s=n.getContext("2d"),r=xn(i*991+7);s.clearRect(0,0,512,192);for(let a=0;a<26;a++){const o=70+r()*372,l=85+(r()-.5)*55,c=50+r()*90,u=18+r()*26,f=s.createRadialGradient(o,l,2,o,l,c),h=l>95;f.addColorStop(0,h?"rgba(255,196,158,0.5)":"rgba(255,236,222,0.55)"),f.addColorStop(.5,h?"rgba(245,165,135,0.22)":"rgba(240,214,206,0.22)"),f.addColorStop(1,"rgba(240,210,200,0)"),s.save(),s.translate(o,l),s.scale(1,u/c),s.translate(-o,-l),s.fillStyle=f,s.beginPath(),s.arc(o,l,c,0,7),s.fill(),s.restore()}return je(n,{repeat:!1,aniso:2})}function C_(){const e=Qe(1024,512),n=e.getContext("2d"),s=xn(1201);n.fillStyle="#1f7f96",n.fillRect(0,0,1024,512);const r=["#ff7c57","#ffb44a","#ffe07d","#e6547c","#7d4ca8","#26a6b5","#f7ecd6","#1f3d56"];for(let a=0;a<22;a++)n.fillStyle=r[s()*r.length|0],n.globalAlpha=.9,a%3===0?(n.beginPath(),n.arc(100+s()*824,100+s()*312,40+s()*130,0,7),n.fill()):a%3===1?(n.beginPath(),n.moveTo(s()*1024,s()*512),n.lineTo(s()*1024,s()*512),n.lineTo(s()*1024,s()*512),n.closePath(),n.fill()):(n.save(),n.translate(s()*1024,s()*512),n.rotate(s()*3),n.fillRect(-120,-14,240,28),n.restore());n.globalAlpha=1,n.fillStyle="#ffe08a",n.beginPath(),n.arc(780,170,110,0,7),n.fill(),n.fillStyle="#122320",[150,910].forEach(a=>{n.fillRect(a-10,190,20,322);for(let o=0;o<9;o++)n.save(),n.translate(a,200),n.rotate((o-4)*.38),n.beginPath(),n.ellipse(0,-95,22,105,0,0,7),n.fill(),n.restore()});for(let a=0;a<4;a++){n.strokeStyle=["#f7ecd6","#44c2c9","#f7ecd6","#ffb44a"][a],n.lineWidth=14,n.beginPath();for(let o=0;o<=1024;o+=10)n.lineTo(o,380+a*28+Math.sin(o*.026+a*1.3)*16);n.stroke()}return n.fillStyle="rgba(10,24,28,0.82)",n.fillRect(200,36,624,86),n.fillStyle="#fff4de",n.font='900 62px "Arial Narrow", Impact, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("VENICE BEACH · CALIFORNIA",1024/2,82),je(e,{repeat:!1,aniso:16})}function P_(i="#ffd27a"){const e=Qe(128,128),n=e.getContext("2d"),s=n.createRadialGradient(128/2,128/2,1,128/2,128/2,128/2);return s.addColorStop(0,i),s.addColorStop(.35,i),s.addColorStop(1,"rgba(0,0,0,0)"),n.globalAlpha=.45,n.fillStyle=s,n.fillRect(0,0,128,128),je(e,{repeat:!1,aniso:1})}const De=.13,Xa=Math.PI/180;function Ir(i,t,e,n,s){const r=new he(i,t,e),a=r.attributes.normal,o=r.attributes.uv;for(let l=0;l<o.count;l++){const c=Math.abs(a.getX(l)),u=Math.abs(a.getY(l));let f,h;u>.5?(f=i,h=e):c>.5?(f=e,h=t):(f=i,h=t),o.setXY(l,o.getX(l)*(f/n),o.getY(l)*(h/s))}return r.translate(0,t/2,0),r}function L_(i,t,e=.05,n=3){const s=new Pc;i.forEach(([o,l],c)=>{c===0?s.moveTo(o,l):s.lineTo(o,l)}),s.closePath();const r=new yo(s,{depth:t-e*2,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:n,curveSegments:6});r.rotateY(-Math.PI/2),r.computeBoundingBox();const a=r.boundingBox;return r.translate(-(a.min.x+a.max.x)/2,0,0),r}function Dr(i,t,e){const n=i.userData.tileW||13.6,s=i.userData.tileH||14.4,r=i.clone();return r.map=i.map.clone(),r.map.repeat.set(Math.PI*2*t/n,e/s),r.map.needsUpdate=!0,r.emissiveMap=i.emissiveMap.clone(),r.emissiveMap.repeat.copy(r.map.repeat),r.emissiveMap.needsUpdate=!0,r}function ff(i,t){const e=Vn.clamp((-t-545)/360,0,2.1);let n=95*Math.pow(e,1.45);return n+=Math.sin(i*.0105+1.3)*12*e+Math.sin(i*.022+t*.004)*6*e+Math.sin(i*.0042+.4)*17*e,n+=Math.sin(i*.032+t*.021)*3.2*e,n}const Ji={x:55,z:-676,y:29};function hl(i,t){let e=ff(i,t);const n=Math.hypot(i-Ji.x,(t-Ji.z)*1.25);if(n<46){const r=Vn.smoothstep(n,24,46);e=Vn.lerp(Ji.y,e,r)}const s=Math.hypot(i+222,(t+648)*1.4);if(s<42){const r=Vn.smoothstep(s,18,42),a=ff(-222,-648)+1.5;e=Vn.lerp(a,e,r)}return e}function I_(i,t,e={shadow:2048}){const n=xn(20260728),s=[],r=m_(),a=x_(),o=(T,Z,J,H)=>{s.push({minX:T-J,maxX:T+J,minZ:Z-H,maxZ:Z+H})},l=new ta;l.scale.setScalar(45e4);const c=l.material.uniforms;c.rayleigh.value=2.2,c.mieCoefficient.value=.012,c.mieDirectionalG.value=.86;const u=new F().setFromSphericalCoords(1,84*Xa,-74*Xa);c.sunPosition.value.copy(u);const f=new Xf,h=new ta;h.scale.setScalar(45e4),h.material.uniforms.rayleigh.value=c.rayleigh.value,h.material.uniforms.mieCoefficient.value=c.mieCoefficient.value,h.material.uniforms.mieDirectionalG.value=c.mieDirectionalG.value,h.material.uniforms.sunPosition.value.copy(u),f.add(h);const d=new jr(t),p=d.fromScene(f);i.environment=p.texture,i.environmentIntensity=.9,d.dispose(),i.fog=new Ec(15184774,62e-5),i.add(l);const v=new n0(11125738,12946013,.72);i.add(v);const m=new Uu(16760954,3.35);m.castShadow=!0,m.shadow.mapSize.set(e.shadow||2048,e.shadow||2048),m.shadow.camera.left=-105,m.shadow.camera.right=105,m.shadow.camera.top=105,m.shadow.camera.bottom=-105,m.shadow.camera.near=20,m.shadow.camera.far=460,m.shadow.bias=-5e-4,m.shadow.normalBias=.06,i.add(m),i.add(m.target);const g=new Uu(9415128,.55);g.position.set(80,120,-160),i.add(g);const S=[];for(let T=0;T<12;T++){const Z=R_(T+1),J=new ho({map:Z,transparent:!0,opacity:.42+n()*.2,depthWrite:!1,fog:!1}),H=new ic(J),k=-140*Xa+(n()-.5)*125*Xa,ft=1300+n()*900;H.position.set(Math.sin(k)*ft-100,250+n()*280,-Math.cos(k)*ft*.75-200),H.scale.set(520+n()*420,140+n()*90,1),i.add(H),S.push(H)}const A=a_();A.repeat.set(60,46);const _=f_();_.repeat.set(4,36);const E=new B(new ke(122,1500),new Bt({map:_,roughness:1,metalness:0,color:16777215}));E.rotation.x=-Math.PI/2,E.position.set(-499,.012,0),E.receiveShadow=!0,i.add(E);const w=new B(new ke(14,1500),new Bt({color:9401945,roughness:.55,metalness:.05,envMapIntensity:.5}));w.rotation.x=-Math.PI/2,w.position.set(-555,.02,0),i.add(w);const x=new B(new ke(1250,1200),new Bt({map:A,roughness:.97,metalness:.02,color:9078144}));x.rotation.x=-Math.PI/2,x.position.set(175,-.03,0),x.receiveShadow=!0,i.add(x);const M=new ke(1500,1900,110,90);M.rotateX(-Math.PI/2);const P=new bi({uniforms:{uTime:{value:0},uSunDir:{value:u.clone()},uSunColor:{value:new re(16761466)},uDeep:{value:new re(1194059)},uShallow:{value:new re(3046028)},uHorizon:{value:new re(16102013)},uZenith:{value:new re(5930933)},uFogColor:{value:new re(15184774)},uFogDensity:{value:62e-5}},vertexShader:`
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
    `}),R=new B(M,P);R.position.set(-1310,-.34,0),i.add(R);const I=o_(),O=new Bt({map:I,roughness:.93,metalness:.04,envMapIntensity:.35}),D=(T,Z)=>{const J=new ke(T,Z);J.rotateX(-Math.PI/2);const H=J.attributes.uv;for(let k=0;k<H.count;k++)H.setY(k,H.getY(k)*(Z/18));return J},z=D(18,1110);for(const T of Ve){const Z=new B(z,O);Z.position.set(T,.03,0),Z.receiveShadow=!0,i.add(Z)}const j=D(18,1040);j.rotateY(Math.PI/2);for(const T of an){const Z=new B(j,O);Z.position.set(71,.032,T),Z.receiveShadow=!0,i.add(Z)}const G=l_(),rt=new Bt({map:G,roughness:.93,metalness:.04,envMapIntensity:.35}),K=new ke(18,18);K.rotateX(-Math.PI/2);const st=new Rr(K,rt,Ve.length*an.length);st.receiveShadow=!0;let bt=0;const gt=new kn;for(const T of Ve)for(const Z of an)gt.position.set(T,.052,Z),gt.rotation.set(0,0,0),gt.scale.set(1,1,1),gt.updateMatrix(),st.setMatrixAt(bt++,gt.matrix);st.instanceMatrix.needsUpdate=!0,i.add(st);const le=c_(),tt=new Bt({map:le,roughness:.9,metalness:.02,envMapIntensity:.3,color:16777215}),Ct=Ir(92,.26,92,4,4);Ct.translate(0,-.13,0);const Gt=new ke(82,82);Gt.rotateX(-Math.PI/2);const Kt=u_();Kt.repeat.set(7,7);const It=new Bt({map:Kt,roughness:.98,color:16777215}),jt=new Bt({color:8223091,roughness:.95}),Dt=new Bt({color:3947584,roughness:.92}),wt=[];for(let T=0;T<Ve.length-1;T++)for(let Z=0;Z<an.length-1;Z++){const J=(Ve[T]+Ve[T+1])/2,H=(an[Z]+an[Z+1])/2;wt.push({ix:T,jz:Z,cx:J,cz:H})}for(const T of wt){const Z=new B(Ct,tt);Z.position.set(T.cx,De,T.cz),Z.receiveShadow=!0,i.add(Z);const J=Fc(T.cx,T.cz).id,H=(T.ix+T.jz*3)%11===4&&J!=="downtown",k=H||J==="beverly-hills"||J==="hollywood"||J==="inglewood"?It:J==="arts"||J==="downtown"||J==="culver"?jt:Dt,ft=new B(Gt,k);ft.position.set(T.cx,De+.006,T.cz),ft.receiveShadow=!0,i.add(ft),T.district=J,T.park=H&&T.ix>=1&&T.ix<=7&&T.jz>=1&&T.jz<=7}const qt=new Bt({color:3881530,roughness:.9,metalness:.1}),se=new Bt({color:9341829,roughness:.85,metalness:.15}),nt=new Bt({color:7171953,roughness:.7,metalness:.35}),ct=new Bt({color:2369581,roughness:.45,metalness:.7}),lt=new Bt({color:15328472,roughness:.65,metalness:.05}),Ot=[0,1,2,3,4].map(T=>cf(T));let Et=0;const ue=(T,Z)=>{const J={downtown:[["glass",3],["glassTeal",3],["glassDark",2],["modern",2],["concrete",2],["deco",1]],hollywood:[["deco",4],["stuccoCream",3],["concrete",2],["brick",2],["stuccoPink",2],["modern",1]],"beverly-hills":[["stuccoCream",3],["stuccoPink",3],["deco",2],["modern",2],["concrete",1],["stuccoMint",1]],"santa-monica":[["stuccoBlue",3],["stuccoCream",3],["stuccoPink",2],["modern",2],["brick",1],["glassTeal",1]],venice:[["stuccoMint",3],["stuccoPink",3],["stuccoBlue",2],["brick",2],["stuccoCream",1]],koreatown:[["concrete",3],["modern",3],["deco",2],["glassTeal",2],["glass",1],["brick",1]],arts:[["brick",5],["concrete",2],["modern",2],["glassDark",1]],culver:[["modern",3],["glassTeal",2],["concrete",2],["stuccoCream",2],["brick",1]],inglewood:[["stuccoCream",3],["concrete",2],["modern",2],["brick",2],["stuccoMint",1]],la:[["stuccoCream",2],["concrete",2]]},H=J[T]||J.la,k=H.reduce((ot,[,xt])=>ot+xt,0);let ft=Z()*k;for(const[ot,xt]of H)if(ft-=xt,ft<=0)return ot;return H[0][0]},Zt=(T,Z,J)=>T.startsWith("glass")?"lobby":T==="modern"?J()<.5?"lobby":Z==="santa-monica"||Z==="venice"?"beach":"retail":T==="brick"?"brick":T==="deco"?J()<.55?"luxury":J()<.5?"hotel":"retail":T==="concrete"?J()<.4?"lobby":"retail":T==="stuccoPink"||T==="stuccoBlue"?Z==="beverly-hills"||Z==="hollywood"||J()<.5?"hotel":"beach":T==="stuccoMint"?J()<.6?"beach":"retail":J()<.5?"retail":"hotel",xe=(T,Z,J)=>{const H=J();return T==="downtown"?Z.startsWith("glass")?14+Math.floor(H*26):Z==="modern"?10+Math.floor(H*16):8+Math.floor(H*12):T==="koreatown"?Z.startsWith("glass")?8+Math.floor(H*10):4+Math.floor(H*8):T==="hollywood"?2+Math.floor(H*(Z==="deco"?9:6)):T==="beverly-hills"?2+Math.floor(H*5):T==="santa-monica"?2+Math.floor(H*6):T==="venice"||T==="arts"?1+Math.floor(H*4):T==="culver"?2+Math.floor(H*6):1+Math.floor(H*5)},Te=(T,Z,J,H=0)=>{const{w:k,d:ft,topY:ot}=Z,xt=Math.min(k*.82,21),Ft=xt*.48,Mt=new Ge;Mt.position.set(0,ot+1.6+Ft/2,0),Mt.rotation.y=H;const ht=new B(new he(xt+.7,Ft+.7,.34),ct);Mt.add(ht);const te=new B(new ke(xt,Ft),new ze({map:Ot[J%Ot.length],toneMapped:!0}));te.position.z=.18,Mt.add(te);for(const ne of[-1,1]){const ie=new B(new he(.26,2.4,.26),ct);ie.position.set(ne*xt*.3,-Ft/2-1,-.1),Mt.add(ie)}const Lt=new B(new he(xt*.7,.16,.2),new ze({color:16767392}));Lt.position.set(0,-Ft/2-.4,.3),Mt.add(Lt),T.add(Mt)},be=({cx:T,cz:Z,w:J,d:H,floors:k,style:ft,storefront:ot,withRoof:xt=!0,baseH:Ft=4.2})=>{const Mt=new Ge;Mt.position.set(T,0,Z);const ht=r[ft]||r.concrete,te=a[ot]||a.retail,Lt=new B(Ir(J,Ft,H,te.userData.tileW,te.userData.tileH),te);Lt.position.y=De,Lt.castShadow=!0,Lt.receiveShadow=!0,Mt.add(Lt);const ne=k*3.6,ie=new B(Ir(J,ne,H,ht.userData.tileW,ht.userData.tileH),ht);ie.position.y=De+Ft,ie.castShadow=!0,ie.receiveShadow=!0,Mt.add(ie);const Vt=De+Ft+ne;if(xt){const Ae=new B(new he(J+.5,.34,H+.5),ft.startsWith("glass")||ft==="modern"?se:qt);if(Ae.position.y=Vt+.17,Ae.castShadow=!0,Ae.receiveShadow=!0,Mt.add(Ae),k<=10&&J>14&&H>14){const Ie=1+Math.floor(n()*3);for(let ge=0;ge<Ie;ge++){const Se=2+n()*3.5,Ke=.9+n()*1.8,Be=2+n()*3,hn=new B(new he(Se,Ke,Be),nt);hn.position.set((n()-.5)*(J-Se-4),Vt+.34+Ke/2,(n()-.5)*(H-Be-4)),hn.castShadow=!0,Mt.add(hn)}}}return i.add(Mt),{group:Mt,topY:Vt+.34,w:J,d:H,floors:k,style:ft}},N=[C_(),cf(4)],Ze={"4,1":"capitol","8,1":"usbank","7,2":"wilshire","6,2":"aon","8,4":"arena","4,8":"sofi"};for(const T of wt){const Z=`${T.ix},${T.jz}`,J=Ze[Z],H=T.district,k=(T.ix===3||T.ix===4)&&T.jz>=1&&T.jz<=4,ft=T.jz===0&&T.ix>=1&&T.ix<=4,ot=T.ix===0,xt=xn(9e3+T.ix*131+T.jz*37);if(J){ve(J,T);continue}if(T.park)continue;let Ft="1";const Mt=xt();k?Ft="2z":H==="downtown"?Ft=Mt<.45?"1":Mt<.8?"2x":"2z":H==="hollywood"||H==="koreatown"||H==="beverly-hills"?Ft=Mt<.22?"1":Mt<.52?"2x":Mt<.82?"2z":"4":Ft=Mt<.2?"1":Mt<.48?"2x":Mt<.76?"2z":"4";const ht=3.2;let te=[];const Lt=41;Ft==="1"?te=[[-Lt,Lt,-Lt,Lt]]:Ft==="2x"?te=[[-Lt,-ht/2,-Lt,Lt],[ht/2,Lt,-Lt,Lt]]:Ft==="2z"?te=[[-Lt,Lt,-Lt,-ht/2],[-Lt,Lt,ht/2,Lt]]:te=[[-Lt,-ht/2,-Lt,-ht/2],[ht/2,Lt,-Lt,-ht/2],[-Lt,-ht/2,ht/2,Lt],[ht/2,Lt,ht/2,Lt]],te.length>1&&xt()<.35&&Ft==="4"&&(te=[[-Lt,-ht/2,-Lt,Lt],[ht/2,Lt,-Lt,ht/2],[ht/2,Lt,ht/2,Lt]]);const ne=[];for(const[ie,Vt,Ae,Ie]of te){const ge=.8+xt()*2.2,Se=Vt-ie-ge*2,Ke=Ie-Ae-ge*2;if(Se<8||Ke<8)continue;let Be;k?Be=["deco","stuccoCream","deco","modern","stuccoPink"][Math.floor(xt()*5)]:Be=ue(H,xt);let hn=xe(H,Be,xt);k&&(hn=2+Math.floor(xt()*3)),ft&&(hn=2+Math.floor(xt()*5));let Wn=k?"luxury":Zt(Be,H,xt);ot&&xt()<.65&&(Wn=xt()<.6?"beach":"hotel"),ft&&xt()<.45&&(Wn="luxury");const Cs=T.cx+(ie+Vt)/2,cs=T.cz+(Ae+Ie)/2,Vi=be({cx:Cs,cz:cs,w:Se,d:Ke,floors:hn,style:Be,storefront:Wn});if(o(Cs,cs,Se/2,Ke/2),ne.push(Vi),Et<9&&hn<=7&&Se>15&&Ke>12&&xt()<.2&&!k){const xr=Et%5,Ro=xt()<.5?0:Math.PI/2;Te(Vi.group,Vi,xr,Ro),Et++}}if((H==="venice"||H==="arts")&&xt()<.55&&ne.length>0){const ie=N[H==="venice"?0:1],Vt=16+xt()*6,Ae=6.2,Ie=xt()<.5?1:-1,ge=new B(new he(Vt,Ae,.5),[ct,ct,ct,ct,new Bt({map:ie,roughness:.85}),new Bt({map:ie,roughness:.85})]);xt()<.5?(ge.position.set(T.cx+(xt()-.5)*24,De+Ae/2,T.cz+Ie*38.5),o(ge.position.x,ge.position.z,Vt/2,.35)):(ge.rotation.y=Math.PI/2,ge.position.set(T.cx+Ie*38.5,De+Ae/2,T.cz+(xt()-.5)*24),o(ge.position.x,ge.position.z,.35,Vt/2)),ge.castShadow=!0,ge.receiveShadow=!0,i.add(ge)}}function ve(T,Z,J){const{cx:H,cz:k}=Z;if(T==="capitol"){be({cx:H,cz:k,w:30,d:24,floors:2,style:"deco",storefront:"luxury"}),o(H,k,15,12);const ft=Dr(r.deco,6.4,52),ot=new B(new fe(6,6.7,52,24,1,!1),ft);ot.position.set(H,11.9+26,k),ot.castShadow=!0,ot.receiveShadow=!0,i.add(ot);const xt=new Bt({color:15128504,roughness:.6,metalness:.15}),Ft=new B(new fe(7.1,6.4,1.1,24),xt);Ft.position.set(H,11.9+52+.4,k),i.add(Ft);const Mt=new B(new fe(7.4,7.4,.6,24),xt);Mt.position.set(H,11.9+53.4,k),i.add(Mt);for(let ie=0;ie<5;ie++){const Vt=new B(new fe(6.72-ie*.045,6.74-ie*.045,.28,24),lt);Vt.position.set(H,16+ie*10.4,k),i.add(Vt)}const ht=new B(new fe(.12,.42,22,8),ct);ht.position.set(H-1.2,11.9+53.4+11,k),i.add(ht);const te=new B(new _i(.55,12,10),new ze({color:16726831,toneMapped:!1}));te.position.set(H-1.2,11.9+53.4+22.2,k),i.add(te);const Lt=new B(new ke(13,2.4),new ze({map:vi({text:"CAPITOL",w:1024,h:192,bg:"#191512",color:"#f2dfb4",border:"#b9964f",font:'900 132px "Arial Narrow", Impact, sans-serif'}),toneMapped:!0}));Lt.position.set(H,13.2,k+12.4),i.add(Lt);const ne=new B(new ke(12,3.4),new ze({color:16765846}));ne.position.set(H,De+2.3,k+12.06),ne.material.transparent=!0,ne.material.opacity=0,i.add(ne);return}if(T==="usbank"){be({cx:H,cz:k,w:38,d:36,floors:3,style:"glassTeal",storefront:"lobby"}),o(H,k,19,18);const ft=De+4.2+3*3.6,ot=152,xt=Dr(r.glassTeal,17,ot),Ft=new B(new fe(15.6,17.4,ot,28,1,!0),xt);Ft.position.set(H,ft+ot/2,k),Ft.castShadow=!0,i.add(Ft);const Mt=new Bt({color:15262421,roughness:.55,metalness:.3}),ht=24,te=Dr(r.glass,14.3,ht),Lt=new B(new fe(13.8,15.4,ht,28,1,!0),te);Lt.position.set(H,ft+ot+ht/2,k),Lt.castShadow=!0,i.add(Lt);const ne=12,ie=new B(new fe(11.8,13.7,ne,28,1,!0),te);ie.position.set(H,ft+ot+ht+ne/2,k),ie.castShadow=!0,i.add(ie);const Vt=10,Ae=Dr(r.glass,10.5,Vt),Ie=new B(new fe(9.2,11.7,Vt,28,1,!0),Ae);Ie.position.set(H,ft+ot+ht+ne+Vt/2,k),i.add(Ie);const ge=ft+ot+ht+ne+Vt,Se=new B(new fe(11.9,11.9,.8,28),Mt);Se.position.set(H,ft+ot+ht+ne+.2,k),i.add(Se);const Ke=new B(new fe(6.5,9.3,2.2,28),Mt);Ke.position.set(H,ge+1.1,k),i.add(Ke);const Be=new B(new fe(15.55,15.9,.8,32,1,!0),new ze({color:16765562,toneMapped:!1,side:_n}));Be.position.set(H,ft+ot-1.5,k),i.add(Be);const hn=new B(new fe(.14,.5,30,8),Mt);hn.position.set(H,ge+2.2+15,k),i.add(hn);const Wn=new B(new _i(.55,10,8),new ze({color:16728371,toneMapped:!1}));Wn.position.set(H,ge+32.5,k),i.add(Wn);return}if(T==="wilshire"){be({cx:H,cz:k,w:37,d:32,floors:3,style:"glass",storefront:"lobby"}),o(H,k,18.5,16);const ft=De+4.2+3*3.6,ot=176,xt=new B(Ir(26,ot,26,r.glass.userData.tileW,r.glass.userData.tileH),r.glass);xt.position.set(H,ft,k),xt.castShadow=!0,i.add(xt);const Ft=new Bt({color:14149356,roughness:.18,metalness:.55,envMapIntensity:1.3}),Mt=L_([[-13.1,0],[13.1,0],[13.1,10],[-13.1,27],[-13.1,0]],26.4,.25,2),ht=new B(Mt,Ft);ht.position.set(H,ft+ot-.2,k),ht.castShadow=!0,i.add(ht);const te=ft+ot+27,Lt=new B(new fe(.16,.55,44,8),new Bt({color:15855076,roughness:.3,metalness:.7}));Lt.position.set(H,te+21,k-8),i.add(Lt);const ne=new B(new _i(.6,10,8),new ze({color:16773316,toneMapped:!1}));ne.position.set(H,te+43.2,k-8),i.add(ne);for(let ie=0;ie<4;ie++){const Vt=new B(new he(.5,ot-14,.9),new ze({color:ie%2?16765562:12577023,toneMapped:!1}));Vt.position.set(H+13.2,ft+ot/2,k-11.5+ie*1.6),Vt.scale.y=1,Vt.material.transparent=!0,Vt.material.opacity=.55,i.add(Vt)}return}if(T==="aon"){const ft=be({cx:H,cz:k,w:34,d:30,floors:46,style:"glassDark",storefront:"lobby"});o(H,k,17,15),Dr(r.glassDark,11,26);const ot=new B(Ir(20,26,18,13.6,14.4),r.glassDark);ot.position.set(H,ft.topY+.3,k),ot.castShadow=!0,i.add(ot);const xt=new B(new he(22,.9,20),se);xt.position.set(H,ft.topY+26.8,k),i.add(xt);for(const Mt of[-1,1])for(const ht of[-1,1]){const te=new B(new he(.5,8,.5),ct);te.position.set(H+Mt*10.4,ft.topY+30.5,k+ht*9.4),i.add(te)}const Ft=new B(new _i(.55,10,8),new ze({color:16728371,toneMapped:!1}));Ft.position.set(H,ft.topY+35.2,k),i.add(Ft);return}if(T==="arena"){const xt=new Bt({color:2764599,roughness:.42,metalness:.65,envMapIntensity:.9}),Ft=new B(new fe(26,27,25,56,1,!0),xt);Ft.position.set(H,De+25/2,k),Ft.castShadow=!0,Ft.receiveShadow=!0,i.add(Ft),o(H,k,27,27);const Mt=E_(),ht=new B(new fe(27+.15,27+.15,5.4,56,1,!0),new ze({map:Mt,toneMapped:!1,side:_n}));ht.position.set(H,De+15.6,k),ht.rotation.y=.4,i.add(ht);const te=new B(new fe(27+.05,27+.05,6.5,56,1,!0),new Bt({color:4022391,roughness:.15,metalness:.6,emissive:16756832,emissiveIntensity:.45,envMapIntensity:1.2}));te.position.set(H,De+4.2,k),i.add(te);const Lt=new B(new _i(27+.4,40,14,0,Math.PI*2,0,Math.PI/2),new Bt({color:12173253,roughness:.38,metalness:.55,envMapIntensity:.8}));Lt.scale.y=.24,Lt.position.set(H,De+25,k),Lt.castShadow=!0,i.add(Lt);const ne=new B(new Me(17,2.2,9,3,.5),new Bt({color:1975082,roughness:.35,metalness:.6}));ne.position.set(H,De+7.6,k+27+2.2),ne.castShadow=!0,i.add(ne);const ie=new B(new he(15,.25,6),new ze({color:16763258,toneMapped:!1}));ie.position.set(H,De+6.35,k+27+2.5),i.add(ie);for(const Ke of[-7.2,7.2]){const Be=new B(new fe(.45,.5,7,12),ct);Be.position.set(H+Ke,De+3.5,k+27+5.8),i.add(Be)}const Vt=new Ge;Vt.position.set(H+20,0,k+27);const Ae=new B(new he(7.5,17,1),ct);Ae.position.y=De+8.5,Vt.add(Ae);const Ie=uf("LA LIVE  ·  CRYPTO.COM ARENA  ·  "),ge=new B(new ke(7,15.5),new ze({map:Ie,toneMapped:!1}));ge.position.set(0,De+8.6,.53),ge.material.map=vi({text:"LA LIVE",w:512,h:768,bg:"#0b0f16",color:"#f7f0d8",border:"#f1bf55",sub:"DOWNTOWN",subColor:"#63e8ff",font:'900 190px "Arial Narrow", Impact, sans-serif'}),Vt.add(ge);const Se=ge.clone();Se.rotation.y=Math.PI,Se.position.z=-.53,Vt.add(Se),i.add(Vt);return}if(T==="sofi"){const ft=new Ge;ft.position.set(H,0,k);const ot=1.24,xt=.9,Ft=new Bt({color:12106944,roughness:.45,metalness:.35,envMapIntensity:.8,side:_n}),Mt=new Ge;Mt.scale.set(ot,1,xt);const ht=new B(new fe(25,29,16,56,1,!0),Ft);ht.position.y=De+8,Mt.add(ht);for(let Ke=0;Ke<36;Ke++){const Be=Ke/36*Math.PI*2,hn=new B(new he(.55,15,1.1),lt);hn.position.set(Math.sin(Be)*26.9,De+7.8,Math.cos(Be)*26.9),hn.rotation.y=Be,Mt.add(hn)}const te=new B(new fe(24.2,24.8,15.5,48,1,!0),new Bt({color:1845812,roughness:.2,metalness:.5,emissive:16754510,emissiveIntensity:.18,side:Pn}));te.position.y=De+8,Mt.add(te),ft.add(Mt);const Lt=new ar({color:15856886,roughness:.25,metalness:.15,transparent:!0,opacity:.7,side:_n,envMapIntensity:1,clearcoat:.5}),ne=new ci(28.5,3.6,12,72);ne.rotateX(Math.PI/2),ne.scale(ot*1.06,.34,xt*1.06);const ie=new B(ne,Lt);ie.position.y=De+27.5,ft.add(ie);const Vt=new B(new Ic(22,30.2,64,2),new Bt({color:14278112,roughness:.4,metalness:.1,transparent:!0,opacity:.62,side:_n}));Vt.rotation.x=-Math.PI/2,Vt.scale.set(ot*1.04,xt*1.04,1),Vt.position.y=De+29.2,ft.add(Vt);const Ae=uf("SOFI STADIUM  ·  LOS ANGELES  ·  "),Ie=new B(new fe(10.5,10.5,4.6,40,1,!0),new ze({map:Ae,toneMapped:!1,side:_n}));Ie.scale.set(ot*1.05,1,xt*1.05),Ie.position.y=De+21,ft.add(Ie);for(const[Ke,Be]of[[-38,-25],[38,-25],[-38,25],[38,25]]){const hn=new B(new fe(.35,.55,36,8),ct);hn.position.set(Ke,De+18,Be),ft.add(hn);const Wn=new B(new he(4.4,1.4,.8),new ze({color:16773327,toneMapped:!1}));Wn.position.set(Ke,De+36,Be),Wn.lookAt(H,De+36,k),ft.add(Wn)}i.add(ft),o(H,k,36.5,26.5);const ge=new B(new ke(30,5.8),new ze({map:vi({text:"SOFI STADIUM",w:1024,h:192,bg:"#0d131b",color:"#ffffff",border:"#5ec8f2",sub:"INGLEWOOD · CALIFORNIA",subColor:"#8fd8f5",font:'900 118px "Arial Narrow", Impact, sans-serif'}),transparent:!0,toneMapped:!0}));ge.position.set(H,De+9.2,k-31.5),ge.rotation.y=Math.PI,i.add(ge);const Se=ge.clone();Se.position.set(H,De+9.2,k+31.5),Se.rotation.y=0,i.add(Se)}}const Fe=h_();Fe.repeat.set(16,9);const St=1900,tn=760,Qt=new ke(St,tn,110,50);Qt.rotateX(-Math.PI/2);const ae=Qt.attributes.position,C=-120,y=-925,W=new re,ut=new Float32Array(ae.count*3);for(let T=0;T<ae.count;T++){const Z=ae.getX(T)+C,J=ae.getZ(T)+y,H=hl(Z,J);ae.setY(T,H);const k=.5+.5*Math.sin(Z*.03+J*.017)*Math.cos(Z*.011-.7);W.setRGB(.78+k*.26,.84+k*.16,.62+k*.22),ut[T*3]=W.r,ut[T*3+1]=W.g,ut[T*3+2]=W.b}Qt.setAttribute("color",new En(ut,3)),Qt.computeVertexNormals();const at=new B(Qt,new Bt({map:Fe,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.35}));at.position.set(C,0,y),i.add(at);const Tt=-222,Rt=-650,it=hl(Tt,Rt)+25,et=new B(new ke(126,31.5),new ze({map:__(),transparent:!0,depthWrite:!1,toneMapped:!0,fog:!0}));et.position.set(Tt,it,Rt),et.rotation.x=-.1,et.rotation.y=.08,i.add(et);for(let T=0;T<9;T++){const Z=new B(new he(.8,12,.8),lt);Z.position.set(Tt-52+T*13,it-19,Rt-.8),i.add(Z)}const vt=new Ge;vt.position.set(Ji.x,Ji.y+.2,Ji.z);const Wt=new Bt({color:15196110,roughness:.78,metalness:.02}),L=new Bt({color:5003862,roughness:.5,metalness:.45,envMapIntensity:.8}),Q=new B(new fe(38,40,2.2,40),new Bt({color:12103325,roughness:.9}));Q.position.y=-.9,vt.add(Q);const dt=new B(new fe(11.5,12,10,28),Wt);dt.position.y=5.2,vt.add(dt);const _t=new B(new _i(11.5,28,14,0,Math.PI*2,0,Math.PI/2),L);_t.position.y=10.2,vt.add(_t);const Pt=new B(new fe(.2,.7,4,8),L);Pt.position.y=23,vt.add(Pt);for(const T of[-1,1]){const Z=new B(new he(22,8.2,12),Wt);Z.position.set(T*18,4.3,0),vt.add(Z);const J=new B(new fe(5.4,5.8,6.5,20),Wt);J.position.set(T*21,11.2,0),vt.add(J);const H=new B(new _i(5.4,20,10,0,Math.PI*2,0,Math.PI/2),L);H.position.set(T*21,14.4,0),vt.add(H)}const Nt=new B(new he(17,9.2,3),Wt);Nt.position.set(0,4.8,9.5),vt.add(Nt);for(let T=-3;T<=3;T++){const Z=new B(new fe(.65,.75,8.6,10),Wt);Z.position.set(T*2.5,4.6,11.2),Z.castShadow=!0,vt.add(Z)}const oe=new B(new he(24,1.2,6),Wt);oe.position.set(0,.5,14.5),vt.add(oe);const pt=new B(new ke(21,2.6),new ze({map:vi({text:"GRIFFITH OBSERVATORY",w:1024,h:128,bg:"#e9e2d3",color:"#2f3338",font:'900 78px "Arial Narrow", Impact, sans-serif'}),toneMapped:!0}));pt.position.set(0,9.4,11.08),vt.add(pt),i.add(vt);const _e=new ms(2.2,6,6);_e.translate(0,3,0);const Jt=new Bt({color:5070398,roughness:1}),Ut=130,pe=new Rr(_e,Jt,Ut),$e=xn(777);let In=0;for(let T=0;T<800&&In<Ut;T++){const Z=-820+$e()*1500,J=-600-$e()*540;if(Math.hypot(Z-Ji.x,J-Ji.z)<52||Math.abs(Z+222)<80&&Math.abs(J+650)<30)continue;const H=hl(Z,J),k=.7+$e()*1.5;gt.position.set(Z,H-.4,J),gt.rotation.set(0,$e()*6.28,0),gt.scale.set(k*(.8+$e()*.5),k,k*(.8+$e()*.5)),gt.updateMatrix(),pe.setMatrixAt(In++,gt.matrix)}pe.count=In,pe.instanceMatrix.needsUpdate=!0,i.add(pe);const ra=d_(),hr=new Bt({map:ra,roughness:.86,metalness:.02,envMapIntensity:.3}),aa=(T,Z,J,H,k)=>{const ft=new ke(T,Z);ft.rotateX(-Math.PI/2),ft.rotateY(Math.PI/2);const ot=ft.attributes.uv;for(let Ft=0;Ft<ot.count;Ft++)ot.setXY(Ft,ot.getX(Ft)*T/8,ot.getY(Ft)*Z/8);const xt=new B(ft,hr);xt.position.set(J,k,H),xt.receiveShadow=!0,i.add(xt)},oa=lc-rf;aa(26,oa,(lc+rf)/2,Zn,.085),aa(76,136,-712,79,.072);for(let T=-760;T<=-455;T+=22)for(const Z of[Zn-11,Zn+11]){const J=new B(new fe(.45,.45,3.2,8),ct);J.position.set(T,-1.2,Z),i.add(J)}const As=new Bt({color:14673892,roughness:.5,metalness:.4}),Hn=(T,Z,J,H,k=.1,ft=1.15)=>{const ot=Math.hypot(J-T,H-Z),xt=Math.atan2(J-T,H-Z),Ft=new Ge,Mt=new B(new he(.14,.12,ot),As);Mt.position.y=k+ft,Ft.add(Mt);const ht=new B(new he(.08,.08,ot),As);ht.position.y=k+ft*.55,Ft.add(ht);const te=Math.max(2,Math.round(ot/7));for(let Lt=0;Lt<=te;Lt++){const ne=new B(new he(.13,ft+.1,.13),As);ne.position.set(0,k+ft/2,-ot/2+Lt*ot/te),Ft.add(ne)}Ft.position.set((T+J)/2,0,(Z+H)/2),Ft.rotation.y=xt,i.add(Ft)};Hn(-452,42,-648,42),Hn(-452,68,-648,68),Hn(-772,41,-648,41),Hn(-772,108,-650,108),Hn(-772,41,-772,108),Hn(-650,68,-650,108),Y({axis:"x",roadCenter:Zn,along:-466,texture:S_(),signW:20,signH:5,postH:8.4,signY:9,postColor:2060165,frameColor:15327695});const Ei=new Ge,dr=-708,pr=89,ls=27;Ei.position.set(dr,0,pr);const Jn=20,la=new Bt({color:15199468,roughness:.5,metalness:.45});for(const T of[-1.3,1.3])for(const Z of[-1,1]){const J=new B(new fe(.34,.46,34,8),la),H=new F(T,ls+2,0),k=new F(T,.2,Z*12);J.position.copy(H).add(k).multiplyScalar(.5),J.lookAt(k),J.rotateX(Math.PI/2),Ei.add(J)}const Tn=new Ge;Tn.position.y=ls,Ei.add(Tn);const mr=new Bt({color:16052711,roughness:.4,metalness:.5});for(const T of[-1.05,1.05]){const Z=new B(new ci(Jn,.28,8,72),mr);Z.rotation.y=Math.PI/2,Z.position.x=T,Tn.add(Z);const J=new B(new ci(Jn*.74,.16,8,56),mr);J.rotation.y=Math.PI/2,J.position.x=T,Tn.add(J)}const ca=new Bt({color:15789540,roughness:.4,metalness:.5});for(let T=0;T<16;T++){const Z=T/16*Math.PI*2,J=new B(new fe(.09,.09,Jn,6),ca);J.position.set(0,Math.cos(Z)*Jn*.5,Math.sin(Z)*Jn*.5),J.rotation.x=Z,Tn.add(J)}const gr=new B(new fe(2.4,2.4,8,20),new Bt({color:15043422,roughness:.45,metalness:.4}));gr.rotation.z=Math.PI/2,Tn.add(gr);const ua=[16735354,16765286,5759978,16747586,16777215,11766015];for(let T=0;T<32;T++){const Z=T/32*Math.PI*2;for(const J of[-1.33,1.33]){const H=new B(new _i(.3,8,6),new ze({color:ua[T%ua.length],toneMapped:!1}));H.position.set(J,Math.cos(Z)*Jn,Math.sin(Z)*Jn),Tn.add(H)}}const fa=[],ha=[15226442,15906116,2988710,9329592,4099949,14711371];for(let T=0;T<12;T++){const Z=T/12*Math.PI*2,J=new Ge;J.position.set(0,Math.cos(Z)*Jn,Math.sin(Z)*Jn);const H=new B(new Me(2.3,2.2,2.4,2,.35),new Bt({color:ha[T%ha.length],roughness:.45,metalness:.2}));H.position.y=-1.7,J.add(H);const k=new B(new ms(1.9,.8,4),mr);k.position.y=-.35,k.rotation.y=Math.PI/4,J.add(k),J.userData.baseAngle=Z,Tn.add(J),fa.push(J)}const Rs=new B(new ke(17,4.2),new ze({map:vi({text:"PACIFIC PARK",w:1024,h:256,bg:"#102c3d",color:"#ffdc6e",border:"#54d7e4",sub:"SANTA MONICA",subColor:"#ff8d8d",font:'900 132px "Arial Narrow", Impact, sans-serif'}),side:_n,toneMapped:!0}));Rs.position.set(dr+2.2,7.2,pr),Rs.rotation.y=Math.PI/2,Ei.add(Rs),i.add(Ei);const b=[{x:-484,z:73.5,color:15179855,label:"TICKETS",w:4.4,d:3.2},{x:-522,z:73.5,color:4168358,label:"ICE CREAM",w:4.4,d:3.2},{x:-686,z:99,color:14179677,label:"GIFTS",w:5,d:3.6},{x:-730,z:99,color:15778138,label:"SNACKS",w:5,d:3.6}];for(const T of b){const Z=new Ge;Z.position.set(T.x,0,T.z);const J=new B(new he(T.w,3.2,T.d),new Bt({color:T.color,roughness:.7}));J.position.y=.1+1.6,J.castShadow=!0,Z.add(J);const H=new B(new he(T.w+1,.28,T.d+1),new Bt({color:16052194,roughness:.6}));H.position.y=3.55,Z.add(H);const k=new B(new ke(T.w*.9,1.1),new ze({map:vi({text:T.label,w:512,h:128,bg:"#1a1d20",color:"#ffe9bb",font:'900 86px "Arial Narrow", Impact, sans-serif'})}));k.position.set(0,3,T.d/2+.01),Z.add(k);const ft=new B(new ms(T.w*.72,1.5,8,1,!0,0,Math.PI),new Bt({color:16249315,roughness:.8,side:_n}));ft.position.set(0,3.7,T.d/2+.5),ft.rotation.x=-.12,Z.add(ft),i.add(Z)}Y({axis:"z",roadCenter:es,along:300,texture:M_(),signW:19,signH:4.7,postH:8.2,signY:8.9,postColor:1448477,frameColor:15855332});const U=(T,Z,J)=>{const H=new Ge;H.position.set(T,.02,Z);const k=new Bt({color:9402978,roughness:.85}),ft=new Bt({color:J,roughness:.7});for(const ht of[-1.3,1.3])for(const te of[-1.3,1.3]){const Lt=new B(new fe(.12,.15,2.2,6),k);Lt.position.set(ht,1.1,te),H.add(Lt)}const ot=new B(new he(4.2,.25,4.6),k);ot.position.set(0,2.25,.4),H.add(ot);const xt=new B(new he(3,2.4,3),ft);xt.position.set(0,3.55,0),xt.castShadow=!0,H.add(xt);const Ft=new B(new ms(2.7,1.1,4),new Bt({color:15854816,roughness:.7}));Ft.position.set(0,5.3,0),Ft.rotation.y=Math.PI/4,Ft.castShadow=!0,H.add(Ft);const Mt=new B(new he(1.2,.16,5.2),k);Mt.position.set(0,1.25,4.2),Mt.rotation.x=.42,H.add(Mt),i.add(H),o(T,Z,2.2,2.5)};U(-497,202,5486786),U(-492,352,15633514),U(-502,452,15909198);const $=[15226442,15906116,2988710,15830180,6795887,9329592],X=xn(919);for(let T=0;T<16;T++){const Z=-486-X()*30,J=178+X()*300;if(Math.abs(J-300)<16)continue;const H=$[T%$.length],k=new B(new fe(.05,.06,2.7,6),new Bt({color:15131352,roughness:.6}));k.position.set(Z,1.3,J),k.rotation.z=(X()-.5)*.25,i.add(k);const ft=new B(new ms(1.7,.65,10),new Bt({color:H,roughness:.8}));ft.position.set(Z,2.6,J),ft.rotation.z=k.rotation.z,i.add(ft);const ot=new B(new ke(.9,1.9),new Bt({color:T%2?15983555:4030353,roughness:.95}));ot.rotation.x=-Math.PI/2,ot.rotation.z=X()*3,ot.position.set(Z+1.2,.035,J+.5),i.add(ot)}function Y({axis:T,roadCenter:Z,along:J,texture:H,signW:k,signH:ft,postH:ot,signY:xt,postColor:Ft=2501166,frameColor:Mt=2501166}){const ht=new Ge,te=new Bt({color:Ft,roughness:.5,metalness:.45}),Lt=new Bt({color:Mt,roughness:.5,metalness:.35}),ne=21.6;if(T==="x"){ht.position.set(J,0,Z);for(const ge of[-1,1]){const Se=new B(new he(.75,ot,.75),te);Se.position.set(0,ot/2,ge*(ne/2-.6)),Se.castShadow=!0,ht.add(Se),o(J,Z+ge*(ne/2-.6),.4,.4)}const ie=new B(new he(.9,.45,ne+.8),Lt);ie.position.set(0,xt+ft/2+.35,0),ht.add(ie);const Vt=new B(new he(.28,ft+.35,k+.35),Lt);Vt.position.set(.08,xt,0),ht.add(Vt);const Ae=new B(new ke(k,ft),new ze({map:H,side:zi,toneMapped:!0}));Ae.rotation.y=Math.PI/2,Ae.position.set(.24,xt,0),ht.add(Ae);const Ie=Ae.clone();Ie.rotation.y=-Math.PI/2,Ie.position.x=-.08,ht.add(Ie)}else{ht.position.set(Z,0,J);for(const Ie of[-1,1]){const ge=new B(new he(.75,ot,.75),te);ge.position.set(Ie*(ne/2-.6),ot/2,0),ge.castShadow=!0,ht.add(ge),o(Z+Ie*(ne/2-.6),J,.4,.4)}const ie=new B(new he(ne+.8,.45,.9),Lt);ie.position.set(0,xt+ft/2+.35,0),ht.add(ie);const Vt=new B(new he(k+.35,ft+.35,.28),Lt);Vt.position.set(0,xt,0),ht.add(Vt);const Ae=new B(new ke(k,ft),new ze({map:H,side:zi,toneMapped:!0}));Ae.position.set(0,xt,.22),ht.add(Ae)}i.add(ht)}Y({axis:"z",roadCenter:0,along:-38,texture:y_(),signW:18.5,signH:4.6,postH:8,signY:8.8,postColor:1775637,frameColor:2761757});{const T=vi({text:"HOLLYWOOD",w:1024,h:192,bg:"#17171d",color:"#ffd86b",border:"#e0564a",sub:"WALK OF FAME",subColor:"#f5ecdc",font:'900 128px "Arial Narrow", Impact, sans-serif'});Y({axis:"x",roadCenter:-385,along:-72,texture:T,signW:19,signH:4.8,postH:8,signY:8.9,postColor:1776674,frameColor:2632241})}{const T=vi({text:"KOREATOWN",w:1024,h:192,bg:"#100d1a",color:"#ff7ac8",border:"#54e3ee",sub:"WILSHIRE  ·  LOS ANGELES",subColor:"#ffe27a",font:'900 128px "Arial Narrow", Impact, sans-serif',glow:"#ff5cc0"});Y({axis:"x",roadCenter:165,along:176,texture:T,signW:19,signH:4.8,postH:8,signY:8.9,postColor:1315612,frameColor:2105388})}{const T=vi({text:"ARTS DISTRICT",w:1024,h:192,bg:"#1a1b1e",color:"#f6e6c4",border:"#e0a646",sub:"BREWERIES · GALLERIES · MURALS",subColor:"#e0a646",font:'900 118px "Arial Narrow", Impact, sans-serif'});Y({axis:"z",roadCenter:220,along:320,texture:T,signW:19,signH:4.8,postH:8,signY:8.9,postColor:2236446,frameColor:3813930})}{const T=b_(),Z=new ke(424,4.4);Z.rotateX(-Math.PI/2);const J=Z.attributes.uv;for(let k=0;k<J.count;k++)J.setXY(k,J.getX(k)*424/4.4,J.getY(k));const H=new Bt({map:T,roughness:.75,metalness:.1,envMapIntensity:.5});for(const k of[-385+11.9,-385-11.9]){const ft=new B(Z,H);ft.position.set(-112,De+.018,k),ft.receiveShadow=!0,i.add(ft)}}const At=[],Xt=xn(4242),mt=(T,Z,J=1)=>{for(const H of At)if(Math.abs(H.x-T)<2&&Math.abs(H.z-Z)<2)return;At.push({x:T,z:Z,s:J*(.78+Xt()*.5),rot:Xt()*Math.PI*2,lean:(Xt()-.5)*.12})};for(let T=-470;T<=480;T+=32)Math.abs(T-Zn)>15&&mt(es-11.7,T,1.06);for(let T=-452;T<=480;T+=38)Math.abs(T-Zn)>15&&mt(es+11.8,T,1);for(let T=-300;T<=90;T+=28)mt(T,55-11.9,1.02),mt(T+14,55+11.9,1);for(let T=-320;T<=100;T+=30)mt(T,-385-12.2,1.04),mt(T+15,-385+12.2,1.02);for(let T=-330;T<=-40;T+=25)mt(-11.9,T,1.04),mt(11.9,T+12,1.04);for(let T=-320;T<=0;T+=44)mt(-122,T,1),mt(122,T+18,1);for(let T=-300;T<=60;T+=46)mt(T,-165-11.9,1),mt(T,165-11.9,1);for(let T=130;T<=530;T+=54)mt(T,-55+11.8,1.04),mt(T+26,-55-11.8,1.04);for(let T=140;T<=470;T+=58)mt(220-11.9,T,.95),mt(110+11.9,T+22,.95);for(let T=-100;T<=80;T+=46)mt(T,275-11.9,.95),mt(T+20,385-11.9,.95);for(let T=178;T<=490;T+=44)mt(-474-T%3*4,T+T%5*1.5,1.08);for(let T=130;T<=530;T+=62)mt(T,275-11.9,.95),mt(T+24,495-11.9,.98);function kt(){const T=[],Z=(Vt,Ae)=>{const Ie=Vt.attributes.position,ge=Vt.attributes.normal,Se=new Float32Array(Ie.count*3),Ke=new re;for(let Be=0;Be<Ie.count;Be++)Ae(Be,Ke,Ie,ge),Se[Be*3]=Ke.r,Se[Be*3+1]=Ke.g,Se[Be*3+2]=Ke.b;return Vt.setAttribute("color",new En(Se,3)),Vt.attributes.uv&&Vt.deleteAttribute("uv"),Vt},H=new fe(.16,.32,8.6,7,10,!1);H.translate(0,8.6/2,0),Z(H,(Vt,Ae,Ie)=>{const ge=Ie.getY(Vt),Se=.5+.5*Math.sin(ge*7);Ae.setRGB(.27+Se*.08,.2+Se*.05,.13+Se*.03)}),T.push(H);const k=new Lc(.48,0);k.translate(0,8.6-.1,0),Z(k,(Vt,Ae)=>Ae.setRGB(.24,.22,.12)),T.push(k);const ft=15;for(let Vt=0;Vt<ft;Vt++){const Ae=Vt/ft*Math.PI*2+Xt()*.25,Ie=3.3+Xt()*.8,ge=.9+Xt()*.7,Se=2.3+Xt()*.8,Ke=Math.cos(Ae),Be=Math.sin(Ae),hn=-Be,Wn=Ke,Cs=12,cs=[],Vi=[],xr=[],Ro=8.6+.15;for(let Wi=0;Wi<=Cs;Wi++){const dn=Wi/Cs,Co=Ke*(.3+dn*Ie),Po=Be*(.3+dn*Ie),Lo=Ro+ge*dn-Se*dn*dn,Wc=Math.sin(Math.PI*Math.min(1,dn*1.06))**.55,Zh=.55+.45*Math.abs(Math.sin(dn*Math.PI*6.5+Vt)),da=.56*Wc*Zh,Xc=.12*Wc;cs.push(Co+hn*da,Lo+Xc,Po+Wn*da),cs.push(Co,Lo,Po),cs.push(Co-hn*da,Lo+Xc,Po-Wn*da);const Io=.3+dn*.1,Ps=Wi%2===0?.82:1;Vi.push(.11*Ps,Io*.78*Ps,.085*Ps),Vi.push(.14,Io*.88,.08),Vi.push(.11*Ps,Io*.78*Ps,.085*Ps)}for(let Wi=0;Wi<Cs;Wi++){const dn=Wi*3;xr.push(dn,dn+1,dn+3,dn+1,dn+4,dn+3),xr.push(dn+1,dn+2,dn+4,dn+2,dn+5,dn+4)}const vr=new Sn;vr.setAttribute("position",new Ue(cs,3)),vr.setAttribute("color",new Ue(Vi,3)),vr.setIndex(xr),vr.computeVertexNormals(),T.push(vr)}let ot=0,xt=0;for(const Vt of T)ot+=Vt.attributes.position.count,xt+=Vt.index?Vt.index.count:Vt.attributes.position.count;const Ft=new Float32Array(ot*3),Mt=new Float32Array(ot*3),ht=new Float32Array(ot*3),te=new Uint32Array(xt);let Lt=0,ne=0;for(const Vt of T){const Ae=Vt.attributes.position,Ie=Vt.attributes.normal,ge=Vt.attributes.color;if(Ft.set(Ae.array,Lt*3),Mt.set(Ie.array,Lt*3),ht.set(ge.array,Lt*3),Vt.index){for(let Se=0;Se<Vt.index.count;Se++)te[ne+Se]=Vt.index.getX(Se)+Lt;ne+=Vt.index.count}else{for(let Se=0;Se<Ae.count;Se++)te[ne+Se]=Se+Lt;ne+=Ae.count}Lt+=Ae.count}const ie=new Sn;return ie.setAttribute("position",new En(Ft,3)),ie.setAttribute("normal",new En(Mt,3)),ie.setAttribute("color",new En(ht,3)),ie.setIndex(new En(te,1)),ie.computeBoundingSphere(),ie}const ee=kt(),ce=new Bt({vertexColors:!0,roughness:.82,metalness:.02,side:_n,envMapIntensity:.35}),we=new Rr(ee,ce,At.length);we.castShadow=!0,we.receiveShadow=!1,At.forEach((T,Z)=>{gt.position.set(T.x,De+.005,T.z),gt.rotation.set(T.lean,T.rot,T.lean*.6),gt.scale.set(T.s,T.s,T.s),gt.updateMatrix(),we.setMatrixAt(Z,gt.matrix),T.x>-535&&o(T.x,T.z,.34,.34)}),we.instanceMatrix.needsUpdate=!0,i.add(we);function $t(){const T=[],Z=new fe(.075,.11,6.8,7);Z.translate(0,3.4,0),T.push(Z);const J=new he(.08,.08,1.8);J.translate(0,6.95,.85),T.push(J);const H=new he(.06,.06,1.15);H.rotateX(-.65),H.translate(0,6.6,.45),T.push(H);const k=T.map(ht=>ht.index?ht.toNonIndexed():ht);let ft=0;k.forEach(ht=>ft+=ht.attributes.position.count);const ot=new Float32Array(ft*3),xt=new Float32Array(ft*3);let Ft=0;for(const ht of k)ot.set(ht.attributes.position.array,Ft*3),xt.set(ht.attributes.normal.array,Ft*3),Ft+=ht.attributes.position.count;const Mt=new Sn;return Mt.setAttribute("position",new En(ot,3)),Mt.setAttribute("normal",new En(xt,3)),Mt}const me=[];for(const T of Ve)for(const Z of an)me.push({x:T+10.6,z:Z+10.6,rot:-Math.PI*.75}),me.push({x:T-10.6,z:Z-10.6,rot:Math.PI*.25});const en=new Rr($t(),ct,me.length),Xe=new Me(.3,.14,.7,2,.05),Oe=new Rr(Xe,new ze({color:16769454,toneMapped:!1}),me.length);me.forEach((T,Z)=>{gt.position.set(T.x,De,T.z),gt.rotation.set(0,T.rot,0),gt.scale.set(1,1,1),gt.updateMatrix(),en.setMatrixAt(Z,gt.matrix);const J=T.x+Math.sin(T.rot)*1.7,H=T.z+Math.cos(T.rot)*1.7;gt.position.set(J,De+6.86,H),gt.rotation.set(0,T.rot,0),gt.updateMatrix(),Oe.setMatrixAt(Z,gt.matrix)}),en.instanceMatrix.needsUpdate=!0,Oe.instanceMatrix.needsUpdate=!0,i.add(en),i.add(Oe);const fn=[],Yt=T=>{const H=document.createElement("canvas");H.width=512,H.height=256;const k=H.getContext("2d");k.clearRect(0,0,512,256);const ft=34;k.beginPath(),k.moveTo(24+ft,22),k.arcTo(488,22,488,234,ft),k.arcTo(488,234,24,234,ft),k.arcTo(24,234,24,22,ft),k.arcTo(24,22,488,22,ft),k.closePath();const ot=k.createLinearGradient(0,0,0,256);ot.addColorStop(0,"rgba(18,22,28,0.88)"),ot.addColorStop(1,"rgba(10,12,16,0.88)"),k.fillStyle=ot,k.fill(),k.strokeStyle="#f6c866",k.lineWidth=5,k.stroke(),k.save(),k.translate(92,128),k.fillStyle="#f6c866",k.beginPath();for(let ne=0;ne<10;ne++){const ie=ne%2?24:52,Vt=-Math.PI/2+ne*Math.PI/5;k.lineTo(Math.cos(Vt)*ie,Math.sin(Vt)*ie)}k.closePath(),k.fill(),k.restore(),k.textAlign="left",k.textBaseline="middle",k.fillStyle="#f8ecd4",k.font="700 22px Arial, sans-serif",k.fillStyle="#f6c866",k.fillText(T.tag.toUpperCase(),165,68),k.fillStyle="#fff8ea";const xt=T.name.split(" ");let Ft=xt.length>2?58:64;k.font=`900 ${Ft}px "Arial Narrow", Impact, sans-serif`;const Mt=[];let ht="";for(const ne of xt){const ie=ht?`${ht} ${ne}`:ne;k.measureText(ie).width>320&&ht?(Mt.push(ht),ht=ne):ht=ie}ht&&Mt.push(ht);const te=Mt.length>1?122:136;Mt.forEach((ne,ie)=>k.fillText(ne,165,te+ie*58)),k.fillStyle="#c8d1dc",k.font="600 22px Arial, sans-serif",k.fillText("DISCOVER  +$500",165,208);const Lt=new Jf(H);return Lt.colorSpace=Un,Lt.anisotropy=8,Lt};for(const T of ns){const Z=new Ge;Z.position.set(T.x,.06,T.z);const J=new ze({color:16763226,toneMapped:!1}),H=new B(new ci(5.6,.2,8,52),J);H.rotation.x=Math.PI/2,H.position.y=.16,Z.add(H);const k=new B(new ci(4.6,.08,6,40),new ze({color:16773314,toneMapped:!1}));k.rotation.x=Math.PI/2,k.position.y=.16,Z.add(k);const ft=new B(new Mo(5.4,40),new ze({map:P_("#ffb347"),transparent:!0,opacity:.34,depthWrite:!1,blending:io,toneMapped:!1}));ft.rotation.x=-Math.PI/2,ft.position.y=.1,Z.add(ft);const ot=new ic(new ho({map:Yt(T),transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1}));ot.scale.set(10.5,5.25,1),ot.position.y=6.6,Z.add(ot);const xt=new B(new fe(.5,3.6,15,16,1,!0),new ze({color:16761946,transparent:!0,opacity:.1,depthWrite:!1,side:_n,blending:io,toneMapped:!1}));xt.position.y=7.5,Z.add(xt),i.add(Z),fn.push({group:Z,ring:H,ring2:k,badge:ot,lm:T,collected:!1})}function wn(T,Z,J){P.uniforms.uTime.value=Z,Tn.rotation.x=Z*.24;for(const H of fa)H.rotation.x=-Tn.rotation.x;for(let H=0;H<fn.length;H++){const k=fn[H];if(k.collected)continue;k.badge.position.y=6.6+Math.sin(Z*2.2+H)*.25,k.ring.rotation.z=Z*.5+H,k.ring2.rotation.z=-Z*.8;const ft=1+Math.sin(Z*2.6+H*1.3)*.04;k.group.scale.set(ft,1,ft)}S.forEach((H,k)=>{H.position.x+=T*(.7+k%3*.25),H.position.x>1600&&(H.position.x=-1800)}),J&&(m.position.copy(J).addScaledVector(u,230),m.target.position.set(J.x,0,J.z),m.target.updateMatrixWorld())}return{colliders:s,landmarkGroups:fn,sun:m,sunDir:u,sky:l,oceanMat:P,mulberry32:xn,update:wn,heroBlocks:Ze,stats:{palms:At.length,buildings:void 0,lamps:me.length,billboards:Et}}}function mo(i,t,e=.05,n=3){const s=new Pc;i.forEach(([o,l],c)=>{c===0?s.moveTo(o,l):s.lineTo(o,l)}),s.closePath();const r=new yo(s,{depth:t-e*2,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:n,curveSegments:8});r.rotateY(-Math.PI/2),r.computeBoundingBox();const a=r.boundingBox;return r.translate(-(a.min.x+a.max.x)/2,0,0),r}function Th(i,{frontAxle:t,rearAxle:e,wheelR:n,archR:s,floorY:r=.22}){const a=i.map(c=>[c[0],c[1]]),o=a[a.length-1],l=(c,u)=>{const h=Math.PI,d=12;if(u){a.push([c+s+.07,r]);for(let p=0;p<=d;p++){const v=0+(h-0)*p/d;a.push([c+Math.cos(v)*s,n+Math.sin(v)*s])}a.push([c-s-.02,r])}else{a.push([c+s,n]);for(let p=0;p<=d;p++){const v=0+(h-0)*p/d;a.push([c+Math.cos(v)*s,n+Math.sin(v)*s])}a.push([c-s-.07,r])}};return a.push([o[0]-.12,r+.02]),l(t,!0),l(e,!1),a}const D_=new ar({color:659479,roughness:.05,metalness:.35,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.55});function N_(i="#ff5a1f"){const t=new Ge,e=new Ge;t.add(e);const n=new ar({color:new re(i),metalness:.66,roughness:.24,clearcoat:1,clearcoatRoughness:.045,envMapIntensity:1.35}),s=new ar({color:new re(i).multiplyScalar(.55),metalness:.6,roughness:.32,clearcoat:.8,envMapIntensity:1.1}),r=new Bt({color:1053205,roughness:.36,metalness:.55,envMapIntensity:.9}),a=new Bt({color:526603,roughness:.62,metalness:.15}),o=D_.clone(),l=new Bt({color:789518,roughness:.9,metalness:.02}),c=new Bt({color:13685978,roughness:.18,metalness:.96,envMapIntensity:1.5}),u=new Bt({color:3356477,roughness:.35,metalness:.85}),f=new Bt({color:14146528,roughness:.12,metalness:1,envMapIntensity:1.5}),h=new Bt({color:14826012,roughness:.35,metalness:.4}),d=new Bt({color:3277571,emissive:16718352,emissiveIntensity:2.1,roughness:.28,metalness:.1}),p=new Bt({color:16777215,emissive:16773329,emissiveIntensity:2,roughness:.2}),v=new Bt({map:Eh("SUNSET"),roughness:.55,metalness:.1}),m=new Bt({color:15909472,roughness:.25,metalness:.9}),g=.4,S=1.36,A=-1.36,w=Th([[-2.1,.27],[-2.21,.42],[-2.2,.64],[-2.11,.82],[-1.88,.91],[-1.4,.935],[-.7,.925],[0,.905],[.72,.875],[1.42,.825],[2.02,.715],[2.19,.56],[2.19,.38],[2.06,.25]],{frontAxle:S,rearAxle:A,wheelR:g,archR:.54,floorY:.225}),x=mo(w,1.88,.07,4),M=new B(x,n);M.castShadow=!0,M.receiveShadow=!0,e.add(M);const P=[[-1.34,.9],[-.8,1.28],[-.56,1.345],[.08,1.345],[.3,1.3],[.98,.88],[-1.34,.88]],R=new B(mo(P,1.44,.045,3),o);R.castShadow=!0,e.add(R);const I=new B(new Me(1.32,.065,.84,3,.032),n);I.position.set(0,1.395,-.235),I.castShadow=!0,e.add(I);for(const Dt of[-1,1]){const wt=new B(new Me(.075,.065,.76,2,.025),n);wt.position.set(Dt*.695,1.135,.64),wt.rotation.x=.6,e.add(wt);const qt=new B(new Me(.07,.06,1,2,.025),n);qt.position.set(Dt*.7,1.318,-.25),qt.rotation.x=.035,e.add(qt)}const O=new B(new Me(.98,.035,.46,2,.015),r);O.position.set(0,.978,-1.46),O.rotation.x=-.055,e.add(O);for(let Dt=0;Dt<4;Dt++){const wt=new B(new he(.82,.018,.045),s);wt.position.set(0,1.01-Dt*.011,-1.3-Dt*.1),wt.rotation.x=-.055,e.add(wt)}for(const Dt of[-1,1]){const wt=new B(new Me(.11,.13,2.55,2,.04),r);wt.position.set(Dt*.925,.225,0),wt.castShadow=!0,e.add(wt);const qt=new B(new Me(.07,.22,.5,2,.035),r);qt.position.set(Dt*.942,.65,-.42),qt.rotation.x=-.1,e.add(qt);const se=new B(new he(.085,.035,.42),n);se.position.set(Dt*.952,.68,-.42),e.add(se);const nt=new B(new he(.015,.46,.018),a);nt.position.set(Dt*.945,.66,.58),e.add(nt);const ct=new B(new Me(.15,.045,.07,2,.018),r);ct.position.set(Dt*.965,.955,.7),e.add(ct);const lt=new B(new Me(.21,.095,.16,3,.042),n);lt.position.set(Dt*1.04,.995,.67),lt.rotation.y=Dt*-.16,lt.castShadow=!0,e.add(lt);const Ot=new B(new ke(.15,.062),f);Ot.position.set(Dt*1.04,.998,.586),Ot.rotation.y=Math.PI,e.add(Ot)}const D=new B(new Me(1.84,.055,.36,2,.025),r);D.position.set(0,.185,2.12),D.castShadow=!0,e.add(D);for(const Dt of[-1,1]){const wt=new B(new Me(.34,.035,.24,2,.015),r);wt.position.set(Dt*.82,.26,2.1),wt.rotation.y=Dt*.25,e.add(wt);const qt=new B(new Me(.5,.11,.1,2,.035),r);qt.position.set(Dt*.61,.68,2.2),qt.rotation.y=Dt*.2,qt.rotation.x=-.22,e.add(qt);const se=new B(new Me(.43,.05,.045,2,.02),p);se.position.set(Dt*.61,.685,2.26),se.rotation.y=Dt*.2,se.rotation.x=-.22,e.add(se);const nt=new B(new Me(.035,.11,.04,2,.015),p);nt.position.set(Dt*.835,.605,2.2),nt.rotation.y=Dt*.2,e.add(nt);const ct=new B(new Me(.34,.17,.08,2,.035),r);ct.position.set(Dt*.68,.42,2.235),ct.rotation.y=Dt*.22,e.add(ct)}const z=new B(new Me(1.02,.15,.09,2,.035),r);z.position.set(0,.415,2.265),e.add(z);const V=new B(new fe(.055,.055,.025,16),m);V.rotation.x=Math.PI/2,V.position.set(0,.61,2.3),e.add(V);const j=new B(new Me(1.62,.24,.07,2,.03),r);j.position.set(0,.545,2.27*-1),e.add(j);const G=new B(new Me(1.76,.165,.075,2,.035),a);G.position.set(0,.76,-2.275),e.add(G);const rt=new B(new Me(1.62,.058,.035,2,.02),d);rt.position.set(0,.79,-2.32),e.add(rt);for(const Dt of[-1,1]){const wt=new B(new Me(.065,.22,.035,2,.02),d);wt.position.set(Dt*.77,.7,-2.32),wt.rotation.z=Dt*.2,e.add(wt);const qt=new B(new Me(.3,.035,.035,2,.015),d);qt.position.set(Dt*.3,.74,-2.318),e.add(qt)}const K=new B(new Me(.55,.22,.035,2,.02),r);K.position.set(0,.545,-2.315),e.add(K);const st=new B(new ke(.46,.155),v);st.position.set(0,.548,-2.336),st.rotation.y=Math.PI,e.add(st);const bt=new B(new Me(1.68,.19,.3,2,.04),r);bt.position.set(0,.24,-2.17),e.add(bt);for(const Dt of[-.58,-.3,.3,.58]){const wt=new B(new he(.035,.21,.42),r);wt.position.set(Dt,.22,-2.27),e.add(wt)}for(const Dt of[-.53,-.4,.4,.53]){const wt=new B(new fe(.052,.058,.16,14,1,!0),f);wt.rotation.x=Math.PI/2,wt.position.set(Dt,.33,-2.33),e.add(wt);const qt=new B(new Mo(.048,14),a);qt.rotation.y=Math.PI,qt.position.set(Dt,.33,-2.395),e.add(qt)}const gt=new B(new Me(1.84,.065,.44,3,.028),n);gt.position.set(0,1.165,-2.02),gt.rotation.x=.11,gt.castShadow=!0,e.add(gt);const le=new B(new Me(1.8,.03,.05,2,.012),r);le.position.set(0,1.2,-2.235),e.add(le);for(const Dt of[-1,1]){const wt=new B(new Me(.055,.22,.54,2,.022),r);wt.position.set(Dt*.93,1.145,-2.03),e.add(wt);const qt=new B(new Me(.075,.25,.22,2,.025),r);qt.position.set(Dt*.57,1.03,-2),qt.rotation.x=-.12,e.add(qt)}const tt=new B(new Me(.02,.07,.26,2,.01),m);tt.position.set(-.947,.81,.75),e.add(tt);const Ct=tt.clone();Ct.position.x=.947,e.add(Ct);const Gt=[],Kt=(Dt,wt,qt,se)=>{const nt=new Ge;nt.position.set(Dt*.88,g,qt);const ct=new Ge;nt.add(ct);const lt=new Ge;ct.add(lt);const Ot=new ci(g*.79,g*.21,14,32);Ot.rotateY(Math.PI/2),Ot.scale(se/(g*.42),1,1);const Et=new B(Ot,l);Et.castShadow=!0,lt.add(Et);const ue=new B(new fe(.28,.28,se*.62,24,1,!0),u);ue.rotation.z=Math.PI/2,lt.add(ue);const Zt=Dt*(se/2-.035),xe=new B(new fe(.255,.255,.03,24),new Bt({color:9343641,roughness:.35,metalness:.9}));xe.rotation.z=Math.PI/2,xe.position.x=Dt*(se/2-.12),lt.add(xe);const Te=new B(new Me(.07,.17,.1,2,.025),h);Te.position.set(Dt*(se/2-.105),.13,-.1),lt.add(Te);const be=new B(new ci(.292,.02,8,32),c);be.rotation.y=Math.PI/2,be.position.x=Zt,lt.add(be);for(let ve=0;ve<7;ve++){const Fe=ve/7*Math.PI*2,St=new Ge;St.rotation.x=Fe;for(const tn of[-.017,.017]){const Qt=new B(new Me(.034,.265,.036,2,.012),c);Qt.position.set(Zt,.155,tn),St.add(Qt)}lt.add(St)}const N=new B(new fe(.075,.085,.06,18),c);N.rotation.z=Math.PI/2,N.position.x=Zt+Dt*.012,lt.add(N);const Ze=new B(new fe(.04,.04,.02,14),m);Ze.rotation.z=Math.PI/2,Ze.position.x=Zt+Dt*.045,lt.add(Ze),t.add(nt),Gt.push({pivot:nt,steer:ct,spin:lt,isFront:wt})};Kt(-1,!0,S,.32),Kt(1,!0,S,.32),Kt(-1,!1,A,.37),Kt(1,!1,A,.37);const It={tailMat:d,headMat:p},jt=2.1;return{root:t,body:e,wheels:Gt,paintMaterial:n,paintDarkMaterial:s,brakeTargets:It,setPaint(Dt){n.color.set(Dt),s.color.set(Dt).multiplyScalar(.55)},setBraking(Dt){d.emissiveIntensity=Dt?5.2:jt},updateVisual({speed:Dt=0,steer:wt=0,roll:qt=0,pitch:se=0,braking:nt=!1,dt:ct=1/60}={}){for(const lt of Gt)lt.isFront&&(lt.steer.rotation.y=wt*.48),lt.spin.rotation.x+=Dt/g*ct;e.rotation.z=Vn.lerp(e.rotation.z,qt,.12),e.rotation.x=Vn.lerp(e.rotation.x,se,.1),e.position.y=Vn.lerp(e.position.y,se===0&&qt===0?0:.012,.1),d.emissiveIntensity=Vn.lerp(d.emissiveIntensity,nt?5.4:jt,.25)}}}const hf={sedan:{len:4.55,width:1.84,wheelR:.34,frontAxle:1.4,rearAxle:-1.38,track:.82,archR:.48,belt:[[-2.12,.27],[-2.26,.44],[-2.25,.78],[-2.1,.9],[-1.5,.93],[-.7,.925],[.15,.91],[.95,.88],[1.65,.8],[2.14,.7],[2.28,.54],[2.23,.34],[2.1,.24]],cabin:[[-1.48,.915],[-.98,1.29],[-.72,1.4],[.22,1.4],[.44,1.35],[1.02,.895],[-1.48,.875]],roof:{w:1.24,y:1.44,z:-.26,len:.92},glassW:1.48,bevel:.055,headY:.7,tailY:.82,seat:null},suv:{len:4.85,width:1.96,wheelR:.39,frontAxle:1.48,rearAxle:-1.46,track:.88,archR:.56,belt:[[-2.2,.32],[-2.36,.52],[-2.36,.98],[-2.2,1.08],[-1.2,1.08],[.4,1.06],[1.35,1],[2.05,.9],[2.3,.72],[2.34,.48],[2.2,.3],[2.1,.26]],cabin:[[-2.14,1.06],[-2.02,1.66],[-1.82,1.79],[.52,1.79],[.7,1.72],[1.34,1.05],[-2.14,1.02]],roof:{w:1.54,y:1.83,z:-.58,len:2.28},glassW:1.62,bevel:.06,headY:.9,tailY:1,seat:null,roofRails:!0},taxi:{len:4.55,width:1.84,wheelR:.34,frontAxle:1.4,rearAxle:-1.38,track:.82,archR:.48,taxi:!0,belt:[[-2.12,.27],[-2.26,.44],[-2.25,.78],[-2.1,.9],[-1.5,.93],[-.7,.925],[.15,.91],[.95,.88],[1.65,.8],[2.14,.7],[2.28,.54],[2.23,.34],[2.1,.24]],cabin:[[-1.48,.915],[-.98,1.29],[-.72,1.4],[.22,1.4],[.44,1.35],[1.02,.895],[-1.48,.875]],roof:{w:1.24,y:1.44,z:-.26,len:.92},glassW:1.48,bevel:.055,headY:.7,tailY:.82,seat:null},van:{len:5.15,width:2,wheelR:.38,frontAxle:1.6,rearAxle:-1.55,track:.9,archR:.55,belt:[[-2.38,.32],[-2.55,.5],[-2.55,1.05],[-2.42,1.12],[-1.2,1.12],[.6,1.1],[1.5,1.03],[2.2,.94],[2.42,.74],[2.46,.48],[2.32,.3],[2.2,.26]],cabin:[[-2.42,1.1],[-2.38,1.98],[-2.22,2.08],[1.05,2.02],[1.2,1.94],[1.52,1.08],[-2.42,1.06]],roof:{w:1.7,y:2.11,z:-.9,len:3},glassW:1.72,bevel:.06,headY:.92,tailY:1,seat:null,sidePanel:!0},classic:{len:5.05,width:1.94,wheelR:.355,frontAxle:1.62,rearAxle:-1.5,track:.86,archR:.5,classic:!0,belt:[[-2.42,.27],[-2.56,.44],[-2.55,.72],[-2.38,.84],[-1.6,.88],[-.7,.88],[.1,.87],[.95,.84],[1.75,.79],[2.32,.68],[2.48,.52],[2.4,.32],[2.25,.23]],cabin:[[-1.5,.865],[-1.08,1.24],[-.86,1.35],[.16,1.35],[.34,1.3],[.96,.85],[-1.5,.83]],roof:{w:1.34,y:1.39,z:-.36,len:1.02},glassW:1.52,bevel:.055,headY:.67,tailY:.76,seat:null,whiteWall:!0,chromeBumpers:!0}};let dl={};function U_(i,t){const e=`${i.toFixed(2)}_${t.toFixed(2)}`;if(!dl[e]){const n=new ci(t*.8,t*.2,10,22);n.rotateY(Math.PI/2),n.scale(i/(t*.4),1,1),dl[e]=n}return dl[e]}const df=new Bt({map:A_(),roughness:.42,metalness:.55}),F_=new Bt({color:855311,roughness:.92}),O_=new ar({color:725529,roughness:.06,metalness:.4,clearcoat:1,envMapIntensity:1.4}),Js=new Bt({color:921361,roughness:.65,metalness:.15}),qa=new Bt({color:14014942,roughness:.14,metalness:1,envMapIntensity:1.4}),pf=new Bt({color:16774880,emissive:16772552,emissiveIntensity:1.3,roughness:.3}),B_=new Bt({color:3998981,emissive:16719122,emissiveIntensity:1.7,roughness:.35}),z_=vi({text:"TAXI",w:256,h:128,bg:"#ffe27a",color:"#151515",font:'900 92px "Arial Narrow", Impact, sans-serif'});function k_(i="sedan",t="#d9d9d9"){const e=hf[i]||hf.sedan,n=new Ge,s=new Ge;n.add(s);const r=new ar({color:t,metalness:.55,roughness:.32,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.15}),a=e.chromeBumpers?qa:Js,o=Th(e.belt,{frontAxle:e.frontAxle,rearAxle:e.rearAxle,wheelR:e.wheelR,archR:e.archR,floorY:.24}),l=new B(mo(o,e.width-e.bevel*2,e.bevel,3),r);l.castShadow=!0,l.receiveShadow=!0,s.add(l);const c=new B(mo(e.cabin,e.glassW,.04,2),O_);c.castShadow=!0,s.add(c);const u=e.roof,f=new B(new Me(u.w,.07,u.len,2,.035),r);if(f.position.set(0,u.y,u.z),f.castShadow=!0,s.add(f),e.roofRails)for(const M of[-1,1]){const P=new B(new Me(.06,.06,u.len*.86,2,.025),Js);P.position.set(M*(u.w/2-.1),u.y+.065,u.z),s.add(P)}if(e.sidePanel)for(const M of[-1,1]){const P=new B(new he(.02,1.15,.035),Js);P.position.set(M*(e.width/2+.002),1.15,.25),s.add(P);const R=P.clone();R.position.z=-.85,s.add(R);const I=new B(new Me(.035,.05,.24,2,.02),qa);I.position.set(M*(e.width/2+.02),1.18,0),s.add(I)}const h=e.len/2-.01,d=-e.len/2+.01,p=new B(new Me(e.width*.93,e.chromeBumpers?.16:.2,.24,2,.06),a);p.position.set(0,e.chromeBumpers?.46:.36,h-.04),s.add(p);const v=new B(new Me(e.width*.93,e.chromeBumpers?.16:.2,.22,2,.06),a);v.position.set(0,e.chromeBumpers?.46:.36,d+.02),s.add(v);const m=new B(new Me(e.width*.42,.17,.06,2,.03),Js);m.position.set(0,e.headY-.12,h+.035),s.add(m);for(const M of[-1,1]){const P=new B(new Me(.4,.11,.07,2,.03),e.classic?qa:pf);if(P.position.set(M*e.width*.31,e.headY,h+.035),s.add(P),e.classic){const I=new B(new Me(.32,.07,.03,2,.02),pf);I.position.set(M*e.width*.31,e.headY,h+.08),s.add(I)}const R=new B(new Me(e.classic?.46:.4,e.classic?.1:.14,.06,2,.03),B_);R.position.set(M*e.width*.3,e.tailY,d-.02),s.add(R)}const g=new B(new ke(.42,.14),new Bt({map:Eh(i==="taxi"?"LA TAXI":"CALIFORNIA"),roughness:.6}));if(g.position.set(0,e.classic?.47:.5,d-.135),g.rotation.y=Math.PI,s.add(g),e.taxi){const M=new B(new Me(.62,.2,.26,2,.06),new Bt({color:16769146,emissive:16765286,emissiveIntensity:.6,roughness:.4}));M.position.set(0,1.57,-.15),s.add(M);for(const P of[1,-1]){const R=new B(new ke(.44,.18),new ze({map:z_,toneMapped:!0}));R.position.set(0,1.57,-.15+P*.135),P<0&&(R.rotation.y=Math.PI),s.add(R)}for(const P of[-1,1]){const R=new B(new he(.012,.14,2.4),Js);R.position.set(P*(e.width/2+.002),.7,0),s.add(R)}}const S=new B(new fe(.045,.05,.18,8),Js);S.rotation.x=Math.PI/2,S.position.set(-e.width*.28,.22,d-.03),s.add(S);const A=i==="suv"||i==="van"?.26:.23,_=U_(A,e.wheelR),E=[],w=new fe(e.wheelR*.98,e.wheelR*.98,.045,20);w.rotateZ(Math.PI/2);const x=[[e.frontAxle,!0],[e.rearAxle,!1]];for(const[M,P]of x)for(const R of[-1,1]){const I=new Ge;I.position.set(R*e.track,e.wheelR,M);const O=new Ge;I.add(O);const D=new Ge;O.add(D);const z=new B(_,F_);z.castShadow=!0,D.add(z);const V=new B(w,[qa,df,df]);if(V.position.x=R*(A*.14),D.add(V),e.whiteWall){const j=new B(new ci(e.wheelR*.72,.035,8,24),new Bt({color:15855592,roughness:.8}));j.rotation.y=Math.PI/2,j.position.x=R*(A*.42),D.add(j)}n.add(I),E.push({spin:D,steer:O,isFront:P})}return{root:n,type:i,def:e,wheels:E,setBraking(){},updateVisual({speed:M=0,steer:P=0,dt:R=1/60}={}){for(const I of E)I.isFront&&(I.steer.rotation.y=P*.4),I.spin.rotation.x+=M/e.wheelR*R}}}const ti=Vn.clamp,mf=Vn.lerp,ei={wheelbase:2.72,maxSpeed:68,reverseMax:13,engineAccel:16.5,brakeDecel:30,reverseAccel:9,aeroDrag:85e-5};class H_{constructor(t){this.spawn={...t},this.reset()}reset(t=this.spawn){this.x=t.x,this.z=t.z,this.heading=t.heading,this.vx=0,this.vz=0,this.steer=0,this.steerTarget=0,this.throttle=0,this.brake=0,this.handbrake=!1,this.braking=!1,this.vLong=0,this.vLat=0,this.yawRate=0,this.speedMs=0,this.speedMph=0,this.driftAngle=0,this.isDrifting=!1,this.accelLong=0,this.wheelSpin=0,this.impact=0,this.collided=!1,this._lastLong=0}forward(){return{x:Math.sin(this.heading),z:Math.cos(this.heading)}}right(){return{x:-Math.cos(this.heading),z:Math.sin(this.heading)}}step(t,e,n){t=Math.min(t,1/30);const s=ti(e.steer||0,-1,1),a=(s===0||Math.sign(s)!==Math.sign(this.steerTarget)?9.5:7)*t;this.steer+=ti(s-this.steer,-a,a),this.steerTarget=s;const o=ti(e.throttle||0,0,1),l=ti(e.brake||0,0,1),c=!!e.handbrake;this.throttle=o,this.brake=l,this.handbrake=c;let u=Math.sin(this.heading),f=Math.cos(this.heading),h=-Math.cos(this.heading),d=Math.sin(this.heading),p=this.vx*u+this.vz*f,v=this.vx*h+this.vz*d;const m=p;let g=0;if(l>.02&&(p>.6?g-=l*ei.brakeDecel:p>-13&&(g-=l*ei.reverseAccel*(1-ti(-p/ei.reverseMax,0,1)*.8))),o>.02)if(p<-.6)g+=o*ei.brakeDecel*.8;else{const bt=ti(p/ei.maxSpeed,0,1);g+=o*ei.engineAccel*(1-bt*bt)*(c?.78:1)}o<.02&&l<.02&&(g-=Math.sign(p)*Math.min(Math.abs(p)/t,1.4+Math.abs(p)*.045)),c&&(g-=Math.sign(p)*Math.min(Math.abs(p)/t,4.6)),g-=Math.sign(p)*p*p*ei.aeroDrag,p+=g*t,Math.abs(p)<.06&&o<.02&&(p=0),p>ei.maxSpeed&&(p=ei.maxSpeed),p<-13&&(p=-13),this.braking=l>.05&&m>.4||c;const S=Math.abs(p),A=ti(S/55,0,1);let _=mf(.52,.09,Math.pow(A,.8));c&&(_*=1.12);let E=p/ei.wheelbase*Math.tan(this.steer*_);const w=23+5*(1-A),M=(c?46:w)/Math.max(S,1.8);E=ti(E,-M,M),c&&(E*=1.16);const P=1-Math.exp(-t*(c?8.5:11));this.yawRate+=(E-this.yawRate)*P;const R=ti(S/1.2,0,1);this.yawRate*=R>0?1:0,this.heading+=this.yawRate*t*R,this.heading>Math.PI&&(this.heading-=Math.PI*2),this.heading<-Math.PI&&(this.heading+=Math.PI*2),u=Math.sin(this.heading),f=Math.cos(this.heading),h=-Math.cos(this.heading),d=Math.sin(this.heading);const I=this.yawRate*t*R,O=Math.cos(I),D=Math.sin(I);let z=p*O-v*D;const V=p*D+v*O,j=mf(10.5,6.4,A),rt=V*Math.exp(-(c?1.1:j)*t);z*=1-Math.min(.4,Math.abs(V)*.008*t*60),this.vx=u*z+h*rt,this.vz=f*z+d*rt,this.vLong=z,this.vLat=rt,this.accelLong=(z-m)/t,this.x+=this.vx*t,this.z+=this.vz*t,this.impact=0,this.collided=!1,this.resolveStaticCollisions(n),this.resolveWorldBounds();const K=Math.sin(this.heading),st=Math.cos(this.heading);this.vLong=this.vx*K+this.vz*st,this.vLat=this.vx*-Math.cos(this.heading)+this.vz*Math.sin(this.heading),this.speedMs=Math.hypot(this.vx,this.vz),this.speedMph=this.speedMs*2.236936,this.driftAngle=Math.atan2(this.vLat,Math.max(Math.abs(this.vLong),.4)),this.isDrifting=this.speedMs>7.5&&Math.abs(this.driftAngle)>.17&&(c||Math.abs(this.driftAngle)>.24),this.wheelSpin+=this.vLong/.4*t}resolveStaticCollisions(t){const n=[1.42,0,-1.42];for(let s=0;s<2;s++){let r=!1;const a=Math.sin(this.heading),o=Math.cos(this.heading);for(const l of n){const c=this.x+a*l,u=this.z+o*l;for(const f of t){if(c<f.minX-.84||c>f.maxX+.84||u<f.minZ-.84||u>f.maxZ+.84)continue;const h=ti(c,f.minX,f.maxX),d=ti(u,f.minZ,f.maxZ);let p=c-h,v=u-d,m=Math.hypot(p,v),g=.84-m;if(g<=0)continue;if(m<1e-5){const A=c-f.minX,_=f.maxX-c,E=u-f.minZ,w=f.maxZ-u,x=Math.min(A,_,E,w);x===A?(p=-1,v=0,g=A+.84):x===_?(p=1,v=0,g=_+.84):x===E?(p=0,v=-1,g=E+.84):(p=0,v=1,g=w+.84)}else p/=m,v/=m;this.x+=p*g,this.z+=v*g;const S=this.vx*p+this.vz*v;if(S<0){const A=-S,_=.12,E=this.vx-S*p,w=this.vz-S*v,x=1-Math.min(.35,A*.03);this.vx=E*x+p*(-S*_),this.vz=w*x+v*(-S*_),A>this.impact&&(this.impact=A),this.vx*=.86,this.vz*=.86;const M=a*l,P=o*l,R=M*v-P*p;this.heading+=ti(R*A*.012,-.09,.09)*-1,this.yawRate*=.55,this.collided=!0,r=!0}}}if(!r)break}}resolveWorldBounds(){const t=n=>{this.vx*n>0&&(this.vx=0)},e=n=>{this.vz*n>0&&(this.vz=0)};if(this.x>Li.maxX&&(this.x=Li.maxX,t(1)),this.z>Li.maxZ&&(this.z=Li.maxZ,e(1)),this.z<Li.minZ&&(this.z=Li.minZ,e(-1)),this.x<lc){const n=this.z-Zn,s=10;Math.abs(n)<=s+.35?(n>s&&(this.z=Zn+s,e(1)),n<-s&&(this.z=Zn-s,e(-1)),this.x<-760&&(this.x=-760,t(-1))):this.x<af&&(this.x=af,t(-1))}}}const G_=[{type:"taxi",axis:"x",road:55,dir:-1,offset:-6.4,start:-132,speed:10.2,color:"#f4c430"},{type:"sedan",axis:"x",road:55,dir:1,offset:6.4,start:-640,speed:9.4,color:"#e7e4dc"},{type:"sedan",axis:"x",road:55,dir:1,offset:2.3,start:-180,speed:11.4,color:"#2b4d6f"},{type:"suv",axis:"x",road:-55,dir:-1,offset:-2.3,start:310,speed:11,color:"#23262b"},{type:"van",axis:"x",road:-55,dir:1,offset:2.3,start:-280,speed:9.8,color:"#e8e3d8"},{type:"classic",axis:"x",road:165,dir:-1,offset:-6.4,start:110,speed:8.8,color:"#6e2c8f"},{type:"sedan",axis:"x",road:-165,dir:1,offset:2.3,start:-310,speed:12,color:"#b7342a"},{type:"taxi",axis:"x",road:-385,dir:1,offset:6.4,start:-230,speed:10,color:"#f4c430"},{type:"suv",axis:"z",road:0,dir:-1,offset:2.3,start:44,speed:9.2,color:"#e9e7e2"},{type:"classic",axis:"z",road:0,dir:-1,offset:6.4,start:20,speed:8.2,color:"#1c7a86"},{type:"sedan",axis:"z",road:-440,dir:1,offset:-2.3,start:-250,speed:10.4,color:"#c9ccd1"},{type:"suv",axis:"z",road:-440,dir:-1,offset:2.3,start:205,speed:9.6,color:"#3e5c46"},{type:"sedan",axis:"z",road:330,dir:1,offset:-6.4,start:-340,speed:11.6,color:"#d8d5cf"},{type:"taxi",axis:"x",road:275,dir:-1,offset:-2.3,start:380,speed:11.8,color:"#f4c430"},{type:"van",axis:"x",road:385,dir:1,offset:6.4,start:180,speed:10,color:"#c7d1dc"},{type:"sedan",axis:"z",road:110,dir:-1,offset:6.4,start:280,speed:12.2,color:"#7a2f2a"}];class V_{constructor(t){this.scene=t,this.cars=[];for(const e of G_){const n=k_(e.type,e.color),s=e.axis==="x",r=e.road+e.offset;let a;s?a=e.dir>0?Math.PI/2:-Math.PI/2:a=e.dir>0?0:Math.PI;const o=s?e.road===55?-748:-512:-516,l=s?566:524,c={...e,car:n,laneCoord:r,heading:a,pos:e.start,min:o,max:l,curSpeed:e.speed,pause:0,x:0,z:0,fx:0,fz:0};this.computePos(c),n.root.position.set(c.x,.036,c.z),n.root.rotation.y=a,t.add(n.root),this.cars.push(c)}}computePos(t){t.axis==="x"?(t.x=t.pos,t.z=t.laneCoord,t.fx=Math.sign(t.dir),t.fz=0):(t.x=t.laneCoord,t.z=t.pos,t.fx=0,t.fz=Math.sign(t.dir))}update(t,e,n=0){for(let s=0;s<this.cars.length;s++){const r=this.cars[s];if(r.pause>0)r.pause-=t,r.curSpeed=Vn.lerp(r.curSpeed,0,.2);else{const a=e.x-r.x,o=e.z-r.z,l=a*r.fx+o*r.fz,c=Math.abs(a*-r.fz+o*r.fx);let u=r.speed;l>0&&l<12&&c<2.8&&(u=.6);for(let f=0;f<this.cars.length;f++){if(s===f)continue;const h=this.cars[f];if(h.axis!==r.axis||Math.abs(h.laneCoord-r.laneCoord)>1)continue;const d=(h.x-r.x)*r.fx+(h.z-r.z)*r.fz;d>0&&d<14&&(u=Math.min(u,h.curSpeed*.82))}if(r.curSpeed+=(u-r.curSpeed)*Math.min(1,t*2.4),r.pos+=r.dir*r.curSpeed*t,r.pos>r.max){const f=r.min,h=r.axis==="x"?f:r.laneCoord,d=r.axis==="x"?r.laneCoord:f;Math.hypot(e.x-h,e.z-d)>75?r.pos=f:r.pos=r.max}else if(r.pos<r.min){const f=r.max,h=r.axis==="x"?f:r.laneCoord,d=r.axis==="x"?r.laneCoord:f;Math.hypot(e.x-h,e.z-d)>75?r.pos=f:r.pos=r.min}}this.computePos(r),r.car.root.position.set(r.x,.036,r.z),r.car.root.rotation.y=r.heading,r.car.updateVisual({speed:r.curSpeed,steer:0,dt:t})}}collidePlayer(t){let e=0;const n=t.x,s=t.z;for(const r of this.cars){const a=n-r.x,o=s-r.z,l=Math.hypot(a,o),c=2.45;if(l>=c)continue;let u=a/(l||1),f=o/(l||1);l<1e-4&&(u=1,f=0);const h=c-l;t.x+=u*h,t.z+=f*h;const d=r.fx*r.curSpeed,p=r.fz*r.curSpeed,v=t.vx-d,m=t.vz-p,g=v*u+m*f;if(g<0){const S=-g;t.vx-=1.25*g*u,t.vz-=1.25*g*f,t.vx*=.7,t.vz*=.7,S>t.impact&&(t.impact=S),t.collided=!0,t.yawRate+=(Math.random()-.5)*Math.min(1.2,S*.08),e=Math.max(e,S)}r.pause=Math.max(r.pause,1.6),r.curSpeed*=.5}return e}}class W_{constructor(){this.ctx=null,this.enabled=!0,this.started=!1,this.nodes=null,this.skidGain=0}init(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createGain();n.gain.value=this.enabled?.55:0,n.connect(e.destination),this.master=n;const s=e.createGain();s.gain.value=0;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=420,r.Q.value=1.2;const a=e.createOscillator();a.type="sawtooth",a.frequency.value=55;const o=e.createOscillator();o.type="square",o.frequency.value=27.5;const l=e.createGain();l.gain.value=.35,a.connect(r),o.connect(l),l.connect(r),r.connect(s),s.connect(n),a.start(),o.start();const c=e.sampleRate*2,u=e.createBuffer(1,c,e.sampleRate),f=u.getChannelData(0);let h=0;for(let S=0;S<c;S++){const A=Math.random()*2-1;h=(h+.04*A)/1.04,f[S]=h*3.2}const d=e.createBufferSource();d.buffer=u,d.loop=!0;const p=e.createBiquadFilter();p.type="bandpass",p.frequency.value=1600,p.Q.value=2.2;const v=e.createGain();v.gain.value=0,d.connect(p),p.connect(v),v.connect(n),d.start();const m=e.createOscillator();m.type="triangle",m.frequency.value=920;const g=e.createGain();g.gain.value=0,m.connect(g),g.connect(n),m.start(),this.nodes={engGain:s,engFilter:r,osc1:a,osc2:o,skidGain:v,skidFilter:p,squeal:m,squealGain:g},this.started=!0}catch{this.started=!1}}setEnabled(t){this.enabled=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?.55:0,this.ctx.currentTime,.05)}update({rpm:t=.25,throttle:e=0,speed:n=0,drifting:s=!1,handbrake:r=!1,active:a=!0,dt:o=.016}){if(!this.started||!this.nodes||!this.ctx)return;const l=this.ctx.currentTime,c=this.nodes;if(!a||!this.enabled){c.engGain.gain.setTargetAtTime(0,l,.08),c.skidGain.gain.setTargetAtTime(0,l,.08),c.squealGain.gain.setTargetAtTime(0,l,.08);return}const u=48+t*155+n*.45;c.osc1.frequency.setTargetAtTime(u,l,.04),c.osc2.frequency.setTargetAtTime(u*.5,l,.04),c.engFilter.frequency.setTargetAtTime(300+e*620+t*500,l,.08),c.engGain.gain.setTargetAtTime(.085+e*.075+t*.035,l,.08);const f=s&&n>6?1:0,h=f?.25+Math.min(.35,Math.abs(n)*.006):r&&n>3?.12:0;c.skidGain.gain.setTargetAtTime(h,l,.06),c.skidFilter.frequency.setTargetAtTime(1200+n*12,l,.1),c.squealGain.gain.setTargetAtTime(f?.035+Math.min(.05,Math.abs(n)*.001):0,l,.07),c.squeal.frequency.setTargetAtTime(780+n*9,l,.1)}chime(t=!1){if(!(!this.started||!this.ctx||!this.enabled))try{const e=this.ctx,n=e.currentTime;(t?[523.25,659.25,783.99,1046.5]:[783.99,1046.5]).forEach((r,a)=>{const o=e.createOscillator(),l=e.createGain();o.type="triangle",o.frequency.setValueAtTime(r,n+a*.09),l.gain.setValueAtTime(1e-4,n+a*.09),l.gain.exponentialRampToValueAtTime(.16,n+a*.09+.015),l.gain.exponentialRampToValueAtTime(1e-4,n+a*.09+.42),o.connect(l),l.connect(this.master),o.start(n+a*.09),o.stop(n+a*.09+.5)})}catch{}}thud(t=.5){if(!(!this.started||!this.ctx||!this.enabled))try{const e=this.ctx,n=e.currentTime,s=e.createOscillator(),r=e.createGain();s.type="sine",s.frequency.setValueAtTime(95+t*50,n),s.frequency.exponentialRampToValueAtTime(38,n+.22),r.gain.setValueAtTime(Math.min(.6,.18+t*.05),n),r.gain.exponentialRampToValueAtTime(.001,n+.26),s.connect(r),r.connect(this.master),s.start(n),s.stop(n+.3)}catch{}}}const pn=Vn.clamp,no=Vn.lerp,zt=i=>document.getElementById(i),Kn=zt("app"),X_=zt("scene");function pl(){return new Promise(i=>requestAnimationFrame(()=>i()))}function ys(i){return Math.round(i).toLocaleString("en-US")}const Ah="sunset-drive-la-v1",ml={steer:"wheel",paint:"sunset",quality:"high",audio:!0,bestDrift:0,score:0,discovered:[],bonus:!1};function q_(){try{const i=localStorage.getItem(Ah);if(!i)return{...ml,discovered:[]};const t=JSON.parse(i),e={...ml,...t};return["wheel","buttons"].includes(e.steer)||(e.steer="wheel"),rs.some(n=>n.id===e.paint)||(e.paint="sunset"),or[e.quality]||(e.quality="high"),Array.isArray(e.discovered)||(e.discovered=[]),e.discovered=e.discovered.filter(n=>ns.some(s=>s.id===n)),e.bestDrift=Number(e.bestDrift)||0,e.score=Number(e.score)||0,e.audio=e.audio!==!1,e.bonus=!!e.bonus,e}catch{return{...ml,discovered:[]}}}const Qi=q_(),qe={steer:Qi.steer,paint:Qi.paint,quality:Qi.quality,audio:Qi.audio},sn={bestDrift:Qi.bestDrift,score:Qi.score,discovered:new Set(Qi.discovered),bonus:Qi.bonus};function Ts(){try{localStorage.setItem(Ah,JSON.stringify({...qe,bestDrift:sn.bestDrift,score:sn.score,discovered:[...sn.discovered],bonus:sn.bonus}))}catch{}}let zn="loading";const On=[],Eo={settings:"settings-overlay",pause:"pause-overlay",map:"map-overlay"};let Fn,Ni,We,nn,fi,go,q,mn,Hi=0,gl=0;const Pe={active:!1,score:0,mult:1,time:0,hold:0,bankedTimer:0,bankPts:0,bankMult:1};let Wr=0,ji=0,Ya=0,xo="";const Fi=new F,bs=new F,Nr=new F,gf=new F;function Y_(){Fn=new i_({canvas:X_,antialias:!0,powerPreference:"high-performance",stencil:!1}),Fn.toneMapping=pc,Fn.toneMappingExposure=1.04,Fn.outputColorSpace=Un,Fn.shadowMap.enabled=!0,Fn.shadowMap.type=Br,Ni=new Xf,We=new li(56,16/9,.3,2600),We.position.set(bn.x+8,2,bn.z),Oc()}function Oc(){if(!Fn)return;const i=or[qe.quality]||or.high,t=Math.min(window.devicePixelRatio||1,i.pixelRatio);Fn.setPixelRatio(t);const e=Kn.clientWidth||window.innerWidth,n=Kn.clientHeight||window.innerHeight;if(Fn.setSize(e,n,!1),We&&(We.aspect=e/n,We.updateProjectionMatrix()),nn&&nn.sun){const s=i.shadow;nn.sun.shadow.mapSize.x!==s&&(nn.sun.shadow.mapSize.set(s,s),nn.sun.shadow.map&&(nn.sun.shadow.map.dispose(),nn.sun.shadow.map=null))}}function Rh(){Fn&&(Oc(),Wh(),On.includes("map")&&Xh())}Kn.addEventListener("scroll",()=>{Kn.scrollTop!==0&&(Kn.scrollTop=0),Kn.scrollLeft!==0&&(Kn.scrollLeft=0)});window.addEventListener("resize",Rh);window.addEventListener("orientationchange",()=>setTimeout(Rh,200));const vn={gas:!1,brake:!1,drift:!1,left:!1,right:!1},un={gas:!1,brake:!1,drift:!1,left:!1,right:!1},uc=Math.PI*.72,Je={angle:0,dragging:!1,pointerId:null,startPointer:0,startAngle:0,visual:999},di=zt("steering-wheel"),Z_=zt("wheel-rotor"),$_=di,Bc=zt("btn-left"),zc=zt("btn-right"),Ch=zt("btn-gas"),Ph=zt("btn-brake"),Lh=zt("btn-drift");function K_(){const i=(vn.left?1:0)-(vn.right?1:0);return i!==0?i:qe.steer==="buttons"?(un.left?1:0)-(un.right?1:0):pn(-Je.angle/uc,-1,1)}function J_(){return{throttle:vn.gas||un.gas?1:0,brake:vn.brake||un.brake?1:0,handbrake:!!(vn.drift||un.drift),steer:K_()}}function na(i,t,e,n={}){if(!i)return;const s=a=>{if(!(a.button!==void 0&&a.button!==0&&a.pointerType==="mouse")){a.preventDefault();try{i.setPointerCapture(a.pointerId)}catch{}i.classList.add("held"),mn?.init(),t(a)}},r=a=>{if(a&&a.pointerId!==void 0&&i.hasPointerCapture?.(a.pointerId))try{i.releasePointerCapture(a.pointerId)}catch{}i.classList.remove("held"),e(a)};i.addEventListener("pointerdown",s),i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),i.addEventListener("lostpointercapture",()=>{i.classList.remove("held"),e()}),i.addEventListener("contextmenu",a=>a.preventDefault())}na(Ch,()=>{un.gas=!0},()=>{un.gas=!1});na(Ph,()=>{un.brake=!0},()=>{un.brake=!1});na(Lh,()=>{un.drift=!0},()=>{un.drift=!1});na(Bc,()=>{un.left=!0},()=>{un.left=!1});na(zc,()=>{un.right=!0},()=>{un.right=!1});function Ih(i){const t=$_.getBoundingClientRect();return{cx:t.left+t.width/2,cy:t.top+t.height/2}}di.addEventListener("pointerdown",i=>{if(qe.steer!=="wheel")return;i.preventDefault(),mn?.init();try{di.setPointerCapture(i.pointerId)}catch{}const{cx:t,cy:e}=Ih();Je.dragging=!0,Je.pointerId=i.pointerId,Je.startPointer=Math.atan2(i.clientY-e,i.clientX-t),Je.startAngle=Je.angle,di.classList.add("grabbing")});di.addEventListener("pointermove",i=>{if(!Je.dragging||i.pointerId!==Je.pointerId)return;i.preventDefault();const{cx:t,cy:e}=Ih();let s=Math.atan2(i.clientY-e,i.clientX-t)-Je.startPointer;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;Je.angle=pn(Je.startAngle+s,-uc,uc)});const kc=i=>{i&&i.pointerId!==void 0&&Je.pointerId!==null&&i.pointerId!==Je.pointerId||(Je.dragging=!1,Je.pointerId=null,di.classList.remove("grabbing"))};di.addEventListener("pointerup",kc);di.addEventListener("pointercancel",kc);di.addEventListener("lostpointercapture",kc);di.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("keydown",i=>{const t=i.code;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&i.preventDefault(),!i.repeat)switch(t){case"KeyW":case"ArrowUp":vn.gas=!0,mn?.init();break;case"KeyS":case"ArrowDown":vn.brake=!0,mn?.init();break;case"KeyA":case"ArrowLeft":vn.left=!0,mn?.init();break;case"KeyD":case"ArrowRight":vn.right=!0,mn?.init();break;case"Space":vn.drift=!0,mn?.init();break;case"Enter":zn==="landing"&&On.length===0&&Gc();break;case"KeyM":zn==="playing"&&(On.includes("map")?os("map"):On.length===0&&as("map"));break;case"Escape":On.length>0?os():zn==="playing"&&as("pause");break;case"KeyR":zn==="playing"&&On.length===0&&nS();break}});window.addEventListener("keyup",i=>{switch(i.code){case"KeyW":case"ArrowUp":vn.gas=!1;break;case"KeyS":case"ArrowDown":vn.brake=!1;break;case"KeyA":case"ArrowLeft":vn.left=!1;break;case"KeyD":case"ArrowRight":vn.right=!1;break;case"Space":vn.drift=!1;break}});function ia(){vn.gas=vn.brake=vn.drift=vn.left=vn.right=!1,un.gas=un.brake=un.drift=un.left=un.right=!1,Je.dragging=!1,Je.pointerId=null,di.classList.remove("grabbing"),[Ch,Ph,Lh,Bc,zc].forEach(i=>i?.classList.remove("held"))}window.addEventListener("blur",ia);document.addEventListener("visibilitychange",()=>{document.hidden&&ia()});function as(i){if(On.includes(i)||(i==="pause"||i==="map")&&zn!=="playing")return;On.push(i);const t=zt(Eo[i]);t&&t.classList.remove("hidden"),i==="pause"&&Nh(),i==="map"&&Xh(),ia()}function os(i){let t=i;if(t||(t=On[On.length-1]),!t)return;const e=On.lastIndexOf(t);e>=0&&On.splice(e,1);const n=zt(Eo[t]);n&&n.classList.add("hidden"),t==="settings"&&Ao()}function Dh(){[...On].forEach(i=>{const t=zt(Eo[i]);t&&t.classList.add("hidden")}),On.length=0,Ao()}function Q_(){return zn==="playing"&&!On.some(i=>i==="pause"||i==="map")}function Nh(){const i=Fc(q.x,q.z);zt("pause-sub").textContent=`${i.name} · ${sn.discovered.size} of ${ns.length} icons found`,zt("pause-score").textContent=ys(sn.score),zt("pause-best").textContent=ys(sn.bestDrift),zt("pause-icons").textContent=`${sn.discovered.size}/${ns.length}`}function To(){zt("landing-best").textContent=ys(sn.bestDrift)}zt("landing-settings-btn").addEventListener("click",()=>as("settings"));zt("open-settings-btn").addEventListener("click",()=>as("settings"));zt("pause-settings-btn").addEventListener("click",()=>as("settings"));zt("settings-close").addEventListener("click",()=>os("settings"));zt("settings-done").addEventListener("click",()=>os("settings"));zt("pause-btn").addEventListener("click",()=>{zn==="playing"&&as("pause")});zt("resume-btn").addEventListener("click",()=>os("pause"));zt("map-btn").addEventListener("click",()=>{zn==="playing"&&as("map")});zt("restart-btn").addEventListener("click",()=>{Oh(),Dh(),Bh()});zt("quit-btn").addEventListener("click",()=>{Dh(),eS()});for(const[i,t]of Object.entries(Eo)){const e=zt(t);e.addEventListener("pointerdown",n=>{n.target===e&&i!=="pause"&&os(i)})}document.querySelectorAll("[data-close]").forEach(i=>{i.addEventListener("click",()=>os(i.dataset.close.replace("-overlay","")))});function j_(){const i=zt("paint-row");i.innerHTML="";for(const t of rs){const e=document.createElement("button");e.type="button",e.className="swatch",e.dataset.paint=t.id,e.style.background=`radial-gradient(circle at 35% 28%, rgba(255,255,255,0.55), transparent 42%), ${t.hex}`,e.title=t.name,e.setAttribute("aria-label",`Paint: ${t.name}`),e.addEventListener("click",()=>Uh(t.id)),i.appendChild(e)}}function Uh(i,t=!1){const e=rs.find(n=>n.id===i)||rs[0];qe.paint=e.id,fi?.setPaint(e.hex),document.querySelectorAll(".swatch").forEach(n=>n.classList.toggle("active",n.dataset.paint===e.id)),zt("paint-name").textContent=e.name,t||Ts()}function Fh(i,t=!1){["wheel","buttons"].includes(i)&&(qe.steer=i,document.querySelectorAll("[data-steer-setting]").forEach(e=>{e.classList.toggle("active",e.dataset.steerSetting===i)}),zt("steering-wheel").classList.toggle("hidden",i!=="wheel"),zt("steer-buttons").classList.toggle("hidden",i!=="buttons"),Je.angle=0,un.left=un.right=!1,Bc?.classList.remove("held"),zc?.classList.remove("held"),t||Ts())}function Hc(i,t=!1){qe.audio=i,mn?.setEnabled(i),i&&!t&&mn?.init(),zt("audio-switch").classList.toggle("on",i),zt("audio-switch").setAttribute("aria-checked",String(i)),zt("sound-btn").classList.toggle("sound-off",!i),zt("sound-btn").setAttribute("aria-label",i?"Mute sound":"Unmute sound"),t||Ts()}function tS(i,t=!1){or[i]&&(qe.quality=i,Oc(),zt("quality-switch").classList.toggle("on",i==="high"),zt("quality-switch").setAttribute("aria-checked",String(i==="high")),t||Ts())}function Ao(){document.querySelectorAll("[data-steer-setting]").forEach(t=>{t.classList.toggle("active",t.dataset.steerSetting===qe.steer)}),zt("steering-wheel").classList.toggle("hidden",qe.steer!=="wheel"),zt("steer-buttons").classList.toggle("hidden",qe.steer!=="buttons"),document.querySelectorAll(".swatch").forEach(t=>t.classList.toggle("active",t.dataset.paint===qe.paint));const i=rs.find(t=>t.id===qe.paint)||rs[0];zt("paint-name").textContent=i.name,zt("quality-switch").classList.toggle("on",qe.quality==="high"),zt("quality-switch").setAttribute("aria-checked",String(qe.quality==="high")),zt("audio-switch").classList.toggle("on",qe.audio),zt("audio-switch").setAttribute("aria-checked",String(qe.audio)),zt("sound-btn").classList.toggle("sound-off",!qe.audio),To()}document.querySelectorAll("[data-steer-setting]").forEach(i=>{i.addEventListener("click",()=>{mn?.init(),Fh(i.dataset.steerSetting)})});zt("quality-switch").addEventListener("click",()=>tS(qe.quality==="high"?"performance":"high"));zt("audio-switch").addEventListener("click",()=>Hc(!qe.audio));zt("sound-btn").addEventListener("click",()=>{mn?.init(),Hc(!qe.audio)});zt("reset-progress-btn").addEventListener("click",i=>{Oh();const t=i.currentTarget,e=t.textContent;t.textContent="Progress reset ✓",setTimeout(()=>{t.textContent=e},1600)});function Oh(){sn.score=0,sn.bestDrift=0,sn.discovered=new Set,sn.bonus=!1;for(const i of nn.landmarkGroups)i.collected=!1,i.group.visible=!0,i.group.scale.set(1,1,1);Ts(),sa(!0),Nh(),To()}function Gc(){mn?.init(),Bh()}function Bh(i){zn="playing",Kn.dataset.state="playing",zt("landing").classList.add("hidden"),zt("hud").classList.remove("hidden"),mn?.init(),q.reset(bn),Vc(),ia(),Je.angle=0,ji=0,Wr=0;const t=Math.sin(q.heading),e=Math.cos(q.heading);Fi.set(q.x-t*8.4,3.5,q.z-e*8.4),bs.set(q.x+t*3,1.05,q.z+e*3),We.position.copy(Fi),We.lookAt(bs),We.fov=56,We.updateProjectionMatrix(),xo="",sa(!0)}function eS(){zn="landing",Kn.dataset.state="landing",zt("hud").classList.add("hidden"),zt("landing").classList.remove("hidden"),q.reset(bn),Vc(),ia(),Je.angle=0,To(),Ao()}function nS(){if(!q)return;if(q.x<-452&&Math.abs(q.z-Zn)<18)q.x=pn(q.x,-750,-470),q.z=Zn-2.25,q.heading=-Math.PI/2;else{const e=[],n=Li.minZ+6,s=Li.maxZ-6,r=es+14,a=Li.maxX-6,o=f=>pn(f,n,s),l=f=>pn(f,r,a);for(const f of an)e.push({x:l(q.x),z:o(f-2.25),heading:-Math.PI/2}),e.push({x:l(q.x),z:o(f+2.25),heading:Math.PI/2});for(const f of Ve)f<es+12||(e.push({x:l(f-2.25),z:o(q.z),heading:0}),e.push({x:l(f+2.25),z:o(q.z),heading:Math.PI}));let c=null,u=1/0;for(const f of e){const h=Math.hypot(f.x-q.x,f.z-q.z);h<u&&(u=h,c=f)}c&&(q.x=c.x,q.z=c.z,q.heading=c.heading)}q.vx=0,q.vz=0,q.vLong=0,q.vLat=0,q.yawRate=0,q.steer=0,q.steerTarget=0,q.speedMs=0,q.speedMph=0,Vc();const i=Math.sin(q.heading),t=Math.cos(q.heading);Fi.set(q.x-i*8.4,3.5,q.z-t*8.4),bs.set(q.x+i*3,1.05,q.z+t*3),zh("TOW TRUCK","Back on the road","")}let xf=0;function zh(i,t,e){const n=zt("toast");zt("toast-kicker").textContent=i,zt("toast-title").textContent=t,zt("toast-reward").textContent=e||"",n.classList.add("show"),clearTimeout(xf),xf=setTimeout(()=>n.classList.remove("show"),3e3)}let vf=0,_f=0;function iS(){const i=zt("banner");i.classList.remove("hidden","leaving"),clearTimeout(vf),clearTimeout(_f),vf=setTimeout(()=>{i.classList.add("leaving"),_f=setTimeout(()=>i.classList.add("hidden"),650)},4200)}let Sf=0;function kh(i=.4){const t=zt("flash");t.style.opacity=String(pn(i,0,.9)),clearTimeout(Sf),Sf=setTimeout(()=>{t.style.opacity="0"},90)}function Vc(){Pe.active=!1,Pe.score=0,Pe.mult=1,Pe.time=0,Pe.hold=0,Pe.bankedTimer=0,zt("drift-meter").classList.remove("show","banked"),zt("drift-label").textContent="DRIFT"}function sS(i){i.collected||(i.collected=!0,sn.discovered.add(i.lm.id),i.group.visible=!1,fc(500),mn?.chime(sn.discovered.size>=ns.length),zh("ICON DISCOVERED",i.lm.name,"+$500"),kh(.28),sn.discovered.size>=ns.length&&!sn.bonus&&(sn.bonus=!0,fc(5e3),zt("banner-sub").textContent=`All ${ns.length} icons discovered · +$5,000 bonus`,iS(),mn?.chime(!0)),Ts(),sa(!0))}function fc(i){sn.score+=Math.round(i)}function rS(){let i=null,t=1/0;for(const e of nn.landmarkGroups){if(e.collected)continue;const n=Math.hypot(e.lm.x-q.x,e.lm.z-q.z);n<t&&(t=n,i=e)}return i?{entry:i,dist:t}:null}const aS=zt("rpm-arc"),ts={};function Cn(i,t){if(ts[i]===t)return;ts[i]=t;const e=zt(i);e&&(e.textContent=t)}const Za=[0,32,58,86,114,140,175];function sa(i=!1){if(i)for(const s of Object.keys(ts))delete ts[s];const t=sn.discovered.size;Cn("icon-count",`${t}/${ns.length}`),Cn("score-total",ys(sn.score)),Cn("best-drift",ys(sn.bestDrift));const e=rS();e?Cn("objective-hint",`Next: ${e.entry.lm.name} · ${Math.round(e.dist)} m`):Cn("objective-hint","All icons found — free roam");const n=Fc(q.x,q.z);if(n.id!==xo){xo=n.id,Cn("district-name",n.name);const s=document.querySelector(".district-pill");s&&zn==="playing"&&(s.classList.remove("bump"),s.offsetWidth,s.classList.add("bump"))}}function oS(i){const t=Math.round(q.speedMph);Cn("speed-value",String(t));let e="N",n=.1;if(q.vLong<-.4)e="R",n=pn(Math.abs(q.vLong)/ei.reverseMax,.12,1);else if(t<1&&q.throttle<.05)e="N",n=.1;else{let l=1;for(let h=1;h<Za.length-1;h++)t>=Za[h]&&(l=h+1);e=`D${l}`;const c=Za[l-1],u=Za[l],f=pn((t-c)/(u-c),0,1);n=pn(.18+f*.72+q.throttle*.09,.1,1)}const s=(100-n*100).toFixed(1);ts.rpm!==s&&(ts.rpm=s,aS.style.strokeDashoffset=s),Cn("gear-value",e);let r="CRUISE",a="";if(Wr>.05?(r="IMPACT",a="impact"):Pe.active?(r="DRIFTING",a="drift"):q.handbrake&&q.speedMs>3?(r="HANDBRAKE",a="drift"):q.braking?(r="BRAKING",a="brake"):q.speedMs>44?r="FLAT OUT":q.throttle>.1&&q.speedMs<55&&(r="ACCEL"),Cn("traction-label",r),ts.tractionCls!==a){ts.tractionCls=a;const l=zt("traction-label");l.className=`traction${a?" "+a:""}`}const o=zt("drift-meter");Pe.active?(o.classList.add("show"),o.classList.remove("banked"),Cn("drift-label","DRIFT"),Cn("drift-score",ys(Pe.score)),Cn("drift-mult",`x${Pe.mult.toFixed(1)}`),zt("drift-bar-fill").style.width=`${pn(Pe.time/4.5,0,1)*100}%`):Pe.bankedTimer>0?(o.classList.add("show","banked"),Cn("drift-label","BANKED"),Cn("drift-score",`+${ys(Pe.bankPts)}`),Cn("drift-mult",`x${Pe.bankMult.toFixed(1)}`),zt("drift-bar-fill").style.width="100%"):(o.classList.remove("show","banked"),Cn("drift-label","DRIFT"))}function lS(){if(Pe.score>=10){const i=Math.round(Pe.score);fc(i),Pe.bankPts=i,Pe.bankMult=Pe.mult,Pe.bankedTimer=1.25,i>sn.bestDrift&&(sn.bestDrift=i),Ts(),mn?.chime(!1)}Pe.active=!1,Pe.score=0,Pe.mult=1,Pe.time=0,Pe.hold=0}function cS(i){if(Pe.bankedTimer>0&&(Pe.bankedTimer=Math.max(0,Pe.bankedTimer-i)),q.isDrifting&&q.speedMs>7&&!q.collided){Pe.active=!0,Pe.time+=i,Pe.hold=0;const e=Math.abs(q.driftAngle),n=pn(1+e*2.4+q.speedMs*.008,1,5);Pe.mult+=(n-Pe.mult)*Math.min(1,i*3),Pe.score+=i*(q.speedMs*3.4+16)*Pe.mult,Pe.bankedTimer=0}else Pe.active&&(Pe.hold+=i,(Pe.hold>.5||q.speedMs<5)&&lS())}const Hh=30;let vo=[],uS=0,xl=0;function fS(){const i=T_();vo=[];for(let t=0;t<Hh;t++){const e=new ho({map:i,transparent:!0,opacity:0,depthWrite:!1,color:16773341,toneMapped:!0}),n=new ic(e);n.visible=!1,n.renderOrder=3,Ni.add(n),vo.push({sp:n,life:0,max:1,vx:0,vy:0,vz:0,s0:1,s1:3,baseOpacity:.4})}}function hS(i,t,e,n,s){const r=vo[uS++%Hh];r.life=r.max=.7+Math.random()*.55,r.vx=e*.22+(Math.random()-.5)*1.3,r.vy=.45+Math.random()*.75,r.vz=n*.22+(Math.random()-.5)*1.3,r.s0=.7+Math.random()*.5,r.s1=2.8+Math.random()*1.8,r.baseOpacity=.34+.16*s,r.sp.position.set(i,.32+Math.random()*.22,t),r.sp.scale.set(r.s0,r.s0,1),r.sp.material.rotation=Math.random()*Math.PI*2,r.sp.material.opacity=r.baseOpacity,r.sp.visible=!0}function Gh(i){for(const t of vo){if(t.life<=0)continue;if(t.life-=i,t.life<=0){t.sp.visible=!1,t.sp.material.opacity=0;continue}const e=1-t.life/t.max;t.sp.position.x+=t.vx*i,t.sp.position.y+=t.vy*i,t.sp.position.z+=t.vz*i,t.vy*=Math.exp(-i*1.6),t.sp.material.rotation+=i*.7;const n=no(t.s0,t.s1,Math.pow(e,.7));t.sp.scale.set(n,n,1),t.sp.material.opacity=t.baseOpacity*(1-e)*Math.min(1,e*8+.35)}}function dS(i){if(!(q.isDrifting&&q.speedMs>6||q.handbrake&&q.speedMs>5)||q.collided)return;const e=pn(.45+Math.abs(q.driftAngle)*.9+q.speedMs*.006,.4,1.3);xl+=i*(16+22*e);const n=Math.sin(q.heading),s=Math.cos(q.heading),r=-Math.cos(q.heading),a=Math.sin(q.heading);for(;xl>=1;){xl-=1;const l=(Math.random()<.5?-1:1)*.86,c=-1.42,u=q.x+r*l+n*c,f=q.z+a*l+s*c;hS(u,f,q.vx,q.vz,e)}}const pS=zt("minimap"),mS=pS.getContext("2d"),gS=360;function Vh(i,t,e,n,s=1){i.save(),i.translate(t,e),i.rotate(Math.PI-n),i.scale(s,s);const r=i.createLinearGradient(0,-34,0,10);r.addColorStop(0,"rgba(255, 190, 90, 0)"),r.addColorStop(1,"rgba(255, 190, 90, 0.38)"),i.fillStyle=r,i.beginPath(),i.moveTo(0,-36),i.lineTo(20,8),i.lineTo(-20,8),i.closePath(),i.fill(),i.shadowColor="rgba(0,0,0,0.7)",i.shadowBlur=8,i.fillStyle="#fffaf0",i.strokeStyle="#1a1208",i.lineWidth=2.2,i.beginPath(),i.moveTo(0,-13),i.lineTo(8.5,9),i.lineTo(0,4.5),i.lineTo(-8.5,9),i.closePath(),i.fill(),i.stroke(),i.restore()}function Wh(){if(!q||!nn)return;const i=mS,t=gS,e=t/2,n=.62,s=q.x,r=q.z,a=f=>e+(f-s)*n,o=f=>e+(f-r)*n;i.clearRect(0,0,t,t),i.save(),i.beginPath(),i.arc(e,e,e+2,0,Math.PI*2),i.clip(),i.fillStyle="#0c121a",i.fillRect(0,0,t,t),i.fillStyle="#0f3447",i.fillRect(a(-2200),0,(Yn+2200)*n,t);const l=i.createLinearGradient(a(Yn),0,a(Yn+16),0);l.addColorStop(0,"rgba(190,235,240,0.35)"),l.addColorStop(1,"rgba(190,235,240,0)"),i.fillStyle=l,i.fillRect(a(Yn),0,16*n,t),i.fillStyle="#8d7553",i.fillRect(a(Yn),0,(es-rn-Yn)*n,t),i.fillStyle="#1b2430";for(let f=0;f<Ve.length;f++){let h,d;if(f===0?(h=Ve[0]+rn,d=Ve[1]-rn):(h=Ve[f]+rn,d=(Ve[f+1]??Ve[f]+92)-rn),!(d<=h))for(let p=0;p<an.length-1;p++){const v=an[p]+rn,m=an[p+1]-rn;i.fillRect(a(h),o(v),(d-h)*n,(m-v)*n)}}i.fillStyle="rgba(92, 122, 74, 0.35)";for(let f=0;f<Ve.length-1;f++)for(let h=0;h<an.length-1;h++)if((f+h*3)%11===4){const d=Ve[f]+rn,p=Ve[f+1]-rn,v=an[h]+rn,m=an[h+1]-rn;i.fillRect(a(d)+10,o(v)+10,(p-d)*n-20,(m-v)*n-20)}i.fillStyle="#a98a63",i.fillRect(a(-772),o(Zn-13),324*n,26*n),i.fillRect(a(-750),o(47),76*n,70*n),i.lineCap="butt",i.strokeStyle="#3d4857",i.lineWidth=rn*2*n;for(const f of Ve)i.beginPath(),i.moveTo(a(f),o(-556)),i.lineTo(a(f),o(556)),i.stroke();for(const f of an)i.beginPath(),i.moveTo(a(-449),o(f)),i.lineTo(a(592),o(f)),i.stroke();i.strokeStyle="rgba(255, 218, 150, 0.3)",i.lineWidth=1.4;for(const f of Ve)i.beginPath(),i.moveTo(a(f),o(-556)),i.lineTo(a(f),o(556)),i.stroke();for(const f of an)i.beginPath(),i.moveTo(a(-449),o(f)),i.lineTo(a(592),o(f)),i.stroke();const c=1+.22*Math.sin(Hi*4.2);for(const f of nn.landmarkGroups){const h=a(f.lm.x),d=o(f.lm.z),p=Math.hypot(h-e,d-e),v=e-14;if(p>v){if(f.collected)continue;const m=Math.atan2(d-e,h-e),g=e+Math.cos(m)*(e-13),S=e+Math.sin(m)*(e-13);i.save(),i.translate(g,S),i.rotate(m),i.fillStyle="rgba(255, 196, 92, 0.9)",i.beginPath(),i.moveTo(7,0),i.lineTo(-5,-5),i.lineTo(-5,5),i.closePath(),i.fill(),i.restore();continue}f.collected?(i.fillStyle="rgba(255,255,255,0.1)",i.beginPath(),i.arc(h,d,6,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255,255,255,0.55)",i.beginPath(),i.arc(h,d,3.2,0,Math.PI*2),i.fill()):(i.fillStyle="rgba(255, 179, 71, 0.22)",i.beginPath(),i.arc(h,d,11*c,0,Math.PI*2),i.fill(),i.fillStyle="#ffc45c",i.beginPath(),i.arc(h,d,5,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(20, 12, 4, 0.8)",i.lineWidth=1.6,i.stroke())}Vh(i,e,e,q.heading,1.05),i.restore();const u=i.createRadialGradient(e,e,e*.62,e,e,e);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(4,7,12,0.55)"),i.fillStyle=u,i.beginPath(),i.arc(e,e,e,0,Math.PI*2),i.fill()}const xS=zt("bigmap"),vS=xS.getContext("2d");function Xh(){if(!q||!nn)return;const i=vS,t=1e3,e=1e3;i.clearRect(0,0,t,e);const n=-800,s=600,r=-560,a=560,o=Math.min((t-50)/(s-n),(e-50)/(a-r)),l=(t-(s-n)*o)/2-n*o,c=(e-(a-r)*o)/2-r*o,u=_=>l+_*o,f=_=>c+_*o,h=i.createLinearGradient(0,0,0,e);h.addColorStop(0,"#0d1622"),h.addColorStop(1,"#090d14"),i.fillStyle=h,i.fillRect(0,0,t,e);const d=i.createLinearGradient(0,0,u(Yn),e);d.addColorStop(0,"#0d2b3c"),d.addColorStop(1,"#12384c"),i.fillStyle=d,i.fillRect(0,0,u(Yn),e),i.strokeStyle="rgba(150, 215, 235, 0.1)",i.lineWidth=2;for(let _=0;_<12;_++){const E=Yn-40-_*24;i.beginPath();for(let w=20;w<=e-20;w+=18){const x=u(E)+Math.sin(w*.035+_*1.3)*6;w===20?i.moveTo(x,w):i.lineTo(x,w)}i.stroke()}i.fillStyle="#a58a66",i.fillRect(u(Yn),0,(es-rn-Yn)*o,e),i.strokeStyle="rgba(230, 245, 245, 0.4)",i.lineWidth=2.5,i.beginPath(),i.moveTo(u(Yn),0),i.lineTo(u(Yn),e),i.stroke(),i.fillStyle="#0c121a",i.fillRect(u(es-rn),0,t,e),i.fillStyle="#18222f";for(let _=0;_<Ve.length;_++){let E,w;_<Ve.length-1?(E=Ve[_]+rn,w=Ve[_+1]-rn):(E=Ve[_]+rn,w=s+30);for(let x=0;x<an.length-1;x++){const M=an[x]+rn,P=an[x+1]-rn;i.fillRect(u(E),f(M),(w-E)*o,(P-M)*o)}}i.fillStyle="rgba(88, 122, 72, 0.42)";for(let _=0;_<Ve.length-1;_++)for(let E=0;E<an.length-1;E++)if((_+E*3)%11===4){const w=Ve[_]+rn,x=Ve[_+1]-rn,M=an[E]+rn,P=an[E+1]-rn;i.fillRect(u(w)+8,f(M)+8,(x-w)*o-16,(P-M)*o-16)}const p=i.createLinearGradient(0,0,0,f(-500));p.addColorStop(0,"rgba(94, 108, 64, 0.55)"),p.addColorStop(1,"rgba(94, 108, 64, 0)"),i.fillStyle=p,i.fillRect(0,0,t,Math.max(0,f(-500))),i.fillStyle="rgba(255,255,255,0.4)",i.font='700 16px "Barlow Condensed", sans-serif',i.textAlign="center",i.fillText("HOLLYWOOD HILLS",u(-200),Math.max(24,f(-536))),i.fillStyle="#a98a63",i.fillRect(u(-772),f(Zn-13),324*o,26*o),i.fillRect(u(-750),f(47),76*o,70*o),i.fillStyle="#ffd27a",i.beginPath(),i.arc(u(-708),f(89),7,0,Math.PI*2),i.fill(),i.strokeStyle="#1a1208",i.lineWidth=2,i.stroke(),i.lineCap="butt",i.strokeStyle="#3c4756",i.lineWidth=rn*2*o;for(const _ of Ve)i.beginPath(),i.moveTo(u(_),f(-556)),i.lineTo(u(_),f(556)),i.stroke();for(const _ of an)i.beginPath(),i.moveTo(u(-449),f(_)),i.lineTo(u(592),f(_)),i.stroke();i.strokeStyle="rgba(255, 214, 140, 0.38)",i.lineWidth=1.6,i.setLineDash([8,10]);for(const _ of Ve)i.beginPath(),i.moveTo(u(_),f(-552)),i.lineTo(u(_),f(552)),i.stroke();for(const _ of an)i.beginPath(),i.moveTo(u(-445),f(_)),i.lineTo(u(588),f(_)),i.stroke();i.setLineDash([]),i.save(),i.translate(u(-680),f(210)),i.rotate(-Math.PI/2),i.fillStyle="rgba(150, 215, 240, 0.45)",i.font='700 30px "Barlow Condensed", sans-serif',i.textAlign="center",i.fillText("P A C I F I C   O C E A N",0,0),i.restore();const v=[["SANTA MONICA",-372,-262],["VENICE",-372,242],["HOLLYWOOD",-265,-440],["BEVERLY HILLS",-178,-108],["DOWNTOWN LA",386,-168],["KOREATOWN",300,228],["ARTS DISTRICT",400,350],["CULVER CITY",-38,228],["INGLEWOOD",-38,442]];i.font='700 19px "Barlow Condensed", sans-serif',i.textAlign="center",i.fillStyle="rgba(255, 255, 255, 0.3)";for(const[_,E,w]of v)i.fillText(_,u(E),f(w));const m=1+.14*Math.sin(Hi*4);i.font='600 16px "Inter", sans-serif',i.textAlign="left";const g=[],S=_=>g.some(E=>_.x<E.x+E.w&&_.x+_.w>E.x&&_.y<E.y+E.h&&_.y+_.h>E.y),A=nn.landmarkGroups.map(_=>({x:u(_.lm.x),y:f(_.lm.z)}));for(let _=0;_<nn.landmarkGroups.length;_++){const E=nn.landmarkGroups[_],{x:w,y:x}=A[_],M=E.collected;M||(i.fillStyle="rgba(255, 179, 71, 0.24)",i.beginPath(),i.arc(w,x,17*m,0,Math.PI*2),i.fill()),i.fillStyle=M?"rgba(255,255,255,0.34)":"#ffc45c",i.beginPath(),i.arc(w,x,8,0,Math.PI*2),i.fill(),i.strokeStyle=M?"rgba(255,255,255,0.25)":"rgba(20,12,4,0.85)",i.lineWidth=2,i.stroke(),g.push({x:w-12,y:x-12,w:24,h:24})}for(let _=0;_<nn.landmarkGroups.length;_++){const E=nn.landmarkGroups[_],{x:w,y:x}=A[_],M=E.collected,P=E.lm.name,R=i.measureText(P).width,I=19,O=[{lx:w+16,ly:x+5,r:{x:w+14,y:x-I/2,w:R+4,h:I}},{lx:w-16-R,ly:x+5,r:{x:w-18-R,y:x-I/2,w:R+4,h:I}},{lx:w-R/2,ly:x-18,r:{x:w-R/2-2,y:x-34,w:R+4,h:I}},{lx:w-R/2,ly:x+27,r:{x:w-R/2-2,y:x+12,w:R+4,h:I}}];let D=O[0];for(const z of O)if(z.r.x>=8&&z.r.x+z.r.w<=t-8&&z.r.y>=8&&z.r.y+z.r.h<=e-8&&!S(z.r)){D=z;break}g.push(D.r),i.lineWidth=4,i.strokeStyle="rgba(7, 10, 15, 0.85)",i.strokeText(P,D.lx,D.ly),i.fillStyle=M?"rgba(235, 238, 244, 0.55)":"#fff8ea",i.fillText(P,D.lx,D.ly)}Vh(i,u(q.x),f(q.z),q.heading,1.55),i.strokeStyle="rgba(255,255,255,0.08)",i.lineWidth=2,i.strokeRect(1,1,t-2,e-2)}function _S(i,t,e){const n=nn.colliders;for(let s=0;s<n.length;s++){const r=n[s];if(i>r.minX-e&&i<r.maxX+e&&t>r.minZ-e&&t<r.maxZ+e)return!0}return!1}function qh(){const i=(Kn.clientWidth||16)/(Kn.clientHeight||9),t=1.05+Hi*.085,e=8.4,n=bn.x,s=bn.z,r=n+Math.sin(t)*e,a=s+Math.cos(t)*e,o=1.72+Math.sin(Hi*.23)*.16;We.position.set(r,o,a);const l=i>1.05?2.35:i>.8?1.1:.35;We.lookAt(n-Math.cos(t)*l,.9,s+Math.sin(t)*l),Math.abs(We.fov-47)>.01&&(We.fov=47,We.updateProjectionMatrix())}function SS(i){const t=Math.sin(q.heading),e=Math.cos(q.heading),n=pn(q.speedMs/60,0,1),s=8.5+n*2.3,r=3.35+n*.45;let a=-t,o=-e;if(q.speedMs>5){const h=1/Math.max(.001,Math.hypot(q.vx,q.vz)),d=q.vx*h,p=q.vz*h,v=q.isDrifting?.42:.14;a=no(a,-d,v),o=no(o,-p,v);const m=Math.hypot(a,o)||1;a/=m,o/=m}Nr.set(q.x+a*s,r,q.z+o*s),_S(Nr.x,Nr.z,.7)&&Nr.set(q.x+a*4.4,4.9,q.z+o*4.4);const l=1-Math.exp(-i*(q.isDrifting?4.2:5.2));Fi.lerp(Nr,l),Fi.y<1.5&&(Fi.y=1.5);const c=2.6+n*4.8;gf.set(q.x+t*c,1.08,q.z+e*c),bs.lerp(gf,1-Math.exp(-i*6.5)),We.position.copy(Fi),ji>.002&&(We.position.x+=(Math.random()-.5)*ji,We.position.y+=(Math.random()-.5)*ji*.7,We.position.z+=(Math.random()-.5)*ji),We.lookAt(bs);const u=56+pn(q.speedMs/62,0,1)*13+(q.isDrifting?2.5:0),f=no(We.fov,u,1-Math.exp(-i*3));Math.abs(f-We.fov)>.01&&(We.fov=f,We.updateProjectionMatrix())}function MS(i){Hi+=i,Wr=Math.max(0,Wr-i),Ya=Math.max(0,Ya-i),ji*=Math.exp(-i*6.5),qe.steer==="wheel"?Je.dragging||(Je.angle*=Math.exp(-i*6.5),Math.abs(Je.angle)<.004&&(Je.angle=0)):Je.angle=0;const t=J_();if(q.step(i,t,nn.colliders),go.update(i,q,q.speedMs),go.collidePlayer(q)>0||q.collided){const c=Math.sin(q.heading),u=Math.cos(q.heading);q.vLong=q.vx*c+q.vz*u,q.vLat=q.vx*-Math.cos(q.heading)+q.vz*Math.sin(q.heading),q.speedMs=Math.hypot(q.vx,q.vz),q.speedMph=q.speedMs*2.236936,q.driftAngle=Math.atan2(q.vLat,Math.max(Math.abs(q.vLong),.4)),q.isDrifting=q.speedMs>7.5&&Math.abs(q.driftAngle)>.17&&(q.handbrake||Math.abs(q.driftAngle)>.24)}q.impact>2.2&&(Wr=.75,ji=Math.min(.5,.09+q.impact*.028),kh(pn(.16+q.impact*.03,0,.6)),Ya<=0&&(mn?.thud(pn(q.impact/16,.2,1)),Ya=.25)),cS(i),dS(i);for(const c of nn.landmarkGroups){if(c.collected)continue;const u=c.lm.x-q.x,f=c.lm.z-q.z;u*u+f*f<6.8*6.8&&sS(c)}const n=q.steer,s=pn(-n*pn(q.speedMs/45,0,1)*.055,-.07,.07)-pn(q.vLat*.0022,-.05,.05),r=pn(-q.accelLong*.0022,-.035,.035);fi.root.position.set(q.x,.04,q.z),fi.root.rotation.y=q.heading,fi.updateVisual({speed:q.vLong,steer:n,roll:s,pitch:r,braking:q.braking,dt:i});const a=-n*138,o=Math.round(a*10)/10;o!==Je.visual&&(Je.visual=o,Z_.style.transform=`rotate(${o}deg)`),nn.update(i,Hi,q),Gh(i);const l=pn(.2+Math.abs(q.vLong)/ei.maxSpeed*.7+q.throttle*.15,0,1);mn?.update({rpm:l,throttle:q.throttle,speed:q.speedMs,drifting:q.isDrifting,handbrake:q.handbrake,active:!0,dt:i}),oS(),gl+=i,gl>.25&&(gl=0,sa()),Wh()}function yS(i){Hi+=i,go.update(i,{x:bn.x,z:bn.z},0),fi.root.position.set(bn.x,.04,bn.z),fi.root.rotation.y=bn.heading,fi.updateVisual({speed:0,steer:0,roll:0,pitch:0,braking:!1,dt:i}),nn.update(i,Hi,{x:bn.x,z:bn.z}),Gh(i),mn?.update({active:!1,dt:i}),qh()}async function bS(){try{Y_();const i=zt("loading-text");i.textContent="Paving the streets of Los Angeles…",await pl(),nn=I_(Ni,Fn,or[qe.quality]||or.high),i.textContent="Handing over the keys…",await pl(),fi=N_(rs.find(t=>t.id===qe.paint)?.hex||rs[0].hex),fi.root.position.set(bn.x,.04,bn.z),fi.root.rotation.y=bn.heading,Ni.add(fi.root),go=new V_(Ni),q=new H_(bn),mn=new W_,fS();for(const t of nn.landmarkGroups)sn.discovered.has(t.lm.id)&&(t.collected=!0,t.group.visible=!1);j_(),Ao(),Fh(qe.steer,!0),Uh(qe.paint,!0),Hc(qe.audio,!0),To(),Hi=0,qh(),nn.update(0,0,bn),Fn.compile(Ni,We),Fn.render(Ni,We),await pl(),await document.fonts.ready.catch(()=>{}),zn="landing",Kn.dataset.state="landing",zt("loading").classList.add("hidden"),zt("landing").classList.remove("hidden"),hc=performance.now(),requestAnimationFrame(Yh)}catch(i){console.error("Sunset Drive failed to start:",i);const t=zt("loading-text");t&&(t.textContent="Could not start the 3D scene. Please enable WebGL / hardware acceleration and reload."),Kn.dataset.state="error"}}let hc=performance.now();function Yh(i){requestAnimationFrame(Yh);let t=(i-hc)/1e3;if(hc=i,!(!Number.isFinite(t)||t<=0)){if(t=Math.min(t,.05),zn==="landing"){yS(t),Fn.render(Ni,We);return}zn==="playing"&&(Q_()?(MS(t),SS(t)):(ji*=Math.exp(-t*6),mn?.update({active:!1,dt:t})),Fn.render(Ni,We))}}zt("start-btn").addEventListener("click",Gc);bS();window.__sunsetDrive={get state(){return zn},get physics(){return q},get settings(){return qe},get progress(){return sn},get world(){return nn},teleport(i,t,e=q.heading){if(!q)return;q.x=i,q.z=t,q.heading=e,q.vx=0,q.vz=0,q.vLong=0,q.vLat=0,q.yawRate=0,q.speedMs=0,q.speedMph=0;const n=Math.sin(e),s=Math.cos(e);Fi.set(i-n*8.5,3.5,t-s*8.5),bs.set(i+n*3,1.05,t+s*3),We.position.copy(Fi),We.lookAt(bs),xo="",sa(!0)},openModal:as,closeModal:os,startGame:Gc};
