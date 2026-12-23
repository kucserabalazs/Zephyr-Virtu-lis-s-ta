/* Zephyr Vitorlás-regatta 3D – összeépített fájl, kézzel ne módosítsd; forrása: forras/regatta3d/ (three.js r188, MIT) */
(()=>{var $h=0,Xl=1,Xh=2;var is=1,Yh=2,ks=3,On=0,je=1,Ce=2,ns=0,Os=1,wr=2,Yl=3,jl=4,ss=5;var rs=100,jh=101,Zh=102,Kh=103,Jh=104,Qh=200,ui=201,tu=202,eu=203,Zl=204,Kl=205,iu=206,nu=207,su=208,ru=209,au=210,ou=211,lu=212,cu=213,hu=214,va=0,_a=1,ya=2,Rs=3,Ma=4,ba=5,Sa=6,wa=7,Jl=0,uu=1,du=2,Pi=0,Ql=1,tc=2,ec=3,ic=4,nc=5,sc=6,rc=7;var ac=300,Mn=301,Bn=302,as=303,Tr=304,Ci=1e3,ji=1001,Ta=1002,Se=1003,Ya=1004;var oc=1005;var be=1006,fu=1007;var ci=1008;var di=1009,lc=1010,cc=1011,Bs=1012,ja=1013,Gi=1014,Mi=1015,$e=1016,Za=1017,Ka=1018,os=1020,hc=35902,uc=35899,dc=1021,fc=1022,bi=1023,Ki=1026,en=1027,Ja=1028,Qa=1029,Hn=1030,to=1031;var eo=1033,Er=33776,Ar=33777,Rr=33778,Cr=33779,io=35840,no=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,co=37488,ho=37489,Ir=37490,uo=37491,fo=37808,po=37809,mo=37810,go=37811,xo=37812,vo=37813,_o=37814,yo=37815,Mo=37816,bo=37817,So=37818,wo=37819,To=37820,Eo=37821,Ao=36492,Ro=36494,Co=36495,Io=36283,Po=36284,Pr=36285,Lo=36286;var ar=2300,Ea=2301,ma=2302,Bl=2303,Hl=2400,Vl=2401,Gl=2402;var pu=3200;var Do=0,mu=1,bn="",Fe="srgb",Ji="srgb-linear",or="linear",le="srgb";var ga=7680;var gu=519,xu=512,vu=513,_u=514,pc=515,yu=516,Mu=517,mc=518,gc=519,bu=35044,nn=35048;var xc="300 es",Ri=2e3,Cs=2001;function Kd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Jd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jd.Float16Array=Float16Array);function Qd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Is(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Su(){let s=Is("canvas");return s.style.display="block",s}var xh={},Ps=null;function vc(...s){let t="THREE."+s.shift();Ps?Ps("log",t,...s):console.log(t,...s)}function wu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Bt(...s){s=wu(s);let t="THREE."+s.shift();if(Ps)Ps("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ft(...s){s=wu(s);let t="THREE."+s.shift();if(Ps)Ps("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Zi(...s){let t=s.join(" ");t in xh||(xh[t]=!0,Bt(...s))}function Tu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Eu={[va]:va,[ya]:Sa,[Ma]:Ma,[Rs]:ba,[_a]:_a,[Sa]:ya,[wa]:wa,[ba]:Rs},Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gl=Math.PI/180,Aa=180/Math.PI;function Lr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[s&255]+Qe[s>>8&255]+Qe[s>>16&255]+Qe[s>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function tf(s,t){return(s%t+t)%t}function xl(s,t,e){return(1-e)*s+e*t}function No(s){return Math.pow(2,Math.floor(Math.log2(s)))}function _c(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function nf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var wc=class wc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wc.prototype.isVector2=!0;var Pt=wc,qe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tc=class Tc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vl.copy(this).projectOnVector(t),this.sub(vl)}reflect(t){return this.sub(vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tc.prototype.isVector3=!0;var U=Tc,vl=new U,vh=new qe,Ec=class Ec{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=n[0],p=n[3],g=n[6],_=n[1],S=n[4],y=n[7],w=n[2],M=n[5],v=n[8];return r[0]=a*x+o*_+l*w,r[3]=a*p+o*S+l*M,r[6]=a*g+o*y+l*v,r[1]=c*x+h*_+u*w,r[4]=c*p+h*S+u*M,r[7]=c*g+h*y+u*v,r[2]=d*x+f*_+m*w,r[5]=d*p+f*S+m*M,r[8]=d*g+f*y+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_l.makeScale(t,e)),this}rotate(t){return Zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_l.makeRotation(-t)),this}translate(t,e){return Zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ec.prototype.isMatrix3=!0;var Ht=Ec,_l=new Ht,_h=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sf(){let s={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(n.r=vn(n.r),n.g=vn(n.g),n.b=vn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(n.r=As(n.r),n.g=As(n.g),n.b=As(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===bn?or:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ji]:{primaries:t,whitePoint:i,transfer:or,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:i,transfer:le,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),s}var ee=sf();function vn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function As(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ds,Ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ds===void 0&&(ds=Is("canvas")),ds.width=t.width,ds.height=t.height;let n=ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Is("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=vn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vn(e[i]/255)*255):e[i]=vn(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rf=0,Ls=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(yl(n[a].image)):r.push(yl(n[a]))}else r=yl(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function yl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ra.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var af=0,Ml=new U,ni=class s extends Qi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=ji,n=ji,r=be,a=ci,o=bi,l=di,c=s.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Lr(),this.name="",this.source=new Ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=ac;ni.DEFAULT_ANISOTROPY=1;var Ac=class Ac{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(f+1)/2,w=(g+1)/2,M=(h+d)/4,v=(u+x)/4,b=(m+p)/4;return S>y&&S>w?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=M/i,r=v/i):y>w?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=M/n,r=b/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=v/r,n=b/r),this.set(i,n,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ac.prototype.isVector4=!0;var ne=Ac,Ca=class extends Qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ni({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ls(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ee=class extends Ca{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},lr=class extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Se,this.minFilter=Se,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Se,this.minFilter=Se,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xa=class Xa{constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,m,x,p)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xa().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(of,t,lf)}lookAt(t,e,i){let n=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Rn.crossVectors(i,mi),Rn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Rn.crossVectors(i,mi)),Rn.normalize(),Gr.crossVectors(mi,Rn),n[0]=Rn.x,n[4]=Gr.x,n[8]=mi.x,n[1]=Rn.y,n[5]=Gr.y,n[9]=mi.y,n[2]=Rn.z,n[6]=Gr.z,n[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],p=i[10],g=i[14],_=i[3],S=i[7],y=i[11],w=i[15],M=n[0],v=n[4],b=n[8],R=n[12],A=n[1],L=n[5],C=n[9],P=n[13],N=n[2],O=n[6],G=n[10],B=n[14],X=n[3],q=n[7],J=n[11],ct=n[15];return r[0]=a*M+o*A+l*N+c*X,r[4]=a*v+o*L+l*O+c*q,r[8]=a*b+o*C+l*G+c*J,r[12]=a*R+o*P+l*B+c*ct,r[1]=h*M+u*A+d*N+f*X,r[5]=h*v+u*L+d*O+f*q,r[9]=h*b+u*C+d*G+f*J,r[13]=h*R+u*P+d*B+f*ct,r[2]=m*M+x*A+p*N+g*X,r[6]=m*v+x*L+p*O+g*q,r[10]=m*b+x*C+p*G+g*J,r[14]=m*R+x*P+p*B+g*ct,r[3]=_*M+S*A+y*N+w*X,r[7]=_*v+S*L+y*O+w*q,r[11]=_*b+S*C+y*G+w*J,r[15]=_*R+S*P+y*B+w*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=l*f-c*d,S=o*f-c*u,y=o*d-l*u,w=a*f-c*h,M=a*d-l*h,v=a*u-o*h;return e*(x*_-p*S+g*y)-i*(m*_-p*w+g*M)+n*(m*S-x*w+g*v)-r*(m*y-x*M+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*o-i*a,S=e*l-n*a,y=e*c-r*a,w=i*l-n*o,M=i*c-r*o,v=n*c-r*l,b=h*x-u*m,R=h*p-d*m,A=h*g-f*m,L=u*p-d*x,C=u*g-f*x,P=d*g-f*p,N=_*P-S*C+y*L+w*A-M*R+v*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return t[0]=(o*P-l*C+c*L)*O,t[1]=(n*C-i*P-r*L)*O,t[2]=(x*v-p*M+g*w)*O,t[3]=(d*M-u*v-f*w)*O,t[4]=(l*A-a*P-c*R)*O,t[5]=(e*P-n*A+r*R)*O,t[6]=(p*y-m*v-g*S)*O,t[7]=(h*v-d*y+f*S)*O,t[8]=(a*C-o*A+c*b)*O,t[9]=(i*A-e*C-r*b)*O,t[10]=(m*M-x*y+g*_)*O,t[11]=(u*y-h*M-f*_)*O,t[12]=(o*R-a*L-l*b)*O,t[13]=(e*L-i*R+n*b)*O,t[14]=(x*S-m*w-p*_)*O,t[15]=(h*w-u*S+d*_)*O,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,p=a*u,g=o*u,_=l*c,S=l*h,y=l*u,w=i.x,M=i.y,v=i.z;return n[0]=(1-(x+g))*w,n[1]=(f+y)*w,n[2]=(m-S)*w,n[3]=0,n[4]=(f-y)*M,n[5]=(1-(d+g))*M,n[6]=(p+_)*M,n[7]=0,n[8]=(m+S)*v,n[9]=(p-_)*v,n[10]=(1-(d+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=fs.set(n[0],n[1],n[2]).length(),o=fs.set(n[4],n[5],n[6]).length(),l=fs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),ki.copy(this);let c=1/a,h=1/o,u=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,e.setFromRotationMatrix(ki),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ri,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Ri)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Cs)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ri,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Ri)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Cs)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Xa.prototype.isMatrix4=!0;var qt=Xa,fs=new U,ki=new qt,of=new U(0,0,0),lf=new U(1,1,1),Rn=new U,Gr=new U,mi=new U,Mh=new qt,bh=new qe,xi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bh.setFromEuler(this),this.setFromQuaternion(bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cf=0,Sh=new U,ps=new qe,fn=new qt,Wr=new U,tr=new U,hf=new U,uf=new qe,wh=new U(1,0,0),Th=new U(0,1,0),Eh=new U(0,0,1),Ah={type:"added"},df={type:"removed"},ms={type:"childadded",child:null},bl={type:"childremoved",child:null},Sl=!0,wl=!0,hi=class s extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new xi,i=new qe,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new qt},normalMatrix:{value:new Ht}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=Sl,this.matrixWorldAutoUpdate=wl,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(wh,t)}rotateY(t){return this.rotateOnAxis(Th,t)}rotateZ(t){return this.rotateOnAxis(Eh,t)}translateOnAxis(t,e){return Sh.copy(t).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wh,t)}translateY(t){return this.translateOnAxis(Th,t)}translateZ(t){return this.translateOnAxis(Eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wr.copy(t):Wr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(tr,Wr,this.up):fn.lookAt(Wr,tr,this.up),this.quaternion.setFromRotationMatrix(fn),n&&(fn.extractRotation(n.matrixWorld),ps.setFromRotationMatrix(fn),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ah),ms.child=t,this.dispatchEvent(ms),ms.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(df),bl.child=t,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ah),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wl=t}};hi.DEFAULT_UP=new U(0,1,0);var ii=class extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}},ff={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ff)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ii;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},$n={h:0,s:0,l:0};function Tl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ee.workingColorSpace){if(t=tf(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Tl(a,r,t+1/3),this.g=Tl(a,r,t),this.b=Tl(a,r,t-1/3)}return ee.colorSpaceToWorking(this,n),this}setStyle(t,e=Fe){function i(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let i=Au[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vn(t.r),this.g=vn(t.g),this.b=vn(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return ee.workingToColorSpace(ti.copy(this),t),Math.round(Jt(ti.r*255,0,255))*65536+Math.round(Jt(ti.g*255,0,255))*256+Math.round(Jt(ti.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(ti.copy(this),e);let i=ti.r,n=ti.g,r=ti.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=Fe){ee.workingToColorSpace(ti.copy(this),t);let e=ti.r,i=ti.g,n=ti.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL($n),Oi.s===0&&(Oi.h=$n.h),$n.s===0&&($n.h=Oi.h);let i=xl(Oi.h,$n.h,e),n=xl(Oi.s,$n.s,e),r=xl(Oi.l,$n.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new Gt;Gt.NAMES=Au;var Ln=class extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bi=new U,pn=new U,El=new U,mn=new U,gs=new U,xs=new U,Rh=new U,Al=new U,Rl=new U,Cl=new U,Il=new ne,Pl=new ne,Ll=new ne,hr=class s{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Bi.subVectors(t,e),n.cross(Bi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Bi.subVectors(n,e),pn.subVectors(i,e),El.subVectors(t,e);let a=Bi.dot(Bi),o=Bi.dot(pn),l=Bi.dot(El),c=pn.dot(pn),h=pn.dot(El),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mn.x),l.addScaledVector(a,mn.y),l.addScaledVector(o,mn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Il.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,i),Ll.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Il,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Ll,r.z),a}static isFrontFacing(t,e,i,n){return Bi.subVectors(i,e),pn.subVectors(t,e),Bi.cross(pn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Bi.cross(pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;gs.subVectors(n,i),xs.subVectors(r,i),Al.subVectors(t,i);let l=gs.dot(Al),c=xs.dot(Al);if(l<=0&&c<=0)return e.copy(i);Rl.subVectors(t,n);let h=gs.dot(Rl),u=xs.dot(Rl);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(gs,a);Cl.subVectors(t,r);let f=gs.dot(Cl),m=xs.dot(Cl);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(xs,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Rh.subVectors(r,n),o=(u-h)/(u-h+(f-m)),e.copy(n).addScaledVector(Rh,o);let g=1/(p+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(gs,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qr.copy(i.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(er),$r.subVectors(this.max,er),vs.subVectors(t.a,er),_s.subVectors(t.b,er),ys.subVectors(t.c,er),!Dl(pf,vs,_s,ys,$r)))return!1;Cn.subVectors(_s,vs),In.subVectors(ys,_s),Xn.subVectors(vs,ys);let e=[0,-Cn.z,Cn.y,0,-In.z,In.y,0,-Xn.z,Xn.y,Cn.z,0,-Cn.x,In.z,0,-In.x,Xn.z,0,-Xn.x,-Cn.y,Cn.x,0,-In.y,In.x,0,-Xn.y,Xn.x,0];return Dl(e,vs,_s,ys,$r)?(Xr.crossVectors(Cn,In),e=[Xr.x,Xr.y,Xr.z],Dl(e,vs,_s,ys,$r)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gn=[new U,new U,new U,new U,new U,new U,new U,new U],Hi=new U,qr=new tn,vs=new U,_s=new U,ys=new U,Cn=new U,In=new U,Xn=new U,er=new U,$r=new U,Xr=new U,Yn=new U,pf=[1,0,0,0,1,0,0,0,1];function Dl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Yn.fromArray(s,r);let o=n.x*Math.abs(Yn.x)+n.y*Math.abs(Yn.y)+n.z*Math.abs(Yn.z),l=t.dot(Yn),c=e.dot(Yn),h=i.dot(Yn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var De=new U,Yr=new Pt,mf=0,We=class extends Qi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bu,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=t!==void 0?_c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.array)}};var ur=class extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var dr=class extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}},gf=new tn,ir=new U,Nl=new U,Dn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):gf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ir,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Nl)),this.expandByPoint(ir.copy(t.center).sub(Nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xf=0,Ai=new qt,zl=new hi,Ms=new U,gi=new tn,nr=new tn,Xi=new U,jr=new U,Zr=new U,Ae=class s extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kd(t)?dr:ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return zl.lookAt(t),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(jr.addVectors(this.boundingBox.min,gi.min),Zr.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(jr),this.boundingBox.expandByPoint(Zr)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(jr.addVectors(gi.min,nr.min),Zr.addVectors(gi.max,nr.max),gi.expandByPoint(jr),gi.expandByPoint(Zr)):(gi.expandByPoint(nr.min),gi.expandByPoint(nr.max))}gi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Xi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Xi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xi.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(t,c),Xi.add(Ms)),n=Math.max(n,i.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new We(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new U,l[R]=new U;let h=new U,u=new U,d=new U,f=new Pt,m=new Pt,x=new Pt,p=new U,g=new U;function _(R,A,L){c[R]=c[A]=c[L]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,L),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,L),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let C=1/(m.x*x.y-x.x*m.y);isFinite(C)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(C),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(C),o[R].add(p),o[A].add(p),o[L].add(p),l[R].add(g),l[A].add(g),l[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,A=S.length;R<A;++R){let L=S[R],C=L.start,P=L.count;for(let N=C,O=Math.min(t.count,C+P);N<O;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new U,w=new U,M=new U,v=new U;function b(R){M.fromBufferAttribute(n,R),v.copy(M);let A=o[R];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),w.crossVectors(v,A);let C=w.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,A=i.count;R<A;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xi.fromBufferAttribute(t,e),Xi.normalize(),t.setXYZ(e,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new We(d,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ul=new U,vf=new U,_f=new Ht,Vi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ul.subVectors(i,e).cross(vf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ul),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_f.getNormalMatrix(t),n=this.coplanarPoint(Ul).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yf=0,Nn=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Os,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=Kl,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Vi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xn=new U,Fl=new U,Kr=new U,Jr=new U,Pa=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Fl.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),Jr.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Kr),o=Jr.dot(this.direction),l=-Jr.dot(Kr),c=Jr.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Fl).addScaledVector(Kr,d),f}intersectSphere(t,e){if(t.radius<0)return null;xn.subVectors(t.center,this.origin);let i=xn.dot(this.direction),n=xn.dot(xn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=i.x-a.x,_=i.y-a.y,S=i.z-a.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(h),v,b,R,A,L,C,P,N,O,G,B,X;if(y>=w&&y>=M?(R=l,C=u,O=m,X=g,l>=0?(v=c,b=h,A=d,L=f,P=x,N=p,G=_,B=S):(v=h,b=c,A=f,L=d,P=p,N=x,G=S,B=_)):w>=M?(R=c,C=d,O=x,X=_,c>=0?(v=h,b=l,A=f,L=u,P=p,N=m,G=S,B=g):(v=l,b=h,A=u,L=f,P=m,N=p,G=g,B=S)):(R=h,C=f,O=p,X=S,h>=0?(v=l,b=c,A=u,L=d,P=m,N=x,G=g,B=_):(v=c,b=l,A=d,L=u,P=x,N=m,G=_,B=g)),R===0)return null;let q=v/R,J=b/R,ct=1/R,bt=A-q*C,kt=L-J*C,j=P-q*O,gt=N-J*O,St=G-q*X,Ct=B-J*X,yt=St*gt-Ct*j,Wt=bt*Ct-kt*St,Pe=j*kt-gt*bt;if(n){if(yt<0||Wt<0||Pe<0)return null}else if((yt<0||Wt<0||Pe<0)&&(yt>0||Wt>0||Pe>0))return null;let Nt=yt+Wt+Pe;if(Nt===0)return null;let ue=ct*(yt*C+Wt*O+Pe*X);return(Nt>0?ue<0:ue>0)?null:this.at(ue/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ns=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ch=new qt,jn=new Pa,Qr=new Dn,Ih=new U,ta=new U,ea=new U,ia=new U,Ph=new U,Lh=new U,Dh=new U,na=new Pt,sa=new Pt,ra=new Pt,kl=new ne,aa=new ne,Nh=new U,oa=new U,ae=class extends hi{constructor(t=new Ae,e=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){aa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(kl.fromBufferAttribute(a[c],e),o?aa.addScaledVector(kl,u):aa.addScaledVector(kl.sub(i),u))}i.add(aa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(Qr.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Qr,Ih)===null||jn.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(Ch.copy(r).invert(),jn.copy(t.ray).applyMatrix4(Ch),!(i.boundingBox!==null&&jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,w=S;y<w;y+=3){let M=o.getX(y),v=o.getX(y+1),b=o.getX(y+2);n=la(this,g,t,i,c,h,u,M,v,b),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=o.getX(p),S=o.getX(p+1),y=o.getX(p+2);n=la(this,a,t,i,c,h,u,_,S,y),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,w=S;y<w;y+=3){let M=y,v=y+1,b=y+2;n=la(this,g,t,i,c,h,u,M,v,b),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=p,S=p+1,y=p+2;n=la(this,a,t,i,c,h,u,_,S,y),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function Mf(s,t,e,i,n,r,a,o){let l;if(t.side===je?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===On,o),l===null)return null;oa.copy(o),oa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(oa);return c<e.near||c>e.far?null:{distance:c,point:oa.clone(),object:s}}function la(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,ta),s.getVertexAttribute("position",l,ea),s.getVertexAttribute("position",c,ia);let h=Mf(s,t,e,i,ta,ea,ia,Nh);if(h){let u=new U;hr.getBarycoord(Nh,ta,ea,ia,u),n&&(s.getVertexAttribute("uv",o,na),s.getVertexAttribute("uv",l,sa),s.getVertexAttribute("uv",c,ra),h.uv=new Pt().addScaledVector(na,u.x).addScaledVector(sa,u.y).addScaledVector(ra,u.z)),r&&(s.getVertexAttribute("uv1",o,na),s.getVertexAttribute("uv1",l,sa),s.getVertexAttribute("uv1",c,ra),h.uv1=new Pt().addScaledVector(na,u.x).addScaledVector(sa,u.y).addScaledVector(ra,u.z)),a&&(s.getVertexAttribute("normal",o,Ph),s.getVertexAttribute("normal",l,Lh),s.getVertexAttribute("normal",c,Dh),h.normal=new U().addScaledVector(Ph,u.x).addScaledVector(Lh,u.y).addScaledVector(Dh,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};hr.getNormal(ta,ea,ia,d.normal),h.face=d,h.barycoord=u}return h}var Kn=class extends ni{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Se,h=Se,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class extends We{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new qt,zh=new qt,ca=[],Uh=new tn,bf=new qt,sr=new ae,rr=new Dn,Ii=class extends ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,bf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),Uh.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(Uh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),rr.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(i),t.ray.intersectsSphere(rr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,bs),zh.multiplyMatrices(i,bs),sr.matrixWorld=zh,sr.raycast(t,ca);for(let a=0,o=ca.length;a<o;a++){let l=ca[a];l.instanceId=r,l.object=this,e.push(l)}ca.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kn(new Float32Array(n*this.count),n,this.count,Ja,Mi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zn=new Dn,Sf=new Pt(.5,.5),ha=new U,zn=class{constructor(t=new Vi,e=new Vi,i=new Vi,n=new Vi,r=new Vi,a=new Vi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],S=r[13],y=r[14],w=r[15];if(n[0].setComponents(c-a,f-h,g-m,w-_).normalize(),n[1].setComponents(c+a,f+h,g+m,w+_).normalize(),n[2].setComponents(c+o,f+u,g+x,w+S).normalize(),n[3].setComponents(c-o,f-u,g-x,w-S).normalize(),i)n[4].setComponents(l,d,p,y).normalize(),n[5].setComponents(c-l,f-d,g-p,w-y).normalize();else if(n[4].setComponents(c-l,f-d,g-p,w-y).normalize(),e===Ri)n[5].setComponents(c+l,f+d,g+p,w+y).normalize();else if(e===Cs)n[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){Zn.center.set(0,0,0);let e=Sf.distanceTo(t.center);return Zn.radius=.7071067811865476+e,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ha.x=n.normal.x>0?t.max.x:t.min.x,ha.y=n.normal.y>0?t.max.y:t.min.y,ha.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fh=new qt,La=class s{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Fh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new zn),i[n].setFromProjectionMatrix(Fh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new zn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var fr=class extends ni{constructor(t=[],e=Mn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jn=class extends ni{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _n=class extends ni{constructor(t,e,i=Gi,n,r,a,o=Se,l=Se,c,h=Ki,u=1){if(h!==Ki&&h!==en)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ls(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pr=class extends _n{constructor(t,e=Gi,i=Mn,n,r,a=Se,o=Se,l,c=Ki){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mr=class extends ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zs=class s extends Ae{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function m(x,p,g,_,S,y,w,M,v,b,R){let A=y/v,L=w/b,C=y/2,P=w/2,N=M/2,O=v+1,G=b+1,B=0,X=0,q=new U;for(let J=0;J<G;J++){let ct=J*L-P;for(let bt=0;bt<O;bt++){let kt=bt*A-C;q[x]=kt*_,q[p]=ct*S,q[g]=N,c.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[g]=M>0?1:-1,h.push(q.x,q.y,q.z),u.push(bt/v),u.push(1-J/b),B+=1}}for(let J=0;J<b;J++)for(let ct=0;ct<v;ct++){let bt=d+ct+O*J,kt=d+ct+O*(J+1),j=d+(ct+1)+O*(J+1),gt=d+(ct+1)+O*J;l.push(bt,kt,gt),l.push(kt,j,gt),X+=6}o.addGroup(f,X,R),f+=X,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qn=class s extends Ae{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],p=i/2,g=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(f,2));function _(){let y=new U,w=new U,M=0,v=(e-t)/i;for(let b=0;b<=r;b++){let R=[],A=b/r,L=A*(e-t)+t;for(let C=0;C<=n;C++){let P=C/n,N=P*l+o,O=Math.sin(N),G=Math.cos(N);w.x=L*O,w.y=-A*i+p,w.z=L*G,u.push(w.x,w.y,w.z),y.set(O,v,G).normalize(),d.push(y.x,y.y,y.z),f.push(P,1-A),R.push(m++)}x.push(R)}for(let b=0;b<n;b++)for(let R=0;R<r;R++){let A=x[R][b],L=x[R+1][b],C=x[R+1][b+1],P=x[R][b+1];(t>0||R!==0)&&(h.push(A,L,P),M+=3),(e>0||R!==r-1)&&(h.push(L,C,P),M+=3)}c.addGroup(g,M,0),g+=M}function S(y){let w=m,M=new Pt,v=new U,b=0,R=y===!0?t:e,A=y===!0?1:-1;for(let C=1;C<=n;C++)u.push(0,p*A,0),d.push(0,A,0),f.push(.5,.5),m++;let L=m;for(let C=0;C<=n;C++){let N=C/n*l+o,O=Math.cos(N),G=Math.sin(N);v.x=R*G,v.y=p*A,v.z=R*O,u.push(v.x,v.y,v.z),d.push(0,A,0),M.x=O*.5+.5,M.y=G*.5*A+.5,f.push(M.x,M.y),m++}for(let C=0;C<n;C++){let P=w+C,N=L+C;y===!0?h.push(N,N+1,P):h.push(N+1,N,P),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gr=class s extends Ae{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Jt(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new U,d=new Pt,f=new U,m=new U,x=new U,p=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let _=0;_<=e;_++){let S=i+_*h*n,y=Math.sin(S),w=Math.cos(S);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*y,u.y=t[M].y,u.z=t[M].x*w,a.push(u.x,u.y,u.z),d.x=_/e,d.y=M/(t.length-1),o.push(d.x,d.y);let v=l[3*M+0]*y,b=l[3*M+1],R=l[3*M+0]*w;c.push(v,b,R)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let y=S+_*t.length,w=y,M=y+t.length,v=y+t.length+1,b=y+1;r.push(w,M,b),r.push(v,b,M)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var vi=class s extends Ae{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let _=g*d-a;for(let S=0;S<c;S++){let y=S*u-r;m.push(y,-_,0),x.push(0,0,1),p.push(S/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let S=_+c*g,y=_+c*(g+1),w=_+1+c*(g+1),M=_+1+c*g;f.push(S,y,M),f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var xr=class s extends Ae{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){let _=[],S=g/i,y=a+S*o,w=t*Math.cos(y),M=Math.sqrt(t*t-w*w),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let R=b/e,A=n+R*r;u.x=-M*Math.cos(A),u.y=w,u.z=M*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(R+v,1-S),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let S=h[g][_+1],y=h[g][_],w=h[g+1][_],M=h[g+1][_+1];(g!==0||a>0)&&f.push(S,y,M),(g!==i-1||l<Math.PI)&&f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ls(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(kh(n))n.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(kh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function si(s){let t={};for(let e=0;e<s.length;e++){let i=ls(s[e]);for(let n in i)t[n]=i[n]}return t}function kh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function wf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function yc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var zo={clone:ls,merge:si},Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ce=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Gt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Pt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ne().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(n.value);break;case"m4":this.uniforms[i].value=new qt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Da=class extends ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_i=class extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ts=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Na=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ss(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ua(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Un=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},za=class extends Un{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vl:r=t,o=2*e-i;break;case Gl:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vl:a=t,l=2*i-e;break;case Gl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,_=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,S=(-1-f)*p+(1.5+f)*x+.5*m,y=f*p-f*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+_*a[c+w]+S*a[l+w]+y*a[u+w];return r}},Ua=class extends Un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Fa=class extends Un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ka=class extends Un{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(n-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=f*d+m*2,_=u[g],S=u[g+1],y=t*d+m*2,w=h[y],M=h[y+1],v=Rf(i,e,_,w,n);r[m]=Ru(v,x,S,M,p)}return r}};function Ru(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Af(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Rf(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Ru(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Af(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ua(t.settings)&&(i.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case Ea:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break;case Bl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return ma;case this.InterpolantFactoryMethodBezier:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ua(this.settings)&&(Oh(this.settings.inTangents,t),Oh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ua(this.settings)&&(Bh(this.settings.inTangents,t),Bh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Qd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ma,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ua(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Oh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Bh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Ea;var Fn=class extends yi{constructor(t,e,i){super(t,e,i)}};Fn.prototype.ValueTypeName="bool";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=ar;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}};Oa.prototype.ValueTypeName="color";var Ba=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}};Ba.prototype.ValueTypeName="number";var Ha=class extends Un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)qe.slerpFlat(r,0,a,c-o,a,c,l);return r}},vr=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends yi{constructor(t,e,i){super(t,e,i)}};kn.prototype.ValueTypeName="string";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=ar;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}};Va.prototype.ValueTypeName="vector";var xa={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Hh(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Hh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Hh(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ga=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cu=new Ga,Us=class{constructor(t){this.manager=t!==void 0?t:Cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Us.DEFAULT_MATERIAL_NAME="__DEFAULT";var ws=new WeakMap,Wa=class extends Us{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=xa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=ws.get(a);u===void 0&&(u=[],ws.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Is("img");function l(){h(),e&&e(this);let u=ws.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ws.delete(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),xa.remove(`image:${t}`);let d=ws.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}ws.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var _r=class extends Us{constructor(t){super(t)}load(t,e,i,n){let r=new ni,a=new Wa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},yr=class extends hi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Mr=class extends yr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ol=new qt,Vh=new U,Gh=new U,qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zn,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vh),Gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ol,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ol)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},da=new U,fa=new qe,Yi=new U,br=class extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(da,fa,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,fa,Yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(da,fa,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,fa,Yi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Pn=new U,Wh=new Pt,qh=new Pt,ei=class extends br{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z)}getViewSize(t,e){return this.getViewBounds(t,Wh,qh),e.subVectors(qh,Wh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var yn=class extends br{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wl=class extends qa{constructor(){super(new yn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.shadow=new Wl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var es=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ts=-90,Es=1,Fs=class extends hi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ei(Ts,Es,t,e);n.layers=this.layers,this.add(n);let r=new ei(Ts,Es,t,e);r.layers=this.layers,this.add(r);let a=new ei(Ts,Es,t,e);a.layers=this.layers,this.add(a);let o=new ei(Ts,Es,t,e);o.layers=this.layers,this.add(o);let l=new ei(Ts,Es,t,e);l.layers=this.layers,this.add(l);let c=new ei(Ts,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},$a=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mc="\\[\\]\\.:\\/",Cf=new RegExp("["+Mc+"]","g"),bc="[^"+Mc+"]",If="[^"+Mc.replace("\\.","")+"]",Pf=/((?:WC+[\/:])*)/.source.replace("WC",bc),Lf=/(WCOD+)?/.source.replace("WCOD",If),Df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),Nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),zf=new RegExp("^"+Pf+Lf+Df+Nf+"$"),Uf=["material","materials","bones","map"],pa=["__proto__","constructor","prototype"],ql=class{constructor(t,e,i){let n=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cf,"")}static parseTrackName(t){let e=zf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Uf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(pa.includes(i)||pa.includes(e.objectIndex)||pa.includes(n)||pa.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=ql;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ov=new Float32Array(1);var Rc=class Rc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Rc.prototype.isMatrix2=!0;var $l=Rc;function Sc(s,t,e,i){let n=Ff(i);switch(e){case dc:return s*t;case Ja:return s*t/n.components*n.byteLength;case Qa:return s*t/n.components*n.byteLength;case Hn:return s*t*2/n.components*n.byteLength;case to:return s*t*2/n.components*n.byteLength;case fc:return s*t*3/n.components*n.byteLength;case bi:return s*t*4/n.components*n.byteLength;case eo:return s*t*4/n.components*n.byteLength;case Er:case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Rr:case Cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case no:case ro:return Math.max(s,16)*Math.max(t,8)/4;case io:case so:return Math.max(s,8)*Math.max(t,8)/2;case ao:case oo:case co:case ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case lo:case Ir:case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case mo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case go:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case bo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case So:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case To:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ao:case Ro:case Co:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Io:case Po:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Pr:case Lo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ff(s){switch(s){case di:case lc:return{byteLength:1,components:1};case Bs:case cc:case $e:return{byteLength:2,components:1};case Za:case Ka:return{byteLength:2,components:4};case Gi:case ja:case Mi:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ku(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Of(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let m=1;m<d.length;m++){let x=d[f],p=d[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let p=d[m];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$f=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yf=`#ifdef USE_BATCHING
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
#endif`,jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qf=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pp=`#ifdef USE_ANISOTROPY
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
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,Fp=`uniform sampler2D dfgLUT;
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
}`,kp=`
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform float backgroundBlurriness;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,Ym=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
}`,n0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,a0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,l0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,d0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,v0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Bf,alphahash_pars_fragment:Hf,alphamap_fragment:Vf,alphamap_pars_fragment:Gf,alphatest_fragment:Wf,alphatest_pars_fragment:qf,aomap_fragment:$f,aomap_pars_fragment:Xf,batching_pars_vertex:Yf,batching_vertex:jf,begin_vertex:Zf,beginnormal_vertex:Kf,bsdfs:Jf,iridescence_fragment:Qf,bumpmap_pars_fragment:tp,clipping_planes_fragment:ep,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:np,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:ap,color_pars_vertex:op,color_vertex:lp,common:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:fp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:xp,envmap_common_pars_fragment:vp,envmap_pars_fragment:_p,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Pp,envmap_vertex:Mp,fog_vertex:bp,fog_pars_vertex:Sp,fog_fragment:wp,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Ap,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Cp,lights_pars_begin:Ip,lights_toon_fragment:Lp,lights_toon_pars_fragment:Dp,lights_phong_fragment:Np,lights_phong_pars_fragment:zp,lights_physical_fragment:Up,lights_physical_pars_fragment:Fp,lights_fragment_begin:kp,lights_fragment_maps:Op,lights_fragment_end:Bp,lightprobes_pars_fragment:Hp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:qp,map_fragment:$p,map_pars_fragment:Xp,map_particle_fragment:Yp,map_particle_pars_fragment:jp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:Jp,morphcolor_vertex:Qp,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:im,normal_fragment_begin:nm,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:am,normal_vertex:om,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:dm,opaque_fragment:fm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:xm,dithering_pars_fragment:vm,roughnessmap_fragment:_m,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:bm,shadowmap_vertex:Sm,shadowmask_pars_fragment:wm,skinbase_vertex:Tm,skinning_pars_vertex:Em,skinning_vertex:Am,skinnormal_vertex:Rm,specularmap_fragment:Cm,specularmap_pars_fragment:Im,tonemapping_fragment:Pm,tonemapping_pars_fragment:Lm,transmission_fragment:Dm,transmission_pars_fragment:Nm,uv_pars_fragment:zm,uv_pars_vertex:Um,uv_vertex:Fm,worldpos_vertex:km,background_vert:Om,background_frag:Bm,backgroundCube_vert:Hm,backgroundCube_frag:Vm,cube_vert:Gm,cube_frag:Wm,depth_vert:qm,depth_frag:$m,distance_vert:Xm,distance_frag:Ym,equirect_vert:jm,equirect_frag:Zm,linedashed_vert:Km,linedashed_frag:Jm,meshbasic_vert:Qm,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:i0,meshmatcap_vert:n0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:a0,meshphong_vert:o0,meshphong_frag:l0,meshphysical_vert:c0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:d0,points_vert:f0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:x0,sprite_frag:v0},zr=class extends Ee{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new fr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new zs(5,5,5),r=new ce({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:ns});r.uniforms.tEquirect.value=e;let a=new ae(n,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=be),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},ko=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new ae(new zs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Mn||t.mapping===Bn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Iu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oo(s,t,e){return new zr(s,{minFilter:ci,generateMipmaps:t,type:$e,colorSpace:Ji,depthBuffer:e})}function Gs(s,t,e){return new ce({name:s,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:je,blending:ns,depthTest:!1,depthWrite:!1})}function Iu(s){return Gs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pu(s){return Gs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _0=256,Lu=256,y0=512,Pc=class{constructor(t){this._cubeMapGenerator=new ko(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(No(6/r),16),_0),o=Math.min(2*a,Lu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Oo(a,!1,!1),i.texture.minFilter=be);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=M0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Mn||t.mapping===Bn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(No(n),Lu),y0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function M0(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},rn={basic:{uniforms:si([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:si([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:si([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:si([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:si([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:si([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:si([xt.points,xt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:si([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:si([xt.common,xt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:si([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:si([xt.sprite,xt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:si([xt.common,xt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:si([xt.lights,xt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};rn.physical={uniforms:si([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Uo={r:0,b:0,g:0},b0=new qt,Ju=new Ht;Ju.set(-1,0,0,0,1,0,0,0,1);function S0(s,t,e,i,n,r){let a=new Gt(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function x(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Mn||v===Bn||v===as||v===Tr)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(w):M=t.get(M)}return M}function p(w){let M=w.background,v=f.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(w,v));let b=w.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==b){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Pc(s)),v.renderTarget=m.fromTexture(M,b,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function g(w){let M=!1,v=x(w);v===null?S(a,o):v&&v.isColor&&(S(v,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(w,M){let v=x(M);v&&v.isCubeTexture?(c===void 0&&(c=new ae(new zs(1,1,1),new ce({name:"BackgroundCubeMaterial",uniforms:ls(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ju),c.material.toneMapped=ee.getTransfer(v.colorSpace)!==le,(h!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ae(new vi(2,2),new ce({name:"BackgroundMaterial",uniforms:ls(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ee.getTransfer(v.colorSpace)!==le,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,M){w.getRGB(Uo,yc(s)),e.buffers.color.setClear(Uo.r,Uo.g,Uo.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:g,addToRenderList:_,dispose:y}}function w0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(L,C,P,N,O){let G=!1,B=u(L,N,P,C);r!==B&&(r=B,c(r.object)),G=f(L,N,P,O),G&&m(L,N,P,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(L,C,P,N),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,C,P,N){let O=N.wireframe===!0,G=i[C.id];G===void 0&&(G={},i[C.id]=G);let B=L.isInstancedMesh===!0?L.id:0,X=G[B];X===void 0&&(X={},G[B]=X);let q=X[P.id];q===void 0&&(q={},X[P.id]=q);let J=q[O];return J===void 0&&(J=d(l()),q[O]=J),J}function d(L){let C=[],P=[],N=[];for(let O=0;O<e;O++)C[O]=0,P[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:N,object:L,attributes:{},index:null}}function f(L,C,P,N){let O=r.attributes,G=C.attributes,B=0,X=P.getAttributes();for(let q in X)if(X[q].location>=0){let ct=O[q],bt=G[q];if(bt===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(bt=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(bt=L.instanceColor)),ct===void 0||ct.attribute!==bt||bt&&ct.data!==bt.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function m(L,C,P,N){let O={},G=C.attributes,B=0,X=P.getAttributes();for(let q in X)if(X[q].location>=0){let ct=G[q];ct===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(ct=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(ct=L.instanceColor));let bt={};bt.attribute=ct,ct&&ct.data&&(bt.data=ct.data),O[q]=bt,B++}r.attributes=O,r.attributesNum=B,r.index=N}function x(){let L=r.newAttributes;for(let C=0,P=L.length;C<P;C++)L[C]=0}function p(L){g(L,0)}function g(L,C){let P=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;P[L]=1,N[L]===0&&(s.enableVertexAttribArray(L),N[L]=1),O[L]!==C&&(s.vertexAttribDivisor(L,C),O[L]=C)}function _(){let L=r.newAttributes,C=r.enabledAttributes;for(let P=0,N=C.length;P<N;P++)C[P]!==L[P]&&(s.disableVertexAttribArray(P),C[P]=0)}function S(L,C,P,N,O,G,B){B===!0?s.vertexAttribIPointer(L,C,P,O,G):s.vertexAttribPointer(L,C,P,N,O,G)}function y(L,C,P,N){x();let O=N.attributes,G=P.getAttributes(),B=C.defaultAttributeValues;for(let X in G){let q=G[X];if(q.location>=0){let J=O[X];if(J===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let ct=J.normalized,bt=J.itemSize,kt=t.get(J);if(kt===void 0)continue;let j=kt.buffer,gt=kt.type,St=kt.bytesPerElement,Ct=gt===s.INT||gt===s.UNSIGNED_INT||J.gpuType===ja;if(J.isInterleavedBufferAttribute){let yt=J.data,Wt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Pe=J.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Nt=0;Nt<q.locationSize;Nt++)g(q.location+Nt,yt.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Nt=0;Nt<q.locationSize;Nt++)p(q.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let Nt=0;Nt<q.locationSize;Nt++)S(q.location+Nt,bt/q.locationSize,gt,ct,Wt*St,(Pe+bt/q.locationSize*Nt)*St,Ct)}else{if(J.isInstancedBufferAttribute){for(let yt=0;yt<q.locationSize;yt++)g(q.location+yt,J.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let yt=0;yt<q.locationSize;yt++)p(q.location+yt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let yt=0;yt<q.locationSize;yt++)S(q.location+yt,bt/q.locationSize,gt,ct,bt*St,bt/q.locationSize*yt*St,Ct)}}else if(B!==void 0){let ct=B[X];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(q.location,ct);break;case 3:s.vertexAttrib3fv(q.location,ct);break;case 4:s.vertexAttrib4fv(q.location,ct);break;default:s.vertexAttrib1fv(q.location,ct)}}}}_()}function w(){R();for(let L in i){let C=i[L];for(let P in C){let N=C[P];for(let O in N){let G=N[O];for(let B in G)h(G[B].object),delete G[B];delete N[O]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let C=i[L.id];for(let P in C){let N=C[P];for(let O in N){let G=N[O];for(let B in G)h(G[B].object),delete G[B];delete N[O]}}delete i[L.id]}function v(L){for(let C in i){let P=i[C];for(let N in P){let O=P[N];if(O[L.id]===void 0)continue;let G=O[L.id];for(let B in G)h(G[B].object),delete G[B];delete O[L.id]}}}function b(L){for(let C in i){let P=i[C],N=L.isInstancedMesh===!0?L.id:0,O=P[N];if(O!==void 0){for(let G in O){let B=O[G];for(let X in B)h(B[X].object),delete B[X];delete O[G]}delete P[N],Object.keys(P).length===0&&delete i[C]}}}function R(){A(),a=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function T0(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function E0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==bi&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===$e&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==di&&v!==Mi&&!b&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:M}}function A0(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Vi,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!n||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,S=_*4,y=g.clippingState||null;l.value=y,y=h(m,d,S,f);for(let w=0;w!==S;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,y=f;S!==x;++S,y+=4)a.copy(u[S]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Du=256,R0=3,C0=20,Qu=256,td=16,I0=3,P0=new U,L0=new Gt,Vs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ko(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=P0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(L0));let p=new Fs(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Du,No(t))}_fromTexture(t,e){t.mapping===Mn||t.mapping===Bn?this._setSize(t.image.length===0?Du:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Oo(t,!1,!1),i=Math.log2(t)-R0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Oo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=D0(),this._integrationMaterial=N0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/td);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-I0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Qu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=z0());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function D0(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qu}u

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
	`)}function N0(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:td}},`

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
	`)}function z0(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C0}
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
	`)}function U0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===as||f===Tr)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new zr(m.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===as||f===Tr,x=f===Mn||f===Bn;if(m||x){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Vs(s)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return m&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Vs(s)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===as?d.mapping=Mn:f===Tr&&(d.mapping=Bn),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function F0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Zi("WebGLRenderer: "+i+" extension not supported."),n}}}function k0(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],s.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,S=p.count>=65535?dr:ur,y=new S(Math.ceil(_/3)*6,1),w=y.array;if(x!==null){let v=x.array;g=x.version;for(let b=0,R=0;b<_;b+=3){let A=v[b+0],L=v[b+1],C=v[b+2];w[R++]=A,w[R++]=L,w[R++]=L,w[R++]=C,w[R++]=C,w[R++]=A}}else{g=p.version;for(let v=0,b=0;v<_;v+=3){let R=v+0,A=v+1,L=v+2;w[b++]=R,w[b++]=A,w[b++]=A,w[b++]=L,w[b++]=L,w[b++]=R}}y.version=g;let M=r.get(m);M&&t.remove(M),r.set(m,y)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in n){let x=n[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function O0(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function B0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function H0(s,t,e){let i=new WeakMap,n=new ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*u),v=new lr(M,y,w,u);v.type=Mi,v.needsUpdate=!0;let b=S*4;for(let A=0;A<u;A++){let L=p[A],C=g[A],P=_[A],N=y*w*4*A;for(let O=0;O<L.count;O++){let G=O*b;f===!0&&(n.fromBufferAttribute(L,O),M[N+G+0]=n.x,M[N+G+1]=n.y,M[N+G+2]=n.z,M[N+G+3]=0),m===!0&&(n.fromBufferAttribute(C,O),M[N+G+4]=n.x,M[N+G+5]=n.y,M[N+G+6]=n.z,M[N+G+7]=0),x===!0&&(n.fromBufferAttribute(P,O),M[N+G+8]=n.x,M[N+G+9]=n.y,M[N+G+10]=n.z,M[N+G+11]=P.itemSize===4?n.w:1)}}d={count:u,texture:v,size:new Pt(y,w)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function V0(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var G0={[Ql]:"LINEAR_TONE_MAPPING",[tc]:"REINHARD_TONE_MAPPING",[ec]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[sc]:"AGX_TONE_MAPPING",[rc]:"NEUTRAL_TONE_MAPPING",[nc]:"CUSTOM_TONE_MAPPING"};function W0(s,t,e,i,n,r){let a=new Ee(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ae;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let u=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ae(h,u),f=new yn(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,S=[],y=!1,w=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let b=0;b<S.length;b++){let R=S[b];R.setSize&&R.setSize(M,v)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let v=a.width,b=a.height;S.length>0&&o===null&&(o=new Ee(v,b,{type:$e,depthBuffer:!1,stencilBuffer:!1}),l=new Ee(v,b,{type:$e,depthBuffer:!1,stencilBuffer:!1}));let R=n===!0&&S.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new _n(v,b),r===!0&&(c.format=en,c.type=os)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<S.length;A++){let L=S[A];L.setSize&&L.setSize(v,b),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,v){if(p||M.toneMapping===Pi&&S.length===0)return!1;if(_=v,v!==null){let b=v.width,R=v.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Pi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,p=!0;let v=performance.now(),b=(v-w)/1e3;w=v;let R=a,A=o;for(let L=0;L<S.length;L++){let C=S[L];C.enabled!==!1&&(C.render(M,A,R,b),C.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,u.defines={},ee.getTransfer(m)===le&&(u.defines.SRGB_TRANSFER="");let L=G0[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(_),M.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ed=new ni,id=new _n(1,1),nd=new pr(1),sd=new lr,rd=new Ia,ad=new fr,Nu=[],zu=[],Uu=new Float32Array(16),Fu=new Float32Array(9),ku=new Float32Array(4);function Ws(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Nu[n];if(r===void 0&&(r=new Float32Array(n),Nu[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ho(s,t){let e=zu[t];e===void 0&&(e=new Int32Array(t),zu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function q0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function $0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function X0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function Y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function j0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,i))return;ku.set(i),s.uniformMatrix2fv(this.addr,!1,ku),Oe(e,i)}}function Z0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,i))return;Fu.set(i),s.uniformMatrix3fv(this.addr,!1,Fu),Oe(e,i)}}function K0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,i))return;Uu.set(i),s.uniformMatrix4fv(this.addr,!1,Uu),Oe(e,i)}}function J0(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function ig(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function Vo(s){return s.version===0&&(s.compareFunction=gc,s.needsUpdate=!0),s}function ag(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Vo(id):r=ed,e.setTexture2D(t||r,n)}function og(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||rd,n)}function lg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Vo(nd):r=ad,e.setTextureCube(t||r,n)}function cg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||sd,n)}function hg(s){switch(s){case 5126:return q0;case 35664:return $0;case 35665:return X0;case 35666:return Y0;case 35674:return j0;case 35675:return Z0;case 35676:return K0;case 5124:case 35670:return J0;case 35667:case 35671:return Q0;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ig;case 36294:return ng;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(s,t){s.uniform1fv(this.addr,t)}function dg(s,t){let e=Ws(t,this.size,2);s.uniform2fv(this.addr,e)}function fg(s,t){let e=Ws(t,this.size,3);s.uniform3fv(this.addr,e)}function pg(s,t){let e=Ws(t,this.size,4);s.uniform4fv(this.addr,e)}function mg(s,t){let e=Ws(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function gg(s,t){let e=Ws(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function xg(s,t){let e=Ws(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function vg(s,t){s.uniform1iv(this.addr,t)}function _g(s,t){s.uniform2iv(this.addr,t)}function yg(s,t){s.uniform3iv(this.addr,t)}function Mg(s,t){s.uniform4iv(this.addr,t)}function bg(s,t){s.uniform1uiv(this.addr,t)}function Sg(s,t){s.uniform2uiv(this.addr,t)}function wg(s,t){s.uniform3uiv(this.addr,t)}function Tg(s,t){s.uniform4uiv(this.addr,t)}function Eg(s,t,e){let i=this.cache,n=t.length,r=Ho(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Vo(id):a=ed;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Ag(s,t,e){let i=this.cache,n=t.length,r=Ho(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||rd,r[a])}function Rg(s,t,e){let i=this.cache,n=t.length,r=Ho(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Vo(nd):a=ad;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Cg(s,t,e){let i=this.cache,n=t.length,r=Ho(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||sd,r[a])}function Ig(s){switch(s){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return _g;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return bg;case 36294:return Sg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}var Lc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}},Dc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ig(e.type)}},Nc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Cc=/(\w+)(\])?(\[|\.)?/g;function Ou(s,t){s.seq.push(t),s.map[t.id]=t}function Pg(s,t,e){let i=s.name,n=i.length;for(Cc.lastIndex=0;;){let r=Cc.exec(i),a=Cc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Ou(e,c===void 0?new Lc(o,s,t):new Dc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Nc(o),Ou(e,u)),e=u}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Pg(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Bu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Lg=37297,Dg=0;function Ng(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Hu=new Ht;function zg(s){ee._getMatrix(Hu,ee.workingColorSpace,s);let t=`mat3( ${Hu.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case or:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Vu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ng(s.getShaderSource(t),o)}else return r}function Ug(s,t){let e=zg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fg={[Ql]:"Linear",[tc]:"Reinhard",[ec]:"Cineon",[ic]:"ACESFilmic",[sc]:"AgX",[rc]:"Neutral",[nc]:"Custom"};function kg(s,t){let e=Fg[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new U;function Og(){ee.getLuminanceCoefficients(Fo);let s=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Hg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Nr(s){return s!==""}function Gu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(s){return s.replace(Gg,Wg)}function Wg(s,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zc(e)}var qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(s){return s.replace(qg,$g)}function $g(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function $u(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Xg={[is]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Yg(s){return Xg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jg={[Bn]:"ENVMAP_MODE_REFRACTION"};function Zg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":jg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kg={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[uu]:"ENVMAP_BLENDING_MIX",[du]:"ENVMAP_BLENDING_ADD"};function Jg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Kg[s.combine]||"ENVMAP_BLENDING_NONE"}function Qg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Yg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zg(e),u=Jg(e),d=Bg(e),f=Hg(r),m=n.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Nr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Nr).join(`
`),p.length>0&&(p+=`
`)):(x=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),p=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Pi?kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Ug("linearToOutputTexel",e.outputColorSpace),Og(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),a=zc(a),a=Gu(a,e),a=Wu(a,e),o=zc(o),o=Gu(o,e),o=Wu(o,e),a=qu(a),o=qu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+a,S=g+p+o,y=Bu(n,n.VERTEX_SHADER,_),w=Bu(n,n.FRAGMENT_SHADER,S);n.attachShader(m,y),n.attachShader(m,w),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function M(A){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(m)||"",C=n.getShaderInfoLog(y)||"",P=n.getShaderInfoLog(w)||"",N=L.trim(),O=C.trim(),G=P.trim(),B=!0,X=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,y,w);else{let q=Vu(n,y,"vertex"),J=Vu(n,w,"fragment");Ft("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+q+`
`+J)}else N!==""?Bt("WebGLProgram: Program Info Log:",N):(O===""||G==="")&&(X=!1);X&&(A.diagnostics={runnable:B,programLog:N,vertexShader:{log:O,prefix:x},fragmentShader:{log:G,prefix:p}})}n.deleteShader(y),n.deleteShader(w),v=new Hs(n,m),b=Vg(n,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(m,Lg)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var tx=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Fc(t),e.set(t,i)),i}},Fc=class{constructor(t){this.id=tx++,this.code=t,this.usedTimes=0}};function ex(s){return s===Hn||s===Ir||s===Pr}function ix(s,t,e,i,n,r){let a=new cr,o=new Uc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,R,A,L,C){let P=A.fog,N=L.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||O,G),X=d[v.type],q=i.precision;v.precision!==null&&(q=i.getMaxPrecision(v.precision),q!==v.precision&&Bt("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ct=J!==void 0?J.length:0,bt=0;N.morphAttributes.position!==void 0&&(bt=1),N.morphAttributes.normal!==void 0&&(bt=2),N.morphAttributes.color!==void 0&&(bt=3);let kt,j,gt,St;if(X){let _t=rn[X];kt=_t.vertexShader,j=_t.fragmentShader}else{kt=v.vertexShader,j=v.fragmentShader;let _t=o.getVertexShaderStage(v),jt=o.getFragmentShaderStage(v);o.update(v,_t,jt),gt=_t.id,St=jt.id}let Ct=s.getRenderTarget(),yt=s.state.buffers.depth.getReversed(),Wt=L.isInstancedMesh===!0,Pe=L.isBatchedMesh===!0,Nt=!!v.map,ue=!!v.matcap,ve=!!B,Qt=ve&&B.isPMREMTexture===!0,Xe=!!v.aoMap,we=!!v.lightMap,Si=!!v.bumpMap&&v.wireframe===!1,_e=!!v.normalMap,zi=!!v.displacementMap,Ye=!!v.emissiveMap,pi=!!v.metalnessMap,wi=!!v.roughnessMap,Ti=v.anisotropy>0,F=v.clearcoat>0,Ei=v.diffuseRoughness>0,ye=v.dispersion>0,Me=v.retroreflectivity>0,ht=v.iridescence>0,ze=v.sheen>0,zt=v.transmission>0,Vt=Ti&&!!v.anisotropyMap,I=F&&!!v.clearcoatMap,T=F&&!!v.clearcoatNormalMap,H=F&&!!v.clearcoatRoughnessMap,it=Ei&&!!v.diffuseRoughnessMap,Q=ht&&!!v.iridescenceMap,ot=ht&&!!v.iridescenceThicknessMap,ut=ze&&!!v.sheenColorMap,Z=ze&&!!v.sheenRoughnessMap,K=!!v.specularMap,lt=!!v.specularColorMap,wt=!!v.specularIntensityMap,D=zt&&!!v.transmissionMap,Y=zt&&!!v.thicknessMap,nt=!!v.gradientMap,rt=!!v.alphaMap,mt=v.alphaTest>0,vt=!!v.alphaHash,Ut=!!v.extensions,st=Pi;v.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(st=s.toneMapping);let Xt=Qt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Rt={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:kt,fragmentShader:j,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:Pe,batchingColor:Pe&&L._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&L.instanceColor!==null,instancingMorph:Wt&&L.morphTexture!==null,outputColorSpace:Ct===null?s.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Nt,matcap:ue,envMap:ve,envMapMode:ve&&B.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Xt.length-1:null,envMapSize:Qt?Xt[0].width:null,aoMap:Xe,lightMap:we,bumpMap:Si,normalMap:_e,displacementMap:zi,emissiveMap:Ye,normalMapObjectSpace:_e&&v.normalMapType===mu,normalMapTangentSpace:_e&&v.normalMapType===Do,packedNormalMap:_e&&v.normalMapType===Do&&ex(v.normalMap.format),metalnessMap:pi,roughnessMap:wi,anisotropy:Ti,anisotropyMap:Vt,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:Ei,diffuseRoughnessMap:it,dispersion:ye,retroreflection:Me,iridescence:ht,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:ze,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:K,specularColorMap:lt,specularIntensityMap:wt,transmission:zt,transmissionMap:D,thicknessMap:Y,gradientMap:nt,opaque:v.transparent===!1&&v.blending===Os&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:vt,combine:v.combine,mapUv:Nt&&f(v.map.channel),aoMapUv:Xe&&f(v.aoMap.channel),lightMapUv:we&&f(v.lightMap.channel),bumpMapUv:Si&&f(v.bumpMap.channel),normalMapUv:_e&&f(v.normalMap.channel),displacementMapUv:zi&&f(v.displacementMap.channel),emissiveMapUv:Ye&&f(v.emissiveMap.channel),metalnessMapUv:pi&&f(v.metalnessMap.channel),roughnessMapUv:wi&&f(v.roughnessMap.channel),anisotropyMapUv:Vt&&f(v.anisotropyMap.channel),clearcoatMapUv:I&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(v.sheenRoughnessMap.channel),specularMapUv:K&&f(v.specularMap.channel),specularColorMapUv:lt&&f(v.specularColorMap.channel),specularIntensityMapUv:wt&&f(v.specularIntensityMap.channel),transmissionMapUv:D&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:rt&&f(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_e||Ti),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Nt||rt),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&_e===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:bt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:Nt&&v.map.isVideoTexture===!0&&ee.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:Ye&&v.emissiveMap.isVideoTexture===!0&&ee.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ce,flipSided:v.side===je,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ut&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&v.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)b.push(R),b.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(b,v),g(b,v)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let b=d[v.type],R;if(b){let A=rn[b];R=zo.clone(A.uniforms)}else R=v.uniforms;return R}function S(v,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new Qg(s,b,v,n),c.push(R),h.set(b,R)),R}function y(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:M}}function nx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function sx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Xu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,x,p,g){let _=s[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},s[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=p,_.group=g),t++,_}function l(d,f,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let S=o(d,f,m,x,p,g);m.transmission>0?i.push(S):m.transparent===!0?n.push(S):e.push(S)}function c(d,f,m,x,p,g){let _=o(d,f,m,x,p,g);m.transmission>0?i.unshift(_):m.transparent===!0?n.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||sx),i.length>1&&i.sort(f||Xu),n.length>1&&n.sort(f||Xu)}function u(){for(let d=t,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function rx(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Yu,s.set(i,[a])):n>=r.length?(a=new Yu,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ax(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Gt};break;case"SpotLight":e={position:new U,direction:new U,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function ox(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var lx=0;function cx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function hx(s){let t=new ax,e=ox(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new U,r=new qt,a=new qt;function o(c){let h=0,u=0,d=0,f=0,m=0,x=0,p=0,g=0,_=0,S=0,y=0,w=0,M=0,v=0,b=0,R=0;c.sort(cx);for(let L=0,C=c.length;L<C;L++){let P=c[L],N=P.color,O=P.intensity,G=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Hn?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*O,u+=N.g*O,d+=N.b*O;else if(P.isSunLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,J=e.get(P);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=J,i.sunShadowMap[m]=B;let ct=q.getViewportCount();for(let bt=0;bt<ct;bt++)i.sunShadowMatrix[x+bt]=q.getMatrix(bt),i.sunShadowCascade[x+bt]=q._cascadeData[bt];x+=ct,m++}i.sun[f]=X,f++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,J=e.get(P);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=X,p++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(N).multiplyScalar(O),X.distance=G,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[_]=X;let q=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,q.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[_]=q.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=B,v++}_++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(N).multiplyScalar(O),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=X,S++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let q=P.shadow,J=e.get(P);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=X,g++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(O),X.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[y]=X,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==S||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=p,i.spot.length=_,i.rectArea.length=S,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=S,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=b,i.version=lx++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let y=c[_];if(y.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),d++}else if(y.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function ju(s){let t=new hx(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ux(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new ju(s),t.set(n,[o])):r>=a.length?(o=new ju(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`,px=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],mx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Zu=new qt,Dr=new U,Ic=new U;function gx(s,t,e){let i=new zn,n=new Pt,r=new Pt,a=new ne,o=new ts,l=new Na,c={},h=e.maxTextureSize,u={[On]:je,[je]:On,[Ce]:Ce},d=new ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:dx,fragmentShader:fx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ae;m.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let g=this.type;this.render=function(M,v,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Yh&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),C=s.state;C.setBlending(ns),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=g!==this.type;P&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=M.length;N<O;N++){let G=M[N],B=G.shadow;if(B===void 0){Bt("WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let X=B.getFrameExtents();n.multiply(X),r.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/X.x),n.x=r.x*X.x,B.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/X.y),n.y=r.y*X.y,B.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ks){if(G.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ee(n.x,n.y,{format:Hn,type:$e,minFilter:be,magFilter:be,generateMipmaps:!1}),B.map.texture.name=G.name+".shadowMap",B.map.depthTexture=new _n(n.x,n.y,Mi),B.map.depthTexture.name=G.name+".shadowMapDepth",B.map.depthTexture.format=Ki,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Se,B.map.depthTexture.magFilter=Se}else G.isPointLight?(B.map=new zr(n.x),B.map.depthTexture=new pr(n.x,Gi)):(B.map=new Ee(n.x,n.y),B.map.depthTexture=new _n(n.x,n.y,Gi)),B.map.depthTexture.name=G.name+".shadowMap",B.map.depthTexture.format=Ki,this.type===is?(B.map.depthTexture.compareFunction=q?mc:pc,B.map.depthTexture.minFilter=be,B.map.depthTexture.magFilter=be):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Se,B.map.depthTexture.magFilter=Se);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();G.isPointLight!==!0&&B.updateMatrices(G,b);let ct=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let bt=0;bt<J;bt++){let kt=B.getCamera(bt);if(G.isPointLight){let j=B.camera,gt=B.matrix,St=G.distance||j.far;St!==j.far&&(j.far=St,j.updateProjectionMatrix()),Dr.setFromMatrixPosition(G.matrixWorld),j.position.copy(Dr),Ic.copy(j.position),Ic.add(px[bt]),j.up.copy(mx[bt]),j.lookAt(Ic),j.updateMatrixWorld(),gt.makeTranslation(-Dr.x,-Dr.y,-Dr.z),Zu.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Zu,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,bt),s.clear();else{bt===0&&(s.setRenderTarget(B.map),s.clear());let j=B.getViewport(bt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),C.viewport(a)}i=B.getFrustum(bt),y(v,b,kt,G,ct,this.type)}B.isPointLightShadow!==!0&&this.type===ks&&_(B,b),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(R,A,L)};function _(M,v){let b=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ee(n.x,n.y,{format:Hn,type:$e}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(v,null,b,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(v,null,b,f,x,null)}function S(M,v,b,R){let A=null,L=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=b.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let C=A.uuid,P=v.uuid,N=c[C];N===void 0&&(N={},c[C]=N);let O=N[P];O===void 0&&(O=A.clone(),N[P]=O,v.addEventListener("dispose",w)),A=O}if(A.visible=v.visible,A.wireframe=v.wireframe,R===ks?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=s.properties.get(A);C.light=b}return A}function y(M,v,b,R,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===ks)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let N=t.update(M),O=M.material;if(Array.isArray(O)){let G=N.groups;for(let B=0,X=G.length;B<X;B++){let q=G[B],J=O[q.materialIndex];if(J&&J.visible){let ct=S(M,J,R,L);M.onBeforeShadow(s,M,v,b,N,ct,q),s.renderBufferDirect(b,null,N,ct,M,q),M.onAfterShadow(s,M,v,b,N,ct,q)}}}else if(O.visible){let G=S(M,O,R,L);M.onBeforeShadow(s,M,v,b,N,G,null),s.renderBufferDirect(b,null,N,G,M,null),M.onAfterShadow(s,M,v,b,N,G,null)}}let P=M.children;for(let N=0,O=P.length;N<O;N++)y(P[N],v,b,R,A,L)}function w(M){M.target.removeEventListener("dispose",w);for(let b in c){let R=c[b],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function xx(s,t){function e(){let D=!1,Y=new ne,nt=null,rt=new ne(0,0,0,0);return{setMask:function(mt){nt!==mt&&!D&&(s.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){D=mt},setClear:function(mt,vt,Ut,st,Xt){Xt===!0&&(mt*=st,vt*=st,Ut*=st),Y.set(mt,vt,Ut,st),rt.equals(Y)===!1&&(s.clearColor(mt,vt,Ut,st),rt.copy(Y))},reset:function(){D=!1,nt=null,rt.set(-1,0,0,0)}}}function i(){let D=!1,Y=!1,nt=null,rt=null,mt=null;return{setReversed:function(vt){if(Y!==vt){let Ut=t.get("EXT_clip_control");vt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Y=vt;let st=mt;mt=null,this.setClear(st)}},getReversed:function(){return Y},setTest:function(vt){vt?yt(s.DEPTH_TEST):Wt(s.DEPTH_TEST)},setMask:function(vt){nt!==vt&&!D&&(s.depthMask(vt),nt=vt)},setFunc:function(vt){if(Y&&(vt=Eu[vt]),rt!==vt){switch(vt){case va:s.depthFunc(s.NEVER);break;case _a:s.depthFunc(s.ALWAYS);break;case ya:s.depthFunc(s.LESS);break;case Rs:s.depthFunc(s.LEQUAL);break;case Ma:s.depthFunc(s.EQUAL);break;case ba:s.depthFunc(s.GEQUAL);break;case Sa:s.depthFunc(s.GREATER);break;case wa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=vt}},setLocked:function(vt){D=vt},setClear:function(vt){mt!==vt&&(mt=vt,Y&&(vt=1-vt),s.clearDepth(vt))},reset:function(){D=!1,nt=null,rt=null,mt=null,Y=!1}}}function n(){let D=!1,Y=null,nt=null,rt=null,mt=null,vt=null,Ut=null,st=null,Xt=null;return{setTest:function(Rt){D||(Rt?yt(s.STENCIL_TEST):Wt(s.STENCIL_TEST))},setMask:function(Rt){Y!==Rt&&!D&&(s.stencilMask(Rt),Y=Rt)},setFunc:function(Rt,_t,jt){(nt!==Rt||rt!==_t||mt!==jt)&&(s.stencilFunc(Rt,_t,jt),nt=Rt,rt=_t,mt=jt)},setOp:function(Rt,_t,jt){(vt!==Rt||Ut!==_t||st!==jt)&&(s.stencilOp(Rt,_t,jt),vt=Rt,Ut=_t,st=jt)},setLocked:function(Rt){D=Rt},setClear:function(Rt){Xt!==Rt&&(s.clearStencil(Rt),Xt=Rt)},reset:function(){D=!1,Y=null,nt=null,rt=null,mt=null,vt=null,Ut=null,st=null,Xt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,_=null,S=null,y=null,w=null,M=null,v=null,b=new Gt(0,0,0),R=0,A=!1,L=null,C=null,P=null,N=null,O=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=X>=1):q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=X>=2);let J=null,ct={},bt=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),j=new ne().fromArray(bt),gt=new ne().fromArray(kt);function St(D,Y,nt,rt){let mt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(D,vt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<nt;Ut++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(Y+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return vt}let Ct={};Ct[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),Ct[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ct[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(s.DEPTH_TEST),a.setFunc(Rs),_e(!1),zi(Xl),yt(s.CULL_FACE),we(ns);function yt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Wt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Pe(D,Y){return D===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Y&&d[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),d[s.DRAW_FRAMEBUFFER]=Y,d[s.READ_FRAMEBUFFER]=Y,!0):d[D]===Y?!1:(s.bindFramebuffer(D,Y),d[D]=Y,!0)}function Nt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),d[D]||null}function ue(D,Y){let nt=m,rt=!1;if(D){nt=f.get(Y),nt===void 0&&(nt=[],f.set(Y,nt));let mt=D.textures;if(nt.length!==mt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,Ut=mt.length;vt<Ut;vt++)nt[vt]=s.COLOR_ATTACHMENT0+vt;nt.length=mt.length,rt=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,rt=!0);rt&&s.drawBuffers(nt)}function ve(D){return x!==D?(s.useProgram(D),x=D,!0):!1}let Qt={[rs]:s.FUNC_ADD,[jh]:s.FUNC_SUBTRACT,[Zh]:s.FUNC_REVERSE_SUBTRACT};Qt[Kh]=s.MIN,Qt[Jh]=s.MAX;let Xe={[Qh]:s.ZERO,[ui]:s.ONE,[tu]:s.SRC_COLOR,[Zl]:s.SRC_ALPHA,[au]:s.SRC_ALPHA_SATURATE,[su]:s.DST_COLOR,[iu]:s.DST_ALPHA,[eu]:s.ONE_MINUS_SRC_COLOR,[Kl]:s.ONE_MINUS_SRC_ALPHA,[ru]:s.ONE_MINUS_DST_COLOR,[nu]:s.ONE_MINUS_DST_ALPHA,[ou]:s.CONSTANT_COLOR,[lu]:s.ONE_MINUS_CONSTANT_COLOR,[cu]:s.CONSTANT_ALPHA,[hu]:s.ONE_MINUS_CONSTANT_ALPHA};function we(D,Y,nt,rt,mt,vt,Ut,st,Xt,Rt){if(D===ns){p===!0&&(Wt(s.BLEND),p=!1);return}if(p===!1&&(yt(s.BLEND),p=!0),D!==ss){if(D!==g||Rt!==A){if((_!==rs||w!==rs)&&(s.blendEquation(s.FUNC_ADD),_=rs,w=rs),Rt)switch(D){case Os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wr:s.blendFunc(s.ONE,s.ONE);break;case Yl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ft("WebGLState: Invalid blending: ",D);break}else switch(D){case Os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Yl:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",D);break}S=null,y=null,M=null,v=null,b.set(0,0,0),R=0,g=D,A=Rt}return}mt=mt||Y,vt=vt||nt,Ut=Ut||rt,(Y!==_||mt!==w)&&(s.blendEquationSeparate(Qt[Y],Qt[mt]),_=Y,w=mt),(nt!==S||rt!==y||vt!==M||Ut!==v)&&(s.blendFuncSeparate(Xe[nt],Xe[rt],Xe[vt],Xe[Ut]),S=nt,y=rt,M=vt,v=Ut),(st.equals(b)===!1||Xt!==R)&&(s.blendColor(st.r,st.g,st.b,Xt),b.copy(st),R=Xt),g=D,A=!1}function Si(D,Y){D.side===Ce?Wt(s.CULL_FACE):yt(s.CULL_FACE);let nt=D.side===je;Y&&(nt=!nt),_e(nt),D.blending===Os&&D.transparent===!1?we(ns):we(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let rt=D.stencilWrite;o.setTest(rt),rt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),pi(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?yt(s.SAMPLE_ALPHA_TO_COVERAGE):Wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function _e(D){L!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),L=D)}function zi(D){D!==$h?(yt(s.CULL_FACE),D!==C&&(D===Xl?s.cullFace(s.BACK):D===Xh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Wt(s.CULL_FACE),C=D}function Ye(D){D!==P&&(B&&s.lineWidth(D),P=D)}function pi(D,Y,nt){D?(yt(s.POLYGON_OFFSET_FILL),(N!==Y||O!==nt)&&(N=Y,O=nt,a.getReversed()&&(Y=-Y,nt=-nt),s.polygonOffset(Y,nt))):Wt(s.POLYGON_OFFSET_FILL)}function wi(D){D?yt(s.SCISSOR_TEST):Wt(s.SCISSOR_TEST)}function Ti(D){D===void 0&&(D=s.TEXTURE0+G-1),J!==D&&(s.activeTexture(D),J=D)}function F(D,Y,nt){nt===void 0&&(J===null?nt=s.TEXTURE0+G-1:nt=J);let rt=ct[nt];rt===void 0&&(rt={type:void 0,texture:void 0},ct[nt]=rt),(rt.type!==D||rt.texture!==Y)&&(J!==nt&&(s.activeTexture(nt),J=nt),s.bindTexture(D,Y||Ct[D]),rt.type=D,rt.texture=Y)}function Ei(){let D=ct[J];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ye(){try{s.compressedTexImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Me(){try{s.compressedTexImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function ht(){try{s.texSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function ze(){try{s.texSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function zt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Vt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function I(){try{s.texStorage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function T(){try{s.texStorage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function H(){try{s.texImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function it(){try{s.texImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Q(D){return u[D]!==void 0?u[D]:s.getParameter(D)}function ot(D,Y){u[D]!==Y&&(s.pixelStorei(D,Y),u[D]=Y)}function ut(D){j.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function Z(D){gt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),gt.copy(D))}function K(D,Y){let nt=c.get(Y);nt===void 0&&(nt=new WeakMap,c.set(Y,nt));let rt=nt.get(D);rt===void 0&&(rt=s.getUniformBlockIndex(Y,D.name),s.uniformBlockBinding(Y,rt,rt),nt.set(D,rt))}function lt(D,Y,nt){let mt=c.get(Y).get(D);l[mt]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,nt),l[mt]=nt)}function wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,ct={},d={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,_=null,S=null,y=null,w=null,M=null,v=null,b=new Gt(0,0,0),R=0,A=!1,L=null,C=null,P=null,N=null,O=null,j.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Wt,bindFramebuffer:Pe,getBoundFramebuffer:Nt,drawBuffers:ue,useProgram:ve,setBlending:we,setMaterial:Si,setFlipSided:_e,setCullFace:zi,setLineWidth:Ye,setPolygonOffset:pi,setScissorTest:wi,activeTexture:Ti,bindTexture:F,unbindTexture:Ei,compressedTexImage2D:ye,compressedTexImage3D:Me,texImage2D:H,texImage3D:it,pixelStorei:ot,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:lt,texStorage2D:I,texStorage3D:T,texSubImage2D:ht,texSubImage3D:ze,compressedTexSubImage2D:zt,compressedTexSubImage3D:Vt,scissor:ut,viewport:Z,reset:wt}}function vx(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return p?new OffscreenCanvas(I,T):Is("canvas")}function _(I,T,H){let it=1,Q=Vt(I);if((Q.width>H||Q.height>H)&&(it=H/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ot=Math.floor(it*Q.width),ut=Math.floor(it*Q.height);d===void 0&&(d=g(ot,ut));let Z=T?g(ot,ut):d;return Z.width=ot,Z.height=ut,Z.getContext("2d").drawImage(I,0,0,ot,ut),Bt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+ut+")."),Z}else return"data"in I&&Bt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function S(I){return I.type===Mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){s.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(I,T,H,it,Q,ot=!1){if(I!==null){if(s[I]!==void 0)return s[I];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ut;it&&(ut=t.get("EXT_texture_norm16"),ut||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8),H===s.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),H===s.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),T===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),T===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8),H===s.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),H===s.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),T===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),T===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),T===s.RGB&&(H===s.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),H===s.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),T===s.RGBA){let K=ot?or:ee.getTransfer(Q);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=K===le?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),H===s.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(I,T){let H;return I?T===null||T===Gi||T===os?H=s.DEPTH24_STENCIL8:T===Mi?H=s.DEPTH32F_STENCIL8:T===Bs&&(H=s.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gi||T===os?H=s.DEPTH_COMPONENT24:T===Mi?H=s.DEPTH_COMPONENT32F:T===Bs&&(H=s.DEPTH_COMPONENT16),H}function b(I,T){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Se&&I.minFilter!==be?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=new WeakRef(I);i.get(I).__ref=T,m.add(T),x.register(I,T,T)}function A(I){let T=i.get(I).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function L(I){P(I.target)}function C(I){N(I.target)}function P(I){I.removeEventListener("dispose",L),A(I),G(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function N(I){I.removeEventListener("dispose",C),A(I),X(I)}function O(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):P(T))}m.clear(),u.clear()}function G(I){let T=i.get(I);if(T.__webglInit===void 0)return;let H=I.source,it=f.get(H);if(it){let Q=it[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(I),Object.keys(it).length===0&&f.delete(H)}i.remove(I)}function B(I){let T=i.get(I);s.deleteTexture(T.__webglTexture);let H=I.source,it=f.get(H);delete it[T.__cacheKey],a.memory.textures--}function X(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=I.depthTexture;if(H&&H.renderTarget===I&&P(H),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ot=0;ot<T.__webglFramebuffer[Q].length;ot++)s.deleteFramebuffer(T.__webglFramebuffer[Q][ot]);else s.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[Q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let it=I.textures;for(let Q=0,ot=it.length;Q<ot;Q++){let ut=i.get(it[Q]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(it[Q])}i.remove(I)}let q=0;function J(){q=0}function ct(){return q}function bt(I){q=I}function kt(){let I=q;return I>=n.maxTextures&&Bt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,I}function j(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function gt(I,T){let H=i.get(I);if(I.isVideoTexture&&ze(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let it=I.image;if(it===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(H,I,T);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+T)}function St(I,T){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){we(H,I,T);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+T)}function Ct(I,T){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){we(H,I,T);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+T)}function yt(I,T){let H=i.get(I);if(I.version>0&&H.__version!==I.version){Si(H,I,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+T)}let Wt={[Ci]:s.REPEAT,[ji]:s.CLAMP_TO_EDGE,[Ta]:s.MIRRORED_REPEAT},Pe={[Se]:s.NEAREST,[Ya]:s.NEAREST_MIPMAP_NEAREST,[oc]:s.NEAREST_MIPMAP_LINEAR,[be]:s.LINEAR,[fu]:s.LINEAR_MIPMAP_NEAREST,[ci]:s.LINEAR_MIPMAP_LINEAR},Nt={[xu]:s.NEVER,[gc]:s.ALWAYS,[vu]:s.LESS,[pc]:s.LEQUAL,[_u]:s.EQUAL,[mc]:s.GEQUAL,[yu]:s.GREATER,[Mu]:s.NOTEQUAL};function ue(I,T){let H=T.magFilter,it=T.minFilter;if(T.type===Mi&&T.format!==Ki&&T.format!==en&&t.has("OES_texture_float_linear")===!1&&((H!==Se||it!==Se&&it!==Ya)&&Zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Se,it=it!==Se&&it!==be&&T.mipmaps.length>0?Ya:Se),s.texParameteri(I,s.TEXTURE_WRAP_S,Wt[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Wt[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Wt[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Pe[H]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Pe[it]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Se||T.minFilter!==oc&&T.minFilter!==ci||T.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ve(I,T){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",L),R(T));let it=T.source,Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));let ot=j(T);if(ot!==I.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[ot].usedTimes++;let ut=Q[I.__cacheKey];ut!==void 0&&(Q[I.__cacheKey].usedTimes--,ut.usedTimes===0&&B(T)),I.__cacheKey=ot,I.__webglTexture=Q[ot].texture}return H}function Qt(I,T,H){return Math.floor(Math.floor(I/H)/T)}function Xe(I,T,H,it){let ot=I.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,H,it,T.data);else{ot.sort((wt,D)=>wt.start-D.start);let ut=0;for(let wt=1;wt<ot.length;wt++){let D=ot[ut],Y=ot[wt],nt=D.start+D.count,rt=Qt(Y.start,T.width,4),mt=Qt(D.start,T.width,4);Y.start<=nt+1&&rt===mt&&Qt(Y.start+Y.count-1,T.width,4)===rt?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++ut,ot[ut]=Y)}ot.length=ut+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let wt=0,D=ot.length;wt<D;wt++){let Y=ot[wt],nt=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),mt=nt%T.width,vt=Math.floor(nt/T.width),Ut=rt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(s.TEXTURE_2D,0,mt,vt,Ut,st,H,it,T.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function we(I,T,H){let it=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=s.TEXTURE_3D);let Q=ve(I,T),ot=T.source;e.bindTexture(it,I.__webglTexture,s.TEXTURE0+H);let ut=i.get(ot);if(ot.version!==ut.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=ee.getPrimaries(ee.workingColorSpace),Xt=T.colorSpace===bn?null:ee.getPrimaries(T.colorSpace),Rt=T.colorSpace===bn||st===Xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let K=_(T.image,!1,n.maxTextureSize);K=zt(T,K);let lt=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),D=M(T.internalFormat,lt,wt,T.normalized,T.colorSpace,T.isVideoTexture);ue(it,T);let Y,nt=T.mipmaps,rt=T.isVideoTexture!==!0,mt=ut.__version===void 0||Q===!0,vt=ot.dataReady,Ut=b(T,K);if(T.isDepthTexture)D=v(T.format===en,T.type),mt&&(rt?e.texStorage2D(s.TEXTURE_2D,1,D,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,D,K.width,K.height,0,lt,wt,null));else if(T.isDataTexture)if(nt.length>0){rt&&mt&&e.texStorage2D(s.TEXTURE_2D,Ut,D,nt[0].width,nt[0].height);for(let st=0,Xt=nt.length;st<Xt;st++)Y=nt[st],rt?vt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Y.width,Y.height,lt,wt,Y.data):e.texImage2D(s.TEXTURE_2D,st,D,Y.width,Y.height,0,lt,wt,Y.data);T.generateMipmaps=!1}else rt?(mt&&e.texStorage2D(s.TEXTURE_2D,Ut,D,K.width,K.height),vt&&Xe(T,K,lt,wt)):e.texImage2D(s.TEXTURE_2D,0,D,K.width,K.height,0,lt,wt,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){rt&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,D,nt[0].width,nt[0].height,K.depth);for(let st=0,Xt=nt.length;st<Xt;st++)if(Y=nt[st],T.format!==bi)if(lt!==null)if(rt){if(vt)if(T.layerUpdates.size>0){let Rt=Sc(Y.width,Y.height,T.format,T.type);for(let _t of T.layerUpdates){let jt=Y.data.subarray(_t*Rt/Y.data.BYTES_PER_ELEMENT,(_t+1)*Rt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,_t,Y.width,Y.height,1,lt,jt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,K.depth,lt,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,D,Y.width,Y.height,K.depth,0,Y.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?vt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,K.depth,lt,wt,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,D,Y.width,Y.height,K.depth,0,lt,wt,Y.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{rt&&mt&&e.texStorage2D(s.TEXTURE_2D,Ut,D,nt[0].width,nt[0].height);for(let st=0,Xt=nt.length;st<Xt;st++)Y=nt[st],T.format!==bi?lt!==null?rt?vt&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,Y.width,Y.height,lt,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,st,D,Y.width,Y.height,0,Y.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?vt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Y.width,Y.height,lt,wt,Y.data):e.texImage2D(s.TEXTURE_2D,st,D,Y.width,Y.height,0,lt,wt,Y.data)}else if(T.isDataArrayTexture)if(rt){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,D,K.width,K.height,K.depth),vt)if(T.layerUpdates.size>0){let st=Sc(K.width,K.height,T.format,T.type);for(let Xt of T.layerUpdates){let Rt=K.data.subarray(Xt*st/K.data.BYTES_PER_ELEMENT,(Xt+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Xt,K.width,K.height,1,lt,wt,Rt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,wt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,K.width,K.height,K.depth,0,lt,wt,K.data);else if(T.isData3DTexture)rt?(mt&&e.texStorage3D(s.TEXTURE_3D,Ut,D,K.width,K.height,K.depth),vt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,wt,K.data)):e.texImage3D(s.TEXTURE_3D,0,D,K.width,K.height,K.depth,0,lt,wt,K.data);else if(T.isFramebufferTexture){if(mt)if(rt)e.texStorage2D(s.TEXTURE_2D,Ut,D,K.width,K.height);else{let st=K.width,Xt=K.height;for(let Rt=0;Rt<Ut;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,D,st,Xt,0,lt,wt,null),st>>=1,Xt>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let st=s.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==st){st.appendChild(K),u.add(T),st.onpaint=jt=>{let Le=jt.changedElements;for(let Ui of u)Le.includes(Ui.image)&&(Ui.needsUpdate=!0)},st.requestPaint();return}let Xt;try{Xt=st.getElementImageDefaultSize(K)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;st.requestPaint();return}let Rt=Math.ceil(Xt.width),_t=Math.ceil(Xt.height);if(Rt===0||_t===0)return;(mt||I.__width!==Rt||I.__height!==_t)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Rt,_t,0,s.RGBA,s.UNSIGNED_BYTE,null),I.__width=Rt,I.__height=_t),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Rt,height:_t}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&mt){let st=Vt(nt[0]);e.texStorage2D(s.TEXTURE_2D,Ut,D,st.width,st.height)}for(let st=0,Xt=nt.length;st<Xt;st++)Y=nt[st],rt?vt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,lt,wt,Y):e.texImage2D(s.TEXTURE_2D,st,D,lt,wt,Y);T.generateMipmaps=!1}else if(rt){if(mt){let st=Vt(K);e.texStorage2D(s.TEXTURE_2D,Ut,D,st.width,st.height)}vt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,wt,K)}else e.texImage2D(s.TEXTURE_2D,0,D,lt,wt,K);S(T)&&T.mipmapsAutoUpdate===!0&&y(it),ut.__version=ot.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Si(I,T,H){if(T.image.length!==6)return;let it=ve(I,T),Q=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+H);let ot=i.get(Q);if(Q.version!==ot.__version||it===!0){e.activeTexture(s.TEXTURE0+H);let ut=ee.getPrimaries(ee.workingColorSpace),Z=T.colorSpace===bn?null:ee.getPrimaries(T.colorSpace),K=T.colorSpace===bn||ut===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let lt=T.isCompressedTexture||T.image[0].isCompressedTexture,wt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let _t=0;_t<6;_t++)!lt&&!wt?D[_t]=_(T.image[_t],!0,n.maxCubemapSize):D[_t]=wt?T.image[_t].image:T.image[_t],D[_t]=zt(T,D[_t]);let Y=D[0],nt=r.convert(T.format,T.colorSpace),rt=r.convert(T.type),mt=M(T.internalFormat,nt,rt,T.normalized,T.colorSpace),vt=T.isVideoTexture!==!0,Ut=ot.__version===void 0||it===!0,st=Q.dataReady,Xt=b(T,Y);ue(s.TEXTURE_CUBE_MAP,T);let Rt;if(T.isDepthTexture){if(mt=v(T.format===en,T.type),Ut)if(vt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,Y.width,Y.height);else for(let _t=0;_t<6;_t++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,Y.width,Y.height,0,nt,rt,null)}else if(lt){vt&&Ut&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,mt,Y.width,Y.height);for(let _t=0;_t<6;_t++){Rt=D[_t].mipmaps;for(let jt=0;jt<Rt.length;jt++){let Le=Rt[jt];T.format!==bi?nt!==null?vt?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,0,0,Le.width,Le.height,nt,Le.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,mt,Le.width,Le.height,0,Le.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,0,0,Le.width,Le.height,nt,rt,Le.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,mt,Le.width,Le.height,0,nt,rt,Le.data)}}}else{if(Rt=T.mipmaps,vt&&Ut){Rt.length>0&&Xt++;let _t=Vt(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,mt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(wt){vt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,D[_t].width,D[_t].height,nt,rt,D[_t].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,D[_t].width,D[_t].height,0,nt,rt,D[_t].data);for(let jt=0;jt<Rt.length;jt++){let Ui=Rt[jt].image[_t].image;vt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,0,0,Ui.width,Ui.height,nt,rt,Ui.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,mt,Ui.width,Ui.height,0,nt,rt,Ui.data)}}else{vt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,nt,rt,D[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,nt,rt,D[_t]);for(let jt=0;jt<Rt.length;jt++){let Le=Rt[jt];vt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,0,0,nt,rt,Le.image[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,mt,nt,rt,Le.image[_t])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ot.__version=Q.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function _e(I,T,H,it,Q,ot){let ut=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),K=M(H.internalFormat,ut,Z,H.normalized,H.colorSpace),lt=i.get(T),wt=i.get(H);if(wt.__renderTarget=T,!lt.__hasExternalTextures){let D=Math.max(1,T.width>>ot),Y=Math.max(1,T.height>>ot);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,K,D,Y,T.depth,0,ut,Z,null):e.texImage2D(Q,ot,K,D,Y,0,ut,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,Q,wt.__webglTexture,0,Me(T)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,Q,wt.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function zi(I,T,H){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){let it=T.depthTexture,Q=it&&it.isDepthTexture?it.type:null,ot=v(T.stencilBuffer,Q),ut=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ht(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(T),ot,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(T),ot,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ot,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,I)}else{let it=T.textures;for(let Q=0;Q<it.length;Q++){let ot=it[Q],ut=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),K=M(ot.internalFormat,ut,Z,ot.normalized,ot.colorSpace);ht(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(T),K,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(T),K,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,K,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ye(I,T,H){let it=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(T.depthTexture);Q.__renderTarget=T;let ot=it?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ot.width!==T.width||ot.height!==T.height)&&(ot.width=T.width,ot.height=T.height,T.depthTexture.needsUpdate=!0),it?yt(T.depthTexture,0):gt(T.depthTexture,0);let ut=Q.__webglTexture,Z=Me(T),K=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,lt=T.depthTexture.format===en?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ki)ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,K,ut,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,lt,K,ut,0);else if(T.depthTexture.format===en)ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,K,ut,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,lt,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pi(I){let T=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let it=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=it}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)Ye(T.__webglFramebuffer[it],I,it);else I.texture.mipmaps.length>0?Ye(T.__webglFramebuffer[0],I,0):Ye(T.__webglFramebuffer,I,0);else if(H){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=s.createRenderbuffer(),zi(T.__webglDepthbuffer[it],I,!1);else{let Q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ot)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),zi(T.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function wi(I,T,H){let it=i.get(I);T!==void 0&&_e(it.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&pi(I)}function Ti(I){let T=I.texture,H=i.get(I),it=i.get(T);I.addEventListener("dispose",C),R(I);let Q=I.textures,ot=I.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=T.version,a.memory.textures++),ot){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let K=0;K<T.mipmaps.length;K++)H.__webglFramebuffer[Z][K]=s.createFramebuffer()}else H.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)H.__webglFramebuffer[Z]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ut)for(let Z=0,K=Q.length;Z<K;Z++){let lt=i.get(Q[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&ht(I)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let K=Q[Z];H.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let lt=r.convert(K.format,K.colorSpace),wt=r.convert(K.type),D=M(K.internalFormat,lt,wt,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),Y=Me(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,D,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),zi(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),ue(s.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)_e(H.__webglFramebuffer[Z][K],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else _e(H.__webglFramebuffer[Z],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,K=Q.length;Z<K;Z++){let lt=Q[Z],wt=i.get(lt),D=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,wt.__webglTexture),ue(D,lt),_e(H.__webglFramebuffer,I,lt,s.COLOR_ATTACHMENT0+Z,D,0),S(lt)&&y(D)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),ue(Z,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)_e(H.__webglFramebuffer[K],I,T,s.COLOR_ATTACHMENT0,Z,K);else _e(H.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,Z,0);S(T)?y(Z):T.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&pi(I)}function F(I){let T=I.textures;for(let H=0,it=T.length;H<it;H++){let Q=T[H];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let ot=w(I),ut=i.get(Q).__webglTexture;e.bindTexture(ot,ut),y(ot),e.unbindTexture()}}}let Ei=[];function ye(I){if(I.samples>0){if(ht(I)===!1){let T=I.textures,H=I.width,it=I.height,Q=s.COLOR_BUFFER_BIT,ot=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(I),Z=T.length>1;if(Z)for(let lt=0;lt<T.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<T.length;lt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let wt=i.get(T[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,wt,0)}s.blitFramebuffer(0,0,H,it,0,0,H,it,Q,s.NEAREST),l===!0&&(Ei.length=0,Ei.push(s.COLOR_ATTACHMENT0+lt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ei.push(ot),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ei))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<T.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let wt=i.get(T[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Me(I){return Math.min(n.maxSamples,I.samples)}function ht(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ze(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function zt(I,T){let H=I.colorSpace,it=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Ji&&H!==bn&&(ee.getTransfer(H)===le?(it!==bi||Q!==di)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",H)),T}function Vt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=J,this.getTextureUnits=ct,this.setTextureUnits=bt,this.setTexture2D=gt,this.setTexture2DArray=St,this.setTexture3D=Ct,this.setTextureCube=yt,this.rebindTextures=wi,this.setupRenderTarget=Ti,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=pi,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ht,this.dispose=O}function _x(s,t){function e(i,n=bn){let r,a=ee.getTransfer(n);if(i===di)return s.UNSIGNED_BYTE;if(i===Za)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ka)return s.UNSIGNED_SHORT_5_5_5_1;if(i===hc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===uc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===lc)return s.BYTE;if(i===cc)return s.SHORT;if(i===Bs)return s.UNSIGNED_SHORT;if(i===ja)return s.INT;if(i===Gi)return s.UNSIGNED_INT;if(i===Mi)return s.FLOAT;if(i===$e)return s.HALF_FLOAT;if(i===dc)return s.ALPHA;if(i===fc)return s.RGB;if(i===bi)return s.RGBA;if(i===Ki)return s.DEPTH_COMPONENT;if(i===en)return s.DEPTH_STENCIL;if(i===Ja)return s.RED;if(i===Qa)return s.RED_INTEGER;if(i===Hn)return s.RG;if(i===to)return s.RG_INTEGER;if(i===eo)return s.RGBA_INTEGER;if(i===Er||i===Ar||i===Rr||i===Cr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===io||i===no||i===so||i===ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ao||i===oo||i===lo||i===co||i===ho||i===Ir||i===uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ao||i===oo)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===co)return r.COMPRESSED_R11_EAC;if(i===ho)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ir)return r.COMPRESSED_RG11_EAC;if(i===uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fo||i===po||i===mo||i===go||i===xo||i===vo||i===_o||i===yo||i===Mo||i===bo||i===So||i===wo||i===To||i===Eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===po)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_o)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===So)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===To)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ao||i===Ro||i===Co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ao)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Io||i===Po||i===Pr||i===Lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ce({vertexShader:yx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends Qi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new kc,g={},_=e.getContextAttributes(),S=null,y=null,w=[],M=[],v=new Pt,b=null,R=null,A=new ei;A.viewport=new ne;let L=new ei;L.viewport=new ne;let C=[A,L],P=new $a,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let gt=w[j];return gt===void 0&&(gt=new Ds,w[j]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(j){let gt=w[j];return gt===void 0&&(gt=new Ds,w[j]=gt),gt.getGripSpace()},this.getHand=function(j){let gt=w[j];return gt===void 0&&(gt=new Ds,w[j]=gt),gt.getHandSpace()};function G(j){let gt=M.indexOf(j.inputSource);if(gt===-1)return;let St=w[gt];St!==void 0&&(St.update(j.inputSource,j.frame,c||a),St.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",X);for(let j=0;j<w.length;j++){let gt=M[j];gt!==null&&(M[j]=null,w[j].disconnect(gt))}N=null,O=null,p.reset();for(let j in g)delete g[j];if(t.setRenderTarget(S),f=null,d=null,u=null,n=null,y=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",B),n.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ct=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?en:Ki,Ct=_.stencil?os:Gi);let Wt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Wt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ee(d.textureWidth,d.textureHeight,{format:bi,type:di,depthTexture:new _n(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ee(f.framebufferWidth,f.framebufferHeight,{format:bi,type:di,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),kt.setContext(n),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(j){for(let gt=0;gt<j.removed.length;gt++){let St=j.removed[gt],Ct=M.indexOf(St);Ct>=0&&(M[Ct]=null,w[Ct].disconnect(St))}for(let gt=0;gt<j.added.length;gt++){let St=j.added[gt],Ct=M.indexOf(St);if(Ct===-1){for(let Wt=0;Wt<w.length;Wt++)if(Wt>=M.length){M.push(St),Ct=Wt;break}else if(M[Wt]===null){M[Wt]=St,Ct=Wt;break}if(Ct===-1)break}let yt=w[Ct];yt&&yt.connect(St)}}function q(j,gt){gt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(gt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let gt=j.near,St=j.far;p.texture!==null&&(p.depthNear>0&&(gt=p.depthNear),p.depthFar>0&&(St=p.depthFar)),P.near=L.near=A.near=gt,P.far=L.far=A.far=St,(N!==P.near||O!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,O=P.far),P.layers.mask=j.layers.mask|6,A.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Ct=j.parent,yt=P.cameras;q(P,Ct);for(let Wt=0;Wt<yt.length;Wt++)q(yt[Wt],Ct);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),J(j,P,Ct)};function J(j,gt,St){St===null?j.matrix.copy(gt.matrixWorld):(j.matrix.copy(St.matrixWorld),j.matrix.invert(),j.matrix.multiply(gt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(gt.projectionMatrix),j.projectionMatrixInverse.copy(gt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Aa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(j){return g[j]};let ct=null;function bt(j,gt){if(h=gt.getViewerPose(c||a),m=gt,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ct=!1;St.length!==P.cameras.length&&(P.cameras.length=0,Ct=!0);for(let Nt=0;Nt<St.length;Nt++){let ue=St[Nt],ve=null;if(f!==null)ve=f.getViewport(ue);else{let Xe=u.getViewSubImage(d,ue);ve=Xe.viewport,Nt===0&&(t.setRenderTargetTextures(y,Xe.colorTexture,Xe.depthStencilTexture),t.setRenderTarget(y))}let Qt=C[Nt];Qt===void 0&&(Qt=new ei,Qt.layers.enable(Nt),Qt.viewport=new ne,C[Nt]=Qt),Qt.matrix.fromArray(ue.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ue.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ve.x,ve.y,ve.width,ve.height),Nt===0&&(P.matrix.copy(Qt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ct===!0&&P.cameras.push(Qt)}let yt=n.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Nt=u.getDepthInformation(St[0]);Nt&&Nt.isValid&&Nt.texture&&p.init(Nt,n.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Nt=0;Nt<St.length;Nt++){let ue=St[Nt].camera;if(ue){let ve=g[ue];ve||(ve=new mr,g[ue]=ve);let Qt=u.getCameraImage(ue);ve.sourceTexture=Qt}}}}for(let St=0;St<w.length;St++){let Ct=M[St],yt=w[St];Ct!==null&&yt!==void 0&&yt.update(Ct,gt,c||a)}ct&&ct(j,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),m=null}let kt=new Ku;kt.setAnimationLoop(bt),this.setAnimationLoop=function(j){ct=j},this.dispose=function(){}}},bx=new qt,od=new Ht;od.set(-1,0,0,0,1,0,0,0,1);function Sx(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,yc(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,_,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===je&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===je&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),S=_.envMap,y=_.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(od),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=S*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function wx(s,t,e,i){let n={},r={};function a(_,S){let y=S.program;i.uniformBlockBinding(_,y,n[_.id])}function o(_,S){let y=n[_.id];y===void 0&&(m(_),y=l(_),n[_.id]=y,_.addEventListener("dispose",p));let w=S.program;i.updateUBOMapping(_,w);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let S=s.createBuffer(),y=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(_){let S=n[_.id],y=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let M=0,v=y.length;M<v;M++){let b=y[M];if(Array.isArray(b))for(let R=0,A=b.length;R<A;R++)h(b[R],M,R,w);else h(b,M,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,S,y,w){if(d(_,S,y,w)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let R=0;R<v.length;R++){let A=v[R],L=x(A,!0);u(A,_.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,_.__data)}}function u(_,S,y){typeof _=="number"||typeof _=="boolean"?S[y]=_:_.isMatrix3?(S[y]=_.elements[0],S[y+1]=_.elements[1],S[y+2]=_.elements[2],S[y+3]=0,S[y+4]=_.elements[3],S[y+5]=_.elements[4],S[y+6]=_.elements[5],S[y+7]=0,S[y+8]=_.elements[6],S[y+9]=_.elements[7],S[y+10]=_.elements[8],S[y+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-y),y):_.toArray(S,y)}function d(_,S,y,w){let M=_.value,v=S+"_"+y;if(Array.isArray(M)){w[v]===void 0&&(w[v]=[]);let b=w[v],R=!1;for(let A=0;A<M.length;A++)f(M[A],b,A)===!0&&(R=!0);return R}return f(M,w,v)}function f(_,S,y){if(S[y]===void 0)return typeof _=="number"||typeof _=="boolean"?S[y]=_:ArrayBuffer.isView(_)?S[y]=_.slice():S[y]=_.clone(),!0;{let w=S[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return S[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function m(_){let S=_.uniforms,y=0,w=16;for(let v=0,b=S.length;v<b;v++){let R=Array.isArray(S[v])?S[v]:[S[v]];for(let A=0,L=R.length;A<L;A++){let C=R[A],P=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(S[v])||Array.isArray(C.value),O=y;for(let B=0,X=P.length;B<X;B++){let q=P[B],J=x(q,N),ct=y%w,bt=ct%J.boundary,kt=ct+bt;y+=bt,kt!==0&&w-kt<J.storage&&(y+=w-kt),B===0&&(O=y),y+=J.storage}let G=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new G((y-O)/Float32Array.BYTES_PER_ELEMENT),C.__offset=O}}let M=y%w;return M>0&&(y+=w-M),_.__size=y,_.__cache={},this}function x(_,S){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let S=_.target;S.removeEventListener("dispose",p),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function g(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:g}}var Tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sn=null;function Ex(){return sn===null&&(sn=new Kn(Tx,16,16,Hn,$e),sn.name="DFG_LUT",sn.minFilter=be,sn.magFilter=be,sn.wrapS=ji,sn.wrapT=ji,sn.generateMipmaps=!1,sn.needsUpdate=!0),sn}var Bo=class{constructor(t={}){let{canvas:e=Su(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=di}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=f,p=new Set([eo,to,Qa]),g=new Set([di,Gi,Bs,os,Za,Ka]),_=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,v=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,C=null,P=null,N=null,O=null;this._outputColorSpace=Fe;let G=0,B=0,X=null,q=-1,J=null,ct=new ne,bt=new ne,kt=null,j=new Gt(0),gt=0,St=e.width,Ct=e.height,yt=1,Wt=null,Pe=null,Nt=new ne(0,0,St,Ct),ue=new ne(0,0,St,Ct),ve=!1,Qt=new zn,Xe=new La,we=!1,Si=!1,_e=new qt,zi=new U,Ye=new ne,pi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wi=!1;function Ti(){return X===null?yt:1}let F=i;function Ei(E,z){return e.getContext(E,z)}let ye,Me,ht,ze,zt,Vt,I,T,H,it,Q,ot,ut,Z,K,lt,wt,D,Y,nt,rt,mt,vt;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),F===null){let z="webgl2";if(F=Ei(z,E),F===null)throw Ei(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(E){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Ft("WebGLRenderer: "+E.message),E}function Ut(){ye=new F0(F),ye.init(),rt=new _x(F,ye),Me=new E0(F,ye,t,rt),ht=new xx(F,ye),Me.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),P=F.createFramebuffer(),N=F.createFramebuffer(),O=F.createFramebuffer(),ze=new B0(F),zt=new nx,Vt=new vx(F,ye,ht,zt,Me,rt,ze),I=new U0(A),T=new Of(F),mt=new w0(F,T),H=new k0(F,T,ze,mt),it=new V0(F,H,T,mt,ze),D=new H0(F,Me,Vt),K=new A0(zt),Q=new ix(A,I,ye,Me,mt,K),ot=new Sx(A,zt),ut=new rx,Z=new ux(ye),wt=new S0(A,I,ht,it,m,l),lt=new gx(A,it,Me),vt=new wx(F,ze,Me,ht),Y=new T0(F,ye,ze),nt=new O0(F,ye,ze),ze.programs=Q.programs,A.capabilities=Me,A.extensions=ye,A.properties=zt,A.renderLists=ut,A.shadowMap=lt,A.state=ht,A.info=ze}x!==di&&(R=new W0(x,e.width,e.height,o,n,r));let st=new Oc(A,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(E){E===void 0||E===yt||(yt=E,this.setSize(St,Ct,!1))},this.getSize=function(E){return E.set(St,Ct)},this.setSize=function(E,z,$=!0){if(st.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=E,Ct=z,e.width=Math.floor(E*yt),e.height=Math.floor(z*yt),$===!0&&(e.style.width=E+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(St*yt,Ct*yt).floor()},this.setDrawingBufferSize=function(E,z,$){St=E,Ct=z,yt=$,e.width=Math.floor(E*$),e.height=Math.floor(z*$),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(x===di){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ct)},this.getViewport=function(E){return E.copy(Nt)},this.setViewport=function(E,z,$,V){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,z,$,V),ht.viewport(ct.copy(Nt).multiplyScalar(Ti()).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,z,$,V){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,z,$,V),ht.scissor(bt.copy(ue).multiplyScalar(Ti()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(E){ht.setScissorTest(ve=E)},this.setOpaqueSort=function(E){Wt=E},this.setTransparentSort=function(E){Pe=E},this.getClearColor=function(E){return E.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,$=!0){let V=0;if(E){let W=!1;if(X!==null){let dt=X.texture.format;W=p.has(dt)}if(W){let dt=X.texture.type,Tt=g.has(dt),ft=wt.getClearColor(),Mt=wt.getClearAlpha(),It=ft.r,Ot=ft.g,te=ft.b;Tt?(_[0]=It,_[1]=Ot,_[2]=te,_[3]=Mt,F.clearBufferuiv(F.COLOR,0,_)):(S[0]=It,S[1]=Ot,S[2]=te,S[3]=Mt,F.clearBufferiv(F.COLOR,0,S))}else V|=F.COLOR_BUFFER_BIT}z&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),C=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),R!==null&&R.dispose(),wt.dispose(),ut.dispose(),Z.dispose(),Vt.dispose(),zt.dispose(),I.dispose(),it.dispose(),H.dispose(),mt.dispose(),vt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",oh),st.removeEventListener("sessionend",lh),Gn.stop()};function Xt(E){E.preventDefault(),vc("WebGLRenderer: Context Lost."),L=!0}function Rt(){vc("WebGLRenderer: Context Restored."),L=!1;let E=ze.autoReset,z=lt.enabled,$=lt.autoUpdate,V=lt.needsUpdate,W=lt.type;Ut(),ze.autoReset=E,lt.enabled=z,lt.autoUpdate=$,lt.needsUpdate=V,lt.type=W}function _t(E){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function jt(E){let z=E.target;z.removeEventListener("dispose",jt),Le(z)}function Le(E){Ui(E),zt.remove(E)}function Ui(E){let z=zt.get(E).programs;z!==void 0&&(z.forEach(function($){Q.releaseProgram($)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,$,V,W,dt){z===null&&(z=pi);let Tt=W.isMesh&&W.matrixWorld.determinantAffine()<0,ft=Yd(E,z,$,V,W);ht.setMaterial(V,Tt);let Mt=$.index,It=1;if(V.wireframe===!0){if(Mt=H.getWireframeAttribute($),Mt===void 0)return;It=2}let Ot=$.drawRange,te=$.attributes.position,At=Ot.start*It,Kt=(Ot.start+Ot.count)*It;dt!==null&&(At=Math.max(At,dt.start*It),Kt=Math.min(Kt,(dt.start+dt.count)*It)),Mt!==null?(At=Math.max(At,0),Kt=Math.min(Kt,Mt.count)):te!=null&&(At=Math.max(At,0),Kt=Math.min(Kt,te.count));let Te=Kt-At;if(Te<0||Te===1/0)return;mt.setup(W,V,ft,$,Mt);let fe,de=Y;if(Mt!==null&&(fe=T.get(Mt),de=nt,de.setIndex(fe)),W.isMesh)V.wireframe===!0?(ht.setLineWidth(V.wireframeLinewidth*Ti()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(W.isLine){let Ke=V.linewidth;Ke===void 0&&(Ke=1),ht.setLineWidth(Ke*Ti()),W.isLineSegments?de.setMode(F.LINES):W.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else W.isPoints?de.setMode(F.POINTS):W.isSprite&&de.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))de.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ke=W._multiDrawStarts,Et=W._multiDrawCounts,oi=W._multiDrawCount,re=Mt?T.get(Mt).bytesPerElement:1,Wn=zt.get(V).currentProgram.getUniforms();for(let Je=0;Je<oi;Je++)Wn.setValue(F,"_gl_DrawID",Je),de.render(Ke[Je]/re,Et[Je])}else if(W.isInstancedMesh)de.renderInstances(At,Te,W.count);else if($.isInstancedBufferGeometry){let Ke=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Et=Math.min($.instanceCount,Ke);de.renderInstances(At,Te,Et)}else de.render(At,Te)};function ah(E,z,$,V){C!==null&&E.isNodeMaterial&&C.setObject(V,E),we===!0&&K.setState(E,$,!1),E.transparent===!0&&E.side===Ce&&E.forceSinglePass===!1?(E.side=je,E.needsUpdate=!0,Qs(E,z,V),E.side=On,E.needsUpdate=!0,Qs(E,z,V),E.side=Ce):Qs(E,z,V)}this.compile=function(E,z,$=null){$===null&&($=E),C!==null&&C.renderStart(E,z,$),M=Z.get($),M.init(z),b.push(M),$.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),E!==$&&E.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),C!==null&&C.updateLights(M.state.lightsArray),Si=this.localClippingEnabled,we=K.init(this.clippingPlanes,Si),we===!0&&K.setGlobalState(this.clippingPlanes,z),C!==null&&lt.render(M.state.shadowsArray,$,z);let V=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let dt=W.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){let ft=dt[Tt];ah(ft,$,z,W),V.add(ft)}else ah(dt,$,z,W),V.add(dt)}),M=b.pop(),C!==null&&C.renderEnd(),V},this.compileAsync=function(E,z,$=null){let V=this.compile(E,z,$);return new Promise(W=>{function dt(){if(V.forEach(function(Tt){let Mt=zt.get(Tt).currentProgram;(Mt===void 0||Mt.isReady())&&V.delete(Tt)}),V.size===0){W(E);return}setTimeout(dt,10)}ye.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let pl=null;function $d(E){pl&&pl(E)}function oh(){Gn.stop()}function lh(){Gn.start()}let Gn=new Ku;Gn.setAnimationLoop($d),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(E){pl=E,st.setAnimationLoop(E),E===null?Gn.stop():Gn.start()},st.addEventListener("sessionstart",oh),st.addEventListener("sessionend",lh),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;C!==null&&C.renderStart(E,z);let $=st.enabled===!0&&st.isPresenting===!0,V=R!==null&&(X===null||$)&&R.begin(A,X);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(z),z=st.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,z,X),M=Z.get(E,b.length),M.init(z),M.state.textureUnits=Vt.getTextureUnits(),b.push(M),_e.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Xe.setFromArrayCamera(z):Qt.setFromProjectionMatrix(_e,Ri,z.reversedDepth),Si=this.localClippingEnabled,we=K.init(this.clippingPlanes,Si),w=ut.get(E,v.length),w.init(),v.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&ml(Tt,z,-1/0,A.sortObjects)}ml(E,z,0,A.sortObjects),w.finish(),C!==null&&C.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(Wt,Pe),wi=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,wi&&wt.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),we===!0&&K.beginShadows();let W=M.state.shadowsArray;if(lt.render(W,E,z),we===!0&&K.endShadows(),(V&&R.hasRenderPass())===!1){let Tt=w.opaque,ft=w.transmissive;if(M.setupLights(),z.isArrayCamera){let Mt=z.cameras;if(ft.length>0)for(let It=0,Ot=Mt.length;It<Ot;It++){let te=Mt[It];hh(Tt,ft,E,te)}wi&&wt.render(E);for(let It=0,Ot=Mt.length;It<Ot;It++){let te=Mt[It];ch(w,E,te,te.viewport)}}else ft.length>0&&hh(Tt,ft,E,z),wi&&wt.render(E),ch(w,E,z)}X!==null&&B===0&&(Vt.updateMultisampleRenderTarget(X),Vt.updateRenderTargetMipmap(X)),V&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,z),mt.resetDefaultState(),q=-1,J=null,b.pop(),b.length>0?(M=b[b.length-1],Vt.setTextureUnits(M.state.textureUnits),we===!0&&K.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,C!==null&&C.renderEnd()};function ml(E,z,$,V){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Tt=z.isArrayCamera?Xe:Qt;if(!E.frustumCulled||E.intersectsFrustum(Tt)){V&&Ye.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_e);let ft=it.update(E),Mt=E.material;Mt.visible&&w.push(E,ft,Mt,$,Ye.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Tt=z.isArrayCamera?Xe:Qt;if(!E.frustumCulled||E.intersectsFrustum(Tt)){let ft=it.update(E),Mt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ye.copy(E.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ye.copy(ft.boundingSphere.center)),Ye.applyMatrix4(E.matrixWorld).applyMatrix4(_e)),Array.isArray(Mt)){let It=ft.groups;for(let Ot=0,te=It.length;Ot<te;Ot++){let At=It[Ot],Kt=Mt[At.materialIndex];Kt&&Kt.visible&&w.push(E,ft,Kt,$,Ye.z,At,z)}}else Mt.visible&&w.push(E,ft,Mt,$,Ye.z,null,z)}}}let dt=E.children;for(let Tt=0,ft=dt.length;Tt<ft;Tt++)ml(dt[Tt],z,$,V)}function ch(E,z,$,V){let{opaque:W,transmissive:dt,transparent:Tt}=E;M.setupLightsView($),we===!0&&K.setGlobalState(A.clippingPlanes,$),V&&ht.viewport(ct.copy(V)),W.length>0&&Hr(W,z,$),dt.length>0&&Hr(dt,z,$),Tt.length>0&&Hr(Tt,z,$),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function hh(E,z,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let At=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new Ee(1,1,{generateMipmaps:!0,type:At?$e:di,minFilter:ci,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let dt=M.state.transmissionRenderTarget[V.id],Tt=V.viewport||ct;dt.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let ft=A.getRenderTarget(),Mt=A.getActiveCubeFace(),It=A.getActiveMipmapLevel();A.setRenderTarget(dt),A.getClearColor(j),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),wi&&wt.render($);let Ot=A.toneMapping;A.toneMapping=Pi;let te=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),we===!0&&K.setGlobalState(A.clippingPlanes,V),Hr(E,$,V),Vt.updateMultisampleRenderTarget(dt),Vt.updateRenderTargetMipmap(dt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Kt=0,Te=z.length;Kt<Te;Kt++){let fe=z[Kt],{object:de,geometry:Ke,material:Et,group:oi}=fe;if(Et.side===Ce&&de.layers.test(V.layers)){let re=Et.side;Et.side=je,Et.needsUpdate=!0,uh(de,$,V,Ke,Et,oi),Et.side=re,Et.needsUpdate=!0,At=!0}}At===!0&&(Vt.updateMultisampleRenderTarget(dt),Vt.updateRenderTargetMipmap(dt))}A.setRenderTarget(ft,Mt,It),A.setClearColor(j,gt),te!==void 0&&(V.viewport=te),A.toneMapping=Ot}function Hr(E,z,$){let V=z.isScene===!0?z.overrideMaterial:null;for(let W=0,dt=E.length;W<dt;W++){let Tt=E[W],{object:ft,geometry:Mt,group:It}=Tt,Ot=Tt.material;Ot.allowOverride===!0&&V!==null&&(Ot=V),ft.layers.test($.layers)&&uh(ft,z,$,Mt,Ot,It)}}function uh(E,z,$,V,W,dt){C!==null&&W.isNodeMaterial&&C.setObject(E,W),E.onBeforeRender(A,z,$,V,W,dt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(A,z,$,V,E,dt),W.transparent===!0&&W.side===Ce&&W.forceSinglePass===!1?(W.side=je,W.needsUpdate=!0,A.renderBufferDirect($,z,V,W,E,dt),W.side=On,W.needsUpdate=!0,A.renderBufferDirect($,z,V,W,E,dt),W.side=Ce):A.renderBufferDirect($,z,V,W,E,dt),E.onAfterRender(A,z,$,V,W,dt)}function dh(E){let z=0;for(let $ of E)$.texture!==null&&z++;return z}function Qs(E,z,$){z.isScene!==!0&&(z=pi);let V=zt.get(E),W=M.state.lights,dt=M.state.shadowsArray,Tt=W.state.version,ft=Q.getParameters(E,W.state,dt,z,$,M.state.lightProbeGridArray),Mt=Q.getProgramCacheKey(ft),It=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,V.fog=z.fog;let Ot=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=I.get(E.envMap||V.environment,Ot),V.envMapRotation=V.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,It===void 0&&(E.addEventListener("dispose",jt),It=new Map,V.programs=It,V.programVariants=new Map);let te=It.get(Mt);if(te!==void 0){if(V.currentProgram===te&&V.lightsStateVersion===Tt)return ph(E,ft),te}else ft.uniforms=Q.getUniforms(E),C!==null&&E.isNodeMaterial&&C.build(E,$,ft),E.onBeforeCompile(ft,A),te=Q.acquireProgram(ft,Mt),It.set(Mt,te),V.uniforms=ft.uniforms;let At=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(At.clippingPlanes=K.uniform),ph(E,ft),V.needsLights=Zd(E),V.lightsStateVersion=Tt,V.needsLights&&(At.ambientLightColor.value=W.state.ambient,At.sunLights.value=W.state.sun,At.sunLightShadows.value=W.state.sunShadow,At.directionalLights.value=W.state.directional,At.directionalLightShadows.value=W.state.directionalShadow,At.spotLights.value=W.state.spot,At.spotLightShadows.value=W.state.spotShadow,At.rectAreaLights.value=W.state.rectArea,At.ltc_1.value=W.state.rectAreaLTC1,At.ltc_2.value=W.state.rectAreaLTC2,At.pointLights.value=W.state.point,At.pointLightShadows.value=W.state.pointShadow,At.hemisphereLights.value=W.state.hemi,At.sunShadowMatrix.value=W.state.sunShadowMatrix,At.sunShadowCascade.value=W.state.sunShadowCascade,At.directionalShadowMatrix.value=W.state.directionalShadowMatrix,At.spotLightMatrix.value=W.state.spotLightMatrix,At.spotLightMap.value=W.state.spotLightMap,At.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=dh(M.state.lightProbeGridArray),V.currentProgram=te,V.uniformsList=null,te}function Xd(E,z,$,V,W){let dt=zt.get(E),Tt=dt.currentProgram.id+","+V+","+W,ft=dt.programVariants.get(Tt);return ft===void 0?(ft=Qs(E,z,$),dt.programVariants.set(Tt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=V,dt.toneMapping=W),ft}function fh(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Hs.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function ph(E,z){let $=zt.get(E);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Yd(E,z,$,V,W){z.isScene!==!0&&(z=pi),Vt.resetTextureUnits();let dt=z.fog,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?z.environment:null,ft=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ee.workingColorSpace,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,It=I.get(V.envMap||Tt,Mt),Ot=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,te=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),At=!!$.morphAttributes.position,Kt=!!$.morphAttributes.normal,Te=!!$.morphAttributes.color,fe=Pi;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(fe=A.toneMapping);let de=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ke=de!==void 0?de.length:0,Et=zt.get(V),oi=M.state.lights;if(we===!0&&(Si===!0||E!==J)){let me=E===J&&V.id===q;K.setState(V,E,me)}let re=!1,Wn=!1;V.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==oi.state.version||W.isBatchedMesh&&Et.batching===!1||!W.isBatchedMesh&&Et.batching===!0||W.isBatchedMesh&&Et.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Et.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Et.instancing===!1||!W.isInstancedMesh&&Et.instancing===!0||W.isSkinnedMesh&&Et.skinning===!1||!W.isSkinnedMesh&&Et.skinning===!0||W.isInstancedMesh&&Et.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Et.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Et.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Et.instancingMorph===!1&&W.morphTexture!==null||Et.envMap!==It||V.fog===!0&&Et.fog!==dt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==K.numPlanes||Et.numIntersection!==K.numIntersection)||Et.vertexAlphas!==Ot||Et.vertexTangents!==te||Et.morphTargets!==At||Et.morphNormals!==Kt||Et.morphColors!==Te||Et.morphTargetsCount!==Ke||Et.numLightProbeGrids!==dh(M.state.lightProbeGridArray)?re=!0:(Et.outputColorSpace!==ft||Et.toneMapping!==fe)&&(Wn=!0):(re=!0,Et.__version=V.version);let Je=Et.currentProgram;(re===!0||Wn===!0)&&(Je=Wn===!0?Xd(V,z,W,ft,fe):Qs(V,z,W),C&&V.isNodeMaterial&&C.onUpdateProgram(V,Je,Et));let Vr=!1,An=!1,qn=!1,se=Je.getUniforms(),Ge=Et.uniforms;if(ht.useProgram(Je.program)&&(Vr=!0,An=!0,qn=!0),V.id!==q&&(q=V.id,An=!0),Vr||J!==E){ht.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),se.setValue(F,"projectionMatrix",E.projectionMatrix),se.setValue(F,"viewMatrix",E.matrixWorldInverse);let Ue=se.map.cameraPosition;Ue!==void 0&&Ue.setValue(F,zi.setFromMatrixPosition(E.matrixWorld)),Me.logarithmicDepthBuffer&&se.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&se.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,An=!0,qn=!0)}if(Et.needsLights&&(oi.state.sunShadowMap.length>0&&se.setValue(F,"sunShadowMap",oi.state.sunShadowMap,Vt),oi.state.directionalShadowMap.length>0&&se.setValue(F,"directionalShadowMap",oi.state.directionalShadowMap,Vt),oi.state.spotShadowMap.length>0&&se.setValue(F,"spotShadowMap",oi.state.spotShadowMap,Vt),oi.state.pointShadowMap.length>0&&se.setValue(F,"pointShadowMap",oi.state.pointShadowMap,Vt)),W.isSkinnedMesh){se.setOptional(F,W,"bindMatrix"),se.setOptional(F,W,"bindMatrixInverse");let me=W.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),se.setValue(F,"boneTexture",me.boneTexture,Vt))}W.isBatchedMesh&&(se.setOptional(F,W,"batchingTexture"),se.setValue(F,"batchingTexture",W._matricesTexture,Vt),se.setOptional(F,W,"batchingIdTexture"),se.setValue(F,"batchingIdTexture",W._indirectTexture,Vt),se.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&se.setValue(F,"batchingColorTexture",W._colorsTexture,Vt));let Fi=$.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&D.update(W,$,Je),(An||Et.receiveShadow!==W.receiveShadow)&&(Et.receiveShadow=W.receiveShadow,se.setValue(F,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&z.environment!==null&&(Ge.envMapIntensity.value=z.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=Ex()),An){if(se.setValue(F,"toneMappingExposure",A.toneMappingExposure),Et.needsLights&&jd(Ge,qn),dt&&V.fog===!0&&ot.refreshFogUniforms(Ge,dt),ot.refreshMaterialUniforms(Ge,V,yt,Ct,M.state.transmissionRenderTarget[E.id]),Et.needsLights&&Et.numLightProbeGrids>0){let me=y,Ue=0;for(let $i of M.state.lightProbeGridArray)$i.texture!==null&&(me.textures[Ue]=$i.texture,me.min[Ue]=$i.boundingBox.min,me.max[Ue]=$i.boundingBox.max,me.resolution[Ue]=$i.resolution,me.intensity[Ue]=$i.intensity,Ue++);for(let $i in me)me[$i].length=Ue;Ge.probesSH.value=me.textures,Ge.probesMin.value=me.min,Ge.probesMax.value=me.max,Ge.probesResolution.value=me.resolution,Ge.probesIntensity.value=me.intensity}Hs.upload(F,fh(Et),Ge,Vt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Hs.upload(F,fh(Et),Ge,Vt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&se.setValue(F,"center",W.center),se.setValue(F,"modelViewMatrix",W.modelViewMatrix),se.setValue(F,"normalMatrix",W.normalMatrix),se.setValue(F,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let me=V.uniformsGroups;for(let Ue=0,$i=me.length;Ue<$i;Ue++){let gh=me[Ue];vt.update(gh,Je),vt.bind(gh,Je)}}return Je}function jd(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Zd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(E,z,$){let V=zt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),zt.get(E.texture).__webglTexture=z,zt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let $=zt.get(E);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,$=0){X=E,G=z,B=$;let V=null,W=!1,dt=!1;if(E){let ft=zt.get(E);if(ft.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(F.FRAMEBUFFER,ft.__webglFramebuffer),ct.copy(E.viewport),bt.copy(E.scissor),kt=E.scissorTest,ht.viewport(ct),ht.scissor(bt),ht.setScissorTest(kt),q=-1;return}else if(ft.__webglFramebuffer===void 0)Vt.setupRenderTarget(E);else if(ft.__hasExternalTextures)Vt.rebindTextures(E,zt.get(E.texture).__webglTexture,zt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ot=E.depthTexture;if(ft.__boundDepthTexture!==Ot){if(Ot!==null&&zt.has(Ot)&&(E.width!==Ot.image.width||E.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(E)}}let Mt=E.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(dt=!0);let It=zt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(It[z])?V=It[z][$]:V=It[z],W=!0):E.samples>0&&Vt.useMultisampledRTT(E)===!1?V=zt.get(E).__webglMultisampledFramebuffer:Array.isArray(It)?V=It[$]:V=It,ct.copy(E.viewport),bt.copy(E.scissor),kt=E.scissorTest}else ct.copy(Nt).multiplyScalar(yt).round(),bt.copy(ue).multiplyScalar(yt).round(),kt=ve;if($!==0&&(V=P),ht.bindFramebuffer(F.FRAMEBUFFER,V)&&ht.drawBuffers(E,V),ht.viewport(ct),ht.scissor(bt),ht.setScissorTest(kt),W){let ft=zt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,ft.__webglTexture,$)}else if(dt){let ft=z;for(let Mt=0;Mt<E.textures.length;Mt++){let It=zt.get(E.textures[Mt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Mt,It.__webglTexture,$,ft)}}else if(E!==null&&$!==0){let ft=zt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,$)}q=-1};function mh(E){let z=zt.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Me.textureFormatReadable(E.format),z.__typeReadable=Me.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,$,V,W,dt,Tt,ft=0){if(!(E&&E.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let It=ht.getBoundFramebuffer(F.READ_FRAMEBUFFER);ht.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);try{let Ot=E.textures[ft],te=Ot.format,At=Ot.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Kt=mh(Ot);if(Kt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-V&&$>=0&&$<=E.height-W&&F.readPixels(z,$,V,W,rt.convert(te),rt.convert(At),dt)}finally{ht.bindFramebuffer(F.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,z,$,V,W,dt,Tt,ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(z>=0&&z<=E.width-V&&$>=0&&$<=E.height-W){let It=ht.getBoundFramebuffer(F.READ_FRAMEBUFFER);ht.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);let Ot=E.textures[ft],te=Ot.format,At=Ot.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Kt=mh(Ot);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.bufferData(F.PIXEL_PACK_BUFFER,dt.byteLength,F.STREAM_READ),F.readPixels(z,$,V,W,rt.convert(te),rt.convert(At),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(F.READ_FRAMEBUFFER,It);let fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Tu(F,fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,dt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Te),F.deleteSync(fe),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,$=0){let V=Math.pow(2,-$),W=Math.floor(E.image.width*V),dt=Math.floor(E.image.height*V),Tt=z!==null?z.x:0,ft=z!==null?z.y:0;Vt.setTexture2D(E,0),ht.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Tt,ft,W,dt),ht.unbindTexture()},this.copyTextureToTexture=function(E,z,$=null,V=null,W=0,dt=0){let Tt,ft,Mt,It,Ot,te,At,Kt,Te,fe=E.isCompressedTexture?E.mipmaps[dt]:E.image;if($!==null)Tt=$.max.x-$.min.x,ft=$.max.y-$.min.y,Mt=$.isBox3?$.max.z-$.min.z:1,It=$.min.x,Ot=$.min.y,te=$.isBox3?$.min.z:0;else{let se=Math.pow(2,-W);Tt=Math.floor(E.width*se),ft=Math.floor(E.height*se),E.isDataArrayTexture?Mt=fe.depth:E.isData3DTexture?Mt=Math.floor(fe.depth*se):Mt=1,It=0,Ot=0,te=0}V!==null?(At=V.x,Kt=V.y,Te=V.z):(At=0,Kt=0,Te=0);let de=rt.convert(z.format),Ke=rt.convert(z.type),Et;z.isData3DTexture?(Vt.setTexture3D(z,0),Et=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Vt.setTexture2DArray(z,0),Et=F.TEXTURE_2D_ARRAY):(Vt.setTexture2D(z,0),Et=F.TEXTURE_2D),ht.activeTexture(F.TEXTURE0),ht.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),ht.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ht.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);let oi=ht.getParameter(F.UNPACK_ROW_LENGTH),re=ht.getParameter(F.UNPACK_IMAGE_HEIGHT),Wn=ht.getParameter(F.UNPACK_SKIP_PIXELS),Je=ht.getParameter(F.UNPACK_SKIP_ROWS),Vr=ht.getParameter(F.UNPACK_SKIP_IMAGES);ht.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),ht.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),ht.pixelStorei(F.UNPACK_SKIP_PIXELS,It),ht.pixelStorei(F.UNPACK_SKIP_ROWS,Ot),ht.pixelStorei(F.UNPACK_SKIP_IMAGES,te);let An=E.isDataArrayTexture||E.isData3DTexture,qn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let se=zt.get(E),Ge=zt.get(z),Fi=zt.get(se.__renderTarget),me=zt.get(Ge.__renderTarget);ht.bindFramebuffer(F.READ_FRAMEBUFFER,Fi.__webglFramebuffer),ht.bindFramebuffer(F.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ue=0;Ue<Mt;Ue++)An&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.get(E).__webglTexture,W,te+Ue),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.get(z).__webglTexture,dt,Te+Ue)),F.blitFramebuffer(It,Ot,It+Tt,Ot+ft,At,Kt,At+Tt,Kt+ft,F.DEPTH_BUFFER_BIT,F.NEAREST);ht.bindFramebuffer(F.READ_FRAMEBUFFER,null),ht.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||zt.has(E)){let se=zt.get(E),Ge=zt.get(z);ht.bindFramebuffer(F.READ_FRAMEBUFFER,N),ht.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let Fi=0;Fi<Mt;Fi++)An?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,se.__webglTexture,W,te+Fi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,se.__webglTexture,W),qn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.__webglTexture,dt,Te+Fi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ge.__webglTexture,dt),W!==0?F.blitFramebuffer(It,Ot,It+Tt,Ot+ft,At,Kt,At+Tt,Kt+ft,F.COLOR_BUFFER_BIT,F.NEAREST):qn?F.copyTexSubImage3D(Et,dt,At,Kt,Te+Fi,It,Ot,Tt,ft):F.copyTexSubImage2D(Et,dt,At,Kt,It,Ot,Tt,ft);ht.bindFramebuffer(F.READ_FRAMEBUFFER,null),ht.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else qn?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Et,dt,At,Kt,Te,Tt,ft,Mt,de,Ke,fe.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(Et,dt,At,Kt,Te,fe.width,fe.height,Mt,de,fe.data):F.texSubImage3D(Et,dt,At,Kt,Te,Tt,ft,Mt,de,Ke,fe):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,dt,At,Kt,Tt,ft,de,Ke,fe.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,dt,At,Kt,fe.width,fe.height,de,fe.data):F.texSubImage2D(F.TEXTURE_2D,dt,At,Kt,Tt,ft,de,Ke,fe);ht.pixelStorei(F.UNPACK_ROW_LENGTH,oi),ht.pixelStorei(F.UNPACK_IMAGE_HEIGHT,re),ht.pixelStorei(F.UNPACK_SKIP_PIXELS,Wn),ht.pixelStorei(F.UNPACK_SKIP_ROWS,Je),ht.pixelStorei(F.UNPACK_SKIP_IMAGES,Vr),dt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&F.generateMipmap(Et),ht.unbindTexture()},this.initRenderTarget=function(E){zt.get(E).__webglFramebuffer===void 0&&Vt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Vt.setTextureCube(E,0):E.isData3DTexture?Vt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Vt.setTexture2DArray(E,0):Vt.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){G=0,B=0,X=null,ht.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var oe=Math.PI*2,pt=Math.PI/180,tt=(s,t,e)=>s<t?t:s>e?e:s,et=(s,t,e)=>s+(t-s)*e,pe=(s,t,e)=>(e=tt((e-s)/(t-s),0,1),e*e*(3-2*e)),Yt=s=>(s=(s+Math.PI)%oe,s<0&&(s+=oe),s-Math.PI),Ne=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i)),Bc=(s,t,e,i)=>s+Yt(t-s)*(1-Math.exp(-e*i)),cs=(s,t,e)=>s<t?Math.min(t,s+e):Math.max(t,s-e),$t=Math.hypot,Lt=s=>Math.sin(s),Dt=s=>-Math.cos(s),xe=(s,t)=>Math.atan2(s,-t),on=(s,t)=>{if(t<=s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<=s[e][0]){let i=s[e-1],n=s[e];return et(i[1],n[1],(t-i[0])/(n[0]-i[0]))}return s[s.length-1][1]};function Go(s){let t=s>>>0||1,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.r=(i,n)=>i+(n-i)*e(),e.i=i=>Math.floor(e()*i),e.pick=i=>i[Math.floor(e()*i.length)],e.n=()=>(e()+e()+e()-1.5)/1.5,e}function Wo(s,t,e,i,n,r,a,o){let l=e-s,c=i-t,h=a-n,u=o-r,d=s-n,f=t-r,m=l*l+c*c,x=l*h+c*u,p=h*h+u*u,g=l*d+c*f,_=h*d+u*f,S=m*p-x*x,y,w,M=l*u-c*h;if(Math.abs(M)>1e-9){let N=(h*f-u*d)/M,O=(l*f-c*d)/M;if(N>=0&&N<=1&&O>=0&&O<=1){let G=(s+e)/2,B=(t+i)/2,X=(n+a)/2,q=(r+o)/2,J=X-G,ct=q-B,bt=Math.hypot(J,ct)||1;return[0,J/bt,ct/bt,N,O]}}y=S>1e-9?tt((x*_-p*g)/S,0,1):0,w=p>1e-9?(x*y+_)/p:0,w<0?(w=0,y=tt(-g/m,0,1)):w>1&&(w=1,y=tt((x-g)/m,0,1));let v=s+l*y,b=t+c*y,R=n+h*w,A=r+u*w,L=R-v,C=A-b,P=Math.hypot(L,C);return P<1e-6?[0,1,0,y,w]:[P,L/P,C/P,y,w]}var Ur=s=>{s=Math.max(0,s);let t=Math.floor(s/60),e=Math.floor(s%60);return t+":"+String(e).padStart(2,"0")},Vn=s=>{s=Math.max(0,s);let t=Math.floor(s/60),e=s-t*60;return t+":"+e.toFixed(1).padStart(4,"0").replace(".",",")};var Be=62,Xo=s=>s-Be,qo=s=>[[0,s,"1"],[-.5*Xo(s),Be+Xo(s)/2,"2"],[0,Be,"3"]],Fr=s=>[.3*s,Be+.8*Xo(s),0],$o=s=>[[0,s,"1"],[-50,s-7,"1a"]],Hc=[[24,Be+4,"2s"],[-24,Be+4,"2p"]],ld=s=>[.34*s,Be+16,180],Vc=s=>[[.2*s,s,"1"],[-.4*s,Be+.8*Xo(s),"2"]],cd={haromszog:{n:"Háromszögpálya",d:"Cirkálás az 1-es bójáig, két raum szakasz a szárnybóján (2) át, majd cirkálva a befutó.",marks:qo,route:[0,1,2],fin:Fr},olimpiai:{n:"Olimpiai háromszög",d:"Egy háromszög, utána egy fel-le kör – a klasszikus olimpiai pálya.",marks:qo,route:[0,1,2,0,2],fin:Fr},ketharomszog:{n:"Dupla háromszögpálya",d:"Két teljes kör a háromszögön: minden körben cirkálás és két raum szakasz.",marks:qo,route:[0,1,2,0,1,2],fin:Fr},haromfel:{n:"Háromszög – fel-le – háromszög",d:"A leghosszabb klasszikus pálya: háromszög, fel-le kör, újabb háromszög.",marks:qo,route:[0,1,2,0,2,0,1,2],fin:Fr},felle:{n:"Fel-le pálya kapuval",d:"Az 1-es bója után az 1a terelőbóját is meg kell kerülni, alul a kapun kell átmenni. Befutó hátszélben.",marks:s=>[...$o(s),...Hc],route:[0,1,["G",2,3],0,1],fin:ld},felle3:{n:"Fel-le pálya, három kör",d:"Háromszor fel a szélbe, terelőbója, kétszer kapu. Befutó hátszélben.",marks:s=>[...$o(s),...Hc],route:[0,1,["G",2,3],0,1,["G",2,3],0,1],fin:ld},felleb:{n:"Fel-le pálya alsó bójával",d:"Két kör az 1-es bója, az 1a terelőbója és a 2-es alsó bója körül, befutó cirkálva.",marks:s=>[...$o(s),[0,Be,"2"]],route:[0,1,2,0,1,2],fin:Fr},feller:{n:"Fel-le pálya raum befutóval",d:"Két kör terelőbójával és kapuval, az utolsó alsó bója után gyors raum szakasz a célig.",marks:s=>[...$o(s),...Hc],route:[0,1,["G",2,3],0,1,3],fin:s=>[.36*s,Be+10,90]},trapez:{n:"Trapézpálya",d:"Cirkálás, raum, hátszél, végül raum befutó: minden szakaszon más vitorlaállás kell.",marks:s=>[...Vc(s),[-.4*s,Be,"3"]],route:[0,1,2],fin:s=>[.06*s,Be+16,90]},trapezk:{n:"Trapézpálya, külső kör",d:"Az 1-es és a 2-es bója után a külső fel-le kör következik a 3-as kapun át, befutó raumban.",marks:s=>[...Vc(s),[-.4*s+24,Be+4,"3s"],[-.4*s-24,Be+4,"3p"]],route:[0,1,["G",2,3],1,3],fin:s=>[.08*s,Be+18,90]},trapezb:{n:"Trapézpálya, belső kör",d:"Először a belső fel-le kör a 4-es kapun át, azután a raum szakasz a 2-esig, hátszél a 3-asig, befutó raumban.",marks:s=>[...Vc(s),[-.4*s,Be,"3"],[.2*s+24,Be+4,"4s"],[.2*s-24,Be+4,"4p"]],route:[0,["G",3,4],0,1,2],fin:s=>[-.02*s,Be+16,90]}},Wi=[{id:"02",n:"Zamárdi",sub:"hajnal",ty:"haromszog",U:240,kn:9,sh:4,g:1,ax:10,tod:[6,8],sky:"fatyol",tip:"Gyenge, egyenletes szél a Kőhegy alatt – ideális bemelegítés."},{id:"08",n:"Balatonfüred",sub:"délelőtt",ty:"trapez",U:265,kn:11,sh:5,g:1,ax:-14,tod:[9.5,11.5],sky:"gomoly",tip:"A trapéz minden oldalán más vitorlaállás kell. A raum szakaszon húzd fel a spinakkert!"},{id:"01",n:"Tihany",sub:"aranyóra",ty:"olimpiai",U:235,kn:12,sh:6,g:2,ax:0,tod:[17.7,19.4],sky:"fatyol",tip:"A sötétebb vízfoltokban erősebb a szél – érdemes beléjük menni."},{id:"05",n:"Balatonboglár",sub:"este",ty:"felle",U:235,kn:12,sh:6,g:1,ax:18,tod:[19.2,20.7],sky:"este",tip:"A felső bójánál a balcsapáson érkezők nem kapnak elsőbbséget: nézd, ki van jobbcsapáson!"},{id:"03",n:"Badacsony",sub:"délután",ty:"trapezk",U:255,kn:14,sh:7,g:2,ax:-8,tod:[15,17.6],sky:"gomoly",tip:"A 2-es bóját kétszer kell megkerülni, köztük a kapu bármelyik oldala jó."},{id:"04",n:"Siófok",sub:"éjszaka",ty:"haromszog",U:265,kn:11,sh:6,g:1,ax:12,tod:[21.6,23],sky:"csillag",tip:"Éjszakai futam a kikötő előtt: a bóják villognak."},{id:"06",n:"Szigliget",sub:"párás reggel",ty:"felleb",U:225,kn:8,sh:11,g:2,ax:6,tod:[6.4,8.4],sky:"para",tip:"Gyenge, forgolódó szél – figyeld a szélműszert!"},{id:"12",n:"Csopak",sub:"nappal",ty:"trapezb",U:260,kn:14,sh:7,g:2,ax:-20,tod:[11,13],sky:"gomoly",tip:"Először a belső kört kell megtenni, csak utána jön a 2-es bója."},{id:"13",n:"Keszthely",sub:"naplemente",ty:"feller",U:230,kn:12,sh:7,g:2,ax:15,tod:[18.6,20.3],sky:"este",tip:"Az utolsó alsó bója után rövid, gyors raum szakasz visz a célba."},{id:"10",n:"Fonyód",sub:"nappal",ty:"ketharomszog",U:240,kn:14,sh:8,g:2,ax:0,tod:[13,15.2],sky:"fatyol",tip:"Két kör a háromszögön: a szárnybójánál halzolni kell."},{id:"15",n:"Révfülöp",sub:"alkony",ty:"olimpiai",U:245,kn:12,sh:8,g:2,ax:-10,tod:[19,20.6],sky:"este",tip:"A háromszög után egy teljes fel-le kör jön, csak azután a befutó."},{id:"09",n:"Szántódi rév",sub:"zápor után",ty:"trapezk",U:270,kn:16,sh:8,g:3,ax:24,tod:[16.2,18.2],sky:"zapor",tip:"Friss, pöffös szél a zápor után."},{id:"16",n:"Balatonföldvár",sub:"éjszaka",ty:"felle",U:245,kn:13,sh:8,g:2,ax:-12,tod:[21.8,23.2],sky:"csillag",tip:"Éjszakai fel-le pálya a völgyhíd fényei alatt."},{id:"07",n:"Tanúhegyek",sub:"viharos fények",ty:"ketharomszog",U:250,kn:18,sh:10,g:3,ax:8,tod:[14,16.4],sky:"zapor",tip:"Erős, pöffös szél a Szent György-hegy és a Gulács előtt."},{id:"17",n:"Balatonlelle",sub:"este",ty:"feller",U:240,kn:13,sh:8,g:2,ax:5,tod:[20.2,21.8],sky:"este",tip:"Esti fel-le pálya a nyári ünnep fényeinél."},{id:"18",n:"Balatongyörök",sub:"alkony",ty:"haromfel",U:225,kn:14,sh:9,g:2,ax:-16,tod:[18.9,20.6],sky:"este",tip:"Hosszú pálya a Szépkilátó alatt: nyolc kerülés, oszd be a kockázatot!"},{id:"14",n:"Balatonalmádi",sub:"holdfény",ty:"felleb",U:245,kn:15,sh:9,g:3,ax:14,tod:[22,23.5],sky:"csillag",tip:"Holdfényes fel-le pálya az Óvári-kilátó alatt."},{id:"20",n:"Vonyarcvashegy",sub:"naplemente",ty:"trapezb",U:270,kn:16,sh:10,g:3,ax:-6,tod:[18.3,20.2],sky:"gomoly",tip:"Trapézpálya a Szent Mihály-kápolna alatt, erősödő széllel."},{id:"11",n:"Balatonkenese",sub:"vihar előtt",ty:"felle3",U:235,kn:22,sh:12,g:4,ax:10,tod:[16.5,18.4],sky:"vihar",tip:"Viharos szél! A hajó nagyon gyors, de a pöffök erősek."},{id:"19",n:"Balatonvilágos",sub:"döntő – éjszaka",ty:"haromfel",U:245,kn:17,sh:11,g:3,ax:0,tod:[20.6,22.6],sky:"csillag",tip:"A nagydöntő: a leghosszabb pálya, erős szél a magaspart alatt."}];Wi.forEach((s,t)=>{s.i=t,s.t=cd[s.ty],s.nr=cd[s.ty].route.length});function Yo(s,t){let e=s.t,i=s.U,n=s.ax*pt,r=Math.cos(n),a=Math.sin(n),o=(C,P)=>[C*r+P*a,C*a-P*r],l=e.marks(i).map((C,P)=>{let N=o(C[0],C[1]);return{i:P,x:N[0],z:N[1],n:C[2],k:"kerulo"}}),c=Math.max(66,t*5.7+12),h=o(-c/2,0),u=o(c/2,0),d=e.fin(i),f=19,m=d[2]*pt,x=o(d[0],d[1]),p=Math.sin(n+m),g=-Math.cos(n+m),_=[x[0]+g*f,x[1]-p*f],S=[x[0]-g*f,x[1]+p*f],y={P:s,T:e,U:i,ax:n,marks:l,L:c,W:o,wdir:n,start:{a:{x:h[0],z:h[1]},b:{x:u[0],z:u[1]},dx:Math.sin(n),dz:-Math.cos(n)},finish:{a:{x:_[0],z:_[1]},b:{x:S[0],z:S[1]},dx:p,dz:g,dir:d[2],up:d[2]===0}},w=e.route.map(C=>C[0]==="G"?{gate:[l[C[1]],l[C[2]]],x:(l[C[1]].x+l[C[2]].x)/2,z:(l[C[1]].z+l[C[2]].z)/2}:{m:l[C],x:l[C].x,z:l[C].z,s:1}),M={x:(y.finish.a.x+y.finish.b.x)/2,z:(y.finish.a.z+y.finish.b.z)/2};w.push({fin:!0,x:M.x,z:M.z});let v={x:0,z:0};w.forEach((C,P)=>{let N=w[P+1];C.i=P,C.px=v.x,C.pz=v.z;let O=C.x-v.x,G=C.z-v.z,B=Math.hypot(O,G);if(O/=B,G/=B,C.len=B,C.d1=[O,G],N){let X=N.x-C.x,q=N.z-C.z,J=Math.hypot(X,q);X/=J,q/=J,C.d2=[X,q],C.turn=Yt(xe(X,q)-xe(O,G))}C.m&&(C.n1=[-G*C.s,O*C.s],C.n2=[-C.d2[1]*C.s,C.d2[0]*C.s],C.turnOk=C.s>0?-C.turn:C.turn,C.turnOk<-15*pt&&(C.turnOk+=2*Math.PI),C.pass=!1),C.h=xe(O,G),C.twa=Math.abs(Yt(n-C.h)),v=C}),y.route=w,y.rounds=e.route.length;let b=1e9,R=-1e9,A=1e9,L=-1e9;for(let C of[...l,y.start.a,y.start.b,y.finish.a,y.finish.b])b=Math.min(b,C.x),R=Math.max(R,C.x),A=Math.min(A,C.z),L=Math.max(L,C.z);return y.box=[b-40,A-40,R+40,L+60],y.cx=(b+R)/2,y.cz=(A+L)/2,y.rad=Math.hypot(R-b,L-A)/2+60,y.lenTot=w.reduce((C,P)=>C+P.len,0),y}var jo=class{constructor(t){this.o=t;let e=this.r=Go(t.seed||7);this.t=e.r(0,60),this.kn=t.kn,this.d0=t.dir,this.sh=t.sh,this.T1=e.r(62,96),this.T2=e.r(24,39),this.p1=e.r(0,oe),this.p2=e.r(0,oe),this.T3=e.r(41,58),this.p3=e.r(0,oe),this.dir=t.dir,this.spd=t.kn,this.cells=[];let i=Math.round(et(7,15,tt(t.gust/4,0,1)));this.amp=et(.2,.46,tt(t.gust/4,0,1));for(let n=0;n<i;n++){let r={};this.spawn(r,n),r.age=e.r(0,r.life*.8);let a=this.spd*.514*.9*r.age*.8;r.x-=Lt(this.d0)*a*0,this.cells.push(r)}this.step(0)}spawn(t,e){let i=this.r,[n,r,a,o]=this.o.box,l=50;t.x=i.r(n-l,a+l),t.z=i.r(r-l,o+l),t.lull=e!=null?e%3===2:i()<.34,t.s=t.lull?-this.amp*i.r(.55,.95):this.amp*i.r(.6,1.15),t.ra=i.r(30,62)*(t.lull?1.15:1),t.rb=t.ra*i.r(1.15,1.9),t.life=i.r(34,74),t.age=0,t.k=0,t.fan=i.r(5,11)*pt,t.v=i.r(.72,.95),t.sd=i.r(0,100)}step(t){this.t+=t;let e=this.t;this.dir=this.d0+this.sh*(.72*Math.sin(e*oe/this.T1+this.p1)+.34*Math.sin(e*oe/this.T2+this.p2)),this.spd=this.kn*(1+.07*Math.sin(e*oe/this.T3+this.p3)+.035*Math.sin(e*oe/17+this.p1));let i=-Lt(this.dir)*this.spd*.514*1.05,n=-Dt(this.dir)*this.spd*.514*1.05;for(let r of this.cells)r.age+=t,r.x+=i*r.v*t,r.z+=n*r.v*t,r.k=tt(r.age/7,0,1)*tt((r.life-r.age)/9,0,1),r.age>=r.life&&this.spawn(r),r.fxd=Lt(this.dir),r.fzd=Dt(this.dir);if(t&&this.shadows)for(let r of this.shadows)r.k=1}at(t,e,i){i=i||{};let n=0,r=0;for(let a of this.cells){if(a.k<.01)continue;let o=t-a.x,l=e-a.z,c=o*a.fxd+l*a.fzd,h=-o*a.fzd+l*a.fxd,u=h*h/(a.ra*a.ra)+c*c/(a.rb*a.rb);if(u>6)continue;let d=Math.exp(-u*1.15)*a.k;n+=a.s*d,a.s>0&&(r+=a.fan*tt(-h/a.ra,-1.2,1.2)*d)}return i.g=tt(n/.5,-1,1),i.s=Math.max(2.5,this.spd*(1+n)),i.d=this.dir+r,i}};function hd(s,t,e){let i=1,n=Lt(e.dir),r=Dt(e.dir);for(let a of t){if(a===s||a.fin&&a.gone)continue;let o=s.x-a.x,l=s.z-a.z,c=-(o*n+l*r);if(c<2||c>44)continue;let h=Math.abs(-o*r+l*n),u=2.6+c*.16;h>u*1.8||(i=Math.min(i,1-.34*Math.exp(-(h*h)/(u*u)*1.4)*Math.pow(tt(1-c/46,0,1),.6)))}return i}var $s=[.45,.95,1.5,2.15,2.9,3.8,4.8,6,7.4],Sn=$s.length,qs=[0,-6,6,-12,12,-20,20,-30,30,-42,42,-57,57,-76,76].map(s=>s*pt),Li={x:new Float64Array(Sn),z:new Float64Array(Sn),h:new Float64Array(Sn)};function ud(s,t,e){let i=t.ai,n=s.t;if(t.fin){Ax(s,t,e);return}if(s.lv==="v"&&t.pen>0&&n>0){if(!t.spin&&n>(i.penAt||0)){let a=1e9;for(let c of s.boats){if(c===t||c.gone)continue;let h=s.cpa(t,c);a=Math.min(a,$t(c.x-t.x,c.z-t.z)*.8,h.t<7?h.d+4+h.t*.4:99)}let o=1e9;for(let c of s.obst)o=Math.min(o,$t(c.x-t.x,c.z-t.z));let l=n-i.penAt;a>15-l*.3&&o>17-l*.3&&(t.spin=t.twa>0?-1:1,Math.abs(t.twa)>95*pt&&(t.spin*=-1),t.acc=0,s.say("penStart",{b:t}))}if(t.spin){t.rudT=t.spin,t.easeT=.42,t.spT=0,i.cmd=t.h;return}}i.next-=e,(i.next<=0||i.cmd==null)&&(i.dt=.15,i.next=.13+s.r()*.04,Lx(s,t));let r=Yt(i.cmd-t.h);t.rudT=tt(r*2.7-t.w*.85,-1,1),t.easeT=i.ease||0,!t.started||t.ocs?t.spT=0:s.spinSet(t,null)}function Ax(s,t,e){let i=t.ai,n=s.C;if(!i.park){let o=(t.x-n.cx)*Math.cos(n.ax)+(t.z-n.cz)*Math.sin(n.ax)>=0?1:-1,l=t.fin,c=n.W(o*(n.U*.62+46+l%3*15),n.U*(.25+.085*l));i.park=c}$t(i.park[0]-t.x,i.park[1]-t.z)<16&&(t.gone=!0);let a=xe(i.park[0]-t.x,i.park[1]-t.z);if(Math.abs(Yt(a-t.twd))<he&&(a=t.twd+(Yt(a-t.twd)>=0?he:-he)),t.gone&&(a=t.twd-62*pt),i.next-=e,i.next<=0){i.next=.2,dd(s,t);let o=qc(s,t,a,0);i.cmd=o}t.rudT=tt(Yt(i.cmd-t.h)*2.4-t.w*.8,-1,1),t.easeT=t.gone?.97:.3,t.spT=0}function dd(s,t){let e=t._near||(t._near=[]);e.length=0;let i=s.t,n=t.ai;for(let r of s.boats){if(r===t||r.gone)continue;let a=r.x-t.x,o=r.z-t.z,l=$t(a,o);if(l>62)continue;let c=(Lt(t.h)*t.v-Lt(r.h)*r.v)*a+(Dt(t.h)*t.v-Dt(r.h)*r.v)*o;if(l>20&&c<0||n.blind&&n.blind.o===r&&n.blind.t>i&&l>7)continue;let h=r._p;if(!h||h.t!==i){h=r._p=r._p||{x:new Float64Array(Sn),z:new Float64Array(Sn),h:new Float64Array(Sn)},h.t=i;let d=r.me&&!r.auto?r.h+tt(r.w,-.8,.8)*.9:r.spin?r.h+r.spin*1.6:r.ai.cmd==null?r.h:r.ai.cmd;fd(r,d,Math.max(0,r.v),h)}let u=s.role(t,r);e.push({o:r,d:l,give:u[0]===t||!!r.spin||r.ocs,r:r.spin?21:u[1],q:h})}return e}function fd(s,t,e,i){let n=Yt(t-s.h),r=s.x,a=s.z,o=0;for(let l=0;l<Sn;l++){let c=$s[l],h=(c+o)/2,u=s.h+tt(n,-.6*h,.6*h);r+=Lt(u)*e*(c-o),a+=Dt(u)*e*(c-o),i.x[l]=r,i.z[l]=a,i.h[l]=s.h+tt(n,-.6*c,.6*c),o=c}}var Zo=2.05,Rx=1.62;function Cx(s,t,e,i,n,r){let a=Lt(e)*Zo,o=Dt(e)*Zo,l=Lt(r)*Zo,c=Dt(r)*Zo,h=i-s,u=n-t,d=$t(h+l-a,u+c-o);return d=Math.min(d,$t(h+l+a,u+c+o),$t(h-l-a,u-c-o),$t(h-l+a,u-c+o)),d-Rx*2}var Wc=null;function kr(s,t,e,i,n){let r=t.tws,a=Math.abs(Yt(t.twd-e)),o=Math.max(1.2,et(Math.max(0,t.v),$c(r,a,t.sp>.5)*t.spd,.5))*(1-.6*i);fd(t,e,o,Li);let l=0,c=0;Wc=null;for(let h of t._near){let u=h.give||n,d=u?7.4:3.5,f=h.o.spin?5.5:u?h.r===11||h.r===18?1.9:3:1.35,m=0;for(let x=0;x<Sn&&$s[x]<=d;x++){let p=Cx(Li.x[x],Li.z[x],Li.h[x],h.q.x[x],h.q.z[x],h.q.h[x]);if(p<f){let g=(f-p)/f;m+=g*g*(1.2-$s[x]/9)*26}}h.o.gone&&(m*=1.2),m>c&&(c=m,Wc=h),l+=m}for(let h of s.obst){if($t(h.x-t.x,h.z-t.z)>40)continue;let d=h.k==="kerulo"?2.95:2.4;for(let f=0;f<7;f++){let m=Li.x[f],x=Li.z[f],p=Math.min($t(h.x-m,h.z-x),$t(h.x-m-Lt(Li.h[f])*3,h.z-x-Dt(Li.h[f])*3),$t(h.x-m+Lt(Li.h[f])*2.6,h.z-x+Dt(Li.h[f])*2.6));p<d&&(l+=(d-p)/d*30*(1.1-$s[f]/7))}}for(let h of s.cb)if($t(h.x-t.x,h.z-t.z)<55)for(let d=0;d<Sn;d++)for(let f=-1;f<=1;f++){let m=$t(h.x+Lt(h.h)*4.6*f-Li.x[d],h.z+Dt(h.h)*4.6*f-Li.z[d]);m<6.8&&(l+=(6.8-m)*14*(1.12-$s[d]/9))}return l}function qc(s,t,e,i){let n=t.ai,r=s.t,a=Yt(e-t.twd),o=1e9,l=e,c=0,h=0;n.es=0;let u=kr(s,t,e,i),d=Wc;if(h=u,u<.02)return n.off=0,n.evade=null,n.evT=0,e;for(let f=0;f<qs.length;f++){let m=e+qs[f],x=Math.abs(Yt(m-t.twd)),p=f?kr(s,t,m,i):u;x<37*pt&&(p+=14+(37*pt-x)*40);let g=Math.abs(qs[f])/pt;p+=g*.075+g*g*.0011,n.off&&Math.sign(qs[f])===Math.sign(n.off)&&(p-=.5),Math.abs(qs[f]-n.off)<.02&&(p-=.35),p<o&&(o=p,l=m,c=qs[f])}if(o>2.4)for(let f of[0,-18*pt,18*pt,-44*pt,44*pt]){let m=e+f;if(Math.abs(Yt(m-t.twd))<37*pt)continue;let x=kr(s,t,m,.85)+3+Math.abs(f)*2;x<o&&(o=x,l=m,c=f,n.es=.85)}if(Math.abs(a)<62*pt&&r-t.tackT>5&&r-t.gybeT>4&&!t.tacking){let f=t.twd+(t.side>0?he:-he),m=kr(s,t,f,i,!0)*1.6+4.6;m<o&&(o=m,l=f,c=0,n.tackH=t.side,n.hold=r+4.5)}return n.off=c,d&&!d.give&&(Math.abs(c)>11*pt||n.es)&&!d.o.fin?(n.evade!==d.o&&(n.evade=d.o,n.evT=0),n.evT+=n.dt):(n.evade=null,n.evT=0),d&&d.give&&(n.blT||0)<r&&(n.blT=r+9,s.r()<(1-t.sk)*.3&&(n.blind={o:d.o,t:r+3.2})),l}function Ix(s,t,e){let i=t*Math.sin(s),n=t*Math.cos(s);return[(n/Math.cos(e)-i/Math.sin(e))/2,(n/Math.cos(e)+i/Math.sin(e))/2]}var Xs={},Ys={};function Gc(s,t,e,i,n){let r=t.ai,a=s.t,o=Yt(e-t.twd),[l,c]=Ix(o,i,he),h=t.side>0?l:c,u=t.side>0?c:l,d=t.twd-he,f=t.twd+he,m=t.side;if(r.hold>a)return m>0?d:f;let x=a-t.tackT,p=!1,g=1.5+r.err;if(h<g&&u>7)p=x>2.2;else if(x>8&&u>Math.max(18,.16*i)&&h>0){let _=Yt(t.twd-s.C.ax)/pt*t.side,S=-1.75;S+=-_*.23,s.W.at(t.x+Lt(d)*48,t.z+Dt(d)*48,Xs),s.W.at(t.x+Lt(f)*48,t.z+Dt(f)*48,Ys),S+=(t.side>0?Ys.s-Xs.s:Xs.s-Ys.s)/s.W.spd*3.2,t.dirty<.87&&(S+=1.5),x<15&&(S-=(15-x)*.16),h<.2*(h+u)&&(S+=.7);let y=((t.x-s.C.cx)*Math.cos(s.C.ax)+(t.z-s.C.cz)*Math.sin(s.C.ax))/s.C.U,w=r.pref*.34*tt(i/170,0,1);S+=(t.side>0?w-y:y-w)*2.1,S+=(s.r()-.5)*.8*(1.4-t.sk),p=S>0}if(p&&Math.abs(t.twa)<75*pt){let _=m>0?f:d;kr(s,t,_,0,!0)<.5||h<-18?(m=-m,r.hold=a+3.6,r.err=s.r.r(-.5,1.5)+(1-t.sk)*s.r.r(-3,7)):r.wait=a}return m>0?d:f}function Px(s,t,e,i){let n=t.ai,r=s.t,a=t.twd+Math.PI,o=Yt(e-a),l=Math.PI-js;if(i<34)return e;let c=i*Math.sin(o),h=i*Math.cos(o),u=(h/Math.cos(l)-c/Math.sin(l))/2,d=(h/Math.cos(l)+c/Math.sin(l))/2,f=a-l,m=a+l,x=n.run||(Math.abs(Yt(t.h-f))<Math.abs(Yt(t.h-m))?-1:1),p=x<0?u:d,g=x<0?d:u,_=r-(n.runT||-99);return p<1&&g>5&&_>2?(x=-x,n.runT=r):_>13&&g>30&&p>12&&(s.W.at(t.x+Lt(f)*45,t.z+Dt(f)*45,Xs),s.W.at(t.x+Lt(m)*45,t.z+Dt(m)*45,Ys),(x<0?Ys.s-Xs.s:Xs.s-Ys.s)/s.W.spd*3+(t.dirty<.88?1.4:0)-1.5+(s.r()-.5)*.8>0&&(x=-x,n.runT=r)),n.run=x,x<0?f:m}function Lx(s,t){let e=t.ai,i=s.C,n=s.t;dd(s,t);let r,a=0;if(!t.started){let f=-s.lineV(t,4),m=f/Math.cos(he),x=$c(t.tws,he,!1)*t.spd,p=(Math.max(0,m)+(x-Math.max(0,t.v))*2.2)/x,g=t.x*Math.cos(i.ax)+t.z*Math.sin(i.ax);if(n<0){let _=-n+e.late*.55-p;r=t.twd-he;let S=g-Math.tan(he)*Math.max(0,f),y=e.slot-S;r+=tt(y*.014,-.42,.07),_>.25&&(a=tt(_/2.4,0,1)),f<1.2&&(r=t.twd-80*pt,a=1),f<8&&n<-2.5&&(a=1),t.v<.9&&a>.6&&(a=.62)}else if(t.ocs){let _=i.start,S=xe(-_.dx,-_.dz);r=S-.35*t.side,a=0,f>-6&&(r=S)}else{let _=i.L*i.L,S=i.start,y=tt(((t.x-S.a.x)*(S.b.x-S.a.x)+(t.z-S.a.z)*(S.b.z-S.a.z))/_,.1,.9),w=et(S.a.x,S.b.x,y)+S.dx*6,M=et(S.a.z,S.b.z,y)+S.dz*6,v=xe(w-t.x,M-t.z);r=Math.abs(Yt(v-t.twd))<he?Gc(s,t,v,$t(w-t.x,M-t.z),null):v}e.cmd=qc(s,t,r,a),e.ease=Math.max(a,e.es);return}let o=i.route[t.leg];if(!o){e.cmd=t.h;return}o.gate&&e.gate==null&&(e.gate=s.r()<.5?.3:.7),o.gate||(e.gate=null);let l=e.rr;if(o.m){let f=$t(o.x-t.x,o.z-t.z);if(f<46){let m=0;for(let x of t._near)x.o.leg===t.leg&&x.give&&$t(o.x-x.o.x,o.z-x.o.z)<f+1.5&&m++;e.rrx=et(e.rrx||0,Math.min(3,m)*3.1,.12)}else e.rrx=0;l+=e.rrx}let c=Xc(s,t,o,l),h=c.h!=null?c.h:xe(c.x-t.x,c.z-t.z),u=Math.max(3,$t(c.x-t.x,c.z-t.z)),d=Math.abs(Yt(h-t.twd));if(c.arc)if(d<he)if(t.st===1){let f=Yt(h-t.twd)<0?1:-1;r=Math.abs(t.twa)<90*pt||n-t.tackT<4?t.twd-t.side*he:t.twd-f*he,(t.x-o.x)*o.d2[0]+(t.z-o.z)*o.d2[1]<0&&$t(t.x-o.x,t.z-o.z)>l*1.9&&n-t.tackT>3&&(r=t.twd+t.side*he)}else r=Gc(s,t,xe(o.x+o.n1[0]*l-t.x+o.d1[0]*3,o.z+o.n1[1]*l-t.z+o.d1[1]*3),Math.max(4,$t(o.x+o.n1[0]*l-t.x,o.z+o.n1[1]*l-t.z)),o);else r=h;else d<he?r=Gc(s,t,h,u,o):d>js?r=Px(s,t,h,u):(r=h+(d<100*pt?2.6*pt*-t.side*-1:0),e.run=0);e.cmd=qc(s,t,r,0),e.ease=e.es}var md=[[0,-.12],[20,0],[28,.16],[34,.42],[39,.68],[43,.81],[48,.87],[58,.93],[75,.98],[92,1],[112,1],[130,.93],[150,.8],[166,.71],[180,.66]],gd=[[70,.5],[84,.8],[95,1],[106,1.09],[120,1.16],[136,1.15],[150,1.07],[165,.97],[180,.87]],he=44*pt,js=157*pt,xd=s=>7*Math.pow(tt(s,3,30)/12,.52),Zc=1.03,Ko=8.1,Zs=1.18,Yc=24,$c=(s,t,e)=>xd(s)*Math.max(on(md,t/pt),e?on(gd,t/pt):0),jc=class{constructor(t,e){Object.assign(this,{i:t,n:"",me:!1,sk:1,spd:1,x:0,z:0,h:0,v:0,w:0,rud:0,rudT:0,ease:0,easeT:0,heel:0,bx:0,bz:0,tws:10,twd:0,twa:1,awa:1,aws:10,g:0,side:1,boom:.2,sp:0,spT:0,spH:0,leg:0,st:0,started:!1,ocs:!1,fin:0,pl:0,pen:0,pens:[],acc:0,accT:0,spin:0,tacking:0,tackT:-99,gybeT:-99,hist:[],hitT:-99,dirty:1,dist:0,vis:{}},e||{}),this.ai={des:0,off:0,next:0,side:0,lane:0,err:0,mode:""}}},Jo=class{constructor(t){this.o=t,this.P=t.place,this.lv=t.level||"sz";let e=t.boats.length;this.C=Yo(t.place,e),this.r=Go((t.seed||1)*7919+t.place.i*131);let i=this.C,n=t.place;this.W=new jo({kn:n.kn,dir:i.ax,sh:n.sh*pt,gust:n.g,box:i.box,seed:(t.seed||1)*31+n.i}),this.t=-(t.prep||30),this.prep=t.prep||30,this.ev=[],this.nf=0,this.zone=new Map,this.cool=new Map,this.over=!1,this.first=0,this.log=[],this.marks=i.marks.map(h=>({...h,ox:h.x,oz:h.z,vx:0,vz:0,hit:0})),this.sm=[{...i.start.a,ox:i.start.a.x,oz:i.start.a.z,vx:0,vz:0,hit:0,k:"rajt"},{...i.finish.a,ox:i.finish.a.x,oz:i.finish.a.z,vx:0,vz:0,hit:0,k:"cel"}],i.route.forEach(h=>{h.m&&(h.mk=this.marks[h.m.i]),h.gate&&(h.gk=h.gate.map(u=>this.marks[u.i]))});let r=Math.cos(i.ax),a=Math.sin(i.ax);this.rc={x:i.start.b.x+r*3.6,z:i.start.b.z+a*3.6,h:i.ax,L:5.6,r:2.2};{let h=i.finish,u=$t(h.b.x-h.a.x,h.b.z-h.a.z),d=(h.b.x-h.a.x)/u,f=(h.b.z-h.a.z)/u,m=Math.abs(d*Lt(i.ax)+f*Dt(i.ax)),x=et(4.6,8.5,m);this.fc={x:h.b.x+d*x,z:h.b.z+f*x,h:i.ax,L:5.6,r:2.2}}this.cb=[this.rc,this.fc],this.obst=[...this.marks,...this.sm];let o=[];for(let h=0;h<e;h++)o.push(-i.L/2+9+(i.L-18)*(h+.5)/e);let l=t.boats.findIndex(h=>h.me),c=[...Array(e).keys()].filter(h=>h!==l);for(let h=c.length-1;h>0;h--){let u=this.r.i(h+1);[c[h],c[u]]=[c[u],c[h]]}l>=0&&c.splice(Math.round(e*.58),0,l),this.boats=t.boats.map((h,u)=>new jc(u,h)),c.forEach((h,u)=>{let d=this.boats[h],f=d.ai,m=i.ax-he,x=(u%2?78:96)+this.r.r(-4,4),p=o[u]+Math.sin(he)*x,g=-Math.cos(he)*x,_=i.W(p,g);f.slot=o[u],f.late=this.r.r(.15,.5)+(1-d.sk)*this.r.r(.4,2.2),d.x=_[0],d.z=_[1],d.h=m,d.v=2.6,d.twa=he,d.side=1,f.des=m,f.pref=this.r.pick([-1,-.4,.2,.7,1])*this.r.r(.4,1),f.rr=5.5+this.r.r(0,1.5),f.next=this.r.r(0,.15),f.seed=this.r.r(0,100),f.bold=this.r()}),this.me=l>=0?this.boats[l]:null,this._w={};for(let h of this.boats)this.wind(h,0)}say(t,e){let i=Object.assign({k:t,t:this.t},e);return this.ev.push(i),i}wind(t,e){let i=this.W.at(t.x,t.z,this._w),n=hd(t,this.boats,this.W);t.dirty=e?Ne(t.dirty,n,2.2,e):n,t.g=i.g,t.tws=i.s*t.dirty,t.twd=i.d}step(t,e){if(this.over)return;let i=this.C;this.t+=t,this.W.step(t);let n=this.t;if(n>=0&&n-t<0){this.say("start");for(let r of this.boats)this.lineV(r,4)>0&&(r.ocs=!0,this.lv==="v"?this.say("ocs",{b:r}):(r.ocs=!1,r.slow=n+3.5,r.me&&this.say("early",{b:r})))}for(let r of this.boats)this.wind(r,t),!r.me||r.auto?ud(this,r,t):(r.rudT=tt(e&&e.rud||0,-1,1),r.easeT=e&&e.ease||0,this.spinSet(r,e?e.spin:null)),this.move(r,t);this.contacts(t),n>-2&&this.rules(t);for(let r of this.boats)this.progress(r,t);for(let r of this.obst)r.vx+=((r.ox-r.x)*1.1-r.vx*1.4)*t,r.vz+=((r.oz-r.z)*1.1-r.vz*1.4)*t,r.x+=r.vx*t,r.z+=r.vz*t,r.hit=Math.max(0,r.hit-t);this.places()}spinSet(t,e){if(t.fin&&t.finT+5<this.t){t.spT=0;return}let i=Math.abs(t.twa)/pt;if(e===!0){t.spT=i>62?1:0;return}if(e===!1){t.spT=0;return}let n=Dx(this,t),r=t.spT;t.started?i>104&&t.spin===0?(t.spOn=(t.spOn||0)+1,t.spOn>26&&(r=1)):t.spOn=0:r=0,i<88&&(r=0),n&&n.twaN<78*pt&&$t(n.x-t.x,n.z-t.z)<30&&(r=0),t.pen&&t.spin&&(r=0),t.spT=r}move(t,e){let i=this.t;t.rud=cs(t.rud,t.rudT,e*4.6),t.ease=cs(t.ease,t.easeT,e*2.4);let n=t.twa;t.twa=Yt(t.twd-t.h);let r=Math.abs(t.twa)/pt,a=t.twa>=0?1:-1;a!==t.side&&(r<100?(t.side=a,t.tacking=1,t.tackT=i):r<173&&(t.side=a,t.gybeT=i)),t.tacking&&r>38&&(t.tacking=0),t.sp=cs(t.sp,t.spT,e/(t.spT>t.sp?2.8:2.4));let o=pe(.62,1,t.sp)*pe(74,92,r),l=on(md,r);o>0&&(l=et(l,Math.max(l*.9,on(gd,r)),o)),t.sp>.5&&r<80&&(l*=.72);let c=xd(t.tws)*l*t.spd*(1-.84*t.ease)*(1-.3*Math.abs(t.w)/.85);t.slow>i&&(c*=.3),t.fin&&(c*=.5),t.out&&(c*=.8),t.me&&this.lv==="sz"&&r<34&&(c=Math.max(c,.6)),t.v+=(c-t.v)*(c>t.v?.36:r<34?.3:.55)*e,t.v<-.7&&(t.v=-.7);let h=.84*tt(.34+Math.abs(t.v)/5.2,.34,1)*(t.spin?1.12:1),u=t.rud*h;r<30&&t.v<1.5&&Math.abs(t.rud)<.15&&!t.spin&&(u=-(t.twa>=0?1:-1)*.22),t.w+=(u-t.w)*Math.min(1,e*5.5),t.h=Yt(t.h+t.w*e);let d=(r>25&&r<100?3.4*pt*(1-r/110):0)*-t.side,f=t.h+d*1;t.x+=Lt(f)*t.v*e+t.bx*e,t.z+=Dt(f)*t.v*e+t.bz*e,t.bx*=Math.exp(-1.9*e),t.bz*=Math.exp(-1.9*e),t.dist+=Math.abs(t.v)*e;let m=Lt(t.twa)*t.tws,x=Math.cos(t.twa)*t.tws+t.v*Zc;t.aws=$t(m,x),t.awa=Math.atan2(m,x);let p=Math.abs(t.awa)/pt,g=t.side*-1*(1-.8*t.ease)*tt((t.aws-3)/17,0,1.25)*(r<100?pe(16,42,r)*(1-.55*pe(60,105,r))*27:5)*pt*(1-Math.min(1,Math.abs(t.w)*.25));t.heel=Ne(t.heel,g,2.6,e);let _=tt((p-21)*.93,5,80)*pt*(1-t.ease*0)+t.ease*22*pt;t.boom=Ne(t.boom,t.side*_,i-t.gybeT<1.6?6.5:3.6,e),Math.abs(t.w)>.14?(t.acc*t.w<0&&Math.abs(t.acc)>.5&&(t.acc=0),t.acc+=t.w*e,t.accT=i):i-t.accT>1.3&&(t.acc=0),t.pen>0&&Math.abs(t.acc)>oe*.985&&(t.pen--,t.acc=0,t.spin=0,t.penEnd=i,this.say("penDone",{b:t,left:t.pen})),(t._hT||0)<i&&(t._hT=i+.2,t.hist.push([i,t.h,t.x,t.z]),t.hist.length>12&&t.hist.shift())}hOld(t,e){let i=t.hist;for(let n=i.length-1;n>=0;n--)if(this.t-i[n][0]>=e)return i[n][1];return i.length?i[0][1]:t.h}lineV(t,e){let i=this.C.start;return(t.x+Lt(t.h)*e-(i.a.x+i.b.x)/2)*i.dx+(t.z+Dt(t.h)*e-(i.a.z+i.b.z)/2)*i.dz}crossSeg(t,e,i,n,r){let a=(x,p)=>(x-r.a.x)*r.dx+(p-r.a.z)*r.dz,o=a(t,e),l=a(i,n);if(o*l>0||o===l)return 0;let c=o/(o-l),h=et(t,i,c),u=et(e,n,c),d=r.b.x-r.a.x,f=r.b.z-r.a.z,m=((h-r.a.x)*d+(u-r.a.z)*f)/(d*d+f*f);return m<0||m>1?0:l>o?1:-1}progress(t,e){let i=this.t,n=this.C,r=3.9,a=t.x+Lt(t.h)*r,o=t.z+Dt(t.h)*r,l=t.px==null?a:t.px,c=t.px==null?o:t.pz;t.px=a,t.pz=o;let h=t.qx,u=t.qz;if(t.cx=h,t.cz=u,t.qx=t.x,t.qz=t.z,t.fin||i<0)return;if(t.ocs&&this.lineV(t,4)<-.2&&(t.ocs=!1,this.lv==="v"&&this.say("ocsOk",{b:t})),!t.started){(!t.ocs&&this.crossSeg(l,c,a,o,n.start)>0||this.lv==="sz"&&!t.ocs&&i<1&&this.lineV(t,4)>0)&&(t.started=!0,t.startT=i,t.leg=0,t.st=0,this.say("cross",{b:t}));return}let d=n.route[t.leg];if(d)if(d.m){let f=xe(t.x-d.x,t.z-d.z);t.swl!==t.leg?(t.swl=t.leg,t.sw=Yt(f-xe(-d.d1[0],-d.d1[1])),t.wrong=!1):t.sw+=Yt(f-t.sa),t.sa=f;let m=-t.sw*d.s,x=Math.PI/2+d.turnOk;t.st=m>=Math.PI/2?1:0,m<-Math.PI/2&&!t.wrong?(t.wrong=!0,this.say("wrong",{b:t,m:d.m})):m>0&&(t.wrong=!1),m>=x&&this.nextLeg(t)}else if(d.gate){let f={a:d.gate[0],b:d.gate[1],dx:d.d1[0],dz:d.d1[1]},m=t.cx==null?t.x:t.cx,x=t.cx==null?t.z:t.cz;this.crossSeg(m,x,t.x,t.z,f)>0&&this.nextLeg(t)}else d.fin&&this.crossSeg(l,c,a,o,n.finish)>0&&(t.pen>0&&this.lv==="v"?(t.fpT||-9)<i-4&&(t.fpT=i,this.say("finPen",{b:t})):(t.fin=++this.nf,t.finT=i,t.pl=t.fin,this.first||(this.first=i),this.say("finish",{b:t,pl:t.fin}),this.nf===this.boats.length&&(this.over=!0,this.say("over"))))}nextLeg(t){t.leg++,t.st=0,t.legT=this.t,this.say("round",{b:t,leg:t.leg})}remain(t){let e=this.C;if(t.fin)return-1e5+t.fin;let i=e.route[t.leg],n;t.started?(n=$t(i.x-t.x,i.z-t.z),i.m&&t.st===1&&(n=Math.min(n,6)*.5)):n=e.route[0].len+Math.max(0,-this.lineV(t,0))+5;for(let r=t.leg+1;r<e.route.length;r++)n+=e.route[r].len;return n+(t.ocs?120:0)}places(){let t=this.boats.slice();for(let e of t)e.rem=this.remain(e);t.sort((e,i)=>e.rem-i.rem),t.forEach((e,i)=>{e.fin||(e.pl=i+1)}),this.ord=t}contacts(t){let e=this.boats,i=this.t,n=Ko/2-Zs;for(let r=0;r<e.length;r++){let a=e[r],o=Lt(a.h)*n,l=Dt(a.h)*n;if(!a.gone){for(let c=r+1;c<e.length;c++){let h=e[c];if(h.gone)continue;let u=h.x-a.x,d=h.z-a.z;if(u*u+d*d>90)continue;let f=Lt(h.h)*n,m=Dt(h.h)*n,x=Wo(a.x-o,a.z-l,a.x+o,a.z+l,h.x-f,h.z-m,h.x+f,h.z+m),p=x[0]-Zs*2;if(p>0)continue;let g=x[1],_=x[2],S=-p,y=(a.me,.5);a.x-=g*S*y,a.z-=_*S*y,h.x+=g*S*(1-y),h.z+=_*S*(1-y);let w=[Lt(a.h)*a.v+a.bx,Dt(a.h)*a.v+a.bz],M=[Lt(h.h)*h.v+h.bx,Dt(h.h)*h.v+h.bz],v=(w[0]-M[0])*g+(w[1]-M[1])*_;if(v>0){let R=v*.62;a.bx-=g*R,a.bz-=_*R,h.bx+=g*R,h.bz+=_*R;let A=Math.abs(g*Lt(a.h)+_*Dt(a.h)),L=Math.abs(g*Lt(h.h)+_*Dt(h.h));a.v*=1-tt(v*.05,0,.3)*(.35+A),h.v*=1-tt(v*.05,0,.3)*(.35+L);let C=(x[3]-.5)*2,P=(x[4]-.5)*2,N=tt(v*.05,0,.3);a.w+=N*C*Math.sign(g*Math.cos(a.h)+_*Math.sin(a.h)||1)*-1,h.w+=N*P*Math.sign(g*Math.cos(h.h)+_*Math.sin(h.h)||1)}let b=r*64+c;(this.cool.get(b)||-9)<i-2.2&&(this.cool.set(b,i),this.say("bump",{a,b:h,f:Math.max(0,v),x:(a.x+h.x)/2,z:(a.z+h.z)/2}),this.touch(a,h))}for(let c of this.obst){let h=c.x-a.x,u=c.z-a.z;if(h*h+u*u>40)continue;let d=c.k==="kerulo"?.95:.55,f=tt((h*Lt(a.h)+u*Dt(a.h))/n,-1,1),m=a.x+o*f,x=a.z+l*f,p=c.x-m,g=c.z-x,_=$t(p,g)||.01,S=_-Zs-d;if(S>0)continue;p/=_,g/=_,c.x+=p*-S,c.z+=g*-S;let y=Lt(a.h)*a.v*p+Dt(a.h)*a.v*g;y>0&&(c.vx+=p*y*.7,c.vz+=g*y*.7,a.v*=1-tt(y*.035,0,.16)),c.hit<=0&&(this.say("markHit",{b:a,m:c}),this.lv==="v"&&i>0&&!a.fin&&(a.mkT||-9)<i-5&&(a.mkT=i,this.foul(a,null,31,"jel"))),c.hit=2.4}for(let c of this.cb){let h=Lt(c.h)*c.L,u=Dt(c.h)*c.L,d=c.x-a.x,f=c.z-a.z;if(d*d+f*f<200){let m=Wo(a.x-o,a.z-l,a.x+o,a.z+l,c.x-h,c.z-u,c.x+h,c.z+u),x=m[0]-Zs-c.r;if(x<0){a.x+=m[1]*x,a.z+=m[2]*x;let p=Lt(a.h)*a.v*m[1]+Dt(a.h)*a.v*m[2];p>0&&(a.bx-=m[1]*p*.8,a.bz-=m[2]*p*.8,a.v*=1-tt(p*.05,0,.3)),(a.rcT||-9)<i-4&&(a.rcT=i,this.say("rcHit",{b:a,f:p}),this.lv==="v"&&i>0&&!a.fin&&this.foul(a,null,31,"zsuri"))}}}}}}overlap(t,e){let i=(e.x-t.x)*Lt(t.h)+(e.z-t.z)*Dt(t.h),n=(t.x-e.x)*Lt(e.h)+(t.z-e.z)*Dt(e.h);return Math.abs(i)<Ko&&Math.abs(n)<Ko?0:i<0?-1:1}role(t,e){if(!!t.fin!=!!e.fin)return t.fin?[t,23]:[e,23];if(!!t.spin!=!!e.spin)return t.spin?[t,21]:[e,21];if(this.t>0&&!!t.ocs!=!!e.ocs)return t.ocs?[t,21]:[e,21];if(!!t.tacking!=!!e.tacking)return t.tacking?[t,13]:[e,13];let i=this.zone.get(t.i<e.i?t.i*64+e.i:e.i*64+t.i);if(i)return[this.boats[i.g],18];let n=t.side,r=e.side;if(n!==r)return n<0?[t,10]:[e,10];let a=this.overlap(t,e);if(a===0){let o=Lt(this.W.dir),l=Dt(this.W.dir);return(t.x-e.x)*o+(t.z-e.z)*l>0?[t,11]:[e,11]}return a<0?[e,12]:[t,12]}zones(){let t=this.boats,e=this.C;for(let i=0;i<t.length;i++)for(let n=i+1;n<t.length;n++){let r=t[i],a=t[n],o=i*64+n,l=this.zone.get(o);if(l){let m=t[l.i],x=l.q;(m.leg!==l.leg||m.fin||$t(m.x-x.x,m.z-x.z)>Yc+6)&&this.zone.delete(o);continue}if(r.leg!==a.leg||!r.started||!a.started||r.fin||a.fin)continue;let c=e.route[r.leg];if(!c||!c.m)continue;let h=$t(r.x-c.x,r.z-c.z),u=$t(a.x-c.x,a.z-c.z);if(Math.min(h,u)>Yc||Math.max(h,u)>Yc+14||c.twa<48*pt&&r.side!==a.side)continue;let d=this.overlap(r,a),f=d===0?h<u?r:a:d<0?r:a;this.zone.set(o,{i:f.i,g:f===r?a.i:r.i,leg:r.leg,q:c})}}touch(t,e){if(this.lv!=="v"||this.t<0&&this.t<-1||t.fin&&e.fin)return;let[i,n]=this.role(t,e),r=i===t?e:t,a=Yt(r.h-this.hOld(r,1.3)),o=Yt(xe(i.x-r.x,i.z-r.z)-this.hOld(r,1.3));if(n!==13&&n!==21&&Math.abs(a)>26*pt&&a*o>0){this.t-Math.max(r.tackT,r.gybeT)<2.2?this.foul(r,i,15,"hely"):this.foul(r,i,16,"irany");return}this.foul(i,r,n,"ütközés")}foul(t,e,i,n){let r=this.t;if(this.lv!=="v"||t.fin||(t.foulT||-9)>r-6.5||i===31&&(t.pen>0||t.spin||(t.penEnd||-9)>r-4))return;t.foulT=r,t.pen++;let a={t:r,rule:i,why:n,vic:e,off:t,side:t.side,vside:e?e.side:0};t.pens.push(a),t.ai.penAt=r+1.6+this.r()*2,this.say("foul",a)}rules(t){if(this._rz=(this._rz||0)-t,this._rz>0)return;this._rz=.12,this.zones();let e=this.boats,i=this.t;for(let n=0;n<e.length;n++)for(let r=n+1;r<e.length;r++){let a=e[n],o=e[r];if(a.fin||o.fin)continue;let l=o.x-a.x,c=o.z-a.z,h=$t(l,c);if(h>52)continue;let[u,d]=this.role(a,o),f=u===a?o:a,m=this.cpa(u,f),x=4096+n*64+r;m.t>.2&&m.t<5.2&&m.d<2.6&&(u.me||f.me)&&(this.cool.get(x)||-9)<i-7&&(this.cool.set(x,i),this.say("hail",{from:f,to:u,rule:d,eta:m.t})),this.lv==="v"&&i>0&&!f.me&&f.ai.evade===u&&f.ai.evT>.45&&m.t<1.9&&m.d<.7&&h<13&&(f.ai.evT=0,(u.me||this.r()<.07)&&this.foul(u,f,d,"kitérés"))}}cpa(t,e){let i=Lt(e.h)*e.v-Lt(t.h)*t.v,n=Dt(e.h)*e.v-Dt(t.h)*t.v,r=e.x-t.x,a=e.z-t.z,o=i*i+n*n,l=o>.02?tt(-(r*i+a*n)/o,0,9):0,c=Ko/2-Zs,h=r+i*l,u=a+n*l,d=Wo(-Lt(t.h)*c,-Dt(t.h)*c,Lt(t.h)*c,Dt(t.h)*c,h-Lt(e.h)*c,u-Dt(e.h)*c,h+Lt(e.h)*c,u+Dt(e.h)*c);return{t:l,d:d[0]-Zs*2}}nav(t){let e=this.C,i=this.t,n,r,a=null;if(t.started){a=e.route[Math.min(t.leg,e.route.length-1)];let c=Xc(this,t,a,5.5);if(n=c.x,r=c.z,c.h!=null)return{q:a,x:n,z:r,h:t.h,brg:c.h,rec:pd(this,t,c.h),d:$t(a.x-t.x,a.z-t.z),arc:!0}}else{let c=e.start;if(t.ocs){let h=tt(((t.x-c.a.x)*(c.b.x-c.a.x)+(t.z-c.a.z)*(c.b.z-c.a.z))/(e.L*e.L),.1,.9);n=et(c.a.x,c.b.x,h)-c.dx*14,r=et(c.a.z,c.b.z,h)-c.dz*14}else{let h=tt(((t.x-c.a.x)*(c.b.x-c.a.x)+(t.z-c.a.z)*(c.b.z-c.a.z))/(e.L*e.L),.12,.88);n=et(c.a.x,c.b.x,h),r=et(c.a.z,c.b.z,h)}}let o=xe(n-t.x,r-t.z),l=$t(n-t.x,r-t.z);return{q:a,x:n,z:r,brg:o,rec:pd(this,t,o),d:l}}finishAll(t){let e=0,i=this.me;for(i&&!i.fin&&(i.dnf=!0,i.fin=99,i.finT=this.t,i.gone=!0,i.pl=this.boats.length);!this.over&&e<(t||420)*20&&(this.step(1/20,null),e++,!(i&&i.dnf&&this.nf>=this.boats.length-1||this.first&&this.t>this.first+420)););if(!this.over){for(let n of this.ord)n.fin||(n.fin=++this.nf,n.finT=this.t,n.dnf=!0,n.pl=n.fin);this.over=!0}i&&i.dnf&&(i.fin=i.pl=this.boats.length)}};function Dx(s,t){let e=s.C.route[t.leg],i=s.C.route[t.leg+1];return e?(e.twaN==null&&(e.twaN=i?i.twa:0),e):null}function Xc(s,t,e,i){if(e.fin){let d=s.C.finish,f=d.b.x-d.a.x,m=d.b.z-d.a.z,x=tt(((t.x-d.a.x)*f+(t.z-d.a.z)*m)/(f*f+m*m),.16,.84),p=(t.x-d.a.x)*d.dx+(t.z-d.a.z)*d.dz>0,g=d.a.x+f*x,_=d.a.z+m*x;if(p){let S=x<.5?-1:1,y=S<0?d.a:d.b,w=$t(f,m);return{x:y.x+f/w*S*9-d.dx*16,z:y.z+m/w*S*9-d.dz*16}}return{x:g+d.dx*10,z:_+d.dz*10}}if(e.gate){let[d,f]=e.gate,m=t.ai.gate==null?.5:t.ai.gate;return(t.x-e.x)*e.d1[0]+(t.z-e.z)*e.d1[1]>1?{x:d.x-e.d1[0]*20-(f.x-d.x)*.5,z:d.z-e.d1[1]*20-(f.z-d.z)*.5}:{x:et(d.x,f.x,m)+e.d1[0]*8,z:et(d.z,f.z,m)+e.d1[1]*8}}let n=e.x-t.x,r=e.z-t.z,a=$t(n,r),o=xe(n,r),l=e.s,c=-(n*e.d1[0]+r*e.d1[1]),h=-n*e.n1[0]+-r*e.n1[1];if(t.st===0&&c>0&&h<0)return{x:e.x-e.d1[0]*14+e.n1[0]*12,z:e.z-e.d1[1]*14+e.n1[1]*12,back:!0};if(t.st===1&&a>i*1.7){let d=xe(-n,-r)-l*65*pt;return{x:e.x+Lt(d)*i,z:e.z+Dt(d)*i}}if(t.st===1||a<i*1.45){let d=l*-r/a,f=l*n/a,m=xe(d,f);if(m+=-l*tt((a-i)*.13,-.75,.95),t.st===0&&a>i){let x=o+l*Math.asin(tt(i/a,0,1));m=x+Yt(m-x)*.45}return{x:e.x,z:e.z,h:m,arc:!0}}let u=o+l*Math.asin(tt(i/a,0,1));return{x:t.x+Lt(u)*a,z:t.z+Dt(u)*a}}function pd(s,t,e){let i=Yt(e-t.twd);if(Math.abs(i)<he){let r=t.twa>=0?-1:1,a=Math.abs(i)<14*pt?r:i>=0?1:-1;return t.twd+a*he}return e}var Qo=[{n:"Zephyr",k:"Kapitány",hull:"#f6f7f8",s1:"#12295c",s2:"#d3202c",main:"#c8141f",mb:"#ffffff",jib:"#f7f7f4",spin:["#ffffff","#d3202c","#12295c"],num:"HUN 27",c:"#ff4a3d"},{n:"Kék Fecske",k:"Nóra",hull:"#1a4d9c",s1:"#ffffff",s2:"#7fc4ff",main:"#f6f7f9",mb:"#1a4d9c",jib:"#f4f5f7",spin:["#1f63c4","#ffffff","#7fc4ff"],num:"HUN 7",c:"#3f8cff"},{n:"Sárga Szél",k:"Bence",hull:"#f7c326",s1:"#1c1c1c",s2:"#ffffff",main:"#fbfaf4",mb:"#f2b21e",jib:"#f8f7f0",spin:["#f8c21c","#1c1c1c","#ffffff"],num:"HUN 21",c:"#ffd21f"},{n:"Smaragd",k:"Luca",hull:"#0f6b45",s1:"#f3d36b",s2:"#ffffff",main:"#f5f7f4",mb:"#0f7a4e",jib:"#f4f6f3",spin:["#17935c","#fff3a0","#0c5a39"],num:"HUN 3",c:"#35c97e"},{n:"Narancs Villám",k:"Áron",hull:"#f5f5f3",s1:"#f07a1a",s2:"#2a2a2a",main:"#faf8f5",mb:"#f07a1a",jib:"#f6f4f0",spin:["#f58220","#ffffff","#ffb65c"],num:"HUN 44",c:"#ff9130"},{n:"Lila Köd",k:"Zsófi",hull:"#5b2d91",s1:"#ffffff",s2:"#d9b3ff",main:"#f7f5fa",mb:"#6c37ab",jib:"#f5f3f8",spin:["#7a3fb8","#f3d9ff","#4d2180"],num:"HUN 12",c:"#b07aff"},{n:"Türkiz Hullám",k:"Máté",hull:"#e9f6f6",s1:"#0fa3a3",s2:"#0b4f6c",main:"#f6faf9",mb:"#11a7a7",jib:"#f3f8f7",spin:["#12b5b0","#ffffff","#0b4f6c"],num:"HUN 58",c:"#24d4cf"},{n:"Fekete Gyöngy",k:"Réka",hull:"#17191d",s1:"#c9a24a",s2:"#c9a24a",main:"#3a3d43",mb:"#d9b45c",jib:"#4a4d54",spin:["#1b1d22","#d9b45c","#3a3d43"],num:"HUN 13",c:"#d9b45c"},{n:"Rózsaszín Flamingó",k:"Dóri",hull:"#fdf3f6",s1:"#ff5c9a",s2:"#ffc2d9",main:"#fdf6f8",mb:"#ff5c9a",jib:"#faf3f6",spin:["#ff5c9a","#ffffff","#ffb3d0"],num:"HUN 88",c:"#ff7db0"},{n:"Viharmadár",k:"Gergő",hull:"#5d6a78",s1:"#d7263d",s2:"#ffffff",main:"#e9ecef",mb:"#5d6a78",jib:"#e6e9ec",spin:["#6b7a8a","#d7263d","#dfe5ea"],num:"HUN 99",c:"#a9bccf"},{n:"Nádirigó",k:"Panna",hull:"#f4efe2",s1:"#7a5230",s2:"#3f7d3a",main:"#f6f1e4",mb:"#8a5a32",jib:"#f3eee1",spin:["#4c8f45","#f4e3b2","#8a5a32"],num:"HUN 5",c:"#b98a55"},{n:"Ezüst Hal",k:"Ádám",hull:"#c9d1d8",s1:"#0a6fb5",s2:"#0a2f55",main:"#f1f4f6",mb:"#0a6fb5",jib:"#eef1f3",spin:["#b9c6d1","#0a6fb5","#ffffff"],num:"HUN 32",c:"#cfe0ee"},{n:"Aranyhíd",k:"Levente",hull:"#0b2347",s1:"#ffcf5c",s2:"#ff8a3d",main:"#f8f5ec",mb:"#ffb52e",jib:"#f6f3ea",spin:["#ffcf5c","#ff7a3d","#0b2347"],num:"HUN 61",c:"#ffbf47"},{n:"Kormorán",k:"Hanna",hull:"#24424a",s1:"#e8f1f2",s2:"#ff6b35",main:"#eef3f3",mb:"#24424a",jib:"#ebf0f0",spin:["#2d5761","#ff6b35","#e8f1f2"],num:"HUN 17",c:"#5fa8b8"},{n:"Cseresznye",k:"Soma",hull:"#9e1235",s1:"#ffffff",s2:"#ffb3c1",main:"#fbf5f6",mb:"#9e1235",jib:"#f8f2f3",spin:["#b5123c","#ffffff","#ff8fa3"],num:"HUN 70",c:"#e0406a"},{n:"Zöld Sárkány",k:"Vera",hull:"#7cb518",s1:"#1f3d0c",s2:"#ffffff",main:"#f8faf3",mb:"#7cb518",jib:"#f5f7f0",spin:["#8ac926","#1f3d0c","#eaffc2"],num:"HUN 24",c:"#a4e02f"}];var Di=`
#ifndef PI
#define PI 3.14159265
#endif
float sat(float x){return clamp(x,0.,1.);} vec3 sat3(vec3 x){return clamp(x,0.,1.);}
float hash12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 eqUV(vec3 d){return vec2(atan(d.x,-d.z)/(2.*PI)+.5,.5+asin(clamp(d.y,-1.,1.))/PI);}
`,Kc=`
uniform vec3 uZen,uMid,uHor,uGlow,uSunC,uSunD,uMoonD,uFog; uniform float uGlowI,uSunI,uNight,uDay,uT,uCover,uSoft,uStretch,uCScale,uDark,uHaze; uniform vec2 uCOff; uniform sampler2D uNoise;
vec3 skyBase(vec3 d){
  float y=max(d.y,0.); vec3 c=mix(uHor,uMid,1.-exp(-y*7.5)); c=mix(c,uZen,sat(1.-exp(-y*2.3)));
  float s=dot(d,uSunD), hz=exp(-y*5.5); float az=dot(normalize(d.xz+1e-5),normalize(uSunD.xz+1e-5));
  c=mix(c,uGlow,sat(pow(az*.5+.5,3.2)*hz*.72*uGlowI));
  c+=uGlow*uGlowI*(pow(max(s,0.),7.)*.16+pow(max(s,0.),38.)*.30+pow(max(s,0.),320.)*.65)*uDay;
  c=mix(c,uFog,uHaze*.55*exp(-y*11.));
  return c; }
float cbase(vec2 p){ return texture2D(uNoise,p).r*.60+texture2D(uNoise,p*2.31+.37).g*.40; }
float cdet(vec2 p){ return texture2D(uNoise,p*5.3+.11).g*.5+texture2D(uNoise,p*11.7+.63).b*.3+texture2D(uNoise,p*27.+.21).a*.2; }
float cdens(vec2 p,float cov){ float big=texture2D(uNoise,p*.31+.2).r; float n=cbase(p)*.78+big*.30; float e=cdet(p); n+=(e-.5)*mix(.34,.20,sat(uSoft*2.)); return smoothstep(1.-cov,1.-cov+uSoft,n); }
vec4 clouds(vec3 d){
  float y=d.y; if(y<.012) return vec4(0.); vec2 p=d.xz/(y+.13); p=vec2(p.x/uStretch,p.y)*.125*uCScale+uCOff; float cov=uCover*.60+.12;
  float a=cdens(p,cov); if(a<.004) return vec4(0.);
  vec2 ld=normalize(uSunD.xz+1e-4)*vec2(1./uStretch,1.)*.012; float s1=cdens(p+ld,cov),s2=cdens(p+ld*2.4,cov),s3=cdens(p+ld*4.6,cov); float th=a*.42+s1*.5+s2*.42+s3*.3; float lit=exp(-th*(1.15+uDark*1.5));
  float sd=max(dot(d,uSunD),0.); vec3 key=mix(uSunC*uSunI*.36,uSunC*.09,uNight); vec3 amb=mix(mix(uMid,uHor,.62),vec3(dot(uHor,vec3(.33))),.35)*(.86-.42*uDark)+uZen*.08;
  vec3 c=amb*(1.-.42*a*(1.-lit))+key*(lit*2.0+.16); c+=uGlow*uGlowI*lit*(.22+pow(sd,5.)*.9)*(1.-a*.5)*mix(1.,.0,uNight); c+=uSunC*uSunI*pow(sd,26.)*(1.-a)*a*1.6*uDay;
  c=mix(c,c*vec3(.36,.40,.47),uDark*sat(a*1.25-.2)); float f=smoothstep(.012,.13,y); return vec4(c,a*f*mix(.95,.99,uDark)); }
vec3 stars(vec3 d){ if(uNight<.25||d.y<.02) return vec3(0.); vec2 u=vec2(atan(d.x,-d.z)*70.,asin(d.y)*76.); vec2 i=floor(u),f=fract(u)-.5; float h=hash12(i),h2=hash12(i+17.3); vec2 o=(vec2(hash12(i+3.1),hash12(i+9.7))-.5)*.7; float r=length(f-o)*1.35; float b=step(.86,h)*pow(h2,7.); float tw=.75+.25*sin(uT*(2.+h2*5.)+h*40.); float s=(smoothstep(.12,.0,r)*b*2.6+step(.982,h)*smoothstep(.15,.0,r)*.5)*tw;
  float mw=texture2D(uNoise,vec2(d.x*.9+d.y*.7,d.z*.8-d.y*.4)*.55).r; float band=exp(-pow(abs(d.x*.62+d.y*.5+d.z*.2)*3.1,2.)); vec3 m=vec3(.55,.62,.85)*band*smoothstep(.36,.8,mw)*.085;
  return (mix(vec3(.75,.85,1.),vec3(1.,.9,.75),h2)*s+m)*smoothstep(.25,.95,uNight)*smoothstep(.02,.22,d.y); }
vec3 moon(vec3 d){ float c=dot(d,uMoonD); float r=acos(clamp(c,-1.,1.)); float R0=.0155; vec3 o=vec3(0.); if(r<R0*1.15){ vec3 x=normalize(cross(uMoonD,vec3(0.,1.,0.))),y=cross(x,uMoonD); vec2 q=vec2(dot(d,x),dot(d,y))/R0; float m=smoothstep(1.02,.95,length(q)); float t=texture2D(uNoise,q*.16+.31).r*.6+texture2D(uNoise,q*.4+.7).g*.4; o+=vec3(1.,.97,.90)*m*(1.5-.95*smoothstep(.42,.66,t)); } o+=vec3(.55,.68,1.)*(exp(-r*24.)*.16+exp(-r*7.)*.05); return o*smoothstep(.35,.95,uNight); }
vec3 sunDisc(vec3 d){ float c=dot(d,uSunD); float r=acos(clamp(c,-1.,1.)); return uSunC*(smoothstep(.0125,.0095,r)*26.+exp(-r*70.)*1.2)*uDay; }
vec3 skyFull(vec3 d,float disc){ vec3 c=skyBase(d); c+=stars(d)+moon(d)*disc; c+=sunDisc(d)*disc*(1.-uDark); vec4 k=clouds(d); c=mix(c,k.rgb,k.a); return c; }
`;var Nx=s=>[1,3,5].map(t=>{let e=parseInt(s.slice(t,t+2),16)/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}),tl=[[0,"#050d24","#0a1a42","#15305f","#15305f","#a9c0ff",.25,"#1c3060","#132a55",0,1,"#101b38"],[4.4,"#040a1e","#0a1838","#1a2f5c","#23305c","#9db8ff",.13,"#152649","#14274e",.1,1,"#0e1830"],[5.1,"#14264f","#3c4f80","#c98a7c","#ff9a5c","#ffb48a",.1,"#4a5a86","#8a7f98",.75,.55,"#4c4c62"],[5.7,"#2c5290","#7e9cc4","#ffc49a","#ffa055","#ffa868",.95,"#7f95bd","#d9b6a4",1,.1,"#d8a68c"],[6.6,"#2f69ae","#86b3dc","#ffdcb4","#ffc887","#ffce98",2.1,"#93b2da","#e2cfbc",.8,0,"#f4d0ab"],[8.2,"#2a6fc0","#76b0e6","#d8e9f2","#fff0d2","#ffe9cf",2.8,"#9cc0ea","#cfe1ee",.4,0,"#fbeedd"],[11,"#1f66bd","#5ea3e4","#c2e0f4","#fffaf0","#fff5e8",3.25,"#9fc6f0","#c6def0",.22,0,"#ffffff"],[15,"#2167bb","#64a6e4","#c9e2f2","#fff4dc","#fff0dc",3.1,"#9fc4ec","#cbdfec",.3,0,"#fffaf0"],[17,"#2667b2","#78abdc","#f0dcb8","#ffdc9c","#ffdca4",2.7,"#9ab4d8","#dfd2bc",.6,0,"#ffe6bd"],[18.4,"#2c5c9f","#86a2c8","#ffc882","#ffae52","#ffbc6a",2.1,"#8f9fc2","#e6bd92",1,0,"#ffc27c"],[19.3,"#2a4d8e","#7f8bb4","#eda27c","#ff7a34","#ff8e48",1.15,"#7e88ad","#cf9d8a",1.15,.1,"#e88a58"],[19.9,"#1d3a74","#566293","#c07f78","#ff6a3c","#ff8a5e",.32,"#5c6995","#8f7488",1,.46,"#7a6070"],[20.5,"#122a5c","#2f4680","#66608f","#c06a72","#9fb2ee",.16,"#3d4f86","#47507c",.5,.82,"#343d60"],[21.3,"#091a40","#152b61","#2a4380","#33457f","#a9c0ff",.24,"#263c6e","#22396c",.08,1,"#18264a"],[24,"#050d24","#0a1a42","#15305f","#15305f","#a9c0ff",.25,"#1c3060","#132a55",0,1,"#101b38"]].map(s=>s.map(t=>typeof t=="string"?Nx(t):t)),vd=5.45,zx=19.75;function yd(s,t,e){s=(s%24+24)%24;let i=1;for(;i<tl.length-1&&tl[i][0]<s;)i++;let n=tl[i-1],r=tl[i],a=tt((s-n[0])/(r[0]-n[0]),0,1),o=a*a*(3-2*a),l=v=>n[v].map((b,R)=>et(b,r[v][R],o)),c=v=>et(n[v],r[v],o),h=e||{};h.hr=s,h.zen=l(1),h.mid=l(2),h.hor=l(3),h.glow=l(4),h.sun=l(5),h.sunI=c(6),h.amb=l(7),h.fog=l(8),h.glowI=c(9),h.night=c(10),h.land=l(11);let u=(s-vd)/(zx-vd),d=u>=0&&u<=1?58*Math.sin(Math.PI*u):u<0?u*90:(1-u)*90,f=et(66,299,u);h.sunEl=d,h.sunAz=f,h.day=pe(-2,6,d);let m=tt(d,-12,90)*pt,x=f*pt;h.sunDir=[Math.cos(m)*Math.sin(x),Math.sin(m),-Math.cos(m)*Math.cos(x)];let p=s<12?s+24:s,g=(p-19)/11,_=14+34*Math.sin(Math.PI*tt(g,.06,.94)),S=et(-38,96,g);h.moonDir=[Math.cos(_*pt)*Math.sin(S*pt),Math.sin(_*pt),-Math.cos(_*pt)*Math.cos(S*pt)];let y=h.night>.7||d<-1.5;h.key=y?h.moonDir:[h.sunDir[0],Math.max(h.sunDir[1],.045),h.sunDir[2]];{let v=Math.hypot(...h.key);h.key=h.key.map(b=>b/v)}h.isMoon=y;let w=_d[t]||_d.fatyol;h.cover=w.cover,h.dark=w.dark,h.soft=w.soft,h.stretch=w.st,h.cscale=w.sc,h.haze=w.haze,h.sunI*=w.sun;let M=w.dark;if(M){let v=[.33,.38,.45],b=R=>R[0]*.3+R[1]*.55+R[2]*.15;for(let R of["zen","mid","hor","amb","fog"]){let A=b(h[R]);h[R]=h[R].map((L,C)=>et(L,A*v[C]*2.1,M*.62)*(1-M*.36))}h.land=h.land.map(R=>R*(1-M*.33))}return h}var _d={gomoly:{cover:.47,soft:.2,st:1,sc:1,dark:0,haze:.3,sun:1},fatyol:{cover:.4,soft:.5,st:2.6,sc:.8,dark:0,haze:.35,sun:1},este:{cover:.46,soft:.4,st:2.3,sc:1.1,dark:0,haze:.4,sun:1},para:{cover:.33,soft:.55,st:2,sc:.8,dark:0,haze:1,sun:.85},zapor:{cover:.62,soft:.24,st:1.1,sc:.9,dark:.34,haze:.42,sun:.92},vihar:{cover:.84,soft:.32,st:1.3,sc:.85,dark:.85,haze:.5,sun:.55},csillag:{cover:.3,soft:.42,st:1.7,sc:1,dark:0,haze:.25,sun:1}};var Jc="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Qc=class{constructor(){this.cam=new yn(-1,1,1,-1,0,1),this.sc=new Ln,this.q=new ae(new vi(2,2),null),this.q.frustumCulled=!1,this.sc.add(this.q)}run(t,e,i){let n=t.getRenderTarget();this.q.material=e,t.setRenderTarget(i),t.render(this.sc,this.cam),t.setRenderTarget(n)}},wn=new Qc;function Md(s){let e=new Ee(512,512,{wrapS:Ci,wrapT:Ci,minFilter:ci,magFilter:be,generateMipmaps:!0,depthBuffer:!1}),i=new ce({vertexShader:Jc,fragmentShader:`varying vec2 vUv; ${Di}
    float vn(vec2 p,float per,float s){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 a=mod(i,per),b=mod(i+1.,per);return mix(mix(hash12(a+s),hash12(vec2(b.x,a.y)+s),f.x),mix(hash12(vec2(a.x,b.y)+s),hash12(b+s),f.x),f.y);}
    float fb(vec2 u,float b,float s){float v=0.,a=.5,t=0.;for(int i=0;i<4;i++){v+=a*vn(u*b,b,s+float(i)*13.7);t+=a;a*=.52;b*=2.;}return v/t;}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));d=min(d,length(g+o-f));}return d;}
    void main(){vec2 u=vUv;float bil=1.-abs(fb(u,6.,3.)*2.-1.);float w=1.-wor(u,9.,7.)*.95;gl_FragColor=vec4(mix(fb(u,4.,1.),sat(fb(u,4.,1.)*.62+w*.38),.55),fb(u,8.,21.)*.7+bil*.3,fb(u,12.,33.),fb(u,24.,55.));}`});wn.run(s,i,e),i.dispose();let n=512,r=new Ee(n,n,{wrapS:Ci,wrapT:Ci,minFilter:ci,magFilter:be,generateMipmaps:!0,depthBuffer:!1,anisotropy:8}),a=[],o=1,l=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<52;h++){let u=2+Math.pow(l(),1.5)*34,d=(l()+l()+l()-1.5)*1.05,f=Math.round(u*Math.cos(d))||1,m=Math.round(u*Math.sin(d)),x=Math.hypot(f,m);a.push(new ne(f,m,l()*6.283,Math.pow(x,-1.32)))}let c=new ce({uniforms:{w:{value:a}},vertexShader:Jc,fragmentShader:`varying vec2 vUv; uniform vec4 w[52]; ${Di}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.,e=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));float l=length(g+o-f);if(l<d){e=d;d=l;}else e=min(e,l);}return e-d;}
    void main(){vec2 u=vUv;vec2 sl=vec2(0.);float h=0.;for(int i=0;i<52;i++){float p=6.2831853*(w[i].x*u.x+w[i].y*u.y)+w[i].z;float c=cos(p);h+=w[i].w*sin(p);sl+=w[i].w*w[i].xy*c;}
      float foam=smoothstep(.0,.34,wor(u+h*.004,17.,3.))*.0+ (1.-smoothstep(.02,.20,wor(u+vec2(h*.006),15.,3.)))*.62+(1.-smoothstep(.02,.24,wor(u*1.+.31,34.,9.)))*.42;
      gl_FragColor=vec4(sl*.085+.5,h*.12+.5,sat(foam));}`});return wn.run(s,c,r),c.dispose(),{noise:e.texture,rip:r.texture,free(){e.dispose(),r.dispose()}}}var el=class{constructor(t,e){this.gl=t;let i=()=>new U;this.st={},this.u={uZen:{value:i()},uMid:{value:i()},uHor:{value:i()},uGlow:{value:i()},uSunC:{value:i()},uSunD:{value:i()},uMoonD:{value:i()},uFog:{value:i()},uGlowI:{value:0},uSunI:{value:0},uNight:{value:0},uDay:{value:1},uT:{value:0},uCover:{value:.4},uSoft:{value:.3},uStretch:{value:1},uCScale:{value:1},uDark:{value:0},uHaze:{value:0},uCOff:{value:new Pt},uNoise:{value:e.noise}},this.dome=new ae(new xr(1,48,24),new ce({uniforms:this.u,side:je,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD; ${Di}${Kc} void main(){vec3 d=normalize(vD);vec3 c=skyFull(d,1.);c+=(hash12(gl_FragCoord.xy)-.5)*.0035;gl_FragColor=vec4(max(c,0.),1.);}`})),this.dome.renderOrder=-100,this.dome.frustumCulled=!1,this.eq=new Ee(512,256,{type:$e,wrapS:Ci,minFilter:ci,magFilter:be,generateMipmaps:!0,depthBuffer:!1}),this.eq.texture.mapping=as,this.eu={...this.u,uL:{value:null},uLN:{value:null},uLK:{value:new ne},uWat:{value:i()}},this.em=new ce({uniforms:this.eu,vertexShader:Jc,fragmentShader:`varying vec2 vUv; uniform vec3 uWat; ${Di}${Kc} void main(){float a=(vUv.x-.5)*2.*PI,e=(vUv.y-.5)*PI;vec3 d=vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));vec3 c=d.y>0.?skyFull(d,0.):mix(skyBase(vec3(d.x,.01,d.z)),uWat,smoothstep(0.,-.06,d.y)); if(d.y>0.)c+=uSunC*uSunI*pow(max(dot(d,uSunD),0.),220.)*3.*uDay*(1.-uDark);gl_FragColor=vec4(c,1.);}`}),this.pm=new Vs(t),this.envRT=null}set(t,e,i){let n=yd(t,e,this.st),r=this.u,a=(o,l)=>r[o].value.set(l[0],l[1],l[2]);return a("uZen",n.zen),a("uMid",n.mid),a("uHor",n.hor),a("uGlow",n.glow),a("uSunC",n.sun),a("uSunD",n.sunDir),a("uMoonD",n.moonDir),a("uFog",n.fog),r.uGlowI.value=n.glowI,r.uSunI.value=n.sunI,r.uNight.value=n.night,r.uDay.value=n.day,r.uT.value=i,r.uCover.value=n.cover,r.uSoft.value=n.soft,r.uStretch.value=n.stretch,r.uCScale.value=n.cscale,r.uDark.value=n.dark,r.uHaze.value=n.haze,r.uCOff.value.set(i*.0011,i*6e-4),n}bake(t){if(wn.run(this.gl,this.em,this.eq),t){let e=this.pm.fromEquirectangular(this.eq.texture,this.envRT||void 0);this.envRT=e}}free(){this.eq.dispose(),this.pm.dispose(),this.envRT&&this.envRT.dispose(),this.dome.geometry.dispose(),this.dome.material.dispose(),this.em.dispose()}};var bd=1650,Sd=1900,Ux="varying vec2 vUv; varying vec3 vW; void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",Fx=`varying vec2 vUv; varying vec3 vW; uniform sampler2D tD,tN; uniform vec3 uLand,uFog,uAmb,uNightC,uSunC,uTintP; uniform float uNight,uHazeK,uLamp,uFar,uT,uSat,uV0; ${Di}
void main(){ vec2 q=vUv; float ea=1.; if(uFar<.5){ /* a kép két széle felé a dombok lankásan lefutnak */ float m=min(q.x,1.-q.x); float sc=mix(.20,1.,smoothstep(0.,.15,m)); q.y=uV0+(q.y-uV0)/sc; if(q.y>1.) discard; ea=smoothstep(0.,.018,m); } vec4 d=textureGrad(tD,q,dFdx(vUv),dFdy(vUv)); d.a*=ea; if(d.a<.02) discard; vec4 n=textureGrad(tN,q,dFdx(vUv),dFdy(vUv)); vec3 a=d.rgb; float l=dot(a,vec3(.3,.55,.15)); a=mix(vec3(l),a,uSat);
  vec3 day=a*uLand; float nl=dot(n.rgb,vec3(.3,.55,.15)); float lit=smoothstep(.045,.30,nl)*smoothstep(-.02,.10,n.r-n.b*.55); vec3 ng=n.rgb*mix(vec3(.30,.38,.62),vec3(1.28,1.02,.80),lit)*uLamp;
  vec3 c=day*(1.-.93*uNight)*mix(1.,.55,uNight)+ng*smoothstep(.12,.9,uNight);
  float h=uHazeK*(uFar>.5?1.:.55); c=mix(c,uFog,h*mix(1.,.45,lit*uNight)); gl_FragColor=vec4(c,d.a); }`;function wd(s,t,e,i,n,r){let a=[],o=[],l=[];for(let h=0;h<=n;h++){let u=h/n,d=t+(e-t)*u,f=Math.sin(d)*s,m=-Math.cos(d)*s;if(a.push(f,r,m,f,r+i,m),o.push(u,0,u,1),h<n){let x=h*2;l.push(x,x+2,x+1,x+1,x+2,x+3)}}let c=new Ae;return c.setAttribute("position",new ie(a,3)),c.setAttribute("uv",new ie(o,2)),c.setIndex(l),c}var il=class{constructor(){this.g=new ii;let t=()=>({value:new U(1,1,1)});this.u={uLand:t(),uFog:t(),uAmb:t(),uNightC:t(),uSunC:t(),uTintP:t(),uNight:{value:0},uHazeK:{value:.2},uLamp:{value:1},uT:{value:0},uSat:{value:1}};let e=i=>new ce({uniforms:{...this.u,tD:{value:null},tN:{value:null},uFar:{value:i},uV0:{value:0}},vertexShader:Ux,fragmentShader:Fx,transparent:!0,depthWrite:!1,side:Ce});this.mh=e(0),this.mf=e(1),this.hero=null,this.far=[]}setHero(t,e,i){this.hero&&(this.g.remove(this.hero),this.hero.geometry.dispose());let n=(i||76)*pt,r=bd*n/t.w;this.hero=new ae(wd(bd,e-n/2,e+n/2,t.h*r,48,-(t.h-t.b)*r-.5),this.mh),this.mh.uniforms.tD.value=t.day,this.mh.uniforms.tN.value=t.night||t.day,this.mh.uniforms.uV0.value=1-t.b/t.h,this.hero.renderOrder=-40,this.hero.frustumCulled=!1,this.g.add(this.hero),this.top=t.h*r}setFar(t,e){this.far.forEach(a=>{this.g.remove(a),a.geometry.dispose()}),this.far=[],this.mf.uniforms.tD.value=t.day,this.mf.uniforms.tN.value=t.night||t.day;let i=e.length*2,n=2*Math.PI/i,r=Sd*n/t.w;for(let a=0;a<i;a++){let o=e[a%e.length],l=wd(Sd,a*n,(a+1)*n,o.h*r,14,-.5),c=l.attributes.uv,h=a>=e.length;for(let d=0;d<c.count;d++){let f=c.getX(d);c.setXY(d,h?1-f:f,1-(o.y+o.h*(1-c.getY(d)))/t.h)}let u=new ae(l,this.mf);u.renderOrder=-50,u.frustumCulled=!1,this.g.add(u),this.far.push(u)}}set(t){let e=this.u,i=(n,r)=>e[n].value.set(r[0],r[1],r[2]);i("uLand",t.land),i("uFog",t.fog),i("uAmb",t.amb),e.uNight.value=t.night,e.uHazeK.value=.1+t.haze*.34,e.uLamp.value=1}free(){this.g.traverse(t=>t.geometry&&t.geometry.dispose()),this.mh.dispose(),this.mf.dispose()}};var Tn=7,nl=class{constructor(t,e,i){this.w=[];let n=this.u={uWA:{value:Array.from({length:Tn},()=>new ne)},uWB:{value:Array.from({length:Tn},()=>new ne)},uO:{value:new Pt},uTm:{value:0},uRip:{value:t.rip},uNoise:{value:t.noise},uEnv:{value:e.eq.texture},uRefl:{value:null},uReflM:{value:new qt},uReflK:{value:1},uWake:{value:null},uWakeR:{value:new ne(0,0,1,1)},uGust:{value:null},uGustR:{value:new ne(0,0,1,1)},uWind:{value:new Pt(1,0)},uKn:{value:10},uLite:{value:i.lite?1:0},uDeep:{value:new U(.006,.07,.088)},uScat:{value:new U(.03,.215,.205)},uAmb:e.u.uMid,uZen:e.u.uZen,uHor:e.u.uHor,uFog:e.u.uFog,uKey:{value:new U(0,1,0)},uKeyC:{value:new U(1,1,1)},uNight:e.u.uNight,uHaze:e.u.uHaze,uDark:e.u.uDark,uLum:{value:1},uGustV:{value:1}},r=i.lite?96:170,a=i.lite?128:224,o=[],l=[],c=d=>{let f=d/r;return d===0?0:.35*d+2600*Math.pow(f,5.2)};for(let d=0;d<=r;d++)for(let f=0;f<a;f++){let m=(f+d%2*.5)/a*oe,x=c(d);o.push(Math.sin(m)*x,0,Math.cos(m)*x)}for(let d=0;d<r;d++)for(let f=0;f<a;f++){let m=d*a+f,x=d*a+(f+1)%a,p=m+a,g=x+a;d%2?l.push(m,p,g,m,g,x):l.push(m,p,x,x,p,g)}let h=new Ae;h.setAttribute("position",new ie(o,3)),h.setIndex(l);let u=!!i.shadow;this.m=new ce({uniforms:u?Object.assign(zo.clone(xt.lights),n):n,lights:u,defines:u?{VIZARNYEK:1}:{},vertexShader:`
#ifdef VIZARNYEK
#include <common>
#include <shadowmap_pars_vertex>
#endif

      uniform vec4 uWA[${Tn}],uWB[${Tn}]; uniform vec2 uO; uniform float uTm; uniform mat4 uReflM; varying vec2 vP; varying vec3 vW; varying vec4 vR; varying float vH;
      void main(){ vec2 p=position.xz+uO; vP=p; float d=length(position.xz); float k0=1.-smoothstep(110.,300.,d); vec3 o=vec3(0.); for(int i=0;i<${Tn};i++){ float ph=uWA[i].z*dot(uWA[i].xy,p)-uWB[i].x*uTm+uWB[i].z; float a=uWA[i].w*k0; o.y+=a*sin(ph); o.xz+=uWA[i].xy*(uWB[i].y*a*cos(ph)); } vH=o.y; vec3 w=vec3(p.x,0.,p.y)+o; vW=w; vR=uReflM*vec4(w.x,0.,w.z,1.); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
#if defined(VIZARNYEK) && defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 vDirectionalShadowCoord[0]=directionalShadowMatrix[0]*vec4(w+vec3(0.,.12,0.),1.);
#endif
 }`,fragmentShader:`
#ifdef VIZARNYEK
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#endif
      uniform vec4 uWA[${Tn}],uWB[${Tn}]; uniform float uTm,uReflK,uKn,uNight,uHaze,uDark,uLum,uLite,uGustV; uniform sampler2D uRip,uNoise,uEnv,uRefl,uWake,uGust; uniform vec4 uWakeR,uGustR; uniform vec2 uWind; uniform vec3 uDeep,uScat,uAmb,uZen,uHor,uFog,uKey,uKeyC; varying vec2 vP; varying vec3 vW; varying vec4 vR; varying float vH; ${Di}
      vec2 rs(vec2 p,float s,vec2 o){ return (texture2D(uRip,p*s+o).xy-.5)*2.; }
      void main(){
        vec3 toC=cameraPosition-vW; float dist=length(toC); vec3 V=toC/dist; vec2 p=vP;
        vec2 sl=vec2(0.); float fw=1.-smoothstep(120.,900.,dist)*.75; for(int i=0;i<${Tn};i++){ float ph=uWA[i].z*dot(uWA[i].xy,p)-uWB[i].x*uTm+uWB[i].z; float pw=6.283/uWA[i].z; float a=1.-smoothstep(pw*28.,pw*110.,dist); sl+=uWA[i].xy*(uWA[i].w*uWA[i].z*cos(ph)*a); }
        vec2 wd=uWind, wp=vec2(-wd.y,wd.x); vec2 q=vec2(dot(p,wd),dot(p,wp));       /* a szél irányába forgatott koordináta */
        float g=(texture2D(uGust,(p-uGustR.xy)*uGustR.zw+.5).r-.5)*2.; float st=texture2D(uNoise,vec2(q.x*.0042-uTm*.012,q.y*.021)).g; float st2=texture2D(uNoise,vec2(q.x*.017-uTm*.03,q.y*.06)).r; g=g*(.55+.9*st)+ (st2-.5)*.22*abs(g); g*=uGustV; float gp=sat(g),gl=sat(-g);
        float tv=smoothstep(14.,70.,cameraPosition.y)*smoothstep(.25,.75,V.y); float kn=uKn*(1.+g*.45); float ra=clamp(.30+kn*.052,.3,1.35)*(1.+gp*.75-gl*.62);
        vec2 s1=rs(q,.41,vec2(-uTm*.115,uTm*.01)), s2=rs(q.yx*vec2(1.,-1.)*.0+q*mat2(.906,-.423,.423,.906),.163,vec2(-uTm*.055,-uTm*.012)), s3=rs(q*mat2(.93,.367,-.367,.93),.057,vec2(-uTm*.027,uTm*.006));
        float f1=1.-smoothstep(16.,95.,dist), f2=1.-smoothstep(60.,360.,dist), f3=1.-smoothstep(220.,1400.,dist);
        vec2 rq=s1*.155*f1+s2*.17*f2+s3*.13*f3; vec2 rw=(rq.x*wd+rq.y*wp)*ra; float lost=((1.-f1)*.05+(1.-f2)*.07+(1.-f3)*.05)*ra;
        vec4 wk=texture2D(uWake,(p-uWakeR.xy)*uWakeR.zw+.5); vec2 wu=(p-uWakeR.xy)*uWakeR.zw; float win=step(max(abs(wu.x),abs(wu.y)),.495); wk*=win; vec2 ws=(wk.ba)*win; float slick=sat(wk.g);
        rw*=1.-slick*.72; vec2 s=sl+rw+ws; vec3 N=normalize(vec3(-s.x,1.,-s.y)); float NV=max(dot(N,V),.012);
        float sig=clamp(.045+lost*1.35+gp*.035-gl*.018,.03,.34);
        float F=.02+.98*pow(1.-NV,5.*exp(-2.69*sig))/(1.+22.7*pow(sig,1.5));
        vec3 Rf=reflect(-V,N); Rf.y=abs(Rf.y)+sig*.33; Rf=normalize(Rf); vec3 env=textureLod(uEnv,eqUV(Rf),1.2+sig*9.).rgb;
        vec2 ru=vR.xy/vR.w; vec2 rd=N.xz*vec2(.42,.62)/(1.+dist*.018); vec4 rf=texture2D(uRefl,ru+vec2(rd.x,-abs(rd.y)*.35+rd.y*.4)); vec4 rf2=texture2D(uRefl,ru+rd*1.9); rf=mix(rf,rf2,.35); float ra2=rf.a*uReflK*(1.-smoothstep(260.,520.,dist)); env=mix(env,rf.rgb,sat(ra2));
        float sun1=1.;
#if defined(VIZARNYEK) && defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
{ DirectionalLightShadow ds=directionalLightShadows[0]; vec4 sc=vDirectionalShadowCoord[0]; sc.xy+=N.xz*.02; float ed=max(abs(sc.x-.5),abs(sc.y-.5)); if(ed<.495) sun1=mix(getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius*2.,sc),1.,smoothstep(.40,.495,ed)); }
#endif
        /* a víz saját színe */
        float cr=sat(vH*1.7+.5); vec3 L=uKey; float dl=max(L.y,0.); vec3 am=(uZen*.35+uAmb*.5+uHor*.25); float big=texture2D(uNoise,p*.0026+.13).r;
        vec3 body=mix(uDeep,uScat,.30+.34*cr+(big-.5)*.30)*(am*(1.05+.7*uNight)+uKeyC*dl*(.62+.5*uNight)*mix(.30,1.,sun1)); body+=uScat*uKeyC*pow(sat(dot(-normalize(V.xz+1e-4),normalize(L.xz+1e-4))*.5+.5),3.)*cr*(1.-dl)*.26*(1.-NV*.5);
        /* széllökés: sötétebb, kékebb, fodrosabb folt; szélcsendes folt: világosabb, simább */ body*=1.-gp*.42+gl*.16; body=mix(body,body*vec3(.62,.80,1.12),gp*(.35+.45*tv)); body*=1.+tv*(clamp(-dot(rw*1.9+sl*.8,normalize(L.xz+1e-4)),-.5,.5)*(1.1+gp*1.1)*(.35+.65*dl)*mix(.5,1.,sun1)); env*=1.-gp*.36+gl*.12; vec3 c=mix(body,env,F);
        /* napcsillogás */
        vec3 H=normalize(L+V); vec2 hf=rs(q,1.37,vec2(-uTm*.31,uTm*.05))*(1.-smoothstep(10.,75.,dist)); vec3 N2=normalize(N+vec3(hf.x*wd.x+hf.y*wp.x,0.,hf.x*wd.y+hf.y*wp.y)*.09*ra); float al=clamp(.10+lost*1.1+gp*.05,.09,.42); float nh=max(dot(N2,H),0.); float a2=al*al; float dn=nh*nh*(a2-1.)+1.; float D=a2/(PI*dn*dn); float fh=.02+.98*pow(1.-max(dot(H,V),0.),5.); float sp=D*fh*.25/max(NV,.12)*smoothstep(-.02,.06,L.y); c+=uKeyC*min(sp,34.)*(1.-uDark*.85)*(1.-slick*.4)*sun1;
        /* hab: tarajok és sodorvíz */
        float ft=texture2D(uRip,p*.31+N.xz*.02).a*.62+texture2D(uRip,p*.83+.4).a*.5; float wc=smoothstep(15.,27.,kn); /* tarajok: a hullám gerincén, a szélre merőlegesen elnyújtva; elöl tömör, hátul csipkésen foszló hab */ vec2 cq=vec2(q.x*.085-uTm*.018,q.y*.030); float cn=texture2D(uNoise,cq).b*.62+texture2D(uNoise,cq*2.7+.37).a*.38; float cap=smoothstep(.70-.20*wc,.92-.12*wc,sat(vH*1.25+.40)+(cn-.5)*1.15)*wc*(1.-smoothstep(90.,420.,dist)*.6);
        float fm=wk.r; float foam=smoothstep(1.02-fm*1.05,1.30-fm*.62,ft+.28)*step(.012,fm)+fm*fm*.34; float ftf=texture2D(uNoise,p*.42).a*.55+texture2D(uNoise,p*1.13).b*.45; foam=max(foam,smoothstep(.62,.98,cap+(ftf-.5)*.55)*.95+smoothstep(.12,.6,cap)*smoothstep(.50,.95,ft*.75+ftf*.55)*.38); foam=sat(foam);
        vec3 fc=(am*.85+uKeyC*(.18+.62*dl)*mix(.35,1.,sun1))*.92; c=mix(c,fc,foam*.92);
        float hz=1.-exp(-pow(dist*(.00042+uHaze*.0005),1.35)); c=mix(c,mix(uHor,uFog,.5),hz*.82);
        gl_FragColor=vec4(max(c,0.)*uLum,1.); }`}),this.mesh=new ae(h,this.m),this.mesh.receiveShadow=!!i.shadow,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.setWind(10,0)}setWind(t,e){this.kn=t;let i=tt((t-3)/20,0,1),n=et(.1,.62,Math.pow(i,1.15)),r=et(5,17,i),a=[1,.74,.55,.42,.31,.22,.16],o=[0,.32,-.38,.72,-.68,1.08,-1],l=0;for(let h of a)l+=h*h;let c=n/4*Math.SQRT2/Math.sqrt(l);a.forEach((h,u)=>{let d=r*Math.pow(.735,u),f=oe/d,m=e+Math.PI+o[u]*.62,x=Lt(m),p=Dt(m),g=h*c*1;this.u.uWA.value[u].set(x,p,f,g),this.u.uWB.value[u].set(Math.sqrt(9.81*f)*.92,tt(.72/(f*Math.max(g,.001)*7),0,.9),u*2.13+1.1,0)}),this.u.uKn.value=t,this.u.uWind.value.set(-Lt(e),-Dt(e))}h(t,e,i,n){let r=0,a=0,o=0,l=this.u.uWA.value,c=this.u.uWB.value;for(let h=0;h<Tn;h++){let u=l[h],d=u.z*(u.x*t+u.y*e)-c[h].x*i+c[h].z,f=Math.cos(d)*u.w*u.z;r+=u.w*Math.sin(d),a+=u.x*f,o+=u.y*f}return n&&(n.y=r,n.sx=a,n.sz=o),r}update(t,e,i,n){let r=this.u,a=1;if(r.uTm.value=t,r.uO.value.set(Math.round(e/a)*a,Math.round(i/a)*a),n){let o=n.st;r.uKey.value.set(o.key[0],o.key[1],o.key[2]);let l=o.sunI*(o.isMoon?.62:1);r.uKeyC.value.set(o.sun[0]*l,o.sun[1]*l,o.sun[2]*l)}}free(){this.mesh.geometry.dispose(),this.m.dispose()}};var kx="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Ox=[{dpr:1,lite:1,msaa:0,refl:0,bloom:0,shadow:0,wake:512,near:3},{dpr:1.5,lite:1,msaa:4,refl:.33,bloom:1,shadow:1024,wake:1024,near:5},{dpr:1.75,lite:0,msaa:4,refl:.5,bloom:1,shadow:2048,wake:1024,near:9},{dpr:2,lite:0,msaa:4,refl:.75,bloom:1,shadow:4096,wake:2048,near:16}],Or=class{constructor(t,e){this.cv=t,this.qi=e;let i=this.Q=Ox[e],n=this.gl=new Bo({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!0});if(n.autoClear=!1,n.outputColorSpace=Ji,n.toneMapping=Pi,n.info.autoReset=!1,n.shadowMap.enabled=!!i.shadow,n.shadowMap.type=is,this.sc=new Ln,this.cam=new ei(50,1,.25,5200),this.tex=Md(n),this.sky=new el(n,this.tex),this.shore=new il,this.water=new nl(this.tex,this.sky,i),this.sc.add(this.sky.dome,this.shore.g,this.water.mesh),this.sun=new Sr(16777215,1),this.hemi=new Mr(16777215,2245700,1),this.sc.add(this.sun,this.sun.target,this.hemi),i.shadow){let a=this.sun.shadow;this.sun.castShadow=!0,a.mapSize.set(i.shadow,i.shadow),a.bias=-6e-4,a.normalBias=.035;let o=a.camera;o.left=o.bottom=-22,o.right=o.top=22,o.near=1,o.far=140,a.radius=2.2}this.gN=96,this.gd=new Uint8Array(this.gN*this.gN*4).fill(128),this.gt=new Kn(this.gd,this.gN,this.gN,bi),this.gt.minFilter=this.gt.magFilter=be,this.gt.needsUpdate=!0,this.water.u.uGust.value=this.gt,this.gn=0,this.wk=new Ee(i.wake,i.wake,{type:$e,depthBuffer:!1,minFilter:ci,generateMipmaps:!0}),this.wsc=new Ln,this.wcam=new yn(-1,1,1,-1,-50,50),this.water.u.uWake.value=this.wk.texture,this.wsize=240,this.rcam=new ei,this.rt=null,this.w=this.h=0,this.t=0,this.exp=1,this.up=new U(0,1,0),this.hideRefl=[],this.sat=1.04;let r={vertexShader:kx,depthTest:!1,depthWrite:!1};this.mDown=new ce({...r,uniforms:{t:{value:null},px:{value:new Pt},th:{value:0}},fragmentShader:"varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float th;vec3 s(vec2 o){vec3 c=texture2D(t,vUv+o*px).rgb;return min(c,vec3(24.));}void main(){vec3 a=s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;if(th>0.){float l=max(a.r,max(a.g,a.b));a*=smoothstep(th,th*2.4,l);}gl_FragColor=vec4(a,1.);}"}),this.mUp=new ce({...r,uniforms:{t:{value:null},px:{value:new Pt},k:{value:1}},blending:ss,blendSrc:ui,blendDst:ui,transparent:!0,fragmentShader:"varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float w=(x==0?2.:1.)*(y==0?2.:1.)/16.;c+=texture2D(t,vUv+vec2(x,y)*px).rgb*w;}gl_FragColor=vec4(c*k,1.);}"}),this.mOut=new ce({...r,uniforms:{t:{value:null},b:{value:null},kb:{value:.07},ex:{value:1},satu:{value:1.04},vig:{value:.22},fl:{value:0},tint:{value:new U(1,1,1)}},fragmentShader:`varying vec2 vUv;uniform sampler2D t,b;uniform float kb,ex,satu,vig,fl;uniform vec3 tint;${Di}
      vec3 film(vec3 c){ c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c; c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
      void main(){vec3 c=texture2D(t,vUv).rgb;c=mix(c,texture2D(b,vUv).rgb,kb);c*=ex*tint;vec2 q=vUv-.5;c*=1.-dot(q,q)*vig*1.6;c=mix(film(c),film(c*.86)*vec3(1.),0.);c+=fl;float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,satu),0.);c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));c+=(hash12(gl_FragCoord.xy+.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`})}size(t,e,i){let n=this.Q,r=i||Math.min(n.dpr,window.devicePixelRatio||1);if(t===this.w&&e===this.h&&r===this.d)return;this.w=t,this.h=e,this.d=r;let a=Math.max(2,Math.round(t*r)),o=Math.max(2,Math.round(e*r));if(this.gl.setPixelRatio(1),this.gl.setSize(a,o,!1),this.W=a,this.H=o,this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.freeRT(),this.rt=new Ee(a,o,{type:$e,samples:n.msaa,minFilter:be,magFilter:be}),n.refl&&(this.rr=new Ee(Math.max(2,Math.round(a*n.refl)),Math.max(2,Math.round(o*n.refl)),{type:$e,minFilter:be})),this.water.u.uRefl.value=this.rr?this.rr.texture:null,this.water.u.uReflK.value=this.rr?1:0,this.bl=[],n.bloom){let l=a>>1,c=o>>1;for(let h=0;h<6&&l>6&&c>6;h++)this.bl.push(new Ee(l,c,{type:$e,depthBuffer:!1})),l>>=1,c>>=1}}freeRT(){this.rt&&this.rt.dispose(),this.rr&&this.rr.dispose(),(this.bl||[]).forEach(t=>t.dispose()),this.rr=null}gust(t,e,i,n){let r=this.gN,a=e[0]-60,o=e[1]-60,l=e[2]+60,c=e[3]+60,h=this._go||(this._go={});(!this._gb||this._gb[0]!==a||this._gb[1]!==o)&&(n=!0,this._gb=[a,o,l,c],this.water.u.uGustR.value.set((a+l)/2,(o+c)/2,1/(l-a),1/(c-o)),this.gj=0);let u=n?r:8,d=this.gd;for(let f=0;f<u;f++){let m=this.gj,x=o+(c-o)*(m+.5)/r;for(let p=0;p<r;p++){t.at(a+(l-a)*(p+.5)/r,x,h);let g=Math.min(p,m,r-1-p,r-1-m)/6,_=h.g*(g<0?0:g>1?1:g);d[(m*r+p)*4]=128+(_<-1?-1:_>1?1:_)*127}this.gj=(m+1)%r,this.gj===0&&(this.gt.needsUpdate=!0)}}light(t,e,i,n){let r=this.sky.set(t,e,i);this.shore.set(r);let a=r.key,o=r.sunI*(r.isMoon?1.15:1);this.sun.color.setRGB(r.sun[0],r.sun[1],r.sun[2],Ji),this.sun.intensity=o*1.15,this._k=a,this.hemi.color.setRGB(r.amb[0],r.amb[1],r.amb[2],Ji),this.hemi.groundColor.setRGB(.05+r.amb[0]*.15,.1+r.amb[1]*.22,.1+r.amb[2]*.2,Ji),this.hemi.intensity=.62,this.sky.eu.uWat.value.set(.03+r.amb[0]*.1,.08+r.amb[1]*.22,.09+r.amb[2]*.22),this.exp=et(1,2.5,r.night)*(r.dark?1.12:1)*et(1,1.25,tt((3.2-r.sunI)/3.2,0,1)*(1-r.night)),this._bk=(this._bk||0)-1,(n||this._bk<=0)&&(this._bk=75,this.sky.bake(!!n||!this.sky.envRT),this.sc.environment=this.sky.envRT.texture);let c=r.amb[0]*.3+r.amb[1]*.55+r.amb[2]*.15;return(n||!this._am)&&(this._am=c),this.sc.environmentIntensity=et(.85,1.1,r.night)*tt(c/this._am,.25,1.6),r}setShadow(t,e,i){let n=this._k||[0,1,0];if(this.sun.target.position.set(t,2,e),this.sun.position.set(t+n[0]*70,2+n[1]*70,e+n[2]*70),this.Q.shadow){let r=this.sun.shadow.camera,a=i||22;Math.abs(r.right-a)>.5&&(r.left=r.bottom=-a,r.right=r.top=a,r.updateProjectionMatrix())}}render(){let t=this.gl,e=this.cam,i=this.water.u;t.info.reset(),e.updateMatrixWorld();{let r=this.wsize,a=this.wx||0,o=this.wz||0;this.wcam.left=-r/2,this.wcam.right=r/2,this.wcam.top=r/2,this.wcam.bottom=-r/2,this.wcam.position.set(a,10,o),this.wcam.up.set(0,0,1),this.wcam.lookAt(a,0,o),this.wcam.updateProjectionMatrix();let l=t.getRenderTarget();t.setRenderTarget(this.wk),t.setClearColor(0,0),t.clear(),t.render(this.wsc,this.wcam),t.setRenderTarget(l),i.uWakeR.value.set(a,o,-1/r,1/r)}if(this.rr){let r=this.rcam,a=e.position;r.position.set(a.x,-a.y,a.z),r.projectionMatrix.copy(e.projectionMatrix),r.near=e.near,r.far=e.far;let o=new qt().makeScale(1,-1,1);r.matrixAutoUpdate=!1,r.matrixWorldAutoUpdate=!1,r.matrixWorld.copy(o).multiply(e.matrixWorld).multiply(new qt().makeScale(1,-1,1)),r.matrixWorldInverse.copy(r.matrixWorld).invert(),r.projectionMatrixInverse.copy(r.projectionMatrix).invert();let l=[this.water.mesh,this.sky.dome,...this.hideRefl].map(u=>[u,u.visible]);l.forEach(u=>{u[0].visible=!1});let c=t.shadowMap.autoUpdate,h=t.getRenderTarget();t.setRenderTarget(this.rr),t.setClearColor(0,0),t.clear(),this.onRefl&&this.onRefl(!0),t.render(this.sc,r),this.onRefl&&this.onRefl(!1),t.shadowMap.autoUpdate=!1,t.setRenderTarget(h),l.forEach(u=>{u[0].visible=u[1]}),i.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse),this._sh=c}t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(this.sc,e),this.rr&&(t.shadowMap.autoUpdate=this._sh),t.setRenderTarget(null);let n=this.rt.texture;if(this.bl.length){let r=this.bl,a=this.rt;r.forEach((o,l)=>{this.mDown.uniforms.t.value=a.texture,this.mDown.uniforms.px.value.set(1/a.width,1/a.height),this.mDown.uniforms.th.value=0,wn.run(t,this.mDown,o),a=o});for(let o=r.length-1;o>0;o--){this.mUp.uniforms.t.value=r[o].texture,this.mUp.uniforms.px.value.set(1/r[o].width,1/r[o].height),this.mUp.uniforms.k.value=1;let l=t.getRenderTarget();t.setRenderTarget(r[o-1]),wn.q.material=this.mUp,t.render(wn.sc,wn.cam),t.setRenderTarget(l)}n=r[0].texture,this.mOut.uniforms.kb.value=this.kb==null?.012:this.kb}else this.mOut.uniforms.kb.value=0;this.mOut.uniforms.t.value=this.rt.texture,this.mOut.uniforms.b.value=n,this.mOut.uniforms.ex.value=this.exp*(this.exK||1),this.mOut.uniforms.satu.value=this.sat,wn.run(t,this.mOut,null)}free(){this.freeRT(),this.wk.dispose(),this.gt.dispose(),this.tex.free(),this.sky.free(),this.shore.free(),this.water.free(),[this.mDown,this.mUp,this.mOut].forEach(t=>t.dispose()),this.gl.dispose();try{this.gl.forceContextLoss()}catch{}}};var ri=s=>new U(s[0],s[1],s[2]),fi=class s{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.i=[],this.s={c:[1,1,1],r:.5,me:0,z:0,part:0},this.mx=null}mat(t){return this.s=Object.assign({},this.s,t),this}static col(t){let e=i=>{let n=parseInt(t.slice(i,i+2),16)/255;return n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)};return[e(1),e(3),e(5)]}color(t,e,i){return this.mat({c:s.col(t),r:e??this.s.r,me:i||0,z:0})}zone(t,e,i){return this.mat({c:[1,1,1],z:t,r:e??.3,me:i||0})}part(t){return this.mat({part:t})}tf(t){return this.mx=t,this}_v(t,e,i,n,r){this.mx&&(t=t.clone().applyMatrix4(this.mx),e=e.clone().transformDirection(this.mx));let a=this.s;this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(a.c[0],a.c[1],a.c[2]),this.m.push(a.r,a.me,a.z,a.part),this.u.push(i||0,n||0,r||0)}grid(t,e,i,n){n=n||{};let r=this.p.length/3,a=[],o=[];for(let m=0;m<=i;m++)for(let x=0;x<=e;x++)a.push(ri(t(x/e,m/i))),o.push(new U);let l=e+1,c=[],h=new U,u=new U,d=new U;for(let m=0;m<i;m++)for(let x=0;x<e;x++){let p=m*l+x,g=n.flip?[[p,p+l,p+1],[p+1,p+l,p+l+1]]:[[p,p+1,p+l],[p+1,p+l+1,p+l]];for(let _ of g)if(h.subVectors(a[_[1]],a[_[0]]),u.subVectors(a[_[2]],a[_[0]]),d.crossVectors(h,u),!(d.lengthSq()<1e-14)){c.push(_);for(let S of _)o[S].add(d)}}if(n.wrapU)for(let m=0;m<=i;m++){let x=m*l,p=x+e;o[x].add(o[p]),o[p].copy(o[x])}if(n.wrapV)for(let m=0;m<=e;m++){let x=i*l+m;o[m].add(o[x]),o[x].copy(o[m])}n.sym&&n.sym(a,o,e,i),a.forEach((m,x)=>{let p=o[x];p.lengthSq()<1e-12&&p.set(0,1,0),p.normalize();let g=x%l,_=x/l|0,S=n.uv?n.uv(g/e,_/i):[g/e,_/i,0];this._v(m,p,S[0],S[1],S[2])});let f=this.mx&&this.mx.determinant()<0;return c.forEach(m=>f?this.i.push(r+m[0],r+m[2],r+m[1]):this.i.push(r+m[0],r+m[1],r+m[2])),this}tube(t,e,i,n){n=n||{},i=i||8;let r=t.map(u=>u.isVector3?u:ri(u)),a=r.length,o=[],l=Math.abs(r[1].clone().sub(r[0]).normalize().y)>.9?new U(1,0,0):new U(0,1,0);for(let u=0;u<a;u++){let d=r[Math.min(a-1,u+1)].clone().sub(r[Math.max(0,u-1)]).normalize(),f=new U().crossVectors(l,d).normalize(),m=new U().crossVectors(d,f).normalize();l=m,o.push([d,f,m])}let c=typeof e=="function"?e:()=>e,h=n.sy||1;if(this.grid((u,d)=>{let f=Math.round(d*(a-1)),m=u*Math.PI*2,x=c(f/(a-1)),p=o[f],g=Math.cos(m)*x,_=Math.sin(m)*x*h;return[r[f].x+p[1].x*g+p[2].x*_,r[f].y+p[1].y*g+p[2].y*_,r[f].z+p[1].z*g+p[2].z*_]},i,a-1,{wrapU:!0,uv:n.uv}),n.caps!==!1)for(let u of[0,a-1]){let d=this.p.length/3,f=o[u],m=f[0].clone().multiplyScalar(u?1:-1),x=c(u?1:0);this._v(r[u],m,0,0,0);for(let p=0;p<=i;p++){let g=p/i*Math.PI*2,_=Math.cos(g)*x,S=Math.sin(g)*x*h;this._v(new U(r[u].x+f[1].x*_+f[2].x*S,r[u].y+f[1].y*_+f[2].y*S,r[u].z+f[1].z*_+f[2].z*S),m)}for(let p=0;p<i;p++)u?this.i.push(d,d+1+p,d+2+p):this.i.push(d,d+2+p,d+1+p)}return this}cyl(t,e,i,n,r,a){return this.tube([t,e],o=>i+((n??i)-i)*o,r||10,a)}lathe(t,e,i,n){let r=t.length-1;return this.grid((a,o)=>{let l=t[Math.round(o*r)],c=a*Math.PI*2,h=Math.cos(c)*l[0],u=Math.sin(c)*l[0];return n==="z"?[e[0]+h,e[1]+u,e[2]-l[1]]:[e[0]+h,e[1]+l[1],e[2]+u]},i||14,r,{wrapU:!0,flip:!0})}box(t,e,i,n,r,a,o,l){o=o??.01;let c=n/2,h=r/2,u=a/2,d=new qt;l&&d.makeRotationFromEuler(new xi(l[0],l[1],l[2])),d.setPosition(t,e,i);let f=this.mx;this.mx=f?f.clone().multiply(d):d;let m=Math.min(o,c*.9,h*.9,u*.9),x=[[0,1,2,1],[0,1,2,-1],[1,2,0,1],[1,2,0,-1],[2,0,1,1],[2,0,1,-1]],p=[c,h,u],g=(_,S)=>[-S,-S+m,S-m,S][_];for(let[_,S,y,w]of x){let M=this.p.length/3;for(let v=0;v<4;v++)for(let b=0;b<4;b++){let R=[0,0,0];R[_]=g(b,p[_]),R[S]=g(v,p[S]),R[y]=w*p[y];let A=[0,0,0];A[y]=w,(b===0||b===3)&&(R[y]-=w*m*.5,A[_]=(b?1:-1)*.75),(v===0||v===3)&&(R[y]-=w*m*.5,A[S]=(v?1:-1)*.75),this._v(ri(R),ri(A).normalize())}for(let v=0;v<3;v++)for(let b=0;b<3;b++){let R=M+v*4+b;w>0?this.i.push(R,R+1,R+4,R+1,R+5,R+4):this.i.push(R,R+4,R+1,R+1,R+4,R+5)}}return this.mx=f,this}fan(t,e,i){let n=this.p.length/3,r=ri(e).normalize();t.forEach((a,o)=>this._v(ri(a),r,0,0,0));for(let a=1;a<t.length-1;a++){let o=ri(t[a]).sub(ri(t[0])),l=ri(t[a+1]).sub(ri(t[0]));o.cross(l).dot(r)>0?this.i.push(n,n+a,n+a+1):this.i.push(n,n+a+1,n+a)}return this}quad(t,e,i,n,r,a){let o=a?ri(a):new U().crossVectors(ri(e).sub(ri(t)),ri(n).sub(ri(t))).normalize(),l=this.p.length/3;return[t,e,i,n].forEach((c,h)=>this._v(ri(c),o,r?r[h][0]:0,r?r[h][1]:0,r&&r[h][2]||0)),this.i.push(l,l+1,l+2,l,l+2,l+3),this}build(){let t=new Ae;return t.setAttribute("position",new ie(this.p,3)),t.setAttribute("normal",new ie(this.n,3)),t.setAttribute("aC",new ie(this.c,3)),t.setAttribute("aM",new ie(this.m,4)),t.setAttribute("aU",new ie(this.u,3)),t.setIndex(this.i),t}get tris(){return this.i.length/3}};var at={stern:3.95,bow:-4.15,mastZ:-.92,mastY:1.02,mastTop:11.1,boomY:1.74,boomL:3.55,gooZ:-.84,E:3.42,P0:1.84,P1:10.92,jibTack:[0,1.05,-3.98],jibHead:[0,9.35,-1.02],J:2.96,chain:[1.13,.84,-.5],spY:6.15,rudZ:3.78,travZ:1.72,travY:.5,spHead:[0,10.3,-1.08],poleY:1.95,poleZ:-1.02,poleL:3.05},Td=[[0,1.05],[.08,1.13],[.2,1.24],[.35,1.3],[.48,1.27],[.6,1.15],[.72,.92],[.82,.66],[.9,.41],[.96,.19],[1,.03]],Bx=[[0,.75],[.3,.755],[.6,.82],[1,.985]],Hx=[[0,-.03],[.15,-.15],[.4,-.27],[.65,-.25],[.85,-.13],[1,.02]],Ed=s=>et(at.stern,at.bow,s),He=s=>tt((at.stern-s)/(at.stern-at.bow),0,1),cn=s=>{let t=0;for(let e of[-.03,0,.03])t+=on(Td,tt(s+e,0,1));return s>.97||s<.03?on(Td,s):t/3},Ie=s=>on(Bx,s)+0;function sl(s,t,e){let i=cn(s),n=Ie(s),r=on(Hx,s),a=pe(.55,1,s),o=t*Math.PI/2,l=i*et(Math.pow(Math.sin(o),.74),Math.pow(Math.sin(o),1.12),a)*(1-.035*(1-t)*(1-a)),c=r+(n-r)*et(1-Math.pow(Math.cos(o),.92),1-Math.pow(Math.cos(o),1.02),a),h=Math.pow(s,9)*.3*(1-tt((c-r)/(n-r),0,1));return[e*l,c,Ed(s)+h]}var Ze=.76,ln=.3,Re=.56,hs=s=>s>Re?Ze:s>-2.12?et(.8,.4,Math.pow((Re-s)/(Re+2.12),1.35)):0,Ks=s=>s>Re?0:.37*Math.pow(tt((s+2.16)/(Re+2.16),0,1),.62),Ni=(s,t)=>{let e=Math.max(.05,cn(t));return Ie(t)+.045*(1-s*s/(e*e))},hn=(s,t)=>Ni(s,He(t));function th(s){let t=new fi,e=s?.5:1,i=r=>Math.max(3,Math.round(r*e));for(let r of[1,-1])t.zone(1,.16,0),t.grid((a,o)=>sl(Math.pow(a,.9),o,r),i(46),i(16),{flip:r<0});{t.zone(1,.22);let r=0,a=[];for(let o=0;o<=14;o++)a.push(sl(r,o/14,1));for(let o of[1,-1]){let l=c=>c<ln?0:Ze-.05+.07*Math.pow(tt((c-ln)/(Ie(0)-ln),0,1),2);t.grid((c,h)=>{let u=Math.min(13,Math.floor(h*14)),d=h*14-u,f=a[u],m=a[u+1],x=et(f[0],m[0],d),p=et(f[1],m[1],d),g=Math.min(x,l(p));return[o*et(g,x,c),p,at.stern+.001+(p>ln?.1*(p-ln)*(1-c)*0:0)]},4,14,{flip:o<0})}}{for(let r of[1,-1])t.zone(5,.82),t.grid((a,o)=>{let l=et(at.stern,at.bow+.02,o),c=He(l),h=cn(c)-.035,u=Math.min(hs(l),h),d=et(u,h,a);return[r*d,Ni(d,c)-.004,l]},5,i(54),{flip:r<0});for(let r of[1,-1]){t.zone(1,.3);let a=[];for(let o=0;o<=i(34);o++){let l=o/i(34),c=Ed(l),h=cn(l);a.push([r*(h-.02),Ie(l)+.012,c])}if(t.tube(a,.026,s?5:8),!s){t.color("#b9bdc2",.35,.9);let o=a.slice(6,33).map(l=>[l[0]-r*.028,l[1]+.034,l[2]]);t.tube(o,.011,6)}}}{t.zone(5,.85),t.grid((a,o)=>[et(-Ze+.04,Ze-.04,a),ln+.012*Math.cos((a-.5)*3),et(at.stern-.01,Re,o)],4,8,{flip:!1}),t.zone(1,.34);for(let a of[1,-1])t.grid((o,l)=>{let c=et(at.stern,Re,o),h=Ni(Ze,He(c)),u=et(ln-.01,h+.008,l),d=Ze-.05+.05*Math.pow(l,2.2);return[a*d,u,c]},10,5,{flip:a>0}),s||t.tube([[a*Ze,Ni(Ze,0)+.006,at.stern],[a*Ze,Ni(Ze,He(2))+.012,2.1],[a*Ze,Ni(Ze,He(Re))+.012,Re+.02]],.02,7);if(!s){t.color("#e9ebee",.5),t.box(0,ln+.035,2.55,.06,.05,1.5,.015),t.color("#8e9399",.8);for(let a=0;a<4;a++)t.box(0,ln+.016,.95+a*.78,1.38,.004,.012,.001)}t.zone(1,.3);let r=a=>{let o=hs(Re),l=tt(Math.abs(a)/o,0,1);return Ni(a,He(Re))+Ks(Re)*Math.pow(1-Math.pow(l,3.2),.42)};t.grid((a,o)=>{let l=et(-Ze,Ze,a);return[l,et(ln-.02,Math.max(Ni(Ze,He(Re)),r(tt(l,-hs(Re),hs(Re)))),o),Re]},18,5,{flip:!1}),t.color("#0d1117",.12),t.box(0,.8,Re+.012,.56,.46,.02,.05),t.color("#d9dde1",.4);for(let a of[1,-1])t.box(a*.295,.8,Re+.02,.03,.5,.03,.01);if(t.box(0,.555,Re+.02,.62,.03,.035,.01),!s)for(let a of[1,-1])t.color("#14181d",.3),t.box(a*.485,.9,Re+.02,.16,.13,.035,.015),t.zone(7,.3),t.box(a*.485,.902,Re+.039,.13,.095,.004,.002)}{t.zone(1,.26),t.grid((l,c)=>{let h=et(Re,-2.13,c),u=hs(h),d=He(h),f=et(-1,1,l),m=Math.sign(f)*Math.pow(Math.abs(f),.8),x=u*m;return[x,Ni(x,d)+Ks(h)*Math.pow(Math.max(0,1-Math.pow(Math.abs(m),3.2)),.42),h]},i(26),i(24),{flip:!1});let r=(l,c)=>{let h=hs(l)*c;return[h,Ni(h,He(l))+Ks(l)*Math.pow(Math.max(0,1-Math.pow(c,3.2)),.42)]};for(let l of[1,-1])t.color("#0b1016",.06,.1),t.grid((c,h)=>{let u=et(.34,-1.5,c),d=Math.pow(Math.sin(Math.PI*tt(c*.94+.06,0,1)),.45),f=et(.9965,et(.992,.945,d),h),m=r(u,f);return[l*(m[0]+.006),m[1]+.003,u]},i(18),4,{flip:l<0});let a=l=>Ni(0,He(l))+Ks(l);t.color("#10151b",.08,.1);let o=-1.52;if(t.box(0,a(o)+.022,o,.46,.035,.46,.015,[-.155,0,0]),!s){t.color("#c9cdd2",.35,.7);for(let l of[1,-1])t.box(l*.24,a(o)+.02,o,.018,.03,.5,.006,[-.155,0,0]),t.box(l*.33,a(0)+.012,.05,.022,.025,.95,.008,[-.05,0,0])}t.color("#151b22",.1,.1),t.box(0,a(.22)+.02,.24,.6,.03,.58,.015,[-.055,0,0])}if(t.part(2),t.zone(1,.3),t.grid((r,a)=>{let o=r*Math.PI*2,l=et(.62,-1.15,a),c=et(.3,.2,a),h=.036*(1-.4*a),u=Math.cos(o);return[Math.sin(o)*h*(1+u*.35),l,at.stern+.12+c*.5-u*c*.5]},12,5,{wrapU:!0,flip:!0}),t.color("#c4c8cc",.3,.9),t.box(0,.5,at.stern+.06,.09,.26,.13,.02),t.color("#16191d",.35,.2),t.tube([[0,.66,at.stern+.14],[0,.7,at.stern-.15],[0,.74,at.stern-.7],[0,.78,at.stern-1.22]],r=>.024-.006*r,9),s||(t.color("#2a2f35",.7),t.cyl([0,.775,at.stern-1],[0,.785,at.stern-1.24],.021,.021,9)),t.part(0),!s){t.color("#14171b",.4,.3),t.box(0,at.travY-.02,at.travZ,Ze*2-.1,.05,.06,.012),t.color("#4b5057",.3,.8),t.box(0,at.travY+.012,at.travZ,Ze*2-.16,.018,.028,.004),t.color("#111418",.35,.3),t.box(0,at.travY+.045,at.travZ,.11,.05,.08,.012),t.cyl([-.02,at.travY+.11,at.travZ],[.02,at.travY+.11,at.travZ],.042,.042,12);for(let r of[1,-1])t.box(r*.66,at.travY+.02,at.travZ,.05,.06,.1,.01)}{let r=(a,o,l,c)=>{t.color("#15181c",.38,.35),t.lathe([[0,0],[.078,0],[.08,.012],[.066,.03],[.056,.075],[.06,.112],[.072,.125]].map(h=>[h[0]*c,h[1]*c]),[a,o,l],s?8:16),t.color("#d7dadd",.16,1),t.lathe([[.072,.125],[.07,.136],[.045,.142],[0,.142]].map(h=>[h[0]*c,h[1]*c]),[a,o,l],s?8:16)};for(let a of[1,-1])r(a*.93,hn(.93,1.3)-.004,1.3,1.05),s||(r(a*.92,hn(.92,2.35)-.004,2.35,.85),r(a*.48,hn(.48,.1)+Ks(.1)*.86,.1,.72))}if(!s){let r=(o,l)=>{let c=Math.max(.05,hs(l)),h=Math.min(.999,Math.abs(o)/c);return Ni(o,He(l))+Ks(l)*Math.pow(1-Math.pow(h,3.2),.42)},a=["#c62828","#1c4fa0","#1d7a4a","#d8dadd"];for(let o of[1,-1]){for(let l=0;l<4;l++){let c=o*(.1+l*.022),h=o*(.3+l*.045),u=[[c,r(c,-.8)+.02,-.8],[o*(.2+l*.035),r(o*(.2+l*.035),-.62)+.016,-.62],[h,r(h,-.35)+.014,-.35],[h,r(h,.28)+.014,.28],[h,r(h,.46)+.016,.46]];t.color(a[(l+(o>0?0:2))%4],.85),t.tube(u,.0075,5,{caps:!1})}t.color("#0f1215",.45),t.box(o*.368,r(.368,.3)+.028,.3,.2,.045,.12,.012),t.color("#24292f",.4);for(let l=0;l<4;l++)t.box(o*(.3+l*.045),r(.36,.3)+.058,.33,.03,.02,.09,.005);t.color("#0f1215",.45),t.box(o*.29,r(.29,-.36)+.022,-.36,.16,.035,.06,.01)}for(let o of[1,-1])t.color("#3b4047",.35,.7),t.box(o*.86,hn(.86,-.05)+.012,-.05,.035,.018,.8,.004),t.color("#111418",.4),t.box(o*.86,hn(.86,-.05)+.045,-.1,.05,.06,.09,.01),t.color("#d8dadd",.85),t.tube([[o*.86,hn(.86,0)+.06,-.05],[o*.9,hn(.9,.6)+.04,.6],[o*.93,hn(.93,1.25)+.06,1.25]],.0075,5,{caps:!1})}{t.color("#d3d7da",.2,1);let r=[2.75,1.25,-.35,-1.85],a=[],o=[];for(let c of[1,-1]){let h=[],u=[];for(let g of r){let _=He(g),S=c*(cn(_)-.05),y=Ie(_);s||t.cyl([S,y,g],[S+c*.02,y+.58,g],.011,.009,6),h.push([S+c*.02,y+.575,g]),u.push([S+c*.012,y+.31,g])}let d=-3.05,f=He(d),m=c*(cn(f)-.04),x=Ie(f);h.push([m,x+.56,d]),u.push([m,x+.3,d]);let p=c*(cn(0)-.06);if(h.unshift([p,Ie(0)+.56,at.stern-.08]),u.unshift([p,Ie(0)+.3,at.stern-.08]),t.tube(h,s?.012:.0055,s?3:5,{caps:!1}),s||t.tube(u,.0055,5,{caps:!1}),!s){t.cyl([p,Ie(0),at.stern-.08],[p,Ie(0)+.57,at.stern-.08],.012,.012,7);let g=c*(cn(He(3.1))-.06);t.cyl([g,Ie(He(3.1)),3.1],[g,Ie(He(3.1))+.57,3.1],.012,.012,7),t.tube([[g,Ie(0)+.57,3.1],[p,Ie(0)+.57,at.stern-.16],[p,Ie(0)+.56,at.stern-.06],[c*.62,Ie(0)+.56,at.stern-.02]],.0125,7),t.cyl([c*.62,Ie(0)+.02,at.stern-.04],[c*.62,Ie(0)+.565,at.stern-.02],.0115,.0115,7)}}let l=[];for(let c=0;c<=16;c++){let h=et(-1,1,c/16),u=et(-4.28,-3.05,Math.pow(Math.abs(h),1.7)),d=He(Math.max(u,-4.1)),f=Math.sign(h)*Math.max((cn(d)-.02)*Math.pow(Math.abs(h),.35),Math.abs(h)*.2);l.push([f,Ie(d)+.57+.03*(1-h*h),u])}if(t.tube(l,s?.02:.014,s?4:8),!s)for(let c of[1,-1])for(let h of[-3.05,-3.8]){let u=He(h),d=c*(cn(u)-.035);t.cyl([d,Ie(u),h],[d*1.02,Ie(u)+.575,h-.1*(h<-3.5?1:0)],.013,.013,7)}}{let r=at.mastZ;t.color("#17191c",.28,.25),t.tube([[0,at.mastY,r],[0,4,r-.02],[0,7.5,r-.05],[0,at.mastTop,r-.02]].flatMap((c,h,u)=>h?[c]:[c]),c=>et(.068,.04,Math.pow(c,1.5)),s?6:12,{sy:1.4}),s||(t.color("#aeb3b8",.35,.8),t.box(0,at.mastY+.03,r,.24,.05,.3,.02),t.color("#3a3f45",.4,.5),t.box(0,6.2,r+.075,.02,8.7,.02,.003)),t.color("#17191c",.3,.25);for(let c of[1,-1])t.tube([[c*.04,at.spY,r],[c*.5,at.spY+.06,r+.17],[c*.95,at.spY+.1,r+.34]],h=>et(.026,.014,h),s?4:8,{sy:.5});t.color("#c9ced3",.3,.9);let a=s?.014:.0065,o=at.chain,l=s?3:5;for(let c of[1,-1])t.tube([[c*o[0],o[1],o[2]],[c*.95,at.spY+.1,r+.34],[c*.05,10.2,r]],a,l,{caps:!1}),s||(t.tube([[c*(o[0]-.06),o[1],o[2]+.06],[c*.05,at.spY-.05,r]],a*.9,l,{caps:!1}),t.color("#8d9298",.3,.9),t.cyl([c*o[0],o[1]-.06,o[2]],[c*(o[0]-.01),o[1]+.22,o[2]],.012,.012,6),t.color("#c9ced3",.3,.9));if(t.tube([[0,1,-4.05],[0,9.42,at.mastZ-.06]],a*1.1,l,{caps:!1}),t.tube([[0,at.mastTop-.06,r+.05],[0,.8,at.stern-.02]],a*.9,l,{caps:!1}),!s){t.color("#15181b",.4),t.box(0,at.mastTop+0,r+.02,.06,.05,.3,.01),t.cyl([0,at.mastTop,r-.1],[0,at.mastTop+.26,r-.1],.005,.005,5),t.part(5),t.color("#e02020",.5);let c=at.mastTop+.26,h=r-.1;t.cyl([0,c,h+.16],[0,c,h-.2],.005,.005,5),t.quad([-.001,c-.035,h+.1],[-.001,c+.035,h+.1],[-.001,c+.055,h+.24],[-.001,c-.055,h+.24]),t.quad([.001,c-.035,h+.1],[.001,c-.055,h+.24],[.001,c+.055,h+.24],[.001,c+.035,h+.1]),t.part(0)}}{t.part(1),t.color("#17191c",.3,.2);let r=at.boomY,a=at.gooZ+.06;t.tube([[0,r,a],[0,r+.015,a+at.boomL*.5],[0,r+.03,a+at.boomL]],.056,s?6:12,{sy:1.35}),t.color("#e6e8ea",.4),t.box(0,r+.03,a+at.boomL+.012,.1,.15,.03,.015),s||(t.color("#3a3f45",.4,.5),t.box(0,r+.095,a+at.boomL*.5,.02,.02,at.boomL*.96,.004),t.color("#101317",.4,.3),t.box(0,r-.1,a+2.56,.04,.07,.06,.01),t.cyl([-.018,r-.14,a+2.56],[.018,r-.14,a+2.56],.036,.036,12),t.color("#a9aeb3",.35,.8),t.box(0,r-.06,a+1,.05,.05,.12,.01)),t.color("#8f959b",.35,.7),t.tube([[0,at.mastY+.16,at.mastZ+.1],[0,r-.07,a+1]],s?.018:.02,s?4:8),t.part(0)}if(!s){t.part(7);let r=1.62,a=.62,o=.36;[["#cd2a3e",2],["#ffffff",1],["#436f4d",0]].forEach(([l,c])=>{t.color(l,.8),t.grid((h,u)=>[0,r+o*(c+u)/3,3.72+a*h],8,1,{uv:(h,u)=>[h,u,0]}),t.grid((h,u)=>[0,r+o*(c+u)/3,3.72+a*h],8,1,{uv:(h,u)=>[h,u,0],flip:!0})}),t.part(0)}for(let r of[1,-1]){t.zone(6,.22);let a=1.35,o=-.95;t.grid((l,c)=>{let h=r>0?et(a,o,l):et(o,a,l),u=He(h),d=et(.3,.67,c),f=.8;for(let x=0;x<14;x++){let p=sl(u,f,1);f=tt(f+(d-p[1])*.9,.3,1)}let m=sl(u,f,1);return[r*(m[0]+.006),m[1],h]},14,4,{uv:(l,c)=>[l,c,1],flip:!1})}let n=t.build();return n.userData.tris=t.tris,n}var rl=U,al=class{constructor(t,e,i){this.b=e,this.n=i;let n=this.N=i*9,r=new Qn(1,1,1,6,1,!0);r.translate(0,.5,0),this.mat=new _i({roughness:.85,metalness:0}),this.m=new Ii(r,this.mat,n),this.m.frustumCulled=!1,this.m.castShadow=!1,this.m.receiveShadow=!!t.Q.shadow,this.m.count=0,this.m.renderOrder=-19;let a=new Gt(1,1,1);for(let o=0;o<n;o++)this.m.setColorAt(o,a);this.c={sz:new Gt(...fi.col("#e9e4d6")),j:new Gt(...fi.col("#2f6fd0")),l:new Gt(...fi.col("#c9483a"))},this.M=new qt,this.a=new rl,this.d=new rl,this.q=new qe,this.up=new rl(0,1,0),this.s=new rl}seg(t,e,i,n,r){if(this.k>=this.N)return;let a=this.a.set(e[0],e[1],e[2]).applyMatrix4(t.vis.m),o=this.d.set(i[0],i[1],i[2]).applyMatrix4(t.vis.m).sub(a),l=o.length();l<.01||(o.divideScalar(l),this.q.setFromUnitVectors(this.up,o),this.M.compose(a,this.q,this.s.set(n,l,n)),this.m.setMatrixAt(this.k,this.M),this.m.setColorAt(this.k,r),this.k++)}update(t){this.k=0;let e=0;for(let i of t){let n=this.b[i],r=n.vis;if(e>=this.n||n.cd>42)break;if((r.fade||0)>.05)continue;e++;let a=this.c;{let p=Math.sin(n.boom),g=Math.cos(n.boom),_=-p*2.62,S=at.gooZ+g*2.62,y=at.boomY-.14;for(let w of[-1,1])this.seg(n,[w*.022,at.travY+.11,at.travZ],[_+g*w*.02,y,S+p*w*.02],.0062,a.sz)}let o=r.jh,l=(at.J+.05)*(.3+.7*o),c=r.ja,h=at.jibTack,u=h[0]-Math.sin(c)*l,d=h[2]+Math.cos(c)*l,f=h[1]+.16,m=[u,f,d];if(o>.25){let x=-Math.sign(r.cs||1),p=hn(.86,-.05)+.09;this.seg(n,m,[x*.86,p,-.1],.0068,a.j),this.seg(n,m,[-x*.1,1.32,at.mastZ-.24],.0064,a.l),this.seg(n,[-x*.1,1.32,at.mastZ-.24],[-x*.52,1.14,-.62],.0064,a.l),this.seg(n,[-x*.52,1.14,-.62],[-x*.86,p,-.1],.0064,a.l)}}this.m.count=this.k,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}free(){this.m.geometry.dispose(),this.mat.dispose(),this.m.dispose()}};var un=s=>{let t=String(s);return/[.e]/.test(t)?t:t+"."},Vx="vec3 rY(vec3 p,vec3 o,float a){p-=o;float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+o;} vec3 rN(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}",Ad=`attribute vec3 aC; attribute vec4 aM; attribute vec3 aU; attribute vec4 iA; attribute vec4 iD; attribute vec3 iC1,iC2,iC3; varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform float uT; ${Vx}
vec3 hP(vec3 p,out float a){ a=0.; float k=aM.w; if(k>.5&&k<1.5){a=-iA.x; return rY(p,vec3(0.,0.,${un(at.gooZ)}),a);} if(k>1.5&&k<2.5){a=iA.y; return rY(p,vec3(0.,0.,${un(at.stern+.1)}),a);} if(k>4.5&&k<5.5){a=-iA.z; return rY(p,vec3(0.,0.,${un(at.mastZ-.1)}),a);} if(k>6.5&&k<7.5){a=-iA.z; float u=aU.x; p.x+=(sin(u*7.-uT*9.+iA.w)*.07+sin(u*12.-uT*15.)*.03)*u; p.y-=u*u*.10; return rY(p,vec3(0.,0.,3.72),a);} return p; }`,ol=(s,t,e,i,n,r,a)=>{if(Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+e),i&&(s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",i)),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",n),r&&(s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+r)),a)for(let[o,l]of a)s.fragmentShader.includes(o)||console.warn("hiányzó árnyaló-részlet",o),s.fragmentShader=s.fragmentShader.replace(o,l)},Rd=`attribute vec4 iS,iJ,iD; attribute vec3 iC1,iC2; varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; uniform float uT; varying float vFl;
vec3 dA(float a){return vec3(-sin(a),0.,cos(a));} vec3 nA(float a){return vec3(-cos(a),0.,-sin(a));}
float flut(float u,float v,float s,float w){ float t=uT*(5.5+w*.42); return sin(u*6.2-t+v*4.+s)*.62+sin(u*11.5-t*1.63+v*8.3+s*1.7)*.30+sin(u*19.-t*2.3-v*13.+s*2.9)*.13; }`,Gx=`vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,fl=iS.z,w=iS.w; float y=mix(${un(at.P0)},${un(at.P1)},v); float c=${un(at.E)}*((1.-pow(v,1.05))*.905+.095)+.44*sin(3.1416*pow(v,.9))*(1.-.1*v); float dn=smoothstep(.9,1.35,abs(iS.x));
  float a=iS.x+cs*(.10+.20*dn+.05*clamp(w*.08,0.,1.))*pow(v,1.35)*2.1; vec3 o=vec3(0.,y,${un(at.gooZ-0)}-.05*sin(3.1416*v)); float ft=mix(.22,1.,smoothstep(0.,.09,v)); float d=(.088+.052*sin(3.1416*v)+.02*dn)*clamp(w*.16,.25,1.)*(1.-.55*fl)*c*ft; float f=4.*u*(1.-u)*(1.+.46*(1.-2.*u));
  float bt=.012*w*.12*sin(uT*7.+v*11.)*pow(u,3.); float A=fl*pow(u,1.25)*(.34-.10*v)*ft+.006*u; vec3 p=o+dA(a)*(u*c*(1.-.05*fl))+nA(a)*(cs*d*f+A*flut(u,v,iJ.w,w)+bt*cs); p.y+=u*.05*(1.-v); return p; }`,Wx=`vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,h=iJ.y,fl=iJ.z,w=iS.w; vec3 T=vec3(${at.jibTack.map(un)}),H=vec3(${at.jibHead.map(un)}); float vv=v*h; vec3 o=mix(T,H,vv); float c=${un(at.J)}*(1.-v)*(1.-.035*sin(3.1416*v))+.05; c*=mix(.30,1.,h); float a=iJ.x+cs*.30*pow(v,1.25)*(1.+fl*.4); vec3 n=nA(a); float d=(.105+.03*sin(3.1416*v))*clamp(w*.16,.25,1.)*(1.-.6*fl)*c; float f=4.*u*(1.-u)*(1.+.42*(1.-2.*u));
  float dr=1.-h; float A=(fl*.42+dr*.35)*pow(u,1.1)*(1.-.35*v)+.006*u; o+=n*cs*.09*sin(3.1416*v)*(1.-dr); vec3 p=o+dA(a)*(u*c)+n*(cs*d*f+A*flut(u,v,iJ.w+3.,w)); p.y+=u*.16*(1.-v)+dr*(sin(v*23.+u*3.)*.07-.25*v*u); return p; }`,qx="vec3 transformed=pP;",Cd="vec2 q0=uv; vec3 pP=sP(q0); float e=.012; vec3 du=sP(q0+vec2(e,0.))-sP(q0-vec2(e,0.)),dv=sP(q0+vec2(0.,e))-sP(q0-vec2(0.,e)); vec3 objectNormal=normalize(cross(du,dv)); vQ=q0; vC1=iC1; vC2=iC2; vDD=iD; vFl=iS.z;",Pd=`
#ifdef SIMA
#define FADEOUT(k) diffuseColor.a=1.-k;
#else
#define FADEOUT(k) if(k>by4(gl_FragCoord.xy)) discard;
#endif
float by4(vec2 p){vec2 q=mod(floor(p),4.);float a=mod(q.x+q.y*2.,4.);return (mod(q.x*2.+q.y*3.+floor(a*.5),4.)*4.+mod(q.x+q.y*2.,4.)+.5)/16.;}`,$x=Pd+`varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; varying float vFl; uniform sampler2D uAtl; uniform float uTr,uNightK,uT; 
float ln(float x,float c,float w){float f=fwidth(x)+1e-5;return 1.-smoothstep(w,w+f*1.2,abs(x-c));}
vec4 dc(vec2 q,vec4 r,vec2 o,vec2 s){ vec2 t=(q-r.xy)/(r.zw-r.xy); if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return vec4(0.); if(!gl_FrontFacing) t.x=1.-t.x; return texture2D(uAtl,vDD.xy+(o+vec2(t.x,1.-t.y)*s)*vDD.z); }`,Xx=`FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y-q.x*.035,y,.0011)*.17; } for(int k=0;k<4;k++){ float y=.17+float(k)*.205; float len=.42+.10*float(k); float yy=q.y+q.x*.03; float in1=smoothstep(1.-len-.01,1.-len,q.x); shd-=ln(yy,y,.0042)*in1*.10; shd-=(ln(yy,y+.0055,.0008)+ln(yy,y-.0055,.0008))*in1*.20; } for(int k=0;k<3;k++){ float y=.34+float(k)*.22; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0011)*step(.04,q.x)*step(q.x,.93)*.55); }
 vec2 cr=q*vec2(1.,2.6); float pc=min(min(length(cr),length(cr-vec2(1.,0.))),length((q-vec2(.4,1.))*vec2(.6,3.2))); float rg=1.-smoothstep(.17,.172,pc); shd-=rg*.05+ln(pc,.172,.0016)*.16+ln(pc,.115,.0012)*rg*.12; shd-=(ln(q.x,.012,.004)+ln(q.x,.986,.003))*.14; cc=mix(cc,vC2,smoothstep(.862,.8635,q.y));
 vec4 nd=dc(q,vec4(.14,.545,.80,.645),vec2(0.,.28),vec2(.5,.22)); cc=mix(cc,nd.rgb,nd.a*.96); vec4 bd=dc(q,vec4(.20,.240,.70,.392),vec2(0.,.5),vec2(.5,.5)); cc=mix(cc,bd.rgb,bd.a*.97); vec4 hd=dc(q,vec4(.10,.100,.84,.152),vec2(0.,.0),vec2(1.,.20)); cc=mix(cc,mix(hd.rgb,vC2,1.),hd.a*.95); diffuseColor.rgb=cc*shd;`,Yx="FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y+q.x*.05,y,.0013)*.15; } for(int k=0;k<2;k++){ float y=.33+float(k)*.27; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0012)*step(.06,q.x)*step(q.x,.9)*.5); } vec2 cr=q*vec2(1.,2.6); float pc=min(length(cr),length(cr-vec2(1.,0.))); float rg=1.-smoothstep(.2,.202,pc); shd-=rg*.05+ln(pc,.202,.0016)*.15; shd-=(ln(q.x,.012,.005)+ln(q.x,.985,.004))*.12; /* áramlásjelző szálak: simán hátrafelé, élesedéskor felkapja őket a szél */ for(int k=0;k<3;k++){ float fk=float(k),x=(q.x-.15)/.14; if(x>0.&&x<1.){ float up=vFl*(1.5+.7*sin(uT*8.5+fk*2.1))+.10*sin(uT*7.+fk*1.9+x*4.)*x; float yy=.27+fk*.19+x*.034*up-x*.004; cc=mix(cc,gl_FrontFacing?vec3(.72,.03,.03):vec3(.02,.42,.10),ln(q.y,yy,.0013)); } } diffuseColor.rgb=cc*shd;",jx=`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 Ld=directionalLights[0].direction; float tl=max(dot(-normal,Ld),0.); float sT=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 { DirectionalLightShadow ds=directionalLightShadows[0]; sT=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,vDirectionalShadowCoord[0]):1.; }
#endif
 vec3 tc=diffuseColor.rgb; tc=tc*mix(vec3(1.),tc,.45); reflectedLight.directDiffuse+=tc*directionalLights[0].color*(.75*tl+.10)*uTr*sT*.3183; }
#endif
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.86,.66)*uNightK*mix(.085,.018,vQ.y);`;function Id(s,t,e){let i=s==="main"?Gx:Wx,n=s==="main"?Xx:Yx,r=new _i({roughness:.72,metalness:0,side:Ce,envMapIntensity:.8});e&&(r.alphaToCoverage=!0,r.defines={...r.defines,SIMA:1}),r.onBeforeCompile=o=>ol(o,t,Rd+i,s==="main"?Cd:Cd.replace("vFl=iS.z","vFl=iJ.z"),qx,$x,[["#include <color_fragment>",`#include <color_fragment>
`+n],["#include <lights_fragment_end>",jx]]),r.customProgramCacheKey=()=>"sail-"+s;let a=new ts({side:Ce});return a.onBeforeCompile=o=>ol(o,t,Rd+i,null,"vQ=uv;vC1=iC1;vC2=iC2;vDD=iD;vFl=iS.z; vec3 transformed=sP(uv);"),a.customProgramCacheKey=()=>"sail-d-"+s,[r,a]}function Zx(s,t){let e=new _i({roughness:.4,metalness:0,envMapIntensity:1});t&&(e.alphaToCoverage=!0,e.defines={...e.defines,SIMA:1}),e.onBeforeCompile=n=>ol(n,s,Ad,"float hA; vec3 hp=hP(position,hA); vec3 objectNormal=rN(normal,hA); vL=position; vM=aM; vU=aU; vC=aM.z>.5&&aM.z<1.5||aM.z>5.5&&aM.z<6.5?iC1:aC; vC2=iC2; vC3=iC3; vD=iD;","vec3 transformed=hp;",`varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform sampler2D uAtl; uniform float uNightK; ${Pd} float bnd(float x,float a,float b){float f=fwidth(x)+1e-5;return smoothstep(a-f,a+f,x)*(1.-smoothstep(b-f,b+f,x));}`,[["#include <color_fragment>",`#include <color_fragment>
      FADEOUT(vD.w) vec3 cc=vC; float z=floor(vM.z+.5); float em=0.; if(z==1.&&vL.y<.34){ cc=mix(cc,vC2,bnd(vL.y,.105,.172)); cc=mix(cc,vC3,bnd(vL.y,.192,.216)); cc=mix(vec3(.03,.045,.08),cc,smoothstep(.018,.030,vL.y)); }
      if(z==5.){ float dd=length(vViewPosition); float gr=sin(vL.x*260.)*sin(vL.z*260.); cc=vec3(.50,.52,.545)*(1.+gr*.10*(1.-smoothstep(3.,14.,dd))); }
      if(z==6.){ vec4 t=texture2D(uAtl,vD.xy+vec2(vU.x,(1.-vU.y)*.20)*vD.z); cc=mix(cc,t.rgb,t.a); if(vL.y<.34) cc=mix(cc,vC,0.); }
      if(z==7.){ cc=vec3(.01,.02,.03); em=.55*step(.5,fract(vL.y*31.+.1))*step(.25,fract(vL.x*24.)); }
      diffuseColor.rgb=cc;`],["#include <roughnessmap_fragment>","float roughnessFactor=vM.x;"],["#include <metalnessmap_fragment>","float metalnessFactor=vM.y;"],["#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.25,.9,1.)*em*(.25+uNightK);`]]),e.customProgramCacheKey=()=>"hajotest";let i=new ts;return i.onBeforeCompile=n=>ol(n,s,Ad,null,"float hA; vec3 transformed=hP(position,hA); vL=position;vM=aM;vU=aU;vC=aC;vC2=iC2;vC3=iC3;vD=iD;"),i.customProgramCacheKey=()=>"hajotest-d",[e,i]}function Ld(s,t,e){let i=e?2048:1024,n=i/4,r=document.createElement("canvas");r.width=r.height=i;let a=r.getContext("2d"),o="Manrope, 'Arial Black', Arial, sans-serif",l=(h,u,d,f)=>{do a.font=`${f} ${d}px ${o}`,d-=1;while(a.measureText(h).width>u&&d>8)};s.forEach((h,u)=>{let d=u%4*n,f=(u>>2)*n,m=n/512,x=y=>{let w=parseInt(y.slice(1),16);return(w>>16)*.3+(w>>8&255)*.59+(w&255)*.11},p=x(h.hull)>140?h.s1&&x(h.s1)<150?h.s1:"#12295c":"#ffffff";if(a.textAlign="center",a.textBaseline="middle",h.logo){let y=h.logo,w=92*m,M=w*y.width/y.height;a.drawImage(y,d+n/2-Math.min(M,490*m)/2,f+5*m,Math.min(M,490*m),Math.min(w,490*m*y.height/y.width))}else a.fillStyle=p,l(h.n,480*m,78*m,"italic 900"),a.fillText(h.n,d+n/2,f+53*m);a.fillStyle=h.numc||(x(h.main)>140?"#14233f":"#ffffff"),l(h.num,244*m,104*m,"900"),a.fillText(h.num,d+n/4,f+202*m);let g=d+128*m,_=f+384*m,S=116*m;h.face?(a.save(),a.beginPath(),a.arc(g,_,S,0,7),a.clip(),a.drawImage(h.face,g-S,_-S,S*2,S*2),a.restore(),a.lineWidth=11*m,a.strokeStyle="#ffffff",a.beginPath(),a.arc(g,_,S-5*m,0,7),a.stroke()):h.me||Kx(a,g,_,S*.92,h,u)});let c=new Jn(r);return c.colorSpace=Fe,c.anisotropy=8,c.generateMipmaps=!0,c.minFilter=ci,c.flipY=!1,c}function Kx(s,t,e,i,n,r){s.save(),s.translate(t,e),s.fillStyle=n.mb,s.strokeStyle=n.mb,s.lineWidth=i*.13,s.lineCap="round",s.lineJoin="round";let a=o=>{s.beginPath(),o.forEach((l,c)=>c?s.lineTo(l[0]*i,l[1]*i):s.moveTo(l[0]*i,l[1]*i))};switch(r%8){case 0:a([[0,-1],[.24,-.3],[.95,-.3],[.38,.14],[.59,.85],[0,.42],[-.59,.85],[-.38,.14],[-.95,-.3],[-.24,-.3]]),s.closePath(),s.fill();break;case 1:s.beginPath(),s.moveTo(-i,-i*.1),s.quadraticCurveTo(-i*.4,-i*.8,0,0),s.quadraticCurveTo(i*.4,-i*.8,i,-i*.1),s.quadraticCurveTo(i*.4,-i*.3,0,i*.45),s.quadraticCurveTo(-i*.4,-i*.3,-i,-i*.1),s.fill();break;case 2:for(let o=0;o<3;o++){s.beginPath();for(let l=0;l<=20;l++){let c=(-1+l/10)*i,h=(o*.5-.5)*i+Math.sin(l/20*oe*1.5)*i*.16;l?s.lineTo(c,h):s.moveTo(c,h)}s.stroke()}break;case 3:a([[0,-1],[.8,0],[0,1],[-.8,0]]),s.closePath(),s.fill();break;case 4:a([[.15,-1],[-.55,.12],[-.05,.12],[-.2,1],[.6,-.25],[.08,-.25]]),s.closePath(),s.fill();break;case 5:s.beginPath(),s.arc(0,0,i*.8,0,7),s.stroke(),s.beginPath(),s.arc(0,0,i*.36,0,7),s.fill();break;case 6:a([[-.1,-1],[-.1,.7],[-.9,.7]]),s.closePath(),s.fill(),a([[.08,-.8],[.85,.7],[.08,.7]]),s.closePath(),s.fill();break;default:s.beginPath();for(let o=0;o<8;o++){let l=o/8*oe;s.moveTo(Math.cos(l)*i*.5,Math.sin(l)*i*.5),s.lineTo(Math.cos(l)*i,Math.sin(l)*i)}s.stroke(),s.beginPath(),s.arc(0,0,i*.42,0,7),s.fill()}s.restore()}var us=s=>fi.col(s),ll=class{constructor(t,e,i){this.E=t,this.b=e;let n=this.N=e.length,r=t.Q;this.g=new ii,this.U={uT:{value:0},uAtl:{value:null},uTr:{value:.85},uNightK:{value:0}},this.setAtlas(i&&i.atlas),this.nNear=r.near;let a=th(!1),o=th(!0);this.triHi=a.userData.tris,this.triLo=o.userData.tris;let[l,c]=Zx(this.U,r.msaa>1),h=(S,y,w,M,v)=>{let b=S;v.forEach(([A,L])=>b.setAttribute(A,new li(new Float32Array(M*L),L).setUsage(nn)));let R=new Ii(b,y,M);return R.customDepthMaterial=w,R.frustumCulled=!1,R.castShadow=R.receiveShadow=!!r.shadow,R.instanceMatrix.setUsage(nn),this.g.add(R),R},u=[["iA",4],["iD",4],["iC1",3],["iC2",3],["iC3",3]],d=[["iS",4],["iJ",4],["iD",4],["iC1",3],["iC2",3]];this.hi=h(a,l,c,n,u),this.lo=h(o,l,c,n,u),this.lo.castShadow=!1;let f=(S,y)=>{let w=new vi(1,1,S,y);return w.translate(.5,.5,0),w},m=r.lite,[x,p]=Id("main",this.U,r.msaa>1),[g,_]=Id("jib",this.U,r.msaa>1);this.main=h(f(m?12:20,m?18:30),x,p,n,d),this.jib=h(f(m?9:14,m?14:24),g,_,n,d);{let S=new fi,y=.79,w=.8;S.quad([-w,y,3.96],[w,y,3.96],[w,y+.02,.5],[-w,y+.02,.5]),S.quad([-.42,.04,3.948],[.42,.04,3.948],[.74,.22,3.948],[-.74,.22,3.948]),S.quad([-.74,.22,3.948],[.74,.22,3.948],[w,y,3.948],[-w,y,3.948]),this.lid=new Ii(S.build(),new Ns({colorWrite:!1}),n),this.lid.frustumCulled=!1,this.lid.renderOrder=-15,this.g.add(this.lid),t.hideRefl.push(this.lid)}this.rp=new al(t,e,m?2:6),this.g.add(this.rp.m);for(let S of[this.hi,this.lo,this.main,this.jib])S.renderOrder=-20;this.M=new qt,this.q=new qe,this.e=new xi(0,0,0,"YXZ"),this.v=new U,this.s1=new U(1,1,1),this.wv={},e.forEach((S,y)=>{let w=S.look;S.col={h:us(w.hull),s1:us(w.s1),s2:us(w.s2),main:us(w.main),mb:us(w.mb),jib:us(w.jib),sp:w.spin.map(us)},S.vis=Object.assign({cs:S.side,fl:0,jf:0,ja:.2,jh:1,y:0,pitch:0,roll:0,seed:y*2.37,k:0,m:new qt,cell:[y%4/4,(y>>2)/4,.25,0]},{})})}setAtlas(t){t&&(this.U.uAtl.value&&this.U.uAtl.value.dispose(),this.U.uAtl.value=t)}anim(t,e,i){let n=t.vis,r=Math.abs(t.awa)/pt,a=this.E.water,o=t.side;n.cs=cs(n.cs,o,e*(Math.abs(n.cs)<.55?2:3.4));let l=1-Math.abs(n.cs),c=tt((29-r)/13,0,1)+t.ease*.85+l*.9;n.fl=Ne(n.fl,tt(c,0,1),6,e),n.jf=Ne(n.jf,tt((28-r)/11,0,1)+t.ease*.8+l*.9+(r>120?.35:0),6,e);let h=tt((r-19)*.78,8,58)*pt+t.ease*20*pt;n.ja=Ne(n.ja,t.side*h,4.2,e),n.jh=cs(n.jh,t.sp>.55?0:1,e*.8);let u=this.wv,d=Math.sin(t.h),f=-Math.cos(t.h),m=a.h(t.x+d*2.6,t.z+f*2.6,i),x=a.h(t.x-d*2.6,t.z-f*2.6,i),p=a.h(t.x+f*-1.1,t.z+d*1.1,i),g=a.h(t.x-f*-1.1,t.z-d*1.1,i),_=(m+x+p+g)/4,S=pe(6.5,11,t.v),y=Math.sin(n.roll||0)**2;n.y=Ne(n.y,_*.88-.035+y*.7+S*.055,7,e),n.pitch=Ne(n.pitch,Math.atan2(m-x,5.2)*.82-y*.105-.004+S*.016-.008*tt(t.sp,0,1),6,e),n.roll=Ne(n.roll,-t.heel+Math.atan2(g-p,2.2)*.35+(t.sp>.7?Math.sin(i*1.35+n.seed)*.05:0),5,e)}update(t,e,i){let n=this.b,r=this.U;r.uT.value=e,r.uNightK.value=this.E.sky.st.night||0;let a=i.position,o=n.map((d,f)=>(this.anim(d,t,e),d.cd=Math.hypot(d.x-a.x,d.z-a.z,a.y-2),f)).sort((d,f)=>n[d].cd-n[f].cd),l=0,c=0,h=(d,f,m)=>{d.array[f*3]=m[0],d.array[f*3+1]=m[1],d.array[f*3+2]=m[2]},u=(d,f,m,x,p,g)=>{d.array[f*4]=m,d.array[f*4+1]=x,d.array[f*4+2]=p,d.array[f*4+3]=g};o.forEach((d,f)=>{let m=n[d],x=m.vis,p=m.col;this.e.set(x.pitch,-m.h,x.roll),this.q.setFromEuler(this.e),this.v.set(m.x,x.y,m.z),this.M.compose(this.v,this.q,this.s1),x.m.copy(this.M),this.lid.setMatrixAt(f,this.M);let g=f<this.nNear&&m.cd<95,_=g?this.hi:this.lo,S=g?l++:c++,y=_.geometry.attributes;_.setMatrixAt(S,this.M),u(y.iA,S,m.boom,m.rud*.52,m.awa,x.seed),u(y.iD,S,x.cell[0],x.cell[1],x.cell[2],x.fade||0),h(y.iC1,S,p.h),h(y.iC2,S,p.s1),h(y.iC3,S,p.s2);for(let w of[this.main,this.jib]){let M=w.geometry.attributes;w.setMatrixAt(f,this.M),u(M.iS,f,m.boom,x.cs,x.fl,m.aws),u(M.iJ,f,x.ja,x.jh,tt(x.jf,0,1),x.seed),u(M.iD,f,x.cell[0],x.cell[1],x.cell[2],x.fade||0),h(M.iC1,f,w===this.main?p.main:p.jib),h(M.iC2,f,p.mb)}}),this.rp.update(o),this.hi.count=l,this.lo.count=c,this.main.count=this.jib.count=n.length,this.ndraw=[l,c],this.lid.instanceMatrix.needsUpdate=!0;for(let d of[this.hi,this.lo,this.main,this.jib]){d.instanceMatrix.needsUpdate=!0;let f=d.geometry.attributes;for(let m in f)f[m].isInstancedBufferAttribute&&(f[m].needsUpdate=!0)}}free(){this.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose(),t.customDepthMaterial&&t.customDepthMaterial.dispose(),t.dispose&&t.dispose()}),this.U.uAtl.value&&this.U.uAtl.value.dispose()}};var Js=34,Dd=.32,cl=class{constructor(t,e){this.E=t,this.b=e;let i=e.length,n=Js+1;this.H=e.map(u=>({p:[],t:0,x:u.x,z:u.z}));let r=i*3*n*2;this.pos=new Float32Array(r*3),this.at=new Float32Array(r*4),this.dir=new Float32Array(r*2);let a=[];for(let u=0;u<i*3;u++)for(let d=0;d<Js;d++){let f=(u*n+d)*2;a.push(f,f+1,f+2,f+1,f+3,f+2)}let o=this.g=new Ae;o.setAttribute("position",new We(this.pos,3).setUsage(nn)),o.setAttribute("aK",new We(this.at,4).setUsage(nn)),o.setAttribute("aN",new We(this.dir,2).setUsage(nn)),o.setIndex(a),this.m=new ce({transparent:!0,depthTest:!1,depthWrite:!1,side:Ce,blending:ss,blendSrc:ui,blendDst:ui,blendSrcAlpha:ui,blendDstAlpha:ui,vertexShader:"attribute vec4 aK; attribute vec2 aN; varying vec4 vK; varying vec2 vN; void main(){vK=aK;vN=aN;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec4 vK; varying vec2 vN; void main(){ float s=vK.x,a=vK.y,k=vK.z,ty=vK.w; float e=1.-s*s; vec4 o=vec4(0.);
        if(ty<.5){ float f=exp(-a*5.2)*k; float cr=exp(-pow((s-.15)*2.6,2.)); o.r=cr*f*1.05*(1.-smoothstep(0.,.16,abs(s-.15)-.30)); float sl=-(s-.15)*exp(-pow((s-.15)*2.1,2.))*k*(1.-a)*exp(-a*1.7)*.62; o.ba=vN*sl; }
        else { float f=k*exp(-a*3.1); o.r=e*f*(.95-.35*abs(s))*smoothstep(0.,.02,a+.02); o.g=pow(e,.7)*k*pow(1.-a,1.4)*.95; float rp=sin(s*7.)*e*k*(1.-a)*.05; o.ba=vN*rp; }
        gl_FragColor=o; }`}),this.mesh=new ae(o,this.m),this.mesh.frustumCulled=!1,t.wsc.add(this.mesh);let l=new vi(1,1);l.rotateX(-Math.PI/2),this.nk=i+14,l.setAttribute("aE",new li(new Float32Array(this.nk*4),4)),this.hm=new ce({transparent:!0,depthTest:!1,depthWrite:!1,side:Ce,blending:ss,blendSrc:ui,blendDst:ui,blendSrcAlpha:ui,blendDstAlpha:ui,vertexShader:"attribute vec4 aE; varying vec2 vU; varying vec4 vE; void main(){vU=uv*2.-1.;vE=aE;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; varying vec4 vE; void main(){ vec2 u=vU; float k=vE.x; float r; if(vE.z<.5){ float bw=mix(1.,.28,smoothstep(-.1,1.,u.y)); r=length(vec2(u.x/(bw*.52+.0),u.y/.86)); } else r=length(u)/.62; float ring=smoothstep(1.32,1.02,r)*smoothstep(.55,.98,r); float f=ring*k*(vE.z<.5?mix(.45,1.35,smoothstep(-.2,.95,u.y)):1.); gl_FragColor=vec4(f,ring*.15,0.,0.); }"}),this.hull=new Ii(l,this.hm,this.nk),this.hull.frustumCulled=!1,t.wsc.add(this.hull),this.M=new qt,this.Q=new qe,this.up=new U(0,1,0),this.v1=new U,this.v2=new U;let c=this.np=t.Q.lite?160:420,h=new es;h.setAttribute("position",new ie([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]),this.pa=new li(new Float32Array(c*4),4),this.pb=new li(new Float32Array(c*4),4),h.setAttribute("aA",this.pa),h.setAttribute("aB",this.pb),h.instanceCount=c,this.sm=new ce({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uC:{value:new U(1,1,1)}},vertexShader:"attribute vec4 aA,aB; uniform float uT; varying vec2 vU; varying float vA; void main(){ float t=uT-aA.w,l=aB.w; float k=t/l; if(t<0.||k>1.){gl_Position=vec4(2.,2.,2.,1.);vU=vec2(0.);vA=0.;return;} vec3 p=aA.xyz+aB.xyz*t+vec3(0.,-4.9*t*t,0.); vec4 v=viewMatrix*vec4(p,1.); float s=(.028+.11*k)*(.7+.6*fract(aA.w*7.31)); v.xy+=position.xy*s; vU=position.xy; vA=(1.-k)*.62*smoothstep(0.,.08,k); gl_Position=projectionMatrix*v; }",fragmentShader:"varying vec2 vU; varying float vA; uniform vec3 uC; void main(){ float r=dot(vU,vU); if(r>1.) discard; gl_FragColor=vec4(uC,(1.-r)*vA); }"}),this.sp=new ae(h,this.sm),this.sp.frustumCulled=!1,this.sp.renderOrder=30,t.sc.add(this.sp),t.hideRefl.push(this.sp),this.pi=0}spray(t,e,i,n,r,a,o,l){let c=this.pi=(this.pi+1)%this.np;this.pa.array.set([t,e,i,o],c*4),this.pb.array.set([n,r,a,l],c*4),this.pd=!0}reset(){this.H.forEach((t,e)=>{t.p.length=0,t.t=0})}put(t,e,i,n,r,a,o,l,c){let h=this.pos,u=this.at;h[t*3]=e,h[t*3+1]=0,h[t*3+2]=i,u[t*4]=n,u[t*4+1]=r,u[t*4+2]=a,u[t*4+3]=o,this.dir[t*2]=l,this.dir[t*2+1]=c}update(t,e,i,n){let r=Js+1,a=this.E.sky.st;this.b.forEach((c,h)=>{let u=this.H[h];u.t+=t,(!u.p.length||Math.hypot(c.x-u.p[0].x,c.z-u.p[0].z)>30)&&(u.p=[{x:c.x,z:c.z,h:c.h,v:c.v,t:e}]),u.t>Dd&&(u.t=0,u.p.unshift({x:c.x,z:c.z,h:c.h,v:Math.max(0,c.v),t:e}),u.p.length>Js&&(u.p.length=Js));let d=u.p,f=d.length,m=Math.cos(.62);for(let g=0;g<r;g++){let _,S,y,w,M;if(g===0)_=c.x,S=c.z,y=c.h,w=Math.max(0,c.v),M=e;else{let kt=d[g-1<f?g-1:f-1];_=kt.x,S=kt.z,y=kt.h,w=kt.v,M=kt.t}let v=e-M,b=tt(v/(Js*Dd),0,1),R=Math.sin(y),A=-Math.cos(y),L=-A,C=R,P=tt((w-.8)/7,0,1.15),N=.35+v*(.62+w*.13),O=.55+v*.3,G=_+R*3.7,B=S+A*3.7;for(let kt=0;kt<2;kt++){let j=kt?1:-1,gt=L*j*m,St=C*j*m,Ct=((h*3+kt)*r+g)*2;this.put(Ct,G+L*j*(N-O),B+C*j*(N-O),-1,b,P,0,gt,St),this.put(Ct+1,G+L*j*(N+O),B+C*j*(N+O),1,b,P,0,gt,St)}let X=.95+v*.14,q=P*.95,J=_-R*3.2,ct=S-A*3.2,bt=((h*3+2)*r+g)*2;this.put(bt,J-L*X,ct-C*X,-1,b,q,1,L,C),this.put(bt+1,J+L*X,ct+C*X,1,b,q,1,L,C)}let x=g=>tt((g-.8)/7,0,1.15);this.Q.setFromAxisAngle(this.up,-c.h),this.M.compose(this.v1.set(c.x,0,c.z),this.Q,this.v2.set(5.6,1,10.4)),this.hull.setMatrixAt(h,this.M);let p=this.hull.geometry.attributes.aE.array;if(p[h*4]=.16+x(c.v)*.62,p[h*4+2]=0,c.cd<70&&c.v>3.6&&c.vis){let g=(c.v-3.4)*.5+Math.max(0,c.vis.pitch*-14);for(c._sp=(c._sp||0)+t*g*(this.E.Q.lite?5:14);c._sp>1;){c._sp--;let _=Math.random()<.5+c.side*.12?-1:1,S=Math.sin(c.h),y=-Math.cos(c.h),w=Math.cos(c.h),M=Math.sin(c.h),v=3.6-Math.random()*1.2,b=.3+Math.random()*.25,R=1.1+Math.random()*1.5;this.spray(c.x+S*v+w*_*b,.1+Math.random()*.15,c.z+y*v+M*_*b,w*_*R+S*c.v*.55,1.1+Math.random()*(1.1+c.v*.12),M*_*R+y*c.v*.55,e,.45+Math.random()*.5)}}});let o=this.b.length;(i||[]).forEach(c=>{if(o>=this.nk)return;let h=c.k==="kerulo"?4.2:2.4;this.M.makeScale(h,1,h),this.M.setPosition(c.x,0,c.z),this.hull.setMatrixAt(o,this.M);let u=this.hull.geometry.attributes.aE.array;u[o*4]=.34+tt(c.hit||0,0,1)*.6,u[o*4+2]=1,o++}),this.hull.count=o,this.hull.instanceMatrix.needsUpdate=!0,this.hull.geometry.attributes.aE.needsUpdate=!0;for(let c of["position","aK","aN"])this.g.attributes[c].needsUpdate=!0;this.sm.uniforms.uT.value=e;let l=.42+.5*Math.min(1,a.sunI/3);this.sm.uniforms.uC.value.set(a.amb[0]*.8+a.sun[0]*a.sunI*.22,a.amb[1]*.8+a.sun[1]*a.sunI*.22,a.amb[2]*.8+a.sun[2]*a.sunI*.22),this.pd&&(this.pa.needsUpdate=this.pb.needsUpdate=!0,this.pd=!1)}free(){[this.g,this.hull.geometry,this.sp.geometry].forEach(t=>t.dispose()),[this.m,this.hm,this.sm].forEach(t=>t.dispose())}};var zd=(s,t,e)=>{let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let n=new Jn(i);return n.colorSpace=Fe,n.anisotropy=8,n.wrapS=Ci,n},Jx={kerulo:["#ff5a12","#ffffff","#0f2350"],rajt:["#ffd21a","#ffffff","#0f2350"],cel:["#1552c8","#ffffff","#ffffff"],kapu:["#ff5a12","#ffffff","#0f2350"]};function Qx(s,t){let e=Jx[s];return zd(1024,512,(i,n,r)=>{i.fillStyle=e[0],i.fillRect(0,0,n,r);let a=r*.3,o=r*.72;if(i.fillStyle=e[1],i.fillRect(0,a,n,o-a),i.fillStyle="rgba(20,30,60,.9)",i.fillRect(0,a-4,n,4),i.fillRect(0,o,n,4),s==="cel"){let l=(o-a)/4;for(let c=0;c<n/l;c++)for(let h=0;h<4;h++)i.fillStyle=(c+h)%2?"#ffffff":"#1552c8",i.fillRect(c*l,a+h*l,l+.5,l+.5)}else for(let l=0;l<4;l++){let c=(l+.5)*n/4;i.textAlign="center",i.textBaseline="middle",t&&(i.fillStyle=e[2],i.font="900 215px Manrope, 'Arial Black', Arial, sans-serif",i.fillText(t,c,(a+o)/2+10))}i.fillStyle="rgba(255,255,255,.55)";for(let l=0;l<4;l++)i.fillRect(l*n/4-7,0,14,a-4);i.fillStyle="rgba(0,0,0,.16)";for(let l=0;l<8;l++)i.fillRect(l*n/8-1.5,0,3,a-4),i.fillRect(l*n/8-1.5,o+4,3,r);i.fillStyle="rgba(255,255,255,.85)";for(let l=0;l<n;l+=13)i.fillRect(l,a-13,7,2.5),i.fillRect(l,o+11,7,2.5)})}function Nd(s,t){let e=[];for(let r=0;r<=26;r++){let a=r/26,o=a*t,l=Math.min(a,1-a)/.2,c=s*(l<1?Math.sqrt(1-(1-l)*(1-l)):1)*(1+.028*Math.cos((a-.5)*oe*3));e.push(new Pt(Math.max(.001,c),o))}return new gr(e,40)}var hl=class{constructor(t,e){this.E=t,this.race=e,this.g=new ii,this.list=[];let i=t.Q,n=this.bg=Nd(.92,2.35),r=this.sg=Nd(.55,1.5),a=new fi;a.color("#c9cdd1",.2,1);for(let l=0;l<4;l++){let c=l/4*oe+.39;a.color("#1c2b52",.8),a.box(Math.cos(c)*.93,.62,Math.sin(c)*.93,.05,.5,.12,.01,[0,-c,0]),a.color("#c9cdd1",.2,1);let h=[];for(let u=0;u<=12;u++){let d=u/12*oe;h.push([Math.cos(c)*(.98+.055*Math.cos(d)),.5+.055*Math.sin(d),Math.sin(c)*(.98+.055*Math.cos(d))])}a.tube(h,.011,6,{caps:!1})}a.color("#e9ecef",.5),a.cyl([.3,2.3,.1],[.3,2.37,.1],.055,.05,10),a.color("#2b3138",.5),a.cyl([0,2.3,0],[0,2.46,0],.07,.06,12),this.rg=a.build(),this.rm=new _i({vertexColors:!1}),this.rm.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aC;attribute vec4 aM;varying vec3 vC;varying vec2 vRM;`).replace("#include <begin_vertex>","vec3 transformed=position;vC=aC;vRM=aM.xy;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;varying vec2 vRM;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vRM.y;")};let o=(l,c,h)=>{let u=new ii,d=c==="kerulo",f=Qx(c,h),m=new _i({map:f,roughness:.34,envMapIntensity:.9,emissiveMap:f,emissive:new Gt(0,0,0)}),x=new ae(d?n:r,m);if(x.castShadow=x.receiveShadow=!!i.shadow,u.add(x),d){let p=new ae(this.rg,this.rm);p.castShadow=!!i.shadow,u.add(p)}this.g.add(u),this.list.push({m:l,G:u,kind:c,n:h,mat:m,s:Math.random()*9,big:d})};e.marks.forEach(l=>o(l,"kerulo",l.n)),e.sm.forEach(l=>o(l,l.k==="rajt"?"rajt":"cel","")),this.flags(),this.rcBoat(),this.arc(),this.lights()}flags(){let t=zd(1024,256,a=>{let o=(c,h)=>{a.save(),a.translate(c%8*128,(c>>3)*128),a.beginPath(),a.rect(0,0,128,128),a.clip(),h(),a.restore()},l=(c,h,u,d,f)=>{a.fillStyle=c,a.fillRect(h,u,d,f)};o(0,()=>{l("#cd2a3e",0,0,128,43),l("#ffffff",0,43,128,42),l("#436f4d",0,85,128,43)}),o(1,()=>l("#ff6a13",0,0,128,128)),o(2,()=>{l("#12378f",0,0,128,128),l("#ffffff",40,40,48,48)}),o(3,()=>{l("#ffffff",0,0,128,128),a.strokeStyle="#12378f",a.lineWidth=30,a.beginPath(),a.moveTo(64,0),a.lineTo(64,128),a.moveTo(0,64),a.lineTo(128,64),a.stroke()}),o(4,()=>{for(let c=0;c<6;c++)for(let h=0;h<6;h++)l((c+h)%2?"#ffffff":"#1552c8",c*21.4,h*21.4,22,22)}),o(5,()=>{l("#ffffff",0,0,128,128),l("#c8141f",0,0,128,26),l("#12295c",0,102,128,26),a.fillStyle="#12295c",a.font="italic 900 44px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("Z",64,66)}),o(6,()=>{l("#12378f",0,0,128,128),a.fillStyle="#ffffff",a.font="900 60px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("RC",64,68)}),o(7,()=>{l("#ffd21a",0,0,128,128),l("#111111",0,0,64,128)}),o(8,()=>l("#1450c8",0,0,128,128))}),e=this.nf=18,i=new vi(1,1,14,6);i.translate(.5,-.5,0),i.setAttribute("aF",new li(new Float32Array(e*4),4));let n=this.fu={uT:{value:0},uFl:{value:t}},r=this.fm=new _i({roughness:.8,side:Ce});r.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aF; uniform float uT; varying vec2 vQ; varying float vI; vec3 fp(vec2 q){float u=max(q.x,0.),v=q.y;float w=sin(u*8.-uT*(7.+aF.z)+v*1.7+aF.y)*.10+sin(u*15.-uT*13.+aF.y*2.)*.035;return vec3(u*(1.-.06*u),v-u*u*.10*(1.-aF.w*.8),w*pow(u,.8));}`).replace("#include <beginnormal_vertex>","vec2 q0=position.xy; vec3 a1=fp(q0+vec2(.02,0.))-fp(q0-vec2(.02,0.)); vec3 objectNormal=normalize(vec3(-a1.z,0.,a1.x)); vQ=uv; vI=aF.x;").replace("#include <begin_vertex>","vec3 transformed=fp(q0);"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uFl; varying vec2 vQ; varying float vI;`).replace("#include <color_fragment>","float fi=floor(vI+.5); vec4 ft=texture2D(uFl,vec2((mod(fi,8.)+clamp(vQ.x,.02,.98))/8.,1.-(floor(fi/8.)+1.-clamp(vQ.y,.02,.98))*.5)); diffuseColor.rgb=ft.rgb;")},this.fl=new Ii(i,r,e),this.fl.frustumCulled=!1,this.fl.count=0,this.g.add(this.fl),this.FL=[]}addFlag(t){let e=Object.assign({x:0,y:2,z:0,w:.9,h:.6,i:0,on:1,k:1,s:this.FL.length*1.7},t);return this.FL.push(e),e}rcBoat(){let t=new fi,e=(x,p)=>{for(let g=1;g<x.length;g++)if(p<=x[g][0]){let _=x[g-1],S=x[g],y=(p-_[0])/(S[0]-_[0]),w=y*y*(3-2*y);return et(_[1],S[1],et(y,w,.5))}return x[x.length-1][1]},i=[[0,1.55],[.3,1.78],[.6,1.7],[.8,1.25],[.93,.6],[1,.05]],n=[[0,1.05],[.45,1.12],[1,1.85]],r=[[0,-.35],[.6,-.45],[.9,-.2],[1,.25]],a=x=>et(5.3,-5.7,x),o=(x,p,g)=>{let _=e(i,x),S=e(n,x),y=e(r,x),w=pe(.5,1,x),M=p*Math.PI/2;return[g*_*Math.pow(Math.sin(M),et(.55,1.35,w)),et(y,S,1-Math.pow(Math.cos(M),et(.85,1.25,w))),a(x)+Math.pow(x,7)*.9*(1-p)]};for(let x of[1,-1]){t.color("#f7f8f9",.18),t.grid((_,S)=>o(_,S,x),40,14,{flip:x<0}),t.color("#12295c",.25);let p=[],g=[];for(let _=0;_<=30;_++){let S=_/30,y=o(S,.8,x),w=o(S,.985,x);p.push([y[0]+x*.012,y[1],y[2]]),g.push([w[0]+x*.01,w[1]+.03,w[2]])}t.tube(p,.055,6,{sy:.9}),t.color("#e9ebed",.3),t.tube(g,.06,8)}{let x=[];for(let p=0;p<=12;p++)x.push(o(0,p/12,1));t.color("#f7f8f9",.2),t.fan([...x.map(p=>[p[0],p[1],p[2]]),...x.slice().reverse().map(p=>[-p[0],p[1],p[2]])],[0,0,1])}t.color("#b98a55",.62),t.grid((x,p)=>{let g=p,_=e(i,g)-.06,S=et(-_,_,x);return[S,e(n,g)-.01+.03*(1-(S/Math.max(.1,_))**2),a(g)]},8,34,{}),t.color("#8a6239",.7);for(let x=-5;x<=5;x++)t.box(x*.28,1.085,3.4,.012,.012,3.7,.002);let l=(x,p,g,_,S,y,w,M,v)=>{t.color(v||"#fbfbfc",.24);let b=24;t.grid((R,A)=>{let L=R*oe,C=Math.cos(L),P=Math.sin(L),N=.34,O=Math.sign(C)*Math.pow(Math.abs(C),N),G=Math.sign(P)*Math.pow(Math.abs(P),N),B=1-.1*A,X=et(p,x,G*.5+.5)+(G<0?w*A*-G:-M*A*G);return[O*et(_,g,G*.5+.5)*B,et(S,y,A),X]},48,5,{wrapU:!0,flip:!0}),t.grid((R,A)=>{let L=R*oe,C=Math.cos(L),P=Math.sin(L),N=.34,O=Math.sign(C)*Math.pow(Math.abs(C),N)*(1-A),G=Math.sign(P)*Math.pow(Math.abs(P),N)*(1-A),B=.9,X=Math.sign(P)*Math.pow(Math.abs(P),N),q=et(p,x,G*.5+.5)+(X<0?w*-G:-M*G);return[O*et(_,g,G*.5+.5)*B,y+.05*A,q]},48,3,{wrapU:!0,flip:!0})},c=(x,p,g,_,S,y,w,M,v,b)=>{t.color("#0a1018",.05,.15),t.grid((R,A)=>{let L=R*oe,C=Math.cos(L),P=Math.sin(L),N=.34,O=Math.sign(C)*Math.pow(Math.abs(C),N),G=Math.sign(P)*Math.pow(Math.abs(P),N),B=(et(w,M,A)-S)/(y-S),X=(1-.1*B)*1.008,q=et(p,x,G*.5+.5)+(G<0?v*B*-G:-b*B*G),J=(x+p)/2;return[O*et(_,g,G*.5+.5)*X,et(w,M,A),J+(q-J)*1.006]},48,2,{wrapU:!0,flip:!0})};l(1.5,-3.3,1.36,.95,1.1,2.55,1,.1),c(1.5,-3.3,1.36,.95,1.1,2.55,1.72,2.3,1,.1),t.color("#f2f3f5",.3),t.box(0,2.66,.5,2.75,.1,5,.05),t.box(0,3.28,1.35,2.3,.07,2.6,.03),t.color("#d5d9dc",.2,1);for(let x of[1,-1])for(let p of[.2,2.45])t.cyl([x*1.05,2.7,p],[x*1.02,3.26,p],.025,.025,8);t.color("#fbfbfc",.25),t.box(0,2.92,-.55,1.5,.42,.5,.08),t.color("#0a1018",.06,.1),t.box(0,3.2,-.82,1.5,.3,.03,.01,[-.5,0,0]),t.color("#1c2b52",.8);for(let x of[-.55,0,.55])t.box(x,2.86,.8,.42,.32,.45,.08);t.color("#d3d7da",.18,1);for(let x of[1,-1]){let p=[],g=[];for(let _=0;_<=14;_++){let S=et(.42,.985,_/14),y=e(i,S);p.push([x*(y-.04),e(n,S)+.72,a(S)]),g.push([x*(y-.04),e(n,S)+.38,a(S)]),_%2===0&&t.cyl([x*(y-.04),e(n,S),a(S)],[x*(y-.04),e(n,S)+.72,a(S)],.015,.015,6)}t.tube(p,.02,7,{caps:!1}),t.tube(g,.009,5,{caps:!1}),t.tube([[x*1.5,1.8,5.2],[x*1.62,1.8,4],[x*1.68,1.8,2.2]],.02,7);for(let _ of[5.2,4,2.4])t.cyl([x*1.6,1.05,_],[x*1.6,1.8,_],.016,.016,6)}t.color("#eceef0",.3),t.tube([[0,3.3,1.9],[0,7.6,1.98]],x=>et(.06,.035,x),10),t.tube([[-1.1,5.9,1.95],[1.1,5.9,1.95]],.025,8),t.color("#c9ced3",.3,.6);for(let x of[-1,-.55,.55,1])t.cyl([x,5.9,1.95],[x,2.7,1.95],.005,.005,4);t.color("#f4f5f6",.4),t.lathe([[0,0],[.32,.02],[.34,.12],[.26,.2],[0,.22]],[0,7.6,1.98],20),t.color("#c62828",.5);for(let x of[1,-1]){let p=[];for(let g=0;g<=20;g++){let _=g/20*oe;p.push([x*1.4,2+.28*Math.sin(_),.2+.28*Math.cos(_)])}t.tube(p,.055,8,{caps:!1})}t.color("#e7e9ea",.9),t.tube([[0,1.75,-5.5],[0,.7,-7],[0,-.4,-8.6]],.016,5);let h=this.rcg=t.build(),u=new ae(h,this.rm);u.castShadow=u.receiveShadow=!!this.E.Q.shadow,this.rc=new ii,this.rc.add(u),this.g.add(this.rc);let d=new ae(h,this.rm);d.castShadow=d.receiveShadow=!!this.E.Q.shadow,this.fc=new ii,this.fc.add(d),this.g.add(this.fc),this.rcTris=t.tris;let f=this.rc;this.F={class:this.addFlag({p:f,x:-1,y:5.8,z:1.95,w:1.15,h:.8,i:5}),P:this.addFlag({p:f,x:-.55,y:5.8,z:1.95,w:1.15,h:.8,i:2,k:0}),X:this.addFlag({p:f,x:.55,y:5.8,z:1.95,w:1.15,h:.8,i:3,k:0}),or:this.addFlag({p:f,x:1,y:5.8,z:1.95,w:1,h:.75,i:1}),hu:this.addFlag({p:f,x:0,y:2.6,z:5.25,w:1,h:.62,i:0}),rc:this.addFlag({p:f,x:0,y:7.5,z:2,w:1,h:.7,i:6})};{let x=this.fc;this.addFlag({p:x,x:-.8,y:5.8,z:1.95,w:1.5,h:1.05,i:8}),this.addFlag({p:x,x:.8,y:5.8,z:1.95,w:1.15,h:.8,i:5}),this.addFlag({p:x,x:0,y:2.6,z:5.25,w:1,h:.62,i:0}),this.addFlag({p:x,x:0,y:7.5,z:2,w:1,h:.7,i:6})}this.F.class.y0=this.F.P.y0=this.F.X.y0=2.9;for(let x of this.list)x.kind==="rajt"?x.f=this.addFlag({p:x.G,x:0,y:3,z:0,w:.95,h:.65,i:1,pole:1}):x.kind==="cel"&&(x.f=this.addFlag({p:x.G,x:0,y:3,z:0,w:.95,h:.65,i:4,pole:1}));let m=this.pg=new Qn(.02,.025,1.7,8);m.translate(0,2.2,0),this.pm=new _i({color:14672870,metalness:.8,roughness:.3});for(let x of this.list)x.f&&x.G.add(new ae(m,this.pm))}arc(){let t=this.an=56,e=this.ag=new Ae;this.ap=new Float32Array((t+1)*2*3);let i=new Float32Array((t+1)*2*2),n=[];for(let r=0;r<=t;r++)if(i.set([r/t,0,r/t,1],r*4),r<t){let a=r*2;n.push(a,a+1,a+2,a+1,a+3,a+2)}e.setAttribute("position",new We(this.ap,3).setUsage(nn)),e.setAttribute("uv",new We(i,2)),e.setIndex(n),this.au={uT:{value:0},uL:{value:1},uA:{value:0},uC:{value:new U(1,.86,.42)}},this.am=new ce({transparent:!0,depthWrite:!1,side:Ce,uniforms:this.au,vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; uniform float uT,uL,uA; uniform vec3 uC; void main(){ float x=vU.x*uL/2.1-uT*.85, y=vU.y*2.-1.; float f=fract(x+abs(y)*.30); float w=fwidth(x)+.01; float ch=smoothstep(.30-w,.30,f)*(1.-smoothstep(.62,.62+w,f)); float ed=smoothstep(.86,.90,abs(y))*(1.-smoothstep(.97,1.,abs(y))); float in1=(1.-smoothstep(.62,.68,abs(y)))*ch; float fd=smoothstep(0.,.10,vU.x)*(1.-smoothstep(.86,1.,vU.x)); float a=(in1*.92+ed*.42)*fd*uA; if(a<.01) discard; gl_FragColor=vec4(uC*1.25,a); }"}),this.am2=new ae(e,this.am),this.am2.frustumCulled=!1,this.am2.renderOrder=20,this.E.sc.add(this.am2),this.E.hideRefl.push(this.am2)}lights(){let t=this.nl=160,e=new es;e.setAttribute("position",new ie([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.lp=new li(new Float32Array(t*4),4),this.lc=new li(new Float32Array(t*3),3),e.setAttribute("aP",this.lp),e.setAttribute("aL",this.lc),e.instanceCount=0,this.lg=e,this.lm=new ce({transparent:!0,depthWrite:!1,blending:wr,vertexShader:"attribute vec4 aP; attribute vec3 aL; varying vec2 vU; varying vec3 vL; void main(){vec4 v=viewMatrix*vec4(aP.xyz,1.);float d=-v.z;float s=aP.w*(.55+d*.0042);v.xy+=position.xy*s;v.z+=.25;vU=position.xy;vL=aL;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec2 vU; varying vec3 vL; void main(){float r=length(vU);if(r>1.)discard;float c=exp(-r*r*46.)*7.+exp(-r*7.5)*.85*(1.-r);gl_FragColor=vec4(vL*c,1.);}"}),this.lmesh=new ae(e,this.lm),this.lmesh.frustumCulled=!1,this.lmesh.renderOrder=25,this.g.add(this.lmesh)}update(t,e,i){let n=this.E,r=n.water,a=this.race,o=n.sky.st.night||0,l={};this.fu.uT.value=e;let c=a.W.dir;for(let M of this.list){let v=M.m,b=r.h(v.x,v.z,e,l);M.G.position.set(v.x,b-(M.big?.42:.3),v.z);let R=tt(v.vx*.1,-.5,.5),A=tt(v.vz*.1,-.5,.5);M.G.rotation.set(l.sz*.75+A+Math.sin(e*1.7+M.s)*.035,M.s+Math.sin(e*.21+M.s)*.25,-l.sx*.75-R+Math.cos(e*1.43+M.s)*.035),M.mat.emissive.setScalar(o*.16)}for(let[M,v,b]of[[a.rc,this.rc,0],[a.fc,this.fc,2.6]]){let R=r.h(M.x,M.z,e,l),A=e+b;v.position.set(M.x,R*.45-.05,M.z),v.rotation.set(Math.sin(A*.9)*.018+l.sz*.15,-(M.h+Math.sin(A*.13)*.05),Math.cos(A*.8)*.025-l.sx*.15)}{let M=a.t,v=this.F,b=(R,A)=>{R.k=tt(R.k+(A?t:-t)*.9,0,1)};b(v.class,M<0),b(v.P,M<-8&&M>-a.prep+6),b(v.X,a.lv==="v"&&M>0&&M<90&&a.boats.some(R=>R.ocs))}let h=this._z||(this._z={M:new qt,q:new qe,v:new U,up:new U(0,1,0),sc:new U}),{M:u,q:d,v:f,up:m,sc:x}=h,p=0,g=this.fl.geometry.attributes.aF;for(let M of this.FL){if(M.k<=.02)continue;let v=M.y0!=null?et(M.y0,M.y,M.k):M.y;f.set(M.x,v,M.z),M.p.updateMatrixWorld(),f.applyMatrix4(M.p.matrixWorld),d.setFromAxisAngle(m,-(c+Math.PI)+Math.PI/2+Math.sin(e*.7+M.s)*.12),x.set(M.w,M.h,1),u.compose(f,d,x),this.fl.setMatrixAt(p,u),g.setXYZW(p,M.i,M.s,a.W.spd*.25,tt(a.W.spd/16,0,1)),p++}this.fl.count=p,this.fl.instanceMatrix.needsUpdate=!0,g.needsUpdate=!0;let _=i&&i.arc,S=this.au;if(S.uT.value=e,S.uA.value=tt(S.uA.value+(_?t:-t)*2.2,0,1),_&&(this._a=_),S.uA.value>.01&&this._a){let M=this._a,v=this.an,b=0;for(let R=0;R<=v;R++){let A=R/v,L=M.f(A),C=M.f(Math.min(1,A+.01)),P=M.f(Math.max(0,A-.01)),N=C[0]-P[0],O=C[1]-P[1],G=Math.hypot(N,O)||1;N/=G,O/=G;let B=M.w||.62;for(let X=0;X<2;X++){let q=L[0]-O*(X?B:-B),J=L[1]+N*(X?B:-B),ct=(R*2+X)*3;this.ap[ct]=q,this.ap[ct+1]=r.h(q,J,e)+.16,this.ap[ct+2]=J}}S.uL.value=M.len,S.uC.value.set(o>.5?1.2:1,o>.5?1:.84,o>.5?.5:.34),this.ag.attributes.position.needsUpdate=!0}this.am2.visible=S.uA.value>.01;let y=0,w=(M,v,b,R,A,L,C,P)=>{y>=this.nl||P<=.003||(this.lp.setXYZW(y,M,v,b,R),this.lc.setXYZ(y,A*P,L*P,C*P),y++)};if(o>.08){let M=pe(.08,.6,o);this.list.forEach((v,b)=>{let R=v.G.position,A=(e+v.s)%4,L=v.big?A<.55||A>.9&&A<1.45?1:.1:(e+b*.7)%2.5<1.1?1:.08,C=v.big?[1,.62,.1]:v.kind==="rajt"?[1,.85,.2]:[.35,.6,1];w(R.x,R.y+(v.big?2.62:3.1),R.z,v.big?1.5:1.1,C[0],C[1],C[2],L*M*1.7)});for(let v of a.boats){if(!v.vis)continue;let b=v.vis.m,R=(C,P,N)=>(f.set(C,P,N).applyMatrix4(b),f),A=n.cam.position,L=Yt(xe(A.x-v.x,A.z-v.z)-v.h);L>-.05&&L<112.5*pt&&(R(.16,1.55,-4.1),w(f.x,f.y,f.z,.55,.05,1,.25,M*.95)),L<.05&&L>-112.5*pt&&(R(-.16,1.55,-4.1),w(f.x,f.y,f.z,.55,1,.06,.04,M*.95)),Math.abs(L)>112.5*pt&&(R(0,1.25,3.95),w(f.x,f.y,f.z,.42,1,.95,.8,M*.6))}for(let v of[this.rc,this.fc]){f.set(0,7.95,1.98).applyMatrix4(v.matrixWorld),w(f.x,f.y,f.z,1.1,1,.95,.85,M*1.2);for(let b of[-1,1])f.set(b,2.45,3).applyMatrix4(v.matrixWorld),w(f.x,f.y,f.z,1.4,1,.75,.4,M*.8)}}if(i&&i.pts)for(let M of i.pts)w(M.x,M.y,M.z,M.r,M.c[0],M.c[1],M.c[2],M.i);this.lg.instanceCount=y,this.lp.needsUpdate=this.lc.needsUpdate=!0,this.lmesh.visible=y>0}free(){this.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),this.fu.uFl.value.dispose(),this.ag.dispose(),this.am.dispose(),this.bg.dispose(),this.sg.dispose()}};function Ud(s,t){if(!s||!s.m)return null;let e=s.s,i=xe(s.d1[0],s.d1[1]),n=s.turnOk,r=xe(s.n1[0],s.n1[1]),a=.55,o=n+a*2;return{len:o*t,w:.6,f:c=>{let h=r+a*e-e*o*c;return[s.m.x+Lt(h)*t,s.m.z+Dt(h)*t]},h1:i}}var tv="U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF",ev="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",iv="../uj/fonts/",nv=[600,700,800].map(s=>[["latin-ext",tv],["latin",ev]].map(([t,e])=>`@font-face{font-family:Manrope;font-display:swap;font-weight:${s};src:url(${iv}manrope-${t}-${s}-normal.woff2) format("woff2");unicode-range:${e}}`).join("")).join(""),Fd=nv+`
.rg3{position:absolute;inset:0;z-index:1;overflow:hidden;font-family:Manrope,"Segoe UI",Arial,sans-serif;color:#fff;--navy:rgba(7,22,48,.74);--navy2:rgba(7,22,48,.92);--gold:#e8c372;--gold2:#ffdf96;--line:rgba(232,195,114,.55);--u:1;-webkit-user-select:none;user-select:none;touch-action:none}
.rg3 *{box-sizing:border-box} .rg3 canvas.gl{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.rg3 button{font-family:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent} .rg3 button:focus-visible{outline:3px solid #9fd0ff;outline-offset:3px}
.rg3 .hide{display:none!important} .rg3 svg.ic{width:1.15em;height:1.15em;flex:none;vertical-align:-.2em} .rg3 .face svg.ic{width:62%;height:62%;color:#cfe0f5}
.rg3 .gls{background:rgba(8,24,52,.82);border:1.5px solid var(--line);border-radius:16px;box-shadow:0 4px 14px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.08)}
/* --- kijelzők verseny közben --- */
.rg3 .tags{position:absolute;inset:0;overflow:hidden;pointer-events:none} .rg3 .hud{position:absolute;inset:0;pointer-events:none;transition:opacity .35s} .rg3 .hud.off{opacity:0} .rg3 .hud button,.rg3 .hud .pe{pointer-events:auto} .rg3 .hud.off button,.rg3 .hud.off .pe{pointer-events:none}
.rg3 .pos{position:absolute;left:12px;top:var(--top,64px);padding:8px 14px 9px;min-width:176px}
.rg3 .pos .p1{display:flex;align-items:baseline;gap:8px;white-space:nowrap} .rg3 .pos .pl{font-size:38px;font-weight:800;line-height:1;color:var(--gold2)} .rg3 .pos .pn{font-size:18px;font-weight:700;opacity:.85} .rg3 .pos .tm{margin-left:auto;font-size:22px;font-weight:800;font-variant-numeric:tabular-nums}
.rg3 .pos .nx{margin-top:5px;font-size:16px;font-weight:700;display:flex;align-items:center;gap:7px;white-space:nowrap} .rg3 .pos .nx i{flex:none;width:26px;height:26px;border-radius:50%;background:#ff5a12;color:#fff;font-style:normal;font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 2px #fff} .rg3 .pos .nx i.c{background:#1552c8} .rg3 .pos .nx i.r{background:#e0a800} .rg3 .pos .nx small{font-size:15px;font-weight:700;opacity:.8}
.rg3 .pb{display:flex;gap:4px;margin-top:7px} .rg3 .pb b{flex:1;height:6px;border-radius:4px;background:rgba(255,255,255,.22)} .rg3 .pb b.k{background:var(--gold2)} .rg3 .pb b.m{background:linear-gradient(90deg,var(--gold2) var(--f,0%),rgba(255,255,255,.3) var(--f,0%))}
.rg3 .lst{position:absolute;left:12px;top:calc(var(--top,64px) + 112px);padding:6px;width:222px;font-size:16px;font-weight:700} .rg3 .lst div{display:flex;align-items:center;gap:8px;height:25px;padding:0 7px;border-radius:7px;white-space:nowrap} .rg3 .lst div.me{background:rgba(232,195,114,.28);box-shadow:inset 0 0 0 1px var(--line)} .rg3 .lst u{text-decoration:none;width:20px;text-align:right;opacity:.8;font-variant-numeric:tabular-nums} .rg3 .lst i{width:12px;height:12px;border-radius:50%;flex:none;box-shadow:0 0 0 1.5px rgba(255,255,255,.7)} .rg3 .lst span{overflow:hidden;text-overflow:ellipsis;flex:1} .rg3 .lst em{font-style:normal;color:#ff9d8a;font-size:13px}
.rg3 .wind{position:absolute;right:12px;top:calc(10px + env(safe-area-inset-top,0px));width:calc(204px*var(--u));height:calc(204px*var(--u));border-radius:50%;box-shadow:0 6px 16px rgba(0,0,0,.45)} .rg3 .wind img,.rg3 .wind canvas{position:absolute;inset:0;width:100%;height:100%}
.rg3 .wtx{position:absolute;right:12px;top:calc(16px + 204px*var(--u) + env(safe-area-inset-top,0px));width:calc(204px*var(--u));text-align:center;padding:5px 6px 6px;font-weight:800;line-height:1.15} .rg3 .wtx .w1{font-size:17px;white-space:nowrap} .rg3 .wtx .w1 small{font-size:14px;font-weight:700;opacity:.88;margin-left:5px} .rg3 .wtx.bad{background:rgba(150,24,24,.86);border-color:#ff9d8a} .rg3 .wtx .w2{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:3px} .rg3 .wtx .w2 div{font-size:14px;font-weight:700;color:#cfe0f5} .rg3 .wtx .w2 b{display:block;font-size:30px;font-weight:800;line-height:1;color:#fff;font-variant-numeric:tabular-nums} .rg3 .wtx .w2 div:last-child b{color:var(--gold2)} .rg3 .wtx .w2 b.up{color:#7fe3ff} .rg3 .wtx .w2 b.dn{color:#aebdd2}
.rg3 .map{position:absolute;right:12px;top:calc(112px + 204px*var(--u) + env(safe-area-inset-top,0px));width:calc(204px*var(--u));height:calc(190px*var(--u));overflow:hidden} .rg3 .map canvas{width:100%;height:100%;display:block}
.rg3 .rb{position:absolute;width:var(--s,96px);height:var(--s,96px);border-radius:50%;background-size:cover;filter:drop-shadow(0 5px 10px rgba(0,0,0,.45));transition:transform .08s,filter .12s} .rg3 .rb.on,.rg3 .rb:active{transform:scale(.93);filter:brightness(1.35) drop-shadow(0 2px 6px rgba(0,0,0,.5))} .rg3 .rb.act::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:4px solid #63e08a} .rg3 .rb span{position:absolute;left:50%;top:calc(100% + 1px);transform:translateX(-50%);font-size:14px;font-weight:800;white-space:nowrap;text-shadow:0 1px 3px #000,0 0 8px rgba(0,0,0,.8)}
.rg3 .bl{left:calc(16px + env(safe-area-inset-left,0px));bottom:calc(20px + env(safe-area-inset-bottom,0px));--s:112px} .rg3 .br{right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(20px + env(safe-area-inset-bottom,0px));--s:112px}
.rg3 .mid{position:absolute;left:50%;bottom:calc(32px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);display:flex;gap:20px;align-items:flex-end} .rg3 .mid .rb{position:relative;--s:74px}
.rg3 .pz{right:calc(24px + 204px*var(--u));top:calc(12px + env(safe-area-inset-top,0px));--s:58px} .rg3 .pen{animation:rgp 1s infinite} @keyframes rgp{50%{filter:brightness(1.6) drop-shadow(0 0 14px #ff5a4a)}}
.rg3 .cam{position:absolute;right:calc(146px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));width:60px;height:clamp(150px,25vh,220px);display:flex;flex-direction:column;align-items:center;padding:5px 0 6px} .rg3 .cam img{width:42px;height:42px;flex:none;pointer-events:none} .rg3 .cam .tr{position:relative;flex:1;width:60px;margin-top:4px;touch-action:none;cursor:ns-resize} .rg3 .cam .tr::before{content:"";position:absolute;left:50%;top:6px;bottom:6px;width:8px;margin-left:-4px;border-radius:5px;background:linear-gradient(#9fd0ff,#3f7fc4 60%,#1b3c78);box-shadow:inset 0 0 0 1px rgba(255,255,255,.4)} .rg3 .cam .kn{position:absolute;left:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff2c0,#e8c372 55%,#a97a24);box-shadow:0 2px 7px rgba(0,0,0,.55),inset 0 0 0 2px rgba(255,255,255,.55)}
.rg3 .camn{position:absolute;right:calc(216px + env(safe-area-inset-right,0px));bottom:calc(30px + env(safe-area-inset-bottom,0px));padding:7px 14px;font-size:17px;font-weight:800;opacity:0;transition:opacity .3s;white-space:nowrap} .rg3 .camn.on{opacity:1}
.rg3 .msg{position:absolute;left:50%;top:calc(var(--mt,17%));transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:9px;width:min(92%,680px)} .rg3 .msg div{padding:10px 20px;font-size:20px;font-weight:800;text-align:center;line-height:1.28;animation:rgin .28s ease;max-width:100%} .rg3 .msg div small{display:block;font-size:16px;font-weight:600;opacity:.92;margin-top:2px} .rg3 .msg div.r{background:rgba(158,22,22,.88);border-color:#ffb1a3} .rg3 .msg div.g{background:rgba(14,98,54,.86);border-color:#a9f0c4} .rg3 .msg div.out{opacity:0;transition:opacity .35s} @keyframes rgin{from{opacity:0;transform:translateY(-12px)}}
.rg3 .big{position:absolute;left:0;right:0;top:26%;text-align:center;font-weight:800;font-size:clamp(84px,19vmin,190px);line-height:1;color:#fff;text-shadow:0 4px 0 rgba(7,22,48,.55),0 8px 34px rgba(0,0,0,.6);pointer-events:none} .rg3 .big small{display:block;font-size:clamp(20px,3.6vmin,32px);font-weight:800;margin-bottom:6px} .rg3 .big.go{color:var(--gold2);animation:rggo 1.5s ease forwards} @keyframes rggo{0%{transform:scale(.55);opacity:0}18%{transform:scale(1.1);opacity:1}70%{opacity:1}100%{transform:scale(1.22);opacity:0}}
.rg3 .tag{position:absolute;left:0;top:0;pointer-events:none;will-change:transform;text-align:center;font-weight:800} .rg3 .tag b{display:flex;align-items:center;justify-content:center;width:46px;height:46px;margin:0 auto;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#ff5a12;box-shadow:0 0 0 3px #fff,0 4px 10px rgba(0,0,0,.45)} .rg3 .tag b i{transform:rotate(45deg);font-style:normal;font-size:22px} .rg3 .tag b.c{background:#1552c8} .rg3 .tag b.r{background:#e0a800} .rg3 .tag span{display:block;margin-top:9px;font-size:16px;text-shadow:0 1px 3px #000,0 0 9px #000;white-space:nowrap} .rg3 .tag.edge b{border-radius:50%;transform:none} .rg3 .tag.edge b i{transform:none} .rg3 .tag .ar{position:absolute;left:50%;top:23px;width:0;height:0} .rg3 .tag .ar::after{content:"";position:absolute;left:30px;top:-11px;border:11px solid transparent;border-left:16px solid #fff;border-right:0}
.rg3 .nm{position:absolute;left:0;top:0;pointer-events:none;font-size:14px;font-weight:800;white-space:nowrap;text-shadow:0 1px 3px #000,0 0 7px rgba(0,0,0,.9);opacity:.95} .rg3 .nm i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px} .rg3 .nm.hail{font-size:20px;color:#fff;background:#b3201b;border:2px solid #fff;border-radius:14px;padding:4px 12px;text-shadow:none;opacity:1}
.rg3 .sel{position:absolute;left:0;top:0;pointer-events:none;width:0;height:0} .rg3 .sel::after{content:"";position:absolute;left:-10px;top:-14px;border:10px solid transparent;border-top:14px solid var(--gold2);border-bottom:0;filter:drop-shadow(0 2px 3px rgba(0,0,0,.6))}
/* --- lapok --- */
.rg3 .scr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(66px + env(safe-area-inset-top,0px)) 14px calc(14px + env(safe-area-inset-bottom,0px));opacity:0;transition:opacity .3s;pointer-events:none} .rg3 .scr.on{opacity:1;pointer-events:auto} .rg3 .scr.sh{background:radial-gradient(120% 90% at 50% 40%,rgba(4,14,34,.38),rgba(4,14,34,.80))}
.rg3 .pan{width:min(100%,var(--w,760px));max-height:100%;display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(10,30,66,.95),rgba(6,19,43,.96));border:1.5px solid var(--line);border-radius:22px;box-shadow:0 20px 60px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.10);overflow:hidden} .rg3 .pan>h2{margin:0;padding:15px 20px 12px;font-size:clamp(22px,3.3vmin,30px);font-weight:800;line-height:1.15;color:var(--gold2);display:flex;align-items:center;gap:12px;border-bottom:1px solid rgba(232,195,114,.28)} .rg3 .pan>h2 small{margin-left:auto;font-size:16px;font-weight:700;color:#cfe0f5;text-align:right} .rg3 .bd{padding:14px 18px;overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;flex:1;min-height:0} .rg3 .ft{padding:12px 16px 15px;display:flex;flex-wrap:wrap;gap:11px;justify-content:center;border-top:1px solid rgba(232,195,114,.28)}
.rg3 .btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:54px;padding:10px 26px;border-radius:999px;font-size:19px;font-weight:800;line-height:1.1;text-align:center;transition:transform .1s,filter .12s} .rg3 .btn:active{transform:scale(.96)} .rg3 .btn:hover{filter:brightness(1.08)} .rg3 .btn.go{color:#0d2450;background:linear-gradient(#ffeaa9,#f1c95f 48%,#d49d2e);box-shadow:0 5px 16px rgba(0,0,0,.4),inset 0 0 0 2px rgba(255,255,255,.55)} .rg3 .btn.na{color:#fff;background:linear-gradient(#24508f,#143364);box-shadow:0 5px 16px rgba(0,0,0,.35),inset 0 0 0 2px var(--line)} .rg3 .btn.sm{min-height:44px;font-size:16px;padding:7px 18px} .rg3 .btn[disabled]{opacity:.45;pointer-events:none}
.rg3 .ttl{justify-content:flex-end;background-size:cover;background-position:center;padding-bottom:calc(26px + env(safe-area-inset-bottom,0px))} .rg3 .ttl .bx{display:flex;flex-direction:column;align-items:center;gap:12px;width:min(100%,470px)} .rg3 .ttl .bx .btn{width:100%} .rg3 .ttl .bx .row{display:grid;grid-template-columns:1fr 1fr;gap:11px;width:100%} .rg3 .ttl .bx .btn.big1{min-height:66px;font-size:24px} .rg3 .ttl .who{display:flex;align-items:center;gap:12px;padding:7px 18px 7px 8px;font-size:18px;font-weight:800} .rg3 .face{width:52px;height:52px;border-radius:50%;background:#173b73 center/cover;box-shadow:0 0 0 2.5px var(--gold);display:flex;align-items:center;justify-content:center;font-size:24px;flex:none;overflow:hidden}
.rg3 .load{position:absolute;left:50%;bottom:calc(48px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:min(76%,380px);text-align:center;font-weight:800;font-size:18px;text-shadow:0 2px 6px #000} .rg3 .load div{height:12px;margin-top:9px;border-radius:9px;background:rgba(7,22,48,.75);box-shadow:inset 0 0 0 1.5px var(--line);overflow:hidden} .rg3 .load div b{display:block;height:100%;width:0;background:linear-gradient(90deg,#d49d2e,#ffeaa9);transition:width .25s}
.rg3 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(212px,1fr));gap:12px} .rg3 .cc{position:relative;text-align:left;border-radius:15px;overflow:hidden;background:#0c2348;box-shadow:inset 0 0 0 1.5px rgba(232,195,114,.38);display:flex;flex-direction:column;transition:transform .12s} .rg3 .cc:hover{transform:translateY(-2px);filter:brightness(1.08)} .rg3 .cc.sel1{box-shadow:inset 0 0 0 3px var(--gold2)} .rg3 .cc .im{height:86px;background-size:cover;background-position:50% 100%;position:relative} .rg3 .cc .im i{position:absolute;inset:0;background-repeat:no-repeat;background-position:50% calc(100% - 13px);background-size:112% auto} .rg3 .cc .im::after{content:"";position:absolute;left:0;right:0;bottom:0;height:14px;background:linear-gradient(rgba(20,110,130,.9),rgba(10,70,92,.95))} .rg3 .cc .tx{padding:7px 11px 10px;display:grid;grid-template-columns:1fr 46px;gap:2px 6px;align-items:center} .rg3 .cc b{font-size:18px;font-weight:800;line-height:1.15} .rg3 .cc small{font-size:14px;font-weight:600;opacity:.88;line-height:1.3;grid-column:1} .rg3 .cc small.w{grid-column:1/3} .rg3 .cc svg{grid-column:2;grid-row:1/3;width:46px;height:46px} .rg3 .cc .md{position:absolute;right:7px;top:5px;height:54px;filter:drop-shadow(0 2px 5px rgba(0,0,0,.6))} .rg3 .cc .nr{position:absolute;left:8px;top:7px;min-width:30px;height:30px;border-radius:15px;padding:0 8px;background:rgba(7,22,48,.86);box-shadow:inset 0 0 0 1.5px var(--gold);font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:center}
.rg3 .seg{display:flex;flex-wrap:wrap;gap:8px} .rg3 .seg button{flex:1 1 auto;min-height:50px;padding:8px 14px;border-radius:14px;font-size:17px;font-weight:800;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.22);line-height:1.15} .rg3 .seg button small{display:block;font-size:13.5px;font-weight:600;opacity:.88;margin-top:2px} .rg3 .seg button.on{background:linear-gradient(#ffeaa9,#e0b04a);color:#0d2450;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6)} .rg3 .fl{margin:0 0 15px} .rg3 .fl>label{display:block;font-size:17px;font-weight:800;color:var(--gold2);margin-bottom:7px}
.rg3 .brf{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,1fr);gap:18px;align-items:start} .rg3 .brf svg.mp{width:100%;height:auto;max-height:52vh;background:linear-gradient(#1a7f92,#0e5a70);border-radius:16px;box-shadow:inset 0 0 0 1.5px var(--line)} .rg3 .brf h3{margin:0 0 6px;font-size:21px;font-weight:800} .rg3 .brf p{margin:0 0 10px;font-size:17px;line-height:1.42} .rg3 .brf ol{margin:0 0 12px;padding:0;list-style:none;font-size:17px;font-weight:600;line-height:1.36} .rg3 .brf ol li{display:flex;align-items:center;gap:10px;padding:4px 0} .rg3 .brf ol i{flex:none;width:28px;height:28px;border-radius:50%;background:#ff5a12;color:#fff;font-style:normal;font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #fff} .rg3 .brf ol i.c{background:#1552c8} .rg3 .brf h4{margin:0 0 7px;font-size:17px;font-weight:800;color:var(--gold2)} .rg3 .seq{display:flex;flex-wrap:wrap;align-items:center;gap:5px 6px;margin:0 0 13px} .rg3 .seq i{min-width:32px;height:32px;padding:0 5px;border-radius:16px;background:#ff5a12;box-shadow:0 0 0 2px #fff;color:#fff;font:800 17px Manrope,Arial,sans-serif;display:flex;align-items:center;justify-content:center} .rg3 .seq i.c{background:#1552c8} .rg3 .seq u{text-decoration:none;font-size:22px;line-height:1;opacity:.8} .rg3 .seq em{font-style:normal;font-size:15px;font-weight:700;margin-left:-1px} .rg3 .chips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 10px} .rg3 .chips span{padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.10);box-shadow:inset 0 0 0 1px rgba(255,255,255,.22);font-size:15.5px;font-weight:700}
.rg3 table{width:100%;border-collapse:collapse;font-size:18px;font-weight:700} .rg3 td,.rg3 th{padding:7px 8px;text-align:left;border-bottom:1px solid rgba(255,255,255,.12);white-space:nowrap} .rg3 th{font-size:14.5px;opacity:.75;font-weight:700} .rg3 td.n,.rg3 th.n{text-align:right;font-variant-numeric:tabular-nums} .rg3 tr.me td{background:rgba(232,195,114,.22)} .rg3 td .dot{display:inline-block;width:13px;height:13px;border-radius:50%;margin-right:9px;box-shadow:0 0 0 1.5px rgba(255,255,255,.7);vertical-align:-1px} .rg3 td img.mm{height:32px;vertical-align:middle;margin:-4px 0} .rg3 td .f2{display:inline-block;width:34px;height:34px;border-radius:50%;background:#173b73 center/cover;box-shadow:0 0 0 2px var(--gold);vertical-align:middle;margin:-5px 9px -5px 0;text-align:center;line-height:34px;font-size:17px}
.rg3 .rl{display:grid;gap:10px} .rg3 .rl div{padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);font-size:16.5px;line-height:1.42} .rg3 .rl b{color:var(--gold2)}
.rg3 .tour{padding:0;display:block} .rg3 .tour .ring{position:absolute;box-shadow:0 0 0 4px var(--gold2),0 0 0 9999px rgba(4,14,34,.62),0 0 30px 8px rgba(255,223,150,.55)} .rg3 .cert{gap:14px;background:rgba(4,14,34,.90)} .rg3 .cert img.ck{max-width:100%;max-height:calc(100% - 78px);border-radius:8px;box-shadow:0 12px 50px rgba(0,0,0,.6)} .rg3 .cert .ft{border:0;padding:0}
.rg3 input.nmv{width:100%;min-height:56px;border-radius:14px;border:2px solid var(--line);background:rgba(255,255,255,.95);color:#0d2450;font:800 22px Manrope,Arial,sans-serif;padding:8px 16px;user-select:text;-webkit-user-select:text}
.rg3 .pf{display:flex;gap:20px;align-items:center;margin-bottom:14px} .rg3 .pf .face{width:132px;height:132px;font-size:54px}
@media (max-height:700px){.rg3{--u:.8} .rg3 .wtx .hidem{display:none}}
@media (max-width:760px){.rg3{--u:.66} .rg3 .lst{display:none} .rg3 .pos{min-width:0;padding:7px 11px 8px;left:10px} .rg3 .pos .pl{font-size:31px} .rg3 .pos .pn{font-size:16px} .rg3 .pos .tm{font-size:19px;margin-left:12px} .rg3 .pos .nx{font-size:15px} .rg3 .pos .nx small{display:none} .rg3 .bl,.rg3 .br{--s:98px} .rg3 .mid{gap:11px;bottom:calc(40px + env(safe-area-inset-bottom,0px))} .rg3 .mid .rb{--s:60px} .rg3 .mid .rb span{font-size:13px} .rg3 .wind,.rg3 .wtx,.rg3 .map{right:8px} .rg3 .wtx{padding:4px 3px 5px} .rg3 .wtx .w1{font-size:15.5px} .rg3 .wtx .w1 small{display:block;margin:0;font-size:13.5px} .rg3 .wtx .w2{gap:2px;margin-top:2px} .rg3 .wtx .w2 b{font-size:25px} .rg3 .wtx .w2 div{font-size:13px} .rg3 .map{top:calc(116px + 204px*var(--u) + env(safe-area-inset-top,0px))} .rg3 .pz{--s:46px;right:calc(16px + 204px*var(--u))} .rg3 .msg div{font-size:17.5px;padding:9px 15px} .rg3 .msg div small{font-size:15px} .rg3 .msg{--mt:0;top:calc(var(--top,64px) + 104px);left:10px;right:152px;transform:none;width:auto;align-items:flex-start} .rg3 .msg div{text-align:left} .rg3 .brf{grid-template-columns:1fr;gap:12px} .rg3 .brf svg.mp{max-height:34vh} .rg3 .grid{grid-template-columns:1fr 1fr;gap:10px} .rg3 .cc .im{height:66px} .rg3 .cc b{font-size:16.5px} .rg3 .cc .tx{padding:6px 9px 8px;grid-template-columns:1fr 36px} .rg3 .cc svg{width:36px;height:40px} .rg3 .cc small{font-size:13.5px} .rg3 table{font-size:16.5px} .rg3 td,.rg3 th{padding:7px 5px} .rg3 .bd{padding:12px 13px} .rg3 .btn{font-size:18px;padding:9px 20px} .rg3 .cam{right:14px;bottom:calc(130px + env(safe-area-inset-bottom,0px));width:56px;height:clamp(130px,21vh,190px)} .rg3 .camn{right:80px;bottom:calc(200px + env(safe-area-inset-bottom,0px))} .rg3 .pf .face{width:104px;height:104px} .rg3 .hidem{display:none}}
@media (max-height:520px){.rg3{--u:.60} .rg3 .wtx{padding:4px 3px 5px} .rg3 .wtx .w1{font-size:15px} .rg3 .wtx .w1 small{display:block;margin:0;font-size:13.5px} .rg3 .wtx .w2{gap:2px;margin-top:2px} .rg3 .wtx .w2 b{font-size:25px} .rg3 .wtx .w2 div{font-size:13px} .rg3 .wtx .hidem{display:none} .rg3 .ttl{background-position:50% 0!important} .rg3 .lst{display:none} .rg3 .map{right:calc(22px + 204px*var(--u) + 60px);top:calc(10px + env(safe-area-inset-top,0px));width:120px;height:112px} .rg3 .pz{right:calc(16px + 204px*var(--u));--s:46px} .rg3 .bl,.rg3 .br{--s:92px} .rg3 .mid .rb{--s:56px} .rg3 .cam{right:calc(118px + env(safe-area-inset-right,0px));bottom:12px;height:138px} .rg3 .camn{right:calc(186px + env(safe-area-inset-right,0px));bottom:70px} .rg3 .msg{--mt:0;top:calc(var(--top,60px) + 6px)} .rg3 .scr{padding-top:12px} .rg3 .pan>h2{padding:9px 16px 7px;font-size:20px} .rg3 .pan>h2{padding-left:120px} .rg3 .brf{grid-template-columns:1fr 1fr} .rg3 .ft{padding:7px 12px 9px} .rg3 .btn{min-height:44px;font-size:17px} .rg3 .ttl .bx{width:min(100%,640px)} .rg3 .ttl .bx .row{grid-template-columns:repeat(4,1fr)} .rg3 .ttl .bx .row .btn{font-size:15px;padding:6px 8px} .rg3 .ttl .who{display:none} .rg3 .ttl .bx .btn.big1{min-height:52px;font-size:20px}}
`;var k=s=>{try{return window.ZI18N&&ZI18N.lang!=="hu"&&ZI18N.t?ZI18N.t(s):s}catch{return s}},qi={10:["Ellentétes csapáson","A balcsapáson haladó hajó tér ki a jobbcsapáson haladó elől."],11:["Azonos csapáson, fedésben","A szél felőli hajó tér ki a szél alatti elől."],12:["Azonos csapáson, fedés nélkül","A hátul haladó hajó tér ki az előtte haladó elől."],13:["Fordulás közben","Aki átfordul a szélen, az új csapáson élesre érésig mindenki elől kitér."],15:["Útjog szerzése","Aki most szerezte meg az útjogot, először helyet ad a másiknak a kitérésre."],16:["Irányváltoztatás","Az útjogos hajó sem fordulhat rá a másikra úgy, hogy az ne tudjon kitérni."],18:["Hely a bójánál","A bója 3 hajóhosszas körzetében a külső vagy hátsó hajó helyet ad a belsőnek."],21:["Büntetőforduló, korai rajt","Aki büntetőfordulót tesz vagy korai rajt után visszatér, kitér a többiek elől."],23:["Befutás után","Aki már befutott, nem zavarhatja a még versenyzőket."],28:["A pálya teljesítése","Minden bóját sorrendben, a megadott oldalról teljesen meg kell kerülni. Aki hibázik, visszamehet és kijavíthatja, de a befutója csak így érvényes."],31:["A bója érintése","A bójához és a zsűrihajóhoz nem szabad hozzáérni."]},eh={10:"Jobbcsapás!",11:"Szél alatt vagyok!",12:"Elöl vagyok!",13:"Még fordulsz, térj ki!",15:"Helyet kérek!",16:"Tartsd az irányt!",18:"Helyet a bójánál!",21:"Térj ki!",23:"Térj ki!"},kd=(s,t,e)=>s<30?["Szélben állsz!","Fordulj ki a szélből!"]:s<56?["Cirkálás",t>0?"jobbcsapás":"balcsapás"]:s<78?["Éles félszél",t>0?"jobbcsapás":"balcsapás"]:s<104?["Félszél",t>0?"jobbcsapás":"balcsapás"]:s<150?["Raum",t>0?"jobbcsapás":"balcsapás"]:["Hátszél",t>0?"jobbcsapás":"balcsapás"];function sv(s,t,e,i){let n=c=>c.toFixed(1),r=[{p:t([0,0]),r:0}],a={};s.route.forEach(c=>{let h=t([c.x,c.z]);if(c.m){let u=a[c.m.i]=(a[c.m.i]||0)+1;r.push({p:h,r:(e+i*(u-1))*c.s,m:1})}else r.push({p:h,r:0})});let o=[];for(let c=0;c<r.length-1;c++){let h=r[c],u=r[c+1],d=u.p[0]-h.p[0],f=u.p[1]-h.p[1],m=Math.hypot(d,f),p=Math.atan2(f,d)+Math.asin(tt((h.r-u.r)/m,-1,1)),g=-Math.sin(p),_=Math.cos(p);o.push([h.p[0]+g*h.r,h.p[1]+_*h.r,u.p[0]+g*u.r,u.p[1]+_*u.r])}let l=`M${n(o[0][0])} ${n(o[0][1])}`;return o.forEach((c,h)=>{l+=`L${n(c[2])} ${n(c[3])}`;let u=r[h+1],d=o[h+1];if(d)if(u.r){let f=u.p,m=Math.atan2(c[3]-f[1],c[2]-f[0]),x=Math.atan2(d[1]-f[1],d[0]-f[0]),p=(m-x)%oe;p<0&&(p+=oe),l+=`A${n(Math.abs(u.r))} ${n(Math.abs(u.r))} 0 ${p>Math.PI?1:0} ${u.r>0?0:1} ${n(d[0])} ${n(d[1])}`}else l+=`L${n(d[0])} ${n(d[1])}`}),{d:l,seg:o}}function ih(s,t,e){let i=Yo(s,e||12),n=Math.cos(-i.ax),r=Math.sin(-i.ax),a=A=>[A[0]*n-A[1]*r,A[0]*r+A[1]*n],o=A=>A.toFixed(1),{d:l,seg:c}=sv(i,a,t?15:17,t?5:0),h=a([i.start.a.x,i.start.a.z]),u=a([i.start.b.x,i.start.b.z]),d=a([i.finish.a.x,i.finish.a.z]),f=a([i.finish.b.x,i.finish.b.z]),m=i.marks.map(A=>a([A.x,A.z])),x=1e9,p=-1e9,g=1e9,_=-1e9;for(let A of[h,u,d,f,...m])x=Math.min(x,A[0]),p=Math.max(p,A[0]),g=Math.min(g,A[1]),_=Math.max(_,A[1]);let S=t?34:26;x-=S,p+=S,g-=t?74:26,_+=t?24:10;let y=p-x,w=_-g,M='font-family="Manrope,Arial,sans-serif" font-weight="800" fill="#fff"',v='stroke="#0b3f52" stroke-width="3.6" paint-order="stroke"',b=`<svg class="${t?"mp":"mi"}" viewBox="${o(x)} ${o(g)} ${o(y)} ${o(w)}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path d="${l}" fill="none" stroke="#fff" stroke-opacity="${t?.95:.85}" stroke-width="${t?3:6}" stroke-linejoin="round" stroke-linecap="round"/>`,R=(A,L,C)=>`<line x1="${o(A[0])}" y1="${o(A[1])}" x2="${o(L[0])}" y2="${o(L[1])}" stroke="${C}" stroke-width="${t?3.5:7}" ${t?'stroke-dasharray="6 4"':""}/>`;if(b+=R(h,u,"#ffd21a")+R(d,f,"#8fb8ff"),t){c.forEach(C=>{let P=Math.hypot(C[2]-C[0],C[3]-C[1]);if(P<26)return;let N=Math.atan2(C[3]-C[1],C[2]-C[0])/pt;for(let O of P>130?[.34,.72]:[.54])b+=`<path d="M-7 -6.500L8 0L-7 6.500L-3.500 0z" fill="#ffdf96" stroke="#0d2450" stroke-width="1.1" transform="translate(${o(et(C[0],C[2],O))} ${o(et(C[1],C[3],O))}) rotate(${o(N)})"/>`});let A=C=>`<path d="M0 -11C5 -6 5.500 3 4.500 10H-4.500C-5.500 3 -5 -6 0 -11z" fill="#fff" stroke="#12295c" stroke-width="1.3" transform="translate(${o(C[0])} ${o(C[1])})"/>`,L=(C,P,N)=>{let O=Math.hypot(P[0]-C[0],P[1]-C[1]);return[P[0]+(P[0]-C[0])/O*N,P[1]+(P[1]-C[1])/O*N]};b+=`<circle cx="${o(h[0])}" cy="${o(h[1])}" r="5" fill="#ffd21a" stroke="#fff" stroke-width="1.5"/>`+A(L(h,u,6))+`<circle cx="${o(d[0])}" cy="${o(d[1])}" r="5" fill="#1552c8" stroke="#fff" stroke-width="1.5"/>`+A(L(d,f,Math.abs(f[1]-d[1])>20?12:6)),b+=`<text x="${o((h[0]+u[0])/2)}" y="${o(h[1]+18)}" text-anchor="middle" font-size="15" ${M} ${v}>${k("RAJT")}</text>`;{let C=Math.abs(f[1]-d[1])>20,P=C?Math.max(d[0],f[0])+10:(d[0]+f[0])/2,N=C?(d[1]+f[1])/2+5:i.finish.up?d[1]-9:d[1]+19;b+=`<text x="${o(P)}" y="${o(N)}" text-anchor="${C?"start":"middle"}" font-size="15" ${M} ${v}>${k("CÉL")}</text>`}b+=`<g transform="translate(${o(x+26)} ${o(g+30)})"><path d="M0 24L-10 8H-4V-16H4V8H10Z" fill="#9fe3ff" stroke="#0b3f52" stroke-width="1.5"/><text x="17" y="6" font-size="15" ${M} ${v}>${k("szél")}</text></g>`}return i.marks.forEach((A,L)=>{let C=m[L];b+=`<circle cx="${o(C[0])}" cy="${o(C[1])}" r="${t?10.5:12}" fill="#ff5a12" stroke="#fff" stroke-width="${t?2:3.5}"/>`,t&&(b+=`<text x="${o(C[0])}" y="${o(C[1]+4.5)}" text-anchor="middle" font-size="${A.n.length>1?11:13}" ${M}>${A.n}</text>`)}),b+"</svg>"}var dn=(s,t)=>`<svg class="ic" viewBox="0 0 24 24" fill="${t?"currentColor":"none"}" stroke="${t?"none":"currentColor"}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,ai={szel:dn('<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 13.5h15.5a2.8 2.8 0 1 1-2.8 2.8"/><path d="M3 18h7"/>'),hajo:dn('<path d="M11 2.5v15H3.2C6.5 13 9.4 8 11 2.5zM13 6c3.6 3 6 7 7 11.5h-7zM2.5 19.5h19c-.8 1.6-2 2.4-3.8 2.4H6.6c-1.900 0-3.200-.8-4.100-2.400z"/>',1),cel:dn('<path d="M5 22V3M5 4h14v10H5M9.700 4v10M14.300 4v10M5 9h14"/>'),kapu:dn('<path d="M12 3v15M6.500 13L12 18.500 17.500 13M4 3v4M20 3v4"/>'),play:dn('<path d="M7 4.200v15.600c0 .8.900 1.300 1.600.900l12-7.800c.6-.4.6-1.300 0-1.700l-12-7.800C7.900 2.900 7 3.400 7 4.200z"/>',1),ujra:dn('<path d="M20 12a8 8 0 1 1-2.600-5.900M20.500 3v4.500H16"/>'),le:dn('<path d="M12 3v12M6.500 10L12 15.500 17.500 10M4 20.500h16"/>'),nyomt:dn('<path d="M7 8V3h10v5M7 17H4.500A1.500 1.500 0 0 1 3 15.500v-6A1.500 1.500 0 0 1 4.500 8h15A1.500 1.500 0 0 1 21 9.500v6a1.500 1.500 0 0 1-1.500 1.500H17M7 14h10v7H7z"/>'),erem:dn('<circle cx="12" cy="15.500" r="5.500"/><path d="M9 10.500L5.500 3h4L12 8l2.500-5h4L15 10.500"/>'),arc:dn('<circle cx="12" cy="8" r="4.300"/><path d="M3.500 21c.6-5 4-7.300 8.500-7.300s7.900 2.300 8.500 7.300"/>')};function Od(s,t,e){let i=t.me,n=s.width,r=s.getContext("2d"),a=n/400,o=200;r.setTransform(a,0,0,a,0,0),r.clearRect(0,0,400,400);let l=(x,p)=>[o+Math.sin(x)*p,o-Math.cos(x)*p],c=(x,p,g,_,S)=>{r.beginPath(),r.arc(o,o,g,Math.min(x,p)-Math.PI/2,Math.max(x,p)-Math.PI/2),r.lineWidth=_,r.strokeStyle=S,r.lineCap="round",r.stroke()},h=e.nav,u=e.twa,d=Yt(h.brg-i.h),f=Yt(h.rec-i.h);if(r.beginPath(),r.moveTo(o,o),r.arc(o,o,128,u-36*pt-Math.PI/2,u+36*pt-Math.PI/2),r.closePath(),r.fillStyle="rgba(255,86,70,.20)",r.fill(),e.help&&Math.abs(f)>5*pt){c(0,f,139,10,"rgba(99,224,138,.95)");let x=l(f,139),p=f+(f>0?1:-1)*Math.PI/2;r.save(),r.translate(x[0],x[1]),r.rotate(p),r.beginPath(),r.moveTo(0,-17),r.lineTo(12,7),r.lineTo(-12,7),r.closePath(),r.fillStyle="#63e08a",r.fill(),r.restore()}else e.help&&c(-6*pt,6*pt,139,10,"rgba(99,224,138,.95)");for(let x of[he,-he,js,-js]){let p=u+x,g=l(p,118),_=l(p,134);r.beginPath(),r.moveTo(...g),r.lineTo(..._),r.lineWidth=6,r.lineCap="round",r.strokeStyle="#ffdf96",r.stroke()}r.save(),r.translate(o,o+8),r.scale(1.62,1.62),r.rotate(0),r.beginPath(),r.moveTo(0,-52),r.bezierCurveTo(17,-28,20,4,15,40),r.lineTo(-15,40),r.bezierCurveTo(-20,4,-17,-28,0,-52),r.fillStyle="rgba(255,255,255,.94)",r.fill(),r.lineWidth=2.5,r.strokeStyle="#7ea6d8",r.stroke();let m=i.boom;r.save(),r.translate(0,-14),r.rotate(m),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(-i.side*12,22,0,50),r.lineWidth=6,r.strokeStyle="#d3202c",r.stroke(),r.restore(),i.sp>.5&&(r.beginPath(),r.ellipse(-i.side*-4,-50,20,11,0,Math.PI,0),r.lineWidth=4,r.strokeStyle="#ffffff",r.stroke()),r.restore();{r.save(),r.translate(o,o),r.rotate(u);let x=tt(i.tws/14,.7,1.35);r.beginPath(),r.moveTo(0,-78),r.lineTo(-19*x,-112),r.lineTo(-8*x,-112),r.lineTo(-8*x,-152),r.lineTo(8*x,-152),r.lineTo(8*x,-112),r.lineTo(19*x,-112),r.closePath();let p=r.createLinearGradient(0,-152,0,-78);p.addColorStop(0,"#c8f3ff"),p.addColorStop(1,"#33b4f0"),r.lineJoin="round",r.lineWidth=11,r.strokeStyle="rgba(60,190,255,.28)",r.stroke(),r.fillStyle=p,r.fill(),r.lineWidth=2.5,r.strokeStyle="#06264d",r.stroke(),r.restore()}{let x=l(d,163);r.beginPath(),r.arc(x[0],x[1],19,0,oe),r.fillStyle=e.mk.c,r.fill(),r.lineWidth=3.5,r.strokeStyle="#fff",r.stroke(),r.fillStyle="#fff",r.font=`800 ${e.mk.t.length>1?18:22}px Manrope,Arial,sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(e.mk.t,x[0],x[1]+1.5)}}function Bd(s,t,e,i,n,r){let a=t.C,o=s.getContext("2d"),l=s.width,c=s.height,h=Math.cos(-a.ax),u=Math.sin(-a.ax);if(!s._b){let v=1e9,b=-1e9,R=1e9,A=-1e9,L=(C,P)=>{let N=C*h-P*u,O=C*u+P*h;v=Math.min(v,N),b=Math.max(b,N),R=Math.min(R,O),A=Math.max(A,O)};[...a.marks,a.start.a,a.start.b,a.finish.a,a.finish.b].forEach(C=>L(C.x,C.z)),v-=34,b+=34,R-=34,A+=40,s._b=[v,b,R,A]}let[d,f,m,x]=s._b,p=Math.min(l/(f-d),c/(x-m)),g=(l-(f-d)*p)/2,_=(c-(x-m)*p)/2,S=(v,b)=>[g+(v*h-b*u-d)*p,_+(v*u+b*h-m)*p],y=l/200;if(o.clearRect(0,0,l,c),e&&n){s._g||(s._g=document.createElement("canvas"),s._g.width=s._g.height=i,s._i=s._g.getContext("2d").createImageData(i,i));let v=s._i.data;for(let L=0;L<i*i;L++){let C=(e[L*4]-128)/127,P=Math.abs(C);v[L*4]=C>0?6:190,v[L*4+1]=C>0?44:232,v[L*4+2]=C>0?110:240,v[L*4+3]=Math.min(255,P*300)}s._g.getContext("2d").putImageData(s._i,0,0),o.save();let b=S(n[0],n[1]),R=S(n[2],n[1]),A=S(n[0],n[3]);o.setTransform((R[0]-b[0])/i,(R[1]-b[1])/i,(A[0]-b[0])/i,(A[1]-b[1])/i,b[0],b[1]),o.imageSmoothingEnabled=!0,o.drawImage(s._g,0,0),o.restore()}let w=(v,b,R,A)=>{let L=S(v.x,v.z),C=S(b.x,b.z);o.beginPath(),o.moveTo(...L),o.lineTo(...C),o.lineWidth=A*y,o.strokeStyle=R,o.stroke()};r.started?w(a.start.a,a.start.b,"rgba(255,210,26,.35)",1.6):w(a.start.a,a.start.b,"#ffd21a",2.6),w(a.finish.a,a.finish.b,"#8fb8ff",2.6);{let v=r.nav;if(v&&v.q){let b=S(t.me.x,t.me.z),R=S(v.q.x,v.q.z);o.setLineDash([4*y,4*y]),o.beginPath(),o.moveTo(...b),o.lineTo(...R),o.lineWidth=1.6*y,o.strokeStyle="rgba(255,255,255,.6)",o.stroke(),o.setLineDash([])}}for(let v of t.cb){let b=S(v.x,v.z);o.save(),o.translate(b[0],b[1]),o.fillStyle="#ffffff",o.beginPath(),o.moveTo(0,-5*y),o.lineTo(2.4*y,0),o.lineTo(2.2*y,4*y),o.lineTo(-2.2*y,4*y),o.lineTo(-2.4*y,0),o.closePath(),o.fill(),o.restore()}t.marks.forEach(v=>{let b=S(v.x,v.z),R=r.nx===v.i;o.beginPath(),o.arc(b[0],b[1],(R?8.5:6.5)*y,0,oe),o.fillStyle="#ff5a12",o.fill(),o.lineWidth=(R?2.4:1.4)*y,o.strokeStyle=R?"#ffdf96":"#fff",o.stroke(),o.fillStyle="#fff",o.font=`800 ${(v.n.length>1?8:10)*y}px Manrope,Arial,sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(v.n,b[0],b[1]+.7*y)});let M=(v,b)=>{let R=S(v.x,v.z),A=v.h-a.ax;o.save(),o.translate(R[0],R[1]),o.rotate(A),o.beginPath(),o.moveTo(0,-b*1.5),o.lineTo(b*.85,b),o.lineTo(-b*.85,b),o.closePath(),o.fillStyle=v.look.c,o.fill(),o.lineWidth=(v.me?1.8:1)*y,o.strokeStyle=v.me?"#fff":"rgba(0,0,0,.55)",o.stroke(),o.restore()};for(let v of t.boats)!v.me&&!v.gone&&M(v,4.2*y);M(t.me,6.6*y),o.save(),o.translate(15*y,17*y),o.rotate(t.W.dir-a.ax),o.beginPath(),o.moveTo(0,10*y),o.lineTo(-6*y,1*y),o.lineTo(-2.2*y,1*y),o.lineTo(-2.2*y,-10*y),o.lineTo(2.2*y,-10*y),o.lineTo(2.2*y,1*y),o.lineTo(6*y,1*y),o.closePath(),o.fillStyle="#9fe3ff",o.fill(),o.lineWidth=y,o.strokeStyle="#06264d",o.stroke(),o.restore()}var nh="zephyr-regatta3d",Hd={v:1,name:"",set:{lv:"sz",n:12,tod:"palya",snd:1,mus:1,help:1,q:"auto",hgt:.3},best:{},med:{},cup:{},rec:[],last:0,runs:0},ul=class{constructor(){let t=null;try{t=JSON.parse(localStorage.getItem(nh))}catch{}this.d=Object.assign({},Hd,t||{}),this.d.set=Object.assign({},Hd.set,this.d.set||{})}save(){try{localStorage.setItem(nh,JSON.stringify(this.d))}catch{try{this.d.rec.forEach(e=>delete e.a),localStorage.setItem(nh,JSON.stringify(this.d))}catch{}}}add(t){let e=this.d,i=t.c,n={},r=e.rec.filter(o=>o.c===i&&o.lv===t.lv).sort((o,l)=>o.t-l.t);n.rank=r.filter(o=>o.t<t.t).length+1,n.record=n.rank===1,e.rec.push(t);let a={};return e.rec=e.rec.sort((o,l)=>o.t-l.t).filter(o=>{let l=o.c+"|"+o.lv;return a[l]=(a[l]||0)+1,a[l]<=10}),t.pl<=3&&(!e.med[i]||t.pl<e.med[i])&&(e.med[i]=t.pl,n.newMed=!0),(!e.best[i]||t.t<e.best[i].t)&&(e.best[i]={t:t.t,pl:t.pl}),e.runs++,this.save(),n}cupAdd(t,e){this.d.cup[t]=e,this.save()}cupTable(t){let e=rv,i={},n=0;for(let r in this.d.cup)n++,this.d.cup[r].forEach((a,o)=>{i[a]=(i[a]||0)+(e[o]||0)});return{k:n,rows:Object.entries(i).map(([r,a])=>({i:+r,p:a})).sort((r,a)=>a.p-r.p)}}},rv=[25,20,16,13,11,10,9,8,7,6,5,4,3,2,1,1];var En=s=>440*Math.pow(2,(s-69)/12),dl=class{constructor(t,e){this.env=t,this.set=e,this.a=null,this.on=!1,this.nb={},this.pk={},this.lv={w:0,s:0,f:0},this.step=0,this.nextT=0}ctx(){if(this.a)return this.a.state==="suspended"&&this.a.resume(),this.a;let t=null;try{t=this.env.ac?this.env.ac():new(window.AudioContext||window.webkitAudioContext)}catch{}if(!t)return null;this.a=t;let e=this.out=t.createGain();e.gain.value=.8;let i=t.createDynamicsCompressor();return i.threshold.value=-10,i.ratio.value=6,i.attack.value=.004,i.release.value=.22,e.connect(i),i.connect(t.destination),this.cmp=i,this.fx=t.createGain(),this.fx.gain.value=this.set.snd?1:0,this.fx.connect(e),this.mu=t.createGain(),this.mu.gain.value=this.set.mus?.5:0,this.mu.connect(e),this.rv=this.reverb(),t}reverb(){let t=this.a,e=t.sampleRate*1.7|0,i=t.createBuffer(2,e,t.sampleRate);for(let a=0;a<2;a++){let o=i.getChannelData(a),l=0;for(let c=0;c<e;c++)l+=(Math.random()*2-1-l)*.55,o[c]=l*Math.pow(1-c/e,2.8)}let n=t.createConvolver();n.buffer=i;let r=t.createGain();return r.gain.value=.55,n.connect(r),r.connect(this.out),n}noise(t){if(this.nb[t])return this.nb[t];let e=this.a,i=e.sampleRate*t|0,n=e.createBuffer(1,i,e.sampleRate),r=n.getChannelData(0),a=0,o=0,l=0;for(let h=0;h<i;h++){let u=Math.random()*2-1;a=.99765*a+u*.099,o=.963*o+u*.2965,l=.57*l+u*1.0527,r[h]=(a+o+l+u*.1848)*.22}let c=Math.min(i>>3,e.sampleRate*.25|0);for(let h=0;h<c;h++){let u=h/c;r[h]=r[h]*u+r[i-c+h]*(1-u)}return this.nb[t]=n,n._n=i-c,n}start(){let t=this.ctx();if(!t||this.on)return;this.on=!0;let e=(M,v)=>{let b=t.createBufferSource();return b.buffer=this.noise(M),b.loop=!0,b.loopEnd=b.buffer._n/t.sampleRate,b.playbackRate.value=v,b},i=(M,v,b)=>{let R=t.createBiquadFilter();return R.type=M,R.frequency.value=v,R.Q.value=b,R},n=M=>{let v=t.createGain();return v.gain.value=M,v},r=e(5,.9),a=i("bandpass",420,.55),o=n(0);r.connect(a).connect(o).connect(this.fx);let l=e(4,1),c=i("bandpass",760,.5),h=i("lowpass",2600,.4),u=n(0),d=n(1);l.connect(c).connect(h).connect(d).connect(u).connect(this.fx);let f=t.createOscillator(),m=n(.34);f.frequency.value=.72,f.connect(m).connect(d.gain),f.start();let x=e(3,1.15),p=i("highpass",700,.6),g=n(0),_=n(0);x.connect(p).connect(g).connect(_).connect(this.fx);let S=t.createOscillator(),y=t.createWaveShaper(),w=new Float32Array(65);for(let M=0;M<65;M++){let v=M/32-1;w[M]=v>0?Math.pow(v,3)*1.4:0}y.curve=w,S.type="triangle",S.frequency.value=8.5,S.connect(y).connect(g.gain),S.start(),[r,l,x].forEach(M=>M.start(0,Math.random()*2)),this.L={w:r,wf:a,wg:o,s:l,s1:c,sg:u,lf:f,f:x,fg:_,fo:S}}stopLoops(){let t=this.L;if(!t)return;let e=this.a.currentTime;[t.wg,t.sg,t.fg].forEach(i=>i.gain.setTargetAtTime(0,e,.12)),setTimeout(()=>{[t.w,t.s,t.f,t.lf,t.fo].forEach(i=>{try{i.stop(),i.disconnect()}catch{}})},700),this.L=null,this.on=!1}frame(t,e,i){if(!this.a)return;this._q=(this._q||0)-t;let n=this.a,r=n.currentTime;if(this.L&&this._q<=0){this._q=.09;let a=e.me,o=this.L,l=a?Math.max(0,a.v):0,c=a?a.tws:0,h=a?tt(1-Math.abs(a.twa)/pt/30,0,1)+(Math.abs(a.w)>.5&&Math.abs(a.twa)<55*pt?.5:0):0,u=i?1:0,d=1-.6*tt((e.cam.h-.4)/.6,0,1);o.wg.gain.setTargetAtTime(u*tt(.03+c*.0085,0,.2),r,.4),o.wf.frequency.setTargetAtTime(300+c*24,r,.6),o.sg.gain.setTargetAtTime(u*d*tt(Math.pow(l/4.2,1.6)*.34,0,.55),r,.22),o.s1.frequency.setTargetAtTime(480+l*95,r,.3),o.lf.frequency.setTargetAtTime(.5+l*.13,r,.4),o.fg.gain.setTargetAtTime(u*d*tt(h,0,1)*.5,r,.1),o.fo.frequency.setTargetAtTime(6.5+c*.28,r,.3)}this.set.mus&&this.mus&&this.sched(e,i)}music(t){if(this.mus===t)return;let e=this.ctx();e&&(this.mus=t,this.nextT=e.currentTime+.12,this.step=0)}opt(){if(!this.a)return;let t=this.a.currentTime;this.fx.gain.setTargetAtTime(this.set.snd?1:0,t,.05),this.mu.gain.setTargetAtTime(this.set.mus?.5:0,t,.12)}wake(){this.a&&this.a.state==="suspended"&&this.a.resume()}quiet(){this.a&&this.stopLoops()}stop(){if(!this.a)return;this.stopLoops(),this.mus=null;let t=this.a.currentTime;this.out.gain.setTargetAtTime(0,t,.15),setTimeout(()=>{try{this.cmp.disconnect()}catch{}},1500),this.a=null}osc(t,e,i,n,r,a,o,l){let c=this.a,h=c.createOscillator(),u=c.createGain();return h.type=t,h.frequency.setValueAtTime(e,i),l&&h.frequency.exponentialRampToValueAtTime(l,i+n),u.gain.setValueAtTime(0,i),u.gain.linearRampToValueAtTime(r,i+(o||.004)),u.gain.exponentialRampToValueAtTime(4e-4,i+n),h.connect(u).connect(a||this.fx),h.start(i),h.stop(i+n+.05),u}nz(t,e,i,n,r,a,o,l){let c=this.a,h=c.createBufferSource(),u=c.createBiquadFilter(),d=c.createGain();h.buffer=this.noise(2),u.type=n,u.Q.value=a,u.frequency.setValueAtTime(r,t),l&&u.frequency.exponentialRampToValueAtTime(l,t+e),d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(i,t+.006),d.gain.exponentialRampToValueAtTime(4e-4,t+e),h.connect(u).connect(d).connect(o||this.fx),h.start(t,Math.random()),h.stop(t+e+.05)}click(){let t=this.ctx();if(!t)return;let e=t.currentTime;this.osc("sine",520,e,.07,.1,0,.002,880),this.nz(e,.03,.06,"bandpass",2600,1.2)}beep(t){let e=this.ctx();if(!e)return;let i=e.currentTime;this.osc("square",t?1040:780,i,.13,.05),this.osc("sine",t?1040:780,i,.16,.16)}ding(){let t=this.ctx();if(!t)return;let e=t.currentTime;[[En(81),0],[En(88),.09]].forEach(([i,n])=>{this.osc("sine",i,e+n,1.1,.15).connect(this.rv),this.osc("sine",i*2.76,e+n,.4,.04)})}horn(t){let e=this.ctx();if(!e)return;let i=e.currentTime,n=.55+t*.9,r=e.createGain(),a=e.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(700,i),a.frequency.linearRampToValueAtTime(2300,i+.09),a.Q.value=1.4,r.gain.setValueAtTime(0,i),r.gain.linearRampToValueAtTime(.3,i+.05),r.gain.setValueAtTime(.3,i+n-.12),r.gain.linearRampToValueAtTime(0,i+n),a.connect(r),r.connect(this.fx),r.connect(this.rv),[[311,"sawtooth",.5],[312.6,"sawtooth",.4],[392,"sawtooth",.34],[622,"square",.12]].forEach(([o,l,c])=>{let h=e.createOscillator(),u=e.createGain();h.type=l,h.frequency.setValueAtTime(o*.93,i),h.frequency.linearRampToValueAtTime(o,i+.07),u.gain.value=c,h.connect(u).connect(a),h.start(i),h.stop(i+n+.05)})}bump(t){let e=this.ctx();if(!e)return;let i=e.currentTime;this.osc("sine",118,i,.3,.5*t,0,.002,52),this.osc("triangle",236,i,.12,.22*t,0,.002,120),this.nz(i,.12,.5*t,"bandpass",620,.8,0,240),this.nz(i+.02,.35,.16*t,"highpass",1400,.5)}whistle(){let t=this.ctx();if(!t)return;let e=t.currentTime;[[0,.16],[.22,.55]].forEach(([i,n])=>{let r=e+i,a=t.createGain(),o=t.createOscillator(),l=t.createGain(),c=t.createGain();o.type="square",o.frequency.value=38,l.gain.value=.28,c.gain.value=.72,o.connect(l).connect(c.gain),a.gain.setValueAtTime(0,r),a.gain.linearRampToValueAtTime(.085,r+.015),a.gain.setValueAtTime(.085,r+n-.04),a.gain.linearRampToValueAtTime(0,r+n),[2350,2790].forEach(h=>{let u=t.createOscillator();u.frequency.value=h,u.connect(c),u.start(r),u.stop(r+n)}),o.start(r),o.stop(r+n),c.connect(a).connect(this.fx),a.connect(this.rv)})}hail(){let t=this.ctx();if(!t)return;let e=t.currentTime;[[En(74),0,.14],[En(79),.13,.26]].forEach(([i,n,r])=>{this.osc("triangle",i,e+n,r,.2),this.osc("square",i,e+n,r,.035)})}spinUp(){let t=this.ctx();if(!t)return;let e=t.currentTime;this.nz(e,.7,.3,"bandpass",500,.7,0,2100),this.nz(e+.62,.2,.55,"lowpass",900,.8),this.osc("sine",96,e+.62,.22,.4,0,.002,58)}cheer(){let t=this.ctx();if(!t)return;let e=t.currentTime;if(!this.ch){let l=t.sampleRate,c=l*5|0,h=t.createBuffer(2,c,l);for(let u=0;u<2;u++){let d=h.getChannelData(u);for(let f=0;f<520;f++){let m=Math.random(),x=Math.pow(m,.8)*4.6*l|0,p=l*(.006+Math.random()*.01)|0,g=(.12+Math.random()*.3)*Math.min(1,x/l*3)*Math.pow(1-x/c,.6),_=0,S=0,y=.18+Math.random()*.3;for(let w=0;w<p*3&&x+w<c;w++){let M=Math.random()*2-1;_+=(M-_)*y,S+=(_-S)*.06,d[x+w]+=(_-S)*g*Math.exp(-w/p)}}}this.ch=h}let i=t.createBufferSource(),n=t.createGain();i.buffer=this.ch,n.gain.value=.85,i.connect(n).connect(this.fx),i.start(e);let r=t.createBiquadFilter(),a=t.createBiquadFilter(),o=t.createGain();r.type=a.type="bandpass",r.frequency.value=760,r.Q.value=2.2,a.frequency.value=1180,a.Q.value=3,o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(.16,e+.35),o.gain.linearRampToValueAtTime(.12,e+1.3),o.gain.exponentialRampToValueAtTime(.001,e+3),r.connect(o),a.connect(o),o.connect(this.fx),o.connect(this.rv);for(let l=0;l<16;l++){let c=t.createOscillator(),h=t.createGain(),u=l%3?210+Math.random()*190:130+Math.random()*60,d=e+Math.random()*.3;c.type="sawtooth",c.frequency.setValueAtTime(u,d),c.frequency.linearRampToValueAtTime(u*1.42,d+.55),c.frequency.linearRampToValueAtTime(u*1.05,d+2.6),h.gain.value=.11,c.connect(h),h.connect(r),h.connect(a),c.start(d),c.stop(e+3.1)}}pluck(t){if(this.pk[t])return this.pk[t];let e=this.a,i=e.sampleRate,n=En(t),r=i*1.5|0,a=e.createBuffer(1,r,i),o=a.getChannelData(0),l=i/n,c=Math.floor(l),h=l-c,u=new Float32Array(c+1),d=0;for(let p=0;p<=c;p++)d+=(Math.random()*2-1-d)*.62,u[p]=d;let f=0,m=0,x=.9965-(t-60)*7e-5;for(let p=0;p<r;p++){let g=u[f],_=u[(f+1)%(c+1)],S=g+(_-g)*h,y=(S+m)*.5*x;m=S,o[p]=S*.9*Math.min(1,(r-p)/(i*.25)),u[f]=y,f=(f+1)%(c+1)}return this.pk[t]=a,a}pl(t,e,i,n){let r=this.a,a=r.createBufferSource(),o=r.createGain();if(a.buffer=this.pluck(t),o.gain.value=i,a.connect(o),r.createStereoPanner){let l=r.createStereoPanner();l.pan.value=n||0,o.connect(l),l.connect(this.mu)}else o.connect(this.mu);a.start(e)}pad(t,e,i,n){let r=this.a,a=r.createBiquadFilter(),o=r.createGain();a.type="lowpass",a.frequency.value=900,a.Q.value=.4,o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(n,e+i*.3),o.gain.setValueAtTime(n,e+i*.72),o.gain.linearRampToValueAtTime(0,e+i*1.12),a.connect(o),o.connect(this.mu),o.connect(this.rv),t.forEach(l=>[-5,6].forEach(c=>{let h=r.createOscillator();h.type="sawtooth",h.frequency.value=En(l),h.detune.value=c;let u=r.createGain();u.gain.value=.16,h.connect(u).connect(a),h.start(e),h.stop(e+i*1.15)}))}sched(t,e){let i=this.a,n=this.mus==="verseny"?112:96,r=60/n/2;this.nextT<i.currentTime-.5&&(this.nextT=i.currentTime+.1);let a=[[50,[62,66,69]],[45,[61,64,69]],[47,[62,66,71]],[43,[59,62,67]],[50,[62,66,69]],[43,[59,62,67]],[45,[61,64,69]],[45,[61,64,67]]],o=[[78,0,81,0,86,85,81,0],[81,0,0,76,78,0,76,73],[74,0,78,0,83,81,78,0],[79,0,78,76,74,0,0,0],[78,0,81,0,86,88,90,0],[91,90,88,86,83,0,86,0],[85,0,88,0,81,0,85,88],[86,0,0,0,81,0,78,0]];for(;this.nextT<i.currentTime+.22;){let l=this.step,c=(l>>3)%8,h=l&7,u=(l>>6)%4,d=this.nextT+(h&1?r*.08:0),[f,m]=a[c],x=this.mus==="verseny",p=e&&t.me&&t.me.leg>=t.race.C.route.length-2&&!t.me.fin;h===0&&this.pad(m,d,r*8,.2);let g=[0,1,2,1,0,2,1,2][h];if(this.pl(m[g]+(h===5?12:0),d,.26,h&1?.35:-.35),(h===0||h===4||x&&h===3)&&this.osc("triangle",En(f-(h===3?0:12)+(h===4?7:0)),d,r*2.6,.3,this.mu,.01),u!==0||!x){let _=o[c][h];_&&!(u===2&&c<4)&&this.pl(_,d,.4,.1)}(x||u>0)&&this.nz(d,.05,h&1?.05:.085,"highpass",6500,.7,this.mu),(x&&u>0||p)&&((h===0||h===4)&&this.osc("sine",120,d,.17,.5,this.mu,.002,46),(h===2||h===6)&&this.nz(d,.11,.14,"bandpass",1900,.8,this.mu)),this.step++,this.nextT+=r}}fanfare(){let t=this.ctx();if(!t)return;let e=t.currentTime+.05,i=.19,n=[[0,[62,66,69],1],[1,[62,66,69],.7],[2,[62,66,69],.7],[3,[67,71,74],2.6],[6,[66,69,74],1],[7,[69,73,76],1],[8,[69,74,78],5]],r=t.createBiquadFilter(),a=t.createGain();r.type="lowpass",r.Q.value=.9,r.frequency.value=2400,a.gain.value=.5,r.connect(a),a.connect(this.fx),a.connect(this.rv),n.forEach(([o,l,c])=>{let h=e+o*i,u=c*i;l.forEach(d=>[0,7,-6].forEach((f,m)=>{let x=t.createOscillator(),p=t.createGain();x.type="sawtooth",x.frequency.value=En(d),x.detune.value=f,p.gain.setValueAtTime(0,h),p.gain.linearRampToValueAtTime(.1,h+.03),p.gain.setValueAtTime(.085,h+u*.8),p.gain.linearRampToValueAtTime(0,h+u+.06),x.connect(p).connect(r),x.start(h),x.stop(h+u+.1)})),this.osc("sine",En(l[0]-24),h,u+.1,.28),c!==.7&&(this.osc("sine",92,h,.3,.5,0,.002,44),this.nz(h,.5,.1,"highpass",5200,.6))})}};function Vd(s){let i=document.createElement("canvas");i.width=1536*2,i.height=1024*2;let n=i.getContext("2d");n.scale(2,2),n.imageSmoothingQuality="high",n.fillStyle="#fbf1e2",n.fillRect(0,0,1536,1024),s.bg&&n.drawImage(s.bg,0,0,1536,1024);let r=284,a=417,o=206;if(s.face){n.save(),n.beginPath(),n.arc(r,a,o,0,7),n.clip();let p=Math.max(o*2/s.face.width,o*2/s.face.height),g=s.face.width*p,_=s.face.height*p;n.drawImage(s.face,r-g/2,a-_/2,g,_);let S=n.createRadialGradient(r,a,o*.72,r,a,o);S.addColorStop(0,"rgba(20,30,60,0)"),S.addColorStop(1,"rgba(20,30,60,.30)"),n.fillStyle=S,n.fillRect(r-o,a-o,o*2,o*2),n.restore()}else if(s.logo){let g=330*s.logo.height/s.logo.width;n.save(),n.beginPath(),n.arc(r,a,o,0,7),n.clip(),n.fillStyle="rgba(255,255,255,.62)",n.fillRect(r-o,a-o,o*2,o*2),n.drawImage(s.logo,r-330/2,a-g/2,330,g),n.restore()}if(s.pl===2||s.pl===3){let y=n.getImageData(2524,1320,452,444),w=y.data;for(let M=0;M<444;M++)for(let v=0;v<452;v++){let b=(M*226*2+v)*4,R=Math.hypot(v/2+1262-1374,M/2+660-768);if(R>103)continue;let A=Math.min(1,(103-R)/5),L=(w[b]*.35+w[b+1]*.5+w[b+2]*.15)/255,C=s.pl===2?[L*268,L*272,L*284]:[L*268+18,L*186+2,L*128-6];for(let P=0;P<3;P++)w[b+P]=w[b+P]*(1-A)+Math.max(0,Math.min(255,C[P]))*A}n.putImageData(y,1262*2,660*2)}let l=1e3,c=860,h='Georgia,"Times New Roman",serif',u=(p,g,_,S,y,w,M)=>{let v=_;do{n.font=`${S} ${v}px ${h}`;try{n.letterSpacing=(w||0)+"px"}catch{}v--}while(n.measureText(p).width>(M||c)&&v>14);n.fillStyle=y,n.fillText(p,l,g);try{n.letterSpacing="0px"}catch{}};if(n.textAlign="center",n.textBaseline="alphabetic",s.logo){let g=92*s.logo.width/s.logo.height;n.drawImage(s.logo,l-g/2,66,g,92)}let d=n.createLinearGradient(0,170,0,260);d.addColorStop(0,"#c98f2c"),d.addColorStop(.5,"#a06c14"),d.addColorStop(1,"#7d5009"),u(k("OKLEVÉL"),252,94,"700",d,20),n.strokeStyle="#c39a3e",n.lineWidth=2;for(let p of[-1,1])n.beginPath(),n.moveTo(l+p*26,282),n.lineTo(l+p*330,282),n.stroke();n.save(),n.translate(l,282),n.fillStyle="#c39a3e",n.beginPath();for(let p=0;p<16;p++){let g=p&1?4.5:p%4?9:17;n.lineTo(Math.sin(p*Math.PI/8)*g,-Math.cos(p*Math.PI/8)*g)}n.fill(),n.restore(),u(k("a Zephyr Vitorlás-regattán"),328,30,"italic 400","#3a4664"),u(s.name,412,74,"700","#12295c"),u(`${s.nb} ${k("hajós mezőnyben, a")} ${s.place.i+1}. ${k("pályán")}: ${s.place.n}`,464,30,"400","#3a4664");let f=s.pl<=3?[k("I. HELYEZÉST"),k("II. HELYEZÉST"),k("III. HELYEZÉST")][s.pl-1]:`${s.pl}. ${k("HELYEZÉST")}`,m=s.pl===1?"#a8720f":s.pl===2?"#5d6a7d":s.pl===3?"#93511c":"#12295c";if(s.medal){n.save(),n.shadowColor="rgba(40,30,10,.35)",n.shadowBlur=14,n.shadowOffsetY=6;let p=158,g=p*s.medal.width/s.medal.height;n.font=`700 62px ${h}`;try{n.letterSpacing="3px"}catch{}let _=Math.min(620,n.measureText(f).width);try{n.letterSpacing="0px"}catch{}n.drawImage(s.medal,l-_/2-g-18,484,g,p),n.drawImage(s.medal,l+_/2+18,484,g,p),n.restore()}u(f,560,62,"700",m,3,620),u(k("ért el."),606,30,"400","#3a4664"),u(`${k("Idő")}: ${Vn(s.t)}   ·   ${k(s.lv==="v"?"Versenyző szint":"Szabadidős szint")}${s.lv==="v"&&!s.pen?"   ·   "+k("szabálytalanság nélkül"):""}`,684,26,"400","#3a4664",0,700),n.save(),n.textAlign="right",n.fillStyle="#12295c",n.font=`italic 400 24px ${h}`;let x=new Date;return n.fillText(`Zamárdi, ${x.toLocaleDateString("hu-HU",{year:"numeric",month:"long",day:"numeric"})}`,1470,86),n.restore(),i}function Gd(s){let t=s.toDataURL("image/jpeg",.93).split(",")[1],e=atob(t),i=new Uint8Array(e.length);for(let y=0;y<e.length;y++)i[y]=e.charCodeAt(y);let n=841.89,r=595.28,a=14,o=Math.min((n-2*a)/s.width,(r-2*a)/s.height),l=s.width*o,c=s.height*o,h=(n-l)/2,u=(r-c)/2,d=new TextEncoder,f=[],m=[],x=0,p=y=>{let w=typeof y=="string"?d.encode(y):y;f.push(w),x+=w.length},g=(y,w)=>{m[y]=x,p(y+` 0 obj
`+w+`
endobj
`)};p(`%PDF-1.4
`),g(1,"<< /Type /Catalog /Pages 2 0 R >>"),g(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>"),g(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${n} ${r}] /Resources << /XObject << /I 4 0 R >> >> /Contents 5 0 R >>`),m[4]=x,p(`4 0 obj
<< /Type /XObject /Subtype /Image /Width ${s.width} /Height ${s.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${i.length} >>
stream
`),p(i),p(`
endstream
endobj
`);let _=`q ${l.toFixed(2)} 0 0 ${c.toFixed(2)} ${h.toFixed(2)} ${u.toFixed(2)} cm /I Do Q`;g(5,`<< /Length ${_.length} >>
stream
${_}
endstream`);let S=x;return p(`xref
0 6
0000000000 65535 f 
`+[1,2,3,4,5].map(y=>String(m[y]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer
<< /Size 6 /Root 1 0 R >>
startxref
${S}
%%EOF`),new Blob(f,{type:"application/pdf"})}var Wd={"01":{w:1672,h:128,b:126},"02":{w:1672,h:194,b:191},"03":{w:1672,h:237,b:226},"04":{w:1672,h:277,b:275},"05":{w:1672,h:275,b:272},"06":{w:1672,h:288,b:285},"07":{w:1672,h:188,b:186},"08":{w:1672,h:256,b:253},"09":{w:1672,h:275,b:272},"10":{w:1672,h:330,b:327},"11":{w:1672,h:270,b:267},"12":{w:1672,h:291,b:284},"13":{w:1672,h:295,b:280},"14":{w:1672,h:275,b:273},"15":{w:1672,h:234,b:231},"16":{w:1672,h:249,b:246},"17":{w:1672,h:229,b:221},"18":{w:1672,h:349,b:344},"19":{w:1672,h:326,b:324},"20":{w:1672,h:304,b:301}};var qd=[{y:4,h:90},{y:98,h:90},{y:192,h:80}],Ve=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),sh={palya:null,hajnal:[5.75,7.6],nappal:[11,14.5],naplemente:[18.2,20.2],ejszaka:[21.4,23.4]},rh=()=>matchMedia("(pointer:coarse)").matches,Br=()=>Math.min(innerWidth,innerHeight)<600,fl=class{constructor(t,e){this.env=t,this.host=e,this.st=new ul,this.set=this.st.d.set,this.mode="load",this.t=0,this.inp={rud:0,ease:0,spin:null},this.keys={},this.btn={},this.cam={yaw:0,sd:0,hgt:this.set.hgt,h:this.set.hgt,off:0,offT:-99,pit:0,fly:0},this.fps={n:0,t:0,s:1,lo:0,hi:0},this.img=n=>t.src("img/regatta3d/"+n),this.old=n=>t.src("img/regatta/"+n),this.P=Wi[tt(this.st.d.last|0,0,Wi.length-1)];let i=this.el=document.createElement("div");i.className="rg3",i.setAttribute("data-noi18n",""),i.innerHTML=`<style>${Fd}</style><canvas class="gl"></canvas><div class="tags"></div><div class="hud off"></div><div class="big hide"></div><div class="msg"></div><div class="screens"></div>`,e.insertBefore(i,e.querySelector(".gm-hd")),this.cv=i.querySelector("canvas.gl"),this.hud=i.querySelector(".hud"),this.tags=i.querySelector(".tags"),this.bigEl=i.querySelector(".big"),this.msgEl=i.querySelector(".msg"),this.scr=i.querySelector(".screens"),this.snd=new dl(t,this.set),this.buildHud(),this.bind(),this.title(!0),this.load()}$(t){return this.el.querySelector(t)}tex(t){return new Promise(e=>new _r().load(this.img(t),i=>{i.colorSpace=Fe,i.anisotropy=4,e(i)},null,()=>e(null)))}im(t){return new Promise(e=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>e(null),i.src=t})}async load(){let t=e=>{let i=this.$(".load b");i&&(i.style.width=e+"%")};try{t(8);let e=rh()&&Br(),i=this.set.q==="auto"?e?1:2:+this.set.q;this.set.q==="auto"&&!e&&(navigator.hardwareConcurrency||4)>=8&&(i=3),this.q=i,await Promise.race([Promise.all(["600","700","800"].map(o=>document.fonts?document.fonts.load(o+" 24px Manrope","Aőű1"):0)).catch(()=>0),new Promise(o=>setTimeout(o,2500))]),this.E=new Or(this.cv,i),this.el.classList.toggle("lite",!!this.E.Q.lite),t(30);let[n,r,a]=await Promise.all([this.tex("tavol.webp"),this.tex("tavol_n.webp"),this.im(this.env.src("img/zephyr-logo-s.png"))]);this.pj=Wd,this.logo=a,this.E.shore.setFar({day:n,night:r,w:1672,h:272},qd),t(55),await this.setPlace(this.P),t(80),this.newRace(!0),t(92),await new Promise(o=>setTimeout(o,30)),this.E.light(this.hr(),this.P.sky,0,!0),this.ready=!0,t(100),this.mode==="load"&&this.title(!1)}catch(e){console.error(e),this.fail(e)}}fail(t){this.mode="fail",this.show(`<div class="scr sh on"><div class="pan" style="--w:560px"><h2>${k("A 3D megjelenítés nem indul")}</h2><div class="bd"><p style="font-size:18px;line-height:1.45">${k("Ezen a készüléken vagy böngészőben a 3D rajzolás nem érhető el. Frissítsd a böngészőt, vagy próbáld másik készüléken.")}</p></div></div></div>`)}async setPlace(t){this.P=t;let e=this.pj[t.id];if(this.hid===t.id)return;let[i,n]=await Promise.all([this.tex("p"+t.id+".webp"),this.tex("n"+t.id+".webp")]),r=this.htx;this.hid=t.id,this.htx=[i,n],this.E.shore.setHero({day:i,night:n,w:e.w,h:e.h,b:e.b},0),r&&r.forEach(a=>a&&a.dispose())}hr(){let t=sh[this.set.tod]||this.P.tod,e=this.race,i=e?tt(e.t/(e.C.lenTot/4.3+30),0,1):0;return et(t[0],t[1],i)}sky(){let t=sh[this.set.tod],e=this.P;if(!t)return e.sky;let i=this.set.tod;return i==="ejszaka"?"csillag":i==="naplemente"?e.sky==="csillag"?"este":e.sky:e.sky==="csillag"||e.sky==="este"?"gomoly":e.sky}newRace(t){let e=this.E,i=this.set.n,n=this.env.arc;this.dropRace();let r=this.set.lv==="v"?[.88,1,.955,1]:[.82,.96,.935,.995],o=[...Array(i).keys()].map(d=>{let f=d?(d*7+(this.seedK=this.seedK||0)*3)%(i-1)/Math.max(1,i-2):0;return{n:Qo[d].n,look:Qo[d],me:d===0,auto:!!t,sk:d?et(r[0],r[1],f):.95,spd:d?et(r[2],r[3],f):1}});this.seed=(Date.now()/1e3|0)%99991;let l=this.race=new Jo({place:this.P,level:this.set.lv,boats:o,seed:this.seed,prep:this.set.lv==="v"?34:28});this.me&&(this.me=null),this.me=l.me;let c=n&&n.img,h=this.st.d.name,u=Ld(l.boats.map(d=>({...d.look,me:d.me,logo:d.me?this.logo:null,face:d.me?c:null})),0,!e.Q.lite);if(this.fl=new ll(e,l.boats,{atlas:u}),e.sc.add(this.fl.g),this.wk=new cl(e,l.boats),this.mk=new hl(e,l),e.sc.add(this.mk.g),this.vt=100,e.water.setWind(this.P.kn,l.W.dir),this.t0=this.vt,this.cam.yaw=this.me.h,this.mapc&&(this.mapc._b=null),this.anC=null,this.buildList(),this.S0=0,this.fov=0,this.log=[],this.inp.spin=null,this.auto=null,this.nx=-1,this.resT=0,t)for(let d of l.boats)d.v=4}dropRace(){let t=this.E;this.race&&(t.sc.remove(this.fl.g),this.fl.free(),t.wsc.clear(),t.sc.remove(this.wk.sp,this.mk.am2),this.wk.free(),t.sc.remove(this.mk.g),this.mk.free(),t.hideRefl.length=0,this.race=null)}show(t,e){this.scr.innerHTML=t||"";let i=this.scr.firstElementChild;i&&requestAnimationFrame(()=>i.classList.add("on")),e||(this.scr.scrollTop=0),this.host.focus&&!this.scr.querySelector("input")&&this.host.focus({preventScroll:!0})}bgImg(){let t=innerHeight>innerWidth;return this.old(t?"kezdo_a.webp":"kezdo_f.webp")}face(t){let e=this.env.arc,i=e&&e.thumb?e.thumb(t||128):null;return i?`<span class="face" style="background-image:url(${i})"></span>`:`<span class="face">${ai.arc}</span>`}title(t){this.mode=t?"load":"title",this.hudOn(!1);let e=this.st.d.name,i=this.P;this.show(`<div class="scr ttl on" style="background-image:linear-gradient(rgba(4,14,34,0) 45%,rgba(4,14,34,.62)),url('${this.bgImg()}')">${t?`<div class="load">${k("A pálya előkészítése…")}<div><b></b></div></div>`:`<div class="bx"><button class="who gls" data-a="prof">${this.face(104)}<span>${e?Ve(e):k("Add meg a neved és az arcképed!")}</span></button><button class="btn go big1" data-a="go">${ai.play} ${k("Verseny")}: ${i.i+1}. ${Ve(i.n)}</button><div class="row"><button class="btn na" data-a="sel">${k("Pályák")}</button><button class="btn na" data-a="set">${k("Beállítások")}</button><button class="btn na" data-a="rank">${k("Ranglista")}</button><button class="btn na" data-a="rules">${k("Szabályok")}</button></div></div>`}</div>`)}thumb(t){let e=sh[this.set.tod]||t.tod,i=e[0]>19.4||e[0]<5.2,n=e[0]>17.4&&!i;return`<span class="im" style="background-image:${i?"linear-gradient(#071434,#1c3a74)":n?"linear-gradient(#5a7fb8,#ffb877)":e[0]<7?"linear-gradient(#86a9d6,#ffd3ae)":"linear-gradient(#3b86d2,#c9e6f7)"}"><i style="background-image:url('${this.img((i?"n":"p")+t.id+".webp")}');${i?`-webkit-mask-image:url('${this.img("p"+t.id+".webp")}');mask-image:url('${this.img("p"+t.id+".webp")}');-webkit-mask-size:112% auto;mask-size:112% auto;-webkit-mask-position:50% calc(100% - 13px);mask-position:50% calc(100% - 13px);-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat`:n?"filter:sepia(.35) saturate(1.25) brightness(.92)":""}"></i></span>`}sel(){this.mode="sel";let t=this.st.d.med,e=this.st.d.best;this.show(`<div class="scr sh"><div class="pan" style="--w:1060px"><h2>${k("Pályaválasztó")}<small class="hidem">${k("20 helyszín · mindig legalább 3 kerülőbója")}</small></h2><div class="bd"><div class="grid">${Wi.map(n=>`<button class="cc${n===this.P?" sel1":""}" data-a="pl" data-i="${n.i}">${this.thumb(n)}<span class="nr">${n.i+1}</span>${t[n.i]?`<img class="md" src="${this.img("erem_"+["arany","ezust","bronz"][t[n.i]-1]+".webp")}" alt="">`:""}<span class="tx"><b>${Ve(n.n)}</b>${ih(n,!1)}<small>${k(n.t.n)}</small><small class="w">${n.nr} ${k("kerülés")} · ${n.kn} ${k("csomó")}${e[n.i]?` · ${Ur(e[n.i].t)}`:""}</small></span></button>`).join("")}</div></div><div class="ft"><button class="btn na" data-a="home">‹ ${k("Vissza")}</button></div></div></div>`);let i=this.$(".cc.sel1");i&&i.scrollIntoView({block:"center"})}setts(t){this.mode=this.mode==="pause"?"pause":"set",this.setBack=t||"title";let e=this.set,i=(n,r)=>`<div class="seg">${r.map(([a,o,l])=>`<button data-a="opt" data-k="${n}" data-v="${a}" class="${String(e[n])===String(a)?"on":""}">${k(o)}${l?`<small>${k(l)}</small>`:""}</button>`).join("")}</div>`;this.show(`<div class="scr sh"><div class="pan" style="--w:760px"><h2>${k("Beállítások")}</h2><div class="bd"><div class="fl"><label>${k("Szint")}</label>${i("lv",[["sz","Szabadidős","Ütközni is lehet, nincs büntetés"],["v","Versenyző","Minden szabály él, büntetés: 360°-os forduló"]])}</div><div class="fl"><label>${k("Hajók száma")}</label>${i("n",[[12,"12 hajó"],[14,"14 hajó"],[16,"16 hajó"]])}</div><div class="fl"><label>${k("Napszak")}</label>${i("tod",[["palya","A pályához illő","futam közben is változik"],["hajnal","Hajnal"],["nappal","Nappal"],["naplemente","Naplemente"],["ejszaka","Éjszaka"]])}</div><div class="fl"><label>${k("Segítség a kormányzáshoz")}</label>${i("help",[[1,"Mutasd a jó irányt","zöld ív a szélműszeren"],[0,"Nem kérek"]])}</div><div class="fl"><label>${k("Hang")}</label>${i("snd",[[1,"Hangok be"],[0,"Hangok ki"]])}<div style="height:8px"></div>${i("mus",[[1,"Zene be"],[0,"Zene ki"]])}</div><div class="fl"><label>${k("Képminőség")}</label>${i("q",[["auto","Automatikus"],["1","Takarékos"],["2","Szép"],["3","Legszebb"]])}</div></div><div class="ft"><button class="btn go" data-a="setok">${k("Rendben")}</button></div></div></div>`)}prof(t){this.pnext=t||null,this.mode="prof";let e=this.env.arc&&this.env.arc.has;this.show(`<div class="scr sh"><div class="pan" style="--w:560px"><h2>${k("Név és arckép")}</h2><div class="bd"><div class="pf">${this.face(264)}<div><p style="margin:0 0 12px;font-size:17px;line-height:1.4">${k("Az arcképed a dobogón, az oklevélen, a ranglistán és a hajód vitorláján is megjelenik. A kép ezen a készüléken marad.")}</p><button class="btn na sm" data-a="foto">${k(e?"Arckép cseréje":"Arckép feltöltése")}</button></div></div><div class="fl"><label>${k("A neved")}</label><input class="nmv" maxlength="22" autocomplete="off" value="${Ve(this.st.d.name)}" placeholder="${k("Írd ide a neved")}"></div></div><div class="ft"><button class="btn go" data-a="profok">${k("Rendben")}</button></div></div></div>`);let i=this.$("input.nmv");["keydown","keyup","keypress"].forEach(n=>i.addEventListener(n,r=>{r.stopPropagation(),n==="keydown"&&r.key==="Enter"&&this.act("profok")}))}brief(){this.mode="brief",this.hudOn(!1),this.cam.fly=0;let t=this.P,e=this.race.C,i=this.set.lv==="v",n=e.route.map(r=>r.gate?`<i class="k">${ai.kapu}</i><em>${k("kapu")}</em>`:r.fin?`<i class="c">${ai.cel}</i>`:`<i>${r.m.n}</i>`).join("<u>›</u>");this.show(`<div class="scr sh"><div class="pan" style="--w:980px"><h2>${t.i+1}. ${Ve(t.n)}<small>${k(t.t.n)}</small></h2><div class="bd"><div class="brf">${ih(t,!0,this.set.n)}<div><div class="chips"><span>${ai.szel} ${t.kn} ${k("csomó")}</span><span>${ai.hajo} ${this.set.n} ${k("hajó")}</span><span>${k(i?"Versenyző szint":"Szabadidős szint")}</span></div><p>${k(t.t.d)}</p><p>${k(t.tip)}</p><h4>${k("A bóják sorrendje")}</h4><div class="seq">${n}</div><p>${k("Minden bóját teljesen meg kell kerülni, balkézről: a bója a hajó bal oldalán marad, és balra fordulsz körülötte.")} ${e.route.some(r=>r.gate)?k("A kapunál a két bója között kell átmenni."):""} ${k("Aki kihagy egyet, annak vissza kell mennie érte, mert a befutó csak így érvényes.")}</p><p>${i?`<b style="color:#ffdf96">${k("Szabályok:")}</b> ${k("a jobbcsapáson haladónak elsőbbsége van, a bójához nem érhetsz hozzá. Szabálytalanságért 360°-os fordulót kell tenned, még a befutó előtt.")}`:k("Ütközni is lehet: nincs büntetés, csak lassulsz. A vitorlákat a legénység állítja, neked csak kormányozni kell.")}</p></div></div></div><div class="ft"><button class="btn na" data-a="sel">‹ ${k("Pályák")}</button><button class="btn go" data-a="start">${k("Rajthoz")} ›</button></div></div></div>`)}start(){this.show(""),this.mode="race",this.t0=this.vt,this.fps.a=[],this.hudOn(!0),this.big(null),this.cam.yaw=this.me.h,this.cam.fly=0,this.snd.start(),this.say(k("Várj a rajtvonal mögött a rajtig!"),"",4.5),this.lastC=99,this.st.d.tour||this.tour(0)}tour(t){let e=rh(),i=[[".bl","Kormányzás",e?"A két nagy nyíllal fordítod a hajót balra és jobbra. A vitorlákat a legénység állítja.":"A ← és → billentyűvel vagy a két nagy nyíllal fordítod a hajót. A vitorlákat a legénység állítja."],[".wind","Szélműszer","A kék nyíl mutatja, honnan fúj a szél. A piros mezőbe, a széllel szembe nem lehet vitorlázni. Fordulj arra, amerre a zöld ív mutat!"],[".pos","A következő bója","Itt látod a helyezésed, az időt és a következő bóját. A bóját a megadott oldalról kell megkerülni, a vízen nyilak mutatják az utat."],["[data-h=tack]","Forduló","Egy gombnyomásra átfordul a hajó a másik oldalra."+(e?"":" Billentyűn: szóköz.")],[".cam","Nézet magassága","Ezzel a csúszkával távolíthatod a kamerát: a fedélzettől egészen addig, hogy az egész pálya látszik előtted."+(e?" Két ujjal is megy.":" Az egér görgőjével is megy.")]];if(t>=i.length){this.st.d.tour=1,this.st.save(),this.show(""),this.mode="race",this.t0=this.vt;return}this.mode="tour";let[n,r,a]=i[t],o=this.$(n),l=o.getBoundingClientRect(),c=this.el.getBoundingClientRect(),h=c.width,u=c.height,d=8,f=l.left-c.left-d,m=l.top-c.top-d,x=l.width+d*2,p=l.height+d*2,g=Math.min(400,h-28),_=m+p/2<u/2,S=tt(f+x/2-g/2,14,h-g-14);this.show(`<div class="scr on tour"><i class="ring" style="left:${f}px;top:${m}px;width:${x}px;height:${p}px;border-radius:${n===".wind"||n===".bl"||n[0]==="["?999:18}px"></i><div class="pan" style="position:absolute;width:${g}px;left:${S}px;${_?`top:${Math.min(m+p+14,u-250)}px`:`bottom:${u-m+14}px`}"><h2>${k(r)}<small>${t+1}/${i.length}</small></h2><div class="bd"><p style="margin:0;font-size:18px;line-height:1.42">${k(a)}</p></div><div class="ft"><button class="btn na sm" data-a="tour" data-i="99">${k("Kihagyom")}</button><button class="btn go" data-a="tour" data-i="${t+1}">${k(t<i.length-1?"Tovább":"Mehet!")} ›</button></div></div></div>`)}pause(){this.mode==="race"&&(this.mode="pause",this.hudOn(!1),this.show(`<div class="scr sh"><div class="pan" style="--w:430px"><h2>${k("Szünet")}</h2><div class="bd" style="display:grid;gap:12px"><button class="btn go" data-a="res">${ai.play} ${k("Folytatás")}</button><button class="btn na" data-a="again">${ai.ujra} ${k("Újrakezdés")}</button><button class="btn na" data-a="psel">${k("Pályák")}</button><button class="btn na" data-a="pset">${k("Beállítások")}</button><button class="btn na" data-a="prules">${k("Szabályok")}</button></div></div></div>`))}resume(){this.show(""),this.mode="race",this.hudOn(!0)}rules(t){this.rback=t||"title";let e=[28,10,11,12,13,18,15,16,21,31];this.mode=t==="pause"?"pause":"rules",this.show(`<div class="scr sh"><div class="pan" style="--w:820px"><h2>${k("Szabályok")}<small>${k("a Vitorlázás Versenyszabályai szerint")}</small></h2><div class="bd"><div class="rl"><div><b>${k("Jobbcsapás")}:</b> ${k("a szél a hajó jobb oldala felől jön.")} <b>${k("Balcsapás")}:</b> ${k("a szél a bal oldal felől jön.")}</div>${e.map(i=>`<div><b>${i}. ${k(qi[i][0])}.</b> ${k(qi[i][1])}</div>`).join("")}<div><b>${k("Büntetés")}:</b> ${k("a versenykiírásunk szerint minden szabálytalanságért egy teljes, 360°-os fordulót kell tenni, távol a többiektől. Amíg nincs meg, a befutó nem érvényes.")}</div><div><b>${k("Szabadidős szint")}:</b> ${k("nincs büntetés, ütközni is lehet. A gépi ellenfelek itt is igyekeznek kitérni.")}</div></div></div><div class="ft"><button class="btn go" data-a="rback">${k("Rendben")}</button></div></div></div>`)}results(){this.mode="done",this.hudOn(!1);let t=this.race;if(!this.res){t.finishAll();let h=this.me,u=t.ord.slice().sort((g,_)=>g.fin-_.fin),d=u.indexOf(h)+1,f=h.finT-0,m={n:this.st.d.name||k("Játékos"),c:this.P.i,lv:this.set.lv,t:f,pl:d,nb:t.boats.length,d:Date.now(),pen:h.pens.length},x=this.env.arc&&this.env.arc.thumb?this.env.arc.thumb(56):null;x&&(m.a=x);let p=h.dnf?{}:this.st.add(m);h.dnf||this.st.cupAdd(this.P.i,u.map(g=>g.i)),this.res={ord:u,pl:d,t:f,inf:p,r:m},this.st.d.last=this.P.i,this.st.save()}let{ord:e,pl:i,t:n,inf:r}=this.res,a=this.me,o=i<=3&&!a.dnf?["arany","ezust","bronz"][i-1]:null,l=(h,u)=>`<tr class="${h.me?"me":""}"><td class="n">${u<3&&!h.dnf?`<img class="mm" src="${this.img("erem_"+["arany","ezust","bronz"][u]+".webp")}" alt="${u+1}.">`:u+1+"."}</td><td><span class="dot" style="background:${h.look.c}"></span>${h.me?Ve(this.st.d.name||k("Te"))+" – ":""}${Ve(h.n)}</td><td class="n hidem">${h.dnf?"":u?"+"+Vn(h.finT-e[0].finT):""}</td><td class="n">${h.dnf?k("nem ért be"):Vn(h.finT)}</td></tr>`,c=a.pens;this.show(`<div class="scr sh"><div class="pan" style="--w:760px"><h2>${o?`<img src="${this.img("erem_"+o+".webp")}" style="height:62px;margin:-8px 0" alt="">`:""}${a.dnf?k("Nem értél be"):`${i}. ${k("hely")}`}<small>${Ve(this.P.n)}<br>${a.dnf?"":Vn(n)}${r.record?" · "+k("pályacsúcs!"):""}</small></h2><div class="bd"><table>${e.map(l).join("")}</table>${c.length?`<h3 style="margin:16px 0 8px;font-size:19px;color:#ffdf96">${k("Szabálytalanságaid")}</h3><div class="rl">${c.map(h=>`<div><b>${Ur(Math.max(0,h.t))} · ${h.rule}. ${k(qi[h.rule][0])}.</b> ${k(qi[h.rule][1])} ${this.why(h)}</div>`).join("")}</div>`:""}</div><div class="ft">${o?`<button class="btn go" data-a="award">${ai.erem} ${k(this.award?"Éremátadás":"Oklevél")}</button>`:a.dnf?"":`<button class="btn na" data-a="cert">${k("Oklevél")}</button>`}<button class="btn na" data-a="again">${ai.ujra} ${k("Újra")}</button><button class="btn ${o?"na":"go"}" data-a="next">${this.P.i<Wi.length-1?k("Következő pálya"):k("Pályák")} ›</button></div></div></div>`)}why(t){let e=t.vic;if(t.rule===31)return"";let i=n=>k(n>0?"jobbcsapáson":"balcsapáson");return e?`<br><small style="font-size:15px;opacity:.9">${k("Te")} ${i(t.side)}, ${Ve(e.n)} ${i(t.vside)}.</small>`:""}rank(t){this.mode="rank",t=t||"cup";let e=this.st.d,i=(r,a)=>`<button data-a="rtab" data-v="${r}" class="${t===r?"on":""}">${k(a)}</button>`,n="";if(t==="cup"){let r=this.st.cupTable();n=r.k?`<p style="margin:0 0 10px;font-size:17px">${k("Balatoni Kupa – minden pályán az utolsó futamod számít.")} ${r.k}/20 ${k("pálya")}</p><table><tr><th class="n"></th><th>${k("Hajó")}</th><th class="n">${k("Pont")}</th></tr>${r.rows.map((a,o)=>{let l=Qo[a.i];return`<tr class="${a.i===0?"me":""}"><td class="n">${o+1}.</td><td>${a.i===0?`<span class="f2" ${this.env.arc&&this.env.arc.has?`style="background-image:url(${this.env.arc.thumb(68)})"`:""}>${this.env.arc&&this.env.arc.has?"":ai.arc}</span>`:`<span class="dot" style="background:${l.c}"></span>`}${a.i===0?Ve(e.name||k("Te"))+" – ":Ve(l.k)+" – "}${Ve(l.n)}</td><td class="n">${a.p}</td></tr>`}).join("")}</table>`:`<p style="font-size:18px">${k("Még nincs befutott futamod. Indulj el az első pályán!")}</p>`}else if(t==="rec"){let r=Wi.map(a=>[a,e.rec.filter(o=>o.c===a.i).sort((o,l)=>o.t-l.t).slice(0,5)]).filter(a=>a[1].length);n=r.length?r.map(([a,o])=>`<h3 style="margin:14px 0 4px;font-size:19px;color:#ffdf96">${a.i+1}. ${Ve(a.n)}</h3><table>${o.map((l,c)=>`<tr><td class="n">${c+1}.</td><td><span class="f2" ${l.a?`style="background-image:url(${l.a})"`:""}>${l.a?"":ai.arc}</span>${Ve(l.n)}</td><td class="hidem">${k(l.lv==="v"?"Versenyző":"Szabadidős")}</td><td class="n">${l.pl}. ${k("hely")}</td><td class="n">${Vn(l.t)}</td></tr>`).join("")}</table>`).join(""):`<p style="font-size:18px">${k("Még nincs pályacsúcs.")}</p>`}else{let r=Wi.filter(o=>e.med[o.i]),a=o=>r.filter(l=>e.med[l.i]===o).length;n=`<div style="display:flex;gap:22px;justify-content:center;margin:4px 0 14px">${["arany","ezust","bronz"].map((o,l)=>`<div style="text-align:center;font-size:26px;font-weight:800"><img src="${this.img("erem_"+o+".webp")}" style="height:118px;display:block;opacity:${a(l+1)?1:.35}" alt="">${a(l+1)}</div>`).join("")}</div>${r.length?`<table>${r.map(o=>`<tr><td><img class="mm" src="${this.img("erem_"+["arany","ezust","bronz"][e.med[o.i]-1]+".webp")}" alt=""></td><td>${o.i+1}. ${Ve(o.n)}</td><td class="n">${e.best[o.i]?Vn(e.best[o.i].t):""}</td></tr>`).join("")}</table>`:`<p style="font-size:18px;text-align:center">${k("Érem az első három helyért jár.")}</p>`}`}this.show(`<div class="scr sh"><div class="pan" style="--w:800px"><h2>${k("Ranglista")}</h2><div class="bd"><div class="seg" style="margin-bottom:14px">${i("cup","Balatoni Kupa")}${i("rec","Pályacsúcsok")}${i("med","Érmeim")}</div>${n}</div><div class="ft"><button class="btn na" data-a="home">‹ ${k("Vissza")}</button></div></div></div>`)}async cert(){this.mode="cert";let t=this.res;if(!t)return;this.show(`<div class="scr cert"><p style="font-size:20px;font-weight:800">${k("Az oklevél készül…")}</p></div>`);let e=await this.im(this.img("oklevel.webp")),i=t.pl<=3?await this.im(this.img("erem_"+["arany","ezust","bronz"][t.pl-1]+".webp")):null,r=(this.cc=Vd({bg:e,medal:i,logo:this.logo,face:this.env.arc&&this.env.arc.img,name:this.st.d.name||k("Játékos"),pl:t.pl,nb:t.r.nb,place:this.P,t:t.t,lv:this.set.lv,pen:t.r.pen})).toDataURL("image/jpeg",.92);this.cu=r,this.show(`<div class="scr cert"><img class="ck" src="${r}" alt="${k("Oklevél")}"><div class="ft"><button class="btn go" data-a="cpng">${ai.le} ${k("Letöltés")}</button><button class="btn na" data-a="cpdf">${ai.le} PDF</button><button class="btn na" data-a="cprn">${ai.nyomt} ${k("Nyomtatás")}</button><button class="btn na" data-a="cback">${k("Bezárás")}</button></div></div>`)}elo(){return/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/i.test(location.hostname)?(this.say(k("Ebben az előnézetben nem lehet letölteni és nyomtatni. A weboldalon ez a gomb működik."),"",5),!0):!1}dl(t,e){let i=URL.createObjectURL(t),n=document.createElement("a");n.href=i,n.download=e,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(i),8e3)}cname(t){return"Zephyr-regatta-oklevel-"+(this.st.d.name||"jatekos").normalize("NFD").replace(/[^\w]+/g,"")+"."+t}print(){let t=document.createElement("style");t.id="rg3prn",t.textContent="@media screen{#rg3pi{display:none}}@media print{@page{size:A4 landscape;margin:8mm}html,body{background:#fff!important;margin:0!important;height:auto!important;overflow:visible!important}body>*{display:none!important}#rg3pi{display:block!important;position:static!important;width:100%!important;height:auto!important;max-height:190mm;object-fit:contain}}";let e=new Image;e.id="rg3pi",e.onload=()=>{document.head.appendChild(t),document.body.appendChild(e);let i=()=>{t.remove(),e.remove(),removeEventListener("afterprint",i)};addEventListener("afterprint",i),setTimeout(()=>{try{window.print()}catch{}setTimeout(i,6e4)},60)},e.src=this.cu}act(t,e){switch(e=e||{},this.snd.click(),t){case"go":if(!this.st.d.name&&!this.asked){this.asked=!0,this.prof("go");return}this.go(this.P);break;case"pl":this.go(Wi[+e.i]);break;case"sel":this.sel();break;case"psel":this.sel();break;case"home":this.title(!1);break;case"set":this.setts("title");break;case"pset":this.setts("pause");break;case"prof":this.prof();break;case"foto":this.env.arc.editor(()=>{let i=this.$("input.nmv");i&&(this.st.d.name=i.value.trim().slice(0,22)),this.prof(this.pnext)});break;case"profok":{let i=this.$("input.nmv");this.st.d.name=(i?i.value:"").trim().slice(0,22),this.st.save(),document.activeElement&&document.activeElement.blur(),this.host.focus&&this.host.focus(),this.pnext==="go"?this.go(this.P):this.title(!1);break}case"opt":{let i=e.v;this.set[e.k]=e.k==="n"||e.k==="help"||e.k==="snd"||e.k==="mus"?+i:i,this.st.save(),this.snd.opt(),(e.k==="q"||e.k==="n"||e.k==="lv")&&(this.dirty=e.k==="q"?2:Math.max(this.dirty||0,1));let n=this.$(".bd"),r=n.scrollTop;this.setts(this.setBack),this.$(".scr").classList.add("on"),this.$(".bd").scrollTop=r;break}case"setok":this.setBack==="pause"?(this.dirty=0,this.pauseBack()):this.title(!1);break;case"start":this.start();break;case"res":this.resume();break;case"again":this.go(this.P);break;case"next":this.P.i<Wi.length-1?this.go(Wi[this.P.i+1]):this.sel();break;case"rules":this.rules("title");break;case"prules":this.rules("pause");break;case"rback":this.rback==="pause"?this.pauseBack():this.title(!1);break;case"rank":this.rank("cup");break;case"rtab":this.rank(e.v),this.$(".scr").classList.add("on");break;case"cert":this.cert();break;case"award":this.award?this.award():this.cert();break;case"cback":this.results();break;case"cpng":if(this.elo())return;this.cc.toBlob(i=>this.dl(i,this.cname("png")),"image/png");break;case"cpdf":if(this.elo())return;this.dl(Gd(this.cc),this.cname("pdf"));break;case"cprn":if(this.elo())return;this.print();break;case"tour":this.tour(+e.i);break}}pauseBack(){this.mode="race",this.pause()}async go(t){if(this.busy)return;this.busy=!0,this.res=null;let e=this.show(`<div class="scr sh on"><div class="load" style="bottom:46%">${k("A pálya előkészítése…")}<div><b style="width:60%"></b></div></div></div>`);this.hudOn(!1),this.mode="wait",await new Promise(i=>setTimeout(i,40));try{if(this.dirty===2){this.dropRace(),this.E.free();let i=this.cv.cloneNode();this.cv.replaceWith(i),this.cv=i,this.hid=null,this.dirty=0,await this.load2(t)}else await this.setPlace(t);this.dirty=0,this.seedK=(this.seedK||0)+1,this.newRace(!1),this.E.light(this.hr(),this.sky(),this.t,!0),this.warm(),this.brief()}catch(i){console.error(i),this.fail(i)}this.busy=!1}warm(){let t=this.mode,e=this.busy;this.mode="brief",this.busy=!1;let i=this.mk.am2,n=i.visible;try{this.E.gl.compile(this.E.sc,this.E.cam),this.draw(),i.visible=!0,this.E.render()}catch(r){console.warn(r)}i.visible=n,this.mode=t,this.busy=e}async load2(t){let e=rh()&&Br(),i=this.set.q==="auto"?e?1:2:+this.set.q;this.q=i,this.E=new Or(this.cv,i),this.el.classList.toggle("lite",!!this.E.Q.lite),this.bindCv();let[n,r]=await Promise.all([this.tex("tavol.webp"),this.tex("tavol_n.webp")]);this.E.shore.setFar({day:n,night:r,w:1672,h:272},qd),await this.setPlace(t)}buildHud(){let t=e=>`background-image:url('${this.img("g_"+e+".webp")}')`;this.hud.innerHTML=`<div class="pos gls"><div class="p1"><span class="pl">–</span><span class="pn"></span><span class="tm">0:00</span></div><div class="nx"><i>1</i><span></span></div><div class="pb"></div></div><div class="lst gls"></div><div class="wind pe" data-h="mapt"><img src="${this.img("muszer.webp")}" alt=""><canvas width="400" height="400"></canvas></div><div class="wtx gls"><div class="w1"><span></span><small></small></div><div class="w2"><div><b>0</b>${k("szél")}<span class="hidem">, ${k("csomó")}</span></div><div><b>0</b>${k("sebesség")}</div></div></div><div class="map gls"><canvas width="408" height="380"></canvas></div><button class="rb pz" data-h="pause" aria-label="${k("Szünet")}" style="${t("szunet")}"></button><button class="rb bl" data-h="L" aria-label="${k("Balra")}" style="${t("bal")}"></button><button class="rb br" data-h="R" aria-label="${k("Jobbra")}" style="${t("jobb")}"></button><div class="mid"><button class="rb" data-h="tack" aria-label="${k("Forduló")}" style="${t("fordulo")}"><span>${k("Forduló")}</span></button><button class="rb hide" data-h="spin" aria-label="${k("Spinakker")}" style="${t("spinakker")}"><span>${k("Spinakker")}</span></button><button class="rb hide pen" data-h="pen" aria-label="360°" style="${t("kor")}"><span>360°</span></button></div><div class="cam gls pe"><img src="${this.img("g_nezet.webp")}" alt=""><div class="tr" role="slider" aria-label="${k("Nézet magassága")}"><div class="kn"></div></div></div><div class="camn gls"></div>`,this.h={pl:this.$(".pos .pl"),pn:this.$(".pos .pn"),tm:this.$(".pos .tm"),nx:this.$(".pos .nx i"),nt:this.$(".pos .nx span"),pb:this.$(".pb"),ls:this.$(".lst"),w:this.$(".wind canvas"),wt:this.$(".wtx"),kn:this.$(".cam .kn"),cn:this.$(".camn"),sp:this.$('[data-h="spin"]'),pe:this.$('[data-h="pen"]'),tk:this.$('[data-h="tack"]')},this.mapc=this.$(".map canvas"),this.knob(),this.tag=document.createElement("div"),this.tag.className="tag",this.tag.innerHTML='<b><i>1</i></b><em class="ar"></em><span></span>',this.sel1=document.createElement("div"),this.sel1.className="sel",this.tags.append(this.tag,this.sel1),this.tags.style.display="none",this.nmE=Array.from({length:5},()=>{let e=document.createElement("div");return e.className="nm",e.innerHTML="<i></i><span></span>",this.tags.appendChild(e),e}),this.hailE=document.createElement("div"),this.hailE.className="nm hail",this.hailE.style.display="none",this.tags.appendChild(this.hailE)}buildList(){this.h.ls.innerHTML=this.race.boats.map(()=>"<div><u></u><i></i><span></span><em></em></div>").join(""),this.h.pb.innerHTML=this.race.C.route.map(()=>"<b></b>").join("")}hudOn(t){this.hud.classList.toggle("off",!t),this.tags.style.display=t?"":"none",t||(this.msgEl.innerHTML="",this.bigEl.classList.add("hide"),this.btn={})}knob(){this.h.kn.style.top=`calc(16px + ${(1-this.cam.hgt)*100}% - ${(1-this.cam.hgt)*32}px)`}setH(t){this.cam.hgt=tt(t,0,1),this.knob(),this.set.hgt=+this.cam.hgt.toFixed(3);let e=this.cam.hgt<.12?"Fedélzet":this.cam.hgt<.42?"Hajó mögött":this.cam.hgt<.78?"Távolabbról":"Egész pálya";this.h.cn.textContent=k("Nézet")+": "+k(e),this.h.cn.classList.add("on"),clearTimeout(this.cnT),this.cnT=setTimeout(()=>{this.h.cn.classList.remove("on"),this.st.save()},1100)}say(t,e,i,n){let r=document.createElement("div");for(r.className="gls "+(e||""),r.innerHTML=Ve(t)+(n?`<small>${Ve(n)}</small>`:""),this.msgEl.appendChild(r);this.msgEl.children.length>(Br()?2:3);)this.msgEl.firstChild.remove();setTimeout(()=>{r.classList.add("out"),setTimeout(()=>r.remove(),380)},(i||3)*1e3)}big(t,e,i){let n=this.bigEl;if(t==null){n.classList.add("hide");return}n.className="big"+(i?" go":""),n.innerHTML=(e?`<small>${Ve(e)}</small>`:"")+Ve(t)}bindCv(){let t=this.cv,e=this.ptr=new Map;t.addEventListener("pointerdown",n=>{e.set(n.pointerId,[n.clientX,n.clientY]);try{t.setPointerCapture(n.pointerId)}catch{}this.pin=null,n.preventDefault(),this.host.focus&&this.host.focus({preventScroll:!0})}),t.addEventListener("pointermove",n=>{let r=e.get(n.pointerId);if(r&&(e.size===1&&this.mode==="race"&&(this.cam.off=tt(this.cam.off-(n.clientX-r[0])*.006,-Math.PI,Math.PI),this.cam.pit=tt(this.cam.pit+(n.clientY-r[1])*.0022,-.3,.45),this.cam.offT=this.t),r[0]=n.clientX,r[1]=n.clientY,e.size===2)){let[a,o]=[...e.values()],l=Math.hypot(a[0]-o[0],a[1]-o[1]);this.pin&&this.setH(this.cam.hgt-(l-this.pin)*.0032),this.pin=l}});let i=n=>{e.delete(n.pointerId),this.pin=null};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("wheel",n=>{this.mode==="race"&&this.setH(this.cam.hgt+tt(n.deltaY,-60,60)*9e-4),n.preventDefault()},{passive:!1}),["touchstart","touchmove"].forEach(n=>t.addEventListener(n,r=>r.cancelable&&r.preventDefault(),{passive:!1}))}bind(){this.bindCv();let t=this.el;this.scr.addEventListener("click",r=>{let a=r.target.closest("[data-a]");a&&(r.stopPropagation(),this.act(a.dataset.a,a.dataset))}),["touchstart","touchmove","pointerdown","pointermove","wheel"].forEach(r=>this.scr.addEventListener(r,a=>a.stopPropagation(),{passive:!0})),this.hud.addEventListener("pointerdown",r=>{let a=r.target.closest("[data-h]");if(!a)return;r.preventDefault();let o=a.dataset.h;try{a.setPointerCapture(r.pointerId)}catch{}this.snd.wake(),o==="L"||o==="R"?(this.btn[o]=1,a.classList.add("on"),this.auto=null):o==="tack"?this.tack():o==="spin"?this.spinT():o==="pen"?this.penT():o==="pause"?this.pause():o==="mapt"&&this.$(".map").classList.toggle("hide")});let e=r=>{let a=r.target.closest&&r.target.closest("[data-h]");a&&(a.dataset.h==="L"||a.dataset.h==="R")&&(this.btn[a.dataset.h]=0,a.classList.remove("on"))};this.hud.addEventListener("pointerup",e),this.hud.addEventListener("pointercancel",e),this.hud.addEventListener("lostpointercapture",e),this.hud.addEventListener("contextmenu",r=>r.preventDefault());let i=this.$(".cam .tr"),n=r=>{let a=i.getBoundingClientRect();this.setH(1-(r.clientY-a.top-16)/(a.height-32))};i.addEventListener("pointerdown",r=>{this._cd=1;try{i.setPointerCapture(r.pointerId)}catch{}n(r),r.preventDefault(),r.stopPropagation()}),i.addEventListener("pointermove",r=>{this._cd&&n(r)}),["pointerup","pointercancel"].forEach(r=>i.addEventListener(r,()=>{this._cd=0})),this.hud.addEventListener("wheel",r=>{this.mode==="race"&&this.setH(this.cam.hgt+tt(r.deltaY,-60,60)*9e-4)},{passive:!0}),this.vis=()=>{document.hidden&&this.mode==="race"&&this.pause(),document.hidden&&this.snd.quiet()},document.addEventListener("visibilitychange",this.vis)}key(t,e){let i=t.length===1?t.toLowerCase():t;if(i==="ArrowLeft"||i==="a")this.keys.L=e,e&&(this.auto=null);else if(i==="ArrowRight"||i==="d")this.keys.R=e,e&&(this.auto=null);else if(i==="ArrowDown")this.keys.E=e;else if(e)if(this.mode==="race")i===" "?this.tack():i==="s"?this.spinT():i==="x"?this.penT():i==="p"?this.pause():i==="ArrowUp"||i==="PageUp"||i==="+"?this.setH(this.cam.hgt+.07):i==="PageDown"||i==="-"?this.setH(this.cam.hgt-.07):i==="c"?this.setH(this.cam.hgt<.12?.3:this.cam.hgt<.42?.6:this.cam.hgt<.78?1:0):i==="m"&&this.$(".map").classList.toggle("hide");else if(this.mode==="pause"&&i==="p")this.act("res");else if(this.mode==="tour"&&(i==="Enter"||i===" ")){let n=this.$(".tour .btn.go");n&&n.click()}else this.mode==="brief"&&(i==="Enter"||i===" ")?this.act("start"):this.mode==="title"&&i==="Enter"&&this.act("go")}tack(){let t=this.me;if(this.mode!=="race"||t.fin)return;let e=Math.abs(t.twa);if(e<95*pt)this.auto={h:t.twd+t.side*he,k:"t"};else{let i=Math.max(e,142*pt);this.auto={h:t.twd+t.side*i,k:"g",s:t.side}}this.snd.click()}spinT(){let t=this.me;if(Math.abs(t.twa)<70*pt&&t.spT<.5){this.say(k("Spinakkert csak raumban és hátszélben lehet húzni."),"",2.6);return}this.inp.spin=!(t.spT>.5),this.spMan=this.t}penT(){let t=this.me;if(!t.pen||this.mode!=="race")return;let e=Math.abs(t.twa)<95*pt?t.twa>0?-1:1:t.twa>0?1:-1;this.auto={spin:e,n:t.pen,w:0},this.snd.click()}freeTurn(t){let e=this.me,i=this.race,n=5.6,r=e.x+Math.cos(e.h)*n*t+Lt(e.h)*2,a=e.z+Math.sin(e.h)*n*t+Dt(e.h)*2,o=99;for(let l of i.obst)o=Math.min(o,$t(l.x-r,l.z-a)-11.5);for(let l of i.cb)o=Math.min(o,$t(l.x-r,l.z-a)-16);for(let l of i.boats)if(l!==e&&!l.gone)for(let c=0;c<6;c+=1.5)o=Math.min(o,$t(l.x+Lt(l.h)*l.v*c-r,l.z+Dt(l.h)*l.v*c-a)-13.5);return o}steer(t){let e=this.me,i=this.keys.L||this.btn.L?1:0,r=(this.keys.R||this.btn.R?1:0)-i;this.hold=r?(this.hold||0)+t:0,r&&(r*=et(.55,1,tt(this.hold/.32,0,1)));let a=this.auto;if(a&&!r)if(a.spin){if(!a.go){let o=this.freeTurn(a.spin),l=this.freeTurn(-a.spin);if(o>0||a.w>6)a.go=1;else if(l>0)a.spin=-a.spin,a.go=1;else{a.w+=t,a.m||(a.m=1,this.say(k("Előbb szabad vízre megyünk, aztán fordulunk."),"",2.4));let c=Yt(this.race.nav(e).rec-e.h);r=tt(c*2-e.w*.85,-1,1)}a.go&&(e.acc=0)}a.go&&(r=a.spin,e.spin=a.spin),e.pen<a.n&&(this.auto=null,e.spin=0)}else{let o=Yt(a.h-e.h);r=tt(o*2.6-e.w*.85,-1,1),Math.abs(o)<3*pt&&Math.abs(e.w)<.12&&(this.auto=null)}else a||(e.spin=e.pen&&Math.abs(e.acc)>1.2?Math.sign(e.acc):0);r&&!a&&(e.spin=e.pen&&Math.abs(e.acc)>1.2?Math.sign(e.acc):0),this.inp.rud=r,this.inp.ease=this.keys.E?1:0,this.inp.spin!=null&&this.t-(this.spMan||0)>9&&(this.inp.spin=null)}step(t,e){if(!this.ready||this.busy)return;{let r=this._n0&&e?Math.min(.1,(e-this._n0)/1e3):t;this._n0=e,r>.09&&(this._sd=0,this._er=0),this._sd=this._sd?this._sd+(r-this._sd)*.12:r,this._er=(this._er||0)+r-this._sd;let a=tt(this._er*.15,-.004,.004);t=tt(this._sd+a,.002,.05),this._er-=a}this._dt=t,this.t+=t;let i=this.race;if(!i)return;let n=this.mode==="race";if(n){this.steer(t);let r=t>.026?2:1;for(let a=0;a<r;a++)i.step(t/r,this.inp);this.vt+=t,this.events(),this.flow(t)}else(this.mode==="brief"||this.mode==="title"||this.mode==="done"||this.mode==="award")&&(this.vt+=t);this.snd.frame(t,this,n)}flow(t){let e=this.race,i=this.me;if(e.t<0){let n=Math.ceil(-e.t);n!==this.lastC&&(this.lastC=n,n<=10?(this.big(n,k("Rajtig")),this.snd.beep(n<=5)):(n===20||n===15)&&this.say(n+" "+k("másodperc a rajtig"),"",1.8))}i.fin&&!this.finT0&&(this.finT0=this.t),i.fin&&this.t-this.finT0>4.2&&(this.finT0=0,this.results()),i.fin||(this.finT0=0),e.first&&!i.fin&&e.t>e.first+240&&(this.say(k("Lejárt az időkorlát."),"r",3),this.results())}events(){let t=this.race,e=this.me;for(let i of t.ev)switch(i.k){case"start":this.big(k("RAJT!"),"",1),setTimeout(()=>this.big(null),1500),this.snd.horn(1);break;case"ocs":i.b.me&&(this.say(k("Korai rajt!"),"r",5,k("Menj vissza teljesen a rajtvonal mögé, és rajtolj újra.")),this.snd.horn(.5));break;case"early":this.say(k("Korán értél a vonalhoz – pár másodpercig lassabb leszel."),"",3.4);break;case"ocsOk":i.b.me&&this.say(k("Rendben, most már rajtolhatsz!"),"g",3);break;case"cross":i.b.me&&t.t>4&&this.say(k("Átlépted a rajtvonalat, mehet!"),"g",2.2);break;case"round":if(i.b.me){let n=t.C.route[i.leg-1],r=t.C.route[i.leg];this.snd.ding(),this.say(n.gate?k("Kapu teljesítve!"):n.m.n+". "+k("bója megkerülve!"),"g",2.2,r.fin?k("Irány a befutó!"):r.gate?k("Következik a kapu"):k("Következik a")+" "+r.m.n+". "+k("bója"))}break;case"wrong":i.b.me&&(this.say(k("Rossz oldalról mentél el a bója mellett!"),"r",5,`${i.m.n}. ${k("bója: fordulj vissza, és balkézről kerüld meg, különben nem érvényes a befutód.")}`),this.snd.whistle());break;case"bump":if((i.a.me||i.b.me)&&(this.snd.bump(tt(i.f/5,.25,1)),this.shake=tt(i.f*.06,.05,.3),this.set.lv!=="v")){let n=i.a.me?i.b:i.a;this.t-(this.bmT||-9)>5&&(this.bmT=this.t,this.say(k("Koccanás!")+" "+n.n,"",1.8))}break;case"markHit":i.b.me&&(this.snd.bump(.3),this.set.lv!=="v"&&this.say(k("Hozzáértél a bójához."),"",1.8));break;case"rcHit":i.b.me&&(this.snd.bump(.6),this.shake=.2);break;case"foul":i.off.me?(Br()?this.say(`${i.rule}. ${k(qi[i.rule][0])}!`,"r",5,k("Büntetés: 360°-os forduló")):this.say(`${k("Szabálytalanság")}: ${i.rule}. ${k(qi[i.rule][0])}`,"r",6.5,k(qi[i.rule][1])+" "+k("Tégy egy 360°-os fordulót!")),this.snd.whistle()):i.vic&&i.vic.me&&this.say(`${i.off.n}: ${k("szabálytalan volt veled szemben, büntetőfordulót tesz.")}`,"",3.4);break;case"penDone":i.b.me&&(this.say(k(i.left?"Egy forduló megvan, még hátravan":"Büntetés letudva!")+(i.left?": "+i.left:""),"g",2.8),this.snd.ding());break;case"penStart":$t(i.b.x-e.x,i.b.z-e.z)<90&&this.say(i.b.n+": "+k("360°-os büntetőforduló"),"",2.4);break;case"finPen":i.b.me&&this.say(k("A befutód még nem érvényes!"),"r",6,k("Előbb tedd meg a 360°-os fordulót, aztán fuss be újra."));break;case"hail":i.to.me&&(this.hail={b:i.from,t:this.t,r:i.rule},this.snd.hail(eh[i.rule]),this.set.lv==="v"&&this.say(`${k("Térj ki!")} ${i.from.n}`,"r",3.2,Br()?k(qi[i.rule][0]):`${i.rule}. ${k(qi[i.rule][0])}: ${k(qi[i.rule][1])}`));break;case"finish":i.b.me?(this.big(i.pl+". "+k("hely"),k("Befutó!"),1),this.snd.horn(.8),i.pl<=3&&this.snd.cheer()):i.pl===1&&this.say(i.b.n+" "+k("elsőként befutott."),"",2.6);break}t.ev.length=0}camera(t){let e=this.E,i=this.cam,n=this.me,r=this.race,a=e.cam,o=e.w/Math.max(1,e.h),l=tt((1.15-o)/.6,0,1);i.h=Ne(i.h,i.hgt,6,t);let c=i.h;if(this.t-i.offT>3.2&&!this.ptr.size&&(i.off=Ne(i.off,0,1.6,t),i.pit=Ne(i.pit,0,1.6,t)),this.mode!=="race"&&this.mode!=="pause"&&this.mode!=="tour"){i.fly+=t;let C=i.fly*.055+.5,P=r.C,N=P.rad*(.78+.24*l),O=34+20*Math.sin(i.fly*.09),G=P.cx,B=P.cz;if(this.mode==="done"||this.mode==="award"){G=n.x,B=n.z;let X=30;a.position.set(G+Math.sin(C)*X,9,B+Math.cos(C)*X),this.fovT=46,a.lookAt(G,4,B)}else a.position.set(G+Math.sin(C)*N,O,B+Math.cos(C)*N),a.up.set(0,1,0),a.lookAt(G,0,B),this.fovT=46;this.applyFov(t);return}let h=tt((c-.3)/.7,0,1),u=pe(.42,.85,c);{let C=n.started?r.C.route[Math.min(n.leg,r.C.route.length-1)]:null,P=r.C.ax;if(C&&!n.fin){let N=$t(C.x-n.x,C.z-n.z),O=xe(C.x-n.x,C.z-n.z);P=C.d2?O+Yt(xe(C.d2[0],C.d2[1])-O)*(1-pe(16,60,N))*.7:N>25||i.mh==null?O:i.mh}i.mh=P}let d=n.h+Yt(i.mh-n.h)*u;i.yaw=Bc(i.yaw,d,et(2.6,1.15,u),t);let f=i.yaw+i.off;i.sd=Ne(i.sd||0,n.side,2.2,t);let m=(c<.3?et(2.75,6.4,pe(0,.3,c)):6.4*Math.pow(60/6.4,h))*(1+.15*l),x=(c<.3?et(5.7,19,pe(0,.3,c)):19*Math.pow(112/19,h))*(1+.22*l),p=i.sd*et(.55,et(3.2,0,pe(.4,.75,c)),pe(0,.25,c))*(1-.55*l),g=Math.sin(f),_=-Math.cos(f),S=Math.cos(f),y=Math.sin(f),w=e.water.h(n.x,n.z,this.vt)*.4,M=1-pe(0,.22,c);this.shake=Ne(this.shake||0,0,5,t);let v=this.shake?(Math.random()-.5)*this.shake:0,b=this.shake?(Math.random()-.5)*this.shake:0,R=Math.max(1.5,m+w+M*(n.vis.y||0)*.6+i.pit*Math.min(60,m*1.6));a.position.set(n.x-g*x+S*p+v,R+b,n.z-_*x+y*p);let A=et(et(24,13.2,pe(0,.3,c)),14.5,h)*pt*(1-.42*l)*(1-.5*tt(i.pit*3,0,1)),L=Math.atan2(R,x);a.rotation.set(-L+A,-f+Math.atan2(p,x+26)*(1-u),M*-n.heel*.16,"YXZ"),this.fovT=et(et(60,50,pe(0,.3,c)),48,h)+12*l,this.applyFov(t)}applyFov(t){let e=this.E.cam;this.fov=this.fov?Ne(this.fov,this.fovT,5,t):this.fovT,(Math.abs(e.fov-this.fov)>.02||e._a!==this.E.w/this.E.h)&&(e.fov=this.fov,e._a=this.E.w/this.E.h,e.updateProjectionMatrix())}draw(){if(!this.ready||this.busy||this.mode==="fail")return;let t=this.E,e=this.race;if(!e)return;let i=this.el.clientWidth,n=this.el.clientHeight;if(i<4||n<4)return;let r=performance.now(),a=this._dt||.016;if(this.mode==="title"||this.mode==="load"||this.mode==="cert"||(this.mode==="sel"||this.mode==="set"||this.mode==="prof"||this.mode==="rank"||this.mode==="rules"||this.mode==="pause")&&(this._sk=(this._sk||0)+1)%6)return;let c=t.Q.lite?15e5:44e5,h=Math.min(t.Q.dpr,devicePixelRatio||1,Math.sqrt(c/(i*n)))*this.fps.s;(i!==t.w||n!==t.h||Math.abs(h-t.d)>.02)&&t.size(i,n,h);{let _=this.env.top?this.env.top():64;_!==this._tp&&(this._tp=_,this.el.style.setProperty("--top",_+"px"))}t.light(this.hr(),this.sky(),this.vt),this.camera(a);let u=t.cam.position;this.occl(a),this.fl.update(a,this.vt,t.cam),t.gust(e.W,e.C.box,a);let d=this.me,f=pe(18,90,u.y),m=et(170,640,f),x=this.mode==="brief";t.wsize=x?e.C.rad*2.2:m,t.wx=x?e.C.cx:et(d.x,d.x,f),t.wz=x?e.C.cz:d.z,this.wk.update(a,this.vt,e.obst,t.cam);let p=d.started?e.C.route[d.leg]:null,g=p&&p.m&&$t(p.x-d.x,p.z-d.z)<95;g&&this.nx!==d.leg&&(this.nx=d.leg,this.arcO=Ud(p,6.4)),this.mk.update(a,this.vt,{arc:g&&!d.fin&&this.set.help?this.arcO:null}),t.water.update(this.vt,u.x,u.z,t.sky),t.water.u.uGustV.value=et(1,1.35,f),t.setShadow(d.x,d.z,et(20,105,f)),t.render(),(this.mode==="race"||this.mode==="tour")&&this.hudUp(a),this.perf(a,r)}occl(t){let e=this.E.cam.position,i=this.me;for(let n of this.race.boats){let r=0;if(!n.me&&this.mode==="race"){let a=Math.hypot(n.x-e.x,n.z-e.z);if(e.y<16){r=tt((11-a)/5,0,1);let l=i.x-e.x,c=i.z-e.z,h=Math.hypot(l,c),u=((n.x-e.x)*l+(n.z-e.z)*c)/(h*h);if(u>0&&u<.9){let d=Math.abs((n.x-e.x)*c-(n.z-e.z)*l)/h;r=Math.max(r,tt((5.2-d)/2.5,0,1))}}}n.vis.fade=Ne(n.vis.fade||0,r*.86,6,t),n.vis.fade<.02&&(n.vis.fade=0)}}perf(t,e){let i=this.fps,n=e-(i.p||e);if(i.p=e,this.mode!=="race"||document.hidden||n>90||n<=0||this.vt-this.t0<2.5)return;let r=i.a||(i.a=[]);if(r.push(n),r.length<70)return;r.sort((o,l)=>o-l);let a=i.ms=r[r.length>>1];i.a=[],a>21.5?(i.lo++,i.hi=0):a<17.4?(i.hi++,i.lo=0):i.lo=i.hi=0,i.lo>=2&&i.s>.56?(i.s=Math.max(.55,i.s*.85),i.lo=0,i.cap=i.s*1.05):i.hi>=6&&i.s<1&&i.s*1.1<(i.cap||9)&&(i.s=Math.min(1,i.s*1.1),i.hi=0)}proj(t,e,i,n){let r=this._v||(this._v=new U);return r.set(t,e,i).project(this.E.cam),n.x=(r.x*.5+.5)*this.E.w,n.y=(.5-r.y*.5)*this.E.h,n.f=r.z<1,n}hudUp(t){let e=this.race,i=this.me,n=this.h,r=e.C,a=this.N=e.nav(i),o=i.started?r.route[Math.min(i.leg,r.route.length-1)]:null;this._h1=(this._h1||0)-t;let l=i.started?o.fin?{t:"C",c:"#1552c8",k:"c"}:o.gate?{t:"K",c:"#ff5a12",k:""}:{t:o.m.n,c:"#ff5a12",k:""}:{t:"R",c:"#e0a800",k:"r"},c=(u,d)=>{u._t!==d&&(u._t=d,u.textContent=d)},h=this._fr=(this._fr||0)+1;if(this.dw=Ne(this.dw||i.tws,i.tws,3,t),this.da=Bc(this.da||0,i.twa,7,t),h&1){let u=this.h.w;(!u._w||h%60===1)&&(u._w=Math.round(u.clientWidth*Math.min(2,devicePixelRatio||1))),u._w&&u.width!==u._w&&(u.width=u.height=u._w),Od(u,e,{nav:a,twa:this.da,g:i.g,mk:l,help:this.set.help&&!i.fin})}if(this._h2=(this._h2==null?.05:this._h2)-t,this._h2<=0&&(this._h2=.125,this.mapc.offsetParent&&Bd(this.mapc,e,this.E.gd,this.E.gN,this.E._gb,{nav:a,started:i.started,nx:o&&o.m?o.m.i:-1})),this._h1<=0){this._h1=.1,c(n.pl,i.pl+"."),c(n.pn,"/ "+e.boats.length),c(n.tm,e.t<0?"−"+Ur(-e.t+.99):Ur(i.fin?i.finT:e.t)),c(n.nx,l.t),n.nx.className!==l.k&&(n.nx.className=l.k);{let g=(i.started?o.fin?k("Befutó"):o.gate?k("Kapu"):k("bója"):k(i.ocs?"Vissza a rajtvonal mögé!":"Rajtvonal"))+` <small>${Math.round(a.d)} m</small>`;n.nt._h!==g&&(n.nt._h=g,n.nt.innerHTML=g)}[...n.pb.children].forEach((g,_)=>{let S=i.started&&_<i.leg?"k":i.started&&_===i.leg?"m":"";if(g.className!==S&&(g.className=S),S==="m"){let y=Math.round(tt(1-a.d/o.len,0,1)*50)*2+"%";g._f!==y&&(g._f=y,g.style.setProperty("--f",y))}});let u=Math.abs(i.twa)/pt,d=kd(u,i.side);n.wt.classList.toggle("bad",u<30&&e.t>1&&!i.fin);let f=n.wt.firstChild;c(f.firstChild,k(d[0])),c(f.lastChild,k(d[1]));let m=n.wt.lastChild,x=m.children[0].firstChild;c(x,this.dw.toFixed(0));{let g=i.g>.25?"up":i.g<-.25?"dn":"";x.className!==g&&(x.className=g)}c(m.children[1].firstChild,(Math.max(0,i.v)*Zc).toFixed(1).replace(".",","));let p=u>76||i.spT>.5;if(n.sp.classList.toggle("hide",!p||!i.started),n.sp.classList.toggle("act",i.spT>.5),n.pe.classList.toggle("hide",!i.pen),i.pen&&c(n.pe.lastChild,i.pen>1?i.pen+" × 360°":"360°"),n.tk.classList.toggle("act",!!(this.auto&&this.auto.k)),n.ls.offsetParent){let g=n.ls.children,_=e.ord,S=tt(Math.floor((this.E.h-n.ls.offsetTop-152)/25),0,g.length),y=_.indexOf(i),w=S<g.length?y<S-1?0:Math.min(y-S+2,g.length-S):0;n.ls.style.visibility=S<4?"hidden":"";for(let M=0;M<g.length;M++){let v=M<S?"":"none";if(g[M].style.display!==v&&(g[M].style.display=v),M>=S)continue;let b=_[w&&M?M+w:M],R=g[M].children,A=b.me?"me":"";g[M].className!==A&&(g[M].className=A),c(R[0],String(b.pl)),R[1]._c!==b.look.c&&(R[1]._c=b.look.c,R[1].style.background=b.look.c),c(R[2],b.me&&this.st.d.name||b.n),c(R[3],b.pen?"360°":b.ocs?k("vissza"):b.fin?k("célban"):"")}}}{let u=this._o||(this._o={}),d=this.tag,f=this.E.w,m=this.E.h,x,p,g=3.6;o?(x=o.x,p=o.z,o.m&&(x=e.marks[o.m.i].x,p=e.marks[o.m.i].z)):(x=a.x,p=a.z,g=.8),this.proj(x,g,p,u);let _=f>900&&m>520,S=_?262:44,y=_?f-250:f-44,w=_?86:m>520?178:60,M=m-(_?130:m>520?176:110),v=u.f&&u.x>S-20&&u.x<y+20&&u.y>(_?74:w-60)&&u.y<M&&!(!_&&u.x>y-120&&u.y<w+110),b=u.x,R=u.y;if(d.classList.toggle("edge",!v),!v){let L=(S+y)/2,C=(w+M)/2,P=u.x-L,N=u.y-C;u.f||(P=-P,N=Math.abs(N)+m*.3);let O=Math.min((y-S)/2/Math.max(1,Math.abs(P)),(M-w)/2/Math.max(1,Math.abs(N)));b=L+P*Math.min(1,O),R=C+N*Math.min(1,O),!_&&m>520&&R<420&&(b=Math.min(b,f-186)),!_&&m<=520&&R<190&&(b=tt(b,210,f-300)),d.children[1].style.transform=`rotate(${Math.atan2(u.f?u.y-R:N,u.f?u.x-b:P)}rad)`}d.children[1].style.display=v?"none":"";let A=d.firstChild;A.className=l.k,A.firstChild.textContent=l.t,d.lastChild.textContent=Math.round(a.d)+" m",d.style.transform=`translate(${b|0}px,${R|0}px) translate(-50%,${v?"-100%":"-50%"})`,d.style.display=i.fin?"none":""}{let u={},d=this.E.cam.position.y,f=e.boats.filter(x=>!x.me&&!x.gone&&x.vis.fade<.3).map(x=>[Math.hypot(x.x-i.x,x.z-i.z),x]).filter(x=>x[0]<75).sort((x,p)=>x[0]-p[0]);this.nmE.forEach((x,p)=>{let g=f[p];if(!g){x.style.display="none";return}if(this.proj(g[1].x,11.8,g[1].z,u),!u.f||u.y<40||u.y>this.E.h||u.x<0||u.x>this.E.w||this.hail&&this.hail.b===g[1]){x.style.display="none";return}x.style.display="",x.firstChild.style.background=g[1].look.c,x.lastChild.textContent=g[1].n+(g[1].pen?" · 360°":""),x.style.transform=`translate(${u.x|0}px,${u.y|0}px) translate(-50%,-100%)`}),d>24?(this.proj(i.x,12.5,i.z,u),this.sel1.style.display="",this.sel1.style.transform=`translate(${u.x|0}px,${u.y|0}px)`):this.sel1.style.display="none";let m=this.hail;if(m&&this.t-m.t<2.8){this.proj(m.b.x,8,m.b.z,u);let x=tt(u.f?u.x:this.E.w-u.x,90,this.E.w-90),p=tt(u.y,120,this.E.h*.6);this.hailE.style.display="",this.hailE.textContent=eh[m.r],this.hailE.style.transform=`translate(${x|0}px,${p|0}px) translate(-50%,-100%)`}else this.hailE.style.display="none"}}close(){document.removeEventListener("visibilitychange",this.vis),this.snd.stop(),this.mode="off",this.ready=!1;try{this.dropRace(),this.E&&this.E.free()}catch{}setTimeout(()=>this.el.remove(),300)}};window.ZRegatta3D=(s,t)=>new fl(s,t);})();
