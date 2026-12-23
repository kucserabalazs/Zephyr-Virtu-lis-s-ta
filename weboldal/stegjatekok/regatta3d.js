/* Zephyr Vitorlás-regatta 3D – összeépített fájl, kézzel ne módosítsd; forrása: forras/regatta3d/ (three.js r188, MIT) */
(()=>{var of=0,Kc=1,lf=2;var Us=1,cf=2,yr=3,Ms=0,xi=1,Oe=2,Fs=0,_r=1,la=2,Jc=3,Qc=4,Os=5;var Bs=100,hf=101,uf=102,ff=103,df=104,pf=200,Vi=201,mf=202,gf=203,th=204,eh=205,xf=206,vf=207,yf=208,_f=209,Mf=210,bf=211,Sf=212,wf=213,Tf=214,ho=0,uo=1,fo=2,cr=3,po=4,mo=5,go=6,xo=7,ih=0,Ef=1,Af=2,an=0,nh=1,sh=2,rh=3,ah=4,oh=5,lh=6,ch=7;var hh=300,Qn=301,bs=302,Hs=303,ca=304,rn=1e3,In=1001,vo=1002,Ie=1003,Ho=1004;var uh=1005;var Ue=1006,Rf=1007;var vi=1008;var Gi=1009,fh=1010,dh=1011,Mr=1012,Vo=1013,Mn=1014,yi=1015,fi=1016,Go=1017,Wo=1018,Vs=1020,ph=35902,mh=35899,gh=1021,xh=1022,_i=1023,zn=1026,Un=1027,qo=1028,$o=1029,Ss=1030,Xo=1031;var Yo=1033,ha=33776,ua=33777,fa=33778,da=33779,jo=35840,Zo=35841,Ko=35842,Jo=35843,Qo=36196,tl=37492,el=37496,il=37488,nl=37489,pa=37490,sl=37491,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,hl=37813,ul=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,xl=37820,vl=37821,yl=36492,_l=36494,Ml=36495,bl=36283,Sl=36284,ma=36285,wl=36286;var qr=2300,yo=2301,oo=2302,Wc=2303,qc=2400,$c=2401,Xc=2402;var Cf=3200;var Tl=0,Pf=1,ts="",Xe="srgb",Dn="srgb-linear",$r="linear",be="srgb";var lo=7680;var If=519,Lf=512,zf=513,Df=514,vh=515,Nf=516,kf=517,yh=518,_h=519,Uf=35044,Wi=35048;var Mh="300 es",sn=2e3,hr=2001;function kp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Up.Float16Array=Float16Array);function Fp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ur(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ff(){let s=ur("canvas");return s.style.display="block",s}var Iu={},fr=null;function bh(...s){let t="THREE."+s.shift();fr?fr("log",t,...s):console.log(t,...s)}function Of(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function jt(...s){s=Of(s);let t="THREE."+s.shift();if(fr)fr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Xt(...s){s=Of(s);let t="THREE."+s.shift();if(fr)fr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ln(...s){let t=s.join(" ");t in Iu||(Iu[t]=!0,jt(...s))}function Bf(s,t,e){return new Promise(function(i,r){function n(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(n,e);break;default:i()}}setTimeout(n,e)})}var Hf={[ho]:ho,[fo]:go,[po]:po,[cr]:mo,[uo]:uo,[go]:fo,[xo]:xo,[mo]:cr},Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let n=r.indexOf(e);n!==-1&&r.splice(n,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let n=0,a=r.length;n<a;n++)r[n].call(this,t);t.target=null}}},Ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _c=Math.PI/180,_o=180/Math.PI;function ga(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ti[s&255]+Ti[s>>8&255]+Ti[s>>16&255]+Ti[s>>24&255]+"-"+Ti[t&255]+Ti[t>>8&255]+"-"+Ti[t>>16&15|64]+Ti[t>>24&255]+"-"+Ti[e&63|128]+Ti[e>>8&255]+"-"+Ti[e>>16&255]+Ti[e>>24&255]+Ti[i&255]+Ti[i>>8&255]+Ti[i>>16&255]+Ti[i>>24&255]).toLowerCase()}function he(s,t,e){return Math.max(t,Math.min(e,s))}function Op(s,t){return(s%t+t)%t}function Mc(s,t,e){return(1-e)*s+e*t}function El(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Sh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Hp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Rh=class Rh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),n=this.x-t.x,a=this.y-t.y;return this.x=n*i-a*r+t.x,this.y=n*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rh.prototype.isVector2=!0;var kt=Rh,ei=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,n,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],f=n[a+0],u=n[a+1],g=n[a+2],m=n[a+3];if(d!==m||l!==f||c!==u||h!==g){let p=l*f+c*u+h*g+d*m;p<0&&(f=-f,u=-u,g=-g,m=-m,p=-p);let x=1-o;if(p<.9995){let y=Math.acos(p),_=Math.sin(y);x=Math.sin(x*y)/_,o=Math.sin(o*y)/_,l=l*x+f*o,c=c*x+u*o,h=h*x+g*o,d=d*x+m*o}else{l=l*x+f*o,c=c*x+u*o,h=h*x+g*o,d=d*x+m*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,n,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=n[a],f=n[a+1],u=n[a+2],g=n[a+3];return t[e]=o*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-o*u,t[e+2]=c*g+h*u+o*f-l*d,t[e+3]=h*g-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,n=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(n/2),f=l(i/2),u=l(r/2),g=l(n/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],n=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(n-c)*u,this._z=(a-r)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(n+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(n-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-r)/u,this._x=(n+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,n=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+r*c-n*l,this._y=r*h+a*l+n*o-i*c,this._z=n*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-n*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,n=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,n=-n,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+n*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+n*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ch=class Ch{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6]*r,this.y=n[1]*e+n[4]*i+n[7]*r,this.z=n[2]*e+n[5]*i+n[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,n=t.elements,a=1/(n[3]*e+n[7]*i+n[11]*r+n[15]);return this.x=(n[0]*e+n[4]*i+n[8]*r+n[12])*a,this.y=(n[1]*e+n[5]*i+n[9]*r+n[13])*a,this.z=(n[2]*e+n[6]*i+n[10]*r+n[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,n=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),h=2*(o*e-n*r),d=2*(n*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-n*d,this.z=r+l*d+n*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,n=t.elements;return this.x=n[0]*e+n[4]*i+n[8]*r,this.y=n[1]*e+n[5]*i+n[9]*r,this.z=n[2]*e+n[6]*i+n[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,n=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-n*o,this.y=n*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ch.prototype.isVector3=!0;var F=Ch,bc=new F,Lu=new ei,Ph=class Ph{constructor(t,e,i,r,n,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,n,a,o,l,c)}set(t,e,i,r,n,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=n,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,n=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],g=i[8],m=r[0],p=r[3],x=r[6],y=r[1],_=r[4],M=r[7],w=r[2],b=r[5],v=r[8];return n[0]=a*m+o*y+l*w,n[3]=a*p+o*_+l*b,n[6]=a*x+o*M+l*v,n[1]=c*m+h*y+d*w,n[4]=c*p+h*_+d*b,n[7]=c*x+h*M+d*v,n[2]=f*m+u*y+g*w,n[5]=f*p+u*_+g*b,n[8]=f*x+u*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],n=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*n*h+i*o*l+r*n*c-r*a*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],n=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*n,u=c*n-a*l,g=e*d+i*f+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return t[0]=d*m,t[1]=(r*c-h*i)*m,t[2]=(o*i-r*a)*m,t[3]=f*m,t[4]=(h*e-r*l)*m,t[5]=(r*n-o*e)*m,t[6]=u*m,t[7]=(i*l-c*e)*m,t[8]=(a*e-i*n)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,n,a,o){let l=Math.cos(n),c=Math.sin(n);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(t,e)),this}rotate(t){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-t)),this}translate(t,e){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;var Zt=Ph,Sc=new Zt,zu=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let s={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(r,n,a){return this.enabled===!1||n===a||!n||!a||(this.spaces[n].transfer===be&&(r.r=jn(r.r),r.g=jn(r.g),r.b=jn(r.b)),this.spaces[n].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[n].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(r.r=lr(r.r),r.g=lr(r.g),r.b=lr(r.b))),r},workingToColorSpace:function(r,n){return this.convert(r,this.workingColorSpace,n)},colorSpaceToWorking:function(r,n){return this.convert(r,n,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ts?$r:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,n=this.workingColorSpace){return r.fromArray(this.spaces[n].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,n,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Dn]:{primaries:t,whitePoint:i,transfer:$r,toXYZ:zu,fromXYZ:Du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:be,toXYZ:zu,fromXYZ:Du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),s}var fe=Vp();function jn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xs,Mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xs===void 0&&(Xs=ur("canvas")),Xs.width=t.width,Xs.height=t.height;let r=Xs.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),n=r.data;for(let a=0;a<n.length;a++)n[a]=jn(n[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(jn(e[i]/255)*255):e[i]=jn(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gp=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ga(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?n.push(wc(r[a].image)):n.push(wc(r[a]))}else n=wc(r);i.url=n}return e||(t.images[this.uuid]=i),i}};function wc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Wp=0,Tc=new F,Ri=class s extends Nn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=In,r=In,n=Ue,a=vi,o=_i,l=Gi,c=s.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ga(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=n,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rn:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rn:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ri.DEFAULT_IMAGE=null;Ri.DEFAULT_MAPPING=hh;Ri.DEFAULT_ANISOTROPY=1;var Ih=class Ih{constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,n=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*n,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*n,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*n,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,r,n,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],m=l[2],p=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+m)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(u+1)/2,w=(x+1)/2,b=(h+f)/4,v=(d+m)/4,S=(g+p)/4;return _>M&&_>w?_<.01?(i=0,r=.707106781,n=.707106781):(i=Math.sqrt(_),r=b/i,n=v/i):M>w?M<.01?(i=.707106781,r=0,n=.707106781):(r=Math.sqrt(M),i=b/r,n=S/r):w<.01?(i=.707106781,r=.707106781,n=0):(n=Math.sqrt(w),i=v/n,r=S/n),this.set(i,r,n,e),this}let y=Math.sqrt((p-g)*(p-g)+(d-m)*(d-m)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-m)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ih.prototype.isVector4=!0;var pe=Ih,bo=class extends Nn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let r=i.count;for(let n=0;n<r;n++)this.textures[n]=new Ri({width:t,height:e,depth:i.depth}),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++){let o=this.textures[n],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends bo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xr=class extends Ri{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends Ri{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bo=class Bo{constructor(t,e,i,r,n,a,o,l,c,h,d,f,u,g,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,n,a,o,l,c,h,d,f,u,g,m,p)}set(t,e,i,r,n,a,o,l,c,h,d,f,u,g,m,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=r,x[1]=n,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=f,x[3]=u,x[7]=g,x[11]=m,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/Ys.setFromMatrixColumn(t,0).length(),n=1/Ys.setFromMatrixColumn(t,1).length(),a=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*n,e[5]=i[5]*n,e[6]=i[6]*n,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,n=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,m=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-m*c,e[9]=-o*l,e[2]=m-f*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,m=c*d;e[0]=f+m*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=m+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,m=c*d;e[0]=f-m*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=m-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,m=o*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+m,e[1]=l*d,e[5]=m*c+f,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,g=o*l,m=o*c;e[0]=l*h,e[4]=m-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-m*d}else if(t.order==="XZY"){let f=a*l,u=a*c,g=o*l,m=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+m,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=m*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qp,t,$p)}lookAt(t,e,i){let r=this.elements;return Xi.subVectors(t,e),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),hs.crossVectors(i,Xi),hs.lengthSq()===0&&(Math.abs(i.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),hs.crossVectors(i,Xi)),hs.normalize(),Na.crossVectors(Xi,hs),r[0]=hs.x,r[4]=Na.x,r[8]=Xi.x,r[1]=hs.y,r[5]=Na.y,r[9]=Xi.y,r[2]=hs.z,r[6]=Na.z,r[10]=Xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,n=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],g=i[2],m=i[6],p=i[10],x=i[14],y=i[3],_=i[7],M=i[11],w=i[15],b=r[0],v=r[4],S=r[8],A=r[12],T=r[1],I=r[5],E=r[9],P=r[13],z=r[2],k=r[6],O=r[10],H=r[14],Y=r[3],$=r[7],K=r[11],ot=r[15];return n[0]=a*b+o*T+l*z+c*Y,n[4]=a*v+o*I+l*k+c*$,n[8]=a*S+o*E+l*O+c*K,n[12]=a*A+o*P+l*H+c*ot,n[1]=h*b+d*T+f*z+u*Y,n[5]=h*v+d*I+f*k+u*$,n[9]=h*S+d*E+f*O+u*K,n[13]=h*A+d*P+f*H+u*ot,n[2]=g*b+m*T+p*z+x*Y,n[6]=g*v+m*I+p*k+x*$,n[10]=g*S+m*E+p*O+x*K,n[14]=g*A+m*P+p*H+x*ot,n[3]=y*b+_*T+M*z+w*Y,n[7]=y*v+_*I+M*k+w*$,n[11]=y*S+_*E+M*O+w*K,n[15]=y*A+_*P+M*H+w*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],n=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],m=t[7],p=t[11],x=t[15],y=l*u-c*f,_=o*u-c*d,M=o*f-l*d,w=a*u-c*h,b=a*f-l*h,v=a*d-o*h;return e*(m*y-p*_+x*M)-i*(g*y-p*w+x*b)+r*(g*_-m*w+x*v)-n*(g*M-m*b+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],n=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(n*h-o*l)+r*(n*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],n=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],m=t[13],p=t[14],x=t[15],y=e*o-i*a,_=e*l-r*a,M=e*c-n*a,w=i*l-r*o,b=i*c-n*o,v=r*c-n*l,S=h*m-d*g,A=h*p-f*g,T=h*x-u*g,I=d*p-f*m,E=d*x-u*m,P=f*x-u*p,z=y*P-_*E+M*I+w*T-b*A+v*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return t[0]=(o*P-l*E+c*I)*k,t[1]=(r*E-i*P-n*I)*k,t[2]=(m*v-p*b+x*w)*k,t[3]=(f*b-d*v-u*w)*k,t[4]=(l*T-a*P-c*A)*k,t[5]=(e*P-r*T+n*A)*k,t[6]=(p*M-g*v-x*_)*k,t[7]=(h*v-f*M+u*_)*k,t[8]=(a*E-o*T+c*S)*k,t[9]=(i*T-e*E-n*S)*k,t[10]=(g*b-m*M+x*y)*k,t[11]=(d*M-h*b-u*y)*k,t[12]=(o*A-a*I-l*S)*k,t[13]=(e*I-i*A+r*S)*k,t[14]=(m*_-g*w-p*y)*k,t[15]=(h*w-d*_+f*y)*k,this}scale(t){let e=this.elements,i=t.x,r=t.y,n=t.z;return e[0]*=i,e[4]*=r,e[8]*=n,e[1]*=i,e[5]*=r,e[9]*=n,e[2]*=i,e[6]*=r,e[10]*=n,e[3]*=i,e[7]*=r,e[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),n=1-i,a=t.x,o=t.y,l=t.z,c=n*a,h=n*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,n*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,n,a){return this.set(1,i,n,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,n=e._x,a=e._y,o=e._z,l=e._w,c=n+n,h=a+a,d=o+o,f=n*c,u=n*h,g=n*d,m=a*h,p=a*d,x=o*d,y=l*c,_=l*h,M=l*d,w=i.x,b=i.y,v=i.z;return r[0]=(1-(m+x))*w,r[1]=(u+M)*w,r[2]=(g-_)*w,r[3]=0,r[4]=(u-M)*b,r[5]=(1-(f+x))*b,r[6]=(p+y)*b,r[7]=0,r[8]=(g+_)*v,r[9]=(p-y)*v,r[10]=(1-(f+m))*v,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),e.identity(),this;let a=Ys.set(r[0],r[1],r[2]).length(),o=Ys.set(r[4],r[5],r[6]).length(),l=Ys.set(r[8],r[9],r[10]).length();n<0&&(a=-a),pn.copy(this);let c=1/a,h=1/o,d=1/l;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=d,pn.elements[9]*=d,pn.elements[10]*=d,e.setFromRotationMatrix(pn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,r,n,a,o=sn,l=!1){let c=this.elements,h=2*n/(e-t),d=2*n/(i-r),f=(e+t)/(e-t),u=(i+r)/(i-r),g,m;if(l)g=n/(a-n),m=a*n/(a-n);else if(o===sn)g=-(a+n)/(a-n),m=-2*a*n/(a-n);else if(o===hr)g=-a/(a-n),m=-a*n/(a-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,n,a,o=sn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-r),f=-(e+t)/(e-t),u=-(i+r)/(i-r),g,m;if(l)g=1/(a-n),m=a/(a-n);else if(o===sn)g=-2/(a-n),m=-(a+n)/(a-n);else if(o===hr)g=-1/(a-n),m=-n/(a-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Bo.prototype.isMatrix4=!0;var Jt=Bo,Ys=new F,pn=new Jt,qp=new F(0,0,0),$p=new F(1,1,1),hs=new F,Na=new F,Xi=new F,Nu=new Jt,ku=new ei,ji=class s{constructor(t=0,e=0,i=0,r=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,n=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],f=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,n)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,u),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ku.setFromEuler(this),this.setFromQuaternion(ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xp=0,Uu=new F,js=new ei,Wn=new Jt,ka=new F,Or=new F,Yp=new F,jp=new ei,Fu=new F(1,0,0),Ou=new F(0,1,0),Bu=new F(0,0,1),Hu={type:"added"},Zp={type:"removed"},Zs={type:"childadded",child:null},Ec={type:"childremoved",child:null},Ac=!0,Rc=!0,Hi=class s extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new ji,i=new ei,r=new F(1,1,1);function n(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(n),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Zt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Ac,this.matrixWorldAutoUpdate=Rc,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(Fu,t)}rotateY(t){return this.rotateOnAxis(Ou,t)}rotateZ(t){return this.rotateOnAxis(Bu,t)}translateOnAxis(t,e){return Uu.copy(t).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fu,t)}translateY(t){return this.translateOnAxis(Ou,t)}translateZ(t){return this.translateOnAxis(Bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ka.copy(t):ka.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Or,ka,this.up):Wn.lookAt(ka,Or,this.up),this.quaternion.setFromRotationMatrix(Wn),r&&(Wn.extractRotation(r.matrixWorld),js.setFromRotationMatrix(Wn),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zp),Ec.child=t,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let n=0,a=r.length;n<a;n++)r[n].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,Yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,n=this.matrix.elements;n[12]+=e-n[0]*e-n[4]*i-n[8]*r,n[13]+=i-n[1]*e-n[5]*i-n[9]*r,n[14]+=r-n[2]*e-n[6]*i-n[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(t.materials,this.material[l]));r.material=o}else r.material=n(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(n(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc=t}};Hi.DEFAULT_UP=new F(0,1,0);var Qe=class extends Hi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,n=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,i),x=this._getHandJoint(c,m);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(n=e.getPose(t.gripSpace,i),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=n!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function Cc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=fe.workingColorSpace){if(t=Op(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+e):i+e-i*e,a=2*i-n;this.r=Cc(a,n,t+1/3),this.g=Cc(a,n,t),this.b=Cc(a,n,t-1/3)}return fe.colorSpaceToWorking(this,r),this}setStyle(t,e=Xe){function i(n){n!==void 0&&parseFloat(n)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let n,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseFloat(n[1]))/100,Math.min(100,parseFloat(n[2]))/100,Math.min(100,parseFloat(n[3]))/100,e);break;case"hsl":case"hsla":if(n=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let n=r[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(n,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Vf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return fe.workingToColorSpace(Ei.copy(this),t),Math.round(he(Ei.r*255,0,255))*65536+Math.round(he(Ei.g*255,0,255))*256+Math.round(he(Ei.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Ei.copy(this),e);let i=Ei.r,r=Ei.g,n=Ei.b,a=Math.max(i,r,n),o=Math.min(i,r,n),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-n)/d+(r<n?6:0);break;case r:l=(n-i)/d+2;break;case n:l=(i-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Ei.copy(this),e),t.r=Ei.r,t.g=Ei.g,t.b=Ei.b,t}getStyle(t=Xe){fe.workingToColorSpace(Ei.copy(this),t);let e=Ei.r,i=Ei.g,r=Ei.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mn),t.getHSL(Cs),mn.s===0&&(mn.h=Cs.h),Cs.s===0&&(Cs.h=mn.h);let i=Mc(mn.h,Cs.h,e),r=Mc(mn.s,Cs.s,e),n=Mc(mn.l,Cs.l,e);return this.setHSL(i,r,n),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,n=t.elements;return this.r=n[0]*e+n[3]*i+n[6]*r,this.g=n[1]*e+n[4]*i+n[7]*r,this.b=n[2]*e+n[5]*i+n[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new te;te.NAMES=Vf;var ps=class extends Hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gn=new F,qn=new F,Pc=new F,$n=new F,Ks=new F,Js=new F,Vu=new F,Ic=new F,Lc=new F,zc=new F,Dc=new pe,Nc=new pe,kc=new pe,jr=class s{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),gn.subVectors(t,e),r.cross(gn);let n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(t,e,i,r,n){gn.subVectors(r,e),qn.subVectors(i,e),Pc.subVectors(t,e);let a=gn.dot(gn),o=gn.dot(qn),l=gn.dot(Pc),c=qn.dot(qn),h=qn.dot(Pc),d=a*c-o*o;if(d===0)return n.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return n.set(1-u-g,g,u)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,i,r,n,a,o,l){return this.getBarycoord(t,e,i,r,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(t,e,i,r,n,a){return Dc.setScalar(0),Nc.setScalar(0),kc.setScalar(0),Dc.fromBufferAttribute(t,e),Nc.fromBufferAttribute(t,i),kc.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Dc,n.x),a.addScaledVector(Nc,n.y),a.addScaledVector(kc,n.z),a}static isFrontFacing(t,e,i,r){return gn.subVectors(i,e),qn.subVectors(t,e),gn.cross(qn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),gn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,n){return s.getInterpolation(t,this.a,this.b,this.c,e,i,r,n)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,n=this.c,a,o;Ks.subVectors(r,i),Js.subVectors(n,i),Ic.subVectors(t,i);let l=Ks.dot(Ic),c=Js.dot(Ic);if(l<=0&&c<=0)return e.copy(i);Lc.subVectors(t,r);let h=Ks.dot(Lc),d=Js.dot(Lc);if(h>=0&&d<=h)return e.copy(r);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ks,a);zc.subVectors(t,n);let u=Ks.dot(zc),g=Js.dot(zc);if(g>=0&&u<=g)return e.copy(n);let m=u*c-l*g;if(m<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Js,o);let p=h*g-u*d;if(p<=0&&d-h>=0&&u-g>=0)return Vu.subVectors(n,r),o=(d-h)/(d-h+(u-g)),e.copy(r).addScaledVector(Vu,o);let x=1/(p+m+f);return a=m*x,o=f*x,e.copy(i).addScaledVector(Ks,a).addScaledVector(Js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let n=i.getAttribute("position");if(e===!0&&n!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=n.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xn):xn.fromBufferAttribute(n,a),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ua.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ua.copy(i.boundingBox)),Ua.applyMatrix4(t.matrixWorld),this.union(Ua)}let r=t.children;for(let n=0,a=r.length;n<a;n++)this.expandByObject(r[n],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Br),Fa.subVectors(this.max,Br),Qs.subVectors(t.a,Br),tr.subVectors(t.b,Br),er.subVectors(t.c,Br),!Uc(Jp,Qs,tr,er,Fa)))return!1;us.subVectors(tr,Qs),fs.subVectors(er,tr),Ps.subVectors(Qs,er);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Ps.z,Ps.y,us.z,0,-us.x,fs.z,0,-fs.x,Ps.z,0,-Ps.x,-us.y,us.x,0,-fs.y,fs.x,0,-Ps.y,Ps.x,0];return Uc(e,Qs,tr,er,Fa)?(Oa.crossVectors(us,fs),e=[Oa.x,Oa.y,Oa.z],Uc(e,Qs,tr,er,Fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new F,new F,new F,new F,new F,new F,new F,new F],xn=new F,Ua=new kn,Qs=new F,tr=new F,er=new F,us=new F,fs=new F,Ps=new F,Br=new F,Fa=new F,Oa=new F,Is=new F,Jp=[1,0,0,0,1,0,0,0,1];function Uc(s,t,e,i,r){for(let n=0,a=s.length-3;n<=a;n+=3){Is.fromArray(s,n);let o=r.x*Math.abs(Is.x)+r.y*Math.abs(Is.y)+r.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),h=i.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Je=new F,Ba=new kt,Qp=0,ti=class extends Nn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Uf,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=t!==void 0?Sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=n,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hp(t,this.array)}};var Zr=class extends ti{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Kr=class extends ti{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends ti{constructor(t,e,i){super(new Float32Array(t),e,i)}},tm=new kn,Hr=new F,Fc=new F,ms=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):tm.setFromPoints(t).getCenter(i);let r=0;for(let n=0,a=t.length;n<a;n++)r=Math.max(r,i.distanceToSquared(t[n]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Hr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Fc)),this.expandByPoint(Hr.copy(t.center).sub(Fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},em=0,nn=new Jt,Oc=new Hi,ir=new F,Yi=new kn,Vr=new kn,Cn=new F,Ha=new F,Va=new F,Fe=class s extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kp(t)?Kr:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new Zt().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,i){return nn.makeTranslation(t,e,i),this.applyMatrix4(nn),this}scale(t,e,i){return nn.makeScale(t,e,i),this.applyMatrix4(nn),this}lookAt(t){return Oc.lookAt(t),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,n=t.length;r<n;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let n=t[r];e.setXYZ(r,n.x,n.y,n.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let n=e[i];Yi.setFromBufferAttribute(n),this.morphTargetsRelative?(Ha.addVectors(this.boundingBox.min,Yi.min),Va.addVectors(this.boundingBox.max,Yi.max),this.boundingBox.expandByPoint(Ha),this.boundingBox.expandByPoint(Va)):(this.boundingBox.expandByPoint(Yi.min),this.boundingBox.expandByPoint(Yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Yi.setFromBufferAttribute(t),e)for(let n=0,a=e.length;n<a;n++){let o=e[n];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ha.addVectors(Yi.min,Vr.min),Va.addVectors(Yi.max,Vr.max),Yi.expandByPoint(Ha),Yi.expandByPoint(Va)):(Yi.expandByPoint(Vr.min),Yi.expandByPoint(Vr.max))}Yi.getCenter(i);let r=0;for(let n=0,a=t.count;n<a;n++)Cn.fromBufferAttribute(t,n),r=Math.max(r,i.distanceToSquared(Cn));if(e)for(let n=0,a=e.length;n<a;n++){let o=e[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Cn.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(t,c),Cn.add(ir)),r=Math.max(r,i.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,n=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ti(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new F,l[A]=new F;let h=new F,d=new F,f=new F,u=new kt,g=new kt,m=new kt,p=new F,x=new F;function y(A,T,I){c[A]=c[T]=c[I]=1,h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,I),u.fromBufferAttribute(n,A),g.fromBufferAttribute(n,T),m.fromBufferAttribute(n,I),d.sub(h),f.sub(h),g.sub(u),m.sub(u);let E=1/(g.x*m.y-m.x*g.y);isFinite(E)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-g.y).multiplyScalar(E),x.copy(f).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(E),o[A].add(p),o[T].add(p),o[I].add(p),l[A].add(x),l[T].add(x),l[I].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,T=_.length;A<T;++A){let I=_[A],E=I.start,P=I.count;for(let z=E,k=Math.min(t.count,E+P);z<k;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new F,w=new F,b=new F,v=new F;function S(A){b.fromBufferAttribute(r,A),v.copy(b);let T=o[A];M.copy(T),M.sub(b.multiplyScalar(b.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,T);let E=w.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,E)}for(let A=0,T=i.count;A<T;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ti(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let r=new F,n=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),m=t.getX(f+1),p=t.getX(f+2);r.fromBufferAttribute(e,g),n.fromBufferAttribute(e,m),a.fromBufferAttribute(e,p),h.subVectors(a,n),d.subVectors(r,n),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)r.fromBufferAttribute(e,f+0),n.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,n),d.subVectors(r,n),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let m=0,p=l.length;m<p;m++){o.isInterleavedBufferAttribute?u=l[m]*o.data.stride+o.offset:u=l[m]*h;for(let x=0;x<h;x++)f[g++]=c[u++]}return new ti(f,h,d)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,i);e.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,n=!0)}n&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let n=t.morphAttributes;for(let c in n){let h=[],d=n[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bc=new F,im=new F,nm=new Zt,vn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Bc.subVectors(i,e).cross(im.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(Bc),n=this.normal.dot(r);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/n;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||nm.getNormalMatrix(t),r=this.coplanarPoint(Bc).applyMatrix4(t),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sm=0,gs=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ga(),this.name="",this.type="Material",this.blending=_r,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=eh,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(n=>n.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){let a=[];for(let o in n){let l=n[o];delete l.metadata,a.push(l)}return a}if(e){let n=r(t.textures),a=r(t.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=e[n].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yn=new F,Hc=new F,Ga=new F,Wa=new F,wo=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Hc.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),Wa.copy(this.origin).sub(Hc);let n=t.distanceTo(e)*.5,a=-this.direction.dot(Ga),o=Wa.dot(this.direction),l=-Wa.dot(Ga),c=Wa.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=n*h,d>=0)if(f>=-g)if(f<=g){let m=1/h;d*=m,f*=m,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=n,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-n,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*n+o)),f=d>0?-n:Math.min(Math.max(-n,-l),n),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-n,-l),n),u=f*(f+2*l)+c):(d=Math.max(0,-(a*n+o)),f=d>0?n:Math.min(Math.max(-n,-l),n),u=-d*d+f*(f+2*l)+c);else f=a>0?-n:n,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Hc).addScaledVector(Ga,f),u}intersectSphere(t,e){if(t.radius<0)return null;Yn.subVectors(t.center,this.origin);let i=Yn.dot(this.direction),r=Yn.dot(Yn)-i*i,n=t.radius*t.radius;if(r>n)return null;let a=Math.sqrt(n-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,n,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(n=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(n=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||n>r||((n>i||isNaN(i))&&(i=n),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,i,r,n){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,g=e.x-a.x,m=e.y-a.y,p=e.z-a.z,x=i.x-a.x,y=i.y-a.y,_=i.z-a.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(h),v,S,A,T,I,E,P,z,k,O,H,Y;if(M>=w&&M>=b?(A=l,E=d,k=g,Y=x,l>=0?(v=c,S=h,T=f,I=u,P=m,z=p,O=y,H=_):(v=h,S=c,T=u,I=f,P=p,z=m,O=_,H=y)):w>=b?(A=c,E=f,k=m,Y=y,c>=0?(v=h,S=l,T=u,I=d,P=p,z=g,O=_,H=x):(v=l,S=h,T=d,I=u,P=g,z=p,O=x,H=_)):(A=h,E=u,k=p,Y=_,h>=0?(v=l,S=c,T=d,I=f,P=g,z=m,O=x,H=y):(v=c,S=l,T=f,I=d,P=m,z=g,O=y,H=x)),A===0)return null;let $=v/A,K=S/A,ot=1/A,dt=T-$*E,Ct=I-K*E,Z=P-$*k,pt=z-K*k,St=O-$*Y,Lt=H-K*Y,xt=St*pt-Lt*Z,Ot=dt*Lt-Ct*St,Ve=Z*Ct-pt*dt;if(r){if(xt<0||Ot<0||Ve<0)return null}else if((xt<0||Ot<0||Ve<0)&&(xt>0||Ot>0||Ve>0))return null;let Vt=xt+Ot+Ve;if(Vt===0)return null;let xe=ot*(xt*E+Ot*k+Ve*Y);return(Vt>0?xe<0:xe>0)?null:this.at(xe/Vt,n)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mr=class extends gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gu=new Jt,Ls=new wo,qa=new ms,Wu=new F,$a=new F,Xa=new F,Ya=new F,qu=new F,$u=new F,Xu=new F,ja=new kt,Za=new kt,Ka=new kt,Vc=new pe,Ja=new pe,Yu=new F,Qa=new F,ye=class extends Hi{constructor(t=new Fe,e=new mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=r.length;n<a;n++){let o=r[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let r=this.geometry,n=r.attributes[t],a=r.morphAttributes[t],o=r.morphTargetsRelative;i.fromBufferAttribute(n,e);let l=this.morphTargetInfluences;if(a&&l){Ja.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Vc.fromBufferAttribute(a[c],e),o?Ja.addScaledVector(Vc,d):Ja.addScaledVector(Vc.sub(i),d))}i.add(Ja)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(n),Ls.copy(t.ray).recast(t.near),!(qa.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(qa,Wu)===null||Ls.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Gu.copy(n).invert(),Ls.copy(t.ray).applyMatrix4(Gu),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,i){let r,n=this.geometry,a=this.material,o=n.index,l=n.attributes.position,c=n.attributes.uv,h=n.attributes.uv1,d=n.attributes.normal,f=n.groups,u=n.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=f.length;g<m;g++){let p=f[g],x=a[p.materialIndex],y=Math.max(p.start,u.start),_=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let M=y,w=_;M<w;M+=3){let b=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);r=to(this,x,t,i,c,h,d,b,v,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let g=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let p=g,x=m;p<x;p+=3){let y=o.getX(p),_=o.getX(p+1),M=o.getX(p+2);r=to(this,a,t,i,c,h,d,y,_,M),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,m=f.length;g<m;g++){let p=f[g],x=a[p.materialIndex],y=Math.max(p.start,u.start),_=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let M=y,w=_;M<w;M+=3){let b=M,v=M+1,S=M+2;r=to(this,x,t,i,c,h,d,b,v,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let g=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let p=g,x=m;p<x;p+=3){let y=p,_=p+1,M=p+2;r=to(this,a,t,i,c,h,d,y,_,M),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}};function rm(s,t,e,i,r,n,a,o){let l;if(t.side===xi?l=i.intersectTriangle(a,n,r,!0,o):l=i.intersectTriangle(r,n,a,t.side===Ms,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:s}}function to(s,t,e,i,r,n,a,o,l,c){s.getVertexAttribute("position",o,$a),s.getVertexAttribute("position",l,Xa),s.getVertexAttribute("position",c,Ya);let h=rm(s,t,e,i,$a,Xa,Ya,Yu);if(h){let d=new F;jr.getBarycoord(Yu,$a,Xa,Ya,d),r&&(s.getVertexAttribute("uv",o,ja),s.getVertexAttribute("uv",l,Za),s.getVertexAttribute("uv",c,Ka),h.uv=new kt().addScaledVector(ja,d.x).addScaledVector(Za,d.y).addScaledVector(Ka,d.z)),n&&(s.getVertexAttribute("uv1",o,ja),s.getVertexAttribute("uv1",l,Za),s.getVertexAttribute("uv1",c,Ka),h.uv1=new kt().addScaledVector(ja,d.x).addScaledVector(Za,d.y).addScaledVector(Ka,d.z)),a&&(s.getVertexAttribute("normal",o,qu),s.getVertexAttribute("normal",l,$u),s.getVertexAttribute("normal",c,Xu),h.normal=new F().addScaledVector(qu,d.x).addScaledVector($u,d.y).addScaledVector(Xu,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};jr.getNormal($a,Xa,Ya,f.normal),h.face=f,h.barycoord=d}return h}var yn=class extends Ri{constructor(t=null,e=1,i=1,r,n,a,o,l,c=Ie,h=Ie,d,f){super(null,a,o,l,c,h,r,n,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class extends ti{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new Jt,ju=new Jt,eo=[],Zu=new kn,am=new Jt,Gr=new ye,Wr=new ms,gi=class extends ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,am)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),Zu.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(Zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),Wr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,n=i.length+1,a=t*n+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(i),t.ray.intersectsSphere(Wr)!==!1))for(let n=0;n<r;n++){this.getMatrixAt(n,nr),ju.multiplyMatrices(i,nr),Gr.matrixWorld=ju,Gr.raycast(t,eo);for(let a=0,o=eo.length;a<o;a++){let l=eo[a];l.instanceId=n,l.object=this,e.push(l)}eo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new yn(new Float32Array(r*this.count),r,this.count,qo,yi));let n=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return n[l]=o,n.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zs=new ms,om=new kt(.5,.5),io=new F,xs=class{constructor(t=new vn,e=new vn,i=new vn,r=new vn,n=new vn,a=new vn){this.planes=[t,e,i,r,n,a]}set(t,e,i,r,n,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(n),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=sn,i=!1){let r=this.planes,n=t.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],d=n[5],f=n[6],u=n[7],g=n[8],m=n[9],p=n[10],x=n[11],y=n[12],_=n[13],M=n[14],w=n[15];if(r[0].setComponents(c-a,u-h,x-g,w-y).normalize(),r[1].setComponents(c+a,u+h,x+g,w+y).normalize(),r[2].setComponents(c+o,u+d,x+m,w+_).normalize(),r[3].setComponents(c-o,u-d,x-m,w-_).normalize(),i)r[4].setComponents(l,f,p,M).normalize(),r[5].setComponents(c-l,u-f,x-p,w-M).normalize();else if(r[4].setComponents(c-l,u-f,x-p,w-M).normalize(),e===sn)r[5].setComponents(c+l,u+f,x+p,w+M).normalize();else if(e===hr)r[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=om.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let n=0;n<6;n++)if(e[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(io.x=r.normal.x>0?t.max.x:t.min.x,io.y=r.normal.y>0?t.max.y:t.min.y,io.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ku=new Jt,To=class s{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let n=e[r];Ku.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i[r]===void 0&&(i[r]=new xs),i[r].setFromProjectionMatrix(Ku,n.coordinateSystem,n.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new xs),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Jr=class extends Ri{constructor(t=[],e=Qn,i,r,n,a,o,l,c,h){super(t,e,i,r,n,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zn=class extends Ri{constructor(t,e,i,r,n,a,o,l,c){super(t,e,i,r,n,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Kn=class extends Ri{constructor(t,e,i=Mn,r,n,a,o=Ie,l=Ie,c,h=zn,d=1){if(h!==zn&&h!==Un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,r,n,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends Kn{constructor(t,e=Mn,i=Qn,r,n,a=Ie,o=Ie,l,c=zn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,r,n,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ta=class extends Ri{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gr=class s extends Fe{constructor(t=1,e=1,i=1,r=1,n=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:n,depthSegments:a};let o=this;r=Math.floor(r),n=Math.floor(n),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,i,e,t,a,n,0),g("z","y","x",1,-1,i,e,-t,a,n,1),g("x","z","y",1,1,t,i,e,r,a,2),g("x","z","y",1,-1,t,i,-e,r,a,3),g("x","y","z",1,-1,t,e,i,r,n,4),g("x","y","z",-1,-1,t,e,-i,r,n,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function g(m,p,x,y,_,M,w,b,v,S,A){let T=M/v,I=w/S,E=M/2,P=w/2,z=b/2,k=v+1,O=S+1,H=0,Y=0,$=new F;for(let K=0;K<O;K++){let ot=K*I-P;for(let dt=0;dt<k;dt++){let Ct=dt*T-E;$[m]=Ct*y,$[p]=ot*_,$[x]=z,c.push($.x,$.y,$.z),$[m]=0,$[p]=0,$[x]=b>0?1:-1,h.push($.x,$.y,$.z),d.push(dt/v),d.push(1-K/S),H+=1}}for(let K=0;K<S;K++)for(let ot=0;ot<v;ot++){let dt=f+ot+k*K,Ct=f+ot+k*(K+1),Z=f+(ot+1)+k*(K+1),pt=f+(ot+1)+k*K;l.push(dt,Ct,pt),l.push(Ct,Z,pt),Y+=6}o.addGroup(u,Y,A),u+=Y,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ds=class s extends Fe{constructor(t=1,e=1,i=1,r=32,n=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:n,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),n=Math.floor(n);let h=[],d=[],f=[],u=[],g=0,m=[],p=i/2,x=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(u,2));function y(){let M=new F,w=new F,b=0,v=(e-t)/i;for(let S=0;S<=n;S++){let A=[],T=S/n,I=T*(e-t)+t;for(let E=0;E<=r;E++){let P=E/r,z=P*l+o,k=Math.sin(z),O=Math.cos(z);w.x=I*k,w.y=-T*i+p,w.z=I*O,d.push(w.x,w.y,w.z),M.set(k,v,O).normalize(),f.push(M.x,M.y,M.z),u.push(P,1-T),A.push(g++)}m.push(A)}for(let S=0;S<r;S++)for(let A=0;A<n;A++){let T=m[A][S],I=m[A+1][S],E=m[A+1][S+1],P=m[A][S+1];(t>0||A!==0)&&(h.push(T,I,P),b+=3),(e>0||A!==n-1)&&(h.push(I,E,P),b+=3)}c.addGroup(x,b,0),x+=b}function _(M){let w=g,b=new kt,v=new F,S=0,A=M===!0?t:e,T=M===!0?1:-1;for(let E=1;E<=r;E++)d.push(0,p*T,0),f.push(0,T,0),u.push(.5,.5),g++;let I=g;for(let E=0;E<=r;E++){let z=E/r*l+o,k=Math.cos(z),O=Math.sin(z);v.x=A*O,v.y=p*T,v.z=A*k,d.push(v.x,v.y,v.z),f.push(0,T,0),b.x=k*.5+.5,b.y=O*.5*T+.5,u.push(b.x,b.y),g++}for(let E=0;E<r;E++){let P=w+E,z=I+E;M===!0?h.push(z,z+1,P):h.push(z+1,z,P),S+=3}c.addGroup(x,S,M===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ns=class s extends Fe{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=he(r,0,Math.PI*2);let n=[],a=[],o=[],l=[],c=[],h=1/e,d=new F,f=new kt,u=new F,g=new F,m=new F,p=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,u.x=x*1,u.y=-p,u.z=x*0,m.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:p=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,u.x=x*1,u.y=-p,u.z=x*0,g.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),l.push(u.x,u.y,u.z),m.copy(g)}for(let y=0;y<=e;y++){let _=i+y*h*r,M=Math.sin(_),w=Math.cos(_);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*M,d.y=t[b].y,d.z=t[b].x*w,a.push(d.x,d.y,d.z),f.x=y/e,f.y=b/(t.length-1),o.push(f.x,f.y);let v=l[3*b+0]*M,S=l[3*b+1],A=l[3*b+0]*w;c.push(v,S,A)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let M=_+y*t.length,w=M,b=M+t.length,v=M+t.length+1,S=M+1;n.push(w,b,S),n.push(v,S,b)}this.setIndex(n),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Ui=class s extends Fe{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let n=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=t/o,f=e/l,u=[],g=[],m=[],p=[];for(let x=0;x<h;x++){let y=x*f-a;for(let _=0;_<c;_++){let M=_*d-n;g.push(M,-y,0),m.push(0,0,1),p.push(_/o),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let _=y+c*x,M=y+c*(x+1),w=y+1+c*(x+1),b=y+1+c*x;u.push(_,M,b),u.push(M,w,b)}this.setIndex(u),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(m,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ea=class s extends Fe{constructor(t=1,e=32,i=16,r=0,n=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:n,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,f=new F,u=[],g=[],m=[],p=[];for(let x=0;x<=i;x++){let y=[],_=x/i,M=a+_*o,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),v=0;x===0&&a===0?v=.5/e:x===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let A=S/e,T=r+A*n;d.x=-b*Math.cos(T),d.y=w,d.z=b*Math.sin(T),g.push(d.x,d.y,d.z),f.copy(d).normalize(),m.push(f.x,f.y,f.z),p.push(A+v,1-_),y.push(c++)}h.push(y)}for(let x=0;x<i;x++)for(let y=0;y<e;y++){let _=h[x][y+1],M=h[x][y],w=h[x+1][y],b=h[x+1][y+1];(x!==0||a>0)&&u.push(_,M,b),(x!==i-1||l<Math.PI)&&u.push(M,w,b)}this.setIndex(u),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(m,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Gs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let r=s[e][i];if(Ju(r))r.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(Ju(r[0])){let n=[];for(let a=0,o=r.length;a<o;a++)n[a]=r[a].clone();t[e][i]=n}else t[e][i]=r.slice();else t[e][i]=r}}return t}function Ci(s){let t={};for(let e=0;e<s.length;e++){let i=Gs(s[e]);for(let r in i)t[r]=i[r]}return t}function Ju(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function lm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function wh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Al={clone:Gs,merge:Ci},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Se=class extends gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(r.value);break;case"v2":this.uniforms[i].value=new kt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new pe().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Eo=class extends Se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ui=class extends gs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _n=class extends gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ao=class extends gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function no(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var vs=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],n=e[i-1];i:{t:{let a;e:{n:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<n)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(n=r,r=e[++i],t<r)break t}a=e.length;break e}if(!(t>=n)){let o=e[1];t<o&&(i=2,n=o);for(let l=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=n,n=e[--i-1],t>=n)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],n=e[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,r)}return this.interpolate_(i,n,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,n=t*r;for(let a=0;a!==r;++a)e[a]=i[n+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ro=class extends vs{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(t,e,i){let r=this.parameterPositions,n=t-2,a=t+1,o=r[n],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:n=t,o=2*e-i;break;case Xc:n=r.length-2,o=e+r[n]-r[n+1];break;default:n=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=t,l=2*i-e;break;case Xc:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=n*h,this._offsetNext=a*h}interpolate_(t,e,i,r){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-e)/(r-e),m=g*g,p=m*g,x=-f*p+2*f*m-f*g,y=(1+f)*p+(-1.5-2*f)*m+(-.5+f)*g+1,_=(-1-u)*p+(1.5+u)*m+.5*g,M=u*p-u*m;for(let w=0;w!==o;++w)n[w]=x*a[h+w]+y*a[c+w]+_*a[l+w]+M*a[d+w];return n}},Co=class extends vs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(r-e),d=1-h;for(let f=0;f!==o;++f)n[f]=a[c+f]*d+a[l+f]*h;return n}},Po=class extends vs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Io=class extends vs{interpolate_(t,e,i,r){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(r-e),m=1-g;for(let p=0;p!==o;++p)n[p]=a[c+p]*m+a[l+p]*g;return n}let f=o*2,u=t-1;for(let g=0;g!==o;++g){let m=a[c+g],p=a[l+g],x=u*f+g*2,y=d[x],_=d[x+1],M=t*f+g*2,w=h[M],b=h[M+1],v=fm(i,e,y,w,r);n[g]=Gf(v,m,_,b,p)}return n}};function Gf(s,t,e,i,r){let n=1-s;return n*n*n*t+3*n*n*s*e+3*n*s*s*i+s*s*s*r}function um(s,t,e,i,r){let n=1-s;return 3*n*n*(e-t)+6*n*s*(i-e)+3*s*s*(r-i)}function fm(s,t,e,i,r){let n=(s-t)/(r-t);for(let a=0;a<8;a++){let o=Gf(n,t,e,i,r)-s;if(Math.abs(o)<1e-10)break;let l=um(n,t,e,i,r);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var Zi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),no(t.settings)&&(i.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case yo:e=this.InterpolantFactoryMethodLinear;break;case oo:e=this.InterpolantFactoryMethodSmooth;break;case Wc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return oo;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;no(this.settings)&&(Qu(this.settings.inTangents,t),Qu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;no(this.settings)&&(tf(this.settings.inTangents,t),tf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,n=0,a=r-1;for(;n!==r&&i[n]<t;)++n;for(;a!==-1&&i[a]>e;)--a;if(++a,n!==0||a!==r){n>=a&&(a=Math.max(a,1),n=a-1);let o=this.getValueSize();this.times=i.slice(n,a),this.values=this.values.slice(n*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,n=i.length;n===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==n;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Fp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===oo,n=t.length-1,a=1;for(let o=1;o<n;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let g=0;g!==i;++g){let m=e[d+g];if(m!==e[f+g]||m!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(n>0){t[a]=t[n];for(let o=n*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,no(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Qu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function tf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Zi.prototype.ValueTypeName="";Zi.prototype.TimeBufferType=Float32Array;Zi.prototype.ValueBufferType=Float32Array;Zi.prototype.DefaultInterpolation=yo;var ys=class extends Zi{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=qr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Zi{constructor(t,e,i,r){super(t,e,i,r)}};Lo.prototype.ValueTypeName="color";var zo=class extends Zi{constructor(t,e,i,r){super(t,e,i,r)}};zo.prototype.ValueTypeName="number";var Do=class extends vs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)ei.slerpFlat(n,0,a,c-o,a,c,l);return n}},ia=class extends Zi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Zi{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=qr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends Zi{constructor(t,e,i,r){super(t,e,i,r)}};No.prototype.ValueTypeName="vector";var co={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(ef(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!ef(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ef(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ko=class{constructor(t,e,i){let r=this,n=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,n===!1&&r.onStart!==void 0&&r.onStart(h,a,o),n=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wf=new ko,xr=class{constructor(t){this.manager=t!==void 0?t:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,n){i.load(t,r,e,n)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=new WeakMap,Uo=class extends xr{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let n=this,a=co.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)n.manager.itemStart(t),setTimeout(function(){e&&e(a),n.manager.itemEnd(t)},0);else{let d=rr.get(a);d===void 0&&(d=[],rr.set(a,d)),d.push({onLoad:e,onError:r})}return a}let o=ur("img");function l(){h(),e&&e(this);let d=rr.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}rr.delete(this),n.manager.itemEnd(t)}function c(d){h(),r&&r(d),co.remove(`image:${t}`);let f=rr.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onError&&g.onError(d)}rr.delete(this),n.manager.itemError(t),n.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),co.add(`image:${t}`,o),n.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var na=class extends xr{constructor(t){super(t)}load(t,e,i,r){let n=new Ri,a=new Uo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){n.image=o,n.needsUpdate=!0,e!==void 0&&e(n)},i,r),n}},sa=class extends Hi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ra=class extends sa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gc=new Jt,nf=new F,sf=new F,Fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Gi,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(nf),sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth);let n=this._frameExtents,a=r?r.z/n.x:1,o=r?r.w/n.y:1,l=r?r.x/n.x:0,c=r?r.y/n.y:0;t.coordinateSystem===hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},so=new F,ro=new ei,Pn=new F,aa=class extends Hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(so,ro,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,Pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let r=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(so,ro,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,Pn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ds=new F,rf=new kt,af=new kt,Ai=class extends aa{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,rf,af),e.subVectors(af,rf)}setViewOffset(t,e,i,r,n,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_c*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,n=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;n+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(n+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jn=class extends aa{constructor(t=-1,e=1,i=1,r=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,n=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=c*this.view.offsetX,a=n+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(n,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yc=class extends Fo{constructor(){super(new Jn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hi.DEFAULT_UP),this.updateMatrix(),this.target=new Hi,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ks=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ar=-90,or=1,vr=class extends Hi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ai(ar,or,t,e);r.layers=this.layers,this.add(r);let n=new Ai(ar,or,t,e);n.layers=this.layers,this.add(n);let a=new Ai(ar,or,t,e);a.layers=this.layers,this.add(a);let o=new Ai(ar,or,t,e);o.layers=this.layers,this.add(o);let l=new Ai(ar,or,t,e);l.layers=this.layers,this.add(l);let c=new Ai(ar,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,n,a,o,l]=e;for(let c of e)this.remove(c);if(t===sn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[n,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,n),t.setRenderTarget(i,1,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=m,t.setRenderTarget(i,5,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Oo=class extends Ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",dm=new RegExp("["+Th+"]","g"),Eh="[^"+Th+"]",pm="[^"+Th.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),gm=/(WCOD+)?/.source.replace("WCOD",pm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),ym=new RegExp("^"+mm+gm+xm+vm+"$"),_m=["material","materials","bones","map"],ao=["__proto__","constructor","prototype"],jc=class{constructor(t,e,i){let r=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,n=i.length;r!==n;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let n=i.nodeName.substring(r+1);_m.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(n){for(let a=0;a<n.length;a++){let o=n[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,n=i.length;r!==n;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,n=i.length;r!==n;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,n=i.length;r!==n;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,n=i.length;r!==n;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,n=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ao.includes(i)||ao.includes(e.objectIndex)||ao.includes(r)||ao.includes(n)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(a[n]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=n}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=jc;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var py=new Float32Array(1);var Lh=class Lh{constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let n=this.elements;return n[0]=t,n[2]=e,n[1]=i,n[3]=r,this}};Lh.prototype.isMatrix2=!0;var Zc=Lh;function Ah(s,t,e,i){let r=Mm(i);switch(e){case gh:return s*t;case qo:return s*t/r.components*r.byteLength;case $o:return s*t/r.components*r.byteLength;case Ss:return s*t*2/r.components*r.byteLength;case Xo:return s*t*2/r.components*r.byteLength;case xh:return s*t*3/r.components*r.byteLength;case _i:return s*t*4/r.components*r.byteLength;case Yo:return s*t*4/r.components*r.byteLength;case ha:case ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fa:case da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zo:case Jo:return Math.max(s,16)*Math.max(t,8)/4;case jo:case Ko:return Math.max(s,8)*Math.max(t,8)/2;case Qo:case tl:case il:case nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case el:case pa:case sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case yl:case _l:case Ml:return Math.ceil(s/4)*Math.ceil(t/4)*16;case bl:case Sl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ma:case wl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(s){switch(s){case Gi:case fh:return{byteLength:1,components:1};case Mr:case dh:case fi:return{byteLength:2,components:1};case Go:case Wo:return{byteLength:2,components:4};case Mn:case Vo:case yi:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function fd(){let s=null,t=!1,e=null,i=null;function r(n,a){i=s.requestAnimationFrame(r),e(n,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(r),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){e=n},setContext:function(n){s=n}}}function Sm(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let d=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,d);else{f.sort(r);let u=0;for(let g=1;g<f.length;g++){let m=f[u],p=f[g];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++u,f[u]=p)}f.length=u+1;for(let g=0,m=f.length;g<m;g++){let p=f[g];s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:n,remove:a,update:o}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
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
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,m0=`#ifdef USE_ANISOTROPY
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
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,M0=`uniform sampler2D dfgLUT;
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
}`,b0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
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
#endif`,F0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform float backgroundBlurriness;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,Kg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,t1=`uniform vec3 color;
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
}`,e1=`uniform float rotation;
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
}`,i1=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:wm,alphahash_pars_fragment:Tm,alphamap_fragment:Em,alphamap_pars_fragment:Am,alphatest_fragment:Rm,alphatest_pars_fragment:Cm,aomap_fragment:Pm,aomap_pars_fragment:Im,batching_pars_vertex:Lm,batching_vertex:zm,begin_vertex:Dm,beginnormal_vertex:Nm,bsdfs:km,iridescence_fragment:Um,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Vm,color_fragment:Gm,color_pars_fragment:Wm,color_pars_vertex:qm,color_vertex:$m,common:Xm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:jm,displacementmap_vertex:Zm,emissivemap_fragment:Km,emissivemap_pars_fragment:Jm,colorspace_fragment:Qm,colorspace_pars_fragment:t0,envmap_fragment:e0,envmap_common_pars_fragment:i0,envmap_pars_fragment:n0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:a0,fog_pars_vertex:o0,fog_fragment:l0,fog_pars_fragment:c0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:u0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:d0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:x0,lights_phong_fragment:v0,lights_phong_pars_fragment:y0,lights_physical_fragment:_0,lights_physical_pars_fragment:M0,lights_fragment_begin:b0,lights_fragment_maps:S0,lights_fragment_end:w0,lightprobes_pars_fragment:T0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:C0,map_fragment:P0,map_pars_fragment:I0,map_particle_fragment:L0,map_particle_pars_fragment:z0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:N0,morphinstance_vertex:k0,morphcolor_vertex:U0,morphnormal_vertex:F0,morphtarget_pars_vertex:O0,morphtarget_vertex:B0,normal_fragment_begin:H0,normal_fragment_maps:V0,normal_pars_fragment:G0,normal_pars_vertex:W0,normal_vertex:q0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:Z0,opaque_fragment:K0,packing:J0,premultiplied_alpha_fragment:Q0,project_vertex:tg,dithering_fragment:eg,dithering_pars_fragment:ig,roughnessmap_fragment:ng,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:ag,shadowmap_vertex:og,shadowmask_pars_fragment:lg,skinbase_vertex:cg,skinning_pars_vertex:hg,skinning_vertex:ug,skinnormal_vertex:fg,specularmap_fragment:dg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:xg,transmission_pars_fragment:vg,uv_pars_fragment:yg,uv_pars_vertex:_g,uv_vertex:Mg,worldpos_vertex:bg,background_vert:Sg,background_frag:wg,backgroundCube_vert:Tg,backgroundCube_frag:Eg,cube_vert:Ag,cube_frag:Rg,depth_vert:Cg,depth_frag:Pg,distance_vert:Ig,distance_frag:Lg,equirect_vert:zg,equirect_frag:Dg,linedashed_vert:Ng,linedashed_frag:kg,meshbasic_vert:Ug,meshbasic_frag:Fg,meshlambert_vert:Og,meshlambert_frag:Bg,meshmatcap_vert:Hg,meshmatcap_frag:Vg,meshnormal_vert:Gg,meshnormal_frag:Wg,meshphong_vert:qg,meshphong_frag:$g,meshphysical_vert:Xg,meshphysical_frag:Yg,meshtoon_vert:jg,meshtoon_frag:Zg,points_vert:Kg,points_frag:Jg,shadow_vert:Qg,shadow_frag:t1,sprite_vert:e1,sprite_frag:i1},ya=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Jr(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gr(5,5,5),n=new Se({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xi,blending:Fs});n.uniforms.tEquirect.value=e;let a=new ye(r,n),o=e.minFilter;return e.minFilter===vi&&(e.minFilter=Ue),new vr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let n=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(n)}},Pl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vr(1,10,null),this._boxMesh=new ye(new gr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Qn||t.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let r=this._boxMesh,n=this._cubeCamera;r.material=i,n.renderTarget=t,n.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),n.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Il(s,t,e){return new ya(s,{minFilter:vi,generateMipmaps:t,type:fi,colorSpace:Dn,depthBuffer:e})}function wr(s,t,e){return new Se({name:s,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:xi,blending:Fs,depthTest:!1,depthWrite:!1})}function qf(s){return wr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $f(s){return wr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n1=256,Xf=256,s1=512,Nh=class{constructor(t){this._cubeMapGenerator=new Pl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let r=e*9-1,n=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(El(6/n),16),n1),o=Math.min(2*a,Xf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(n*n-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Il(a,!1,!1),i.texture.minFilter=Ue);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=r1());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Qn||t.mapping===bs?e[0].width||e[0].image.width:e.width/8,n=Math.min(Math.max(El(r),Xf),s1);return this._sourceTarget!==null&&this._sourceTarget.width!==n&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Il(n,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function r1(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},On={basic:{uniforms:Ci([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Ci([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Ci([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Ci([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Ci([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new te(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Ci([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Ci([yt.points,yt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Ci([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Ci([yt.common,yt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Ci([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Ci([yt.sprite,yt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Ci([yt.common,yt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Ci([yt.lights,yt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};On.physical={uniforms:Ci([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Rl={r:0,b:0,g:0},a1=new Jt,dd=new Zt;dd.set(-1,0,0,0,1,0,0,0,1);function o1(s,t,e,i,r,n){let a=new te(0),o=r===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,g=null;function m(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Qn||v===bs||v===Hs||v===ca)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,v=u.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(w,v));let S=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;g===null&&(g=new Nh(s)),v.renderTarget=g.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function x(w){let b=!1,v=m(w);v===null?_(a,o):v&&v.isColor&&(_(v,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,n):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,n),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(w,b){let v=m(b);v&&v.isCubeTexture?(c===void 0&&(c=new ye(new gr(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:Gs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a1.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dd),c.material.toneMapped=fe.getTransfer(v.colorSpace)!==be,(h!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ye(new Ui(2,2),new Se({name:"BackgroundMaterial",uniforms:Gs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=fe.getTransfer(v.colorSpace)!==be,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,b){w.getRGB(Rl,wh(s)),e.buffers.color.setClear(Rl.r,Rl.g,Rl.b,b,n)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:x,addToRenderList:y,dispose:M}}function l1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=f(null),n=r,a=!1;function o(I,E,P,z,k){let O=!1,H=d(I,z,P,E);n!==H&&(n=H,c(n.object)),O=u(I,z,P,k),O&&g(I,z,P,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(I,E,P,z),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,E,P,z){let k=z.wireframe===!0,O=i[E.id];O===void 0&&(O={},i[E.id]=O);let H=I.isInstancedMesh===!0?I.id:0,Y=O[H];Y===void 0&&(Y={},O[H]=Y);let $=Y[P.id];$===void 0&&($={},Y[P.id]=$);let K=$[k];return K===void 0&&(K=f(l()),$[k]=K),K}function f(I){let E=[],P=[],z=[];for(let k=0;k<e;k++)E[k]=0,P[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:z,object:I,attributes:{},index:null}}function u(I,E,P,z){let k=n.attributes,O=E.attributes,H=0,Y=P.getAttributes();for(let $ in Y)if(Y[$].location>=0){let ot=k[$],dt=O[$];if(dt===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(dt=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(dt=I.instanceColor)),ot===void 0||ot.attribute!==dt||dt&&ot.data!==dt.data)return!0;H++}return n.attributesNum!==H||n.index!==z}function g(I,E,P,z){let k={},O=E.attributes,H=0,Y=P.getAttributes();for(let $ in Y)if(Y[$].location>=0){let ot=O[$];ot===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor));let dt={};dt.attribute=ot,ot&&ot.data&&(dt.data=ot.data),k[$]=dt,H++}n.attributes=k,n.attributesNum=H,n.index=z}function m(){let I=n.newAttributes;for(let E=0,P=I.length;E<P;E++)I[E]=0}function p(I){x(I,0)}function x(I,E){let P=n.newAttributes,z=n.enabledAttributes,k=n.attributeDivisors;P[I]=1,z[I]===0&&(s.enableVertexAttribArray(I),z[I]=1),k[I]!==E&&(s.vertexAttribDivisor(I,E),k[I]=E)}function y(){let I=n.newAttributes,E=n.enabledAttributes;for(let P=0,z=E.length;P<z;P++)E[P]!==I[P]&&(s.disableVertexAttribArray(P),E[P]=0)}function _(I,E,P,z,k,O,H){H===!0?s.vertexAttribIPointer(I,E,P,k,O):s.vertexAttribPointer(I,E,P,z,k,O)}function M(I,E,P,z){m();let k=z.attributes,O=P.getAttributes(),H=E.defaultAttributeValues;for(let Y in O){let $=O[Y];if($.location>=0){let K=k[Y];if(K===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let ot=K.normalized,dt=K.itemSize,Ct=t.get(K);if(Ct===void 0)continue;let Z=Ct.buffer,pt=Ct.type,St=Ct.bytesPerElement,Lt=pt===s.INT||pt===s.UNSIGNED_INT||K.gpuType===Vo;if(K.isInterleavedBufferAttribute){let xt=K.data,Ot=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ve=K.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Vt=0;Vt<$.locationSize;Vt++)x($.location+Vt,xt.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Vt=0;Vt<$.locationSize;Vt++)p($.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Vt=0;Vt<$.locationSize;Vt++)_($.location+Vt,dt/$.locationSize,pt,ot,Ot*St,(Ve+dt/$.locationSize*Vt)*St,Lt)}else{if(K.isInstancedBufferAttribute){for(let xt=0;xt<$.locationSize;xt++)x($.location+xt,K.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xt=0;xt<$.locationSize;xt++)p($.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let xt=0;xt<$.locationSize;xt++)_($.location+xt,dt/$.locationSize,pt,ot,dt*St,dt/$.locationSize*xt*St,Lt)}}else if(H!==void 0){let ot=H[Y];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv($.location,ot);break;case 3:s.vertexAttrib3fv($.location,ot);break;case 4:s.vertexAttrib4fv($.location,ot);break;default:s.vertexAttrib1fv($.location,ot)}}}}y()}function w(){A();for(let I in i){let E=i[I];for(let P in E){let z=E[P];for(let k in z){let O=z[k];for(let H in O)h(O[H].object),delete O[H];delete z[k]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let E=i[I.id];for(let P in E){let z=E[P];for(let k in z){let O=z[k];for(let H in O)h(O[H].object),delete O[H];delete z[k]}}delete i[I.id]}function v(I){for(let E in i){let P=i[E];for(let z in P){let k=P[z];if(k[I.id]===void 0)continue;let O=k[I.id];for(let H in O)h(O[H].object),delete O[H];delete k[I.id]}}}function S(I){for(let E in i){let P=i[E],z=I.isInstancedMesh===!0?I.id:0,k=P[z];if(k!==void 0){for(let O in k){let H=k[O];for(let Y in H)h(H[Y].object),delete H[Y];delete k[O]}delete P[z],Object.keys(P).length===0&&delete i[E]}}}function A(){T(),a=!0,n!==r&&(n=r,c(n.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:p,disableUnusedAttributes:y}}function c1(s,t,e){let i;function r(l){i=l}function n(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=r,this.render=n,this.renderInstances=a,this.renderMultiDraw=o}function h1(s,t,e,i){let r;function n(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");r=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==_i&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Gi&&v!==yi&&!S&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,maxSamples:w,samples:b}}function u1(s){let t=this,e=null,i=0,r=!1,n=!1,a=new vn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||r;return r=f,i=d.length,u},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,m=d.clipIntersection,p=d.clipShadows,x=s.get(d);if(!r||g===null||g.length===0||n&&!p)n?h(null):c();else{let y=n?0:i,_=y*4,M=x.clippingState||null;l.value=M,M=h(g,f,_,u);for(let w=0;w!==_;++w)M[w]=e[w];x.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,g){let m=d!==null?d.length:0,p=null;if(m!==0){if(p=l.value,g!==!0||p===null){let x=u+m*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<x)&&(p=new Float32Array(x));for(let _=0,M=u;_!==m;++_,M+=4)a.copy(d[_]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}var Yf=256,f1=3,d1=20,pd=256,md=16,p1=3,m1=new F,g1=new te,Sr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,n={}){let{size:a=256,position:o=m1}=n,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(g1));let p=new vr(i,r,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,t.background=m,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yf,El(t))}_fromTexture(t,e){t.mapping===Qn||t.mapping===bs?this._setSize(t.image.length===0?Yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Il(t,!1,!1),i=Math.log2(t)-f1;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Il(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x1(),this._integrationMaterial=v1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(e/md);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-p1)n.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(pd*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=y1());let i=this._blurMaterial,r=i.uniforms,n=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,i),r.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,i)}};function x1(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pd}u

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
	`)}function v1(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:md}},`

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
	`)}function y1(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d1}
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
	`)}function _1(s){let t=new WeakMap,e=new WeakMap,i=null;function r(f,u=!1){return f==null?null:u?a(f):n(f)}function n(f){if(f&&f.isTexture){let u=f.mapping;if(u===Hs||u===ca)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let m=new ya(g.height);return m.fromEquirectangularTexture(s,f),t.set(f,m),f.addEventListener("dispose",c),o(m.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===Hs||u===ca,m=u===Qn||u===bs;if(g||m){let p=e.get(f),x=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new Sr(s)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return g&&y&&y.height>0||m&&y&&l(y)?(i===null&&(i=new Sr(s)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,u){return u===Hs?f.mapping=Qn:u===ca&&(f.mapping=bs),f}function l(f){let u=0,g=6;for(let m=0;m<g;m++)f[m]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function M1(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=s.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Ln("WebGLRenderer: "+i+" extension not supported."),r}}}function b1(s,t,e,i){let r={},n=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let m=n.get(g);m&&(t.remove(m),n.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,m){return r[m.id]!==void 0||(m.addEventListener("dispose",o),r[m.id]=new WeakRef(m),a.register(m,m.id,m),e.memory.geometries++),m}function h(g){let m=g.attributes;for(let p in m)t.update(m[p],s.ARRAY_BUFFER)}function d(g){let m=g.index,p=g.attributes.position,x=0;if(p===void 0)return;let y=m!==null?m.count:p.count-1,_=p.count>=65535?Kr:Zr,M=new _(Math.ceil(y/3)*6,1),w=M.array;if(m!==null){let v=m.array;x=m.version;for(let S=0,A=0;S<y;S+=3){let T=v[S+0],I=v[S+1],E=v[S+2];w[A++]=T,w[A++]=I,w[A++]=I,w[A++]=E,w[A++]=E,w[A++]=T}}else{x=p.version;for(let v=0,S=0;v<y;v+=3){let A=v+0,T=v+1,I=v+2;w[S++]=A,w[S++]=T,w[S++]=T,w[S++]=I,w[S++]=I,w[S++]=A}}M.version=x;let b=n.get(g);b&&t.remove(b),n.set(g,M)}function f(g){let m=n.get(g);if(m){let p=g.index;p!==null&&m.version<p.version&&d(g)}else d(g);return n.get(g)}function u(){for(let g in r){let m=r[g].deref();m!==void 0&&l(m)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function S1(s,t,e){let i;function r(d){i=d}let n,a;function o(d){n=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(i,f,n,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(s.drawElementsInstanced(i,f,n,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,n,d,0,u);let m=0;for(let p=0;p<u;p++)m+=f[p];e.update(m,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function w1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(n/3);break;case s.LINES:e.lines+=o*(n/2);break;case s.LINE_STRIP:e.lines+=o*(n-1);break;case s.LINE_LOOP:e.lines+=o*n;break;case s.POINTS:e.points+=o*n;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function T1(s,t,e){let i=new WeakMap,r=new pe;function n(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let A=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;u===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let M=o.attributes.position.count*_,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*d),v=new Xr(b,M,w,d);v.type=yi,v.needsUpdate=!0;let S=_*4;for(let T=0;T<d;T++){let I=p[T],E=x[T],P=y[T],z=M*w*4*T;for(let k=0;k<I.count;k++){let O=k*S;u===!0&&(r.fromBufferAttribute(I,k),b[z+O+0]=r.x,b[z+O+1]=r.y,b[z+O+2]=r.z,b[z+O+3]=0),g===!0&&(r.fromBufferAttribute(E,k),b[z+O+4]=r.x,b[z+O+5]=r.y,b[z+O+6]=r.z,b[z+O+7]=0),m===!0&&(r.fromBufferAttribute(P,k),b[z+O+8]=r.x,b[z+O+9]=r.y,b[z+O+10]=r.z,b[z+O+11]=P.itemSize===4?r.w:1)}}f={count:d,texture:v,size:new kt(M,w)},i.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let m=0;m<c.length;m++)u+=c[m];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:n}}function E1(s,t,e,i,r){let n=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,f=t.get(c,d);if(n.get(f)!==h&&(t.update(f),n.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;n.get(u)!==h&&(u.update(),n.set(u,h))}return f}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var A1={[nh]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[ah]:"ACES_FILMIC_TONE_MAPPING",[lh]:"AGX_TONE_MAPPING",[ch]:"NEUTRAL_TONE_MAPPING",[oh]:"CUSTOM_TONE_MAPPING"};function R1(s,t,e,i,r,n){let a=new qe(t,e,{type:s,depthBuffer:r,stencilBuffer:n,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Fe;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let d=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ye(h,d),u=new Jn(-1,1,1,-1,0,1),g=null,m=null,p=!1,x,y=null,_=[],M=!1,w=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let S=0;S<_.length;S++){let A=_[S];A.setSize&&A.setSize(b,v)}},this.setEffects=function(b){_=b,M=_.length>0&&_[0].isRenderPass===!0;let v=a.width,S=a.height;_.length>0&&o===null&&(o=new qe(v,S,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new qe(v,S,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let A=r===!0&&_.some(T=>T.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Kn(v,S),n===!0&&(c.format=Un,c.type=Vs)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let T=0;T<_.length;T++){let I=_[T];I.setSize&&I.setSize(v,S),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,v){if(p||b.toneMapping===an&&_.length===0)return!1;if(y=v,v!==null){let S=v.width,A=v.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return M===!1&&b.setRenderTarget(a),x=b.toneMapping,b.toneMapping=an,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=x,p=!0;let v=performance.now(),S=(v-w)/1e3;w=v;let A=a,T=o;for(let I=0;I<_.length;I++){let E=_[I];E.enabled!==!1&&(E.render(b,T,A,S),E.needsSwap!==!1&&(A=T,T=T===o?l:o))}if(g!==b.outputColorSpace||m!==b.toneMapping){g=b.outputColorSpace,m=b.toneMapping,d.defines={},fe.getTransfer(g)===be&&(d.defines.SRGB_TRANSFER="");let I=A1[m];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(y),b.render(f,u),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var gd=new Ri,xd=new Kn(1,1),vd=new Qr(1),yd=new Xr,_d=new So,Md=new Jr,jf=[],Zf=[],Kf=new Float32Array(16),Jf=new Float32Array(9),Qf=new Float32Array(4);function Tr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let r=t*e,n=jf[r];if(n===void 0&&(n=new Float32Array(r),jf[r]=n),t!==0){i.toArray(n,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(n,o)}return n}function ri(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ai(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function zl(s,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function C1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function P1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;s.uniform2fv(this.addr,t),ai(e,t)}}function I1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ri(e,t))return;s.uniform3fv(this.addr,t),ai(e,t)}}function L1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;s.uniform4fv(this.addr,t),ai(e,t)}}function z1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ai(e,t)}else{if(ri(e,i))return;Qf.set(i),s.uniformMatrix2fv(this.addr,!1,Qf),ai(e,i)}}function D1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ai(e,t)}else{if(ri(e,i))return;Jf.set(i),s.uniformMatrix3fv(this.addr,!1,Jf),ai(e,i)}}function N1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ai(e,t)}else{if(ri(e,i))return;Kf.set(i),s.uniformMatrix4fv(this.addr,!1,Kf),ai(e,i)}}function k1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function U1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;s.uniform2iv(this.addr,t),ai(e,t)}}function F1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ri(e,t))return;s.uniform3iv(this.addr,t),ai(e,t)}}function O1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;s.uniform4iv(this.addr,t),ai(e,t)}}function B1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function H1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;s.uniform2uiv(this.addr,t),ai(e,t)}}function V1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ri(e,t))return;s.uniform3uiv(this.addr,t),ai(e,t)}}function G1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;s.uniform4uiv(this.addr,t),ai(e,t)}}function Dl(s){return s.version===0&&(s.compareFunction=_h,s.needsUpdate=!0),s}function W1(s,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let n;this.type===s.SAMPLER_2D_SHADOW?n=Dl(xd):n=gd,e.setTexture2D(t||n,r)}function q1(s,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||_d,r)}function $1(s,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let n;this.type===s.SAMPLER_CUBE_SHADOW?n=Dl(vd):n=Md,e.setTextureCube(t||n,r)}function X1(s,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||yd,r)}function Y1(s){switch(s){case 5126:return C1;case 35664:return P1;case 35665:return I1;case 35666:return L1;case 35674:return z1;case 35675:return D1;case 35676:return N1;case 5124:case 35670:return k1;case 35667:case 35671:return U1;case 35668:case 35672:return F1;case 35669:case 35673:return O1;case 5125:return B1;case 36294:return H1;case 36295:return V1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return X1}}function j1(s,t){s.uniform1fv(this.addr,t)}function Z1(s,t){let e=Tr(t,this.size,2);s.uniform2fv(this.addr,e)}function K1(s,t){let e=Tr(t,this.size,3);s.uniform3fv(this.addr,e)}function J1(s,t){let e=Tr(t,this.size,4);s.uniform4fv(this.addr,e)}function Q1(s,t){let e=Tr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function tx(s,t){let e=Tr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ex(s,t){let e=Tr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ix(s,t){s.uniform1iv(this.addr,t)}function nx(s,t){s.uniform2iv(this.addr,t)}function sx(s,t){s.uniform3iv(this.addr,t)}function rx(s,t){s.uniform4iv(this.addr,t)}function ax(s,t){s.uniform1uiv(this.addr,t)}function ox(s,t){s.uniform2uiv(this.addr,t)}function lx(s,t){s.uniform3uiv(this.addr,t)}function cx(s,t){s.uniform4uiv(this.addr,t)}function hx(s,t,e){let i=this.cache,r=t.length,n=zl(e,r);ri(i,n)||(s.uniform1iv(this.addr,n),ai(i,n));let a;this.type===s.SAMPLER_2D_SHADOW?a=Dl(xd):a=gd;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,n[o])}function ux(s,t,e){let i=this.cache,r=t.length,n=zl(e,r);ri(i,n)||(s.uniform1iv(this.addr,n),ai(i,n));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||_d,n[a])}function fx(s,t,e){let i=this.cache,r=t.length,n=zl(e,r);ri(i,n)||(s.uniform1iv(this.addr,n),ai(i,n));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Dl(vd):a=Md;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,n[o])}function dx(s,t,e){let i=this.cache,r=t.length,n=zl(e,r);ri(i,n)||(s.uniform1iv(this.addr,n),ai(i,n));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||yd,n[a])}function px(s){switch(s){case 5126:return j1;case 35664:return Z1;case 35665:return K1;case 35666:return J1;case 35674:return Q1;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return ix;case 35667:case 35671:return nx;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}var kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Y1(e.type)}},Uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=px(e.type)}},Fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let n=0,a=r.length;n!==a;++n){let o=r[n];o.setValue(t,e[o.id],i)}}},zh=/(\w+)(\])?(\[|\.)?/g;function td(s,t){s.seq.push(t),s.map[t.id]=t}function mx(s,t,e){let i=s.name,r=i.length;for(zh.lastIndex=0;;){let n=zh.exec(i),a=zh.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){td(e,c===void 0?new kh(o,s,t):new Uh(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Fh(o),td(e,d)),e=d}}}var br=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);mx(o,l,this)}let r=[],n=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):n.push(a);r.length>0&&(this.seq=r.concat(n))}setValue(t,e,i,r){let n=this.map[e];n!==void 0&&n.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let n=0,a=e.length;n!==a;++n){let o=e[n],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,n=t.length;r!==n;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function ed(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var gx=37297,xx=0;function vx(s,t){let e=s.split(`
`),i=[],r=Math.max(t-6,0),n=Math.min(t+6,e.length);for(let a=r;a<n;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var id=new Zt;function yx(s){fe._getMatrix(id,fe.workingColorSpace,s);let t=`mat3( ${id.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case $r:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function nd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=(s.getShaderInfoLog(t)||"").trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+vx(s.getShaderSource(t),o)}else return n}function _x(s,t){let e=yx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mx={[nh]:"Linear",[sh]:"Reinhard",[rh]:"Cineon",[ah]:"ACESFilmic",[lh]:"AgX",[ch]:"Neutral",[oh]:"Custom"};function bx(s,t){let e=Mx[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cl=new F;function Sx(){fe.getLuminanceCoefficients(Cl);let s=Cl.x.toFixed(4),t=Cl.y.toFixed(4),e=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function Tx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ex(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let n=s.getActiveAttrib(t,r),a=n.name,o=1;n.type===s.FLOAT_MAT2&&(o=2),n.type===s.FLOAT_MAT3&&(o=3),n.type===s.FLOAT_MAT4&&(o=4),e[a]={type:n.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function va(s){return s!==""}function sd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(s){return s.replace(Ax,Rx)}function Rx(s,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Oh(e)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(s){return s.replace(Cx,Px)}function Px(s,t,e,i){let r="";for(let n=parseInt(t);n<parseInt(e);n++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return r}function od(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Ix={[Us]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function Lx(s){return Ix[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zx={[bs]:"ENVMAP_MODE_REFRACTION"};function Dx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":zx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nx={[ih]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function kx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Nx[s.combine]||"ENVMAP_BLENDING_NONE"}function Ux(s,t,e,i){let r=s.getContext(),n=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Lx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dx(e),d=kx(e),f=wx(e),u=Tx(n),g=r.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(va).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(va).join(`
`),p.length>0&&(p+=`
`)):(m=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),p=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==an?"#define TONE_MAPPING":"",e.toneMapping!==an?re.tonemapping_pars_fragment:"",e.toneMapping!==an?bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,_x("linearToOutputTexel",e.outputColorSpace),Sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),a=Oh(a),a=sd(a,e),a=rd(a,e),o=Oh(o),o=sd(o,e),o=rd(o,e),a=ad(a),o=ad(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+m+a,_=x+p+o,M=ed(r,r.VERTEX_SHADER,y),w=ed(r,r.FRAGMENT_SHADER,_);r.attachShader(g,M),r.attachShader(g,w),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function b(T){if(s.debug.checkShaderErrors){let I=r.getProgramInfoLog(g)||"",E=r.getShaderInfoLog(M)||"",P=r.getShaderInfoLog(w)||"",z=I.trim(),k=E.trim(),O=P.trim(),H=!0,Y=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,g,M,w);else{let $=nd(r,M,"vertex"),K=nd(r,w,"fragment");Xt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+$+`
`+K)}else z!==""?jt("WebGLProgram: Program Info Log:",z):(k===""||O==="")&&(Y=!1);Y&&(T.diagnostics={runnable:H,programLog:z,vertexShader:{log:k,prefix:m},fragmentShader:{log:O,prefix:p}})}r.deleteShader(M),r.deleteShader(w),v=new br(r,g),S=Ex(r,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(g,gx)),A},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var Fx=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hh(t),e.set(t,i)),i}},Hh=class{constructor(t){this.id=Fx++,this.code=t,this.usedTimes=0}};function Ox(s){return s===Ss||s===pa||s===ma}function Bx(s,t,e,i,r,n){let a=new Yr,o=new Bh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,A,T,I,E){let P=T.fog,z=I.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||k,O),Y=f[v.type],$=i.precision;v.precision!==null&&($=i.getMaxPrecision(v.precision),$!==v.precision&&jt("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let K=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ot=K!==void 0?K.length:0,dt=0;z.morphAttributes.position!==void 0&&(dt=1),z.morphAttributes.normal!==void 0&&(dt=2),z.morphAttributes.color!==void 0&&(dt=3);let Ct,Z,pt,St;if(Y){let bt=On[Y];Ct=bt.vertexShader,Z=bt.fragmentShader}else{Ct=v.vertexShader,Z=v.fragmentShader;let bt=o.getVertexShaderStage(v),se=o.getFragmentShaderStage(v);o.update(v,bt,se),pt=bt.id,St=se.id}let Lt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Ot=I.isInstancedMesh===!0,Ve=I.isBatchedMesh===!0,Vt=!!v.map,xe=!!v.matcap,Re=!!H,ae=Re&&H.isPMREMTexture===!0,je=!!v.aoMap,ze=!!v.lightMap,Di=!!v.bumpMap&&v.wireframe===!1,Ce=!!v.normalMap,Ni=!!v.displacementMap,Ze=!!v.emissiveMap,qt=!!v.metalnessMap,ie=!!v.roughnessMap,Tt=v.anisotropy>0,N=v.clearcoat>0,Me=v.diffuseRoughness>0,Kt=v.dispersion>0,oe=v.retroreflectivity>0,lt=v.iridescence>0,Ae=v.sheen>0,Pt=v.transmission>0,Ut=Tt&&!!v.anisotropyMap,L=N&&!!v.clearcoatMap,R=N&&!!v.clearcoatNormalMap,W=N&&!!v.clearcoatRoughnessMap,nt=Me&&!!v.diffuseRoughnessMap,it=lt&&!!v.iridescenceMap,ht=lt&&!!v.iridescenceThicknessMap,ft=Ae&&!!v.sheenColorMap,tt=Ae&&!!v.sheenRoughnessMap,et=!!v.specularMap,ut=!!v.specularColorMap,Et=!!v.specularIntensityMap,D=Pt&&!!v.transmissionMap,Q=Pt&&!!v.thicknessMap,st=!!v.gradientMap,ct=!!v.alphaMap,vt=v.alphaTest>0,Mt=!!v.alphaHash,$t=!!v.extensions,rt=an;v.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(rt=s.toneMapping);let ne=ae?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Dt={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:Ct,fragmentShader:Z,defines:v.defines,customVertexShaderID:pt,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:Ve,batchingColor:Ve&&I._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&I.instanceColor!==null,instancingMorph:Ot&&I.morphTexture!==null,outputColorSpace:Lt===null?s.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Vt,matcap:xe,envMap:Re,envMapMode:Re&&H.mapping,envMapPMREM:ae,envMapMaxLod:ae?ne.length-1:null,envMapSize:ae?ne[0].width:null,aoMap:je,lightMap:ze,bumpMap:Di,normalMap:Ce,displacementMap:Ni,emissiveMap:Ze,normalMapObjectSpace:Ce&&v.normalMapType===Pf,normalMapTangentSpace:Ce&&v.normalMapType===Tl,packedNormalMap:Ce&&v.normalMapType===Tl&&Ox(v.normalMap.format),metalnessMap:qt,roughnessMap:ie,anisotropy:Tt,anisotropyMap:Ut,clearcoat:N,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:W,diffuseRoughness:Me,diffuseRoughnessMap:nt,dispersion:Kt,retroreflection:oe,iridescence:lt,iridescenceMap:it,iridescenceThicknessMap:ht,sheen:Ae,sheenColorMap:ft,sheenRoughnessMap:tt,specularMap:et,specularColorMap:ut,specularIntensityMap:Et,transmission:Pt,transmissionMap:D,thicknessMap:Q,gradientMap:st,opaque:v.transparent===!1&&v.blending===_r&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:vt,alphaHash:Mt,combine:v.combine,mapUv:Vt&&u(v.map.channel),aoMapUv:je&&u(v.aoMap.channel),lightMapUv:ze&&u(v.lightMap.channel),bumpMapUv:Di&&u(v.bumpMap.channel),normalMapUv:Ce&&u(v.normalMap.channel),displacementMapUv:Ni&&u(v.displacementMap.channel),emissiveMapUv:Ze&&u(v.emissiveMap.channel),metalnessMapUv:qt&&u(v.metalnessMap.channel),roughnessMapUv:ie&&u(v.roughnessMap.channel),anisotropyMapUv:Ut&&u(v.anisotropyMap.channel),clearcoatMapUv:L&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:tt&&u(v.sheenRoughnessMap.channel),specularMapUv:et&&u(v.specularMap.channel),specularColorMapUv:ut&&u(v.specularColorMap.channel),specularIntensityMapUv:Et&&u(v.specularIntensityMap.channel),transmissionMapUv:D&&u(v.transmissionMap.channel),thicknessMapUv:Q&&u(v.thicknessMap.channel),alphaMapUv:ct&&u(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ce||Tt),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Vt||ct),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&Ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:dt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:E.filter(bt=>bt.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:Vt&&v.map.isVideoTexture===!0&&fe.getTransfer(v.map.colorSpace)===be,decodeVideoTextureEmissive:Ze&&v.emissiveMap.isVideoTexture===!0&&fe.getTransfer(v.emissiveMap.colorSpace)===be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Oe,flipSided:v.side===xi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$t&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&v.extensions.multiDraw===!0||Ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function m(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)S.push(A),S.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(p(S,v),x(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function x(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let S=f[v.type],A;if(S){let T=On[S];A=Al.clone(T.uniforms)}else A=v.uniforms;return A}function _(v,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new Ux(s,S,v,r),c.push(A),h.set(S,A)),A}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:_,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function Hx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function r(a,o,l){s.get(a)[o]=l}function n(){s=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:n}}function Vx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ld(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function cd(){let s=[],t=0,e=[],i=[],r=[];function n(){t=0,e.length=0,i.length=0,r.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,m,p,x){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:m,renderOrder:f.renderOrder,z:p,group:x},s[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=g,y.materialVariant=a(f),y.groupOrder=m,y.renderOrder=f.renderOrder,y.z=p,y.group=x),t++,y}function l(f,u,g,m,p,x,y){y.reversedDepth===!0&&(p=-p);let _=o(f,u,g,m,p,x);g.transmission>0?i.push(_):g.transparent===!0?r.push(_):e.push(_)}function c(f,u,g,m,p,x){let y=o(f,u,g,m,p,x);g.transmission>0?i.unshift(y):g.transparent===!0?r.unshift(y):e.unshift(y)}function h(f,u){e.length>1&&e.sort(f||Vx),i.length>1&&i.sort(u||ld),r.length>1&&r.sort(u||ld)}function d(){for(let f=t,u=s.length;f<u;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:r,init:n,push:l,unshift:c,finish:d,sort:h}}function Gx(){let s=new WeakMap;function t(i,r){let n=s.get(i),a;return n===void 0?(a=new cd,s.set(i,[a])):r>=n.length?(a=new cd,n.push(a)):a=n[r],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Wx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new te};break;case"SpotLight":e={position:new F,direction:new F,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function qx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var $x=0;function Xx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Yx(s){let t=new Wx,e=qx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new F,n=new Jt,a=new Jt;function o(c){let h=0,d=0,f=0,u=0,g=0,m=0,p=0,x=0,y=0,_=0,M=0,w=0,b=0,v=0,S=0,A=0;c.sort(Xx);for(let I=0,E=c.length;I<E;I++){let P=c[I],z=P.color,k=P.intensity,O=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ss?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*k,d+=z.g*k,f+=z.b*k;else if(P.isSunLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,K=e.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=H;let ot=$.getViewportCount();for(let dt=0;dt<ot;dt++)i.sunShadowMatrix[m+dt]=$.getMatrix(dt),i.sunShadowCascade[m+dt]=$._cascadeData[dt];m+=ot,g++}i.sun[u]=Y,u++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,K=e.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.directionalShadow[p]=K,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=Y,p++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(z).multiplyScalar(k),Y.distance=O,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[y]=Y;let $=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,$.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[y]=$.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.spotShadow[y]=K,i.spotShadowMap[y]=H,v++}y++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(z).multiplyScalar(k),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=Y,_++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let $=P.shadow,K=e.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,i.pointShadow[x]=K,i.pointShadowMap[x]=H,i.pointShadowMatrix[x]=P.shadow.matrix,b++}i.point[x]=Y,x++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(k),Y.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[M]=Y,M++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let T=i.hash;(T.sunLength!==u||T.directionalLength!==p||T.pointLength!==x||T.spotLength!==y||T.rectAreaLength!==_||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==v||T.numSpotMaps!==S)&&(i.sun.length=u,i.directional.length=p,i.spot.length=y,i.rectArea.length=_,i.point.length=x,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,T.sunLength=u,T.directionalLength=p,T.pointLength=x,T.spotLength=y,T.rectAreaLength=_,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=v,T.numSpotMaps=S,i.version=$x++)}function l(c,h){let d=0,f=0,u=0,g=0,m=0,p=0,x=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let M=c[y];if(M.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),d++}else if(M.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(x),f++}else if(M.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(x),g++}else if(M.isRectAreaLight){let w=i.rectArea[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),a.identity(),n.copy(M.matrixWorld),n.premultiply(x),a.extractRotation(n),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),u++}else if(M.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),p++}}}return{setup:o,setupView:l,state:i}}function hd(s){let t=new Yx(s),e=[],i=[],r=[];function n(d){h.camera=d,e.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jx(s){let t=new WeakMap;function e(r,n=0){let a=t.get(r),o;return a===void 0?(o=new hd(s),t.set(r,[o])):n>=a.length?(o=new hd(s),a.push(o)):o=a[n],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`,Jx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Qx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ud=new Jt,xa=new F,Dh=new F;function tv(s,t,e){let i=new xs,r=new kt,n=new kt,a=new pe,o=new _n,l=new Ao,c={},h=e.maxTextureSize,d={[Ms]:xi,[xi]:Ms,[Oe]:Oe},f=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Zx,fragmentShader:Kx}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ye(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let x=this.type;this.render=function(b,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===cf&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let A=s.getRenderTarget(),T=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),E=s.state;E.setBlending(Fs),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let P=x!==this.type;P&&v.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=b.length;z<k;z++){let O=b[z],H=O.shadow;if(H===void 0){jt("WebGLShadowMap:",O,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let Y=H.getFrameExtents();r.multiply(Y),n.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(n.x=Math.floor(h/Y.x),r.x=n.x*Y.x,H.mapSize.x=n.x),r.y>h&&(n.y=Math.floor(h/Y.y),r.y=n.y*Y.y,H.mapSize.y=n.y));let $=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=$,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===yr){if(O.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new qe(r.x,r.y,{format:Ss,type:fi,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),H.map.texture.name=O.name+".shadowMap",H.map.depthTexture=new Kn(r.x,r.y,yi),H.map.depthTexture.name=O.name+".shadowMapDepth",H.map.depthTexture.format=zn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ie,H.map.depthTexture.magFilter=Ie}else O.isPointLight?(H.map=new ya(r.x),H.map.depthTexture=new Qr(r.x,Mn)):(H.map=new qe(r.x,r.y),H.map.depthTexture=new Kn(r.x,r.y,Mn)),H.map.depthTexture.name=O.name+".shadowMap",H.map.depthTexture.format=zn,this.type===Us?(H.map.depthTexture.compareFunction=$?yh:vh,H.map.depthTexture.minFilter=Ue,H.map.depthTexture.magFilter=Ue):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ie,H.map.depthTexture.magFilter=Ie);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let K=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();O.isPointLight!==!0&&H.updateMatrices(O,S);let ot=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let dt=0;dt<K;dt++){let Ct=H.getCamera(dt);if(O.isPointLight){let Z=H.camera,pt=H.matrix,St=O.distance||Z.far;St!==Z.far&&(Z.far=St,Z.updateProjectionMatrix()),xa.setFromMatrixPosition(O.matrixWorld),Z.position.copy(xa),Dh.copy(Z.position),Dh.add(Jx[dt]),Z.up.copy(Qx[dt]),Z.lookAt(Dh),Z.updateMatrixWorld(),pt.makeTranslation(-xa.x,-xa.y,-xa.z),ud.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ud,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,dt),s.clear();else{dt===0&&(s.setRenderTarget(H.map),s.clear());let Z=H.getViewport(dt);a.set(n.x*Z.x,n.y*Z.y,n.x*Z.z,n.y*Z.w),E.viewport(a)}i=H.getFrustum(dt),M(v,S,Ct,O,ot,this.type)}H.isPointLightShadow!==!0&&this.type===yr&&y(H,S),H.needsUpdate=!1}x=this.type,p.needsUpdate=!1,s.setRenderTarget(A,T,I)};function y(b,v){let S=t.update(m);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new qe(r.x,r.y,{format:Ss,type:fi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(v,null,S,f,m,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(v,null,S,u,m,null)}function _(b,v,S,A){let T=null,I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)T=I;else if(T=S.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let E=T.uuid,P=v.uuid,z=c[E];z===void 0&&(z={},c[E]=z);let k=z[P];k===void 0&&(k=T.clone(),z[P]=k,v.addEventListener("dispose",w)),T=k}if(T.visible=v.visible,T.wireframe=v.wireframe,A===yr?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:d[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let E=s.properties.get(T);E.light=S}return T}function M(b,v,S,A,T,I){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===yr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let z=t.update(b),k=b.material;if(Array.isArray(k)){let O=z.groups;for(let H=0,Y=O.length;H<Y;H++){let $=O[H],K=k[$.materialIndex];if(K&&K.visible){let ot=_(b,K,A,I);b.onBeforeShadow(s,b,v,S,z,ot,$),s.renderBufferDirect(S,null,z,ot,b,$),b.onAfterShadow(s,b,v,S,z,ot,$)}}}else if(k.visible){let O=_(b,k,A,I);b.onBeforeShadow(s,b,v,S,z,O,null),s.renderBufferDirect(S,null,z,O,b,null),b.onAfterShadow(s,b,v,S,z,O,null)}}let P=b.children;for(let z=0,k=P.length;z<k;z++)M(P[z],v,S,A,T,I)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let A=c[S],T=b.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function ev(s,t){function e(){let D=!1,Q=new pe,st=null,ct=new pe(0,0,0,0);return{setMask:function(vt){st!==vt&&!D&&(s.colorMask(vt,vt,vt,vt),st=vt)},setLocked:function(vt){D=vt},setClear:function(vt,Mt,$t,rt,ne){ne===!0&&(vt*=rt,Mt*=rt,$t*=rt),Q.set(vt,Mt,$t,rt),ct.equals(Q)===!1&&(s.clearColor(vt,Mt,$t,rt),ct.copy(Q))},reset:function(){D=!1,st=null,ct.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,st=null,ct=null,vt=null;return{setReversed:function(Mt){if(Q!==Mt){let $t=t.get("EXT_clip_control");Mt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),Q=Mt;let rt=vt;vt=null,this.setClear(rt)}},getReversed:function(){return Q},setTest:function(Mt){Mt?xt(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(Mt){st!==Mt&&!D&&(s.depthMask(Mt),st=Mt)},setFunc:function(Mt){if(Q&&(Mt=Hf[Mt]),ct!==Mt){switch(Mt){case ho:s.depthFunc(s.NEVER);break;case uo:s.depthFunc(s.ALWAYS);break;case fo:s.depthFunc(s.LESS);break;case cr:s.depthFunc(s.LEQUAL);break;case po:s.depthFunc(s.EQUAL);break;case mo:s.depthFunc(s.GEQUAL);break;case go:s.depthFunc(s.GREATER);break;case xo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=Mt}},setLocked:function(Mt){D=Mt},setClear:function(Mt){vt!==Mt&&(vt=Mt,Q&&(Mt=1-Mt),s.clearDepth(Mt))},reset:function(){D=!1,st=null,ct=null,vt=null,Q=!1}}}function r(){let D=!1,Q=null,st=null,ct=null,vt=null,Mt=null,$t=null,rt=null,ne=null;return{setTest:function(Dt){D||(Dt?xt(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(Dt){Q!==Dt&&!D&&(s.stencilMask(Dt),Q=Dt)},setFunc:function(Dt,bt,se){(st!==Dt||ct!==bt||vt!==se)&&(s.stencilFunc(Dt,bt,se),st=Dt,ct=bt,vt=se)},setOp:function(Dt,bt,se){(Mt!==Dt||$t!==bt||rt!==se)&&(s.stencilOp(Dt,bt,se),Mt=Dt,$t=bt,rt=se)},setLocked:function(Dt){D=Dt},setClear:function(Dt){ne!==Dt&&(s.clearStencil(Dt),ne=Dt)},reset:function(){D=!1,Q=null,st=null,ct=null,vt=null,Mt=null,$t=null,rt=null,ne=null}}}let n=new e,a=new i,o=new r,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],m=null,p=!1,x=null,y=null,_=null,M=null,w=null,b=null,v=null,S=new te(0,0,0),A=0,T=!1,I=null,E=null,P=null,z=null,k=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Y=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec($)[1]),H=Y>=1):$.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=Y>=2);let K=null,ot={},dt=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),Z=new pe().fromArray(dt),pt=new pe().fromArray(Ct);function St(D,Q,st,ct){let vt=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(D,Mt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<st;$t++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(Q+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return Mt}let Lt={};Lt[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),Lt[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Lt[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),n.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(cr),Ce(!1),Ni(Kc),xt(s.CULL_FACE),ze(Fs);function xt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ot(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ve(D,Q){return D===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===Q&&f[s.READ_FRAMEBUFFER]===Q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Q),f[s.DRAW_FRAMEBUFFER]=Q,f[s.READ_FRAMEBUFFER]=Q,!0):f[D]===Q?!1:(s.bindFramebuffer(D,Q),f[D]=Q,!0)}function Vt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),f[D]||null}function xe(D,Q){let st=g,ct=!1;if(D){st=u.get(Q),st===void 0&&(st=[],u.set(Q,st));let vt=D.textures;if(st.length!==vt.length||st[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,$t=vt.length;Mt<$t;Mt++)st[Mt]=s.COLOR_ATTACHMENT0+Mt;st.length=vt.length,ct=!0}}else st[0]!==s.BACK&&(st[0]=s.BACK,ct=!0);ct&&s.drawBuffers(st)}function Re(D){return m!==D?(s.useProgram(D),m=D,!0):!1}let ae={[Bs]:s.FUNC_ADD,[hf]:s.FUNC_SUBTRACT,[uf]:s.FUNC_REVERSE_SUBTRACT};ae[ff]=s.MIN,ae[df]=s.MAX;let je={[pf]:s.ZERO,[Vi]:s.ONE,[mf]:s.SRC_COLOR,[th]:s.SRC_ALPHA,[Mf]:s.SRC_ALPHA_SATURATE,[yf]:s.DST_COLOR,[xf]:s.DST_ALPHA,[gf]:s.ONE_MINUS_SRC_COLOR,[eh]:s.ONE_MINUS_SRC_ALPHA,[_f]:s.ONE_MINUS_DST_COLOR,[vf]:s.ONE_MINUS_DST_ALPHA,[bf]:s.CONSTANT_COLOR,[Sf]:s.ONE_MINUS_CONSTANT_COLOR,[wf]:s.CONSTANT_ALPHA,[Tf]:s.ONE_MINUS_CONSTANT_ALPHA};function ze(D,Q,st,ct,vt,Mt,$t,rt,ne,Dt){if(D===Fs){p===!0&&(Ot(s.BLEND),p=!1);return}if(p===!1&&(xt(s.BLEND),p=!0),D!==Os){if(D!==x||Dt!==T){if((y!==Bs||w!==Bs)&&(s.blendEquation(s.FUNC_ADD),y=Bs,w=Bs),Dt)switch(D){case _r:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case la:s.blendFunc(s.ONE,s.ONE);break;case Jc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xt("WebGLState: Invalid blending: ",D);break}else switch(D){case _r:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case la:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Jc:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",D);break}_=null,M=null,b=null,v=null,S.set(0,0,0),A=0,x=D,T=Dt}return}vt=vt||Q,Mt=Mt||st,$t=$t||ct,(Q!==y||vt!==w)&&(s.blendEquationSeparate(ae[Q],ae[vt]),y=Q,w=vt),(st!==_||ct!==M||Mt!==b||$t!==v)&&(s.blendFuncSeparate(je[st],je[ct],je[Mt],je[$t]),_=st,M=ct,b=Mt,v=$t),(rt.equals(S)===!1||ne!==A)&&(s.blendColor(rt.r,rt.g,rt.b,ne),S.copy(rt),A=ne),x=D,T=!1}function Di(D,Q){D.side===Oe?Ot(s.CULL_FACE):xt(s.CULL_FACE);let st=D.side===xi;Q&&(st=!st),Ce(st),D.blending===_r&&D.transparent===!1?ze(Fs):ze(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),n.setMask(D.colorWrite);let ct=D.stencilWrite;o.setTest(ct),ct&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),qt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(D){I!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),I=D)}function Ni(D){D!==of?(xt(s.CULL_FACE),D!==E&&(D===Kc?s.cullFace(s.BACK):D===lf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),E=D}function Ze(D){D!==P&&(H&&s.lineWidth(D),P=D)}function qt(D,Q,st){D?(xt(s.POLYGON_OFFSET_FILL),(z!==Q||k!==st)&&(z=Q,k=st,a.getReversed()&&(Q=-Q,st=-st),s.polygonOffset(Q,st))):Ot(s.POLYGON_OFFSET_FILL)}function ie(D){D?xt(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function Tt(D){D===void 0&&(D=s.TEXTURE0+O-1),K!==D&&(s.activeTexture(D),K=D)}function N(D,Q,st){st===void 0&&(K===null?st=s.TEXTURE0+O-1:st=K);let ct=ot[st];ct===void 0&&(ct={type:void 0,texture:void 0},ot[st]=ct),(ct.type!==D||ct.texture!==Q)&&(K!==st&&(s.activeTexture(st),K=st),s.bindTexture(D,Q||Lt[D]),ct.type=D,ct.texture=Q)}function Me(){let D=ot[K];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Kt(){try{s.compressedTexImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function oe(){try{s.compressedTexImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function lt(){try{s.texSubImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Ae(){try{s.texSubImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Pt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Ut(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function L(){try{s.texStorage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function R(){try{s.texStorage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function W(){try{s.texImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function nt(){try{s.texImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function it(D){return d[D]!==void 0?d[D]:s.getParameter(D)}function ht(D,Q){d[D]!==Q&&(s.pixelStorei(D,Q),d[D]=Q)}function ft(D){Z.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function tt(D){pt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),pt.copy(D))}function et(D,Q){let st=c.get(Q);st===void 0&&(st=new WeakMap,c.set(Q,st));let ct=st.get(D);ct===void 0&&(ct=s.getUniformBlockIndex(Q,D.name),s.uniformBlockBinding(Q,ct,ct),st.set(D,ct))}function ut(D,Q,st){let vt=c.get(Q).get(D);l[vt]!==st&&(s.bindBufferBase(s.UNIFORM_BUFFER,vt,st),l[vt]=st)}function Et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,ot={},f={},l={},u=new WeakMap,g=[],m=null,p=!1,x=null,y=null,_=null,M=null,w=null,b=null,v=null,S=new te(0,0,0),A=0,T=!1,I=null,E=null,P=null,z=null,k=null,Z.set(0,0,s.canvas.width,s.canvas.height),pt.set(0,0,s.canvas.width,s.canvas.height),n.reset(),a.reset(),o.reset()}return{buffers:{color:n,depth:a,stencil:o},enable:xt,disable:Ot,bindFramebuffer:Ve,getBoundFramebuffer:Vt,drawBuffers:xe,useProgram:Re,setBlending:ze,setMaterial:Di,setFlipSided:Ce,setCullFace:Ni,setLineWidth:Ze,setPolygonOffset:qt,setScissorTest:ie,activeTexture:Tt,bindTexture:N,unbindTexture:Me,compressedTexImage2D:Kt,compressedTexImage3D:oe,texImage2D:W,texImage3D:nt,pixelStorei:ht,getParameter:it,updateUBOMapping:et,uniformBlockBinding:ut,texStorage2D:L,texStorage3D:R,texSubImage2D:lt,texSubImage3D:Ae,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ut,scissor:ft,viewport:tt,reset:Et}}function iv(s,t,e,i,r,n,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,m=new FinalizationRegistry(L=>g.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,R){return p?new OffscreenCanvas(L,R):ur("canvas")}function y(L,R,W){let nt=1,it=Ut(L);if((it.width>W||it.height>W)&&(nt=W/Math.max(it.width,it.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ht=Math.floor(nt*it.width),ft=Math.floor(nt*it.height);f===void 0&&(f=x(ht,ft));let tt=R?x(ht,ft):f;return tt.width=ht,tt.height=ft,tt.getContext("2d").drawImage(L,0,0,ht,ft),jt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ht+"x"+ft+")."),tt}else return"data"in L&&jt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function _(L){return L.type===yi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){s.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(L,R,W,nt,it,ht=!1){if(L!==null){if(s[L]!==void 0)return s[L];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=R;if(R===s.RED&&(W===s.FLOAT&&(tt=s.R32F),W===s.HALF_FLOAT&&(tt=s.R16F),W===s.UNSIGNED_BYTE&&(tt=s.R8),W===s.UNSIGNED_SHORT&&ft&&(tt=ft.R16_EXT),W===s.SHORT&&ft&&(tt=ft.R16_SNORM_EXT)),R===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.R8UI),W===s.UNSIGNED_SHORT&&(tt=s.R16UI),W===s.UNSIGNED_INT&&(tt=s.R32UI),W===s.BYTE&&(tt=s.R8I),W===s.SHORT&&(tt=s.R16I),W===s.INT&&(tt=s.R32I)),R===s.RG&&(W===s.FLOAT&&(tt=s.RG32F),W===s.HALF_FLOAT&&(tt=s.RG16F),W===s.UNSIGNED_BYTE&&(tt=s.RG8),W===s.UNSIGNED_SHORT&&ft&&(tt=ft.RG16_EXT),W===s.SHORT&&ft&&(tt=ft.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RG8UI),W===s.UNSIGNED_SHORT&&(tt=s.RG16UI),W===s.UNSIGNED_INT&&(tt=s.RG32UI),W===s.BYTE&&(tt=s.RG8I),W===s.SHORT&&(tt=s.RG16I),W===s.INT&&(tt=s.RG32I)),R===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),W===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),W===s.UNSIGNED_INT&&(tt=s.RGB32UI),W===s.BYTE&&(tt=s.RGB8I),W===s.SHORT&&(tt=s.RGB16I),W===s.INT&&(tt=s.RGB32I)),R===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),W===s.UNSIGNED_INT&&(tt=s.RGBA32UI),W===s.BYTE&&(tt=s.RGBA8I),W===s.SHORT&&(tt=s.RGBA16I),W===s.INT&&(tt=s.RGBA32I)),R===s.RGB&&(W===s.UNSIGNED_SHORT&&ft&&(tt=ft.RGB16_EXT),W===s.SHORT&&ft&&(tt=ft.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(tt=s.R11F_G11F_B10F)),R===s.RGBA){let et=ht?$r:fe.getTransfer(it);W===s.FLOAT&&(tt=s.RGBA32F),W===s.HALF_FLOAT&&(tt=s.RGBA16F),W===s.UNSIGNED_BYTE&&(tt=et===be?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&ft&&(tt=ft.RGBA16_EXT),W===s.SHORT&&ft&&(tt=ft.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(L,R){let W;return L?R===null||R===Mn||R===Vs?W=s.DEPTH24_STENCIL8:R===yi?W=s.DEPTH32F_STENCIL8:R===Mr&&(W=s.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Mn||R===Vs?W=s.DEPTH_COMPONENT24:R===yi?W=s.DEPTH_COMPONENT32F:R===Mr&&(W=s.DEPTH_COMPONENT16),W}function S(L,R){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ie&&L.minFilter!==Ue?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function A(L){let R=new WeakRef(L);i.get(L).__ref=R,g.add(R),m.register(L,R,R)}function T(L){let R=i.get(L).__ref;R!==void 0&&(g.delete(R),m.unregister(R))}function I(L){P(L.target)}function E(L){z(L.target)}function P(L){L.removeEventListener("dispose",I),T(L),O(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function z(L){L.removeEventListener("dispose",E),T(L),Y(L)}function k(){for(let L of g){let R=L.deref();R!==void 0&&(R.isRenderTarget===!0?z(R):P(R))}g.clear(),d.clear()}function O(L){let R=i.get(L);if(R.__webglInit===void 0)return;let W=L.source,nt=u.get(W);if(nt){let it=nt[R.__cacheKey];it.usedTimes--,it.usedTimes===0&&H(L),Object.keys(nt).length===0&&u.delete(W)}i.remove(L)}function H(L){let R=i.get(L);s.deleteTexture(R.__webglTexture);let W=L.source,nt=u.get(W);delete nt[R.__cacheKey],a.memory.textures--}function Y(L){let R=i.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&P(W),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(R.__webglFramebuffer[it]))for(let ht=0;ht<R.__webglFramebuffer[it].length;ht++)s.deleteFramebuffer(R.__webglFramebuffer[it][ht]);else s.deleteFramebuffer(R.__webglFramebuffer[it]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[it])}else{if(Array.isArray(R.__webglFramebuffer))for(let it=0;it<R.__webglFramebuffer.length;it++)s.deleteFramebuffer(R.__webglFramebuffer[it]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let it=0;it<R.__webglColorRenderbuffer.length;it++)R.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[it]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let nt=L.textures;for(let it=0,ht=nt.length;it<ht;it++){let ft=i.get(nt[it]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(nt[it])}i.remove(L)}let $=0;function K(){$=0}function ot(){return $}function dt(L){$=L}function Ct(){let L=$;return L>=r.maxTextures&&jt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,L}function Z(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function pt(L,R){let W=i.get(L);if(L.isVideoTexture&&Ae(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let nt=L.image;if(nt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(W,L,R);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+R)}function St(L,R){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){ze(W,L,R);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+R)}function Lt(L,R){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){ze(W,L,R);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+R)}function xt(L,R){let W=i.get(L);if(L.version>0&&W.__version!==L.version){Di(W,L,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+R)}let Ot={[rn]:s.REPEAT,[In]:s.CLAMP_TO_EDGE,[vo]:s.MIRRORED_REPEAT},Ve={[Ie]:s.NEAREST,[Ho]:s.NEAREST_MIPMAP_NEAREST,[uh]:s.NEAREST_MIPMAP_LINEAR,[Ue]:s.LINEAR,[Rf]:s.LINEAR_MIPMAP_NEAREST,[vi]:s.LINEAR_MIPMAP_LINEAR},Vt={[Lf]:s.NEVER,[_h]:s.ALWAYS,[zf]:s.LESS,[vh]:s.LEQUAL,[Df]:s.EQUAL,[yh]:s.GEQUAL,[Nf]:s.GREATER,[kf]:s.NOTEQUAL};function xe(L,R){let W=R.magFilter,nt=R.minFilter;if(R.type===yi&&R.format!==zn&&R.format!==Un&&t.has("OES_texture_float_linear")===!1&&((W!==Ie||nt!==Ie&&nt!==Ho)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ie,nt=nt!==Ie&&nt!==Ue&&R.mipmaps.length>0?Ho:Ie),s.texParameteri(L,s.TEXTURE_WRAP_S,Ot[R.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Ot[R.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Ot[R.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Ve[W]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Ve[nt]),R.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Vt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ie||R.minFilter!==uh&&R.minFilter!==vi||R.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Re(L,R){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",I),A(R));let nt=R.source,it=u.get(nt);it===void 0&&(it={},u.set(nt,it));let ht=Z(R);if(ht!==L.__cacheKey){it[ht]===void 0&&(it[ht]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[ht].usedTimes++;let ft=it[L.__cacheKey];ft!==void 0&&(it[L.__cacheKey].usedTimes--,ft.usedTimes===0&&H(R)),L.__cacheKey=ht,L.__webglTexture=it[ht].texture}return W}function ae(L,R,W){return Math.floor(Math.floor(L/W)/R)}function je(L,R,W,nt){let ht=L.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,W,nt,R.data);else{ht.sort((Et,D)=>Et.start-D.start);let ft=0;for(let Et=1;Et<ht.length;Et++){let D=ht[ft],Q=ht[Et],st=D.start+D.count,ct=ae(Q.start,R.width,4),vt=ae(D.start,R.width,4);Q.start<=st+1&&ct===vt&&ae(Q.start+Q.count-1,R.width,4)===ct?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++ft,ht[ft]=Q)}ht.length=ft+1;let tt=e.getParameter(s.UNPACK_ROW_LENGTH),et=e.getParameter(s.UNPACK_SKIP_PIXELS),ut=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let Et=0,D=ht.length;Et<D;Et++){let Q=ht[Et],st=Math.floor(Q.start/4),ct=Math.ceil(Q.count/4),vt=st%R.width,Mt=Math.floor(st/R.width),$t=ct,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(s.TEXTURE_2D,0,vt,Mt,$t,rt,W,nt,R.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,tt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,et),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut)}}function ze(L,R,W){let nt=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(nt=s.TEXTURE_3D);let it=Re(L,R),ht=R.source;e.bindTexture(nt,L.__webglTexture,s.TEXTURE0+W);let ft=i.get(ht);if(ht.version!==ft.__version||it===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let rt=fe.getPrimaries(fe.workingColorSpace),ne=R.colorSpace===ts?null:fe.getPrimaries(R.colorSpace),Dt=R.colorSpace===ts||rt===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let et=y(R.image,!1,r.maxTextureSize);et=Pt(R,et);let ut=n.convert(R.format,R.colorSpace),Et=n.convert(R.type),D=b(R.internalFormat,ut,Et,R.normalized,R.colorSpace,R.isVideoTexture);xe(nt,R);let Q,st=R.mipmaps,ct=R.isVideoTexture!==!0,vt=ft.__version===void 0||it===!0,Mt=ht.dataReady,$t=S(R,et);if(R.isDepthTexture)D=v(R.format===Un,R.type),vt&&(ct?e.texStorage2D(s.TEXTURE_2D,1,D,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,D,et.width,et.height,0,ut,Et,null));else if(R.isDataTexture)if(st.length>0){ct&&vt&&e.texStorage2D(s.TEXTURE_2D,$t,D,st[0].width,st[0].height);for(let rt=0,ne=st.length;rt<ne;rt++)Q=st[rt],ct?Mt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Q.width,Q.height,ut,Et,Q.data):e.texImage2D(s.TEXTURE_2D,rt,D,Q.width,Q.height,0,ut,Et,Q.data);R.generateMipmaps=!1}else ct?(vt&&e.texStorage2D(s.TEXTURE_2D,$t,D,et.width,et.height),Mt&&je(R,et,ut,Et)):e.texImage2D(s.TEXTURE_2D,0,D,et.width,et.height,0,ut,Et,et.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ct&&vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,D,st[0].width,st[0].height,et.depth);for(let rt=0,ne=st.length;rt<ne;rt++)if(Q=st[rt],R.format!==_i)if(ut!==null)if(ct){if(Mt)if(R.layerUpdates.size>0){let Dt=Ah(Q.width,Q.height,R.format,R.type);for(let bt of R.layerUpdates){let se=Q.data.subarray(bt*Dt/Q.data.BYTES_PER_ELEMENT,(bt+1)*Dt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,bt,Q.width,Q.height,1,ut,se)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Q.width,Q.height,et.depth,ut,Q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,D,Q.width,Q.height,et.depth,0,Q.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Q.width,Q.height,et.depth,ut,Et,Q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,D,Q.width,Q.height,et.depth,0,ut,Et,Q.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{ct&&vt&&e.texStorage2D(s.TEXTURE_2D,$t,D,st[0].width,st[0].height);for(let rt=0,ne=st.length;rt<ne;rt++)Q=st[rt],R.format!==_i?ut!==null?ct?Mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,Q.width,Q.height,ut,Q.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,D,Q.width,Q.height,0,Q.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Mt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Q.width,Q.height,ut,Et,Q.data):e.texImage2D(s.TEXTURE_2D,rt,D,Q.width,Q.height,0,ut,Et,Q.data)}else if(R.isDataArrayTexture)if(ct){if(vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,D,et.width,et.height,et.depth),Mt)if(R.layerUpdates.size>0){let rt=Ah(et.width,et.height,R.format,R.type);for(let ne of R.layerUpdates){let Dt=et.data.subarray(ne*rt/et.data.BYTES_PER_ELEMENT,(ne+1)*rt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,et.width,et.height,1,ut,Et,Dt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ut,Et,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,et.width,et.height,et.depth,0,ut,Et,et.data);else if(R.isData3DTexture)ct?(vt&&e.texStorage3D(s.TEXTURE_3D,$t,D,et.width,et.height,et.depth),Mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ut,Et,et.data)):e.texImage3D(s.TEXTURE_3D,0,D,et.width,et.height,et.depth,0,ut,Et,et.data);else if(R.isFramebufferTexture){if(vt)if(ct)e.texStorage2D(s.TEXTURE_2D,$t,D,et.width,et.height);else{let rt=et.width,ne=et.height;for(let Dt=0;Dt<$t;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,D,rt,ne,0,ut,Et,null),rt>>=1,ne>>=1}}else if(R.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let rt=s.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==rt){rt.appendChild(et),d.add(R),rt.onpaint=se=>{let Ke=se.changedElements;for(let fn of d)Ke.includes(fn.image)&&(fn.needsUpdate=!0)},rt.requestPaint();return}let ne;try{ne=rt.getElementImageDefaultSize(et)}catch(se){if(se.name!=="InvalidStateError")throw se;rt.requestPaint();return}let Dt=Math.ceil(ne.width),bt=Math.ceil(ne.height);if(Dt===0||bt===0)return;(vt||L.__width!==Dt||L.__height!==bt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Dt,bt,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=Dt,L.__height=bt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,et,{width:Dt,height:bt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(st.length>0){if(ct&&vt){let rt=Ut(st[0]);e.texStorage2D(s.TEXTURE_2D,$t,D,rt.width,rt.height)}for(let rt=0,ne=st.length;rt<ne;rt++)Q=st[rt],ct?Mt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,ut,Et,Q):e.texImage2D(s.TEXTURE_2D,rt,D,ut,Et,Q);R.generateMipmaps=!1}else if(ct){if(vt){let rt=Ut(et);e.texStorage2D(s.TEXTURE_2D,$t,D,rt.width,rt.height)}Mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,Et,et)}else e.texImage2D(s.TEXTURE_2D,0,D,ut,Et,et);_(R)&&R.mipmapsAutoUpdate===!0&&M(nt),ft.__version=ht.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Di(L,R,W){if(R.image.length!==6)return;let nt=Re(L,R),it=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+W);let ht=i.get(it);if(it.version!==ht.__version||nt===!0){e.activeTexture(s.TEXTURE0+W);let ft=fe.getPrimaries(fe.workingColorSpace),tt=R.colorSpace===ts?null:fe.getPrimaries(R.colorSpace),et=R.colorSpace===ts||ft===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ut=R.isCompressedTexture||R.image[0].isCompressedTexture,Et=R.image[0]&&R.image[0].isDataTexture,D=[];for(let bt=0;bt<6;bt++)!ut&&!Et?D[bt]=y(R.image[bt],!0,r.maxCubemapSize):D[bt]=Et?R.image[bt].image:R.image[bt],D[bt]=Pt(R,D[bt]);let Q=D[0],st=n.convert(R.format,R.colorSpace),ct=n.convert(R.type),vt=b(R.internalFormat,st,ct,R.normalized,R.colorSpace),Mt=R.isVideoTexture!==!0,$t=ht.__version===void 0||nt===!0,rt=it.dataReady,ne=S(R,Q);xe(s.TEXTURE_CUBE_MAP,R);let Dt;if(R.isDepthTexture){if(vt=v(R.format===Un,R.type),$t)if(Mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,vt,Q.width,Q.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,Q.width,Q.height,0,st,ct,null)}else if(ut){Mt&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ne,vt,Q.width,Q.height);for(let bt=0;bt<6;bt++){Dt=D[bt].mipmaps;for(let se=0;se<Dt.length;se++){let Ke=Dt[se];R.format!==_i?st!==null?Mt?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se,0,0,Ke.width,Ke.height,st,Ke.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se,vt,Ke.width,Ke.height,0,Ke.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se,0,0,Ke.width,Ke.height,st,ct,Ke.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se,vt,Ke.width,Ke.height,0,st,ct,Ke.data)}}}else{if(Dt=R.mipmaps,Mt&&$t){Dt.length>0&&ne++;let bt=Ut(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ne,vt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Et){Mt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,D[bt].width,D[bt].height,st,ct,D[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,D[bt].width,D[bt].height,0,st,ct,D[bt].data);for(let se=0;se<Dt.length;se++){let fn=Dt[se].image[bt].image;Mt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se+1,0,0,fn.width,fn.height,st,ct,fn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se+1,vt,fn.width,fn.height,0,st,ct,fn.data)}}else{Mt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,st,ct,D[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,st,ct,D[bt]);for(let se=0;se<Dt.length;se++){let Ke=Dt[se];Mt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se+1,0,0,st,ct,Ke.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se+1,vt,st,ct,Ke.image[bt])}}}_(R)&&R.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ht.__version=it.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Ce(L,R,W,nt,it,ht){let ft=n.convert(W.format,W.colorSpace),tt=n.convert(W.type),et=b(W.internalFormat,ft,tt,W.normalized,W.colorSpace),ut=i.get(R),Et=i.get(W);if(Et.__renderTarget=R,!ut.__hasExternalTextures){let D=Math.max(1,R.width>>ht),Q=Math.max(1,R.height>>ht);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,ht,et,D,Q,R.depth,0,ft,tt,null):e.texImage2D(it,ht,et,D,Q,0,ft,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),lt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,it,Et.__webglTexture,0,oe(R)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,it,Et.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ni(L,R,W){if(s.bindRenderbuffer(s.RENDERBUFFER,L),R.depthBuffer){let nt=R.depthTexture,it=nt&&nt.isDepthTexture?nt.type:null,ht=v(R.stencilBuffer,it),ft=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;lt(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe(R),ht,R.width,R.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe(R),ht,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ht,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,L)}else{let nt=R.textures;for(let it=0;it<nt.length;it++){let ht=nt[it],ft=n.convert(ht.format,ht.colorSpace),tt=n.convert(ht.type),et=b(ht.internalFormat,ft,tt,ht.normalized,ht.colorSpace);lt(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe(R),et,R.width,R.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe(R),et,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,et,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ze(L,R,W){let nt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(R.depthTexture);it.__renderTarget=R;let ht=nt?R.depthTexture.image[0]:R.depthTexture.image;(!it.__webglTexture||ht.width!==R.width||ht.height!==R.height)&&(ht.width=R.width,ht.height=R.height,R.depthTexture.needsUpdate=!0),nt?xt(R.depthTexture,0):pt(R.depthTexture,0);let ft=it.__webglTexture,tt=oe(R),et=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,ut=R.depthTexture.format===Un?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===zn)lt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,et,ft,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,ut,et,ft,0);else if(R.depthTexture.format===Un)lt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,et,ft,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,ut,et,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(L){let R=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let nt=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),nt){let it=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,nt.removeEventListener("dispose",it)};nt.addEventListener("dispose",it),R.__depthDisposeCallback=it}R.__boundDepthTexture=nt}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(W)for(let nt=0;nt<6;nt++)Ze(R.__webglFramebuffer[nt],L,nt);else L.texture.mipmaps.length>0?Ze(R.__webglFramebuffer[0],L,0):Ze(R.__webglFramebuffer,L,0);else if(W){R.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[nt]),R.__webglDepthbuffer[nt]===void 0)R.__webglDepthbuffer[nt]=s.createRenderbuffer(),Ni(R.__webglDepthbuffer[nt],L,!1);else{let it=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=R.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ht)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),Ni(R.__webglDepthbuffer,L,!1);else{let it=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(L,R,W){let nt=i.get(L);R!==void 0&&Ce(nt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&qt(L)}function Tt(L){let R=L.texture,W=i.get(L),nt=i.get(R);L.addEventListener("dispose",E),A(L);let it=L.textures,ht=L.isWebGLCubeRenderTarget===!0,ft=it.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=R.version,a.memory.textures++),ht){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(R.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let et=0;et<R.mipmaps.length;et++)W.__webglFramebuffer[tt][et]=s.createFramebuffer()}else W.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(R.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<R.mipmaps.length;tt++)W.__webglFramebuffer[tt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(ft)for(let tt=0,et=it.length;tt<et;tt++){let ut=i.get(it[tt]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&lt(L)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let et=it[tt];W.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);let ut=n.convert(et.format,et.colorSpace),Et=n.convert(et.type),D=b(et.internalFormat,ut,Et,et.normalized,et.colorSpace,L.isXRRenderTarget===!0),Q=oe(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,D,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ni(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),xe(s.TEXTURE_CUBE_MAP,R);for(let tt=0;tt<6;tt++)if(R.mipmaps.length>0)for(let et=0;et<R.mipmaps.length;et++)Ce(W.__webglFramebuffer[tt][et],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else Ce(W.__webglFramebuffer[tt],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);_(R)?M(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let tt=0,et=it.length;tt<et;tt++){let ut=it[tt],Et=i.get(ut),D=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(D=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,Et.__webglTexture),xe(D,ut),Ce(W.__webglFramebuffer,L,ut,s.COLOR_ATTACHMENT0+tt,D,0),_(ut)&&M(D)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(tt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,nt.__webglTexture),xe(tt,R),R.mipmaps.length>0)for(let et=0;et<R.mipmaps.length;et++)Ce(W.__webglFramebuffer[et],L,R,s.COLOR_ATTACHMENT0,tt,et);else Ce(W.__webglFramebuffer,L,R,s.COLOR_ATTACHMENT0,tt,0);_(R)?M(tt):R.mipmaps.length>0&&s.texParameteri(tt,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&qt(L)}function N(L){let R=L.textures;for(let W=0,nt=R.length;W<nt;W++){let it=R[W];if(_(it)&&it.mipmapsAutoUpdate===!0){let ht=w(L),ft=i.get(it).__webglTexture;e.bindTexture(ht,ft),M(ht),e.unbindTexture()}}}let Me=[];function Kt(L){if(L.samples>0){if(lt(L)===!1){let R=L.textures,W=L.width,nt=L.height,it=s.COLOR_BUFFER_BIT,ht=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=i.get(L),tt=R.length>1;if(tt)for(let ut=0;ut<R.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ut=0;ut<R.length;ut++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let Et=i.get(R[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Et,0)}s.blitFramebuffer(0,0,W,nt,0,0,W,nt,it,s.NEAREST),l===!0&&(Me.length=0,Me.push(s.COLOR_ATTACHMENT0+ut),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Me.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let ut=0;ut<R.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let Et=i.get(R[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,Et,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let R=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function oe(L){return Math.min(r.maxSamples,L.samples)}function lt(L){let R=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ae(L){let R=a.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function Pt(L,R){let W=L.colorSpace,nt=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Dn&&W!==ts&&(fe.getTransfer(W)===be?(nt!==_i||it!==Gi)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",W)),R}function Ut(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=K,this.getTextureUnits=ot,this.setTextureUnits=dt,this.setTexture2D=pt,this.setTexture2DArray=St,this.setTexture3D=Lt,this.setTextureCube=xt,this.rebindTextures=ie,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=lt,this.dispose=k}function nv(s,t){function e(i,r=ts){let n,a=fe.getTransfer(r);if(i===Gi)return s.UNSIGNED_BYTE;if(i===Go)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Wo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ph)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===mh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===fh)return s.BYTE;if(i===dh)return s.SHORT;if(i===Mr)return s.UNSIGNED_SHORT;if(i===Vo)return s.INT;if(i===Mn)return s.UNSIGNED_INT;if(i===yi)return s.FLOAT;if(i===fi)return s.HALF_FLOAT;if(i===gh)return s.ALPHA;if(i===xh)return s.RGB;if(i===_i)return s.RGBA;if(i===zn)return s.DEPTH_COMPONENT;if(i===Un)return s.DEPTH_STENCIL;if(i===qo)return s.RED;if(i===$o)return s.RED_INTEGER;if(i===Ss)return s.RG;if(i===Xo)return s.RG_INTEGER;if(i===Yo)return s.RGBA_INTEGER;if(i===ha||i===ua||i===fa||i===da)if(a===be)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===ha)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===ha)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jo||i===Zo||i===Ko||i===Jo)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===jo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ko)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qo||i===tl||i===el||i===il||i===nl||i===pa||i===sl)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(i===Qo||i===tl)return a===be?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===el)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===il)return n.COMPRESSED_R11_EAC;if(i===nl)return n.COMPRESSED_SIGNED_R11_EAC;if(i===pa)return n.COMPRESSED_RG11_EAC;if(i===sl)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===vl)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(i===rl)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===al)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ol)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ll)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cl)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hl)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ul)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fl)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dl)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pl)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ml)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gl)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xl)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vl)return a===be?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yl||i===_l||i===Ml)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(i===yl)return a===be?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_l)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bl||i===Sl||i===ma||i===wl)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(i===bl)return n.COMPRESSED_RED_RGTC1_EXT;if(i===Sl)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ma)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Se({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends Nn{constructor(t,e){super();let i=this,r=null,n=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,m=typeof XRWebGLBinding<"u",p=new Vh,x={},y=e.getContextAttributes(),_=null,M=null,w=[],b=[],v=new kt,S=null,A=null,T=new Ai;T.viewport=new pe;let I=new Ai;I.viewport=new pe;let E=[T,I],P=new Oo,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pt=w[Z];return pt===void 0&&(pt=new pr,w[Z]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Z){let pt=w[Z];return pt===void 0&&(pt=new pr,w[Z]=pt),pt.getGripSpace()},this.getHand=function(Z){let pt=w[Z];return pt===void 0&&(pt=new pr,w[Z]=pt),pt.getHandSpace()};function O(Z){let pt=b.indexOf(Z.inputSource);if(pt===-1)return;let St=w[pt];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||a),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<w.length;Z++){let pt=b[Z];pt!==null&&(b[Z]=null,w[Z].disconnect(pt))}z=null,k=null,p.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(_),u=null,f=null,d=null,r=null,M=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),A!==null){let Z=A.camera;Z.fov=A.fov,Z.zoom=A.zoom,Z.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){n=Z,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&m&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(_=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",H),r.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Lt=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?Un:zn,Lt=y.stencil?Vs:Mn);let Ot={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:n};d=this.getBinding(),f=d.createProjectionLayer(Ot),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new qe(f.textureWidth,f.textureHeight,{format:_i,type:Gi,depthTexture:new Kn(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:n};u=new XRWebGLLayer(r,e,St),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new qe(u.framebufferWidth,u.framebufferHeight,{format:_i,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ct.setContext(r),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(Z){for(let pt=0;pt<Z.removed.length;pt++){let St=Z.removed[pt],Lt=b.indexOf(St);Lt>=0&&(b[Lt]=null,w[Lt].disconnect(St))}for(let pt=0;pt<Z.added.length;pt++){let St=Z.added[pt],Lt=b.indexOf(St);if(Lt===-1){for(let Ot=0;Ot<w.length;Ot++)if(Ot>=b.length){b.push(St),Lt=Ot;break}else if(b[Ot]===null){b[Ot]=St,Lt=Ot;break}if(Lt===-1)break}let xt=w[Lt];xt&&xt.connect(St)}}function $(Z,pt){pt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let pt=Z.near,St=Z.far;p.texture!==null&&(p.depthNear>0&&(pt=p.depthNear),p.depthFar>0&&(St=p.depthFar)),P.near=I.near=T.near=pt,P.far=I.far=T.far=St,(z!==P.near||k!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,k=P.far),P.layers.mask=Z.layers.mask|6,T.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Lt=Z.parent,xt=P.cameras;$(P,Lt);for(let Ot=0;Ot<xt.length;Ot++)$(xt[Ot],Lt);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&Z.isPerspectiveCamera&&(A={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,P,Lt)};function K(Z,pt,St){St===null?Z.matrix.copy(pt.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pt.projectionMatrix),Z.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=_o*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(Z){return x[Z]};let ot=null;function dt(Z,pt){if(h=pt.getViewerPose(c||a),g=pt,h!==null){let St=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Lt=!1;St.length!==P.cameras.length&&(P.cameras.length=0,Lt=!0);for(let Vt=0;Vt<St.length;Vt++){let xe=St[Vt],Re=null;if(u!==null)Re=u.getViewport(xe);else{let je=d.getViewSubImage(f,xe);Re=je.viewport,Vt===0&&(t.setRenderTargetTextures(M,je.colorTexture,je.depthStencilTexture),t.setRenderTarget(M))}let ae=E[Vt];ae===void 0&&(ae=new Ai,ae.layers.enable(Vt),ae.viewport=new pe,E[Vt]=ae),ae.matrix.fromArray(xe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(xe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Re.x,Re.y,Re.width,Re.height),Vt===0&&(P.matrix.copy(ae.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Lt===!0&&P.cameras.push(ae)}let xt=r.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){d=i.getBinding();let Vt=d.getDepthInformation(St[0]);Vt&&Vt.isValid&&Vt.texture&&p.init(Vt,r.renderState)}if(xt&&xt.includes("camera-access")&&m){t.state.unbindTexture(),d=i.getBinding();for(let Vt=0;Vt<St.length;Vt++){let xe=St[Vt].camera;if(xe){let Re=x[xe];Re||(Re=new ta,x[xe]=Re);let ae=d.getCameraImage(xe);Re.sourceTexture=ae}}}}for(let St=0;St<w.length;St++){let Lt=b[St],xt=w[St];Lt!==null&&xt!==void 0&&xt.update(Lt,pt,c||a)}ot&&ot(Z,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),g=null}let Ct=new fd;Ct.setAnimationLoop(dt),this.setAnimationLoop=function(Z){ot=Z},this.dispose=function(){}}},av=new Jt,bd=new Zt;bd.set(-1,0,0,0,1,0,0,0,1);function ov(s,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function i(p,x){x.color.getRGB(p.fogColor.value,wh(s)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function r(p,x,y,_,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?n(p,x):x.isMeshLambertMaterial?(n(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(n(p,x),d(p,x)):x.isMeshPhongMaterial?(n(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(n(p,x),f(p,x),x.isMeshPhysicalMaterial&&u(p,x,M)):x.isMeshMatcapMaterial?(n(p,x),g(p,x)):x.isMeshDepthMaterial?n(p,x):x.isMeshDistanceMaterial?(n(p,x),m(p,x)):x.isMeshNormalMaterial?n(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?l(p,x,y,_):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function n(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===xi&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===xi&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let y=t.get(x),_=y.envMap,M=y.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bd),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,y,_){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*y,p.scale.value=_*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function d(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function f(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function u(p,x,y){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===xi&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,x){x.matcap&&(p.matcap.value=x.matcap)}function m(p,x){let y=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function lv(s,t,e,i){let r={},n={};function a(y,_){let M=_.program;i.uniformBlockBinding(y,M,r[y.id])}function o(y,_){let M=r[y.id];M===void 0&&(g(y),M=l(y),r[y.id]=M,y.addEventListener("dispose",p));let w=_.program;i.updateUBOMapping(y,w);let b=t.render.frame;n[y.id]!==b&&(c(y),n[y.id]=b)}function l(y){let _=s.createBuffer(),M=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(y){let _=r[y.id],M=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let b=0,v=M.length;b<v;b++){let S=M[b];if(Array.isArray(S))for(let A=0,T=S.length;A<T;A++)h(S[A],b,A,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,_,M,w){if(f(y,_,M,w)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let A=0;A<v.length;A++){let T=v[A],I=m(T,!0);d(T,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function d(y,_,M){typeof y=="number"||typeof y=="boolean"?_[M]=y:y.isMatrix3?(_[M]=y.elements[0],_[M+1]=y.elements[1],_[M+2]=y.elements[2],_[M+3]=0,_[M+4]=y.elements[3],_[M+5]=y.elements[4],_[M+6]=y.elements[5],_[M+7]=0,_[M+8]=y.elements[6],_[M+9]=y.elements[7],_[M+10]=y.elements[8],_[M+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-M),M):y.toArray(_,M)}function f(y,_,M,w){let b=y.value,v=_+"_"+M;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let S=w[v],A=!1;for(let T=0;T<b.length;T++)u(b[T],S,T)===!0&&(A=!0);return A}return u(b,w,v)}function u(y,_,M){if(_[M]===void 0)return typeof y=="number"||typeof y=="boolean"?_[M]=y:ArrayBuffer.isView(y)?_[M]=y.slice():_[M]=y.clone(),!0;{let w=_[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return _[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){let _=y.uniforms,M=0,w=16;for(let v=0,S=_.length;v<S;v++){let A=Array.isArray(_[v])?_[v]:[_[v]];for(let T=0,I=A.length;T<I;T++){let E=A[T],P=Array.isArray(E.value)?E.value:[E.value],z=Array.isArray(_[v])||Array.isArray(E.value),k=M;for(let H=0,Y=P.length;H<Y;H++){let $=P[H],K=m($,z),ot=M%w,dt=ot%K.boundary,Ct=ot+dt;M+=dt,Ct!==0&&w-Ct<K.storage&&(M+=w-Ct),H===0&&(k=M),M+=K.storage}let O=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new O((M-k)/Float32Array.BYTES_PER_ELEMENT),E.__offset=k}}let b=M%w;return b>0&&(M+=w-b),y.__size=M,y.__cache={},this}function m(y,_){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let _=y.target;_.removeEventListener("dispose",p),s.deleteBuffer(r[_.id]),delete r[_.id],delete n[_.id]}function x(){for(let y in r)s.deleteBuffer(r[y]);r={},n={}}return{bind:a,update:o,dispose:x}}var cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function hv(){return Fn===null&&(Fn=new yn(cv,16,16,Ss,fi),Fn.name="DFG_LUT",Fn.minFilter=Ue,Fn.magFilter=Ue,Fn.wrapS=In,Fn.wrapT=In,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var Ll=class{constructor(t={}){let{canvas:e=Ff(),context:i=null,depth:r=!0,stencil:n=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Gi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let m=u,p=new Set([Yo,Xo,$o]),x=new Set([Gi,Mn,Mr,Vs,Go,Wo]),y=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,v=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=an,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,E=null,P=null,z=null,k=null;this._outputColorSpace=Xe;let O=0,H=0,Y=null,$=-1,K=null,ot=new pe,dt=new pe,Ct=null,Z=new te(0),pt=0,St=e.width,Lt=e.height,xt=1,Ot=null,Ve=null,Vt=new pe(0,0,St,Lt),xe=new pe(0,0,St,Lt),Re=!1,ae=new xs,je=new To,ze=!1,Di=!1,Ce=new Jt,Ni=new F,Ze=new pe,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Tt(){return Y===null?xt:1}let N=i;function Me(C,U){return e.getContext(C,U)}let Kt,oe,lt,Ae,Pt,Ut,L,R,W,nt,it,ht,ft,tt,et,ut,Et,D,Q,st,ct,vt,Mt;try{let C={alpha:!0,depth:r,stencil:n,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),N===null){let U="webgl2";if(N=Me(U,C),N===null)throw Me(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(C){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Xt("WebGLRenderer: "+C.message),C}function $t(){Kt=new M1(N),Kt.init(),ct=new nv(N,Kt),oe=new h1(N,Kt,t,ct),lt=new ev(N,Kt),oe.reversedDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),P=N.createFramebuffer(),z=N.createFramebuffer(),k=N.createFramebuffer(),Ae=new w1(N),Pt=new Hx,Ut=new iv(N,Kt,lt,Pt,oe,ct,Ae),L=new _1(T),R=new Sm(N),vt=new l1(N,R),W=new b1(N,R,Ae,vt),nt=new E1(N,W,R,vt,Ae),D=new T1(N,oe,Ut),et=new u1(Pt),it=new Bx(T,L,Kt,oe,vt,et),ht=new ov(T,Pt),ft=new Gx,tt=new jx(Kt),Et=new o1(T,L,lt,nt,g,l),ut=new tv(T,nt,oe),Mt=new lv(N,Ae,oe,lt),Q=new c1(N,Kt,Ae),st=new S1(N,Kt,Ae),Ae.programs=it.programs,T.capabilities=oe,T.extensions=Kt,T.properties=Pt,T.renderLists=ft,T.shadowMap=ut,T.state=lt,T.info=Ae}m!==Gi&&(A=new R1(m,e.width,e.height,o,r,n));let rt=new Gh(T,N);this.xr=rt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=Kt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Kt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(C){C===void 0||C===xt||(xt=C,this.setSize(St,Lt,!1))},this.getSize=function(C){return C.set(St,Lt)},this.setSize=function(C,U,j=!0){if(rt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=C,Lt=U,e.width=Math.floor(C*xt),e.height=Math.floor(U*xt),j===!0&&(e.style.width=C+"px",e.style.height=U+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,U)},this.getDrawingBufferSize=function(C){return C.set(St*xt,Lt*xt).floor()},this.setDrawingBufferSize=function(C,U,j){St=C,Lt=U,xt=j,e.width=Math.floor(C*j),e.height=Math.floor(U*j),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,U)},this.setEffects=function(C){if(m===Gi){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let U=0;U<C.length;U++)if(C[U].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ot)},this.getViewport=function(C){return C.copy(Vt)},this.setViewport=function(C,U,j,q){C.isVector4?Vt.set(C.x,C.y,C.z,C.w):Vt.set(C,U,j,q),lt.viewport(ot.copy(Vt).multiplyScalar(Tt()).round())},this.getScissor=function(C){return C.copy(xe)},this.setScissor=function(C,U,j,q){C.isVector4?xe.set(C.x,C.y,C.z,C.w):xe.set(C,U,j,q),lt.scissor(dt.copy(xe).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(C){lt.setScissorTest(Re=C)},this.setOpaqueSort=function(C){Ot=C},this.setTransparentSort=function(C){Ve=C},this.getClearColor=function(C){return C.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(C=!0,U=!0,j=!0){let q=0;if(C){let X=!1;if(Y!==null){let mt=Y.texture.format;X=p.has(mt)}if(X){let mt=Y.texture.type,At=x.has(mt),gt=Et.getClearColor(),wt=Et.getClearAlpha(),Ft=gt.r,Yt=gt.g,ue=gt.b;At?(y[0]=Ft,y[1]=Yt,y[2]=ue,y[3]=wt,N.clearBufferuiv(N.COLOR,0,y)):(_[0]=Ft,_[1]=Yt,_[2]=ue,_[3]=wt,N.clearBufferiv(N.COLOR,0,_))}else q|=N.COLOR_BUFFER_BIT}U&&(q|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),E=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),A!==null&&A.dispose(),Et.dispose(),ft.dispose(),tt.dispose(),Ut.dispose(),Pt.dispose(),L.dispose(),nt.dispose(),W.dispose(),vt.dispose(),Mt.dispose(),it.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Mu),rt.removeEventListener("sessionend",bu),Es.stop()};function ne(C){C.preventDefault(),bh("WebGLRenderer: Context Lost."),I=!0}function Dt(){bh("WebGLRenderer: Context Restored."),I=!1;let C=Ae.autoReset,U=ut.enabled,j=ut.autoUpdate,q=ut.needsUpdate,X=ut.type;$t(),Ae.autoReset=C,ut.enabled=U,ut.autoUpdate=j,ut.needsUpdate=q,ut.type=X}function bt(C){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function se(C){let U=C.target;U.removeEventListener("dispose",se),Ke(U)}function Ke(C){fn(C),Pt.remove(C)}function fn(C){let U=Pt.get(C).programs;U!==void 0&&(U.forEach(function(j){it.releaseProgram(j)}),(C.isShaderMaterial||C.isNodeMaterial)&&it.releaseShaderCache(C))}this.renderBufferDirect=function(C,U,j,q,X,mt){U===null&&(U=qt);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,gt=zp(C,U,j,q,X);lt.setMaterial(q,At);let wt=j.index,Ft=1;if(q.wireframe===!0){if(wt=W.getWireframeAttribute(j),wt===void 0)return;Ft=2}let Yt=j.drawRange,ue=j.attributes.position,zt=Yt.start*Ft,le=(Yt.start+Yt.count)*Ft;mt!==null&&(zt=Math.max(zt,mt.start*Ft),le=Math.min(le,(mt.start+mt.count)*Ft)),wt!==null?(zt=Math.max(zt,0),le=Math.min(le,wt.count)):ue!=null&&(zt=Math.max(zt,0),le=Math.min(le,ue.count));let We=le-zt;if(We<0||We===1/0)return;vt.setup(X,q,gt,j,wt);let Le,Pe=Q;if(wt!==null&&(Le=R.get(wt),Pe=st,Pe.setIndex(Le)),X.isMesh)q.wireframe===!0?(lt.setLineWidth(q.wireframeLinewidth*Tt()),Pe.setMode(N.LINES)):Pe.setMode(N.TRIANGLES);else if(X.isLine){let Si=q.linewidth;Si===void 0&&(Si=1),lt.setLineWidth(Si*Tt()),X.isLineSegments?Pe.setMode(N.LINES):X.isLineLoop?Pe.setMode(N.LINE_LOOP):Pe.setMode(N.LINE_STRIP)}else X.isPoints?Pe.setMode(N.POINTS):X.isSprite&&Pe.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Si=X._multiDrawStarts,Rt=X._multiDrawCounts,ki=X._multiDrawCount,ve=wt?R.get(wt).bytesPerElement:1,As=Pt.get(q).currentProgram.getUniforms();for(let wi=0;wi<ki;wi++)As.setValue(N,"_gl_DrawID",wi),Pe.render(Si[wi]/ve,Rt[wi])}else if(X.isInstancedMesh)Pe.renderInstances(zt,We,X.count);else if(j.isInstancedBufferGeometry){let Si=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Rt=Math.min(j.instanceCount,Si);Pe.renderInstances(zt,We,Rt)}else Pe.render(zt,We)};function _u(C,U,j,q){E!==null&&C.isNodeMaterial&&E.setObject(q,C),ze===!0&&et.setState(C,j,!1),C.transparent===!0&&C.side===Oe&&C.forceSinglePass===!1?(C.side=xi,C.needsUpdate=!0,Fr(C,U,q),C.side=Ms,C.needsUpdate=!0,Fr(C,U,q),C.side=Oe):Fr(C,U,q)}this.compile=function(C,U,j=null){j===null&&(j=C),E!==null&&E.renderStart(C,U,j),b=tt.get(j),b.init(U),S.push(b),j.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),C!==j&&C.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),E!==null&&E.updateLights(b.state.lightsArray),Di=this.localClippingEnabled,ze=et.init(this.clippingPlanes,Di),ze===!0&&et.setGlobalState(this.clippingPlanes,U),E!==null&&ut.render(b.state.shadowsArray,j,U);let q=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let mt=X.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){let gt=mt[At];_u(gt,j,U,X),q.add(gt)}else _u(mt,j,U,X),q.add(mt)}),b=S.pop(),E!==null&&E.renderEnd(),q},this.compileAsync=function(C,U,j=null){let q=this.compile(C,U,j);return new Promise(X=>{function mt(){if(q.forEach(function(At){let wt=Pt.get(At).currentProgram;(wt===void 0||wt.isReady())&&q.delete(At)}),q.size===0){X(C);return}setTimeout(mt,10)}Kt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let vc=null;function Ip(C){vc&&vc(C)}function Mu(){Es.stop()}function bu(){Es.start()}let Es=new fd;Es.setAnimationLoop(Ip),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(C){vc=C,rt.setAnimationLoop(C),C===null?Es.stop():Es.start()},rt.addEventListener("sessionstart",Mu),rt.addEventListener("sessionend",bu),this.render=function(C,U){if(U!==void 0&&U.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;E!==null&&E.renderStart(C,U);let j=rt.enabled===!0&&rt.isPresenting===!0,q=A!==null&&(Y===null||j)&&A.begin(T,Y);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,U,Y),b=tt.get(C,S.length),b.init(U),b.state.textureUnits=Ut.getTextureUnits(),S.push(b),Ce.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?je.setFromArrayCamera(U):ae.setFromProjectionMatrix(Ce,sn,U.reversedDepth),Di=this.localClippingEnabled,ze=et.init(this.clippingPlanes,Di),w=ft.get(C,v.length),w.init(),v.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let At=T.xr.getDepthSensingMesh();At!==null&&yc(At,U,-1/0,T.sortObjects)}yc(C,U,0,T.sortObjects),w.finish(),E!==null&&E.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(Ot,Ve),ie=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ie&&Et.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),ze===!0&&et.beginShadows();let X=b.state.shadowsArray;if(ut.render(X,C,U),ze===!0&&et.endShadows(),(q&&A.hasRenderPass())===!1){let At=w.opaque,gt=w.transmissive;if(b.setupLights(),U.isArrayCamera){let wt=U.cameras;if(gt.length>0)for(let Ft=0,Yt=wt.length;Ft<Yt;Ft++){let ue=wt[Ft];wu(At,gt,C,ue)}ie&&Et.render(C);for(let Ft=0,Yt=wt.length;Ft<Yt;Ft++){let ue=wt[Ft];Su(w,C,ue,ue.viewport)}}else gt.length>0&&wu(At,gt,C,U),ie&&Et.render(C),Su(w,C,U)}Y!==null&&H===0&&(Ut.updateMultisampleRenderTarget(Y),Ut.updateRenderTargetMipmap(Y)),q&&A.end(T),C.isScene===!0&&C.onAfterRender(T,C,U),vt.resetDefaultState(),$=-1,K=null,S.pop(),S.length>0?(b=S[S.length-1],Ut.setTextureUnits(b.state.textureUnits),ze===!0&&et.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,E!==null&&E.renderEnd()};function yc(C,U,j,q){if(C.visible===!1)return;if(C.layers.test(U.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(U);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let At=U.isArrayCamera?je:ae;if(!C.frustumCulled||C.intersectsFrustum(At)){q&&Ze.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ce);let gt=nt.update(C),wt=C.material;wt.visible&&w.push(C,gt,wt,j,Ze.z,null,U)}}else if(C.isMesh||C.isLine||C.isPoints){let At=U.isArrayCamera?je:ae;if(!C.frustumCulled||C.intersectsFrustum(At)){let gt=nt.update(C),wt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ze.copy(C.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ze.copy(gt.boundingSphere.center)),Ze.applyMatrix4(C.matrixWorld).applyMatrix4(Ce)),Array.isArray(wt)){let Ft=gt.groups;for(let Yt=0,ue=Ft.length;Yt<ue;Yt++){let zt=Ft[Yt],le=wt[zt.materialIndex];le&&le.visible&&w.push(C,gt,le,j,Ze.z,zt,U)}}else wt.visible&&w.push(C,gt,wt,j,Ze.z,null,U)}}}let mt=C.children;for(let At=0,gt=mt.length;At<gt;At++)yc(mt[At],U,j,q)}function Su(C,U,j,q){let{opaque:X,transmissive:mt,transparent:At}=C;b.setupLightsView(j),ze===!0&&et.setGlobalState(T.clippingPlanes,j),q&&lt.viewport(ot.copy(q)),X.length>0&&za(X,U,j),mt.length>0&&za(mt,U,j),At.length>0&&za(At,U,j),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function wu(C,U,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let zt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new qe(1,1,{generateMipmaps:!0,type:zt?fi:Gi,minFilter:vi,samples:Math.max(4,oe.samples),stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let mt=b.state.transmissionRenderTarget[q.id],At=q.viewport||ot;mt.setSize(At.z*T.transmissionResolutionScale,At.w*T.transmissionResolutionScale);let gt=T.getRenderTarget(),wt=T.getActiveCubeFace(),Ft=T.getActiveMipmapLevel();T.setRenderTarget(mt),T.getClearColor(Z),pt=T.getClearAlpha(),pt<1&&T.setClearColor(16777215,.5),T.clear(),ie&&Et.render(j);let Yt=T.toneMapping;T.toneMapping=an;let ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),ze===!0&&et.setGlobalState(T.clippingPlanes,q),za(C,j,q),Ut.updateMultisampleRenderTarget(mt),Ut.updateRenderTargetMipmap(mt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let le=0,We=U.length;le<We;le++){let Le=U[le],{object:Pe,geometry:Si,material:Rt,group:ki}=Le;if(Rt.side===Oe&&Pe.layers.test(q.layers)){let ve=Rt.side;Rt.side=xi,Rt.needsUpdate=!0,Tu(Pe,j,q,Si,Rt,ki),Rt.side=ve,Rt.needsUpdate=!0,zt=!0}}zt===!0&&(Ut.updateMultisampleRenderTarget(mt),Ut.updateRenderTargetMipmap(mt))}T.setRenderTarget(gt,wt,Ft),T.setClearColor(Z,pt),ue!==void 0&&(q.viewport=ue),T.toneMapping=Yt}function za(C,U,j){let q=U.isScene===!0?U.overrideMaterial:null;for(let X=0,mt=C.length;X<mt;X++){let At=C[X],{object:gt,geometry:wt,group:Ft}=At,Yt=At.material;Yt.allowOverride===!0&&q!==null&&(Yt=q),gt.layers.test(j.layers)&&Tu(gt,U,j,wt,Yt,Ft)}}function Tu(C,U,j,q,X,mt){E!==null&&X.isNodeMaterial&&E.setObject(C,X),C.onBeforeRender(T,U,j,q,X,mt),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(T,U,j,q,C,mt),X.transparent===!0&&X.side===Oe&&X.forceSinglePass===!1?(X.side=xi,X.needsUpdate=!0,T.renderBufferDirect(j,U,q,X,C,mt),X.side=Ms,X.needsUpdate=!0,T.renderBufferDirect(j,U,q,X,C,mt),X.side=Oe):T.renderBufferDirect(j,U,q,X,C,mt),C.onAfterRender(T,U,j,q,X,mt)}function Eu(C){let U=0;for(let j of C)j.texture!==null&&U++;return U}function Fr(C,U,j){U.isScene!==!0&&(U=qt);let q=Pt.get(C),X=b.state.lights,mt=b.state.shadowsArray,At=X.state.version,gt=it.getParameters(C,X.state,mt,U,j,b.state.lightProbeGridArray),wt=it.getProgramCacheKey(gt),Ft=q.programs;q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let Yt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;q.envMap=L.get(C.envMap||q.environment,Yt),q.envMapRotation=q.environment!==null&&C.envMap===null?U.environmentRotation:C.envMapRotation,Ft===void 0&&(C.addEventListener("dispose",se),Ft=new Map,q.programs=Ft,q.programVariants=new Map);let ue=Ft.get(wt);if(ue!==void 0){if(q.currentProgram===ue&&q.lightsStateVersion===At)return Ru(C,gt),ue}else gt.uniforms=it.getUniforms(C),E!==null&&C.isNodeMaterial&&E.build(C,j,gt),C.onBeforeCompile(gt,T),ue=it.acquireProgram(gt,wt),Ft.set(wt,ue),q.uniforms=gt.uniforms;let zt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=et.uniform),Ru(C,gt),q.needsLights=Np(C),q.lightsStateVersion=At,q.needsLights&&(zt.ambientLightColor.value=X.state.ambient,zt.sunLights.value=X.state.sun,zt.sunLightShadows.value=X.state.sunShadow,zt.directionalLights.value=X.state.directional,zt.directionalLightShadows.value=X.state.directionalShadow,zt.spotLights.value=X.state.spot,zt.spotLightShadows.value=X.state.spotShadow,zt.rectAreaLights.value=X.state.rectArea,zt.ltc_1.value=X.state.rectAreaLTC1,zt.ltc_2.value=X.state.rectAreaLTC2,zt.pointLights.value=X.state.point,zt.pointLightShadows.value=X.state.pointShadow,zt.hemisphereLights.value=X.state.hemi,zt.sunShadowMatrix.value=X.state.sunShadowMatrix,zt.sunShadowCascade.value=X.state.sunShadowCascade,zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,zt.spotLightMatrix.value=X.state.spotLightMatrix,zt.spotLightMap.value=X.state.spotLightMap,zt.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=Eu(b.state.lightProbeGridArray),q.currentProgram=ue,q.uniformsList=null,ue}function Lp(C,U,j,q,X){let mt=Pt.get(C),At=mt.currentProgram.id+","+q+","+X,gt=mt.programVariants.get(At);return gt===void 0?(gt=Fr(C,U,j),mt.programVariants.set(At,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=q,mt.toneMapping=X),gt}function Au(C){if(C.uniformsList===null){let U=C.currentProgram.getUniforms();C.uniformsList=br.seqWithValue(U.seq,C.uniforms)}return C.uniformsList}function Ru(C,U){let j=Pt.get(C);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function zp(C,U,j,q,X){U.isScene!==!0&&(U=qt),Ut.resetTextureUnits();let mt=U.fog,At=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,gt=Y===null?T.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:fe.workingColorSpace,wt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ft=L.get(q.envMap||At,wt),Yt=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ue=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),zt=!!j.morphAttributes.position,le=!!j.morphAttributes.normal,We=!!j.morphAttributes.color,Le=an;q.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Le=T.toneMapping);let Pe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Si=Pe!==void 0?Pe.length:0,Rt=Pt.get(q),ki=b.state.lights;if(ze===!0&&(Di===!0||C!==K)){let De=C===K&&q.id===$;et.setState(q,C,De)}let ve=!1,As=!1;q.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==ki.state.version||X.isBatchedMesh&&Rt.batching===!1||!X.isBatchedMesh&&Rt.batching===!0||X.isBatchedMesh&&Rt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Rt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Rt.instancing===!1||!X.isInstancedMesh&&Rt.instancing===!0||X.isSkinnedMesh&&Rt.skinning===!1||!X.isSkinnedMesh&&Rt.skinning===!0||X.isInstancedMesh&&Rt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Rt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Rt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Rt.instancingMorph===!1&&X.morphTexture!==null||Rt.envMap!==Ft||q.fog===!0&&Rt.fog!==mt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==et.numPlanes||Rt.numIntersection!==et.numIntersection)||Rt.vertexAlphas!==Yt||Rt.vertexTangents!==ue||Rt.morphTargets!==zt||Rt.morphNormals!==le||Rt.morphColors!==We||Rt.morphTargetsCount!==Si||Rt.numLightProbeGrids!==Eu(b.state.lightProbeGridArray)?ve=!0:(Rt.outputColorSpace!==gt||Rt.toneMapping!==Le)&&(As=!0):(ve=!0,Rt.__version=q.version);let wi=Rt.currentProgram;(ve===!0||As===!0)&&(wi=As===!0?Lp(q,U,X,gt,Le):Fr(q,U,X),E&&q.isNodeMaterial&&E.onUpdateProgram(q,wi,Rt));let Da=!1,cs=!1,Rs=!1,me=wi.getUniforms(),hi=Rt.uniforms;if(lt.useProgram(wi.program)&&(Da=!0,cs=!0,Rs=!0),q.id!==$&&($=q.id,cs=!0),Da||K!==C){lt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),me.setValue(N,"projectionMatrix",C.projectionMatrix),me.setValue(N,"viewMatrix",C.matrixWorldInverse);let ni=me.map.cameraPosition;ni!==void 0&&ni.setValue(N,Ni.setFromMatrixPosition(C.matrixWorld)),oe.logarithmicDepthBuffer&&me.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&me.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,cs=!0,Rs=!0)}if(Rt.needsLights&&(ki.state.sunShadowMap.length>0&&me.setValue(N,"sunShadowMap",ki.state.sunShadowMap,Ut),ki.state.directionalShadowMap.length>0&&me.setValue(N,"directionalShadowMap",ki.state.directionalShadowMap,Ut),ki.state.spotShadowMap.length>0&&me.setValue(N,"spotShadowMap",ki.state.spotShadowMap,Ut),ki.state.pointShadowMap.length>0&&me.setValue(N,"pointShadowMap",ki.state.pointShadowMap,Ut)),X.isSkinnedMesh){me.setOptional(N,X,"bindMatrix"),me.setOptional(N,X,"bindMatrixInverse");let De=X.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),me.setValue(N,"boneTexture",De.boneTexture,Ut))}X.isBatchedMesh&&(me.setOptional(N,X,"batchingTexture"),me.setValue(N,"batchingTexture",X._matricesTexture,Ut),me.setOptional(N,X,"batchingIdTexture"),me.setValue(N,"batchingIdTexture",X._indirectTexture,Ut),me.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&me.setValue(N,"batchingColorTexture",X._colorsTexture,Ut));let dn=j.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&D.update(X,j,wi),(cs||Rt.receiveShadow!==X.receiveShadow)&&(Rt.receiveShadow=X.receiveShadow,me.setValue(N,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(hi.envMapIntensity.value=U.environmentIntensity),hi.dfgLUT!==void 0&&(hi.dfgLUT.value=hv()),cs){if(me.setValue(N,"toneMappingExposure",T.toneMappingExposure),Rt.needsLights&&Dp(hi,Rs),mt&&q.fog===!0&&ht.refreshFogUniforms(hi,mt),ht.refreshMaterialUniforms(hi,q,xt,Lt,b.state.transmissionRenderTarget[C.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let De=M,ni=0;for(let Rn of b.state.lightProbeGridArray)Rn.texture!==null&&(De.textures[ni]=Rn.texture,De.min[ni]=Rn.boundingBox.min,De.max[ni]=Rn.boundingBox.max,De.resolution[ni]=Rn.resolution,De.intensity[ni]=Rn.intensity,ni++);for(let Rn in De)De[Rn].length=ni;hi.probesSH.value=De.textures,hi.probesMin.value=De.min,hi.probesMax.value=De.max,hi.probesResolution.value=De.resolution,hi.probesIntensity.value=De.intensity}br.upload(N,Au(Rt),hi,Ut)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(br.upload(N,Au(Rt),hi,Ut),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&me.setValue(N,"center",X.center),me.setValue(N,"modelViewMatrix",X.modelViewMatrix),me.setValue(N,"normalMatrix",X.normalMatrix),me.setValue(N,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let De=q.uniformsGroups;for(let ni=0,Rn=De.length;ni<Rn;ni++){let Pu=De[ni];Mt.update(Pu,wi),Mt.bind(Pu,wi)}}return wi}function Dp(C,U){C.ambientLightColor.needsUpdate=U,C.sunLights.needsUpdate=U,C.sunLightShadows.needsUpdate=U,C.directionalLights.needsUpdate=U,C.directionalLightShadows.needsUpdate=U,C.pointLights.needsUpdate=U,C.pointLightShadows.needsUpdate=U,C.spotLights.needsUpdate=U,C.spotLightShadows.needsUpdate=U,C.rectAreaLights.needsUpdate=U,C.hemisphereLights.needsUpdate=U}function Np(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,U,j){let q=Pt.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Pt.get(C.texture).__webglTexture=U,Pt.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,U){let j=Pt.get(C);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(C,U=0,j=0){Y=C,O=U,H=j;let q=null,X=!1,mt=!1;if(C){let gt=Pt.get(C);if(gt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(N.FRAMEBUFFER,gt.__webglFramebuffer),ot.copy(C.viewport),dt.copy(C.scissor),Ct=C.scissorTest,lt.viewport(ot),lt.scissor(dt),lt.setScissorTest(Ct),$=-1;return}else if(gt.__webglFramebuffer===void 0)Ut.setupRenderTarget(C);else if(gt.__hasExternalTextures)Ut.rebindTextures(C,Pt.get(C.texture).__webglTexture,Pt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Yt=C.depthTexture;if(gt.__boundDepthTexture!==Yt){if(Yt!==null&&Pt.has(Yt)&&(C.width!==Yt.image.width||C.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(C)}}let wt=C.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);let Ft=Pt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ft[U])?q=Ft[U][j]:q=Ft[U],X=!0):C.samples>0&&Ut.useMultisampledRTT(C)===!1?q=Pt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ft)?q=Ft[j]:q=Ft,ot.copy(C.viewport),dt.copy(C.scissor),Ct=C.scissorTest}else ot.copy(Vt).multiplyScalar(xt).round(),dt.copy(xe).multiplyScalar(xt).round(),Ct=Re;if(j!==0&&(q=P),lt.bindFramebuffer(N.FRAMEBUFFER,q)&&lt.drawBuffers(C,q),lt.viewport(ot),lt.scissor(dt),lt.setScissorTest(Ct),X){let gt=Pt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,gt.__webglTexture,j)}else if(mt){let gt=U;for(let wt=0;wt<C.textures.length;wt++){let Ft=Pt.get(C.textures[wt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+wt,Ft.__webglTexture,j,gt)}}else if(C!==null&&j!==0){let gt=Pt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gt.__webglTexture,j)}$=-1};function Cu(C){let U=Pt.get(C);return(U.__readFormat!==C.format||U.__readType!==C.type)&&(U.__readFormat=C.format,U.__readType=C.type,U.__formatReadable=oe.textureFormatReadable(C.format),U.__typeReadable=oe.textureTypeReadable(C.type)),U}this.readRenderTargetPixels=function(C,U,j,q,X,mt,At,gt=0){if(!(C&&C.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt){let Ft=lt.getBoundFramebuffer(N.READ_FRAMEBUFFER);lt.bindFramebuffer(N.READ_FRAMEBUFFER,wt);try{let Yt=C.textures[gt],ue=Yt.format,zt=Yt.type;C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+gt);let le=Cu(Yt);if(le.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=C.width-q&&j>=0&&j<=C.height-X&&N.readPixels(U,j,q,X,ct.convert(ue),ct.convert(zt),mt)}finally{lt.bindFramebuffer(N.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(C,U,j,q,X,mt,At,gt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt)if(U>=0&&U<=C.width-q&&j>=0&&j<=C.height-X){let Ft=lt.getBoundFramebuffer(N.READ_FRAMEBUFFER);lt.bindFramebuffer(N.READ_FRAMEBUFFER,wt);let Yt=C.textures[gt],ue=Yt.format,zt=Yt.type;C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+gt);let le=Cu(Yt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,We),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),N.readPixels(U,j,q,X,ct.convert(ue),ct.convert(zt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(N.READ_FRAMEBUFFER,Ft);let Le=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Bf(N,Le,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,We),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(We),N.deleteSync(Le),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,U=null,j=0){let q=Math.pow(2,-j),X=Math.floor(C.image.width*q),mt=Math.floor(C.image.height*q),At=U!==null?U.x:0,gt=U!==null?U.y:0;Ut.setTexture2D(C,0),lt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,At,gt,X,mt),lt.unbindTexture()},this.copyTextureToTexture=function(C,U,j=null,q=null,X=0,mt=0){let At,gt,wt,Ft,Yt,ue,zt,le,We,Le=C.isCompressedTexture?C.mipmaps[mt]:C.image;if(j!==null)At=j.max.x-j.min.x,gt=j.max.y-j.min.y,wt=j.isBox3?j.max.z-j.min.z:1,Ft=j.min.x,Yt=j.min.y,ue=j.isBox3?j.min.z:0;else{let me=Math.pow(2,-X);At=Math.floor(C.width*me),gt=Math.floor(C.height*me),C.isDataArrayTexture?wt=Le.depth:C.isData3DTexture?wt=Math.floor(Le.depth*me):wt=1,Ft=0,Yt=0,ue=0}q!==null?(zt=q.x,le=q.y,We=q.z):(zt=0,le=0,We=0);let Pe=ct.convert(U.format),Si=ct.convert(U.type),Rt;U.isData3DTexture?(Ut.setTexture3D(U,0),Rt=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ut.setTexture2DArray(U,0),Rt=N.TEXTURE_2D_ARRAY):(Ut.setTexture2D(U,0),Rt=N.TEXTURE_2D),lt.activeTexture(N.TEXTURE0),lt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),lt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),lt.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let ki=lt.getParameter(N.UNPACK_ROW_LENGTH),ve=lt.getParameter(N.UNPACK_IMAGE_HEIGHT),As=lt.getParameter(N.UNPACK_SKIP_PIXELS),wi=lt.getParameter(N.UNPACK_SKIP_ROWS),Da=lt.getParameter(N.UNPACK_SKIP_IMAGES);lt.pixelStorei(N.UNPACK_ROW_LENGTH,Le.width),lt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Le.height),lt.pixelStorei(N.UNPACK_SKIP_PIXELS,Ft),lt.pixelStorei(N.UNPACK_SKIP_ROWS,Yt),lt.pixelStorei(N.UNPACK_SKIP_IMAGES,ue);let cs=C.isDataArrayTexture||C.isData3DTexture,Rs=U.isDataArrayTexture||U.isData3DTexture;if(C.isDepthTexture){let me=Pt.get(C),hi=Pt.get(U),dn=Pt.get(me.__renderTarget),De=Pt.get(hi.__renderTarget);lt.bindFramebuffer(N.READ_FRAMEBUFFER,dn.__webglFramebuffer),lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let ni=0;ni<wt;ni++)cs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(C).__webglTexture,X,ue+ni),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(U).__webglTexture,mt,We+ni)),N.blitFramebuffer(Ft,Yt,Ft+At,Yt+gt,zt,le,zt+At,le+gt,N.DEPTH_BUFFER_BIT,N.NEAREST);lt.bindFramebuffer(N.READ_FRAMEBUFFER,null),lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||Pt.has(C)){let me=Pt.get(C),hi=Pt.get(U);lt.bindFramebuffer(N.READ_FRAMEBUFFER,z),lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,k);for(let dn=0;dn<wt;dn++)cs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.__webglTexture,X,ue+dn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,me.__webglTexture,X),Rs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,hi.__webglTexture,mt,We+dn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,hi.__webglTexture,mt),X!==0?N.blitFramebuffer(Ft,Yt,Ft+At,Yt+gt,zt,le,zt+At,le+gt,N.COLOR_BUFFER_BIT,N.NEAREST):Rs?N.copyTexSubImage3D(Rt,mt,zt,le,We+dn,Ft,Yt,At,gt):N.copyTexSubImage2D(Rt,mt,zt,le,Ft,Yt,At,gt);lt.bindFramebuffer(N.READ_FRAMEBUFFER,null),lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Rs?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Rt,mt,zt,le,We,At,gt,wt,Pe,Si,Le.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Rt,mt,zt,le,We,Le.width,Le.height,wt,Pe,Le.data):N.texSubImage3D(Rt,mt,zt,le,We,At,gt,wt,Pe,Si,Le):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,mt,zt,le,At,gt,Pe,Si,Le.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,mt,zt,le,Le.width,Le.height,Pe,Le.data):N.texSubImage2D(N.TEXTURE_2D,mt,zt,le,At,gt,Pe,Si,Le);lt.pixelStorei(N.UNPACK_ROW_LENGTH,ki),lt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve),lt.pixelStorei(N.UNPACK_SKIP_PIXELS,As),lt.pixelStorei(N.UNPACK_SKIP_ROWS,wi),lt.pixelStorei(N.UNPACK_SKIP_IMAGES,Da),mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(Rt),lt.unbindTexture()},this.initRenderTarget=function(C){Pt.get(C).__webglFramebuffer===void 0&&Ut.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ut.setTextureCube(C,0):C.isData3DTexture?Ut.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ut.setTexture2DArray(C,0):Ut.setTexture2D(C,0),lt.unbindTexture()},this.resetState=function(){O=0,H=0,Y=null,lt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var _e=Math.PI*2,J=Math.PI/180,V=(s,t,e)=>s<t?t:s>e?e:s,G=(s,t,e)=>s+(t-s)*e,It=(s,t,e)=>(e=V((e-s)/(t-s),0,1),e*e*(3-2*e)),Wt=s=>(s=(s+Math.PI)%_e,s<0&&(s+=_e),s-Math.PI),ge=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i)),Wh=(s,t,e,i)=>s+Wt(t-s)*(1-Math.exp(-e*i)),Pi=(s,t,e)=>s<t?Math.min(t,s+e):Math.max(t,s-e),Qt=Math.hypot,Bt=s=>Math.sin(s),Gt=s=>-Math.cos(s),ke=(s,t)=>Math.atan2(s,-t),Mi=(s,t)=>{if(t<=s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<=s[e][0]){let i=s[e-1],r=s[e];return G(i[1],r[1],(t-i[0])/(r[0]-i[0]))}return s[s.length-1][1]};function Nl(s){let t=s>>>0||1,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.r=(i,r)=>i+(r-i)*e(),e.i=i=>Math.floor(e()*i),e.pick=i=>i[Math.floor(e()*i.length)],e.n=()=>(e()+e()+e()-1.5)/1.5,e}function kl(s,t,e,i,r,n,a,o){let l=e-s,c=i-t,h=a-r,d=o-n,f=s-r,u=t-n,g=l*l+c*c,m=l*h+c*d,p=h*h+d*d,x=l*f+c*u,y=h*f+d*u,_=g*p-m*m,M,w,b=l*d-c*h;if(Math.abs(b)>1e-9){let z=(h*u-d*f)/b,k=(l*u-c*f)/b;if(z>=0&&z<=1&&k>=0&&k<=1){let O=(s+e)/2,H=(t+i)/2,Y=(r+a)/2,$=(n+o)/2,K=Y-O,ot=$-H,dt=Math.hypot(K,ot)||1;return[0,K/dt,ot/dt,z,k]}}M=_>1e-9?V((m*y-p*x)/_,0,1):0,w=p>1e-9?(m*M+y)/p:0,w<0?(w=0,M=V(-x/g,0,1)):w>1&&(w=1,M=V((m-x)/g,0,1));let v=s+l*M,S=t+c*M,A=r+h*w,T=n+d*w,I=A-v,E=T-S,P=Math.hypot(I,E);return P<1e-6?[0,1,0,M,w]:[P,I/P,E/P,M,w]}var _a=s=>{s=Math.max(0,s);let t=Math.floor(s/60),e=Math.floor(s%60);return t+":"+String(e).padStart(2,"0")},ws=s=>{s=Math.max(0,s);let t=Math.floor(s/60),e=s-t*60;return t+":"+e.toFixed(1).padStart(4,"0").replace(".",",")};var oi=62,Ol=s=>s-oi,Ul=s=>[[0,s,"1"],[-.5*Ol(s),oi+Ol(s)/2,"2"],[0,oi,"3"]],Ma=s=>[.3*s,oi+.8*Ol(s),0],Fl=s=>[[0,s,"1"],[-50,s-7,"1a"]],qh=[[24,oi+4,"2s"],[-24,oi+4,"2p"]],Sd=s=>[.34*s,oi+16,180],$h=s=>[[.2*s,s,"1"],[-.4*s,oi+.8*Ol(s),"2"]],wd={haromszog:{n:"Háromszögpálya",d:"Cirkálás az 1-es bójáig, két raum szakasz a szárnybóján (2) át, majd cirkálva a befutó.",marks:Ul,route:[0,1,2],fin:Ma},olimpiai:{n:"Olimpiai háromszög",d:"Egy háromszög, utána egy fel-le kör – a klasszikus olimpiai pálya.",marks:Ul,route:[0,1,2,0,2],fin:Ma},ketharomszog:{n:"Dupla háromszögpálya",d:"Két teljes kör a háromszögön: minden körben cirkálás és két raum szakasz.",marks:Ul,route:[0,1,2,0,1,2],fin:Ma},haromfel:{n:"Háromszög – fel-le – háromszög",d:"A leghosszabb klasszikus pálya: háromszög, fel-le kör, újabb háromszög.",marks:Ul,route:[0,1,2,0,2,0,1,2],fin:Ma},felle:{n:"Fel-le pálya kapuval",d:"Az 1-es bója után az 1a terelőbóját is meg kell kerülni, alul a kapun kell átmenni. Befutó hátszélben.",marks:s=>[...Fl(s),...qh],route:[0,1,["G",2,3],0,1],fin:Sd},felle3:{n:"Fel-le pálya, három kör",d:"Háromszor fel a szélbe, terelőbója, kétszer kapu. Befutó hátszélben.",marks:s=>[...Fl(s),...qh],route:[0,1,["G",2,3],0,1,["G",2,3],0,1],fin:Sd},felleb:{n:"Fel-le pálya alsó bójával",d:"Két kör az 1-es bója, az 1a terelőbója és a 2-es alsó bója körül, befutó cirkálva.",marks:s=>[...Fl(s),[0,oi,"2"]],route:[0,1,2,0,1,2],fin:Ma},feller:{n:"Fel-le pálya raum befutóval",d:"Két kör terelőbójával és kapuval, az utolsó alsó bója után gyors raum szakasz a célig.",marks:s=>[...Fl(s),...qh],route:[0,1,["G",2,3],0,1,3],fin:s=>[.36*s,oi+10,90]},trapez:{n:"Trapézpálya",d:"Cirkálás, raum, hátszél, végül raum befutó: minden szakaszon más vitorlaállás kell.",marks:s=>[...$h(s),[-.4*s,oi,"3"]],route:[0,1,2],fin:s=>[.06*s,oi+16,90]},trapezk:{n:"Trapézpálya, külső kör",d:"Az 1-es és a 2-es bója után a külső fel-le kör következik a 3-as kapun át, befutó raumban.",marks:s=>[...$h(s),[-.4*s+24,oi+4,"3s"],[-.4*s-24,oi+4,"3p"]],route:[0,1,["G",2,3],1,3],fin:s=>[.08*s,oi+18,90]},trapezb:{n:"Trapézpálya, belső kör",d:"Először a belső fel-le kör a 4-es kapun át, azután a raum szakasz a 2-esig, hátszél a 3-asig, befutó raumban.",marks:s=>[...$h(s),[-.4*s,oi,"3"],[.2*s+24,oi+4,"4s"],[.2*s-24,oi+4,"4p"]],route:[0,["G",3,4],0,1,2],fin:s=>[-.02*s,oi+16,90]}},bn=[{id:"02",n:"Zamárdi",sub:"hajnal",ty:"haromszog",U:240,kn:9,sh:4,g:1,ax:10,tod:[6,8],sky:"fatyol",tip:"Gyenge, egyenletes szél a Kőhegy alatt – ideális bemelegítés."},{id:"08",n:"Balatonfüred",sub:"délelőtt",ty:"trapez",U:265,kn:11,sh:5,g:1,ax:-14,tod:[9.5,11.5],sky:"gomoly",tip:"A trapéz minden oldalán más vitorlaállás kell. A raum szakaszon húzd fel a spinakkert!"},{id:"01",n:"Tihany",sub:"aranyóra",ty:"olimpiai",U:235,kn:12,sh:6,g:2,ax:0,tod:[17.7,19.4],sky:"fatyol",tip:"A sötétebb vízfoltokban erősebb a szél – érdemes beléjük menni."},{id:"05",n:"Balatonboglár",sub:"este",ty:"felle",U:235,kn:12,sh:6,g:1,ax:18,tod:[19.2,20.7],sky:"este",tip:"A felső bójánál a balcsapáson érkezők nem kapnak elsőbbséget: nézd, ki van jobbcsapáson!"},{id:"03",n:"Badacsony",sub:"délután",ty:"trapezk",U:255,kn:14,sh:7,g:2,ax:-8,tod:[15,17.6],sky:"gomoly",tip:"A 2-es bóját kétszer kell megkerülni, köztük a kapu bármelyik oldala jó."},{id:"04",n:"Siófok",sub:"éjszaka",ty:"haromszog",U:265,kn:11,sh:6,g:1,ax:12,tod:[21.6,23],sky:"csillag",tip:"Éjszakai futam a kikötő előtt: a bóják villognak."},{id:"06",n:"Szigliget",sub:"párás reggel",ty:"felleb",U:225,kn:8,sh:11,g:2,ax:6,tod:[6.4,8.4],sky:"para",tip:"Gyenge, forgolódó szél – figyeld a szélműszert!"},{id:"12",n:"Csopak",sub:"nappal",ty:"trapezb",U:260,kn:14,sh:7,g:2,ax:-20,tod:[11,13],sky:"gomoly",tip:"Először a belső kört kell megtenni, csak utána jön a 2-es bója."},{id:"13",n:"Keszthely",sub:"naplemente",ty:"feller",U:230,kn:12,sh:7,g:2,ax:15,tod:[18.6,20.3],sky:"este",tip:"Az utolsó alsó bója után rövid, gyors raum szakasz visz a célba."},{id:"10",n:"Fonyód",sub:"nappal",ty:"ketharomszog",U:240,kn:14,sh:8,g:2,ax:0,tod:[13,15.2],sky:"fatyol",tip:"Két kör a háromszögön: a szárnybójánál halzolni kell."},{id:"15",n:"Révfülöp",sub:"alkony",ty:"olimpiai",U:245,kn:12,sh:8,g:2,ax:-10,tod:[19,20.6],sky:"este",tip:"A háromszög után egy teljes fel-le kör jön, csak azután a befutó."},{id:"09",n:"Szántódi rév",sub:"zápor után",ty:"trapezk",U:270,kn:16,sh:8,g:3,ax:24,tod:[16.2,18.2],sky:"zapor",tip:"Friss, pöffös szél a zápor után."},{id:"16",n:"Balatonföldvár",sub:"éjszaka",ty:"felle",U:245,kn:13,sh:8,g:2,ax:-12,tod:[21.8,23.2],sky:"csillag",tip:"Éjszakai fel-le pálya a völgyhíd fényei alatt."},{id:"07",n:"Tanúhegyek",sub:"viharos fények",ty:"ketharomszog",U:250,kn:18,sh:10,g:3,ax:8,tod:[14,16.4],sky:"zapor",tip:"Erős, pöffös szél a Szent György-hegy és a Gulács előtt."},{id:"17",n:"Balatonlelle",sub:"este",ty:"feller",U:240,kn:13,sh:8,g:2,ax:5,tod:[20.2,21.8],sky:"este",tip:"Esti fel-le pálya a nyári ünnep fényeinél."},{id:"18",n:"Balatongyörök",sub:"alkony",ty:"haromfel",U:225,kn:14,sh:9,g:2,ax:-16,tod:[18.9,20.6],sky:"este",tip:"Hosszú pálya a Szépkilátó alatt: nyolc kerülés, oszd be a kockázatot!"},{id:"14",n:"Balatonalmádi",sub:"holdfény",ty:"felleb",U:245,kn:15,sh:9,g:3,ax:14,tod:[22,23.5],sky:"csillag",tip:"Holdfényes fel-le pálya az Óvári-kilátó alatt."},{id:"20",n:"Vonyarcvashegy",sub:"naplemente",ty:"trapezb",U:270,kn:16,sh:10,g:3,ax:-6,tod:[18.3,20.2],sky:"gomoly",tip:"Trapézpálya a Szent Mihály-kápolna alatt, erősödő széllel."},{id:"11",n:"Balatonkenese",sub:"vihar előtt",ty:"felle3",U:235,kn:22,sh:12,g:4,ax:10,tod:[16.5,18.4],sky:"vihar",tip:"Viharos szél! A hajó nagyon gyors, de a pöffök erősek."},{id:"19",n:"Balatonvilágos",sub:"döntő – éjszaka",ty:"haromfel",U:245,kn:17,sh:11,g:3,ax:0,tod:[20.6,22.6],sky:"csillag",tip:"A nagydöntő: a leghosszabb pálya, erős szél a magaspart alatt."}];bn.forEach((s,t)=>{s.i=t,s.t=wd[s.ty],s.nr=wd[s.ty].route.length});function Bl(s,t){let e=s.t,i=s.U,r=s.ax*J,n=Math.cos(r),a=Math.sin(r),o=(E,P)=>[E*n+P*a,E*a-P*n],l=e.marks(i).map((E,P)=>{let z=o(E[0],E[1]);return{i:P,x:z[0],z:z[1],n:E[2],k:"kerulo"}}),c=Math.max(66,t*5.7+12),h=o(-c/2,0),d=o(c/2,0),f=e.fin(i),u=19,g=f[2]*J,m=o(f[0],f[1]),p=Math.sin(r+g),x=-Math.cos(r+g),y=[m[0]+x*u,m[1]-p*u],_=[m[0]-x*u,m[1]+p*u],M={P:s,T:e,U:i,ax:r,marks:l,L:c,W:o,wdir:r,start:{a:{x:h[0],z:h[1]},b:{x:d[0],z:d[1]},dx:Math.sin(r),dz:-Math.cos(r)},finish:{a:{x:y[0],z:y[1]},b:{x:_[0],z:_[1]},dx:p,dz:x,dir:f[2],up:f[2]===0}},w=e.route.map(E=>E[0]==="G"?{gate:[l[E[1]],l[E[2]]],x:(l[E[1]].x+l[E[2]].x)/2,z:(l[E[1]].z+l[E[2]].z)/2}:{m:l[E],x:l[E].x,z:l[E].z,s:1}),b={x:(M.finish.a.x+M.finish.b.x)/2,z:(M.finish.a.z+M.finish.b.z)/2};w.push({fin:!0,x:b.x,z:b.z});let v={x:0,z:0};w.forEach((E,P)=>{let z=w[P+1];E.i=P,E.px=v.x,E.pz=v.z;let k=E.x-v.x,O=E.z-v.z,H=Math.hypot(k,O);if(k/=H,O/=H,E.len=H,E.d1=[k,O],z){let Y=z.x-E.x,$=z.z-E.z,K=Math.hypot(Y,$);Y/=K,$/=K,E.d2=[Y,$],E.turn=Wt(ke(Y,$)-ke(k,O))}E.m&&(E.n1=[-O*E.s,k*E.s],E.n2=[-E.d2[1]*E.s,E.d2[0]*E.s],E.turnOk=E.s>0?-E.turn:E.turn,E.turnOk<-15*J&&(E.turnOk+=2*Math.PI),E.pass=!1),E.h=ke(k,O),E.twa=Math.abs(Wt(r-E.h)),v=E}),M.route=w,M.rounds=e.route.length;let S=1e9,A=-1e9,T=1e9,I=-1e9;for(let E of[...l,M.start.a,M.start.b,M.finish.a,M.finish.b])S=Math.min(S,E.x),A=Math.max(A,E.x),T=Math.min(T,E.z),I=Math.max(I,E.z);return M.box=[S-40,T-40,A+40,I+60],M.cx=(S+A)/2,M.cz=(T+I)/2,M.rad=Math.hypot(A-S,I-T)/2+60,M.lenTot=w.reduce((E,P)=>E+P.len,0),M}var Hl=class{constructor(t){this.o=t;let e=this.r=Nl(t.seed||7);this.t=e.r(0,60),this.kn=t.kn,this.d0=t.dir,this.sh=t.sh,this.T1=e.r(62,96),this.T2=e.r(24,39),this.p1=e.r(0,_e),this.p2=e.r(0,_e),this.T3=e.r(41,58),this.p3=e.r(0,_e),this.dir=t.dir,this.spd=t.kn,this.cells=[];let i=Math.round(G(7,15,V(t.gust/4,0,1)));this.amp=G(.2,.46,V(t.gust/4,0,1));for(let r=0;r<i;r++){let n={};this.spawn(n,r),n.age=e.r(0,n.life*.8);let a=this.spd*.514*.9*n.age*.8;n.x-=Bt(this.d0)*a*0,this.cells.push(n)}this.step(0)}spawn(t,e){let i=this.r,[r,n,a,o]=this.o.box,l=50;t.x=i.r(r-l,a+l),t.z=i.r(n-l,o+l),t.lull=e!=null?e%3===2:i()<.34,t.s=t.lull?-this.amp*i.r(.55,.95):this.amp*i.r(.6,1.15),t.ra=i.r(30,62)*(t.lull?1.15:1),t.rb=t.ra*i.r(1.15,1.9),t.life=i.r(34,74),t.age=0,t.k=0,t.fan=i.r(5,11)*J,t.v=i.r(.72,.95),t.sd=i.r(0,100)}step(t){this.t+=t;let e=this.t;this.dir=this.d0+this.sh*(.72*Math.sin(e*_e/this.T1+this.p1)+.34*Math.sin(e*_e/this.T2+this.p2)),this.spd=this.kn*(1+.07*Math.sin(e*_e/this.T3+this.p3)+.035*Math.sin(e*_e/17+this.p1));let i=-Bt(this.dir)*this.spd*.514*1.05,r=-Gt(this.dir)*this.spd*.514*1.05;for(let n of this.cells)n.age+=t,n.x+=i*n.v*t,n.z+=r*n.v*t,n.k=V(n.age/7,0,1)*V((n.life-n.age)/9,0,1),n.age>=n.life&&this.spawn(n),n.fxd=Bt(this.dir),n.fzd=Gt(this.dir);if(t&&this.shadows)for(let n of this.shadows)n.k=1}at(t,e,i){i=i||{};let r=0,n=0;for(let a of this.cells){if(a.k<.01)continue;let o=t-a.x,l=e-a.z,c=o*a.fxd+l*a.fzd,h=-o*a.fzd+l*a.fxd,d=h*h/(a.ra*a.ra)+c*c/(a.rb*a.rb);if(d>6)continue;let f=Math.exp(-d*1.15)*a.k;r+=a.s*f,a.s>0&&(n+=a.fan*V(-h/a.ra,-1.2,1.2)*f)}return i.g=V(r/.5,-1,1),i.s=Math.max(2.5,this.spd*(1+r)),i.d=this.dir+n,i}};function Td(s,t,e){let i=1,r=Bt(e.dir),n=Gt(e.dir);for(let a of t){if(a===s||a.fin&&a.gone)continue;let o=s.x-a.x,l=s.z-a.z,c=-(o*r+l*n);if(c<2||c>44)continue;let h=Math.abs(-o*n+l*r),d=2.6+c*.16;h>d*1.8||(i=Math.min(i,1-.34*Math.exp(-(h*h)/(d*d)*1.4)*Math.pow(V(1-c/46,0,1),.6)))}return i}var Ar=[.45,.95,1.5,2.15,2.9,3.8,4.8,6,7.4],es=Ar.length,Er=[0,-6,6,-12,12,-20,20,-30,30,-42,42,-57,57,-76,76].map(s=>s*J),on={x:new Float64Array(es),z:new Float64Array(es),h:new Float64Array(es)};function Ed(s,t,e){let i=t.ai,r=s.t;if(t.fin){uv(s,t,e);return}if(s.lv==="v"&&t.pen>0&&r>0){if(!t.spin&&r>(i.penAt||0)){let a=1e9;for(let c of s.boats){if(c===t||c.gone)continue;let h=s.cpa(t,c);a=Math.min(a,Qt(c.x-t.x,c.z-t.z)*.8,h.t<7?h.d+4+h.t*.4:99)}let o=1e9;for(let c of s.obst)o=Math.min(o,Qt(c.x-t.x,c.z-t.z));let l=r-i.penAt;a>15-l*.3&&o>17-l*.3&&(t.spin=t.twa>0?-1:1,Math.abs(t.twa)>95*J&&(t.spin*=-1),t.acc=0,s.say("penStart",{b:t}))}if(t.spin){t.rudT=t.spin,t.easeT=.42,t.spT=0,i.cmd=t.h;return}}i.next-=e,(i.next<=0||i.cmd==null)&&(i.dt=.15,i.next=.13+s.r()*.04,gv(s,t));let n=Wt(i.cmd-t.h);t.rudT=V(n*2.7-t.w*.85,-1,1),t.easeT=i.ease||0,!t.started||t.ocs?t.spT=0:s.spinSet(t,null)}function uv(s,t,e){let i=t.ai,r=s.C;if(!i.park){let o=(t.x-r.cx)*Math.cos(r.ax)+(t.z-r.cz)*Math.sin(r.ax)>=0?1:-1,l=t.fin,c=r.W(o*(r.U*.62+46+l%3*15),r.U*(.25+.085*l));i.park=c}Qt(i.park[0]-t.x,i.park[1]-t.z)<16&&(t.gone=!0);let a=ke(i.park[0]-t.x,i.park[1]-t.z);if(Math.abs(Wt(a-t.twd))<we&&(a=t.twd+(Wt(a-t.twd)>=0?we:-we)),t.gone&&(a=t.twd-62*J),i.next-=e,i.next<=0){i.next=.2,Ad(s,t);let o=jh(s,t,a,0);i.cmd=o}t.rudT=V(Wt(i.cmd-t.h)*2.4-t.w*.8,-1,1),t.easeT=t.gone?.97:.3,t.spT=0}function Ad(s,t){let e=t._near||(t._near=[]);e.length=0;let i=s.t,r=t.ai;for(let n of s.boats){if(n===t||n.gone)continue;let a=n.x-t.x,o=n.z-t.z,l=Qt(a,o);if(l>62)continue;let c=(Bt(t.h)*t.v-Bt(n.h)*n.v)*a+(Gt(t.h)*t.v-Gt(n.h)*n.v)*o;if(l>20&&c<0||r.blind&&r.blind.o===n&&r.blind.t>i&&l>7)continue;let h=n._p;if(!h||h.t!==i){h=n._p=n._p||{x:new Float64Array(es),z:new Float64Array(es),h:new Float64Array(es)},h.t=i;let f=n.me&&!n.auto?n.h+V(n.w,-.8,.8)*.9:n.spin?n.h+n.spin*1.6:n.ai.cmd==null?n.h:n.ai.cmd;Rd(n,f,Math.max(0,n.v),h)}let d=s.role(t,n);e.push({o:n,d:l,give:d[0]===t||!!n.spin||n.ocs,r:n.spin?21:d[1],q:h})}return e}function Rd(s,t,e,i){let r=Wt(t-s.h),n=s.x,a=s.z,o=0;for(let l=0;l<es;l++){let c=Ar[l],h=(c+o)/2,d=s.h+V(r,-.6*h,.6*h);n+=Bt(d)*e*(c-o),a+=Gt(d)*e*(c-o),i.x[l]=n,i.z[l]=a,i.h[l]=s.h+V(r,-.6*c,.6*c),o=c}}var Vl=2.05,fv=1.62;function dv(s,t,e,i,r,n){let a=Bt(e)*Vl,o=Gt(e)*Vl,l=Bt(n)*Vl,c=Gt(n)*Vl,h=i-s,d=r-t,f=Qt(h+l-a,d+c-o);return f=Math.min(f,Qt(h+l+a,d+c+o),Qt(h-l-a,d-c-o),Qt(h-l+a,d-c+o)),f-fv*2}var Yh=null;function ba(s,t,e,i,r){let n=t.tws,a=Math.abs(Wt(t.twd-e)),o=Math.max(1.2,G(Math.max(0,t.v),Zh(n,a,t.sp>.5)*t.spd,.5))*(1-.6*i);Rd(t,e,o,on);let l=0,c=0;Yh=null;for(let h of t._near){let d=h.give||r,f=d?7.4:3.5,u=h.o.spin?5.5:d?h.r===11||h.r===18?1.9:3:1.35,g=0;for(let m=0;m<es&&Ar[m]<=f;m++){let p=dv(on.x[m],on.z[m],on.h[m],h.q.x[m],h.q.z[m],h.q.h[m]);if(p<u){let x=(u-p)/u;g+=x*x*(1.2-Ar[m]/9)*26}}h.o.gone&&(g*=1.2),g>c&&(c=g,Yh=h),l+=g}for(let h of s.obst){if(Qt(h.x-t.x,h.z-t.z)>40)continue;let f=h.k==="kerulo"?2.95:2.4;for(let u=0;u<7;u++){let g=on.x[u],m=on.z[u],p=Math.min(Qt(h.x-g,h.z-m),Qt(h.x-g-Bt(on.h[u])*3,h.z-m-Gt(on.h[u])*3),Qt(h.x-g+Bt(on.h[u])*2.6,h.z-m+Gt(on.h[u])*2.6));p<f&&(l+=(f-p)/f*30*(1.1-Ar[u]/7))}}for(let h of s.cb)if(Qt(h.x-t.x,h.z-t.z)<55)for(let f=0;f<es;f++)for(let u=-1;u<=1;u++){let g=Qt(h.x+Bt(h.h)*4.6*u-on.x[f],h.z+Gt(h.h)*4.6*u-on.z[f]);g<6.8&&(l+=(6.8-g)*14*(1.12-Ar[f]/9))}return l}function jh(s,t,e,i){let r=t.ai,n=s.t,a=Wt(e-t.twd),o=1e9,l=e,c=0,h=0;r.es=0;let d=ba(s,t,e,i),f=Yh;if(h=d,d<.02)return r.off=0,r.evade=null,r.evT=0,e;for(let u=0;u<Er.length;u++){let g=e+Er[u],m=Math.abs(Wt(g-t.twd)),p=u?ba(s,t,g,i):d;m<37*J&&(p+=14+(37*J-m)*40);let x=Math.abs(Er[u])/J;p+=x*.075+x*x*.0011,r.off&&Math.sign(Er[u])===Math.sign(r.off)&&(p-=.5),Math.abs(Er[u]-r.off)<.02&&(p-=.35),p<o&&(o=p,l=g,c=Er[u])}if(o>2.4)for(let u of[0,-18*J,18*J,-44*J,44*J]){let g=e+u;if(Math.abs(Wt(g-t.twd))<37*J)continue;let m=ba(s,t,g,.85)+3+Math.abs(u)*2;m<o&&(o=m,l=g,c=u,r.es=.85)}if(Math.abs(a)<62*J&&n-t.tackT>5&&n-t.gybeT>4&&!t.tacking){let u=t.twd+(t.side>0?we:-we),g=ba(s,t,u,i,!0)*1.6+4.6;g<o&&(o=g,l=u,c=0,r.tackH=t.side,r.hold=n+4.5)}return r.off=c,f&&!f.give&&(Math.abs(c)>11*J||r.es)&&!f.o.fin?(r.evade!==f.o&&(r.evade=f.o,r.evT=0),r.evT+=r.dt):(r.evade=null,r.evT=0),f&&f.give&&(r.blT||0)<n&&(r.blT=n+9,s.r()<(1-t.sk)*.3&&(r.blind={o:f.o,t:n+3.2})),l}function pv(s,t,e){let i=t*Math.sin(s),r=t*Math.cos(s);return[(r/Math.cos(e)-i/Math.sin(e))/2,(r/Math.cos(e)+i/Math.sin(e))/2]}var Rr={},Cr={};function Xh(s,t,e,i,r){let n=t.ai,a=s.t,o=Wt(e-t.twd),[l,c]=pv(o,i,we),h=t.side>0?l:c,d=t.side>0?c:l,f=t.twd-we,u=t.twd+we,g=t.side;if(n.hold>a)return g>0?f:u;let m=a-t.tackT,p=!1,x=1.5+n.err;if(h<x&&d>7)p=m>2.2;else if(m>8&&d>Math.max(18,.16*i)&&h>0){let y=Wt(t.twd-s.C.ax)/J*t.side,_=-1.75;_+=-y*.23,s.W.at(t.x+Bt(f)*48,t.z+Gt(f)*48,Rr),s.W.at(t.x+Bt(u)*48,t.z+Gt(u)*48,Cr),_+=(t.side>0?Cr.s-Rr.s:Rr.s-Cr.s)/s.W.spd*3.2,t.dirty<.87&&(_+=1.5),m<15&&(_-=(15-m)*.16),h<.2*(h+d)&&(_+=.7);let M=((t.x-s.C.cx)*Math.cos(s.C.ax)+(t.z-s.C.cz)*Math.sin(s.C.ax))/s.C.U,w=n.pref*.34*V(i/170,0,1);_+=(t.side>0?w-M:M-w)*2.1,_+=(s.r()-.5)*.8*(1.4-t.sk),p=_>0}if(p&&Math.abs(t.twa)<75*J){let y=g>0?u:f;ba(s,t,y,0,!0)<.5||h<-18?(g=-g,n.hold=a+3.6,n.err=s.r.r(-.5,1.5)+(1-t.sk)*s.r.r(-3,7)):n.wait=a}return g>0?f:u}function mv(s,t,e,i){let r=t.ai,n=s.t,a=t.twd+Math.PI,o=Wt(e-a),l=Math.PI-Pr;if(i<34)return e;let c=i*Math.sin(o),h=i*Math.cos(o),d=(h/Math.cos(l)-c/Math.sin(l))/2,f=(h/Math.cos(l)+c/Math.sin(l))/2,u=a-l,g=a+l,m=r.run||(Math.abs(Wt(t.h-u))<Math.abs(Wt(t.h-g))?-1:1),p=m<0?d:f,x=m<0?f:d,y=n-(r.runT||-99);return p<1&&x>5&&y>2?(m=-m,r.runT=n):y>13&&x>30&&p>12&&(s.W.at(t.x+Bt(u)*45,t.z+Gt(u)*45,Rr),s.W.at(t.x+Bt(g)*45,t.z+Gt(g)*45,Cr),(m<0?Cr.s-Rr.s:Rr.s-Cr.s)/s.W.spd*3+(t.dirty<.88?1.4:0)-1.5+(s.r()-.5)*.8>0&&(m=-m,r.runT=n)),r.run=m,m<0?u:g}function gv(s,t){let e=t.ai,i=s.C,r=s.t;Ad(s,t);let n,a=0;if(!t.started){let u=-s.lineV(t,4),g=u/Math.cos(we),m=Zh(t.tws,we,!1)*t.spd,p=(Math.max(0,g)+(m-Math.max(0,t.v))*2.2)/m,x=t.x*Math.cos(i.ax)+t.z*Math.sin(i.ax);if(r<0){let y=-r+e.late*.55-p;n=t.twd-we;let _=x-Math.tan(we)*Math.max(0,u),M=e.slot-_;n+=V(M*.014,-.42,.07),y>.25&&(a=V(y/2.4,0,1)),u<1.2&&(n=t.twd-80*J,a=1),u<8&&r<-2.5&&(a=1),t.v<.9&&a>.6&&(a=.62)}else if(t.ocs){let y=i.start,_=ke(-y.dx,-y.dz);n=_-.35*t.side,a=0,u>-6&&(n=_)}else{let y=i.L*i.L,_=i.start,M=V(((t.x-_.a.x)*(_.b.x-_.a.x)+(t.z-_.a.z)*(_.b.z-_.a.z))/y,.1,.9),w=G(_.a.x,_.b.x,M)+_.dx*6,b=G(_.a.z,_.b.z,M)+_.dz*6,v=ke(w-t.x,b-t.z);n=Math.abs(Wt(v-t.twd))<we?Xh(s,t,v,Qt(w-t.x,b-t.z),null):v}e.cmd=jh(s,t,n,a),e.ease=Math.max(a,e.es);return}let o=i.route[t.leg];if(!o){e.cmd=t.h;return}o.gate&&e.gate==null&&(e.gate=s.r()<.5?.3:.7),o.gate||(e.gate=null);let l=e.rr;if(o.m){let u=Qt(o.x-t.x,o.z-t.z);if(u<46){let g=0;for(let m of t._near)m.o.leg===t.leg&&m.give&&Qt(o.x-m.o.x,o.z-m.o.z)<u+1.5&&g++;e.rrx=G(e.rrx||0,Math.min(3,g)*3.1,.12)}else e.rrx=0;l+=e.rrx}let c=Kh(s,t,o,l),h=c.h!=null?c.h:ke(c.x-t.x,c.z-t.z),d=Math.max(3,Qt(c.x-t.x,c.z-t.z)),f=Math.abs(Wt(h-t.twd));if(c.arc)if(f<we)if(t.st===1){let u=Wt(h-t.twd)<0?1:-1;n=Math.abs(t.twa)<90*J||r-t.tackT<4?t.twd-t.side*we:t.twd-u*we,(t.x-o.x)*o.d2[0]+(t.z-o.z)*o.d2[1]<0&&Qt(t.x-o.x,t.z-o.z)>l*1.9&&r-t.tackT>3&&(n=t.twd+t.side*we)}else n=Xh(s,t,ke(o.x+o.n1[0]*l-t.x+o.d1[0]*3,o.z+o.n1[1]*l-t.z+o.d1[1]*3),Math.max(4,Qt(o.x+o.n1[0]*l-t.x,o.z+o.n1[1]*l-t.z)),o);else n=h;else f<we?n=Xh(s,t,h,d,o):f>Pr?n=mv(s,t,h,d):(n=h+(f<100*J?2.6*J*-t.side*-1:0),e.run=0);e.cmd=jh(s,t,n,0),e.ease=e.es}var Pd=[[0,-.12],[20,0],[28,.16],[34,.42],[39,.68],[43,.81],[48,.87],[58,.93],[75,.98],[92,1],[112,1],[130,.93],[150,.8],[166,.71],[180,.66]],Id=[[70,.5],[84,.8],[95,1],[106,1.09],[120,1.16],[136,1.15],[150,1.07],[165,.97],[180,.87]],we=44*J,Pr=157*J,Ld=s=>7*Math.pow(V(s,3,30)/12,.52),tu=1.03,Gl=8.1,Ir=1.18,Jh=24,Zh=(s,t,e)=>Ld(s)*Math.max(Mi(Pd,t/J),e?Mi(Id,t/J):0),Qh=class{constructor(t,e){Object.assign(this,{i:t,n:"",me:!1,sk:1,spd:1,x:0,z:0,h:0,v:0,w:0,rud:0,rudT:0,ease:0,easeT:0,heel:0,bx:0,bz:0,tws:10,twd:0,twa:1,awa:1,aws:10,g:0,side:1,boom:.2,sp:0,spT:0,spH:0,leg:0,st:0,started:!1,ocs:!1,fin:0,pl:0,pen:0,pens:[],acc:0,accT:0,spin:0,tacking:0,tackT:-99,gybeT:-99,hist:[],hitT:-99,dirty:1,dist:0,vis:{}},e||{}),this.ai={des:0,off:0,next:0,side:0,lane:0,err:0,mode:""}}},Wl=class{constructor(t){this.o=t,this.P=t.place,this.lv=t.level||"sz";let e=t.boats.length;this.C=Bl(t.place,e),this.r=Nl((t.seed||1)*7919+t.place.i*131);let i=this.C,r=t.place;this.W=new Hl({kn:r.kn,dir:i.ax,sh:r.sh*J,gust:r.g,box:i.box,seed:(t.seed||1)*31+r.i}),this.t=-(t.prep||30),this.prep=t.prep||30,this.ev=[],this.nf=0,this.zone=new Map,this.cool=new Map,this.over=!1,this.first=0,this.log=[],this.marks=i.marks.map(h=>({...h,ox:h.x,oz:h.z,vx:0,vz:0,hit:0})),this.sm=[{...i.start.a,ox:i.start.a.x,oz:i.start.a.z,vx:0,vz:0,hit:0,k:"rajt"},{...i.finish.a,ox:i.finish.a.x,oz:i.finish.a.z,vx:0,vz:0,hit:0,k:"cel"}],i.route.forEach(h=>{h.m&&(h.mk=this.marks[h.m.i]),h.gate&&(h.gk=h.gate.map(d=>this.marks[d.i]))});let n=Math.cos(i.ax),a=Math.sin(i.ax);this.rc={x:i.start.b.x+n*3.6,z:i.start.b.z+a*3.6,h:i.ax,L:5.6,r:2.2};{let h=i.finish,d=Qt(h.b.x-h.a.x,h.b.z-h.a.z),f=(h.b.x-h.a.x)/d,u=(h.b.z-h.a.z)/d,g=Math.abs(f*Bt(i.ax)+u*Gt(i.ax)),m=G(4.6,8.5,g);this.fc={x:h.b.x+f*m,z:h.b.z+u*m,h:i.ax,L:5.6,r:2.2}}this.cb=[this.rc,this.fc],this.obst=[...this.marks,...this.sm];let o=[];for(let h=0;h<e;h++)o.push(-i.L/2+9+(i.L-18)*(h+.5)/e);let l=t.boats.findIndex(h=>h.me),c=[...Array(e).keys()].filter(h=>h!==l);for(let h=c.length-1;h>0;h--){let d=this.r.i(h+1);[c[h],c[d]]=[c[d],c[h]]}l>=0&&c.splice(Math.round(e*.58),0,l),this.boats=t.boats.map((h,d)=>new Qh(d,h)),c.forEach((h,d)=>{let f=this.boats[h],u=f.ai,g=i.ax-we,m=(d%2?78:96)+this.r.r(-4,4),p=o[d]+Math.sin(we)*m,x=-Math.cos(we)*m,y=i.W(p,x);u.slot=o[d],u.late=this.r.r(.15,.5)+(1-f.sk)*this.r.r(.4,2.2),f.x=y[0],f.z=y[1],f.h=g,f.v=2.6,f.twa=we,f.side=1,u.des=g,u.pref=this.r.pick([-1,-.4,.2,.7,1])*this.r.r(.4,1),u.rr=5.5+this.r.r(0,1.5),u.next=this.r.r(0,.15),u.seed=this.r.r(0,100),u.bold=this.r()}),this.me=l>=0?this.boats[l]:null,this._w={};for(let h of this.boats)this.wind(h,0)}say(t,e){let i=Object.assign({k:t,t:this.t},e);return this.ev.push(i),i}wind(t,e){let i=this.W.at(t.x,t.z,this._w),r=Td(t,this.boats,this.W);t.dirty=e?ge(t.dirty,r,2.2,e):r,t.g=i.g,t.tws=i.s*t.dirty,t.twd=i.d}step(t,e){if(this.over)return;let i=this.C;this.t+=t,this.W.step(t);let r=this.t;if(r>=0&&r-t<0){this.say("start");for(let n of this.boats)this.lineV(n,4)>0&&(n.ocs=!0,this.lv==="v"?this.say("ocs",{b:n}):(n.ocs=!1,n.slow=r+3.5,n.me&&this.say("early",{b:n})))}for(let n of this.boats)this.wind(n,t),!n.me||n.auto?Ed(this,n,t):(n.rudT=V(e&&e.rud||0,-1,1),n.easeT=e&&e.ease||0,this.spinSet(n,e?e.spin:null)),this.move(n,t);this.contacts(t),r>-2&&this.rules(t);for(let n of this.boats)this.progress(n,t);for(let n of this.obst)n.vx+=((n.ox-n.x)*1.1-n.vx*1.4)*t,n.vz+=((n.oz-n.z)*1.1-n.vz*1.4)*t,n.x+=n.vx*t,n.z+=n.vz*t,n.hit=Math.max(0,n.hit-t);this.places()}spinSet(t,e){if(t.fin&&t.finT+5<this.t){t.spT=0;return}let i=Math.abs(t.twa)/J;if(e===!0){t.spT=i>62?1:0;return}if(e===!1){t.spT=0;return}let r=xv(this,t),n=t.spT;t.started?i>104&&t.spin===0?(t.spOn=(t.spOn||0)+1,t.spOn>26&&(n=1)):t.spOn=0:n=0,i<88&&(n=0),r&&r.twaN<78*J&&Qt(r.x-t.x,r.z-t.z)<30&&(n=0),t.pen&&t.spin&&(n=0),t.spT=n}move(t,e){let i=this.t;t.rud=Pi(t.rud,t.rudT,e*4.6),t.ease=Pi(t.ease,t.easeT,e*2.4);let r=t.twa;t.twa=Wt(t.twd-t.h);let n=Math.abs(t.twa)/J,a=t.twa>=0?1:-1;a!==t.side&&(n<100?(t.side=a,t.tacking=1,t.tackT=i):n<173&&(t.side=a,t.gybeT=i)),t.tacking&&n>38&&(t.tacking=0),t.sp=Pi(t.sp,t.spT,e/(t.spT>t.sp?2.8:2.4));let o=It(.62,1,t.sp)*It(74,92,n),l=Mi(Pd,n);o>0&&(l=G(l,Math.max(l*.9,Mi(Id,n)),o)),t.sp>.5&&n<80&&(l*=.72);let c=Ld(t.tws)*l*t.spd*(1-.84*t.ease)*(1-.3*Math.abs(t.w)/.85);t.slow>i&&(c*=.3),t.fin&&(c*=.5),t.out&&(c*=.8),t.me&&this.lv==="sz"&&n<34&&(c=Math.max(c,.6)),t.v+=(c-t.v)*(c>t.v?.36:n<34?.3:.55)*e,t.v<-.7&&(t.v=-.7);let h=.84*V(.34+Math.abs(t.v)/5.2,.34,1)*(t.spin?1.12:1),d=t.rud*h;n<30&&t.v<1.5&&Math.abs(t.rud)<.15&&!t.spin&&(d=-(t.twa>=0?1:-1)*.22),t.w+=(d-t.w)*Math.min(1,e*5.5),t.h=Wt(t.h+t.w*e);let f=(n>25&&n<100?3.4*J*(1-n/110):0)*-t.side,u=t.h+f*1;t.x+=Bt(u)*t.v*e+t.bx*e,t.z+=Gt(u)*t.v*e+t.bz*e,t.bx*=Math.exp(-1.9*e),t.bz*=Math.exp(-1.9*e),t.dist+=Math.abs(t.v)*e;let g=Bt(t.twa)*t.tws,m=Math.cos(t.twa)*t.tws+t.v*tu;t.aws=Qt(g,m),t.awa=Math.atan2(g,m);let p=Math.abs(t.awa)/J,x=t.side*-1*(1-.8*t.ease)*V((t.aws-3)/17,0,1.25)*(n<100?It(16,42,n)*(1-.55*It(60,105,n))*27:5)*J*(1-Math.min(1,Math.abs(t.w)*.25));t.heel=ge(t.heel,x,2.6,e);let y=V((p-21)*.93,5,80)*J*(1-t.ease*0)+t.ease*22*J;t.boom=ge(t.boom,t.side*y,i-t.gybeT<1.6?6.5:3.6,e),Math.abs(t.w)>.14?(t.acc*t.w<0&&Math.abs(t.acc)>.5&&(t.acc=0),t.acc+=t.w*e,t.accT=i):i-t.accT>1.3&&(t.acc=0),t.pen>0&&Math.abs(t.acc)>_e*.985&&(t.pen--,t.acc=0,t.spin=0,t.penEnd=i,this.say("penDone",{b:t,left:t.pen})),(t._hT||0)<i&&(t._hT=i+.2,t.hist.push([i,t.h,t.x,t.z]),t.hist.length>12&&t.hist.shift())}hOld(t,e){let i=t.hist;for(let r=i.length-1;r>=0;r--)if(this.t-i[r][0]>=e)return i[r][1];return i.length?i[0][1]:t.h}lineV(t,e){let i=this.C.start;return(t.x+Bt(t.h)*e-(i.a.x+i.b.x)/2)*i.dx+(t.z+Gt(t.h)*e-(i.a.z+i.b.z)/2)*i.dz}crossSeg(t,e,i,r,n){let a=(m,p)=>(m-n.a.x)*n.dx+(p-n.a.z)*n.dz,o=a(t,e),l=a(i,r);if(o*l>0||o===l)return 0;let c=o/(o-l),h=G(t,i,c),d=G(e,r,c),f=n.b.x-n.a.x,u=n.b.z-n.a.z,g=((h-n.a.x)*f+(d-n.a.z)*u)/(f*f+u*u);return g<0||g>1?0:l>o?1:-1}progress(t,e){let i=this.t,r=this.C,n=3.9,a=t.x+Bt(t.h)*n,o=t.z+Gt(t.h)*n,l=t.px==null?a:t.px,c=t.px==null?o:t.pz;t.px=a,t.pz=o;let h=t.qx,d=t.qz;if(t.cx=h,t.cz=d,t.qx=t.x,t.qz=t.z,t.fin||i<0)return;if(t.ocs&&this.lineV(t,4)<-.2&&(t.ocs=!1,this.lv==="v"&&this.say("ocsOk",{b:t})),!t.started){(!t.ocs&&this.crossSeg(l,c,a,o,r.start)>0||this.lv==="sz"&&!t.ocs&&i<1&&this.lineV(t,4)>0)&&(t.started=!0,t.startT=i,t.leg=0,t.st=0,this.say("cross",{b:t}));return}let f=r.route[t.leg];if(f)if(f.m){let u=ke(t.x-f.x,t.z-f.z);t.swl!==t.leg?(t.swl=t.leg,t.sw=Wt(u-ke(-f.d1[0],-f.d1[1])),t.wrong=!1):t.sw+=Wt(u-t.sa),t.sa=u;let g=-t.sw*f.s,m=Math.PI/2+f.turnOk;t.st=g>=Math.PI/2?1:0,g<-Math.PI/2&&!t.wrong?(t.wrong=!0,this.say("wrong",{b:t,m:f.m})):g>0&&(t.wrong=!1),g>=m&&this.nextLeg(t)}else if(f.gate){let u={a:f.gate[0],b:f.gate[1],dx:f.d1[0],dz:f.d1[1]},g=t.cx==null?t.x:t.cx,m=t.cx==null?t.z:t.cz;this.crossSeg(g,m,t.x,t.z,u)>0&&this.nextLeg(t)}else f.fin&&this.crossSeg(l,c,a,o,r.finish)>0&&(t.pen>0&&this.lv==="v"?(t.fpT||-9)<i-4&&(t.fpT=i,this.say("finPen",{b:t})):(t.fin=++this.nf,t.finT=i,t.pl=t.fin,this.first||(this.first=i),this.say("finish",{b:t,pl:t.fin}),this.nf===this.boats.length&&(this.over=!0,this.say("over"))))}nextLeg(t){t.leg++,t.st=0,t.legT=this.t,this.say("round",{b:t,leg:t.leg})}remain(t){let e=this.C;if(t.fin)return-1e5+t.fin;let i=e.route[t.leg],r;t.started?(r=Qt(i.x-t.x,i.z-t.z),i.m&&t.st===1&&(r=Math.min(r,6)*.5)):r=e.route[0].len+Math.max(0,-this.lineV(t,0))+5;for(let n=t.leg+1;n<e.route.length;n++)r+=e.route[n].len;return r+(t.ocs?120:0)}places(){let t=this.boats.slice();for(let e of t)e.rem=this.remain(e);t.sort((e,i)=>e.rem-i.rem),t.forEach((e,i)=>{e.fin||(e.pl=i+1)}),this.ord=t}contacts(t){let e=this.boats,i=this.t,r=Gl/2-Ir;for(let n=0;n<e.length;n++){let a=e[n],o=Bt(a.h)*r,l=Gt(a.h)*r;if(!a.gone){for(let c=n+1;c<e.length;c++){let h=e[c];if(h.gone)continue;let d=h.x-a.x,f=h.z-a.z;if(d*d+f*f>90)continue;let u=Bt(h.h)*r,g=Gt(h.h)*r,m=kl(a.x-o,a.z-l,a.x+o,a.z+l,h.x-u,h.z-g,h.x+u,h.z+g),p=m[0]-Ir*2;if(p>0)continue;let x=m[1],y=m[2],_=-p,M=(a.me,.5);a.x-=x*_*M,a.z-=y*_*M,h.x+=x*_*(1-M),h.z+=y*_*(1-M);let w=[Bt(a.h)*a.v+a.bx,Gt(a.h)*a.v+a.bz],b=[Bt(h.h)*h.v+h.bx,Gt(h.h)*h.v+h.bz],v=(w[0]-b[0])*x+(w[1]-b[1])*y;if(v>0){let A=v*.62;a.bx-=x*A,a.bz-=y*A,h.bx+=x*A,h.bz+=y*A;let T=Math.abs(x*Bt(a.h)+y*Gt(a.h)),I=Math.abs(x*Bt(h.h)+y*Gt(h.h));a.v*=1-V(v*.05,0,.3)*(.35+T),h.v*=1-V(v*.05,0,.3)*(.35+I);let E=(m[3]-.5)*2,P=(m[4]-.5)*2,z=V(v*.05,0,.3);a.w+=z*E*Math.sign(x*Math.cos(a.h)+y*Math.sin(a.h)||1)*-1,h.w+=z*P*Math.sign(x*Math.cos(h.h)+y*Math.sin(h.h)||1)}let S=n*64+c;(this.cool.get(S)||-9)<i-2.2&&(this.cool.set(S,i),this.say("bump",{a,b:h,f:Math.max(0,v),x:(a.x+h.x)/2,z:(a.z+h.z)/2}),this.touch(a,h))}for(let c of this.obst){let h=c.x-a.x,d=c.z-a.z;if(h*h+d*d>40)continue;let f=c.k==="kerulo"?.95:.55,u=V((h*Bt(a.h)+d*Gt(a.h))/r,-1,1),g=a.x+o*u,m=a.z+l*u,p=c.x-g,x=c.z-m,y=Qt(p,x)||.01,_=y-Ir-f;if(_>0)continue;p/=y,x/=y,c.x+=p*-_,c.z+=x*-_;let M=Bt(a.h)*a.v*p+Gt(a.h)*a.v*x;M>0&&(c.vx+=p*M*.7,c.vz+=x*M*.7,a.v*=1-V(M*.035,0,.16)),c.hit<=0&&(this.say("markHit",{b:a,m:c}),this.lv==="v"&&i>0&&!a.fin&&(a.mkT||-9)<i-5&&(a.mkT=i,this.foul(a,null,31,"jel"))),c.hit=2.4}for(let c of this.cb){let h=Bt(c.h)*c.L,d=Gt(c.h)*c.L,f=c.x-a.x,u=c.z-a.z;if(f*f+u*u<200){let g=kl(a.x-o,a.z-l,a.x+o,a.z+l,c.x-h,c.z-d,c.x+h,c.z+d),m=g[0]-Ir-c.r;if(m<0){a.x+=g[1]*m,a.z+=g[2]*m;let p=Bt(a.h)*a.v*g[1]+Gt(a.h)*a.v*g[2];p>0&&(a.bx-=g[1]*p*.8,a.bz-=g[2]*p*.8,a.v*=1-V(p*.05,0,.3)),(a.rcT||-9)<i-4&&(a.rcT=i,this.say("rcHit",{b:a,f:p}),this.lv==="v"&&i>0&&!a.fin&&this.foul(a,null,31,"zsuri"))}}}}}}overlap(t,e){let i=(e.x-t.x)*Bt(t.h)+(e.z-t.z)*Gt(t.h),r=(t.x-e.x)*Bt(e.h)+(t.z-e.z)*Gt(e.h);return Math.abs(i)<Gl&&Math.abs(r)<Gl?0:i<0?-1:1}role(t,e){if(!!t.fin!=!!e.fin)return t.fin?[t,23]:[e,23];if(!!t.spin!=!!e.spin)return t.spin?[t,21]:[e,21];if(this.t>0&&!!t.ocs!=!!e.ocs)return t.ocs?[t,21]:[e,21];if(!!t.tacking!=!!e.tacking)return t.tacking?[t,13]:[e,13];let i=this.zone.get(t.i<e.i?t.i*64+e.i:e.i*64+t.i);if(i)return[this.boats[i.g],18];let r=t.side,n=e.side;if(r!==n)return r<0?[t,10]:[e,10];let a=this.overlap(t,e);if(a===0){let o=Bt(this.W.dir),l=Gt(this.W.dir);return(t.x-e.x)*o+(t.z-e.z)*l>0?[t,11]:[e,11]}return a<0?[e,12]:[t,12]}zones(){let t=this.boats,e=this.C;for(let i=0;i<t.length;i++)for(let r=i+1;r<t.length;r++){let n=t[i],a=t[r],o=i*64+r,l=this.zone.get(o);if(l){let g=t[l.i],m=l.q;(g.leg!==l.leg||g.fin||Qt(g.x-m.x,g.z-m.z)>Jh+6)&&this.zone.delete(o);continue}if(n.leg!==a.leg||!n.started||!a.started||n.fin||a.fin)continue;let c=e.route[n.leg];if(!c||!c.m)continue;let h=Qt(n.x-c.x,n.z-c.z),d=Qt(a.x-c.x,a.z-c.z);if(Math.min(h,d)>Jh||Math.max(h,d)>Jh+14||c.twa<48*J&&n.side!==a.side)continue;let f=this.overlap(n,a),u=f===0?h<d?n:a:f<0?n:a;this.zone.set(o,{i:u.i,g:u===n?a.i:n.i,leg:n.leg,q:c})}}touch(t,e){if(this.lv!=="v"||this.t<0&&this.t<-1||t.fin&&e.fin)return;let[i,r]=this.role(t,e),n=i===t?e:t,a=Wt(n.h-this.hOld(n,1.3)),o=Wt(ke(i.x-n.x,i.z-n.z)-this.hOld(n,1.3));if(r!==13&&r!==21&&Math.abs(a)>26*J&&a*o>0){this.t-Math.max(n.tackT,n.gybeT)<2.2?this.foul(n,i,15,"hely"):this.foul(n,i,16,"irany");return}this.foul(i,n,r,"ütközés")}foul(t,e,i,r){let n=this.t;if(this.lv!=="v"||t.fin||(t.foulT||-9)>n-6.5||i===31&&(t.pen>0||t.spin||(t.penEnd||-9)>n-4))return;t.foulT=n,t.pen++;let a={t:n,rule:i,why:r,vic:e,off:t,side:t.side,vside:e?e.side:0};t.pens.push(a),t.ai.penAt=n+1.6+this.r()*2,this.say("foul",a)}rules(t){if(this._rz=(this._rz||0)-t,this._rz>0)return;this._rz=.12,this.zones();let e=this.boats,i=this.t;for(let r=0;r<e.length;r++)for(let n=r+1;n<e.length;n++){let a=e[r],o=e[n];if(a.fin||o.fin)continue;let l=o.x-a.x,c=o.z-a.z,h=Qt(l,c);if(h>52)continue;let[d,f]=this.role(a,o),u=d===a?o:a,g=this.cpa(d,u),m=4096+r*64+n;g.t>.2&&g.t<5.2&&g.d<2.6&&(d.me||u.me)&&(this.cool.get(m)||-9)<i-7&&(this.cool.set(m,i),this.say("hail",{from:u,to:d,rule:f,eta:g.t})),this.lv==="v"&&i>0&&!u.me&&u.ai.evade===d&&u.ai.evT>.45&&g.t<1.9&&g.d<.7&&h<13&&(u.ai.evT=0,(d.me||this.r()<.07)&&this.foul(d,u,f,"kitérés"))}}cpa(t,e){let i=Bt(e.h)*e.v-Bt(t.h)*t.v,r=Gt(e.h)*e.v-Gt(t.h)*t.v,n=e.x-t.x,a=e.z-t.z,o=i*i+r*r,l=o>.02?V(-(n*i+a*r)/o,0,9):0,c=Gl/2-Ir,h=n+i*l,d=a+r*l,f=kl(-Bt(t.h)*c,-Gt(t.h)*c,Bt(t.h)*c,Gt(t.h)*c,h-Bt(e.h)*c,d-Gt(e.h)*c,h+Bt(e.h)*c,d+Gt(e.h)*c);return{t:l,d:f[0]-Ir*2}}nav(t){let e=this.C,i=this.t,r,n,a=null;if(t.started){a=e.route[Math.min(t.leg,e.route.length-1)];let c=Kh(this,t,a,5.5);if(r=c.x,n=c.z,c.h!=null)return{q:a,x:r,z:n,h:t.h,brg:c.h,rec:Cd(this,t,c.h),d:Qt(a.x-t.x,a.z-t.z),arc:!0}}else{let c=e.start;if(t.ocs){let h=V(((t.x-c.a.x)*(c.b.x-c.a.x)+(t.z-c.a.z)*(c.b.z-c.a.z))/(e.L*e.L),.1,.9);r=G(c.a.x,c.b.x,h)-c.dx*14,n=G(c.a.z,c.b.z,h)-c.dz*14}else{let h=V(((t.x-c.a.x)*(c.b.x-c.a.x)+(t.z-c.a.z)*(c.b.z-c.a.z))/(e.L*e.L),.12,.88);r=G(c.a.x,c.b.x,h),n=G(c.a.z,c.b.z,h)}}let o=ke(r-t.x,n-t.z),l=Qt(r-t.x,n-t.z);return{q:a,x:r,z:n,brg:o,rec:Cd(this,t,o),d:l}}finishAll(t){let e=0,i=this.me;for(i&&!i.fin&&(i.dnf=!0,i.fin=99,i.finT=this.t,i.gone=!0,i.pl=this.boats.length);!this.over&&e<(t||420)*20&&(this.step(1/20,null),e++,!(i&&i.dnf&&this.nf>=this.boats.length-1||this.first&&this.t>this.first+420)););if(!this.over){for(let r of this.ord)r.fin||(r.fin=++this.nf,r.finT=this.t,r.dnf=!0,r.pl=r.fin);this.over=!0}i&&i.dnf&&(i.fin=i.pl=this.boats.length)}};function xv(s,t){let e=s.C.route[t.leg],i=s.C.route[t.leg+1];return e?(e.twaN==null&&(e.twaN=i?i.twa:0),e):null}function Kh(s,t,e,i){if(e.fin){let f=s.C.finish,u=f.b.x-f.a.x,g=f.b.z-f.a.z,m=V(((t.x-f.a.x)*u+(t.z-f.a.z)*g)/(u*u+g*g),.16,.84),p=(t.x-f.a.x)*f.dx+(t.z-f.a.z)*f.dz>0,x=f.a.x+u*m,y=f.a.z+g*m;if(p){let _=m<.5?-1:1,M=_<0?f.a:f.b,w=Qt(u,g);return{x:M.x+u/w*_*9-f.dx*16,z:M.z+g/w*_*9-f.dz*16}}return{x:x+f.dx*10,z:y+f.dz*10}}if(e.gate){let[f,u]=e.gate,g=t.ai.gate==null?.5:t.ai.gate;return(t.x-e.x)*e.d1[0]+(t.z-e.z)*e.d1[1]>1?{x:f.x-e.d1[0]*20-(u.x-f.x)*.5,z:f.z-e.d1[1]*20-(u.z-f.z)*.5}:{x:G(f.x,u.x,g)+e.d1[0]*8,z:G(f.z,u.z,g)+e.d1[1]*8}}let r=e.x-t.x,n=e.z-t.z,a=Qt(r,n),o=ke(r,n),l=e.s,c=-(r*e.d1[0]+n*e.d1[1]),h=-r*e.n1[0]+-n*e.n1[1];if(t.st===0&&c>0&&h<0)return{x:e.x-e.d1[0]*14+e.n1[0]*12,z:e.z-e.d1[1]*14+e.n1[1]*12,back:!0};if(t.st===1&&a>i*1.7){let f=ke(-r,-n)-l*65*J;return{x:e.x+Bt(f)*i,z:e.z+Gt(f)*i}}if(t.st===1||a<i*1.45){let f=l*-n/a,u=l*r/a,g=ke(f,u);if(g+=-l*V((a-i)*.13,-.75,.95),t.st===0&&a>i){let m=o+l*Math.asin(V(i/a,0,1));g=m+Wt(g-m)*.45}return{x:e.x,z:e.z,h:g,arc:!0}}let d=o+l*Math.asin(V(i/a,0,1));return{x:t.x+Bt(d)*a,z:t.z+Gt(d)*a}}function Cd(s,t,e){let i=Wt(e-t.twd);if(Math.abs(i)<we){let n=t.twa>=0?-1:1,a=Math.abs(i)<14*J?n:i>=0?1:-1;return t.twd+a*we}return e}var ql=[{n:"Zephyr",k:"Kapitány",hull:"#f6f7f8",s1:"#12295c",s2:"#d3202c",main:"#c8141f",mb:"#ffffff",jib:"#f7f7f4",spin:["#ffffff","#d3202c","#12295c"],num:"HUN 27",c:"#ff4a3d"},{n:"Kék Fecske",k:"Nóra",hull:"#1a4d9c",s1:"#ffffff",s2:"#7fc4ff",main:"#f6f7f9",mb:"#1a4d9c",jib:"#f4f5f7",spin:["#1f63c4","#ffffff","#7fc4ff"],num:"HUN 7",c:"#3f8cff"},{n:"Sárga Szél",k:"Bence",hull:"#f7c326",s1:"#1c1c1c",s2:"#ffffff",main:"#fbfaf4",mb:"#f2b21e",jib:"#f8f7f0",spin:["#f8c21c","#1c1c1c","#ffffff"],num:"HUN 21",c:"#ffd21f"},{n:"Smaragd",k:"Luca",hull:"#0f6b45",s1:"#f3d36b",s2:"#ffffff",main:"#f5f7f4",mb:"#0f7a4e",jib:"#f4f6f3",spin:["#17935c","#fff3a0","#0c5a39"],num:"HUN 3",c:"#35c97e"},{n:"Narancs Villám",k:"Áron",hull:"#f5f5f3",s1:"#f07a1a",s2:"#2a2a2a",main:"#faf8f5",mb:"#f07a1a",jib:"#f6f4f0",spin:["#f58220","#ffffff","#ffb65c"],num:"HUN 44",c:"#ff9130"},{n:"Lila Köd",k:"Zsófi",hull:"#5b2d91",s1:"#ffffff",s2:"#d9b3ff",main:"#f7f5fa",mb:"#6c37ab",jib:"#f5f3f8",spin:["#7a3fb8","#f3d9ff","#4d2180"],num:"HUN 12",c:"#b07aff"},{n:"Türkiz Hullám",k:"Máté",hull:"#e9f6f6",s1:"#0fa3a3",s2:"#0b4f6c",main:"#f6faf9",mb:"#11a7a7",jib:"#f3f8f7",spin:["#12b5b0","#ffffff","#0b4f6c"],num:"HUN 58",c:"#24d4cf"},{n:"Fekete Gyöngy",k:"Réka",hull:"#17191d",s1:"#c9a24a",s2:"#c9a24a",main:"#3a3d43",mb:"#d9b45c",jib:"#4a4d54",spin:["#1b1d22","#d9b45c","#3a3d43"],num:"HUN 13",c:"#d9b45c"},{n:"Rózsaszín Flamingó",k:"Dóri",hull:"#fdf3f6",s1:"#ff5c9a",s2:"#ffc2d9",main:"#fdf6f8",mb:"#ff5c9a",jib:"#faf3f6",spin:["#ff5c9a","#ffffff","#ffb3d0"],num:"HUN 88",c:"#ff7db0"},{n:"Viharmadár",k:"Gergő",hull:"#5d6a78",s1:"#d7263d",s2:"#ffffff",main:"#e9ecef",mb:"#5d6a78",jib:"#e6e9ec",spin:["#6b7a8a","#d7263d","#dfe5ea"],num:"HUN 99",c:"#a9bccf"},{n:"Nádirigó",k:"Panna",hull:"#f4efe2",s1:"#7a5230",s2:"#3f7d3a",main:"#f6f1e4",mb:"#8a5a32",jib:"#f3eee1",spin:["#4c8f45","#f4e3b2","#8a5a32"],num:"HUN 5",c:"#b98a55"},{n:"Ezüst Hal",k:"Ádám",hull:"#c9d1d8",s1:"#0a6fb5",s2:"#0a2f55",main:"#f1f4f6",mb:"#0a6fb5",jib:"#eef1f3",spin:["#b9c6d1","#0a6fb5","#ffffff"],num:"HUN 32",c:"#cfe0ee"},{n:"Aranyhíd",k:"Levente",hull:"#0b2347",s1:"#ffcf5c",s2:"#ff8a3d",main:"#f8f5ec",mb:"#ffb52e",jib:"#f6f3ea",spin:["#ffcf5c","#ff7a3d","#0b2347"],num:"HUN 61",c:"#ffbf47"},{n:"Kormorán",k:"Hanna",hull:"#24424a",s1:"#e8f1f2",s2:"#ff6b35",main:"#eef3f3",mb:"#24424a",jib:"#ebf0f0",spin:["#2d5761","#ff6b35","#e8f1f2"],num:"HUN 17",c:"#5fa8b8"},{n:"Cseresznye",k:"Soma",hull:"#9e1235",s1:"#ffffff",s2:"#ffb3c1",main:"#fbf5f6",mb:"#9e1235",jib:"#f8f2f3",spin:["#b5123c","#ffffff","#ff8fa3"],num:"HUN 70",c:"#e0406a"},{n:"Zöld Sárkány",k:"Vera",hull:"#7cb518",s1:"#1f3d0c",s2:"#ffffff",main:"#f8faf3",mb:"#7cb518",jib:"#f5f7f0",spin:["#8ac926","#1f3d0c","#eaffc2"],num:"HUN 24",c:"#a4e02f"}];var ln=`
#ifndef PI
#define PI 3.14159265
#endif
float sat(float x){return clamp(x,0.,1.);} vec3 sat3(vec3 x){return clamp(x,0.,1.);}
float hash12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 eqUV(vec3 d){return vec2(atan(d.x,-d.z)/(2.*PI)+.5,.5+asin(clamp(d.y,-1.,1.))/PI);}
`,eu=`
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
`;var vv=s=>[1,3,5].map(t=>{let e=parseInt(s.slice(t,t+2),16)/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}),$l=[[0,"#050d24","#0a1a42","#15305f","#15305f","#a9c0ff",.25,"#1c3060","#132a55",0,1,"#101b38"],[4.4,"#040a1e","#0a1838","#1a2f5c","#23305c","#9db8ff",.13,"#152649","#14274e",.1,1,"#0e1830"],[5.1,"#14264f","#3c4f80","#c98a7c","#ff9a5c","#ffb48a",.1,"#4a5a86","#8a7f98",.75,.55,"#4c4c62"],[5.7,"#2c5290","#7e9cc4","#ffc49a","#ffa055","#ffa868",.95,"#7f95bd","#d9b6a4",1,.1,"#d8a68c"],[6.6,"#2f69ae","#86b3dc","#ffdcb4","#ffc887","#ffce98",2.1,"#93b2da","#e2cfbc",.8,0,"#f4d0ab"],[8.2,"#2a6fc0","#76b0e6","#d8e9f2","#fff0d2","#ffe9cf",2.8,"#9cc0ea","#cfe1ee",.4,0,"#fbeedd"],[11,"#1f66bd","#5ea3e4","#c2e0f4","#fffaf0","#fff5e8",3.25,"#9fc6f0","#c6def0",.22,0,"#ffffff"],[15,"#2167bb","#64a6e4","#c9e2f2","#fff4dc","#fff0dc",3.1,"#9fc4ec","#cbdfec",.3,0,"#fffaf0"],[17,"#2667b2","#78abdc","#f0dcb8","#ffdc9c","#ffdca4",2.7,"#9ab4d8","#dfd2bc",.6,0,"#ffe6bd"],[18.4,"#2c5c9f","#86a2c8","#ffc882","#ffae52","#ffbc6a",2.1,"#8f9fc2","#e6bd92",1,0,"#ffc27c"],[19.3,"#2a4d8e","#7f8bb4","#eda27c","#ff7a34","#ff8e48",1.15,"#7e88ad","#cf9d8a",1.15,.1,"#e88a58"],[19.9,"#1d3a74","#566293","#c07f78","#ff6a3c","#ff8a5e",.32,"#5c6995","#8f7488",1,.46,"#7a6070"],[20.5,"#122a5c","#2f4680","#66608f","#c06a72","#9fb2ee",.16,"#3d4f86","#47507c",.5,.82,"#343d60"],[21.3,"#091a40","#152b61","#2a4380","#33457f","#a9c0ff",.24,"#263c6e","#22396c",.08,1,"#18264a"],[24,"#050d24","#0a1a42","#15305f","#15305f","#a9c0ff",.25,"#1c3060","#132a55",0,1,"#101b38"]].map(s=>s.map(t=>typeof t=="string"?vv(t):t)),zd=5.45,yv=19.75;function Nd(s,t,e){s=(s%24+24)%24;let i=1;for(;i<$l.length-1&&$l[i][0]<s;)i++;let r=$l[i-1],n=$l[i],a=V((s-r[0])/(n[0]-r[0]),0,1),o=a*a*(3-2*a),l=v=>r[v].map((S,A)=>G(S,n[v][A],o)),c=v=>G(r[v],n[v],o),h=e||{};h.hr=s,h.zen=l(1),h.mid=l(2),h.hor=l(3),h.glow=l(4),h.sun=l(5),h.sunI=c(6),h.amb=l(7),h.fog=l(8),h.glowI=c(9),h.night=c(10),h.land=l(11);let d=(s-zd)/(yv-zd),f=d>=0&&d<=1?58*Math.sin(Math.PI*d):d<0?d*90:(1-d)*90,u=G(66,299,d);h.sunEl=f,h.sunAz=u,h.day=It(-2,6,f);let g=V(f,-12,90)*J,m=u*J;h.sunDir=[Math.cos(g)*Math.sin(m),Math.sin(g),-Math.cos(g)*Math.cos(m)];let p=s<12?s+24:s,x=(p-19)/11,y=14+34*Math.sin(Math.PI*V(x,.06,.94)),_=G(-38,96,x);h.moonDir=[Math.cos(y*J)*Math.sin(_*J),Math.sin(y*J),-Math.cos(y*J)*Math.cos(_*J)];let M=h.night>.7||f<-1.5;h.key=M?h.moonDir:[h.sunDir[0],Math.max(h.sunDir[1],.045),h.sunDir[2]];{let v=Math.hypot(...h.key);h.key=h.key.map(S=>S/v)}h.isMoon=M;let w=Dd[t]||Dd.fatyol;h.cover=w.cover,h.dark=w.dark,h.soft=w.soft,h.stretch=w.st,h.cscale=w.sc,h.haze=w.haze,h.sunI*=w.sun;let b=w.dark;if(b){let v=[.33,.38,.45],S=A=>A[0]*.3+A[1]*.55+A[2]*.15;for(let A of["zen","mid","hor","amb","fog"]){let T=S(h[A]);h[A]=h[A].map((I,E)=>G(I,T*v[E]*2.1,b*.62)*(1-b*.36))}h.land=h.land.map(A=>A*(1-b*.33))}return h}var Dd={gomoly:{cover:.47,soft:.2,st:1,sc:1,dark:0,haze:.3,sun:1},fatyol:{cover:.4,soft:.5,st:2.6,sc:.8,dark:0,haze:.35,sun:1},este:{cover:.46,soft:.4,st:2.3,sc:1.1,dark:0,haze:.4,sun:1},para:{cover:.33,soft:.55,st:2,sc:.8,dark:0,haze:1,sun:.85},zapor:{cover:.62,soft:.24,st:1.1,sc:.9,dark:.34,haze:.42,sun:.92},vihar:{cover:.84,soft:.32,st:1.3,sc:.85,dark:.85,haze:.5,sun:.55},csillag:{cover:.3,soft:.42,st:1.7,sc:1,dark:0,haze:.25,sun:1}};var iu="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",nu=class{constructor(){this.cam=new Jn(-1,1,1,-1,0,1),this.sc=new ps,this.q=new ye(new Ui(2,2),null),this.q.frustumCulled=!1,this.sc.add(this.q)}run(t,e,i){let r=t.getRenderTarget();this.q.material=e,t.setRenderTarget(i),t.render(this.sc,this.cam),t.setRenderTarget(r)}},is=new nu;function kd(s){let e=new qe(512,512,{wrapS:rn,wrapT:rn,minFilter:vi,magFilter:Ue,generateMipmaps:!0,depthBuffer:!1}),i=new Se({vertexShader:iu,fragmentShader:`varying vec2 vUv; ${ln}
    float vn(vec2 p,float per,float s){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 a=mod(i,per),b=mod(i+1.,per);return mix(mix(hash12(a+s),hash12(vec2(b.x,a.y)+s),f.x),mix(hash12(vec2(a.x,b.y)+s),hash12(b+s),f.x),f.y);}
    float fb(vec2 u,float b,float s){float v=0.,a=.5,t=0.;for(int i=0;i<4;i++){v+=a*vn(u*b,b,s+float(i)*13.7);t+=a;a*=.52;b*=2.;}return v/t;}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));d=min(d,length(g+o-f));}return d;}
    void main(){vec2 u=vUv;float bil=1.-abs(fb(u,6.,3.)*2.-1.);float w=1.-wor(u,9.,7.)*.95;gl_FragColor=vec4(mix(fb(u,4.,1.),sat(fb(u,4.,1.)*.62+w*.38),.55),fb(u,8.,21.)*.7+bil*.3,fb(u,12.,33.),fb(u,24.,55.));}`});is.run(s,i,e),i.dispose();let r=512,n=new qe(r,r,{wrapS:rn,wrapT:rn,minFilter:vi,magFilter:Ue,generateMipmaps:!0,depthBuffer:!1,anisotropy:8}),a=[],o=1,l=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<52;h++){let d=2+Math.pow(l(),1.5)*34,f=(l()+l()+l()-1.5)*1.05,u=Math.round(d*Math.cos(f))||1,g=Math.round(d*Math.sin(f)),m=Math.hypot(u,g);a.push(new pe(u,g,l()*6.283,Math.pow(m,-1.32)))}let c=new Se({uniforms:{w:{value:a}},vertexShader:iu,fragmentShader:`varying vec2 vUv; uniform vec4 w[52]; ${ln}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.,e=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));float l=length(g+o-f);if(l<d){e=d;d=l;}else e=min(e,l);}return e-d;}
    void main(){vec2 u=vUv;vec2 sl=vec2(0.);float h=0.;for(int i=0;i<52;i++){float p=6.2831853*(w[i].x*u.x+w[i].y*u.y)+w[i].z;float c=cos(p);h+=w[i].w*sin(p);sl+=w[i].w*w[i].xy*c;}
      float foam=smoothstep(.0,.34,wor(u+h*.004,17.,3.))*.0+ (1.-smoothstep(.02,.20,wor(u+vec2(h*.006),15.,3.)))*.62+(1.-smoothstep(.02,.24,wor(u*1.+.31,34.,9.)))*.42;
      gl_FragColor=vec4(sl*.085+.5,h*.12+.5,sat(foam));}`});return is.run(s,c,n),c.dispose(),{noise:e.texture,rip:n.texture,free(){e.dispose(),n.dispose()}}}var Xl=class{constructor(t,e){this.gl=t;let i=()=>new F;this.st={},this.u={uZen:{value:i()},uMid:{value:i()},uHor:{value:i()},uGlow:{value:i()},uSunC:{value:i()},uSunD:{value:i()},uMoonD:{value:i()},uFog:{value:i()},uGlowI:{value:0},uSunI:{value:0},uNight:{value:0},uDay:{value:1},uT:{value:0},uCover:{value:.4},uSoft:{value:.3},uStretch:{value:1},uCScale:{value:1},uDark:{value:0},uHaze:{value:0},uCOff:{value:new kt},uNoise:{value:e.noise}},this.dome=new ye(new ea(1,48,24),new Se({uniforms:this.u,side:xi,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD; ${ln}${eu} void main(){vec3 d=normalize(vD);vec3 c=skyFull(d,1.);c+=(hash12(gl_FragCoord.xy)-.5)*.0035;gl_FragColor=vec4(max(c,0.),1.);}`})),this.dome.renderOrder=-100,this.dome.frustumCulled=!1,this.eq=new qe(512,256,{type:fi,wrapS:rn,minFilter:vi,magFilter:Ue,generateMipmaps:!0,depthBuffer:!1}),this.eq.texture.mapping=Hs,this.eu={...this.u,uL:{value:null},uLN:{value:null},uLK:{value:new pe},uWat:{value:i()}},this.em=new Se({uniforms:this.eu,vertexShader:iu,fragmentShader:`varying vec2 vUv; uniform vec3 uWat; ${ln}${eu} void main(){float a=(vUv.x-.5)*2.*PI,e=(vUv.y-.5)*PI;vec3 d=vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));vec3 c=d.y>0.?skyFull(d,0.):mix(skyBase(vec3(d.x,.01,d.z)),uWat,smoothstep(0.,-.06,d.y)); if(d.y>0.)c+=uSunC*uSunI*pow(max(dot(d,uSunD),0.),220.)*3.*uDay*(1.-uDark);gl_FragColor=vec4(c,1.);}`}),this.pm=new Sr(t),this.envRT=null}set(t,e,i){let r=Nd(t,e,this.st),n=this.u,a=(o,l)=>n[o].value.set(l[0],l[1],l[2]);return a("uZen",r.zen),a("uMid",r.mid),a("uHor",r.hor),a("uGlow",r.glow),a("uSunC",r.sun),a("uSunD",r.sunDir),a("uMoonD",r.moonDir),a("uFog",r.fog),n.uGlowI.value=r.glowI,n.uSunI.value=r.sunI,n.uNight.value=r.night,n.uDay.value=r.day,n.uT.value=i,n.uCover.value=r.cover,n.uSoft.value=r.soft,n.uStretch.value=r.stretch,n.uCScale.value=r.cscale,n.uDark.value=r.dark,n.uHaze.value=r.haze,n.uCOff.value.set(i*.0011,i*6e-4),r}bake(t){if(is.run(this.gl,this.em,this.eq),t){let e=this.pm.fromEquirectangular(this.eq.texture,this.envRT||void 0);this.envRT=e}}free(){this.eq.dispose(),this.pm.dispose(),this.envRT&&this.envRT.dispose(),this.dome.geometry.dispose(),this.dome.material.dispose(),this.em.dispose()}};var Ud=1650,Fd=1900,_v="varying vec2 vUv; varying vec3 vW; void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",Mv=`varying vec2 vUv; varying vec3 vW; uniform sampler2D tD,tN; uniform vec3 uLand,uFog,uAmb,uNightC,uSunC,uTintP; uniform float uNight,uHazeK,uLamp,uFar,uT,uSat,uV0; ${ln}
void main(){ vec2 q=vUv; float ea=1.; if(uFar<.5){ /* a kép két széle felé a dombok lankásan lefutnak */ float m=min(q.x,1.-q.x); float sc=mix(.20,1.,smoothstep(0.,.15,m)); q.y=uV0+(q.y-uV0)/sc; if(q.y>1.) discard; ea=smoothstep(0.,.018,m); } vec4 d=textureGrad(tD,q,dFdx(vUv),dFdy(vUv)); d.a*=ea; if(d.a<.02) discard; vec4 n=textureGrad(tN,q,dFdx(vUv),dFdy(vUv)); vec3 a=d.rgb; float l=dot(a,vec3(.3,.55,.15)); a=mix(vec3(l),a,uSat);
  vec3 day=a*uLand; float nl=dot(n.rgb,vec3(.3,.55,.15)); float lit=smoothstep(.045,.30,nl)*smoothstep(-.02,.10,n.r-n.b*.55); vec3 ng=n.rgb*mix(vec3(.30,.38,.62),vec3(1.28,1.02,.80),lit)*uLamp;
  vec3 c=day*(1.-.93*uNight)*mix(1.,.55,uNight)+ng*smoothstep(.12,.9,uNight);
  float h=uHazeK*(uFar>.5?1.:.55); c=mix(c,uFog,h*mix(1.,.45,lit*uNight)); gl_FragColor=vec4(c,d.a); }`;function Od(s,t,e,i,r,n){let a=[],o=[],l=[];for(let h=0;h<=r;h++){let d=h/r,f=t+(e-t)*d,u=Math.sin(f)*s,g=-Math.cos(f)*s;if(a.push(u,n,g,u,n+i,g),o.push(d,0,d,1),h<r){let m=h*2;l.push(m,m+2,m+1,m+1,m+2,m+3)}}let c=new Fe;return c.setAttribute("position",new ce(a,3)),c.setAttribute("uv",new ce(o,2)),c.setIndex(l),c}var Yl=class{constructor(){this.g=new Qe;let t=()=>({value:new F(1,1,1)});this.u={uLand:t(),uFog:t(),uAmb:t(),uNightC:t(),uSunC:t(),uTintP:t(),uNight:{value:0},uHazeK:{value:.2},uLamp:{value:1},uT:{value:0},uSat:{value:1}};let e=i=>new Se({uniforms:{...this.u,tD:{value:null},tN:{value:null},uFar:{value:i},uV0:{value:0}},vertexShader:_v,fragmentShader:Mv,transparent:!0,depthWrite:!1,side:Oe});this.mh=e(0),this.mf=e(1),this.hero=null,this.far=[]}setHero(t,e,i){this.hero&&(this.g.remove(this.hero),this.hero.geometry.dispose());let r=(i||76)*J,n=Ud*r/t.w;this.hero=new ye(Od(Ud,e-r/2,e+r/2,t.h*n,48,-(t.h-t.b)*n-.5),this.mh),this.mh.uniforms.tD.value=t.day,this.mh.uniforms.tN.value=t.night||t.day,this.mh.uniforms.uV0.value=1-t.b/t.h,this.hero.renderOrder=-40,this.hero.frustumCulled=!1,this.g.add(this.hero),this.top=t.h*n}setFar(t,e){this.far.forEach(a=>{this.g.remove(a),a.geometry.dispose()}),this.far=[],this.mf.uniforms.tD.value=t.day,this.mf.uniforms.tN.value=t.night||t.day;let i=e.length*2,r=2*Math.PI/i,n=Fd*r/t.w;for(let a=0;a<i;a++){let o=e[a%e.length],l=Od(Fd,a*r,(a+1)*r,o.h*n,14,-.5),c=l.attributes.uv,h=a>=e.length;for(let f=0;f<c.count;f++){let u=c.getX(f);c.setXY(f,h?1-u:u,1-(o.y+o.h*(1-c.getY(f)))/t.h)}let d=new ye(l,this.mf);d.renderOrder=-50,d.frustumCulled=!1,this.g.add(d),this.far.push(d)}}set(t){let e=this.u,i=(r,n)=>e[r].value.set(n[0],n[1],n[2]);i("uLand",t.land),i("uFog",t.fog),i("uAmb",t.amb),e.uNight.value=t.night,e.uHazeK.value=.1+t.haze*.34,e.uLamp.value=1}free(){this.g.traverse(t=>t.geometry&&t.geometry.dispose()),this.mh.dispose(),this.mf.dispose()}};var ns=7,jl=class{constructor(t,e,i){this.w=[];let r=this.u={uWA:{value:Array.from({length:ns},()=>new pe)},uWB:{value:Array.from({length:ns},()=>new pe)},uO:{value:new kt},uTm:{value:0},uRip:{value:t.rip},uNoise:{value:t.noise},uEnv:{value:e.eq.texture},uRefl:{value:null},uReflM:{value:new Jt},uReflK:{value:1},uWake:{value:null},uWakeR:{value:new pe(0,0,1,1)},uGust:{value:null},uGustR:{value:new pe(0,0,1,1)},uWind:{value:new kt(1,0)},uKn:{value:10},uLite:{value:i.lite?1:0},uDeep:{value:new F(.006,.07,.088)},uScat:{value:new F(.03,.215,.205)},uAmb:e.u.uMid,uZen:e.u.uZen,uHor:e.u.uHor,uFog:e.u.uFog,uKey:{value:new F(0,1,0)},uKeyC:{value:new F(1,1,1)},uNight:e.u.uNight,uHaze:e.u.uHaze,uDark:e.u.uDark,uLum:{value:1},uGustV:{value:1}},n=i.lite?96:170,a=i.lite?128:224,o=[],l=[],c=f=>{let u=f/n;return f===0?0:.35*f+2600*Math.pow(u,5.2)};for(let f=0;f<=n;f++)for(let u=0;u<a;u++){let g=(u+f%2*.5)/a*_e,m=c(f);o.push(Math.sin(g)*m,0,Math.cos(g)*m)}for(let f=0;f<n;f++)for(let u=0;u<a;u++){let g=f*a+u,m=f*a+(u+1)%a,p=g+a,x=m+a;f%2?l.push(g,p,x,g,x,m):l.push(g,p,m,m,p,x)}let h=new Fe;h.setAttribute("position",new ce(o,3)),h.setIndex(l);let d=!!i.shadow;this.m=new Se({uniforms:d?Object.assign(Al.clone(yt.lights),r):r,lights:d,defines:d?{VIZARNYEK:1}:{},vertexShader:`
#ifdef VIZARNYEK
#include <common>
#include <shadowmap_pars_vertex>
#endif

      uniform vec4 uWA[${ns}],uWB[${ns}]; uniform vec2 uO; uniform float uTm; uniform mat4 uReflM; varying vec2 vP; varying vec3 vW; varying vec4 vR; varying float vH;
      void main(){ vec2 p=position.xz+uO; vP=p; float d=length(position.xz); float k0=1.-smoothstep(110.,300.,d); vec3 o=vec3(0.); for(int i=0;i<${ns};i++){ float ph=uWA[i].z*dot(uWA[i].xy,p)-uWB[i].x*uTm+uWB[i].z; float a=uWA[i].w*k0; o.y+=a*sin(ph); o.xz+=uWA[i].xy*(uWB[i].y*a*cos(ph)); } vH=o.y; vec3 w=vec3(p.x,0.,p.y)+o; vW=w; vR=uReflM*vec4(w.x,0.,w.z,1.); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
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
      uniform vec4 uWA[${ns}],uWB[${ns}]; uniform float uTm,uReflK,uKn,uNight,uHaze,uDark,uLum,uLite,uGustV; uniform sampler2D uRip,uNoise,uEnv,uRefl,uWake,uGust; uniform vec4 uWakeR,uGustR; uniform vec2 uWind; uniform vec3 uDeep,uScat,uAmb,uZen,uHor,uFog,uKey,uKeyC; varying vec2 vP; varying vec3 vW; varying vec4 vR; varying float vH; ${ln}
      vec2 rs(vec2 p,float s,vec2 o){ return (texture2D(uRip,p*s+o).xy-.5)*2.; }
      void main(){
        vec3 toC=cameraPosition-vW; float dist=length(toC); vec3 V=toC/dist; vec2 p=vP;
        vec2 sl=vec2(0.); float fw=1.-smoothstep(120.,900.,dist)*.75; for(int i=0;i<${ns};i++){ float ph=uWA[i].z*dot(uWA[i].xy,p)-uWB[i].x*uTm+uWB[i].z; float pw=6.283/uWA[i].z; float a=1.-smoothstep(pw*28.,pw*110.,dist); sl+=uWA[i].xy*(uWA[i].w*uWA[i].z*cos(ph)*a); }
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
        gl_FragColor=vec4(max(c,0.)*uLum,1.); }`}),this.mesh=new ye(h,this.m),this.mesh.receiveShadow=!!i.shadow,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.setWind(10,0)}setWind(t,e){this.kn=t;let i=V((t-3)/20,0,1),r=G(.1,.62,Math.pow(i,1.15)),n=G(5,17,i),a=[1,.74,.55,.42,.31,.22,.16],o=[0,.32,-.38,.72,-.68,1.08,-1],l=0;for(let h of a)l+=h*h;let c=r/4*Math.SQRT2/Math.sqrt(l);a.forEach((h,d)=>{let f=n*Math.pow(.735,d),u=_e/f,g=e+Math.PI+o[d]*.62,m=Bt(g),p=Gt(g),x=h*c*1;this.u.uWA.value[d].set(m,p,u,x),this.u.uWB.value[d].set(Math.sqrt(9.81*u)*.92,V(.72/(u*Math.max(x,.001)*7),0,.9),d*2.13+1.1,0)}),this.u.uKn.value=t,this.u.uWind.value.set(-Bt(e),-Gt(e))}h(t,e,i,r){let n=0,a=0,o=0,l=this.u.uWA.value,c=this.u.uWB.value;for(let h=0;h<ns;h++){let d=l[h],f=d.z*(d.x*t+d.y*e)-c[h].x*i+c[h].z,u=Math.cos(f)*d.w*d.z;n+=d.w*Math.sin(f),a+=d.x*u,o+=d.y*u}return r&&(r.y=n,r.sx=a,r.sz=o),n}update(t,e,i,r){let n=this.u,a=1;if(n.uTm.value=t,n.uO.value.set(Math.round(e/a)*a,Math.round(i/a)*a),r){let o=r.st;n.uKey.value.set(o.key[0],o.key[1],o.key[2]);let l=o.sunI*(o.isMoon?.62:1);n.uKeyC.value.set(o.sun[0]*l,o.sun[1]*l,o.sun[2]*l)}}free(){this.mesh.geometry.dispose(),this.m.dispose()}};var bv="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Sv=[{sims:1,px:95e4,dpr:1,lite:1,msaa:0,refl:0,bloom:0,shadow:0,wake:512,near:3},{sims:3,px:15e5,dpr:1.5,lite:1,msaa:4,refl:.33,bloom:1,shadow:1024,wake:1024,near:5},{sims:8,px:22e5,dpr:1.75,lite:0,msaa:4,refl:.5,bloom:1,shadow:2048,wake:1024,near:9},{sims:16,px:27e5,dpr:2,lite:0,msaa:4,refl:.75,bloom:1,shadow:4096,wake:2048,near:16}],Sa=class{constructor(t,e){this.cv=t,this.qi=e;let i=this.Q=Sv[e],r=this.gl=new Ll({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!0});if(r.autoClear=!1,r.outputColorSpace=Dn,r.toneMapping=an,r.info.autoReset=!1,r.shadowMap.enabled=!!i.shadow,r.shadowMap.type=Us,this.sc=new ps,this.cam=new Ai(50,1,.25,5200),this.tex=kd(r),this.sky=new Xl(r,this.tex),this.shore=new Yl,this.water=new jl(this.tex,this.sky,i),this.sc.add(this.sky.dome,this.shore.g,this.water.mesh),this.sun=new oa(16777215,1),this.hemi=new ra(16777215,2245700,1),this.sc.add(this.sun,this.sun.target,this.hemi),i.shadow){let a=this.sun.shadow;this.sun.castShadow=!0,a.mapSize.set(i.shadow,i.shadow),a.bias=-6e-4,a.normalBias=.035;let o=a.camera;o.left=o.bottom=-22,o.right=o.top=22,o.near=1,o.far=140,a.radius=2.2}this.gN=96,this.gd=new Uint8Array(this.gN*this.gN*4).fill(128),this.gt=new yn(this.gd,this.gN,this.gN,_i),this.gt.minFilter=this.gt.magFilter=Ue,this.gt.needsUpdate=!0,this.water.u.uGust.value=this.gt,this.gn=0,this.wk=new qe(i.wake,i.wake,{type:fi,depthBuffer:!1,minFilter:vi,generateMipmaps:!0}),this.wsc=new ps,this.wcam=new Jn(-1,1,1,-1,-50,50),this.water.u.uWake.value=this.wk.texture,this.wsize=240,this.rcam=new Ai,this.rt=null,this.w=this.h=0,this.t=0,this.exp=1,this.up=new F(0,1,0),this.hideRefl=[],this.sat=1.04;let n={vertexShader:bv,depthTest:!1,depthWrite:!1};this.mDown=new Se({...n,uniforms:{t:{value:null},px:{value:new kt},th:{value:0}},fragmentShader:"varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float th;vec3 s(vec2 o){vec3 c=texture2D(t,vUv+o*px).rgb;return min(c,vec3(24.));}void main(){vec3 a=s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;if(th>0.){float l=max(a.r,max(a.g,a.b));a*=smoothstep(th,th*2.4,l);}gl_FragColor=vec4(a,1.);}"}),this.mUp=new Se({...n,uniforms:{t:{value:null},px:{value:new kt},k:{value:1}},blending:Os,blendSrc:Vi,blendDst:Vi,transparent:!0,fragmentShader:"varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float w=(x==0?2.:1.)*(y==0?2.:1.)/16.;c+=texture2D(t,vUv+vec2(x,y)*px).rgb*w;}gl_FragColor=vec4(c*k,1.);}"}),this.mOut=new Se({...n,uniforms:{t:{value:null},b:{value:null},kb:{value:.07},ex:{value:1},satu:{value:1.04},vig:{value:.22},fl:{value:0},tint:{value:new F(1,1,1)}},fragmentShader:`varying vec2 vUv;uniform sampler2D t,b;uniform float kb,ex,satu,vig,fl;uniform vec3 tint;${ln}
      vec3 film(vec3 c){ c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c; c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
      void main(){vec3 c=texture2D(t,vUv).rgb;c=mix(c,texture2D(b,vUv).rgb,kb);c*=ex*tint;vec2 q=vUv-.5;c*=1.-dot(q,q)*vig*1.6;c=mix(film(c),film(c*.86)*vec3(1.),0.);c+=fl;float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,satu),0.);c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));c+=(hash12(gl_FragCoord.xy+.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`})}size(t,e,i){let r=this.Q,n=i||Math.min(r.dpr,window.devicePixelRatio||1);if(t===this.w&&e===this.h&&n===this.d)return;this.w=t,this.h=e,this.d=n;let a=Math.max(2,Math.round(t*n)),o=Math.max(2,Math.round(e*n));if(this.gl.setPixelRatio(1),this.gl.setSize(a,o,!1),this.W=a,this.H=o,this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.freeRT(),this.rt=new qe(a,o,{type:fi,samples:r.msaa,minFilter:Ue,magFilter:Ue}),r.refl&&(this.rr=new qe(Math.max(2,Math.round(a*r.refl)),Math.max(2,Math.round(o*r.refl)),{type:fi,minFilter:Ue})),this.water.u.uRefl.value=this.rr?this.rr.texture:null,this.water.u.uReflK.value=this.rr?1:0,this.bl=[],r.bloom){let l=a>>1,c=o>>1;for(let h=0;h<6&&l>6&&c>6;h++)this.bl.push(new qe(l,c,{type:fi,depthBuffer:!1})),l>>=1,c>>=1}}freeRT(){this.rt&&this.rt.dispose(),this.rr&&this.rr.dispose(),(this.bl||[]).forEach(t=>t.dispose()),this.rr=null}gust(t,e,i,r){let n=this.gN,a=e[0]-60,o=e[1]-60,l=e[2]+60,c=e[3]+60,h=this._go||(this._go={});(!this._gb||this._gb[0]!==a||this._gb[1]!==o)&&(r=!0,this._gb=[a,o,l,c],this.water.u.uGustR.value.set((a+l)/2,(o+c)/2,1/(l-a),1/(c-o)),this.gj=0);let d=r?n:8,f=this.gd;for(let u=0;u<d;u++){let g=this.gj,m=o+(c-o)*(g+.5)/n;for(let p=0;p<n;p++){t.at(a+(l-a)*(p+.5)/n,m,h);let x=Math.min(p,g,n-1-p,n-1-g)/6,y=h.g*(x<0?0:x>1?1:x);f[(g*n+p)*4]=128+(y<-1?-1:y>1?1:y)*127}this.gj=(g+1)%n,this.gj===0&&(this.gt.needsUpdate=!0)}}light(t,e,i,r){let n=this.sky.set(t,e,i);this.shore.set(n);let a=n.key,o=n.sunI*(n.isMoon?1.15:1);this.sun.color.setRGB(n.sun[0],n.sun[1],n.sun[2],Dn),this.sun.intensity=o*1.15,this._k=a,this.hemi.color.setRGB(n.amb[0],n.amb[1],n.amb[2],Dn),this.hemi.groundColor.setRGB(.05+n.amb[0]*.15,.1+n.amb[1]*.22,.1+n.amb[2]*.2,Dn),this.hemi.intensity=.62,this.sky.eu.uWat.value.set(.03+n.amb[0]*.1,.08+n.amb[1]*.22,.09+n.amb[2]*.22),this.exp=G(1,2.5,n.night)*(n.dark?1.12:1)*G(1,1.25,V((3.2-n.sunI)/3.2,0,1)*(1-n.night)),this._bk=(this._bk||0)-1,(r||this._bk<=0)&&(this._bk=75,this.sky.bake(!!r||!this.sky.envRT),this.sc.environment=this.sky.envRT.texture);let c=n.amb[0]*.3+n.amb[1]*.55+n.amb[2]*.15;return(r||!this._am)&&(this._am=c),this.sc.environmentIntensity=G(.85,1.1,n.night)*V(c/this._am,.25,1.6),n}setShadow(t,e,i){let r=this._k||[0,1,0];if(this.sun.target.position.set(t,2,e),this.sun.position.set(t+r[0]*70,2+r[1]*70,e+r[2]*70),this.Q.shadow){let n=this.sun.shadow.camera,a=i||22;Math.abs(n.right-a)>.5&&(n.left=n.bottom=-a,n.right=n.top=a,n.updateProjectionMatrix())}}render(){let t=this.gl,e=this.cam,i=this.water.u;t.info.reset(),e.updateMatrixWorld();{let n=this.wsize,a=this.wx||0,o=this.wz||0;this.wcam.left=-n/2,this.wcam.right=n/2,this.wcam.top=n/2,this.wcam.bottom=-n/2,this.wcam.position.set(a,10,o),this.wcam.up.set(0,0,1),this.wcam.lookAt(a,0,o),this.wcam.updateProjectionMatrix();let l=t.getRenderTarget();t.setRenderTarget(this.wk),t.setClearColor(0,0),t.clear(),t.render(this.wsc,this.wcam),t.setRenderTarget(l),i.uWakeR.value.set(a,o,-1/n,1/n)}if(this.rr){let n=this.rcam,a=e.position;n.position.set(a.x,-a.y,a.z),n.projectionMatrix.copy(e.projectionMatrix),n.near=e.near,n.far=e.far;let o=new Jt().makeScale(1,-1,1);n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorld.copy(o).multiply(e.matrixWorld).multiply(new Jt().makeScale(1,-1,1)),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let l=[this.water.mesh,this.sky.dome,...this.hideRefl].map(d=>[d,d.visible]);l.forEach(d=>{d[0].visible=!1});let c=t.shadowMap.autoUpdate,h=t.getRenderTarget();t.setRenderTarget(this.rr),t.setClearColor(0,0),t.clear(),this.onRefl&&this.onRefl(!0),t.render(this.sc,n),this.onRefl&&this.onRefl(!1),t.shadowMap.autoUpdate=!1,t.setRenderTarget(h),l.forEach(d=>{d[0].visible=d[1]}),i.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse),this._sh=c}t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(this.sc,e),this.rr&&(t.shadowMap.autoUpdate=this._sh),t.setRenderTarget(null);let r=this.rt.texture;if(this.bl.length){let n=this.bl,a=this.rt;n.forEach((o,l)=>{this.mDown.uniforms.t.value=a.texture,this.mDown.uniforms.px.value.set(1/a.width,1/a.height),this.mDown.uniforms.th.value=0,is.run(t,this.mDown,o),a=o});for(let o=n.length-1;o>0;o--){this.mUp.uniforms.t.value=n[o].texture,this.mUp.uniforms.px.value.set(1/n[o].width,1/n[o].height),this.mUp.uniforms.k.value=1;let l=t.getRenderTarget();t.setRenderTarget(n[o-1]),is.q.material=this.mUp,t.render(is.sc,is.cam),t.setRenderTarget(l)}r=n[0].texture,this.mOut.uniforms.kb.value=this.kb==null?.012:this.kb}else this.mOut.uniforms.kb.value=0;this.mOut.uniforms.t.value=this.rt.texture,this.mOut.uniforms.b.value=r,this.mOut.uniforms.ex.value=this.exp*(this.exK||1),this.mOut.uniforms.satu.value=this.sat,is.run(t,this.mOut,null)}free(){this.freeRT(),this.wk.dispose(),this.gt.dispose(),this.tex.free(),this.sky.free(),this.shore.free(),this.water.free(),[this.mDown,this.mUp,this.mOut].forEach(t=>t.dispose()),this.gl.dispose();try{this.gl.forceContextLoss()}catch{}}};var Ii=s=>new F(s[0],s[1],s[2]),qi=class s{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.i=[],this.s={c:[1,1,1],r:.5,me:0,z:0,part:0},this.mx=null}mat(t){return this.s=Object.assign({},this.s,t),this}static col(t){let e=i=>{let r=parseInt(t.slice(i,i+2),16)/255;return r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4)};return[e(1),e(3),e(5)]}color(t,e,i){return this.mat({c:s.col(t),r:e??this.s.r,me:i||0,z:0})}zone(t,e,i){return this.mat({c:[1,1,1],z:t,r:e??.3,me:i||0})}part(t){return this.mat({part:t})}tf(t){return this.mx=t,this}_v(t,e,i,r,n){this.mx&&(t=t.clone().applyMatrix4(this.mx),e=e.clone().transformDirection(this.mx));let a=this.s;this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(a.c[0],a.c[1],a.c[2]),this.m.push(a.r,a.me,a.z,a.part),this.u.push(i||0,r||0,n||0)}grid(t,e,i,r){r=r||{};let n=this.p.length/3,a=[],o=[];for(let g=0;g<=i;g++)for(let m=0;m<=e;m++)a.push(Ii(t(m/e,g/i))),o.push(new F);let l=e+1,c=[],h=new F,d=new F,f=new F;for(let g=0;g<i;g++)for(let m=0;m<e;m++){let p=g*l+m,x=r.flip?[[p,p+l,p+1],[p+1,p+l,p+l+1]]:[[p,p+1,p+l],[p+1,p+l+1,p+l]];for(let y of x)if(h.subVectors(a[y[1]],a[y[0]]),d.subVectors(a[y[2]],a[y[0]]),f.crossVectors(h,d),!(f.lengthSq()<1e-14)){c.push(y);for(let _ of y)o[_].add(f)}}if(r.wrapU)for(let g=0;g<=i;g++){let m=g*l,p=m+e;o[m].add(o[p]),o[p].copy(o[m])}if(r.wrapV)for(let g=0;g<=e;g++){let m=i*l+g;o[g].add(o[m]),o[m].copy(o[g])}r.sym&&r.sym(a,o,e,i),a.forEach((g,m)=>{let p=o[m];p.lengthSq()<1e-12&&p.set(0,1,0),p.normalize();let x=m%l,y=m/l|0,_=r.uv?r.uv(x/e,y/i):[x/e,y/i,0];this._v(g,p,_[0],_[1],_[2])});let u=this.mx&&this.mx.determinant()<0;return c.forEach(g=>u?this.i.push(n+g[0],n+g[2],n+g[1]):this.i.push(n+g[0],n+g[1],n+g[2])),this}tube(t,e,i,r){r=r||{},i=i||8;let n=t.map(d=>d.isVector3?d:Ii(d)),a=n.length,o=[],l=Math.abs(n[1].clone().sub(n[0]).normalize().y)>.9?new F(1,0,0):new F(0,1,0);for(let d=0;d<a;d++){let f=n[Math.min(a-1,d+1)].clone().sub(n[Math.max(0,d-1)]).normalize(),u=new F().crossVectors(l,f).normalize(),g=new F().crossVectors(f,u).normalize();l=g,o.push([f,u,g])}let c=typeof e=="function"?e:()=>e,h=r.sy||1;if(this.grid((d,f)=>{let u=Math.round(f*(a-1)),g=d*Math.PI*2,m=c(u/(a-1)),p=o[u],x=Math.cos(g)*m,y=Math.sin(g)*m*h;return[n[u].x+p[1].x*x+p[2].x*y,n[u].y+p[1].y*x+p[2].y*y,n[u].z+p[1].z*x+p[2].z*y]},i,a-1,{wrapU:!0,uv:r.uv}),r.caps!==!1)for(let d of[0,a-1]){let f=this.p.length/3,u=o[d],g=u[0].clone().multiplyScalar(d?1:-1),m=c(d?1:0);this._v(n[d],g,0,0,0);for(let p=0;p<=i;p++){let x=p/i*Math.PI*2,y=Math.cos(x)*m,_=Math.sin(x)*m*h;this._v(new F(n[d].x+u[1].x*y+u[2].x*_,n[d].y+u[1].y*y+u[2].y*_,n[d].z+u[1].z*y+u[2].z*_),g)}for(let p=0;p<i;p++)d?this.i.push(f,f+1+p,f+2+p):this.i.push(f,f+2+p,f+1+p)}return this}cyl(t,e,i,r,n,a){return this.tube([t,e],o=>i+((r??i)-i)*o,n||10,a)}lathe(t,e,i,r){let n=t.length-1;return this.grid((a,o)=>{let l=t[Math.round(o*n)],c=a*Math.PI*2,h=Math.cos(c)*l[0],d=Math.sin(c)*l[0];return r==="z"?[e[0]+h,e[1]+d,e[2]-l[1]]:[e[0]+h,e[1]+l[1],e[2]+d]},i||14,n,{wrapU:!0,flip:!0})}box(t,e,i,r,n,a,o,l){o=o??.01;let c=r/2,h=n/2,d=a/2,f=new Jt;l&&f.makeRotationFromEuler(new ji(l[0],l[1],l[2])),f.setPosition(t,e,i);let u=this.mx;this.mx=u?u.clone().multiply(f):f;let g=Math.min(o,c*.9,h*.9,d*.9),m=[[0,1,2,1],[0,1,2,-1],[1,2,0,1],[1,2,0,-1],[2,0,1,1],[2,0,1,-1]],p=[c,h,d],x=(y,_)=>[-_,-_+g,_-g,_][y];for(let[y,_,M,w]of m){let b=this.p.length/3;for(let v=0;v<4;v++)for(let S=0;S<4;S++){let A=[0,0,0];A[y]=x(S,p[y]),A[_]=x(v,p[_]),A[M]=w*p[M];let T=[0,0,0];T[M]=w,(S===0||S===3)&&(A[M]-=w*g*.5,T[y]=(S?1:-1)*.75),(v===0||v===3)&&(A[M]-=w*g*.5,T[_]=(v?1:-1)*.75),this._v(Ii(A),Ii(T).normalize())}for(let v=0;v<3;v++)for(let S=0;S<3;S++){let A=b+v*4+S;w>0?this.i.push(A,A+1,A+4,A+1,A+5,A+4):this.i.push(A,A+4,A+1,A+1,A+4,A+5)}}return this.mx=u,this}fan(t,e,i){let r=this.p.length/3,n=Ii(e).normalize();t.forEach((a,o)=>this._v(Ii(a),n,0,0,0));for(let a=1;a<t.length-1;a++){let o=Ii(t[a]).sub(Ii(t[0])),l=Ii(t[a+1]).sub(Ii(t[0]));o.cross(l).dot(n)>0?this.i.push(r,r+a,r+a+1):this.i.push(r,r+a+1,r+a)}return this}quad(t,e,i,r,n,a){let o=a?Ii(a):new F().crossVectors(Ii(e).sub(Ii(t)),Ii(r).sub(Ii(t))).normalize(),l=this.p.length/3;return[t,e,i,r].forEach((c,h)=>this._v(Ii(c),o,n?n[h][0]:0,n?n[h][1]:0,n&&n[h][2]||0)),this.i.push(l,l+1,l+2,l,l+2,l+3),this}build(){let t=new Fe;return t.setAttribute("position",new ce(this.p,3)),t.setAttribute("normal",new ce(this.n,3)),t.setAttribute("aC",new ce(this.c,3)),t.setAttribute("aM",new ce(this.m,4)),t.setAttribute("aU",new ce(this.u,3)),t.setIndex(this.i),t}get tris(){return this.i.length/3}};var at={stern:3.95,bow:-4.15,mastZ:-.92,mastY:1.02,mastTop:11.1,boomY:1.74,boomL:3.55,gooZ:-.84,E:3.42,P0:1.84,P1:10.92,jibTack:[0,1.05,-3.98],jibHead:[0,9.35,-1.02],J:2.96,chain:[1.13,.84,-.5],spY:6.15,rudZ:3.78,travZ:1.72,travY:.5,spHead:[0,10.3,-1.08],poleY:1.95,poleZ:-1.02,poleL:3.05},Bd=[[0,1.05],[.08,1.13],[.2,1.24],[.35,1.3],[.48,1.27],[.6,1.15],[.72,.92],[.82,.66],[.9,.41],[.96,.19],[1,.03]],wv=[[0,.75],[.3,.755],[.6,.82],[1,.985]],Tv=[[0,-.03],[.15,-.15],[.4,-.27],[.65,-.25],[.85,-.13],[1,.02]],Hd=s=>G(at.stern,at.bow,s),Ge=s=>V((at.stern-s)/(at.stern-at.bow),0,1),wn=s=>{let t=0;for(let e of[-.03,0,.03])t+=Mi(Bd,V(s+e,0,1));return s>.97||s<.03?Mi(Bd,s):t/3},Ye=s=>Mi(wv,s)+0;function Zl(s,t,e){let i=wn(s),r=Ye(s),n=Mi(Tv,s),a=It(.55,1,s),o=t*Math.PI/2,l=i*G(Math.pow(Math.sin(o),.74),Math.pow(Math.sin(o),1.12),a)*(1-.035*(1-t)*(1-a)),c=n+(r-n)*G(1-Math.pow(Math.cos(o),.92),1-Math.pow(Math.cos(o),1.02),a),h=Math.pow(s,9)*.3*(1-V((c-n)/(r-n),0,1));return[e*l,c,Hd(s)+h]}var di=.76,Sn=.3,Be=.56,ss=s=>s>Be?di:s>-2.12?G(.8,.4,Math.pow((Be-s)/(Be+2.12),1.35)):0,Ws=s=>s>Be?0:.37*Math.pow(V((s+2.16)/(Be+2.16),0,1),.62),Fi=(s,t)=>{let e=Math.max(.05,wn(t));return Ye(t)+.045*(1-s*s/(e*e))},pi=(s,t)=>Fi(s,Ge(t)),cn=(s,t)=>{let e=Math.abs(s);if(t>Be&&e<di-.02)return Sn;if(t<=Be&&t>-2.12){let i=ss(t);if(e<i)return Fi(s,Ge(t))+Ws(t)*Math.pow(Math.max(0,1-Math.pow(e/i,3.2)),.42)}return Fi(s,Ge(t))},su=s=>ss(s),Vd=s=>wn(Ge(s))-.085;function ru(s){let t=new qi,e=s?.5:1,i=n=>Math.max(3,Math.round(n*e));for(let n of[1,-1])t.zone(1,.16,0),t.grid((a,o)=>Zl(Math.pow(a,.9),o,n),i(46),i(16),{flip:n<0});{t.zone(1,.22);let n=0,a=[];for(let o=0;o<=14;o++)a.push(Zl(n,o/14,1));for(let o of[1,-1]){let l=c=>c<Sn?0:di-.05+.07*Math.pow(V((c-Sn)/(Ye(0)-Sn),0,1),2);t.grid((c,h)=>{let d=Math.min(13,Math.floor(h*14)),f=h*14-d,u=a[d],g=a[d+1],m=G(u[0],g[0],f),p=G(u[1],g[1],f),x=Math.min(m,l(p));return[o*G(x,m,c),p,at.stern+.001+(p>Sn?.1*(p-Sn)*(1-c)*0:0)]},4,14,{flip:o<0})}}{for(let n of[1,-1])t.zone(5,.82),t.grid((a,o)=>{let l=G(at.stern,at.bow+.02,o),c=Ge(l),h=wn(c)-.035,d=Math.min(ss(l),h),f=G(d,h,a);return[n*f,Fi(f,c)-.004,l]},5,i(54),{flip:n<0});t.zone(5,.82),t.grid((n,a)=>{let o=G(-.5,.5,n),l=G(-1.84,-2.4,a);return[o,Fi(o,Ge(l))-.0055,l]},6,5,{flip:!1});for(let n of[1,-1]){t.zone(1,.3);let a=[];for(let o=0;o<=i(34);o++){let l=o/i(34),c=Hd(l),h=wn(l);a.push([n*(h-.02),Ye(l)+.012,c])}if(t.tube(a,.026,s?5:8),!s){t.color("#b9bdc2",.35,.9);let o=a.slice(6,33).map(l=>[l[0]-n*.028,l[1]+.034,l[2]]);t.tube(o,.011,6)}}}{t.zone(5,.85),t.grid((a,o)=>[G(-di+.04,di-.04,a),Sn+.012*Math.cos((a-.5)*3),G(at.stern-.01,Be,o)],4,8,{flip:!1}),t.zone(1,.34);for(let a of[1,-1])t.grid((o,l)=>{let c=G(at.stern,Be,o),h=Fi(di,Ge(c)),d=G(Sn-.01,h+.008,l),f=di-.05+.05*Math.pow(l,2.2);return[a*f,d,c]},10,5,{flip:a>0}),s||t.tube([[a*di,Fi(di,0)+.006,at.stern],[a*di,Fi(di,Ge(2))+.012,2.1],[a*di,Fi(di,Ge(Be))+.012,Be+.02]],.02,7);if(!s){t.color("#e9ebee",.5),t.box(0,Sn+.035,2.55,.06,.05,1.5,.015),t.color("#8e9399",.8);for(let a=0;a<4;a++)t.box(0,Sn+.016,.95+a*.78,1.38,.004,.012,.001)}t.zone(1,.3);let n=a=>{let o=ss(Be),l=V(Math.abs(a)/o,0,1);return Fi(a,Ge(Be))+Ws(Be)*Math.pow(1-Math.pow(l,3.2),.42)};t.grid((a,o)=>{let l=G(-di,di,a);return[l,G(Sn-.02,Math.max(Fi(di,Ge(Be)),n(V(l,-ss(Be),ss(Be)))),o),Be]},18,5,{flip:!1}),t.color("#0d1117",.12),t.box(0,.8,Be+.012,.56,.46,.02,.05),t.color("#d9dde1",.4);for(let a of[1,-1])t.box(a*.295,.8,Be+.02,.03,.5,.03,.01);if(t.box(0,.555,Be+.02,.62,.03,.035,.01),!s)for(let a of[1,-1])t.color("#14181d",.3),t.box(a*.485,.9,Be+.02,.16,.13,.035,.015),t.zone(7,.3),t.box(a*.485,.902,Be+.039,.13,.095,.004,.002)}{t.zone(1,.26),t.grid((l,c)=>{let h=G(Be,-2.13,c),d=ss(h),f=Ge(h),u=G(-1,1,l),g=Math.sign(u)*Math.pow(Math.abs(u),.8),m=d*g;return[m,Fi(m,f)+Ws(h)*Math.pow(Math.max(0,1-Math.pow(Math.abs(g),3.2)),.42),h]},i(26),i(24),{flip:!1});let n=(l,c)=>{let h=ss(l)*c;return[h,Fi(h,Ge(l))+Ws(l)*Math.pow(Math.max(0,1-Math.pow(c,3.2)),.42)]};for(let l of[1,-1])t.color("#0b1016",.06,.1),t.grid((c,h)=>{let d=G(.34,-1.5,c),f=Math.pow(Math.sin(Math.PI*V(c*.94+.06,0,1)),.45),u=G(.9965,G(.992,.945,f),h),g=n(d,u);return[l*(g[0]+.006),g[1]+.003,d]},i(18),4,{flip:l<0});let a=l=>Fi(0,Ge(l))+Ws(l);t.color("#10151b",.08,.1);let o=-1.52;if(t.box(0,a(o)+.022,o,.46,.035,.46,.015,[-.155,0,0]),!s){t.color("#c9cdd2",.35,.7);for(let l of[1,-1])t.box(l*.24,a(o)+.02,o,.018,.03,.5,.006,[-.155,0,0]),t.box(l*.33,a(0)+.012,.05,.022,.025,.95,.008,[-.05,0,0])}t.color("#151b22",.1,.1),t.box(0,a(.22)+.02,.24,.6,.03,.58,.015,[-.055,0,0])}if(t.part(2),t.zone(1,.3),t.grid((n,a)=>{let o=n*Math.PI*2,l=G(.62,-1.15,a),c=G(.3,.2,a),h=.036*(1-.4*a),d=Math.cos(o);return[Math.sin(o)*h*(1+d*.35),l,at.stern+.12+c*.5-d*c*.5]},12,5,{wrapU:!0,flip:!0}),t.color("#c4c8cc",.3,.9),t.box(0,.5,at.stern+.06,.09,.26,.13,.02),t.color("#16191d",.35,.2),t.tube([[0,.66,at.stern+.14],[0,.7,at.stern-.15],[0,.74,at.stern-.7],[0,.78,at.stern-1.22]],n=>.024-.006*n,9),s||(t.color("#2a2f35",.7),t.cyl([0,.775,at.stern-1],[0,.785,at.stern-1.24],.021,.021,9)),t.part(0),!s){t.color("#14171b",.4,.3),t.box(0,at.travY-.02,at.travZ,di*2-.1,.05,.06,.012),t.color("#4b5057",.3,.8),t.box(0,at.travY+.012,at.travZ,di*2-.16,.018,.028,.004),t.color("#111418",.35,.3),t.box(0,at.travY+.045,at.travZ,.11,.05,.08,.012),t.cyl([-.02,at.travY+.11,at.travZ],[.02,at.travY+.11,at.travZ],.042,.042,12);for(let n of[1,-1])t.box(n*.66,at.travY+.02,at.travZ,.05,.06,.1,.01)}{let n=(a,o,l,c)=>{t.color("#15181c",.38,.35),t.lathe([[0,0],[.078,0],[.08,.012],[.066,.03],[.056,.075],[.06,.112],[.072,.125]].map(h=>[h[0]*c,h[1]*c]),[a,o,l],s?8:16),t.color("#d7dadd",.16,1),t.lathe([[.072,.125],[.07,.136],[.045,.142],[0,.142]].map(h=>[h[0]*c,h[1]*c]),[a,o,l],s?8:16)};for(let a of[1,-1])n(a*.93,pi(.93,1.3)-.004,1.3,1.05),s||(n(a*.92,pi(.92,2.35)-.004,2.35,.85),n(a*.48,pi(.48,.1)+Ws(.1)*.86,.1,.72))}if(!s){let n=(o,l)=>{let c=Math.max(.05,ss(l)),h=Math.min(.999,Math.abs(o)/c);return Fi(o,Ge(l))+Ws(l)*Math.pow(1-Math.pow(h,3.2),.42)},a=["#c62828","#1c4fa0","#1d7a4a","#d8dadd"];for(let o of[1,-1]){for(let l=0;l<4;l++){let c=o*(.1+l*.022),h=o*(.3+l*.045),d=[[c,n(c,-.8)+.02,-.8],[o*(.2+l*.035),n(o*(.2+l*.035),-.62)+.016,-.62],[h,n(h,-.35)+.014,-.35],[h,n(h,.28)+.014,.28],[h,n(h,.46)+.016,.46]];t.color(a[(l+(o>0?0:2))%4],.85),t.tube(d,.0075,5,{caps:!1})}t.color("#0f1215",.45),t.box(o*.368,n(.368,.3)+.028,.3,.2,.045,.12,.012),t.color("#24292f",.4);for(let l=0;l<4;l++)t.box(o*(.3+l*.045),n(.36,.3)+.058,.33,.03,.02,.09,.005);t.color("#0f1215",.45),t.box(o*.29,n(.29,-.36)+.022,-.36,.16,.035,.06,.01)}for(let o of[1,-1])t.color("#3b4047",.35,.7),t.box(o*.86,pi(.86,-.05)+.012,-.05,.035,.018,.8,.004),t.color("#111418",.4),t.box(o*.86,pi(.86,-.05)+.045,-.1,.05,.06,.09,.01),t.color("#d8dadd",.85),t.tube([[o*.86,pi(.86,0)+.06,-.05],[o*.9,pi(.9,.6)+.04,.6],[o*.93,pi(.93,1.25)+.06,1.25]],.0075,5,{caps:!1})}{t.color("#d3d7da",.2,1);let n=[2.75,1.25,-.35,-1.85],a=[],o=[];for(let c of[1,-1]){let h=[],d=[];for(let x of n){let y=Ge(x),_=c*(wn(y)-.05),M=Ye(y);s||t.cyl([_,M,x],[_+c*.02,M+.58,x],.011,.009,6),h.push([_+c*.02,M+.575,x]),d.push([_+c*.012,M+.31,x])}let f=-3.05,u=Ge(f),g=c*(wn(u)-.04),m=Ye(u);h.push([g,m+.56,f]),d.push([g,m+.3,f]);let p=c*(wn(0)-.06);if(h.unshift([p,Ye(0)+.56,at.stern-.08]),d.unshift([p,Ye(0)+.3,at.stern-.08]),t.tube(h,s?.012:.0055,s?3:5,{caps:!1}),s||t.tube(d,.0055,5,{caps:!1}),!s){t.cyl([p,Ye(0),at.stern-.08],[p,Ye(0)+.57,at.stern-.08],.012,.012,7);let x=c*(wn(Ge(3.1))-.06);t.cyl([x,Ye(Ge(3.1)),3.1],[x,Ye(Ge(3.1))+.57,3.1],.012,.012,7),t.tube([[x,Ye(0)+.57,3.1],[p,Ye(0)+.57,at.stern-.16],[p,Ye(0)+.56,at.stern-.06],[c*.62,Ye(0)+.56,at.stern-.02]],.0125,7),t.cyl([c*.62,Ye(0)+.02,at.stern-.04],[c*.62,Ye(0)+.565,at.stern-.02],.0115,.0115,7)}}let l=[];for(let c=0;c<=16;c++){let h=G(-1,1,c/16),d=G(-4.28,-3.05,Math.pow(Math.abs(h),1.7)),f=Ge(Math.max(d,-4.1)),u=Math.sign(h)*Math.max((wn(f)-.02)*Math.pow(Math.abs(h),.35),Math.abs(h)*.2);l.push([u,Ye(f)+.57+.03*(1-h*h),d])}if(t.tube(l,s?.02:.014,s?4:8),!s)for(let c of[1,-1])for(let h of[-3.05,-3.8]){let d=Ge(h),f=c*(wn(d)-.035);t.cyl([f,Ye(d),h],[f*1.02,Ye(d)+.575,h-.1*(h<-3.5?1:0)],.013,.013,7)}}{let n=at.mastZ;t.color("#17191c",.28,.25),t.tube([[0,at.mastY,n],[0,4,n-.02],[0,7.5,n-.05],[0,at.mastTop,n-.02]].flatMap((c,h,d)=>h?[c]:[c]),c=>G(.068,.04,Math.pow(c,1.5)),s?6:12,{sy:1.4}),s||(t.color("#aeb3b8",.35,.8),t.box(0,at.mastY+.03,n,.24,.05,.3,.02),t.color("#3a3f45",.4,.5),t.box(0,6.2,n+.075,.02,8.7,.02,.003)),t.color("#17191c",.3,.25);for(let c of[1,-1])t.tube([[c*.04,at.spY,n],[c*.5,at.spY+.06,n+.17],[c*.95,at.spY+.1,n+.34]],h=>G(.026,.014,h),s?4:8,{sy:.5});t.color("#c9ced3",.3,.9);let a=s?.014:.0065,o=at.chain,l=s?3:5;for(let c of[1,-1])t.tube([[c*o[0],o[1],o[2]],[c*.95,at.spY+.1,n+.34],[c*.05,10.2,n]],a,l,{caps:!1}),s||(t.tube([[c*(o[0]-.06),o[1],o[2]+.06],[c*.05,at.spY-.05,n]],a*.9,l,{caps:!1}),t.color("#8d9298",.3,.9),t.cyl([c*o[0],o[1]-.06,o[2]],[c*(o[0]-.01),o[1]+.22,o[2]],.012,.012,6),t.color("#c9ced3",.3,.9));if(t.tube([[0,1,-4.05],[0,9.42,at.mastZ-.06]],a*1.1,l,{caps:!1}),t.tube([[0,at.mastTop-.06,n+.05],[0,.8,at.stern-.02]],a*.9,l,{caps:!1}),!s){t.color("#15181b",.4),t.box(0,at.mastTop+0,n+.02,.06,.05,.3,.01),t.cyl([0,at.mastTop,n-.1],[0,at.mastTop+.26,n-.1],.005,.005,5),t.part(5),t.color("#e02020",.5);let c=at.mastTop+.26,h=n-.1;t.cyl([0,c,h+.16],[0,c,h-.2],.005,.005,5),t.quad([-.001,c-.035,h+.1],[-.001,c+.035,h+.1],[-.001,c+.055,h+.24],[-.001,c-.055,h+.24]),t.quad([.001,c-.035,h+.1],[.001,c-.055,h+.24],[.001,c+.055,h+.24],[.001,c+.035,h+.1]),t.part(0)}}{t.part(1),t.color("#17191c",.3,.2);let n=at.boomY,a=at.gooZ+.06;t.tube([[0,n,a],[0,n+.015,a+at.boomL*.5],[0,n+.03,a+at.boomL]],.056,s?6:12,{sy:1.35}),t.color("#e6e8ea",.4),t.box(0,n+.03,a+at.boomL+.012,.1,.15,.03,.015),s||(t.color("#3a3f45",.4,.5),t.box(0,n+.095,a+at.boomL*.5,.02,.02,at.boomL*.96,.004),t.color("#101317",.4,.3),t.box(0,n-.1,a+2.56,.04,.07,.06,.01),t.cyl([-.018,n-.14,a+2.56],[.018,n-.14,a+2.56],.036,.036,12),t.color("#a9aeb3",.35,.8),t.box(0,n-.06,a+1,.05,.05,.12,.01)),t.color("#8f959b",.35,.7),t.tube([[0,at.mastY+.16,at.mastZ+.1],[0,n-.07,a+1]],s?.018:.02,s?4:8),t.part(0)}if(!s){t.part(7);let n=1.62,a=.62,o=.36;[["#cd2a3e",2],["#ffffff",1],["#436f4d",0]].forEach(([l,c])=>{t.color(l,.8),t.grid((h,d)=>[0,n+o*(c+d)/3,3.72+a*h],8,1,{uv:(h,d)=>[h,d,0]}),t.grid((h,d)=>[0,n+o*(c+d)/3,3.72+a*h],8,1,{uv:(h,d)=>[h,d,0],flip:!0})}),t.part(0)}for(let n of[1,-1]){t.zone(6,.22);let a=1.35,o=-.95;t.grid((l,c)=>{let h=n>0?G(a,o,l):G(o,a,l),d=Ge(h),f=G(.3,.67,c),u=.8;for(let m=0;m<14;m++){let p=Zl(d,u,1);u=V(u+(f-p[1])*.9,.3,1)}let g=Zl(d,u,1);return[n*(g[0]+.006),g[1],h]},14,4,{uv:(l,c)=>[l,c,1],flip:!1})}let r=t.build();return r.userData.tris=t.tris,r}var Ht=17,Te=21,$e=Ht*Te,Tn=Ht+2,as=Te+2,Xd=8.55,Gd=[[0,2.6],[.12,2.72],[.3,2.74],[.5,2.56],[.68,2.12],[.82,1.5],[.92,.86],[1,.035]],Wd=[[0,1.12],[.2,1.8],[.45,2.1],[.65,1.92],[.82,1.34],[.93,.66],[1,.02]],au=72*J,qd=(s,t)=>(Mi(s,V(t-.05,0,1))+Mi(s,t)*2+Mi(s,V(t+.05,0,1)))/4;function Ev(s,t,e){let i=2*s-1,r=t>.97||t<.03?Mi(Gd,t):qd(Gd,t),n=t>.97||t<.03?Mi(Wd,t):qd(Wd,t),a=i*au,o=Math.cos(au);return e[0]=r*Math.sin(a)/Math.sin(au),e[1]=Xd*t-.46*(1-i*i)*Math.pow(1-t,5)+.16*(1-i*i)*Math.sin(Math.PI*t),e[2]=n*(Math.cos(a)-o)/(1-o)+.34*Math.sin(Math.PI*Math.min(1,t*1.04)),e}var Ea=new Float64Array($e),ou=new Float64Array($e),Yd=new Float64Array($e),jd=new Float64Array($e),Zd=new Float64Array($e),Kd=new Float64Array($e),Jd=new Float64Array($e),Av=new Float64Array(Te),Ji=new Float64Array($e*3),zr=new Float64Array($e*2);{let s=[0,0,0];for(let i=0;i<Te;i++)for(let r=0;r<Ht;r++){let n=i*Ht+r;zr[n*2]=r/(Ht-1),zr[n*2+1]=i/(Te-1),Ev(r/(Ht-1),i/(Te-1),s),Ji[n*3]=s[0],Ji[n*3+1]=s[1],Ji[n*3+2]=s[2]}let t=(i,r)=>Math.hypot(Ji[i*3]-Ji[r*3],Ji[i*3+1]-Ji[r*3+1],Ji[i*3+2]-Ji[r*3+2]);for(let i=0;i<Te;i++)for(let r=0;r<Ht;r++){let n=i*Ht+r;r<Ht-1&&(Ea[n]=t(n,n+1),Av[i]+=Ea[n]),i<Te-1&&(ou[n]=t(n,n+Ht)),r<Ht-1&&i<Te-1&&(Yd[n]=t(n,n+Ht+1),jd[n]=t(n+1,n+Ht)),r<Ht-2&&(Zd[n]=t(n,n+2)),i<Te-2&&(Kd[n]=t(n,n+2*Ht))}let e=[0,0,0];for(let i=0;i<$e;i++)Jd[i]=Math.max(.02,Qd(Ji,i,e))}function Qd(s,t,e){let i=t%Ht,r=(t-i)/Ht,n=(i?t-1:t)*3,a=(i<Ht-1?t+1:t)*3,o=(r?t-Ht:t)*3,l=(r<Te-1?t+Ht:t)*3,c=s[a]-s[n],h=s[a+1]-s[n+1],d=s[a+2]-s[n+2],f=s[l]-s[o],u=s[l+1]-s[o+1],g=s[l+2]-s[o+2];return e[0]=u*d-g*h,e[1]=g*c-f*d,e[2]=f*h-u*c,Math.hypot(e[0],e[1],e[2])}var Rv=(()=>{let s=0;for(let t=0;t<Te-1;t++)s+=ou[t*Ht];return s})();var os=[0,pi(0,-2.72)+.3,-2.72],Ta=[0,at.spHead[1]+.12,at.spHead[2]-.02],rs=[0,at.poleY,at.poleZ-.01];var Cv=[0,0,0];function $d(s,t,e,i){let r=V((s-90)*.7,4,61)*J,n=Math.cos(r),a=Math.sin(r),o=at.poleL;e.tx=rs[0]+t*o*a,e.ty=rs[1]+.1,e.tz=rs[2]-o*n;let l=Mi([[80,34],[100,39],[135,60],[160,80],[180,91]],s),c=(180-s+l)*J,h=5.14;return e.cx=e.tx-t*Math.sin(c)*h,e.cy=e.ty+.08+.25*It(150,95,s)+(i||0)*.4,e.cz=e.tz-Math.cos(c)*h-(i||0)*.5,e}var Lr=(s,t,e,i)=>(1-i)*(1-i)*s+2*i*(1-i)*t+i*i*e,Kl=class{constructor(t){this.X=new Float64Array($e*3),this.Q=new Float64Array($e*3),this.V=new Float64Array($e*3),this.W=new Float64Array($e),this.F=new Float64Array($e*3),this.G=new Float64Array($e*3),this.seed=t||0,this.on=!1,this.reset(),this.P=[0,0,0],this.S=[0,0,0],this.Hd=[0,0,0],this.e1=[0,0,0],this.e2=[0,0,0],this.t1={},this.t2={},this.acc=0,this.pop=0}reset(){this.h=0,this.g=1,this.pl=0,this.pg=1,this.fl=0,this.A=150,this.U=4,this.fr=!0,this.vis=!1,this.ez=0,this.wv=0}full(t){this.h=1,this.g=0,this.pl=1,this.pg=t.side,this.fl=1,this.A=Math.abs(t.awa)/J,this.U=t.aws*.5144,this.vis=!0,this.fr=!0}phase(t,e){let i=t.spT>.5,r=Math.abs(t.awa)/J;this.up=i,i?(this.pl=this.g<.72?Pi(this.pl,1,e/.8):this.pl,this.h=Pi(this.h,1,e/1.75),this.h>.84&&(this.g=Pi(this.g,0,e/1.05))):(this.pl=Pi(this.pl,0,e/.7),this.h>.02&&(this.g=Pi(this.g,1,e/1)),this.g>.8&&(this.h=Pi(this.h,0,e/1.75))),this.vis&&this.h>.5?this.pg=Pi(this.pg,t.side,e*1.15):this.pg=Pi(this.pg,t.side,e*6);let n=i?G(.1,1,It(.7,.98,this.h)):G(.06,1,It(.55,.05,this.g));this.fl=ge(this.fl,n,i?3.4:5,e),this.A=ge(this.A,V(r,60,180),2.4,e),this.U=ge(this.U,V(t.aws*.5144,1.4,9),2,e),this.vis=this.h>.015||i}rig(t,e,i){let r=$d(this.A,1,this.t1,this.ez),n=$d(this.A,-1,this.t2,this.ez),a=It(-1,1,this.pg),o=It(0,1,1-this.g),l=this.P,c=this.S,h=this.B||(this.B=[0,0,0]);h[0]=os[0],h[1]=os[1],h[2]=os[2];let d=Math.sin(i*1.55+this.seed+.7*Math.sin(i*.53+this.seed*2));this.ez=ge(this.ez,.45*d*d*d+V(t.g||0,-.6,.8)*.5,1.8,e);let f=Math.sin(Math.PI*a)*.25,u=G(n.cx,r.tx,a),g=G(n.cy,r.ty,a)+f,m=G(n.cz,r.tz,a),p=G(n.tx,r.cx,a),x=G(n.ty,r.cy,a)+f,y=G(n.tz,r.cz,a),_=.9*Math.sin(Math.PI*o);l[0]=Lr(h[0],-1.2,p,o),l[1]=Lr(h[1],2.1,x,o),l[2]=Lr(h[2],-4.4,y,o),c[0]=Lr(h[0],1.2,u,o),c[1]=Lr(h[1],2.1,g,o),c[2]=Lr(h[2],-4.4,m,o);let M=this.h,w=M*M*(3-2*M)*.55+M*.45,b=this.Hd;b[0]=G(h[0],Ta[0],w),b[1]=G(h[1]+.1,Ta[1]-.26,w),b[2]=G(h[2],Ta[2]-.16,w),this.eh=w;let v=this.e1,S=this.e2,A=It(0,1,this.pl),T=this.pg>=0?1:-1;{let I=G(l[0],rs[0],a),E=G(l[1],rs[1],a),P=G(l[2],rs[2],a),z=G(rs[0],c[0],a),k=G(rs[1],c[1],a),O=G(rs[2],c[2],a),H=Math.sin(Math.PI*a)*.34;P-=H,O-=H;let Y=T*.6,$=pi(.6,-2)+.07;I=G(T>0?Y:Y*.62,I,A),E=G($,E,A),P=G(T>0?-.55:-3.55,P,A),z=G(T>0?Y*.62:Y,z,A),k=G($,k,A),O=G(T>0?-3.55:-.55,O,A);let K=z-I,ot=k-E,dt=O-P,Ct=Math.hypot(K,ot,dt)||1,Z=at.poleL,pt=a>.5?0:1;if(a>.98||a<.02)pt?(I=z-K/Ct*Z,E=k-ot/Ct*Z,P=O-dt/Ct*Z):(z=I+K/Ct*Z,k=E+ot/Ct*Z,O=P+dt/Ct*Z);else{let St=(I+z)/2,Lt=(E+k)/2,xt=(P+O)/2,Ot=Z/2/Ct;I=St-K*Ot,E=Lt-ot*Ot,P=xt-dt*Ot,z=St+K*Ot,k=Lt+ot*Ot,O=xt+dt*Ot}v[0]=I,v[1]=E,v[2]=P,S[0]=z,S[1]=k,S[2]=O}this.k=a,this.op=o}shape(t,e){let i=this.P,r=this.S,n=this.Hd,a=this.B,o=this.op,l=this.fl,c=r[0]-i[0],h=r[1]-i[1],d=r[2]-i[2],f=Math.hypot(c,h,d)||1,u=(i[0]+r[0])/2,g=(i[1]+r[1])/2,m=(i[2]+r[2])/2,p=n[0]-u,x=n[1]-g,y=n[2]-m,_=Math.hypot(p,x,y)||1;f<.3?(c=1,h=0,d=0):(c/=f,h/=f,d/=f),p/=_,x/=_,y/=_;let M=x*d-y*h,w=y*c-p*d,b=p*h-x*c,v=Math.hypot(M,w,b)||1;M/=v,w/=v,b/=v;let S=f/5.2,A=_/Xd,T=1+.03*Math.sin(t*1.2+this.seed)+.02*Math.sin(t*3.1+this.seed);for(let I=0;I<$e;I++){let E=zr[I*2],P=zr[I*2+1],z=2*E-1,k=V(l*1.35-(1-P)*.35,0,1),O=Math.max(o,k*It(0,.5,P)),H=G(G(.1,S,1-P),1,It(0,.55,P))*G(.1,1,O),Y=Ji[I*3]*H,$=Ji[I*3+1]*A,K=Ji[I*3+2]*G(.1,1,O)*T+(1-O)*(.1*Math.sin(P*9-t*6+z*2)+.06*Math.sin(P*17-t*9.5))*P;e[I*3]=u+c*Y+p*$+M*K,e[I*3+1]=g+h*Y+x*$+w*K,e[I*3+2]=m+d*Y+y*$+b*K}}sim(t,e,i,r){let n=this.X,a=this.V,o=this.Q,l=this.W,c=this.F;this.fr&&(this.shape(i,n),a.fill(0),this.fr=!1,this.acc=0,this.E=this.fl),this.acc+=Math.min(e,.05);let h=1/360,d=Math.floor(this.acc/h+.001);if(d<1)return;this.acc-=d*h,d>16&&(d=16);let f=V(Math.abs(t.awa),.9,Math.PI)*(t.awa<0?-1:1),u=this.U,g=Math.sin(r),m=Math.cos(r),p=-Math.sin(f),x=Math.cos(f),y=p*m,_=-p*g,M=x,w=-2.3*g,b=-2.3*m,v=V(3.4+u*1.35,5,13),S=this.fl,A=V(-(t.w||0),-1,1)*.55,T=0,I=0,E=Cv,P=this.seed,z=v*1.95*S*this.E,k=v*.95*G(.55,1,S),O=this.eh*9.25+.75,H=It(112,76,this.A),Y=this.P,$=this.S,K=this.Hd,ot=y,dt=_,Ct=M;{let qt=$[0]-Y[0],ie=$[1]-Y[1],Tt=$[2]-Y[2],N=K[0]-($[0]+Y[0])/2,Me=K[1]-($[1]+Y[1])/2,Kt=K[2]-($[2]+Y[2])/2,oe=Me*Tt-Kt*ie,lt=Kt*qt-N*Tt,Ae=N*ie-Me*qt,Pt=Math.hypot(oe,lt,Ae);if(Pt>3){ot+=oe/Pt*1.2,dt+=lt/Pt*1.2,Ct+=Ae/Pt*1.2;let Ut=Math.hypot(ot,dt,Ct)||1;ot/=Ut,dt/=Ut,Ct/=Ut}}for(let qt=0;qt<$e;qt++){let ie=qt*3,Tt=Qd(n,qt,E),N=Jd[qt],Me=E[0]/N,Kt=E[1]/N,oe=E[2]/N,lt=zr[qt*2],Ae=zr[qt*2+1];T+=Me*y+Kt*_+oe*M>0?(Me*y+Kt*_+oe*M)*N:0,I+=N;let Pt=1+.2*Math.sin(i*5.1-Ae*6+lt*3+P)+.16*Math.sin(i*8.7+Ae*9-lt*7+P*2)+.1*Math.sin(i*13.9-Ae*15+lt*11),Ut=1/(Tt/N+1e-6),L=y*u*Pt-a[ie]*.9,R=_*u*Pt-a[ie+1]*.9,W=M*u*Pt-a[ie+2]*.9,nt=(L*Me+R*Kt+W*oe)*Ut/Math.max(1.2,u),it=nt>0?1:V(1+nt*1.5*H,.1,1),ht=(Me*ot+Kt*dt+oe*Ct)*Ut,ft=ht<-.12?0:ht>.3?1:(ht+.12)/.42,tt=z*(.93+.07*Pt),et=tt*it*ft+k*(nt>0?nt:nt*H),ut=tt*(1-ft)*.85,Et=.32*(1-S*.55),D=et*Me+ut*ot+L*Et,Q=et*Kt+ut*dt+R*Et,st=et*oe+ut*Ct+W*Et;c[ie]=D+w+A*-n[ie+2]*2.2,c[ie+1]=Q+b,c[ie+2]=st+A*n[ie]*2.2}this.E=ge(this.E,V(T/I*2.1,.12,1),5.5,e);let Z=this.B,pt=O,St=this.g;for(let qt=0;qt<Te;qt++){let ie=(1-qt/(Te-1))*Rv,Tt=ie>pt;for(let N=0;N<Ht;N++){let Me=qt*Ht+N,Kt=Me*3;if(Tt){l[Me]&&(a[Kt]=a[Kt+1]=a[Kt+2]=0),l[Me]=0;let oe=N*.82+qt*.5+P,lt=.1+.05*Math.sin(N*2.1),Ae=Z[0]+Math.cos(oe)*lt,Pt=Z[1]-.1,Ut=Z[2]+Math.sin(oe)*lt,L=this.up?1:Math.min(1,e*14);n[Kt]+=(Ae-n[Kt])*L,n[Kt+1]+=(Pt-n[Kt+1])*L,n[Kt+2]+=(Ut-n[Kt+2])*L}else l[Me]=1}}let Lt=It(.55,.95,S)*It(.55,.05,St)*It(74,96,this.A)*1.5;if(Lt>.02){let qt=this.G,ie=1-Math.exp(-Lt*e);this.shape(i,qt);for(let Tt=0;Tt<$e;Tt++)if(l[Tt]){let N=Tt*3;n[N]+=(qt[N]-n[N])*ie,n[N+1]+=(qt[N+1]-n[N+1])*ie,n[N+2]+=(qt[N+2]-n[N+2])*ie}}let xt=this.P,Ot=this.S,Ve=this.Hd,Vt=this.pg>0?1:0,xe=It(.05,0,St)*It(.9,1,Math.abs(this.pg))*(this.pl>.95?1:0),Re=G(.3,0,xe),ae=G(.32,.16,It(.25,0,St)),je=Vt?Re:ae,ze=Vt?ae:Re,Di=0,Ce=Ht-1,Ni=Math.exp(-G(1.9,.9,S)*h),Ze=.03+.1*S;for(let qt=0;qt<d;qt++){for(let Tt=0,N=0;N<$e;N++,Tt+=3){if(!l[N]){o[Tt]=n[Tt],o[Tt+1]=n[Tt+1],o[Tt+2]=n[Tt+2];continue}a[Tt]=a[Tt]*Ni+c[Tt]*h,a[Tt+1]=a[Tt+1]*Ni+c[Tt+1]*h,a[Tt+2]=a[Tt+2]*Ni+c[Tt+2]*h,o[Tt]=n[Tt],o[Tt+1]=n[Tt+1],o[Tt+2]=n[Tt+2],n[Tt]+=a[Tt]*h,n[Tt+1]+=a[Tt+1]*h,n[Tt+2]+=a[Tt+2]*h}this.pin(Di,xt,ze),this.pin(Ce,Ot,je),this.pinHead(Ve);let ie=this.od=!this.od;wa(n,l,Ht,Te,ou,Ht,ie,1,Ze),wa(n,l,Ht-1,Te,Ea,1,ie,1,Ze),ie?wa(n,l,Ht-1,Te-1,Yd,Ht+1,ie,.55,.02):Pv(n,l,jd,.55,.02),qt&1&&(wa(n,l,Ht,Te-2,Kd,2*Ht,ie,.16,.05*S+.008),wa(n,l,Ht-2,Te,Zd,2,ie,.16,.04*S+.006)),this.pin(Di,xt,ze),this.pin(Ce,Ot,je),this.pinHead(Ve);for(let Tt=0,N=0;N<$e;N++,Tt+=3)l[N]&&(a[Tt]=(n[Tt]-o[Tt])/h,a[Tt+1]=(n[Tt+1]-o[Tt+1])/h,a[Tt+2]=(n[Tt+2]-o[Tt+2])/h)}for(let qt=0,ie=0;ie<$e;ie++,qt+=3){if(!l[ie])continue;let Tt=n[qt],N=n[qt+1],Me=n[qt+2],Kt=Math.abs(Tt)<1.25&&Me>-4.2&&Me<3.9,oe=Kt?pi(V(Tt,-1.2,1.2),Me)+.05:-Tt*g/m+.12;N<oe&&(n[qt+1]=oe,a[qt+1]<0&&(a[qt+1]=0),a[qt]*=.8,a[qt+2]*=.8)}}pin(t,e,i){if(!this.W[t])return;let r=this.X,n=t*3,a=r[n]-e[0],o=r[n+1]-e[1],l=r[n+2]-e[2],c=Math.sqrt(a*a+o*o+l*l);if(c>i){let h=i/(c||1);r[n]=e[0]+a*h,r[n+1]=e[1]+o*h,r[n+2]=e[2]+l*h}}pinHead(t){let e=this.X,i=(Te-1)*Ht;for(let r=0;r<Ht;r++,i++){if(!this.W[i])continue;let n=i*3,a=(r/(Ht-1)-.5)*.06;e[n]=t[0]+a,e[n+1]=t[1],e[n+2]=t[2]}}};function wa(s,t,e,i,r,n,a,o,l){let c=n*3;for(let h=0;h<i;h++){let d=a?h:i-1-h;if(n===Ht&&d>=Te-1)continue;let f=d*Ht,u=f*3;for(let g=0;g<e;g++,f++,u+=3){let m=u+c,p=t[f],x=t[f+n],y=p+x;if(y===0)continue;let _=s[m]-s[u],M=s[m+1]-s[u+1],w=s[m+2]-s[u+2],b=_*_+M*M+w*w,v=r[f],S=Math.sqrt(b)+1e-9,A=S-v,T=A*(A>0?o:l)/(S*y);s[u]+=_*T*p,s[u+1]+=M*T*p,s[u+2]+=w*T*p,s[m]-=_*T*x,s[m+1]-=M*T*x,s[m+2]-=w*T*x}}}function Pv(s,t,e,i,r){for(let n=Te-2;n>=0;n--)for(let a=0;a<Ht-1;a++){let o=n*Ht+a,l=(o+1)*3,c=(o+Ht)*3,h=t[o+1],d=t[o+Ht],f=h+d;if(f===0)continue;let u=s[c]-s[l],g=s[c+1]-s[l+1],m=s[c+2]-s[l+2],p=Math.sqrt(u*u+g*g+m*m)+1e-9,x=p-e[o],y=x*(x>0?i:r)/(p*f);s[l]+=u*y*h,s[l+1]+=g*y*h,s[l+2]+=m*y*h,s[c]-=u*y*d,s[c+1]-=g*y*d,s[c+2]-=m*y*d}}function lu(s,t,e,i){let r=1-.46*(i||0);for(let a=0;a<Te;a++)for(let o=0;o<Ht;o++){let l=a*Ht+o,c=e+((a+1)*Tn+o+1)*4,h=l*3;t[c]=s[h],t[c+1]=s[h+1],t[c+2]=s[h+2];let d=o?l-1:l,f=o<Ht-1?l+1:l,u=(o?Ea[l-1]:0)+(o<Ht-1?Ea[l]:0),g=d*3,m=f*3,p=0;o&&(p+=Math.hypot(s[h]-s[g],s[h+1]-s[g+1],s[h+2]-s[g+2])),o<Ht-1&&(p+=Math.hypot(s[m]-s[h],s[m+1]-s[h+1],s[m+2]-s[h+2])),t[c+3]=p/u*r}let n=(a,o)=>e+(o*Tn+a)*4;for(let a=1;a<=Te;a++)for(let o=0;o<4;o++)t[n(0,a)+o]=2*t[n(1,a)+o]-t[n(2,a)+o],t[n(Tn-1,a)+o]=2*t[n(Tn-2,a)+o]-t[n(Tn-3,a)+o];for(let a=0;a<Tn;a++)for(let o=0;o<4;o++)t[n(a,0)+o]=2*t[n(a,1)+o]-t[n(a,2)+o],t[n(a,as-1)+o]=2*t[n(a,as-2)+o]-t[n(a,as-3)+o]}var Jl=F,Iv=58,Ql=class{constructor(t,e,i){this.b=e,this.n=i;let r=this.N=i*Iv,n=new Ds(1,1,1,6,1,!0);n.translate(0,.5,0),this.mat=new ui({roughness:.85,metalness:0}),this.m=new gi(n,this.mat,r),this.m.frustumCulled=!1,this.m.castShadow=!1,this.m.receiveShadow=!!t.Q.shadow,this.m.count=0,this.m.renderOrder=-19;let a=new te(1,1,1);for(let l=0;l<r;l++)this.m.setColorAt(l,a);let o=l=>new te(...qi.col(l));this.c={sz:o("#e9e4d6"),j:o("#2f6fd0"),l:o("#c9483a"),s:o("#1f9a57"),g:o("#d6322b"),h:o("#e8d9b0"),t:o("#3a3f47")},this.M=new Jt,this.a=new Jl,this.d=new Jl,this.q=new ei,this.up=new Jl(0,1,0),this.s=new Jl,this.p0=[0,0,0],this.p1=[0,0,0]}seg(t,e,i,r,n){if(this.k>=this.N)return;let a=this.a.set(e[0],e[1],e[2]).applyMatrix4(t.vis.m),o=this.d.set(i[0],i[1],i[2]).applyMatrix4(t.vis.m).sub(a),l=o.length();l<.01||(o.divideScalar(l),this.q.setFromUnitVectors(this.up,o),this.M.compose(a,this.q,this.s.set(r,l,r)),this.m.setMatrixAt(this.k,this.M),this.m.setColorAt(this.k,n),this.k++)}rope(t,e,i,r,n,a,o,l){let c=this.p0,h=this.p1;c[0]=e[0],c[1]=e[1],c[2]=e[2];for(let d=1;d<=n;d++){let f=d/n,u=4*f*(1-f);h[0]=G(e[0],i[0],f)+(l||0)*u,h[1]=G(e[1],i[1],f)-r*u,h[2]=G(e[2],i[2],f),this.seg(t,c,h,a,o),c[0]=h[0],c[1]=h[1],c[2]=h[2]}}update(t,e){this.k=0;let i=0;for(let r of t){let n=this.b[r],a=n.vis;if(i>=this.n||n.cd>42)break;if((a.fade||0)>.05)continue;i++;let o=this.c;{let x=Math.sin(n.boom),y=Math.cos(n.boom),_=-x*2.62,M=at.gooZ+y*2.62,w=at.boomY-.14;for(let b of[-1,1])this.seg(n,[b*.022,at.travY+.11,at.travZ],[_+y*b*.02,w,M+x*b*.02],.0062,o.sz)}let l=a.jh,c=at.J+.05,h=a.ja,d=at.jibTack,f=-Math.sign(a.cs||1),u=pi(.86,-.05)+.09;if(l>.985){let p=[d[0]-Math.sin(h)*c,d[1]+.16,d[2]+Math.cos(h)*c];this.seg(n,p,[f*.86,u,-.1],.0068,o.j),this.seg(n,p,[-f*.1,1.32,at.mastZ-.24],.0064,o.l),this.seg(n,[-f*.1,1.32,at.mastZ-.24],[-f*.52,1.14,-.62],.0064,o.l),this.seg(n,[-f*.52,1.14,-.62],[-f*.86,u,-.1],.0064,o.l)}else if(l<.4){let p=[f*.1,1.02,-1.7];for(let x of[-1,1])this.rope(n,p,[x*.86,u,-.1],.02,3,.0064,x===f?o.j:o.l)}let g=n.spi;g&&g.vis&&this.spin(n,g,o,e);let m=n.crew;if(m&&m[3].h){let p=m[3].h[m[3].hh||0];this.seg(n,[n.tipx,.8,n.tipz],p,.0125,o.t);let x=m[2],y=x.h,_=x.gs>0?1:0;if(y&&!x.path.length){if(g&&g.vis){let M=-x.gs;this.rope(n,[M*.93,pi(.93,1.3)+.1,1.36],y[_],.1,4,.0062,o.s)}else this.rope(n,[0,.6,at.travZ],y[_],.05,3,.0062,o.sz);this.seg(n,y[_],y[1-_],.0062,g&&g.vis?o.s:o.sz)}}}this.m.count=this.k,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}spin(t,e,i,r){let n=e.X,a=(Ht-1)*3,o=((Te-1)*Ht+(Ht>>1))*3,l=[n[0],n[1],n[2]],c=[n[a],n[a+1],n[a+2]],h=[n[o],n[o+1],n[o+2]],d=G(.1,.75,e.g)*(1+.12*Math.sin((r||0)*2.1+e.seed));for(let u of[-1,1]){let g=u<0?l:c,m=[u*.97,.9,3.05],p=u===(e.pg>=0?1:-1),x=p?i.g:i.s,y=Math.min(d*(p?.5:1),Math.max(.03,(Math.min(g[1],m[1])-pi(.9,0))*.8+.1));this.rope(t,g,m,y,8,.0072,x,u*.16*e.g),this.seg(t,m,[u*.93,pi(.93,1.3)+.06,1.36],.0068,x)}this.rope(t,h,Ta,0,e.h<.97?3:1,.0066,i.h);let f=It(.25,1,e.pl);if(f>.02){let u=[(e.e1[0]+e.e2[0])/2,(e.e1[1]+e.e2[1])/2,(e.e1[2]+e.e2[2])/2];this.rope(t,[0,5.3,at.mastZ-.08],[u[0],u[1]+.04,u[2]],.04*(1-f),2,.0058,i.t),this.rope(t,[0,pi(0,-2.5)+.05,-2.5],[u[0],u[1]-.04,u[2]],.05,2,.0058,i.t)}}free(){this.m.geometry.dispose(),this.mat.dispose(),this.m.dispose()}};var Lv=`precision highp sampler2D; uniform sampler2D uSp; attribute vec4 iD; attribute vec3 iR; attribute vec3 iC1,iC2,iC3; varying vec2 vQ; varying vec4 vDD; varying vec3 vC1,vC2,vC3; varying vec3 vTu; varying vec2 vSq; varying float vPat; uniform float uT;
vec4 bsp(float t){ float a=1.-t,t2=t*t,t3=t2*t; return vec4(a*a*a,4.-6.*t2+3.*t3,1.+3.*t+3.*t2-3.*t3,t3)*.16666667; } vec4 bsd(float t){ float a=1.-t; return vec4(-a*a,3.*t*t-4.*t,1.+2.*t-3.*t*t,t*t)*.5; }
void spE(vec2 q,out vec4 P,out vec3 Du,out vec3 Dv){ vec2 g=clamp(q,0.,1.)*vec2(${Ht-1}.,${Te-1}.),c=min(floor(g),vec2(${Ht-2}.,${Te-2}.)),f=g-c; vec4 bu=bsp(f.x),bv=bsp(f.y),du=bsd(f.x),dv=bsd(f.y); ivec2 o=ivec2(int(c.x),int(iR.x+.5)*${as}+int(c.y)); P=vec4(0.); Du=vec3(0.); Dv=vec3(0.);
 for(int j=0;j<4;j++){ vec4 a=texelFetch(uSp,o+ivec2(0,j),0),b=texelFetch(uSp,o+ivec2(1,j),0),d=texelFetch(uSp,o+ivec2(2,j),0),e=texelFetch(uSp,o+ivec2(3,j),0); vec4 s=a*bu.x+b*bu.y+d*bu.z+e*bu.w; vec3 w=a.xyz*du.x+b.xyz*du.y+d.xyz*du.z+e.xyz*du.w; P+=s*bv[j]; Du+=w*bv[j]; Dv+=s.xyz*dv[j]; } }`,tp="vec4 P4; vec3 Du,Dv; spE(uv,P4,Du,Dv); vec3 nO=normalize(cross(Du,Dv)+vec3(0.,1e-5,0.)); { float e=smoothstep(.80,1.,iR.y>0.?1.-uv.x:uv.x)*sin(3.1416*min(1.,uv.y*1.03)); P4.xyz+=nO*e*.045*(sin(uT*21.-uv.y*31.+iR.z)*.6+sin(uT*33.+uv.y*47.)*.4); }",zv=`varying vec2 vQ; varying vec4 vDD; varying vec3 vC1,vC2,vC3; varying vec3 vTu; varying vec2 vSq; varying float vPat; uniform sampler2D uAtl,uLogo; uniform float uTr,uNightK,uT;
#ifdef SIMA
#define FADEOUT(k) diffuseColor.a=1.-k;
#else
float by4(vec2 p){vec2 q=mod(floor(p),4.);float a=mod(q.x+q.y*2.,4.);return (mod(q.x*2.+q.y*3.+floor(a*.5),4.)*4.+mod(q.x+q.y*2.,4.)+.5)/16.;}
#define FADEOUT(k) if(k>by4(gl_FragCoord.xy)) discard;
#endif
float ln(float x,float c,float w){float f=fwidth(x)+1e-5;return 1.-smoothstep(w,w+f*1.2,abs(x-c));}
float st(float a,float x){float f=fwidth(x)+1e-5;return smoothstep(a-f*.6,a+f*.6,x);}
float bn(float x,float a,float b){return st(a,x)*(1.-st(b,x));}
/* varratok és színminta: a fejtől sugárirányú, középen függőleges, alul a két saroktól sugárirányú panelek */
float gS; float gB; void spin(vec2 q,out vec3 cc,out float shd){
  float s=q.x*2.-1.,as=abs(s),y=q.y; float hy=y+.045*(1.-s*s); /* a vízszintes varratok ívesek */ float up=st(.60,hy),lo=1.-st(.30,hy),mi=(1.-up)*(1.-lo);
  float pu=q.x*8.,fu=fract(pu); vec2 c=vec2((1.-as)*3.05,y*8.6); float an=atan(c.y,max(c.x,1e-3))/1.5708*6.5,fa=fract(an); float rr=length(c);
  float sm=0.; float fwu=fwidth(pu)+1e-5; sm+=(1.-smoothstep(.012,.012+fwu,min(fu,1.-fu)))*(1.-lo)*step(.5,pu)*step(pu,7.5); float fwa=fwidth(an)+1e-5; sm+=(1.-smoothstep(.014,.014+fwa,min(fa,1.-fa)))*lo*step(.35,rr); sm+=ln(s,0.,.004)*lo; sm+=ln(hy,.60,.0014)+ln(hy,.30,.0014)+ln(hy,.45,.0010)*.7+ln(hy,.78,.0010)*.6; sm=min(sm,1.); gS=sm;
  /* a varratok közt a vászon párnásan domborodik */ gB=((1.-lo)*(fu-.5)+lo*(fa-.5)*(s<0.?-1.:1.)*.8)*smoothstep(1.2,.25,fwu)*(1.-smoothstep(.93,1.,y)*.7);
  float edge=max(1.-smoothstep(.010,.010+fwidth(q.x)*1.2,min(q.x,1.-q.x)),1.-smoothstep(.006,.006+fwidth(q.y)*1.2,y)); float pt=max(1.-st(.62,rr),1.-st(.62,(1.-y)*8.6)); /* sarokerősítés */
  float al=step(.5,fract(floor(pu)*.5)); float k=floor(vPat+.5); vec3 a=vC1,b=vC2,d=vC3; cc=a;
  if(k==1.){ cc=mix(mix(a,b,al*up),d,lo); } else if(k==2.){ cc=mix(a,b,al); cc=mix(cc,d,bn(hy,.45,.60)); } else if(k==3.){ cc=mix(a,b,bn(hy,.45,.60)); cc=mix(cc,d,bn(hy,.30,.45)); cc=mix(cc,b,up*st(.78,hy)); }
  else if(k==4.){ float ch=y-as*.20; cc=mix(a,b,bn(ch,.42,.56)); cc=mix(cc,d,bn(ch,.28,.36)); cc=mix(cc,d,bn(ch,.62,.66)); } else if(k==5.){ cc=mix(a,b,st(0.,s)); cc=mix(cc,d,(1.-st(.05,as))); } else if(k==6.){ cc=mix(a,b,1.-st(.28,as)); cc=mix(cc,d,bn(as,.28,.36)); } else if(k==7.){ cc=mix(a,b,al*(1.-lo)); cc=mix(cc,d,lo*step(.5,fract(floor(an)*.5))); }
  shd=1.-sm*.125-pt*.05-edge*.10; cc=mix(cc,cc*.93,pt); cc=mix(cc,mix(d,cc,.35),edge*step(.5,k)*.8); }
vec4 dcs(vec2 q,vec4 r,vec2 o,vec2 s){ vec2 t=(q-r.xy)/(r.zw-r.xy); if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return vec4(0.); if(!gl_FrontFacing) t.x=1.-t.x; return texture2D(uAtl,vDD.xy+(o+vec2(t.x,1.-t.y)*s)*vDD.z); }`,Dv=`#include <normal_fragment_maps>
 { float sq=clamp(vSq.x,.06,1.); float fo=clamp(sqrt(max(0.,1./(sq*sq)-1.))*.62,0.,1.35)*smoothstep(1.02,.90,sq); float ph=6.2832*(vQ.x*9.+.42*sin(vQ.y*8.+vPat*2.+uT*.6)+.20*sin(vQ.y*19.-uT*1.1)); vec3 tu=normalize(vTu)*(gl_FrontFacing?1.:1.); float w1=smoothstep(3.6,1.4,fwidth(ph)); normal=normalize(normal+tu*(fo*(cos(ph)+.35*cos(ph*2.3+1.))*w1+gB*.34)); }`,Nv=`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 Ld=directionalLights[0].direction; float tl=max(dot(-normal,Ld),0.); float sT=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 { DirectionalLightShadow ds=directionalLightShadows[0]; vec4 sc=vDirectionalShadowCoord[0]; sc.z-=.0036*sc.w; sT=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,sc):1.; }
#endif
 vec3 tc=diffuseColor.rgb; tc=tc*mix(vec3(1.),tc,.4); float ly=mix(.35,1.,clamp(vSq.x,0.,1.)); reflectedLight.directDiffuse+=tc*directionalLights[0].color*(1.02*tl+.14)*uTr*sT*ly*.3183*(1.-gS*.35); }
#endif
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.90,.74)*uNightK*mix(.075,.022,vQ.y);`,ep=(s,t,e,i,r)=>{if(Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+Lv),i&&(s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",i)),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",e),i&&(s.vertexShader=s.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 { mat3 im=mat3(instanceMatrix); vTu=normalMatrix*(im*Du); }`)),r){s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+zv);for(let[n,a]of r)s.fragmentShader.includes(n)||console.warn("hiányzó árnyaló-részlet",n),s.fragmentShader=s.fragmentShader.replace(n,a)}},tc=class{constructor(t,e,i,r,n){this.E=t,this.b=e,this.n=r;let a=this.N=e.length,o=t.Q,l=o.lite;this.g=new Qe,this.T=new Float32Array(Tn*as*a*4);let c=this.tex=new yn(this.T,Tn,as*a,_i,yi);c.minFilter=c.magFilter=Ie,c.generateMipmaps=!1,c.needsUpdate=!0,this.U={...i,uSp:{value:c},uLogo:{value:kv(n)}};let h=new Ui(1,1,l?26:44,l?34:56);[["iD",4],["iR",3],["iC1",3],["iC2",3],["iC3",3]].forEach(([x,y])=>h.setAttribute(x,new si(new Float32Array(a*y),y).setUsage(Wi)));let f=new ui({roughness:.46,metalness:0,side:Oe,envMapIntensity:.9});o.msaa>1&&(f.alphaToCoverage=!0,f.defines={...f.defines,SIMA:1});let u="vec3 transformed=P4.xyz; vQ=uv; vDD=iD; vC1=iC1; vC2=iC2; vC3=iC3; vSq=vec2(clamp(P4.w,0.,1.2),0.); vPat=floor(iR.z*.01);";f.onBeforeCompile=x=>ep(x,this.U,u,tp+" vec3 objectNormal=nO;",[["#include <color_fragment>",`#include <color_fragment>
 FADEOUT(vDD.w) vec3 cc; float shd; spin(vQ,cc,shd); if(vPat<.5){ vec2 t=(vQ-vec2(.225,.425))/vec2(.55,.142); t.x+=(t.y-.5)*0.; if(t.x>0.&&t.y>0.&&t.x<1.&&t.y<1.){ if(!gl_FrontFacing) t.x=1.-t.x; vec4 lg=texture2D(uLogo,t); cc=mix(cc,lg.rgb,lg.a*.98); shd=mix(shd,1.,lg.a*.5); } } else { vec4 bd=dcs(vQ,vec4(.36,.395,.64,.585),vec2(0.,.5),vec2(.5,.5)); vec3 bc=dot(vC1,vec3(.3,.6,.1))>.35?vec3(.03,.05,.12):vec3(.95); cc=mix(cc,bc,bd.a*.9); } diffuseColor.rgb=cc*shd;`],["#include <normal_fragment_maps>",Dv],["#include <lights_fragment_end>",Nv]]),f.customProgramCacheKey=()=>"spinakker";let g=new _n({side:Oe});g.onBeforeCompile=x=>ep(x,this.U,tp+u+"vTu=vec3(0.);",null,null),g.customProgramCacheKey=()=>"spinakker-d";let m=this.m=new gi(h,f,a);m.customDepthMaterial=g,m.frustumCulled=!1,m.castShadow=m.receiveShadow=!!o.shadow,m.renderOrder=-20,m.count=0,this.g.add(m);let p=Uv(l);this.pm=new ui({vertexColors:!0,roughness:.34,metalness:.25}),this.p=new gi(p,this.pm,a),this.p.frustumCulled=!1,this.p.castShadow=!!o.shadow,this.p.renderOrder=-19,this.g.add(this.p),this.V=[0,0,0].map(()=>new F),this.q=new ei,this.X=new Jt,this.one=new F(1,1,1),this.up=new F(0,1,0),e.forEach((x,y)=>{x.spi=new Kl(y*1.71+.4),x.spi.row=y,x.spi.pat=x.me?0:1+(y*3+1)%7}),this.fc=0}update(t,e,i){let r=this.b,n=this.m.geometry.attributes,a=0,o=0,l=!1;if(this.fc++,t.forEach((u,g)=>{let m=r[u],p=m.spi,x=m.vis;if(p.phase(m,e),(p.vis||this.fc<3)&&p.rig(m,e,i),!p.vis){p.shown&&(p.shown=!1,p.fr=!0);return}p.shown=!0,o<this.n&&!m.far?(o++,p.sim(m,e,i,x.roll||0),p.an=!1,lu(p.X,this.T,p.row*Tn*as*4,p.g),l=!0):(p.fr=!0,(!p.an||(this.fc+u)%3===0)&&(p.shape(i,p.X),lu(p.X,this.T,p.row*Tn*as*4,p.g),l=!0),p.an=!0),this.m.setMatrixAt(a,x.m);let _=m.col.sp;n.iD.setXYZW(a,x.cell[0],x.cell[1],x.cell[2],x.fade||0),n.iR.setXYZ(a,p.row,p.pg,p.pat*100+u%7),n.iC1.setXYZ(a,_[0][0],_[0][1],_[0][2]),n.iC2.setXYZ(a,_[1][0],_[1][1],_[1][2]),n.iC3.setXYZ(a,_[2][0],_[2][1],_[2][2]),a++}),this.m.count=a,this.sims=o,a){this.m.instanceMatrix.needsUpdate=!0;for(let u in n)n[u].isInstancedBufferAttribute&&(n[u].needsUpdate=!0)}l&&(this.tex.needsUpdate=!0);let c=0,[h,d,f]=this.V;for(let u of t){let g=r[u],m=g.spi;if(g.cd>170||(g.vis.fade||0)>.4)continue;h.fromArray(m.e1),d.fromArray(m.e2).sub(h);let p=d.length()||1;d.divideScalar(p),this.q.setFromUnitVectors(this.up,d),this.X.compose(h,this.q,this.one.set(1,p/at.poleL,1)),this.X.premultiply(g.vis.m),this.p.setMatrixAt(c++,this.X)}this.p.count=c,this.p.instanceMatrix.needsUpdate=!0}free(){this.tex.dispose(),this.U.uLogo.value.dispose()}};function kv(s){let t=document.createElement("canvas");if(t.width=1024,t.height=352,s){let i=t.getContext("2d");i.imageSmoothingQuality="high",i.drawImage(s,0,0,1024,352)}let e=new Zn(t);return e.colorSpace=Xe,e.anisotropy=8,e.generateMipmaps=!0,e.minFilter=vi,e}function Uv(s){let t=at.poleL,e=[[0,0],[.018,0],[.022,.03],[.022,.11],[.036,.12],[.037,.5],[.037,t-.5],[.036,t-.12],[.022,t-.11],[.022,t-.03],[.018,t],[0,t]].map(a=>new kt(a[0],a[1])),i=new Ns(e,s?6:12),r=i.attributes.position.count,n=new Float32Array(r*3);for(let a=0;a<r;a++){let o=i.attributes.position.getY(a),l=o<.115||o>t-.115,c=Math.abs(o-.3)<.19||Math.abs(o-t+.3)<.19,h=l?[.55,.57,.6]:c?[.62,.02,.03]:[.018,.02,.024];n.set(h,a*3)}return i.setAttribute("color",new ti(n,3)),i}var He=1.78,Nt={ua:.186*He,fa:.146*He,hand:.108*He,th:.245*He,sh:.246*He,an:.039*He},qs=19,ee={pel:0,sp:1,ch:2,nk:3,hd:4,cl:[5,9],ua:[6,10],fa:[7,11],ha:[8,12],th:[13,16],sh:[14,17],ft:[15,18]},ls=40*Math.PI/180,Bn=(()=>{let s=[];return s[0]=[0,.53*He,0],s[1]=[0,.585*He,.012],s[2]=[0,.685*He,.012],s[3]=[0,.832*He,.022],s[4]=[0,.884*He,.004],[-1,1].forEach((t,e)=>{let i=[t*.115*He,.792*He,.004],r=[t*Math.sin(ls),-Math.cos(ls),0];s[ee.cl[e]]=[t*.03,.8*He,-.02],s[ee.ua[e]]=i;let n=s[ee.fa[e]]=[i[0]+r[0]*Nt.ua,i[1]+r[1]*Nt.ua,i[2]];s[ee.ha[e]]=[n[0]+r[0]*Nt.fa,n[1]+r[1]*Nt.fa,n[2]],s[ee.th[e]]=[t*.048*He,.53*He,0],s[ee.sh[e]]=[t*.048*He,.285*He,0],s[ee.ft[e]]=[t*.048*He,.039*He,0]}),s})(),cu=class{constructor(t){this.q=t,this.p=[],this.n=[],this.uv=[],this.z=[],this.si=[],this.sw=[],this.ix=[]}loft(t,e,i,r){this.q<.4&&t.length>5&&(typeof i=="function"&&i||(t=t.filter((g,m)=>m===0||m===t.length-1||!(m&1)||g.zn!=null&&t[m-1].zn!==g.zn||g.zn!=null&&t[m+1]&&t[m+1].zn!==g.zn)));{let u=t[0],g=t[Math.min(t.length-1,1)],m=u.x[1]*u.z[2]-u.x[2]*u.z[1],p=u.x[2]*u.z[0]-u.x[0]*u.z[2],x=u.x[0]*u.z[1]-u.x[1]*u.z[0],y=0;for(let _=1;_<t.length;_++){let M=m*(t[_].c[0]-u.c[0])+p*(t[_].c[1]-u.c[1])+x*(t[_].c[2]-u.c[2]);Math.abs(M)>Math.abs(y)&&(y=M)}r=Object.assign({},r,{flip:y<0})}let n=r.a0==null?0:r.a0,a=r.a1==null?Math.PI*2:r.a1,o=a-n>6.28,l=Math.max(4,Math.round(e*this.q)),c=this.p.length/3,h=t.length,d=(u,g)=>{let m=t[u],p=n+(a-n)*g/l,x=m.e||1,y=Math.cos(p),_=Math.sin(p),M=Math.sign(y)*Math.pow(Math.abs(y),x)*m.rx*(_>0&&m.fx?m.fx:1),w=Math.sign(_)*Math.pow(Math.abs(_),x)*m.rz*(_>0?m.bk||1:m.fr||1);return[m.c[0]+m.x[0]*M+m.z[0]*w,m.c[1]+m.x[1]*M+m.z[1]*w,m.c[2]+m.x[2]*M+m.z[2]*w]};for(let u=0;u<h;u++)for(let g=0;g<=l;g++){let m=d(u,g);r.min&&m[1]<r.min&&(m[1]=r.min);let p=d(u,g-.5),x=d(u,g+.5),y=d(Math.max(0,u-1),g),_=d(Math.min(h-1,u+1),g),M=x[0]-p[0],w=x[1]-p[1],b=x[2]-p[2],v=_[0]-y[0],S=_[1]-y[1],A=_[2]-y[2],T=w*A-b*S,I=b*v-M*A,E=M*S-w*v,P=(Math.hypot(T,I,E)||1)*(r.flip?-1:1);this.p.push(...m),this.n.push(T/P,I/P,E/P),this.uv.push(g/l,u/(h-1)),this.z.push(typeof i=="function"?i(u,g/l,m):t[u].zn!=null?t[u].zn:i),this.wt(t[u].w,m)}for(let u=0;u<h-1;u++)for(let g=0;g<l;g++){let m=c+u*(l+1)+g,p=m+1,x=m+l+1,y=x+1;r.flip?this.ix.push(m,x,p,p,x,y):this.ix.push(m,p,x,p,y,x)}let f=(u,g)=>{let m=t[u],p=this.p.length/3,x=t[u?u-1:1].c,y=[m.c[0]-x[0],m.c[1]-x[1],m.c[2]-x[2]],_=Math.hypot(...y)||1;this.p.push(m.c[0]+y[0]/_*(m.dome||0),m.c[1]+y[1]/_*(m.dome||0),m.c[2]+y[2]/_*(m.dome||0)),this.n.push(y[0]/_,y[1]/_,y[2]/_),this.uv.push(.5,u?1:0),this.z.push(typeof i=="function"?i(u,.5,m.c):m.zn!=null?m.zn:i),this.wt(m.w,m.c);let M=c+u*(l+1);for(let w=0;w<l;w++)g?this.ix.push(M+w,M+w+1,p):this.ix.push(M+w+1,M+w,p)};return o&&!r.open&&(f(0,!1),f(h-1,!0)),this}wt(t,e){let i=typeof t=="function"?t(e):t,r=[0,0,0,0],n=[0,0,0,0];i.slice(0,4).forEach((o,l)=>{r[l]=o[0],n[l]=o[1]});let a=n[0]+n[1]+n[2]+n[3];this.si.push(...r),this.sw.push(...n.map(o=>o/a))}build(){let t=new Fe,e=(i,r)=>new ce(i,r);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.uv,2)),t.setAttribute("aZ",e(this.z,1)),t.setAttribute("aSi",e(this.si,4)),t.setAttribute("aSw",e(this.sw,4)),t.setIndex(this.ix),t.userData.tris=this.ix.length/3,t}},hn=[1,0,0],$i=[0,0,1],Fv=s=>{let t=s[1]/He,e=It(.545,.615,t),i=It(.635,.715,t),r=It(.822,.852,t),n=It(.872,.902,t);return[[0,1-e],[1,e*(1-i)],[2,i*(1-r)],[3,r*(1-n)],[4,n]].filter(o=>o[1]>.002).sort((o,l)=>l[1]-o[1])};function ip(s,t){let e=new cu(s),i=s>.7,r=g=>g*He,n=(g,m,p,x)=>({c:[0,r(g),x&&x.z||0],x:hn,z:$i,rx:m,rz:p,e:x&&x.e||.92,w:Fv,bk:x&&x.bk,fr:x&&x.fr,dome:x&&x.dome,zn:x&&x.zn}),a=t?1.05:1,o=t?.88:1,l=t?.9:1,c=t?.93:1;e.loft([n(.478,.075,.07,{zn:2}),n(.492,.132*a,.104,{zn:2}),n(.52,.166*a,.121,{zn:2,bk:1.1}),n(.555,.17*a,.121,{zn:2,bk:1.08}),n(.588,.156*a,.112,{zn:2}),n(.592,.154,.112,{zn:1}),n(.64,.146*o,.108,{zn:1}),n(.69,.152*l,.113,{zn:1}),n(.735,.163*l,.121,{zn:1,fr:t?1.1:1.02}),n(.775,.166*l,.116,{zn:1}),n(.808,.148*l,.096,{zn:1}),n(.829,.098,.074,{zn:1,z:.01}),n(.838,.066,.064,{zn:1,z:.014}),n(.845,.057,.06,{zn:0,z:.013}),n(.872,.053,.058,{zn:0,z:.008}),n(.905,.05,.056,{zn:0,z:.01})],18,1);let h=(g,m,p,x,y)=>({c:[0,g,x],x:hn,z:$i,rx:m,rz:p,e:y&&y.e||.94,w:[[4,1]],dome:y&&y.dome||0,fr:y&&y.fr,bk:y&&y.bk}),d=t?.955:1,f=.87*He,u=g=>f+g*.13*He;e.loft([h(u(0),.026*d,.022,-.066,{dome:.006}),h(u(.05),.043*d,.042,-.052),h(u(.14),.056*d,.066,-.03),h(u(.26),.064*d,.083,-.013),h(u(.42),.07*d,.092,-.004),h(u(.58),.0745*d,.096,.002),h(u(.72),.076*d,.097,.005),h(u(.85),.07*d,.088,.006),h(u(.945),.05*d,.062,.006),h(u(.99),.022,.027,.006,{dome:.004})],18,0),i&&(e.loft([{c:[0,u(.56),-.093],x:hn,z:$i,rx:.007,rz:.007,w:[[4,1]]},{c:[0,u(.44),-.101],x:hn,z:$i,rx:.01,rz:.013,w:[[4,1]]},{c:[0,u(.345),-.103],x:hn,z:$i,rx:.0145,rz:.017,w:[[4,1]]},{c:[0,u(.315),-.096],x:hn,z:$i,rx:.011,rz:.01,w:[[4,1]]}],8,0),[-1,1].forEach(g=>e.loft([-.032,-.02,0,.018,.028].map((m,p)=>({c:[g*(.072*d+.008),u(.47)+m,.008+m*.25],x:hn,z:$i,rx:[.003,.009,.011,.01,.003][p],rz:[.006,.014,.018,.017,.007][p],w:[[4,1]]})),8,0)));{let g=(m,p,x)=>({c:[0,u(m),x],x:hn,z:$i,rx:.0765*d+p,rz:.0965+p,w:[[4,1]],e:.94});e.loft([g(.475,.001,-.004),g(.49,.0065,-.004),g(.6,.0065,-.002),g(.615,.001,-.002)],16,7,{a0:-Math.PI*.97,a1:-Math.PI*.03})}e.loft([h(u(.665),.0795*d,.101,.004),h(u(.7),.0815*d,.1035,.005),h(u(.82),.079*d,.099,.006),h(u(.925),.064*d,.08,.006),h(u(1),.038,.048,.006),h(u(1.03),.01,.012,.006,{dome:.002})],18,5,{open:!0});{let g=(m,p,x,y)=>({c:[0,x,m],x:hn,z:[0,1,0],rx:p,rz:y,w:[[4,1]],e:.8});e.loft([g(-.075,.066,u(.715),.005),g(-.108,.064,u(.69),.005),g(-.145,.054,u(.66),.0045),g(-.172,.034,u(.64),.004),g(-.18,.012,u(.634),.003)],12,5)}{let g=(m,p,x)=>({c:[0,u(m),x],x:hn,z:$i,rx:.076*d+p,rz:.0965+p,w:[[4,1]]});if(e.loft([g(t?.16:.26,t?-.01:-.004,.01),g(t?.24:.32,.005,.01),g(.5,.008,.008),g(.7,.007,.007)],14,6,{a0:-.05,a1:Math.PI+.05}),t){let m=[[.098,.62,.013],[.128,.56,.021],[.15,.36,.025],[.158,.08,.022],[.15,-.22,.017],[.138,-.46,.006]];e.loft(m.map(([p,x,y],_)=>({c:[0,u(x),p],x:hn,z:_<1?[0,1,0]:[0,.3,1],rx:y,rz:y*.9,w:[[4,1-_*.14],[3,_*.14]]})),8,6)}}[-1,1].forEach((g,m)=>{let p=Bn[ee.ua[m]],x=[g*Math.sin(ls),-Math.cos(ls),0],y=[-g*x[1],g*x[0],0],_=E=>[p[0]+x[0]*E,p[1]+x[1]*E,p[2]],M=E=>{let P=It(-.06,.03,E),z=It(Nt.ua-.045,Nt.ua+.045,E);return[[ee.ua[m],P*(1-z)],[ee.cl[m],(1-P)*.6],[2,(1-P)*.4],[ee.fa[m],z]].filter(k=>k[1]>.002).sort((k,O)=>O[1]-k[1])},w=t?.9:1,b=[[-.062,.026,.03],[-.052,.043,.046],[-.028,.058,.06],[.002,.065,.0655],[.045,.0625,.063],[.1,.0545,.056],[.17,.05,.053],[.24,.046,.048],[.295,.043,.044],[Nt.ua,.043,.0445],[Nt.ua+.035,.044,.044],[Nt.ua+.085,.0425,.043],[Nt.ua+.15,.0365,.037],[Nt.ua+.205,.032,.0315],[Nt.ua+.236,.0305,.0295],[Nt.ua+.24,.0265,.025]];e.loft(b.map(([E,P,z])=>({c:_(E),x:y,z:$i,rx:P*w*c,rz:z*w*c,w:M(E),e:.96})),12,1);let v=[p[0]+x[0]*(Nt.ua+Nt.fa),p[1]+x[1]*(Nt.ua+Nt.fa),p[2]],S=[[ee.ha[m],1]],A=[-g*Math.cos(ls),-Math.sin(ls),0],T=t?.9:1,I=[[-.03,0,.0235,.0205,0],[0,.001,.026,.019,0],[.03,.002,.0355,.0165,0],[.065,.003,.0425,.0155,0],[.093,.005,.042,.014,0],[.114,.013,.0405,.0125,.7],[.126,.03,.0385,.0115,1.25],[.124,.05,.0365,.0105,1.75],[.112,.066,.032,.009,2.2],[.103,.074,.022,.006,2.4]];if(e.loft(I.map(([E,P,z,k,O])=>{let H=[Math.cos(O)*A[0]-Math.sin(O)*x[0],Math.cos(O)*A[1]-Math.sin(O)*x[1],0];return{c:[v[0]+(x[0]*E+A[0]*P)*T,v[1]+(x[1]*E+A[1]*P)*T,v[2]],x:$i,z:H,rx:z*T,rz:k*T,w:E<0?[[ee.fa[m],.7],[ee.ha[m],.3]]:S,e:.78}}),10,0),i){let E=[[.012,.006,-.02,.0135],[.034,.012,-.036,.013],[.058,.022,-.045,.0115],[.08,.036,-.044,.01],[.094,.046,-.038,.006]];e.loft(E.map(([P,z,k,O])=>({c:[v[0]+(x[0]*P+A[0]*z)*T,v[1]+(x[1]*P+A[1]*z)*T,v[2]+k*T],x:$i,z:A,rx:O*T,rz:O*T,w:S})),7,0)}}),[-1,1].forEach((g,m)=>{let p=Bn[ee.th[m]],x=S=>{let A=It(-.07,.06,S),T=It(Nt.th-.055,Nt.th+.055,S),I=It(Nt.th+Nt.sh-.03,Nt.th+Nt.sh+.03,S);return[[0,1-A],[ee.th[m],A*(1-T)],[ee.sh[m],T*(1-I)],[ee.ft[m],I]].filter(E=>E[1]>.002).sort((E,P)=>P[1]-E[1])},y=t?.97:1,_=(S,A)=>[p[0]+g*.004*Math.sin(V(S,0,.8)*3),p[1]-S,A||0],M=[[.24,.064,.069,.001],[.32,.056,.06,0],[.385,.0515,.0555,-.003],[Nt.th,.05,.056,-.006],[Nt.th+.045,.048,.051,-.001],[Nt.th+.1,.05,.053,.01],[Nt.th+.16,.051,.0555,.013],[Nt.th+.24,.0435,.047,.009],[Nt.th+.33,.0335,.038,.004],[Nt.th+.4,.031,.037,.002],[Nt.th+Nt.sh+.01,.033,.04,.004]];e.loft(M.map(([S,A,T,I])=>({c:_(S,I),x:[-1,0,0],z:$i,rx:A*y,rz:T*y,w:x(S),e:.97})),12,0);let w=[[-.045,.078,.098,.01],[.005,.09,.104,.008],[.07,.0915,.1005,.003],[.15,.0885,.0945,0],[.23,.085,.089,-.002],[.29,.0825,.086,-.003],[.3,.079,.0825,-.003],[.292,.06,.064,-.002]];e.loft(w.map(([S,A,T,I])=>({c:[_(S,I)[0]-g*.004*(S<.05?1:0),_(S,I)[1],I],x:[-1,0,0],z:$i,rx:A,rz:T,w:x(S),e:.92})),14,2,{open:!0});let b=p[0],v=[[.076,.016,.022,.03],[.07,.031,.046,.046],[.045,.0385,.062,.058],[.005,.0405,.075,.066],[-.03,.0425,.07,.058],[-.075,.047,.052,.044],[-.125,.05,.04,.034],[-.165,.048,.036,.03],[-.193,.04,.031,.026],[-.207,.027,.024,.022]];e.loft(v.map(([S,A,T,I])=>({c:[b-g*.003*V(-S*8,0,1),I*.62,S],x:hn,z:[0,1,0],rx:A,rz:T*.62,w:[[ee.ft[m],1]],e:.8,dome:S<-.2?.007:0})),12,(S,A,T)=>T[1]<.012&&A!==.5?8:3,{min:.001})});{let g=(p,x,y,_)=>n(p,x,y,_),m=[g(.606,.148*a,.114),g(.604,.17*a,.136),g(.625,.176*o*1.02,.144),g(.665,.177*l,.147,{fr:1.04}),g(.71,.181*l,.152,{fr:t?1.12:1.05}),g(.748,.178*l,.153,{fr:t?1.08:1.04}),g(.776,.16*l,.146),g(.797,.146*l,.13,{z:.003}),g(.813,.126*l,.11,{z:.006}),g(.824,.104*l,.091,{z:.009}),g(.828,.088,.08,{z:.01}),g(.822,.074,.07,{z:.01}),g(.806,.07,.066,{z:.01})];e.loft(m,20,4,{open:!0})}return e.build()}var _t={px:0,py:1,pz:2,yaw:3,pit:4,rol:5,fx:6,sd:7,tw:8,ly:9,lp:10,hL:11,hR:14,eL:17,eR:20,gL:23,gR:24,N:25},Bi=(s,t,e)=>{for(let i=0;i<3;i++){let r=s[i*3],n=s[i*3+1],a=s[i*3+2];e[i*3]=r*t[0]+n*t[3]+a*t[6],e[i*3+1]=r*t[1]+n*t[4]+a*t[7],e[i*3+2]=r*t[2]+n*t[5]+a*t[8]}return e},Dr=(s,t)=>{let e=Math.cos(s),i=Math.sin(s);return t[0]=1,t[1]=t[2]=t[3]=t[6]=0,t[4]=e,t[5]=-i,t[7]=i,t[8]=e,t},Nr=(s,t)=>{let e=Math.cos(s),i=Math.sin(s);return t[4]=1,t[1]=t[3]=t[5]=t[7]=0,t[0]=e,t[2]=i,t[6]=-i,t[8]=e,t},hu=(s,t)=>{let e=Math.cos(s),i=Math.sin(s);return t[8]=1,t[2]=t[5]=t[6]=t[7]=0,t[0]=e,t[1]=-i,t[3]=i,t[4]=e,t},Hn=()=>new Float64Array(9),np=(s,t,e)=>{let i=t[0],r=t[1],n=t[2];return e[0]=s[0]*i+s[1]*r+s[2]*n,e[1]=s[3]*i+s[4]*r+s[5]*n,e[2]=s[6]*i+s[7]*r+s[8]*n,e},sc=(s,t,e)=>{let i=s[1]*t[2]-s[2]*t[1],r=s[2]*t[0]-s[0]*t[2],n=s[0]*t[1]-s[1]*t[0];return e[0]=i,e[1]=r,e[2]=n,e},nc=s=>{let t=Math.hypot(s[0],s[1],s[2])||1;return s[0]/=t,s[1]/=t,s[2]/=t,s},uu=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],op=(s,t)=>{let e=[0,0,0];return sc(s,t,e),new Float64Array([s[0],s[1],s[2],t[0],t[1],t[2],e[0],e[1],e[2]])},lp=[-1,1].map(s=>[s*Math.sin(ls),-Math.cos(ls),0]),Ov=lp.map(s=>op(s,nc(sc(s,[0,0,-1],[0,0,0])))),Bv=op([0,-1,0],[-1,0,0]),Qi=Hn(),tn=Hn(),Li=Hn(),ii=Hn(),kr=Hn(),bi=Hn(),ec=Hn(),sp=Hn(),Aa=Hn(),Ra=Hn(),Ts=[0,0,0],en=[0,0,0],ic=[0,0,0],Hv=[0,0,0],mi=[0,0,0],un=[0,0,0],Ca=[0,0,0],Ee=[0,0,0],li=[0,0,0],de=Array.from({length:qs},()=>[0,0,0]),En={on:!1,a:{}},Oi=(s,t)=>{let e=En.a[s]||(En.a[s]=[1e9,-1e9,"",""]);t<e[0]&&(e[0]=t,e[2]=En.w||""),t>e[1]&&(e[1]=t,e[3]=En.w||"")};function rp(s,t,e,i,r,n,a,o){mi[0]=t[0]-s[0],mi[1]=t[1]-s[1],mi[2]=t[2]-s[2];let l=Math.hypot(mi[0],mi[1],mi[2])||1e-4;mi[0]/=l,mi[1]/=l,mi[2]/=l;let c=(e+i)*.997,h=Math.sqrt(e*e+i*i-2*e*i*Math.cos(38*J));l=V(l,h,c);let d=uu(r,mi);un[0]=r[0]-mi[0]*d,un[1]=r[1]-mi[1]*d,un[2]=r[2]-mi[2]*d,Math.hypot(un[0],un[1],un[2])<.001&&(un[0]=mi[1],un[1]=-mi[0],un[2]=.01),nc(un);let f=V((e*e+l*l-i*i)/(2*e*l),-1,1),u=Math.sqrt(1-f*f);for(let m=0;m<3;m++)Ee[m]=mi[m]*f+un[m]*u;let g=Hv;for(let m=0;m<3;m++)g[m]=s[m]+Ee[m]*e;for(let m=0;m<3;m++)li[m]=s[m]+mi[m]*l-g[m];return nc(li),nc(sc(un,mi,Ca)),ap(Ee,n,a),ap(li,n,o),g}var ap=(s,t,e)=>(sc(s,Ca,ic),Li[0]=s[0],Li[1]=Ca[0],Li[2]=ic[0],Li[3]=s[1],Li[4]=Ca[1],Li[5]=ic[1],Li[6]=s[2],Li[7]=Ca[2],Li[8]=ic[2],Bi(Li,t,e)),Vv=(s,t,e)=>{let i=Math.cos(t),r=Math.sin(t),n=1-i,a=s[0],o=s[1],l=s[2];return e[0]=i+a*a*n,e[1]=a*o*n-l*r,e[2]=a*l*n+o*r,e[3]=o*a*n+l*r,e[4]=i+o*o*n,e[5]=o*l*n-a*r,e[6]=l*a*n-o*r,e[7]=l*o*n+a*r,e[8]=i+l*l*n,e};function cp(s,t,e,i,r,n){let a=0,o=(u,g,m)=>{let p=Bn[u],x=r+u*12;for(let y=0;y<3;y++){let _=g[y*3]*e,M=g[y*3+1]*e,w=g[y*3+2]*e;i[x+y*4]=_,i[x+y*4+1]=M,i[x+y*4+2]=w,i[x+y*4+3]=m[y]-_*p[0]-M*p[1]-w*p[2]}},l=(u,g,m,p,x)=>(Ts[0]=(Bn[m][0]-Bn[g][0])*e,Ts[1]=(Bn[m][1]-Bn[g][1])*e,Ts[2]=(Bn[m][2]-Bn[g][2])*e,np(u,Ts,en),x[0]=p[0]+en[0],x[1]=p[1]+en[1],x[2]=p[2]+en[2],x);de[0][0]=s[_t.px],de[0][1]=s[_t.py],de[0][2]=s[_t.pz],Bi(Nr(-s[_t.yaw],Qi),Dr(-s[_t.pit],tn),kr),Bi(kr,hu(-s[_t.rol],tn),ii),o(0,ii,de[0]),Bi(ii,Dr(-s[_t.fx]*.5,Qi),tn),Bi(tn,hu(-s[_t.sd]*.5,Qi),Li),Bi(Li,Nr(-s[_t.tw]*.35,Qi),kr),l(ii,0,1,de[0],de[1]),o(1,kr,de[1]),Bi(kr,Dr(-s[_t.fx]*.5,Qi),tn),Bi(tn,hu(-s[_t.sd]*.5,Qi),Li),Bi(Li,Nr(-s[_t.tw]*.65,Qi),bi),l(kr,1,2,de[1],de[2]),o(2,bi,de[2]);let c=V(s[_t.ly],-72*J,72*J),h=V(s[_t.lp],-42*J,52*J);l(bi,2,3,de[2],de[3]),Bi(bi,Nr(-c*.42,Qi),tn),Bi(tn,Dr(h*.42,Qi),ec),o(3,ec,de[3]),l(ec,3,4,de[3],de[4]),Bi(ec,Nr(-c*.58,Qi),tn),Bi(tn,Dr(h*.58,Qi),sp),o(4,sp,de[4]);let d=Math.sin(s[_t.yaw]),f=Math.cos(s[_t.yaw]);for(let u=0;u<2;u++){let g=u?1:-1,m=u?_t.hR:_t.hL,p=u?_t.eR:_t.eL,x=l(bi,2,ee.ua[u],de[2],de[ee.ua[u]]),y=s[m],_=s[m+1],M=s[m+2];en[0]=de[0][0]+f*y-d*M,en[1]=de[0][1]+_,en[2]=de[0][2]+d*y+f*M;let w=en[0]-x[0],b=en[1]-x[1],v=en[2]-x[2],S=Math.hypot(w,b,v)||1,A=V((S/e-.5)/.16,0,1)*.04*e,T=[en[0],en[1],en[2]];x[0]+=w/S*A,x[1]+=b/S*A,x[2]+=v/S*A;{let z=l(bi,2,ee.cl[u],de[2],de[ee.cl[u]]);z[0]+=w/S*A,z[1]+=b/S*A,z[2]+=v/S*A,o(ee.cl[u],bi,z)}Ts[0]=s[p],Ts[1]=s[p+1],Ts[2]=s[p+2];let I=np(bi,Ts,[0,0,0]),E=rp(x,T,Nt.ua*e,(Nt.fa+.078)*e,I,Ov[u],Aa,Ra);o(ee.ua[u],Aa,x),de[ee.fa[u]][0]=E[0],de[ee.fa[u]][1]=E[1],de[ee.fa[u]][2]=E[2],o(ee.fa[u],Ra,E);let P=de[ee.ha[u]];if(P[0]=E[0]+li[0]*Nt.fa*e,P[1]=E[1]+li[1]*Nt.fa*e,P[2]=E[2]+li[2]*Nt.fa*e,Bi(Ra,Vv(lp[u],s[u?_t.gR:_t.gL]*-g,Qi),tn),o(ee.ha[u],tn,P),En.on){Oi("könyök hajlítás",Math.acos(V(uu(Ee,li),-1,1))/J);let z=[bi[0]*Ee[0]+bi[3]*Ee[1]+bi[6]*Ee[2],bi[1]*Ee[0]+bi[4]*Ee[1]+bi[7]*Ee[2],bi[2]*Ee[0]+bi[5]*Ee[1]+bi[8]*Ee[2]];Oi("felkar hátra (extenzió)",Math.asin(V(z[2],-1,1))/J),Oi("felkar emelés",Math.acos(V(-z[1],-1,1))/J),Math.abs(z[1])<.55&&Oi("felkar a test elé (0 = előre, 45 a határ)",z[2]<0?Math.atan2(-z[0]*g,-z[2])/J:0),Oi("kar kinyúlás hiánya (cm)",Math.max(0,Math.hypot(T[0]-x[0],T[1]-x[1],T[2]-x[2])-(Nt.ua+Nt.fa+.078)*e)*100)}}for(let u=0;u<2;u++){let g=u?1:-1,m=t[u],p=l(ii,0,ee.th[u],de[0],de[ee.th[u]]),x=(m.yaw-s[_t.yaw])%(2*Math.PI);x>Math.PI&&(x-=2*Math.PI),x<-Math.PI&&(x+=2*Math.PI);let y=s[_t.yaw]+g*(V(x*.55*g,-.12,.55)+.1),_=[0,0,0],M=[m.x,m.y,m.z];{let E=m.x-p[0],P=m.y-p[1],z=m.z-p[2],k=Math.sin(y),O=Math.cos(y),H=E*k-z*O;_[0]=-P*k,_[1]=H,_[2]=P*O}let w=0,b,v=0;for(let E=0;E<3;E++){M[1]=m.y+.155*e*Math.sin(w),b=rp(p,M,Nt.th*e,Nt.sh*e,_,Bv,Aa,Ra);let P=m.yaw,z=Math.asin(V(-(li[0]*Math.sin(P)-li[2]*Math.cos(P)),-1,1));v=z;let k=V(z+(m.pit||0)-24*J,0,66*J),O=Math.abs(k-w)<.02;if(w=k,O)break}let S=(m.pit||0)-w;{let E=-(li[0]*Math.sin(m.yaw)-li[2]*Math.cos(m.yaw)),P=-li[1],z=Math.hypot(E,P),k=Math.atan2(P,E),O=z*Math.cos(S-k),H=.469,Y=-.719;O>H&&z>H?S=k-Math.acos(H/z):O<Y&&z>-Y&&(S=k-Math.acos(Y/z)),S>Math.PI&&(S-=2*Math.PI),S<-Math.PI&&(S+=2*Math.PI),S=V(S,-1.75,.9)}{let E=ii[1]*Ee[0]+ii[4]*Ee[1]+ii[7]*Ee[2],P=ii[2]*Ee[0]+ii[5]*Ee[1]+ii[8]*Ee[2],z=Math.atan2(-P,-E);z<-1.6&&(z+=2*Math.PI),z>a&&(a=z)}o(ee.th[u],Aa,p);let A=de[ee.sh[u]];A[0]=b[0],A[1]=b[1],A[2]=b[2],o(ee.sh[u],Ra,b);let T=de[ee.ft[u]];if(T[0]=b[0]+li[0]*Nt.sh*e,T[1]=b[1]+li[1]*Nt.sh*e,T[2]=b[2]+li[2]*Nt.sh*e,En.on){Oi("térd hajlítás",Math.acos(V(uu(Ee,li),-1,1))/J);let E=[ii[0]*Ee[0]+ii[3]*Ee[1]+ii[6]*Ee[2],ii[1]*Ee[0]+ii[4]*Ee[1]+ii[7]*Ee[2],ii[2]*Ee[0]+ii[5]*Ee[1]+ii[8]*Ee[2]],P=Math.atan2(-E[2],-E[1])/J;Oi("csípő hajlítás",P<-90?P+360:P),Oi("csípő távolítás",Math.asin(V(E[0]*g,-1,1))/J)}Bi(Nr(-m.yaw,Qi),Dr(S,tn),Li);let I=Aa;for(let E=0;E<9;E++)I[E]=Li[E];if(o(ee.ft[u],I,T),En.on){let E=[-I[2],-I[5],-I[8]];Oi("boka (+ lábfej fel)",Math.asin(V(-(li[0]*E[0]+li[1]*E[1]+li[2]*E[2]),-1,1))/J),Oi("láb kinyúlás hiánya (cm)",Math.max(0,Math.hypot(M[0]-p[0],M[1]-p[1],M[2]-p[2])-(Nt.th+Nt.sh)*e)*100)}}if(En.on&&(Oi("gerinc hajlítás",s[_t.fx]/J),Oi("gerinc oldalhajlás",s[_t.sd]/J),Oi("gerinc csavarás",s[_t.tw]/J),Oi("nyak elfordulás",c/J),Oi("nyak fel/le",h/J)),du.hip=a,n)for(let u=0;u<qs;u++)n[u][0]=de[u][0],n[u][1]=de[u][1],n[u][2]=de[u][2]}var fu=de,du={hip:0};var rc=qs*3+8,pu=4,Pa=.069,ac=.004,Gv=[{k:"orr",w:1,sc:.945,z:.84},{k:"arboc",w:0,sc:1,z:1.4},{k:"nagy",w:0,sc:.985,z:2.1},{k:"korm",w:0,sc:1.02,z:2.66}],Wv=["#d9a57e","#c98f68","#e2b48f","#b87f5a"],qv=["#5a3b22","#2b1d14","#8a6a3c","#3a2a1e","#a8743a"],$v=(s,t,e,i,r,n)=>{let a=s[e]-i,o=Math.exp(-r*n),l=t[e]+r*a;s[e]=i+(a+l*n)*o,t[e]=(t[e]-r*l*n)*o},mu=class{constructor(t,e,i){this.b=t,this.r=Gv[e],this.ri=e,this.C=new Float64Array(_t.N),this.V=new Float64Array(_t.N),this.T=new Float64Array(_t.N),this.sd=i*1.37+e*2.1,this.F=[0,1].map(()=>({x:0,y:0,z:0,yaw:0,pit:0,t:1,a:[0,0,0,0],g:[0,0,0,0],h:0})),this.W=[[0,0,0,0,0],[0,0,0,0,0]],this.path=[],this.trail=[],this.key="ul",this.s=t.side||1,this.goal="ul",this.gs=this.s,this.sp=1,this.tp=[0,0],this.ready=!1,this.wait=0,this.act=0}want(t,e){let i=Math.abs(t.twa)/J,r=t.spi,n=this.r.k,a=t.cs1,o="ul",l=t.started&&!t.fin&&(i>96||r&&r.vis)&&!t.spin;return n==="orr"&&l&&(o="orr"),n==="arboc"&&l&&(o="arboc"),[o,a]}plan(t,e){let i=this.path=[],r=this.r.z,n=this.C,a=this.key,o=this.s,l=(h,d,f,u,g)=>i.push([h,d,f,u,g]);if(this.goal=t,this.gs=e,this.pk=a==="ul"&&t==="ul",this.pk){let h=this.r.k==="korm"?.7:.62,d=this.r.k==="korm"?2.38:r,f=this.r.k==="korm"?24:40,u=this.r.k==="korm"?0:8;l(o*.58,G(r,d,.7),h,-o*f*J,1.05),l(0,d,h-.03,-o*u*J,1.15),l(e*.52,G(r,d,.7),h,-e*f*J,1.15);return}let c=(h,d)=>l(h*.97,d,.66,-9,1.35);a==="ul"&&(l(o*.52,Math.max(1.02,r-.25),.78,-9,1.1),l(o*.82,.8,.8,-9,1),c(o,.1),c(o,-.45)),a!=="ul"&&t!=="ul"&&o!==e&&(t==="arboc"?(l(o*.46,-1.36,.72,-8,1.55),l(e*.46,-1.36,.72,-8,1.25),l(e*.56,-.9,.76,-8,1.1)):(l(o*.42,-1.92,.7,-9,1.1),l(e*.42,-1.92,.7,-9,1.1))),t==="orr"&&a==="ul"&&(l(e*.8,-1.35,.6,-9,1.35),l(e*.46,-2.3,.52,-9,1.1)),t==="ul"&&(a==="orr"&&l(e*.8,-1.35,.6,-9,1.35),c(e,-.45),c(e,.1),l(e*.84,.76,.74,-9,1.1),l(e*.52,1.04,.72,-9,1),r>1.2&&l(e*.42,r,.6,-9,1.2))}body(t){let e=this.T;for(let i in t)e[_t[i]]=t[i]}boat(t,e,i,r){let n=this.C,a=this.T,o=t?_t.hR:_t.hL,l=e-n[0],c=r-n[2],h=Math.sin(n[_t.yaw]),d=Math.cos(n[_t.yaw]),f=l*d+c*h,u=i-n[1],g=-l*h+c*d;if(this.r.k!=="korm"&&(g>.06||Math.hypot(f,u-.42,g)>.98)){a[o]=t?.24:-.24,a[o+1]=.2,a[o+2]=-.36;return}a[o]=f,a[o+1]=u,a[o+2]=g}own(t,e,i,r){let n=this.T,a=t?_t.hR:_t.hL;n[a]=e,n[a+1]=i,n[a+2]=r}elb(t,e,i,r){let n=this.T,a=t?_t.eR:_t.eL;n[a]=e,n[a+1]=i,n[a+2]=r}look(t,e,i){let r=this.C,n=t-r[0],a=e-r[1]-.62,o=i-r[2],l=Math.atan2(n,-o),c=r[_t.yaw]+r[_t.tw];this.T[_t.ly]=Wt(l-c),this.T[_t.lp]=Math.atan2(a,Math.hypot(n,o))+(r[_t.pit]+r[_t.fx])*.8}foot(t,e,i,r,n,a){let o=this.W[t],l=Vd(i)-.02;e>l?e=l:e<-l&&(e=-l),o[0]=e,o[1]=(n??cn(e,i))+Pa*this.r.sc+ac,o[2]=i,o[3]=r,o[4]=a||0}sit(t,e,i,r){let n=this.T,a=this.r.z,o=this.r.k,l=this.r.sc,c=this.sd,h=Math.sin(e*1.15+c),d=V(r*i,-.12,.5),f=It(.1,.34,d),u=i*-(o==="korm"?50:60)*J,g=i*(1+.055*f),m=cn(1,a)+.1*l,p=[Math.sin(u),-Math.cos(u)],x=[Math.cos(u),Math.sin(u)];this.body({px:g,py:m+h*.003,pz:a,yaw:u,pit:-d*.72-f*.1+.02,rol:0,fx:(13+3*h)*J-f*.06,sd:0,tw:-i*-(o==="korm"?8:14)*J,gL:.2,gR:.2}),this.foot(0,g+p[0]*.44-x[0]*.11,a+p[1]*.44-x[1]*.11,u-.08,.3),this.foot(1,g+p[0]*.43+x[0]*.11,a+p[1]*.43+x[1]*.11,u+.08,.3),this.elb(0,-.45,-.75,.45),this.elb(1,.45,-.75,.45);let y=i>0?1:0,_=1-y,M=v=>this.W[v][0]-p[0]*.02,w=v=>this.W[v][2]-p[1]*.02,b=.905;if(o==="korm"){this.hh=_,this.boat(_,i*.7+t.tipx*.3,1.03,2.7),this.boat(y,M(y)+i*.13,b+.03,w(y)),n[y?_t.gR:_t.gL]=1.2;let v=this.q2(t);this.look(v[0],1.4+Math.max(0,Math.sin(e*.37+c))*1.6,v[1])}else if(o==="nagy"){let v=.05*Math.sin(e*.9+c);this.boat(y,i*.6,1.02+v*.3,1.86),this.boat(_,i*(.72+v),.98,2.02),t.spi&&t.spi.vis?this.look(0,6.2,-2.5):this.look(t.boom?-Math.sin(t.boom)*1.6:0,2.7,-.2+1.2*Math.cos(t.boom))}else o==="arboc"?(this.boat(0,M(0)+i*.15,b+.03,w(0)),this.boat(1,M(1)+i*.15,b+.03,w(1)),n[_t.gL]=n[_t.gR]=1.25,this.look(i*-(2+3*Math.sin(e*.23+c)),1.3,-9)):(this.boat(y,i*.8,1.16,a-.44),this.boat(_,M(_)+i*.15,b+.03,w(_)),n[_?_t.gR:_t.gL]=1.25,n[y?_t.gR:_t.gL]=1,this.look(-i*1.5,1.6+1.6*Math.max(0,Math.sin(e*.31+c)),-9))}q2(t){return[Math.sin(t.w||0)*6,-12]}walk(t,e,i,r,n,a){let o=this.T,l=this.r.sc,c=V((.74-r)/.2,0,1);this.body({px:i[0],py:this.fb+r*l,pz:i[1],yaw:n,pit:G(24,37,c)*J,rol:0,fx:G(18,38,c)*J,sd:0,tw:0,gL:.8,gR:.8});let h=Math.sin(this.wk*Math.PI*2)*.09*a;if(this.own(0,-.25,.06-.05*c,-.52-h),this.own(1,.25,.06-.05*c,-.52+h),this.r.k==="korm"){let u=this.hh=i[0]*this.gs>-.05?this.gs>0?0:1:this.gs>0?1:0;this.boat(u,V(i[0]*.45+t.tipx*.35,-.62,.62),1,Math.min(2.8,i[1]+.36))}this.elb(0,-.7,-.5,.5),this.elb(1,.7,-.5,.5),o[_t.ly]=0,o[_t.lp]=G(20,34,c)*J;let d=[Math.sin(n),-Math.cos(n)],f=[Math.cos(n),Math.sin(n)];for(let u=0;u<2;u++){let g=u?.115:-.115,m=.06+.05*a,p=i[0]+f[0]*g+d[0]*m,x=i[1]+f[1]*g+d[1]*m,y=p<0?-1:1;this.pk&&i[1]>.9||i[1]>.55&&Math.abs(i[0])<.66?(p=V(p,-.6,.6),x=Math.max(x,.72)):Math.abs(i[0])>.7&&(p=y*V(Math.abs(p),x>.56?.85:su(x)+.1,1.18)),this.foot(u,p,x,n+(u?.12:-.12))}}mast(t,e,i){let r=this.T,n=t.spi,a=this.r.sc,o=i*.4,l=-.42,c=cn(o,l),h=n&&n.up&&n.h<.985,d=n&&!n.up&&n.vis,f=n&&n.vis&&n.h>.9&&(Math.abs(n.pg)<.96||n.pl>.55&&n.pl<.98),u=Math.atan2(-o,-(at.mastZ-l)),g=this.sd,m=[Math.sin(u),-Math.cos(u)],p=[Math.cos(u),Math.sin(u)];this.act+=this.dt*(h?1.75:d?1.2:0);let x=this.act%1,y=h?Math.sin(x*Math.PI*2):0;this.body({px:o-m[0]*.04,py:c+(h?.855+.03*y:d?.74:.885)*a,pz:l-m[1]*.04,yaw:u,pit:(h?10+7*y:d?34:3)*J,rol:0,fx:(h?7+6*y:d?24:5)*J,sd:0,tw:h?9*Math.cos(x*Math.PI*2)*J:0,gL:0,gR:0}),this.foot(0,o-p[0]*.13-m[0]*.02,l-p[1]*.13-m[1]*.02,u-.15),this.foot(1,o+p[0]*.13+m[0]*.1,l+p[1]*.13+m[1]*.1,u+.1),this.elb(0,-.75,-.6,.25),this.elb(1,.75,-.6,.25);let _=i*.075,M=at.mastZ+.06;if(h){for(let w=0;w<2;w++){let b=(x+w*.5)%1,v=b<.58,S=v?It(0,.58,b):1-It(.58,1,b),A=G(c+1.98*a,c+1.06*a,S);this.boat(w,_+(v?0:m[0]*-.1),A,M+(v?0:m[1]*-.1))}this.look(0,8.5,-1.5)}else if(d){let w=this.act%1;for(let b=0;b<2;b++){let v=(w+b*.5)%1,S=Math.sin(v*Math.PI);this.boat(b,G(i*.1,i*.28,S),G(c+.95,c+.62,S),G(-1.02,-.86,S))}this.look(0,2.2,-2.4)}else if(f){let w=n.e1,b=n.e2,v=Math.hypot(w[0]-o,w[2]-l)<Math.hypot(b[0]-o,b[2]-l)?w:b,S=v===w?b:w,A=.16,T=.3;this.boat(0,G(v[0],S[0],i>0?A:T),Math.min(c+1.55,G(v[1],S[1],.2)),G(v[2],S[2],i>0?A:T)),this.boat(1,G(v[0],S[0],i>0?T:A),Math.min(c+1.55,G(v[1],S[1],.2)),G(v[2],S[2],i>0?T:A)),this.look(S[0],S[1],S[2])}else{let w=i>0?0:1;this.boat(w,_*.8,c+1.38,M),this.own(1-w,(w?-1:1)*.24,-.02,-.1),this.look(i*-.3,5.6+Math.sin(e*.4+g),-4.2)}}bow(t,e,i){let r=this.T,n=t.spi,a=this.r.sc,o=!n||!n.vis||n.h<.995||n.g>.06,l=n&&n.vis&&!o&&Math.abs(n.pg)<.96;if(this.act+=this.dt,l){let m=i*.4,p=-1.72,x=cn(m,p),y=[(n.e1[0]+n.e2[0])/2,(n.e1[1]+n.e2[1])/2,(n.e1[2]+n.e2[2])/2],_=Math.atan2(y[0]-m,-(y[2]-p)),M=[Math.cos(_),Math.sin(_)];this.body({px:m,py:x+.84*a,pz:p,yaw:_,pit:6*J,rol:0,fx:6*J,sd:0,tw:0,gL:.3,gR:.3}),this.foot(0,m-M[0]*.14,p-M[1]*.14,_-.1),this.foot(1,m+M[0]*.14,p+M[1]*.14,_+.1),this.elb(0,-.8,-.5,.2),this.elb(1,.8,-.5,.2);let w=Math.min(y[1],x+1.62*a);this.boat(0,y[0]-M[0]*.16,w,y[2]-M[1]*.16),this.boat(1,y[0]+M[0]*.16,w,y[2]+M[1]*.16),this.look(y[0],y[1]+.3,y[2]);return}if(o){let m=i*.36,p=-2.3,x=cn(m,p),y=Math.atan2(os[0]-m,-(os[2]-p)),_=[Math.sin(y),-Math.cos(y)],M=[Math.cos(y),Math.sin(y)],w=Math.sin(this.act*7.5),b=n&&n.vis?1:.15;this.body({px:m,py:x+.475*a,pz:p,yaw:y,pit:(13+4*w*b)*J,rol:0,fx:36*J,sd:0,tw:7*w*b*J,gL:.5,gR:.5}),this.foot(0,m+_[0]*.4-M[0]*.1,p+_[1]*.4-M[1]*.1,y-.05),this.foot(1,m-_[0]*.38+M[0]*.1,p-_[1]*.38+M[1]*.1,y,cn(m-_[0]*.38+M[0]*.1,p-_[1]*.38+M[1]*.1)+.095,-70*J),this.elb(0,-.8,-.5,.3),this.elb(1,.8,-.5,.3);for(let v=0;v<2;v++){let S=v?1:-1,A=Math.sin(this.act*7.5+v*Math.PI)*b;this.boat(v,os[0]+M[0]*S*.17-_[0]*.1,os[1]+.06+.16*Math.max(0,A),os[2]+M[1]*S*.17-_[1]*.1)}n&&n.vis?this.look(0,3.2,-2.4):this.look(0,1,-2.9);return}let c=i*.52,h=-2.05,d=cn(c,h),f=-i*14*J,u=[Math.sin(f),-Math.cos(f)],g=[Math.cos(f),Math.sin(f)];this.body({px:c,py:d+.098*a,pz:h,yaw:f,pit:-33*J,rol:0,fx:42*J,sd:0,tw:0,gL:1.1,gR:1.1}),this.foot(0,c+u[0]*.5-g[0]*.1,h+u[1]*.5-g[1]*.1,f),this.foot(1,c+u[0]*.46+g[0]*.11,h+u[1]*.46+g[1]*.11,f+.08),this.elb(0,-.6,-.7,.3),this.elb(1,.6,-.7,.3),this.own(i>0?1:0,(i>0?1:-1)*.24,.02,.2),this.own(i>0?0:1,(i>0?-1:1)*.16,.36,-.36),this.look(-i*.5,6.4,-4.4)}hips(t){let e=this.C,i=this.r.sc;for(let r=0;r<2;r++){let n=r?1:-1,a=this.F[r],o=Math.sin(e[_t.yaw]),l=Math.cos(e[_t.yaw]),c=a.x-e[0],h=a.z-e[2],d=c*l+h*o-n*.092*i,f=c*o-h*l,u=e[1]-a.y-.06*i,g=Math.max(.12,Math.hypot(d,f,u)),m=V((Nt.th*Nt.th*i*i+g*g-Nt.sh*Nt.sh*i*i)/(2*Nt.th*i*g),.2,1),p=d*n/g*m,x=p<-.454?-.454-p:p>.719?.719-p:0;if(!x)continue;let y=n*x*g/m;if(Math.abs(f)>.12){let M=V(-y/f,-5.5*t,5.5*t);e[_t.yaw]+=M}let _=V(-y*(Math.abs(f)>.25?.25:.8),-.9*t,.9*t);e[0]+=_*l,e[2]+=_*o}}step(t,e,i,r){this.dt=e;let n=this.C,a=this.V,o=this.T,[l,c]=this.want(t,i);if(!this.ready)this.key=this.goal=l,this.s=this.gs=c,this.path.length=0;else if(l!==this.goal||c!==this.gs){if(this.wait<=0&&!this.pend&&(this.pend=1,this.wait=l==="ul"&&this.key==="ul"?[0,.1,.22,.42][this.ri]:this.key==="ul"?[.05,.45,0,0][this.ri]:[.3,0,0,0][this.ri]),this.wait-=e,this.wait<=0){this.pend=0;let y=this.path.length>0;if(y&&l===this.key&&c===this.s)this.path=this.trail.reverse().map(_=>[_[0],_[1],_[2],-9,_[4]]),this.trail=[],this.goal=l,this.gs=c,this.path.length||(this.path=[[this.tp[0],this.tp[1],.66,-9,1.2]]);else if(y&&l==="ul"&&this.key==="ul"&&this.C[2]<.7&&this.r.z>.8){let _=this.trail.reverse().map(M=>[M[0],M[1],M[2],-9,M[4]]);this.plan(l,c),this.path=_.concat(this.path.slice(1)),this.trail=[]}else if(this.plan(l,c),this.trail=[],y){let _=0,M=1e9;this.path.forEach((w,b)=>{let v=Math.hypot(w[0]-this.C[0],w[1]-this.C[2]);v<M&&(M=v,_=b)}),this.path=this.path.slice(_)}}}else this.pend=0;let h=this.path,d=0,f=this.tp;if(h.length){let y=h[0],_=y[0]-f[0],M=y[1]-f[1],w=Math.hypot(_,M),b=this.F,v=Math.max(...b.map((T,I)=>T.t<1?0:Math.hypot(T.x-this.W[I][0],T.z-this.W[I][2]))),S=y[4]*e*V(1.9-v/.34,.15,1)*V(1.7-Math.hypot(f[0]-n[0],f[1]-n[2])/.5,.1,1);w<=S?(f[0]=y[0],f[1]=y[1],this.trail.push(y),h.shift(),h.length||(this.key=this.goal,this.s=this.gs)):(f[0]+=_/w*S,f[1]+=M/w*S),this.wk=(this.wk||0)+S/.62,d=1;let A=y[3]===-8?Math.atan2(-n[0],-(at.mastZ-n[2])):y[3]===-9?Math.atan2(y[0]-n[0],-(y[1]-n[2])):y[3];(w>.1||y[3]!==-9)&&(this.wy=A),this.wh=y[2]}{let y=this.F,_=y[0].g[1]||y[0].y,M=y[1].g[1]||y[1].y,w=(_+M)/2-(Pa*this.r.sc+ac)+Math.abs(_-M)*.3;this.fb=ge(this.fb==null?w:this.fb,w,9,e)}if(this.gy=ge(this.gy==null?cn(n[0],n[2]):this.gy,cn(f[0],f[1]),9,e),h.length?this.walk(t,i,f,this.wh,this.wy,d):(this.key==="ul"?this.sit(t,i,this.s,r):this.key==="arboc"?this.mast(t,i,this.s):this.bow(t,i,this.s),f[0]=o[0],f[1]=o[2]),this.hc>.002&&(o[_t.pit]-=this.hc,o[_t.fx]=Math.min(62*J,o[_t.fx]+this.hc*.75)),!this.ready){this.ready=!0,n.set(o),a.fill(0),this.key==="ul"&&this.sit(t,i,this.s,r),n.set(o),this.F.forEach((y,_)=>{let M=this.W[_];y.x=M[0],y.y=M[1],y.z=M[2],y.yaw=M[3],y.pit=M[4],y.t=1,y.g=[...M]});return}if(!h.length&&this.key==="orr"){let y=Math.sin(n[_t.yaw]),_=Math.cos(n[_t.yaw]),M=9,w=-9;this.F.forEach((b,v)=>{this.W[v][4]<-.9||b.pit<-.6||(M=Math.min(M,(b.x-n[0])*y-(b.z-n[2])*_),w=Math.max(w,b.g[1]||b.y))}),M<9&&(o[1]=Math.max(o[1],w-Pa+.46*this.r.sc*(1-V(M/.36,0,1))))}let u=this.r.k==="korm"?.34:.2,g=y=>{for(let _=0;_<2;_++){let M=_?1:-1,w=_?_t.hR:_t.hL;y[w]*M<-.12&&(y[w]=-.12*M),y[w]*M<.12&&y[w+2]>-.16&&(y[w+2]=-.16),y[w+2]>u&&(y[w+2]=u),y[w+2]>0&&y[w]*M<.22&&(y[w]=.22*M)}};g(o),o[_t.yaw]=n[_t.yaw]+Wt(o[_t.yaw]-n[_t.yaw]);{let y=this.F,_=Math.atan2(Math.sin(y[0].yaw)+Math.sin(y[1].yaw),Math.cos(y[0].yaw)+Math.cos(y[1].yaw)),M=Wt(o[_t.yaw]-_),w=48*J;Math.abs(M)>w?(o[_t.yaw]=n[_t.yaw]+Wt(_+(M>0?w:-w)-n[_t.yaw]),this.tw=M>0?1:-1):this.tw=0}if(!h.length){let y=this.F,_=(y[0].x+y[1].x)/2,M=(y[0].z+y[1].z)/2,w=o[0]-_,b=o[2]-M,v=Math.hypot(w,b);v>.56&&(o[0]=_+w/v*.56,o[2]=M+b/v*.56)}let m=h.length?9:7.5;for(let y=0;y<_t.N;y++)$v(n,a,y,o[y],y<3?m:y===_t.yaw?6.5:y===_t.pit&&this.hc>.05?14:y<9?8:y<11?5.5:y<17?13:9,e);g(n);let p=this.F,x=Math.hypot(a[0],a[2]);for(let y=0;y<2;y++){let _=p[y],M=p[1-y],w=this.W[y];if(_.t>=1){let b=Math.hypot(w[0]-_.x,w[2]-_.z,(w[1]-_.y)*.8),v=Math.abs(Wt(w[3]-_.yaw)),S=h.length?.2:.035,A=b>.44;if(!(w[1]-_.y>.22&&n[1]<w[1]+.2&&b<.74||w[4]<-.9&&n[1]<w[1]+.26&&b<.9)&&(b>S||v>(h.length?.6:.25)||Math.abs(w[4]-_.pit)>.3)&&(M.t>=1||A&&M.t>.45||b>.72)&&(b>=Math.hypot(this.W[1-y][0]-M.x,this.W[1-y][2]-M.z)-.02||M.t<1)){_.t=0,_.a=[_.x,_.y,_.z,_.yaw,_.pit];{let k=Wt(w[3]-_.yaw);Math.abs(k)>1.1&&(w[3]=_.yaw+(k>0?1.1:-1.1)),_.wy=w[3]}let I=h.length?Math.min(.26,x*.2):0,E=Math.hypot(a[0],a[2])||1,P=w[2]+a[2]/E*I,z=Math.abs(w[0])<.72&&P>.56?V(w[0]+a[0]/E*I,-.62,.62):Math.abs(w[0])>.72?Math.sign(w[0])*V(Math.abs(w[0]+a[0]/E*I),P>.56?.85:su(P)+.08,1.2):w[0]+a[0]/E*I;_.g=h.length?[z,cn(z,P)+Pa*this.r.sc+ac,P,w[3],w[4]]:[...w],_.d=h.length?b>.5?.2:.25:V(.2+b*.3,.22,.36),_.l=V(.05+b*.16+Math.abs(_.g[1]-_.y)*.1,.05,.13)*V((n[1]-Math.max(_.y,_.g[1])-.02)/.45,.22,1)}else!h.length&&b<.036&&(_.x=ge(_.x,w[0],10,e),_.y=ge(_.y,w[1],10,e),_.z=ge(_.z,w[2],10,e))}if(_.t<1){if(_.t=Math.min(1,_.t+e/_.d),!h.length){_.g=[...w];let I=Math.hypot(w[0]-_.a[0],w[2]-_.a[2]);if(I>.54){let P=.52/I,z=w[1]<.55,k=G(_.a[0],w[0],P),O=G(_.a[2],w[2],P);z&&Math.abs(k)<.95&&O>.3&&(k=V(k,-.6,.6),O=Math.max(O,.6)),_.g[0]=k,_.g[2]=O,_.g[1]=cn(k,O)+Pa*this.r.sc+ac,_.g[4]=0}let E=Wt(w[3]-_.a[3]);Math.abs(E)>1.1&&(_.g[3]=_.a[3]+(E>0?1.1:-1.1))}let b=_.t,v=b*b*(3-2*b),S=_.a,A=_.g,T=Math.max(S[1],A[1])-G(S[1],A[1],v);_.x=G(S[0],A[0],v),_.z=G(S[2],A[2],v),_.y=G(S[1],A[1],v)+Math.sin(Math.PI*b)*(_.l+T*.25),_.yaw=S[3]+Wt(A[3]-S[3])*v,_.pit=G(S[4],A[4],v)-Math.sin(Math.PI*Math.min(1,b*1.6))*.3*(b<.62?1:0)}}this.hips(e);{let y=this.r.sc,_=(Nt.th+Nt.sh)*y*.985,M=n[1];for(let w of p){let b=w.x-n[0],v=w.z-n[2],S=_*_-b*b-v*v;S>0&&(M=Math.min(M,w.y+Math.sqrt(S)))}M<n[1]&&(n[1]=Math.max(M,n[1]-e*4),a[1]>0&&(a[1]=0))}}};function Xv(s,t){let e=Math.abs(s.twa)/J,i=Math.max(.004,t);s.rA=ge(s.rA||0,(e-(s.pA==null?e:s.pA))/i,7,i),s.pA=e,s.cs1==null&&(s.cs1=s.side),s.cs1===s.side&&!(s.csL>0)&&(e<31&&s.rA<-9||e>150&&s.twa*s.side<0)&&(s.cs1=-s.side,s.csL=1.6),s.cs1===s.side&&!(s.csL>0)&&e>140&&s.rA>8&&e+s.rA*.75>180&&(s.cs1=-s.side,s.csL=1.5),s.cs1!==s.side&&e>150&&s.twa*s.side<0&&(s.csL=Math.max(s.csL,.9)),s.pS!==s.side&&(s.pS=s.side,s.cs1=s.side,s.csL=1.2),s.csL>0&&(s.csL-=t,s.csL<=0&&(s.cs1=s.side));let r=s.rud*.52;s.tipx=-1.32*Math.sin(r),s.tipz=4.05-1.32*Math.cos(r)}var oc=class{constructor(t,e,i){this.E=t,this.b=e;let r=t.Q,n=this.N=e.length,a=n*pu;this.g=new Qe,this.T=new Float32Array(rc*a*4);let o=this.tex=new yn(this.T,rc,a,_i,yi);o.minFilter=o.magFilter=Ie,o.generateMipmaps=!1,this.U={...i,uBn:{value:o}};let l=d=>qi.col(d);e.forEach((d,f)=>{d.crew=[];for(let u=0;u<pu;u++){let g=new mu(d,u,f);g.row=f*pu+u,d.crew.push(g);let m=d.look,p=d.me;[p?"#c4202b":m.vest||m.spin[0],m.shirt||"#f1f2f3",p?"#1b2747":m.shorts||"#20283c",p?"#f6f6f4":f%3===1?m.spin[1]:"#f3f3f1",Wv[(f+u)%4],qv[(f*2+u)%5],"#5d646c","#1b1e24"].forEach((y,_)=>{let M=l(y),w=(g.row*rc+qs*3+_)*4;this.T[w]=M[0],this.T[w+1]=M[1],this.T[w+2]=M[2],this.T[w+3]=1})}});let[c,h]=Yv(this.U,r.msaa>1);this.m=[],this.lv=r.lite?[.5,.28]:[1,.5,.28];for(let d of[0,1])for(let f of this.lv){let u=ip(f,!!d);u.setAttribute("iP",new si(new Float32Array(a*2),2).setUsage(Wi));let g=new gi(u,c,a);g.customDepthMaterial=h,g.frustumCulled=!1,g.castShadow=!!r.shadow&&f>.3,g.receiveShadow=!!r.shadow&&f>.3,g.renderOrder=-19,g.count=0,g.userData={w:d,q:f},this.g.add(g),this.m.push(g)}this.fc=0}update(t,e,i){let r=this.b,n=this.E.Q.lite,a=n?75:240;this.fc++;for(let l of this.m)l.count=0;let o=!1;t.forEach((l,c)=>{let h=r[l],d=h.vis;if(h.cd>a&&!h.me)return;let f=c<(n?0:5)&&h.cd<48,u=f||c<6||(this.fc+l)%2===0;if(Xv(h,e),u){let m=f||c<6?e:e*2;for(let p of h.crew)if(p.step(h,Math.min(m,.05),i,d.roll||0),En.on&&(En.w=p.r.k+" "+p.key+(p.path.length?"→"+p.goal:"")+" "+i.toFixed(1)),cp(p.C,p.F,p.r.sc,this.T,p.row*rc*4),p.hc=V((p.hc||0)+V(du.hip-118*J,-.6,.6)*Math.min(1,m*14),0,.7),c<6){let x=p.h||(p.h=[[0,0,0],[0,0,0]]);for(let y=0;y<2;y++){let _=fu[ee.fa[y]],M=fu[ee.ha[y]],w=.072/Nt.fa;for(let b=0;b<3;b++)x[y][b]=M[b]+(M[b]-_[b])*w}}o=!0}let g=n?c===0||h.cd<26?.5:.28:f?1:h.cd<60?.5:.28;for(let m of h.crew){let p=this.m.find(y=>y.userData.w===m.r.w&&y.userData.q===g),x=p.count++;p.setMatrixAt(x,d.m),p.geometry.attributes.iP.setXY(x,m.row,d.fade||0)}}),(o||this.fc<3)&&(this.tex.needsUpdate=!0);for(let l of this.m)l.count&&(l.instanceMatrix.needsUpdate=!0,l.geometry.attributes.iP.needsUpdate=!0)}free(){this.tex.dispose()}};function Yv(s,t){let e=`precision highp sampler2D; uniform sampler2D uBn; attribute vec4 aSi,aSw; attribute float aZ; attribute vec2 iP; varying vec3 vBp; varying vec3 vCo; varying float vZn,vFd;
mat4 bM(float i){ int x=int(i+.5)*3,y=int(iP.x+.5); vec4 a=texelFetch(uBn,ivec2(x,y),0),b=texelFetch(uBn,ivec2(x+1,y),0),c=texelFetch(uBn,ivec2(x+2,y),0); return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.); }
vec3 cZ(){ int z=int(aZ+.5),k=z==0?4:z==1?1:z==2?2:z==3?6:z==4?0:z==5?3:z==6?5:7; if(z==8) return vec3(.78,.78,.75); return texelFetch(uBn,ivec2(${qs*3}+k,int(iP.x+.5)),0).rgb; }`,i="mat4 sk=bM(aSi.x)*aSw.x; if(aSw.y>0.) sk+=bM(aSi.y)*aSw.y; if(aSw.z>0.) sk+=bM(aSi.z)*aSw.z; vBp=position; vZn=aZ; vCo=cZ(); vFd=iP.y;",r=`varying vec3 vBp; varying vec3 vCo; varying float vZn,vFd; uniform float uNightK;
#ifdef SIMA
#define FADEOUT(k) diffuseColor.a=1.-k;
#else
float by4(vec2 p){vec2 q=mod(floor(p),4.);float a=mod(q.x+q.y*2.,4.);return (mod(q.x*2.+q.y*3.+floor(a*.5),4.)*4.+mod(q.x+q.y*2.,4.)+.5)/16.;}
#define FADEOUT(k) if(k>by4(gl_FragCoord.xy)) discard;
#endif
float bn(float x,float a,float b){float f=fwidth(x)+1e-5;return smoothstep(a-f*.6,a+f*.6,x)*(1.-smoothstep(b-f*.6,b+f*.6,x));}`,n=(l,c,h,d)=>{if(Object.assign(l.uniforms,s),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
`+e),c&&(l.vertexShader=l.vertexShader.replace("#include <beginnormal_vertex>",c)),l.vertexShader=l.vertexShader.replace("#include <begin_vertex>",h),d){l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+r);for(let[f,u]of d)l.fragmentShader.includes(f)||console.warn("hiányzó árnyaló-részlet",f),l.fragmentShader=l.fragmentShader.replace(f,u)}},a=new ui({roughness:.82,metalness:0,envMapIntensity:.9});t&&(a.alphaToCoverage=!0,a.defines={...a.defines,SIMA:1}),a.onBeforeCompile=l=>n(l,i+" vec3 objectNormal=normalize(mat3(sk)*normal);","vec3 transformed=(sk*vec4(position,1.)).xyz;",[["#include <color_fragment>",`#include <color_fragment>
 FADEOUT(vFd) vec3 cc=vCo; float z=floor(vZn+.5),y=vBp.y,ax=abs(vBp.x);
 if(z==4.){ float st=max(bn(y,1.124,1.150),bn(y,1.232,1.258)); float sd=smoothstep(.146,.150,ax)*(1.-smoothstep(1.30,1.34,y)); float zp=bn(ax,-1.,.0055)*step(vBp.z,0.); float sh=bn(ax,.074,.100)*smoothstep(1.27,1.29,y); cc=mix(cc,cc*.62,max(bn(y,1.186,1.190),bn(y,1.312,1.316))); cc=mix(cc,vec3(.022,.024,.030),max(max(st,sd*.92),max(zp,sh))); cc=mix(cc,vec3(.75),bn(y,1.133,1.141)*bn(ax,.0,.016)*step(vBp.z,0.)); }
 else if(z==2.){ cc=mix(cc,cc*1.9+.02,bn(ax,.150,.160)*.6); cc*=1.-.25*bn(y,1.030,1.036); } else if(z==1.){ cc*=1.-.10*bn(ax,.0,.004)*step(vBp.z,0.); } else if(z==5.){ cc*=1.-.12*bn(fract(atan(vBp.x,vBp.z)*.955),.0,.035)*step(1.70,y); } else if(z==0.){ /* száj és szemöldök halványan */ cc=mix(cc,vec3(.42,.16,.13),bn(y,1.5885,1.5935)*bn(ax,.0,.021)*step(vBp.z,-.06)*.75); }
 diffuseColor.rgb=cc;`],["#include <roughnessmap_fragment>","float roughnessFactor=floor(vZn+.5)==7.?.16:roughness;"]]),a.customProgramCacheKey=()=>"legeny";let o=new _n;return o.onBeforeCompile=l=>n(l,null,i+" vec3 transformed=(sk*vec4(position,1.)).xyz;",null),o.customProgramCacheKey=()=>"legeny-d",[a,o]}var Vn=s=>{let t=String(s);return/[.e]/.test(t)?t:t+"."},jv="vec3 rY(vec3 p,vec3 o,float a){p-=o;float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+o;} vec3 rN(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}",hp=`attribute vec3 aC; attribute vec4 aM; attribute vec3 aU; attribute vec4 iA; attribute vec4 iD; attribute vec3 iC1,iC2,iC3; varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform float uT; ${jv}
vec3 hP(vec3 p,out float a){ a=0.; float k=aM.w; if(k>.5&&k<1.5){a=-iA.x; return rY(p,vec3(0.,0.,${Vn(at.gooZ)}),a);} if(k>1.5&&k<2.5){a=iA.y; return rY(p,vec3(0.,0.,${Vn(at.stern+.1)}),a);} if(k>4.5&&k<5.5){a=-iA.z; return rY(p,vec3(0.,0.,${Vn(at.mastZ-.1)}),a);} if(k>6.5&&k<7.5){a=-iA.z; float u=aU.x; p.x+=(sin(u*7.-uT*9.+iA.w)*.07+sin(u*12.-uT*15.)*.03)*u; p.y-=u*u*.10; return rY(p,vec3(0.,0.,3.72),a);} return p; }`,lc=(s,t,e,i,r,n,a)=>{if(Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+e),i&&(s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",i)),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",r),n&&(s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+n)),a)for(let[o,l]of a)s.fragmentShader.includes(o)||console.warn("hiányzó árnyaló-részlet",o),s.fragmentShader=s.fragmentShader.replace(o,l)},up=`attribute vec4 iS,iJ,iD; attribute vec3 iC1,iC2; varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; uniform float uT; varying float vFl;
vec3 dA(float a){return vec3(-sin(a),0.,cos(a));} vec3 nA(float a){return vec3(-cos(a),0.,-sin(a));}
float flut(float u,float v,float s,float w){ float t=uT*(5.5+w*.42); return sin(u*6.2-t+v*4.+s)*.62+sin(u*11.5-t*1.63+v*8.3+s*1.7)*.30+sin(u*19.-t*2.3-v*13.+s*2.9)*.13; }`,Zv=`vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,fl=iS.z,w=iS.w; float y=mix(${Vn(at.P0)},${Vn(at.P1)},v); float c=${Vn(at.E)}*((1.-pow(v,1.05))*.905+.095)+.44*sin(3.1416*pow(v,.9))*(1.-.1*v); float dn=smoothstep(.9,1.35,abs(iS.x));
  float a=iS.x+cs*(.10+.20*dn+.05*clamp(w*.08,0.,1.))*pow(v,1.35)*2.1; vec3 o=vec3(0.,y,${Vn(at.gooZ-0)}-.05*sin(3.1416*v)); float ft=mix(.22,1.,smoothstep(0.,.09,v)); float d=(.088+.052*sin(3.1416*v)+.02*dn)*clamp(w*.16,.25,1.)*(1.-.55*fl)*c*ft; float f=4.*u*(1.-u)*(1.+.46*(1.-2.*u));
  float bt=.012*w*.12*sin(uT*7.+v*11.)*pow(u,3.); float A=fl*pow(u,1.25)*(.34-.10*v)*ft+.006*u; vec3 p=o+dA(a)*(u*c*(1.-.05*fl))+nA(a)*(cs*d*f+A*flut(u,v,iJ.w,w)+bt*cs); p.y+=u*.05*(1.-v); return p; }`,Kv=`vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,h=iJ.y,dr=1.-h,pile=smoothstep(-.02,.14,dr-v)*step(.004,dr),fl=max(iJ.z,min(1.,dr*3.)),w=iS.w; vec3 T=vec3(${at.jibTack.map(Vn)}),H=vec3(${at.jibHead.map(Vn)}); float vv=max(0.,v-dr); vec3 o=mix(T,H,vv); float c=${Vn(at.J)}*(1.-v)*(1.-.035*sin(3.1416*v))+.05; float a=iJ.x*(1.-.7*min(1.,dr*2.))+cs*.30*pow(v,1.25)*(1.+fl*.4); vec3 n=nA(a); float d=(.105+.03*sin(3.1416*v))*clamp(w*.16,.25,1.)*(1.-.6*fl)*c; float f=4.*u*(1.-u)*(1.+.42*(1.-2.*u));
  float A=(fl*.42)*pow(u,1.1)*(1.-.35*v)+.006*u; o+=n*cs*.09*sin(3.1416*v)*(1.-min(1.,dr*2.)); vec3 p=o+dA(a)*(u*c)+n*(cs*d*f+A*flut(u,v,iJ.w+3.,w)); p.y+=u*.16*(1.-v); if(pile>0.){ float ph=v*31.+u*1.6,r=.085+.045*sin(u*9.+v*5.)+.05*(1.-u); vec3 b=vec3(-cs*.10+cos(ph)*r*1.35+.05*sin(u*13.+v*7.),1.035-u*.085+(sin(ph)*.5+.5)*r*1.5,-3.92+u*(2.30+.12*sin(v*17.))); p=mix(p,b,pile); } return p; }`,Jv="vec3 transformed=pP;",fp="vec2 q0=uv; vec3 pP=sP(q0); float e=.012; vec3 du=sP(q0+vec2(e,0.))-sP(q0-vec2(e,0.)),dv=sP(q0+vec2(0.,e))-sP(q0-vec2(0.,e)); vec3 objectNormal=normalize(cross(du,dv)); vQ=q0; vC1=iC1; vC2=iC2; vDD=iD; vFl=iS.z;",pp=`
#ifdef SIMA
#define FADEOUT(k) diffuseColor.a=1.-k;
#else
#define FADEOUT(k) if(k>by4(gl_FragCoord.xy)) discard;
#endif
float by4(vec2 p){vec2 q=mod(floor(p),4.);float a=mod(q.x+q.y*2.,4.);return (mod(q.x*2.+q.y*3.+floor(a*.5),4.)*4.+mod(q.x+q.y*2.,4.)+.5)/16.;}`,Qv=pp+`varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; varying float vFl; uniform sampler2D uAtl; uniform float uTr,uNightK,uT; 
float ln(float x,float c,float w){float f=fwidth(x)+1e-5;return 1.-smoothstep(w,w+f*1.2,abs(x-c));}
vec4 dc(vec2 q,vec4 r,vec2 o,vec2 s){ vec2 t=(q-r.xy)/(r.zw-r.xy); if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return vec4(0.); if(!gl_FrontFacing) t.x=1.-t.x; return texture2D(uAtl,vDD.xy+(o+vec2(t.x,1.-t.y)*s)*vDD.z); }`,ty=`FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y-q.x*.035,y,.0011)*.17; } for(int k=0;k<4;k++){ float y=.17+float(k)*.205; float len=.42+.10*float(k); float yy=q.y+q.x*.03; float in1=smoothstep(1.-len-.01,1.-len,q.x); shd-=ln(yy,y,.0042)*in1*.10; shd-=(ln(yy,y+.0055,.0008)+ln(yy,y-.0055,.0008))*in1*.20; } for(int k=0;k<3;k++){ float y=.34+float(k)*.22; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0011)*step(.04,q.x)*step(q.x,.93)*.55); }
 vec2 cr=q*vec2(1.,2.6); float pc=min(min(length(cr),length(cr-vec2(1.,0.))),length((q-vec2(.4,1.))*vec2(.6,3.2))); float rg=1.-smoothstep(.17,.172,pc); shd-=rg*.05+ln(pc,.172,.0016)*.16+ln(pc,.115,.0012)*rg*.12; shd-=(ln(q.x,.012,.004)+ln(q.x,.986,.003))*.14; cc=mix(cc,vC2,smoothstep(.862,.8635,q.y));
 vec4 nd=dc(q,vec4(.14,.545,.80,.645),vec2(0.,.28),vec2(.5,.22)); cc=mix(cc,nd.rgb,nd.a*.96); vec4 bd=dc(q,vec4(.20,.240,.70,.392),vec2(0.,.5),vec2(.5,.5)); cc=mix(cc,bd.rgb,bd.a*.97); vec4 hd=dc(q,vec4(.10,.100,.84,.152),vec2(0.,.0),vec2(1.,.20)); cc=mix(cc,mix(hd.rgb,vC2,1.),hd.a*.95); diffuseColor.rgb=cc*shd;`,ey="FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y+q.x*.05,y,.0013)*.15; } for(int k=0;k<2;k++){ float y=.33+float(k)*.27; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0012)*step(.06,q.x)*step(q.x,.9)*.5); } vec2 cr=q*vec2(1.,2.6); float pc=min(length(cr),length(cr-vec2(1.,0.))); float rg=1.-smoothstep(.2,.202,pc); shd-=rg*.05+ln(pc,.202,.0016)*.15; shd-=(ln(q.x,.012,.005)+ln(q.x,.985,.004))*.12; /* áramlásjelző szálak: simán hátrafelé, élesedéskor felkapja őket a szél */ for(int k=0;k<3;k++){ float fk=float(k),x=(q.x-.15)/.14; if(x>0.&&x<1.){ float up=vFl*(1.5+.7*sin(uT*8.5+fk*2.1))+.10*sin(uT*7.+fk*1.9+x*4.)*x; float yy=.27+fk*.19+x*.034*up-x*.004; cc=mix(cc,gl_FrontFacing?vec3(.72,.03,.03):vec3(.02,.42,.10),ln(q.y,yy,.0013)); } } diffuseColor.rgb=cc*shd;",iy=`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 Ld=directionalLights[0].direction; float tl=max(dot(-normal,Ld),0.); float sT=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 { DirectionalLightShadow ds=directionalLightShadows[0]; vec4 sc=vDirectionalShadowCoord[0]; sc.z-=.0024*sc.w; sT=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,sc):1.; }
#endif
 vec3 tc=diffuseColor.rgb; tc=tc*mix(vec3(1.),tc,.45); reflectedLight.directDiffuse+=tc*directionalLights[0].color*(.75*tl+.10)*uTr*sT*.3183; }
#endif
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.86,.66)*uNightK*mix(.085,.018,vQ.y);`;function dp(s,t,e){let i=s==="main"?Zv:Kv,r=s==="main"?ty:ey,n=new ui({roughness:.72,metalness:0,side:Oe,envMapIntensity:.8});e&&(n.alphaToCoverage=!0,n.defines={...n.defines,SIMA:1}),n.onBeforeCompile=o=>lc(o,t,up+i,s==="main"?fp:fp.replace("vFl=iS.z","vFl=iJ.z"),Jv,Qv,[["#include <color_fragment>",`#include <color_fragment>
`+r],["#include <lights_fragment_end>",iy]]),n.customProgramCacheKey=()=>"sail-"+s;let a=new _n({side:Oe});return a.onBeforeCompile=o=>lc(o,t,up+i,null,"vQ=uv;vC1=iC1;vC2=iC2;vDD=iD;vFl=iS.z; vec3 transformed=sP(uv);"),a.customProgramCacheKey=()=>"sail-d-"+s,[n,a]}function ny(s,t){let e=new ui({roughness:.4,metalness:0,envMapIntensity:1});t&&(e.alphaToCoverage=!0,e.defines={...e.defines,SIMA:1}),e.onBeforeCompile=r=>lc(r,s,hp,"float hA; vec3 hp=hP(position,hA); vec3 objectNormal=rN(normal,hA); vL=position; vM=aM; vU=aU; vC=aM.z>.5&&aM.z<1.5||aM.z>5.5&&aM.z<6.5?iC1:aC; vC2=iC2; vC3=iC3; vD=iD;","vec3 transformed=hp;",`varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform sampler2D uAtl; uniform float uNightK; ${pp} float bnd(float x,float a,float b){float f=fwidth(x)+1e-5;return smoothstep(a-f,a+f,x)*(1.-smoothstep(b-f,b+f,x));}`,[["#include <color_fragment>",`#include <color_fragment>
      FADEOUT(vD.w) vec3 cc=vC; float z=floor(vM.z+.5); float em=0.; if(z==1.&&vL.y<.34){ cc=mix(cc,vC2,bnd(vL.y,.105,.172)); cc=mix(cc,vC3,bnd(vL.y,.192,.216)); cc=mix(vec3(.03,.045,.08),cc,smoothstep(.018,.030,vL.y)); }
      if(z==5.){ float dd=length(vViewPosition); float gr=sin(vL.x*260.)*sin(vL.z*260.); cc=vec3(.50,.52,.545)*(1.+gr*.10*(1.-smoothstep(3.,14.,dd))); }
      if(z==6.){ vec4 t=texture2D(uAtl,vD.xy+vec2(vU.x,(1.-vU.y)*.20)*vD.z); cc=mix(cc,t.rgb,t.a); if(vL.y<.34) cc=mix(cc,vC,0.); }
      if(z==7.){ cc=vec3(.01,.02,.03); em=.55*step(.5,fract(vL.y*31.+.1))*step(.25,fract(vL.x*24.)); }
      diffuseColor.rgb=cc;`],["#include <roughnessmap_fragment>","float roughnessFactor=vM.x;"],["#include <metalnessmap_fragment>","float metalnessFactor=vM.y;"],["#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.25,.9,1.)*em*(.25+uNightK);`]]),e.customProgramCacheKey=()=>"hajotest";let i=new _n;return i.onBeforeCompile=r=>lc(r,s,hp,null,"float hA; vec3 transformed=hP(position,hA); vL=position;vM=aM;vU=aU;vC=aC;vC2=iC2;vC3=iC3;vD=iD;"),i.customProgramCacheKey=()=>"hajotest-d",[e,i]}function mp(s,t,e){let i=e?2048:1024,r=i/4,n=document.createElement("canvas");n.width=n.height=i;let a=n.getContext("2d"),o="Manrope, 'Arial Black', Arial, sans-serif",l=(h,d,f,u)=>{do a.font=`${u} ${f}px ${o}`,f-=1;while(a.measureText(h).width>d&&f>8)};s.forEach((h,d)=>{let f=d%4*r,u=(d>>2)*r,g=r/512,m=M=>{let w=parseInt(M.slice(1),16);return(w>>16)*.3+(w>>8&255)*.59+(w&255)*.11},p=m(h.hull)>140?h.s1&&m(h.s1)<150?h.s1:"#12295c":"#ffffff";if(a.textAlign="center",a.textBaseline="middle",h.logo){let M=h.logo,w=92*g,b=w*M.width/M.height;a.drawImage(M,f+r/2-Math.min(b,490*g)/2,u+5*g,Math.min(b,490*g),Math.min(w,490*g*M.height/M.width))}else a.fillStyle=p,l(h.n,480*g,78*g,"italic 900"),a.fillText(h.n,f+r/2,u+53*g);a.fillStyle=h.numc||(m(h.main)>140?"#14233f":"#ffffff"),l(h.num,244*g,104*g,"900"),a.fillText(h.num,f+r/4,u+202*g);let x=f+128*g,y=u+384*g,_=116*g;h.face?(a.save(),a.beginPath(),a.arc(x,y,_,0,7),a.clip(),a.drawImage(h.face,x-_,y-_,_*2,_*2),a.restore(),a.lineWidth=11*g,a.strokeStyle="#ffffff",a.beginPath(),a.arc(x,y,_-5*g,0,7),a.stroke()):h.me||sy(a,x,y,_*.92,h,d)});let c=new Zn(n);return c.colorSpace=Xe,c.anisotropy=8,c.generateMipmaps=!0,c.minFilter=vi,c.flipY=!1,c}function sy(s,t,e,i,r,n){s.save(),s.translate(t,e),s.fillStyle=r.mb,s.strokeStyle=r.mb,s.lineWidth=i*.13,s.lineCap="round",s.lineJoin="round";let a=o=>{s.beginPath(),o.forEach((l,c)=>c?s.lineTo(l[0]*i,l[1]*i):s.moveTo(l[0]*i,l[1]*i))};switch(n%8){case 0:a([[0,-1],[.24,-.3],[.95,-.3],[.38,.14],[.59,.85],[0,.42],[-.59,.85],[-.38,.14],[-.95,-.3],[-.24,-.3]]),s.closePath(),s.fill();break;case 1:s.beginPath(),s.moveTo(-i,-i*.1),s.quadraticCurveTo(-i*.4,-i*.8,0,0),s.quadraticCurveTo(i*.4,-i*.8,i,-i*.1),s.quadraticCurveTo(i*.4,-i*.3,0,i*.45),s.quadraticCurveTo(-i*.4,-i*.3,-i,-i*.1),s.fill();break;case 2:for(let o=0;o<3;o++){s.beginPath();for(let l=0;l<=20;l++){let c=(-1+l/10)*i,h=(o*.5-.5)*i+Math.sin(l/20*_e*1.5)*i*.16;l?s.lineTo(c,h):s.moveTo(c,h)}s.stroke()}break;case 3:a([[0,-1],[.8,0],[0,1],[-.8,0]]),s.closePath(),s.fill();break;case 4:a([[.15,-1],[-.55,.12],[-.05,.12],[-.2,1],[.6,-.25],[.08,-.25]]),s.closePath(),s.fill();break;case 5:s.beginPath(),s.arc(0,0,i*.8,0,7),s.stroke(),s.beginPath(),s.arc(0,0,i*.36,0,7),s.fill();break;case 6:a([[-.1,-1],[-.1,.7],[-.9,.7]]),s.closePath(),s.fill(),a([[.08,-.8],[.85,.7],[.08,.7]]),s.closePath(),s.fill();break;default:s.beginPath();for(let o=0;o<8;o++){let l=o/8*_e;s.moveTo(Math.cos(l)*i*.5,Math.sin(l)*i*.5),s.lineTo(Math.cos(l)*i,Math.sin(l)*i)}s.stroke(),s.beginPath(),s.arc(0,0,i*.42,0,7),s.fill()}s.restore()}var $s=s=>qi.col(s),cc=class{constructor(t,e,i){this.E=t,this.b=e;let r=this.N=e.length,n=t.Q;this.g=new Qe,this.U={uT:{value:0},uAtl:{value:null},uTr:{value:.85},uNightK:{value:0}},this.setAtlas(i&&i.atlas),this.nNear=n.near;let a=ru(!1),o=ru(!0);this.triHi=a.userData.tris,this.triLo=o.userData.tris;let[l,c]=ny(this.U,n.msaa>1),h=(_,M,w,b,v)=>{let S=_;v.forEach(([T,I])=>S.setAttribute(T,new si(new Float32Array(b*I),I).setUsage(Wi)));let A=new gi(S,M,b);return A.customDepthMaterial=w,A.frustumCulled=!1,A.castShadow=A.receiveShadow=!!n.shadow,A.instanceMatrix.setUsage(Wi),this.g.add(A),A},d=[["iA",4],["iD",4],["iC1",3],["iC2",3],["iC3",3]],f=[["iS",4],["iJ",4],["iD",4],["iC1",3],["iC2",3]];this.hi=h(a,l,c,r,d),this.lo=h(o,l,c,r,d),this.lo.castShadow=!1;let u=(_,M)=>{let w=new Ui(1,1,_,M);return w.translate(.5,.5,0),w},g=n.lite,[m,p]=dp("main",this.U,n.msaa>1),[x,y]=dp("jib",this.U,n.msaa>1);this.main=h(u(g?12:20,g?18:30),m,p,r,f),this.jib=h(u(g?9:14,g?14:24),x,y,r,f);{let _=new qi,M=.79,w=.8;_.quad([-w,M,3.96],[w,M,3.96],[w,M+.02,.5],[-w,M+.02,.5]),_.quad([-.42,.04,3.948],[.42,.04,3.948],[.74,.22,3.948],[-.74,.22,3.948]),_.quad([-.74,.22,3.948],[.74,.22,3.948],[w,M,3.948],[-w,M,3.948]),this.lid=new gi(_.build(),new mr({colorWrite:!1}),r),this.lid.frustumCulled=!1,this.lid.renderOrder=-15,this.g.add(this.lid),t.hideRefl.push(this.lid)}this.rp=new Ql(t,e,g?2:6),this.g.add(this.rp.m),this.spn=null;for(let _ of[this.hi,this.lo,this.main,this.jib])_.renderOrder=-20;this.M=new Jt,this.q=new ei,this.e=new ji(0,0,0,"YXZ"),this.v=new F,this.s1=new F(1,1,1),this.wv={},e.forEach((_,M)=>{let w=_.look;_.col={h:$s(w.hull),s1:$s(w.s1),s2:$s(w.s2),main:$s(w.main),mb:$s(w.mb),jib:$s(w.jib),sp:w.spin.map($s)},_.vis=Object.assign({cs:_.side,fl:0,jf:0,ja:.2,jh:1,y:0,pitch:0,roll:0,seed:M*2.37,k:0,m:new Jt,cell:[M%4/4,(M>>2)/4,.25,0]},{})}),this.spn=new tc(t,e,this.U,n.sims,i&&i.logo),this.g.add(this.spn.g),this.crw=new oc(t,e,this.U),t.hideRefl.push(this.crw.g),this.g.add(this.crw.g)}setAtlas(t){t&&(this.U.uAtl.value&&this.U.uAtl.value.dispose(),this.U.uAtl.value=t)}anim(t,e,i){let r=t.vis,n=Math.abs(t.awa)/J,a=this.E.water,o=t.side;r.cs=Pi(r.cs,o,e*(Math.abs(r.cs)<.55?2:3.4));let l=1-Math.abs(r.cs),c=V((29-n)/13,0,1)+t.ease*.85+l*.9;r.fl=ge(r.fl,V(c,0,1),6,e),r.jf=ge(r.jf,V((28-n)/11,0,1)+t.ease*.8+l*.9+(n>120?.35:0),6,e);let h=V((n-19)*.78,8,58)*J+t.ease*20*J;r.ja=ge(r.ja,t.side*h,4.2,e),r.jh=Pi(r.jh,t.spT>.5||t.spi&&t.spi.h>.5?0:1,e*.8);let d=this.wv,f=Math.sin(t.h),u=-Math.cos(t.h),g=a.h(t.x+f*2.6,t.z+u*2.6,i),m=a.h(t.x-f*2.6,t.z-u*2.6,i),p=a.h(t.x+u*-1.1,t.z+f*1.1,i),x=a.h(t.x-u*-1.1,t.z-f*1.1,i),y=(g+m+p+x)/4,_=It(6.5,11,t.v),M=Math.sin(r.roll||0)**2;r.y=ge(r.y,y*.88-.035+M*.7+_*.055,7,e),r.pitch=ge(r.pitch,Math.atan2(g-m,5.2)*.82-M*.105-.004+_*.016-.008*V(t.sp,0,1),6,e),r.roll=ge(r.roll,-t.heel+Math.atan2(x-p,2.2)*.35+(t.sp>.7?Math.sin(i*1.35+r.seed)*.05:0),5,e)}update(t,e,i){let r=this.b,n=this.U;n.uT.value=e,n.uNightK.value=this.E.sky.st.night||0;let a=i.position,o=r.map((f,u)=>(this.anim(f,t,e),f.cd=Math.hypot(f.x-a.x,f.z-a.z,a.y-2),u)).sort((f,u)=>r[f].cd-r[u].cd),l=0,c=0,h=(f,u,g)=>{f.array[u*3]=g[0],f.array[u*3+1]=g[1],f.array[u*3+2]=g[2]},d=(f,u,g,m,p,x)=>{f.array[u*4]=g,f.array[u*4+1]=m,f.array[u*4+2]=p,f.array[u*4+3]=x};o.forEach((f,u)=>{let g=r[f],m=g.vis,p=g.col;this.e.set(m.pitch,-g.h,m.roll),this.q.setFromEuler(this.e),this.v.set(g.x,m.y,g.z),this.M.compose(this.v,this.q,this.s1),m.m.copy(this.M),this.lid.setMatrixAt(u,this.M);let x=u<this.nNear&&g.cd<95,y=x?this.hi:this.lo,_=x?l++:c++,M=y.geometry.attributes;y.setMatrixAt(_,this.M),d(M.iA,_,g.boom,g.rud*.52,g.awa,m.seed),d(M.iD,_,m.cell[0],m.cell[1],m.cell[2],m.fade||0),h(M.iC1,_,p.h),h(M.iC2,_,p.s1),h(M.iC3,_,p.s2);for(let w of[this.main,this.jib]){let b=w.geometry.attributes;w.setMatrixAt(u,this.M),d(b.iS,u,g.boom,m.cs,m.fl,g.aws),d(b.iJ,u,m.ja,m.jh,V(m.jf,0,1),m.seed),d(b.iD,u,m.cell[0],m.cell[1],m.cell[2],m.fade||0),h(b.iC1,u,w===this.main?p.main:p.jib),h(b.iC2,u,p.mb)}}),this.spn.update(o,t,e),this.crw.update(o,t,e),this.rp.update(o,e),this.hi.count=l,this.lo.count=c,this.main.count=this.jib.count=r.length,this.ndraw=[l,c],this.lid.instanceMatrix.needsUpdate=!0;for(let f of[this.hi,this.lo,this.main,this.jib]){f.instanceMatrix.needsUpdate=!0;let u=f.geometry.attributes;for(let g in u)u[g].isInstancedBufferAttribute&&(u[g].needsUpdate=!0)}}free(){this.spn.free(),this.crw.free(),this.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose(),t.customDepthMaterial&&t.customDepthMaterial.dispose(),t.dispose&&t.dispose()}),this.U.uAtl.value&&this.U.uAtl.value.dispose()}};var Ur=34,gp=.32,hc=class{constructor(t,e){this.E=t,this.b=e;let i=e.length,r=Ur+1;this.H=e.map(d=>({p:[],t:0,x:d.x,z:d.z}));let n=i*3*r*2;this.pos=new Float32Array(n*3),this.at=new Float32Array(n*4),this.dir=new Float32Array(n*2);let a=[];for(let d=0;d<i*3;d++)for(let f=0;f<Ur;f++){let u=(d*r+f)*2;a.push(u,u+1,u+2,u+1,u+3,u+2)}let o=this.g=new Fe;o.setAttribute("position",new ti(this.pos,3).setUsage(Wi)),o.setAttribute("aK",new ti(this.at,4).setUsage(Wi)),o.setAttribute("aN",new ti(this.dir,2).setUsage(Wi)),o.setIndex(a),this.m=new Se({transparent:!0,depthTest:!1,depthWrite:!1,side:Oe,blending:Os,blendSrc:Vi,blendDst:Vi,blendSrcAlpha:Vi,blendDstAlpha:Vi,vertexShader:"attribute vec4 aK; attribute vec2 aN; varying vec4 vK; varying vec2 vN; void main(){vK=aK;vN=aN;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec4 vK; varying vec2 vN; void main(){ float s=vK.x,a=vK.y,k=vK.z,ty=vK.w; float e=1.-s*s; vec4 o=vec4(0.);
        if(ty<.5){ float f=exp(-a*5.2)*k; float cr=exp(-pow((s-.15)*2.6,2.)); o.r=cr*f*1.05*(1.-smoothstep(0.,.16,abs(s-.15)-.30)); float sl=-(s-.15)*exp(-pow((s-.15)*2.1,2.))*k*(1.-a)*exp(-a*1.7)*.62; o.ba=vN*sl; }
        else { float f=k*exp(-a*3.1); o.r=e*f*(.95-.35*abs(s))*smoothstep(0.,.02,a+.02); o.g=pow(e,.7)*k*pow(1.-a,1.4)*.95; float rp=sin(s*7.)*e*k*(1.-a)*.05; o.ba=vN*rp; }
        gl_FragColor=o; }`}),this.mesh=new ye(o,this.m),this.mesh.frustumCulled=!1,t.wsc.add(this.mesh);let l=new Ui(1,1);l.rotateX(-Math.PI/2),this.nk=i+14,l.setAttribute("aE",new si(new Float32Array(this.nk*4),4)),this.hm=new Se({transparent:!0,depthTest:!1,depthWrite:!1,side:Oe,blending:Os,blendSrc:Vi,blendDst:Vi,blendSrcAlpha:Vi,blendDstAlpha:Vi,vertexShader:"attribute vec4 aE; varying vec2 vU; varying vec4 vE; void main(){vU=uv*2.-1.;vE=aE;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; varying vec4 vE; void main(){ vec2 u=vU; float k=vE.x; float r; if(vE.z<.5){ float bw=mix(1.,.28,smoothstep(-.1,1.,u.y)); r=length(vec2(u.x/(bw*.52+.0),u.y/.86)); } else r=length(u)/.62; float ring=smoothstep(1.32,1.02,r)*smoothstep(.55,.98,r); float f=ring*k*(vE.z<.5?mix(.45,1.35,smoothstep(-.2,.95,u.y)):1.); gl_FragColor=vec4(f,ring*.15,0.,0.); }"}),this.hull=new gi(l,this.hm,this.nk),this.hull.frustumCulled=!1,t.wsc.add(this.hull),this.M=new Jt,this.Q=new ei,this.up=new F(0,1,0),this.v1=new F,this.v2=new F;let c=this.np=t.Q.lite?160:420,h=new ks;h.setAttribute("position",new ce([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]),this.pa=new si(new Float32Array(c*4),4),this.pb=new si(new Float32Array(c*4),4),h.setAttribute("aA",this.pa),h.setAttribute("aB",this.pb),h.instanceCount=c,this.sm=new Se({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uC:{value:new F(1,1,1)}},vertexShader:"attribute vec4 aA,aB; uniform float uT; varying vec2 vU; varying float vA; void main(){ float t=uT-aA.w,l=aB.w; float k=t/l; if(t<0.||k>1.){gl_Position=vec4(2.,2.,2.,1.);vU=vec2(0.);vA=0.;return;} vec3 p=aA.xyz+aB.xyz*t+vec3(0.,-4.9*t*t,0.); vec4 v=viewMatrix*vec4(p,1.); float s=(.028+.11*k)*(.7+.6*fract(aA.w*7.31)); v.xy+=position.xy*s; vU=position.xy; vA=(1.-k)*.62*smoothstep(0.,.08,k); gl_Position=projectionMatrix*v; }",fragmentShader:"varying vec2 vU; varying float vA; uniform vec3 uC; void main(){ float r=dot(vU,vU); if(r>1.) discard; gl_FragColor=vec4(uC,(1.-r)*vA); }"}),this.sp=new ye(h,this.sm),this.sp.frustumCulled=!1,this.sp.renderOrder=30,t.sc.add(this.sp),t.hideRefl.push(this.sp),this.pi=0}spray(t,e,i,r,n,a,o,l){let c=this.pi=(this.pi+1)%this.np;this.pa.array.set([t,e,i,o],c*4),this.pb.array.set([r,n,a,l],c*4),this.pd=!0}reset(){this.H.forEach((t,e)=>{t.p.length=0,t.t=0})}put(t,e,i,r,n,a,o,l,c){let h=this.pos,d=this.at;h[t*3]=e,h[t*3+1]=0,h[t*3+2]=i,d[t*4]=r,d[t*4+1]=n,d[t*4+2]=a,d[t*4+3]=o,this.dir[t*2]=l,this.dir[t*2+1]=c}update(t,e,i,r){let n=Ur+1,a=this.E.sky.st;this.b.forEach((c,h)=>{let d=this.H[h];d.t+=t,(!d.p.length||Math.hypot(c.x-d.p[0].x,c.z-d.p[0].z)>30)&&(d.p=[{x:c.x,z:c.z,h:c.h,v:c.v,t:e}]),d.t>gp&&(d.t=0,d.p.unshift({x:c.x,z:c.z,h:c.h,v:Math.max(0,c.v),t:e}),d.p.length>Ur&&(d.p.length=Ur));let f=d.p,u=f.length,g=Math.cos(.62);for(let x=0;x<n;x++){let y,_,M,w,b;if(x===0)y=c.x,_=c.z,M=c.h,w=Math.max(0,c.v),b=e;else{let Ct=f[x-1<u?x-1:u-1];y=Ct.x,_=Ct.z,M=Ct.h,w=Ct.v,b=Ct.t}let v=e-b,S=V(v/(Ur*gp),0,1),A=Math.sin(M),T=-Math.cos(M),I=-T,E=A,P=V((w-.8)/7,0,1.15),z=.35+v*(.62+w*.13),k=.55+v*.3,O=y+A*3.7,H=_+T*3.7;for(let Ct=0;Ct<2;Ct++){let Z=Ct?1:-1,pt=I*Z*g,St=E*Z*g,Lt=((h*3+Ct)*n+x)*2;this.put(Lt,O+I*Z*(z-k),H+E*Z*(z-k),-1,S,P,0,pt,St),this.put(Lt+1,O+I*Z*(z+k),H+E*Z*(z+k),1,S,P,0,pt,St)}let Y=.95+v*.14,$=P*.95,K=y-A*3.2,ot=_-T*3.2,dt=((h*3+2)*n+x)*2;this.put(dt,K-I*Y,ot-E*Y,-1,S,$,1,I,E),this.put(dt+1,K+I*Y,ot+E*Y,1,S,$,1,I,E)}let m=x=>V((x-.8)/7,0,1.15);this.Q.setFromAxisAngle(this.up,-c.h),this.M.compose(this.v1.set(c.x,0,c.z),this.Q,this.v2.set(5.6,1,10.4)),this.hull.setMatrixAt(h,this.M);let p=this.hull.geometry.attributes.aE.array;if(p[h*4]=.16+m(c.v)*.62,p[h*4+2]=0,c.cd<70&&c.v>3.6&&c.vis){let x=(c.v-3.4)*.5+Math.max(0,c.vis.pitch*-14);for(c._sp=(c._sp||0)+t*x*(this.E.Q.lite?5:14);c._sp>1;){c._sp--;let y=Math.random()<.5+c.side*.12?-1:1,_=Math.sin(c.h),M=-Math.cos(c.h),w=Math.cos(c.h),b=Math.sin(c.h),v=3.6-Math.random()*1.2,S=.3+Math.random()*.25,A=1.1+Math.random()*1.5;this.spray(c.x+_*v+w*y*S,.1+Math.random()*.15,c.z+M*v+b*y*S,w*y*A+_*c.v*.55,1.1+Math.random()*(1.1+c.v*.12),b*y*A+M*c.v*.55,e,.45+Math.random()*.5)}}});let o=this.b.length;(i||[]).forEach(c=>{if(o>=this.nk)return;let h=c.k==="kerulo"?4.2:2.4;this.M.makeScale(h,1,h),this.M.setPosition(c.x,0,c.z),this.hull.setMatrixAt(o,this.M);let d=this.hull.geometry.attributes.aE.array;d[o*4]=.34+V(c.hit||0,0,1)*.6,d[o*4+2]=1,o++}),this.hull.count=o,this.hull.instanceMatrix.needsUpdate=!0,this.hull.geometry.attributes.aE.needsUpdate=!0;for(let c of["position","aK","aN"])this.g.attributes[c].needsUpdate=!0;this.sm.uniforms.uT.value=e;let l=.42+.5*Math.min(1,a.sunI/3);this.sm.uniforms.uC.value.set(a.amb[0]*.8+a.sun[0]*a.sunI*.22,a.amb[1]*.8+a.sun[1]*a.sunI*.22,a.amb[2]*.8+a.sun[2]*a.sunI*.22),this.pd&&(this.pa.needsUpdate=this.pb.needsUpdate=!0,this.pd=!1)}free(){[this.g,this.hull.geometry,this.sp.geometry].forEach(t=>t.dispose()),[this.m,this.hm,this.sm].forEach(t=>t.dispose())}};var vp=(s,t,e)=>{let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Zn(i);return r.colorSpace=Xe,r.anisotropy=8,r.wrapS=rn,r},ry={kerulo:["#ff5a12","#ffffff","#0f2350"],rajt:["#ffd21a","#ffffff","#0f2350"],cel:["#1552c8","#ffffff","#ffffff"],kapu:["#ff5a12","#ffffff","#0f2350"]};function ay(s,t){let e=ry[s];return vp(1024,512,(i,r,n)=>{i.fillStyle=e[0],i.fillRect(0,0,r,n);let a=n*.3,o=n*.72;if(i.fillStyle=e[1],i.fillRect(0,a,r,o-a),i.fillStyle="rgba(20,30,60,.9)",i.fillRect(0,a-4,r,4),i.fillRect(0,o,r,4),s==="cel"){let l=(o-a)/4;for(let c=0;c<r/l;c++)for(let h=0;h<4;h++)i.fillStyle=(c+h)%2?"#ffffff":"#1552c8",i.fillRect(c*l,a+h*l,l+.5,l+.5)}else for(let l=0;l<4;l++){let c=(l+.5)*r/4;i.textAlign="center",i.textBaseline="middle",t&&(i.fillStyle=e[2],i.font="900 215px Manrope, 'Arial Black', Arial, sans-serif",i.fillText(t,c,(a+o)/2+10))}i.fillStyle="rgba(255,255,255,.55)";for(let l=0;l<4;l++)i.fillRect(l*r/4-7,0,14,a-4);i.fillStyle="rgba(0,0,0,.16)";for(let l=0;l<8;l++)i.fillRect(l*r/8-1.5,0,3,a-4),i.fillRect(l*r/8-1.5,o+4,3,n);i.fillStyle="rgba(255,255,255,.85)";for(let l=0;l<r;l+=13)i.fillRect(l,a-13,7,2.5),i.fillRect(l,o+11,7,2.5)})}function xp(s,t){let e=[];for(let n=0;n<=26;n++){let a=n/26,o=a*t,l=Math.min(a,1-a)/.2,c=s*(l<1?Math.sqrt(1-(1-l)*(1-l)):1)*(1+.028*Math.cos((a-.5)*_e*3));e.push(new kt(Math.max(.001,c),o))}return new Ns(e,40)}var uc=class{constructor(t,e){this.E=t,this.race=e,this.g=new Qe,this.list=[];let i=t.Q,r=this.bg=xp(.92,2.35),n=this.sg=xp(.55,1.5),a=new qi;a.color("#c9cdd1",.2,1);for(let l=0;l<4;l++){let c=l/4*_e+.39;a.color("#1c2b52",.8),a.box(Math.cos(c)*.93,.62,Math.sin(c)*.93,.05,.5,.12,.01,[0,-c,0]),a.color("#c9cdd1",.2,1);let h=[];for(let d=0;d<=12;d++){let f=d/12*_e;h.push([Math.cos(c)*(.98+.055*Math.cos(f)),.5+.055*Math.sin(f),Math.sin(c)*(.98+.055*Math.cos(f))])}a.tube(h,.011,6,{caps:!1})}a.color("#e9ecef",.5),a.cyl([.3,2.3,.1],[.3,2.37,.1],.055,.05,10),a.color("#2b3138",.5),a.cyl([0,2.3,0],[0,2.46,0],.07,.06,12),this.rg=a.build(),this.rm=new ui({vertexColors:!1}),this.rm.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aC;attribute vec4 aM;varying vec3 vC;varying vec2 vRM;`).replace("#include <begin_vertex>","vec3 transformed=position;vC=aC;vRM=aM.xy;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;varying vec2 vRM;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vRM.y;")};let o=(l,c,h)=>{let d=new Qe,f=c==="kerulo",u=ay(c,h),g=new ui({map:u,roughness:.34,envMapIntensity:.9,emissiveMap:u,emissive:new te(0,0,0)}),m=new ye(f?r:n,g);if(m.castShadow=m.receiveShadow=!!i.shadow,d.add(m),f){let p=new ye(this.rg,this.rm);p.castShadow=!!i.shadow,d.add(p)}this.g.add(d),this.list.push({m:l,G:d,kind:c,n:h,mat:g,s:Math.random()*9,big:f})};e.marks.forEach(l=>o(l,"kerulo",l.n)),e.sm.forEach(l=>o(l,l.k==="rajt"?"rajt":"cel","")),this.flags(),this.rcBoat(),this.arc(),this.lights()}flags(){let t=vp(1024,256,a=>{let o=(c,h)=>{a.save(),a.translate(c%8*128,(c>>3)*128),a.beginPath(),a.rect(0,0,128,128),a.clip(),h(),a.restore()},l=(c,h,d,f,u)=>{a.fillStyle=c,a.fillRect(h,d,f,u)};o(0,()=>{l("#cd2a3e",0,0,128,43),l("#ffffff",0,43,128,42),l("#436f4d",0,85,128,43)}),o(1,()=>l("#ff6a13",0,0,128,128)),o(2,()=>{l("#12378f",0,0,128,128),l("#ffffff",40,40,48,48)}),o(3,()=>{l("#ffffff",0,0,128,128),a.strokeStyle="#12378f",a.lineWidth=30,a.beginPath(),a.moveTo(64,0),a.lineTo(64,128),a.moveTo(0,64),a.lineTo(128,64),a.stroke()}),o(4,()=>{for(let c=0;c<6;c++)for(let h=0;h<6;h++)l((c+h)%2?"#ffffff":"#1552c8",c*21.4,h*21.4,22,22)}),o(5,()=>{l("#ffffff",0,0,128,128),l("#c8141f",0,0,128,26),l("#12295c",0,102,128,26),a.fillStyle="#12295c",a.font="italic 900 44px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("Z",64,66)}),o(6,()=>{l("#12378f",0,0,128,128),a.fillStyle="#ffffff",a.font="900 60px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("RC",64,68)}),o(7,()=>{l("#ffd21a",0,0,128,128),l("#111111",0,0,64,128)}),o(8,()=>l("#1450c8",0,0,128,128))}),e=this.nf=18,i=new Ui(1,1,14,6);i.translate(.5,-.5,0),i.setAttribute("aF",new si(new Float32Array(e*4),4));let r=this.fu={uT:{value:0},uFl:{value:t}},n=this.fm=new ui({roughness:.8,side:Oe});n.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aF; uniform float uT; varying vec2 vQ; varying float vI; vec3 fp(vec2 q){float u=max(q.x,0.),v=q.y;float w=sin(u*8.-uT*(7.+aF.z)+v*1.7+aF.y)*.10+sin(u*15.-uT*13.+aF.y*2.)*.035;return vec3(u*(1.-.06*u),v-u*u*.10*(1.-aF.w*.8),w*pow(u,.8));}`).replace("#include <beginnormal_vertex>","vec2 q0=position.xy; vec3 a1=fp(q0+vec2(.02,0.))-fp(q0-vec2(.02,0.)); vec3 objectNormal=normalize(vec3(-a1.z,0.,a1.x)); vQ=uv; vI=aF.x;").replace("#include <begin_vertex>","vec3 transformed=fp(q0);"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uFl; varying vec2 vQ; varying float vI;`).replace("#include <color_fragment>","float fi=floor(vI+.5); vec4 ft=texture2D(uFl,vec2((mod(fi,8.)+clamp(vQ.x,.02,.98))/8.,1.-(floor(fi/8.)+1.-clamp(vQ.y,.02,.98))*.5)); diffuseColor.rgb=ft.rgb;")},this.fl=new gi(i,n,e),this.fl.frustumCulled=!1,this.fl.count=0,this.g.add(this.fl),this.FL=[]}addFlag(t){let e=Object.assign({x:0,y:2,z:0,w:.9,h:.6,i:0,on:1,k:1,s:this.FL.length*1.7},t);return this.FL.push(e),e}rcBoat(){let t=new qi,e=(m,p)=>{for(let x=1;x<m.length;x++)if(p<=m[x][0]){let y=m[x-1],_=m[x],M=(p-y[0])/(_[0]-y[0]),w=M*M*(3-2*M);return G(y[1],_[1],G(M,w,.5))}return m[m.length-1][1]},i=[[0,1.55],[.3,1.78],[.6,1.7],[.8,1.25],[.93,.6],[1,.05]],r=[[0,1.05],[.45,1.12],[1,1.85]],n=[[0,-.35],[.6,-.45],[.9,-.2],[1,.25]],a=m=>G(5.3,-5.7,m),o=(m,p,x)=>{let y=e(i,m),_=e(r,m),M=e(n,m),w=It(.5,1,m),b=p*Math.PI/2;return[x*y*Math.pow(Math.sin(b),G(.55,1.35,w)),G(M,_,1-Math.pow(Math.cos(b),G(.85,1.25,w))),a(m)+Math.pow(m,7)*.9*(1-p)]};for(let m of[1,-1]){t.color("#f7f8f9",.18),t.grid((y,_)=>o(y,_,m),40,14,{flip:m<0}),t.color("#12295c",.25);let p=[],x=[];for(let y=0;y<=30;y++){let _=y/30,M=o(_,.8,m),w=o(_,.985,m);p.push([M[0]+m*.012,M[1],M[2]]),x.push([w[0]+m*.01,w[1]+.03,w[2]])}t.tube(p,.055,6,{sy:.9}),t.color("#e9ebed",.3),t.tube(x,.06,8)}{let m=[];for(let p=0;p<=12;p++)m.push(o(0,p/12,1));t.color("#f7f8f9",.2),t.fan([...m.map(p=>[p[0],p[1],p[2]]),...m.slice().reverse().map(p=>[-p[0],p[1],p[2]])],[0,0,1])}t.color("#b98a55",.62),t.grid((m,p)=>{let x=p,y=e(i,x)-.06,_=G(-y,y,m);return[_,e(r,x)-.01+.03*(1-(_/Math.max(.1,y))**2),a(x)]},8,34,{}),t.color("#8a6239",.7);for(let m=-5;m<=5;m++)t.box(m*.28,1.085,3.4,.012,.012,3.7,.002);let l=(m,p,x,y,_,M,w,b,v)=>{t.color(v||"#fbfbfc",.24);let S=24;t.grid((A,T)=>{let I=A*_e,E=Math.cos(I),P=Math.sin(I),z=.34,k=Math.sign(E)*Math.pow(Math.abs(E),z),O=Math.sign(P)*Math.pow(Math.abs(P),z),H=1-.1*T,Y=G(p,m,O*.5+.5)+(O<0?w*T*-O:-b*T*O);return[k*G(y,x,O*.5+.5)*H,G(_,M,T),Y]},48,5,{wrapU:!0,flip:!0}),t.grid((A,T)=>{let I=A*_e,E=Math.cos(I),P=Math.sin(I),z=.34,k=Math.sign(E)*Math.pow(Math.abs(E),z)*(1-T),O=Math.sign(P)*Math.pow(Math.abs(P),z)*(1-T),H=.9,Y=Math.sign(P)*Math.pow(Math.abs(P),z),$=G(p,m,O*.5+.5)+(Y<0?w*-O:-b*O);return[k*G(y,x,O*.5+.5)*H,M+.05*T,$]},48,3,{wrapU:!0,flip:!0})},c=(m,p,x,y,_,M,w,b,v,S)=>{t.color("#0a1018",.05,.15),t.grid((A,T)=>{let I=A*_e,E=Math.cos(I),P=Math.sin(I),z=.34,k=Math.sign(E)*Math.pow(Math.abs(E),z),O=Math.sign(P)*Math.pow(Math.abs(P),z),H=(G(w,b,T)-_)/(M-_),Y=(1-.1*H)*1.008,$=G(p,m,O*.5+.5)+(O<0?v*H*-O:-S*H*O),K=(m+p)/2;return[k*G(y,x,O*.5+.5)*Y,G(w,b,T),K+($-K)*1.006]},48,2,{wrapU:!0,flip:!0})};l(1.5,-3.3,1.36,.95,1.1,2.55,1,.1),c(1.5,-3.3,1.36,.95,1.1,2.55,1.72,2.3,1,.1),t.color("#f2f3f5",.3),t.box(0,2.66,.5,2.75,.1,5,.05),t.box(0,3.28,1.35,2.3,.07,2.6,.03),t.color("#d5d9dc",.2,1);for(let m of[1,-1])for(let p of[.2,2.45])t.cyl([m*1.05,2.7,p],[m*1.02,3.26,p],.025,.025,8);t.color("#fbfbfc",.25),t.box(0,2.92,-.55,1.5,.42,.5,.08),t.color("#0a1018",.06,.1),t.box(0,3.2,-.82,1.5,.3,.03,.01,[-.5,0,0]),t.color("#1c2b52",.8);for(let m of[-.55,0,.55])t.box(m,2.86,.8,.42,.32,.45,.08);t.color("#d3d7da",.18,1);for(let m of[1,-1]){let p=[],x=[];for(let y=0;y<=14;y++){let _=G(.42,.985,y/14),M=e(i,_);p.push([m*(M-.04),e(r,_)+.72,a(_)]),x.push([m*(M-.04),e(r,_)+.38,a(_)]),y%2===0&&t.cyl([m*(M-.04),e(r,_),a(_)],[m*(M-.04),e(r,_)+.72,a(_)],.015,.015,6)}t.tube(p,.02,7,{caps:!1}),t.tube(x,.009,5,{caps:!1}),t.tube([[m*1.5,1.8,5.2],[m*1.62,1.8,4],[m*1.68,1.8,2.2]],.02,7);for(let y of[5.2,4,2.4])t.cyl([m*1.6,1.05,y],[m*1.6,1.8,y],.016,.016,6)}t.color("#eceef0",.3),t.tube([[0,3.3,1.9],[0,7.6,1.98]],m=>G(.06,.035,m),10),t.tube([[-1.1,5.9,1.95],[1.1,5.9,1.95]],.025,8),t.color("#c9ced3",.3,.6);for(let m of[-1,-.55,.55,1])t.cyl([m,5.9,1.95],[m,2.7,1.95],.005,.005,4);t.color("#f4f5f6",.4),t.lathe([[0,0],[.32,.02],[.34,.12],[.26,.2],[0,.22]],[0,7.6,1.98],20),t.color("#c62828",.5);for(let m of[1,-1]){let p=[];for(let x=0;x<=20;x++){let y=x/20*_e;p.push([m*1.4,2+.28*Math.sin(y),.2+.28*Math.cos(y)])}t.tube(p,.055,8,{caps:!1})}t.color("#e7e9ea",.9),t.tube([[0,1.75,-5.5],[0,.7,-7],[0,-.4,-8.6]],.016,5);let h=this.rcg=t.build(),d=new ye(h,this.rm);d.castShadow=d.receiveShadow=!!this.E.Q.shadow,this.rc=new Qe,this.rc.add(d),this.g.add(this.rc);let f=new ye(h,this.rm);f.castShadow=f.receiveShadow=!!this.E.Q.shadow,this.fc=new Qe,this.fc.add(f),this.g.add(this.fc),this.rcTris=t.tris;let u=this.rc;this.F={class:this.addFlag({p:u,x:-1,y:5.8,z:1.95,w:1.15,h:.8,i:5}),P:this.addFlag({p:u,x:-.55,y:5.8,z:1.95,w:1.15,h:.8,i:2,k:0}),X:this.addFlag({p:u,x:.55,y:5.8,z:1.95,w:1.15,h:.8,i:3,k:0}),or:this.addFlag({p:u,x:1,y:5.8,z:1.95,w:1,h:.75,i:1}),hu:this.addFlag({p:u,x:0,y:2.6,z:5.25,w:1,h:.62,i:0}),rc:this.addFlag({p:u,x:0,y:7.5,z:2,w:1,h:.7,i:6})};{let m=this.fc;this.addFlag({p:m,x:-.8,y:5.8,z:1.95,w:1.5,h:1.05,i:8}),this.addFlag({p:m,x:.8,y:5.8,z:1.95,w:1.15,h:.8,i:5}),this.addFlag({p:m,x:0,y:2.6,z:5.25,w:1,h:.62,i:0}),this.addFlag({p:m,x:0,y:7.5,z:2,w:1,h:.7,i:6})}this.F.class.y0=this.F.P.y0=this.F.X.y0=2.9;for(let m of this.list)m.kind==="rajt"?m.f=this.addFlag({p:m.G,x:0,y:3,z:0,w:.95,h:.65,i:1,pole:1}):m.kind==="cel"&&(m.f=this.addFlag({p:m.G,x:0,y:3,z:0,w:.95,h:.65,i:4,pole:1}));let g=this.pg=new Ds(.02,.025,1.7,8);g.translate(0,2.2,0),this.pm=new ui({color:14672870,metalness:.8,roughness:.3});for(let m of this.list)m.f&&m.G.add(new ye(g,this.pm))}arc(){let t=this.an=56,e=this.ag=new Fe;this.ap=new Float32Array((t+1)*2*3);let i=new Float32Array((t+1)*2*2),r=[];for(let n=0;n<=t;n++)if(i.set([n/t,0,n/t,1],n*4),n<t){let a=n*2;r.push(a,a+1,a+2,a+1,a+3,a+2)}e.setAttribute("position",new ti(this.ap,3).setUsage(Wi)),e.setAttribute("uv",new ti(i,2)),e.setIndex(r),this.au={uT:{value:0},uL:{value:1},uA:{value:0},uC:{value:new F(1,.86,.42)}},this.am=new Se({transparent:!0,depthWrite:!1,side:Oe,uniforms:this.au,vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; uniform float uT,uL,uA; uniform vec3 uC; void main(){ float x=vU.x*uL/2.1-uT*.85, y=vU.y*2.-1.; float f=fract(x+abs(y)*.30); float w=fwidth(x)+.01; float ch=smoothstep(.30-w,.30,f)*(1.-smoothstep(.62,.62+w,f)); float ed=smoothstep(.86,.90,abs(y))*(1.-smoothstep(.97,1.,abs(y))); float in1=(1.-smoothstep(.62,.68,abs(y)))*ch; float fd=smoothstep(0.,.10,vU.x)*(1.-smoothstep(.86,1.,vU.x)); float a=(in1*.92+ed*.42)*fd*uA; if(a<.01) discard; gl_FragColor=vec4(uC*1.25,a); }"}),this.am2=new ye(e,this.am),this.am2.frustumCulled=!1,this.am2.renderOrder=20,this.E.sc.add(this.am2),this.E.hideRefl.push(this.am2)}lights(){let t=this.nl=160,e=new ks;e.setAttribute("position",new ce([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.lp=new si(new Float32Array(t*4),4),this.lc=new si(new Float32Array(t*3),3),e.setAttribute("aP",this.lp),e.setAttribute("aL",this.lc),e.instanceCount=0,this.lg=e,this.lm=new Se({transparent:!0,depthWrite:!1,blending:la,vertexShader:"attribute vec4 aP; attribute vec3 aL; varying vec2 vU; varying vec3 vL; void main(){vec4 v=viewMatrix*vec4(aP.xyz,1.);float d=-v.z;float s=aP.w*(.55+d*.0042);v.xy+=position.xy*s;v.z+=.25;vU=position.xy;vL=aL;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec2 vU; varying vec3 vL; void main(){float r=length(vU);if(r>1.)discard;float c=exp(-r*r*46.)*7.+exp(-r*7.5)*.85*(1.-r);gl_FragColor=vec4(vL*c,1.);}"}),this.lmesh=new ye(e,this.lm),this.lmesh.frustumCulled=!1,this.lmesh.renderOrder=25,this.g.add(this.lmesh)}update(t,e,i){let r=this.E,n=r.water,a=this.race,o=r.sky.st.night||0,l={};this.fu.uT.value=e;let c=a.W.dir;for(let b of this.list){let v=b.m,S=n.h(v.x,v.z,e,l);b.G.position.set(v.x,S-(b.big?.42:.3),v.z);let A=V(v.vx*.1,-.5,.5),T=V(v.vz*.1,-.5,.5);b.G.rotation.set(l.sz*.75+T+Math.sin(e*1.7+b.s)*.035,b.s+Math.sin(e*.21+b.s)*.25,-l.sx*.75-A+Math.cos(e*1.43+b.s)*.035),b.mat.emissive.setScalar(o*.16)}for(let[b,v,S]of[[a.rc,this.rc,0],[a.fc,this.fc,2.6]]){let A=n.h(b.x,b.z,e,l),T=e+S;v.position.set(b.x,A*.45-.05,b.z),v.rotation.set(Math.sin(T*.9)*.018+l.sz*.15,-(b.h+Math.sin(T*.13)*.05),Math.cos(T*.8)*.025-l.sx*.15)}{let b=a.t,v=this.F,S=(A,T)=>{A.k=V(A.k+(T?t:-t)*.9,0,1)};S(v.class,b<0),S(v.P,b<-8&&b>-a.prep+6),S(v.X,a.lv==="v"&&b>0&&b<90&&a.boats.some(A=>A.ocs))}let h=this._z||(this._z={M:new Jt,q:new ei,v:new F,up:new F(0,1,0),sc:new F}),{M:d,q:f,v:u,up:g,sc:m}=h,p=0,x=this.fl.geometry.attributes.aF;for(let b of this.FL){if(b.k<=.02)continue;let v=b.y0!=null?G(b.y0,b.y,b.k):b.y;u.set(b.x,v,b.z),b.p.updateMatrixWorld(),u.applyMatrix4(b.p.matrixWorld),f.setFromAxisAngle(g,-(c+Math.PI)+Math.PI/2+Math.sin(e*.7+b.s)*.12),m.set(b.w,b.h,1),d.compose(u,f,m),this.fl.setMatrixAt(p,d),x.setXYZW(p,b.i,b.s,a.W.spd*.25,V(a.W.spd/16,0,1)),p++}this.fl.count=p,this.fl.instanceMatrix.needsUpdate=!0,x.needsUpdate=!0;let y=i&&i.arc,_=this.au;if(_.uT.value=e,_.uA.value=V(_.uA.value+(y?t:-t)*2.2,0,1),y&&(this._a=y),_.uA.value>.01&&this._a){let b=this._a,v=this.an,S=0;for(let A=0;A<=v;A++){let T=A/v,I=b.f(T),E=b.f(Math.min(1,T+.01)),P=b.f(Math.max(0,T-.01)),z=E[0]-P[0],k=E[1]-P[1],O=Math.hypot(z,k)||1;z/=O,k/=O;let H=b.w||.62;for(let Y=0;Y<2;Y++){let $=I[0]-k*(Y?H:-H),K=I[1]+z*(Y?H:-H),ot=(A*2+Y)*3;this.ap[ot]=$,this.ap[ot+1]=n.h($,K,e)+.16,this.ap[ot+2]=K}}_.uL.value=b.len,_.uC.value.set(o>.5?1.2:1,o>.5?1:.84,o>.5?.5:.34),this.ag.attributes.position.needsUpdate=!0}this.am2.visible=_.uA.value>.01;let M=0,w=(b,v,S,A,T,I,E,P)=>{M>=this.nl||P<=.003||(this.lp.setXYZW(M,b,v,S,A),this.lc.setXYZ(M,T*P,I*P,E*P),M++)};if(o>.08){let b=It(.08,.6,o);this.list.forEach((v,S)=>{let A=v.G.position,T=(e+v.s)%4,I=v.big?T<.55||T>.9&&T<1.45?1:.1:(e+S*.7)%2.5<1.1?1:.08,E=v.big?[1,.62,.1]:v.kind==="rajt"?[1,.85,.2]:[.35,.6,1];w(A.x,A.y+(v.big?2.62:3.1),A.z,v.big?1.5:1.1,E[0],E[1],E[2],I*b*1.7)});for(let v of a.boats){if(!v.vis)continue;let S=v.vis.m,A=(E,P,z)=>(u.set(E,P,z).applyMatrix4(S),u),T=r.cam.position,I=Wt(ke(T.x-v.x,T.z-v.z)-v.h);I>-.05&&I<112.5*J&&(A(.16,1.55,-4.1),w(u.x,u.y,u.z,.55,.05,1,.25,b*.95)),I<.05&&I>-112.5*J&&(A(-.16,1.55,-4.1),w(u.x,u.y,u.z,.55,1,.06,.04,b*.95)),Math.abs(I)>112.5*J&&(A(0,1.25,3.95),w(u.x,u.y,u.z,.42,1,.95,.8,b*.6))}for(let v of[this.rc,this.fc]){u.set(0,7.95,1.98).applyMatrix4(v.matrixWorld),w(u.x,u.y,u.z,1.1,1,.95,.85,b*1.2);for(let S of[-1,1])u.set(S,2.45,3).applyMatrix4(v.matrixWorld),w(u.x,u.y,u.z,1.4,1,.75,.4,b*.8)}}if(i&&i.pts)for(let b of i.pts)w(b.x,b.y,b.z,b.r,b.c[0],b.c[1],b.c[2],b.i);this.lg.instanceCount=M,this.lp.needsUpdate=this.lc.needsUpdate=!0,this.lmesh.visible=M>0}free(){this.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),this.fu.uFl.value.dispose(),this.ag.dispose(),this.am.dispose(),this.bg.dispose(),this.sg.dispose()}};function yp(s,t){if(!s||!s.m)return null;let e=s.s,i=ke(s.d1[0],s.d1[1]),r=s.turnOk,n=ke(s.n1[0],s.n1[1]),a=.55,o=r+a*2;return{len:o*t,w:.6,f:c=>{let h=n+a*e-e*o*c;return[s.m.x+Bt(h)*t,s.m.z+Gt(h)*t]},h1:i}}var oy="U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF",ly="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",cy="../uj/fonts/",hy=[600,700,800].map(s=>[["latin-ext",oy],["latin",ly]].map(([t,e])=>`@font-face{font-family:Manrope;font-display:swap;font-weight:${s};src:url(${cy}manrope-${t}-${s}-normal.woff2) format("woff2");unicode-range:${e}}`).join("")).join(""),_p=hy+`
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
.rg3 .sn{right:calc(24px + 204px*var(--u));top:calc(80px + env(safe-area-inset-top,0px));--s:58px} .rg3 .rb.ts{right:calc(16px + env(safe-area-inset-right,0px));top:calc(14px + env(safe-area-inset-top,0px));--s:62px} .rg3.nema .sn::before{content:"";position:absolute;left:12%;top:47%;width:76%;height:7%;border-radius:9px;background:#ff5a4a;box-shadow:0 0 0 2px rgba(7,22,48,.8);transform:rotate(-45deg)}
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
.rg3 .vr{display:flex;align-items:center;gap:14px} .rg3 .vr b{width:58px;text-align:right;font-size:18px;font-weight:800;font-variant-numeric:tabular-nums} .rg3 .sw{display:flex;align-items:center;gap:10px;width:118px;flex:none;font-size:18px;font-weight:800;min-height:46px} .rg3 .sw i{position:relative;width:60px;height:34px;border-radius:99px;background:rgba(255,255,255,.18);box-shadow:inset 0 0 0 2px rgba(255,255,255,.35);transition:background .15s;flex:none} .rg3 .sw i::after{content:"";position:absolute;left:4px;top:4px;width:26px;height:26px;border-radius:50%;background:#cfe0f5;transition:transform .15s,background .15s} .rg3 .sw.on i{background:#2f9e57;box-shadow:inset 0 0 0 2px #a9f0c4} .rg3 .sw.on i::after{transform:translateX(26px);background:#fff}
.rg3 input[type=range]{-webkit-appearance:none;appearance:none;flex:1;min-width:0;height:46px;margin:0;background:none;cursor:pointer;touch-action:pan-y} .rg3 input[type=range]::-webkit-slider-runnable-track{height:12px;border-radius:9px;background:linear-gradient(90deg,#f1c95f var(--p,50%),rgba(255,255,255,.2) var(--p,50%));box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.3)} .rg3 input[type=range]::-moz-range-track{height:12px;border-radius:9px;background:linear-gradient(90deg,#f1c95f var(--p,50%),rgba(255,255,255,.2) var(--p,50%));box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.3)} .rg3 input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:36px;height:36px;margin-top:-12px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff2c0,#e8c372 55%,#a97a24);box-shadow:0 2px 7px rgba(0,0,0,.55),inset 0 0 0 2px rgba(255,255,255,.55)} .rg3 input[type=range]::-moz-range-thumb{width:34px;height:34px;border:0;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff2c0,#e8c372 55%,#a97a24);box-shadow:0 2px 7px rgba(0,0,0,.55)} .rg3 input[type=range]:focus-visible{outline:3px solid #9fd0ff;outline-offset:2px;border-radius:9px}
.rg3 .brf{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,1fr);gap:18px;align-items:start} .rg3 .brf svg.mp{width:100%;height:auto;max-height:52vh;background:linear-gradient(#1a7f92,#0e5a70);border-radius:16px;box-shadow:inset 0 0 0 1.5px var(--line)} .rg3 .brf h3{margin:0 0 6px;font-size:21px;font-weight:800} .rg3 .brf p{margin:0 0 10px;font-size:17px;line-height:1.42} .rg3 .brf ol{margin:0 0 12px;padding:0;list-style:none;font-size:17px;font-weight:600;line-height:1.36} .rg3 .brf ol li{display:flex;align-items:center;gap:10px;padding:4px 0} .rg3 .brf ol i{flex:none;width:28px;height:28px;border-radius:50%;background:#ff5a12;color:#fff;font-style:normal;font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #fff} .rg3 .brf ol i.c{background:#1552c8} .rg3 .brf h4{margin:0 0 7px;font-size:17px;font-weight:800;color:var(--gold2)} .rg3 .seq{display:flex;flex-wrap:wrap;align-items:center;gap:5px 6px;margin:0 0 13px} .rg3 .seq i{min-width:32px;height:32px;padding:0 5px;border-radius:16px;background:#ff5a12;box-shadow:0 0 0 2px #fff;color:#fff;font:800 17px Manrope,Arial,sans-serif;display:flex;align-items:center;justify-content:center} .rg3 .seq i.c{background:#1552c8} .rg3 .seq u{text-decoration:none;font-size:22px;line-height:1;opacity:.8} .rg3 .seq em{font-style:normal;font-size:15px;font-weight:700;margin-left:-1px} .rg3 .chips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 10px} .rg3 .chips span{padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.10);box-shadow:inset 0 0 0 1px rgba(255,255,255,.22);font-size:15.5px;font-weight:700}
.rg3 table{width:100%;border-collapse:collapse;font-size:18px;font-weight:700} .rg3 td,.rg3 th{padding:7px 8px;text-align:left;border-bottom:1px solid rgba(255,255,255,.12);white-space:nowrap} .rg3 th{font-size:14.5px;opacity:.75;font-weight:700} .rg3 td.n,.rg3 th.n{text-align:right;font-variant-numeric:tabular-nums} .rg3 tr.me td{background:rgba(232,195,114,.22)} .rg3 td .dot{display:inline-block;width:13px;height:13px;border-radius:50%;margin-right:9px;box-shadow:0 0 0 1.5px rgba(255,255,255,.7);vertical-align:-1px} .rg3 td img.mm{height:32px;vertical-align:middle;margin:-4px 0} .rg3 td .f2{display:inline-block;width:34px;height:34px;border-radius:50%;background:#173b73 center/cover;box-shadow:0 0 0 2px var(--gold);vertical-align:middle;margin:-5px 9px -5px 0;text-align:center;line-height:34px;font-size:17px}
.rg3 .rl{display:grid;gap:10px} .rg3 .rl div{padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);font-size:16.5px;line-height:1.42} .rg3 .rl b{color:var(--gold2)}
.rg3 .tour{padding:0;display:block} .rg3 .tour .ring{position:absolute;box-shadow:0 0 0 4px var(--gold2),0 0 0 9999px rgba(4,14,34,.62),0 0 30px 8px rgba(255,223,150,.55)} .rg3 .cert{gap:14px;background:rgba(4,14,34,.90)} .rg3 .cert img.ck{max-width:100%;max-height:calc(100% - 78px);border-radius:8px;box-shadow:0 12px 50px rgba(0,0,0,.6)} .rg3 .cert .ft{border:0;padding:0}
.rg3 input.nmv{width:100%;min-height:56px;border-radius:14px;border:2px solid var(--line);background:rgba(255,255,255,.95);color:#0d2450;font:800 22px Manrope,Arial,sans-serif;padding:8px 16px;user-select:text;-webkit-user-select:text}
.rg3 .pf{display:flex;gap:20px;align-items:center;margin-bottom:14px} .rg3 .pf .face{width:132px;height:132px;font-size:54px}
@media (max-height:700px){.rg3{--u:.8} .rg3 .wtx .hidem{display:none}}
@media (max-width:760px){.rg3{--u:.66} .rg3 .lst{display:none} .rg3 .pos{min-width:0;padding:7px 11px 8px;left:10px} .rg3 .pos .pl{font-size:31px} .rg3 .pos .pn{font-size:16px} .rg3 .pos .tm{font-size:19px;margin-left:12px} .rg3 .pos .nx{font-size:15px} .rg3 .pos .nx small{display:none} .rg3 .bl,.rg3 .br{--s:98px} .rg3 .mid{gap:11px;bottom:calc(40px + env(safe-area-inset-bottom,0px))} .rg3 .mid .rb{--s:60px} .rg3 .mid .rb span{font-size:13px} .rg3 .wind,.rg3 .wtx,.rg3 .map{right:8px} .rg3 .wtx{padding:4px 3px 5px} .rg3 .wtx .w1{font-size:15.5px} .rg3 .wtx .w1 small{display:block;margin:0;font-size:13.5px} .rg3 .wtx .w2{gap:2px;margin-top:2px} .rg3 .wtx .w2 b{font-size:25px} .rg3 .wtx .w2 div{font-size:13px} .rg3 .map{top:calc(116px + 204px*var(--u) + env(safe-area-inset-top,0px))} .rg3 .pz{--s:46px;right:calc(16px + 204px*var(--u))} .rg3 .sn{--s:46px;right:calc(16px + 204px*var(--u));top:calc(66px + env(safe-area-inset-top,0px))} .rg3 .rb.ts{--s:52px;right:12px;top:calc(10px + env(safe-area-inset-top,0px))} .rg3 .vr{gap:10px} .rg3 .vr b{width:48px;font-size:16.5px} .rg3 .sw{width:104px;gap:8px;font-size:16.5px} .rg3 .sw i{width:54px;height:32px} .rg3 .sw i::after{width:24px;height:24px} .rg3 .sw.on i::after{transform:translateX(22px)} .rg3 .msg div{font-size:17.5px;padding:9px 15px} .rg3 .msg div small{font-size:15px} .rg3 .msg{--mt:0;top:calc(var(--top,64px) + 104px);left:10px;right:152px;transform:none;width:auto;align-items:flex-start} .rg3 .msg div{text-align:left} .rg3 .brf{grid-template-columns:1fr;gap:12px} .rg3 .brf svg.mp{max-height:34vh} .rg3 .grid{grid-template-columns:1fr 1fr;gap:10px} .rg3 .cc .im{height:66px} .rg3 .cc b{font-size:16.5px} .rg3 .cc .tx{padding:6px 9px 8px;grid-template-columns:1fr 36px} .rg3 .cc svg{width:36px;height:40px} .rg3 .cc small{font-size:13.5px} .rg3 table{font-size:16.5px} .rg3 td,.rg3 th{padding:7px 5px} .rg3 .bd{padding:12px 13px} .rg3 .btn{font-size:18px;padding:9px 20px} .rg3 .cam{right:14px;bottom:calc(130px + env(safe-area-inset-bottom,0px));width:56px;height:clamp(130px,21vh,190px)} .rg3 .camn{right:80px;bottom:calc(200px + env(safe-area-inset-bottom,0px))} .rg3 .pf .face{width:104px;height:104px} .rg3 .hidem{display:none}}
@media (max-height:520px){.rg3{--u:.60} .rg3 .wtx{padding:4px 3px 5px} .rg3 .wtx .w1{font-size:15px} .rg3 .wtx .w1 small{display:block;margin:0;font-size:13.5px} .rg3 .wtx .w2{gap:2px;margin-top:2px} .rg3 .wtx .w2 b{font-size:25px} .rg3 .wtx .w2 div{font-size:13px} .rg3 .wtx .hidem{display:none} .rg3 .ttl{background-position:50% 0!important} .rg3 .lst{display:none} .rg3 .map{right:calc(22px + 204px*var(--u) + 60px);top:calc(10px + env(safe-area-inset-top,0px));width:120px;height:112px} .rg3 .pz{right:calc(16px + 204px*var(--u));--s:46px} .rg3 .sn{--s:46px;right:calc(16px + 204px*var(--u));top:calc(62px + env(safe-area-inset-top,0px))} .rg3 .rb.ts{--s:50px;right:12px;top:10px} .rg3 .bl,.rg3 .br{--s:92px} .rg3 .mid .rb{--s:56px} .rg3 .cam{right:calc(118px + env(safe-area-inset-right,0px));bottom:12px;height:138px} .rg3 .camn{right:calc(186px + env(safe-area-inset-right,0px));bottom:70px} .rg3 .msg{--mt:0;top:calc(var(--top,60px) + 6px)} .rg3 .scr{padding-top:12px} .rg3 .pan>h2{padding:9px 16px 7px;font-size:20px} .rg3 .pan>h2{padding-left:120px} .rg3 .brf{grid-template-columns:1fr 1fr} .rg3 .ft{padding:7px 12px 9px} .rg3 .btn{min-height:44px;font-size:17px} .rg3 .ttl .bx{width:min(100%,640px)} .rg3 .ttl .bx .row{grid-template-columns:repeat(4,1fr)} .rg3 .ttl .bx .row .btn{font-size:15px;padding:6px 8px} .rg3 .ttl .who{display:none} .rg3 .ttl .bx .btn.big1{min-height:52px;font-size:20px}}
`;var B=s=>{try{return window.ZI18N&&ZI18N.lang!=="hu"&&ZI18N.t?ZI18N.t(s):s}catch{return s}},An={10:["Ellentétes csapáson","A balcsapáson haladó hajó tér ki a jobbcsapáson haladó elől."],11:["Azonos csapáson, fedésben","A szél felőli hajó tér ki a szél alatti elől."],12:["Azonos csapáson, fedés nélkül","A hátul haladó hajó tér ki az előtte haladó elől."],13:["Fordulás közben","Aki átfordul a szélen, az új csapáson élesre érésig mindenki elől kitér."],15:["Útjog szerzése","Aki most szerezte meg az útjogot, először helyet ad a másiknak a kitérésre."],16:["Irányváltoztatás","Az útjogos hajó sem fordulhat rá a másikra úgy, hogy az ne tudjon kitérni."],18:["Hely a bójánál","A bója 3 hajóhosszas körzetében a külső vagy hátsó hajó helyet ad a belsőnek."],21:["Büntetőforduló, korai rajt","Aki büntetőfordulót tesz vagy korai rajt után visszatér, kitér a többiek elől."],23:["Befutás után","Aki már befutott, nem zavarhatja a még versenyzőket."],28:["A pálya teljesítése","Minden bóját sorrendben, a megadott oldalról teljesen meg kell kerülni. Aki hibázik, visszamehet és kijavíthatja, de a befutója csak így érvényes."],31:["A bója érintése","A bójához és a zsűrihajóhoz nem szabad hozzáérni."]},gu={10:"Jobbcsapás!",11:"Szél alatt vagyok!",12:"Elöl vagyok!",13:"Még fordulsz, térj ki!",15:"Helyet kérek!",16:"Tartsd az irányt!",18:"Helyet a bójánál!",21:"Térj ki!",23:"Térj ki!"},Mp=(s,t,e)=>s<30?["Szélben állsz!","Fordulj ki a szélből!"]:s<56?["Cirkálás",t>0?"jobbcsapás":"balcsapás"]:s<78?["Éles félszél",t>0?"jobbcsapás":"balcsapás"]:s<104?["Félszél",t>0?"jobbcsapás":"balcsapás"]:s<150?["Raum",t>0?"jobbcsapás":"balcsapás"]:["Hátszél",t>0?"jobbcsapás":"balcsapás"];function uy(s,t,e,i){let r=c=>c.toFixed(1),n=[{p:t([0,0]),r:0}],a={};s.route.forEach(c=>{let h=t([c.x,c.z]);if(c.m){let d=a[c.m.i]=(a[c.m.i]||0)+1;n.push({p:h,r:(e+i*(d-1))*c.s,m:1})}else n.push({p:h,r:0})});let o=[];for(let c=0;c<n.length-1;c++){let h=n[c],d=n[c+1],f=d.p[0]-h.p[0],u=d.p[1]-h.p[1],g=Math.hypot(f,u),p=Math.atan2(u,f)+Math.asin(V((h.r-d.r)/g,-1,1)),x=-Math.sin(p),y=Math.cos(p);o.push([h.p[0]+x*h.r,h.p[1]+y*h.r,d.p[0]+x*d.r,d.p[1]+y*d.r])}let l=`M${r(o[0][0])} ${r(o[0][1])}`;return o.forEach((c,h)=>{l+=`L${r(c[2])} ${r(c[3])}`;let d=n[h+1],f=o[h+1];if(f)if(d.r){let u=d.p,g=Math.atan2(c[3]-u[1],c[2]-u[0]),m=Math.atan2(f[1]-u[1],f[0]-u[0]),p=(g-m)%_e;p<0&&(p+=_e),l+=`A${r(Math.abs(d.r))} ${r(Math.abs(d.r))} 0 ${p>Math.PI?1:0} ${d.r>0?0:1} ${r(f[0])} ${r(f[1])}`}else l+=`L${r(f[0])} ${r(f[1])}`}),{d:l,seg:o}}function xu(s,t,e){let i=Bl(s,e||12),r=Math.cos(-i.ax),n=Math.sin(-i.ax),a=T=>[T[0]*r-T[1]*n,T[0]*n+T[1]*r],o=T=>T.toFixed(1),{d:l,seg:c}=uy(i,a,t?15:17,t?5:0),h=a([i.start.a.x,i.start.a.z]),d=a([i.start.b.x,i.start.b.z]),f=a([i.finish.a.x,i.finish.a.z]),u=a([i.finish.b.x,i.finish.b.z]),g=i.marks.map(T=>a([T.x,T.z])),m=1e9,p=-1e9,x=1e9,y=-1e9;for(let T of[h,d,f,u,...g])m=Math.min(m,T[0]),p=Math.max(p,T[0]),x=Math.min(x,T[1]),y=Math.max(y,T[1]);let _=t?34:26;m-=_,p+=_,x-=t?74:26,y+=t?24:10;let M=p-m,w=y-x,b='font-family="Manrope,Arial,sans-serif" font-weight="800" fill="#fff"',v='stroke="#0b3f52" stroke-width="3.6" paint-order="stroke"',S=`<svg class="${t?"mp":"mi"}" viewBox="${o(m)} ${o(x)} ${o(M)} ${o(w)}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path d="${l}" fill="none" stroke="#fff" stroke-opacity="${t?.95:.85}" stroke-width="${t?3:6}" stroke-linejoin="round" stroke-linecap="round"/>`,A=(T,I,E)=>`<line x1="${o(T[0])}" y1="${o(T[1])}" x2="${o(I[0])}" y2="${o(I[1])}" stroke="${E}" stroke-width="${t?3.5:7}" ${t?'stroke-dasharray="6 4"':""}/>`;if(S+=A(h,d,"#ffd21a")+A(f,u,"#8fb8ff"),t){c.forEach(E=>{let P=Math.hypot(E[2]-E[0],E[3]-E[1]);if(P<26)return;let z=Math.atan2(E[3]-E[1],E[2]-E[0])/J;for(let k of P>130?[.34,.72]:[.54])S+=`<path d="M-7 -6.500L8 0L-7 6.500L-3.500 0z" fill="#ffdf96" stroke="#0d2450" stroke-width="1.1" transform="translate(${o(G(E[0],E[2],k))} ${o(G(E[1],E[3],k))}) rotate(${o(z)})"/>`});let T=E=>`<path d="M0 -11C5 -6 5.500 3 4.500 10H-4.500C-5.500 3 -5 -6 0 -11z" fill="#fff" stroke="#12295c" stroke-width="1.3" transform="translate(${o(E[0])} ${o(E[1])})"/>`,I=(E,P,z)=>{let k=Math.hypot(P[0]-E[0],P[1]-E[1]);return[P[0]+(P[0]-E[0])/k*z,P[1]+(P[1]-E[1])/k*z]};S+=`<circle cx="${o(h[0])}" cy="${o(h[1])}" r="5" fill="#ffd21a" stroke="#fff" stroke-width="1.5"/>`+T(I(h,d,6))+`<circle cx="${o(f[0])}" cy="${o(f[1])}" r="5" fill="#1552c8" stroke="#fff" stroke-width="1.5"/>`+T(I(f,u,Math.abs(u[1]-f[1])>20?12:6)),S+=`<text x="${o((h[0]+d[0])/2)}" y="${o(h[1]+18)}" text-anchor="middle" font-size="15" ${b} ${v}>${B("RAJT")}</text>`;{let E=Math.abs(u[1]-f[1])>20,P=E?Math.max(f[0],u[0])+10:(f[0]+u[0])/2,z=E?(f[1]+u[1])/2+5:i.finish.up?f[1]-9:f[1]+19;S+=`<text x="${o(P)}" y="${o(z)}" text-anchor="${E?"start":"middle"}" font-size="15" ${b} ${v}>${B("CÉL")}</text>`}S+=`<g transform="translate(${o(m+26)} ${o(x+30)})"><path d="M0 24L-10 8H-4V-16H4V8H10Z" fill="#9fe3ff" stroke="#0b3f52" stroke-width="1.5"/><text x="17" y="6" font-size="15" ${b} ${v}>${B("szél")}</text></g>`}return i.marks.forEach((T,I)=>{let E=g[I];S+=`<circle cx="${o(E[0])}" cy="${o(E[1])}" r="${t?10.5:12}" fill="#ff5a12" stroke="#fff" stroke-width="${t?2:3.5}"/>`,t&&(S+=`<text x="${o(E[0])}" y="${o(E[1]+4.5)}" text-anchor="middle" font-size="${T.n.length>1?11:13}" ${b}>${T.n}</text>`)}),S+"</svg>"}var Gn=(s,t)=>`<svg class="ic" viewBox="0 0 24 24" fill="${t?"currentColor":"none"}" stroke="${t?"none":"currentColor"}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,zi={szel:Gn('<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 13.5h15.5a2.8 2.8 0 1 1-2.8 2.8"/><path d="M3 18h7"/>'),hajo:Gn('<path d="M11 2.5v15H3.2C6.5 13 9.4 8 11 2.5zM13 6c3.6 3 6 7 7 11.5h-7zM2.5 19.5h19c-.8 1.6-2 2.4-3.8 2.4H6.6c-1.900 0-3.200-.8-4.100-2.400z"/>',1),cel:Gn('<path d="M5 22V3M5 4h14v10H5M9.700 4v10M14.300 4v10M5 9h14"/>'),kapu:Gn('<path d="M12 3v15M6.500 13L12 18.500 17.500 13M4 3v4M20 3v4"/>'),play:Gn('<path d="M7 4.200v15.600c0 .8.900 1.300 1.600.900l12-7.800c.6-.4.6-1.300 0-1.700l-12-7.800C7.900 2.900 7 3.400 7 4.200z"/>',1),ujra:Gn('<path d="M20 12a8 8 0 1 1-2.600-5.900M20.500 3v4.500H16"/>'),le:Gn('<path d="M12 3v12M6.500 10L12 15.500 17.500 10M4 20.500h16"/>'),nyomt:Gn('<path d="M7 8V3h10v5M7 17H4.500A1.500 1.500 0 0 1 3 15.500v-6A1.500 1.500 0 0 1 4.500 8h15A1.500 1.500 0 0 1 21 9.500v6a1.500 1.500 0 0 1-1.500 1.500H17M7 14h10v7H7z"/>'),erem:Gn('<circle cx="12" cy="15.500" r="5.500"/><path d="M9 10.500L5.500 3h4L12 8l2.500-5h4L15 10.500"/>'),arc:Gn('<circle cx="12" cy="8" r="4.300"/><path d="M3.500 21c.6-5 4-7.300 8.500-7.300s7.900 2.300 8.500 7.300"/>')};function bp(s,t,e){let i=t.me,r=s.width,n=s.getContext("2d"),a=r/400,o=200;n.setTransform(a,0,0,a,0,0),n.clearRect(0,0,400,400);let l=(m,p)=>[o+Math.sin(m)*p,o-Math.cos(m)*p],c=(m,p,x,y,_)=>{n.beginPath(),n.arc(o,o,x,Math.min(m,p)-Math.PI/2,Math.max(m,p)-Math.PI/2),n.lineWidth=y,n.strokeStyle=_,n.lineCap="round",n.stroke()},h=e.nav,d=e.twa,f=Wt(h.brg-i.h),u=Wt(h.rec-i.h);if(n.beginPath(),n.moveTo(o,o),n.arc(o,o,128,d-36*J-Math.PI/2,d+36*J-Math.PI/2),n.closePath(),n.fillStyle="rgba(255,86,70,.20)",n.fill(),e.help&&Math.abs(u)>5*J){c(0,u,139,10,"rgba(99,224,138,.95)");let m=l(u,139),p=u+(u>0?1:-1)*Math.PI/2;n.save(),n.translate(m[0],m[1]),n.rotate(p),n.beginPath(),n.moveTo(0,-17),n.lineTo(12,7),n.lineTo(-12,7),n.closePath(),n.fillStyle="#63e08a",n.fill(),n.restore()}else e.help&&c(-6*J,6*J,139,10,"rgba(99,224,138,.95)");for(let m of[we,-we,Pr,-Pr]){let p=d+m,x=l(p,118),y=l(p,134);n.beginPath(),n.moveTo(...x),n.lineTo(...y),n.lineWidth=6,n.lineCap="round",n.strokeStyle="#ffdf96",n.stroke()}n.save(),n.translate(o,o+8),n.scale(1.62,1.62),n.rotate(0),n.beginPath(),n.moveTo(0,-52),n.bezierCurveTo(17,-28,20,4,15,40),n.lineTo(-15,40),n.bezierCurveTo(-20,4,-17,-28,0,-52),n.fillStyle="rgba(255,255,255,.94)",n.fill(),n.lineWidth=2.5,n.strokeStyle="#7ea6d8",n.stroke();let g=i.boom;n.save(),n.translate(0,-14),n.rotate(g),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(-i.side*12,22,0,50),n.lineWidth=6,n.strokeStyle="#d3202c",n.stroke(),n.restore(),i.sp>.5&&(n.beginPath(),n.ellipse(-i.side*-4,-50,20,11,0,Math.PI,0),n.lineWidth=4,n.strokeStyle="#ffffff",n.stroke()),n.restore();{n.save(),n.translate(o,o),n.rotate(d);let m=V(i.tws/14,.7,1.35);n.beginPath(),n.moveTo(0,-78),n.lineTo(-19*m,-112),n.lineTo(-8*m,-112),n.lineTo(-8*m,-152),n.lineTo(8*m,-152),n.lineTo(8*m,-112),n.lineTo(19*m,-112),n.closePath();let p=n.createLinearGradient(0,-152,0,-78);p.addColorStop(0,"#c8f3ff"),p.addColorStop(1,"#33b4f0"),n.lineJoin="round",n.lineWidth=11,n.strokeStyle="rgba(60,190,255,.28)",n.stroke(),n.fillStyle=p,n.fill(),n.lineWidth=2.5,n.strokeStyle="#06264d",n.stroke(),n.restore()}{let m=l(f,163);n.beginPath(),n.arc(m[0],m[1],19,0,_e),n.fillStyle=e.mk.c,n.fill(),n.lineWidth=3.5,n.strokeStyle="#fff",n.stroke(),n.fillStyle="#fff",n.font=`800 ${e.mk.t.length>1?18:22}px Manrope,Arial,sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(e.mk.t,m[0],m[1]+1.5)}}function Sp(s,t,e,i,r,n){let a=t.C,o=s.getContext("2d"),l=s.width,c=s.height,h=Math.cos(-a.ax),d=Math.sin(-a.ax);if(!s._b){let v=1e9,S=-1e9,A=1e9,T=-1e9,I=(E,P)=>{let z=E*h-P*d,k=E*d+P*h;v=Math.min(v,z),S=Math.max(S,z),A=Math.min(A,k),T=Math.max(T,k)};[...a.marks,a.start.a,a.start.b,a.finish.a,a.finish.b].forEach(E=>I(E.x,E.z)),v-=34,S+=34,A-=34,T+=40,s._b=[v,S,A,T]}let[f,u,g,m]=s._b,p=Math.min(l/(u-f),c/(m-g)),x=(l-(u-f)*p)/2,y=(c-(m-g)*p)/2,_=(v,S)=>[x+(v*h-S*d-f)*p,y+(v*d+S*h-g)*p],M=l/200;if(o.clearRect(0,0,l,c),e&&r){s._g||(s._g=document.createElement("canvas"),s._g.width=s._g.height=i,s._i=s._g.getContext("2d").createImageData(i,i));let v=s._i.data;for(let I=0;I<i*i;I++){let E=(e[I*4]-128)/127,P=Math.abs(E);v[I*4]=E>0?6:190,v[I*4+1]=E>0?44:232,v[I*4+2]=E>0?110:240,v[I*4+3]=Math.min(255,P*300)}s._g.getContext("2d").putImageData(s._i,0,0),o.save();let S=_(r[0],r[1]),A=_(r[2],r[1]),T=_(r[0],r[3]);o.setTransform((A[0]-S[0])/i,(A[1]-S[1])/i,(T[0]-S[0])/i,(T[1]-S[1])/i,S[0],S[1]),o.imageSmoothingEnabled=!0,o.drawImage(s._g,0,0),o.restore()}let w=(v,S,A,T)=>{let I=_(v.x,v.z),E=_(S.x,S.z);o.beginPath(),o.moveTo(...I),o.lineTo(...E),o.lineWidth=T*M,o.strokeStyle=A,o.stroke()};n.started?w(a.start.a,a.start.b,"rgba(255,210,26,.35)",1.6):w(a.start.a,a.start.b,"#ffd21a",2.6),w(a.finish.a,a.finish.b,"#8fb8ff",2.6);{let v=n.nav;if(v&&v.q){let S=_(t.me.x,t.me.z),A=_(v.q.x,v.q.z);o.setLineDash([4*M,4*M]),o.beginPath(),o.moveTo(...S),o.lineTo(...A),o.lineWidth=1.6*M,o.strokeStyle="rgba(255,255,255,.6)",o.stroke(),o.setLineDash([])}}for(let v of t.cb){let S=_(v.x,v.z);o.save(),o.translate(S[0],S[1]),o.fillStyle="#ffffff",o.beginPath(),o.moveTo(0,-5*M),o.lineTo(2.4*M,0),o.lineTo(2.2*M,4*M),o.lineTo(-2.2*M,4*M),o.lineTo(-2.4*M,0),o.closePath(),o.fill(),o.restore()}t.marks.forEach(v=>{let S=_(v.x,v.z),A=n.nx===v.i;o.beginPath(),o.arc(S[0],S[1],(A?8.5:6.5)*M,0,_e),o.fillStyle="#ff5a12",o.fill(),o.lineWidth=(A?2.4:1.4)*M,o.strokeStyle=A?"#ffdf96":"#fff",o.stroke(),o.fillStyle="#fff",o.font=`800 ${(v.n.length>1?8:10)*M}px Manrope,Arial,sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(v.n,S[0],S[1]+.7*M)});let b=(v,S)=>{let A=_(v.x,v.z),T=v.h-a.ax;o.save(),o.translate(A[0],A[1]),o.rotate(T),o.beginPath(),o.moveTo(0,-S*1.5),o.lineTo(S*.85,S),o.lineTo(-S*.85,S),o.closePath(),o.fillStyle=v.look.c,o.fill(),o.lineWidth=(v.me?1.8:1)*M,o.strokeStyle=v.me?"#fff":"rgba(0,0,0,.55)",o.stroke(),o.restore()};for(let v of t.boats)!v.me&&!v.gone&&b(v,4.2*M);b(t.me,6.6*M),o.save(),o.translate(15*M,17*M),o.rotate(t.W.dir-a.ax),o.beginPath(),o.moveTo(0,10*M),o.lineTo(-6*M,1*M),o.lineTo(-2.2*M,1*M),o.lineTo(-2.2*M,-10*M),o.lineTo(2.2*M,-10*M),o.lineTo(2.2*M,1*M),o.lineTo(6*M,1*M),o.closePath(),o.fillStyle="#9fe3ff",o.fill(),o.lineWidth=M,o.strokeStyle="#06264d",o.stroke(),o.restore()}var vu="zephyr-regatta3d",wp={v:1,name:"",set:{lv:"sz",n:12,tod:"palya",snd:1,sv:.7,mus:0,mv:.5,trk:"zephyr",help:1,q:"auto",hgt:.3},best:{},med:{},cup:{},rec:[],last:0,runs:0},fc=class{constructor(){let t=null;try{t=JSON.parse(localStorage.getItem(vu))}catch{}this.d=Object.assign({},wp,t||{});let e=this.d.set||{};this.d.set=Object.assign({},wp.set,e),e.sv==null&&(this.d.set.mus=0,this.d.set.snd=1)}save(){try{localStorage.setItem(vu,JSON.stringify(this.d))}catch{try{this.d.rec.forEach(e=>delete e.a),localStorage.setItem(vu,JSON.stringify(this.d))}catch{}}}add(t){let e=this.d,i=t.c,r={},n=e.rec.filter(o=>o.c===i&&o.lv===t.lv).sort((o,l)=>o.t-l.t);r.rank=n.filter(o=>o.t<t.t).length+1,r.record=r.rank===1,e.rec.push(t);let a={};return e.rec=e.rec.sort((o,l)=>o.t-l.t).filter(o=>{let l=o.c+"|"+o.lv;return a[l]=(a[l]||0)+1,a[l]<=10}),t.pl<=3&&(!e.med[i]||t.pl<e.med[i])&&(e.med[i]=t.pl,r.newMed=!0),(!e.best[i]||t.t<e.best[i].t)&&(e.best[i]={t:t.t,pl:t.pl}),e.runs++,this.save(),r}cupAdd(t,e){this.d.cup[t]=e,this.save()}cupTable(t){let e=fy,i={},r=0;for(let n in this.d.cup)r++,this.d.cup[n].forEach((a,o)=>{i[a]=(i[a]||0)+(e[o]||0)});return{k:r,rows:Object.entries(i).map(([n,a])=>({i:+n,p:a})).sort((n,a)=>a.p-n.p)}}},fy=[25,20,16,13,11,10,9,8,7,6,5,4,3,2,1,1];var La="snd/regatta/",Ia={viz:9,viz_gyors:7,szel:11,hajo:13,csattog:4.15},Tp=["koppan","sip_rovid","kurt_rovid","koccan","harang","csorlo","spi_fel","spi_telik","spi_le","sip","kurt","taps","eljenzes"],dc=[["zephyr","Zephyr-dallam","../virtualis-seta/img/zephyr-zene.mp3"],["vidam","Vidám ukulele",La+"z_vidam.mp3"],["kaland","Nagy kaland",La+"z_kaland.mp3"],["repules","Szárnyalás",La+"z_repules.mp3"],["hajozas","Nyugodt hajózás",La+"z_hajozas.mp3"]],pc=class{constructor(t,e){this.env=t,this.set=e,this.a=null,this.buf={},this.wait={},this.on=!1,this.duck=1,this.dT=0}ctx(){if(this.a)return(this.a.state==="suspended"||this.a.state==="interrupted")&&this.a.resume().catch(()=>{}),this.a;let t=null;try{t=this.env.ac?this.env.ac():new(window.AudioContext||window.webkitAudioContext)}catch{}if(!t)return null;this.a=t;let e=(r,n)=>{let a=t.createGain();return a.gain.value=r,a.connect(n),a},i=this.cmp=t.createDynamicsCompressor();return i.threshold.value=-9,i.knee.value=8,i.ratio.value=5,i.attack.value=.004,i.release.value=.25,i.connect(t.destination),this.out=e(1,i),this.fx=e(this.fv(),this.out),this.am=e(1,this.fx),this.mu=e(0,this.out),this.preload(),t}fv(){return this.set.snd?Math.pow(V(this.set.sv,0,1),1.6)*1.5:0}mv(){return this.set.mus?Math.pow(V(this.set.mv,0,1),1.6)*.85:0}load(t){if(this.buf[t])return Promise.resolve(this.buf[t]);if(this.wait[t])return this.wait[t];let e=this.a,i=this.env.src(La+t+".mp3"),r=i.slice(0,5)==="data:"?Promise.resolve().then(()=>{let n=atob(i.slice(i.indexOf(",")+1)),a=new Uint8Array(n.length);for(let o=0;o<n.length;o++)a[o]=n.charCodeAt(o);return a.buffer}):fetch(i).then(n=>{if(!n.ok)throw new Error(i);return n.arrayBuffer()});return this.wait[t]=r.then(n=>new Promise((a,o)=>{let l=e.decodeAudioData(n,a,o);l&&l.catch&&l.catch(o)})).then(n=>this.buf[t]=n).catch(n=>(this.wait[t]=null,null))}async preload(){for(let t of[...Tp.slice(0,5),...Object.keys(Ia),...Tp.slice(5)]){if(await this.load(t),!this.a)return;this.want&&Ia[t]&&this.loops()}}play(t,e,i,r,n){let a=this.ctx();if(!a||!this.set.snd)return null;let o=this.buf[t],l=performance.now();if(!o)return this.load(t).then(d=>{d&&performance.now()-l<900&&this.play(t,e,i,r,n)}),null;let c=a.createBufferSource(),h=a.createGain();if(c.buffer=o,c.playbackRate.value=i||1,h.gain.value=e??1,c.connect(h),n&&a.createStereoPanner){let d=a.createStereoPanner();d.pan.value=V(n,-1,1),h.connect(d),d.connect(this.fx)}else h.connect(this.fx);return c.start(a.currentTime+(r||0)),{s:c,g:h}}start(){this.want=!0,this.ctx()&&this.loops()}loops(){let t=this.a;if(!t||!this.want)return;let e=this.L||(this.L={});for(let i in Ia){if(e[i]||!this.buf[i])continue;let r=t.createBufferSource(),n=t.createGain(),a=t.createBiquadFilter();r.buffer=this.buf[i],r.loop=!0,r.loopStart=.06,r.loopEnd=.06+Ia[i],a.type="lowpass",a.frequency.value=i==="szel"?900:12e3,a.Q.value=.3,n.gain.value=0,r.connect(a),a.connect(n),n.connect(this.am),r.start(0,.06+Math.random()*(Ia[i]-.1)),e[i]={s:r,g:n,f:a}}}stopLoops(){this.want=!1;let t=this.L;if(this.L=null,!t||!this.a)return;let e=this.a.currentTime;for(let i in t)t[i].g.gain.setTargetAtTime(0,e,.15);setTimeout(()=>{for(let i in t)try{t[i].s.stop(),t[i].g.disconnect()}catch{}},900)}frame(t,e,i){if(!this.a||(this._q=(this._q||0)-t,this.dT>0&&(this.dT-=t,this.dT<=0&&(this.duck=1,this.opt())),this._q>0))return;this._q=.08;let r=this.L,n=this.a,a=n.currentTime;if(!r)return;let o=e.me,l=i||e.mode==="vissza"?1:0,c=(x,y,_,M)=>{let w=r[x];w&&(w.g.gain.setTargetAtTime(y*l,a,.22),_&&w.s.playbackRate.setTargetAtTime(_,a,.35),M&&w.f.frequency.setTargetAtTime(M,a,.5))};if(!o)return;let h=Math.max(0,o.v),d=o.aws,f=Math.abs(o.twa)/J,u=1-.62*It(.35,1,e.cam.h);c("viz",u*V(Math.pow(h/5.2,1.35)*.62,0,.95),.84+h*.035),c("viz_gyors",u*It(5.2,8.6,h)*.5,.92+h*.02),c("szel",V((d-5)/20,.04,1)*.62,.9+d*.008,480+d*d*11),c("hajo",u*.3);let g=o.spi,m=g&&g.vis&&g.E!=null?V(1-g.E,0,1)*(g.h>.3?.9:.4):0,p=V((31-f)/16,0,1)+(o.vis&&Math.abs(o.vis.cs)<.9?.55:0)+(o.ease||0)*.5;if(c("csattog",u*V(Math.max(p,m),0,1)*.62,.92+d*.012),g){let x=g.up&&g.fl>.8&&g.g<.55;x&&!this.sF&&g.vis&&this.play("spi_telik",.72,.92),this.sF=x||this.sF&&g.fl>.4}}music(){let t=this.ctx();if(!t)return;let e=this.set.trk||"zephyr",i=dc.find(n=>n[0]===e)||dc[0];if(!this.set.mus){this.el&&this.el.pause();return}if(this.el&&this.ek===i[0]){this.el.paused&&this.el.play().catch(()=>{});return}if(this.el){this.el.pause();try{this.es&&this.es.disconnect()}catch{}this.el=this.es=null}let r=new Audio;r.loop=!0,r.preload="auto",r.src=this.env.src(i[2]);try{this.es=t.createMediaElementSource(r),this.es.connect(this.mu)}catch{this.es=null,r.volume=V(this.mv(),0,1)}r.play().catch(()=>{}),this.el=r,this.ek=i[0]}opt(){let t=this.a;if(!t)return;let e=t.currentTime;this.fx.gain.setTargetAtTime(this.fv(),e,.04),this.mu.gain.setTargetAtTime(this.mv()*this.duck,e,.15),this.el&&!this.es&&(this.el.volume=V(this.mv()*this.duck,0,1)),this.music()}wake(){let t=!this.a;this.ctx()&&t&&this.opt()}quiet(){this.el&&this.el.pause(),this.a&&this.L&&(this.stopLoops(),this.back=!0)}again(t){this.a&&(this.ctx(),t&&this.back&&this.start(),this.back=!1,this.music())}stop(){if(this.want=!1,this.el&&(this.el.pause(),this.el.removeAttribute("src"),this.el.load(),this.el=this.es=null),!this.a)return;this.stopLoops();let t=this.out,e=this.cmp;t.gain.setTargetAtTime(0,this.a.currentTime,.12),setTimeout(()=>{try{e.disconnect()}catch{}},1200),this.a=null,this.buf={},this.wait={}}click(){this.wake(),this.play("koppan",.16,1.75)}beep(t){let e=this.ctx();if(!e||!this.set.snd)return;let i=e.currentTime,r=e.createGain(),n=t?1046.5:784;r.gain.setValueAtTime(0,i),r.gain.linearRampToValueAtTime(.12,i+.008),r.gain.exponentialRampToValueAtTime(5e-4,i+.22),r.connect(this.fx),[[n,1],[n*2,.18]].forEach(([a,o])=>{let l=e.createOscillator(),c=e.createGain();l.frequency.value=a,c.gain.value=o,l.connect(c),c.connect(r),l.start(i),l.stop(i+.25)})}ding(){this.play("harang",.42)}horn(t){this.play(t>.9?"kurt":"kurt_rovid",t>.9?.62:.52)}bump(t){this.play("koccan",.35+.6*t,.94+Math.random()*.12),t>.5&&this.play("koppan",.5*t,.7,.05)}whistle(){this.play("sip",.4)}hail(){this.play("sip_rovid",.34,.82),this.play("sip_rovid",.3,.92,.24)}winch(t){this.play("csorlo",t||.3,.94+Math.random()*.1,.35)}boom(){this.play("koppan",.55,.62)}spin(t){t?(this.play("spi_fel",.85),this.play("csorlo",.3,1.05,.1)):this.play("spi_le",.8)}cheer(){this.play("taps",.6,1,.25)}fanfare(){this.ctx()&&(this.duck=.12,this.dT=19,this.opt(),this.load("diszzene").then(()=>this.play("diszzene",.8)),this.load("eljenzes").then(()=>this.play("eljenzes",.55,1,1.2)))}};function Ep(s){let i=document.createElement("canvas");i.width=1536*2,i.height=1024*2;let r=i.getContext("2d");r.scale(2,2),r.imageSmoothingQuality="high",r.fillStyle="#fbf1e2",r.fillRect(0,0,1536,1024),s.bg&&r.drawImage(s.bg,0,0,1536,1024);let n=284,a=417,o=206;if(s.face){r.save(),r.beginPath(),r.arc(n,a,o,0,7),r.clip();let p=Math.max(o*2/s.face.width,o*2/s.face.height),x=s.face.width*p,y=s.face.height*p;r.drawImage(s.face,n-x/2,a-y/2,x,y);let _=r.createRadialGradient(n,a,o*.72,n,a,o);_.addColorStop(0,"rgba(20,30,60,0)"),_.addColorStop(1,"rgba(20,30,60,.30)"),r.fillStyle=_,r.fillRect(n-o,a-o,o*2,o*2),r.restore()}else if(s.logo){let x=330*s.logo.height/s.logo.width;r.save(),r.beginPath(),r.arc(n,a,o,0,7),r.clip(),r.fillStyle="rgba(255,255,255,.62)",r.fillRect(n-o,a-o,o*2,o*2),r.drawImage(s.logo,n-330/2,a-x/2,330,x),r.restore()}if(s.pl===2||s.pl===3){let M=r.getImageData(2524,1320,452,444),w=M.data;for(let b=0;b<444;b++)for(let v=0;v<452;v++){let S=(b*226*2+v)*4,A=Math.hypot(v/2+1262-1374,b/2+660-768);if(A>103)continue;let T=Math.min(1,(103-A)/5),I=(w[S]*.35+w[S+1]*.5+w[S+2]*.15)/255,E=s.pl===2?[I*268,I*272,I*284]:[I*268+18,I*186+2,I*128-6];for(let P=0;P<3;P++)w[S+P]=w[S+P]*(1-T)+Math.max(0,Math.min(255,E[P]))*T}r.putImageData(M,1262*2,660*2)}let l=1e3,c=860,h='Georgia,"Times New Roman",serif',d=(p,x,y,_,M,w,b)=>{let v=y;do{r.font=`${_} ${v}px ${h}`;try{r.letterSpacing=(w||0)+"px"}catch{}v--}while(r.measureText(p).width>(b||c)&&v>14);r.fillStyle=M,r.fillText(p,l,x);try{r.letterSpacing="0px"}catch{}};if(r.textAlign="center",r.textBaseline="alphabetic",s.logo){let x=92*s.logo.width/s.logo.height;r.drawImage(s.logo,l-x/2,66,x,92)}let f=r.createLinearGradient(0,170,0,260);f.addColorStop(0,"#c98f2c"),f.addColorStop(.5,"#a06c14"),f.addColorStop(1,"#7d5009"),d(B("OKLEVÉL"),252,94,"700",f,20),r.strokeStyle="#c39a3e",r.lineWidth=2;for(let p of[-1,1])r.beginPath(),r.moveTo(l+p*26,282),r.lineTo(l+p*330,282),r.stroke();r.save(),r.translate(l,282),r.fillStyle="#c39a3e",r.beginPath();for(let p=0;p<16;p++){let x=p&1?4.5:p%4?9:17;r.lineTo(Math.sin(p*Math.PI/8)*x,-Math.cos(p*Math.PI/8)*x)}r.fill(),r.restore(),d(B("a Zephyr Vitorlás-regattán"),328,30,"italic 400","#3a4664"),d(s.name,412,74,"700","#12295c"),d(`${s.nb} ${B("hajós mezőnyben, a")} ${s.place.i+1}. ${B("pályán")}: ${s.place.n}`,464,30,"400","#3a4664");let u=s.pl<=3?[B("I. HELYEZÉST"),B("II. HELYEZÉST"),B("III. HELYEZÉST")][s.pl-1]:`${s.pl}. ${B("HELYEZÉST")}`,g=s.pl===1?"#a8720f":s.pl===2?"#5d6a7d":s.pl===3?"#93511c":"#12295c";if(s.medal){r.save(),r.shadowColor="rgba(40,30,10,.35)",r.shadowBlur=14,r.shadowOffsetY=6;let p=158,x=p*s.medal.width/s.medal.height;r.font=`700 62px ${h}`;try{r.letterSpacing="3px"}catch{}let y=Math.min(620,r.measureText(u).width);try{r.letterSpacing="0px"}catch{}r.drawImage(s.medal,l-y/2-x-18,484,x,p),r.drawImage(s.medal,l+y/2+18,484,x,p),r.restore()}d(u,560,62,"700",g,3,620),d(B("ért el."),606,30,"400","#3a4664"),d(`${B("Idő")}: ${ws(s.t)}   ·   ${B(s.lv==="v"?"Versenyző szint":"Szabadidős szint")}${s.lv==="v"&&!s.pen?"   ·   "+B("szabálytalanság nélkül"):""}`,684,26,"400","#3a4664",0,700),r.save(),r.textAlign="right",r.fillStyle="#12295c",r.font=`italic 400 24px ${h}`;let m=new Date;return r.fillText(`Zamárdi, ${m.toLocaleDateString("hu-HU",{year:"numeric",month:"long",day:"numeric"})}`,1470,86),r.restore(),i}function Ap(s){let t=s.toDataURL("image/jpeg",.93).split(",")[1],e=atob(t),i=new Uint8Array(e.length);for(let M=0;M<e.length;M++)i[M]=e.charCodeAt(M);let r=841.89,n=595.28,a=14,o=Math.min((r-2*a)/s.width,(n-2*a)/s.height),l=s.width*o,c=s.height*o,h=(r-l)/2,d=(n-c)/2,f=new TextEncoder,u=[],g=[],m=0,p=M=>{let w=typeof M=="string"?f.encode(M):M;u.push(w),m+=w.length},x=(M,w)=>{g[M]=m,p(M+` 0 obj
`+w+`
endobj
`)};p(`%PDF-1.4
`),x(1,"<< /Type /Catalog /Pages 2 0 R >>"),x(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>"),x(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${r} ${n}] /Resources << /XObject << /I 4 0 R >> >> /Contents 5 0 R >>`),g[4]=m,p(`4 0 obj
<< /Type /XObject /Subtype /Image /Width ${s.width} /Height ${s.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${i.length} >>
stream
`),p(i),p(`
endstream
endobj
`);let y=`q ${l.toFixed(2)} 0 0 ${c.toFixed(2)} ${h.toFixed(2)} ${d.toFixed(2)} cm /I Do Q`;x(5,`<< /Length ${y.length} >>
stream
${y}
endstream`);let _=m;return p(`xref
0 6
0000000000 65535 f 
`+[1,2,3,4,5].map(M=>String(g[M]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer
<< /Size 6 /Root 1 0 R >>
startxref
${_}
%%EOF`),new Blob(u,{type:"application/pdf"})}var Rp={"01":{w:1672,h:128,b:126},"02":{w:1672,h:194,b:191},"03":{w:1672,h:237,b:226},"04":{w:1672,h:277,b:275},"05":{w:1672,h:275,b:272},"06":{w:1672,h:288,b:285},"07":{w:1672,h:188,b:186},"08":{w:1672,h:256,b:253},"09":{w:1672,h:275,b:272},"10":{w:1672,h:330,b:327},"11":{w:1672,h:270,b:267},"12":{w:1672,h:291,b:284},"13":{w:1672,h:295,b:280},"14":{w:1672,h:275,b:273},"15":{w:1672,h:234,b:231},"16":{w:1672,h:249,b:246},"17":{w:1672,h:229,b:221},"18":{w:1672,h:349,b:344},"19":{w:1672,h:326,b:324},"20":{w:1672,h:304,b:301}};var Cp=[{y:4,h:90},{y:98,h:90},{y:192,h:80}],ci=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),yu={palya:null,hajnal:[5.75,7.6],nappal:[11,14.5],naplemente:[18.2,20.2],ejszaka:[21.4,23.4]},Pp=()=>matchMedia("(pointer:coarse)").matches,mc=()=>Math.min(innerWidth,innerHeight)<600,gc=(s,t)=>{s._t!==t&&(s._t=t,s.textContent=t)},xc=class{constructor(t,e){this.env=t,this.host=e,this.st=new fc,this.set=this.st.d.set,this.mode="load",this.t=0,this.inp={rud:0,ease:0,spin:null},this.keys={},this.btn={},this.cam={yaw:0,sd:0,hgt:this.set.hgt,h:this.set.hgt,off:0,offT:-99,pit:0,fly:0},this.fps={n:0,t:0,s:1,lo:0,hi:0},this.img=r=>t.src("img/regatta3d/"+r),this.old=r=>t.src("img/regatta/"+r),this.P=bn[V(this.st.d.last|0,0,bn.length-1)];let i=this.el=document.createElement("div");i.className="rg3",i.setAttribute("data-noi18n",""),i.innerHTML=`<style>${_p}</style><canvas class="gl"></canvas><div class="tags"></div><div class="hud off"></div><div class="big hide"></div><div class="msg"></div><div class="screens"></div>`,e.insertBefore(i,e.querySelector(".gm-hd")),this.cv=i.querySelector("canvas.gl"),this.hud=i.querySelector(".hud"),this.tags=i.querySelector(".tags"),this.bigEl=i.querySelector(".big"),this.msgEl=i.querySelector(".msg"),this.scr=i.querySelector(".screens"),this.snd=new pc(t,this.set),this.buildHud(),this.sIco(),this.bind(),this.title(!0),this.load()}$(t){return this.el.querySelector(t)}tex(t){return new Promise(e=>new na().load(this.img(t),i=>{i.colorSpace=Xe,i.anisotropy=4,e(i)},null,()=>e(null)))}im(t){return new Promise(e=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>e(null),i.src=t})}async load(){let t=e=>{let i=this.$(".load b");i&&(i.style.width=e+"%")};try{t(8);let e=this.q=this.pickQ();await Promise.race([Promise.all(["600","700","800"].map(a=>document.fonts?document.fonts.load(a+" 24px Manrope","Aőű1"):0)).catch(()=>0),new Promise(a=>setTimeout(a,2500))]),this.E=new Sa(this.cv,e),this.el.classList.toggle("lite",!!this.E.Q.lite),t(30);let[i,r,n]=await Promise.all([this.tex("tavol.webp"),this.tex("tavol_n.webp"),this.im(this.env.src("img/zephyr-logo-s.png"))]);this.pj=Rp,this.logo=n,this.E.shore.setFar({day:i,night:r,w:1672,h:272},Cp),t(55),await this.setPlace(this.P),t(80),this.newRace(!0),t(92),await new Promise(a=>setTimeout(a,30)),this.E.light(this.hr(),this.P.sky,0,!0),this.ready=!0,t(100),this.mode==="load"&&this.title(!1)}catch(e){console.error(e),this.fail(e)}}fail(t){this.mode="fail",this.show(`<div class="scr sh on"><div class="pan" style="--w:560px"><h2>${B("A 3D megjelenítés nem indul")}</h2><div class="bd"><p style="font-size:18px;line-height:1.45">${B("Ezen a készüléken vagy böngészőben a 3D rajzolás nem érhető el. Frissítsd a böngészőt, vagy próbáld másik készüléken.")}</p></div></div></div>`)}async setPlace(t){this.P=t;let e=this.pj[t.id];if(this.hid===t.id)return;let[i,r]=await Promise.all([this.tex("p"+t.id+".webp"),this.tex("n"+t.id+".webp")]),n=this.htx;this.hid=t.id,this.htx=[i,r],this.E.shore.setHero({day:i,night:r,w:e.w,h:e.h,b:e.b},0),n&&n.forEach(a=>a&&a.dispose())}hr(){let t=yu[this.set.tod]||this.P.tod,e=this.race,i=e?V(e.t/(e.C.lenTot/4.3+30),0,1):0;return G(t[0],t[1],i)}sky(){let t=yu[this.set.tod],e=this.P;if(!t)return e.sky;let i=this.set.tod;return i==="ejszaka"?"csillag":i==="naplemente"?e.sky==="csillag"?"este":e.sky:e.sky==="csillag"||e.sky==="este"?"gomoly":e.sky}newRace(t){let e=this.E,i=this.set.n,r=this.env.arc;this.dropRace();let n=this.set.lv==="v"?[.88,1,.955,1]:[.82,.96,.935,.995],o=[...Array(i).keys()].map(f=>{let u=f?(f*7+(this.seedK=this.seedK||0)*3)%(i-1)/Math.max(1,i-2):0;return{n:ql[f].n,look:ql[f],me:f===0,auto:!!t,sk:f?G(n[0],n[1],u):.95,spd:f?G(n[2],n[3],u):1}});this.seed=(Date.now()/1e3|0)%99991;let l=this.race=new Wl({place:this.P,level:this.set.lv,boats:o,seed:this.seed,prep:this.set.lv==="v"?34:28});this.me&&(this.me=null),this.me=l.me;let c=r&&r.img,h=this.st.d.name,d=mp(l.boats.map(f=>({...f.look,me:f.me,logo:f.me?this.logo:null,face:f.me?c:null})),0,!e.Q.lite);if(this.fl=new cc(e,l.boats,{atlas:d,logo:this.logo}),e.sc.add(this.fl.g),this.wk=new hc(e,l.boats),this.mk=new uc(e,l),e.sc.add(this.mk.g),this.vt=100,e.water.setWind(this.P.kn,l.W.dir),this.t0=this.vt,this.cam.yaw=this.me.h,this.mapc&&(this.mapc._b=null),this.anC=null,this.buildList(),this.S0=0,this.fov=0,this.log=[],this.inp.spin=null,this.auto=null,this.nx=-1,this.resT=0,t)for(let f of l.boats)f.v=4}dropRace(){let t=this.E;this.race&&(t.sc.remove(this.fl.g),this.fl.free(),t.wsc.clear(),t.sc.remove(this.wk.sp,this.mk.am2),this.wk.free(),t.sc.remove(this.mk.g),this.mk.free(),t.hideRefl.length=0,this.race=null)}show(t,e){this.scr.innerHTML=t||"";let i=this.scr.firstElementChild;i&&requestAnimationFrame(()=>i.classList.add("on")),e||(this.scr.scrollTop=0),this.host.focus&&!this.scr.querySelector("input")&&this.host.focus({preventScroll:!0})}bgImg(){let t=innerHeight>innerWidth;return this.old(t?"kezdo_a.webp":"kezdo_f.webp")}face(t){let e=this.env.arc,i=e&&e.thumb?e.thumb(t||128):null;return i?`<span class="face" style="background-image:url(${i})"></span>`:`<span class="face">${zi.arc}</span>`}title(t){this.mode=t?"load":"title",this.hudOn(!1);let e=this.st.d.name,i=this.P;this.show(`<div class="scr ttl on" style="background-image:linear-gradient(rgba(4,14,34,0) 45%,rgba(4,14,34,.62)),url('${this.bgImg()}')">${t?`<div class="load">${B("A pálya előkészítése…")}<div><b></b></div></div>`:`<button class="rb sn ts" data-a="snd" aria-label="${B("Hang és zene")}" style="background-image:url('${this.img("g_hang.webp")}')"></button><div class="bx"><button class="who gls" data-a="prof">${this.face(104)}<span>${e?ci(e):B("Add meg a neved és az arcképed!")}</span></button><button class="btn go big1" data-a="go">${zi.play} ${B("Verseny")}: ${i.i+1}. ${ci(i.n)}</button><div class="row"><button class="btn na" data-a="sel">${B("Pályák")}</button><button class="btn na" data-a="set">${B("Beállítások")}</button><button class="btn na" data-a="rank">${B("Ranglista")}</button><button class="btn na" data-a="rules">${B("Szabályok")}</button></div></div>`}</div>`)}thumb(t){let e=yu[this.set.tod]||t.tod,i=e[0]>19.4||e[0]<5.2,r=e[0]>17.4&&!i;return`<span class="im" style="background-image:${i?"linear-gradient(#071434,#1c3a74)":r?"linear-gradient(#5a7fb8,#ffb877)":e[0]<7?"linear-gradient(#86a9d6,#ffd3ae)":"linear-gradient(#3b86d2,#c9e6f7)"}"><i style="background-image:url('${this.img((i?"n":"p")+t.id+".webp")}');${i?`-webkit-mask-image:url('${this.img("p"+t.id+".webp")}');mask-image:url('${this.img("p"+t.id+".webp")}');-webkit-mask-size:112% auto;mask-size:112% auto;-webkit-mask-position:50% calc(100% - 13px);mask-position:50% calc(100% - 13px);-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat`:r?"filter:sepia(.35) saturate(1.25) brightness(.92)":""}"></i></span>`}sel(){this.mode="sel";let t=this.st.d.med,e=this.st.d.best;this.show(`<div class="scr sh"><div class="pan" style="--w:1060px"><h2>${B("Pályaválasztó")}<small class="hidem">${B("20 helyszín · mindig legalább 3 kerülőbója")}</small></h2><div class="bd"><div class="grid">${bn.map(r=>`<button class="cc${r===this.P?" sel1":""}" data-a="pl" data-i="${r.i}">${this.thumb(r)}<span class="nr">${r.i+1}</span>${t[r.i]?`<img class="md" src="${this.img("erem_"+["arany","ezust","bronz"][t[r.i]-1]+".webp")}" alt="">`:""}<span class="tx"><b>${ci(r.n)}</b>${xu(r,!1)}<small>${B(r.t.n)}</small><small class="w">${r.nr} ${B("kerülés")} · ${r.kn} ${B("csomó")}${e[r.i]?` · ${_a(e[r.i].t)}`:""}</small></span></button>`).join("")}</div></div><div class="ft"><button class="btn na" data-a="home">‹ ${B("Vissza")}</button></div></div></div>`);let i=this.$(".cc.sel1");i&&i.scrollIntoView({block:"center"})}setts(t){this.mode=this.mode==="pause"?"pause":"set",this.setBack=t||"title";let e=this.set,i=(r,n)=>`<div class="seg">${n.map(([a,o,l])=>`<button data-a="opt" data-k="${r}" data-v="${a}" class="${String(e[r])===String(a)?"on":""}">${B(o)}${l?`<small>${B(l)}</small>`:""}</button>`).join("")}</div>`;this.show(`<div class="scr sh"><div class="pan" style="--w:760px"><h2>${B("Beállítások")}</h2><div class="bd"><div class="fl"><label>${B("Szint")}</label>${i("lv",[["sz","Szabadidős","Ütközni is lehet, nincs büntetés"],["v","Versenyző","Minden szabály él, büntetés: 360°-os forduló"]])}</div><div class="fl"><label>${B("Hajók száma")}</label>${i("n",[[12,"12 hajó"],[14,"14 hajó"],[16,"16 hajó"]])}</div><div class="fl"><label>${B("Napszak")}</label>${i("tod",[["palya","A pályához illő","futam közben is változik"],["hajnal","Hajnal"],["nappal","Nappal"],["naplemente","Naplemente"],["ejszaka","Éjszaka"]])}</div><div class="fl"><label>${B("Segítség a kormányzáshoz")}</label>${i("help",[[1,"Mutasd a jó irányt","zöld ív a szélműszeren"],[0,"Nem kérek"]])}</div>${this.sndBox()}<div class="fl"><label>${B("Képminőség")}</label>${i("q",[["auto","Automatikus"],["1","Takarékos"],["2","Szép"],["3","Legszebb"]])}</div></div><div class="ft"><button class="btn go" data-a="setok">${B("Rendben")}</button></div></div></div>`),this.vols()}sndBox(){let t=this.set,e=(i,r,n,a,o)=>`<div class="fl vol"><label>${B(n)}</label><div class="vr"><button class="sw${t[i]?" on":""}" data-a="opt" data-k="${i}" data-v="${t[i]?0:1}" aria-pressed="${!!t[i]}"><i></i><span>${B(t[i]?a:o)}</span></button><input type="range" min="0" max="100" step="1" value="${Math.round(t[r]*100)}" data-r="${r}" aria-label="${B(n)}" style="--p:${Math.round(t[r]*100)}%"><b>${Math.round(t[r]*100)}%</b></div></div>`;return e("snd","sv","Hangok","Be","Ki")+e("mus","mv","Zene","Szól","Ki")+`<div class="fl"><label>${B("Melyik zene szóljon?")}</label><div class="seg">${dc.map(([i,r])=>`<button data-a="trk" data-k="${i}" class="${t.mus&&t.trk===i?"on":""}">${B(r)}</button>`).join("")}</div></div>`}sndP(t){this.sndB=t,this.mode=t==="pause"?"pause":"set",this.show(`<div class="scr sh"><div class="pan" style="--w:600px"><h2>${B("Hang és zene")}</h2><div class="bd">${this.sndBox()}</div><div class="ft"><button class="btn go" data-a="sndok">${B("Rendben")}</button></div></div></div>`),this.vols()}vols(){this.el.querySelectorAll('input[type="range"]').forEach(t=>{let e=t.dataset.r,i=e==="sv"?"snd":"mus",r=n=>{let a=+t.value,o=this.set;o[e]=a/100,t.style.setProperty("--p",a+"%"),t.nextElementSibling.textContent=a+"%";let l=a>0?1:0;if(o[i]!==l){o[i]=l;let c=t.previousElementSibling;c.classList.toggle("on",!!l),c.dataset.v=l?0:1,c.lastChild.textContent=B(l?i==="mus"?"Szól":"Be":"Ki"),this.el.querySelectorAll('[data-a="trk"]').forEach(h=>h.classList.toggle("on",!!o.mus&&h.dataset.k===o.trk)),this.sIco()}this.snd.wake(),this.snd.opt(),n&&(this.st.save(),e==="sv"&&l&&this.snd.play("harang",.4))};t.addEventListener("input",()=>r(!1)),t.addEventListener("change",()=>r(!0)),["keydown","keyup"].forEach(n=>t.addEventListener(n,a=>a.stopPropagation()))})}reBox(){let t=this.$(".bd"),e=t.scrollTop;this.$(".seg [data-k=q]")?(this.setts(this.setBack),this.$(".scr").classList.add("on"),this.$(".bd").scrollTop=e):(t.innerHTML=this.sndBox(),this.vols())}sIco(){this.el.classList.toggle("nema",!this.set.snd&&!this.set.mus)}prof(t){this.pnext=t||null,this.mode="prof";let e=this.env.arc&&this.env.arc.has;this.show(`<div class="scr sh"><div class="pan" style="--w:560px"><h2>${B("Név és arckép")}</h2><div class="bd"><div class="pf">${this.face(264)}<div><p style="margin:0 0 12px;font-size:17px;line-height:1.4">${B("Az arcképed a dobogón, az oklevélen, a ranglistán és a hajód vitorláján is megjelenik. A kép ezen a készüléken marad.")}</p><button class="btn na sm" data-a="foto">${B(e?"Arckép cseréje":"Arckép feltöltése")}</button></div></div><div class="fl"><label>${B("A neved")}</label><input class="nmv" maxlength="22" autocomplete="off" value="${ci(this.st.d.name)}" placeholder="${B("Írd ide a neved")}"></div></div><div class="ft"><button class="btn go" data-a="profok">${B("Rendben")}</button></div></div></div>`);let i=this.$("input.nmv");["keydown","keyup","keypress"].forEach(r=>i.addEventListener(r,n=>{n.stopPropagation(),r==="keydown"&&n.key==="Enter"&&this.act("profok")}))}brief(){this.mode="brief",this.hudOn(!1),this.cam.fly=0;let t=this.P,e=this.race.C,i=this.set.lv==="v",r=e.route.map(n=>n.gate?`<i class="k">${zi.kapu}</i><em>${B("kapu")}</em>`:n.fin?`<i class="c">${zi.cel}</i>`:`<i>${n.m.n}</i>`).join("<u>›</u>");this.show(`<div class="scr sh"><div class="pan" style="--w:980px"><h2>${t.i+1}. ${ci(t.n)}<small>${B(t.t.n)}</small></h2><div class="bd"><div class="brf">${xu(t,!0,this.set.n)}<div><div class="chips"><span>${zi.szel} ${t.kn} ${B("csomó")}</span><span>${zi.hajo} ${this.set.n} ${B("hajó")}</span><span>${B(i?"Versenyző szint":"Szabadidős szint")}</span></div><p>${B(t.t.d)}</p><p>${B(t.tip)}</p><h4>${B("A bóják sorrendje")}</h4><div class="seq">${r}</div><p>${B("Minden bóját teljesen meg kell kerülni, balkézről: a bója a hajó bal oldalán marad, és balra fordulsz körülötte.")} ${e.route.some(n=>n.gate)?B("A kapunál a két bója között kell átmenni."):""} ${B("Aki kihagy egyet, annak vissza kell mennie érte, mert a befutó csak így érvényes.")}</p><p>${i?`<b style="color:#ffdf96">${B("Szabályok:")}</b> ${B("a jobbcsapáson haladónak elsőbbsége van, a bójához nem érhetsz hozzá. Szabálytalanságért 360°-os fordulót kell tenned, még a befutó előtt.")}`:B("Ütközni is lehet: nincs büntetés, csak lassulsz. A vitorlákat a legénység állítja, neked csak kormányozni kell.")}</p></div></div></div><div class="ft"><button class="btn na" data-a="sel">‹ ${B("Pályák")}</button><button class="btn go" data-a="start">${B("Rajthoz")} ›</button></div></div></div>`)}start(){this.show(""),this.mode="race",this.t0=this.vt,this.fps.a=[],this.hudOn(!0),this.big(null),this.cam.yaw=this.me.h,this.cam.fly=0,this.snd.start(),this.say(B("Várj a rajtvonal mögött a rajtig!"),"",4.5),this.lastC=99,this.st.d.tour||this.tour(0)}tour(t){let e=Pp(),i=[[".bl","Kormányzás",e?"A két nagy nyíllal fordítod a hajót balra és jobbra. A vitorlákat a legénység állítja.":"A ← és → billentyűvel vagy a két nagy nyíllal fordítod a hajót. A vitorlákat a legénység állítja."],[".wind","Szélműszer","A kék nyíl mutatja, honnan fúj a szél. A piros mezőbe, a széllel szembe nem lehet vitorlázni. Fordulj arra, amerre a zöld ív mutat!"],[".pos","A következő bója","Itt látod a helyezésed, az időt és a következő bóját. A bóját a megadott oldalról kell megkerülni, a vízen nyilak mutatják az utat."],["[data-h=tack]","Forduló","Egy gombnyomásra átfordul a hajó a másik oldalra."+(e?"":" Billentyűn: szóköz.")],[".cam","Nézet magassága","Ezzel a csúszkával távolíthatod a kamerát: a fedélzettől egészen addig, hogy az egész pálya látszik előtted."+(e?" Két ujjal is megy.":" Az egér görgőjével is megy.")]];if(t>=i.length){this.st.d.tour=1,this.st.save(),this.show(""),this.mode="race",this.t0=this.vt;return}this.mode="tour";let[r,n,a]=i[t],o=this.$(r),l=o.getBoundingClientRect(),c=this.el.getBoundingClientRect(),h=c.width,d=c.height,f=8,u=l.left-c.left-f,g=l.top-c.top-f,m=l.width+f*2,p=l.height+f*2,x=Math.min(400,h-28),y=g+p/2<d/2,_=V(u+m/2-x/2,14,h-x-14);this.show(`<div class="scr on tour"><i class="ring" style="left:${u}px;top:${g}px;width:${m}px;height:${p}px;border-radius:${r===".wind"||r===".bl"||r[0]==="["?999:18}px"></i><div class="pan" style="position:absolute;width:${x}px;left:${_}px;${y?`top:${Math.min(g+p+14,d-250)}px`:`bottom:${d-g+14}px`}"><h2>${B(n)}<small>${t+1}/${i.length}</small></h2><div class="bd"><p style="margin:0;font-size:18px;line-height:1.42">${B(a)}</p></div><div class="ft"><button class="btn na sm" data-a="tour" data-i="99">${B("Kihagyom")}</button><button class="btn go" data-a="tour" data-i="${t+1}">${B(t<i.length-1?"Tovább":"Mehet!")} ›</button></div></div></div>`)}pause(){this.mode==="race"&&(this.mode="pause",this.hudOn(!1),this.show(`<div class="scr sh"><div class="pan" style="--w:430px"><h2>${B("Szünet")}</h2><div class="bd" style="display:grid;gap:12px"><button class="btn go" data-a="res">${zi.play} ${B("Folytatás")}</button><button class="btn na" data-a="again">${zi.ujra} ${B("Újrakezdés")}</button><button class="btn na" data-a="psel">${B("Pályák")}</button><button class="btn na" data-a="snd">${B("Hang és zene")}</button><button class="btn na" data-a="pset">${B("Beállítások")}</button><button class="btn na" data-a="prules">${B("Szabályok")}</button></div></div></div>`))}resume(){this.show(""),this.mode="race",this.hudOn(!0)}rules(t){this.rback=t||"title";let e=[28,10,11,12,13,18,15,16,21,31];this.mode=t==="pause"?"pause":"rules",this.show(`<div class="scr sh"><div class="pan" style="--w:820px"><h2>${B("Szabályok")}<small>${B("a Vitorlázás Versenyszabályai szerint")}</small></h2><div class="bd"><div class="rl"><div><b>${B("Jobbcsapás")}:</b> ${B("a szél a hajó jobb oldala felől jön.")} <b>${B("Balcsapás")}:</b> ${B("a szél a bal oldal felől jön.")}</div>${e.map(i=>`<div><b>${i}. ${B(An[i][0])}.</b> ${B(An[i][1])}</div>`).join("")}<div><b>${B("Büntetés")}:</b> ${B("a versenykiírásunk szerint minden szabálytalanságért egy teljes, 360°-os fordulót kell tenni, távol a többiektől. Amíg nincs meg, a befutó nem érvényes.")}</div><div><b>${B("Szabadidős szint")}:</b> ${B("nincs büntetés, ütközni is lehet. A gépi ellenfelek itt is igyekeznek kitérni.")}</div></div></div><div class="ft"><button class="btn go" data-a="rback">${B("Rendben")}</button></div></div></div>`)}results(){this.mode="done",this.hudOn(!1);let t=this.race;if(!this.res){t.finishAll();let h=this.me,d=t.ord.slice().sort((x,y)=>x.fin-y.fin),f=d.indexOf(h)+1,u=h.finT-0,g={n:this.st.d.name||B("Játékos"),c:this.P.i,lv:this.set.lv,t:u,pl:f,nb:t.boats.length,d:Date.now(),pen:h.pens.length},m=this.env.arc&&this.env.arc.thumb?this.env.arc.thumb(56):null;m&&(g.a=m);let p=h.dnf?{}:this.st.add(g);h.dnf||this.st.cupAdd(this.P.i,d.map(x=>x.i)),this.res={ord:d,pl:f,t:u,inf:p,r:g},this.st.d.last=this.P.i,this.st.save()}let{ord:e,pl:i,t:r,inf:n}=this.res,a=this.me,o=i<=3&&!a.dnf?["arany","ezust","bronz"][i-1]:null,l=(h,d)=>`<tr class="${h.me?"me":""}"><td class="n">${d<3&&!h.dnf?`<img class="mm" src="${this.img("erem_"+["arany","ezust","bronz"][d]+".webp")}" alt="${d+1}.">`:d+1+"."}</td><td><span class="dot" style="background:${h.look.c}"></span>${h.me?ci(this.st.d.name||B("Te"))+" – ":""}${ci(h.n)}</td><td class="n hidem">${h.dnf?"":d?"+"+ws(h.finT-e[0].finT):""}</td><td class="n">${h.dnf?B("nem ért be"):ws(h.finT)}</td></tr>`,c=a.pens;this.show(`<div class="scr sh"><div class="pan" style="--w:760px"><h2>${o?`<img src="${this.img("erem_"+o+".webp")}" style="height:62px;margin:-8px 0" alt="">`:""}${a.dnf?B("Nem értél be"):`${i}. ${B("hely")}`}<small>${ci(this.P.n)}<br>${a.dnf?"":ws(r)}${n.record?" · "+B("pályacsúcs!"):""}</small></h2><div class="bd"><table>${e.map(l).join("")}</table>${c.length?`<h3 style="margin:16px 0 8px;font-size:19px;color:#ffdf96">${B("Szabálytalanságaid")}</h3><div class="rl">${c.map(h=>`<div><b>${_a(Math.max(0,h.t))} · ${h.rule}. ${B(An[h.rule][0])}.</b> ${B(An[h.rule][1])} ${this.why(h)}</div>`).join("")}</div>`:""}</div><div class="ft">${o?`<button class="btn go" data-a="award">${zi.erem} ${B(this.award?"Éremátadás":"Oklevél")}</button>`:a.dnf?"":`<button class="btn na" data-a="cert">${B("Oklevél")}</button>`}<button class="btn na" data-a="again">${zi.ujra} ${B("Újra")}</button><button class="btn ${o?"na":"go"}" data-a="next">${this.P.i<bn.length-1?B("Következő pálya"):B("Pályák")} ›</button></div></div></div>`)}why(t){let e=t.vic;if(t.rule===31)return"";let i=r=>B(r>0?"jobbcsapáson":"balcsapáson");return e?`<br><small style="font-size:15px;opacity:.9">${B("Te")} ${i(t.side)}, ${ci(e.n)} ${i(t.vside)}.</small>`:""}rank(t){this.mode="rank",t=t||"cup";let e=this.st.d,i=(n,a)=>`<button data-a="rtab" data-v="${n}" class="${t===n?"on":""}">${B(a)}</button>`,r="";if(t==="cup"){let n=this.st.cupTable();r=n.k?`<p style="margin:0 0 10px;font-size:17px">${B("Balatoni Kupa – minden pályán az utolsó futamod számít.")} ${n.k}/20 ${B("pálya")}</p><table><tr><th class="n"></th><th>${B("Hajó")}</th><th class="n">${B("Pont")}</th></tr>${n.rows.map((a,o)=>{let l=ql[a.i];return`<tr class="${a.i===0?"me":""}"><td class="n">${o+1}.</td><td>${a.i===0?`<span class="f2" ${this.env.arc&&this.env.arc.has?`style="background-image:url(${this.env.arc.thumb(68)})"`:""}>${this.env.arc&&this.env.arc.has?"":zi.arc}</span>`:`<span class="dot" style="background:${l.c}"></span>`}${a.i===0?ci(e.name||B("Te"))+" – ":ci(l.k)+" – "}${ci(l.n)}</td><td class="n">${a.p}</td></tr>`}).join("")}</table>`:`<p style="font-size:18px">${B("Még nincs befutott futamod. Indulj el az első pályán!")}</p>`}else if(t==="rec"){let n=bn.map(a=>[a,e.rec.filter(o=>o.c===a.i).sort((o,l)=>o.t-l.t).slice(0,5)]).filter(a=>a[1].length);r=n.length?n.map(([a,o])=>`<h3 style="margin:14px 0 4px;font-size:19px;color:#ffdf96">${a.i+1}. ${ci(a.n)}</h3><table>${o.map((l,c)=>`<tr><td class="n">${c+1}.</td><td><span class="f2" ${l.a?`style="background-image:url(${l.a})"`:""}>${l.a?"":zi.arc}</span>${ci(l.n)}</td><td class="hidem">${B(l.lv==="v"?"Versenyző":"Szabadidős")}</td><td class="n">${l.pl}. ${B("hely")}</td><td class="n">${ws(l.t)}</td></tr>`).join("")}</table>`).join(""):`<p style="font-size:18px">${B("Még nincs pályacsúcs.")}</p>`}else{let n=bn.filter(o=>e.med[o.i]),a=o=>n.filter(l=>e.med[l.i]===o).length;r=`<div style="display:flex;gap:22px;justify-content:center;margin:4px 0 14px">${["arany","ezust","bronz"].map((o,l)=>`<div style="text-align:center;font-size:26px;font-weight:800"><img src="${this.img("erem_"+o+".webp")}" style="height:118px;display:block;opacity:${a(l+1)?1:.35}" alt="">${a(l+1)}</div>`).join("")}</div>${n.length?`<table>${n.map(o=>`<tr><td><img class="mm" src="${this.img("erem_"+["arany","ezust","bronz"][e.med[o.i]-1]+".webp")}" alt=""></td><td>${o.i+1}. ${ci(o.n)}</td><td class="n">${e.best[o.i]?ws(e.best[o.i].t):""}</td></tr>`).join("")}</table>`:`<p style="font-size:18px;text-align:center">${B("Érem az első három helyért jár.")}</p>`}`}this.show(`<div class="scr sh"><div class="pan" style="--w:800px"><h2>${B("Ranglista")}</h2><div class="bd"><div class="seg" style="margin-bottom:14px">${i("cup","Balatoni Kupa")}${i("rec","Pályacsúcsok")}${i("med","Érmeim")}</div>${r}</div><div class="ft"><button class="btn na" data-a="home">‹ ${B("Vissza")}</button></div></div></div>`)}async cert(){this.mode="cert";let t=this.res;if(!t)return;this.show(`<div class="scr cert"><p style="font-size:20px;font-weight:800">${B("Az oklevél készül…")}</p></div>`);let e=await this.im(this.img("oklevel.webp")),i=t.pl<=3?await this.im(this.img("erem_"+["arany","ezust","bronz"][t.pl-1]+".webp")):null,n=(this.cc=Ep({bg:e,medal:i,logo:this.logo,face:this.env.arc&&this.env.arc.img,name:this.st.d.name||B("Játékos"),pl:t.pl,nb:t.r.nb,place:this.P,t:t.t,lv:this.set.lv,pen:t.r.pen})).toDataURL("image/jpeg",.92);this.cu=n,this.show(`<div class="scr cert"><img class="ck" src="${n}" alt="${B("Oklevél")}"><div class="ft"><button class="btn go" data-a="cpng">${zi.le} ${B("Letöltés")}</button><button class="btn na" data-a="cpdf">${zi.le} PDF</button><button class="btn na" data-a="cprn">${zi.nyomt} ${B("Nyomtatás")}</button><button class="btn na" data-a="cback">${B("Bezárás")}</button></div></div>`)}elo(){return/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/i.test(location.hostname)?(this.say(B("Ebben az előnézetben nem lehet letölteni és nyomtatni. A weboldalon ez a gomb működik."),"",5),!0):!1}dl(t,e){let i=URL.createObjectURL(t),r=document.createElement("a");r.href=i,r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(i),8e3)}cname(t){return"Zephyr-regatta-oklevel-"+(this.st.d.name||"jatekos").normalize("NFD").replace(/[^\w]+/g,"")+"."+t}print(){let t=document.createElement("style");t.id="rg3prn",t.textContent="@media screen{#rg3pi{display:none}}@media print{@page{size:A4 landscape;margin:8mm}html,body{background:#fff!important;margin:0!important;height:auto!important;overflow:visible!important}body>*{display:none!important}#rg3pi{display:block!important;position:static!important;width:100%!important;height:auto!important;max-height:190mm;object-fit:contain}}";let e=new Image;e.id="rg3pi",e.onload=()=>{document.head.appendChild(t),document.body.appendChild(e);let i=()=>{t.remove(),e.remove(),removeEventListener("afterprint",i)};addEventListener("afterprint",i),setTimeout(()=>{try{window.print()}catch{}setTimeout(i,6e4)},60)},e.src=this.cu}act(t,e){switch(e=e||{},this.snd.click(),t){case"go":if(!this.st.d.name&&!this.asked){this.asked=!0,this.prof("go");return}this.go(this.P);break;case"pl":this.go(bn[+e.i]);break;case"sel":this.sel();break;case"psel":this.sel();break;case"home":this.title(!1);break;case"set":this.setts("title");break;case"pset":this.setts("pause");break;case"prof":this.prof();break;case"foto":this.env.arc.editor(()=>{let i=this.$("input.nmv");i&&(this.st.d.name=i.value.trim().slice(0,22)),this.prof(this.pnext)});break;case"profok":{let i=this.$("input.nmv");this.st.d.name=(i?i.value:"").trim().slice(0,22),this.st.save(),document.activeElement&&document.activeElement.blur(),this.host.focus&&this.host.focus(),this.pnext==="go"?this.go(this.P):this.title(!1);break}case"trk":this.set.trk=e.k,this.set.mus=1,this.set.mv>.02||(this.set.mv=.5),this.st.save(),this.snd.opt(),this.sIco(),this.reBox();break;case"snd":this.sndP(this.mode==="pause"?"pause":"title");break;case"sndok":this.sndB==="pause"?this.act("res"):this.title(!1);break;case"opt":{let i=e.v;if(this.set[e.k]=e.k==="n"||e.k==="help"||e.k==="snd"||e.k==="mus"?+i:i,e.k==="snd"&&+i&&!(this.set.sv>.02)&&(this.set.sv=.7),e.k==="mus"&&+i&&!(this.set.mv>.02)&&(this.set.mv=.5),this.st.save(),this.snd.opt(),e.k==="snd"||e.k==="mus"){this.sIco(),this.reBox();break}(e.k==="q"||e.k==="n"||e.k==="lv")&&(this.dirty=e.k==="q"?2:Math.max(this.dirty||0,1));let r=this.$(".bd"),n=r.scrollTop;this.setts(this.setBack),this.$(".scr").classList.add("on"),this.$(".bd").scrollTop=n;break}case"setok":this.setBack==="pause"?(this.dirty=0,this.pauseBack()):this.title(!1);break;case"start":this.start();break;case"res":this.resume();break;case"again":this.go(this.P);break;case"next":this.P.i<bn.length-1?this.go(bn[this.P.i+1]):this.sel();break;case"rules":this.rules("title");break;case"prules":this.rules("pause");break;case"rback":this.rback==="pause"?this.pauseBack():this.title(!1);break;case"rank":this.rank("cup");break;case"rtab":this.rank(e.v),this.$(".scr").classList.add("on");break;case"cert":this.cert();break;case"award":this.award?this.award():this.cert();break;case"cback":this.results();break;case"cpng":if(this.elo())return;this.cc.toBlob(i=>this.dl(i,this.cname("png")),"image/png");break;case"cpdf":if(this.elo())return;this.dl(Ap(this.cc),this.cname("pdf"));break;case"cprn":if(this.elo())return;this.print();break;case"tour":this.tour(+e.i);break}}pauseBack(){this.mode="race",this.pause()}async go(t){if(this.busy)return;this.busy=!0,this.res=null;let e=this.show(`<div class="scr sh on"><div class="load" style="bottom:46%">${B("A pálya előkészítése…")}<div><b style="width:60%"></b></div></div></div>`);this.hudOn(!1),this.mode="wait",await new Promise(i=>setTimeout(i,40)),this.set.q==="auto"&&this.fps.bad&&this.q>0&&(this.st.d.aq=this.q-1,this.st.save(),this.dirty=2,this.fps.bad=0);try{if(this.dirty===2){this.fps.s=1,this.fps.cap=9,this.fps.lo=this.fps.hi=0,this.dropRace(),this.E.free();let i=this.cv.cloneNode();this.cv.replaceWith(i),this.cv=i,this.hid=null,this.dirty=0,await this.load2(t)}else await this.setPlace(t);this.dirty=0,this.seedK=(this.seedK||0)+1,this.newRace(!1),this.E.light(this.hr(),this.sky(),this.t,!0),this.warm(),this.brief()}catch(i){console.error(i),this.fail(i)}this.busy=!1}warm(){let t=this.mode,e=this.busy;this.mode="brief",this.busy=!1;let i=this.mk.am2,r=i.visible;try{this.E.gl.compile(this.E.sc,this.E.cam),this.draw(),i.visible=!0,this.E.render()}catch(n){console.warn(n)}i.visible=r,this.mode=t,this.busy=e}pickQ(){if(this.set.q!=="auto")return+this.set.q;let e=Pp()&&mc()?1:(navigator.hardwareConcurrency||4)>=8?3:2;return this.st.d.aq!=null&&(e=Math.min(e,this.st.d.aq)),e}async load2(t){let e=this.q=this.pickQ();this.E=new Sa(this.cv,e),this.el.classList.toggle("lite",!!this.E.Q.lite),this.bindCv();let[i,r]=await Promise.all([this.tex("tavol.webp"),this.tex("tavol_n.webp")]);this.E.shore.setFar({day:i,night:r,w:1672,h:272},Cp),await this.setPlace(t)}buildHud(){let t=e=>`background-image:url('${this.img("g_"+e+".webp")}')`;this.hud.innerHTML=`<div class="pos gls"><div class="p1"><span class="pl">–</span><span class="pn"></span><span class="tm">0:00</span></div><div class="nx"><i>1</i><span></span></div><div class="pb"></div></div><div class="lst gls"></div><div class="wind pe" data-h="mapt"><img src="${this.img("muszer.webp")}" alt=""><canvas width="400" height="400"></canvas></div><div class="wtx gls"><div class="w1"><span></span><small></small></div><div class="w2"><div><b>0</b>${B("szél")}<span class="hidem">, ${B("csomó")}</span></div><div><b>0</b>${B("sebesség")}</div></div></div><div class="map gls"><canvas width="408" height="380"></canvas></div><button class="rb pz" data-h="pause" aria-label="${B("Szünet")}" style="${t("szunet")}"></button><button class="rb sn" data-h="snd" aria-label="${B("Hang és zene")}" style="${t("hang")}"></button><button class="rb bl" data-h="L" aria-label="${B("Balra")}" style="${t("bal")}"></button><button class="rb br" data-h="R" aria-label="${B("Jobbra")}" style="${t("jobb")}"></button><div class="mid"><button class="rb" data-h="tack" aria-label="${B("Forduló")}" style="${t("fordulo")}"><span>${B("Forduló")}</span></button><button class="rb hide" data-h="spin" aria-label="${B("Spinakker")}" style="${t("spinakker")}"><span>${B("Spinakker")}</span></button><button class="rb hide pen" data-h="pen" aria-label="360°" style="${t("kor")}"><span>360°</span></button></div><div class="cam gls pe"><img src="${this.img("g_nezet.webp")}" alt=""><div class="tr" role="slider" aria-label="${B("Nézet magassága")}"><div class="kn"></div></div></div><div class="camn gls"></div>`,this.h={pl:this.$(".pos .pl"),pn:this.$(".pos .pn"),tm:this.$(".pos .tm"),nx:this.$(".pos .nx i"),nt:this.$(".pos .nx span"),pb:this.$(".pb"),ls:this.$(".lst"),w:this.$(".wind canvas"),wt:this.$(".wtx"),kn:this.$(".cam .kn"),cn:this.$(".camn"),sp:this.$('[data-h="spin"]'),pe:this.$('[data-h="pen"]'),tk:this.$('[data-h="tack"]')},this.mapc=this.$(".map canvas"),this.knob(),this.tag=document.createElement("div"),this.tag.className="tag",this.tag.innerHTML='<b><i>1</i></b><em class="ar"></em><span></span>',this.sel1=document.createElement("div"),this.sel1.className="sel",this.tags.append(this.tag,this.sel1),this.tags.style.display="none",this.nmE=Array.from({length:5},()=>{let e=document.createElement("div");return e.className="nm",e.innerHTML="<i></i><span></span>",this.tags.appendChild(e),e}),this.hailE=document.createElement("div"),this.hailE.className="nm hail",this.hailE.style.display="none",this.tags.appendChild(this.hailE)}buildList(){this.h.ls.innerHTML=this.race.boats.map(()=>"<div><u></u><i></i><span></span><em></em></div>").join(""),this.h.pb.innerHTML=this.race.C.route.map(()=>"<b></b>").join("")}hudOn(t){this.hud.classList.toggle("off",!t),this.tags.style.display=t?"":"none",t||(this.msgEl.innerHTML="",this.bigEl.classList.add("hide"),this.btn={})}knob(){this.h.kn.style.top=`calc(16px + ${(1-this.cam.hgt)*100}% - ${(1-this.cam.hgt)*32}px)`}setH(t){this.cam.hgt=V(t,0,1),this.knob(),this.set.hgt=+this.cam.hgt.toFixed(3);let e=this.cam.hgt<.12?"Fedélzet":this.cam.hgt<.42?"Hajó mögött":this.cam.hgt<.78?"Távolabbról":"Egész pálya";this.h.cn.textContent=B("Nézet")+": "+B(e),this.h.cn.classList.add("on"),clearTimeout(this.cnT),this.cnT=setTimeout(()=>{this.h.cn.classList.remove("on"),this.st.save()},1100)}say(t,e,i,r){let n=document.createElement("div");for(n.className="gls "+(e||""),n.innerHTML=ci(t)+(r?`<small>${ci(r)}</small>`:""),this.msgEl.appendChild(n);this.msgEl.children.length>(mc()?2:3);)this.msgEl.firstChild.remove();setTimeout(()=>{n.classList.add("out"),setTimeout(()=>n.remove(),380)},(i||3)*1e3)}big(t,e,i){let r=this.bigEl;if(t==null){r.classList.add("hide");return}r.className="big"+(i?" go":""),r.innerHTML=(e?`<small>${ci(e)}</small>`:"")+ci(t)}bindCv(){let t=this.cv,e=this.ptr=new Map;t.addEventListener("pointerdown",r=>{e.set(r.pointerId,[r.clientX,r.clientY]);try{t.setPointerCapture(r.pointerId)}catch{}this.pin=null,r.preventDefault(),this.host.focus&&this.host.focus({preventScroll:!0})}),t.addEventListener("pointermove",r=>{let n=e.get(r.pointerId);if(n&&(e.size===1&&this.mode==="race"&&(this.cam.off=V(this.cam.off-(r.clientX-n[0])*.006,-Math.PI,Math.PI),this.cam.pit=V(this.cam.pit+(r.clientY-n[1])*.0022,-.3,.45),this.cam.offT=this.t),n[0]=r.clientX,n[1]=r.clientY,e.size===2)){let[a,o]=[...e.values()],l=Math.hypot(a[0]-o[0],a[1]-o[1]);this.pin&&this.setH(this.cam.hgt-(l-this.pin)*.0032),this.pin=l}});let i=r=>{e.delete(r.pointerId),this.pin=null};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("wheel",r=>{this.mode==="race"&&this.setH(this.cam.hgt+V(r.deltaY,-60,60)*9e-4),r.preventDefault()},{passive:!1}),["touchstart","touchmove"].forEach(r=>t.addEventListener(r,n=>n.cancelable&&n.preventDefault(),{passive:!1}))}bind(){this.bindCv();let t=this.el;this.scr.addEventListener("click",n=>{let a=n.target.closest("[data-a]");a&&(n.stopPropagation(),this.act(a.dataset.a,a.dataset))}),["touchstart","touchmove","pointerdown","pointermove","wheel"].forEach(n=>this.scr.addEventListener(n,a=>a.stopPropagation(),{passive:!0})),this.hud.addEventListener("pointerdown",n=>{let a=n.target.closest("[data-h]");if(!a)return;n.preventDefault();let o=a.dataset.h;try{a.setPointerCapture(n.pointerId)}catch{}this.snd.wake(),o==="L"||o==="R"?(this.btn[o]=1,a.classList.add("on"),this.auto=null):o==="tack"?this.tack():o==="spin"?this.spinT():o==="pen"?this.penT():o==="pause"?this.pause():o==="snd"?this.mode==="race"&&(this.mode="pause",this.hudOn(!1),this.sndP("pause")):o==="mapt"&&this.$(".map").classList.toggle("hide")});let e=n=>{let a=n.target.closest&&n.target.closest("[data-h]");a&&(a.dataset.h==="L"||a.dataset.h==="R")&&(this.btn[a.dataset.h]=0,a.classList.remove("on"))};this.hud.addEventListener("pointerup",e),this.hud.addEventListener("pointercancel",e),this.hud.addEventListener("lostpointercapture",e),this.hud.addEventListener("contextmenu",n=>n.preventDefault());let i=this.$(".cam .tr"),r=n=>{let a=i.getBoundingClientRect();this.setH(1-(n.clientY-a.top-16)/(a.height-32))};i.addEventListener("pointerdown",n=>{this._cd=1;try{i.setPointerCapture(n.pointerId)}catch{}r(n),n.preventDefault(),n.stopPropagation()}),i.addEventListener("pointermove",n=>{this._cd&&r(n)}),["pointerup","pointercancel"].forEach(n=>i.addEventListener(n,()=>{this._cd=0})),this.hud.addEventListener("wheel",n=>{this.mode==="race"&&this.setH(this.cam.hgt+V(n.deltaY,-60,60)*9e-4)},{passive:!0}),this.vis=()=>{document.hidden&&this.mode==="race"&&this.pause(),document.hidden?this.snd.quiet():this.snd.again(this.mode==="race"||this.mode==="pause")},document.addEventListener("visibilitychange",this.vis)}key(t,e){let i=t.length===1?t.toLowerCase():t;if(i==="ArrowLeft"||i==="a")this.keys.L=e,e&&(this.auto=null);else if(i==="ArrowRight"||i==="d")this.keys.R=e,e&&(this.auto=null);else if(i==="ArrowDown")this.keys.E=e;else if(e)if(this.mode==="race")i===" "?this.tack():i==="s"?this.spinT():i==="x"?this.penT():i==="p"?this.pause():i==="ArrowUp"||i==="PageUp"||i==="+"?this.setH(this.cam.hgt+.07):i==="PageDown"||i==="-"?this.setH(this.cam.hgt-.07):i==="c"?this.setH(this.cam.hgt<.12?.3:this.cam.hgt<.42?.6:this.cam.hgt<.78?1:0):i==="m"?this.$(".map").classList.toggle("hide"):i==="h"&&(this.set.snd=this.set.snd?0:1,this.st.save(),this.snd.opt(),this.sIco(),this.say(B(this.set.snd?"Hangok bekapcsolva":"Hangok kikapcsolva"),"",1.6));else if(this.mode==="pause"&&i==="p")this.act("res");else if(this.mode==="tour"&&(i==="Enter"||i===" ")){let r=this.$(".tour .btn.go");r&&r.click()}else this.mode==="brief"&&(i==="Enter"||i===" ")?this.act("start"):this.mode==="title"&&i==="Enter"&&this.act("go")}tack(){let t=this.me;if(this.mode!=="race"||t.fin)return;let e=Math.abs(t.twa);if(e<95*J)this.auto={h:t.twd+t.side*we,k:"t"};else{let i=Math.max(e,142*J);this.auto={h:t.twd+t.side*i,k:"g",s:t.side}}this.snd.click()}spinT(){let t=this.me;if(Math.abs(t.twa)<70*J&&t.spT<.5){this.say(B("Spinakkert csak raumban és hátszélben lehet húzni."),"",2.6);return}this.inp.spin=!(t.spT>.5),this.spMan=this.t}penT(){let t=this.me;if(!t.pen||this.mode!=="race")return;let e=Math.abs(t.twa)<95*J?t.twa>0?-1:1:t.twa>0?1:-1;this.auto={spin:e,n:t.pen,w:0},this.snd.click()}freeTurn(t){let e=this.me,i=this.race,r=5.6,n=e.x+Math.cos(e.h)*r*t+Bt(e.h)*2,a=e.z+Math.sin(e.h)*r*t+Gt(e.h)*2,o=99;for(let l of i.obst)o=Math.min(o,Qt(l.x-n,l.z-a)-11.5);for(let l of i.cb)o=Math.min(o,Qt(l.x-n,l.z-a)-16);for(let l of i.boats)if(l!==e&&!l.gone)for(let c=0;c<6;c+=1.5)o=Math.min(o,Qt(l.x+Bt(l.h)*l.v*c-n,l.z+Gt(l.h)*l.v*c-a)-13.5);return o}steer(t){let e=this.me,i=this.keys.L||this.btn.L?1:0,n=(this.keys.R||this.btn.R?1:0)-i;this.hold=n?(this.hold||0)+t:0,n&&(n*=G(.55,1,V(this.hold/.32,0,1)));let a=this.auto;if(a&&!n)if(a.spin){if(!a.go){let o=this.freeTurn(a.spin),l=this.freeTurn(-a.spin);if(o>0||a.w>6)a.go=1;else if(l>0)a.spin=-a.spin,a.go=1;else{a.w+=t,a.m||(a.m=1,this.say(B("Előbb szabad vízre megyünk, aztán fordulunk."),"",2.4));let c=Wt(this.race.nav(e).rec-e.h);n=V(c*2-e.w*.85,-1,1)}a.go&&(e.acc=0)}a.go&&(n=a.spin,e.spin=a.spin),e.pen<a.n&&(this.auto=null,e.spin=0)}else{let o=Wt(a.h-e.h);n=V(o*2.6-e.w*.85,-1,1),Math.abs(o)<3*J&&Math.abs(e.w)<.12&&(this.auto=null)}else a||(e.spin=e.pen&&Math.abs(e.acc)>1.2?Math.sign(e.acc):0);n&&!a&&(e.spin=e.pen&&Math.abs(e.acc)>1.2?Math.sign(e.acc):0),this.inp.rud=n,this.inp.ease=this.keys.E?1:0,this.inp.spin!=null&&this.t-(this.spMan||0)>9&&(this.inp.spin=null)}step(t,e){if(!this.ready||this.busy)return;{let n=this._n0&&e?Math.min(.1,(e-this._n0)/1e3):t;this._n0=e,n>.09&&(this._sd=0,this._er=0),this._sd=this._sd?this._sd+(n-this._sd)*.12:n,this._er=(this._er||0)+n-this._sd;let a=V(this._er*.15,-.004,.004);t=V(this._sd+a,.002,.05),this._er-=a}this._dt=t,this.t+=t;let i=this.race;if(!i)return;let r=this.mode==="race";if(r){this.steer(t);let n=t>.026?2:1;for(let a=0;a<n;a++)i.step(t/n,this.inp);this.vt+=t,this.events(),this.flow(t)}else(this.mode==="brief"||this.mode==="title"||this.mode==="done"||this.mode==="award")&&(this.vt+=t);r&&this.sndEv(),this.snd.frame(t,this,r)}sndEv(){let t=this.me,e=this._sv&&this._sv.b===t?this._sv:this._sv={b:t,t:t.tackT,g:t.gybeT,s:t.spT>.5};t.tackT!==e.t&&(e.t=t.tackT,this.snd.winch(.3)),t.gybeT!==e.g&&(e.g=t.gybeT,this.snd.boom(),this.snd.winch(.24));let i=t.spT>.5;i!==e.s&&(e.s=i,this.snd.spin(i))}flow(t){let e=this.race,i=this.me;if(e.t<0){let r=Math.ceil(-e.t);r!==this.lastC&&(this.lastC=r,r<=10?(this.big(r,B("Rajtig")),this.snd.beep(r<=5)):(r===20||r===15)&&this.say(r+" "+B("másodperc a rajtig"),"",1.8))}i.fin&&!this.finT0&&(this.finT0=this.t),i.fin&&this.t-this.finT0>4.2&&(this.finT0=0,this.results()),i.fin||(this.finT0=0),e.first&&!i.fin&&e.t>e.first+240&&(this.say(B("Lejárt az időkorlát."),"r",3),this.results())}events(){let t=this.race,e=this.me;for(let i of t.ev)switch(i.k){case"start":this.big(B("RAJT!"),"",1),setTimeout(()=>this.big(null),1500),this.snd.horn(1);break;case"ocs":i.b.me&&(this.say(B("Korai rajt!"),"r",5,B("Menj vissza teljesen a rajtvonal mögé, és rajtolj újra.")),this.snd.horn(.5));break;case"early":this.say(B("Korán értél a vonalhoz – pár másodpercig lassabb leszel."),"",3.4);break;case"ocsOk":i.b.me&&this.say(B("Rendben, most már rajtolhatsz!"),"g",3);break;case"cross":i.b.me&&t.t>4&&this.say(B("Átlépted a rajtvonalat, mehet!"),"g",2.2);break;case"round":if(i.b.me){let r=t.C.route[i.leg-1],n=t.C.route[i.leg];this.snd.ding(),this.say(r.gate?B("Kapu teljesítve!"):r.m.n+". "+B("bója megkerülve!"),"g",2.2,n.fin?B("Irány a befutó!"):n.gate?B("Következik a kapu"):B("Következik a")+" "+n.m.n+". "+B("bója"))}break;case"wrong":i.b.me&&(this.say(B("Rossz oldalról mentél el a bója mellett!"),"r",5,`${i.m.n}. ${B("bója: fordulj vissza, és balkézről kerüld meg, különben nem érvényes a befutód.")}`),this.snd.whistle());break;case"bump":if((i.a.me||i.b.me)&&(this.snd.bump(V(i.f/5,.25,1)),this.shake=V(i.f*.06,.05,.3),this.set.lv!=="v")){let r=i.a.me?i.b:i.a;this.t-(this.bmT||-9)>5&&(this.bmT=this.t,this.say(B("Koccanás!")+" "+r.n,"",1.8))}break;case"markHit":i.b.me&&(this.snd.bump(.3),this.set.lv!=="v"&&this.say(B("Hozzáértél a bójához."),"",1.8));break;case"rcHit":i.b.me&&(this.snd.bump(.6),this.shake=.2);break;case"foul":i.off.me?(mc()?this.say(`${i.rule}. ${B(An[i.rule][0])}!`,"r",5,B("Büntetés: 360°-os forduló")):this.say(`${B("Szabálytalanság")}: ${i.rule}. ${B(An[i.rule][0])}`,"r",6.5,B(An[i.rule][1])+" "+B("Tégy egy 360°-os fordulót!")),this.snd.whistle()):i.vic&&i.vic.me&&this.say(`${i.off.n}: ${B("szabálytalan volt veled szemben, büntetőfordulót tesz.")}`,"",3.4);break;case"penDone":i.b.me&&(this.say(B(i.left?"Egy forduló megvan, még hátravan":"Büntetés letudva!")+(i.left?": "+i.left:""),"g",2.8),this.snd.ding());break;case"penStart":Qt(i.b.x-e.x,i.b.z-e.z)<90&&this.say(i.b.n+": "+B("360°-os büntetőforduló"),"",2.4);break;case"finPen":i.b.me&&this.say(B("A befutód még nem érvényes!"),"r",6,B("Előbb tedd meg a 360°-os fordulót, aztán fuss be újra."));break;case"hail":i.to.me&&(this.hail={b:i.from,t:this.t,r:i.rule},this.snd.hail(gu[i.rule]),this.set.lv==="v"&&this.say(`${B("Térj ki!")} ${i.from.n}`,"r",3.2,mc()?B(An[i.rule][0]):`${i.rule}. ${B(An[i.rule][0])}: ${B(An[i.rule][1])}`));break;case"finish":i.b.me?(this.big(i.pl+". "+B("hely"),B("Befutó!"),1),this.snd.horn(.8),i.pl<=3&&this.snd.cheer()):i.pl===1&&this.say(i.b.n+" "+B("elsőként befutott."),"",2.6);break}t.ev.length=0}camera(t){let e=this.E,i=this.cam,r=this.me,n=this.race,a=e.cam,o=e.w/Math.max(1,e.h),l=V((1.15-o)/.6,0,1);i.h=ge(i.h,i.hgt,6,t);let c=i.h;if(this.t-i.offT>3.2&&!this.ptr.size&&(i.off=ge(i.off,0,1.6,t),i.pit=ge(i.pit,0,1.6,t)),this.mode!=="race"&&this.mode!=="pause"&&this.mode!=="tour"){i.fly+=t;let E=i.fly*.055+.5,P=n.C,z=P.rad*(.78+.24*l),k=34+20*Math.sin(i.fly*.09),O=P.cx,H=P.cz;if(this.mode==="done"||this.mode==="award"){O=r.x,H=r.z;let Y=30;a.position.set(O+Math.sin(E)*Y,9,H+Math.cos(E)*Y),this.fovT=46,a.lookAt(O,4,H)}else a.position.set(O+Math.sin(E)*z,k,H+Math.cos(E)*z),a.up.set(0,1,0),a.lookAt(O,0,H),this.fovT=46;this.applyFov(t);return}let h=V((c-.3)/.7,0,1),d=It(.42,.85,c);{let E=r.started?n.C.route[Math.min(r.leg,n.C.route.length-1)]:null,P=n.C.ax;if(E&&!r.fin){let z=Qt(E.x-r.x,E.z-r.z),k=ke(E.x-r.x,E.z-r.z);P=E.d2?k+Wt(ke(E.d2[0],E.d2[1])-k)*(1-It(16,60,z))*.7:z>25||i.mh==null?k:i.mh}i.mh=P}let f=r.h+Wt(i.mh-r.h)*d;i.yaw=Wh(i.yaw,f,G(2.6,1.15,d),t);let u=i.yaw+i.off;i.sd=ge(i.sd||0,r.side,2.2,t);let g=(c<.3?G(2.75,6.4,It(0,.3,c)):6.4*Math.pow(60/6.4,h))*(1+.15*l),m=(c<.3?G(5.7,19,It(0,.3,c)):19*Math.pow(112/19,h))*(1+.22*l),p=i.sd*G(.55,G(3.2,0,It(.4,.75,c)),It(0,.25,c))*(1-.55*l),x=Math.sin(u),y=-Math.cos(u),_=Math.cos(u),M=Math.sin(u),w=e.water.h(r.x,r.z,this.vt)*.4,b=1-It(0,.22,c);this.shake=ge(this.shake||0,0,5,t);let v=this.shake?(Math.random()-.5)*this.shake:0,S=this.shake?(Math.random()-.5)*this.shake:0,A=Math.max(1.5,g+w+b*(r.vis.y||0)*.6+i.pit*Math.min(60,g*1.6));a.position.set(r.x-x*m+_*p+v,A+S,r.z-y*m+M*p);let T=G(G(24,13.2,It(0,.3,c)),14.5,h)*J*(1-.42*l)*(1-.5*V(i.pit*3,0,1)),I=Math.atan2(A,m);a.rotation.set(-I+T,-u+Math.atan2(p,m+26)*(1-d),b*-r.heel*.16,"YXZ"),this.fovT=G(G(60,50,It(0,.3,c)),48,h)+12*l,this.applyFov(t)}applyFov(t){let e=this.E.cam;this.fov=this.fov?ge(this.fov,this.fovT,5,t):this.fovT,(Math.abs(e.fov-this.fov)>.02||e._a!==this.E.w/this.E.h)&&(e.fov=this.fov,e._a=this.E.w/this.E.h,e.updateProjectionMatrix())}draw(){if(!this.ready||this.busy||this.mode==="fail")return;let t=this.E,e=this.race;if(!e)return;let i=performance.now(),r=this._dt||.016;if(!this._mt||i-this._mt>240||i<this._mt){this._mt=i,this._mw=this.el.clientWidth,this._mh=this.el.clientHeight;let y=this.env.top?this.env.top():64;y!==this._tp&&(this._tp=y,this.el.style.setProperty("--top",y+"px"))}let n=this._mw,a=this._mh;if(n<4||a<4){this._mt=0;return}if(this.mode==="title"||this.mode==="load"||this.mode==="cert"||(this.mode==="sel"||this.mode==="set"||this.mode==="prof"||this.mode==="rank"||this.mode==="rules"||this.mode==="pause")&&(this._sk=(this._sk||0)+1)%6)return;let c=t.Q.px,h=Math.min(t.Q.dpr,devicePixelRatio||1,Math.sqrt(c/(n*a)))*this.fps.s;(n!==t.w||a!==t.h||Math.abs(h-t.d)>.02)&&t.size(n,a,h),t.light(this.hr(),this.sky(),this.vt),this.camera(r);let d=t.cam.position;this.occl(r),this.fl.update(r,this.vt,t.cam),t.gust(e.W,e.C.box,r);let f=this.me,u=It(18,90,d.y),g=G(170,640,u),m=this.mode==="brief";t.wsize=m?e.C.rad*2.2:g,t.wx=m?e.C.cx:G(f.x,f.x,u),t.wz=m?e.C.cz:f.z,this.wk.update(r,this.vt,e.obst,t.cam);let p=f.started?e.C.route[f.leg]:null,x=p&&p.m&&Qt(p.x-f.x,p.z-f.z)<95;x&&this.nx!==f.leg&&(this.nx=f.leg,this.arcO=yp(p,6.4)),this.mk.update(r,this.vt,{arc:x&&!f.fin&&this.set.help?this.arcO:null}),t.water.update(this.vt,d.x,d.z,t.sky),t.water.u.uGustV.value=G(1,1.35,u),t.setShadow(f.x,f.z,G(20,105,u)),t.render(),(this.mode==="race"||this.mode==="tour")&&this.hudUp(r),this.perf(r,i)}occl(t){let e=this.E.cam.position,i=this.me;for(let r of this.race.boats){let n=0;if(!r.me&&this.mode==="race"){let a=Math.hypot(r.x-e.x,r.z-e.z);if(e.y<16){n=V((11-a)/5,0,1);let l=i.x-e.x,c=i.z-e.z,h=Math.hypot(l,c),d=((r.x-e.x)*l+(r.z-e.z)*c)/(h*h);if(d>0&&d<.9){let f=Math.abs((r.x-e.x)*c-(r.z-e.z)*l)/h;n=Math.max(n,V((5.2-f)/2.5,0,1))}}}r.vis.fade=ge(r.vis.fade||0,n*.86,6,t),r.vis.fade<.02&&(r.vis.fade=0)}}perf(t,e){let i=this.fps,r=e-(i.p||e);if(i.p=e,this.mode!=="race"||document.hidden||r>120||r<=1||this.vt-this.t0<2)return;let n=i.a||(i.a=[]);if(n.push(r),n.length<90)return;let a=[...n].sort((h,d)=>h-d),o=i.ms=a[45];i.a=[],i.hz=Math.min(i.hz||20.5,Math.max(7.5,a[9]));let l=i.hz>13||o<13?i.hz:16.7,c=n.filter(h=>h>l*1.55).length/n.length;c>.05||o>l*1.3?(i.lo++,i.hi=0):(c<.012&&i.hi++,i.lo=0),i.lo>=4&&i.s<=.6&&(i.bad=1),i.lo>=(i.s<1?2:1)&&i.s>.58?(i.s=Math.max(.56,i.s*(c>.3?.8:.9)),i.lo=0,i.cap=i.s*1.06,i.ct=this.t):i.hi>=8&&i.s<1&&(i.s*1.08<(i.cap||9)||this.t-(i.ct||0)>60)&&(i.s=Math.min(1,i.s*1.08),i.hi=0,i.cap=9)}proj(t,e,i,r){let n=this._v||(this._v=new F);return n.set(t,e,i).project(this.E.cam),r.x=(n.x*.5+.5)*this.E.w,r.y=(.5-n.y*.5)*this.E.h,r.f=n.z<1,r}hudUp(t){let e=this.race,i=this.me,r=this.h,n=e.C,a=this.N=e.nav(i),o=i.started?n.route[Math.min(i.leg,n.route.length-1)]:null;this._h1=(this._h1||0)-t;let l=i.started?o.fin?{t:"C",c:"#1552c8",k:"c"}:o.gate?{t:"K",c:"#ff5a12",k:""}:{t:o.m.n,c:"#ff5a12",k:""}:{t:"R",c:"#e0a800",k:"r"},c=(d,f)=>{d._t!==f&&(d._t=f,d.textContent=f)},h=this._fr=(this._fr||0)+1;if(this.dw=ge(this.dw||i.tws,i.tws,3,t),this.da=Wh(this.da||0,i.twa,7,t),h&1){let d=this.h.w;(!d._w||h%60===1)&&(d._w=Math.round(d.clientWidth*Math.min(2,devicePixelRatio||1))),d._w&&d.width!==d._w&&(d.width=d.height=d._w),bp(d,e,{nav:a,twa:this.da,g:i.g,mk:l,help:this.set.help&&!i.fin})}if(this._h2=(this._h2==null?.05:this._h2)-t,this._h2<=0&&(this._h2=.125,this.mapc.offsetParent&&Sp(this.mapc,e,this.E.gd,this.E.gN,this.E._gb,{nav:a,started:i.started,nx:o&&o.m?o.m.i:-1})),this._h1<=0){this._h1=.1,c(r.pl,i.pl+"."),c(r.pn,"/ "+e.boats.length),c(r.tm,e.t<0?"−"+_a(-e.t+.99):_a(i.fin?i.finT:e.t)),c(r.nx,l.t),r.nx.className!==l.k&&(r.nx.className=l.k);{let x=(i.started?o.fin?B("Befutó"):o.gate?B("Kapu"):B("bója"):B(i.ocs?"Vissza a rajtvonal mögé!":"Rajtvonal"))+` <small>${Math.round(a.d)} m</small>`;r.nt._h!==x&&(r.nt._h=x,r.nt.innerHTML=x)}[...r.pb.children].forEach((x,y)=>{let _=i.started&&y<i.leg?"k":i.started&&y===i.leg?"m":"";if(x.className!==_&&(x.className=_),_==="m"){let M=Math.round(V(1-a.d/o.len,0,1)*50)*2+"%";x._f!==M&&(x._f=M,x.style.setProperty("--f",M))}});let d=Math.abs(i.twa)/J,f=Mp(d,i.side);r.wt.classList.toggle("bad",d<30&&e.t>1&&!i.fin);let u=r.wt.firstChild;c(u.firstChild,B(f[0])),c(u.lastChild,B(f[1]));let g=r.wt.lastChild,m=g.children[0].firstChild;c(m,this.dw.toFixed(0));{let x=i.g>.25?"up":i.g<-.25?"dn":"";m.className!==x&&(m.className=x)}c(g.children[1].firstChild,(Math.max(0,i.v)*tu).toFixed(1).replace(".",","));let p=d>76||i.spT>.5;if(r.sp.classList.toggle("hide",!p||!i.started),r.sp.classList.toggle("act",i.spT>.5),r.pe.classList.toggle("hide",!i.pen),i.pen&&c(r.pe.lastChild,i.pen>1?i.pen+" × 360°":"360°"),r.tk.classList.toggle("act",!!(this.auto&&this.auto.k)),r.ls.offsetParent){let x=r.ls.children,y=e.ord,_=V(Math.floor((this.E.h-r.ls.offsetTop-152)/25),0,x.length),M=y.indexOf(i),w=_<x.length?M<_-1?0:Math.min(M-_+2,x.length-_):0;r.ls.style.visibility=_<4?"hidden":"";for(let b=0;b<x.length;b++){let v=b<_?"":"none";if(x[b].style.display!==v&&(x[b].style.display=v),b>=_)continue;let S=y[w&&b?b+w:b],A=x[b].children,T=S.me?"me":"";x[b].className!==T&&(x[b].className=T),c(A[0],String(S.pl)),A[1]._c!==S.look.c&&(A[1]._c=S.look.c,A[1].style.background=S.look.c),c(A[2],S.me&&this.st.d.name||S.n),c(A[3],S.pen?"360°":S.ocs?B("vissza"):S.fin?B("célban"):"")}}}{let d=this._o||(this._o={}),f=this.tag,u=this.E.w,g=this.E.h,m,p,x=3.6;o?(m=o.x,p=o.z,o.m&&(m=e.marks[o.m.i].x,p=e.marks[o.m.i].z)):(m=a.x,p=a.z,x=.8),this.proj(m,x,p,d);let y=u>900&&g>520,_=y?262:44,M=y?u-250:u-44,w=y?86:g>520?178:60,b=g-(y?130:g>520?176:110),v=d.f&&d.x>_-20&&d.x<M+20&&d.y>(y?74:w-60)&&d.y<b&&!(!y&&d.x>M-120&&d.y<w+110),S=d.x,A=d.y;if(f.classList.toggle("edge",!v),!v){let I=(_+M)/2,E=(w+b)/2,P=d.x-I,z=d.y-E;d.f||(P=-P,z=Math.abs(z)+g*.3);let k=Math.min((M-_)/2/Math.max(1,Math.abs(P)),(b-w)/2/Math.max(1,Math.abs(z)));S=I+P*Math.min(1,k),A=E+z*Math.min(1,k),!y&&g>520&&A<420&&(S=Math.min(S,u-186)),!y&&g<=520&&A<190&&(S=V(S,210,u-300)),f.children[1].style.transform=`rotate(${Math.atan2(d.f?d.y-A:z,d.f?d.x-S:P)}rad)`}f.children[1].style.display=v?"none":"";let T=f.firstChild;T.className!==l.k&&(T.className=l.k),gc(T.firstChild,l.t),gc(f.lastChild,Math.round(a.d)+" m"),f.style.transform=`translate(${S|0}px,${A|0}px) translate(-50%,${v?"-100%":"-50%"})`,f.style.display=i.fin?"none":""}{let d={},f=this.E.cam.position.y,u=e.boats.filter(m=>!m.me&&!m.gone&&m.vis.fade<.3).map(m=>[Math.hypot(m.x-i.x,m.z-i.z),m]).filter(m=>m[0]<75).sort((m,p)=>m[0]-p[0]);this.nmE.forEach((m,p)=>{let x=u[p];if(!x){m.style.display="none";return}if(this.proj(x[1].x,11.8,x[1].z,d),!d.f||d.y<40||d.y>this.E.h||d.x<0||d.x>this.E.w||this.hail&&this.hail.b===x[1]){m.style.display="none";return}m.style.display="",m._c!==x[1].look.c&&(m._c=x[1].look.c,m.firstChild.style.background=m._c),gc(m.lastChild,x[1].n+(x[1].pen?" · 360°":"")),m.style.transform=`translate(${d.x|0}px,${d.y|0}px) translate(-50%,-100%)`}),f>24?(this.proj(i.x,12.5,i.z,d),this.sel1.style.display="",this.sel1.style.transform=`translate(${d.x|0}px,${d.y|0}px)`):this.sel1.style.display="none";let g=this.hail;if(g&&this.t-g.t<2.8){this.proj(g.b.x,8,g.b.z,d);let m=V(d.f?d.x:this.E.w-d.x,90,this.E.w-90),p=V(d.y,120,this.E.h*.6);this.hailE.style.display="",gc(this.hailE,gu[g.r]),this.hailE.style.transform=`translate(${m|0}px,${p|0}px) translate(-50%,-100%)`}else this.hailE.style.display="none"}}close(){document.removeEventListener("visibilitychange",this.vis),this.snd.stop(),this.mode="off",this.ready=!1;try{this.dropRace(),this.E&&this.E.free()}catch{}setTimeout(()=>this.el.remove(),300)}};window.ZRegatta3D=(s,t)=>new xc(s,t);})();
