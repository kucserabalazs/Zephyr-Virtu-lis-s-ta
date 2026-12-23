/* Zephyr Vitorlás-regatta 3D – összeépített fájl, kézzel ne módosítsd; forrása: forras/regatta3d/ (three.js r188, MIT) */
(()=>{var Hh=0,Wl=1,Vh=2;var is=1,Gh=2,Os=3,kn=0,Ye=1,Ce=2,ns=0,Bs=1,wr=2,ql=3,Xl=4,ss=5;var rs=100,Wh=101,qh=102,Xh=103,$h=104,Yh=200,hi=201,Zh=202,jh=203,$l=204,Yl=205,Kh=206,Jh=207,Qh=208,tu=209,eu=210,iu=211,nu=212,su=213,ru=214,xa=0,va=1,_a=2,Cs=3,ya=4,Ma=5,ba=6,Sa=7,Zl=0,au=1,ou=2,Pi=0,jl=1,Kl=2,Jl=3,Ql=4,tc=5,ec=6,ic=7;var nc=300,yn=301,On=302,as=303,Tr=304,Ri=1e3,Yi=1001,wa=1002,be=1003,$a=1004;var sc=1005;var Me=1006,lu=1007;var li=1008;var ui=1009,rc=1010,ac=1011,Hs=1012,Ya=1013,Vi=1014,yi=1015,qe=1016,Za=1017,ja=1018,os=1020,oc=35902,lc=35899,cc=1021,hc=1022,Mi=1023,ji=1026,tn=1027,Ka=1028,Ja=1029,Bn=1030,Qa=1031;var to=1033,Er=33776,Ar=33777,Rr=33778,Cr=33779,eo=35840,io=35841,no=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37488,co=37489,Pr=37490,ho=37491,uo=37808,fo=37809,po=37810,mo=37811,go=37812,xo=37813,vo=37814,_o=37815,yo=37816,Mo=37817,bo=37818,So=37819,wo=37820,To=37821,Eo=36492,Ao=36494,Ro=36495,Co=36283,Po=36284,Ir=36285,Io=36286;var ar=2300,Ta=2301,pa=2302,Fl=2303,kl=2400,Ol=2401,Bl=2402;var cu=3200;var Lo=0,hu=1,Mn="",Fe="srgb",Ki="srgb-linear",or="linear",oe="srgb";var ma=7680;var uu=519,du=512,fu=513,pu=514,uc=515,mu=516,gu=517,dc=518,fc=519,xu=35044,en=35048;var pc="300 es",Ai=2e3,Ps=2001;function Wd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var qd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qd.Float16Array=Float16Array);function Xd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Is(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vu(){let n=Is("canvas");return n.style.display="block",n}var dh={},Ls=null;function mc(...n){let t="THREE."+n.shift();Ls?Ls("log",t,...n):console.log(t,...n)}function _u(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ot(...n){n=_u(n);let t="THREE."+n.shift();if(Ls)Ls("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ft(...n){n=_u(n);let t="THREE."+n.shift();if(Ls)Ls("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Zi(...n){let t=n.join(" ");t in dh||(dh[t]=!0,Ot(...n))}function yu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Mu={[xa]:xa,[_a]:ba,[ya]:ya,[Cs]:Ma,[va]:va,[ba]:_a,[Sa]:Sa,[Ma]:Cs},Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fl=Math.PI/180,Ea=180/Math.PI;function Lr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function $d(n,t){return(n%t+t)%t}function pl(n,t,e){return(1-e)*n+e*t}function Do(n){return Math.pow(2,Math.floor(Math.log2(n)))}function gc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Zd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Mc=class Mc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mc.prototype.isVector2=!0;var It=Mc,We=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bc=class bc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bc.prototype.isVector3=!0;var z=bc,ml=new z,fh=new We,Sc=class Sc{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],x=s[0],m=s[3],g=s[6],_=s[1],w=s[4],y=s[7],S=s[2],M=s[5],v=s[8];return r[0]=a*x+o*_+l*S,r[3]=a*m+o*w+l*M,r[6]=a*g+o*y+l*v,r[1]=c*x+h*_+d*S,r[4]=c*m+h*w+d*M,r[7]=c*g+h*y+d*v,r[2]=u*x+f*_+p*S,r[5]=u*m+f*w+p*M,r[8]=u*g+f*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gl.makeScale(t,e)),this}rotate(t){return Zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return Zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sc.prototype.isMatrix3=!0;var Bt=Sc,gl=new Bt,ph=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){let n={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=xn(s.r),s.g=xn(s.g),s.b=xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mn?or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ki]:{primaries:t,whitePoint:i,transfer:or,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),n}var ie=jd();function xn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fs,Aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fs===void 0&&(fs=Is("canvas")),fs.width=t.width,fs.height=t.height;let s=fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Is("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xn(e[i]/255)*255):e[i]=xn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kd=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xl(s[a].image)):r.push(xl(s[a]))}else r=xl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function xl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Aa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Jd=0,vl=new z,ei=class n extends Ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yi,s=Yi,r=Me,a=li,o=Mi,l=ui,c=n.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Lr(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=nc;ei.DEFAULT_ANISOTROPY=1;var wc=class wc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(f+1)/2,S=(g+1)/2,M=(h+u)/4,v=(d+x)/4,b=(p+m)/4;return w>y&&w>S?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=M/i,r=v/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=b/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=v/r,s=b/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wc.prototype.isVector4=!0;var se=wc,Ra=class extends Ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Te=class extends Ra{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},lr=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ca=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xa=class Xa{constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,p,x,m)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xa().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qd,t,tf)}lookAt(t,e,i){let s=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),An.crossVectors(i,pi),An.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),An.crossVectors(i,pi)),An.normalize(),Vr.crossVectors(pi,An),s[0]=An.x,s[4]=Vr.x,s[8]=pi.x,s[1]=An.y,s[5]=Vr.y,s[9]=pi.y,s[2]=An.z,s[6]=Vr.z,s[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],w=i[7],y=i[11],S=i[15],M=s[0],v=s[4],b=s[8],R=s[12],A=s[1],P=s[5],D=s[9],I=s[13],U=s[2],k=s[6],W=s[10],B=s[14],j=s[3],X=s[7],Q=s[11],vt=s[15];return r[0]=a*M+o*A+l*U+c*j,r[4]=a*v+o*P+l*k+c*X,r[8]=a*b+o*D+l*W+c*Q,r[12]=a*R+o*I+l*B+c*vt,r[1]=h*M+d*A+u*U+f*j,r[5]=h*v+d*P+u*k+f*X,r[9]=h*b+d*D+u*W+f*Q,r[13]=h*R+d*I+u*B+f*vt,r[2]=p*M+x*A+m*U+g*j,r[6]=p*v+x*P+m*k+g*X,r[10]=p*b+x*D+m*W+g*Q,r[14]=p*R+x*I+m*B+g*vt,r[3]=_*M+w*A+y*U+S*j,r[7]=_*v+w*P+y*k+S*X,r[11]=_*b+w*D+y*W+S*Q,r[15]=_*R+w*I+y*B+S*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*f-c*u,w=o*f-c*d,y=o*u-l*d,S=a*f-c*h,M=a*u-l*h,v=a*d-o*h;return e*(x*_-m*w+g*y)-i*(p*_-m*S+g*M)+s*(p*w-x*S+g*v)-r*(p*y-x*M+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-i*a,w=e*l-s*a,y=e*c-r*a,S=i*l-s*o,M=i*c-r*o,v=s*c-r*l,b=h*x-d*p,R=h*m-u*p,A=h*g-f*p,P=d*m-u*x,D=d*g-f*x,I=u*g-f*m,U=_*I-w*D+y*P+S*A-M*R+v*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return t[0]=(o*I-l*D+c*P)*k,t[1]=(s*D-i*I-r*P)*k,t[2]=(x*v-m*M+g*S)*k,t[3]=(u*M-d*v-f*S)*k,t[4]=(l*A-a*I-c*R)*k,t[5]=(e*I-s*A+r*R)*k,t[6]=(m*y-p*v-g*w)*k,t[7]=(h*v-u*y+f*w)*k,t[8]=(a*D-o*A+c*b)*k,t[9]=(i*A-e*D-r*b)*k,t[10]=(p*M-x*y+g*_)*k,t[11]=(d*y-h*M-f*_)*k,t[12]=(o*R-a*P-l*b)*k,t[13]=(e*P-i*R+s*b)*k,t[14]=(x*w-p*S-m*_)*k,t[15]=(h*S-d*w+u*_)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,m=a*d,g=o*d,_=l*c,w=l*h,y=l*d,S=i.x,M=i.y,v=i.z;return s[0]=(1-(x+g))*S,s[1]=(f+y)*S,s[2]=(p-w)*S,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(u+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+w)*v,s[9]=(m-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ps.set(s[0],s[1],s[2]).length(),o=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fi.copy(this);let c=1/a,h=1/o,d=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=d,Fi.elements[9]*=d,Fi.elements[10]*=d,e.setFromRotationMatrix(Fi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ai,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Ai)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ps)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ai,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Ai)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ps)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Xa.prototype.isMatrix4=!0;var Wt=Xa,ps=new z,Fi=new Wt,Qd=new z(0,0,0),tf=new z(1,1,1),An=new z,Vr=new z,pi=new z,gh=new Wt,xh=new We,gi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xh.setFromEuler(this),this.setFromQuaternion(xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ef=0,vh=new z,ms=new We,dn=new Wt,Gr=new z,tr=new z,nf=new z,sf=new We,_h=new z(1,0,0),yh=new z(0,1,0),Mh=new z(0,0,1),bh={type:"added"},rf={type:"removed"},gs={type:"childadded",child:null},_l={type:"childremoved",child:null},yl=!0,Ml=!0,ci=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new gi,i=new We,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Bt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=yl,this.matrixWorldAutoUpdate=Ml,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return vh.copy(t).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Gr.copy(t):Gr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(tr,Gr,this.up):dn.lookAt(Gr,tr,this.up),this.quaternion.setFromRotationMatrix(dn),s&&(dn.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(dn),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bh),gs.child=t,this.dispatchEvent(gs),gs.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rf),_l.child=t,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bh),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml=t}};ci.DEFAULT_UP=new z(0,1,0);var ai=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},af={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(af)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ai;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Xn={h:0,s:0,l:0};function bl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=$d(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=bl(a,r,t+1/3),this.g=bl(a,r,t),this.b=bl(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function i(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let i=bu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return ie.workingToColorSpace(Qe.copy(this),t),Math.round(Qt(Qe.r*255,0,255))*65536+Math.round(Qt(Qe.g*255,0,255))*256+Math.round(Qt(Qe.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Fe){ie.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(Xn),ki.s===0&&(ki.h=Xn.h),Xn.s===0&&(Xn.h=ki.h);let i=pl(ki.h,Xn.h,e),s=pl(ki.s,Xn.s,e),r=pl(ki.l,Xn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Vt;Vt.NAMES=bu;var In=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new z,fn=new z,Sl=new z,pn=new z,xs=new z,vs=new z,Sh=new z,wl=new z,Tl=new z,El=new z,Al=new se,Rl=new se,Cl=new se,hr=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Oi.subVectors(t,e),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Oi.subVectors(s,e),fn.subVectors(i,e),Sl.subVectors(t,e);let a=Oi.dot(Oi),o=Oi.dot(fn),l=Oi.dot(Sl),c=fn.dot(fn),h=fn.dot(Sl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pn.x),l.addScaledVector(a,pn.y),l.addScaledVector(o,pn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Al.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),Al.fromBufferAttribute(t,e),Rl.fromBufferAttribute(t,i),Cl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Al,r.x),a.addScaledVector(Rl,r.y),a.addScaledVector(Cl,r.z),a}static isFrontFacing(t,e,i,s){return Oi.subVectors(i,e),fn.subVectors(t,e),Oi.cross(fn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Oi.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,i),vs.subVectors(r,i),wl.subVectors(t,i);let l=xs.dot(wl),c=vs.dot(wl);if(l<=0&&c<=0)return e.copy(i);Tl.subVectors(t,s);let h=xs.dot(Tl),d=vs.dot(Tl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(xs,a);El.subVectors(t,r);let f=xs.dot(El),p=vs.dot(El);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(vs,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Sh.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Sh,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(xs,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bi):Bi.fromBufferAttribute(r,a),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wr.copy(i.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(er),qr.subVectors(this.max,er),_s.subVectors(t.a,er),ys.subVectors(t.b,er),Ms.subVectors(t.c,er),!Pl(of,_s,ys,Ms,qr)))return!1;Rn.subVectors(ys,_s),Cn.subVectors(Ms,ys),$n.subVectors(_s,Ms);let e=[0,-Rn.z,Rn.y,0,-Cn.z,Cn.y,0,-$n.z,$n.y,Rn.z,0,-Rn.x,Cn.z,0,-Cn.x,$n.z,0,-$n.x,-Rn.y,Rn.x,0,-Cn.y,Cn.x,0,-$n.y,$n.x,0];return Pl(e,_s,ys,Ms,qr)?(Xr.crossVectors(Rn,Cn),e=[Xr.x,Xr.y,Xr.z],Pl(e,_s,ys,Ms,qr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mn=[new z,new z,new z,new z,new z,new z,new z,new z],Bi=new z,Wr=new Qi,_s=new z,ys=new z,Ms=new z,Rn=new z,Cn=new z,$n=new z,er=new z,qr=new z,Xr=new z,Yn=new z,of=[1,0,0,0,1,0,0,0,1];function Pl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Yn.fromArray(n,r);let o=s.x*Math.abs(Yn.x)+s.y*Math.abs(Yn.y)+s.z*Math.abs(Yn.z),l=t.dot(Yn),c=e.dot(Yn),h=i.dot(Yn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var De=new z,$r=new It,lf=0,Ge=class extends Ji{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xu,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=t!==void 0?gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$r.fromBufferAttribute(this,e),$r.applyMatrix3(t),this.setXY(e,$r.x,$r.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zd(t,this.array)}};var ur=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var dr=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},cf=new Qi,ir=new z,Il=new z,Ln=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Il)),this.expandByPoint(ir.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hf=0,Ei=new Wt,Ll=new ci,bs=new z,mi=new Qi,nr=new Qi,Xi=new z,Yr=new z,Zr=new z,Ee=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wd(t)?dr:ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,i){return Ei.makeTranslation(t,e,i),this.applyMatrix4(Ei),this}scale(t,e,i){return Ei.makeScale(t,e,i),this.applyMatrix4(Ei),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Yr.addVectors(this.boundingBox.min,mi.min),Zr.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Yr),this.boundingBox.expandByPoint(Zr)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yr.addVectors(mi.min,nr.min),Zr.addVectors(mi.max,nr.max),mi.expandByPoint(Yr),mi.expandByPoint(Zr)):(mi.expandByPoint(nr.min),mi.expandByPoint(nr.max))}mi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Xi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xi.fromBufferAttribute(o,c),l&&(bs.fromBufferAttribute(t,c),Xi.add(bs)),s=Math.max(s,i.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new z,l[R]=new z;let h=new z,d=new z,u=new z,f=new It,p=new It,x=new It,m=new z,g=new z;function _(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,P),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(D),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(D),o[R].add(m),o[A].add(m),o[P].add(m),l[R].add(g),l[A].add(g),l[P].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,A=w.length;R<A;++R){let P=w[R],D=P.start,I=P.count;for(let U=D,k=Math.min(t.count,D+I);U<k;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new z,S=new z,M=new z,v=new z;function b(R){M.fromBufferAttribute(s,R),v.copy(M);let A=o[R];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),S.crossVectors(v,A);let D=S.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,D)}for(let R=0,A=i.count;R<A;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xi.fromBufferAttribute(t,e),Xi.normalize(),t.setXYZ(e,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Ge(u,h,d)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dl=new z,uf=new z,df=new Bt,Hi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Dl.subVectors(i,e).cross(uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||df.getNormalMatrix(t),s=this.coplanarPoint(Dl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ff=0,Dn=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Bs,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Yl,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Hi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new It().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gn=new z,Nl=new z,jr=new z,Kr=new z,Pa=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Nl.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),Kr.copy(this.origin).sub(Nl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(jr),o=Kr.dot(this.direction),l=-Kr.dot(jr),c=Kr.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nl).addScaledVector(jr,u),f}intersectSphere(t,e){if(t.radius<0)return null;gn.subVectors(t.center,this.origin);let i=gn.dot(this.direction),s=gn.dot(gn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,w=i.z-a.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(h),v,b,R,A,P,D,I,U,k,W,B,j;if(y>=S&&y>=M?(R=l,D=d,k=p,j=g,l>=0?(v=c,b=h,A=u,P=f,I=x,U=m,W=_,B=w):(v=h,b=c,A=f,P=u,I=m,U=x,W=w,B=_)):S>=M?(R=c,D=u,k=x,j=_,c>=0?(v=h,b=l,A=f,P=d,I=m,U=p,W=w,B=g):(v=l,b=h,A=d,P=f,I=p,U=m,W=g,B=w)):(R=h,D=f,k=m,j=w,h>=0?(v=l,b=c,A=d,P=u,I=p,U=x,W=g,B=_):(v=c,b=l,A=u,P=d,I=x,U=p,W=_,B=g)),R===0)return null;let X=v/R,Q=b/R,vt=1/R,bt=A-X*D,Jt=P-Q*D,K=I-X*k,_t=U-Q*k,wt=W-X*j,Dt=B-Q*j,yt=wt*_t-Dt*K,Gt=bt*Dt-Jt*wt,Ie=K*Jt-_t*bt;if(s){if(yt<0||Gt<0||Ie<0)return null}else if((yt<0||Gt<0||Ie<0)&&(yt>0||Gt>0||Ie>0))return null;let Nt=yt+Gt+Ie;if(Nt===0)return null;let he=vt*(yt*D+Gt*k+Ie*j);return(Nt>0?he<0:he>0)?null:this.at(he/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zs=class extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wh=new Wt,Zn=new Pa,Jr=new Ln,Th=new z,Qr=new z,ta=new z,ea=new z,Eh=new z,Ah=new z,Rh=new z,ia=new It,na=new It,sa=new It,zl=new se,ra=new se,Ch=new z,aa=new z,le=class extends ci{constructor(t=new Ee,e=new zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ra.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(zl.fromBufferAttribute(a[c],e),o?ra.addScaledVector(zl,d):ra.addScaledVector(zl.sub(i),d))}i.add(ra)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere),Jr.applyMatrix4(r),Zn.copy(t.ray).recast(t.near),!(Jr.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Jr,Th)===null||Zn.origin.distanceToSquared(Th)>(t.far-t.near)**2))&&(wh.copy(r).invert(),Zn.copy(t.ray).applyMatrix4(wh),!(i.boundingBox!==null&&Zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,S=w;y<S;y+=3){let M=o.getX(y),v=o.getX(y+1),b=o.getX(y+2);s=oa(this,g,t,i,c,h,d,M,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);s=oa(this,a,t,i,c,h,d,_,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,S=w;y<S;y+=3){let M=y,v=y+1,b=y+2;s=oa(this,g,t,i,c,h,d,M,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,w=m+1,y=m+2;s=oa(this,a,t,i,c,h,d,_,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function pf(n,t,e,i,s,r,a,o){let l;if(t.side===Ye?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===kn,o),l===null)return null;aa.copy(o),aa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:n}}function oa(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Qr),n.getVertexAttribute("position",l,ta),n.getVertexAttribute("position",c,ea);let h=pf(n,t,e,i,Qr,ta,ea,Ch);if(h){let d=new z;hr.getBarycoord(Ch,Qr,ta,ea,d),s&&(n.getVertexAttribute("uv",o,ia),n.getVertexAttribute("uv",l,na),n.getVertexAttribute("uv",c,sa),h.uv=new It().addScaledVector(ia,d.x).addScaledVector(na,d.y).addScaledVector(sa,d.z)),r&&(n.getVertexAttribute("uv1",o,ia),n.getVertexAttribute("uv1",l,na),n.getVertexAttribute("uv1",c,sa),h.uv1=new It().addScaledVector(ia,d.x).addScaledVector(na,d.y).addScaledVector(sa,d.z)),a&&(n.getVertexAttribute("normal",o,Eh),n.getVertexAttribute("normal",l,Ah),n.getVertexAttribute("normal",c,Rh),h.normal=new z().addScaledVector(Eh,d.x).addScaledVector(Ah,d.y).addScaledVector(Rh,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};hr.getNormal(Qr,ta,ea,u.normal),h.face=u,h.barycoord=d}return h}var Kn=class extends ei{constructor(t=null,e=1,i=1,s,r,a,o,l,c=be,h=be,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class extends Ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new Wt,Ph=new Wt,la=[],Ih=new Qi,mf=new Wt,sr=new le,rr=new Ln,Ci=class extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ss),Ih.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Ih)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ss),rr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(i),t.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),Ph.multiplyMatrices(i,Ss),sr.matrixWorld=Ph,sr.raycast(t,la);for(let a=0,o=la.length;a<o;a++){let l=la[a];l.instanceId=r,l.object=this,e.push(l)}la.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kn(new Float32Array(s*this.count),s,this.count,Ka,yi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},jn=new Ln,gf=new It(.5,.5),ca=new z,Nn=class{constructor(t=new Hi,e=new Hi,i=new Hi,s=new Hi,r=new Hi,a=new Hi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],w=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,g-p,S-_).normalize(),s[1].setComponents(c+a,f+h,g+p,S+_).normalize(),s[2].setComponents(c+o,f+d,g+x,S+w).normalize(),s[3].setComponents(c-o,f-d,g-x,S-w).normalize(),i)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,f-u,g-m,S-y).normalize();else if(s[4].setComponents(c-l,f-u,g-m,S-y).normalize(),e===Ai)s[5].setComponents(c+l,f+u,g+m,S+y).normalize();else if(e===Ps)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(t){jn.center.set(0,0,0);let e=gf.distanceTo(t.center);return jn.radius=.7071067811865476+e,jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ca.x=s.normal.x>0?t.max.x:t.min.x,ca.y=s.normal.y>0?t.max.y:t.min.y,ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lh=new Wt,Ia=class n{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Nn),i[s].setFromProjectionMatrix(Lh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Nn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var fr=class extends ei{constructor(t=[],e=yn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jn=class extends ei{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vn=class extends ei{constructor(t,e,i=Vi,s,r,a,o=be,l=be,c,h=ji,d=1){if(h!==ji&&h!==tn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pr=class extends vn{constructor(t,e=Vi,i=yn,s,r,a=be,o=be,l,c=ji){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mr=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Us=class n extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function p(x,m,g,_,w,y,S,M,v,b,R){let A=y/v,P=S/b,D=y/2,I=S/2,U=M/2,k=v+1,W=b+1,B=0,j=0,X=new z;for(let Q=0;Q<W;Q++){let vt=Q*P-I;for(let bt=0;bt<k;bt++){let Jt=bt*A-D;X[x]=Jt*_,X[m]=vt*w,X[g]=U,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=M>0?1:-1,h.push(X.x,X.y,X.z),d.push(bt/v),d.push(1-Q/b),B+=1}}for(let Q=0;Q<b;Q++)for(let vt=0;vt<v;vt++){let bt=u+vt+k*Q,Jt=u+vt+k*(Q+1),K=u+(vt+1)+k*(Q+1),_t=u+(vt+1)+k*Q;l.push(bt,Jt,_t),l.push(Jt,K,_t),j+=6}o.addGroup(f,j,R),f+=j,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qn=class n extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=i/2,g=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function _(){let y=new z,S=new z,M=0,v=(e-t)/i;for(let b=0;b<=r;b++){let R=[],A=b/r,P=A*(e-t)+t;for(let D=0;D<=s;D++){let I=D/s,U=I*l+o,k=Math.sin(U),W=Math.cos(U);S.x=P*k,S.y=-A*i+m,S.z=P*W,d.push(S.x,S.y,S.z),y.set(k,v,W).normalize(),u.push(y.x,y.y,y.z),f.push(I,1-A),R.push(p++)}x.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let A=x[R][b],P=x[R+1][b],D=x[R+1][b+1],I=x[R][b+1];(t>0||R!==0)&&(h.push(A,P,I),M+=3),(e>0||R!==r-1)&&(h.push(P,D,I),M+=3)}c.addGroup(g,M,0),g+=M}function w(y){let S=p,M=new It,v=new z,b=0,R=y===!0?t:e,A=y===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),p++;let P=p;for(let D=0;D<=s;D++){let U=D/s*l+o,k=Math.cos(U),W=Math.sin(U);v.x=R*W,v.y=m*A,v.z=R*k,d.push(v.x,v.y,v.z),u.push(0,A,0),M.x=k*.5+.5,M.y=W*.5*A+.5,f.push(M.x,M.y),p++}for(let D=0;D<s;D++){let I=S+D,U=P+D;y===!0?h.push(U,U+1,I):h.push(U+1,U,I),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gr=class n extends Ee{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new z,u=new It,f=new z,p=new z,x=new z,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=e;_++){let w=i+_*h*s,y=Math.sin(w),S=Math.cos(w);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*y,d.y=t[M].y,d.z=t[M].x*S,a.push(d.x,d.y,d.z),u.x=_/e,u.y=M/(t.length-1),o.push(u.x,u.y);let v=l[3*M+0]*y,b=l[3*M+1],R=l[3*M+0]*S;c.push(v,b,R)}}for(let _=0;_<e;_++)for(let w=0;w<t.length-1;w++){let y=w+_*t.length,S=y,M=y+t.length,v=y+t.length+1,b=y+1;r.push(S,M,b),r.push(v,b,M)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var xi=class n extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*u-a;for(let w=0;w<c;w++){let y=w*d-r;p.push(y,-_,0),x.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let w=_+c*g,y=_+c*(g+1),S=_+1+c*(g+1),M=_+1+c*g;f.push(w,y,M),f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var xr=class n extends Ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new z,u=new z,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],w=g/i,y=a+w*o,S=t*Math.cos(y),M=Math.sqrt(t*t-S*S),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let R=b/e,A=s+R*r;d.x=-M*Math.cos(A),d.y=S,d.z=M*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(R+v,1-w),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let w=h[g][_+1],y=h[g][_],S=h[g+1][_],M=h[g+1][_+1];(g!==0||a>0)&&f.push(w,y,M),(g!==i-1||l<Math.PI)&&f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ls(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Dh(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Dh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ii(n){let t={};for(let e=0;e<n.length;e++){let i=ls(n[e]);for(let s in i)t[s]=i[s]}return t}function Dh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function xf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var No={clone:ls,merge:ii},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ce=class extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=_f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=xf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new It().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new se().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},La=class extends ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vi=class extends Dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ts=class extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ws(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ha(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var zn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends zn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kl,endingEnd:kl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ol:r=t,o=2*e-i;break;case Bl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ol:a=t,l=2*i-e;break;case Bl:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,w=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+_*a[c+S]+w*a[l+S]+y*a[d+S];return r}},za=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ua=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends zn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*u+p*2,_=d[g],w=d[g+1],y=t*u+p*2,S=h[y],M=h[y+1],v=Mf(i,e,_,S,s);r[p]=Su(v,x,w,M,m)}return r}};function Su(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function yf(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Mf(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Su(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=yf(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _i=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ha(t.settings)&&(i.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case pa:e=this.InterpolantFactoryMethodSmooth;break;case Fl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ot("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ha(this.settings)&&(Nh(this.settings.inTangents,t),Nh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ha(this.settings)&&(zh(this.settings.inTangents,t),zh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Xd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function zh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Ta;var Un=class extends _i{constructor(t,e,i){super(t,e,i)}};Un.prototype.ValueTypeName="bool";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=ar;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}};ka.prototype.ValueTypeName="color";var Oa=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}};Oa.prototype.ValueTypeName="number";var Ba=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)We.slerpFlat(r,0,a,c-o,a,c,l);return r}},vr=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends _i{constructor(t,e,i){super(t,e,i)}};Fn.prototype.ValueTypeName="string";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=ar;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}};Ha.prototype.ValueTypeName="vector";var ga={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Uh(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Uh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Uh(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Va=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wu=new Va,Fs=class{constructor(t){this.manager=t!==void 0?t:wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=new WeakMap,Ga=class extends Fs{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ga.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ts.get(a);d===void 0&&(d=[],Ts.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Is("img");function l(){h(),e&&e(this);let d=Ts.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Ts.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),ga.remove(`image:${t}`);let u=Ts.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Ts.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ga.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var _r=class extends Fs{constructor(t){super(t)}load(t,e,i,s){let r=new ei,a=new Ga(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},yr=class extends ci{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Mr=class extends yr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ul=new Wt,Fh=new z,kh=new z,Wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nn,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fh),kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ul.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ul,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ua=new z,da=new We,$i=new z,br=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ua,da,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ua,da,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,$i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pn=new z,Oh=new It,Bh=new It,ti=class extends br{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z)}getViewSize(t,e){return this.getViewBounds(t,Oh,Bh),e.subVectors(Bh,Oh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _n=class extends br{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hl=class extends Wa{constructor(){super(new _n(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new Hl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var es=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Es=-90,As=1,ks=class extends ci{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(Es,As,t,e);s.layers=this.layers,this.add(s);let r=new ti(Es,As,t,e);r.layers=this.layers,this.add(r);let a=new ti(Es,As,t,e);a.layers=this.layers,this.add(a);let o=new ti(Es,As,t,e);o.layers=this.layers,this.add(o);let l=new ti(Es,As,t,e);l.layers=this.layers,this.add(l);let c=new ti(Es,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},qa=class extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vc="\\[\\]\\.:\\/",bf=new RegExp("["+vc+"]","g"),_c="[^"+vc+"]",Sf="[^"+vc.replace("\\.","")+"]",wf=/((?:WC+[\/:])*)/.source.replace("WC",_c),Tf=/(WCOD+)?/.source.replace("WCOD",Sf),Ef=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_c),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_c),Rf=new RegExp("^"+wf+Tf+Ef+Af+"$"),Cf=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Vl=class{constructor(t,e,i){let s=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bf,"")}static parseTrackName(t){let e=Rf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(i)||fa.includes(e.objectIndex)||fa.includes(s)||fa.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Vl;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kx=new Float32Array(1);var Tc=class Tc{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Tc.prototype.isMatrix2=!0;var Gl=Tc;function yc(n,t,e,i){let s=Pf(i);switch(e){case cc:return n*t;case Ka:return n*t/s.components*s.byteLength;case Ja:return n*t/s.components*s.byteLength;case Bn:return n*t*2/s.components*s.byteLength;case Qa:return n*t*2/s.components*s.byteLength;case hc:return n*t*3/s.components*s.byteLength;case Mi:return n*t*4/s.components*s.byteLength;case to:return n*t*4/s.components*s.byteLength;case Er:case Ar:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rr:case Cr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case io:case so:return Math.max(n,16)*Math.max(t,8)/4;case eo:case no:return Math.max(n,8)*Math.max(t,8)/2;case ro:case ao:case lo:case co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oo:case Pr:case ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case po:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case mo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case go:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _o:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case So:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case wo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case To:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Eo:case Ao:case Ro:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Co:case Po:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ir:case Io:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pf(n){switch(n){case ui:case rc:return{byteLength:1,components:1};case Hs:case ac:case qe:return{byteLength:2,components:1};case Za:case ja:return{byteLength:2,components:4};case Vi:case Ya:case yi:return{byteLength:4,components:1};case oc:case lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xu(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Lf(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nf=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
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
#endif`,Bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ip=`#define PI 3.141592653589793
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
} // validated`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wp=`#ifdef USE_ANISOTROPY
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
#endif`,Tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Pp=`uniform sampler2D dfgLUT;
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
}`,Ip=`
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Np=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xm=`float getShadowMask() {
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
}`,vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform float backgroundBlurriness;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,Bm=`#define DISTANCE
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
}`,Hm=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,Zm=`#define LAMBERT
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
}`,jm=`#define MATCAP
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
}`,Km=`#define MATCAP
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
}`,Jm=`#define NORMAL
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
}`,Qm=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,i0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,u0=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Df,alphahash_pars_fragment:Nf,alphamap_fragment:zf,alphamap_pars_fragment:Uf,alphatest_fragment:Ff,alphatest_pars_fragment:kf,aomap_fragment:Of,aomap_pars_fragment:Bf,batching_pars_vertex:Hf,batching_vertex:Vf,begin_vertex:Gf,beginnormal_vertex:Wf,bsdfs:qf,iridescence_fragment:Xf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Kf,color_fragment:Jf,color_pars_fragment:Qf,color_pars_vertex:tp,color_vertex:ep,common:ip,defaultnormal_vertex:np,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:ap,emissivemap_pars_fragment:op,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:hp,envmap_common_pars_fragment:up,envmap_pars_fragment:dp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:wp,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:xp,fog_pars_fragment:vp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:yp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:bp,lights_pars_begin:Sp,lights_toon_fragment:Tp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Ap,lights_phong_pars_fragment:Rp,lights_physical_fragment:Cp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Ip,lights_fragment_maps:Lp,lights_fragment_end:Dp,lightprobes_pars_fragment:Np,logdepthbuf_fragment:zp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:kp,map_fragment:Op,map_pars_fragment:Bp,map_particle_fragment:Hp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:qp,morphcolor_vertex:Xp,morphnormal_vertex:$p,morphtarget_pars_vertex:Yp,morphtarget_vertex:Zp,normal_fragment_begin:jp,normal_fragment_maps:Kp,normal_pars_fragment:Jp,normal_pars_vertex:Qp,normal_vertex:tm,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:im,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:sm,iridescence_pars_fragment:rm,opaque_fragment:am,packing:om,premultiplied_alpha_fragment:lm,project_vertex:cm,dithering_fragment:hm,dithering_pars_fragment:um,roughnessmap_fragment:dm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:xm,skinbase_vertex:vm,skinning_pars_vertex:_m,skinning_vertex:ym,skinnormal_vertex:Mm,specularmap_fragment:bm,specularmap_pars_fragment:Sm,tonemapping_fragment:wm,tonemapping_pars_fragment:Tm,transmission_fragment:Em,transmission_pars_fragment:Am,uv_pars_fragment:Rm,uv_pars_vertex:Cm,uv_vertex:Pm,worldpos_vertex:Im,background_vert:Lm,background_frag:Dm,backgroundCube_vert:Nm,backgroundCube_frag:zm,cube_vert:Um,cube_frag:Fm,depth_vert:km,depth_frag:Om,distance_vert:Bm,distance_frag:Hm,equirect_vert:Vm,equirect_frag:Gm,linedashed_vert:Wm,linedashed_frag:qm,meshbasic_vert:Xm,meshbasic_frag:$m,meshlambert_vert:Ym,meshlambert_frag:Zm,meshmatcap_vert:jm,meshmatcap_frag:Km,meshnormal_vert:Jm,meshnormal_frag:Qm,meshphong_vert:t0,meshphong_frag:e0,meshphysical_vert:i0,meshphysical_frag:n0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:c0,sprite_vert:h0,sprite_frag:u0},zr=class extends Te{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new ce({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:ns});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=Me),new ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Fo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ks(1,10,null),this._boxMesh=new le(new Us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===yn||t.mapping===On?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ko(n,t,e){return new zr(n,{minFilter:li,generateMipmaps:t,type:qe,colorSpace:Ki,depthBuffer:e})}function Ws(n,t,e){return new ce({name:n,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:Ye,blending:ns,depthTest:!1,depthWrite:!1})}function Tu(n){return Ws(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eu(n){return Ws(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d0=256,Au=256,f0=512,Rc=class{constructor(t){this._cubeMapGenerator=new Fo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Do(6/r),16),d0),o=Math.min(2*a,Au),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ko(a,!1,!1),i.texture.minFilter=Me);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=p0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===yn||t.mapping===On?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Do(s),Au),f0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ko(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function p0(){return Ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var mt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},sn={basic:{uniforms:ii([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:ii([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:ii([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:ii([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:ii([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:ii([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:ii([mt.points,mt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:ii([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:ii([mt.common,mt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:ii([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:ii([mt.sprite,mt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:ii([mt.common,mt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:ii([mt.lights,mt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};sn.physical={uniforms:ii([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var zo={r:0,b:0,g:0},m0=new Wt,$u=new Bt;$u.set(-1,0,0,0,1,0,0,0,1);function g0(n,t,e,i,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let v=M.mapping;(v===yn||v===On||v===as||v===Tr)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(S):M=t.get(M)}return M}function m(S){let M=S.background,v=f.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(S,v));let b=S.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==b){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Rc(n)),v.renderTarget=p.fromTexture(M,b,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function g(S){let M=!1,v=x(S);v===null?w(a,o):v&&v.isColor&&(w(v,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,M){let v=x(M);v&&v.isCubeTexture?(c===void 0&&(c=new le(new Us(1,1,1),new ce({name:"BackgroundCubeMaterial",uniforms:ls(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($u),c.material.toneMapped=ie.getTransfer(v.colorSpace)!==oe,(h!==v||d!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new le(new xi(2,2),new ce({name:"BackgroundMaterial",uniforms:ls(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ie.getTransfer(v.colorSpace)!==oe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function w(S,M){S.getRGB(zo,xc(n)),e.buffers.color.setClear(zo.r,zo.g,zo.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,w(a,o)},render:g,addToRenderList:_,dispose:y}}function x0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(P,D,I,U,k){let W=!1,B=d(P,U,I,D);r!==B&&(r=B,c(r.object)),W=f(P,U,I,k),W&&p(P,U,I,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(P,D,I,U),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function d(P,D,I,U){let k=U.wireframe===!0,W=i[D.id];W===void 0&&(W={},i[D.id]=W);let B=P.isInstancedMesh===!0?P.id:0,j=W[B];j===void 0&&(j={},W[B]=j);let X=j[I.id];X===void 0&&(X={},j[I.id]=X);let Q=X[k];return Q===void 0&&(Q=u(l()),X[k]=Q),Q}function u(P){let D=[],I=[],U=[];for(let k=0;k<e;k++)D[k]=0,I[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:U,object:P,attributes:{},index:null}}function f(P,D,I,U){let k=r.attributes,W=D.attributes,B=0,j=I.getAttributes();for(let X in j)if(j[X].location>=0){let vt=k[X],bt=W[X];if(bt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(bt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(bt=P.instanceColor)),vt===void 0||vt.attribute!==bt||bt&&vt.data!==bt.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function p(P,D,I,U){let k={},W=D.attributes,B=0,j=I.getAttributes();for(let X in j)if(j[X].location>=0){let vt=W[X];vt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(vt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(vt=P.instanceColor));let bt={};bt.attribute=vt,vt&&vt.data&&(bt.data=vt.data),k[X]=bt,B++}r.attributes=k,r.attributesNum=B,r.index=U}function x(){let P=r.newAttributes;for(let D=0,I=P.length;D<I;D++)P[D]=0}function m(P){g(P,0)}function g(P,D){let I=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;I[P]=1,U[P]===0&&(n.enableVertexAttribArray(P),U[P]=1),k[P]!==D&&(n.vertexAttribDivisor(P,D),k[P]=D)}function _(){let P=r.newAttributes,D=r.enabledAttributes;for(let I=0,U=D.length;I<U;I++)D[I]!==P[I]&&(n.disableVertexAttribArray(I),D[I]=0)}function w(P,D,I,U,k,W,B){B===!0?n.vertexAttribIPointer(P,D,I,k,W):n.vertexAttribPointer(P,D,I,U,k,W)}function y(P,D,I,U){x();let k=U.attributes,W=I.getAttributes(),B=D.defaultAttributeValues;for(let j in W){let X=W[j];if(X.location>=0){let Q=k[j];if(Q===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){let vt=Q.normalized,bt=Q.itemSize,Jt=t.get(Q);if(Jt===void 0)continue;let K=Jt.buffer,_t=Jt.type,wt=Jt.bytesPerElement,Dt=_t===n.INT||_t===n.UNSIGNED_INT||Q.gpuType===Ya;if(Q.isInterleavedBufferAttribute){let yt=Q.data,Gt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Ie=Q.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Nt=0;Nt<X.locationSize;Nt++)g(X.location+Nt,yt.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Nt=0;Nt<X.locationSize;Nt++)m(X.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Nt=0;Nt<X.locationSize;Nt++)w(X.location+Nt,bt/X.locationSize,_t,vt,Gt*wt,(Ie+bt/X.locationSize*Nt)*wt,Dt)}else{if(Q.isInstancedBufferAttribute){for(let yt=0;yt<X.locationSize;yt++)g(X.location+yt,Q.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let yt=0;yt<X.locationSize;yt++)m(X.location+yt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let yt=0;yt<X.locationSize;yt++)w(X.location+yt,bt/X.locationSize,_t,vt,bt*wt,bt/X.locationSize*yt*wt,Dt)}}else if(B!==void 0){let vt=B[j];if(vt!==void 0)switch(vt.length){case 2:n.vertexAttrib2fv(X.location,vt);break;case 3:n.vertexAttrib3fv(X.location,vt);break;case 4:n.vertexAttrib4fv(X.location,vt);break;default:n.vertexAttrib1fv(X.location,vt)}}}}_()}function S(){R();for(let P in i){let D=i[P];for(let I in D){let U=D[I];for(let k in U){let W=U[k];for(let B in W)h(W[B].object),delete W[B];delete U[k]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let I in D){let U=D[I];for(let k in U){let W=U[k];for(let B in W)h(W[B].object),delete W[B];delete U[k]}}delete i[P.id]}function v(P){for(let D in i){let I=i[D];for(let U in I){let k=I[U];if(k[P.id]===void 0)continue;let W=k[P.id];for(let B in W)h(W[B].object),delete W[B];delete k[P.id]}}}function b(P){for(let D in i){let I=i[D],U=P.isInstancedMesh===!0?P.id:0,k=I[U];if(k!==void 0){for(let W in k){let B=k[W];for(let j in B)h(B[j].object),delete B[j];delete k[W]}delete I[U],Object.keys(I).length===0&&delete i[D]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function v0(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Mi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ui&&v!==yi&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,maxSamples:S,samples:M}}function y0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Hi,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,w=_*4,y=g.clippingState||null;l.value=y,y=h(p,u,w,f);for(let S=0;S!==w;++S)y[S]=e[S];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,y=f;w!==x;++w,y+=4)a.copy(d[w]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Ru=256,M0=3,b0=20,Yu=256,Zu=16,S0=3,w0=new z,T0=new Vt,Gs=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=w0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(T0));let m=new ks(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ru,Do(t))}_fromTexture(t,e){t.mapping===yn||t.mapping===On?this._setSize(t.image.length===0?Ru:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ko(t,!1,!1),i=Math.log2(t)-M0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ko(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E0(),this._integrationMaterial=A0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-S0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Yu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=R0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function E0(){return Ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yu}u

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
	`)}function A0(){return Ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zu}},`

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
	`)}function R0(){return Ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b0}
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
	`)}function C0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===as||f===Tr)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new zr(p.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===as||f===Tr,x=f===yn||f===On;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Gs(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Gs(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===as?u.mapping=yn:f===Tr&&(u.mapping=On),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function P0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Zi("WebGLRenderer: "+i+" extension not supported."),s}}}function I0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,w=m.count>=65535?dr:ur,y=new w(Math.ceil(_/3)*6,1),S=y.array;if(x!==null){let v=x.array;g=x.version;for(let b=0,R=0;b<_;b+=3){let A=v[b+0],P=v[b+1],D=v[b+2];S[R++]=A,S[R++]=P,S[R++]=P,S[R++]=D,S[R++]=D,S[R++]=A}}else{g=m.version;for(let v=0,b=0;v<_;v+=3){let R=v+0,A=v+1,P=v+2;S[b++]=R,S[b++]=A,S[b++]=A,S[b++]=P,S[b++]=P,S[b++]=R}}y.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function L0(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function D0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function N0(n,t,e){let i=new WeakMap,s=new se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*S*4*d),v=new lr(M,y,S,d);v.type=yi,v.needsUpdate=!0;let b=w*4;for(let A=0;A<d;A++){let P=m[A],D=g[A],I=_[A],U=y*S*4*A;for(let k=0;k<P.count;k++){let W=k*b;f===!0&&(s.fromBufferAttribute(P,k),M[U+W+0]=s.x,M[U+W+1]=s.y,M[U+W+2]=s.z,M[U+W+3]=0),p===!0&&(s.fromBufferAttribute(D,k),M[U+W+4]=s.x,M[U+W+5]=s.y,M[U+W+6]=s.z,M[U+W+7]=0),x===!0&&(s.fromBufferAttribute(I,k),M[U+W+8]=s.x,M[U+W+9]=s.y,M[U+W+10]=s.z,M[U+W+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new It(y,S)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function z0(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var U0={[jl]:"LINEAR_TONE_MAPPING",[Kl]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[Ql]:"ACES_FILMIC_TONE_MAPPING",[ec]:"AGX_TONE_MAPPING",[ic]:"NEUTRAL_TONE_MAPPING",[tc]:"CUSTOM_TONE_MAPPING"};function F0(n,t,e,i,s,r){let a=new Te(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ee;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let d=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new le(h,d),f=new _n(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,w=[],y=!1,S=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let b=0;b<w.length;b++){let R=w[b];R.setSize&&R.setSize(M,v)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let v=a.width,b=a.height;w.length>0&&o===null&&(o=new Te(v,b,{type:qe,depthBuffer:!1,stencilBuffer:!1}),l=new Te(v,b,{type:qe,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new vn(v,b),r===!0&&(c.format=tn,c.type=os)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<w.length;A++){let P=w[A];P.setSize&&P.setSize(v,b),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,v){if(m||M.toneMapping===Pi&&w.length===0)return!1;if(_=v,v!==null){let b=v.width,R=v.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Pi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let v=performance.now(),b=(v-S)/1e3;S=v;let R=a,A=o;for(let P=0;P<w.length;P++){let D=w[P];D.enabled!==!1&&(D.render(M,A,R,b),D.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,d.defines={},ie.getTransfer(p)===oe&&(d.defines.SRGB_TRANSFER="");let P=U0[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(_),M.render(u,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var ju=new ei,Ku=new vn(1,1),Ju=new pr(1),Qu=new lr,td=new Ca,ed=new fr,Cu=[],Pu=[],Iu=new Float32Array(16),Lu=new Float32Array(9),Du=new Float32Array(4);function qs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Oe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Bo(n,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function k0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function O0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2fv(this.addr,t),Oe(e,t)}}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;n.uniform3fv(this.addr,t),Oe(e,t)}}function H0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4fv(this.addr,t),Oe(e,t)}}function V0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,i))return;Du.set(i),n.uniformMatrix2fv(this.addr,!1,Du),Oe(e,i)}}function G0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,i))return;Lu.set(i),n.uniformMatrix3fv(this.addr,!1,Lu),Oe(e,i)}}function W0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,i))return;Iu.set(i),n.uniformMatrix4fv(this.addr,!1,Iu),Oe(e,i)}}function q0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function X0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2iv(this.addr,t),Oe(e,t)}}function $0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3iv(this.addr,t),Oe(e,t)}}function Y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4iv(this.addr,t),Oe(e,t)}}function Z0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function j0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2uiv(this.addr,t),Oe(e,t)}}function K0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3uiv(this.addr,t),Oe(e,t)}}function J0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4uiv(this.addr,t),Oe(e,t)}}function Ho(n){return n.version===0&&(n.compareFunction=fc,n.needsUpdate=!0),n}function Q0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ho(Ku):r=ju,e.setTexture2D(t||r,s)}function tg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||td,s)}function eg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ho(Ju):r=ed,e.setTextureCube(t||r,s)}function ig(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qu,s)}function ng(n){switch(n){case 5126:return k0;case 35664:return O0;case 35665:return B0;case 35666:return H0;case 35674:return V0;case 35675:return G0;case 35676:return W0;case 5124:case 35670:return q0;case 35667:case 35671:return X0;case 35668:case 35672:return $0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return j0;case 36295:return K0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ig}}function sg(n,t){n.uniform1fv(this.addr,t)}function rg(n,t){let e=qs(t,this.size,2);n.uniform2fv(this.addr,e)}function ag(n,t){let e=qs(t,this.size,3);n.uniform3fv(this.addr,e)}function og(n,t){let e=qs(t,this.size,4);n.uniform4fv(this.addr,e)}function lg(n,t){let e=qs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function cg(n,t){let e=qs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function hg(n,t){let e=qs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ug(n,t){n.uniform1iv(this.addr,t)}function dg(n,t){n.uniform2iv(this.addr,t)}function fg(n,t){n.uniform3iv(this.addr,t)}function pg(n,t){n.uniform4iv(this.addr,t)}function mg(n,t){n.uniform1uiv(this.addr,t)}function gg(n,t){n.uniform2uiv(this.addr,t)}function xg(n,t){n.uniform3uiv(this.addr,t)}function vg(n,t){n.uniform4uiv(this.addr,t)}function _g(n,t,e){let i=this.cache,s=t.length,r=Bo(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ho(Ku):a=ju;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function yg(n,t,e){let i=this.cache,s=t.length,r=Bo(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||td,r[a])}function Mg(n,t,e){let i=this.cache,s=t.length,r=Bo(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ho(Ju):a=ed;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function bg(n,t,e){let i=this.cache,s=t.length,r=Bo(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qu,r[a])}function Sg(n){switch(n){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return bg}}var Cc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ng(e.type)}},Pc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sg(e.type)}},Ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function Nu(n,t){n.seq.push(t),n.map[t.id]=t}function wg(n,t,e){let i=n.name,s=i.length;for(Ec.lastIndex=0;;){let r=Ec.exec(i),a=Ec.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nu(e,c===void 0?new Cc(o,n,t):new Pc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Ic(o),Nu(e,d)),e=d}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);wg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function zu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Tg=37297,Eg=0;function Ag(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Uu=new Bt;function Rg(n){ie._getMatrix(Uu,ie.workingColorSpace,n);let t=`mat3( ${Uu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case or:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Fu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ag(n.getShaderSource(t),o)}else return r}function Cg(n,t){let e=Rg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pg={[jl]:"Linear",[Kl]:"Reinhard",[Jl]:"Cineon",[Ql]:"ACESFilmic",[ec]:"AgX",[ic]:"Neutral",[tc]:"Custom"};function Ig(n,t){let e=Pg[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uo=new z;function Lg(){ie.getLuminanceCoefficients(Uo);let n=Uo.x.toFixed(4),t=Uo.y.toFixed(4),e=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Ng(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function zg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Nr(n){return n!==""}function ku(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ou(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(n){return n.replace(Ug,Fg)}function Fg(n,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lc(e)}var kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(n){return n.replace(kg,Og)}function Og(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Bg={[is]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function Hg(n){return Bg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vg={[On]:"ENVMAP_MODE_REFRACTION"};function Gg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Vg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wg={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[au]:"ENVMAP_BLENDING_MIX",[ou]:"ENVMAP_BLENDING_ADD"};function qg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Wg[n.combine]||"ENVMAP_BLENDING_NONE"}function Xg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Hg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gg(e),d=qg(e),u=Dg(e),f=Ng(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Nr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Nr).join(`
`),m.length>0&&(m+=`
`)):(x=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),m=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Pi?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Cg("linearToOutputTexel",e.outputColorSpace),Lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),a=Lc(a),a=ku(a,e),a=Ou(a,e),o=Lc(o),o=ku(o,e),o=Ou(o,e),a=Bu(a),o=Bu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,w=g+m+o,y=zu(s,s.VERTEX_SHADER,_),S=zu(s,s.FRAGMENT_SHADER,w);s.attachShader(p,y),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(S)||"",U=P.trim(),k=D.trim(),W=I.trim(),B=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,S);else{let X=Fu(s,y,"vertex"),Q=Fu(s,S,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+X+`
`+Q)}else U!==""?Ot("WebGLProgram: Program Info Log:",U):(k===""||W==="")&&(j=!1);j&&(A.diagnostics={runnable:B,programLog:U,vertexShader:{log:k,prefix:x},fragmentShader:{log:W,prefix:m}})}s.deleteShader(y),s.deleteShader(S),v=new Vs(s,p),b=zg(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Tg)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var $g=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Nc(t),e.set(t,i)),i}},Nc=class{constructor(t){this.id=$g++,this.code=t,this.usedTimes=0}};function Yg(n){return n===Bn||n===Pr||n===Ir}function Zg(n,t,e,i,s,r){let a=new cr,o=new Dc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,R,A,P,D){let I=A.fog,U=P.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||k,W),j=u[v.type],X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&Ot("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,vt=Q!==void 0?Q.length:0,bt=0;U.morphAttributes.position!==void 0&&(bt=1),U.morphAttributes.normal!==void 0&&(bt=2),U.morphAttributes.color!==void 0&&(bt=3);let Jt,K,_t,wt;if(j){let xt=sn[j];Jt=xt.vertexShader,K=xt.fragmentShader}else{Jt=v.vertexShader,K=v.fragmentShader;let xt=o.getVertexShaderStage(v),$t=o.getFragmentShaderStage(v);o.update(v,xt,$t),_t=xt.id,wt=$t.id}let Dt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),Gt=P.isInstancedMesh===!0,Ie=P.isBatchedMesh===!0,Nt=!!v.map,he=!!v.matcap,xe=!!B,te=xe&&B.isPMREMTexture===!0,Xe=!!v.aoMap,Se=!!v.lightMap,bi=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,Ni=!!v.displacementMap,$e=!!v.emissiveMap,fi=!!v.metalnessMap,Si=!!v.roughnessMap,wi=v.anisotropy>0,F=v.clearcoat>0,Ti=v.diffuseRoughness>0,_e=v.dispersion>0,ye=v.retroreflectivity>0,ht=v.iridescence>0,ze=v.sheen>0,zt=v.transmission>0,Ht=wi&&!!v.anisotropyMap,C=F&&!!v.clearcoatMap,T=F&&!!v.clearcoatNormalMap,H=F&&!!v.clearcoatRoughnessMap,it=Ti&&!!v.diffuseRoughnessMap,J=ht&&!!v.iridescenceMap,ot=ht&&!!v.iridescenceThicknessMap,ut=ze&&!!v.sheenColorMap,Y=ze&&!!v.sheenRoughnessMap,Z=!!v.specularMap,lt=!!v.specularColorMap,St=!!v.specularIntensityMap,L=zt&&!!v.transmissionMap,$=zt&&!!v.thicknessMap,nt=!!v.gradientMap,rt=!!v.alphaMap,pt=v.alphaTest>0,gt=!!v.alphaHash,Ut=!!v.extensions,st=Pi;v.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(st=n.toneMapping);let qt=te?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Rt={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:Jt,fragmentShader:K,defines:v.defines,customVertexShaderID:_t,customFragmentShaderID:wt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Ie,batchingColor:Ie&&P._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&P.instanceColor!==null,instancingMorph:Gt&&P.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Nt,matcap:he,envMap:xe,envMapMode:xe&&B.mapping,envMapPMREM:te,envMapMaxLod:te?qt.length-1:null,envMapSize:te?qt[0].width:null,aoMap:Xe,lightMap:Se,bumpMap:bi,normalMap:ve,displacementMap:Ni,emissiveMap:$e,normalMapObjectSpace:ve&&v.normalMapType===hu,normalMapTangentSpace:ve&&v.normalMapType===Lo,packedNormalMap:ve&&v.normalMapType===Lo&&Yg(v.normalMap.format),metalnessMap:fi,roughnessMap:Si,anisotropy:wi,anisotropyMap:Ht,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:Ti,diffuseRoughnessMap:it,dispersion:_e,retroreflection:ye,iridescence:ht,iridescenceMap:J,iridescenceThicknessMap:ot,sheen:ze,sheenColorMap:ut,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:lt,specularIntensityMap:St,transmission:zt,transmissionMap:L,thicknessMap:$,gradientMap:nt,opaque:v.transparent===!1&&v.blending===Bs&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:pt,alphaHash:gt,combine:v.combine,mapUv:Nt&&f(v.map.channel),aoMapUv:Xe&&f(v.aoMap.channel),lightMapUv:Se&&f(v.lightMap.channel),bumpMapUv:bi&&f(v.bumpMap.channel),normalMapUv:ve&&f(v.normalMap.channel),displacementMapUv:Ni&&f(v.displacementMap.channel),emissiveMapUv:$e&&f(v.emissiveMap.channel),metalnessMapUv:fi&&f(v.metalnessMap.channel),roughnessMapUv:Si&&f(v.roughnessMap.channel),anisotropyMapUv:Ht&&f(v.anisotropyMap.channel),clearcoatMapUv:C&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(v.sheenRoughnessMap.channel),specularMapUv:Z&&f(v.specularMap.channel),specularColorMapUv:lt&&f(v.specularColorMap.channel),specularIntensityMapUv:St&&f(v.specularIntensityMap.channel),transmissionMapUv:L&&f(v.transmissionMap.channel),thicknessMapUv:$&&f(v.thicknessMap.channel),alphaMapUv:rt&&f(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ve||wi),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(Nt||rt),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:bt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Nt&&v.map.isVideoTexture===!0&&ie.getTransfer(v.map.colorSpace)===oe,decodeVideoTextureEmissive:$e&&v.emissiveMap.isVideoTexture===!0&&ie.getTransfer(v.emissiveMap.colorSpace)===oe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ce,flipSided:v.side===Ye,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ut&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&v.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)b.push(R),b.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(b,v),g(b,v)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let b=u[v.type],R;if(b){let A=sn[b];R=No.clone(A.uniforms)}else R=v.uniforms;return R}function w(v,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new Xg(n,b,v,s),c.push(R),h.set(b,R)),R}function y(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:M}}function jg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Kg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Vu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,m,g){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},n[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function l(u,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let w=o(u,f,p,x,m,g);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(u,f,p,x,m,g){let _=o(u,f,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||Kg),i.length>1&&i.sort(f||Vu),s.length>1&&s.sort(f||Vu)}function d(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Jg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Gu,n.set(i,[a])):s>=r.length?(a=new Gu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Qg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Vt};break;case"SpotLight":e={position:new z,direction:new z,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function tx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ex=0;function ix(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function nx(n){let t=new Qg,e=tx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Wt,a=new Wt;function o(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,g=0,_=0,w=0,y=0,S=0,M=0,v=0,b=0,R=0;c.sort(ix);for(let P=0,D=c.length;P<D;P++){let I=c[P],U=I.color,k=I.intensity,W=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Bn?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*k,d+=U.g*k,u+=U.b*k;else if(I.isSunLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,Q=e.get(I);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=B;let vt=X.getViewportCount();for(let bt=0;bt<vt;bt++)i.sunShadowMatrix[x+bt]=X.getMatrix(bt),i.sunShadowCascade[x+bt]=X._cascadeData[bt];x+=vt,p++}i.sun[f]=j,f++}else if(I.isDirectionalLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,Q=e.get(I);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=I.shadow.matrix,S++}i.directional[m]=j,m++}else if(I.isSpotLight){let j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(U).multiplyScalar(k),j.distance=W,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[_]=j;let X=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,X.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[_]=X.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,i.spotShadow[_]=Q,i.spotShadowMap[_]=B,v++}_++}else if(I.isRectAreaLight){let j=t.get(I);j.color.copy(U).multiplyScalar(k),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=j,w++}else if(I.isPointLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let X=I.shadow,Q=e.get(I);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=j,g++}else if(I.isHemisphereLight){let j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(k),j.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[y]=j,y++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==w||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=w,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=b,i.version=ex++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let y=c[_];if(y.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(y.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Wu(n){let t=new nx(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wu(n),t.set(s,[o])):r>=a.length?(o=new Wu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
}`,ox=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],lx=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],qu=new Wt,Dr=new z,Ac=new z;function cx(n,t,e){let i=new Nn,s=new It,r=new It,a=new se,o=new ts,l=new Da,c={},h=e.maxTextureSize,d={[kn]:Ye,[Ye]:kn,[Ce]:Ce},u=new ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:rx,fragmentShader:ax}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let g=this.type;this.render=function(M,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Gh&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ns),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=g!==this.type;I&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=M.length;U<k;U++){let W=M[U],B=W.shadow;if(B===void 0){Ot("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();s.multiply(j),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,B.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Os){if(W.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Te(s.x,s.y,{format:Bn,type:qe,minFilter:Me,magFilter:Me,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new vn(s.x,s.y,yi),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=ji,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=be,B.map.depthTexture.magFilter=be}else W.isPointLight?(B.map=new zr(s.x),B.map.depthTexture=new pr(s.x,Vi)):(B.map=new Te(s.x,s.y),B.map.depthTexture=new vn(s.x,s.y,Vi)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=ji,this.type===is?(B.map.depthTexture.compareFunction=X?dc:uc,B.map.depthTexture.minFilter=Me,B.map.depthTexture.magFilter=Me):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=be,B.map.depthTexture.magFilter=be);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,b);let vt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let bt=0;bt<Q;bt++){let Jt=B.getCamera(bt);if(W.isPointLight){let K=B.camera,_t=B.matrix,wt=W.distance||K.far;wt!==K.far&&(K.far=wt,K.updateProjectionMatrix()),Dr.setFromMatrixPosition(W.matrixWorld),K.position.copy(Dr),Ac.copy(K.position),Ac.add(ox[bt]),K.up.copy(lx[bt]),K.lookAt(Ac),K.updateMatrixWorld(),_t.makeTranslation(-Dr.x,-Dr.y,-Dr.z),qu.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(qu,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(B.map),n.clear());let K=B.getViewport(bt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(a)}i=B.getFrustum(bt),y(v,b,Jt,W,vt,this.type)}B.isPointLightShadow!==!0&&this.type===Os&&_(B,b),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,A,P)};function _(M,v){let b=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Te(s.x,s.y,{format:Bn,type:qe}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,b,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,b,f,x,null)}function w(M,v,b,R){let A=null,P=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)A=P;else if(A=b.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=A.uuid,I=v.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let k=U[I];k===void 0&&(k=A.clone(),U[I]=k,v.addEventListener("dispose",S)),A=k}if(A.visible=v.visible,A.wireframe=v.wireframe,R===Os?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:d[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=n.properties.get(A);D.light=b}return A}function y(M,v,b,R,A,P){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Os)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let U=t.update(M),k=M.material;if(Array.isArray(k)){let W=U.groups;for(let B=0,j=W.length;B<j;B++){let X=W[B],Q=k[X.materialIndex];if(Q&&Q.visible){let vt=w(M,Q,R,P);M.onBeforeShadow(n,M,v,b,U,vt,X),n.renderBufferDirect(b,null,U,vt,M,X),M.onAfterShadow(n,M,v,b,U,vt,X)}}}else if(k.visible){let W=w(M,k,R,P);M.onBeforeShadow(n,M,v,b,U,W,null),n.renderBufferDirect(b,null,U,W,M,null),M.onAfterShadow(n,M,v,b,U,W,null)}}let I=M.children;for(let U=0,k=I.length;U<k;U++)y(I[U],v,b,R,A,P)}function S(M){M.target.removeEventListener("dispose",S);for(let b in c){let R=c[b],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function hx(n,t){function e(){let L=!1,$=new se,nt=null,rt=new se(0,0,0,0);return{setMask:function(pt){nt!==pt&&!L&&(n.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){L=pt},setClear:function(pt,gt,Ut,st,qt){qt===!0&&(pt*=st,gt*=st,Ut*=st),$.set(pt,gt,Ut,st),rt.equals($)===!1&&(n.clearColor(pt,gt,Ut,st),rt.copy($))},reset:function(){L=!1,nt=null,rt.set(-1,0,0,0)}}}function i(){let L=!1,$=!1,nt=null,rt=null,pt=null;return{setReversed:function(gt){if($!==gt){let Ut=t.get("EXT_clip_control");gt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),$=gt;let st=pt;pt=null,this.setClear(st)}},getReversed:function(){return $},setTest:function(gt){gt?yt(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(gt){nt!==gt&&!L&&(n.depthMask(gt),nt=gt)},setFunc:function(gt){if($&&(gt=Mu[gt]),rt!==gt){switch(gt){case xa:n.depthFunc(n.NEVER);break;case va:n.depthFunc(n.ALWAYS);break;case _a:n.depthFunc(n.LESS);break;case Cs:n.depthFunc(n.LEQUAL);break;case ya:n.depthFunc(n.EQUAL);break;case Ma:n.depthFunc(n.GEQUAL);break;case ba:n.depthFunc(n.GREATER);break;case Sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=gt}},setLocked:function(gt){L=gt},setClear:function(gt){pt!==gt&&(pt=gt,$&&(gt=1-gt),n.clearDepth(gt))},reset:function(){L=!1,nt=null,rt=null,pt=null,$=!1}}}function s(){let L=!1,$=null,nt=null,rt=null,pt=null,gt=null,Ut=null,st=null,qt=null;return{setTest:function(Rt){L||(Rt?yt(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(Rt){$!==Rt&&!L&&(n.stencilMask(Rt),$=Rt)},setFunc:function(Rt,xt,$t){(nt!==Rt||rt!==xt||pt!==$t)&&(n.stencilFunc(Rt,xt,$t),nt=Rt,rt=xt,pt=$t)},setOp:function(Rt,xt,$t){(gt!==Rt||Ut!==xt||st!==$t)&&(n.stencilOp(Rt,xt,$t),gt=Rt,Ut=xt,st=$t)},setLocked:function(Rt){L=Rt},setClear:function(Rt){qt!==Rt&&(n.clearStencil(Rt),qt=Rt)},reset:function(){L=!1,$=null,nt=null,rt=null,pt=null,gt=null,Ut=null,st=null,qt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,w=null,y=null,S=null,M=null,v=null,b=new Vt(0,0,0),R=0,A=!1,P=null,D=null,I=null,U=null,k=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=j>=2);let Q=null,vt={},bt=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),K=new se().fromArray(bt),_t=new se().fromArray(Jt);function wt(L,$,nt,rt){let pt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(L,gt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<nt;Ut++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D($+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return gt}let Dt={};Dt[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(Cs),ve(!1),Ni(Wl),yt(n.CULL_FACE),Se(ns);function yt(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Gt(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Ie(L,$){return L===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===$&&u[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),u[n.DRAW_FRAMEBUFFER]=$,u[n.READ_FRAMEBUFFER]=$,!0):u[L]===$?!1:(n.bindFramebuffer(L,$),u[L]=$,!0)}function Nt(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),u[L]||null}function he(L,$){let nt=p,rt=!1;if(L){nt=f.get($),nt===void 0&&(nt=[],f.set($,nt));let pt=L.textures;if(nt.length!==pt.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Ut=pt.length;gt<Ut;gt++)nt[gt]=n.COLOR_ATTACHMENT0+gt;nt.length=pt.length,rt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,rt=!0);rt&&n.drawBuffers(nt)}function xe(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let te={[rs]:n.FUNC_ADD,[Wh]:n.FUNC_SUBTRACT,[qh]:n.FUNC_REVERSE_SUBTRACT};te[Xh]=n.MIN,te[$h]=n.MAX;let Xe={[Yh]:n.ZERO,[hi]:n.ONE,[Zh]:n.SRC_COLOR,[$l]:n.SRC_ALPHA,[eu]:n.SRC_ALPHA_SATURATE,[Qh]:n.DST_COLOR,[Kh]:n.DST_ALPHA,[jh]:n.ONE_MINUS_SRC_COLOR,[Yl]:n.ONE_MINUS_SRC_ALPHA,[tu]:n.ONE_MINUS_DST_COLOR,[Jh]:n.ONE_MINUS_DST_ALPHA,[iu]:n.CONSTANT_COLOR,[nu]:n.ONE_MINUS_CONSTANT_COLOR,[su]:n.CONSTANT_ALPHA,[ru]:n.ONE_MINUS_CONSTANT_ALPHA};function Se(L,$,nt,rt,pt,gt,Ut,st,qt,Rt){if(L===ns){m===!0&&(Gt(n.BLEND),m=!1);return}if(m===!1&&(yt(n.BLEND),m=!0),L!==ss){if(L!==g||Rt!==A){if((_!==rs||S!==rs)&&(n.blendEquation(n.FUNC_ADD),_=rs,S=rs),Rt)switch(L){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wr:n.blendFunc(n.ONE,n.ONE);break;case ql:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ft("WebGLState: Invalid blending: ",L);break}else switch(L){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ql:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xl:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",L);break}w=null,y=null,M=null,v=null,b.set(0,0,0),R=0,g=L,A=Rt}return}pt=pt||$,gt=gt||nt,Ut=Ut||rt,($!==_||pt!==S)&&(n.blendEquationSeparate(te[$],te[pt]),_=$,S=pt),(nt!==w||rt!==y||gt!==M||Ut!==v)&&(n.blendFuncSeparate(Xe[nt],Xe[rt],Xe[gt],Xe[Ut]),w=nt,y=rt,M=gt,v=Ut),(st.equals(b)===!1||qt!==R)&&(n.blendColor(st.r,st.g,st.b,qt),b.copy(st),R=qt),g=L,A=!1}function bi(L,$){L.side===Ce?Gt(n.CULL_FACE):yt(n.CULL_FACE);let nt=L.side===Ye;$&&(nt=!nt),ve(nt),L.blending===Bs&&L.transparent===!1?Se(ns):Se(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let rt=L.stencilWrite;o.setTest(rt),rt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),fi(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(L){P!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),P=L)}function Ni(L){L!==Hh?(yt(n.CULL_FACE),L!==D&&(L===Wl?n.cullFace(n.BACK):L===Vh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),D=L}function $e(L){L!==I&&(B&&n.lineWidth(L),I=L)}function fi(L,$,nt){L?(yt(n.POLYGON_OFFSET_FILL),(U!==$||k!==nt)&&(U=$,k=nt,a.getReversed()&&($=-$,nt=-nt),n.polygonOffset($,nt))):Gt(n.POLYGON_OFFSET_FILL)}function Si(L){L?yt(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function wi(L){L===void 0&&(L=n.TEXTURE0+W-1),Q!==L&&(n.activeTexture(L),Q=L)}function F(L,$,nt){nt===void 0&&(Q===null?nt=n.TEXTURE0+W-1:nt=Q);let rt=vt[nt];rt===void 0&&(rt={type:void 0,texture:void 0},vt[nt]=rt),(rt.type!==L||rt.texture!==$)&&(Q!==nt&&(n.activeTexture(nt),Q=nt),n.bindTexture(L,$||Dt[L]),rt.type=L,rt.texture=$)}function Ti(){let L=vt[Q];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _e(){try{n.compressedTexImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function ye(){try{n.compressedTexImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function ht(){try{n.texSubImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function ze(){try{n.texSubImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function C(){try{n.texStorage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function T(){try{n.texStorage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function H(){try{n.texImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function it(){try{n.texImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function J(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function ot(L,$){d[L]!==$&&(n.pixelStorei(L,$),d[L]=$)}function ut(L){K.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function Y(L){_t.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),_t.copy(L))}function Z(L,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let rt=nt.get(L);rt===void 0&&(rt=n.getUniformBlockIndex($,L.name),n.uniformBlockBinding($,rt,rt),nt.set(L,rt))}function lt(L,$,nt){let pt=c.get($).get(L);l[pt]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,pt,nt),l[pt]=nt)}function St(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,vt={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,w=null,y=null,S=null,M=null,v=null,b=new Vt(0,0,0),R=0,A=!1,P=null,D=null,I=null,U=null,k=null,K.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Gt,bindFramebuffer:Ie,getBoundFramebuffer:Nt,drawBuffers:he,useProgram:xe,setBlending:Se,setMaterial:bi,setFlipSided:ve,setCullFace:Ni,setLineWidth:$e,setPolygonOffset:fi,setScissorTest:Si,activeTexture:wi,bindTexture:F,unbindTexture:Ti,compressedTexImage2D:_e,compressedTexImage3D:ye,texImage2D:H,texImage3D:it,pixelStorei:ot,getParameter:J,updateUBOMapping:Z,uniformBlockBinding:lt,texStorage2D:C,texStorage3D:T,texSubImage2D:ht,texSubImage3D:ze,compressedTexSubImage2D:zt,compressedTexSubImage3D:Ht,scissor:ut,viewport:Y,reset:St}}function ux(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):Is("canvas")}function _(C,T,H){let it=1,J=Ht(C);if((J.width>H||J.height>H)&&(it=H/Math.max(J.width,J.height)),it<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ot=Math.floor(it*J.width),ut=Math.floor(it*J.height);u===void 0&&(u=g(ot,ut));let Y=T?g(ot,ut):u;return Y.width=ot,Y.height=ut,Y.getContext("2d").drawImage(C,0,0,ot,ut),Ot("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ot+"x"+ut+")."),Y}else return"data"in C&&Ot("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function w(C){return C.type===yi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,T,H,it,J,ot=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ut;it&&(ut=t.get("EXT_texture_norm16"),ut||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===n.RED&&(H===n.FLOAT&&(Y=n.R32F),H===n.HALF_FLOAT&&(Y=n.R16F),H===n.UNSIGNED_BYTE&&(Y=n.R8),H===n.UNSIGNED_SHORT&&ut&&(Y=ut.R16_EXT),H===n.SHORT&&ut&&(Y=ut.R16_SNORM_EXT)),T===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.R8UI),H===n.UNSIGNED_SHORT&&(Y=n.R16UI),H===n.UNSIGNED_INT&&(Y=n.R32UI),H===n.BYTE&&(Y=n.R8I),H===n.SHORT&&(Y=n.R16I),H===n.INT&&(Y=n.R32I)),T===n.RG&&(H===n.FLOAT&&(Y=n.RG32F),H===n.HALF_FLOAT&&(Y=n.RG16F),H===n.UNSIGNED_BYTE&&(Y=n.RG8),H===n.UNSIGNED_SHORT&&ut&&(Y=ut.RG16_EXT),H===n.SHORT&&ut&&(Y=ut.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RG8UI),H===n.UNSIGNED_SHORT&&(Y=n.RG16UI),H===n.UNSIGNED_INT&&(Y=n.RG32UI),H===n.BYTE&&(Y=n.RG8I),H===n.SHORT&&(Y=n.RG16I),H===n.INT&&(Y=n.RG32I)),T===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),H===n.UNSIGNED_INT&&(Y=n.RGB32UI),H===n.BYTE&&(Y=n.RGB8I),H===n.SHORT&&(Y=n.RGB16I),H===n.INT&&(Y=n.RGB32I)),T===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),H===n.UNSIGNED_INT&&(Y=n.RGBA32UI),H===n.BYTE&&(Y=n.RGBA8I),H===n.SHORT&&(Y=n.RGBA16I),H===n.INT&&(Y=n.RGBA32I)),T===n.RGB&&(H===n.UNSIGNED_SHORT&&ut&&(Y=ut.RGB16_EXT),H===n.SHORT&&ut&&(Y=ut.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),T===n.RGBA){let Z=ot?or:ie.getTransfer(J);H===n.FLOAT&&(Y=n.RGBA32F),H===n.HALF_FLOAT&&(Y=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Y=Z===oe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ut&&(Y=ut.RGBA16_EXT),H===n.SHORT&&ut&&(Y=ut.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(C,T){let H;return C?T===null||T===Vi||T===os?H=n.DEPTH24_STENCIL8:T===yi?H=n.DEPTH32F_STENCIL8:T===Hs&&(H=n.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vi||T===os?H=n.DEPTH_COMPONENT24:T===yi?H=n.DEPTH_COMPONENT32F:T===Hs&&(H=n.DEPTH_COMPONENT16),H}function b(C,T){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==be&&C.minFilter!==Me?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);i.get(C).__ref=T,p.add(T),x.register(C,T,T)}function A(C){let T=i.get(C).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function P(C){I(C.target)}function D(C){U(C.target)}function I(C){C.removeEventListener("dispose",P),A(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function U(C){C.removeEventListener("dispose",D),A(C),j(C)}function k(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):I(T))}p.clear(),d.clear()}function W(C){let T=i.get(C);if(T.__webglInit===void 0)return;let H=C.source,it=f.get(H);if(it){let J=it[T.__cacheKey];J.usedTimes--,J.usedTimes===0&&B(C),Object.keys(it).length===0&&f.delete(H)}i.remove(C)}function B(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let H=C.source,it=f.get(H);delete it[T.__cacheKey],a.memory.textures--}function j(C){let T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&I(H),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let ot=0;ot<T.__webglFramebuffer[J].length;ot++)n.deleteFramebuffer(T.__webglFramebuffer[J][ot]);else n.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)n.deleteFramebuffer(T.__webglFramebuffer[J]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let it=C.textures;for(let J=0,ot=it.length;J<ot;J++){let ut=i.get(it[J]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(it[J])}i.remove(C)}let X=0;function Q(){X=0}function vt(){return X}function bt(C){X=C}function Jt(){let C=X;return C>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function K(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function _t(C,T){let H=i.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let it=C.image;if(it===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(H,C,T);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+T)}function wt(C,T){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Se(H,C,T);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+T)}function Dt(C,T){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Se(H,C,T);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+T)}function yt(C,T){let H=i.get(C);if(C.version>0&&H.__version!==C.version){bi(H,C,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+T)}let Gt={[Ri]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[wa]:n.MIRRORED_REPEAT},Ie={[be]:n.NEAREST,[$a]:n.NEAREST_MIPMAP_NEAREST,[sc]:n.NEAREST_MIPMAP_LINEAR,[Me]:n.LINEAR,[lu]:n.LINEAR_MIPMAP_NEAREST,[li]:n.LINEAR_MIPMAP_LINEAR},Nt={[du]:n.NEVER,[fc]:n.ALWAYS,[fu]:n.LESS,[uc]:n.LEQUAL,[pu]:n.EQUAL,[dc]:n.GEQUAL,[mu]:n.GREATER,[gu]:n.NOTEQUAL};function he(C,T){let H=T.magFilter,it=T.minFilter;if(T.type===yi&&T.format!==ji&&T.format!==tn&&t.has("OES_texture_float_linear")===!1&&((H!==be||it!==be&&it!==$a)&&Zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=be,it=it!==be&&it!==Me&&T.mipmaps.length>0?$a:be),n.texParameteri(C,n.TEXTURE_WRAP_S,Gt[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Gt[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Gt[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ie[H]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ie[it]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===be||T.minFilter!==sc&&T.minFilter!==li||T.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function xe(C,T){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P),R(T));let it=T.source,J=f.get(it);J===void 0&&(J={},f.set(it,J));let ot=K(T);if(ot!==C.__cacheKey){J[ot]===void 0&&(J[ot]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),J[ot].usedTimes++;let ut=J[C.__cacheKey];ut!==void 0&&(J[C.__cacheKey].usedTimes--,ut.usedTimes===0&&B(T)),C.__cacheKey=ot,C.__webglTexture=J[ot].texture}return H}function te(C,T,H){return Math.floor(Math.floor(C/H)/T)}function Xe(C,T,H,it){let ot=C.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,H,it,T.data);else{ot.sort((St,L)=>St.start-L.start);let ut=0;for(let St=1;St<ot.length;St++){let L=ot[ut],$=ot[St],nt=L.start+L.count,rt=te($.start,T.width,4),pt=te(L.start,T.width,4);$.start<=nt+1&&rt===pt&&te($.start+$.count-1,T.width,4)===rt?L.count=Math.max(L.count,$.start+$.count-L.start):(++ut,ot[ut]=$)}ot.length=ut+1;let Y=e.getParameter(n.UNPACK_ROW_LENGTH),Z=e.getParameter(n.UNPACK_SKIP_PIXELS),lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let St=0,L=ot.length;St<L;St++){let $=ot[St],nt=Math.floor($.start/4),rt=Math.ceil($.count/4),pt=nt%T.width,gt=Math.floor(nt/T.width),Ut=rt,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(n.TEXTURE_2D,0,pt,gt,Ut,st,H,it,T.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Y),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(n.UNPACK_SKIP_ROWS,lt)}}function Se(C,T,H){let it=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=n.TEXTURE_3D);let J=xe(C,T),ot=T.source;e.bindTexture(it,C.__webglTexture,n.TEXTURE0+H);let ut=i.get(ot);if(ot.version!==ut.__version||J===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=ie.getPrimaries(ie.workingColorSpace),qt=T.colorSpace===Mn?null:ie.getPrimaries(T.colorSpace),Rt=T.colorSpace===Mn||st===qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Z=_(T.image,!1,s.maxTextureSize);Z=zt(T,Z);let lt=r.convert(T.format,T.colorSpace),St=r.convert(T.type),L=M(T.internalFormat,lt,St,T.normalized,T.colorSpace,T.isVideoTexture);he(it,T);let $,nt=T.mipmaps,rt=T.isVideoTexture!==!0,pt=ut.__version===void 0||J===!0,gt=ot.dataReady,Ut=b(T,Z);if(T.isDepthTexture)L=v(T.format===tn,T.type),pt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,L,Z.width,Z.height):e.texImage2D(n.TEXTURE_2D,0,L,Z.width,Z.height,0,lt,St,null));else if(T.isDataTexture)if(nt.length>0){rt&&pt&&e.texStorage2D(n.TEXTURE_2D,Ut,L,nt[0].width,nt[0].height);for(let st=0,qt=nt.length;st<qt;st++)$=nt[st],rt?gt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,$.width,$.height,lt,St,$.data):e.texImage2D(n.TEXTURE_2D,st,L,$.width,$.height,0,lt,St,$.data);T.generateMipmaps=!1}else rt?(pt&&e.texStorage2D(n.TEXTURE_2D,Ut,L,Z.width,Z.height),gt&&Xe(T,Z,lt,St)):e.texImage2D(n.TEXTURE_2D,0,L,Z.width,Z.height,0,lt,St,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){rt&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,L,nt[0].width,nt[0].height,Z.depth);for(let st=0,qt=nt.length;st<qt;st++)if($=nt[st],T.format!==Mi)if(lt!==null)if(rt){if(gt)if(T.layerUpdates.size>0){let Rt=yc($.width,$.height,T.format,T.type);for(let xt of T.layerUpdates){let $t=$.data.subarray(xt*Rt/$.data.BYTES_PER_ELEMENT,(xt+1)*Rt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,xt,$.width,$.height,1,lt,$t)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,Z.depth,lt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,L,$.width,$.height,Z.depth,0,$.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,Z.depth,lt,St,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,L,$.width,$.height,Z.depth,0,lt,St,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{rt&&pt&&e.texStorage2D(n.TEXTURE_2D,Ut,L,nt[0].width,nt[0].height);for(let st=0,qt=nt.length;st<qt;st++)$=nt[st],T.format!==Mi?lt!==null?rt?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,$.width,$.height,lt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,st,L,$.width,$.height,0,$.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?gt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,$.width,$.height,lt,St,$.data):e.texImage2D(n.TEXTURE_2D,st,L,$.width,$.height,0,lt,St,$.data)}else if(T.isDataArrayTexture)if(rt){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,L,Z.width,Z.height,Z.depth),gt)if(T.layerUpdates.size>0){let st=yc(Z.width,Z.height,T.format,T.type);for(let qt of T.layerUpdates){let Rt=Z.data.subarray(qt*st/Z.data.BYTES_PER_ELEMENT,(qt+1)*st/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qt,Z.width,Z.height,1,lt,St,Rt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,lt,St,Z.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,L,Z.width,Z.height,Z.depth,0,lt,St,Z.data);else if(T.isData3DTexture)rt?(pt&&e.texStorage3D(n.TEXTURE_3D,Ut,L,Z.width,Z.height,Z.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,lt,St,Z.data)):e.texImage3D(n.TEXTURE_3D,0,L,Z.width,Z.height,Z.depth,0,lt,St,Z.data);else if(T.isFramebufferTexture){if(pt)if(rt)e.texStorage2D(n.TEXTURE_2D,Ut,L,Z.width,Z.height);else{let st=Z.width,qt=Z.height;for(let Rt=0;Rt<Ut;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,L,st,qt,0,lt,St,null),st>>=1,qt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==st){st.appendChild(Z),d.add(T),st.onpaint=$t=>{let Le=$t.changedElements;for(let zi of d)Le.includes(zi.image)&&(zi.needsUpdate=!0)},st.requestPaint();return}let qt;try{qt=st.getElementImageDefaultSize(Z)}catch($t){if($t.name!=="InvalidStateError")throw $t;st.requestPaint();return}let Rt=Math.ceil(qt.width),xt=Math.ceil(qt.height);if(Rt===0||xt===0)return;(pt||C.__width!==Rt||C.__height!==xt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Rt,xt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Rt,C.__height=xt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Rt,height:xt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&pt){let st=Ht(nt[0]);e.texStorage2D(n.TEXTURE_2D,Ut,L,st.width,st.height)}for(let st=0,qt=nt.length;st<qt;st++)$=nt[st],rt?gt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,lt,St,$):e.texImage2D(n.TEXTURE_2D,st,L,lt,St,$);T.generateMipmaps=!1}else if(rt){if(pt){let st=Ht(Z);e.texStorage2D(n.TEXTURE_2D,Ut,L,st.width,st.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,St,Z)}else e.texImage2D(n.TEXTURE_2D,0,L,lt,St,Z);w(T)&&T.mipmapsAutoUpdate===!0&&y(it),ut.__version=ot.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function bi(C,T,H){if(T.image.length!==6)return;let it=xe(C,T),J=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let ot=i.get(J);if(J.version!==ot.__version||it===!0){e.activeTexture(n.TEXTURE0+H);let ut=ie.getPrimaries(ie.workingColorSpace),Y=T.colorSpace===Mn?null:ie.getPrimaries(T.colorSpace),Z=T.colorSpace===Mn||ut===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let lt=T.isCompressedTexture||T.image[0].isCompressedTexture,St=T.image[0]&&T.image[0].isDataTexture,L=[];for(let xt=0;xt<6;xt++)!lt&&!St?L[xt]=_(T.image[xt],!0,s.maxCubemapSize):L[xt]=St?T.image[xt].image:T.image[xt],L[xt]=zt(T,L[xt]);let $=L[0],nt=r.convert(T.format,T.colorSpace),rt=r.convert(T.type),pt=M(T.internalFormat,nt,rt,T.normalized,T.colorSpace),gt=T.isVideoTexture!==!0,Ut=ot.__version===void 0||it===!0,st=J.dataReady,qt=b(T,$);he(n.TEXTURE_CUBE_MAP,T);let Rt;if(T.isDepthTexture){if(pt=v(T.format===tn,T.type),Ut)if(gt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,pt,$.width,$.height);else for(let xt=0;xt<6;xt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,$.width,$.height,0,nt,rt,null)}else if(lt){gt&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,pt,$.width,$.height);for(let xt=0;xt<6;xt++){Rt=L[xt].mipmaps;for(let $t=0;$t<Rt.length;$t++){let Le=Rt[$t];T.format!==Mi?nt!==null?gt?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,$t,0,0,Le.width,Le.height,nt,Le.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,$t,pt,Le.width,Le.height,0,Le.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,$t,0,0,Le.width,Le.height,nt,rt,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,$t,pt,Le.width,Le.height,0,nt,rt,Le.data)}}}else{if(Rt=T.mipmaps,gt&&Ut){Rt.length>0&&qt++;let xt=Ht(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,pt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(St){gt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,L[xt].width,L[xt].height,nt,rt,L[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,L[xt].width,L[xt].height,0,nt,rt,L[xt].data);for(let $t=0;$t<Rt.length;$t++){let zi=Rt[$t].image[xt].image;gt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,$t+1,0,0,zi.width,zi.height,nt,rt,zi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,$t+1,pt,zi.width,zi.height,0,nt,rt,zi.data)}}else{gt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,nt,rt,L[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,nt,rt,L[xt]);for(let $t=0;$t<Rt.length;$t++){let Le=Rt[$t];gt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,$t+1,0,0,nt,rt,Le.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,$t+1,pt,nt,rt,Le.image[xt])}}}w(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ot.__version=J.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ve(C,T,H,it,J,ot){let ut=r.convert(H.format,H.colorSpace),Y=r.convert(H.type),Z=M(H.internalFormat,ut,Y,H.normalized,H.colorSpace),lt=i.get(T),St=i.get(H);if(St.__renderTarget=T,!lt.__hasExternalTextures){let L=Math.max(1,T.width>>ot),$=Math.max(1,T.height>>ot);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,ot,Z,L,$,T.depth,0,ut,Y,null):e.texImage2D(J,ot,Z,L,$,0,ut,Y,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ht(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,J,St.__webglTexture,0,ye(T)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,J,St.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ni(C,T,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let it=T.depthTexture,J=it&&it.isDepthTexture?it.type:null,ot=v(T.stencilBuffer,J),ut=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ht(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(T),ot,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(T),ot,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ot,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,C)}else{let it=T.textures;for(let J=0;J<it.length;J++){let ot=it[J],ut=r.convert(ot.format,ot.colorSpace),Y=r.convert(ot.type),Z=M(ot.internalFormat,ut,Y,ot.normalized,ot.colorSpace);ht(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(T),Z,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(T),Z,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Z,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $e(C,T,H){let it=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(T.depthTexture);J.__renderTarget=T;let ot=it?T.depthTexture.image[0]:T.depthTexture.image;(!J.__webglTexture||ot.width!==T.width||ot.height!==T.height)&&(ot.width=T.width,ot.height=T.height,T.depthTexture.needsUpdate=!0),it?yt(T.depthTexture,0):_t(T.depthTexture,0);let ut=J.__webglTexture,Y=ye(T),Z=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,lt=T.depthTexture.format===tn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ji)ht(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,Z,ut,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,lt,Z,ut,0);else if(T.depthTexture.format===tn)ht(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,Z,ut,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,lt,Z,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fi(C){let T=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let it=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){let J=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",J)};it.addEventListener("dispose",J),T.__depthDisposeCallback=J}T.__boundDepthTexture=it}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)$e(T.__webglFramebuffer[it],C,it);else C.texture.mipmaps.length>0?$e(T.__webglFramebuffer[0],C,0):$e(T.__webglFramebuffer,C,0);else if(H){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=n.createRenderbuffer(),Ni(T.__webglDepthbuffer[it],C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ot)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ni(T.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Si(C,T,H){let it=i.get(C);T!==void 0&&ve(it.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&fi(C)}function wi(C){let T=C.texture,H=i.get(C),it=i.get(T);C.addEventListener("dispose",D),R(C);let J=C.textures,ot=C.isWebGLCubeRenderTarget===!0,ut=J.length>1;if(ut||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=T.version,a.memory.textures++),ot){H.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){H.__webglFramebuffer[Y]=[];for(let Z=0;Z<T.mipmaps.length;Z++)H.__webglFramebuffer[Y][Z]=n.createFramebuffer()}else H.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)H.__webglFramebuffer[Y]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ut)for(let Y=0,Z=J.length;Y<Z;Y++){let lt=i.get(J[Y]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ht(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let Z=J[Y];H.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Y]);let lt=r.convert(Z.format,Z.colorSpace),St=r.convert(Z.type),L=M(Z.internalFormat,lt,St,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),$=ye(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,L,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,H.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ni(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),he(n.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)ve(H.__webglFramebuffer[Y][Z],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else ve(H.__webglFramebuffer[Y],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Y=0,Z=J.length;Y<Z;Y++){let lt=J[Y],St=i.get(lt),L=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,St.__webglTexture),he(L,lt),ve(H.__webglFramebuffer,C,lt,n.COLOR_ATTACHMENT0+Y,L,0),w(lt)&&y(L)}e.unbindTexture()}else{let Y=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Y,it.__webglTexture),he(Y,T),T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)ve(H.__webglFramebuffer[Z],C,T,n.COLOR_ATTACHMENT0,Y,Z);else ve(H.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,Y,0);w(T)?y(Y):T.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&fi(C)}function F(C){let T=C.textures;for(let H=0,it=T.length;H<it;H++){let J=T[H];if(w(J)&&J.mipmapsAutoUpdate===!0){let ot=S(C),ut=i.get(J).__webglTexture;e.bindTexture(ot,ut),y(ot),e.unbindTexture()}}}let Ti=[];function _e(C){if(C.samples>0){if(ht(C)===!1){let T=C.textures,H=C.width,it=C.height,J=n.COLOR_BUFFER_BIT,ot=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(C),Y=T.length>1;if(Y)for(let lt=0;lt<T.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<T.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let St=i.get(T[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,St,0)}n.blitFramebuffer(0,0,H,it,0,0,H,it,J,n.NEAREST),l===!0&&(Ti.length=0,Ti.push(n.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ti.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ti))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let lt=0;lt<T.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let St=i.get(T[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,St,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ye(C){return Math.min(s.maxSamples,C.samples)}function ht(C){let T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ze(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function zt(C,T){let H=C.colorSpace,it=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Ki&&H!==Mn&&(ie.getTransfer(H)===oe?(it!==Mi||J!==ui)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",H)),T}function Ht(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=Q,this.getTextureUnits=vt,this.setTextureUnits=bt,this.setTexture2D=_t,this.setTexture2DArray=wt,this.setTexture3D=Dt,this.setTextureCube=yt,this.rebindTextures=Si,this.setupRenderTarget=wi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=fi,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ht,this.dispose=k}function dx(n,t){function e(i,s=Mn){let r,a=ie.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Za)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ja)return n.UNSIGNED_SHORT_5_5_5_1;if(i===oc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rc)return n.BYTE;if(i===ac)return n.SHORT;if(i===Hs)return n.UNSIGNED_SHORT;if(i===Ya)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===qe)return n.HALF_FLOAT;if(i===cc)return n.ALPHA;if(i===hc)return n.RGB;if(i===Mi)return n.RGBA;if(i===ji)return n.DEPTH_COMPONENT;if(i===tn)return n.DEPTH_STENCIL;if(i===Ka)return n.RED;if(i===Ja)return n.RED_INTEGER;if(i===Bn)return n.RG;if(i===Qa)return n.RG_INTEGER;if(i===to)return n.RGBA_INTEGER;if(i===Er||i===Ar||i===Rr||i===Cr)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eo||i===io||i===no||i===so)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ro||i===ao||i===oo||i===lo||i===co||i===Pr||i===ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ro||i===ao)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lo)return r.COMPRESSED_R11_EAC;if(i===co)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Pr)return r.COMPRESSED_RG11_EAC;if(i===ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uo||i===fo||i===po||i===mo||i===go||i===xo||i===vo||i===_o||i===yo||i===Mo||i===bo||i===So||i===wo||i===To)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===po)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===go)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_o)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===So)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===To)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eo||i===Ao||i===Ro)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Eo)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Co||i===Po||i===Ir||i===Io)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ce({vertexShader:fx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uc=class extends Ji{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new zc,g={},_=e.getContextAttributes(),w=null,y=null,S=[],M=[],v=new It,b=null,R=null,A=new ti;A.viewport=new se;let P=new ti;P.viewport=new se;let D=[A,P],I=new qa,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let _t=S[K];return _t===void 0&&(_t=new Ns,S[K]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(K){let _t=S[K];return _t===void 0&&(_t=new Ns,S[K]=_t),_t.getGripSpace()},this.getHand=function(K){let _t=S[K];return _t===void 0&&(_t=new Ns,S[K]=_t),_t.getHandSpace()};function W(K){let _t=M.indexOf(K.inputSource);if(_t===-1)return;let wt=S[_t];wt!==void 0&&(wt.update(K.inputSource,K.frame,c||a),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",j);for(let K=0;K<S.length;K++){let _t=M[K];_t!==null&&(M[K]=null,S[K].disconnect(_t))}U=null,k=null,m.reset();for(let K in g)delete g[K];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,y=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Dt=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?tn:ji,Dt=_.stencil?os:Vi);let Gt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Te(u.textureWidth,u.textureHeight,{format:Mi,type:ui,depthTexture:new vn(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Te(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(K){for(let _t=0;_t<K.removed.length;_t++){let wt=K.removed[_t],Dt=M.indexOf(wt);Dt>=0&&(M[Dt]=null,S[Dt].disconnect(wt))}for(let _t=0;_t<K.added.length;_t++){let wt=K.added[_t],Dt=M.indexOf(wt);if(Dt===-1){for(let Gt=0;Gt<S.length;Gt++)if(Gt>=M.length){M.push(wt),Dt=Gt;break}else if(M[Gt]===null){M[Gt]=wt,Dt=Gt;break}if(Dt===-1)break}let yt=S[Dt];yt&&yt.connect(wt)}}function X(K,_t){_t===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(_t.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let _t=K.near,wt=K.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),I.near=P.near=A.near=_t,I.far=P.far=A.far=wt,(U!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,k=I.far),I.layers.mask=K.layers.mask|6,A.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Dt=K.parent,yt=I.cameras;X(I,Dt);for(let Gt=0;Gt<yt.length;Gt++)X(yt[Gt],Dt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,I,Dt)};function Q(K,_t,wt){wt===null?K.matrix.copy(_t.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(_t.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(_t.projectionMatrix),K.projectionMatrixInverse.copy(_t.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ea*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return g[K]};let vt=null;function bt(K,_t){if(h=_t.getViewerPose(c||a),p=_t,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Dt=!1;wt.length!==I.cameras.length&&(I.cameras.length=0,Dt=!0);for(let Nt=0;Nt<wt.length;Nt++){let he=wt[Nt],xe=null;if(f!==null)xe=f.getViewport(he);else{let Xe=d.getViewSubImage(u,he);xe=Xe.viewport,Nt===0&&(t.setRenderTargetTextures(y,Xe.colorTexture,Xe.depthStencilTexture),t.setRenderTarget(y))}let te=D[Nt];te===void 0&&(te=new ti,te.layers.enable(Nt),te.viewport=new se,D[Nt]=te),te.matrix.fromArray(he.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(he.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(xe.x,xe.y,xe.width,xe.height),Nt===0&&(I.matrix.copy(te.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Dt===!0&&I.cameras.push(te)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Nt=d.getDepthInformation(wt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Nt=0;Nt<wt.length;Nt++){let he=wt[Nt].camera;if(he){let xe=g[he];xe||(xe=new mr,g[he]=xe);let te=d.getCameraImage(he);xe.sourceTexture=te}}}}for(let wt=0;wt<S.length;wt++){let Dt=M[wt],yt=S[wt];Dt!==null&&yt!==void 0&&yt.update(Dt,_t,c||a)}vt&&vt(K,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),p=null}let Jt=new Xu;Jt.setAnimationLoop(bt),this.setAnimationLoop=function(K){vt=K},this.dispose=function(){}}},mx=new Wt,id=new Bt;id.set(-1,0,0,0,1,0,0,0,1);function gx(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,xc(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,w,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ye&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ye&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,y=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(id),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ye&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xx(n,t,e,i){let s={},r={};function a(_,w){let y=w.program;i.uniformBlockBinding(_,y,s[_.id])}function o(_,w){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let S=w.program;i.updateUBOMapping(_,S);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let w=n.createBuffer(),y=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],y=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let M=0,v=y.length;M<v;M++){let b=y[M];if(Array.isArray(b))for(let R=0,A=b.length;R<A;R++)h(b[R],M,R,S);else h(b,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,y,S){if(u(_,w,y,S)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let R=0;R<v.length;R++){let A=v[R],P=x(A,!0);d(A,_.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function d(_,w,y){typeof _=="number"||typeof _=="boolean"?w[y]=_:_.isMatrix3?(w[y]=_.elements[0],w[y+1]=_.elements[1],w[y+2]=_.elements[2],w[y+3]=0,w[y+4]=_.elements[3],w[y+5]=_.elements[4],w[y+6]=_.elements[5],w[y+7]=0,w[y+8]=_.elements[6],w[y+9]=_.elements[7],w[y+10]=_.elements[8],w[y+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-y),y):_.toArray(w,y)}function u(_,w,y,S){let M=_.value,v=w+"_"+y;if(Array.isArray(M)){S[v]===void 0&&(S[v]=[]);let b=S[v],R=!1;for(let A=0;A<M.length;A++)f(M[A],b,A)===!0&&(R=!0);return R}return f(M,S,v)}function f(_,w,y){if(w[y]===void 0)return typeof _=="number"||typeof _=="boolean"?w[y]=_:ArrayBuffer.isView(_)?w[y]=_.slice():w[y]=_.clone(),!0;{let S=w[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return w[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let w=_.uniforms,y=0,S=16;for(let v=0,b=w.length;v<b;v++){let R=Array.isArray(w[v])?w[v]:[w[v]];for(let A=0,P=R.length;A<P;A++){let D=R[A],I=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(w[v])||Array.isArray(D.value),k=y;for(let B=0,j=I.length;B<j;B++){let X=I[B],Q=x(X,U),vt=y%S,bt=vt%Q.boundary,Jt=vt+bt;y+=bt,Jt!==0&&S-Jt<Q.storage&&(y+=S-Jt),B===0&&(k=y),y+=Q.storage}let W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((y-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let M=y%S;return M>0&&(y+=S-M),_.__size=y,_.__cache={},this}function x(_,w){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let w=_.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nn=null;function _x(){return nn===null&&(nn=new Kn(vx,16,16,Bn,qe),nn.name="DFG_LUT",nn.minFilter=Me,nn.magFilter=Me,nn.wrapS=Yi,nn.wrapT=Yi,nn.generateMipmaps=!1,nn.needsUpdate=!0),nn}var Oo=class{constructor(t={}){let{canvas:e=vu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ui}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([to,Qa,Ja]),g=new Set([ui,Vi,Hs,os,Za,ja]),_=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,v=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,D=null,I=null,U=null,k=null;this._outputColorSpace=Fe;let W=0,B=0,j=null,X=-1,Q=null,vt=new se,bt=new se,Jt=null,K=new Vt(0),_t=0,wt=e.width,Dt=e.height,yt=1,Gt=null,Ie=null,Nt=new se(0,0,wt,Dt),he=new se(0,0,wt,Dt),xe=!1,te=new Nn,Xe=new Ia,Se=!1,bi=!1,ve=new Wt,Ni=new z,$e=new se,fi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Si=!1;function wi(){return j===null?yt:1}let F=i;function Ti(E,N){return e.getContext(E,N)}let _e,ye,ht,ze,zt,Ht,C,T,H,it,J,ot,ut,Y,Z,lt,St,L,$,nt,rt,pt,gt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),F===null){let N="webgl2";if(F=Ti(N,E),F===null)throw Ti(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(E){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ft("WebGLRenderer: "+E.message),E}function Ut(){_e=new P0(F),_e.init(),rt=new dx(F,_e),ye=new _0(F,_e,t,rt),ht=new hx(F,_e),ye.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),I=F.createFramebuffer(),U=F.createFramebuffer(),k=F.createFramebuffer(),ze=new D0(F),zt=new jg,Ht=new ux(F,_e,ht,zt,ye,rt,ze),C=new C0(A),T=new Lf(F),pt=new x0(F,T),H=new I0(F,T,ze,pt),it=new z0(F,H,T,pt,ze),L=new N0(F,ye,Ht),Z=new y0(zt),J=new Zg(A,C,_e,ye,pt,Z),ot=new gx(A,zt),ut=new Jg,Y=new sx(_e),St=new g0(A,C,ht,it,p,l),lt=new cx(A,it,ye),gt=new xx(F,ze,ye,ht),$=new v0(F,_e,ze),nt=new L0(F,_e,ze),ze.programs=J.programs,A.capabilities=ye,A.extensions=_e,A.properties=zt,A.renderLists=ut,A.shadowMap=lt,A.state=ht,A.info=ze}x!==ui&&(R=new F0(x,e.width,e.height,o,s,r));let st=new Uc(A,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=_e.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=_e.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(E){E===void 0||E===yt||(yt=E,this.setSize(wt,Dt,!1))},this.getSize=function(E){return E.set(wt,Dt)},this.setSize=function(E,N,q=!0){if(st.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,Dt=N,e.width=Math.floor(E*yt),e.height=Math.floor(N*yt),q===!0&&(e.style.width=E+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(wt*yt,Dt*yt).floor()},this.setDrawingBufferSize=function(E,N,q){wt=E,Dt=N,yt=q,e.width=Math.floor(E*q),e.height=Math.floor(N*q),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(x===ui){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(vt)},this.getViewport=function(E){return E.copy(Nt)},this.setViewport=function(E,N,q,V){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,N,q,V),ht.viewport(vt.copy(Nt).multiplyScalar(wi()).round())},this.getScissor=function(E){return E.copy(he)},this.setScissor=function(E,N,q,V){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,N,q,V),ht.scissor(bt.copy(he).multiplyScalar(wi()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(E){ht.setScissorTest(xe=E)},this.setOpaqueSort=function(E){Gt=E},this.setTransparentSort=function(E){Ie=E},this.getClearColor=function(E){return E.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,q=!0){let V=0;if(E){let G=!1;if(j!==null){let dt=j.texture.format;G=m.has(dt)}if(G){let dt=j.texture.type,Tt=g.has(dt),ft=St.getClearColor(),Mt=St.getClearAlpha(),Pt=ft.r,kt=ft.g,ee=ft.b;Tt?(_[0]=Pt,_[1]=kt,_[2]=ee,_[3]=Mt,F.clearBufferuiv(F.COLOR,0,_)):(w[0]=Pt,w[1]=kt,w[2]=ee,w[3]=Mt,F.clearBufferiv(F.COLOR,0,w))}else V|=F.COLOR_BUFFER_BIT}N&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),R!==null&&R.dispose(),St.dispose(),ut.dispose(),Y.dispose(),Ht.dispose(),zt.dispose(),C.dispose(),it.dispose(),H.dispose(),pt.dispose(),gt.dispose(),J.dispose(),st.dispose(),st.removeEventListener("sessionstart",ih),st.removeEventListener("sessionend",nh),Gn.stop()};function qt(E){E.preventDefault(),mc("WebGLRenderer: Context Lost."),P=!0}function Rt(){mc("WebGLRenderer: Context Restored."),P=!1;let E=ze.autoReset,N=lt.enabled,q=lt.autoUpdate,V=lt.needsUpdate,G=lt.type;Ut(),ze.autoReset=E,lt.enabled=N,lt.autoUpdate=q,lt.needsUpdate=V,lt.type=G}function xt(E){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $t(E){let N=E.target;N.removeEventListener("dispose",$t),Le(N)}function Le(E){zi(E),zt.remove(E)}function zi(E){let N=zt.get(E).programs;N!==void 0&&(N.forEach(function(q){J.releaseProgram(q)}),(E.isShaderMaterial||E.isNodeMaterial)&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,q,V,G,dt){N===null&&(N=fi);let Tt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ft=Hd(E,N,q,V,G);ht.setMaterial(V,Tt);let Mt=q.index,Pt=1;if(V.wireframe===!0){if(Mt=H.getWireframeAttribute(q),Mt===void 0)return;Pt=2}let kt=q.drawRange,ee=q.attributes.position,At=kt.start*Pt,jt=(kt.start+kt.count)*Pt;dt!==null&&(At=Math.max(At,dt.start*Pt),jt=Math.min(jt,(dt.start+dt.count)*Pt)),Mt!==null?(At=Math.max(At,0),jt=Math.min(jt,Mt.count)):ee!=null&&(At=Math.max(At,0),jt=Math.min(jt,ee.count));let we=jt-At;if(we<0||we===1/0)return;pt.setup(G,V,ft,q,Mt);let pe,fe=$;if(Mt!==null&&(pe=T.get(Mt),fe=nt,fe.setIndex(pe)),G.isMesh)V.wireframe===!0?(ht.setLineWidth(V.wireframeLinewidth*wi()),fe.setMode(F.LINES)):fe.setMode(F.TRIANGLES);else if(G.isLine){let je=V.linewidth;je===void 0&&(je=1),ht.setLineWidth(je*wi()),G.isLineSegments?fe.setMode(F.LINES):G.isLineLoop?fe.setMode(F.LINE_LOOP):fe.setMode(F.LINE_STRIP)}else G.isPoints?fe.setMode(F.POINTS):G.isSprite&&fe.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))fe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let je=G._multiDrawStarts,Et=G._multiDrawCounts,ri=G._multiDrawCount,ae=Mt?T.get(Mt).bytesPerElement:1,Wn=zt.get(V).currentProgram.getUniforms();for(let Ke=0;Ke<ri;Ke++)Wn.setValue(F,"_gl_DrawID",Ke),fe.render(je[Ke]/ae,Et[Ke])}else if(G.isInstancedMesh)fe.renderInstances(At,we,G.count);else if(q.isInstancedBufferGeometry){let je=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,je);fe.renderInstances(At,we,Et)}else fe.render(At,we)};function eh(E,N,q,V){D!==null&&E.isNodeMaterial&&D.setObject(V,E),Se===!0&&Z.setState(E,q,!1),E.transparent===!0&&E.side===Ce&&E.forceSinglePass===!1?(E.side=Ye,E.needsUpdate=!0,Qs(E,N,V),E.side=kn,E.needsUpdate=!0,Qs(E,N,V),E.side=Ce):Qs(E,N,V)}this.compile=function(E,N,q=null){q===null&&(q=E),D!==null&&D.renderStart(E,N,q),M=Y.get(q),M.init(N),b.push(M),q.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),E!==q&&E.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),bi=this.localClippingEnabled,Se=Z.init(this.clippingPlanes,bi),Se===!0&&Z.setGlobalState(this.clippingPlanes,N),D!==null&&lt.render(M.state.shadowsArray,q,N);let V=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let dt=G.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){let ft=dt[Tt];eh(ft,q,N,G),V.add(ft)}else eh(dt,q,N,G),V.add(dt)}),M=b.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(E,N,q=null){let V=this.compile(E,N,q);return new Promise(G=>{function dt(){if(V.forEach(function(Tt){let Mt=zt.get(Tt).currentProgram;(Mt===void 0||Mt.isReady())&&V.delete(Tt)}),V.size===0){G(E);return}setTimeout(dt,10)}_e.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ul=null;function Od(E){ul&&ul(E)}function ih(){Gn.stop()}function nh(){Gn.start()}let Gn=new Xu;Gn.setAnimationLoop(Od),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(E){ul=E,st.setAnimationLoop(E),E===null?Gn.stop():Gn.start()},st.addEventListener("sessionstart",ih),st.addEventListener("sessionend",nh),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(E,N);let q=st.enabled===!0&&st.isPresenting===!0,V=R!==null&&(j===null||q)&&R.begin(A,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,N,j),M=Y.get(E,b.length),M.init(N),M.state.textureUnits=Ht.getTextureUnits(),b.push(M),ve.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Xe.setFromArrayCamera(N):te.setFromProjectionMatrix(ve,Ai,N.reversedDepth),bi=this.localClippingEnabled,Se=Z.init(this.clippingPlanes,bi),S=ut.get(E,v.length),S.init(),v.push(S),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&dl(Tt,N,-1/0,A.sortObjects)}dl(E,N,0,A.sortObjects),S.finish(),D!==null&&D.updateLights(M.state.lightsArray),A.sortObjects===!0&&S.sort(Gt,Ie),Si=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Si&&St.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),Se===!0&&Z.beginShadows();let G=M.state.shadowsArray;if(lt.render(G,E,N),Se===!0&&Z.endShadows(),(V&&R.hasRenderPass())===!1){let Tt=S.opaque,ft=S.transmissive;if(M.setupLights(),N.isArrayCamera){let Mt=N.cameras;if(ft.length>0)for(let Pt=0,kt=Mt.length;Pt<kt;Pt++){let ee=Mt[Pt];rh(Tt,ft,E,ee)}Si&&St.render(E);for(let Pt=0,kt=Mt.length;Pt<kt;Pt++){let ee=Mt[Pt];sh(S,E,ee,ee.viewport)}}else ft.length>0&&rh(Tt,ft,E,N),Si&&St.render(E),sh(S,E,N)}j!==null&&B===0&&(Ht.updateMultisampleRenderTarget(j),Ht.updateRenderTargetMipmap(j)),V&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,N),pt.resetDefaultState(),X=-1,Q=null,b.pop(),b.length>0?(M=b[b.length-1],Ht.setTextureUnits(M.state.textureUnits),Se===!0&&Z.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,D!==null&&D.renderEnd()};function dl(E,N,q,V){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Tt=N.isArrayCamera?Xe:te;if(!E.frustumCulled||E.intersectsFrustum(Tt)){V&&$e.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ve);let ft=it.update(E),Mt=E.material;Mt.visible&&S.push(E,ft,Mt,q,$e.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){let Tt=N.isArrayCamera?Xe:te;if(!E.frustumCulled||E.intersectsFrustum(Tt)){let ft=it.update(E),Mt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$e.copy(E.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),$e.copy(ft.boundingSphere.center)),$e.applyMatrix4(E.matrixWorld).applyMatrix4(ve)),Array.isArray(Mt)){let Pt=ft.groups;for(let kt=0,ee=Pt.length;kt<ee;kt++){let At=Pt[kt],jt=Mt[At.materialIndex];jt&&jt.visible&&S.push(E,ft,jt,q,$e.z,At,N)}}else Mt.visible&&S.push(E,ft,Mt,q,$e.z,null,N)}}}let dt=E.children;for(let Tt=0,ft=dt.length;Tt<ft;Tt++)dl(dt[Tt],N,q,V)}function sh(E,N,q,V){let{opaque:G,transmissive:dt,transparent:Tt}=E;M.setupLightsView(q),Se===!0&&Z.setGlobalState(A.clippingPlanes,q),V&&ht.viewport(vt.copy(V)),G.length>0&&Br(G,N,q),dt.length>0&&Br(dt,N,q),Tt.length>0&&Br(Tt,N,q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function rh(E,N,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let At=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new Te(1,1,{generateMipmaps:!0,type:At?qe:ui,minFilter:li,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let dt=M.state.transmissionRenderTarget[V.id],Tt=V.viewport||vt;dt.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let ft=A.getRenderTarget(),Mt=A.getActiveCubeFace(),Pt=A.getActiveMipmapLevel();A.setRenderTarget(dt),A.getClearColor(K),_t=A.getClearAlpha(),_t<1&&A.setClearColor(16777215,.5),A.clear(),Si&&St.render(q);let kt=A.toneMapping;A.toneMapping=Pi;let ee=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),Se===!0&&Z.setGlobalState(A.clippingPlanes,V),Br(E,q,V),Ht.updateMultisampleRenderTarget(dt),Ht.updateRenderTargetMipmap(dt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let jt=0,we=N.length;jt<we;jt++){let pe=N[jt],{object:fe,geometry:je,material:Et,group:ri}=pe;if(Et.side===Ce&&fe.layers.test(V.layers)){let ae=Et.side;Et.side=Ye,Et.needsUpdate=!0,ah(fe,q,V,je,Et,ri),Et.side=ae,Et.needsUpdate=!0,At=!0}}At===!0&&(Ht.updateMultisampleRenderTarget(dt),Ht.updateRenderTargetMipmap(dt))}A.setRenderTarget(ft,Mt,Pt),A.setClearColor(K,_t),ee!==void 0&&(V.viewport=ee),A.toneMapping=kt}function Br(E,N,q){let V=N.isScene===!0?N.overrideMaterial:null;for(let G=0,dt=E.length;G<dt;G++){let Tt=E[G],{object:ft,geometry:Mt,group:Pt}=Tt,kt=Tt.material;kt.allowOverride===!0&&V!==null&&(kt=V),ft.layers.test(q.layers)&&ah(ft,N,q,Mt,kt,Pt)}}function ah(E,N,q,V,G,dt){D!==null&&G.isNodeMaterial&&D.setObject(E,G),E.onBeforeRender(A,N,q,V,G,dt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(A,N,q,V,E,dt),G.transparent===!0&&G.side===Ce&&G.forceSinglePass===!1?(G.side=Ye,G.needsUpdate=!0,A.renderBufferDirect(q,N,V,G,E,dt),G.side=kn,G.needsUpdate=!0,A.renderBufferDirect(q,N,V,G,E,dt),G.side=Ce):A.renderBufferDirect(q,N,V,G,E,dt),E.onAfterRender(A,N,q,V,G,dt)}function oh(E){let N=0;for(let q of E)q.texture!==null&&N++;return N}function Qs(E,N,q){N.isScene!==!0&&(N=fi);let V=zt.get(E),G=M.state.lights,dt=M.state.shadowsArray,Tt=G.state.version,ft=J.getParameters(E,G.state,dt,N,q,M.state.lightProbeGridArray),Mt=J.getProgramCacheKey(ft),Pt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let kt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=C.get(E.envMap||V.environment,kt),V.envMapRotation=V.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Pt===void 0&&(E.addEventListener("dispose",$t),Pt=new Map,V.programs=Pt,V.programVariants=new Map);let ee=Pt.get(Mt);if(ee!==void 0){if(V.currentProgram===ee&&V.lightsStateVersion===Tt)return ch(E,ft),ee}else ft.uniforms=J.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,q,ft),E.onBeforeCompile(ft,A),ee=J.acquireProgram(ft,Mt),Pt.set(Mt,ee),V.uniforms=ft.uniforms;let At=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(At.clippingPlanes=Z.uniform),ch(E,ft),V.needsLights=Gd(E),V.lightsStateVersion=Tt,V.needsLights&&(At.ambientLightColor.value=G.state.ambient,At.sunLights.value=G.state.sun,At.sunLightShadows.value=G.state.sunShadow,At.directionalLights.value=G.state.directional,At.directionalLightShadows.value=G.state.directionalShadow,At.spotLights.value=G.state.spot,At.spotLightShadows.value=G.state.spotShadow,At.rectAreaLights.value=G.state.rectArea,At.ltc_1.value=G.state.rectAreaLTC1,At.ltc_2.value=G.state.rectAreaLTC2,At.pointLights.value=G.state.point,At.pointLightShadows.value=G.state.pointShadow,At.hemisphereLights.value=G.state.hemi,At.sunShadowMatrix.value=G.state.sunShadowMatrix,At.sunShadowCascade.value=G.state.sunShadowCascade,At.directionalShadowMatrix.value=G.state.directionalShadowMatrix,At.spotLightMatrix.value=G.state.spotLightMatrix,At.spotLightMap.value=G.state.spotLightMap,At.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=oh(M.state.lightProbeGridArray),V.currentProgram=ee,V.uniformsList=null,ee}function Bd(E,N,q,V,G){let dt=zt.get(E),Tt=dt.currentProgram.id+","+V+","+G,ft=dt.programVariants.get(Tt);return ft===void 0?(ft=Qs(E,N,q),dt.programVariants.set(Tt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=V,dt.toneMapping=G),ft}function lh(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=Vs.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function ch(E,N){let q=zt.get(E);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Hd(E,N,q,V,G){N.isScene!==!0&&(N=fi),Ht.resetTextureUnits();let dt=N.fog,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,ft=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ie.workingColorSpace,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Pt=C.get(V.envMap||Tt,Mt),kt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ee=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),At=!!q.morphAttributes.position,jt=!!q.morphAttributes.normal,we=!!q.morphAttributes.color,pe=Pi;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(pe=A.toneMapping);let fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,je=fe!==void 0?fe.length:0,Et=zt.get(V),ri=M.state.lights;if(Se===!0&&(bi===!0||E!==Q)){let me=E===Q&&V.id===X;Z.setState(V,E,me)}let ae=!1,Wn=!1;V.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==ri.state.version||G.isBatchedMesh&&Et.batching===!1||!G.isBatchedMesh&&Et.batching===!0||G.isBatchedMesh&&Et.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Et.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Et.instancing===!1||!G.isInstancedMesh&&Et.instancing===!0||G.isSkinnedMesh&&Et.skinning===!1||!G.isSkinnedMesh&&Et.skinning===!0||G.isInstancedMesh&&Et.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Et.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Et.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Et.instancingMorph===!1&&G.morphTexture!==null||Et.envMap!==Pt||V.fog===!0&&Et.fog!==dt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Z.numPlanes||Et.numIntersection!==Z.numIntersection)||Et.vertexAlphas!==kt||Et.vertexTangents!==ee||Et.morphTargets!==At||Et.morphNormals!==jt||Et.morphColors!==we||Et.morphTargetsCount!==je||Et.numLightProbeGrids!==oh(M.state.lightProbeGridArray)?ae=!0:(Et.outputColorSpace!==ft||Et.toneMapping!==pe)&&(Wn=!0):(ae=!0,Et.__version=V.version);let Ke=Et.currentProgram;(ae===!0||Wn===!0)&&(Ke=Wn===!0?Bd(V,N,G,ft,pe):Qs(V,N,G),D&&V.isNodeMaterial&&D.onUpdateProgram(V,Ke,Et));let Hr=!1,En=!1,qn=!1,re=Ke.getUniforms(),Ve=Et.uniforms;if(ht.useProgram(Ke.program)&&(Hr=!0,En=!0,qn=!0),V.id!==X&&(X=V.id,En=!0),Hr||Q!==E){ht.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),re.setValue(F,"projectionMatrix",E.projectionMatrix),re.setValue(F,"viewMatrix",E.matrixWorldInverse);let Ue=re.map.cameraPosition;Ue!==void 0&&Ue.setValue(F,Ni.setFromMatrixPosition(E.matrixWorld)),ye.logarithmicDepthBuffer&&re.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&re.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,En=!0,qn=!0)}if(Et.needsLights&&(ri.state.sunShadowMap.length>0&&re.setValue(F,"sunShadowMap",ri.state.sunShadowMap,Ht),ri.state.directionalShadowMap.length>0&&re.setValue(F,"directionalShadowMap",ri.state.directionalShadowMap,Ht),ri.state.spotShadowMap.length>0&&re.setValue(F,"spotShadowMap",ri.state.spotShadowMap,Ht),ri.state.pointShadowMap.length>0&&re.setValue(F,"pointShadowMap",ri.state.pointShadowMap,Ht)),G.isSkinnedMesh){re.setOptional(F,G,"bindMatrix"),re.setOptional(F,G,"bindMatrixInverse");let me=G.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),re.setValue(F,"boneTexture",me.boneTexture,Ht))}G.isBatchedMesh&&(re.setOptional(F,G,"batchingTexture"),re.setValue(F,"batchingTexture",G._matricesTexture,Ht),re.setOptional(F,G,"batchingIdTexture"),re.setValue(F,"batchingIdTexture",G._indirectTexture,Ht),re.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&re.setValue(F,"batchingColorTexture",G._colorsTexture,Ht));let Ui=q.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&L.update(G,q,Ke),(En||Et.receiveShadow!==G.receiveShadow)&&(Et.receiveShadow=G.receiveShadow,re.setValue(F,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Ve.envMapIntensity.value=N.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=_x()),En){if(re.setValue(F,"toneMappingExposure",A.toneMappingExposure),Et.needsLights&&Vd(Ve,qn),dt&&V.fog===!0&&ot.refreshFogUniforms(Ve,dt),ot.refreshMaterialUniforms(Ve,V,yt,Dt,M.state.transmissionRenderTarget[E.id]),Et.needsLights&&Et.numLightProbeGrids>0){let me=y,Ue=0;for(let qi of M.state.lightProbeGridArray)qi.texture!==null&&(me.textures[Ue]=qi.texture,me.min[Ue]=qi.boundingBox.min,me.max[Ue]=qi.boundingBox.max,me.resolution[Ue]=qi.resolution,me.intensity[Ue]=qi.intensity,Ue++);for(let qi in me)me[qi].length=Ue;Ve.probesSH.value=me.textures,Ve.probesMin.value=me.min,Ve.probesMax.value=me.max,Ve.probesResolution.value=me.resolution,Ve.probesIntensity.value=me.intensity}Vs.upload(F,lh(Et),Ve,Ht)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Vs.upload(F,lh(Et),Ve,Ht),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&re.setValue(F,"center",G.center),re.setValue(F,"modelViewMatrix",G.modelViewMatrix),re.setValue(F,"normalMatrix",G.normalMatrix),re.setValue(F,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let me=V.uniformsGroups;for(let Ue=0,qi=me.length;Ue<qi;Ue++){let uh=me[Ue];gt.update(uh,Ke),gt.bind(uh,Ke)}}return Ke}function Vd(E,N){E.ambientLightColor.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Gd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,N,q){let V=zt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),zt.get(E.texture).__webglTexture=N,zt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let q=zt.get(E);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,q=0){j=E,W=N,B=q;let V=null,G=!1,dt=!1;if(E){let ft=zt.get(E);if(ft.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(F.FRAMEBUFFER,ft.__webglFramebuffer),vt.copy(E.viewport),bt.copy(E.scissor),Jt=E.scissorTest,ht.viewport(vt),ht.scissor(bt),ht.setScissorTest(Jt),X=-1;return}else if(ft.__webglFramebuffer===void 0)Ht.setupRenderTarget(E);else if(ft.__hasExternalTextures)Ht.rebindTextures(E,zt.get(E.texture).__webglTexture,zt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let kt=E.depthTexture;if(ft.__boundDepthTexture!==kt){if(kt!==null&&zt.has(kt)&&(E.width!==kt.image.width||E.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(E)}}let Mt=E.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(dt=!0);let Pt=zt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pt[N])?V=Pt[N][q]:V=Pt[N],G=!0):E.samples>0&&Ht.useMultisampledRTT(E)===!1?V=zt.get(E).__webglMultisampledFramebuffer:Array.isArray(Pt)?V=Pt[q]:V=Pt,vt.copy(E.viewport),bt.copy(E.scissor),Jt=E.scissorTest}else vt.copy(Nt).multiplyScalar(yt).round(),bt.copy(he).multiplyScalar(yt).round(),Jt=xe;if(q!==0&&(V=I),ht.bindFramebuffer(F.FRAMEBUFFER,V)&&ht.drawBuffers(E,V),ht.viewport(vt),ht.scissor(bt),ht.setScissorTest(Jt),G){let ft=zt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,q)}else if(dt){let ft=N;for(let Mt=0;Mt<E.textures.length;Mt++){let Pt=zt.get(E.textures[Mt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Mt,Pt.__webglTexture,q,ft)}}else if(E!==null&&q!==0){let ft=zt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,q)}X=-1};function hh(E){let N=zt.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=ye.textureFormatReadable(E.format),N.__typeReadable=ye.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,q,V,G,dt,Tt,ft=0){if(!(E&&E.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Pt=ht.getBoundFramebuffer(F.READ_FRAMEBUFFER);ht.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);try{let kt=E.textures[ft],ee=kt.format,At=kt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let jt=hh(kt);if(jt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-V&&q>=0&&q<=E.height-G&&F.readPixels(N,q,V,G,rt.convert(ee),rt.convert(At),dt)}finally{ht.bindFramebuffer(F.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,N,q,V,G,dt,Tt,ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(N>=0&&N<=E.width-V&&q>=0&&q<=E.height-G){let Pt=ht.getBoundFramebuffer(F.READ_FRAMEBUFFER);ht.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);let kt=E.textures[ft],ee=kt.format,At=kt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let jt=hh(kt);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,we),F.bufferData(F.PIXEL_PACK_BUFFER,dt.byteLength,F.STREAM_READ),F.readPixels(N,q,V,G,rt.convert(ee),rt.convert(At),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(F.READ_FRAMEBUFFER,Pt);let pe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await yu(F,pe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,we),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,dt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(we),F.deleteSync(pe),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,q=0){let V=Math.pow(2,-q),G=Math.floor(E.image.width*V),dt=Math.floor(E.image.height*V),Tt=N!==null?N.x:0,ft=N!==null?N.y:0;Ht.setTexture2D(E,0),ht.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Tt,ft,G,dt),ht.unbindTexture()},this.copyTextureToTexture=function(E,N,q=null,V=null,G=0,dt=0){let Tt,ft,Mt,Pt,kt,ee,At,jt,we,pe=E.isCompressedTexture?E.mipmaps[dt]:E.image;if(q!==null)Tt=q.max.x-q.min.x,ft=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,Pt=q.min.x,kt=q.min.y,ee=q.isBox3?q.min.z:0;else{let re=Math.pow(2,-G);Tt=Math.floor(E.width*re),ft=Math.floor(E.height*re),E.isDataArrayTexture?Mt=pe.depth:E.isData3DTexture?Mt=Math.floor(pe.depth*re):Mt=1,Pt=0,kt=0,ee=0}V!==null?(At=V.x,jt=V.y,we=V.z):(At=0,jt=0,we=0);let fe=rt.convert(N.format),je=rt.convert(N.type),Et;N.isData3DTexture?(Ht.setTexture3D(N,0),Et=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ht.setTexture2DArray(N,0),Et=F.TEXTURE_2D_ARRAY):(Ht.setTexture2D(N,0),Et=F.TEXTURE_2D),ht.activeTexture(F.TEXTURE0),ht.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ht.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ht.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let ri=ht.getParameter(F.UNPACK_ROW_LENGTH),ae=ht.getParameter(F.UNPACK_IMAGE_HEIGHT),Wn=ht.getParameter(F.UNPACK_SKIP_PIXELS),Ke=ht.getParameter(F.UNPACK_SKIP_ROWS),Hr=ht.getParameter(F.UNPACK_SKIP_IMAGES);ht.pixelStorei(F.UNPACK_ROW_LENGTH,pe.width),ht.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pe.height),ht.pixelStorei(F.UNPACK_SKIP_PIXELS,Pt),ht.pixelStorei(F.UNPACK_SKIP_ROWS,kt),ht.pixelStorei(F.UNPACK_SKIP_IMAGES,ee);let En=E.isDataArrayTexture||E.isData3DTexture,qn=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let re=zt.get(E),Ve=zt.get(N),Ui=zt.get(re.__renderTarget),me=zt.get(Ve.__renderTarget);ht.bindFramebuffer(F.READ_FRAMEBUFFER,Ui.__webglFramebuffer),ht.bindFramebuffer(F.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ue=0;Ue<Mt;Ue++)En&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.get(E).__webglTexture,G,ee+Ue),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.get(N).__webglTexture,dt,we+Ue)),F.blitFramebuffer(Pt,kt,Pt+Tt,kt+ft,At,jt,At+Tt,jt+ft,F.DEPTH_BUFFER_BIT,F.NEAREST);ht.bindFramebuffer(F.READ_FRAMEBUFFER,null),ht.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||zt.has(E)){let re=zt.get(E),Ve=zt.get(N);ht.bindFramebuffer(F.READ_FRAMEBUFFER,U),ht.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let Ui=0;Ui<Mt;Ui++)En?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,re.__webglTexture,G,ee+Ui):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,re.__webglTexture,G),qn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.__webglTexture,dt,we+Ui):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ve.__webglTexture,dt),G!==0?F.blitFramebuffer(Pt,kt,Pt+Tt,kt+ft,At,jt,At+Tt,jt+ft,F.COLOR_BUFFER_BIT,F.NEAREST):qn?F.copyTexSubImage3D(Et,dt,At,jt,we+Ui,Pt,kt,Tt,ft):F.copyTexSubImage2D(Et,dt,At,jt,Pt,kt,Tt,ft);ht.bindFramebuffer(F.READ_FRAMEBUFFER,null),ht.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else qn?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Et,dt,At,jt,we,Tt,ft,Mt,fe,je,pe.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Et,dt,At,jt,we,pe.width,pe.height,Mt,fe,pe.data):F.texSubImage3D(Et,dt,At,jt,we,Tt,ft,Mt,fe,je,pe):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,dt,At,jt,Tt,ft,fe,je,pe.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,dt,At,jt,pe.width,pe.height,fe,pe.data):F.texSubImage2D(F.TEXTURE_2D,dt,At,jt,Tt,ft,fe,je,pe);ht.pixelStorei(F.UNPACK_ROW_LENGTH,ri),ht.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae),ht.pixelStorei(F.UNPACK_SKIP_PIXELS,Wn),ht.pixelStorei(F.UNPACK_SKIP_ROWS,Ke),ht.pixelStorei(F.UNPACK_SKIP_IMAGES,Hr),dt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Et),ht.unbindTexture()},this.initRenderTarget=function(E){zt.get(E).__webglFramebuffer===void 0&&Ht.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ht.setTextureCube(E,0):E.isData3DTexture?Ht.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ht.setTexture2DArray(E,0):Ht.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){W=0,B=0,j=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var ue=Math.PI*2,ct=Math.PI/180,tt=(n,t,e)=>n<t?t:n>e?e:n,et=(n,t,e)=>n+(t-n)*e,de=(n,t,e)=>(e=tt((e-n)/(t-n),0,1),e*e*(3-2*e)),Zt=n=>(n=(n+Math.PI)%ue,n<0&&(n+=ue),n-Math.PI),Ne=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Fc=(n,t,e,i)=>n+Zt(t-n)*(1-Math.exp(-e*i)),cs=(n,t,e)=>n<t?Math.min(t,n+e):Math.max(t,n-e),Xt=Math.hypot,Ct=n=>Math.sin(n),Lt=n=>-Math.cos(n),Ae=(n,t)=>Math.atan2(n,-t),an=(n,t)=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0]){let i=n[e-1],s=n[e];return et(i[1],s[1],(t-i[0])/(s[0]-i[0]))}return n[n.length-1][1]};function Vo(n){let t=n>>>0||1,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.r=(i,s)=>i+(s-i)*e(),e.i=i=>Math.floor(e()*i),e.pick=i=>i[Math.floor(e()*i.length)],e.n=()=>(e()+e()+e()-1.5)/1.5,e}function Go(n,t,e,i,s,r,a,o){let l=e-n,c=i-t,h=a-s,d=o-r,u=n-s,f=t-r,p=l*l+c*c,x=l*h+c*d,m=h*h+d*d,g=l*u+c*f,_=h*u+d*f,w=p*m-x*x,y,S,M=l*d-c*h;if(Math.abs(M)>1e-9){let U=(h*f-d*u)/M,k=(l*f-c*u)/M;if(U>=0&&U<=1&&k>=0&&k<=1){let W=(n+e)/2,B=(t+i)/2,j=(s+a)/2,X=(r+o)/2,Q=j-W,vt=X-B,bt=Math.hypot(Q,vt)||1;return[0,Q/bt,vt/bt,U,k]}}y=w>1e-9?tt((x*_-m*g)/w,0,1):0,S=m>1e-9?(x*y+_)/m:0,S<0?(S=0,y=tt(-g/p,0,1)):S>1&&(S=1,y=tt((x-g)/p,0,1));let v=n+l*y,b=t+c*y,R=s+h*S,A=r+d*S,P=R-v,D=A-b,I=Math.hypot(P,D);return I<1e-6?[0,1,0,y,S]:[I,P/I,D/I,y,S]}var Ur=n=>{n=Math.max(0,n);let t=Math.floor(n/60),e=Math.floor(n%60);return t+":"+String(e).padStart(2,"0")},Hn=n=>{n=Math.max(0,n);let t=Math.floor(n/60),e=n-t*60;return t+":"+e.toFixed(1).padStart(4,"0").replace(".",",")};var Vn=62,nd={haromszog:{n:"Háromszögpálya",d:"Fel a szélbe, majd két gyors raum szakasz a szárnybóján át.",marks:n=>[[0,n],[-.54*n,.55*n],[-.03*n,Vn]],route:[[0,"P"],[1,"P"],[2,"P"]],fin:n=>[.2*n,.5*n,"fel"]},olimpiai:{n:"Olimpiai háromszög",d:"Egy háromszög, utána egy teljes fel-le kör – a klasszikus olimpiai pálya.",marks:n=>[[0,n],[-.52*n,.54*n],[-.02*n,Vn]],route:[[0,"P"],[1,"P"],[2,"P"],[0,"P"],[2,"P"]],fin:n=>[.22*n,.48*n,"fel"]},felle:{n:"Fel-le pálya terelőbójával és kapuval",d:"Felső bója, terelőbója, majd hátszélben a kapun át – kétszer.",marks:n=>[[0,n],[-46,n-9],[-18,Vn+6],[18,Vn+6]],route:[[0,"P"],[1,"P"],["G",2,3],[0,"P"],[1,"P"]],fin:n=>[.24*n,.17*n,"le"],gate:!0},trapez:{n:"Trapézpálya",d:"Négy sarokbója: cirkálás, raum, hátszél és félszél is van benne.",marks:n=>[[.17*n,n],[-.42*n,.84*n],[-.42*n,Vn+6],[.17*n,Vn+22]],route:[[0,"P"],[1,"P"],[2,"P"],[3,"P"]],fin:n=>[.17*n,.62*n,"fel"]},nyolcas:{n:"Nyolcas pálya",d:"A mezőny középen keresztezi önmagát – nagyon figyelj az elsőbbségre!",marks:n=>[[-.31*n,.96*n],[.31*n,.28*n],[.31*n,.96*n],[-.31*n,.28*n]],route:[[0,"S"],[1,"P"],[2,"P"],[3,"S"]],fin:n=>[0,.72*n,"fel"]},szlalom:{n:"Szlalompálya",d:"Hátszélben cikkcakk a bóják között, minden bójánál halzolás.",marks:n=>[[.14*n,n],[-.25*n,.79*n],[.25*n,.6*n],[-.25*n,.41*n],[.25*n,.23*n]],route:[[0,"P"],[1,"P"],[2,"S"],[3,"P"],[4,"P"]],fin:n=>[.44*n,.56*n,"fel"]},csillag:{n:"Csillagpálya",d:"Öt bója, ötágú csillag alakban: minden szakaszon más irányból kapod a szelet.",marks:n=>{let t=.57*n,e=.43*n;return[90,162,234,306,18].map(i=>[e*Math.cos(i*ct),t+e*Math.sin(i*ct)])},route:[[0,"P"],[2,"P"],[4,"P"],[1,"P"],[3,"P"]],fin:n=>[.09*n,.62*n,"fel"]},korut:{n:"Nagy körút",d:"Hat bója kígyózó vonalban – itt a pontos bójakerülés dönt.",marks:n=>[[.04*n,n],[-.44*n,.82*n],[-.27*n,.56*n],[-.5*n,.27*n],[0,.17*n],[.42*n,.37*n]],route:[[0,"P"],[1,"P"],[2,"S"],[3,"P"],[4,"P"],[5,"P"]],fin:n=>[.24*n,.66*n,"fel"]},pillango:{n:"Pillangópálya",d:"Két szárny: az elsőt balkézről, a másodikat jobbkézről kerüljük.",marks:n=>[[0,n],[-.46*n,.54*n],[0,Vn+8],[.46*n,.54*n]],route:[[0,"P"],[1,"P"],[2,"P"],[0,"S"],[3,"S"],[2,"S"]],fin:n=>[0,.52*n,"fel"]},cikkcakk:{n:"Cikkcakk pálya",d:"Felfelé is bóják között kell haladni, a végén hosszú hátszél és befutó.",marks:n=>[[-.26*n,.42*n],[.27*n,.68*n],[-.12*n,n],[0,Vn]],route:[[0,"S"],[1,"P"],[2,"P"],[3,"P"]],fin:n=>[.2*n,.46*n,"fel"]}},Gi=[{id:"02",n:"Zamárdi",sub:"hajnal",ty:"haromszog",U:250,kn:9,sh:4,g:1,ax:10,tod:[5.3,7.2],sky:"fatyol",tip:"Gyenge, egyenletes szél a Kőhegy alatt – ideális bemelegítés."},{id:"08",n:"Balatonfüred",sub:"délelőtt",ty:"trapez",U:270,kn:11,sh:5,g:1,ax:-14,tod:[9.5,11.5],sky:"gomoly",tip:"A trapéz minden oldalán más vitorlaállás kell."},{id:"01",n:"Tihany",sub:"aranyóra",ty:"olimpiai",U:235,kn:12,sh:6,g:2,ax:0,tod:[17.7,19.4],sky:"fatyol",tip:"A sötétebb vízfoltokban erősebb a szél – érdemes beléjük menni."},{id:"05",n:"Balatonboglár",sub:"este",ty:"nyolcas",U:260,kn:12,sh:6,g:1,ax:18,tod:[19.2,20.7],sky:"este",tip:"A pálya közepén a szembejövők keresztezik az utadat: nézd, ki van jobbcsapáson!"},{id:"03",n:"Badacsony",sub:"délután",ty:"felle",U:250,kn:14,sh:7,g:2,ax:-8,tod:[15,17.6],sky:"gomoly",tip:"A felső bója után a terelőbóját is meg kell kerülni, alul a kapu bármelyik oldala jó."},{id:"04",n:"Siófok",sub:"éjszaka",ty:"haromszog",mir:1,U:270,kn:11,sh:6,g:1,ax:12,tod:[21.6,23],sky:"csillag",tip:"Éjszakai futam a kikötő előtt: a bóják villognak. Itt jobbkézről kerülünk!"},{id:"06",n:"Szigliget",sub:"párás reggel",ty:"korut",U:250,kn:8,sh:11,g:2,ax:6,tod:[6.4,8.4],sky:"para",tip:"Gyenge, forgolódó szél – figyeld a szélműszert!"},{id:"12",n:"Csopak",sub:"nappal",ty:"szlalom",U:290,kn:14,sh:7,g:2,ax:-20,tod:[11,13],sky:"gomoly",tip:"Lefelé minden bójánál halzolni kell: fordulj időben!"},{id:"13",n:"Keszthely",sub:"naplemente",ty:"pillango",U:235,kn:12,sh:7,g:2,ax:15,tod:[18.6,20.3],sky:"este",tip:"Az első kört balkézről, a másodikat jobbkézről kerüljük."},{id:"10",n:"Fonyód",sub:"nappal",ty:"csillag",U:290,kn:14,sh:8,g:2,ax:0,tod:[13,15.2],sky:"fatyol",tip:"Ötágú csillag: a szakaszok keresztezik egymást."},{id:"15",n:"Révfülöp",sub:"alkony",ty:"cikkcakk",U:290,kn:12,sh:8,g:2,ax:-10,tod:[19,20.6],sky:"este",tip:"Az első bójánál jobbra, a másodiknál balra fordulunk."},{id:"09",n:"Szántódi rév",sub:"zápor után",ty:"trapez",mir:1,U:280,kn:16,sh:8,g:3,ax:24,tod:[16.2,18.2],sky:"zapor",tip:"Friss, pöffös szél a zápor után. Tükrözött trapéz: jobbkézről kerülünk."},{id:"16",n:"Balatonföldvár",sub:"éjszaka",ty:"olimpiai",mir:1,U:235,kn:13,sh:8,g:2,ax:-12,tod:[21.8,23.2],sky:"csillag",tip:"Éjszakai olimpiai pálya a völgyhíd fényei alatt."},{id:"07",n:"Tanúhegyek",sub:"viharos fények",ty:"nyolcas",mir:1,U:285,kn:18,sh:10,g:3,ax:8,tod:[14,16.4],sky:"zapor",tip:"Erős, pöffös szél a Szent György-hegy és a Gulács előtt."},{id:"17",n:"Balatonlelle",sub:"este",ty:"felle",mir:1,U:255,kn:13,sh:8,g:2,ax:5,tod:[20.2,21.8],sky:"este",tip:"Esti fel-le pálya a nyári ünnep fényeinél."},{id:"18",n:"Balatongyörök",sub:"alkony",ty:"korut",mir:1,U:270,kn:14,sh:9,g:2,ax:-16,tod:[18.9,20.6],sky:"este",tip:"Kígyózó pálya a Szépkilátó alatt: tervezd előre a következő bóját is!"},{id:"14",n:"Balatonalmádi",sub:"holdfény",ty:"szlalom",mir:1,U:300,kn:15,sh:9,g:3,ax:14,tod:[22,23.5],sky:"csillag",tip:"Holdfényes szlalom az Óvári-kilátó alatt."},{id:"20",n:"Vonyarcvashegy",sub:"naplemente",ty:"csillag",mir:1,U:300,kn:16,sh:10,g:3,ax:-6,tod:[18.3,20.2],sky:"gomoly",tip:"Csillagpálya a Szent Mihály-kápolna alatt, erősödő széllel."},{id:"11",n:"Balatonkenese",sub:"vihar előtt",ty:"cikkcakk",mir:1,U:310,kn:22,sh:12,g:4,ax:10,tod:[16.5,18.4],sky:"vihar",tip:"Viharos szél! A hajó nagyon gyors, de a pöffök erősek."},{id:"19",n:"Balatonvilágos",sub:"döntő – éjszaka",ty:"pillango",mir:1,U:275,kn:17,sh:11,g:3,ax:0,tod:[20.6,22.6],sky:"csillag",tip:"A nagydöntő: két kör, két irány, erős szél a magaspart alatt."}];Gi.forEach((n,t)=>{n.i=t,n.t=nd[n.ty],n.nr=nd[n.ty].route.length});var yx=["1","2","3","4","5","6","7"];function Wo(n,t){let e=n.t,i=n.U,s=n.mir?-1:1,r=n.ax*ct,a=Math.cos(r),o=Math.sin(r),l=(A,P)=>[A*a+P*o,A*o-P*a],c=e.marks(i).map((A,P)=>{let D=l(A[0]*s,A[1]);return{i:P,x:D[0],z:D[1],n:yx[P],k:"kerulo"}}),h=Math.max(66,t*5.7+12),d=l(-h/2,0),u=l(h/2,0),f=e.fin(i),p=19,x=f[2]==="fel"?1:-1,m=l((f[0]-p/i*0)*s-p,f[1]),g=l(f[0]*s+p,f[1]),_={P:n,T:e,U:i,ax:r,marks:c,L:h,W:l,wdir:r,start:{a:{x:d[0],z:d[1]},b:{x:u[0],z:u[1]},dx:Math.sin(r),dz:-Math.cos(r)},finish:{a:{x:m[0],z:m[1]},b:{x:g[0],z:g[1]},dx:Math.sin(r)*x,dz:-Math.cos(r)*x,up:x>0}},w=e.route.map(A=>A[0]==="G"?{gate:[c[A[1]],c[A[2]]],x:(c[A[1]].x+c[A[2]].x)/2,z:(c[A[1]].z+c[A[2]].z)/2}:{m:c[A[0]],x:c[A[0]].x,z:c[A[0]].z,s:(A[1]==="P"?1:-1)*s}),y={x:(_.finish.a.x+_.finish.b.x)/2,z:(_.finish.a.z+_.finish.b.z)/2};w.push({fin:!0,x:y.x,z:y.z});let S={x:0,z:0};w.forEach((A,P)=>{let D=w[P+1];A.i=P,A.px=S.x,A.pz=S.z;let I=A.x-S.x,U=A.z-S.z,k=Math.hypot(I,U);if(I/=k,U/=k,A.len=k,A.d1=[I,U],D){let W=D.x-A.x,B=D.z-A.z,j=Math.hypot(W,B);W/=j,B/=j,A.d2=[W,B],A.turn=Zt(Ae(W,B)-Ae(I,U))}A.m&&(A.n1=[-U*A.s,I*A.s],A.n2=[-A.d2[1]*A.s,A.d2[0]*A.s],A.turnOk=A.s>0?-A.turn:A.turn,A.turnOk<-15*ct&&(A.turnOk+=2*Math.PI),A.pass=A.turnOk<12*ct),A.h=Ae(I,U),A.twa=Math.abs(Zt(r-A.h)),S=A}),_.route=w,_.rounds=e.route.length;let M=1e9,v=-1e9,b=1e9,R=-1e9;for(let A of[...c,_.start.a,_.start.b,_.finish.a,_.finish.b])M=Math.min(M,A.x),v=Math.max(v,A.x),b=Math.min(b,A.z),R=Math.max(R,A.z);return _.box=[M-40,b-40,v+40,R+60],_.cx=(M+v)/2,_.cz=(b+R)/2,_.rad=Math.hypot(v-M,R-b)/2+60,_.lenTot=w.reduce((A,P)=>A+P.len,0),_}var qo=class{constructor(t){this.o=t;let e=this.r=Vo(t.seed||7);this.t=e.r(0,60),this.kn=t.kn,this.d0=t.dir,this.sh=t.sh,this.T1=e.r(62,96),this.T2=e.r(24,39),this.p1=e.r(0,ue),this.p2=e.r(0,ue),this.T3=e.r(41,58),this.p3=e.r(0,ue),this.dir=t.dir,this.spd=t.kn,this.cells=[];let i=Math.round(et(7,15,tt(t.gust/4,0,1)));this.amp=et(.2,.46,tt(t.gust/4,0,1));for(let s=0;s<i;s++){let r={};this.spawn(r,s),r.age=e.r(0,r.life*.8);let a=this.spd*.514*.9*r.age*.8;r.x-=Ct(this.d0)*a*0,this.cells.push(r)}this.step(0)}spawn(t,e){let i=this.r,[s,r,a,o]=this.o.box,l=50;t.x=i.r(s-l,a+l),t.z=i.r(r-l,o+l),t.lull=e!=null?e%3===2:i()<.34,t.s=t.lull?-this.amp*i.r(.55,.95):this.amp*i.r(.6,1.15),t.ra=i.r(30,62)*(t.lull?1.15:1),t.rb=t.ra*i.r(1.15,1.9),t.life=i.r(34,74),t.age=0,t.k=0,t.fan=i.r(5,11)*ct,t.v=i.r(.72,.95),t.sd=i.r(0,100)}step(t){this.t+=t;let e=this.t;this.dir=this.d0+this.sh*(.72*Math.sin(e*ue/this.T1+this.p1)+.34*Math.sin(e*ue/this.T2+this.p2)),this.spd=this.kn*(1+.07*Math.sin(e*ue/this.T3+this.p3)+.035*Math.sin(e*ue/17+this.p1));let i=-Ct(this.dir)*this.spd*.514*1.05,s=-Lt(this.dir)*this.spd*.514*1.05;for(let r of this.cells)r.age+=t,r.x+=i*r.v*t,r.z+=s*r.v*t,r.k=tt(r.age/7,0,1)*tt((r.life-r.age)/9,0,1),r.age>=r.life&&this.spawn(r),r.fxd=Ct(this.dir),r.fzd=Lt(this.dir);if(t&&this.shadows)for(let r of this.shadows)r.k=1}at(t,e,i){i=i||{};let s=0,r=0;for(let a of this.cells){if(a.k<.01)continue;let o=t-a.x,l=e-a.z,c=o*a.fxd+l*a.fzd,h=-o*a.fzd+l*a.fxd,d=h*h/(a.ra*a.ra)+c*c/(a.rb*a.rb);if(d>6)continue;let u=Math.exp(-d*1.15)*a.k;s+=a.s*u,a.s>0&&(r+=a.fan*tt(-h/a.ra,-1.2,1.2)*u)}return i.g=tt(s/.5,-1,1),i.s=Math.max(2.5,this.spd*(1+s)),i.d=this.dir+r,i}};function sd(n,t,e){let i=1,s=Ct(e.dir),r=Lt(e.dir);for(let a of t){if(a===n||a.fin&&a.gone)continue;let o=n.x-a.x,l=n.z-a.z,c=-(o*s+l*r);if(c<2||c>44)continue;let h=Math.abs(-o*r+l*s),d=2.6+c*.16;h>d*1.8||(i=Math.min(i,1-.34*Math.exp(-(h*h)/(d*d)*1.4)*Math.pow(tt(1-c/46,0,1),.6)))}return i}var $s=[.45,.95,1.5,2.15,2.9,3.8,4.8,6,7.4],bn=$s.length,Xs=[0,-6,6,-12,12,-20,20,-30,30,-42,42,-57,57,-76,76].map(n=>n*ct),Ii={x:new Float64Array(bn),z:new Float64Array(bn),h:new Float64Array(bn)};function rd(n,t,e){let i=t.ai,s=n.t;if(t.fin){Mx(n,t,e);return}if(n.lv==="v"&&t.pen>0&&s>0){if(!t.spin&&s>(i.penAt||0)){let a=1e9;for(let c of n.boats){if(c===t||c.gone)continue;let h=n.cpa(t,c);a=Math.min(a,Xt(c.x-t.x,c.z-t.z)*.8,h.t<7?h.d+4+h.t*.4:99)}let o=1e9;for(let c of n.obst)o=Math.min(o,Xt(c.x-t.x,c.z-t.z));let l=s-i.penAt;a>15-l*.3&&o>17-l*.3&&(t.spin=t.twa>0?-1:1,Math.abs(t.twa)>95*ct&&(t.spin*=-1),t.acc=0,n.say("penStart",{b:t}))}if(t.spin){t.rudT=t.spin,t.easeT=.42,t.spT=0,i.cmd=t.h;return}}i.next-=e,(i.next<=0||i.cmd==null)&&(i.dt=.15,i.next=.13+n.r()*.04,Ex(n,t));let r=Zt(i.cmd-t.h);t.rudT=tt(r*2.7-t.w*.85,-1,1),t.easeT=i.ease||0,!t.started||t.ocs?t.spT=0:n.spinSet(t,null)}function Mx(n,t,e){let i=t.ai,s=n.C;if(!i.park){let o=(t.x-s.cx)*Math.cos(s.ax)+(t.z-s.cz)*Math.sin(s.ax)>=0?1:-1,l=t.fin,c=s.W(o*(s.U*.62+46+l%3*15),s.U*(.25+.085*l));i.park=c}Xt(i.park[0]-t.x,i.park[1]-t.z)<16&&(t.gone=!0);let a=Ae(i.park[0]-t.x,i.park[1]-t.z);if(Math.abs(Zt(a-t.twd))<Kt&&(a=t.twd+(Zt(a-t.twd)>=0?Kt:-Kt)),t.gone&&(a=t.twd-62*ct),i.next-=e,i.next<=0){i.next=.2,ad(n,t);let o=Bc(n,t,a,0);i.cmd=o}t.rudT=tt(Zt(i.cmd-t.h)*2.4-t.w*.8,-1,1),t.easeT=t.gone?.97:.3,t.spT=0}function ad(n,t){let e=t._near||(t._near=[]);e.length=0;let i=n.t,s=t.ai;for(let r of n.boats){if(r===t||r.gone)continue;let a=r.x-t.x,o=r.z-t.z,l=Xt(a,o);if(l>62)continue;let c=(Ct(t.h)*t.v-Ct(r.h)*r.v)*a+(Lt(t.h)*t.v-Lt(r.h)*r.v)*o;if(l>20&&c<0||s.blind&&s.blind.o===r&&s.blind.t>i&&l>7)continue;let h=r._p;if(!h||h.t!==i){h=r._p=r._p||{x:new Float64Array(bn),z:new Float64Array(bn),h:new Float64Array(bn)},h.t=i;let u=r.me&&!r.auto?r.h+tt(r.w,-.8,.8)*.9:r.spin?r.h+r.spin*1.6:r.ai.cmd==null?r.h:r.ai.cmd;od(r,u,Math.max(0,r.v),h)}let d=n.role(t,r);e.push({o:r,d:l,give:d[0]===t||!!r.spin||r.ocs,r:r.spin?21:d[1],q:h})}return e}function od(n,t,e,i){let s=Zt(t-n.h),r=n.x,a=n.z,o=0;for(let l=0;l<bn;l++){let c=$s[l],h=(c+o)/2,d=n.h+tt(s,-.6*h,.6*h);r+=Ct(d)*e*(c-o),a+=Lt(d)*e*(c-o),i.x[l]=r,i.z[l]=a,i.h[l]=n.h+tt(s,-.6*c,.6*c),o=c}}var Xo=2.05,bx=1.62;function Sx(n,t,e,i,s,r){let a=Ct(e)*Xo,o=Lt(e)*Xo,l=Ct(r)*Xo,c=Lt(r)*Xo,h=i-n,d=s-t,u=Xt(h+l-a,d+c-o);return u=Math.min(u,Xt(h+l+a,d+c+o),Xt(h-l-a,d-c-o),Xt(h-l+a,d-c+o)),u-bx*2}var Oc=null;function Fr(n,t,e,i,s){let r=t.tws,a=Math.abs(Zt(t.twd-e)),o=Math.max(1.2,et(Math.max(0,t.v),Hc(r,a,t.sp>.5)*t.spd,.5))*(1-.6*i);od(t,e,o,Ii);let l=0,c=0;Oc=null;for(let h of t._near){let d=h.give||s,u=d?7.4:3.5,f=h.o.spin?5.5:d?h.r===11||h.r===18?1.9:3:1.35,p=0;for(let x=0;x<bn&&$s[x]<=u;x++){let m=Sx(Ii.x[x],Ii.z[x],Ii.h[x],h.q.x[x],h.q.z[x],h.q.h[x]);if(m<f){let g=(f-m)/f;p+=g*g*(1.2-$s[x]/9)*26}}h.o.gone&&(p*=1.2),p>c&&(c=p,Oc=h),l+=p}for(let h of n.obst){if(Xt(h.x-t.x,h.z-t.z)>40)continue;let u=h.k==="kerulo"?2.95:2.4;for(let f=0;f<7;f++){let p=Ii.x[f],x=Ii.z[f],m=Math.min(Xt(h.x-p,h.z-x),Xt(h.x-p-Ct(Ii.h[f])*3,h.z-x-Lt(Ii.h[f])*3),Xt(h.x-p+Ct(Ii.h[f])*2.6,h.z-x+Lt(Ii.h[f])*2.6));m<u&&(l+=(u-m)/u*30*(1.1-$s[f]/7))}}{let h=n.rc;if(Xt(h.x-t.x,h.z-t.z)<55)for(let u=0;u<bn;u++)for(let f=-1;f<=1;f++){let p=Xt(h.x+Ct(h.h)*4.6*f-Ii.x[u],h.z+Lt(h.h)*4.6*f-Ii.z[u]);p<6.2&&(l+=(6.2-p)*9*(1.1-$s[u]/9))}}return l}function Bc(n,t,e,i){let s=t.ai,r=n.t,a=Zt(e-t.twd),o=1e9,l=e,c=0,h=0;s.es=0;let d=Fr(n,t,e,i),u=Oc;if(h=d,d<.02)return s.off=0,s.evade=null,s.evT=0,e;for(let f=0;f<Xs.length;f++){let p=e+Xs[f],x=Math.abs(Zt(p-t.twd)),m=f?Fr(n,t,p,i):d;x<37*ct&&(m+=14+(37*ct-x)*40);let g=Math.abs(Xs[f])/ct;m+=g*.075+g*g*.0011,s.off&&Math.sign(Xs[f])===Math.sign(s.off)&&(m-=.5),Math.abs(Xs[f]-s.off)<.02&&(m-=.35),m<o&&(o=m,l=p,c=Xs[f])}if(o>2.4)for(let f of[0,-18*ct,18*ct,-44*ct,44*ct]){let p=e+f;if(Math.abs(Zt(p-t.twd))<37*ct)continue;let x=Fr(n,t,p,.85)+3+Math.abs(f)*2;x<o&&(o=x,l=p,c=f,s.es=.85)}if(Math.abs(a)<62*ct&&r-t.tackT>5&&r-t.gybeT>4&&!t.tacking){let f=t.twd+(t.side>0?Kt:-Kt),p=Fr(n,t,f,i,!0)*1.6+4.6;p<o&&(o=p,l=f,c=0,s.tackH=t.side,s.hold=r+4.5)}return s.off=c,u&&!u.give&&(Math.abs(c)>11*ct||s.es)&&!u.o.fin?(s.evade!==u.o&&(s.evade=u.o,s.evT=0),s.evT+=s.dt):(s.evade=null,s.evT=0),u&&u.give&&(s.blT||0)<r&&(s.blT=r+9,n.r()<(1-t.sk)*.3&&(s.blind={o:u.o,t:r+3.2})),l}function wx(n,t,e){let i=t*Math.sin(n),s=t*Math.cos(n);return[(s/Math.cos(e)-i/Math.sin(e))/2,(s/Math.cos(e)+i/Math.sin(e))/2]}var Ys={},Zs={};function kc(n,t,e,i,s){let r=t.ai,a=n.t,o=Zt(e-t.twd),[l,c]=wx(o,i,Kt),h=t.side>0?l:c,d=t.side>0?c:l,u=t.twd-Kt,f=t.twd+Kt,p=t.side;if(r.hold>a)return p>0?u:f;let x=a-t.tackT,m=!1,g=1.5+r.err;if(h<g&&d>7)m=x>2.2;else if(x>8&&d>Math.max(18,.16*i)&&h>0){let _=Zt(t.twd-n.C.ax)/ct*t.side,w=-1.75;w+=-_*.23,n.W.at(t.x+Ct(u)*48,t.z+Lt(u)*48,Ys),n.W.at(t.x+Ct(f)*48,t.z+Lt(f)*48,Zs),w+=(t.side>0?Zs.s-Ys.s:Ys.s-Zs.s)/n.W.spd*3.2,t.dirty<.87&&(w+=1.5),x<15&&(w-=(15-x)*.16),h<.2*(h+d)&&(w+=.7);let y=((t.x-n.C.cx)*Math.cos(n.C.ax)+(t.z-n.C.cz)*Math.sin(n.C.ax))/n.C.U,S=r.pref*.34*tt(i/170,0,1);w+=(t.side>0?S-y:y-S)*2.1,w+=(n.r()-.5)*.8*(1.4-t.sk),m=w>0}if(m&&Math.abs(t.twa)<75*ct){let _=p>0?f:u;Fr(n,t,_,0,!0)<.5||h<-18?(p=-p,r.hold=a+3.6,r.err=n.r.r(-.5,1.5)+(1-t.sk)*n.r.r(-3,7)):r.wait=a}return p>0?u:f}function Tx(n,t,e,i){let s=t.ai,r=n.t,a=t.twd+Math.PI,o=Zt(e-a),l=Math.PI-js;if(i<34)return e;let c=i*Math.sin(o),h=i*Math.cos(o),d=(h/Math.cos(l)-c/Math.sin(l))/2,u=(h/Math.cos(l)+c/Math.sin(l))/2,f=a-l,p=a+l,x=s.run||(Math.abs(Zt(t.h-f))<Math.abs(Zt(t.h-p))?-1:1),m=x<0?d:u,g=x<0?u:d,_=r-(s.runT||-99);return m<1&&g>5&&_>2?(x=-x,s.runT=r):_>13&&g>30&&m>12&&(n.W.at(t.x+Ct(f)*45,t.z+Lt(f)*45,Ys),n.W.at(t.x+Ct(p)*45,t.z+Lt(p)*45,Zs),(x<0?Zs.s-Ys.s:Ys.s-Zs.s)/n.W.spd*3+(t.dirty<.88?1.4:0)-1.5+(n.r()-.5)*.8>0&&(x=-x,s.runT=r)),s.run=x,x<0?f:p}function Ex(n,t){let e=t.ai,i=n.C,s=n.t;ad(n,t);let r,a=0;if(!t.started){let f=-n.lineV(t,4),p=f/Math.cos(Kt),x=Hc(t.tws,Kt,!1)*t.spd,m=(Math.max(0,p)+(x-Math.max(0,t.v))*2.2)/x,g=t.x*Math.cos(i.ax)+t.z*Math.sin(i.ax);if(s<0){let _=-s+e.late*.55-m;r=t.twd-Kt;let w=g-Math.tan(Kt)*Math.max(0,f),y=e.slot-w;r+=tt(y*.014,-.42,.07),_>.25&&(a=tt(_/2.4,0,1)),f<1.2&&(r=t.twd-80*ct,a=1),f<8&&s<-2.5&&(a=1),t.v<.9&&a>.6&&(a=.62)}else if(t.ocs){let _=i.start,w=Ae(-_.dx,-_.dz);r=w-.35*t.side,a=0,f>-6&&(r=w)}else{let _=i.L*i.L,w=i.start,y=tt(((t.x-w.a.x)*(w.b.x-w.a.x)+(t.z-w.a.z)*(w.b.z-w.a.z))/_,.1,.9),S=et(w.a.x,w.b.x,y)+w.dx*6,M=et(w.a.z,w.b.z,y)+w.dz*6,v=Ae(S-t.x,M-t.z);r=Math.abs(Zt(v-t.twd))<Kt?kc(n,t,v,Xt(S-t.x,M-t.z),null):v}e.cmd=Bc(n,t,r,a),e.ease=Math.max(a,e.es);return}let o=i.route[t.leg];if(!o){e.cmd=t.h;return}o.gate&&e.gate==null&&(e.gate=n.r()<.5?.3:.7),o.gate||(e.gate=null);let l=e.rr;if(o.m){let f=Xt(o.x-t.x,o.z-t.z);if(f<46){let p=0;for(let x of t._near)x.o.leg===t.leg&&x.give&&Xt(o.x-x.o.x,o.z-x.o.z)<f+1.5&&p++;e.rrx=et(e.rrx||0,Math.min(3,p)*3.1,.12)}else e.rrx=0;l+=e.rrx}let c=Vc(n,t,o,l),h=c.h!=null?c.h:Ae(c.x-t.x,c.z-t.z),d=Math.max(3,Xt(c.x-t.x,c.z-t.z)),u=Math.abs(Zt(h-t.twd));if(c.arc)if(u<Kt)if(t.st===1){let f=Zt(h-t.twd)<0?1:-1;r=Math.abs(t.twa)<90*ct||s-t.tackT<4?t.twd-t.side*Kt:t.twd-f*Kt,(t.x-o.x)*o.d2[0]+(t.z-o.z)*o.d2[1]<0&&Xt(t.x-o.x,t.z-o.z)>l*1.9&&s-t.tackT>3&&(r=t.twd+t.side*Kt)}else r=kc(n,t,Ae(o.x+o.n1[0]*l-t.x+o.d1[0]*3,o.z+o.n1[1]*l-t.z+o.d1[1]*3),Math.max(4,Xt(o.x+o.n1[0]*l-t.x,o.z+o.n1[1]*l-t.z)),o);else r=h;else u<Kt?r=kc(n,t,h,d,o):u>js?r=Tx(n,t,h,d):(r=h+(u<100*ct?2.6*ct*-t.side*-1:0),e.run=0);e.cmd=Bc(n,t,r,0),e.ease=e.es}var cd=[[0,-.12],[20,0],[28,.16],[34,.42],[39,.68],[43,.81],[48,.87],[58,.93],[75,.98],[92,1],[112,1],[130,.93],[150,.8],[166,.71],[180,.66]],hd=[[70,.5],[84,.8],[95,1],[106,1.09],[120,1.16],[136,1.15],[150,1.07],[165,.97],[180,.87]],Kt=44*ct,js=157*ct,ud=n=>7*Math.pow(tt(n,3,30)/12,.52),Zo=1.03,$o=8.1,Ks=1.18,Gc=24,Hc=(n,t,e)=>ud(n)*Math.max(an(cd,t/ct),e?an(hd,t/ct):0),Wc=class{constructor(t,e){Object.assign(this,{i:t,n:"",me:!1,sk:1,spd:1,x:0,z:0,h:0,v:0,w:0,rud:0,rudT:0,ease:0,easeT:0,heel:0,bx:0,bz:0,tws:10,twd:0,twa:1,awa:1,aws:10,g:0,side:1,boom:.2,sp:0,spT:0,spH:0,leg:0,st:0,started:!1,ocs:!1,fin:0,pl:0,pen:0,pens:[],acc:0,accT:0,spin:0,tacking:0,tackT:-99,gybeT:-99,hist:[],hitT:-99,dirty:1,dist:0,vis:{}},e||{}),this.ai={des:0,off:0,next:0,side:0,lane:0,err:0,mode:""}}},Yo=class{constructor(t){this.o=t,this.P=t.place,this.lv=t.level||"sz";let e=t.boats.length;this.C=Wo(t.place,e),this.r=Vo((t.seed||1)*7919+t.place.i*131);let i=this.C,s=t.place;this.W=new qo({kn:s.kn,dir:i.ax,sh:s.sh*ct,gust:s.g,box:i.box,seed:(t.seed||1)*31+s.i}),this.t=-(t.prep||30),this.prep=t.prep||30,this.ev=[],this.nf=0,this.zone=new Map,this.cool=new Map,this.over=!1,this.first=0,this.log=[],this.marks=i.marks.map(h=>({...h,ox:h.x,oz:h.z,vx:0,vz:0,hit:0})),this.sm=[{...i.start.a,ox:i.start.a.x,oz:i.start.a.z,vx:0,vz:0,hit:0,k:"rajt"},{...i.finish.a,ox:i.finish.a.x,oz:i.finish.a.z,vx:0,vz:0,hit:0,k:"cel"},{...i.finish.b,ox:i.finish.b.x,oz:i.finish.b.z,vx:0,vz:0,hit:0,k:"cel"}],i.route.forEach(h=>{h.m&&(h.mk=this.marks[h.m.i]),h.gate&&(h.gk=h.gate.map(d=>this.marks[d.i]))});let r=Math.cos(i.ax),a=Math.sin(i.ax);this.rc={x:i.start.b.x+r*3.6,z:i.start.b.z+a*3.6,h:i.ax,L:5.6,r:2.2},this.obst=[...this.marks,...this.sm];let o=[];for(let h=0;h<e;h++)o.push(-i.L/2+9+(i.L-18)*(h+.5)/e);let l=t.boats.findIndex(h=>h.me),c=[...Array(e).keys()].filter(h=>h!==l);for(let h=c.length-1;h>0;h--){let d=this.r.i(h+1);[c[h],c[d]]=[c[d],c[h]]}l>=0&&c.splice(Math.round(e*.58),0,l),this.boats=t.boats.map((h,d)=>new Wc(d,h)),c.forEach((h,d)=>{let u=this.boats[h],f=u.ai,p=i.ax-Kt,x=(d%2?78:96)+this.r.r(-4,4),m=o[d]+Math.sin(Kt)*x,g=-Math.cos(Kt)*x,_=i.W(m,g);f.slot=o[d],f.late=this.r.r(.15,.5)+(1-u.sk)*this.r.r(.4,2.2),u.x=_[0],u.z=_[1],u.h=p,u.v=2.6,u.twa=Kt,u.side=1,f.des=p,f.pref=this.r.pick([-1,-.4,.2,.7,1])*this.r.r(.4,1),f.rr=5.5+this.r.r(0,1.5),f.next=this.r.r(0,.15),f.seed=this.r.r(0,100),f.bold=this.r()}),this.me=l>=0?this.boats[l]:null,this._w={};for(let h of this.boats)this.wind(h,0)}say(t,e){let i=Object.assign({k:t,t:this.t},e);return this.ev.push(i),i}wind(t,e){let i=this.W.at(t.x,t.z,this._w),s=sd(t,this.boats,this.W);t.dirty=e?Ne(t.dirty,s,2.2,e):s,t.g=i.g,t.tws=i.s*t.dirty,t.twd=i.d}step(t,e){if(this.over)return;let i=this.C;this.t+=t,this.W.step(t);let s=this.t;if(s>=0&&s-t<0){this.say("start");for(let r of this.boats)this.lineV(r,4)>0&&(r.ocs=!0,this.lv==="v"?this.say("ocs",{b:r}):(r.ocs=!1,r.slow=s+3.5,r.me&&this.say("early",{b:r})))}for(let r of this.boats)this.wind(r,t),!r.me||r.auto?rd(this,r,t):(r.rudT=tt(e&&e.rud||0,-1,1),r.easeT=e&&e.ease||0,this.spinSet(r,e?e.spin:null)),this.move(r,t);this.contacts(t),s>-2&&this.rules(t);for(let r of this.boats)this.progress(r,t);for(let r of this.obst)r.vx+=((r.ox-r.x)*1.1-r.vx*1.4)*t,r.vz+=((r.oz-r.z)*1.1-r.vz*1.4)*t,r.x+=r.vx*t,r.z+=r.vz*t,r.hit=Math.max(0,r.hit-t);this.places()}spinSet(t,e){if(t.fin&&t.finT+5<this.t){t.spT=0;return}let i=Math.abs(t.twa)/ct;if(e===!0){t.spT=i>62?1:0;return}if(e===!1){t.spT=0;return}let s=Ax(this,t),r=t.spT;t.started?i>104&&t.spin===0?(t.spOn=(t.spOn||0)+1,t.spOn>26&&(r=1)):t.spOn=0:r=0,i<88&&(r=0),s&&s.twaN<78*ct&&Xt(s.x-t.x,s.z-t.z)<30&&(r=0),t.pen&&t.spin&&(r=0),t.spT=r}move(t,e){let i=this.t;t.rud=cs(t.rud,t.rudT,e*4.6),t.ease=cs(t.ease,t.easeT,e*2.4);let s=t.twa;t.twa=Zt(t.twd-t.h);let r=Math.abs(t.twa)/ct,a=t.twa>=0?1:-1;a!==t.side&&(r<100?(t.side=a,t.tacking=1,t.tackT=i):r<173&&(t.side=a,t.gybeT=i)),t.tacking&&r>38&&(t.tacking=0),t.sp=cs(t.sp,t.spT,e/(t.spT>t.sp?2.8:2.4));let o=de(.62,1,t.sp)*de(74,92,r),l=an(cd,r);o>0&&(l=et(l,Math.max(l*.9,an(hd,r)),o)),t.sp>.5&&r<80&&(l*=.72);let c=ud(t.tws)*l*t.spd*(1-.84*t.ease)*(1-.3*Math.abs(t.w)/.85);t.slow>i&&(c*=.3),t.fin&&(c*=.5),t.out&&(c*=.8),t.me&&this.lv==="sz"&&r<34&&(c=Math.max(c,.6)),t.v+=(c-t.v)*(c>t.v?.36:r<34?.3:.55)*e,t.v<-.7&&(t.v=-.7);let h=.84*tt(.34+Math.abs(t.v)/5.2,.34,1)*(t.spin?1.12:1),d=t.rud*h;r<30&&t.v<1.5&&Math.abs(t.rud)<.15&&!t.spin&&(d=-(t.twa>=0?1:-1)*.22),t.w+=(d-t.w)*Math.min(1,e*5.5),t.h=Zt(t.h+t.w*e);let u=(r>25&&r<100?3.4*ct*(1-r/110):0)*-t.side,f=t.h+u*1;t.x+=Ct(f)*t.v*e+t.bx*e,t.z+=Lt(f)*t.v*e+t.bz*e,t.bx*=Math.exp(-1.9*e),t.bz*=Math.exp(-1.9*e),t.dist+=Math.abs(t.v)*e;let p=Ct(t.twa)*t.tws,x=Math.cos(t.twa)*t.tws+t.v*Zo;t.aws=Xt(p,x),t.awa=Math.atan2(p,x);let m=Math.abs(t.awa)/ct,g=t.side*-1*(1-.8*t.ease)*tt((t.aws-3)/17,0,1.25)*(r<100?de(16,42,r)*(1-.55*de(60,105,r))*27:5)*ct*(1-Math.min(1,Math.abs(t.w)*.25));t.heel=Ne(t.heel,g,2.6,e);let _=tt((m-21)*.93,5,80)*ct*(1-t.ease*0)+t.ease*22*ct;t.boom=Ne(t.boom,t.side*_,i-t.gybeT<1.6?6.5:3.6,e),Math.abs(t.w)>.14?(t.acc*t.w<0&&Math.abs(t.acc)>.5&&(t.acc=0),t.acc+=t.w*e,t.accT=i):i-t.accT>1.3&&(t.acc=0),t.pen>0&&Math.abs(t.acc)>ue*.985&&(t.pen--,t.acc=0,t.spin=0,t.penEnd=i,this.say("penDone",{b:t,left:t.pen})),(t._hT||0)<i&&(t._hT=i+.2,t.hist.push([i,t.h,t.x,t.z]),t.hist.length>12&&t.hist.shift())}hOld(t,e){let i=t.hist;for(let s=i.length-1;s>=0;s--)if(this.t-i[s][0]>=e)return i[s][1];return i.length?i[0][1]:t.h}lineV(t,e){let i=this.C.start;return(t.x+Ct(t.h)*e-(i.a.x+i.b.x)/2)*i.dx+(t.z+Lt(t.h)*e-(i.a.z+i.b.z)/2)*i.dz}crossSeg(t,e,i,s,r){let a=(x,m)=>(x-r.a.x)*r.dx+(m-r.a.z)*r.dz,o=a(t,e),l=a(i,s);if(o*l>0||o===l)return 0;let c=o/(o-l),h=et(t,i,c),d=et(e,s,c),u=r.b.x-r.a.x,f=r.b.z-r.a.z,p=((h-r.a.x)*u+(d-r.a.z)*f)/(u*u+f*f);return p<0||p>1?0:l>o?1:-1}progress(t,e){let i=this.t,s=this.C,r=3.9,a=t.x+Ct(t.h)*r,o=t.z+Lt(t.h)*r,l=t.px==null?a:t.px,c=t.px==null?o:t.pz;if(t.px=a,t.pz=o,t.fin||i<0)return;if(t.ocs&&this.lineV(t,4)<-.2&&(t.ocs=!1,this.lv==="v"&&this.say("ocsOk",{b:t})),!t.started){(!t.ocs&&this.crossSeg(l,c,a,o,s.start)>0||this.lv==="sz"&&!t.ocs&&i<1&&this.lineV(t,4)>0)&&(t.started=!0,t.startT=i,t.leg=0,t.st=0,this.say("cross",{b:t}));return}let h=s.route[t.leg];if(h)if(h.m){let d=h.m,u=(p,x,m)=>(p-d.x)*m[0]+(x-d.z)*m[1],f=(p,x)=>{let m=u(l,c,p),g=u(a,o,p);if(m*g>0||m===g)return 0;let _=m/(m-g),w=et(l,a,_),y=et(c,o,_);return u(w,y,x)<0?0:g>m?1:-1};t.st===0?f(h.d1,h.n1)>0&&(t.st=1):f(h.d1,h.n1)<0&&(t.st=0),t.st===1&&(h.pass||f(h.d2,h.n2)>0)&&this.nextLeg(t)}else if(h.gate){let d={a:h.gate[0],b:h.gate[1],dx:h.d1[0],dz:h.d1[1]};this.crossSeg(l,c,a,o,d)>0&&this.nextLeg(t)}else h.fin&&this.crossSeg(l,c,a,o,s.finish)>0&&(t.pen>0&&this.lv==="v"?(t.fpT||-9)<i-4&&(t.fpT=i,this.say("finPen",{b:t})):(t.fin=++this.nf,t.finT=i,t.pl=t.fin,this.first||(this.first=i),this.say("finish",{b:t,pl:t.fin}),this.nf===this.boats.length&&(this.over=!0,this.say("over"))))}nextLeg(t){t.leg++,t.st=0,t.legT=this.t,this.say("round",{b:t,leg:t.leg})}remain(t){let e=this.C;if(t.fin)return-1e5+t.fin;let i=e.route[t.leg],s;t.started?(s=Xt(i.x-t.x,i.z-t.z),i.m&&t.st===1&&(s=Math.min(s,6)*.5)):s=e.route[0].len+Math.max(0,-this.lineV(t,0))+5;for(let r=t.leg+1;r<e.route.length;r++)s+=e.route[r].len;return s+(t.ocs?120:0)}places(){let t=this.boats.slice();for(let e of t)e.rem=this.remain(e);t.sort((e,i)=>e.rem-i.rem),t.forEach((e,i)=>{e.fin||(e.pl=i+1)}),this.ord=t}contacts(t){let e=this.boats,i=this.t,s=$o/2-Ks;for(let r=0;r<e.length;r++){let a=e[r],o=Ct(a.h)*s,l=Lt(a.h)*s;if(!a.gone){for(let c=r+1;c<e.length;c++){let h=e[c];if(h.gone)continue;let d=h.x-a.x,u=h.z-a.z;if(d*d+u*u>90)continue;let f=Ct(h.h)*s,p=Lt(h.h)*s,x=Go(a.x-o,a.z-l,a.x+o,a.z+l,h.x-f,h.z-p,h.x+f,h.z+p),m=x[0]-Ks*2;if(m>0)continue;let g=x[1],_=x[2],w=-m,y=(a.me,.5);a.x-=g*w*y,a.z-=_*w*y,h.x+=g*w*(1-y),h.z+=_*w*(1-y);let S=[Ct(a.h)*a.v+a.bx,Lt(a.h)*a.v+a.bz],M=[Ct(h.h)*h.v+h.bx,Lt(h.h)*h.v+h.bz],v=(S[0]-M[0])*g+(S[1]-M[1])*_;if(v>0){let R=v*.62;a.bx-=g*R,a.bz-=_*R,h.bx+=g*R,h.bz+=_*R;let A=Math.abs(g*Ct(a.h)+_*Lt(a.h)),P=Math.abs(g*Ct(h.h)+_*Lt(h.h));a.v*=1-tt(v*.05,0,.3)*(.35+A),h.v*=1-tt(v*.05,0,.3)*(.35+P);let D=(x[3]-.5)*2,I=(x[4]-.5)*2,U=tt(v*.05,0,.3);a.w+=U*D*Math.sign(g*Math.cos(a.h)+_*Math.sin(a.h)||1)*-1,h.w+=U*I*Math.sign(g*Math.cos(h.h)+_*Math.sin(h.h)||1)}let b=r*64+c;(this.cool.get(b)||-9)<i-2.2&&(this.cool.set(b,i),this.say("bump",{a,b:h,f:Math.max(0,v),x:(a.x+h.x)/2,z:(a.z+h.z)/2}),this.touch(a,h))}for(let c of this.obst){let h=c.x-a.x,d=c.z-a.z;if(h*h+d*d>40)continue;let u=c.k==="kerulo"?.95:.55,f=tt((h*Ct(a.h)+d*Lt(a.h))/s,-1,1),p=a.x+o*f,x=a.z+l*f,m=c.x-p,g=c.z-x,_=Xt(m,g)||.01,w=_-Ks-u;if(w>0)continue;m/=_,g/=_,c.x+=m*-w,c.z+=g*-w;let y=Ct(a.h)*a.v*m+Lt(a.h)*a.v*g;y>0&&(c.vx+=m*y*.7,c.vz+=g*y*.7,a.v*=1-tt(y*.035,0,.16)),c.hit<=0&&(this.say("markHit",{b:a,m:c}),this.lv==="v"&&i>0&&!a.fin&&(a.mkT||-9)<i-5&&(a.mkT=i,this.foul(a,null,31,"jel"))),c.hit=2.4}{let c=this.rc,h=Ct(c.h)*c.L,d=Lt(c.h)*c.L,u=c.x-a.x,f=c.z-a.z;if(u*u+f*f<200){let p=Go(a.x-o,a.z-l,a.x+o,a.z+l,c.x-h,c.z-d,c.x+h,c.z+d),x=p[0]-Ks-c.r;if(x<0){a.x+=p[1]*x,a.z+=p[2]*x;let m=Ct(a.h)*a.v*p[1]+Lt(a.h)*a.v*p[2];m>0&&(a.bx-=p[1]*m*.8,a.bz-=p[2]*m*.8,a.v*=1-tt(m*.05,0,.3)),(a.rcT||-9)<i-4&&(a.rcT=i,this.say("rcHit",{b:a,f:m}),this.lv==="v"&&i>0&&!a.fin&&this.foul(a,null,31,"zsuri"))}}}}}}overlap(t,e){let i=(e.x-t.x)*Ct(t.h)+(e.z-t.z)*Lt(t.h),s=(t.x-e.x)*Ct(e.h)+(t.z-e.z)*Lt(e.h);return Math.abs(i)<$o&&Math.abs(s)<$o?0:i<0?-1:1}role(t,e){if(!!t.fin!=!!e.fin)return t.fin?[t,23]:[e,23];if(!!t.spin!=!!e.spin)return t.spin?[t,21]:[e,21];if(this.t>0&&!!t.ocs!=!!e.ocs)return t.ocs?[t,21]:[e,21];if(!!t.tacking!=!!e.tacking)return t.tacking?[t,13]:[e,13];let i=this.zone.get(t.i<e.i?t.i*64+e.i:e.i*64+t.i);if(i)return[this.boats[i.g],18];let s=t.side,r=e.side;if(s!==r)return s<0?[t,10]:[e,10];let a=this.overlap(t,e);if(a===0){let o=Ct(this.W.dir),l=Lt(this.W.dir);return(t.x-e.x)*o+(t.z-e.z)*l>0?[t,11]:[e,11]}return a<0?[e,12]:[t,12]}zones(){let t=this.boats,e=this.C;for(let i=0;i<t.length;i++)for(let s=i+1;s<t.length;s++){let r=t[i],a=t[s],o=i*64+s,l=this.zone.get(o);if(l){let p=t[l.i],x=l.q;(p.leg!==l.leg||p.fin||Xt(p.x-x.x,p.z-x.z)>Gc+6)&&this.zone.delete(o);continue}if(r.leg!==a.leg||!r.started||!a.started||r.fin||a.fin)continue;let c=e.route[r.leg];if(!c||!c.m)continue;let h=Xt(r.x-c.x,r.z-c.z),d=Xt(a.x-c.x,a.z-c.z);if(Math.min(h,d)>Gc||Math.max(h,d)>Gc+14||c.twa<48*ct&&r.side!==a.side)continue;let u=this.overlap(r,a),f=u===0?h<d?r:a:u<0?r:a;this.zone.set(o,{i:f.i,g:f===r?a.i:r.i,leg:r.leg,q:c})}}touch(t,e){if(this.lv!=="v"||this.t<0&&this.t<-1||t.fin&&e.fin)return;let[i,s]=this.role(t,e),r=i===t?e:t,a=Zt(r.h-this.hOld(r,1.3)),o=Zt(Ae(i.x-r.x,i.z-r.z)-this.hOld(r,1.3));if(s!==13&&s!==21&&Math.abs(a)>26*ct&&a*o>0){this.t-Math.max(r.tackT,r.gybeT)<2.2?this.foul(r,i,15,"hely"):this.foul(r,i,16,"irany");return}this.foul(i,r,s,"ütközés")}foul(t,e,i,s){let r=this.t;if(this.lv!=="v"||t.fin||(t.foulT||-9)>r-6.5||i===31&&(t.pen>0||t.spin||(t.penEnd||-9)>r-4))return;t.foulT=r,t.pen++;let a={t:r,rule:i,why:s,vic:e,off:t,side:t.side,vside:e?e.side:0};t.pens.push(a),t.ai.penAt=r+1.6+this.r()*2,this.say("foul",a)}rules(t){if(this._rz=(this._rz||0)-t,this._rz>0)return;this._rz=.12,this.zones();let e=this.boats,i=this.t;for(let s=0;s<e.length;s++)for(let r=s+1;r<e.length;r++){let a=e[s],o=e[r];if(a.fin||o.fin)continue;let l=o.x-a.x,c=o.z-a.z,h=Xt(l,c);if(h>52)continue;let[d,u]=this.role(a,o),f=d===a?o:a,p=this.cpa(d,f),x=4096+s*64+r;p.t>.2&&p.t<5.2&&p.d<2.6&&(d.me||f.me)&&(this.cool.get(x)||-9)<i-7&&(this.cool.set(x,i),this.say("hail",{from:f,to:d,rule:u,eta:p.t})),this.lv==="v"&&i>0&&!f.me&&f.ai.evade===d&&f.ai.evT>.45&&p.t<1.9&&p.d<.7&&h<13&&(f.ai.evT=0,(d.me||this.r()<.07)&&this.foul(d,f,u,"kitérés"))}}cpa(t,e){let i=Ct(e.h)*e.v-Ct(t.h)*t.v,s=Lt(e.h)*e.v-Lt(t.h)*t.v,r=e.x-t.x,a=e.z-t.z,o=i*i+s*s,l=o>.02?tt(-(r*i+a*s)/o,0,9):0,c=$o/2-Ks,h=r+i*l,d=a+s*l,u=Go(-Ct(t.h)*c,-Lt(t.h)*c,Ct(t.h)*c,Lt(t.h)*c,h-Ct(e.h)*c,d-Lt(e.h)*c,h+Ct(e.h)*c,d+Lt(e.h)*c);return{t:l,d:u[0]-Ks*2}}nav(t){let e=this.C,i=this.t,s,r,a=null;if(t.started){a=e.route[Math.min(t.leg,e.route.length-1)];let c=Vc(this,t,a,5.5);if(s=c.x,r=c.z,c.h!=null)return{q:a,x:s,z:r,h:t.h,brg:c.h,rec:ld(this,t,c.h),d:Xt(a.x-t.x,a.z-t.z),arc:!0}}else{let c=e.start;if(t.ocs){let h=tt(((t.x-c.a.x)*(c.b.x-c.a.x)+(t.z-c.a.z)*(c.b.z-c.a.z))/(e.L*e.L),.1,.9);s=et(c.a.x,c.b.x,h)-c.dx*14,r=et(c.a.z,c.b.z,h)-c.dz*14}else{let h=tt(((t.x-c.a.x)*(c.b.x-c.a.x)+(t.z-c.a.z)*(c.b.z-c.a.z))/(e.L*e.L),.12,.88);s=et(c.a.x,c.b.x,h),r=et(c.a.z,c.b.z,h)}}let o=Ae(s-t.x,r-t.z),l=Xt(s-t.x,r-t.z);return{q:a,x:s,z:r,brg:o,rec:ld(this,t,o),d:l}}finishAll(t){let e=0,i=this.me;for(i&&!i.fin&&(i.auto=!0);!this.over&&e<(t||420)*30&&(this.step(1/30,null),e++,!(this.first&&this.t>this.first+420)););if(!this.over){for(let s of this.ord)s.fin||(s.fin=++this.nf,s.finT=this.t,s.dnf=!0,s.pl=s.fin);this.over=!0}}};function Ax(n,t){let e=n.C.route[t.leg],i=n.C.route[t.leg+1];return e?(e.twaN==null&&(e.twaN=i?i.twa:0),e):null}function Vc(n,t,e,i){if(e.fin){let u=n.C.finish,f=u.b.x-u.a.x,p=u.b.z-u.a.z,x=tt(((t.x-u.a.x)*f+(t.z-u.a.z)*p)/(f*f+p*p),.16,.84),m=(t.x-u.a.x)*u.dx+(t.z-u.a.z)*u.dz>0,g=u.a.x+f*x,_=u.a.z+p*x;if(m){let w=x<.5?-1:1,y=w<0?u.a:u.b,S=Xt(f,p);return{x:y.x+f/S*w*9-u.dx*16,z:y.z+p/S*w*9-u.dz*16}}return{x:g+u.dx*10,z:_+u.dz*10}}if(e.gate){let[u,f]=e.gate,p=t.ai.gate==null?.5:t.ai.gate;return(t.x-e.x)*e.d1[0]+(t.z-e.z)*e.d1[1]>1?{x:u.x-e.d1[0]*20-(f.x-u.x)*.5,z:u.z-e.d1[1]*20-(f.z-u.z)*.5}:{x:et(u.x,f.x,p)+e.d1[0]*8,z:et(u.z,f.z,p)+e.d1[1]*8}}let s=e.x-t.x,r=e.z-t.z,a=Xt(s,r),o=Ae(s,r),l=e.s,c=-(s*e.d1[0]+r*e.d1[1]),h=-s*e.n1[0]+-r*e.n1[1];if(t.st===0&&c>0&&h<0)return{x:e.x-e.d1[0]*14+e.n1[0]*12,z:e.z-e.d1[1]*14+e.n1[1]*12,back:!0};if(t.st===1||a<i*1.45){let u=l*-r/a,f=l*s/a,p=Ae(u,f);if(p+=-l*tt((a-i)*.13,-.75,.95),t.st===0&&a>i){let x=o+l*Math.asin(tt(i/a,0,1));p=x+Zt(p-x)*.45}return{x:e.x,z:e.z,h:p,arc:!0}}let d=o+l*Math.asin(tt(i/a,0,1));return{x:t.x+Ct(d)*a,z:t.z+Lt(d)*a}}function ld(n,t,e){let i=Zt(e-t.twd);if(Math.abs(i)<Kt){let r=t.twa>=0?-1:1,a=Math.abs(i)<14*ct?r:i>=0?1:-1;return t.twd+a*Kt}return e}var jo=[{n:"Zephyr",k:"Kapitány",hull:"#f6f7f8",s1:"#12295c",s2:"#d3202c",main:"#c8141f",mb:"#ffffff",jib:"#f7f7f4",spin:["#ffffff","#d3202c","#12295c"],num:"HUN 27",c:"#ff4a3d"},{n:"Kék Fecske",k:"Nóra",hull:"#1a4d9c",s1:"#ffffff",s2:"#7fc4ff",main:"#f6f7f9",mb:"#1a4d9c",jib:"#f4f5f7",spin:["#1f63c4","#ffffff","#7fc4ff"],num:"HUN 7",c:"#3f8cff"},{n:"Sárga Szél",k:"Bence",hull:"#f7c326",s1:"#1c1c1c",s2:"#ffffff",main:"#fbfaf4",mb:"#f2b21e",jib:"#f8f7f0",spin:["#f8c21c","#1c1c1c","#ffffff"],num:"HUN 21",c:"#ffd21f"},{n:"Smaragd",k:"Luca",hull:"#0f6b45",s1:"#f3d36b",s2:"#ffffff",main:"#f5f7f4",mb:"#0f7a4e",jib:"#f4f6f3",spin:["#17935c","#fff3a0","#0c5a39"],num:"HUN 3",c:"#35c97e"},{n:"Narancs Villám",k:"Áron",hull:"#f5f5f3",s1:"#f07a1a",s2:"#2a2a2a",main:"#faf8f5",mb:"#f07a1a",jib:"#f6f4f0",spin:["#f58220","#ffffff","#ffb65c"],num:"HUN 44",c:"#ff9130"},{n:"Lila Köd",k:"Zsófi",hull:"#5b2d91",s1:"#ffffff",s2:"#d9b3ff",main:"#f7f5fa",mb:"#6c37ab",jib:"#f5f3f8",spin:["#7a3fb8","#f3d9ff","#4d2180"],num:"HUN 12",c:"#b07aff"},{n:"Türkiz Hullám",k:"Máté",hull:"#e9f6f6",s1:"#0fa3a3",s2:"#0b4f6c",main:"#f6faf9",mb:"#11a7a7",jib:"#f3f8f7",spin:["#12b5b0","#ffffff","#0b4f6c"],num:"HUN 58",c:"#24d4cf"},{n:"Fekete Gyöngy",k:"Réka",hull:"#17191d",s1:"#c9a24a",s2:"#c9a24a",main:"#3a3d43",mb:"#d9b45c",jib:"#4a4d54",spin:["#1b1d22","#d9b45c","#3a3d43"],num:"HUN 13",c:"#d9b45c"},{n:"Rózsaszín Flamingó",k:"Dóri",hull:"#fdf3f6",s1:"#ff5c9a",s2:"#ffc2d9",main:"#fdf6f8",mb:"#ff5c9a",jib:"#faf3f6",spin:["#ff5c9a","#ffffff","#ffb3d0"],num:"HUN 88",c:"#ff7db0"},{n:"Viharmadár",k:"Gergő",hull:"#5d6a78",s1:"#d7263d",s2:"#ffffff",main:"#e9ecef",mb:"#5d6a78",jib:"#e6e9ec",spin:["#6b7a8a","#d7263d","#dfe5ea"],num:"HUN 99",c:"#a9bccf"},{n:"Nádirigó",k:"Panna",hull:"#f4efe2",s1:"#7a5230",s2:"#3f7d3a",main:"#f6f1e4",mb:"#8a5a32",jib:"#f3eee1",spin:["#4c8f45","#f4e3b2","#8a5a32"],num:"HUN 5",c:"#b98a55"},{n:"Ezüst Hal",k:"Ádám",hull:"#c9d1d8",s1:"#0a6fb5",s2:"#0a2f55",main:"#f1f4f6",mb:"#0a6fb5",jib:"#eef1f3",spin:["#b9c6d1","#0a6fb5","#ffffff"],num:"HUN 32",c:"#cfe0ee"},{n:"Aranyhíd",k:"Levente",hull:"#0b2347",s1:"#ffcf5c",s2:"#ff8a3d",main:"#f8f5ec",mb:"#ffb52e",jib:"#f6f3ea",spin:["#ffcf5c","#ff7a3d","#0b2347"],num:"HUN 61",c:"#ffbf47"},{n:"Kormorán",k:"Hanna",hull:"#24424a",s1:"#e8f1f2",s2:"#ff6b35",main:"#eef3f3",mb:"#24424a",jib:"#ebf0f0",spin:["#2d5761","#ff6b35","#e8f1f2"],num:"HUN 17",c:"#5fa8b8"},{n:"Cseresznye",k:"Soma",hull:"#9e1235",s1:"#ffffff",s2:"#ffb3c1",main:"#fbf5f6",mb:"#9e1235",jib:"#f8f2f3",spin:["#b5123c","#ffffff","#ff8fa3"],num:"HUN 70",c:"#e0406a"},{n:"Zöld Sárkány",k:"Vera",hull:"#7cb518",s1:"#1f3d0c",s2:"#ffffff",main:"#f8faf3",mb:"#7cb518",jib:"#f5f7f0",spin:["#8ac926","#1f3d0c","#eaffc2"],num:"HUN 24",c:"#a4e02f"}];var Li=`
#ifndef PI
#define PI 3.14159265
#endif
float sat(float x){return clamp(x,0.,1.);} vec3 sat3(vec3 x){return clamp(x,0.,1.);}
float hash12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 eqUV(vec3 d){return vec2(atan(d.x,-d.z)/(2.*PI)+.5,.5+asin(clamp(d.y,-1.,1.))/PI);}
`,qc=`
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
`;var Rx=n=>[1,3,5].map(t=>{let e=parseInt(n.slice(t,t+2),16)/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}),Ko=[[0,"#050d24","#0a1a42","#15305f","#15305f","#a9c0ff",.25,"#1c3060","#132a55",0,1,"#101b38"],[4.4,"#040a1e","#0a1838","#1a2f5c","#23305c","#9db8ff",.13,"#152649","#14274e",.1,1,"#0e1830"],[5.1,"#14264f","#3c4f80","#c98a7c","#ff9a5c","#ffb48a",.1,"#4a5a86","#8a7f98",.75,.55,"#4c4c62"],[5.7,"#2c5290","#7e9cc4","#ffc49a","#ffa055","#ffa868",.95,"#7f95bd","#d9b6a4",1,.1,"#d8a68c"],[6.6,"#2f69ae","#86b3dc","#ffdcb4","#ffc887","#ffce98",2.1,"#93b2da","#e2cfbc",.8,0,"#f4d0ab"],[8.2,"#2a6fc0","#76b0e6","#d8e9f2","#fff0d2","#ffe9cf",2.8,"#9cc0ea","#cfe1ee",.4,0,"#fbeedd"],[11,"#1f66bd","#5ea3e4","#c2e0f4","#fffaf0","#fff5e8",3.25,"#9fc6f0","#c6def0",.22,0,"#ffffff"],[15,"#2167bb","#64a6e4","#c9e2f2","#fff4dc","#fff0dc",3.1,"#9fc4ec","#cbdfec",.3,0,"#fffaf0"],[17,"#2667b2","#78abdc","#f0dcb8","#ffdc9c","#ffdca4",2.7,"#9ab4d8","#dfd2bc",.6,0,"#ffe6bd"],[18.4,"#2c5c9f","#86a2c8","#ffc882","#ffae52","#ffbc6a",2.1,"#8f9fc2","#e6bd92",1,0,"#ffc27c"],[19.3,"#2a4d8e","#7f8bb4","#eda27c","#ff7a34","#ff8e48",1.15,"#7e88ad","#cf9d8a",1.15,.1,"#e88a58"],[19.9,"#1d3a74","#566293","#c07f78","#ff6a3c","#ff8a5e",.32,"#5c6995","#8f7488",1,.46,"#7a6070"],[20.5,"#122a5c","#2f4680","#66608f","#c06a72","#9fb2ee",.16,"#3d4f86","#47507c",.5,.82,"#343d60"],[21.3,"#091a40","#152b61","#2a4380","#33457f","#a9c0ff",.24,"#263c6e","#22396c",.08,1,"#18264a"],[24,"#050d24","#0a1a42","#15305f","#15305f","#a9c0ff",.25,"#1c3060","#132a55",0,1,"#101b38"]].map(n=>n.map(t=>typeof t=="string"?Rx(t):t)),dd=5.45,Cx=19.75;function pd(n,t,e){n=(n%24+24)%24;let i=1;for(;i<Ko.length-1&&Ko[i][0]<n;)i++;let s=Ko[i-1],r=Ko[i],a=tt((n-s[0])/(r[0]-s[0]),0,1),o=a*a*(3-2*a),l=v=>s[v].map((b,R)=>et(b,r[v][R],o)),c=v=>et(s[v],r[v],o),h=e||{};h.hr=n,h.zen=l(1),h.mid=l(2),h.hor=l(3),h.glow=l(4),h.sun=l(5),h.sunI=c(6),h.amb=l(7),h.fog=l(8),h.glowI=c(9),h.night=c(10),h.land=l(11);let d=(n-dd)/(Cx-dd),u=d>=0&&d<=1?58*Math.sin(Math.PI*d):d<0?d*90:(1-d)*90,f=et(66,299,d);h.sunEl=u,h.sunAz=f,h.day=de(-2,6,u);let p=tt(u,-12,90)*ct,x=f*ct;h.sunDir=[Math.cos(p)*Math.sin(x),Math.sin(p),-Math.cos(p)*Math.cos(x)];let m=n<12?n+24:n,g=(m-19)/11,_=14+34*Math.sin(Math.PI*tt(g,.06,.94)),w=et(-38,96,g);h.moonDir=[Math.cos(_*ct)*Math.sin(w*ct),Math.sin(_*ct),-Math.cos(_*ct)*Math.cos(w*ct)];let y=h.night>.7||u<-1.5;h.key=y?h.moonDir:[h.sunDir[0],Math.max(h.sunDir[1],.045),h.sunDir[2]];{let v=Math.hypot(...h.key);h.key=h.key.map(b=>b/v)}h.isMoon=y;let S=fd[t]||fd.fatyol;h.cover=S.cover,h.dark=S.dark,h.soft=S.soft,h.stretch=S.st,h.cscale=S.sc,h.haze=S.haze,h.sunI*=S.sun;let M=S.dark;if(M){let v=[.33,.38,.45],b=R=>R[0]*.3+R[1]*.55+R[2]*.15;for(let R of["zen","mid","hor","amb","fog"]){let A=b(h[R]);h[R]=h[R].map((P,D)=>et(P,A*v[D]*2.1,M*.62)*(1-M*.36))}h.land=h.land.map(R=>R*(1-M*.33))}return h}var fd={gomoly:{cover:.47,soft:.2,st:1,sc:1,dark:0,haze:.3,sun:1},fatyol:{cover:.4,soft:.5,st:2.6,sc:.8,dark:0,haze:.35,sun:1},este:{cover:.46,soft:.4,st:2.3,sc:1.1,dark:0,haze:.4,sun:1},para:{cover:.33,soft:.55,st:2,sc:.8,dark:0,haze:1,sun:.85},zapor:{cover:.62,soft:.24,st:1.1,sc:.9,dark:.34,haze:.42,sun:.92},vihar:{cover:.84,soft:.32,st:1.3,sc:.85,dark:.85,haze:.5,sun:.55},csillag:{cover:.3,soft:.42,st:1.7,sc:1,dark:0,haze:.25,sun:1}};var Xc="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",$c=class{constructor(){this.cam=new _n(-1,1,1,-1,0,1),this.sc=new In,this.q=new le(new xi(2,2),null),this.q.frustumCulled=!1,this.sc.add(this.q)}run(t,e,i){let s=t.getRenderTarget();this.q.material=e,t.setRenderTarget(i),t.render(this.sc,this.cam),t.setRenderTarget(s)}},Sn=new $c;function md(n){let e=new Te(512,512,{wrapS:Ri,wrapT:Ri,minFilter:li,magFilter:Me,generateMipmaps:!0,depthBuffer:!1}),i=new ce({vertexShader:Xc,fragmentShader:`varying vec2 vUv; ${Li}
    float vn(vec2 p,float per,float s){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 a=mod(i,per),b=mod(i+1.,per);return mix(mix(hash12(a+s),hash12(vec2(b.x,a.y)+s),f.x),mix(hash12(vec2(a.x,b.y)+s),hash12(b+s),f.x),f.y);}
    float fb(vec2 u,float b,float s){float v=0.,a=.5,t=0.;for(int i=0;i<4;i++){v+=a*vn(u*b,b,s+float(i)*13.7);t+=a;a*=.52;b*=2.;}return v/t;}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));d=min(d,length(g+o-f));}return d;}
    void main(){vec2 u=vUv;float bil=1.-abs(fb(u,6.,3.)*2.-1.);float w=1.-wor(u,9.,7.)*.95;gl_FragColor=vec4(mix(fb(u,4.,1.),sat(fb(u,4.,1.)*.62+w*.38),.55),fb(u,8.,21.)*.7+bil*.3,fb(u,12.,33.),fb(u,24.,55.));}`});Sn.run(n,i,e),i.dispose();let s=512,r=new Te(s,s,{wrapS:Ri,wrapT:Ri,minFilter:li,magFilter:Me,generateMipmaps:!0,depthBuffer:!1,anisotropy:8}),a=[],o=1,l=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<52;h++){let d=2+Math.pow(l(),1.5)*34,u=(l()+l()+l()-1.5)*1.05,f=Math.round(d*Math.cos(u))||1,p=Math.round(d*Math.sin(u)),x=Math.hypot(f,p);a.push(new se(f,p,l()*6.283,Math.pow(x,-1.32)))}let c=new ce({uniforms:{w:{value:a}},vertexShader:Xc,fragmentShader:`varying vec2 vUv; uniform vec4 w[52]; ${Li}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.,e=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));float l=length(g+o-f);if(l<d){e=d;d=l;}else e=min(e,l);}return e-d;}
    void main(){vec2 u=vUv;vec2 sl=vec2(0.);float h=0.;for(int i=0;i<52;i++){float p=6.2831853*(w[i].x*u.x+w[i].y*u.y)+w[i].z;float c=cos(p);h+=w[i].w*sin(p);sl+=w[i].w*w[i].xy*c;}
      float foam=smoothstep(.0,.34,wor(u+h*.004,17.,3.))*.0+ (1.-smoothstep(.02,.20,wor(u+vec2(h*.006),15.,3.)))*.62+(1.-smoothstep(.02,.24,wor(u*1.+.31,34.,9.)))*.42;
      gl_FragColor=vec4(sl*.085+.5,h*.12+.5,sat(foam));}`});return Sn.run(n,c,r),c.dispose(),{noise:e.texture,rip:r.texture,free(){e.dispose(),r.dispose()}}}var Jo=class{constructor(t,e){this.gl=t;let i=()=>new z;this.st={},this.u={uZen:{value:i()},uMid:{value:i()},uHor:{value:i()},uGlow:{value:i()},uSunC:{value:i()},uSunD:{value:i()},uMoonD:{value:i()},uFog:{value:i()},uGlowI:{value:0},uSunI:{value:0},uNight:{value:0},uDay:{value:1},uT:{value:0},uCover:{value:.4},uSoft:{value:.3},uStretch:{value:1},uCScale:{value:1},uDark:{value:0},uHaze:{value:0},uCOff:{value:new It},uNoise:{value:e.noise}},this.dome=new le(new xr(1,48,24),new ce({uniforms:this.u,side:Ye,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD; ${Li}${qc} void main(){vec3 d=normalize(vD);vec3 c=skyFull(d,1.);c+=(hash12(gl_FragCoord.xy)-.5)*.0035;gl_FragColor=vec4(max(c,0.),1.);}`})),this.dome.renderOrder=-100,this.dome.frustumCulled=!1,this.eq=new Te(512,256,{type:qe,wrapS:Ri,minFilter:li,magFilter:Me,generateMipmaps:!0,depthBuffer:!1}),this.eq.texture.mapping=as,this.eu={...this.u,uL:{value:null},uLN:{value:null},uLK:{value:new se},uWat:{value:i()}},this.em=new ce({uniforms:this.eu,vertexShader:Xc,fragmentShader:`varying vec2 vUv; uniform vec3 uWat; ${Li}${qc} void main(){float a=(vUv.x-.5)*2.*PI,e=(vUv.y-.5)*PI;vec3 d=vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));vec3 c=d.y>0.?skyFull(d,0.):mix(skyBase(vec3(d.x,.01,d.z)),uWat,smoothstep(0.,-.06,d.y)); if(d.y>0.)c+=uSunC*uSunI*pow(max(dot(d,uSunD),0.),220.)*3.*uDay*(1.-uDark);gl_FragColor=vec4(c,1.);}`}),this.pm=new Gs(t),this.envRT=null}set(t,e,i){let s=pd(t,e,this.st),r=this.u,a=(o,l)=>r[o].value.set(l[0],l[1],l[2]);return a("uZen",s.zen),a("uMid",s.mid),a("uHor",s.hor),a("uGlow",s.glow),a("uSunC",s.sun),a("uSunD",s.sunDir),a("uMoonD",s.moonDir),a("uFog",s.fog),r.uGlowI.value=s.glowI,r.uSunI.value=s.sunI,r.uNight.value=s.night,r.uDay.value=s.day,r.uT.value=i,r.uCover.value=s.cover,r.uSoft.value=s.soft,r.uStretch.value=s.stretch,r.uCScale.value=s.cscale,r.uDark.value=s.dark,r.uHaze.value=s.haze,r.uCOff.value.set(i*.0011,i*6e-4),s}bake(t){if(Sn.run(this.gl,this.em,this.eq),t){let e=this.pm.fromEquirectangular(this.eq.texture,this.envRT||void 0);this.envRT=e}}free(){this.eq.dispose(),this.pm.dispose(),this.envRT&&this.envRT.dispose(),this.dome.geometry.dispose(),this.dome.material.dispose(),this.em.dispose()}};var gd=1650,xd=1900,Px="varying vec2 vUv; varying vec3 vW; void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",Ix=`varying vec2 vUv; varying vec3 vW; uniform sampler2D tD,tN; uniform vec3 uLand,uFog,uAmb,uNightC,uSunC,uTintP; uniform float uNight,uHazeK,uLamp,uFar,uT,uSat,uV0; ${Li}
void main(){ vec2 q=vUv; float ea=1.; if(uFar<.5){ /* a kép két széle felé a dombok lankásan lefutnak */ float m=min(q.x,1.-q.x); float sc=mix(.20,1.,smoothstep(0.,.15,m)); q.y=uV0+(q.y-uV0)/sc; if(q.y>1.) discard; ea=smoothstep(0.,.018,m); } vec4 d=textureGrad(tD,q,dFdx(vUv),dFdy(vUv)); d.a*=ea; if(d.a<.02) discard; vec4 n=textureGrad(tN,q,dFdx(vUv),dFdy(vUv)); vec3 a=d.rgb; float l=dot(a,vec3(.3,.55,.15)); a=mix(vec3(l),a,uSat);
  vec3 day=a*uLand; float nl=dot(n.rgb,vec3(.3,.55,.15)); float lit=smoothstep(.045,.30,nl)*smoothstep(-.02,.10,n.r-n.b*.55); vec3 ng=n.rgb*mix(vec3(.30,.38,.62),vec3(1.28,1.02,.80),lit)*uLamp;
  vec3 c=day*(1.-.93*uNight)*mix(1.,.55,uNight)+ng*smoothstep(.12,.9,uNight);
  float h=uHazeK*(uFar>.5?1.:.55); c=mix(c,uFog,h*mix(1.,.45,lit*uNight)); gl_FragColor=vec4(c,d.a); }`;function vd(n,t,e,i,s,r){let a=[],o=[],l=[];for(let h=0;h<=s;h++){let d=h/s,u=t+(e-t)*d,f=Math.sin(u)*n,p=-Math.cos(u)*n;if(a.push(f,r,p,f,r+i,p),o.push(d,0,d,1),h<s){let x=h*2;l.push(x,x+2,x+1,x+1,x+2,x+3)}}let c=new Ee;return c.setAttribute("position",new ne(a,3)),c.setAttribute("uv",new ne(o,2)),c.setIndex(l),c}var Qo=class{constructor(){this.g=new ai;let t=()=>({value:new z(1,1,1)});this.u={uLand:t(),uFog:t(),uAmb:t(),uNightC:t(),uSunC:t(),uTintP:t(),uNight:{value:0},uHazeK:{value:.2},uLamp:{value:1},uT:{value:0},uSat:{value:1}};let e=i=>new ce({uniforms:{...this.u,tD:{value:null},tN:{value:null},uFar:{value:i},uV0:{value:0}},vertexShader:Px,fragmentShader:Ix,transparent:!0,depthWrite:!1,side:Ce});this.mh=e(0),this.mf=e(1),this.hero=null,this.far=[]}setHero(t,e,i){this.hero&&(this.g.remove(this.hero),this.hero.geometry.dispose());let s=(i||76)*ct,r=gd*s/t.w;this.hero=new le(vd(gd,e-s/2,e+s/2,t.h*r,48,-(t.h-t.b)*r-.5),this.mh),this.mh.uniforms.tD.value=t.day,this.mh.uniforms.tN.value=t.night||t.day,this.mh.uniforms.uV0.value=1-t.b/t.h,this.hero.renderOrder=-40,this.hero.frustumCulled=!1,this.g.add(this.hero),this.top=t.h*r}setFar(t,e){this.far.forEach(a=>{this.g.remove(a),a.geometry.dispose()}),this.far=[],this.mf.uniforms.tD.value=t.day,this.mf.uniforms.tN.value=t.night||t.day;let i=e.length*2,s=2*Math.PI/i,r=xd*s/t.w;for(let a=0;a<i;a++){let o=e[a%e.length],l=vd(xd,a*s,(a+1)*s,o.h*r,14,-.5),c=l.attributes.uv,h=a>=e.length;for(let u=0;u<c.count;u++){let f=c.getX(u);c.setXY(u,h?1-f:f,1-(o.y+o.h*(1-c.getY(u)))/t.h)}let d=new le(l,this.mf);d.renderOrder=-50,d.frustumCulled=!1,this.g.add(d),this.far.push(d)}}set(t){let e=this.u,i=(s,r)=>e[s].value.set(r[0],r[1],r[2]);i("uLand",t.land),i("uFog",t.fog),i("uAmb",t.amb),e.uNight.value=t.night,e.uHazeK.value=.1+t.haze*.34,e.uLamp.value=1}free(){this.g.traverse(t=>t.geometry&&t.geometry.dispose()),this.mh.dispose(),this.mf.dispose()}};var wn=7,tl=class{constructor(t,e,i){this.w=[];let s=this.u={uWA:{value:Array.from({length:wn},()=>new se)},uWB:{value:Array.from({length:wn},()=>new se)},uO:{value:new It},uTm:{value:0},uRip:{value:t.rip},uNoise:{value:t.noise},uEnv:{value:e.eq.texture},uRefl:{value:null},uReflM:{value:new Wt},uReflK:{value:1},uWake:{value:null},uWakeR:{value:new se(0,0,1,1)},uGust:{value:null},uGustR:{value:new se(0,0,1,1)},uWind:{value:new It(1,0)},uKn:{value:10},uLite:{value:i.lite?1:0},uDeep:{value:new z(.006,.07,.088)},uScat:{value:new z(.03,.215,.205)},uAmb:e.u.uMid,uZen:e.u.uZen,uHor:e.u.uHor,uFog:e.u.uFog,uKey:{value:new z(0,1,0)},uKeyC:{value:new z(1,1,1)},uNight:e.u.uNight,uHaze:e.u.uHaze,uDark:e.u.uDark,uLum:{value:1},uGustV:{value:1}},r=i.lite?96:170,a=i.lite?128:224,o=[],l=[],c=u=>{let f=u/r;return u===0?0:.35*u+2600*Math.pow(f,5.2)};for(let u=0;u<=r;u++)for(let f=0;f<a;f++){let p=(f+u%2*.5)/a*ue,x=c(u);o.push(Math.sin(p)*x,0,Math.cos(p)*x)}for(let u=0;u<r;u++)for(let f=0;f<a;f++){let p=u*a+f,x=u*a+(f+1)%a,m=p+a,g=x+a;u%2?l.push(p,m,g,p,g,x):l.push(p,m,x,x,m,g)}let h=new Ee;h.setAttribute("position",new ne(o,3)),h.setIndex(l);let d=!!i.shadow;this.m=new ce({uniforms:d?Object.assign(No.clone(mt.lights),s):s,lights:d,defines:d?{VIZARNYEK:1}:{},vertexShader:`
#ifdef VIZARNYEK
#include <common>
#include <shadowmap_pars_vertex>
#endif

      uniform vec4 uWA[${wn}],uWB[${wn}]; uniform vec2 uO; uniform float uTm; uniform mat4 uReflM; varying vec2 vP; varying vec3 vW; varying vec4 vR; varying float vH;
      void main(){ vec2 p=position.xz+uO; vP=p; float d=length(position.xz); float k0=1.-smoothstep(110.,300.,d); vec3 o=vec3(0.); for(int i=0;i<${wn};i++){ float ph=uWA[i].z*dot(uWA[i].xy,p)-uWB[i].x*uTm+uWB[i].z; float a=uWA[i].w*k0; o.y+=a*sin(ph); o.xz+=uWA[i].xy*(uWB[i].y*a*cos(ph)); } vH=o.y; vec3 w=vec3(p.x,0.,p.y)+o; vW=w; vR=uReflM*vec4(w.x,0.,w.z,1.); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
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
      uniform vec4 uWA[${wn}],uWB[${wn}]; uniform float uTm,uReflK,uKn,uNight,uHaze,uDark,uLum,uLite,uGustV; uniform sampler2D uRip,uNoise,uEnv,uRefl,uWake,uGust; uniform vec4 uWakeR,uGustR; uniform vec2 uWind; uniform vec3 uDeep,uScat,uAmb,uZen,uHor,uFog,uKey,uKeyC; varying vec2 vP; varying vec3 vW; varying vec4 vR; varying float vH; ${Li}
      vec2 rs(vec2 p,float s,vec2 o){ return (texture2D(uRip,p*s+o).xy-.5)*2.; }
      void main(){
        vec3 toC=cameraPosition-vW; float dist=length(toC); vec3 V=toC/dist; vec2 p=vP;
        vec2 sl=vec2(0.); float fw=1.-smoothstep(120.,900.,dist)*.75; for(int i=0;i<${wn};i++){ float ph=uWA[i].z*dot(uWA[i].xy,p)-uWB[i].x*uTm+uWB[i].z; float pw=6.283/uWA[i].z; float a=1.-smoothstep(pw*28.,pw*110.,dist); sl+=uWA[i].xy*(uWA[i].w*uWA[i].z*cos(ph)*a); }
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
        gl_FragColor=vec4(max(c,0.)*uLum,1.); }`}),this.mesh=new le(h,this.m),this.mesh.receiveShadow=!!i.shadow,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.setWind(10,0)}setWind(t,e){this.kn=t;let i=tt((t-3)/20,0,1),s=et(.1,.62,Math.pow(i,1.15)),r=et(5,17,i),a=[1,.74,.55,.42,.31,.22,.16],o=[0,.32,-.38,.72,-.68,1.08,-1],l=0;for(let h of a)l+=h*h;let c=s/4*Math.SQRT2/Math.sqrt(l);a.forEach((h,d)=>{let u=r*Math.pow(.735,d),f=ue/u,p=e+Math.PI+o[d]*.62,x=Ct(p),m=Lt(p),g=h*c*1;this.u.uWA.value[d].set(x,m,f,g),this.u.uWB.value[d].set(Math.sqrt(9.81*f)*.92,tt(.72/(f*Math.max(g,.001)*7),0,.9),d*2.13+1.1,0)}),this.u.uKn.value=t,this.u.uWind.value.set(-Ct(e),-Lt(e))}h(t,e,i,s){let r=0,a=0,o=0,l=this.u.uWA.value,c=this.u.uWB.value;for(let h=0;h<wn;h++){let d=l[h],u=d.z*(d.x*t+d.y*e)-c[h].x*i+c[h].z,f=Math.cos(u)*d.w*d.z;r+=d.w*Math.sin(u),a+=d.x*f,o+=d.y*f}return s&&(s.y=r,s.sx=a,s.sz=o),r}update(t,e,i,s){let r=this.u,a=1;if(r.uTm.value=t,r.uO.value.set(Math.round(e/a)*a,Math.round(i/a)*a),s){let o=s.st;r.uKey.value.set(o.key[0],o.key[1],o.key[2]);let l=o.sunI*(o.isMoon?.62:1);r.uKeyC.value.set(o.sun[0]*l,o.sun[1]*l,o.sun[2]*l)}}free(){this.mesh.geometry.dispose(),this.m.dispose()}};var Lx="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Dx=[{dpr:1,lite:1,msaa:0,refl:0,bloom:0,shadow:0,wake:512,near:3},{dpr:1.5,lite:1,msaa:4,refl:.33,bloom:1,shadow:1024,wake:1024,near:5},{dpr:1.75,lite:0,msaa:4,refl:.5,bloom:1,shadow:2048,wake:1024,near:9},{dpr:2,lite:0,msaa:4,refl:.75,bloom:1,shadow:4096,wake:2048,near:16}],kr=class{constructor(t,e){this.cv=t,this.qi=e;let i=this.Q=Dx[e],s=this.gl=new Oo({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!0});if(s.autoClear=!1,s.outputColorSpace=Ki,s.toneMapping=Pi,s.info.autoReset=!1,s.shadowMap.enabled=!!i.shadow,s.shadowMap.type=is,this.sc=new In,this.cam=new ti(50,1,.25,5200),this.tex=md(s),this.sky=new Jo(s,this.tex),this.shore=new Qo,this.water=new tl(this.tex,this.sky,i),this.sc.add(this.sky.dome,this.shore.g,this.water.mesh),this.sun=new Sr(16777215,1),this.hemi=new Mr(16777215,2245700,1),this.sc.add(this.sun,this.sun.target,this.hemi),i.shadow){let a=this.sun.shadow;this.sun.castShadow=!0,a.mapSize.set(i.shadow,i.shadow),a.bias=-6e-4,a.normalBias=.035;let o=a.camera;o.left=o.bottom=-22,o.right=o.top=22,o.near=1,o.far=140,a.radius=2.2}this.gN=96,this.gd=new Uint8Array(this.gN*this.gN*4).fill(128),this.gt=new Kn(this.gd,this.gN,this.gN,Mi),this.gt.minFilter=this.gt.magFilter=Me,this.gt.needsUpdate=!0,this.water.u.uGust.value=this.gt,this.gn=0,this.wk=new Te(i.wake,i.wake,{type:qe,depthBuffer:!1,minFilter:li,generateMipmaps:!0}),this.wsc=new In,this.wcam=new _n(-1,1,1,-1,-50,50),this.water.u.uWake.value=this.wk.texture,this.wsize=240,this.rcam=new ti,this.rt=null,this.w=this.h=0,this.t=0,this.exp=1,this.up=new z(0,1,0),this.hideRefl=[],this.sat=1.04;let r={vertexShader:Lx,depthTest:!1,depthWrite:!1};this.mDown=new ce({...r,uniforms:{t:{value:null},px:{value:new It},th:{value:0}},fragmentShader:"varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float th;vec3 s(vec2 o){vec3 c=texture2D(t,vUv+o*px).rgb;return min(c,vec3(24.));}void main(){vec3 a=s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;if(th>0.){float l=max(a.r,max(a.g,a.b));a*=smoothstep(th,th*2.4,l);}gl_FragColor=vec4(a,1.);}"}),this.mUp=new ce({...r,uniforms:{t:{value:null},px:{value:new It},k:{value:1}},blending:ss,blendSrc:hi,blendDst:hi,transparent:!0,fragmentShader:"varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float w=(x==0?2.:1.)*(y==0?2.:1.)/16.;c+=texture2D(t,vUv+vec2(x,y)*px).rgb*w;}gl_FragColor=vec4(c*k,1.);}"}),this.mOut=new ce({...r,uniforms:{t:{value:null},b:{value:null},kb:{value:.07},ex:{value:1},satu:{value:1.04},vig:{value:.22},fl:{value:0},tint:{value:new z(1,1,1)}},fragmentShader:`varying vec2 vUv;uniform sampler2D t,b;uniform float kb,ex,satu,vig,fl;uniform vec3 tint;${Li}
      vec3 film(vec3 c){ c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c; c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
      void main(){vec3 c=texture2D(t,vUv).rgb;c=mix(c,texture2D(b,vUv).rgb,kb);c*=ex*tint;vec2 q=vUv-.5;c*=1.-dot(q,q)*vig*1.6;c=mix(film(c),film(c*.86)*vec3(1.),0.);c+=fl;float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,satu),0.);c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));c+=(hash12(gl_FragCoord.xy+.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`})}size(t,e,i){let s=this.Q,r=i||Math.min(s.dpr,window.devicePixelRatio||1);if(t===this.w&&e===this.h&&r===this.d)return;this.w=t,this.h=e,this.d=r;let a=Math.max(2,Math.round(t*r)),o=Math.max(2,Math.round(e*r));if(this.gl.setPixelRatio(1),this.gl.setSize(a,o,!1),this.W=a,this.H=o,this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.freeRT(),this.rt=new Te(a,o,{type:qe,samples:s.msaa,minFilter:Me,magFilter:Me}),s.refl&&(this.rr=new Te(Math.max(2,Math.round(a*s.refl)),Math.max(2,Math.round(o*s.refl)),{type:qe,minFilter:Me})),this.water.u.uRefl.value=this.rr?this.rr.texture:null,this.water.u.uReflK.value=this.rr?1:0,this.bl=[],s.bloom){let l=a>>1,c=o>>1;for(let h=0;h<6&&l>6&&c>6;h++)this.bl.push(new Te(l,c,{type:qe,depthBuffer:!1})),l>>=1,c>>=1}}freeRT(){this.rt&&this.rt.dispose(),this.rr&&this.rr.dispose(),(this.bl||[]).forEach(t=>t.dispose()),this.rr=null}gust(t,e,i){if(this.gn-=i,this.gn>0)return;this.gn=.12;let s=this.gN,r=e[0]-60,a=e[1]-60,o=e[2]+60,l=e[3]+60,c={};this._gb=[r,a,o,l];for(let h=0;h<s;h++)for(let d=0;d<s;d++){t.at(r+(o-r)*(d+.5)/s,a+(l-a)*(h+.5)/s,c);let u=Math.min(d,h,s-1-d,s-1-h)/6;this.gd[(h*s+d)*4]=128+tt(c.g*tt(u,0,1),-1,1)*127}this.gt.needsUpdate=!0,this.water.u.uGustR.value.set((r+o)/2,(a+l)/2,1/(o-r),1/(l-a))}light(t,e,i,s){let r=this.sky.set(t,e,i);this.shore.set(r);let a=r.key,o=r.sunI*(r.isMoon?1.15:1);return this.sun.color.setRGB(r.sun[0],r.sun[1],r.sun[2],Ki),this.sun.intensity=o*1.15,this._k=a,this.hemi.color.setRGB(r.amb[0],r.amb[1],r.amb[2],Ki),this.hemi.groundColor.setRGB(.05+r.amb[0]*.15,.1+r.amb[1]*.22,.1+r.amb[2]*.2,Ki),this.hemi.intensity=.62,this.sky.eu.uWat.value.set(.03+r.amb[0]*.1,.08+r.amb[1]*.22,.09+r.amb[2]*.22),this.exp=et(1,2.5,r.night)*(r.dark?1.12:1)*et(1,1.25,tt((3.2-r.sunI)/3.2,0,1)*(1-r.night)),this._bk=(this._bk||0)-1,(s||this._bk<=0)&&(this._bk=this.Q.lite?50:24,this.sky.bake(!0),this.sc.environment=this.sky.envRT.texture),this.sc.environmentIntensity=et(.85,1.1,r.night),r}setShadow(t,e,i){let s=this._k||[0,1,0];if(this.sun.target.position.set(t,2,e),this.sun.position.set(t+s[0]*70,2+s[1]*70,e+s[2]*70),this.Q.shadow){let r=this.sun.shadow.camera,a=i||22;Math.abs(r.right-a)>.5&&(r.left=r.bottom=-a,r.right=r.top=a,r.updateProjectionMatrix())}}render(){let t=this.gl,e=this.cam,i=this.water.u;t.info.reset(),e.updateMatrixWorld();{let r=this.wsize,a=this.wx||0,o=this.wz||0;this.wcam.left=-r/2,this.wcam.right=r/2,this.wcam.top=r/2,this.wcam.bottom=-r/2,this.wcam.position.set(a,10,o),this.wcam.up.set(0,0,1),this.wcam.lookAt(a,0,o),this.wcam.updateProjectionMatrix();let l=t.getRenderTarget();t.setRenderTarget(this.wk),t.setClearColor(0,0),t.clear(),t.render(this.wsc,this.wcam),t.setRenderTarget(l),i.uWakeR.value.set(a,o,-1/r,1/r)}if(this.rr){let r=this.rcam,a=e.position,o=0;r.position.set(a.x,-a.y,a.z),r.projectionMatrix.copy(e.projectionMatrix),r.near=e.near,r.far=e.far;let l=new Wt().makeScale(1,-1,1);r.matrixAutoUpdate=!1,r.matrixWorldAutoUpdate=!1,r.matrixWorld.copy(l).multiply(e.matrixWorld).multiply(new Wt().makeScale(1,-1,1)),r.matrixWorldInverse.copy(r.matrixWorld).invert(),r.projectionMatrixInverse.copy(r.projectionMatrix).invert();let c=[this.water.mesh,this.sky.dome,...this.hideRefl].map(u=>[u,u.visible]);c.forEach(u=>{u[0].visible=!1});let h=t.shadowMap.autoUpdate,d=t.getRenderTarget();t.setRenderTarget(this.rr),t.setClearColor(0,0),t.clear(),this.onRefl&&this.onRefl(!0),t.render(this.sc,r),this.onRefl&&this.onRefl(!1),t.shadowMap.autoUpdate=!1,t.setRenderTarget(d),c.forEach(u=>{u[0].visible=u[1]}),i.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse),this._sh=h}t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(this.sc,e),this.rr&&(t.shadowMap.autoUpdate=this._sh),t.setRenderTarget(null);let s=this.rt.texture;if(this.bl.length){let r=this.bl,a=this.rt;r.forEach((o,l)=>{this.mDown.uniforms.t.value=a.texture,this.mDown.uniforms.px.value.set(1/a.width,1/a.height),this.mDown.uniforms.th.value=0,Sn.run(t,this.mDown,o),a=o});for(let o=r.length-1;o>0;o--){this.mUp.uniforms.t.value=r[o].texture,this.mUp.uniforms.px.value.set(1/r[o].width,1/r[o].height),this.mUp.uniforms.k.value=1;let l=t.getRenderTarget();t.setRenderTarget(r[o-1]),Sn.q.material=this.mUp,t.render(Sn.sc,Sn.cam),t.setRenderTarget(l)}s=r[0].texture,this.mOut.uniforms.kb.value=this.kb==null?.012:this.kb}else this.mOut.uniforms.kb.value=0;this.mOut.uniforms.t.value=this.rt.texture,this.mOut.uniforms.b.value=s,this.mOut.uniforms.ex.value=this.exp*(this.exK||1),this.mOut.uniforms.satu.value=this.sat,Sn.run(t,this.mOut,null)}free(){this.freeRT(),this.wk.dispose(),this.gt.dispose(),this.tex.free(),this.sky.free(),this.shore.free(),this.water.free(),[this.mDown,this.mUp,this.mOut].forEach(t=>t.dispose()),this.gl.dispose();try{this.gl.forceContextLoss()}catch{}}};var ni=n=>new z(n[0],n[1],n[2]),di=class n{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.i=[],this.s={c:[1,1,1],r:.5,me:0,z:0,part:0},this.mx=null}mat(t){return this.s=Object.assign({},this.s,t),this}static col(t){let e=i=>{let s=parseInt(t.slice(i,i+2),16)/255;return s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)};return[e(1),e(3),e(5)]}color(t,e,i){return this.mat({c:n.col(t),r:e??this.s.r,me:i||0,z:0})}zone(t,e,i){return this.mat({c:[1,1,1],z:t,r:e??.3,me:i||0})}part(t){return this.mat({part:t})}tf(t){return this.mx=t,this}_v(t,e,i,s,r){this.mx&&(t=t.clone().applyMatrix4(this.mx),e=e.clone().transformDirection(this.mx));let a=this.s;this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(a.c[0],a.c[1],a.c[2]),this.m.push(a.r,a.me,a.z,a.part),this.u.push(i||0,s||0,r||0)}grid(t,e,i,s){s=s||{};let r=this.p.length/3,a=[],o=[];for(let p=0;p<=i;p++)for(let x=0;x<=e;x++)a.push(ni(t(x/e,p/i))),o.push(new z);let l=e+1,c=[],h=new z,d=new z,u=new z;for(let p=0;p<i;p++)for(let x=0;x<e;x++){let m=p*l+x,g=s.flip?[[m,m+l,m+1],[m+1,m+l,m+l+1]]:[[m,m+1,m+l],[m+1,m+l+1,m+l]];for(let _ of g)if(h.subVectors(a[_[1]],a[_[0]]),d.subVectors(a[_[2]],a[_[0]]),u.crossVectors(h,d),!(u.lengthSq()<1e-14)){c.push(_);for(let w of _)o[w].add(u)}}if(s.wrapU)for(let p=0;p<=i;p++){let x=p*l,m=x+e;o[x].add(o[m]),o[m].copy(o[x])}if(s.wrapV)for(let p=0;p<=e;p++){let x=i*l+p;o[p].add(o[x]),o[x].copy(o[p])}s.sym&&s.sym(a,o,e,i),a.forEach((p,x)=>{let m=o[x];m.lengthSq()<1e-12&&m.set(0,1,0),m.normalize();let g=x%l,_=x/l|0,w=s.uv?s.uv(g/e,_/i):[g/e,_/i,0];this._v(p,m,w[0],w[1],w[2])});let f=this.mx&&this.mx.determinant()<0;return c.forEach(p=>f?this.i.push(r+p[0],r+p[2],r+p[1]):this.i.push(r+p[0],r+p[1],r+p[2])),this}tube(t,e,i,s){s=s||{},i=i||8;let r=t.map(d=>d.isVector3?d:ni(d)),a=r.length,o=[],l=Math.abs(r[1].clone().sub(r[0]).normalize().y)>.9?new z(1,0,0):new z(0,1,0);for(let d=0;d<a;d++){let u=r[Math.min(a-1,d+1)].clone().sub(r[Math.max(0,d-1)]).normalize(),f=new z().crossVectors(l,u).normalize(),p=new z().crossVectors(u,f).normalize();l=p,o.push([u,f,p])}let c=typeof e=="function"?e:()=>e,h=s.sy||1;if(this.grid((d,u)=>{let f=Math.round(u*(a-1)),p=d*Math.PI*2,x=c(f/(a-1)),m=o[f],g=Math.cos(p)*x,_=Math.sin(p)*x*h;return[r[f].x+m[1].x*g+m[2].x*_,r[f].y+m[1].y*g+m[2].y*_,r[f].z+m[1].z*g+m[2].z*_]},i,a-1,{wrapU:!0,uv:s.uv}),s.caps!==!1)for(let d of[0,a-1]){let u=this.p.length/3,f=o[d],p=f[0].clone().multiplyScalar(d?1:-1),x=c(d?1:0);this._v(r[d],p,0,0,0);for(let m=0;m<=i;m++){let g=m/i*Math.PI*2,_=Math.cos(g)*x,w=Math.sin(g)*x*h;this._v(new z(r[d].x+f[1].x*_+f[2].x*w,r[d].y+f[1].y*_+f[2].y*w,r[d].z+f[1].z*_+f[2].z*w),p)}for(let m=0;m<i;m++)d?this.i.push(u,u+1+m,u+2+m):this.i.push(u,u+2+m,u+1+m)}return this}cyl(t,e,i,s,r,a){return this.tube([t,e],o=>i+((s??i)-i)*o,r||10,a)}lathe(t,e,i,s){let r=t.length-1;return this.grid((a,o)=>{let l=t[Math.round(o*r)],c=a*Math.PI*2,h=Math.cos(c)*l[0],d=Math.sin(c)*l[0];return s==="z"?[e[0]+h,e[1]+d,e[2]-l[1]]:[e[0]+h,e[1]+l[1],e[2]+d]},i||14,r,{wrapU:!0,flip:!0})}box(t,e,i,s,r,a,o,l){o=o??.01;let c=s/2,h=r/2,d=a/2,u=new Wt;l&&u.makeRotationFromEuler(new gi(l[0],l[1],l[2])),u.setPosition(t,e,i);let f=this.mx;this.mx=f?f.clone().multiply(u):u;let p=Math.min(o,c*.9,h*.9,d*.9),x=[[0,1,2,1],[0,1,2,-1],[1,2,0,1],[1,2,0,-1],[2,0,1,1],[2,0,1,-1]],m=[c,h,d],g=(_,w)=>[-w,-w+p,w-p,w][_];for(let[_,w,y,S]of x){let M=this.p.length/3;for(let v=0;v<4;v++)for(let b=0;b<4;b++){let R=[0,0,0];R[_]=g(b,m[_]),R[w]=g(v,m[w]),R[y]=S*m[y];let A=[0,0,0];A[y]=S,(b===0||b===3)&&(R[y]-=S*p*.5,A[_]=(b?1:-1)*.75),(v===0||v===3)&&(R[y]-=S*p*.5,A[w]=(v?1:-1)*.75),this._v(ni(R),ni(A).normalize())}for(let v=0;v<3;v++)for(let b=0;b<3;b++){let R=M+v*4+b;S>0?this.i.push(R,R+1,R+4,R+1,R+5,R+4):this.i.push(R,R+4,R+1,R+1,R+4,R+5)}}return this.mx=f,this}fan(t,e,i){let s=this.p.length/3,r=ni(e).normalize();t.forEach((a,o)=>this._v(ni(a),r,0,0,0));for(let a=1;a<t.length-1;a++){let o=ni(t[a]).sub(ni(t[0])),l=ni(t[a+1]).sub(ni(t[0]));o.cross(l).dot(r)>0?this.i.push(s,s+a,s+a+1):this.i.push(s,s+a+1,s+a)}return this}quad(t,e,i,s,r,a){let o=a?ni(a):new z().crossVectors(ni(e).sub(ni(t)),ni(s).sub(ni(t))).normalize(),l=this.p.length/3;return[t,e,i,s].forEach((c,h)=>this._v(ni(c),o,r?r[h][0]:0,r?r[h][1]:0,r&&r[h][2]||0)),this.i.push(l,l+1,l+2,l,l+2,l+3),this}build(){let t=new Ee;return t.setAttribute("position",new ne(this.p,3)),t.setAttribute("normal",new ne(this.n,3)),t.setAttribute("aC",new ne(this.c,3)),t.setAttribute("aM",new ne(this.m,4)),t.setAttribute("aU",new ne(this.u,3)),t.setIndex(this.i),t}get tris(){return this.i.length/3}};var at={stern:3.95,bow:-4.15,mastZ:-.92,mastY:1.02,mastTop:11.1,boomY:1.74,boomL:3.55,gooZ:-.84,E:3.42,P0:1.84,P1:10.92,jibTack:[0,1.05,-3.98],jibHead:[0,9.35,-1.02],J:2.96,chain:[1.13,.84,-.5],spY:6.15,rudZ:3.78,travZ:1.72,travY:.5,spHead:[0,10.3,-1.08],poleY:1.95,poleZ:-1.02,poleL:3.05},_d=[[0,1.05],[.08,1.13],[.2,1.24],[.35,1.3],[.48,1.27],[.6,1.15],[.72,.92],[.82,.66],[.9,.41],[.96,.19],[1,.03]],Nx=[[0,.75],[.3,.755],[.6,.82],[1,.985]],zx=[[0,-.03],[.15,-.15],[.4,-.27],[.65,-.25],[.85,-.13],[1,.02]],yd=n=>et(at.stern,at.bow,n),Be=n=>tt((at.stern-n)/(at.stern-at.bow),0,1),ln=n=>{let t=0;for(let e of[-.03,0,.03])t+=an(_d,tt(n+e,0,1));return n>.97||n<.03?an(_d,n):t/3},Pe=n=>an(Nx,n)+0;function el(n,t,e){let i=ln(n),s=Pe(n),r=an(zx,n),a=de(.55,1,n),o=t*Math.PI/2,l=i*et(Math.pow(Math.sin(o),.74),Math.pow(Math.sin(o),1.12),a)*(1-.035*(1-t)*(1-a)),c=r+(s-r)*et(1-Math.pow(Math.cos(o),.92),1-Math.pow(Math.cos(o),1.02),a),h=Math.pow(n,9)*.3*(1-tt((c-r)/(s-r),0,1));return[e*l,c,yd(n)+h]}var Ze=.76,on=.3,Re=.56,hs=n=>n>Re?Ze:n>-2.12?et(.8,.4,Math.pow((Re-n)/(Re+2.12),1.35)):0,Js=n=>n>Re?0:.37*Math.pow(tt((n+2.16)/(Re+2.16),0,1),.62),Di=(n,t)=>{let e=Math.max(.05,ln(t));return Pe(t)+.045*(1-n*n/(e*e))},cn=(n,t)=>Di(n,Be(t));function Yc(n){let t=new di,e=n?.5:1,i=r=>Math.max(3,Math.round(r*e));for(let r of[1,-1])t.zone(1,.16,0),t.grid((a,o)=>el(Math.pow(a,.9),o,r),i(46),i(16),{flip:r<0});{t.zone(1,.22);let r=0,a=[];for(let o=0;o<=14;o++)a.push(el(r,o/14,1));for(let o of[1,-1]){let l=c=>c<on?0:Ze-.05+.07*Math.pow(tt((c-on)/(Pe(0)-on),0,1),2);t.grid((c,h)=>{let d=Math.min(13,Math.floor(h*14)),u=h*14-d,f=a[d],p=a[d+1],x=et(f[0],p[0],u),m=et(f[1],p[1],u),g=Math.min(x,l(m));return[o*et(g,x,c),m,at.stern+.001+(m>on?.1*(m-on)*(1-c)*0:0)]},4,14,{flip:o<0})}}{for(let r of[1,-1])t.zone(5,.82),t.grid((a,o)=>{let l=et(at.stern,at.bow+.02,o),c=Be(l),h=ln(c)-.035,d=Math.min(hs(l),h),u=et(d,h,a);return[r*u,Di(u,c)-.004,l]},5,i(54),{flip:r<0});for(let r of[1,-1]){t.zone(1,.3);let a=[];for(let o=0;o<=i(34);o++){let l=o/i(34),c=yd(l),h=ln(l);a.push([r*(h-.02),Pe(l)+.012,c])}if(t.tube(a,.026,n?5:8),!n){t.color("#b9bdc2",.35,.9);let o=a.slice(6,33).map(l=>[l[0]-r*.028,l[1]+.034,l[2]]);t.tube(o,.011,6)}}}{t.zone(5,.85),t.grid((a,o)=>[et(-Ze+.04,Ze-.04,a),on+.012*Math.cos((a-.5)*3),et(at.stern-.01,Re,o)],4,8,{flip:!1}),t.zone(1,.34);for(let a of[1,-1])t.grid((o,l)=>{let c=et(at.stern,Re,o),h=Di(Ze,Be(c)),d=et(on-.01,h+.008,l),u=Ze-.05+.05*Math.pow(l,2.2);return[a*u,d,c]},10,5,{flip:a>0}),n||t.tube([[a*Ze,Di(Ze,0)+.006,at.stern],[a*Ze,Di(Ze,Be(2))+.012,2.1],[a*Ze,Di(Ze,Be(Re))+.012,Re+.02]],.02,7);if(!n){t.color("#e9ebee",.5),t.box(0,on+.035,2.55,.06,.05,1.5,.015),t.color("#8e9399",.8);for(let a=0;a<4;a++)t.box(0,on+.016,.95+a*.78,1.38,.004,.012,.001)}t.zone(1,.3);let r=a=>{let o=hs(Re),l=tt(Math.abs(a)/o,0,1);return Di(a,Be(Re))+Js(Re)*Math.pow(1-Math.pow(l,3.2),.42)};t.grid((a,o)=>{let l=et(-Ze,Ze,a);return[l,et(on-.02,Math.max(Di(Ze,Be(Re)),r(tt(l,-hs(Re),hs(Re)))),o),Re]},18,5,{flip:!1}),t.color("#0d1117",.12),t.box(0,.8,Re+.012,.56,.46,.02,.05),t.color("#d9dde1",.4);for(let a of[1,-1])t.box(a*.295,.8,Re+.02,.03,.5,.03,.01);if(t.box(0,.555,Re+.02,.62,.03,.035,.01),!n)for(let a of[1,-1])t.color("#14181d",.3),t.box(a*.485,.9,Re+.02,.16,.13,.035,.015),t.zone(7,.3),t.box(a*.485,.902,Re+.039,.13,.095,.004,.002)}{t.zone(1,.26),t.grid((l,c)=>{let h=et(Re,-2.13,c),d=hs(h),u=Be(h),f=et(-1,1,l),p=Math.sign(f)*Math.pow(Math.abs(f),.8),x=d*p;return[x,Di(x,u)+Js(h)*Math.pow(Math.max(0,1-Math.pow(Math.abs(p),3.2)),.42),h]},i(26),i(24),{flip:!1});let r=(l,c)=>{let h=hs(l)*c;return[h,Di(h,Be(l))+Js(l)*Math.pow(Math.max(0,1-Math.pow(c,3.2)),.42)]};for(let l of[1,-1])t.color("#0b1016",.06,.1),t.grid((c,h)=>{let d=et(.34,-1.5,c),u=Math.pow(Math.sin(Math.PI*tt(c*.94+.06,0,1)),.45),f=et(.9965,et(.992,.945,u),h),p=r(d,f);return[l*(p[0]+.006),p[1]+.003,d]},i(18),4,{flip:l<0});let a=l=>Di(0,Be(l))+Js(l);t.color("#10151b",.08,.1);let o=-1.52;if(t.box(0,a(o)+.022,o,.46,.035,.46,.015,[-.155,0,0]),!n){t.color("#c9cdd2",.35,.7);for(let l of[1,-1])t.box(l*.24,a(o)+.02,o,.018,.03,.5,.006,[-.155,0,0]),t.box(l*.33,a(0)+.012,.05,.022,.025,.95,.008,[-.05,0,0])}t.color("#151b22",.1,.1),t.box(0,a(.22)+.02,.24,.6,.03,.58,.015,[-.055,0,0])}if(t.part(2),t.zone(1,.3),t.grid((r,a)=>{let o=r*Math.PI*2,l=et(.62,-1.15,a),c=et(.3,.2,a),h=.036*(1-.4*a),d=Math.cos(o);return[Math.sin(o)*h*(1+d*.35),l,at.stern+.12+c*.5-d*c*.5]},12,5,{wrapU:!0,flip:!0}),t.color("#c4c8cc",.3,.9),t.box(0,.5,at.stern+.06,.09,.26,.13,.02),t.color("#16191d",.35,.2),t.tube([[0,.66,at.stern+.14],[0,.7,at.stern-.15],[0,.74,at.stern-.7],[0,.78,at.stern-1.22]],r=>.024-.006*r,9),n||(t.color("#2a2f35",.7),t.cyl([0,.775,at.stern-1],[0,.785,at.stern-1.24],.021,.021,9)),t.part(0),!n){t.color("#14171b",.4,.3),t.box(0,at.travY-.02,at.travZ,Ze*2-.1,.05,.06,.012),t.color("#4b5057",.3,.8),t.box(0,at.travY+.012,at.travZ,Ze*2-.16,.018,.028,.004),t.color("#111418",.35,.3),t.box(0,at.travY+.045,at.travZ,.11,.05,.08,.012),t.cyl([-.02,at.travY+.11,at.travZ],[.02,at.travY+.11,at.travZ],.042,.042,12);for(let r of[1,-1])t.box(r*.66,at.travY+.02,at.travZ,.05,.06,.1,.01)}{let r=(a,o,l,c)=>{t.color("#15181c",.38,.35),t.lathe([[0,0],[.078,0],[.08,.012],[.066,.03],[.056,.075],[.06,.112],[.072,.125]].map(h=>[h[0]*c,h[1]*c]),[a,o,l],n?8:16),t.color("#d7dadd",.16,1),t.lathe([[.072,.125],[.07,.136],[.045,.142],[0,.142]].map(h=>[h[0]*c,h[1]*c]),[a,o,l],n?8:16)};for(let a of[1,-1])r(a*.93,cn(.93,1.3)-.004,1.3,1.05),n||(r(a*.92,cn(.92,2.35)-.004,2.35,.85),r(a*.48,cn(.48,.1)+Js(.1)*.86,.1,.72))}if(!n){let r=(o,l)=>{let c=Math.max(.05,hs(l)),h=Math.min(.999,Math.abs(o)/c);return Di(o,Be(l))+Js(l)*Math.pow(1-Math.pow(h,3.2),.42)},a=["#c62828","#1c4fa0","#1d7a4a","#d8dadd"];for(let o of[1,-1]){for(let l=0;l<4;l++){let c=o*(.1+l*.022),h=o*(.3+l*.045),d=[[c,r(c,-.8)+.02,-.8],[o*(.2+l*.035),r(o*(.2+l*.035),-.62)+.016,-.62],[h,r(h,-.35)+.014,-.35],[h,r(h,.28)+.014,.28],[h,r(h,.46)+.016,.46]];t.color(a[(l+(o>0?0:2))%4],.85),t.tube(d,.0075,5,{caps:!1})}t.color("#0f1215",.45),t.box(o*.368,r(.368,.3)+.028,.3,.2,.045,.12,.012),t.color("#24292f",.4);for(let l=0;l<4;l++)t.box(o*(.3+l*.045),r(.36,.3)+.058,.33,.03,.02,.09,.005);t.color("#0f1215",.45),t.box(o*.29,r(.29,-.36)+.022,-.36,.16,.035,.06,.01)}for(let o of[1,-1])t.color("#3b4047",.35,.7),t.box(o*.86,cn(.86,-.05)+.012,-.05,.035,.018,.8,.004),t.color("#111418",.4),t.box(o*.86,cn(.86,-.05)+.045,-.1,.05,.06,.09,.01),t.color("#d8dadd",.85),t.tube([[o*.86,cn(.86,0)+.06,-.05],[o*.9,cn(.9,.6)+.04,.6],[o*.93,cn(.93,1.25)+.06,1.25]],.0075,5,{caps:!1})}{t.color("#d3d7da",.2,1);let r=[2.75,1.25,-.35,-1.85],a=[],o=[];for(let c of[1,-1]){let h=[],d=[];for(let g of r){let _=Be(g),w=c*(ln(_)-.05),y=Pe(_);n||t.cyl([w,y,g],[w+c*.02,y+.58,g],.011,.009,6),h.push([w+c*.02,y+.575,g]),d.push([w+c*.012,y+.31,g])}let u=-3.05,f=Be(u),p=c*(ln(f)-.04),x=Pe(f);h.push([p,x+.56,u]),d.push([p,x+.3,u]);let m=c*(ln(0)-.06);if(h.unshift([m,Pe(0)+.56,at.stern-.08]),d.unshift([m,Pe(0)+.3,at.stern-.08]),t.tube(h,n?.012:.0055,n?3:5,{caps:!1}),n||t.tube(d,.0055,5,{caps:!1}),!n){t.cyl([m,Pe(0),at.stern-.08],[m,Pe(0)+.57,at.stern-.08],.012,.012,7);let g=c*(ln(Be(3.1))-.06);t.cyl([g,Pe(Be(3.1)),3.1],[g,Pe(Be(3.1))+.57,3.1],.012,.012,7),t.tube([[g,Pe(0)+.57,3.1],[m,Pe(0)+.57,at.stern-.16],[m,Pe(0)+.56,at.stern-.06],[c*.62,Pe(0)+.56,at.stern-.02]],.0125,7),t.cyl([c*.62,Pe(0)+.02,at.stern-.04],[c*.62,Pe(0)+.565,at.stern-.02],.0115,.0115,7)}}let l=[];for(let c=0;c<=16;c++){let h=et(-1,1,c/16),d=et(-4.28,-3.05,Math.pow(Math.abs(h),1.7)),u=Be(Math.max(d,-4.1)),f=Math.sign(h)*Math.max((ln(u)-.02)*Math.pow(Math.abs(h),.35),Math.abs(h)*.2);l.push([f,Pe(u)+.57+.03*(1-h*h),d])}if(t.tube(l,n?.02:.014,n?4:8),!n)for(let c of[1,-1])for(let h of[-3.05,-3.8]){let d=Be(h),u=c*(ln(d)-.035);t.cyl([u,Pe(d),h],[u*1.02,Pe(d)+.575,h-.1*(h<-3.5?1:0)],.013,.013,7)}}{let r=at.mastZ;t.color("#17191c",.28,.25),t.tube([[0,at.mastY,r],[0,4,r-.02],[0,7.5,r-.05],[0,at.mastTop,r-.02]].flatMap((c,h,d)=>h?[c]:[c]),c=>et(.068,.04,Math.pow(c,1.5)),n?6:12,{sy:1.4}),n||(t.color("#aeb3b8",.35,.8),t.box(0,at.mastY+.03,r,.24,.05,.3,.02),t.color("#3a3f45",.4,.5),t.box(0,6.2,r+.075,.02,8.7,.02,.003)),t.color("#17191c",.3,.25);for(let c of[1,-1])t.tube([[c*.04,at.spY,r],[c*.5,at.spY+.06,r+.17],[c*.95,at.spY+.1,r+.34]],h=>et(.026,.014,h),n?4:8,{sy:.5});t.color("#c9ced3",.3,.9);let a=n?.014:.0065,o=at.chain,l=n?3:5;for(let c of[1,-1])t.tube([[c*o[0],o[1],o[2]],[c*.95,at.spY+.1,r+.34],[c*.05,10.2,r]],a,l,{caps:!1}),n||(t.tube([[c*(o[0]-.06),o[1],o[2]+.06],[c*.05,at.spY-.05,r]],a*.9,l,{caps:!1}),t.color("#8d9298",.3,.9),t.cyl([c*o[0],o[1]-.06,o[2]],[c*(o[0]-.01),o[1]+.22,o[2]],.012,.012,6),t.color("#c9ced3",.3,.9));if(t.tube([[0,1,-4.05],[0,9.42,at.mastZ-.06]],a*1.1,l,{caps:!1}),t.tube([[0,at.mastTop-.06,r+.05],[0,.8,at.stern-.02]],a*.9,l,{caps:!1}),!n){t.color("#15181b",.4),t.box(0,at.mastTop+0,r+.02,.06,.05,.3,.01),t.cyl([0,at.mastTop,r-.1],[0,at.mastTop+.26,r-.1],.005,.005,5),t.part(5),t.color("#e02020",.5);let c=at.mastTop+.26,h=r-.1;t.cyl([0,c,h+.16],[0,c,h-.2],.005,.005,5),t.quad([-.001,c-.035,h+.1],[-.001,c+.035,h+.1],[-.001,c+.055,h+.24],[-.001,c-.055,h+.24]),t.quad([.001,c-.035,h+.1],[.001,c-.055,h+.24],[.001,c+.055,h+.24],[.001,c+.035,h+.1]),t.part(0)}}{t.part(1),t.color("#17191c",.3,.2);let r=at.boomY,a=at.gooZ+.06;t.tube([[0,r,a],[0,r+.015,a+at.boomL*.5],[0,r+.03,a+at.boomL]],.056,n?6:12,{sy:1.35}),t.color("#e6e8ea",.4),t.box(0,r+.03,a+at.boomL+.012,.1,.15,.03,.015),n||(t.color("#3a3f45",.4,.5),t.box(0,r+.095,a+at.boomL*.5,.02,.02,at.boomL*.96,.004),t.color("#101317",.4,.3),t.box(0,r-.1,a+2.56,.04,.07,.06,.01),t.cyl([-.018,r-.14,a+2.56],[.018,r-.14,a+2.56],.036,.036,12),t.color("#a9aeb3",.35,.8),t.box(0,r-.06,a+1,.05,.05,.12,.01)),t.color("#8f959b",.35,.7),t.tube([[0,at.mastY+.16,at.mastZ+.1],[0,r-.07,a+1]],n?.018:.02,n?4:8),t.part(0)}if(!n){t.part(7);let r=1.62,a=.62,o=.36;[["#cd2a3e",2],["#ffffff",1],["#436f4d",0]].forEach(([l,c])=>{t.color(l,.8),t.grid((h,d)=>[0,r+o*(c+d)/3,3.72+a*h],8,1,{uv:(h,d)=>[h,d,0]}),t.grid((h,d)=>[0,r+o*(c+d)/3,3.72+a*h],8,1,{uv:(h,d)=>[h,d,0],flip:!0})}),t.part(0)}for(let r of[1,-1]){t.zone(6,.22);let a=1.35,o=-.95;t.grid((l,c)=>{let h=r>0?et(a,o,l):et(o,a,l),d=Be(h),u=et(.3,.67,c),f=.8;for(let x=0;x<14;x++){let m=el(d,f,1);f=tt(f+(u-m[1])*.9,.3,1)}let p=el(d,f,1);return[r*(p[0]+.006),p[1],h]},14,4,{uv:(l,c)=>[l,c,1],flip:!1})}let s=t.build();return s.userData.tris=t.tris,s}var il=z,nl=class{constructor(t,e,i){this.b=e,this.n=i;let s=this.N=i*9,r=new Qn(1,1,1,6,1,!0);r.translate(0,.5,0),this.mat=new vi({roughness:.85,metalness:0}),this.m=new Ci(r,this.mat,s),this.m.frustumCulled=!1,this.m.castShadow=!1,this.m.receiveShadow=!!t.Q.shadow,this.m.count=0,this.m.renderOrder=-19;let a=new Vt(1,1,1);for(let o=0;o<s;o++)this.m.setColorAt(o,a);this.c={sz:new Vt(...di.col("#e9e4d6")),j:new Vt(...di.col("#2f6fd0")),l:new Vt(...di.col("#c9483a"))},this.M=new Wt,this.a=new il,this.d=new il,this.q=new We,this.up=new il(0,1,0),this.s=new il}seg(t,e,i,s,r){if(this.k>=this.N)return;let a=this.a.set(e[0],e[1],e[2]).applyMatrix4(t.vis.m),o=this.d.set(i[0],i[1],i[2]).applyMatrix4(t.vis.m).sub(a),l=o.length();l<.01||(o.divideScalar(l),this.q.setFromUnitVectors(this.up,o),this.M.compose(a,this.q,this.s.set(s,l,s)),this.m.setMatrixAt(this.k,this.M),this.m.setColorAt(this.k,r),this.k++)}update(t){this.k=0;let e=0;for(let i of t){let s=this.b[i],r=s.vis;if(e>=this.n||s.cd>42)break;if((r.fade||0)>.05)continue;e++;let a=this.c;{let m=Math.sin(s.boom),g=Math.cos(s.boom),_=-m*2.62,w=at.gooZ+g*2.62,y=at.boomY-.14;for(let S of[-1,1])this.seg(s,[S*.022,at.travY+.11,at.travZ],[_+g*S*.02,y,w+m*S*.02],.0062,a.sz)}let o=r.jh,l=(at.J+.05)*(.3+.7*o),c=r.ja,h=at.jibTack,d=h[0]-Math.sin(c)*l,u=h[2]+Math.cos(c)*l,f=h[1]+.16,p=[d,f,u];if(o>.25){let x=-Math.sign(r.cs||1),m=cn(.86,-.05)+.09;this.seg(s,p,[x*.86,m,-.1],.0068,a.j),this.seg(s,p,[-x*.1,1.32,at.mastZ-.24],.0064,a.l),this.seg(s,[-x*.1,1.32,at.mastZ-.24],[-x*.52,1.14,-.62],.0064,a.l),this.seg(s,[-x*.52,1.14,-.62],[-x*.86,m,-.1],.0064,a.l)}}this.m.count=this.k,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}free(){this.m.geometry.dispose(),this.mat.dispose(),this.m.dispose()}};var hn=n=>{let t=String(n);return/[.e]/.test(t)?t:t+"."},Ux="vec3 rY(vec3 p,vec3 o,float a){p-=o;float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+o;} vec3 rN(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}",Md=`attribute vec3 aC; attribute vec4 aM; attribute vec3 aU; attribute vec4 iA; attribute vec4 iD; attribute vec3 iC1,iC2,iC3; varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform float uT; ${Ux}
vec3 hP(vec3 p,out float a){ a=0.; float k=aM.w; if(k>.5&&k<1.5){a=-iA.x; return rY(p,vec3(0.,0.,${hn(at.gooZ)}),a);} if(k>1.5&&k<2.5){a=iA.y; return rY(p,vec3(0.,0.,${hn(at.stern+.1)}),a);} if(k>4.5&&k<5.5){a=-iA.z; return rY(p,vec3(0.,0.,${hn(at.mastZ-.1)}),a);} if(k>6.5&&k<7.5){a=-iA.z; float u=aU.x; p.x+=(sin(u*7.-uT*9.+iA.w)*.07+sin(u*12.-uT*15.)*.03)*u; p.y-=u*u*.10; return rY(p,vec3(0.,0.,3.72),a);} return p; }`,sl=(n,t,e,i,s,r,a)=>{if(Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+e),i&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",i)),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",s),r&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+r)),a)for(let[o,l]of a)n.fragmentShader.includes(o)||console.warn("hiányzó árnyaló-részlet",o),n.fragmentShader=n.fragmentShader.replace(o,l)},bd=`attribute vec4 iS,iJ,iD; attribute vec3 iC1,iC2; varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; uniform float uT; varying float vFl;
vec3 dA(float a){return vec3(-sin(a),0.,cos(a));} vec3 nA(float a){return vec3(-cos(a),0.,-sin(a));}
float flut(float u,float v,float s,float w){ float t=uT*(5.5+w*.42); return sin(u*6.2-t+v*4.+s)*.62+sin(u*11.5-t*1.63+v*8.3+s*1.7)*.30+sin(u*19.-t*2.3-v*13.+s*2.9)*.13; }`,Fx=`vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,fl=iS.z,w=iS.w; float y=mix(${hn(at.P0)},${hn(at.P1)},v); float c=${hn(at.E)}*((1.-pow(v,1.05))*.905+.095)+.44*sin(3.1416*pow(v,.9))*(1.-.1*v); float dn=smoothstep(.9,1.35,abs(iS.x));
  float a=iS.x+cs*(.10+.20*dn+.05*clamp(w*.08,0.,1.))*pow(v,1.35)*2.1; vec3 o=vec3(0.,y,${hn(at.gooZ-0)}-.05*sin(3.1416*v)); float ft=mix(.22,1.,smoothstep(0.,.09,v)); float d=(.088+.052*sin(3.1416*v)+.02*dn)*clamp(w*.16,.25,1.)*(1.-.55*fl)*c*ft; float f=4.*u*(1.-u)*(1.+.46*(1.-2.*u));
  float bt=.012*w*.12*sin(uT*7.+v*11.)*pow(u,3.); float A=fl*pow(u,1.25)*(.34-.10*v)*ft+.006*u; vec3 p=o+dA(a)*(u*c*(1.-.05*fl))+nA(a)*(cs*d*f+A*flut(u,v,iJ.w,w)+bt*cs); p.y+=u*.05*(1.-v); return p; }`,kx=`vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,h=iJ.y,fl=iJ.z,w=iS.w; vec3 T=vec3(${at.jibTack.map(hn)}),H=vec3(${at.jibHead.map(hn)}); float vv=v*h; vec3 o=mix(T,H,vv); float c=${hn(at.J)}*(1.-v)*(1.-.035*sin(3.1416*v))+.05; c*=mix(.30,1.,h); float a=iJ.x+cs*.30*pow(v,1.25)*(1.+fl*.4); vec3 n=nA(a); float d=(.105+.03*sin(3.1416*v))*clamp(w*.16,.25,1.)*(1.-.6*fl)*c; float f=4.*u*(1.-u)*(1.+.42*(1.-2.*u));
  float dr=1.-h; float A=(fl*.42+dr*.35)*pow(u,1.1)*(1.-.35*v)+.006*u; o+=n*cs*.09*sin(3.1416*v)*(1.-dr); vec3 p=o+dA(a)*(u*c)+n*(cs*d*f+A*flut(u,v,iJ.w+3.,w)); p.y+=u*.16*(1.-v)+dr*(sin(v*23.+u*3.)*.07-.25*v*u); return p; }`,Ox="vec3 transformed=pP;",Sd="vec2 q0=uv; vec3 pP=sP(q0); float e=.012; vec3 du=sP(q0+vec2(e,0.))-sP(q0-vec2(e,0.)),dv=sP(q0+vec2(0.,e))-sP(q0-vec2(0.,e)); vec3 objectNormal=normalize(cross(du,dv)); vQ=q0; vC1=iC1; vC2=iC2; vDD=iD; vFl=iS.z;",Td=`
#ifdef SIMA
#define FADEOUT(k) diffuseColor.a=1.-k;
#else
#define FADEOUT(k) if(k>by4(gl_FragCoord.xy)) discard;
#endif
float by4(vec2 p){vec2 q=mod(floor(p),4.);float a=mod(q.x+q.y*2.,4.);return (mod(q.x*2.+q.y*3.+floor(a*.5),4.)*4.+mod(q.x+q.y*2.,4.)+.5)/16.;}`,Bx=Td+`varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; varying float vFl; uniform sampler2D uAtl; uniform float uTr,uNightK,uT; 
float ln(float x,float c,float w){float f=fwidth(x)+1e-5;return 1.-smoothstep(w,w+f*1.2,abs(x-c));}
vec4 dc(vec2 q,vec4 r,vec2 o,vec2 s){ vec2 t=(q-r.xy)/(r.zw-r.xy); if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return vec4(0.); if(!gl_FrontFacing) t.x=1.-t.x; return texture2D(uAtl,vDD.xy+(o+vec2(t.x,1.-t.y)*s)*vDD.z); }`,Hx=`FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y-q.x*.035,y,.0011)*.17; } for(int k=0;k<4;k++){ float y=.17+float(k)*.205; float len=.42+.10*float(k); float yy=q.y+q.x*.03; float in1=smoothstep(1.-len-.01,1.-len,q.x); shd-=ln(yy,y,.0042)*in1*.10; shd-=(ln(yy,y+.0055,.0008)+ln(yy,y-.0055,.0008))*in1*.20; } for(int k=0;k<3;k++){ float y=.34+float(k)*.22; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0011)*step(.04,q.x)*step(q.x,.93)*.55); }
 vec2 cr=q*vec2(1.,2.6); float pc=min(min(length(cr),length(cr-vec2(1.,0.))),length((q-vec2(.4,1.))*vec2(.6,3.2))); float rg=1.-smoothstep(.17,.172,pc); shd-=rg*.05+ln(pc,.172,.0016)*.16+ln(pc,.115,.0012)*rg*.12; shd-=(ln(q.x,.012,.004)+ln(q.x,.986,.003))*.14; cc=mix(cc,vC2,smoothstep(.862,.8635,q.y));
 vec4 nd=dc(q,vec4(.14,.545,.80,.645),vec2(0.,.28),vec2(.5,.22)); cc=mix(cc,nd.rgb,nd.a*.96); vec4 bd=dc(q,vec4(.20,.240,.70,.392),vec2(0.,.5),vec2(.5,.5)); cc=mix(cc,bd.rgb,bd.a*.97); vec4 hd=dc(q,vec4(.10,.100,.84,.152),vec2(0.,.0),vec2(1.,.20)); cc=mix(cc,mix(hd.rgb,vC2,1.),hd.a*.95); diffuseColor.rgb=cc*shd;`,Vx="FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y+q.x*.05,y,.0013)*.15; } for(int k=0;k<2;k++){ float y=.33+float(k)*.27; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0012)*step(.06,q.x)*step(q.x,.9)*.5); } vec2 cr=q*vec2(1.,2.6); float pc=min(length(cr),length(cr-vec2(1.,0.))); float rg=1.-smoothstep(.2,.202,pc); shd-=rg*.05+ln(pc,.202,.0016)*.15; shd-=(ln(q.x,.012,.005)+ln(q.x,.985,.004))*.12; /* áramlásjelző szálak: simán hátrafelé, élesedéskor felkapja őket a szél */ for(int k=0;k<3;k++){ float fk=float(k),x=(q.x-.15)/.14; if(x>0.&&x<1.){ float up=vFl*(1.5+.7*sin(uT*8.5+fk*2.1))+.10*sin(uT*7.+fk*1.9+x*4.)*x; float yy=.27+fk*.19+x*.034*up-x*.004; cc=mix(cc,gl_FrontFacing?vec3(.72,.03,.03):vec3(.02,.42,.10),ln(q.y,yy,.0013)); } } diffuseColor.rgb=cc*shd;",Gx=`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 Ld=directionalLights[0].direction; float tl=max(dot(-normal,Ld),0.); float sT=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 { DirectionalLightShadow ds=directionalLightShadows[0]; sT=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,vDirectionalShadowCoord[0]):1.; }
#endif
 vec3 tc=diffuseColor.rgb; tc=tc*mix(vec3(1.),tc,.45); reflectedLight.directDiffuse+=tc*directionalLights[0].color*(.75*tl+.10)*uTr*sT*.3183; }
#endif
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.86,.66)*uNightK*mix(.085,.018,vQ.y);`;function wd(n,t,e){let i=n==="main"?Fx:kx,s=n==="main"?Hx:Vx,r=new vi({roughness:.72,metalness:0,side:Ce,envMapIntensity:.8});e&&(r.alphaToCoverage=!0,r.defines={...r.defines,SIMA:1}),r.onBeforeCompile=o=>sl(o,t,bd+i,n==="main"?Sd:Sd.replace("vFl=iS.z","vFl=iJ.z"),Ox,Bx,[["#include <color_fragment>",`#include <color_fragment>
`+s],["#include <lights_fragment_end>",Gx]]),r.customProgramCacheKey=()=>"sail-"+n;let a=new ts({side:Ce});return a.onBeforeCompile=o=>sl(o,t,bd+i,null,"vQ=uv;vC1=iC1;vC2=iC2;vDD=iD;vFl=iS.z; vec3 transformed=sP(uv);"),a.customProgramCacheKey=()=>"sail-d-"+n,[r,a]}function Wx(n,t){let e=new vi({roughness:.4,metalness:0,envMapIntensity:1});t&&(e.alphaToCoverage=!0,e.defines={...e.defines,SIMA:1}),e.onBeforeCompile=s=>sl(s,n,Md,"float hA; vec3 hp=hP(position,hA); vec3 objectNormal=rN(normal,hA); vL=position; vM=aM; vU=aU; vC=aM.z>.5&&aM.z<1.5||aM.z>5.5&&aM.z<6.5?iC1:aC; vC2=iC2; vC3=iC3; vD=iD;","vec3 transformed=hp;",`varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform sampler2D uAtl; uniform float uNightK; ${Td} float bnd(float x,float a,float b){float f=fwidth(x)+1e-5;return smoothstep(a-f,a+f,x)*(1.-smoothstep(b-f,b+f,x));}`,[["#include <color_fragment>",`#include <color_fragment>
      FADEOUT(vD.w) vec3 cc=vC; float z=floor(vM.z+.5); float em=0.; if(z==1.&&vL.y<.34){ cc=mix(cc,vC2,bnd(vL.y,.105,.172)); cc=mix(cc,vC3,bnd(vL.y,.192,.216)); cc=mix(vec3(.03,.045,.08),cc,smoothstep(.018,.030,vL.y)); }
      if(z==5.){ float dd=length(vViewPosition); float gr=sin(vL.x*260.)*sin(vL.z*260.); cc=vec3(.50,.52,.545)*(1.+gr*.10*(1.-smoothstep(3.,14.,dd))); }
      if(z==6.){ vec4 t=texture2D(uAtl,vD.xy+vec2(vU.x,(1.-vU.y)*.20)*vD.z); cc=mix(cc,t.rgb,t.a); if(vL.y<.34) cc=mix(cc,vC,0.); }
      if(z==7.){ cc=vec3(.01,.02,.03); em=.55*step(.5,fract(vL.y*31.+.1))*step(.25,fract(vL.x*24.)); }
      diffuseColor.rgb=cc;`],["#include <roughnessmap_fragment>","float roughnessFactor=vM.x;"],["#include <metalnessmap_fragment>","float metalnessFactor=vM.y;"],["#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.25,.9,1.)*em*(.25+uNightK);`]]),e.customProgramCacheKey=()=>"hajotest";let i=new ts;return i.onBeforeCompile=s=>sl(s,n,Md,null,"float hA; vec3 transformed=hP(position,hA); vL=position;vM=aM;vU=aU;vC=aC;vC2=iC2;vC3=iC3;vD=iD;"),i.customProgramCacheKey=()=>"hajotest-d",[e,i]}function Ed(n,t,e){let i=e?2048:1024,s=i/4,r=document.createElement("canvas");r.width=r.height=i;let a=r.getContext("2d"),o="Manrope, 'Arial Black', Arial, sans-serif",l=(h,d,u,f)=>{do a.font=`${f} ${u}px ${o}`,u-=1;while(a.measureText(h).width>d&&u>8)};n.forEach((h,d)=>{let u=d%4*s,f=(d>>2)*s,p=s/512,x=y=>{let S=parseInt(y.slice(1),16);return(S>>16)*.3+(S>>8&255)*.59+(S&255)*.11},m=x(h.hull)>140?h.s1&&x(h.s1)<150?h.s1:"#12295c":"#ffffff";if(a.textAlign="center",a.textBaseline="middle",h.logo){let y=h.logo,S=92*p,M=S*y.width/y.height;a.drawImage(y,u+s/2-Math.min(M,490*p)/2,f+5*p,Math.min(M,490*p),Math.min(S,490*p*y.height/y.width))}else a.fillStyle=m,l(h.n,480*p,78*p,"italic 900"),a.fillText(h.n,u+s/2,f+53*p);a.fillStyle=h.numc||(x(h.main)>140?"#14233f":"#ffffff"),l(h.num,244*p,104*p,"900"),a.fillText(h.num,u+s/4,f+202*p);let g=u+128*p,_=f+384*p,w=116*p;h.face?(a.save(),a.beginPath(),a.arc(g,_,w,0,7),a.clip(),a.drawImage(h.face,g-w,_-w,w*2,w*2),a.restore(),a.lineWidth=11*p,a.strokeStyle="#ffffff",a.beginPath(),a.arc(g,_,w-5*p,0,7),a.stroke()):h.me||qx(a,g,_,w*.92,h,d)});let c=new Jn(r);return c.colorSpace=Fe,c.anisotropy=8,c.generateMipmaps=!0,c.minFilter=li,c.flipY=!1,c}function qx(n,t,e,i,s,r){n.save(),n.translate(t,e),n.fillStyle=s.mb,n.strokeStyle=s.mb,n.lineWidth=i*.13,n.lineCap="round",n.lineJoin="round";let a=o=>{n.beginPath(),o.forEach((l,c)=>c?n.lineTo(l[0]*i,l[1]*i):n.moveTo(l[0]*i,l[1]*i))};switch(r%8){case 0:a([[0,-1],[.24,-.3],[.95,-.3],[.38,.14],[.59,.85],[0,.42],[-.59,.85],[-.38,.14],[-.95,-.3],[-.24,-.3]]),n.closePath(),n.fill();break;case 1:n.beginPath(),n.moveTo(-i,-i*.1),n.quadraticCurveTo(-i*.4,-i*.8,0,0),n.quadraticCurveTo(i*.4,-i*.8,i,-i*.1),n.quadraticCurveTo(i*.4,-i*.3,0,i*.45),n.quadraticCurveTo(-i*.4,-i*.3,-i,-i*.1),n.fill();break;case 2:for(let o=0;o<3;o++){n.beginPath();for(let l=0;l<=20;l++){let c=(-1+l/10)*i,h=(o*.5-.5)*i+Math.sin(l/20*ue*1.5)*i*.16;l?n.lineTo(c,h):n.moveTo(c,h)}n.stroke()}break;case 3:a([[0,-1],[.8,0],[0,1],[-.8,0]]),n.closePath(),n.fill();break;case 4:a([[.15,-1],[-.55,.12],[-.05,.12],[-.2,1],[.6,-.25],[.08,-.25]]),n.closePath(),n.fill();break;case 5:n.beginPath(),n.arc(0,0,i*.8,0,7),n.stroke(),n.beginPath(),n.arc(0,0,i*.36,0,7),n.fill();break;case 6:a([[-.1,-1],[-.1,.7],[-.9,.7]]),n.closePath(),n.fill(),a([[.08,-.8],[.85,.7],[.08,.7]]),n.closePath(),n.fill();break;default:n.beginPath();for(let o=0;o<8;o++){let l=o/8*ue;n.moveTo(Math.cos(l)*i*.5,Math.sin(l)*i*.5),n.lineTo(Math.cos(l)*i,Math.sin(l)*i)}n.stroke(),n.beginPath(),n.arc(0,0,i*.42,0,7),n.fill()}n.restore()}var us=n=>di.col(n),rl=class{constructor(t,e,i){this.E=t,this.b=e;let s=this.N=e.length,r=t.Q;this.g=new ai,this.U={uT:{value:0},uAtl:{value:null},uTr:{value:.85},uNightK:{value:0}},this.setAtlas(i&&i.atlas),this.nNear=r.near;let a=Yc(!1),o=Yc(!0);this.triHi=a.userData.tris,this.triLo=o.userData.tris;let[l,c]=Wx(this.U,r.msaa>1),h=(w,y,S,M,v)=>{let b=w;v.forEach(([A,P])=>b.setAttribute(A,new oi(new Float32Array(M*P),P).setUsage(en)));let R=new Ci(b,y,M);return R.customDepthMaterial=S,R.frustumCulled=!1,R.castShadow=R.receiveShadow=!!r.shadow,R.instanceMatrix.setUsage(en),this.g.add(R),R},d=[["iA",4],["iD",4],["iC1",3],["iC2",3],["iC3",3]],u=[["iS",4],["iJ",4],["iD",4],["iC1",3],["iC2",3]];this.hi=h(a,l,c,s,d),this.lo=h(o,l,c,s,d),this.lo.castShadow=!1;let f=(w,y)=>{let S=new xi(1,1,w,y);return S.translate(.5,.5,0),S},p=r.lite,[x,m]=wd("main",this.U,r.msaa>1),[g,_]=wd("jib",this.U,r.msaa>1);this.main=h(f(p?12:20,p?18:30),x,m,s,u),this.jib=h(f(p?9:14,p?14:24),g,_,s,u);{let w=new di,y=.79,S=.8;w.quad([-S,y,3.96],[S,y,3.96],[S,y+.02,.5],[-S,y+.02,.5]),w.quad([-S,-.4,3.965],[S,-.4,3.965],[S,y,3.965],[-S,y,3.965]),this.lid=new Ci(w.build(),new zs({colorWrite:!1}),s),this.lid.frustumCulled=!1,this.lid.renderOrder=-15,this.g.add(this.lid),t.hideRefl.push(this.lid)}this.rp=new nl(t,e,p?2:6),this.g.add(this.rp.m);for(let w of[this.hi,this.lo,this.main,this.jib])w.renderOrder=-20;this.M=new Wt,this.q=new We,this.e=new gi(0,0,0,"YXZ"),this.v=new z,this.s1=new z(1,1,1),this.wv={},e.forEach((w,y)=>{let S=w.look;w.col={h:us(S.hull),s1:us(S.s1),s2:us(S.s2),main:us(S.main),mb:us(S.mb),jib:us(S.jib),sp:S.spin.map(us)},w.vis=Object.assign({cs:w.side,fl:0,jf:0,ja:.2,jh:1,y:0,pitch:0,roll:0,seed:y*2.37,k:0,m:new Wt,cell:[y%4/4,(y>>2)/4,.25,0]},{})})}setAtlas(t){t&&(this.U.uAtl.value&&this.U.uAtl.value.dispose(),this.U.uAtl.value=t)}anim(t,e,i){let s=t.vis,r=Math.abs(t.awa)/ct,a=this.E.water,o=t.side;s.cs=cs(s.cs,o,e*(Math.abs(s.cs)<.55?2:3.4));let l=1-Math.abs(s.cs),c=tt((29-r)/13,0,1)+t.ease*.85+l*.9;s.fl=Ne(s.fl,tt(c,0,1),6,e),s.jf=Ne(s.jf,tt((28-r)/11,0,1)+t.ease*.8+l*.9+(r>120?.35:0),6,e);let h=tt((r-19)*.78,8,58)*ct+t.ease*20*ct;s.ja=Ne(s.ja,t.side*h,4.2,e),s.jh=cs(s.jh,t.sp>.55?0:1,e*.8);let d=this.wv,u=Math.sin(t.h),f=-Math.cos(t.h),p=a.h(t.x+u*2.6,t.z+f*2.6,i),x=a.h(t.x-u*2.6,t.z-f*2.6,i),m=a.h(t.x+f*-1.1,t.z+u*1.1,i),g=a.h(t.x-f*-1.1,t.z-u*1.1,i),_=(p+x+m+g)/4,w=de(6.5,11,t.v);s.y=Ne(s.y,_*.82-.17-Math.abs(Math.sin(t.heel))*.42+w*.1,7,e),s.pitch=Ne(s.pitch,Math.atan2(p-x,5.2)*.8+w*.035-.012*tt(t.sp,0,1),6,e),s.roll=Ne(s.roll,-t.heel+Math.atan2(g-m,2.2)*.35+(t.sp>.7?Math.sin(i*1.35+s.seed)*.05:0),5,e)}update(t,e,i){let s=this.b,r=this.U;r.uT.value=e,r.uNightK.value=this.E.sky.st.night||0;let a=i.position,o=s.map((u,f)=>(this.anim(u,t,e),u.cd=Math.hypot(u.x-a.x,u.z-a.z,a.y-2),f)).sort((u,f)=>s[u].cd-s[f].cd),l=0,c=0,h=(u,f,p)=>{u.array[f*3]=p[0],u.array[f*3+1]=p[1],u.array[f*3+2]=p[2]},d=(u,f,p,x,m,g)=>{u.array[f*4]=p,u.array[f*4+1]=x,u.array[f*4+2]=m,u.array[f*4+3]=g};o.forEach((u,f)=>{let p=s[u],x=p.vis,m=p.col;this.e.set(x.pitch,-p.h,x.roll),this.q.setFromEuler(this.e),this.v.set(p.x,x.y,p.z),this.M.compose(this.v,this.q,this.s1),x.m.copy(this.M),this.lid.setMatrixAt(f,this.M);let g=f<this.nNear&&p.cd<95,_=g?this.hi:this.lo,w=g?l++:c++,y=_.geometry.attributes;_.setMatrixAt(w,this.M),d(y.iA,w,p.boom,p.rud*.52,p.awa,x.seed),d(y.iD,w,x.cell[0],x.cell[1],x.cell[2],x.fade||0),h(y.iC1,w,m.h),h(y.iC2,w,m.s1),h(y.iC3,w,m.s2);for(let S of[this.main,this.jib]){let M=S.geometry.attributes;S.setMatrixAt(f,this.M),d(M.iS,f,p.boom,x.cs,x.fl,p.aws),d(M.iJ,f,x.ja,x.jh,tt(x.jf,0,1),x.seed),d(M.iD,f,x.cell[0],x.cell[1],x.cell[2],x.fade||0),h(M.iC1,f,S===this.main?m.main:m.jib),h(M.iC2,f,m.mb)}}),this.rp.update(o),this.hi.count=l,this.lo.count=c,this.main.count=this.jib.count=s.length,this.ndraw=[l,c],this.lid.instanceMatrix.needsUpdate=!0;for(let u of[this.hi,this.lo,this.main,this.jib]){u.instanceMatrix.needsUpdate=!0;let f=u.geometry.attributes;for(let p in f)f[p].isInstancedBufferAttribute&&(f[p].needsUpdate=!0)}}free(){this.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose(),t.customDepthMaterial&&t.customDepthMaterial.dispose(),t.dispose&&t.dispose()}),this.U.uAtl.value&&this.U.uAtl.value.dispose()}};var ds=34,Zc=.32,al=class{constructor(t,e){this.E=t,this.b=e;let i=e.length,s=ds+1;this.H=e.map(d=>({p:[],t:0,x:d.x,z:d.z}));let r=i*3*s*2;this.pos=new Float32Array(r*3),this.at=new Float32Array(r*4),this.dir=new Float32Array(r*2);let a=[];for(let d=0;d<i*3;d++)for(let u=0;u<ds;u++){let f=(d*s+u)*2;a.push(f,f+1,f+2,f+1,f+3,f+2)}let o=this.g=new Ee;o.setAttribute("position",new Ge(this.pos,3).setUsage(en)),o.setAttribute("aK",new Ge(this.at,4).setUsage(en)),o.setAttribute("aN",new Ge(this.dir,2).setUsage(en)),o.setIndex(a),this.m=new ce({transparent:!0,depthTest:!1,depthWrite:!1,side:Ce,blending:ss,blendSrc:hi,blendDst:hi,blendSrcAlpha:hi,blendDstAlpha:hi,vertexShader:"attribute vec4 aK; attribute vec2 aN; varying vec4 vK; varying vec2 vN; void main(){vK=aK;vN=aN;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec4 vK; varying vec2 vN; void main(){ float s=vK.x,a=vK.y,k=vK.z,ty=vK.w; float e=1.-s*s; vec4 o=vec4(0.);
        if(ty<.5){ float f=exp(-a*5.2)*k; float cr=exp(-pow((s-.15)*2.6,2.)); o.r=cr*f*1.05*(1.-smoothstep(0.,.16,abs(s-.15)-.30)); float sl=-(s-.15)*exp(-pow((s-.15)*2.1,2.))*k*(1.-a)*exp(-a*1.7)*.62; o.ba=vN*sl; }
        else { float f=k*exp(-a*3.1); o.r=e*f*(.95-.35*abs(s))*smoothstep(0.,.02,a+.02); o.g=pow(e,.7)*k*pow(1.-a,1.4)*.95; float rp=sin(s*7.)*e*k*(1.-a)*.05; o.ba=vN*rp; }
        gl_FragColor=o; }`}),this.mesh=new le(o,this.m),this.mesh.frustumCulled=!1,t.wsc.add(this.mesh);let l=new xi(1,1);l.rotateX(-Math.PI/2),this.nk=i+14,l.setAttribute("aE",new oi(new Float32Array(this.nk*4),4)),this.hm=new ce({transparent:!0,depthTest:!1,depthWrite:!1,side:Ce,blending:ss,blendSrc:hi,blendDst:hi,blendSrcAlpha:hi,blendDstAlpha:hi,vertexShader:"attribute vec4 aE; varying vec2 vU; varying vec4 vE; void main(){vU=uv*2.-1.;vE=aE;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; varying vec4 vE; void main(){ vec2 u=vU; float k=vE.x; float r; if(vE.z<.5){ float bw=mix(1.,.28,smoothstep(-.1,1.,u.y)); r=length(vec2(u.x/(bw*.52+.0),u.y/.86)); } else r=length(u)/.62; float ring=smoothstep(1.32,1.02,r)*smoothstep(.55,.98,r); float f=ring*k*(vE.z<.5?mix(.45,1.35,smoothstep(-.2,.95,u.y)):1.); gl_FragColor=vec4(f,ring*.15,0.,0.); }"}),this.hull=new Ci(l,this.hm,this.nk),this.hull.frustumCulled=!1,t.wsc.add(this.hull),this.M=new Wt,this.Q=new We,this.up=new z(0,1,0);let c=this.np=t.Q.lite?160:420,h=new es;h.setAttribute("position",new ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]),this.pa=new oi(new Float32Array(c*4),4),this.pb=new oi(new Float32Array(c*4),4),h.setAttribute("aA",this.pa),h.setAttribute("aB",this.pb),h.instanceCount=c,this.sm=new ce({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uC:{value:new z(1,1,1)}},vertexShader:"attribute vec4 aA,aB; uniform float uT; varying vec2 vU; varying float vA; void main(){ float t=uT-aA.w,l=aB.w; float k=t/l; if(t<0.||k>1.){gl_Position=vec4(2.,2.,2.,1.);vU=vec2(0.);vA=0.;return;} vec3 p=aA.xyz+aB.xyz*t+vec3(0.,-4.9*t*t,0.); vec4 v=viewMatrix*vec4(p,1.); float s=(.028+.11*k)*(.7+.6*fract(aA.w*7.31)); v.xy+=position.xy*s; vU=position.xy; vA=(1.-k)*.62*smoothstep(0.,.08,k); gl_Position=projectionMatrix*v; }",fragmentShader:"varying vec2 vU; varying float vA; uniform vec3 uC; void main(){ float r=dot(vU,vU); if(r>1.) discard; gl_FragColor=vec4(uC,(1.-r)*vA); }"}),this.sp=new le(h,this.sm),this.sp.frustumCulled=!1,this.sp.renderOrder=30,t.sc.add(this.sp),t.hideRefl.push(this.sp),this.pi=0}spray(t,e,i,s,r,a,o,l){let c=this.pi=(this.pi+1)%this.np;this.pa.array.set([t,e,i,o],c*4),this.pb.array.set([s,r,a,l],c*4),this.pd=!0}reset(){this.H.forEach((t,e)=>{t.p.length=0,t.t=0})}update(t,e,i,s){let r=ds+1,a=this.E.sky.st,o=0,l=(d,u,f,p,x,m,g,_)=>{this.pos[o*3]=d,this.pos[o*3+1]=0,this.pos[o*3+2]=u,this.at[o*4]=f,this.at[o*4+1]=p,this.at[o*4+2]=x,this.at[o*4+3]=m,this.dir[o*2]=g,this.dir[o*2+1]=_,o++};this.b.forEach((d,u)=>{let f=this.H[u];f.t+=t,(!f.p.length||Math.hypot(d.x-f.p[0].x,d.z-f.p[0].z)>30)&&(f.p=[{x:d.x,z:d.z,h:d.h,v:d.v,t:e}]),f.t>Zc&&(f.t=0,f.p.unshift({x:d.x,z:d.z,h:d.h,v:Math.max(0,d.v),t:e}),f.p.length>ds&&(f.p.length=ds));let p=f.p,x=_=>_===0?{x:d.x,z:d.z,h:d.h,v:Math.max(0,d.v),t:e}:p[Math.min(_-1,p.length-1)],m=_=>tt((_-.8)/7,0,1.15);for(let _ of[-1,1])for(let w=0;w<r;w++){let y=x(w),S=tt((e-y.t)/(ds*Zc),0,1),M=Math.sin(y.h),v=-Math.cos(y.h),b=Math.cos(y.h),R=Math.sin(y.h),A=e-y.t,P=.35+A*(.62+y.v*.13),D=.55+A*.3,I=m(y.v),U=y.x+M*3.7,k=y.z+v*3.7,W=Math.cos(.62),B=Math.sin(.62),j=b*_*W+M*B*0,X=R*_*W;l(U+b*_*(P-D),k+R*_*(P-D),-1,S,I,0,j,X),l(U+b*_*(P+D),k+R*_*(P+D),1,S,I,0,j,X)}for(let _=0;_<r;_++){let w=x(_),y=tt((e-w.t)/(ds*Zc),0,1),S=Math.sin(w.h),M=-Math.cos(w.h),v=Math.cos(w.h),b=Math.sin(w.h),R=e-w.t,A=.95+R*.14,P=m(w.v)*.95,D=w.x-S*3.2,I=w.z-M*3.2;l(D-v*A,I-b*A,-1,y,P,1,v,b),l(D+v*A,I+b*A,1,y,P,1,v,b)}this.Q.setFromAxisAngle(this.up,-d.h),this.M.compose(new z(d.x,0,d.z),this.Q,new z(5.6,1,10.4)),this.hull.setMatrixAt(u,this.M);let g=this.hull.geometry.attributes.aE.array;if(g[u*4]=.16+m(d.v)*.62,g[u*4+2]=0,d.cd<70&&d.v>3.6&&d.vis){let _=(d.v-3.4)*.5+Math.max(0,d.vis.pitch*-14);for(d._sp=(d._sp||0)+t*_*(this.E.Q.lite?5:14);d._sp>1;){d._sp--;let w=Math.random()<.5+d.side*.12?-1:1,y=Math.sin(d.h),S=-Math.cos(d.h),M=Math.cos(d.h),v=Math.sin(d.h),b=3.6-Math.random()*1.2,R=.3+Math.random()*.25,A=1.1+Math.random()*1.5;this.spray(d.x+y*b+M*w*R,.1+Math.random()*.15,d.z+S*b+v*w*R,M*w*A+y*d.v*.55,1.1+Math.random()*(1.1+d.v*.12),v*w*A+S*d.v*.55,e,.45+Math.random()*.5)}}});let c=this.b.length;(i||[]).forEach(d=>{if(c>=this.nk)return;let u=d.k==="kerulo"?4.2:2.4;this.M.makeScale(u,1,u),this.M.setPosition(d.x,0,d.z),this.hull.setMatrixAt(c,this.M);let f=this.hull.geometry.attributes.aE.array;f[c*4]=.34+tt(d.hit||0,0,1)*.6,f[c*4+2]=1,c++}),this.hull.count=c,this.hull.instanceMatrix.needsUpdate=!0,this.hull.geometry.attributes.aE.needsUpdate=!0;for(let d of["position","aK","aN"])this.g.attributes[d].needsUpdate=!0;this.sm.uniforms.uT.value=e;let h=.42+.5*Math.min(1,a.sunI/3);this.sm.uniforms.uC.value.set(a.amb[0]*.8+a.sun[0]*a.sunI*.22,a.amb[1]*.8+a.sun[1]*a.sunI*.22,a.amb[2]*.8+a.sun[2]*a.sunI*.22),this.pd&&(this.pa.needsUpdate=this.pb.needsUpdate=!0,this.pd=!1)}free(){[this.g,this.hull.geometry,this.sp.geometry].forEach(t=>t.dispose()),[this.m,this.hm,this.sm].forEach(t=>t.dispose())}};var Rd=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Jn(i);return s.colorSpace=Fe,s.anisotropy=8,s.wrapS=Ri,s},Xx={kerulo:["#ff5a12","#ffffff","#0f2350"],rajt:["#ffd21a","#ffffff","#0f2350"],cel:["#1552c8","#ffffff","#ffffff"],kapu:["#ff5a12","#ffffff","#0f2350"]};function $x(n,t){let e=Xx[n];return Rd(1024,512,(i,s,r)=>{i.fillStyle=e[0],i.fillRect(0,0,s,r);let a=r*.3,o=r*.72;if(i.fillStyle=e[1],i.fillRect(0,a,s,o-a),i.fillStyle="rgba(20,30,60,.9)",i.fillRect(0,a-4,s,4),i.fillRect(0,o,s,4),n==="cel"){let l=(o-a)/4;for(let c=0;c<s/l;c++)for(let h=0;h<4;h++)i.fillStyle=(c+h)%2?"#ffffff":"#1552c8",i.fillRect(c*l,a+h*l,l+.5,l+.5)}else for(let l=0;l<4;l++){let c=(l+.5)*s/4;i.textAlign="center",i.textBaseline="middle",t&&(i.fillStyle=e[2],i.font="900 215px Manrope, 'Arial Black', Arial, sans-serif",i.fillText(t,c,(a+o)/2+10))}i.fillStyle="rgba(255,255,255,.55)";for(let l=0;l<4;l++)i.fillRect(l*s/4-7,0,14,a-4);i.fillStyle="rgba(0,0,0,.16)";for(let l=0;l<8;l++)i.fillRect(l*s/8-1.5,0,3,a-4),i.fillRect(l*s/8-1.5,o+4,3,r);i.fillStyle="rgba(255,255,255,.85)";for(let l=0;l<s;l+=13)i.fillRect(l,a-13,7,2.5),i.fillRect(l,o+11,7,2.5)})}function Ad(n,t){let e=[];for(let r=0;r<=26;r++){let a=r/26,o=a*t,l=Math.min(a,1-a)/.2,c=n*(l<1?Math.sqrt(1-(1-l)*(1-l)):1)*(1+.028*Math.cos((a-.5)*ue*3));e.push(new It(Math.max(.001,c),o))}return new gr(e,40)}var ol=class{constructor(t,e){this.E=t,this.race=e,this.g=new ai,this.list=[];let i=t.Q,s=this.bg=Ad(.92,2.35),r=this.sg=Ad(.55,1.5),a=new di;a.color("#c9cdd1",.2,1);for(let l=0;l<4;l++){let c=l/4*ue+.39;a.color("#1c2b52",.8),a.box(Math.cos(c)*.93,.62,Math.sin(c)*.93,.05,.5,.12,.01,[0,-c,0]),a.color("#c9cdd1",.2,1);let h=[];for(let d=0;d<=12;d++){let u=d/12*ue;h.push([Math.cos(c)*(.98+.055*Math.cos(u)),.5+.055*Math.sin(u),Math.sin(c)*(.98+.055*Math.cos(u))])}a.tube(h,.011,6,{caps:!1})}a.color("#e9ecef",.5),a.cyl([.3,2.3,.1],[.3,2.37,.1],.055,.05,10),a.color("#2b3138",.5),a.cyl([0,2.3,0],[0,2.46,0],.07,.06,12),this.rg=a.build(),this.rm=new vi({vertexColors:!1}),this.rm.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aC;attribute vec4 aM;varying vec3 vC;varying vec2 vRM;`).replace("#include <begin_vertex>","vec3 transformed=position;vC=aC;vRM=aM.xy;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;varying vec2 vRM;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vRM.y;")};let o=(l,c,h)=>{let d=new ai,u=c==="kerulo",f=$x(c,h),p=new vi({map:f,roughness:.34,envMapIntensity:.9,emissiveMap:f,emissive:new Vt(0,0,0)}),x=new le(u?s:r,p);if(x.castShadow=x.receiveShadow=!!i.shadow,d.add(x),u){let m=new le(this.rg,this.rm);m.castShadow=!!i.shadow,d.add(m)}this.g.add(d),this.list.push({m:l,G:d,kind:c,n:h,mat:p,s:Math.random()*9,big:u})};e.marks.forEach(l=>o(l,"kerulo",l.n)),e.sm.forEach(l=>o(l,l.k==="rajt"?"rajt":"cel","")),this.flags(),this.rcBoat(),this.arc(),this.lights()}flags(){let t=Rd(1024,256,a=>{let o=(c,h)=>{a.save(),a.translate(c%8*128,(c>>3)*128),a.beginPath(),a.rect(0,0,128,128),a.clip(),h(),a.restore()},l=(c,h,d,u,f)=>{a.fillStyle=c,a.fillRect(h,d,u,f)};o(0,()=>{l("#cd2a3e",0,0,128,43),l("#ffffff",0,43,128,42),l("#436f4d",0,85,128,43)}),o(1,()=>l("#ff6a13",0,0,128,128)),o(2,()=>{l("#12378f",0,0,128,128),l("#ffffff",40,40,48,48)}),o(3,()=>{l("#ffffff",0,0,128,128),a.strokeStyle="#12378f",a.lineWidth=30,a.beginPath(),a.moveTo(64,0),a.lineTo(64,128),a.moveTo(0,64),a.lineTo(128,64),a.stroke()}),o(4,()=>{for(let c=0;c<6;c++)for(let h=0;h<6;h++)l((c+h)%2?"#ffffff":"#1552c8",c*21.4,h*21.4,22,22)}),o(5,()=>{l("#ffffff",0,0,128,128),l("#c8141f",0,0,128,26),l("#12295c",0,102,128,26),a.fillStyle="#12295c",a.font="italic 900 44px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("Z",64,66)}),o(6,()=>{l("#12378f",0,0,128,128),a.fillStyle="#ffffff",a.font="900 60px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("RC",64,68)}),o(7,()=>{l("#ffd21a",0,0,128,128),l("#111111",0,0,64,128)})}),e=this.nf=14,i=new xi(1,1,14,6);i.translate(.5,-.5,0),i.setAttribute("aF",new oi(new Float32Array(e*4),4));let s=this.fu={uT:{value:0},uFl:{value:t}},r=this.fm=new vi({roughness:.8,side:Ce});r.onBeforeCompile=a=>{Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aF; uniform float uT; varying vec2 vQ; varying float vI; vec3 fp(vec2 q){float u=max(q.x,0.),v=q.y;float w=sin(u*8.-uT*(7.+aF.z)+v*1.7+aF.y)*.10+sin(u*15.-uT*13.+aF.y*2.)*.035;return vec3(u*(1.-.06*u),v-u*u*.10*(1.-aF.w*.8),w*pow(u,.8));}`).replace("#include <beginnormal_vertex>","vec2 q0=position.xy; vec3 a1=fp(q0+vec2(.02,0.))-fp(q0-vec2(.02,0.)); vec3 objectNormal=normalize(vec3(-a1.z,0.,a1.x)); vQ=uv; vI=aF.x;").replace("#include <begin_vertex>","vec3 transformed=fp(q0);"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uFl; varying vec2 vQ; varying float vI;`).replace("#include <color_fragment>","float fi=floor(vI+.5); vec4 ft=texture2D(uFl,vec2((mod(fi,8.)+clamp(vQ.x,.02,.98))/8.,1.-(floor(fi/8.)+1.-clamp(vQ.y,.02,.98))*.5)); diffuseColor.rgb=ft.rgb;")},this.fl=new Ci(i,r,e),this.fl.frustumCulled=!1,this.fl.count=0,this.g.add(this.fl),this.FL=[]}addFlag(t){let e=Object.assign({x:0,y:2,z:0,w:.9,h:.6,i:0,on:1,k:1,s:this.FL.length*1.7},t);return this.FL.push(e),e}rcBoat(){let t=new di,e=(p,x)=>{for(let m=1;m<p.length;m++)if(x<=p[m][0]){let g=p[m-1],_=p[m],w=(x-g[0])/(_[0]-g[0]),y=w*w*(3-2*w);return et(g[1],_[1],et(w,y,.5))}return p[p.length-1][1]},i=[[0,1.55],[.3,1.78],[.6,1.7],[.8,1.25],[.93,.6],[1,.05]],s=[[0,1.05],[.45,1.12],[1,1.85]],r=[[0,-.35],[.6,-.45],[.9,-.2],[1,.25]],a=p=>et(5.3,-5.7,p),o=(p,x,m)=>{let g=e(i,p),_=e(s,p),w=e(r,p),y=de(.5,1,p),S=x*Math.PI/2;return[m*g*Math.pow(Math.sin(S),et(.55,1.35,y)),et(w,_,1-Math.pow(Math.cos(S),et(.85,1.25,y))),a(p)+Math.pow(p,7)*.9*(1-x)]};for(let p of[1,-1]){t.color("#f7f8f9",.18),t.grid((g,_)=>o(g,_,p),40,14,{flip:p<0}),t.color("#12295c",.25);let x=[],m=[];for(let g=0;g<=30;g++){let _=g/30,w=o(_,.8,p),y=o(_,.985,p);x.push([w[0]+p*.012,w[1],w[2]]),m.push([y[0]+p*.01,y[1]+.03,y[2]])}t.tube(x,.055,6,{sy:.9}),t.color("#e9ebed",.3),t.tube(m,.06,8)}{let p=[];for(let x=0;x<=12;x++)p.push(o(0,x/12,1));t.color("#f7f8f9",.2),t.fan([...p.map(x=>[x[0],x[1],x[2]]),...p.slice().reverse().map(x=>[-x[0],x[1],x[2]])],[0,0,1])}t.color("#b98a55",.62),t.grid((p,x)=>{let m=x,g=e(i,m)-.06,_=et(-g,g,p);return[_,e(s,m)-.01+.03*(1-(_/Math.max(.1,g))**2),a(m)]},8,34,{}),t.color("#8a6239",.7);for(let p=-5;p<=5;p++)t.box(p*.28,1.085,3.4,.012,.012,3.7,.002);let l=(p,x,m,g,_,w,y,S,M)=>{t.color(M||"#fbfbfc",.24);let v=24;t.grid((b,R)=>{let A=b*ue,P=Math.cos(A),D=Math.sin(A),I=.34,U=Math.sign(P)*Math.pow(Math.abs(P),I),k=Math.sign(D)*Math.pow(Math.abs(D),I),W=1-.1*R,B=et(x,p,k*.5+.5)+(k<0?y*R*-k:-S*R*k);return[U*et(g,m,k*.5+.5)*W,et(_,w,R),B]},48,5,{wrapU:!0,flip:!0}),t.grid((b,R)=>{let A=b*ue,P=Math.cos(A),D=Math.sin(A),I=.34,U=Math.sign(P)*Math.pow(Math.abs(P),I)*(1-R),k=Math.sign(D)*Math.pow(Math.abs(D),I)*(1-R),W=.9,B=Math.sign(D)*Math.pow(Math.abs(D),I),j=et(x,p,k*.5+.5)+(B<0?y*-k:-S*k);return[U*et(g,m,k*.5+.5)*W,w+.05*R,j]},48,3,{wrapU:!0,flip:!0})},c=(p,x,m,g,_,w,y,S,M,v)=>{t.color("#0a1018",.05,.15),t.grid((b,R)=>{let A=b*ue,P=Math.cos(A),D=Math.sin(A),I=.34,U=Math.sign(P)*Math.pow(Math.abs(P),I),k=Math.sign(D)*Math.pow(Math.abs(D),I),W=(et(y,S,R)-_)/(w-_),B=(1-.1*W)*1.008,j=et(x,p,k*.5+.5)+(k<0?M*W*-k:-v*W*k),X=(p+x)/2;return[U*et(g,m,k*.5+.5)*B,et(y,S,R),X+(j-X)*1.006]},48,2,{wrapU:!0,flip:!0})};l(1.5,-3.3,1.36,.95,1.1,2.55,1,.1),c(1.5,-3.3,1.36,.95,1.1,2.55,1.72,2.3,1,.1),t.color("#f2f3f5",.3),t.box(0,2.66,.5,2.75,.1,5,.05),t.box(0,3.28,1.35,2.3,.07,2.6,.03),t.color("#d5d9dc",.2,1);for(let p of[1,-1])for(let x of[.2,2.45])t.cyl([p*1.05,2.7,x],[p*1.02,3.26,x],.025,.025,8);t.color("#fbfbfc",.25),t.box(0,2.92,-.55,1.5,.42,.5,.08),t.color("#0a1018",.06,.1),t.box(0,3.2,-.82,1.5,.3,.03,.01,[-.5,0,0]),t.color("#1c2b52",.8);for(let p of[-.55,0,.55])t.box(p,2.86,.8,.42,.32,.45,.08);t.color("#d3d7da",.18,1);for(let p of[1,-1]){let x=[],m=[];for(let g=0;g<=14;g++){let _=et(.42,.985,g/14),w=e(i,_);x.push([p*(w-.04),e(s,_)+.72,a(_)]),m.push([p*(w-.04),e(s,_)+.38,a(_)]),g%2===0&&t.cyl([p*(w-.04),e(s,_),a(_)],[p*(w-.04),e(s,_)+.72,a(_)],.015,.015,6)}t.tube(x,.02,7,{caps:!1}),t.tube(m,.009,5,{caps:!1}),t.tube([[p*1.5,1.8,5.2],[p*1.62,1.8,4],[p*1.68,1.8,2.2]],.02,7);for(let g of[5.2,4,2.4])t.cyl([p*1.6,1.05,g],[p*1.6,1.8,g],.016,.016,6)}t.color("#eceef0",.3),t.tube([[0,3.3,1.9],[0,7.6,1.98]],p=>et(.06,.035,p),10),t.tube([[-1.1,5.9,1.95],[1.1,5.9,1.95]],.025,8),t.color("#c9ced3",.3,.6);for(let p of[-1,-.55,.55,1])t.cyl([p,5.9,1.95],[p,2.7,1.95],.005,.005,4);t.color("#f4f5f6",.4),t.lathe([[0,0],[.32,.02],[.34,.12],[.26,.2],[0,.22]],[0,7.6,1.98],20),t.color("#c62828",.5);for(let p of[1,-1]){let x=[];for(let m=0;m<=20;m++){let g=m/20*ue;x.push([p*1.4,2+.28*Math.sin(g),.2+.28*Math.cos(g)])}t.tube(x,.055,8,{caps:!1})}t.color("#e7e9ea",.9),t.tube([[0,1.75,-5.5],[0,.7,-7],[0,-.4,-8.6]],.016,5);let h=this.rcg=t.build(),d=new le(h,this.rm);d.castShadow=d.receiveShadow=!!this.E.Q.shadow,this.rc=new ai,this.rc.add(d),this.g.add(this.rc),this.rcTris=t.tris;let u=this.rc;this.F={class:this.addFlag({p:u,x:-1,y:5.8,z:1.95,w:1.15,h:.8,i:5}),P:this.addFlag({p:u,x:-.55,y:5.8,z:1.95,w:1.15,h:.8,i:2,k:0}),X:this.addFlag({p:u,x:.55,y:5.8,z:1.95,w:1.15,h:.8,i:3,k:0}),or:this.addFlag({p:u,x:1,y:5.8,z:1.95,w:1,h:.75,i:1}),hu:this.addFlag({p:u,x:0,y:2.6,z:5.25,w:1,h:.62,i:0}),rc:this.addFlag({p:u,x:0,y:7.5,z:2,w:1,h:.7,i:6})},this.F.class.y0=this.F.P.y0=this.F.X.y0=2.9;for(let p of this.list)p.kind==="rajt"?p.f=this.addFlag({p:p.G,x:0,y:3,z:0,w:.95,h:.65,i:1,pole:1}):p.kind==="cel"&&(p.f=this.addFlag({p:p.G,x:0,y:3,z:0,w:.95,h:.65,i:4,pole:1}));let f=this.pg=new Qn(.02,.025,1.7,8);f.translate(0,2.2,0),this.pm=new vi({color:14672870,metalness:.8,roughness:.3});for(let p of this.list)p.f&&p.G.add(new le(f,this.pm))}arc(){let t=this.an=56,e=this.ag=new Ee;this.ap=new Float32Array((t+1)*2*3);let i=new Float32Array((t+1)*2*2),s=[];for(let r=0;r<=t;r++)if(i.set([r/t,0,r/t,1],r*4),r<t){let a=r*2;s.push(a,a+1,a+2,a+1,a+3,a+2)}e.setAttribute("position",new Ge(this.ap,3).setUsage(en)),e.setAttribute("uv",new Ge(i,2)),e.setIndex(s),this.au={uT:{value:0},uL:{value:1},uA:{value:0},uC:{value:new z(1,.86,.42)}},this.am=new ce({transparent:!0,depthWrite:!1,side:Ce,uniforms:this.au,vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; uniform float uT,uL,uA; uniform vec3 uC; void main(){ float x=vU.x*uL/2.1-uT*.85, y=vU.y*2.-1.; float f=fract(x+abs(y)*.30); float w=fwidth(x)+.01; float ch=smoothstep(.30-w,.30,f)*(1.-smoothstep(.62,.62+w,f)); float ed=smoothstep(.86,.90,abs(y))*(1.-smoothstep(.97,1.,abs(y))); float in1=(1.-smoothstep(.62,.68,abs(y)))*ch; float fd=smoothstep(0.,.10,vU.x)*(1.-smoothstep(.86,1.,vU.x)); float a=(in1*.92+ed*.42)*fd*uA; if(a<.01) discard; gl_FragColor=vec4(uC*1.25,a); }"}),this.am2=new le(e,this.am),this.am2.frustumCulled=!1,this.am2.renderOrder=20,this.E.sc.add(this.am2),this.E.hideRefl.push(this.am2)}lights(){let t=this.nl=160,e=new es;e.setAttribute("position",new ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.lp=new oi(new Float32Array(t*4),4),this.lc=new oi(new Float32Array(t*3),3),e.setAttribute("aP",this.lp),e.setAttribute("aL",this.lc),e.instanceCount=0,this.lg=e,this.lm=new ce({transparent:!0,depthWrite:!1,blending:wr,vertexShader:"attribute vec4 aP; attribute vec3 aL; varying vec2 vU; varying vec3 vL; void main(){vec4 v=viewMatrix*vec4(aP.xyz,1.);float d=-v.z;float s=aP.w*(.55+d*.0042);v.xy+=position.xy*s;v.z+=.25;vU=position.xy;vL=aL;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec2 vU; varying vec3 vL; void main(){float r=length(vU);if(r>1.)discard;float c=exp(-r*r*46.)*7.+exp(-r*7.5)*.85*(1.-r);gl_FragColor=vec4(vL*c,1.);}"}),this.lmesh=new le(e,this.lm),this.lmesh.frustumCulled=!1,this.lmesh.renderOrder=25,this.g.add(this.lmesh)}update(t,e,i){let s=this.E,r=s.water,a=this.race,o=s.sky.st.night||0,l={};this.fu.uT.value=e;let c=a.W.dir;for(let S of this.list){let M=S.m,v=r.h(M.x,M.z,e,l);S.G.position.set(M.x,v-(S.big?.42:.3),M.z);let b=tt(M.vx*.1,-.5,.5),R=tt(M.vz*.1,-.5,.5);S.G.rotation.set(l.sz*.75+R+Math.sin(e*1.7+S.s)*.035,S.s+Math.sin(e*.21+S.s)*.25,-l.sx*.75-b+Math.cos(e*1.43+S.s)*.035),S.mat.emissive.setScalar(o*.16)}{let S=a.rc,M=r.h(S.x,S.z,e,l);this.rc.position.set(S.x,M*.45-.05,S.z),this.rc.rotation.set(Math.sin(e*.9)*.018+l.sz*.15,-(S.h+Math.sin(e*.13)*.05),Math.cos(e*.8)*.025-l.sx*.15)}{let S=a.t,M=this.F,v=(b,R)=>{b.k=tt(b.k+(R?t:-t)*.9,0,1)};v(M.class,S<0),v(M.P,S<-8&&S>-a.prep+6),v(M.X,a.lv==="v"&&S>0&&S<90&&a.boats.some(b=>b.ocs))}let h=new Wt,d=new We,u=new z,f=new z(0,1,0),p=new z,x=0,m=this.fl.geometry.attributes.aF;for(let S of this.FL){if(S.k<=.02)continue;let M=S.y0!=null?et(S.y0,S.y,S.k):S.y;u.set(S.x,M,S.z),S.p.updateMatrixWorld(),u.applyMatrix4(S.p.matrixWorld),d.setFromAxisAngle(f,-(c+Math.PI)+Math.PI/2+Math.sin(e*.7+S.s)*.12),p.set(S.w,S.h,1),h.compose(u,d,p),this.fl.setMatrixAt(x,h),m.setXYZW(x,S.i,S.s,a.W.spd*.25,tt(a.W.spd/16,0,1)),x++}this.fl.count=x,this.fl.instanceMatrix.needsUpdate=!0,m.needsUpdate=!0;let g=i&&i.arc,_=this.au;if(_.uT.value=e,_.uA.value=tt(_.uA.value+(g?t:-t)*2.2,0,1),g&&(this._a=g),_.uA.value>.01&&this._a){let S=this._a,M=this.an,v=0;for(let b=0;b<=M;b++){let R=b/M,A=S.f(R),P=S.f(Math.min(1,R+.01)),D=S.f(Math.max(0,R-.01)),I=P[0]-D[0],U=P[1]-D[1],k=Math.hypot(I,U)||1;I/=k,U/=k;let W=S.w||.62;for(let B=0;B<2;B++){let j=A[0]-U*(B?W:-W),X=A[1]+I*(B?W:-W),Q=(b*2+B)*3;this.ap[Q]=j,this.ap[Q+1]=r.h(j,X,e)+.16,this.ap[Q+2]=X}}_.uL.value=S.len,_.uC.value.set(o>.5?1.2:1,o>.5?1:.84,o>.5?.5:.34),this.ag.attributes.position.needsUpdate=!0}this.am2.visible=_.uA.value>.01;let w=0,y=(S,M,v,b,R,A,P,D)=>{w>=this.nl||D<=.003||(this.lp.setXYZW(w,S,M,v,b),this.lc.setXYZ(w,R*D,A*D,P*D),w++)};if(o>.08){let S=de(.08,.6,o);this.list.forEach((M,v)=>{let b=M.G.position,R=(e+M.s)%4,A=M.big?R<.55||R>.9&&R<1.45?1:.1:(e+v*.7)%2.5<1.1?1:.08,P=M.big?[1,.62,.1]:M.kind==="rajt"?[1,.85,.2]:[.35,.6,1];y(b.x,b.y+(M.big?2.62:3.1),b.z,M.big?1.5:1.1,P[0],P[1],P[2],A*S*1.7)});for(let M of a.boats){if(!M.vis)continue;let v=M.vis.m,b=(P,D,I)=>(u.set(P,D,I).applyMatrix4(v),u),R=s.cam.position,A=Zt(Ae(R.x-M.x,R.z-M.z)-M.h);A>-.05&&A<112.5*ct&&(b(.16,1.55,-4.1),y(u.x,u.y,u.z,.55,.05,1,.25,S*.95)),A<.05&&A>-112.5*ct&&(b(-.16,1.55,-4.1),y(u.x,u.y,u.z,.55,1,.06,.04,S*.95)),Math.abs(A)>112.5*ct&&(b(0,1.25,3.95),y(u.x,u.y,u.z,.42,1,.95,.8,S*.6))}u.set(0,7.95,1.98).applyMatrix4(this.rc.matrixWorld),y(u.x,u.y,u.z,1.1,1,.95,.85,S*1.2);for(let M of[-1,1])u.set(M,2.45,3).applyMatrix4(this.rc.matrixWorld),y(u.x,u.y,u.z,1.4,1,.75,.4,S*.8)}if(i&&i.pts)for(let S of i.pts)y(S.x,S.y,S.z,S.r,S.c[0],S.c[1],S.c[2],S.i);this.lg.instanceCount=w,this.lp.needsUpdate=this.lc.needsUpdate=!0,this.lmesh.visible=w>0}free(){this.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),this.fu.uFl.value.dispose(),this.ag.dispose(),this.am.dispose(),this.bg.dispose(),this.sg.dispose()}};function Cd(n,t){if(!n||!n.m)return null;let e=n.s,i=Ae(n.d1[0],n.d1[1]),s=n.turnOk,r=Ae(n.n1[0],n.n1[1]),a=.55,o=s+a*2;return{len:o*t,w:.6,f:c=>{let h=r+a*e-e*o*c;return[n.m.x+Ct(h)*t,n.m.z+Lt(h)*t]},h1:i}}var Pd=`
.rg3{position:absolute;inset:0;z-index:1;overflow:hidden;font-family:Manrope,"Segoe UI",Arial,sans-serif;color:#fff;--navy:rgba(7,22,48,.74);--navy2:rgba(7,22,48,.92);--gold:#e8c372;--gold2:#ffdf96;--line:rgba(232,195,114,.55);--u:1;-webkit-user-select:none;user-select:none;touch-action:none}
.rg3 *{box-sizing:border-box} .rg3 canvas.gl{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.rg3 button{font-family:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent} .rg3 button:focus-visible{outline:3px solid #9fd0ff;outline-offset:3px}
.rg3 .hide{display:none!important} .rg3 svg.ic{width:1.15em;height:1.15em;flex:none;vertical-align:-.2em} .rg3 .face svg.ic{width:62%;height:62%;color:#cfe0f5}
.rg3 .gls{background:var(--navy);border:1.5px solid var(--line);border-radius:16px;box-shadow:0 6px 24px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.08);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
/* --- kijelzők verseny közben --- */
.rg3 .tags{position:absolute;inset:0;overflow:hidden;pointer-events:none} .rg3 .hud{position:absolute;inset:0;pointer-events:none;transition:opacity .35s} .rg3 .hud.off{opacity:0} .rg3 .hud button,.rg3 .hud .pe{pointer-events:auto} .rg3 .hud.off button,.rg3 .hud.off .pe{pointer-events:none}
.rg3 .pos{position:absolute;left:12px;top:var(--top,64px);padding:8px 14px 9px;min-width:176px}
.rg3 .pos .p1{display:flex;align-items:baseline;gap:8px;white-space:nowrap} .rg3 .pos .pl{font-size:38px;font-weight:800;line-height:1;color:var(--gold2)} .rg3 .pos .pn{font-size:18px;font-weight:700;opacity:.85} .rg3 .pos .tm{margin-left:auto;font-size:22px;font-weight:800;font-variant-numeric:tabular-nums}
.rg3 .pos .nx{margin-top:5px;font-size:16px;font-weight:700;display:flex;align-items:center;gap:7px;white-space:nowrap} .rg3 .pos .nx i{flex:none;width:26px;height:26px;border-radius:50%;background:#ff5a12;color:#fff;font-style:normal;font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 2px #fff} .rg3 .pos .nx i.c{background:#1552c8} .rg3 .pos .nx i.r{background:#e0a800} .rg3 .pos .nx small{font-size:15px;font-weight:700;opacity:.8}
.rg3 .pb{display:flex;gap:4px;margin-top:7px} .rg3 .pb b{flex:1;height:6px;border-radius:4px;background:rgba(255,255,255,.22)} .rg3 .pb b.k{background:var(--gold2)} .rg3 .pb b.m{background:linear-gradient(90deg,var(--gold2) var(--f,0%),rgba(255,255,255,.3) var(--f,0%))}
.rg3 .lst{position:absolute;left:12px;top:calc(var(--top,64px) + 112px);padding:6px;width:222px;font-size:16px;font-weight:700} .rg3 .lst div{display:flex;align-items:center;gap:8px;height:25px;padding:0 7px;border-radius:7px;white-space:nowrap} .rg3 .lst div.me{background:rgba(232,195,114,.28);box-shadow:inset 0 0 0 1px var(--line)} .rg3 .lst u{text-decoration:none;width:20px;text-align:right;opacity:.8;font-variant-numeric:tabular-nums} .rg3 .lst i{width:12px;height:12px;border-radius:50%;flex:none;box-shadow:0 0 0 1.5px rgba(255,255,255,.7)} .rg3 .lst span{overflow:hidden;text-overflow:ellipsis;flex:1} .rg3 .lst em{font-style:normal;color:#ff9d8a;font-size:13px}
.rg3 .wind{position:absolute;right:12px;top:calc(10px + env(safe-area-inset-top,0px));width:calc(204px*var(--u));height:calc(204px*var(--u));filter:drop-shadow(0 6px 14px rgba(0,0,0,.45))} .rg3 .wind img,.rg3 .wind canvas{position:absolute;inset:0;width:100%;height:100%}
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
.rg3 .brf{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,1fr);gap:18px;align-items:start} .rg3 .brf svg.mp{width:100%;height:auto;max-height:52vh;background:linear-gradient(#1a7f92,#0e5a70);border-radius:16px;box-shadow:inset 0 0 0 1.5px var(--line)} .rg3 .brf h3{margin:0 0 6px;font-size:21px;font-weight:800} .rg3 .brf p{margin:0 0 10px;font-size:17px;line-height:1.42} .rg3 .brf ol{margin:0 0 12px;padding:0;list-style:none;font-size:17px;font-weight:600;line-height:1.36} .rg3 .brf ol li{display:flex;align-items:center;gap:10px;padding:4px 0} .rg3 .brf ol i{flex:none;width:28px;height:28px;border-radius:50%;background:#ff5a12;color:#fff;font-style:normal;font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #fff} .rg3 .brf ol i.c{background:#1552c8} .rg3 .chips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 10px} .rg3 .chips span{padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.10);box-shadow:inset 0 0 0 1px rgba(255,255,255,.22);font-size:15.5px;font-weight:700}
.rg3 table{width:100%;border-collapse:collapse;font-size:18px;font-weight:700} .rg3 td,.rg3 th{padding:7px 8px;text-align:left;border-bottom:1px solid rgba(255,255,255,.12);white-space:nowrap} .rg3 th{font-size:14.5px;opacity:.75;font-weight:700} .rg3 td.n,.rg3 th.n{text-align:right;font-variant-numeric:tabular-nums} .rg3 tr.me td{background:rgba(232,195,114,.22)} .rg3 td .dot{display:inline-block;width:13px;height:13px;border-radius:50%;margin-right:9px;box-shadow:0 0 0 1.5px rgba(255,255,255,.7);vertical-align:-1px} .rg3 td img.mm{height:32px;vertical-align:middle;margin:-4px 0} .rg3 td .f2{display:inline-block;width:34px;height:34px;border-radius:50%;background:#173b73 center/cover;box-shadow:0 0 0 2px var(--gold);vertical-align:middle;margin:-5px 9px -5px 0;text-align:center;line-height:34px;font-size:17px}
.rg3 .rl{display:grid;gap:10px} .rg3 .rl div{padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);font-size:16.5px;line-height:1.42} .rg3 .rl b{color:var(--gold2)}
.rg3 .cert{gap:14px;background:rgba(4,14,34,.90)} .rg3 .cert img.ck{max-width:100%;max-height:calc(100% - 78px);border-radius:8px;box-shadow:0 12px 50px rgba(0,0,0,.6)} .rg3 .cert .ft{border:0;padding:0}
.rg3 input.nmv{width:100%;min-height:56px;border-radius:14px;border:2px solid var(--line);background:rgba(255,255,255,.95);color:#0d2450;font:800 22px Manrope,Arial,sans-serif;padding:8px 16px;user-select:text;-webkit-user-select:text}
.rg3 .pf{display:flex;gap:20px;align-items:center;margin-bottom:14px} .rg3 .pf .face{width:132px;height:132px;font-size:54px}
@media (max-width:760px){.rg3{--u:.66} .rg3 .lst{display:none} .rg3 .pos{min-width:0;padding:7px 11px 8px;left:10px} .rg3 .pos .pl{font-size:31px} .rg3 .pos .pn{font-size:16px} .rg3 .pos .tm{font-size:19px;margin-left:12px} .rg3 .pos .nx{font-size:15px} .rg3 .pos .nx small{display:none} .rg3 .bl,.rg3 .br{--s:98px} .rg3 .mid{gap:11px;bottom:calc(40px + env(safe-area-inset-bottom,0px))} .rg3 .mid .rb{--s:60px} .rg3 .mid .rb span{font-size:13px} .rg3 .wind,.rg3 .wtx,.rg3 .map{right:8px} .rg3 .wtx{padding:4px 3px 5px} .rg3 .wtx .w1{font-size:15.5px} .rg3 .wtx .w1 small{display:block;margin:0;font-size:13.5px} .rg3 .wtx .w2{gap:2px;margin-top:2px} .rg3 .wtx .w2 b{font-size:25px} .rg3 .wtx .w2 div{font-size:13px} .rg3 .map{top:calc(116px + 204px*var(--u) + env(safe-area-inset-top,0px))} .rg3 .pz{--s:46px;right:calc(16px + 204px*var(--u))} .rg3 .msg div{font-size:17.5px;padding:9px 15px} .rg3 .msg div small{font-size:15px} .rg3 .msg{--mt:0;top:calc(var(--top,64px) + 104px);left:10px;right:152px;transform:none;width:auto;align-items:flex-start} .rg3 .msg div{text-align:left} .rg3 .brf{grid-template-columns:1fr;gap:12px} .rg3 .brf svg.mp{max-height:34vh} .rg3 .grid{grid-template-columns:1fr 1fr;gap:10px} .rg3 .cc .im{height:66px} .rg3 .cc b{font-size:16.5px} .rg3 .cc .tx{padding:6px 9px 8px;grid-template-columns:1fr 36px} .rg3 .cc svg{width:36px;height:40px} .rg3 .cc small{font-size:13.5px} .rg3 table{font-size:16.5px} .rg3 td,.rg3 th{padding:7px 5px} .rg3 .bd{padding:12px 13px} .rg3 .btn{font-size:18px;padding:9px 20px} .rg3 .cam{right:14px;bottom:calc(130px + env(safe-area-inset-bottom,0px));width:56px;height:clamp(130px,21vh,190px)} .rg3 .camn{right:80px;bottom:calc(200px + env(safe-area-inset-bottom,0px))} .rg3 .pf .face{width:104px;height:104px} .rg3 .hidem{display:none}}
@media (max-height:520px){.rg3{--u:.60} .rg3 .wtx{padding:4px 3px 5px} .rg3 .wtx .w1{font-size:15px} .rg3 .wtx .w1 small{display:block;margin:0;font-size:13.5px} .rg3 .wtx .w2{gap:2px;margin-top:2px} .rg3 .wtx .w2 b{font-size:25px} .rg3 .wtx .w2 div{font-size:13px} .rg3 .wtx .hidem{display:none} .rg3 .ttl{background-position:50% 0!important} .rg3 .lst{display:none} .rg3 .map{right:calc(22px + 204px*var(--u) + 60px);top:calc(10px + env(safe-area-inset-top,0px));width:120px;height:112px} .rg3 .pz{right:calc(16px + 204px*var(--u));--s:46px} .rg3 .bl,.rg3 .br{--s:92px} .rg3 .mid .rb{--s:56px} .rg3 .cam{right:calc(118px + env(safe-area-inset-right,0px));bottom:12px;height:138px} .rg3 .camn{right:calc(186px + env(safe-area-inset-right,0px));bottom:70px} .rg3 .msg{--mt:0;top:calc(var(--top,60px) + 6px)} .rg3 .scr{padding-top:12px} .rg3 .pan>h2{padding:9px 16px 7px;font-size:20px} .rg3 .pan>h2{padding-left:120px} .rg3 .brf{grid-template-columns:1fr 1fr} .rg3 .ft{padding:7px 12px 9px} .rg3 .btn{min-height:44px;font-size:17px} .rg3 .ttl .bx{width:min(100%,640px)} .rg3 .ttl .bx .row{grid-template-columns:repeat(4,1fr)} .rg3 .ttl .bx .row .btn{font-size:15px;padding:6px 8px} .rg3 .ttl .who{display:none} .rg3 .ttl .bx .btn.big1{min-height:52px;font-size:20px}}
`;var O=n=>{try{return window.ZI18N&&ZI18N.lang!=="hu"&&ZI18N.t?ZI18N.t(n):n}catch{return n}},Wi={10:["Ellentétes csapáson","A balcsapáson haladó hajó tér ki a jobbcsapáson haladó elől."],11:["Azonos csapáson, fedésben","A szél felőli hajó tér ki a szél alatti elől."],12:["Azonos csapáson, fedés nélkül","A hátul haladó hajó tér ki az előtte haladó elől."],13:["Fordulás közben","Aki átfordul a szélen, az új csapáson élesre érésig mindenki elől kitér."],15:["Útjog szerzése","Aki most szerezte meg az útjogot, először helyet ad a másiknak a kitérésre."],16:["Irányváltoztatás","Az útjogos hajó sem fordulhat rá a másikra úgy, hogy az ne tudjon kitérni."],18:["Hely a bójánál","A bója 3 hajóhosszas körzetében a külső vagy hátsó hajó helyet ad a belsőnek."],21:["Büntetőforduló, korai rajt","Aki büntetőfordulót tesz vagy korai rajt után visszatér, kitér a többiek elől."],23:["Befutás után","Aki már befutott, nem zavarhatja a még versenyzőket."],31:["A bója érintése","A bójához és a zsűrihajóhoz nem szabad hozzáérni."]},jc={10:"Jobbcsapás!",11:"Szél alatt vagyok!",12:"Elöl vagyok!",13:"Még fordulsz, térj ki!",15:"Helyet kérek!",16:"Tartsd az irányt!",18:"Helyet a bójánál!",21:"Térj ki!",23:"Térj ki!"},Id=(n,t,e)=>n<30?["Szélben állsz!","Fordulj ki a szélből!"]:n<56?["Cirkálás",t>0?"jobbcsapás":"balcsapás"]:n<78?["Éles félszél",t>0?"jobbcsapás":"balcsapás"]:n<104?["Félszél",t>0?"jobbcsapás":"balcsapás"]:n<150?["Raum",t>0?"jobbcsapás":"balcsapás"]:["Hátszél",t>0?"jobbcsapás":"balcsapás"];function Yx(n,t,e){let i=[],s={x:0,z:0},r=[],a=(o,l)=>i.push([o,l]);return a(s.x,s.z),n.route.forEach((o,l)=>{let c;o.m?c=[o.x+o.n1[0]*t,o.z+o.n1[1]*t]:c=[o.x,o.z];let h=i[i.length-1],d=c[0]-h[0],u=c[1]-h[1],f=Math.hypot(d,u),p=Ae(d,u),x=Zt(p-n.ax);if(e&&Math.abs(x)<38*ct&&f>60){let m=f*Math.sin(x),g=f*Math.cos(x),_=(g/Math.cos(Kt)-m/Math.sin(Kt))/2,w=(g/Math.cos(Kt)+m/Math.sin(Kt))/2,y=f>170?2:1;for(let S=0;S<y;S++){let M=i[i.length-1],v=_/y,b=w/y;a(M[0]+Ct(n.ax-Kt)*v,M[1]+Lt(n.ax-Kt)*v);let R=i[i.length-1];a(R[0]+Ct(n.ax+Kt)*b,R[1]+Lt(n.ax+Kt)*b)}i.pop()}if(a(c[0],c[1]),o.m){let m=Ae(o.n1[0],o.n1[1]),g=Math.max(3,Math.round(o.turnOk/.35));for(let _=1;_<=g;_++){let w=m-o.s*o.turnOk*_/g;a(o.x+Ct(w)*t,o.z+Lt(w)*t)}}r.push(i.length-1)}),{P:i,seg:r}}function Kc(n,t,e){let i=Wo(n,e||12),s=Math.cos(-i.ax),r=Math.sin(-i.ax),a=M=>[M[0]*s-M[1]*r,M[0]*r+M[1]*s],{P:o}=Yx(i,t?13:16,t),l=o.map(a),c=[a([i.start.a.x,i.start.a.z]),a([i.start.b.x,i.start.b.z]),a([i.finish.a.x,i.finish.a.z]),a([i.finish.b.x,i.finish.b.z])],h=1e9,d=-1e9,u=1e9,f=-1e9;for(let M of[...l,...c])h=Math.min(h,M[0]),d=Math.max(d,M[0]),u=Math.min(u,M[1]),f=Math.max(f,M[1]);let p=t?30:16;h-=p,d+=p,u-=t?58:16,f+=t?22:12;let x=d-h,m=f-u,g=M=>M.toFixed(1),_="M"+l.map(M=>g(M[0])+" "+g(M[1])).join("L"),w=t?3.2:6.5,y=`<svg class="${t?"mp":"mi"}" viewBox="${g(h)} ${g(u)} ${g(x)} ${g(m)}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">`;if(t&&(y+='<defs><marker id="rgn" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fff"/></marker></defs>'),y+=`<path d="${_}" fill="none" stroke="#fff" stroke-opacity="${t?.92:.85}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${t?'stroke-dasharray="9 7" class="rt"':""}/>`,t)for(let M=0;M<l.length-1;M++){let v=l[M],b=l[M+1];if(Math.hypot(b[0]-v[0],b[1]-v[1])<34)continue;let A=.56,P=et(v[0],b[0],A),D=et(v[1],b[1],A),I=Math.atan2(b[1]-v[1],b[0]-v[0])/ct;y+=`<path d="M-6 -6L7 0L-6 6z" fill="#ffdf96" stroke="#0d2450" stroke-width="1.2" transform="translate(${g(P)} ${g(D)}) rotate(${g(I)})"/>`}let S=(M,v,b)=>`<line x1="${g(M[0])}" y1="${g(M[1])}" x2="${g(v[0])}" y2="${g(v[1])}" stroke="${b}" stroke-width="${t?3.5:7}" ${t?'stroke-dasharray="5 4"':""}/>`;if(y+=S(c[0],c[1],"#ffd21a")+S(c[2],c[3],"#8fb8ff"),t){let M=(A,P,D)=>`<text x="${g(A[0])}" y="${g(A[1]+D)}" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="Manrope,Arial,sans-serif" stroke="#0b3f52" stroke-width="3.4" paint-order="stroke">${P}</text>`,v=[(c[0][0]+c[1][0])/2,(c[0][1]+c[1][1])/2],b=[(c[2][0]+c[3][0])/2,(c[2][1]+c[3][1])/2];y+=M(v,O("RAJT"),17)+M(b,O("CÉL"),i.finish.up?-7:18);for(let A of[c[0]])y+=`<circle cx="${g(A[0])}" cy="${g(A[1])}" r="5" fill="#ffd21a" stroke="#fff" stroke-width="1.5"/>`;y+=`<rect x="${g(c[1][0]-4)}" y="${g(c[1][1]-8)}" width="8" height="16" rx="3" fill="#fff" stroke="#12295c"/>`;for(let A of[c[2],c[3]])y+=`<circle cx="${g(A[0])}" cy="${g(A[1])}" r="5" fill="#1552c8" stroke="#fff" stroke-width="1.5"/>`;let R=(h+d)/2;y+=`<g transform="translate(${g(R)} ${g(u+24)})"><path d="M0 24L-10 8H-4V-14H4V8H10Z" fill="#9fe3ff" stroke="#0b3f52" stroke-width="1.5"/><text x="18" y="6" font-size="15" font-weight="800" fill="#fff" font-family="Manrope,Arial,sans-serif" stroke="#0b3f52" stroke-width="3.4" paint-order="stroke">${O("szél")}</text></g>`}return i.marks.forEach(M=>{let v=a([M.x,M.z]);y+=`<circle cx="${g(v[0])}" cy="${g(v[1])}" r="${t?10:12}" fill="#ff5a12" stroke="#fff" stroke-width="${t?2:3.5}"/>`,t&&(y+=`<text x="${g(v[0])}" y="${g(v[1]+4.6)}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="Manrope,Arial,sans-serif">${M.n}</text>`)}),y+"</svg>"}var un=(n,t)=>`<svg class="ic" viewBox="0 0 24 24" fill="${t?"currentColor":"none"}" stroke="${t?"none":"currentColor"}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`,si={szel:un('<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 13.5h15.5a2.8 2.8 0 1 1-2.8 2.8"/><path d="M3 18h7"/>'),hajo:un('<path d="M11 2.5v15H3.2C6.5 13 9.4 8 11 2.5zM13 6c3.6 3 6 7 7 11.5h-7zM2.5 19.5h19c-.8 1.6-2 2.4-3.8 2.4H6.6c-1.900 0-3.200-.8-4.100-2.400z"/>',1),cel:un('<path d="M5 22V3M5 4h14v10H5M9.700 4v10M14.300 4v10M5 9h14"/>'),kapu:un('<path d="M12 3v15M6.500 13L12 18.500 17.500 13M4 3v4M20 3v4"/>'),play:un('<path d="M7 4.200v15.600c0 .8.900 1.300 1.600.900l12-7.800c.6-.4.6-1.300 0-1.700l-12-7.800C7.900 2.900 7 3.400 7 4.200z"/>',1),ujra:un('<path d="M20 12a8 8 0 1 1-2.600-5.900M20.500 3v4.500H16"/>'),le:un('<path d="M12 3v12M6.500 10L12 15.500 17.500 10M4 20.500h16"/>'),nyomt:un('<path d="M7 8V3h10v5M7 17H4.500A1.500 1.500 0 0 1 3 15.500v-6A1.500 1.500 0 0 1 4.500 8h15A1.500 1.500 0 0 1 21 9.500v6a1.500 1.500 0 0 1-1.500 1.500H17M7 14h10v7H7z"/>'),erem:un('<circle cx="12" cy="15.500" r="5.500"/><path d="M9 10.500L5.500 3h4L12 8l2.500-5h4L15 10.500"/>'),arc:un('<circle cx="12" cy="8" r="4.300"/><path d="M3.500 21c.6-5 4-7.300 8.500-7.300s7.900 2.300 8.500 7.300"/>')};function Ld(n,t,e){let i=t.me,s=n.width,r=n.getContext("2d"),a=s/400,o=200;r.setTransform(a,0,0,a,0,0),r.clearRect(0,0,400,400);let l=(x,m)=>[o+Math.sin(x)*m,o-Math.cos(x)*m],c=(x,m,g,_,w)=>{r.beginPath(),r.arc(o,o,g,Math.min(x,m)-Math.PI/2,Math.max(x,m)-Math.PI/2),r.lineWidth=_,r.strokeStyle=w,r.lineCap="round",r.stroke()},h=e.nav,d=e.twa,u=Zt(h.brg-i.h),f=Zt(h.rec-i.h);if(r.beginPath(),r.moveTo(o,o),r.arc(o,o,128,d-36*ct-Math.PI/2,d+36*ct-Math.PI/2),r.closePath(),r.fillStyle="rgba(255,86,70,.20)",r.fill(),e.help&&Math.abs(f)>5*ct){c(0,f,139,10,"rgba(99,224,138,.95)");let x=l(f,139),m=f+(f>0?1:-1)*Math.PI/2;r.save(),r.translate(x[0],x[1]),r.rotate(m),r.beginPath(),r.moveTo(0,-17),r.lineTo(12,7),r.lineTo(-12,7),r.closePath(),r.fillStyle="#63e08a",r.fill(),r.restore()}else e.help&&c(-6*ct,6*ct,139,10,"rgba(99,224,138,.95)");for(let x of[Kt,-Kt,js,-js]){let m=d+x,g=l(m,118),_=l(m,134);r.beginPath(),r.moveTo(...g),r.lineTo(..._),r.lineWidth=6,r.lineCap="round",r.strokeStyle="#ffdf96",r.stroke()}r.save(),r.translate(o,o+8),r.scale(1.62,1.62),r.rotate(0),r.beginPath(),r.moveTo(0,-52),r.bezierCurveTo(17,-28,20,4,15,40),r.lineTo(-15,40),r.bezierCurveTo(-20,4,-17,-28,0,-52),r.fillStyle="rgba(255,255,255,.94)",r.fill(),r.lineWidth=2.5,r.strokeStyle="#7ea6d8",r.stroke();let p=i.boom;r.save(),r.translate(0,-14),r.rotate(p),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(-i.side*12,22,0,50),r.lineWidth=6,r.strokeStyle="#d3202c",r.stroke(),r.restore(),i.sp>.5&&(r.beginPath(),r.ellipse(-i.side*-4,-50,20,11,0,Math.PI,0),r.lineWidth=4,r.strokeStyle="#ffffff",r.stroke()),r.restore();{r.save(),r.translate(o,o),r.rotate(d);let x=tt(i.tws/14,.7,1.35);r.beginPath(),r.moveTo(0,-78),r.lineTo(-19*x,-112),r.lineTo(-8*x,-112),r.lineTo(-8*x,-152),r.lineTo(8*x,-152),r.lineTo(8*x,-112),r.lineTo(19*x,-112),r.closePath();let m=r.createLinearGradient(0,-152,0,-78);m.addColorStop(0,"#c8f3ff"),m.addColorStop(1,"#33b4f0"),r.fillStyle=m,r.shadowColor="rgba(60,190,255,.9)",r.shadowBlur=16*a,r.fill(),r.shadowBlur=0,r.lineWidth=2.5,r.strokeStyle="#06264d",r.stroke(),r.restore()}{let x=l(u,163);r.beginPath(),r.arc(x[0],x[1],19,0,ue),r.fillStyle=e.mk.c,r.fill(),r.lineWidth=3.5,r.strokeStyle="#fff",r.stroke(),r.fillStyle="#fff",r.font="800 22px Manrope,Arial,sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e.mk.t,x[0],x[1]+1.5)}}function Dd(n,t,e,i,s,r){let a=t.C,o=n.getContext("2d"),l=n.width,c=n.height,h=Math.cos(-a.ax),d=Math.sin(-a.ax);if(!n._b){let v=1e9,b=-1e9,R=1e9,A=-1e9,P=(D,I)=>{let U=D*h-I*d,k=D*d+I*h;v=Math.min(v,U),b=Math.max(b,U),R=Math.min(R,k),A=Math.max(A,k)};[...a.marks,a.start.a,a.start.b,a.finish.a,a.finish.b].forEach(D=>P(D.x,D.z)),v-=34,b+=34,R-=34,A+=40,n._b=[v,b,R,A]}let[u,f,p,x]=n._b,m=Math.min(l/(f-u),c/(x-p)),g=(l-(f-u)*m)/2,_=(c-(x-p)*m)/2,w=(v,b)=>[g+(v*h-b*d-u)*m,_+(v*d+b*h-p)*m],y=l/200;if(o.clearRect(0,0,l,c),e&&s){n._g||(n._g=document.createElement("canvas"),n._g.width=n._g.height=i,n._i=n._g.getContext("2d").createImageData(i,i));let v=n._i.data;for(let P=0;P<i*i;P++){let D=(e[P*4]-128)/127,I=Math.abs(D);v[P*4]=D>0?6:190,v[P*4+1]=D>0?44:232,v[P*4+2]=D>0?110:240,v[P*4+3]=Math.min(255,I*300)}n._g.getContext("2d").putImageData(n._i,0,0),o.save();let b=w(s[0],s[1]),R=w(s[2],s[1]),A=w(s[0],s[3]);o.setTransform((R[0]-b[0])/i,(R[1]-b[1])/i,(A[0]-b[0])/i,(A[1]-b[1])/i,b[0],b[1]),o.imageSmoothingEnabled=!0,o.drawImage(n._g,0,0),o.restore()}let S=(v,b,R,A)=>{let P=w(v.x,v.z),D=w(b.x,b.z);o.beginPath(),o.moveTo(...P),o.lineTo(...D),o.lineWidth=A*y,o.strokeStyle=R,o.stroke()};r.started?S(a.start.a,a.start.b,"rgba(255,210,26,.35)",1.6):S(a.start.a,a.start.b,"#ffd21a",2.6),S(a.finish.a,a.finish.b,"#8fb8ff",2.6);{let v=r.nav;if(v&&v.q){let b=w(t.me.x,t.me.z),R=w(v.q.x,v.q.z);o.setLineDash([4*y,4*y]),o.beginPath(),o.moveTo(...b),o.lineTo(...R),o.lineWidth=1.6*y,o.strokeStyle="rgba(255,255,255,.6)",o.stroke(),o.setLineDash([])}}t.marks.forEach(v=>{let b=w(v.x,v.z),R=r.nx===v.i;o.beginPath(),o.arc(b[0],b[1],(R?8.5:6.5)*y,0,ue),o.fillStyle="#ff5a12",o.fill(),o.lineWidth=(R?2.4:1.4)*y,o.strokeStyle=R?"#ffdf96":"#fff",o.stroke(),o.fillStyle="#fff",o.font=`800 ${10*y}px Manrope,Arial,sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(v.n,b[0],b[1]+.7*y)});let M=(v,b)=>{let R=w(v.x,v.z),A=v.h-a.ax;o.save(),o.translate(R[0],R[1]),o.rotate(A),o.beginPath(),o.moveTo(0,-b*1.5),o.lineTo(b*.85,b),o.lineTo(-b*.85,b),o.closePath(),o.fillStyle=v.look.c,o.fill(),o.lineWidth=(v.me?1.8:1)*y,o.strokeStyle=v.me?"#fff":"rgba(0,0,0,.55)",o.stroke(),o.restore()};for(let v of t.boats)!v.me&&!v.gone&&M(v,4.2*y);M(t.me,6.6*y),o.save(),o.translate(15*y,17*y),o.rotate(t.W.dir-a.ax),o.beginPath(),o.moveTo(0,10*y),o.lineTo(-6*y,1*y),o.lineTo(-2.2*y,1*y),o.lineTo(-2.2*y,-10*y),o.lineTo(2.2*y,-10*y),o.lineTo(2.2*y,1*y),o.lineTo(6*y,1*y),o.closePath(),o.fillStyle="#9fe3ff",o.fill(),o.lineWidth=y,o.strokeStyle="#06264d",o.stroke(),o.restore()}var Jc="zephyr-regatta3d",Nd={v:1,name:"",set:{lv:"sz",n:12,tod:"palya",snd:1,mus:1,help:1,q:"auto",hgt:.3},best:{},med:{},cup:{},rec:[],last:0,runs:0},ll=class{constructor(){let t=null;try{t=JSON.parse(localStorage.getItem(Jc))}catch{}this.d=Object.assign({},Nd,t||{}),this.d.set=Object.assign({},Nd.set,this.d.set||{})}save(){try{localStorage.setItem(Jc,JSON.stringify(this.d))}catch{try{this.d.rec.forEach(e=>delete e.a),localStorage.setItem(Jc,JSON.stringify(this.d))}catch{}}}add(t){let e=this.d,i=t.c,s={},r=e.rec.filter(o=>o.c===i&&o.lv===t.lv).sort((o,l)=>o.t-l.t);s.rank=r.filter(o=>o.t<t.t).length+1,s.record=s.rank===1,e.rec.push(t);let a={};return e.rec=e.rec.sort((o,l)=>o.t-l.t).filter(o=>{let l=o.c+"|"+o.lv;return a[l]=(a[l]||0)+1,a[l]<=10}),t.pl<=3&&(!e.med[i]||t.pl<e.med[i])&&(e.med[i]=t.pl,s.newMed=!0),(!e.best[i]||t.t<e.best[i].t)&&(e.best[i]={t:t.t,pl:t.pl}),e.runs++,this.save(),s}cupAdd(t,e){this.d.cup[t]=e,this.save()}cupTable(t){let e=Zx,i={},s=0;for(let r in this.d.cup)s++,this.d.cup[r].forEach((a,o)=>{i[a]=(i[a]||0)+(e[o]||0)});return{k:s,rows:Object.entries(i).map(([r,a])=>({i:+r,p:a})).sort((r,a)=>a.p-r.p)}}},Zx=[25,20,16,13,11,10,9,8,7,6,5,4,3,2,1,1];var Tn=n=>440*Math.pow(2,(n-69)/12),cl=class{constructor(t,e){this.env=t,this.set=e,this.a=null,this.on=!1,this.nb={},this.pk={},this.lv={w:0,s:0,f:0},this.step=0,this.nextT=0}ctx(){if(this.a)return this.a.state==="suspended"&&this.a.resume(),this.a;let t=null;try{t=this.env.ac?this.env.ac():new(window.AudioContext||window.webkitAudioContext)}catch{}if(!t)return null;this.a=t;let e=this.out=t.createGain();e.gain.value=.8;let i=t.createDynamicsCompressor();return i.threshold.value=-10,i.ratio.value=6,i.attack.value=.004,i.release.value=.22,e.connect(i),i.connect(t.destination),this.cmp=i,this.fx=t.createGain(),this.fx.gain.value=this.set.snd?1:0,this.fx.connect(e),this.mu=t.createGain(),this.mu.gain.value=this.set.mus?.5:0,this.mu.connect(e),this.rv=this.reverb(),t}reverb(){let t=this.a,e=t.sampleRate*1.7|0,i=t.createBuffer(2,e,t.sampleRate);for(let a=0;a<2;a++){let o=i.getChannelData(a),l=0;for(let c=0;c<e;c++)l+=(Math.random()*2-1-l)*.55,o[c]=l*Math.pow(1-c/e,2.8)}let s=t.createConvolver();s.buffer=i;let r=t.createGain();return r.gain.value=.55,s.connect(r),r.connect(this.out),s}noise(t){if(this.nb[t])return this.nb[t];let e=this.a,i=e.sampleRate*t|0,s=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0),a=0,o=0,l=0;for(let h=0;h<i;h++){let d=Math.random()*2-1;a=.99765*a+d*.099,o=.963*o+d*.2965,l=.57*l+d*1.0527,r[h]=(a+o+l+d*.1848)*.22}let c=Math.min(i>>3,e.sampleRate*.25|0);for(let h=0;h<c;h++){let d=h/c;r[h]=r[h]*d+r[i-c+h]*(1-d)}return this.nb[t]=s,s._n=i-c,s}start(){let t=this.ctx();if(!t||this.on)return;this.on=!0;let e=(M,v)=>{let b=t.createBufferSource();return b.buffer=this.noise(M),b.loop=!0,b.loopEnd=b.buffer._n/t.sampleRate,b.playbackRate.value=v,b},i=(M,v,b)=>{let R=t.createBiquadFilter();return R.type=M,R.frequency.value=v,R.Q.value=b,R},s=M=>{let v=t.createGain();return v.gain.value=M,v},r=e(5,.9),a=i("bandpass",420,.55),o=s(0);r.connect(a).connect(o).connect(this.fx);let l=e(4,1),c=i("bandpass",760,.5),h=i("lowpass",2600,.4),d=s(0),u=s(1);l.connect(c).connect(h).connect(u).connect(d).connect(this.fx);let f=t.createOscillator(),p=s(.34);f.frequency.value=.72,f.connect(p).connect(u.gain),f.start();let x=e(3,1.15),m=i("highpass",700,.6),g=s(0),_=s(0);x.connect(m).connect(g).connect(_).connect(this.fx);let w=t.createOscillator(),y=t.createWaveShaper(),S=new Float32Array(65);for(let M=0;M<65;M++){let v=M/32-1;S[M]=v>0?Math.pow(v,3)*1.4:0}y.curve=S,w.type="triangle",w.frequency.value=8.5,w.connect(y).connect(g.gain),w.start(),[r,l,x].forEach(M=>M.start(0,Math.random()*2)),this.L={w:r,wf:a,wg:o,s:l,s1:c,sg:d,lf:f,f:x,fg:_,fo:w}}stopLoops(){let t=this.L;if(!t)return;let e=this.a.currentTime;[t.wg,t.sg,t.fg].forEach(i=>i.gain.setTargetAtTime(0,e,.12)),setTimeout(()=>{[t.w,t.s,t.f,t.lf,t.fo].forEach(i=>{try{i.stop(),i.disconnect()}catch{}})},700),this.L=null,this.on=!1}frame(t,e,i){if(!this.a)return;this._q=(this._q||0)-t;let s=this.a,r=s.currentTime;if(this.L&&this._q<=0){this._q=.09;let a=e.me,o=this.L,l=a?Math.max(0,a.v):0,c=a?a.tws:0,h=a?tt(1-Math.abs(a.twa)/ct/30,0,1)+(Math.abs(a.w)>.5&&Math.abs(a.twa)<55*ct?.5:0):0,d=i?1:0,u=1-.6*tt((e.cam.h-.4)/.6,0,1);o.wg.gain.setTargetAtTime(d*tt(.03+c*.0085,0,.2),r,.4),o.wf.frequency.setTargetAtTime(300+c*24,r,.6),o.sg.gain.setTargetAtTime(d*u*tt(Math.pow(l/4.2,1.6)*.34,0,.55),r,.22),o.s1.frequency.setTargetAtTime(480+l*95,r,.3),o.lf.frequency.setTargetAtTime(.5+l*.13,r,.4),o.fg.gain.setTargetAtTime(d*u*tt(h,0,1)*.5,r,.1),o.fo.frequency.setTargetAtTime(6.5+c*.28,r,.3)}this.set.mus&&this.mus&&this.sched(e,i)}music(t){if(this.mus===t)return;let e=this.ctx();e&&(this.mus=t,this.nextT=e.currentTime+.12,this.step=0)}opt(){if(!this.a)return;let t=this.a.currentTime;this.fx.gain.setTargetAtTime(this.set.snd?1:0,t,.05),this.mu.gain.setTargetAtTime(this.set.mus?.5:0,t,.12)}wake(){this.a&&this.a.state==="suspended"&&this.a.resume()}quiet(){this.a&&this.stopLoops()}stop(){if(!this.a)return;this.stopLoops(),this.mus=null;let t=this.a.currentTime;this.out.gain.setTargetAtTime(0,t,.15),setTimeout(()=>{try{this.cmp.disconnect()}catch{}},1500),this.a=null}osc(t,e,i,s,r,a,o,l){let c=this.a,h=c.createOscillator(),d=c.createGain();return h.type=t,h.frequency.setValueAtTime(e,i),l&&h.frequency.exponentialRampToValueAtTime(l,i+s),d.gain.setValueAtTime(0,i),d.gain.linearRampToValueAtTime(r,i+(o||.004)),d.gain.exponentialRampToValueAtTime(4e-4,i+s),h.connect(d).connect(a||this.fx),h.start(i),h.stop(i+s+.05),d}nz(t,e,i,s,r,a,o,l){let c=this.a,h=c.createBufferSource(),d=c.createBiquadFilter(),u=c.createGain();h.buffer=this.noise(2),d.type=s,d.Q.value=a,d.frequency.setValueAtTime(r,t),l&&d.frequency.exponentialRampToValueAtTime(l,t+e),u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(i,t+.006),u.gain.exponentialRampToValueAtTime(4e-4,t+e),h.connect(d).connect(u).connect(o||this.fx),h.start(t,Math.random()),h.stop(t+e+.05)}click(){let t=this.ctx();if(!t)return;let e=t.currentTime;this.osc("sine",520,e,.07,.1,0,.002,880),this.nz(e,.03,.06,"bandpass",2600,1.2)}beep(t){let e=this.ctx();if(!e)return;let i=e.currentTime;this.osc("square",t?1040:780,i,.13,.05),this.osc("sine",t?1040:780,i,.16,.16)}ding(){let t=this.ctx();if(!t)return;let e=t.currentTime;[[Tn(81),0],[Tn(88),.09]].forEach(([i,s])=>{this.osc("sine",i,e+s,1.1,.15).connect(this.rv),this.osc("sine",i*2.76,e+s,.4,.04)})}horn(t){let e=this.ctx();if(!e)return;let i=e.currentTime,s=.55+t*.9,r=e.createGain(),a=e.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(700,i),a.frequency.linearRampToValueAtTime(2300,i+.09),a.Q.value=1.4,r.gain.setValueAtTime(0,i),r.gain.linearRampToValueAtTime(.3,i+.05),r.gain.setValueAtTime(.3,i+s-.12),r.gain.linearRampToValueAtTime(0,i+s),a.connect(r),r.connect(this.fx),r.connect(this.rv),[[311,"sawtooth",.5],[312.6,"sawtooth",.4],[392,"sawtooth",.34],[622,"square",.12]].forEach(([o,l,c])=>{let h=e.createOscillator(),d=e.createGain();h.type=l,h.frequency.setValueAtTime(o*.93,i),h.frequency.linearRampToValueAtTime(o,i+.07),d.gain.value=c,h.connect(d).connect(a),h.start(i),h.stop(i+s+.05)})}bump(t){let e=this.ctx();if(!e)return;let i=e.currentTime;this.osc("sine",118,i,.3,.5*t,0,.002,52),this.osc("triangle",236,i,.12,.22*t,0,.002,120),this.nz(i,.12,.5*t,"bandpass",620,.8,0,240),this.nz(i+.02,.35,.16*t,"highpass",1400,.5)}whistle(){let t=this.ctx();if(!t)return;let e=t.currentTime;[[0,.16],[.22,.55]].forEach(([i,s])=>{let r=e+i,a=t.createGain(),o=t.createOscillator(),l=t.createGain(),c=t.createGain();o.type="square",o.frequency.value=38,l.gain.value=.28,c.gain.value=.72,o.connect(l).connect(c.gain),a.gain.setValueAtTime(0,r),a.gain.linearRampToValueAtTime(.085,r+.015),a.gain.setValueAtTime(.085,r+s-.04),a.gain.linearRampToValueAtTime(0,r+s),[2350,2790].forEach(h=>{let d=t.createOscillator();d.frequency.value=h,d.connect(c),d.start(r),d.stop(r+s)}),o.start(r),o.stop(r+s),c.connect(a).connect(this.fx),a.connect(this.rv)})}hail(){let t=this.ctx();if(!t)return;let e=t.currentTime;[[Tn(74),0,.14],[Tn(79),.13,.26]].forEach(([i,s,r])=>{this.osc("triangle",i,e+s,r,.2),this.osc("square",i,e+s,r,.035)})}spinUp(){let t=this.ctx();if(!t)return;let e=t.currentTime;this.nz(e,.7,.3,"bandpass",500,.7,0,2100),this.nz(e+.62,.2,.55,"lowpass",900,.8),this.osc("sine",96,e+.62,.22,.4,0,.002,58)}cheer(){let t=this.ctx();if(!t)return;let e=t.currentTime;if(!this.ch){let l=t.sampleRate,c=l*5|0,h=t.createBuffer(2,c,l);for(let d=0;d<2;d++){let u=h.getChannelData(d);for(let f=0;f<520;f++){let p=Math.random(),x=Math.pow(p,.8)*4.6*l|0,m=l*(.006+Math.random()*.01)|0,g=(.12+Math.random()*.3)*Math.min(1,x/l*3)*Math.pow(1-x/c,.6),_=0,w=0,y=.18+Math.random()*.3;for(let S=0;S<m*3&&x+S<c;S++){let M=Math.random()*2-1;_+=(M-_)*y,w+=(_-w)*.06,u[x+S]+=(_-w)*g*Math.exp(-S/m)}}}this.ch=h}let i=t.createBufferSource(),s=t.createGain();i.buffer=this.ch,s.gain.value=.85,i.connect(s).connect(this.fx),i.start(e);let r=t.createBiquadFilter(),a=t.createBiquadFilter(),o=t.createGain();r.type=a.type="bandpass",r.frequency.value=760,r.Q.value=2.2,a.frequency.value=1180,a.Q.value=3,o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(.16,e+.35),o.gain.linearRampToValueAtTime(.12,e+1.3),o.gain.exponentialRampToValueAtTime(.001,e+3),r.connect(o),a.connect(o),o.connect(this.fx),o.connect(this.rv);for(let l=0;l<16;l++){let c=t.createOscillator(),h=t.createGain(),d=l%3?210+Math.random()*190:130+Math.random()*60,u=e+Math.random()*.3;c.type="sawtooth",c.frequency.setValueAtTime(d,u),c.frequency.linearRampToValueAtTime(d*1.42,u+.55),c.frequency.linearRampToValueAtTime(d*1.05,u+2.6),h.gain.value=.11,c.connect(h),h.connect(r),h.connect(a),c.start(u),c.stop(e+3.1)}}pluck(t){if(this.pk[t])return this.pk[t];let e=this.a,i=e.sampleRate,s=Tn(t),r=i*1.5|0,a=e.createBuffer(1,r,i),o=a.getChannelData(0),l=i/s,c=Math.floor(l),h=l-c,d=new Float32Array(c+1),u=0;for(let m=0;m<=c;m++)u+=(Math.random()*2-1-u)*.62,d[m]=u;let f=0,p=0,x=.9965-(t-60)*7e-5;for(let m=0;m<r;m++){let g=d[f],_=d[(f+1)%(c+1)],w=g+(_-g)*h,y=(w+p)*.5*x;p=w,o[m]=w*.9*Math.min(1,(r-m)/(i*.25)),d[f]=y,f=(f+1)%(c+1)}return this.pk[t]=a,a}pl(t,e,i,s){let r=this.a,a=r.createBufferSource(),o=r.createGain();if(a.buffer=this.pluck(t),o.gain.value=i,a.connect(o),r.createStereoPanner){let l=r.createStereoPanner();l.pan.value=s||0,o.connect(l),l.connect(this.mu)}else o.connect(this.mu);a.start(e)}pad(t,e,i,s){let r=this.a,a=r.createBiquadFilter(),o=r.createGain();a.type="lowpass",a.frequency.value=900,a.Q.value=.4,o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(s,e+i*.3),o.gain.setValueAtTime(s,e+i*.72),o.gain.linearRampToValueAtTime(0,e+i*1.12),a.connect(o),o.connect(this.mu),o.connect(this.rv),t.forEach(l=>[-5,6].forEach(c=>{let h=r.createOscillator();h.type="sawtooth",h.frequency.value=Tn(l),h.detune.value=c;let d=r.createGain();d.gain.value=.16,h.connect(d).connect(a),h.start(e),h.stop(e+i*1.15)}))}sched(t,e){let i=this.a,s=this.mus==="verseny"?112:96,r=60/s/2;this.nextT<i.currentTime-.5&&(this.nextT=i.currentTime+.1);let a=[[50,[62,66,69]],[45,[61,64,69]],[47,[62,66,71]],[43,[59,62,67]],[50,[62,66,69]],[43,[59,62,67]],[45,[61,64,69]],[45,[61,64,67]]],o=[[78,0,81,0,86,85,81,0],[81,0,0,76,78,0,76,73],[74,0,78,0,83,81,78,0],[79,0,78,76,74,0,0,0],[78,0,81,0,86,88,90,0],[91,90,88,86,83,0,86,0],[85,0,88,0,81,0,85,88],[86,0,0,0,81,0,78,0]];for(;this.nextT<i.currentTime+.22;){let l=this.step,c=(l>>3)%8,h=l&7,d=(l>>6)%4,u=this.nextT+(h&1?r*.08:0),[f,p]=a[c],x=this.mus==="verseny",m=e&&t.me&&t.me.leg>=t.race.C.route.length-2&&!t.me.fin;h===0&&this.pad(p,u,r*8,.2);let g=[0,1,2,1,0,2,1,2][h];if(this.pl(p[g]+(h===5?12:0),u,.26,h&1?.35:-.35),(h===0||h===4||x&&h===3)&&this.osc("triangle",Tn(f-(h===3?0:12)+(h===4?7:0)),u,r*2.6,.3,this.mu,.01),d!==0||!x){let _=o[c][h];_&&!(d===2&&c<4)&&this.pl(_,u,.4,.1)}(x||d>0)&&this.nz(u,.05,h&1?.05:.085,"highpass",6500,.7,this.mu),(x&&d>0||m)&&((h===0||h===4)&&this.osc("sine",120,u,.17,.5,this.mu,.002,46),(h===2||h===6)&&this.nz(u,.11,.14,"bandpass",1900,.8,this.mu)),this.step++,this.nextT+=r}}fanfare(){let t=this.ctx();if(!t)return;let e=t.currentTime+.05,i=.19,s=[[0,[62,66,69],1],[1,[62,66,69],.7],[2,[62,66,69],.7],[3,[67,71,74],2.6],[6,[66,69,74],1],[7,[69,73,76],1],[8,[69,74,78],5]],r=t.createBiquadFilter(),a=t.createGain();r.type="lowpass",r.Q.value=.9,r.frequency.value=2400,a.gain.value=.5,r.connect(a),a.connect(this.fx),a.connect(this.rv),s.forEach(([o,l,c])=>{let h=e+o*i,d=c*i;l.forEach(u=>[0,7,-6].forEach((f,p)=>{let x=t.createOscillator(),m=t.createGain();x.type="sawtooth",x.frequency.value=Tn(u),x.detune.value=f,m.gain.setValueAtTime(0,h),m.gain.linearRampToValueAtTime(.1,h+.03),m.gain.setValueAtTime(.085,h+d*.8),m.gain.linearRampToValueAtTime(0,h+d+.06),x.connect(m).connect(r),x.start(h),x.stop(h+d+.1)})),this.osc("sine",Tn(l[0]-24),h,d+.1,.28),c!==.7&&(this.osc("sine",92,h,.3,.5,0,.002,44),this.nz(h,.5,.1,"highpass",5200,.6))})}};function zd(n){let i=document.createElement("canvas");i.width=1536*2,i.height=1024*2;let s=i.getContext("2d");s.scale(2,2),s.imageSmoothingQuality="high",s.fillStyle="#fbf1e2",s.fillRect(0,0,1536,1024),n.bg&&s.drawImage(n.bg,0,0,1536,1024);let r=284,a=417,o=206;if(n.face){s.save(),s.beginPath(),s.arc(r,a,o,0,7),s.clip();let m=Math.max(o*2/n.face.width,o*2/n.face.height),g=n.face.width*m,_=n.face.height*m;s.drawImage(n.face,r-g/2,a-_/2,g,_);let w=s.createRadialGradient(r,a,o*.72,r,a,o);w.addColorStop(0,"rgba(20,30,60,0)"),w.addColorStop(1,"rgba(20,30,60,.30)"),s.fillStyle=w,s.fillRect(r-o,a-o,o*2,o*2),s.restore()}else if(n.logo){let g=330*n.logo.height/n.logo.width;s.save(),s.beginPath(),s.arc(r,a,o,0,7),s.clip(),s.fillStyle="rgba(255,255,255,.62)",s.fillRect(r-o,a-o,o*2,o*2),s.drawImage(n.logo,r-330/2,a-g/2,330,g),s.restore()}if(n.pl===2||n.pl===3){let y=s.getImageData(2524,1320,452,444),S=y.data;for(let M=0;M<444;M++)for(let v=0;v<452;v++){let b=(M*226*2+v)*4,R=Math.hypot(v/2+1262-1374,M/2+660-768);if(R>103)continue;let A=Math.min(1,(103-R)/5),P=(S[b]*.35+S[b+1]*.5+S[b+2]*.15)/255,D=n.pl===2?[P*268,P*272,P*284]:[P*268+18,P*186+2,P*128-6];for(let I=0;I<3;I++)S[b+I]=S[b+I]*(1-A)+Math.max(0,Math.min(255,D[I]))*A}s.putImageData(y,1262*2,660*2)}let l=1e3,c=860,h='Georgia,"Times New Roman",serif',d=(m,g,_,w,y,S,M)=>{let v=_;do{s.font=`${w} ${v}px ${h}`;try{s.letterSpacing=(S||0)+"px"}catch{}v--}while(s.measureText(m).width>(M||c)&&v>14);s.fillStyle=y,s.fillText(m,l,g);try{s.letterSpacing="0px"}catch{}};if(s.textAlign="center",s.textBaseline="alphabetic",n.logo){let g=92*n.logo.width/n.logo.height;s.drawImage(n.logo,l-g/2,66,g,92)}let u=s.createLinearGradient(0,170,0,260);u.addColorStop(0,"#c98f2c"),u.addColorStop(.5,"#a06c14"),u.addColorStop(1,"#7d5009"),d(O("OKLEVÉL"),252,94,"700",u,20),s.strokeStyle="#c39a3e",s.lineWidth=2;for(let m of[-1,1])s.beginPath(),s.moveTo(l+m*26,282),s.lineTo(l+m*330,282),s.stroke();s.save(),s.translate(l,282),s.fillStyle="#c39a3e",s.beginPath();for(let m=0;m<16;m++){let g=m&1?4.5:m%4?9:17;s.lineTo(Math.sin(m*Math.PI/8)*g,-Math.cos(m*Math.PI/8)*g)}s.fill(),s.restore(),d(O("a Zephyr Vitorlás-regattán"),328,30,"italic 400","#3a4664"),d(n.name,412,74,"700","#12295c"),d(`${n.nb} ${O("hajós mezőnyben, a")} ${n.place.i+1}. ${O("pályán")}: ${n.place.n}`,464,30,"400","#3a4664");let f=n.pl<=3?[O("I. HELYEZÉST"),O("II. HELYEZÉST"),O("III. HELYEZÉST")][n.pl-1]:`${n.pl}. ${O("HELYEZÉST")}`,p=n.pl===1?"#a8720f":n.pl===2?"#5d6a7d":n.pl===3?"#93511c":"#12295c";if(n.medal){s.save(),s.shadowColor="rgba(40,30,10,.35)",s.shadowBlur=14,s.shadowOffsetY=6;let m=158,g=m*n.medal.width/n.medal.height;s.font=`700 62px ${h}`;try{s.letterSpacing="3px"}catch{}let _=Math.min(620,s.measureText(f).width);try{s.letterSpacing="0px"}catch{}s.drawImage(n.medal,l-_/2-g-18,484,g,m),s.drawImage(n.medal,l+_/2+18,484,g,m),s.restore()}d(f,560,62,"700",p,3,620),d(O("ért el."),606,30,"400","#3a4664"),d(`${O("Idő")}: ${Hn(n.t)}   ·   ${O(n.lv==="v"?"Versenyző szint":"Szabadidős szint")}${n.lv==="v"&&!n.pen?"   ·   "+O("szabálytalanság nélkül"):""}`,684,26,"400","#3a4664",0,700),s.save(),s.textAlign="right",s.fillStyle="#12295c",s.font=`italic 400 24px ${h}`;let x=new Date;return s.fillText(`Zamárdi, ${x.toLocaleDateString("hu-HU",{year:"numeric",month:"long",day:"numeric"})}`,1470,86),s.restore(),i}function Ud(n){let t=n.toDataURL("image/jpeg",.93).split(",")[1],e=atob(t),i=new Uint8Array(e.length);for(let y=0;y<e.length;y++)i[y]=e.charCodeAt(y);let s=841.89,r=595.28,a=14,o=Math.min((s-2*a)/n.width,(r-2*a)/n.height),l=n.width*o,c=n.height*o,h=(s-l)/2,d=(r-c)/2,u=new TextEncoder,f=[],p=[],x=0,m=y=>{let S=typeof y=="string"?u.encode(y):y;f.push(S),x+=S.length},g=(y,S)=>{p[y]=x,m(y+` 0 obj
`+S+`
endobj
`)};m(`%PDF-1.4
`),g(1,"<< /Type /Catalog /Pages 2 0 R >>"),g(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>"),g(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${s} ${r}] /Resources << /XObject << /I 4 0 R >> >> /Contents 5 0 R >>`),p[4]=x,m(`4 0 obj
<< /Type /XObject /Subtype /Image /Width ${n.width} /Height ${n.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${i.length} >>
stream
`),m(i),m(`
endstream
endobj
`);let _=`q ${l.toFixed(2)} 0 0 ${c.toFixed(2)} ${h.toFixed(2)} ${d.toFixed(2)} cm /I Do Q`;g(5,`<< /Length ${_.length} >>
stream
${_}
endstream`);let w=x;return m(`xref
0 6
0000000000 65535 f 
`+[1,2,3,4,5].map(y=>String(p[y]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer
<< /Size 6 /Root 1 0 R >>
startxref
${w}
%%EOF`),new Blob(f,{type:"application/pdf"})}var Fd={"01":{w:1672,h:128,b:126},"02":{w:1672,h:194,b:191},"03":{w:1672,h:237,b:226},"04":{w:1672,h:277,b:275},"05":{w:1672,h:275,b:272},"06":{w:1672,h:288,b:285},"07":{w:1672,h:188,b:186},"08":{w:1672,h:256,b:253},"09":{w:1672,h:275,b:272},"10":{w:1672,h:330,b:327},"11":{w:1672,h:270,b:267},"12":{w:1672,h:291,b:284},"13":{w:1672,h:295,b:280},"14":{w:1672,h:275,b:273},"15":{w:1672,h:234,b:231},"16":{w:1672,h:249,b:246},"17":{w:1672,h:229,b:221},"18":{w:1672,h:349,b:344},"19":{w:1672,h:326,b:324},"20":{w:1672,h:304,b:301}};var kd=[{y:4,h:90},{y:98,h:90},{y:192,h:80}],He=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Qc={palya:null,hajnal:[5.3,7.6],nappal:[11,14.5],naplemente:[18.2,20.2],ejszaka:[21.4,23.4]},th=()=>matchMedia("(pointer:coarse)").matches,Or=()=>Math.min(innerWidth,innerHeight)<600,hl=class{constructor(t,e){this.env=t,this.host=e,this.st=new ll,this.set=this.st.d.set,this.mode="load",this.t=0,this.inp={rud:0,ease:0,spin:null},this.keys={},this.btn={},this.cam={yaw:0,sd:0,hgt:this.set.hgt,h:this.set.hgt,off:0,offT:-99,pit:0,fly:0},this.fps={n:0,t:0,s:1,lo:0,hi:0},this.img=s=>t.src("img/regatta3d/"+s),this.old=s=>t.src("img/regatta/"+s),this.P=Gi[tt(this.st.d.last|0,0,Gi.length-1)];let i=this.el=document.createElement("div");i.className="rg3",i.setAttribute("data-noi18n",""),i.innerHTML=`<style>${Pd}</style><canvas class="gl"></canvas><div class="tags"></div><div class="hud off"></div><div class="big hide"></div><div class="msg"></div><div class="screens"></div>`,e.insertBefore(i,e.querySelector(".gm-hd")),this.cv=i.querySelector("canvas.gl"),this.hud=i.querySelector(".hud"),this.tags=i.querySelector(".tags"),this.bigEl=i.querySelector(".big"),this.msgEl=i.querySelector(".msg"),this.scr=i.querySelector(".screens"),this.snd=new cl(t,this.set),this.buildHud(),this.bind(),this.title(!0),this.load()}$(t){return this.el.querySelector(t)}tex(t){return new Promise(e=>new _r().load(this.img(t),i=>{i.colorSpace=Fe,i.anisotropy=4,e(i)},null,()=>e(null)))}im(t){return new Promise(e=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>e(null),i.src=t})}async load(){let t=e=>{let i=this.$(".load b");i&&(i.style.width=e+"%")};try{t(8);let e=th()&&Or(),i=this.set.q==="auto"?e?1:2:+this.set.q;this.set.q==="auto"&&!e&&(navigator.hardwareConcurrency||4)>=8&&(i=3),this.q=i,await new Promise(o=>setTimeout(o,30)),this.E=new kr(this.cv,i),t(30);let[s,r,a]=await Promise.all([this.tex("tavol.webp"),this.tex("tavol_n.webp"),this.im(this.env.src("img/zephyr-logo-s.png"))]);this.pj=Fd,this.logo=a,this.E.shore.setFar({day:s,night:r,w:1672,h:272},kd),t(55),await this.setPlace(this.P),t(80),this.newRace(!0),t(92),await new Promise(o=>setTimeout(o,30)),this.E.light(this.hr(),this.P.sky,0,!0),this.ready=!0,t(100),this.mode==="load"&&this.title(!1)}catch(e){console.error(e),this.fail(e)}}fail(t){this.mode="fail",this.show(`<div class="scr sh on"><div class="pan" style="--w:560px"><h2>${O("A 3D megjelenítés nem indul")}</h2><div class="bd"><p style="font-size:18px;line-height:1.45">${O("Ezen a készüléken vagy böngészőben a 3D rajzolás nem érhető el. Frissítsd a böngészőt, vagy próbáld másik készüléken.")}</p></div></div></div>`)}async setPlace(t){this.P=t;let e=this.pj[t.id];if(this.hid===t.id)return;let[i,s]=await Promise.all([this.tex("p"+t.id+".webp"),this.tex("n"+t.id+".webp")]),r=this.htx;this.hid=t.id,this.htx=[i,s],this.E.shore.setHero({day:i,night:s,w:e.w,h:e.h,b:e.b},0),r&&r.forEach(a=>a&&a.dispose())}hr(){let t=Qc[this.set.tod]||this.P.tod,e=this.race,i=e?tt(e.t/(e.C.lenTot/4.3+30),0,1):0;return et(t[0],t[1],i)}sky(){let t=Qc[this.set.tod],e=this.P;if(!t)return e.sky;let i=this.set.tod;return i==="ejszaka"?"csillag":i==="naplemente"?e.sky==="csillag"?"este":e.sky:e.sky==="csillag"||e.sky==="este"?"gomoly":e.sky}newRace(t){let e=this.E,i=this.set.n,s=this.env.arc;this.dropRace();let r=this.set.lv==="v"?[.88,1,.955,1]:[.82,.96,.935,.995],o=[...Array(i).keys()].map(u=>{let f=u?(u*7+(this.seedK=this.seedK||0)*3)%(i-1)/Math.max(1,i-2):0;return{n:jo[u].n,look:jo[u],me:u===0,auto:!!t,sk:u?et(r[0],r[1],f):.95,spd:u?et(r[2],r[3],f):1}});this.seed=(Date.now()/1e3|0)%99991;let l=this.race=new Yo({place:this.P,level:this.set.lv,boats:o,seed:this.seed,prep:this.set.lv==="v"?34:28});this.me&&(this.me=null),this.me=l.me;let c=s&&s.img,h=this.st.d.name,d=Ed(l.boats.map(u=>({...u.look,me:u.me,logo:u.me?this.logo:null,face:u.me?c:null})),0,!e.Q.lite);if(this.fl=new rl(e,l.boats,{atlas:d}),e.sc.add(this.fl.g),this.wk=new al(e,l.boats),this.mk=new ol(e,l),e.sc.add(this.mk.g),this.vt=100,e.water.setWind(this.P.kn,l.W.dir),this.t0=0,this.cam.yaw=this.me.h,this.mapc&&(this.mapc._b=null),this.anC=null,this.buildList(),this.S0=0,this.fov=0,this.log=[],this.inp.spin=null,this.auto=null,this.nx=-1,this.resT=0,t)for(let u of l.boats)u.v=4}dropRace(){let t=this.E;this.race&&(t.sc.remove(this.fl.g),this.fl.free(),t.wsc.clear(),t.sc.remove(this.wk.sp,this.mk.am2),this.wk.free(),t.sc.remove(this.mk.g),this.mk.free(),t.hideRefl.length=0,this.race=null)}show(t,e){this.scr.innerHTML=t||"";let i=this.scr.firstElementChild;i&&requestAnimationFrame(()=>i.classList.add("on")),e||(this.scr.scrollTop=0),this.host.focus&&!this.scr.querySelector("input")&&this.host.focus({preventScroll:!0})}bgImg(){let t=innerHeight>innerWidth;return this.old(t?"kezdo_a.webp":"kezdo_f.webp")}face(t){let e=this.env.arc,i=e&&e.thumb?e.thumb(t||128):null;return i?`<span class="face" style="background-image:url(${i})"></span>`:`<span class="face">${si.arc}</span>`}title(t){this.mode=t?"load":"title",this.hudOn(!1);let e=this.st.d.name,i=this.P;this.show(`<div class="scr ttl on" style="background-image:linear-gradient(rgba(4,14,34,0) 45%,rgba(4,14,34,.62)),url('${this.bgImg()}')">${t?`<div class="load">${O("A pálya előkészítése…")}<div><b></b></div></div>`:`<div class="bx"><button class="who gls" data-a="prof">${this.face(104)}<span>${e?He(e):O("Add meg a neved és az arcképed!")}</span></button><button class="btn go big1" data-a="go">${si.play} ${O("Verseny")}: ${i.i+1}. ${He(i.n)}</button><div class="row"><button class="btn na" data-a="sel">${O("Pályák")}</button><button class="btn na" data-a="set">${O("Beállítások")}</button><button class="btn na" data-a="rank">${O("Ranglista")}</button><button class="btn na" data-a="rules">${O("Szabályok")}</button></div></div>`}</div>`)}thumb(t){let e=Qc[this.set.tod]||t.tod,i=e[0]>19.4||e[0]<5.2,s=e[0]>17.4&&!i;return`<span class="im" style="background-image:${i?"linear-gradient(#071434,#1c3a74)":s?"linear-gradient(#5a7fb8,#ffb877)":e[0]<7?"linear-gradient(#86a9d6,#ffd3ae)":"linear-gradient(#3b86d2,#c9e6f7)"}"><i style="background-image:url('${this.img((i?"n":"p")+t.id+".webp")}');${i?`-webkit-mask-image:url('${this.img("p"+t.id+".webp")}');mask-image:url('${this.img("p"+t.id+".webp")}');-webkit-mask-size:112% auto;mask-size:112% auto;-webkit-mask-position:50% calc(100% - 13px);mask-position:50% calc(100% - 13px);-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat`:s?"filter:sepia(.35) saturate(1.25) brightness(.92)":""}"></i></span>`}sel(){this.mode="sel";let t=this.st.d.med,e=this.st.d.best;this.show(`<div class="scr sh"><div class="pan" style="--w:1060px"><h2>${O("Pályaválasztó")}<small class="hidem">${O("20 helyszín · mindig legalább 3 kerülőbója")}</small></h2><div class="bd"><div class="grid">${Gi.map(s=>`<button class="cc${s===this.P?" sel1":""}" data-a="pl" data-i="${s.i}">${this.thumb(s)}<span class="nr">${s.i+1}</span>${t[s.i]?`<img class="md" src="${this.img("erem_"+["arany","ezust","bronz"][t[s.i]-1]+".webp")}" alt="">`:""}<span class="tx"><b>${He(s.n)}</b>${Kc(s,!1)}<small>${O(s.t.n)}</small><small class="w">${s.nr} ${O("kerülés")} · ${s.kn} ${O("csomó")}${e[s.i]?` · ${Ur(e[s.i].t)}`:""}</small></span></button>`).join("")}</div></div><div class="ft"><button class="btn na" data-a="home">‹ ${O("Vissza")}</button></div></div></div>`);let i=this.$(".cc.sel1");i&&i.scrollIntoView({block:"center"})}setts(t){this.mode=this.mode==="pause"?"pause":"set",this.setBack=t||"title";let e=this.set,i=(s,r)=>`<div class="seg">${r.map(([a,o,l])=>`<button data-a="opt" data-k="${s}" data-v="${a}" class="${String(e[s])===String(a)?"on":""}">${O(o)}${l?`<small>${O(l)}</small>`:""}</button>`).join("")}</div>`;this.show(`<div class="scr sh"><div class="pan" style="--w:760px"><h2>${O("Beállítások")}</h2><div class="bd"><div class="fl"><label>${O("Szint")}</label>${i("lv",[["sz","Szabadidős","Ütközni is lehet, nincs büntetés"],["v","Versenyző","Minden szabály él, büntetés: 360°-os forduló"]])}</div><div class="fl"><label>${O("Hajók száma")}</label>${i("n",[[12,"12 hajó"],[14,"14 hajó"],[16,"16 hajó"]])}</div><div class="fl"><label>${O("Napszak")}</label>${i("tod",[["palya","A pályához illő","futam közben is változik"],["hajnal","Hajnal"],["nappal","Nappal"],["naplemente","Naplemente"],["ejszaka","Éjszaka"]])}</div><div class="fl"><label>${O("Segítség a kormányzáshoz")}</label>${i("help",[[1,"Mutasd a jó irányt","zöld ív a szélműszeren"],[0,"Nem kérek"]])}</div><div class="fl"><label>${O("Hang")}</label>${i("snd",[[1,"Hangok be"],[0,"Hangok ki"]])}<div style="height:8px"></div>${i("mus",[[1,"Zene be"],[0,"Zene ki"]])}</div><div class="fl"><label>${O("Képminőség")}</label>${i("q",[["auto","Automatikus"],["1","Takarékos"],["2","Szép"],["3","Legszebb"]])}</div></div><div class="ft"><button class="btn go" data-a="setok">${O("Rendben")}</button></div></div></div>`)}prof(t){this.pnext=t||null,this.mode="prof";let e=this.env.arc&&this.env.arc.has;this.show(`<div class="scr sh"><div class="pan" style="--w:560px"><h2>${O("Név és arckép")}</h2><div class="bd"><div class="pf">${this.face(264)}<div><p style="margin:0 0 12px;font-size:17px;line-height:1.4">${O("Az arcképed a dobogón, az oklevélen, a ranglistán és a hajód vitorláján is megjelenik. A kép ezen a készüléken marad.")}</p><button class="btn na sm" data-a="foto">${O(e?"Arckép cseréje":"Arckép feltöltése")}</button></div></div><div class="fl"><label>${O("A neved")}</label><input class="nmv" maxlength="22" autocomplete="off" value="${He(this.st.d.name)}" placeholder="${O("Írd ide a neved")}"></div></div><div class="ft"><button class="btn go" data-a="profok">${O("Rendben")}</button></div></div></div>`);let i=this.$("input.nmv");["keydown","keyup","keypress"].forEach(s=>i.addEventListener(s,r=>{r.stopPropagation(),s==="keydown"&&r.key==="Enter"&&this.act("profok")}))}brief(){this.mode="brief",this.hudOn(!1),this.cam.fly=0;let t=this.P,e=this.race.C,i=this.set.lv==="v",s=t.t.route.map(r=>r[0]==="G"?`<li><i>${si.kapu}</i>${O("Kapu: át a két bója között")}</li>`:(()=>{let a=e.route[t.t.route.indexOf(r)];return`<li><i>${a.m.n}</i>${O(a.s>0?"balkézről hagyd, balra fordulj":"jobbkézről hagyd, jobbra fordulj")}</li>`})()).join("");this.show(`<div class="scr sh"><div class="pan" style="--w:980px"><h2>${t.i+1}. ${He(t.n)}<small>${O(t.t.n)}</small></h2><div class="bd"><div class="brf">${Kc(t,!0,this.set.n)}<div><div class="chips"><span>${si.szel} ${t.kn} ${O("csomó")}</span><span>${si.hajo} ${this.set.n} ${O("hajó")}</span><span>${O(i?"Versenyző szint":"Szabadidős szint")}</span></div><p>${O(t.t.d)} ${O(t.tip)}</p><ol>${s}<li><i class="c">${si.cel}</i>${O("befutó a kék bóják között")}</li></ol><p>${i?`<b style="color:#ffdf96">${O("Szabályok:")}</b> ${O("a jobbcsapáson haladónak elsőbbsége van, a bójához nem érhetsz hozzá. Szabálytalanságért 360°-os fordulót kell tenned, még a befutó előtt.")}`:O("Ütközni is lehet: nincs büntetés, csak lassulsz. A gép állítja a vitorlákat, neked csak kormányozni kell.")}</p></div></div></div><div class="ft"><button class="btn na" data-a="sel">‹ ${O("Pályák")}</button><button class="btn go" data-a="start">${O("Rajthoz")} ›</button></div></div></div>`)}start(){this.show(""),this.mode="race",this.hudOn(!0),this.big(null),this.cam.yaw=this.me.h,this.cam.fly=0,this.snd.start(),this.st.d.runs?this.say(O("Várj a rajtvonal mögött a rajtig!"),"",4.5):this.say(O(th()?"Kormányzás: a két nagy nyíl. A többit a hajó intézi.":"Kormányzás: ← → nyilak. Forduló: szóköz. Nézetmagasság: egérgörgő."),"",7,O("Várj a rajtvonal mögött a rajtig!")),this.lastC=99}pause(){this.mode==="race"&&(this.mode="pause",this.hudOn(!1),this.show(`<div class="scr sh"><div class="pan" style="--w:430px"><h2>${O("Szünet")}</h2><div class="bd" style="display:grid;gap:12px"><button class="btn go" data-a="res">${si.play} ${O("Folytatás")}</button><button class="btn na" data-a="again">${si.ujra} ${O("Újrakezdés")}</button><button class="btn na" data-a="psel">${O("Pályák")}</button><button class="btn na" data-a="pset">${O("Beállítások")}</button><button class="btn na" data-a="prules">${O("Szabályok")}</button></div></div></div>`))}resume(){this.show(""),this.mode="race",this.hudOn(!0)}rules(t){this.rback=t||"title";let e=[10,11,12,13,18,15,16,21,31];this.mode=t==="pause"?"pause":"rules",this.show(`<div class="scr sh"><div class="pan" style="--w:820px"><h2>${O("Szabályok")}<small>${O("a Vitorlázás Versenyszabályai szerint")}</small></h2><div class="bd"><div class="rl"><div><b>${O("Jobbcsapás")}:</b> ${O("a szél a hajó jobb oldala felől jön.")} <b>${O("Balcsapás")}:</b> ${O("a szél a bal oldal felől jön.")}</div>${e.map(i=>`<div><b>${i}. ${O(Wi[i][0])}.</b> ${O(Wi[i][1])}</div>`).join("")}<div><b>${O("Büntetés")}:</b> ${O("a versenykiírásunk szerint minden szabálytalanságért egy teljes, 360°-os fordulót kell tenni, távol a többiektől. Amíg nincs meg, a befutó nem érvényes.")}</div><div><b>${O("Szabadidős szint")}:</b> ${O("nincs büntetés, ütközni is lehet. A gépi ellenfelek itt is igyekeznek kitérni.")}</div></div></div><div class="ft"><button class="btn go" data-a="rback">${O("Rendben")}</button></div></div></div>`)}results(){this.mode="done",this.hudOn(!1);let t=this.race;if(!this.res){t.finishAll();let h=this.me,d=t.ord.slice().sort((g,_)=>g.fin-_.fin),u=d.indexOf(h)+1,f=h.finT-0,p={n:this.st.d.name||O("Játékos"),c:this.P.i,lv:this.set.lv,t:f,pl:u,nb:t.boats.length,d:Date.now(),pen:h.pens.length},x=this.env.arc&&this.env.arc.thumb?this.env.arc.thumb(56):null;x&&(p.a=x);let m=h.dnf?{}:this.st.add(p);h.dnf||this.st.cupAdd(this.P.i,d.map(g=>g.i)),this.res={ord:d,pl:u,t:f,inf:m,r:p},this.st.d.last=this.P.i,this.st.save()}let{ord:e,pl:i,t:s,inf:r}=this.res,a=this.me,o=i<=3&&!a.dnf?["arany","ezust","bronz"][i-1]:null,l=(h,d)=>`<tr class="${h.me?"me":""}"><td class="n">${d<3&&!h.dnf?`<img class="mm" src="${this.img("erem_"+["arany","ezust","bronz"][d]+".webp")}" alt="${d+1}.">`:d+1+"."}</td><td><span class="dot" style="background:${h.look.c}"></span>${h.me?He(this.st.d.name||O("Te"))+" – ":""}${He(h.n)}</td><td class="n hidem">${h.dnf?"":d?"+"+Hn(h.finT-e[0].finT):""}</td><td class="n">${h.dnf?O("nem ért be"):Hn(h.finT)}</td></tr>`,c=a.pens;this.show(`<div class="scr sh"><div class="pan" style="--w:760px"><h2>${o?`<img src="${this.img("erem_"+o+".webp")}" style="height:62px;margin:-8px 0" alt="">`:""}${a.dnf?O("Nem értél be"):`${i}. ${O("hely")}`}<small>${He(this.P.n)}<br>${a.dnf?"":Hn(s)}${r.record?" · "+O("pályacsúcs!"):""}</small></h2><div class="bd"><table>${e.map(l).join("")}</table>${c.length?`<h3 style="margin:16px 0 8px;font-size:19px;color:#ffdf96">${O("Szabálytalanságaid")}</h3><div class="rl">${c.map(h=>`<div><b>${Ur(Math.max(0,h.t))} · ${h.rule}. ${O(Wi[h.rule][0])}.</b> ${O(Wi[h.rule][1])} ${this.why(h)}</div>`).join("")}</div>`:""}</div><div class="ft">${o?`<button class="btn go" data-a="award">${si.erem} ${O(this.award?"Éremátadás":"Oklevél")}</button>`:a.dnf?"":`<button class="btn na" data-a="cert">${O("Oklevél")}</button>`}<button class="btn na" data-a="again">${si.ujra} ${O("Újra")}</button><button class="btn ${o?"na":"go"}" data-a="next">${this.P.i<Gi.length-1?O("Következő pálya"):O("Pályák")} ›</button></div></div></div>`)}why(t){let e=t.vic;if(t.rule===31)return"";let i=s=>O(s>0?"jobbcsapáson":"balcsapáson");return e?`<br><small style="font-size:15px;opacity:.9">${O("Te")} ${i(t.side)}, ${He(e.n)} ${i(t.vside)}.</small>`:""}rank(t){this.mode="rank",t=t||"cup";let e=this.st.d,i=(r,a)=>`<button data-a="rtab" data-v="${r}" class="${t===r?"on":""}">${O(a)}</button>`,s="";if(t==="cup"){let r=this.st.cupTable();s=r.k?`<p style="margin:0 0 10px;font-size:17px">${O("Balatoni Kupa – minden pályán az utolsó futamod számít.")} ${r.k}/20 ${O("pálya")}</p><table><tr><th class="n"></th><th>${O("Hajó")}</th><th class="n">${O("Pont")}</th></tr>${r.rows.map((a,o)=>{let l=jo[a.i];return`<tr class="${a.i===0?"me":""}"><td class="n">${o+1}.</td><td>${a.i===0?`<span class="f2" ${this.env.arc&&this.env.arc.has?`style="background-image:url(${this.env.arc.thumb(68)})"`:""}>${this.env.arc&&this.env.arc.has?"":si.arc}</span>`:`<span class="dot" style="background:${l.c}"></span>`}${a.i===0?He(e.name||O("Te"))+" – ":He(l.k)+" – "}${He(l.n)}</td><td class="n">${a.p}</td></tr>`}).join("")}</table>`:`<p style="font-size:18px">${O("Még nincs befutott futamod. Indulj el az első pályán!")}</p>`}else if(t==="rec"){let r=Gi.map(a=>[a,e.rec.filter(o=>o.c===a.i).sort((o,l)=>o.t-l.t).slice(0,5)]).filter(a=>a[1].length);s=r.length?r.map(([a,o])=>`<h3 style="margin:14px 0 4px;font-size:19px;color:#ffdf96">${a.i+1}. ${He(a.n)}</h3><table>${o.map((l,c)=>`<tr><td class="n">${c+1}.</td><td><span class="f2" ${l.a?`style="background-image:url(${l.a})"`:""}>${l.a?"":si.arc}</span>${He(l.n)}</td><td class="hidem">${O(l.lv==="v"?"Versenyző":"Szabadidős")}</td><td class="n">${l.pl}. ${O("hely")}</td><td class="n">${Hn(l.t)}</td></tr>`).join("")}</table>`).join(""):`<p style="font-size:18px">${O("Még nincs pályacsúcs.")}</p>`}else{let r=Gi.filter(o=>e.med[o.i]),a=o=>r.filter(l=>e.med[l.i]===o).length;s=`<div style="display:flex;gap:22px;justify-content:center;margin:4px 0 14px">${["arany","ezust","bronz"].map((o,l)=>`<div style="text-align:center;font-size:26px;font-weight:800"><img src="${this.img("erem_"+o+".webp")}" style="height:118px;display:block;opacity:${a(l+1)?1:.35}" alt="">${a(l+1)}</div>`).join("")}</div>${r.length?`<table>${r.map(o=>`<tr><td><img class="mm" src="${this.img("erem_"+["arany","ezust","bronz"][e.med[o.i]-1]+".webp")}" alt=""></td><td>${o.i+1}. ${He(o.n)}</td><td class="n">${e.best[o.i]?Hn(e.best[o.i].t):""}</td></tr>`).join("")}</table>`:`<p style="font-size:18px;text-align:center">${O("Érem az első három helyért jár.")}</p>`}`}this.show(`<div class="scr sh"><div class="pan" style="--w:800px"><h2>${O("Ranglista")}</h2><div class="bd"><div class="seg" style="margin-bottom:14px">${i("cup","Balatoni Kupa")}${i("rec","Pályacsúcsok")}${i("med","Érmeim")}</div>${s}</div><div class="ft"><button class="btn na" data-a="home">‹ ${O("Vissza")}</button></div></div></div>`)}async cert(){this.mode="cert";let t=this.res;if(!t)return;this.show(`<div class="scr cert"><p style="font-size:20px;font-weight:800">${O("Az oklevél készül…")}</p></div>`);let e=await this.im(this.img("oklevel.webp")),i=t.pl<=3?await this.im(this.img("erem_"+["arany","ezust","bronz"][t.pl-1]+".webp")):null,r=(this.cc=zd({bg:e,medal:i,logo:this.logo,face:this.env.arc&&this.env.arc.img,name:this.st.d.name||O("Játékos"),pl:t.pl,nb:t.r.nb,place:this.P,t:t.t,lv:this.set.lv,pen:t.r.pen})).toDataURL("image/jpeg",.92);this.cu=r,this.show(`<div class="scr cert"><img class="ck" src="${r}" alt="${O("Oklevél")}"><div class="ft"><button class="btn go" data-a="cpng">${si.le} ${O("Letöltés")}</button><button class="btn na" data-a="cpdf">${si.le} PDF</button><button class="btn na" data-a="cprn">${si.nyomt} ${O("Nyomtatás")}</button><button class="btn na" data-a="cback">${O("Bezárás")}</button></div></div>`)}dl(t,e){let i=URL.createObjectURL(t),s=document.createElement("a");s.href=i,s.download=e,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),8e3)}cname(t){return"Zephyr-regatta-oklevel-"+(this.st.d.name||"jatekos").normalize("NFD").replace(/[^\w]+/g,"")+"."+t}print(){let t=document.createElement("style");t.id="rg3prn",t.textContent="@media screen{#rg3pi{display:none}}@media print{@page{size:A4 landscape;margin:8mm}html,body{background:#fff!important;margin:0!important;height:auto!important;overflow:visible!important}body>*{display:none!important}#rg3pi{display:block!important;position:static!important;width:100%!important;height:auto!important;max-height:190mm;object-fit:contain}}";let e=new Image;e.id="rg3pi",e.onload=()=>{document.head.appendChild(t),document.body.appendChild(e);let i=()=>{t.remove(),e.remove(),removeEventListener("afterprint",i)};addEventListener("afterprint",i),setTimeout(()=>{try{window.print()}catch{}setTimeout(i,6e4)},60)},e.src=this.cu}act(t,e){switch(e=e||{},this.snd.click(),t){case"go":if(!this.st.d.name&&!this.asked){this.asked=!0,this.prof("go");return}this.go(this.P);break;case"pl":this.go(Gi[+e.i]);break;case"sel":this.sel();break;case"psel":this.sel();break;case"home":this.title(!1);break;case"set":this.setts("title");break;case"pset":this.setts("pause");break;case"prof":this.prof();break;case"foto":this.env.arc.editor(()=>{let i=this.$("input.nmv");i&&(this.st.d.name=i.value.trim().slice(0,22)),this.prof(this.pnext)});break;case"profok":{let i=this.$("input.nmv");this.st.d.name=(i?i.value:"").trim().slice(0,22),this.st.save(),document.activeElement&&document.activeElement.blur(),this.host.focus&&this.host.focus(),this.pnext==="go"?this.go(this.P):this.title(!1);break}case"opt":{let i=e.v;this.set[e.k]=e.k==="n"||e.k==="help"||e.k==="snd"||e.k==="mus"?+i:i,this.st.save(),this.snd.opt(),(e.k==="q"||e.k==="n"||e.k==="lv")&&(this.dirty=e.k==="q"?2:Math.max(this.dirty||0,1));let s=this.$(".bd"),r=s.scrollTop;this.setts(this.setBack),this.$(".scr").classList.add("on"),this.$(".bd").scrollTop=r;break}case"setok":this.setBack==="pause"?(this.dirty=0,this.pauseBack()):this.title(!1);break;case"start":this.start();break;case"res":this.resume();break;case"again":this.go(this.P);break;case"next":this.P.i<Gi.length-1?this.go(Gi[this.P.i+1]):this.sel();break;case"rules":this.rules("title");break;case"prules":this.rules("pause");break;case"rback":this.rback==="pause"?this.pauseBack():this.title(!1);break;case"rank":this.rank("cup");break;case"rtab":this.rank(e.v),this.$(".scr").classList.add("on");break;case"cert":this.cert();break;case"award":this.award?this.award():this.cert();break;case"cback":this.results();break;case"cpng":this.cc.toBlob(i=>this.dl(i,this.cname("png")),"image/png");break;case"cpdf":this.dl(Ud(this.cc),this.cname("pdf"));break;case"cprn":this.print();break}}pauseBack(){this.mode="race",this.pause()}async go(t){if(this.busy)return;this.busy=!0,this.res=null;let e=this.show(`<div class="scr sh on"><div class="load" style="bottom:46%">${O("A pálya előkészítése…")}<div><b style="width:60%"></b></div></div></div>`);this.hudOn(!1),this.mode="wait",await new Promise(i=>setTimeout(i,40));try{if(this.dirty===2){this.dropRace(),this.E.free();let i=this.cv.cloneNode();this.cv.replaceWith(i),this.cv=i,this.hid=null,this.dirty=0,await this.load2(t)}else await this.setPlace(t);this.dirty=0,this.seedK=(this.seedK||0)+1,this.newRace(!1),this.E.light(this.hr(),this.sky(),this.t,!0),this.brief()}catch(i){console.error(i),this.fail(i)}this.busy=!1}async load2(t){let e=th()&&Or(),i=this.set.q==="auto"?e?1:2:+this.set.q;this.q=i,this.E=new kr(this.cv,i),this.bindCv();let[s,r]=await Promise.all([this.tex("tavol.webp"),this.tex("tavol_n.webp")]);this.E.shore.setFar({day:s,night:r,w:1672,h:272},kd),await this.setPlace(t)}buildHud(){let t=e=>`background-image:url('${this.img("g_"+e+".webp")}')`;this.hud.innerHTML=`<div class="pos gls"><div class="p1"><span class="pl">–</span><span class="pn"></span><span class="tm">0:00</span></div><div class="nx"><i>1</i><span></span></div><div class="pb"></div></div><div class="lst gls"></div><div class="wind pe" data-h="mapt"><img src="${this.img("muszer.webp")}" alt=""><canvas width="400" height="400"></canvas></div><div class="wtx gls"><div class="w1"><span></span><small></small></div><div class="w2"><div><b>0</b>${O("szél")}<span class="hidem">, ${O("csomó")}</span></div><div><b>0</b>${O("sebesség")}</div></div></div><div class="map gls"><canvas width="408" height="380"></canvas></div><button class="rb pz" data-h="pause" aria-label="${O("Szünet")}" style="${t("szunet")}"></button><button class="rb bl" data-h="L" aria-label="${O("Balra")}" style="${t("bal")}"></button><button class="rb br" data-h="R" aria-label="${O("Jobbra")}" style="${t("jobb")}"></button><div class="mid"><button class="rb" data-h="tack" aria-label="${O("Forduló")}" style="${t("fordulo")}"><span>${O("Forduló")}</span></button><button class="rb hide" data-h="spin" aria-label="${O("Spinakker")}" style="${t("spinakker")}"><span>${O("Spinakker")}</span></button><button class="rb hide pen" data-h="pen" aria-label="360°" style="${t("kor")}"><span>360°</span></button></div><div class="cam gls pe"><img src="${this.img("g_nezet.webp")}" alt=""><div class="tr" role="slider" aria-label="${O("Nézet magassága")}"><div class="kn"></div></div></div><div class="camn gls"></div>`,this.h={pl:this.$(".pos .pl"),pn:this.$(".pos .pn"),tm:this.$(".pos .tm"),nx:this.$(".pos .nx i"),nt:this.$(".pos .nx span"),pb:this.$(".pb"),ls:this.$(".lst"),w:this.$(".wind canvas"),wt:this.$(".wtx"),kn:this.$(".cam .kn"),cn:this.$(".camn"),sp:this.$('[data-h="spin"]'),pe:this.$('[data-h="pen"]'),tk:this.$('[data-h="tack"]')},this.mapc=this.$(".map canvas"),this.knob(),this.tag=document.createElement("div"),this.tag.className="tag",this.tag.innerHTML='<b><i>1</i></b><em class="ar"></em><span></span>',this.sel1=document.createElement("div"),this.sel1.className="sel",this.tags.append(this.tag,this.sel1),this.tags.style.display="none",this.nmE=Array.from({length:5},()=>{let e=document.createElement("div");return e.className="nm",e.innerHTML="<i></i><span></span>",this.tags.appendChild(e),e}),this.hailE=document.createElement("div"),this.hailE.className="nm hail",this.hailE.style.display="none",this.tags.appendChild(this.hailE)}buildList(){this.h.ls.innerHTML=this.race.boats.map(()=>"<div><u></u><i></i><span></span><em></em></div>").join(""),this.h.pb.innerHTML=this.race.C.route.map(()=>"<b></b>").join("")}hudOn(t){this.hud.classList.toggle("off",!t),this.tags.style.display=t?"":"none",t||(this.msgEl.innerHTML="",this.bigEl.classList.add("hide"),this.btn={})}knob(){this.h.kn.style.top=`calc(16px + ${(1-this.cam.hgt)*100}% - ${(1-this.cam.hgt)*32}px)`}setH(t){this.cam.hgt=tt(t,0,1),this.knob(),this.set.hgt=+this.cam.hgt.toFixed(3);let e=this.cam.hgt<.12?"Fedélzet":this.cam.hgt<.42?"Hajó mögött":this.cam.hgt<.78?"Magasból":"Madártávlat";this.h.cn.textContent=O("Nézet")+": "+O(e),this.h.cn.classList.add("on"),clearTimeout(this.cnT),this.cnT=setTimeout(()=>{this.h.cn.classList.remove("on"),this.st.save()},1100)}say(t,e,i,s){let r=document.createElement("div");for(r.className="gls "+(e||""),r.innerHTML=He(t)+(s?`<small>${He(s)}</small>`:""),this.msgEl.appendChild(r);this.msgEl.children.length>(Or()?2:3);)this.msgEl.firstChild.remove();setTimeout(()=>{r.classList.add("out"),setTimeout(()=>r.remove(),380)},(i||3)*1e3)}big(t,e,i){let s=this.bigEl;if(t==null){s.classList.add("hide");return}s.className="big"+(i?" go":""),s.innerHTML=(e?`<small>${He(e)}</small>`:"")+He(t)}bindCv(){let t=this.cv,e=this.ptr=new Map;t.addEventListener("pointerdown",s=>{e.set(s.pointerId,[s.clientX,s.clientY]);try{t.setPointerCapture(s.pointerId)}catch{}this.pin=null,s.preventDefault(),this.host.focus&&this.host.focus({preventScroll:!0})}),t.addEventListener("pointermove",s=>{let r=e.get(s.pointerId);if(r&&(e.size===1&&this.mode==="race"&&(this.cam.off=tt(this.cam.off-(s.clientX-r[0])*.006,-Math.PI,Math.PI),this.cam.pit=tt(this.cam.pit+(s.clientY-r[1])*.0022,-.3,.45),this.cam.offT=this.t),r[0]=s.clientX,r[1]=s.clientY,e.size===2)){let[a,o]=[...e.values()],l=Math.hypot(a[0]-o[0],a[1]-o[1]);this.pin&&this.setH(this.cam.hgt-(l-this.pin)*.0032),this.pin=l}});let i=s=>{e.delete(s.pointerId),this.pin=null};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("wheel",s=>{this.mode==="race"&&this.setH(this.cam.hgt+tt(s.deltaY,-60,60)*9e-4),s.preventDefault()},{passive:!1}),["touchstart","touchmove"].forEach(s=>t.addEventListener(s,r=>r.cancelable&&r.preventDefault(),{passive:!1}))}bind(){this.bindCv();let t=this.el;this.scr.addEventListener("click",r=>{let a=r.target.closest("[data-a]");a&&(r.stopPropagation(),this.act(a.dataset.a,a.dataset))}),["touchstart","touchmove","pointerdown","pointermove","wheel"].forEach(r=>this.scr.addEventListener(r,a=>a.stopPropagation(),{passive:!0})),this.hud.addEventListener("pointerdown",r=>{let a=r.target.closest("[data-h]");if(!a)return;r.preventDefault();let o=a.dataset.h;try{a.setPointerCapture(r.pointerId)}catch{}this.snd.wake(),o==="L"||o==="R"?(this.btn[o]=1,a.classList.add("on"),this.auto=null):o==="tack"?this.tack():o==="spin"?this.spinT():o==="pen"?this.penT():o==="pause"?this.pause():o==="mapt"&&this.$(".map").classList.toggle("hide")});let e=r=>{let a=r.target.closest&&r.target.closest("[data-h]");a&&(a.dataset.h==="L"||a.dataset.h==="R")&&(this.btn[a.dataset.h]=0,a.classList.remove("on"))};this.hud.addEventListener("pointerup",e),this.hud.addEventListener("pointercancel",e),this.hud.addEventListener("lostpointercapture",e),this.hud.addEventListener("contextmenu",r=>r.preventDefault());let i=this.$(".cam .tr"),s=r=>{let a=i.getBoundingClientRect();this.setH(1-(r.clientY-a.top-16)/(a.height-32))};i.addEventListener("pointerdown",r=>{this._cd=1;try{i.setPointerCapture(r.pointerId)}catch{}s(r),r.preventDefault(),r.stopPropagation()}),i.addEventListener("pointermove",r=>{this._cd&&s(r)}),["pointerup","pointercancel"].forEach(r=>i.addEventListener(r,()=>{this._cd=0})),this.hud.addEventListener("wheel",r=>{this.mode==="race"&&this.setH(this.cam.hgt+tt(r.deltaY,-60,60)*9e-4)},{passive:!0}),this.vis=()=>{document.hidden&&this.mode==="race"&&this.pause(),document.hidden&&this.snd.quiet()},document.addEventListener("visibilitychange",this.vis)}key(t,e){let i=t.length===1?t.toLowerCase():t;i==="ArrowLeft"||i==="a"?(this.keys.L=e,e&&(this.auto=null)):i==="ArrowRight"||i==="d"?(this.keys.R=e,e&&(this.auto=null)):i==="ArrowDown"?this.keys.E=e:e&&(this.mode==="race"?i===" "?this.tack():i==="s"?this.spinT():i==="x"?this.penT():i==="p"?this.pause():i==="ArrowUp"||i==="PageUp"||i==="+"?this.setH(this.cam.hgt+.07):i==="PageDown"||i==="-"?this.setH(this.cam.hgt-.07):i==="c"?this.setH(this.cam.hgt<.12?.3:this.cam.hgt<.42?.6:this.cam.hgt<.78?1:0):i==="m"&&this.$(".map").classList.toggle("hide"):this.mode==="pause"&&i==="p"?this.act("res"):this.mode==="brief"&&(i==="Enter"||i===" ")?this.act("start"):this.mode==="title"&&i==="Enter"&&this.act("go"))}tack(){let t=this.me;if(this.mode!=="race"||t.fin)return;let e=Math.abs(t.twa);if(e<95*ct)this.auto={h:t.twd+t.side*Kt,k:"t"};else{let i=Math.max(e,142*ct);this.auto={h:t.twd+t.side*i,k:"g",s:t.side}}this.snd.click()}spinT(){let t=this.me;if(Math.abs(t.twa)<70*ct&&t.spT<.5){this.say(O("Spinakkert csak raumban és hátszélben lehet húzni."),"",2.6);return}this.inp.spin=!(t.spT>.5),this.spMan=this.t}penT(){let t=this.me;if(!t.pen||this.mode!=="race")return;let e=Math.abs(t.twa)<95*ct?t.twa>0?-1:1:t.twa>0?1:-1;this.auto={spin:e,n:t.pen,w:0},this.snd.click()}freeTurn(t){let e=this.me,i=this.race,s=5.6,r=e.x+Math.cos(e.h)*s*t+Ct(e.h)*2,a=e.z+Math.sin(e.h)*s*t+Lt(e.h)*2,o=99;for(let l of i.obst)o=Math.min(o,Xt(l.x-r,l.z-a)-11.5);o=Math.min(o,Xt(i.rc.x-r,i.rc.z-a)-16);for(let l of i.boats)if(l!==e&&!l.gone)for(let c=0;c<6;c+=1.5)o=Math.min(o,Xt(l.x+Ct(l.h)*l.v*c-r,l.z+Lt(l.h)*l.v*c-a)-13.5);return o}steer(t){let e=this.me,i=this.keys.L||this.btn.L?1:0,r=(this.keys.R||this.btn.R?1:0)-i;this.hold=r?(this.hold||0)+t:0,r&&(r*=et(.55,1,tt(this.hold/.32,0,1)));let a=this.auto;if(a&&!r)if(a.spin){if(!a.go){let o=this.freeTurn(a.spin),l=this.freeTurn(-a.spin);if(o>0||a.w>6)a.go=1;else if(l>0)a.spin=-a.spin,a.go=1;else{a.w+=t,a.m||(a.m=1,this.say(O("Előbb szabad vízre megyünk, aztán fordulunk."),"",2.4));let c=Zt(this.race.nav(e).rec-e.h);r=tt(c*2-e.w*.85,-1,1)}a.go&&(e.acc=0)}a.go&&(r=a.spin,e.spin=a.spin),e.pen<a.n&&(this.auto=null,e.spin=0)}else{let o=Zt(a.h-e.h);r=tt(o*2.6-e.w*.85,-1,1),Math.abs(o)<3*ct&&Math.abs(e.w)<.12&&(this.auto=null)}else a||(e.spin=e.pen&&Math.abs(e.acc)>1.2?Math.sign(e.acc):0);r&&!a&&(e.spin=e.pen&&Math.abs(e.acc)>1.2?Math.sign(e.acc):0),this.inp.rud=r,this.inp.ease=this.keys.E?1:0,this.inp.spin!=null&&this.t-(this.spMan||0)>9&&(this.inp.spin=null)}step(t,e){if(!this.ready||this.busy)return;t=Math.min(t,.05),this.t+=t;let i=this.race;if(!i)return;let s=this.mode==="race";if(s){this.steer(t);let r=t>.026?2:1;for(let a=0;a<r;a++)i.step(t/r,this.inp);this.vt+=t,this.events(),this.flow(t)}else(this.mode==="brief"||this.mode==="title"||this.mode==="done"||this.mode==="award")&&(this.vt+=t);this.snd.frame(t,this,s)}flow(t){let e=this.race,i=this.me;if(e.t<0){let s=Math.ceil(-e.t);s!==this.lastC&&(this.lastC=s,s<=10?(this.big(s,O("Rajtig")),this.snd.beep(s<=5)):(s===20||s===15)&&this.say(s+" "+O("másodperc a rajtig"),"",1.8))}i.fin&&!this.finT0&&(this.finT0=this.t),i.fin&&this.t-this.finT0>4.2&&(this.finT0=0,this.results()),i.fin||(this.finT0=0),e.first&&!i.fin&&e.t>e.first+240&&(this.say(O("Lejárt az időkorlát."),"r",3),this.results())}events(){let t=this.race,e=this.me;for(let i of t.ev)switch(i.k){case"start":this.big(O("RAJT!"),"",1),setTimeout(()=>this.big(null),1500),this.snd.horn(1);break;case"ocs":i.b.me&&(this.say(O("Korai rajt!"),"r",5,O("Menj vissza teljesen a rajtvonal mögé, és rajtolj újra.")),this.snd.horn(.5));break;case"early":this.say(O("Korán értél a vonalhoz – pár másodpercig lassabb leszel."),"",3.4);break;case"ocsOk":i.b.me&&this.say(O("Rendben, most már rajtolhatsz!"),"g",3);break;case"cross":i.b.me&&t.t>4&&this.say(O("Átlépted a rajtvonalat, mehet!"),"g",2.2);break;case"round":if(i.b.me){let s=t.C.route[i.leg-1],r=t.C.route[i.leg];this.snd.ding(),this.say(s.gate?O("Kapu teljesítve!"):s.m.n+". "+O("bója megkerülve!"),"g",2.2,r.fin?O("Irány a befutó!"):r.gate?O("Következik a kapu"):O("Következik a")+" "+r.m.n+". "+O("bója"))}break;case"bump":if((i.a.me||i.b.me)&&(this.snd.bump(tt(i.f/5,.25,1)),this.shake=tt(i.f*.06,.05,.3),this.set.lv!=="v")){let s=i.a.me?i.b:i.a;this.t-(this.bmT||-9)>5&&(this.bmT=this.t,this.say(O("Koccanás!")+" "+s.n,"",1.8))}break;case"markHit":i.b.me&&(this.snd.bump(.3),this.set.lv!=="v"&&this.say(O("Hozzáértél a bójához."),"",1.8));break;case"rcHit":i.b.me&&(this.snd.bump(.6),this.shake=.2);break;case"foul":i.off.me?(Or()?this.say(`${i.rule}. ${O(Wi[i.rule][0])}!`,"r",5,O("Büntetés: 360°-os forduló")):this.say(`${O("Szabálytalanság")}: ${i.rule}. ${O(Wi[i.rule][0])}`,"r",6.5,O(Wi[i.rule][1])+" "+O("Tégy egy 360°-os fordulót!")),this.snd.whistle()):i.vic&&i.vic.me&&this.say(`${i.off.n}: ${O("szabálytalan volt veled szemben, büntetőfordulót tesz.")}`,"",3.4);break;case"penDone":i.b.me&&(this.say(O(i.left?"Egy forduló megvan, még hátravan":"Büntetés letudva!")+(i.left?": "+i.left:""),"g",2.8),this.snd.ding());break;case"penStart":Xt(i.b.x-e.x,i.b.z-e.z)<90&&this.say(i.b.n+": "+O("360°-os büntetőforduló"),"",2.4);break;case"finPen":i.b.me&&this.say(O("A befutód még nem érvényes!"),"r",6,O("Előbb tedd meg a 360°-os fordulót, aztán fuss be újra."));break;case"hail":i.to.me&&(this.hail={b:i.from,t:this.t,r:i.rule},this.snd.hail(jc[i.rule]),this.set.lv==="v"&&this.say(`${O("Térj ki!")} ${i.from.n}`,"r",3.2,Or()?O(Wi[i.rule][0]):`${i.rule}. ${O(Wi[i.rule][0])}: ${O(Wi[i.rule][1])}`));break;case"finish":i.b.me?(this.big(i.pl+". "+O("hely"),O("Befutó!"),1),this.snd.horn(.8),i.pl<=3&&this.snd.cheer()):i.pl===1&&this.say(i.b.n+" "+O("elsőként befutott."),"",2.6);break}t.ev.length=0}camera(t){let e=this.E,i=this.cam,s=this.me,r=this.race,a=e.cam,o=e.w/Math.max(1,e.h),l=tt((1.15-o)/.6,0,1);i.h=Ne(i.h,i.hgt,6,t);let c=i.h;if(this.t-i.offT>3.2&&!this.ptr.size&&(i.off=Ne(i.off,0,1.6,t),i.pit=Ne(i.pit,0,1.6,t)),this.mode!=="race"&&this.mode!=="pause"){i.fly+=t;let P=i.fly*.055+.5,D=r.C,I=D.rad*(.78+.24*l),U=34+20*Math.sin(i.fly*.09),k=D.cx,W=D.cz;if(this.mode==="done"||this.mode==="award"){k=s.x,W=s.z;let B=30;a.position.set(k+Math.sin(P)*B,9,W+Math.cos(P)*B),this.fovT=46,a.lookAt(k,4,W)}else a.position.set(k+Math.sin(P)*I,U,W+Math.cos(P)*I),a.up.set(0,1,0),a.lookAt(k,0,W),this.fovT=46;this.applyFov(t);return}let h=de(.72,.97,c),d=r.C.ax;i.yaw=Fc(i.yaw,s.h,et(2.6,1.5,c),t);let u=i.yaw+Zt(d-i.yaw)*h+i.off;i.sd=Ne(i.sd||0,s.side,2.2,t);let f=(c<.3?et(2.75,6.4,de(0,.3,c)):6.4*Math.pow(17.5,Math.pow((c-.3)/.7,.95)))*(1+.2*l),p=et(et(5.7,19,de(0,.3,c)),32,de(.3,.75,c))*(1-.66*h)*(1+.22*l),x=i.sd*et(.55,et(3.2,0,de(.4,.75,c)),de(0,.25,c))*(1-.55*l),m=Math.sin(u),g=-Math.cos(u),_=Math.cos(u),w=Math.sin(u),y=e.water.h(s.x,s.z,this.vt)*.4,S=1-de(0,.22,c);this.shake=Ne(this.shake||0,0,5,t);let M=this.shake?(Math.random()-.5)*this.shake:0,v=this.shake?(Math.random()-.5)*this.shake:0,b=Math.max(1.5,f+y+S*(s.vis.y||0)*.6+i.pit*Math.min(26,f*1.6));a.position.set(s.x-m*p+_*x+M,b+v,s.z-g*p+w*x);let R=et(et(24,13.2,de(0,.3,c)),5,de(.3,.85,c))*ct*(1-.42*l)*(1-.5*tt(i.pit*3,0,1)),A=Math.atan2(b,p);a.rotation.set(-A+R,-u+Math.atan2(x,p+26)*(1-h),S*-s.heel*.16,"YXZ"),this.fovT=et(et(60,50,de(0,.3,c)),46,de(.3,.7,c))+12*l,this.applyFov(t)}applyFov(t){let e=this.E.cam;this.fov=this.fov?Ne(this.fov,this.fovT,5,t):this.fovT,(Math.abs(e.fov-this.fov)>.02||e._a!==this.E.w/this.E.h)&&(e.fov=this.fov,e._a=this.E.w/this.E.h,e.updateProjectionMatrix())}draw(){if(!this.ready||this.busy||this.mode==="fail")return;let t=this.E,e=this.race;if(!e)return;let i=this.el.clientWidth,s=this.el.clientHeight;if(i<4||s<4)return;let r=performance.now(),a=Math.min(.05,(r-(this._l||r))/1e3)||.016;if(this._l=r,this.mode==="title"||this.mode==="load"||this.mode==="cert"||(this.mode==="sel"||this.mode==="set"||this.mode==="prof"||this.mode==="rank"||this.mode==="rules"||this.mode==="pause")&&(this._sk=(this._sk||0)+1)%6)return;let c=t.Q.lite?15e5:44e5,h=Math.min(t.Q.dpr,devicePixelRatio||1,Math.sqrt(c/(i*s)))*this.fps.s;(i!==t.w||s!==t.h||Math.abs(h-t.d)>.02)&&t.size(i,s,h),this.el.style.setProperty("--top",(this.env.top?this.env.top():64)+"px"),t.light(this.hr(),this.sky(),this.vt),this.camera(a);let d=t.cam.position;this.occl(a),this.fl.update(a,this.vt,t.cam),t.gust(e.W,e.C.box,a);let u=this.me,f=de(18,90,d.y),p=et(170,640,f),x=this.mode==="brief";t.wsize=x?e.C.rad*2.2:p,t.wx=x?e.C.cx:et(u.x,u.x,f),t.wz=x?e.C.cz:u.z,this.wk.update(a,this.vt,e.obst,t.cam);let m=u.started?e.C.route[u.leg]:null,g=m&&m.m&&Xt(m.x-u.x,m.z-u.z)<95;g&&this.nx!==u.leg&&(this.nx=u.leg,this.arcO=Cd(m,6.4)),this.mk.update(a,this.vt,{arc:g&&!u.fin&&this.set.help?this.arcO:null}),t.water.update(this.vt,d.x,d.z,t.sky),t.water.u.uGustV.value=et(1,1.35,f),t.setShadow(et(u.x,u.x,1),u.z,et(20,75,f)),t.render(),this.mode==="race"&&this.hudUp(a),this.perf(a,r)}occl(t){let e=this.E.cam.position,i=this.me;for(let s of this.race.boats){let r=0;if(!s.me&&this.mode==="race"){let a=Math.hypot(s.x-e.x,s.z-e.z);if(e.y<16){r=tt((11-a)/5,0,1);let l=i.x-e.x,c=i.z-e.z,h=Math.hypot(l,c),d=((s.x-e.x)*l+(s.z-e.z)*c)/(h*h);if(d>0&&d<.9){let u=Math.abs((s.x-e.x)*c-(s.z-e.z)*l)/h;r=Math.max(r,tt((5.2-u)/2.5,0,1))}}}s.vis.fade=Ne(s.vis.fade||0,r*.86,6,t),s.vis.fade<.02&&(s.vis.fade=0)}}perf(t,e){let i=this.fps;if(!(this.mode!=="race"&&this.mode!=="brief")&&(i.n++,i.t+=t,i.t>1.6)){let s=i.t/i.n*1e3;i.n=i.t=0,i.ms=s,s>24?(i.lo++,i.hi=0):s<17.6?(i.hi++,i.lo=0):i.lo=i.hi=0,i.lo>=2&&i.s>.56?(i.s=Math.max(.55,i.s*.84),i.lo=0,i.cap=i.s*1.05):i.hi>=5&&i.s<1&&i.s*1.1<(i.cap||9)&&(i.s=Math.min(1,i.s*1.1),i.hi=0)}}proj(t,e,i,s){let r=this._v||(this._v=new z);return r.set(t,e,i).project(this.E.cam),s.x=(r.x*.5+.5)*this.E.w,s.y=(.5-r.y*.5)*this.E.h,s.f=r.z<1,s}hudUp(t){let e=this.race,i=this.me,s=this.h,r=e.C,a=this.N=e.nav(i),o=i.started?r.route[Math.min(i.leg,r.route.length-1)]:null;this._h1=(this._h1||0)-t;let l=i.started?o.fin?{t:"C",c:"#1552c8",k:"c"}:o.gate?{t:"K",c:"#ff5a12",k:""}:{t:o.m.n,c:"#ff5a12",k:""}:{t:"R",c:"#e0a800",k:"r"};{let c=Math.round(this.h.w.clientWidth*Math.min(2,devicePixelRatio||1));c&&this.h.w.width!==c&&(this.h.w.width=this.h.w.height=c),this.dw=Ne(this.dw||i.tws,i.tws,3,t),this.da=Fc(this.da||0,i.twa,7,t),Ld(s.w,e,{nav:a,twa:this.da,w:this.dw,v:Math.max(0,i.v*Zo),g:i.g,mk:l,help:this.set.help&&!i.fin})}if(this._h1<=0){this._h1=.1,s.pl.textContent=i.pl+".",s.pn.textContent="/ "+e.boats.length,s.tm.textContent=e.t<0?"−"+Ur(-e.t+.99):Ur(i.fin?i.finT:e.t),s.nx.textContent=l.t,s.nx.className=l.k,s.nt.innerHTML=(i.started?o.fin?O("Befutó"):o.gate?O("Kapu"):O("bója"):O(i.ocs?"Vissza a rajtvonal mögé!":"Rajtvonal"))+` <small>${Math.round(a.d)} m</small>`,[...s.pb.children].forEach((x,m)=>{let g=i.started&&m<i.leg?"k":i.started&&m===i.leg?"m":"";x.className!==g&&(x.className=g),g==="m"&&x.style.setProperty("--f",tt(1-a.d/o.len,0,1)*100+"%")});let c=Math.abs(i.twa)/ct,h=Id(c,i.side);s.wt.classList.toggle("bad",c<30&&e.t>1&&!i.fin);let d=s.wt.firstChild;d.firstChild.textContent=O(h[0]),d.lastChild.textContent=O(h[1]);let u=s.wt.lastChild,f=u.children[0].firstChild;f.textContent=this.dw.toFixed(0),f.className=i.g>.25?"up":i.g<-.25?"dn":"",u.children[1].firstChild.textContent=(Math.max(0,i.v)*Zo).toFixed(1).replace(".",",");let p=c>76||i.spT>.5;if(s.sp.classList.toggle("hide",!p||!i.started),s.sp.classList.toggle("act",i.spT>.5),s.pe.classList.toggle("hide",!i.pen),i.pen&&(s.pe.lastChild.textContent=i.pen>1?i.pen+" × 360°":"360°"),s.tk.classList.toggle("act",!!(this.auto&&this.auto.k)),s.ls.offsetParent){let x=s.ls.children,m=e.ord;for(let g=0;g<x.length;g++){let _=m[g],w=x[g].children;x[g].className=_.me?"me":"",w[0].textContent=_.pl,w[1].style.background=_.look.c,w[2].textContent=_.me&&this.st.d.name||_.n,w[3].textContent=_.pen?"360°":_.ocs?O("vissza"):_.fin?O("célban"):""}}this.mapc.offsetParent&&Dd(this.mapc,e,this.E.gd,this.E.gN,this.E._gb,{nav:a,started:i.started,nx:o&&o.m?o.m.i:-1})}{let c=this._o||(this._o={}),h=this.tag,d=this.E.w,u=this.E.h,f,p,x=3.6;o?(f=o.x,p=o.z,o.m&&(f=e.marks[o.m.i].x,p=e.marks[o.m.i].z)):(f=a.x,p=a.z,x=.8),this.proj(f,x,p,c);let m=d>900&&u>520,g=m?262:44,_=m?d-250:d-44,w=m?86:u>520?178:60,y=u-(m?130:u>520?176:110),S=c.f&&c.x>g-20&&c.x<_+20&&c.y>(m?74:w-60)&&c.y<y&&!(!m&&c.x>_-120&&c.y<w+110),M=c.x,v=c.y;if(h.classList.toggle("edge",!S),!S){let R=(g+_)/2,A=(w+y)/2,P=c.x-R,D=c.y-A;c.f||(P=-P,D=Math.abs(D)+u*.3);let I=Math.min((_-g)/2/Math.max(1,Math.abs(P)),(y-w)/2/Math.max(1,Math.abs(D)));M=R+P*Math.min(1,I),v=A+D*Math.min(1,I),!m&&u>520&&v<420&&(M=Math.min(M,d-186)),!m&&u<=520&&v<190&&(M=tt(M,210,d-300)),h.children[1].style.transform=`rotate(${Math.atan2(c.f?c.y-v:D,c.f?c.x-M:P)}rad)`}h.children[1].style.display=S?"none":"";let b=h.firstChild;b.className=l.k,b.firstChild.textContent=l.t,h.lastChild.textContent=Math.round(a.d)+" m",h.style.transform=`translate(${M|0}px,${v|0}px) translate(-50%,${S?"-100%":"-50%"})`,h.style.display=i.fin?"none":""}{let c={},h=this.E.cam.position.y,d=e.boats.filter(f=>!f.me&&!f.gone&&f.vis.fade<.3).map(f=>[Math.hypot(f.x-i.x,f.z-i.z),f]).filter(f=>f[0]<75).sort((f,p)=>f[0]-p[0]);this.nmE.forEach((f,p)=>{let x=d[p];if(!x){f.style.display="none";return}if(this.proj(x[1].x,11.8,x[1].z,c),!c.f||c.y<40||c.y>this.E.h||c.x<0||c.x>this.E.w||this.hail&&this.hail.b===x[1]){f.style.display="none";return}f.style.display="",f.firstChild.style.background=x[1].look.c,f.lastChild.textContent=x[1].n+(x[1].pen?" · 360°":""),f.style.transform=`translate(${c.x|0}px,${c.y|0}px) translate(-50%,-100%)`}),h>24?(this.proj(i.x,12.5,i.z,c),this.sel1.style.display="",this.sel1.style.transform=`translate(${c.x|0}px,${c.y|0}px)`):this.sel1.style.display="none";let u=this.hail;if(u&&this.t-u.t<2.8){this.proj(u.b.x,8,u.b.z,c);let f=tt(c.f?c.x:this.E.w-c.x,90,this.E.w-90),p=tt(c.y,120,this.E.h*.6);this.hailE.style.display="",this.hailE.textContent=jc[u.r],this.hailE.style.transform=`translate(${f|0}px,${p|0}px) translate(-50%,-100%)`}else this.hailE.style.display="none"}}close(){document.removeEventListener("visibilitychange",this.vis),this.snd.stop(),this.mode="off",this.ready=!1;try{this.dropRace(),this.E&&this.E.free()}catch{}setTimeout(()=>this.el.remove(),300)}};window.ZRegatta3D=(n,t)=>new hl(n,t);})();
