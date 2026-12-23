/* Zephyr Vitorlás-regatta 3D – összeépített fájl, kézzel ne módosítsd; forrása: forras/regatta3d/ (three.js r188, MIT) */
(()=>{var vf=0,ch=1,yf=2;var Gs=1,_f=2,Er=3,Es=0,yi=1,Be=2,Ws=0,Ar=1,ga=2,hh=3,uh=4,$s=5;var qs=100,bf=101,Mf=102,wf=103,Sf=104,Tf=200,Wi=201,Ef=202,Af=203,fh=204,dh=205,Rf=206,Cf=207,Pf=208,If=209,zf=210,Lf=211,kf=212,Df=213,Nf=214,Mo=0,wo=1,So=2,gr=3,To=4,Eo=5,Ao=6,Ro=7,ph=0,Uf=1,Ff=2,un=0,mh=1,gh=2,xh=3,vh=4,yh=5,_h=6,bh=7;var Mh=300,ns=301,As=302,Xs=303,xa=304,hn=1e3,Dn=1001,Co=1002,ze=1003,Jo=1004;var wh=1005;var Fe=1006,Of=1007;var _i=1008;var $i=1009,Sh=1010,Th=1011,Rr=1012,Qo=1013,En=1014,bi=1015,di=1016,tl=1017,el=1018,js=1020,Eh=35902,Ah=35899,Rh=1021,Ch=1022,Mi=1023,Un=1026,Hn=1027,il=1028,nl=1029,Rs=1030,sl=1031;var rl=1033,va=33776,ya=33777,_a=33778,ba=33779,al=35840,ol=35841,ll=35842,cl=35843,hl=36196,ul=37492,fl=37496,dl=37488,pl=37489,Ma=37490,ml=37491,gl=37808,xl=37809,vl=37810,yl=37811,_l=37812,bl=37813,Ml=37814,wl=37815,Sl=37816,Tl=37817,El=37818,Al=37819,Rl=37820,Cl=37821,Pl=36492,Il=36494,zl=36495,Ll=36283,kl=36284,wa=36285,Dl=36286;var Qr=2300,Po=2301,yo=2302,ih=2303,nh=2400,sh=2401,rh=2402;var Bf=3200;var Nl=0,Hf=1,ss="",je="srgb",Fn="srgb-linear",ta="linear",Me="srgb";var _o=7680;var Vf=519,Gf=512,Wf=513,$f=514,Ph=515,qf=516,Xf=517,Ih=518,zh=519,jf=35044,qi=35048;var Lh="300 es",cn=2e3,xr=2001;function jp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Yp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yp.Float16Array=Float16Array);function Zp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function vr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Yf(){let r=vr("canvas");return r.style.display="block",r}var Vu={},yr=null;function kh(...r){let t="THREE."+r.shift();yr?yr("log",t,...r):console.log(t,...r)}function Zf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Zt(...r){r=Zf(r);let t="THREE."+r.shift();if(yr)yr("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function jt(...r){r=Zf(r);let t="THREE."+r.shift();if(yr)yr("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Nn(...r){let t=r.join(" ");t in Vu||(Vu[t]=!0,Zt(...r))}function Kf(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Jf={[Mo]:Mo,[So]:Ao,[To]:To,[gr]:Eo,[wo]:wo,[Ao]:So,[Ro]:Ro,[Eo]:gr},On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},Ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zc=Math.PI/180,Io=180/Math.PI;function Sa(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ri[r&255]+Ri[r>>8&255]+Ri[r>>16&255]+Ri[r>>24&255]+"-"+Ri[t&255]+Ri[t>>8&255]+"-"+Ri[t>>16&15|64]+Ri[t>>24&255]+"-"+Ri[e&63|128]+Ri[e>>8&255]+"-"+Ri[e>>16&255]+Ri[e>>24&255]+Ri[i&255]+Ri[i>>8&255]+Ri[i>>16&255]+Ri[i>>24&255]).toLowerCase()}function he(r,t,e){return Math.max(t,Math.min(e,r))}function Kp(r,t){return(r%t+t)%t}function Lc(r,t,e){return(1-e)*r+e*t}function Ul(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Dh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jp(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Qp(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Bh=class Bh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;var Ft=Bh,ii=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],f=s[a+0],u=s[a+1],g=s[a+2],p=s[a+3];if(d!==p||l!==f||c!==u||h!==g){let m=l*f+c*u+h*g+d*p;m<0&&(f=-f,u=-u,g=-g,p=-p,m=-m);let x=1-o;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);x=Math.sin(x*v)/_,o=Math.sin(o*v)/_,l=l*x+f*o,c=c*x+u*o,h=h*x+g*o,d=d*x+p*o}else{l=l*x+f*o,c=c*x+u*o,h=h*x+g*o,d=d*x+p*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[a],f=s[a+1],u=s[a+2],g=s[a+3];return t[e]=o*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-o*u,t[e+2]=c*g+h*u+o*f-l*d,t[e+3]=h*g-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),f=l(i/2),u=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-n)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(n+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(s-c)/u,this._x=(n+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-n)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hh=class Hh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hh.prototype.isVector3=!0;var O=Hh,kc=new O,Gu=new ii,Vh=class Vh{constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],g=i[8],p=n[0],m=n[3],x=n[6],v=n[1],_=n[4],b=n[7],w=n[2],M=n[5],y=n[8];return s[0]=a*p+o*v+l*w,s[3]=a*m+o*_+l*M,s[6]=a*x+o*b+l*y,s[1]=c*p+h*v+d*w,s[4]=c*m+h*_+d*M,s[7]=c*x+h*b+d*y,s[2]=f*p+u*v+g*w,s[5]=f*m+u*_+g*M,s[8]=f*x+u*b+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*s,u=c*s-a*l,g=e*d+i*f+n*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/g;return t[0]=d*p,t[1]=(n*c-h*i)*p,t[2]=(o*i-n*a)*p,t[3]=f*p,t[4]=(h*e-n*l)*p,t[5]=(n*s-o*e)*p,t[6]=u*p,t[7]=(i*l-c*e)*p,t[8]=(a*e-i*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vh.prototype.isMatrix3=!0;var Kt=Vh,Dc=new Kt,Wu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let r={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Me&&(n.r=Qn(n.r),n.g=Qn(n.g),n.b=Qn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(n.r=mr(n.r),n.g=mr(n.g),n.b=mr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ss?ta:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Fn]:{primaries:t,whitePoint:i,transfer:ta,toXYZ:Wu,fromXYZ:$u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Wu,fromXYZ:$u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),r}var fe=tm();function Qn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function mr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var tr,zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{tr===void 0&&(tr=vr("canvas")),tr.width=t.width,tr.height=t.height;let n=tr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=tr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Qn(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qn(e[i]/255)*255):e[i]=Qn(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Sa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Nc(n[a].image)):s.push(Nc(n[a]))}else s=Nc(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Nc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?zo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var im=0,Uc=new O,Ii=class r extends On{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Dn,n=Dn,s=Fe,a=_i,o=Mi,l=$i,c=r.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Sa(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hn:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hn:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ii.DEFAULT_IMAGE=null;Ii.DEFAULT_MAPPING=Mh;Ii.DEFAULT_ANISOTROPY=1;var Gh=class Gh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],p=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-p)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+p)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(u+1)/2,w=(x+1)/2,M=(h+f)/4,y=(d+p)/4,S=(g+m)/4;return _>b&&_>w?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=M/i,s=y/i):b>w?b<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(b),i=M/n,s=S/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=y/s,n=S/s),this.set(i,n,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-p)*(d-p)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-p)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gh.prototype.isVector4=!0;var pe=Gh,Lo=class extends On{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new Ii({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Lo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ea=class extends Ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends Ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ko=class Ko{constructor(t,e,i,n,s,a,o,l,c,h,d,f,u,g,p,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,d,f,u,g,p,m)}set(t,e,i,n,s,a,o,l,c,h,d,f,u,g,p,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=n,x[1]=s,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=f,x[3]=u,x[7]=g,x[11]=p,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ko().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/er.setFromMatrixColumn(t,0).length(),s=1/er.setFromMatrixColumn(t,1).length(),a=1/er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,p=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-p*c,e[9]=-o*l,e[2]=p-f*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,p=c*d;e[0]=f+p*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=p+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,p=c*d;e[0]=f-p*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=p-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,p=o*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+p,e[1]=l*d,e[5]=p*c+f,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,g=o*l,p=o*c;e[0]=l*h,e[4]=p-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-p*d}else if(t.order==="XZY"){let f=a*l,u=a*c,g=o*l,p=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+p,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=p*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nm,t,sm)}lookAt(t,e,i){let n=this.elements;return Ki.subVectors(t,e),Ki.lengthSq()===0&&(Ki.z=1),Ki.normalize(),ms.crossVectors(i,Ki),ms.lengthSq()===0&&(Math.abs(i.z)===1?Ki.x+=1e-4:Ki.z+=1e-4,Ki.normalize(),ms.crossVectors(i,Ki)),ms.normalize(),qa.crossVectors(Ki,ms),n[0]=ms.x,n[4]=qa.x,n[8]=Ki.x,n[1]=ms.y,n[5]=qa.y,n[9]=Ki.y,n[2]=ms.z,n[6]=qa.z,n[10]=Ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],g=i[2],p=i[6],m=i[10],x=i[14],v=i[3],_=i[7],b=i[11],w=i[15],M=n[0],y=n[4],S=n[8],E=n[12],A=n[1],I=n[5],T=n[9],P=n[13],L=n[2],N=n[6],B=n[10],G=n[14],j=n[3],q=n[7],J=n[11],ot=n[15];return s[0]=a*M+o*A+l*L+c*j,s[4]=a*y+o*I+l*N+c*q,s[8]=a*S+o*T+l*B+c*J,s[12]=a*E+o*P+l*G+c*ot,s[1]=h*M+d*A+f*L+u*j,s[5]=h*y+d*I+f*N+u*q,s[9]=h*S+d*T+f*B+u*J,s[13]=h*E+d*P+f*G+u*ot,s[2]=g*M+p*A+m*L+x*j,s[6]=g*y+p*I+m*N+x*q,s[10]=g*S+p*T+m*B+x*J,s[14]=g*E+p*P+m*G+x*ot,s[3]=v*M+_*A+b*L+w*j,s[7]=v*y+_*I+b*N+w*q,s[11]=v*S+_*T+b*B+w*J,s[15]=v*E+_*P+b*G+w*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],p=t[7],m=t[11],x=t[15],v=l*u-c*f,_=o*u-c*d,b=o*f-l*d,w=a*u-c*h,M=a*f-l*h,y=a*d-o*h;return e*(p*v-m*_+x*b)-i*(g*v-m*w+x*M)+n*(g*_-p*w+x*y)-s*(g*b-p*M+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],p=t[13],m=t[14],x=t[15],v=e*o-i*a,_=e*l-n*a,b=e*c-s*a,w=i*l-n*o,M=i*c-s*o,y=n*c-s*l,S=h*p-d*g,E=h*m-f*g,A=h*x-u*g,I=d*m-f*p,T=d*x-u*p,P=f*x-u*m,L=v*P-_*T+b*I+w*A-M*E+y*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return t[0]=(o*P-l*T+c*I)*N,t[1]=(n*T-i*P-s*I)*N,t[2]=(p*y-m*M+x*w)*N,t[3]=(f*M-d*y-u*w)*N,t[4]=(l*A-a*P-c*E)*N,t[5]=(e*P-n*A+s*E)*N,t[6]=(m*b-g*y-x*_)*N,t[7]=(h*y-f*b+u*_)*N,t[8]=(a*T-o*A+c*S)*N,t[9]=(i*A-e*T-s*S)*N,t[10]=(g*M-p*b+x*v)*N,t[11]=(d*b-h*M-u*v)*N,t[12]=(o*E-a*I-l*S)*N,t[13]=(e*I-i*E+n*S)*N,t[14]=(p*_-g*w-m*v)*N,t[15]=(h*w-d*_+f*v)*N,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,f=s*c,u=s*h,g=s*d,p=a*h,m=a*d,x=o*d,v=l*c,_=l*h,b=l*d,w=i.x,M=i.y,y=i.z;return n[0]=(1-(p+x))*w,n[1]=(u+b)*w,n[2]=(g-_)*w,n[3]=0,n[4]=(u-b)*M,n[5]=(1-(f+x))*M,n[6]=(m+v)*M,n[7]=0,n[8]=(g+_)*y,n[9]=(m-v)*y,n[10]=(1-(f+p))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=er.set(n[0],n[1],n[2]).length(),o=er.set(n[4],n[5],n[6]).length(),l=er.set(n[8],n[9],n[10]).length();s<0&&(a=-a),yn.copy(this);let c=1/a,h=1/o,d=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,e.setFromRotationMatrix(yn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=cn,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(i-n),f=(e+t)/(e-t),u=(i+n)/(i-n),g,p;if(l)g=s/(a-s),p=a*s/(a-s);else if(o===cn)g=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===xr)g=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=cn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),f=-(e+t)/(e-t),u=-(i+n)/(i-n),g,p;if(l)g=1/(a-s),p=a/(a-s);else if(o===cn)g=-2/(a-s),p=-(a+s)/(a-s);else if(o===xr)g=-1/(a-s),p=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ko.prototype.isMatrix4=!0;var Qt=Ko,er=new O,yn=new Qt,nm=new O(0,0,0),sm=new O(1,1,1),ms=new O,qa=new O,Ki=new O,qu=new Qt,Xu=new ii,Qi=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],f=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rm=0,ju=new O,ir=new ii,jn=new Qt,Xa=new O,Xr=new O,am=new O,om=new ii,Yu=new O(1,0,0),Zu=new O(0,1,0),Ku=new O(0,0,1),Ju={type:"added"},lm={type:"removed"},nr={type:"childadded",child:null},Fc={type:"childremoved",child:null},Oc=!0,Bc=!0,Gi=class r extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new O,e=new Qi,i=new ii,n=new O(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Kt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Oc,this.matrixWorldAutoUpdate=Bc,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(Yu,t)}rotateY(t){return this.rotateOnAxis(Zu,t)}rotateZ(t){return this.rotateOnAxis(Ku,t)}translateOnAxis(t,e){return ju.copy(t).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yu,t)}translateY(t){return this.translateOnAxis(Zu,t)}translateZ(t){return this.translateOnAxis(Ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xa.copy(t):Xa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Xr,Xa,this.up):jn.lookAt(Xa,Xr,this.up),this.quaternion.setFromRotationMatrix(jn),n&&(jn.extractRotation(n.matrixWorld),ir.setFromRotationMatrix(jn),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),nr.child=t,this.dispatchEvent(nr),nr.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lm),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,om,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc=t}};Gi.DEFAULT_UP=new O(0,1,0);var ti=class extends Gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let m=e.getJointPose(p,i),x=this._getHandJoint(c,p);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function Hc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=fe.workingColorSpace){if(t=Kp(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Hc(a,s,t+1/3),this.g=Hc(a,s,t),this.b=Hc(a,s,t-1/3)}return fe.colorSpaceToWorking(this,n),this}setStyle(t,e=je){function i(s){s!==void 0&&parseFloat(s)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=Qf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return fe.workingToColorSpace(Ci.copy(this),t),Math.round(he(Ci.r*255,0,255))*65536+Math.round(he(Ci.g*255,0,255))*256+Math.round(he(Ci.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Ci.copy(this),e);let i=Ci.r,n=Ci.g,s=Ci.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Ci.copy(this),e),t.r=Ci.r,t.g=Ci.g,t.b=Ci.b,t}getStyle(t=je){fe.workingToColorSpace(Ci.copy(this),t);let e=Ci.r,i=Ci.g,n=Ci.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(Ds),_n.s===0&&(_n.h=Ds.h),Ds.s===0&&(Ds.h=_n.h);let i=Lc(_n.h,Ds.h,e),n=Lc(_n.s,Ds.s,e),s=Lc(_n.l,Ds.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new te;te.NAMES=Qf;var ys=class extends Gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bn=new O,Yn=new O,Vc=new O,Zn=new O,sr=new O,rr=new O,Qu=new O,Gc=new O,Wc=new O,$c=new O,qc=new pe,Xc=new pe,jc=new pe,na=class r{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),bn.subVectors(t,e),n.cross(bn);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){bn.subVectors(n,e),Yn.subVectors(i,e),Vc.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(Yn),l=bn.dot(Vc),c=Yn.dot(Yn),h=Yn.dot(Vc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return s.set(1-u-g,g,u)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return qc.setScalar(0),Xc.setScalar(0),jc.setScalar(0),qc.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,i),jc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(qc,s.x),a.addScaledVector(Xc,s.y),a.addScaledVector(jc,s.z),a}static isFrontFacing(t,e,i,n){return bn.subVectors(i,e),Yn.subVectors(t,e),bn.cross(Yn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),bn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;sr.subVectors(n,i),rr.subVectors(s,i),Gc.subVectors(t,i);let l=sr.dot(Gc),c=rr.dot(Gc);if(l<=0&&c<=0)return e.copy(i);Wc.subVectors(t,n);let h=sr.dot(Wc),d=rr.dot(Wc);if(h>=0&&d<=h)return e.copy(n);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(sr,a);$c.subVectors(t,s);let u=sr.dot($c),g=rr.dot($c);if(g>=0&&u<=g)return e.copy(s);let p=u*c-l*g;if(p<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(rr,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return Qu.subVectors(s,n),o=(d-h)/(d-h+(u-g)),e.copy(n).addScaledVector(Qu,o);let x=1/(m+p+f);return a=p*x,o=f*x,e.copy(i).addScaledVector(sr,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(s,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ja.copy(i.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(jr),Ya.subVectors(this.max,jr),ar.subVectors(t.a,jr),or.subVectors(t.b,jr),lr.subVectors(t.c,jr),!Yc(hm,ar,or,lr,Ya)))return!1;gs.subVectors(or,ar),xs.subVectors(lr,or),Ns.subVectors(ar,lr);let e=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Ns.z,Ns.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Ns.z,0,-Ns.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Ns.y,Ns.x,0];return Yc(e,ar,or,lr,Ya)?(Za.crossVectors(gs,xs),e=[Za.x,Za.y,Za.z],Yc(e,ar,or,lr,Ya)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Kn=[new O,new O,new O,new O,new O,new O,new O,new O],Mn=new O,ja=new Bn,ar=new O,or=new O,lr=new O,gs=new O,xs=new O,Ns=new O,jr=new O,Ya=new O,Za=new O,Us=new O,hm=[1,0,0,0,1,0,0,0,1];function Yc(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Us.fromArray(r,s);let o=n.x*Math.abs(Us.x)+n.y*Math.abs(Us.y)+n.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),h=i.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qe=new O,Ka=new Ft,um=0,ei=class extends On{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:um++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jf,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ka.fromBufferAttribute(this,e),Ka.applyMatrix3(t),this.setXY(e,Ka.x,Ka.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qp(t,this.array)}};var sa=class extends ei{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ra=class extends ei{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends ei{constructor(t,e,i){super(new Float32Array(t),e,i)}},fm=new Bn,Yr=new O,Zc=new O,_s=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):fm.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Yr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Zc)),this.expandByPoint(Yr.copy(t.center).sub(Zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dm=0,ln=new Qt,Kc=new Gi,cr=new O,Ji=new Bn,Zr=new Bn,Ln=new O,Ja=new O,Qa=new O,Oe=class r extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jp(t)?ra:sa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Kt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,i){return ln.makeTranslation(t,e,i),this.applyMatrix4(ln),this}scale(t,e,i){return ln.makeScale(t,e,i),this.applyMatrix4(ln),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ji.setFromBufferAttribute(s),this.morphTargetsRelative?(Ja.addVectors(this.boundingBox.min,Ji.min),Qa.addVectors(this.boundingBox.max,Ji.max),this.boundingBox.expandByPoint(Ja),this.boundingBox.expandByPoint(Qa)):(this.boundingBox.expandByPoint(Ji.min),this.boundingBox.expandByPoint(Ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Ji.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ja.addVectors(Ji.min,Zr.min),Qa.addVectors(Ji.max,Zr.max),Ji.expandByPoint(Ja),Ji.expandByPoint(Qa)):(Ji.expandByPoint(Zr.min),Ji.expandByPoint(Zr.max))}Ji.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Ln.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ln));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ln.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(t,c),Ln.add(cr)),n=Math.max(n,i.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new O,l[E]=new O;let h=new O,d=new O,f=new O,u=new Ft,g=new Ft,p=new Ft,m=new O,x=new O;function v(E,A,I){c[E]=c[A]=c[I]=1,h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,A),f.fromBufferAttribute(i,I),u.fromBufferAttribute(s,E),g.fromBufferAttribute(s,A),p.fromBufferAttribute(s,I),d.sub(h),f.sub(h),g.sub(u),p.sub(u);let T=1/(g.x*p.y-p.x*g.y);isFinite(T)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(f,-g.y).multiplyScalar(T),x.copy(f).multiplyScalar(g.x).addScaledVector(d,-p.x).multiplyScalar(T),o[E].add(m),o[A].add(m),o[I].add(m),l[E].add(x),l[A].add(x),l[I].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,A=_.length;E<A;++E){let I=_[E],T=I.start,P=I.count;for(let L=T,N=Math.min(t.count,T+P);L<N;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new O,w=new O,M=new O,y=new O;function S(E){M.fromBufferAttribute(n,E),y.copy(M);let A=o[E];b.copy(A),b.sub(M.multiplyScalar(M.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(y.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(y,b).normalize()),w.crossVectors(y,A);let T=w.dot(l[E])<0?-1:1;a.setXYZW(E,b.x,b.y,b.z,T)}for(let E=0,A=i.count;E<A;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ei(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let n=new O,s=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),p=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,m),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let p=0,m=l.length;p<m;p++){o.isInterleavedBufferAttribute?u=l[p]*o.data.stride+o.offset:u=l[p]*h;for(let x=0;x<h;x++)f[g++]=c[u++]}return new ei(f,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jc=new O,pm=new O,mm=new Kt,wn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Jc.subVectors(i,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Jc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||mm.getNormalMatrix(t),n=this.coplanarPoint(Jc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gm=0,bs=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Sa(),this.name="",this.type="Material",this.blending=Ar,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=dh,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ft().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Jn=new O,Qc=new O,to=new O,eo=new O,Do=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Qc.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),eo.copy(this.origin).sub(Qc);let s=t.distanceTo(e)*.5,a=-this.direction.dot(to),o=eo.dot(this.direction),l=-eo.dot(to),c=eo.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=s*h,d>=0)if(f>=-g)if(f<=g){let p=1/h;d*=p,f*=p,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Qc).addScaledVector(to,f),u}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);let i=Jn.dot(this.direction),n=Jn.dot(Jn)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,g=e.x-a.x,p=e.y-a.y,m=e.z-a.z,x=i.x-a.x,v=i.y-a.y,_=i.z-a.z,b=Math.abs(l),w=Math.abs(c),M=Math.abs(h),y,S,E,A,I,T,P,L,N,B,G,j;if(b>=w&&b>=M?(E=l,T=d,N=g,j=x,l>=0?(y=c,S=h,A=f,I=u,P=p,L=m,B=v,G=_):(y=h,S=c,A=u,I=f,P=m,L=p,B=_,G=v)):w>=M?(E=c,T=f,N=p,j=v,c>=0?(y=h,S=l,A=u,I=d,P=m,L=g,B=_,G=x):(y=l,S=h,A=d,I=u,P=g,L=m,B=x,G=_)):(E=h,T=u,N=m,j=_,h>=0?(y=l,S=c,A=d,I=f,P=g,L=p,B=x,G=v):(y=c,S=l,A=f,I=d,P=p,L=g,B=v,G=x)),E===0)return null;let q=y/E,J=S/E,ot=1/E,dt=A-q*T,Pt=I-J*T,Z=P-q*N,pt=L-J*N,wt=B-q*j,zt=G-J*j,xt=wt*pt-zt*Z,Gt=dt*zt-Pt*wt,Ge=Z*Pt-pt*dt;if(n){if(xt<0||Gt<0||Ge<0)return null}else if((xt<0||Gt<0||Ge<0)&&(xt>0||Gt>0||Ge>0))return null;let $t=xt+Gt+Ge;if($t===0)return null;let xe=ot*(xt*T+Gt*N+Ge*j);return($t>0?xe<0:xe>0)?null:this.at(xe/$t,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mr=class extends bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tf=new Qt,Fs=new Do,io=new _s,ef=new O,no=new O,so=new O,ro=new O,nf=new O,sf=new O,rf=new O,ao=new Ft,oo=new Ft,lo=new Ft,th=new pe,co=new pe,af=new O,ho=new O,ye=class extends Gi{constructor(t=new Oe,e=new Mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){co.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(th.fromBufferAttribute(a[c],e),o?co.addScaledVector(th,d):co.addScaledVector(th.sub(i),d))}i.add(co)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(s),Fs.copy(t.ray).recast(t.near),!(io.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(io,ef)===null||Fs.origin.distanceToSquared(ef)>(t.far-t.near)**2))&&(tf.copy(s).invert(),Fs.copy(t.ray).applyMatrix4(tf),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,p=f.length;g<p;g++){let m=f[g],x=a[m.materialIndex],v=Math.max(m.start,u.start),_=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let b=v,w=_;b<w;b+=3){let M=o.getX(b),y=o.getX(b+1),S=o.getX(b+2);n=uo(this,x,t,i,c,h,d,M,y,S),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,u.start),p=Math.min(o.count,u.start+u.count);for(let m=g,x=p;m<x;m+=3){let v=o.getX(m),_=o.getX(m+1),b=o.getX(m+2);n=uo(this,a,t,i,c,h,d,v,_,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,p=f.length;g<p;g++){let m=f[g],x=a[m.materialIndex],v=Math.max(m.start,u.start),_=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let b=v,w=_;b<w;b+=3){let M=b,y=b+1,S=b+2;n=uo(this,x,t,i,c,h,d,M,y,S),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,u.start),p=Math.min(l.count,u.start+u.count);for(let m=g,x=p;m<x;m+=3){let v=m,_=m+1,b=m+2;n=uo(this,a,t,i,c,h,d,v,_,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function xm(r,t,e,i,n,s,a,o){let l;if(t.side===yi?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===Es,o),l===null)return null;ho.copy(o),ho.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ho);return c<e.near||c>e.far?null:{distance:c,point:ho.clone(),object:r}}function uo(r,t,e,i,n,s,a,o,l,c){r.getVertexAttribute("position",o,no),r.getVertexAttribute("position",l,so),r.getVertexAttribute("position",c,ro);let h=xm(r,t,e,i,no,so,ro,af);if(h){let d=new O;na.getBarycoord(af,no,so,ro,d),n&&(r.getVertexAttribute("uv",o,ao),r.getVertexAttribute("uv",l,oo),r.getVertexAttribute("uv",c,lo),h.uv=new Ft().addScaledVector(ao,d.x).addScaledVector(oo,d.y).addScaledVector(lo,d.z)),s&&(r.getVertexAttribute("uv1",o,ao),r.getVertexAttribute("uv1",l,oo),r.getVertexAttribute("uv1",c,lo),h.uv1=new Ft().addScaledVector(ao,d.x).addScaledVector(oo,d.y).addScaledVector(lo,d.z)),a&&(r.getVertexAttribute("normal",o,nf),r.getVertexAttribute("normal",l,sf),r.getVertexAttribute("normal",c,rf),h.normal=new O().addScaledVector(nf,d.x).addScaledVector(sf,d.y).addScaledVector(rf,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};na.getNormal(no,so,ro,f.normal),h.face=f,h.barycoord=d}return h}var Sn=class extends Ii{constructor(t=null,e=1,i=1,n,s,a,o,l,c=ze,h=ze,d,f){super(null,a,o,l,c,h,n,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class extends ei{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hr=new Qt,of=new Qt,fo=[],lf=new Bn,vm=new Qt,Kr=new ye,Jr=new _s,vi=class extends ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),lf.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),Jr.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(i),t.ray.intersectsSphere(Jr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,hr),of.multiplyMatrices(i,hr),Kr.matrixWorld=of,Kr.raycast(t,fo);for(let a=0,o=fo.length;a<o;a++){let l=fo[a];l.instanceId=s,l.object=this,e.push(l)}fo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sn(new Float32Array(n*this.count),n,this.count,il,bi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Os=new _s,ym=new Ft(.5,.5),po=new O,Ms=class{constructor(t=new wn,e=new wn,i=new wn,n=new wn,s=new wn,a=new wn){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=cn,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],g=s[8],p=s[9],m=s[10],x=s[11],v=s[12],_=s[13],b=s[14],w=s[15];if(n[0].setComponents(c-a,u-h,x-g,w-v).normalize(),n[1].setComponents(c+a,u+h,x+g,w+v).normalize(),n[2].setComponents(c+o,u+d,x+p,w+_).normalize(),n[3].setComponents(c-o,u-d,x-p,w-_).normalize(),i)n[4].setComponents(l,f,m,b).normalize(),n[5].setComponents(c-l,u-f,x-m,w-b).normalize();else if(n[4].setComponents(c-l,u-f,x-m,w-b).normalize(),e===cn)n[5].setComponents(c+l,u+f,x+m,w+b).normalize();else if(e===xr)n[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=ym.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(po.x=n.normal.x>0?t.max.x:t.min.x,po.y=n.normal.y>0?t.max.y:t.min.y,po.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cf=new Qt,No=class r{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];cf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ms),i[n].setFromProjectionMatrix(cf,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ms),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var aa=class extends Ii{constructor(t=[],e=ns,i,n,s,a,o,l,c,h){super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ts=class extends Ii{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var es=class extends Ii{constructor(t,e,i=En,n,s,a,o=ze,l=ze,c,h=Un,d=1){if(h!==Un&&h!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oa=class extends es{constructor(t,e=En,i=ns,n,s,a=ze,o=ze,l,c=Un){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},la=class extends Ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wr=class r extends Oe{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function g(p,m,x,v,_,b,w,M,y,S,E){let A=b/y,I=w/S,T=b/2,P=w/2,L=M/2,N=y+1,B=S+1,G=0,j=0,q=new O;for(let J=0;J<B;J++){let ot=J*I-P;for(let dt=0;dt<N;dt++){let Pt=dt*A-T;q[p]=Pt*v,q[m]=ot*_,q[x]=L,c.push(q.x,q.y,q.z),q[p]=0,q[m]=0,q[x]=M>0?1:-1,h.push(q.x,q.y,q.z),d.push(dt/y),d.push(1-J/S),G+=1}}for(let J=0;J<S;J++)for(let ot=0;ot<y;ot++){let dt=f+ot+N*J,Pt=f+ot+N*(J+1),Z=f+(ot+1)+N*(J+1),pt=f+(ot+1)+N*J;l.push(dt,Pt,pt),l.push(Pt,Z,pt),j+=6}o.addGroup(u,j,E),u+=j,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Bs=class r extends Oe{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],f=[],u=[],g=0,p=[],m=i/2,x=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(u,2));function v(){let b=new O,w=new O,M=0,y=(e-t)/i;for(let S=0;S<=s;S++){let E=[],A=S/s,I=A*(e-t)+t;for(let T=0;T<=n;T++){let P=T/n,L=P*l+o,N=Math.sin(L),B=Math.cos(L);w.x=I*N,w.y=-A*i+m,w.z=I*B,d.push(w.x,w.y,w.z),b.set(N,y,B).normalize(),f.push(b.x,b.y,b.z),u.push(P,1-A),E.push(g++)}p.push(E)}for(let S=0;S<n;S++)for(let E=0;E<s;E++){let A=p[E][S],I=p[E+1][S],T=p[E+1][S+1],P=p[E][S+1];(t>0||E!==0)&&(h.push(A,I,P),M+=3),(e>0||E!==s-1)&&(h.push(I,T,P),M+=3)}c.addGroup(x,M,0),x+=M}function _(b){let w=g,M=new Ft,y=new O,S=0,E=b===!0?t:e,A=b===!0?1:-1;for(let T=1;T<=n;T++)d.push(0,m*A,0),f.push(0,A,0),u.push(.5,.5),g++;let I=g;for(let T=0;T<=n;T++){let L=T/n*l+o,N=Math.cos(L),B=Math.sin(L);y.x=E*B,y.y=m*A,y.z=E*N,d.push(y.x,y.y,y.z),f.push(0,A,0),M.x=N*.5+.5,M.y=B*.5*A+.5,u.push(M.x,M.y),g++}for(let T=0;T<n;T++){let P=w+T,L=I+T;b===!0?h.push(L,L+1,P):h.push(L+1,L,P),S+=3}c.addGroup(x,S,b===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Hs=class r extends Oe{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=he(n,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,d=new O,f=new Ft,u=new O,g=new O,p=new O,m=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-m,u.z=x*0,p.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:p.normalize(),l.push(p.x,p.y,p.z);break;default:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-m,u.z=x*0,g.copy(u),u.x+=p.x,u.y+=p.y,u.z+=p.z,u.normalize(),l.push(u.x,u.y,u.z),p.copy(g)}for(let v=0;v<=e;v++){let _=i+v*h*n,b=Math.sin(_),w=Math.cos(_);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*b,d.y=t[M].y,d.z=t[M].x*w,a.push(d.x,d.y,d.z),f.x=v/e,f.y=M/(t.length-1),o.push(f.x,f.y);let y=l[3*M+0]*b,S=l[3*M+1],E=l[3*M+0]*w;c.push(y,S,E)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let b=_+v*t.length,w=b,M=b+t.length,y=b+t.length+1,S=b+1;s.push(w,M,S),s.push(y,S,M)}this.setIndex(s),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Fi=class r extends Oe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,f=e/l,u=[],g=[],p=[],m=[];for(let x=0;x<h;x++){let v=x*f-a;for(let _=0;_<c;_++){let b=_*d-s;g.push(b,-v,0),p.push(0,0,1),m.push(_/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let _=v+c*x,b=v+c*(x+1),w=v+1+c*(x+1),M=v+1+c*x;u.push(_,b,M),u.push(b,w,M)}this.setIndex(u),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(p,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var ca=class r extends Oe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,f=new O,u=[],g=[],p=[],m=[];for(let x=0;x<=i;x++){let v=[],_=x/i,b=a+_*o,w=t*Math.cos(b),M=Math.sqrt(t*t-w*w),y=0;x===0&&a===0?y=.5/e:x===i&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let E=S/e,A=n+E*s;d.x=-M*Math.cos(A),d.y=w,d.z=M*Math.sin(A),g.push(d.x,d.y,d.z),f.copy(d).normalize(),p.push(f.x,f.y,f.z),m.push(E+y,1-_),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){let _=h[x][v+1],b=h[x][v],w=h[x+1][v],M=h[x+1][v+1];(x!==0||a>0)&&u.push(_,b,M),(x!==i-1||l<Math.PI)&&u.push(b,w,M)}this.setIndex(u),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(p,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ys(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(hf(n))n.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(hf(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function zi(r){let t={};for(let e=0;e<r.length;e++){let i=Ys(r[e]);for(let n in i)t[n]=i[n]}return t}function hf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function _m(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Nh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Fl={clone:Ys,merge:zi},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ft().fromArray(n.value);break;case"v3":this.uniforms[i].value=new O().fromArray(n.value);break;case"v4":this.uniforms[i].value=new pe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Qt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Uo=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fi=class extends bs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Tn=class extends bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fo=class extends bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ur(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function mo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var ws=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends ws{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case sh:s=t,o=2*e-i;break;case rh:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:a=t,l=2*i-e;break;case rh:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-e)/(n-e),p=g*g,m=p*g,x=-f*m+2*f*p-f*g,v=(1+f)*m+(-1.5-2*f)*p+(-.5+f)*g+1,_=(-1-u)*m+(1.5+u)*p+.5*g,b=u*m-u*p;for(let w=0;w!==o;++w)s[w]=x*a[h+w]+v*a[c+w]+_*a[l+w]+b*a[d+w];return s}},Bo=class extends ws{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*d+a[l+f]*h;return s}},Ho=class extends ws{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Vo=class extends ws{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(n-e),p=1-g;for(let m=0;m!==o;++m)s[m]=a[c+m]*p+a[l+m]*g;return s}let f=o*2,u=t-1;for(let g=0;g!==o;++g){let p=a[c+g],m=a[l+g],x=u*f+g*2,v=d[x],_=d[x+1],b=t*f+g*2,w=h[b],M=h[b+1],y=Sm(i,e,v,w,n);s[g]=td(y,p,_,M,m)}return s}};function td(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function wm(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function Sm(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=td(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=wm(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var tn=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ur(e,this.TimeBufferType),this.values=ur(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ur(t.times,Array),values:ur(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),mo(t.settings)&&(i.settings={inTangents:ur(t.settings.inTangents,Array),outTangents:ur(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break;case ih:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return ih}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;mo(this.settings)&&(uf(this.settings.inTangents,t),uf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;mo(this.settings)&&(ff(this.settings.inTangents,t),ff(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Zp(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===yo,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let g=0;g!==i;++g){let p=e[d+g];if(p!==e[f+g]||p!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,mo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function uf(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function ff(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Po;var Ss=class extends tn{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Qr;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends tn{constructor(t,e,i,n){super(t,e,i,n)}};Go.prototype.ValueTypeName="color";var Wo=class extends tn{constructor(t,e,i,n){super(t,e,i,n)}};Wo.prototype.ValueTypeName="number";var $o=class extends ws{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ii.slerpFlat(s,0,a,c-o,a,c,l);return s}},ha=class extends tn{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends tn{constructor(t,e,i){super(t,e,i)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Qr;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends tn{constructor(t,e,i,n){super(t,e,i,n)}};qo.prototype.ValueTypeName="vector";var bo={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(df(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!df(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function df(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Xo=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ed=new Xo,Sr=class{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=new WeakMap,jo=class extends Sr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=bo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let d=fr.get(a);d===void 0&&(d=[],fr.set(a,d)),d.push({onLoad:e,onError:n})}return a}let o=vr("img");function l(){h(),e&&e(this);let d=fr.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}fr.delete(this),s.manager.itemEnd(t)}function c(d){h(),n&&n(d),bo.remove(`image:${t}`);let f=fr.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onError&&g.onError(d)}fr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bo.add(`image:${t}`,o),s.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ua=class extends Sr{constructor(t){super(t)}load(t,e,i,n){let s=new Ii,a=new jo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},fa=class extends Gi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},da=class extends fa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},eh=new Qt,pf=new O,mf=new O,Yo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;pf.setFromMatrixPosition(t.matrixWorld),e.position.copy(pf),mf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===xr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},go=new O,xo=new ii,kn=new O,pa=class extends Gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(go,xo,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(go,xo,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,kn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},vs=new O,gf=new Ft,xf=new Ft,Pi=class extends pa{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,gf,xf),e.subVectors(xf,gf)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var is=class extends pa{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ah=class extends Yo{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gi.DEFAULT_UP),this.updateMatrix(),this.target=new Gi,this.shadow=new ah}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vs=class extends Oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var dr=-90,pr=1,Tr=class extends Gi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Pi(dr,pr,t,e);n.layers=this.layers,this.add(n);let s=new Pi(dr,pr,t,e);s.layers=this.layers,this.add(s);let a=new Pi(dr,pr,t,e);a.layers=this.layers,this.add(a);let o=new Pi(dr,pr,t,e);o.layers=this.layers,this.add(o);let l=new Pi(dr,pr,t,e);l.layers=this.layers,this.add(l);let c=new Pi(dr,pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===cn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let p=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=p,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Zo=class extends Pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",Tm=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",Em="[^"+Uh.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Fh),Rm=/(WCOD+)?/.source.replace("WCOD",Em),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Im=new RegExp("^"+Am+Rm+Cm+Pm+"$"),zm=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"],oh=class{constructor(t,e,i){let n=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(t){let e=Im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);zm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(i)||vo.includes(e.objectIndex)||vo.includes(n)||vo.includes(s)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=oh;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cy=new Float32Array(1);var Wh=class Wh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};Wh.prototype.isMatrix2=!0;var lh=Wh;function Oh(r,t,e,i){let n=Lm(i);switch(e){case Rh:return r*t;case il:return r*t/n.components*n.byteLength;case nl:return r*t/n.components*n.byteLength;case Rs:return r*t*2/n.components*n.byteLength;case sl:return r*t*2/n.components*n.byteLength;case Ch:return r*t*3/n.components*n.byteLength;case Mi:return r*t*4/n.components*n.byteLength;case rl:return r*t*4/n.components*n.byteLength;case va:case ya:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case _a:case ba:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ol:case cl:return Math.max(r,16)*Math.max(t,8)/4;case al:case ll:return Math.max(r,8)*Math.max(t,8)/2;case hl:case ul:case dl:case pl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fl:case Ma:case ml:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Il:case zl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ll:case kl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case wa:case Dl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lm(r){switch(r){case $i:case Sh:return{byteLength:1,components:1};case Rr:case Th:case di:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case En:case Qo:case bi:return{byteLength:4,components:1};case Eh:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wd(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Dm(r){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=r.HALF_FLOAT;else if(h instanceof Uint16Array)g=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=r.SHORT;else if(h instanceof Uint32Array)g=r.UNSIGNED_INT;else if(h instanceof Int32Array)g=r.INT;else if(h instanceof Int8Array)g=r.BYTE;else if(h instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let d=c.array,f=c.updateRanges;if(r.bindBuffer(h,l),f.length===0)r.bufferSubData(h,0,d);else{f.sort(n);let u=0;for(let g=1;g<f.length;g++){let p=f[u],m=f[g];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++u,f[u]=m)}f.length=u+1;for(let g=0,p=f.length;g<p;g++){let m=f[g];r.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r0=`#define PI 3.141592653589793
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
} // validated`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A0=`#ifdef USE_ANISOTROPY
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
#endif`,R0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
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
#endif`,L0=`uniform sampler2D dfgLUT;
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
}`,k0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform float backgroundBlurriness;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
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
}`,Vg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,t1=`#define MATCAP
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
}`,e1=`#define NORMAL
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
}`,i1=`#define NORMAL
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
}`,n1=`#define PHONG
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
}`,s1=`#define PHONG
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
}`,r1=`#define STANDARD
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
}`,a1=`#define STANDARD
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
}`,o1=`#define TOON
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
}`,l1=`#define TOON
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
}`,c1=`uniform float size;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,p1=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Nm,alphahash_pars_fragment:Um,alphamap_fragment:Fm,alphamap_pars_fragment:Om,alphatest_fragment:Bm,alphatest_pars_fragment:Hm,aomap_fragment:Vm,aomap_pars_fragment:Gm,batching_pars_vertex:Wm,batching_vertex:$m,begin_vertex:qm,beginnormal_vertex:Xm,bsdfs:jm,iridescence_fragment:Ym,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:t0,color_fragment:e0,color_pars_fragment:i0,color_pars_vertex:n0,color_vertex:s0,common:r0,defaultnormal_vertex:a0,displacementmap_pars_vertex:o0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:h0,colorspace_fragment:u0,colorspace_pars_fragment:f0,envmap_fragment:d0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:A0,envmap_vertex:x0,fog_vertex:v0,fog_pars_vertex:y0,fog_fragment:_0,fog_pars_fragment:b0,gradientmap_pars_fragment:M0,lightmap_pars_fragment:w0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:T0,lights_pars_begin:E0,lights_toon_fragment:R0,lights_toon_pars_fragment:C0,lights_phong_fragment:P0,lights_phong_pars_fragment:I0,lights_physical_fragment:z0,lights_physical_pars_fragment:L0,lights_fragment_begin:k0,lights_fragment_maps:D0,lights_fragment_end:N0,lightprobes_pars_fragment:U0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:O0,logdepthbuf_pars_vertex:B0,logdepthbuf_vertex:H0,map_fragment:V0,map_pars_fragment:G0,map_particle_fragment:W0,map_particle_pars_fragment:$0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:X0,morphinstance_vertex:j0,morphcolor_vertex:Y0,morphnormal_vertex:Z0,morphtarget_pars_vertex:K0,morphtarget_vertex:J0,normal_fragment_begin:Q0,normal_fragment_maps:tg,normal_pars_fragment:eg,normal_pars_vertex:ig,normal_vertex:ng,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:og,iridescence_pars_fragment:lg,opaque_fragment:cg,packing:hg,premultiplied_alpha_fragment:ug,project_vertex:fg,dithering_fragment:dg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:xg,shadowmap_pars_vertex:vg,shadowmap_vertex:yg,shadowmask_pars_fragment:_g,skinbase_vertex:bg,skinning_pars_vertex:Mg,skinning_vertex:wg,skinnormal_vertex:Sg,specularmap_fragment:Tg,specularmap_pars_fragment:Eg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Rg,transmission_fragment:Cg,transmission_pars_fragment:Pg,uv_pars_fragment:Ig,uv_pars_vertex:zg,uv_vertex:Lg,worldpos_vertex:kg,background_vert:Dg,background_frag:Ng,backgroundCube_vert:Ug,backgroundCube_frag:Fg,cube_vert:Og,cube_frag:Bg,depth_vert:Hg,depth_frag:Vg,distance_vert:Gg,distance_frag:Wg,equirect_vert:$g,equirect_frag:qg,linedashed_vert:Xg,linedashed_frag:jg,meshbasic_vert:Yg,meshbasic_frag:Zg,meshlambert_vert:Kg,meshlambert_frag:Jg,meshmatcap_vert:Qg,meshmatcap_frag:t1,meshnormal_vert:e1,meshnormal_frag:i1,meshphong_vert:n1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:a1,meshtoon_vert:o1,meshtoon_frag:l1,points_vert:c1,points_frag:h1,shadow_vert:u1,shadow_frag:f1,sprite_vert:d1,sprite_frag:p1},Aa=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new aa(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new wr(5,5,5),s=new we({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yi,blending:Ws});s.uniforms.tEquirect.value=e;let a=new ye(n,s),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=Fe),new Tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},Hl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new ye(new wr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ns||t.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=id(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vl(r,t,e){return new Aa(r,{minFilter:_i,generateMipmaps:t,type:di,colorSpace:Fn,depthBuffer:e})}function Ir(r,t,e){return new we({name:r,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:yi,blending:Ws,depthTest:!1,depthWrite:!1})}function id(r){return Ir(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nd(r){return Ir(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var m1=256,sd=256,g1=512,Xh=class{constructor(t){this._cubeMapGenerator=new Hl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Ul(6/s),16),m1),o=Math.min(2*a,sd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Vl(a,!1,!1),i.texture.minFilter=Fe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=x1());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===ns||t.mapping===As?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Ul(n),sd),g1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vl(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function x1(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Gn={basic:{uniforms:zi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:zi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:zi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:zi([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:zi([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new te(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:zi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:zi([yt.points,yt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:zi([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:zi([yt.common,yt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:zi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:zi([yt.sprite,yt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:zi([yt.common,yt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:zi([yt.lights,yt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Gn.physical={uniforms:zi([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Ol={r:0,b:0,g:0},v1=new Qt,Sd=new Kt;Sd.set(-1,0,0,0,1,0,0,0,1);function y1(r,t,e,i,n,s){let a=new te(0),o=n===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,g=null;function p(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let y=M.mapping;(y===ns||y===As||y===Xs||y===xa)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=t.get(M)}return M}function m(w){let M=w.background,y=u.get(w);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},u.set(w,y));let S=w.backgroundBlurriness;if(y.texture!==M||y.version!==M.pmremVersion||y.blurriness!==S){let E=M.image;if(!(E&&(M.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;g===null&&(g=new Xh(r)),y.renderTarget=g.fromTexture(M,S,y.renderTarget),y.texture!==M&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),M.addEventListener("dispose",y.onTextureDispose),y.texture=M),y.version=M.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function x(w){let M=!1,y=p(w);y===null?_(a,o):y&&y.isColor&&(_(y,1),M=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(w,M){let y=p(M);y&&y.isCubeTexture?(c===void 0&&(c=new ye(new wr(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Ys(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(v1.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sd),c.material.toneMapped=fe.getTransfer(y.colorSpace)!==Me,(h!==y||d!==y.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,f=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ye(new Fi(2,2),new we({name:"BackgroundMaterial",uniforms:Ys(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=fe.getTransfer(y.colorSpace)!==Me,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,f=r.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,M){w.getRGB(Ol,Nh(r)),e.buffers.color.setClear(Ol.r,Ol.g,Ol.b,M,s)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:x,addToRenderList:v,dispose:b}}function _1(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,a=!1;function o(I,T,P,L,N){let B=!1,G=d(I,L,P,T);s!==G&&(s=G,c(s.object)),B=u(I,L,P,N),B&&g(I,L,P,N),N!==null&&t.update(N,r.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(I,T,P,L),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return r.createVertexArray()}function c(I){return r.bindVertexArray(I)}function h(I){return r.deleteVertexArray(I)}function d(I,T,P,L){let N=L.wireframe===!0,B=i[T.id];B===void 0&&(B={},i[T.id]=B);let G=I.isInstancedMesh===!0?I.id:0,j=B[G];j===void 0&&(j={},B[G]=j);let q=j[P.id];q===void 0&&(q={},j[P.id]=q);let J=q[N];return J===void 0&&(J=f(l()),q[N]=J),J}function f(I){let T=[],P=[],L=[];for(let N=0;N<e;N++)T[N]=0,P[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:L,object:I,attributes:{},index:null}}function u(I,T,P,L){let N=s.attributes,B=T.attributes,G=0,j=P.getAttributes();for(let q in j)if(j[q].location>=0){let ot=N[q],dt=B[q];if(dt===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(dt=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(dt=I.instanceColor)),ot===void 0||ot.attribute!==dt||dt&&ot.data!==dt.data)return!0;G++}return s.attributesNum!==G||s.index!==L}function g(I,T,P,L){let N={},B=T.attributes,G=0,j=P.getAttributes();for(let q in j)if(j[q].location>=0){let ot=B[q];ot===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor));let dt={};dt.attribute=ot,ot&&ot.data&&(dt.data=ot.data),N[q]=dt,G++}s.attributes=N,s.attributesNum=G,s.index=L}function p(){let I=s.newAttributes;for(let T=0,P=I.length;T<P;T++)I[T]=0}function m(I){x(I,0)}function x(I,T){let P=s.newAttributes,L=s.enabledAttributes,N=s.attributeDivisors;P[I]=1,L[I]===0&&(r.enableVertexAttribArray(I),L[I]=1),N[I]!==T&&(r.vertexAttribDivisor(I,T),N[I]=T)}function v(){let I=s.newAttributes,T=s.enabledAttributes;for(let P=0,L=T.length;P<L;P++)T[P]!==I[P]&&(r.disableVertexAttribArray(P),T[P]=0)}function _(I,T,P,L,N,B,G){G===!0?r.vertexAttribIPointer(I,T,P,N,B):r.vertexAttribPointer(I,T,P,L,N,B)}function b(I,T,P,L){p();let N=L.attributes,B=P.getAttributes(),G=T.defaultAttributeValues;for(let j in B){let q=B[j];if(q.location>=0){let J=N[j];if(J===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let ot=J.normalized,dt=J.itemSize,Pt=t.get(J);if(Pt===void 0)continue;let Z=Pt.buffer,pt=Pt.type,wt=Pt.bytesPerElement,zt=pt===r.INT||pt===r.UNSIGNED_INT||J.gpuType===Qo;if(J.isInterleavedBufferAttribute){let xt=J.data,Gt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ge=J.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let $t=0;$t<q.locationSize;$t++)x(q.location+$t,xt.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let $t=0;$t<q.locationSize;$t++)m(q.location+$t);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let $t=0;$t<q.locationSize;$t++)_(q.location+$t,dt/q.locationSize,pt,ot,Gt*wt,(Ge+dt/q.locationSize*$t)*wt,zt)}else{if(J.isInstancedBufferAttribute){for(let xt=0;xt<q.locationSize;xt++)x(q.location+xt,J.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xt=0;xt<q.locationSize;xt++)m(q.location+xt);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let xt=0;xt<q.locationSize;xt++)_(q.location+xt,dt/q.locationSize,pt,ot,dt*wt,dt/q.locationSize*xt*wt,zt)}}else if(G!==void 0){let ot=G[j];if(ot!==void 0)switch(ot.length){case 2:r.vertexAttrib2fv(q.location,ot);break;case 3:r.vertexAttrib3fv(q.location,ot);break;case 4:r.vertexAttrib4fv(q.location,ot);break;default:r.vertexAttrib1fv(q.location,ot)}}}}v()}function w(){E();for(let I in i){let T=i[I];for(let P in T){let L=T[P];for(let N in L){let B=L[N];for(let G in B)h(B[G].object),delete B[G];delete L[N]}}delete i[I]}}function M(I){if(i[I.id]===void 0)return;let T=i[I.id];for(let P in T){let L=T[P];for(let N in L){let B=L[N];for(let G in B)h(B[G].object),delete B[G];delete L[N]}}delete i[I.id]}function y(I){for(let T in i){let P=i[T];for(let L in P){let N=P[L];if(N[I.id]===void 0)continue;let B=N[I.id];for(let G in B)h(B[G].object),delete B[G];delete N[I.id]}}}function S(I){for(let T in i){let P=i[T],L=I.isInstancedMesh===!0?I.id:0,N=P[L];if(N!==void 0){for(let B in N){let G=N[B];for(let j in G)h(G[j].object),delete G[j];delete N[B]}delete P[L],Object.keys(P).length===0&&delete i[T]}}}function E(){A(),a=!0,s!==n&&(s=n,c(s.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:p,enableAttribute:m,disableUnusedAttributes:v}}function b1(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function M1(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==Mi&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==$i&&y!==bi&&!S&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:p,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:b,maxSamples:w,samples:M}}function w1(r){let t=this,e=null,i=0,n=!1,s=!1,a=new wn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||n;return n=f,i=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,p=d.clipIntersection,m=d.clipShadows,x=r.get(d);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{let v=s?0:i,_=v*4,b=x.clippingState||null;l.value=b,b=h(g,f,_,u);for(let w=0;w!==_;++w)b[w]=e[w];x.clippingState=b,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,g){let p=d!==null?d.length:0,m=null;if(p!==0){if(m=l.value,g!==!0||m===null){let x=u+p*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let _=0,b=u;_!==p;++_,b+=4)a.copy(d[_]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}var rd=256,S1=3,T1=20,Td=256,Ed=16,E1=3,A1=new O,R1=new te,Pr=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=A1}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(R1));let m=new Tr(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,t.background=p,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rd,Ul(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===As?this._setSize(t.image.length===0?rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Vl(t,!1,!1),i=Math.log2(t)-S1;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C1(),this._integrationMaterial=P1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Ed);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-E1)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Td*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=I1());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function C1(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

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
	`)}function P1(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ed}},`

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
	`)}function I1(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T1}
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
	`)}function z1(r){let t=new WeakMap,e=new WeakMap,i=null;function n(f,u=!1){return f==null?null:u?a(f):s(f)}function s(f){if(f&&f.isTexture){let u=f.mapping;if(u===Xs||u===xa)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let p=new Aa(g.height);return p.fromEquirectangularTexture(r,f),t.set(f,p),f.addEventListener("dispose",c),o(p.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===Xs||u===xa,p=u===ns||u===As;if(g||p){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new Pr(r)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||p&&v&&l(v)?(i===null&&(i=new Pr(r)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===Xs?f.mapping=ns:u===xa&&(f.mapping=As),f}function l(f){let u=0,g=6;for(let p=0;p<g;p++)f[p]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function L1(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Nn("WebGLRenderer: "+i+" extension not supported."),n}}}function k1(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let p=s.get(g);p&&(t.remove(p),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,p){return n[p.id]!==void 0||(p.addEventListener("dispose",o),n[p.id]=new WeakRef(p),a.register(p,p.id,p),e.memory.geometries++),p}function h(g){let p=g.attributes;for(let m in p)t.update(p[m],r.ARRAY_BUFFER)}function d(g){let p=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let v=p!==null?p.count:m.count-1,_=m.count>=65535?ra:sa,b=new _(Math.ceil(v/3)*6,1),w=b.array;if(p!==null){let y=p.array;x=p.version;for(let S=0,E=0;S<v;S+=3){let A=y[S+0],I=y[S+1],T=y[S+2];w[E++]=A,w[E++]=I,w[E++]=I,w[E++]=T,w[E++]=T,w[E++]=A}}else{x=m.version;for(let y=0,S=0;y<v;y+=3){let E=y+0,A=y+1,I=y+2;w[S++]=E,w[S++]=A,w[S++]=A,w[S++]=I,w[S++]=I,w[S++]=E}}b.version=x;let M=s.get(g);M&&t.remove(M),s.set(g,b)}function f(g){let p=s.get(g);if(p){let m=g.index;m!==null&&p.version<m.version&&d(g)}else d(g);return s.get(g)}function u(){for(let g in n){let p=n[g].deref();p!==void 0&&l(p)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function D1(r,t,e){let i;function n(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(i,f,s,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(r.drawElementsInstanced(i,f,s,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,u);let p=0;for(let m=0;m<u;m++)p+=f[m];e.update(p,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function N1(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function U1(r,t,e){let i=new WeakMap,n=new pe;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let E=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;u===!0&&(_=1),g===!0&&(_=2),p===!0&&(_=3);let b=o.attributes.position.count*_,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*w*4*d),y=new ea(M,b,w,d);y.type=bi,y.needsUpdate=!0;let S=_*4;for(let A=0;A<d;A++){let I=m[A],T=x[A],P=v[A],L=b*w*4*A;for(let N=0;N<I.count;N++){let B=N*S;u===!0&&(n.fromBufferAttribute(I,N),M[L+B+0]=n.x,M[L+B+1]=n.y,M[L+B+2]=n.z,M[L+B+3]=0),g===!0&&(n.fromBufferAttribute(T,N),M[L+B+4]=n.x,M[L+B+5]=n.y,M[L+B+6]=n.z,M[L+B+7]=0),p===!0&&(n.fromBufferAttribute(P,N),M[L+B+8]=n.x,M[L+B+9]=n.y,M[L+B+10]=n.z,M[L+B+11]=P.itemSize===4?n.w:1)}}f={count:d,texture:y,size:new Ft(b,w)},i.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let u=0;for(let p=0;p<c.length;p++)u+=c[p];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function F1(r,t,e,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var O1={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[xh]:"CINEON_TONE_MAPPING",[vh]:"ACES_FILMIC_TONE_MAPPING",[_h]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[yh]:"CUSTOM_TONE_MAPPING"};function B1(r,t,e,i,n,s){let a=new qe(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Oe;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let d=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ye(h,d),u=new is(-1,1,1,-1,0,1),g=null,p=null,m=!1,x,v=null,_=[],b=!1,w=performance.now();this.setSize=function(M,y){a.setSize(M,y),o!==null&&o.setSize(M,y),l!==null&&l.setSize(M,y);for(let S=0;S<_.length;S++){let E=_[S];E.setSize&&E.setSize(M,y)}},this.setEffects=function(M){_=M,b=_.length>0&&_[0].isRenderPass===!0;let y=a.width,S=a.height;_.length>0&&o===null&&(o=new qe(y,S,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new qe(y,S,{type:di,depthBuffer:!1,stencilBuffer:!1}));let E=n===!0&&_.some(A=>A.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new es(y,S),s===!0&&(c.format=Hn,c.type=js)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let A=0;A<_.length;A++){let I=_[A];I.setSize&&I.setSize(y,S),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,y){if(m||M.toneMapping===un&&_.length===0)return!1;if(v=y,y!==null){let S=y.width,E=y.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return b===!1&&M.setRenderTarget(a),x=M.toneMapping,M.toneMapping=un,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=x,m=!0;let y=performance.now(),S=(y-w)/1e3;w=y;let E=a,A=o;for(let I=0;I<_.length;I++){let T=_[I];T.enabled!==!1&&(T.render(M,A,E,S),T.needsSwap!==!1&&(E=A,A=A===o?l:o))}if(g!==M.outputColorSpace||p!==M.toneMapping){g=M.outputColorSpace,p=M.toneMapping,d.defines={},fe.getTransfer(g)===Me&&(d.defines.SRGB_TRANSFER="");let I=O1[p];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,M.setRenderTarget(v),M.render(f,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Ad=new Ii,Rd=new es(1,1),Cd=new oa(1),Pd=new ea,Id=new ko,zd=new aa,ad=[],od=[],ld=new Float32Array(16),cd=new Float32Array(9),hd=new Float32Array(4);function zr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=ad[n];if(s===void 0&&(s=new Float32Array(n),ad[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function oi(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function li(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Wl(r,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function H1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function V1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(oi(e,t))return;r.uniform2fv(this.addr,t),li(e,t)}}function G1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(oi(e,t))return;r.uniform3fv(this.addr,t),li(e,t)}}function W1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(oi(e,t))return;r.uniform4fv(this.addr,t),li(e,t)}}function $1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(oi(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),li(e,t)}else{if(oi(e,i))return;hd.set(i),r.uniformMatrix2fv(this.addr,!1,hd),li(e,i)}}function q1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(oi(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),li(e,t)}else{if(oi(e,i))return;cd.set(i),r.uniformMatrix3fv(this.addr,!1,cd),li(e,i)}}function X1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(oi(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),li(e,t)}else{if(oi(e,i))return;ld.set(i),r.uniformMatrix4fv(this.addr,!1,ld),li(e,i)}}function j1(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Y1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(oi(e,t))return;r.uniform2iv(this.addr,t),li(e,t)}}function Z1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(oi(e,t))return;r.uniform3iv(this.addr,t),li(e,t)}}function K1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(oi(e,t))return;r.uniform4iv(this.addr,t),li(e,t)}}function J1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Q1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(oi(e,t))return;r.uniform2uiv(this.addr,t),li(e,t)}}function tx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(oi(e,t))return;r.uniform3uiv(this.addr,t),li(e,t)}}function ex(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(oi(e,t))return;r.uniform4uiv(this.addr,t),li(e,t)}}function $l(r){return r.version===0&&(r.compareFunction=zh,r.needsUpdate=!0),r}function ix(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=$l(Rd):s=Ad,e.setTexture2D(t||s,n)}function nx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Id,n)}function sx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=$l(Cd):s=zd,e.setTextureCube(t||s,n)}function rx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Pd,n)}function ax(r){switch(r){case 5126:return H1;case 35664:return V1;case 35665:return G1;case 35666:return W1;case 35674:return $1;case 35675:return q1;case 35676:return X1;case 5124:case 35670:return j1;case 35667:case 35671:return Y1;case 35668:case 35672:return Z1;case 35669:case 35673:return K1;case 5125:return J1;case 36294:return Q1;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ox(r,t){r.uniform1fv(this.addr,t)}function lx(r,t){let e=zr(t,this.size,2);r.uniform2fv(this.addr,e)}function cx(r,t){let e=zr(t,this.size,3);r.uniform3fv(this.addr,e)}function hx(r,t){let e=zr(t,this.size,4);r.uniform4fv(this.addr,e)}function ux(r,t){let e=zr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function fx(r,t){let e=zr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function dx(r,t){let e=zr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function px(r,t){r.uniform1iv(this.addr,t)}function mx(r,t){r.uniform2iv(this.addr,t)}function gx(r,t){r.uniform3iv(this.addr,t)}function xx(r,t){r.uniform4iv(this.addr,t)}function vx(r,t){r.uniform1uiv(this.addr,t)}function yx(r,t){r.uniform2uiv(this.addr,t)}function _x(r,t){r.uniform3uiv(this.addr,t)}function bx(r,t){r.uniform4uiv(this.addr,t)}function Mx(r,t,e){let i=this.cache,n=t.length,s=Wl(e,n);oi(i,s)||(r.uniform1iv(this.addr,s),li(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=$l(Rd):a=Ad;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function wx(r,t,e){let i=this.cache,n=t.length,s=Wl(e,n);oi(i,s)||(r.uniform1iv(this.addr,s),li(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Id,s[a])}function Sx(r,t,e){let i=this.cache,n=t.length,s=Wl(e,n);oi(i,s)||(r.uniform1iv(this.addr,s),li(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=$l(Cd):a=zd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function Tx(r,t,e){let i=this.cache,n=t.length,s=Wl(e,n);oi(i,s)||(r.uniform1iv(this.addr,s),li(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Pd,s[a])}function Ex(r){switch(r){case 5126:return ox;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return vx;case 36294:return yx;case 36295:return _x;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return Tx}}var jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ax(e.type)}},Yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ex(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},$h=/(\w+)(\])?(\[|\.)?/g;function ud(r,t){r.seq.push(t),r.map[t.id]=t}function Ax(r,t,e){let i=r.name,n=i.length;for($h.lastIndex=0;;){let s=$h.exec(i),a=$h.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){ud(e,c===void 0?new jh(o,r,t):new Yh(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new Zh(o),ud(e,d)),e=d}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ax(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function fd(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var Rx=37297,Cx=0;function Px(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var dd=new Kt;function Ix(r){fe._getMatrix(dd,fe.workingColorSpace,r);let t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(r)){case ta:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function pd(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Px(r.getShaderSource(t),o)}else return s}function zx(r,t){let e=Ix(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lx={[mh]:"Linear",[gh]:"Reinhard",[xh]:"Cineon",[vh]:"ACESFilmic",[_h]:"AgX",[bh]:"Neutral",[yh]:"Custom"};function kx(r,t){let e=Lx[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bl=new O;function Dx(){fe.getLuminanceCoefficients(Bl);let r=Bl.x.toFixed(4),t=Bl.y.toFixed(4),e=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function Ux(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Fx(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Ea(r){return r!==""}function md(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(r){return r.replace(Ox,Bx)}function Bx(r,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kh(e)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(r){return r.replace(Hx,Vx)}function Vx(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function vd(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Gx={[Gs]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function Wx(r){return Gx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $x={[As]:"ENVMAP_MODE_REFRACTION"};function qx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":$x[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xx={[ph]:"ENVMAP_BLENDING_MULTIPLY",[Uf]:"ENVMAP_BLENDING_MIX",[Ff]:"ENVMAP_BLENDING_ADD"};function jx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Xx[r.combine]||"ENVMAP_BLENDING_NONE"}function Yx(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qx(e),d=jx(e),f=Nx(e),u=Ux(s),g=n.createProgram(),p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ea).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ea).join(`
`),m.length>0&&(m+=`
`)):(p=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),m=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==un?"#define TONE_MAPPING":"",e.toneMapping!==un?re.tonemapping_pars_fragment:"",e.toneMapping!==un?kx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,zx("linearToOutputTexel",e.outputColorSpace),Dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Kh(a),a=md(a,e),a=gd(a,e),o=Kh(o),o=md(o,e),o=gd(o,e),a=xd(a),o=xd(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+p+a,_=x+m+o,b=fd(n,n.VERTEX_SHADER,v),w=fd(n,n.FRAGMENT_SHADER,_);n.attachShader(g,b),n.attachShader(g,w),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function M(A){if(r.debug.checkShaderErrors){let I=n.getProgramInfoLog(g)||"",T=n.getShaderInfoLog(b)||"",P=n.getShaderInfoLog(w)||"",L=I.trim(),N=T.trim(),B=P.trim(),G=!0,j=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,b,w);else{let q=pd(n,b,"vertex"),J=pd(n,w,"fragment");jt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+q+`
`+J)}else L!==""?Zt("WebGLProgram: Program Info Log:",L):(N===""||B==="")&&(j=!1);j&&(A.diagnostics={runnable:G,programLog:L,vertexShader:{log:N,prefix:p},fragmentShader:{log:B,prefix:m}})}n.deleteShader(b),n.deleteShader(w),y=new Cr(n,g),S=Fx(n,g)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=n.getProgramParameter(g,Rx)),E},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}var Zx=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qh(t),e.set(t,i)),i}},Qh=class{constructor(t){this.id=Zx++,this.code=t,this.usedTimes=0}};function Kx(r){return r===Rs||r===Ma||r===wa}function Jx(r,t,e,i,n,s){let a=new ia,o=new Jh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,S,E,A,I,T){let P=A.fog,L=I.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||N,B),j=f[y.type],q=i.precision;y.precision!==null&&(q=i.getMaxPrecision(y.precision),q!==y.precision&&Zt("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ot=J!==void 0?J.length:0,dt=0;L.morphAttributes.position!==void 0&&(dt=1),L.morphAttributes.normal!==void 0&&(dt=2),L.morphAttributes.color!==void 0&&(dt=3);let Pt,Z,pt,wt;if(j){let Mt=Gn[j];Pt=Mt.vertexShader,Z=Mt.fragmentShader}else{Pt=y.vertexShader,Z=y.fragmentShader;let Mt=o.getVertexShaderStage(y),se=o.getFragmentShaderStage(y);o.update(y,Mt,se),pt=Mt.id,wt=se.id}let zt=r.getRenderTarget(),xt=r.state.buffers.depth.getReversed(),Gt=I.isInstancedMesh===!0,Ge=I.isBatchedMesh===!0,$t=!!y.map,xe=!!y.matcap,Ce=!!G,ae=Ce&&G.isPMREMTexture===!0,Ze=!!y.aoMap,De=!!y.lightMap,Di=!!y.bumpMap&&y.wireframe===!1,Pe=!!y.normalMap,Ni=!!y.displacementMap,Ke=!!y.emissiveMap,qt=!!y.metalnessMap,ie=!!y.roughnessMap,Tt=y.anisotropy>0,U=y.clearcoat>0,be=y.diffuseRoughness>0,Jt=y.dispersion>0,oe=y.retroreflectivity>0,lt=y.iridescence>0,Ae=y.sheen>0,It=y.transmission>0,Bt=Tt&&!!y.anisotropyMap,z=U&&!!y.clearcoatMap,R=U&&!!y.clearcoatNormalMap,W=U&&!!y.clearcoatRoughnessMap,nt=be&&!!y.diffuseRoughnessMap,it=lt&&!!y.iridescenceMap,ht=lt&&!!y.iridescenceThicknessMap,ft=Ae&&!!y.sheenColorMap,tt=Ae&&!!y.sheenRoughnessMap,et=!!y.specularMap,ut=!!y.specularColorMap,Et=!!y.specularIntensityMap,D=It&&!!y.transmissionMap,Q=It&&!!y.thicknessMap,st=!!y.gradientMap,ct=!!y.alphaMap,vt=y.alphaTest>0,bt=!!y.alphaHash,Xt=!!y.extensions,rt=un;y.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(rt=r.toneMapping);let ne=ae?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,kt={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:Pt,fragmentShader:Z,defines:y.defines,customVertexShaderID:pt,customFragmentShaderID:wt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:Ge,batchingColor:Ge&&I._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&I.instanceColor!==null,instancingMorph:Gt&&I.morphTexture!==null,outputColorSpace:zt===null?r.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:$t,matcap:xe,envMap:Ce,envMapMode:Ce&&G.mapping,envMapPMREM:ae,envMapMaxLod:ae?ne.length-1:null,envMapSize:ae?ne[0].width:null,aoMap:Ze,lightMap:De,bumpMap:Di,normalMap:Pe,displacementMap:Ni,emissiveMap:Ke,normalMapObjectSpace:Pe&&y.normalMapType===Hf,normalMapTangentSpace:Pe&&y.normalMapType===Nl,packedNormalMap:Pe&&y.normalMapType===Nl&&Kx(y.normalMap.format),metalnessMap:qt,roughnessMap:ie,anisotropy:Tt,anisotropyMap:Bt,clearcoat:U,clearcoatMap:z,clearcoatNormalMap:R,clearcoatRoughnessMap:W,diffuseRoughness:be,diffuseRoughnessMap:nt,dispersion:Jt,retroreflection:oe,iridescence:lt,iridescenceMap:it,iridescenceThicknessMap:ht,sheen:Ae,sheenColorMap:ft,sheenRoughnessMap:tt,specularMap:et,specularColorMap:ut,specularIntensityMap:Et,transmission:It,transmissionMap:D,thicknessMap:Q,gradientMap:st,opaque:y.transparent===!1&&y.blending===Ar&&y.alphaToCoverage===!1,alphaMap:ct,alphaTest:vt,alphaHash:bt,combine:y.combine,mapUv:$t&&u(y.map.channel),aoMapUv:Ze&&u(y.aoMap.channel),lightMapUv:De&&u(y.lightMap.channel),bumpMapUv:Di&&u(y.bumpMap.channel),normalMapUv:Pe&&u(y.normalMap.channel),displacementMapUv:Ni&&u(y.displacementMap.channel),emissiveMapUv:Ke&&u(y.emissiveMap.channel),metalnessMapUv:qt&&u(y.metalnessMap.channel),roughnessMapUv:ie&&u(y.roughnessMap.channel),anisotropyMapUv:Bt&&u(y.anisotropyMap.channel),clearcoatMapUv:z&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:it&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:tt&&u(y.sheenRoughnessMap.channel),specularMapUv:et&&u(y.specularMap.channel),specularColorMapUv:ut&&u(y.specularColorMap.channel),specularIntensityMapUv:Et&&u(y.specularIntensityMap.channel),transmissionMapUv:D&&u(y.transmissionMap.channel),thicknessMapUv:Q&&u(y.thicknessMap.channel),alphaMapUv:ct&&u(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Pe||Tt),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&($t||ct),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Pe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:dt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:T.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&E.length>0,shadowMapType:r.shadowMap.type,toneMapping:rt,decodeVideoTexture:$t&&y.map.isVideoTexture===!0&&fe.getTransfer(y.map.colorSpace)===Me,decodeVideoTextureEmissive:Ke&&y.emissiveMap.isVideoTexture===!0&&fe.getTransfer(y.emissiveMap.colorSpace)===Me,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Be,flipSided:y.side===yi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&y.extensions.multiDraw===!0||Ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function p(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)S.push(E),S.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(m(S,y),x(S,y)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let S=f[y.type],E;if(S){let A=Gn[S];E=Fl.clone(A.uniforms)}else E=y.uniforms;return E}function _(y,S){let E=h.get(S);return E!==void 0?++E.usedTimes:(E=new Yx(r,S,y,n),c.push(E),h.set(S,E)),E}function b(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:_,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:M}}function Qx(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function tv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function yd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function _d(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,p,m,x){let v=r[t];return v===void 0?(v={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:p,renderOrder:f.renderOrder,z:m,group:x},r[t]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=g,v.materialVariant=a(f),v.groupOrder=p,v.renderOrder=f.renderOrder,v.z=m,v.group=x),t++,v}function l(f,u,g,p,m,x,v){v.reversedDepth===!0&&(m=-m);let _=o(f,u,g,p,m,x);g.transmission>0?i.push(_):g.transparent===!0?n.push(_):e.push(_)}function c(f,u,g,p,m,x){let v=o(f,u,g,p,m,x);g.transmission>0?i.unshift(v):g.transparent===!0?n.unshift(v):e.unshift(v)}function h(f,u){e.length>1&&e.sort(f||tv),i.length>1&&i.sort(u||yd),n.length>1&&n.sort(u||yd)}function d(){for(let f=t,u=r.length;f<u;f++){let g=r[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:d,sort:h}}function ev(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new _d,r.set(i,[a])):n>=s.length?(a=new _d,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function iv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new te};break;case"SpotLight":e={position:new O,direction:new O,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new O,halfWidth:new O,halfHeight:new O};break}return r[t.id]=e,e}}}function nv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var sv=0;function rv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function av(r){let t=new iv,e=nv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new O,s=new Qt,a=new Qt;function o(c){let h=0,d=0,f=0,u=0,g=0,p=0,m=0,x=0,v=0,_=0,b=0,w=0,M=0,y=0,S=0,E=0;c.sort(rv);for(let I=0,T=c.length;I<T;I++){let P=c[I],L=P.color,N=P.intensity,B=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Rs?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=L.r*N,d+=L.g*N,f+=L.b*N;else if(P.isSunLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,J=e.get(P);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=G;let ot=q.getViewportCount();for(let dt=0;dt<ot;dt++)i.sunShadowMatrix[p+dt]=q.getMatrix(dt),i.sunShadowCascade[p+dt]=q._cascadeData[dt];p+=ot,g++}i.sun[u]=j,u++}else if(P.isDirectionalLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,J=e.get(P);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=P.shadow.matrix,w++}i.directional[m]=j,m++}else if(P.isSpotLight){let j=t.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(L).multiplyScalar(N),j.distance=B,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[v]=j;let q=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,q.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[v]=q.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.spotShadow[v]=J,i.spotShadowMap[v]=G,y++}v++}else if(P.isRectAreaLight){let j=t.get(P);j.color.copy(L).multiplyScalar(N),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=j,_++}else if(P.isPointLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let q=P.shadow,J=e.get(P);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,i.pointShadow[x]=J,i.pointShadowMap[x]=G,i.pointShadowMatrix[x]=P.shadow.matrix,M++}i.point[x]=j,x++}else if(P.isHemisphereLight){let j=t.get(P);j.skyColor.copy(P.color).multiplyScalar(N),j.groundColor.copy(P.groundColor).multiplyScalar(N),i.hemi[b]=j,b++}}_>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let A=i.hash;(A.sunLength!==u||A.directionalLength!==m||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==_||A.hemiLength!==b||A.numSunShadows!==g||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==y||A.numSpotMaps!==S)&&(i.sun.length=u,i.directional.length=m,i.spot.length=v,i.rectArea.length=_,i.point.length=x,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=p,i.sunShadowCascade.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,A.sunLength=u,A.directionalLength=m,A.pointLength=x,A.spotLength=v,A.rectAreaLength=_,A.hemiLength=b,A.numSunShadows=g,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=y,A.numSpotMaps=S,i.version=sv++)}function l(c,h){let d=0,f=0,u=0,g=0,p=0,m=0,x=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let b=c[v];if(b.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(x),d++}else if(b.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(x),f++}else if(b.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(x),g++}else if(b.isRectAreaLight){let w=i.rectArea[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),a.identity(),s.copy(b.matrixWorld),s.premultiply(x),a.extractRotation(s),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),u++}else if(b.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:i}}function bd(r){let t=new av(r),e=[],i=[],n=[];function s(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ov(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new bd(r),t.set(n,[o])):s>=a.length?(o=new bd(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
}`,hv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],uv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Md=new Qt,Ta=new O,qh=new O;function fv(r,t,e){let i=new Ms,n=new Ft,s=new Ft,a=new pe,o=new Tn,l=new Fo,c={},h=e.maxTextureSize,d={[Es]:yi,[yi]:Es,[Be]:Be},f=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:lv,fragmentShader:cv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Oe;g.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new ye(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let x=this.type;this.render=function(M,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===_f&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let E=r.getRenderTarget(),A=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),T=r.state;T.setBlending(Ws),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let P=x!==this.type;P&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=M.length;L<N;L++){let B=M[L],G=B.shadow;if(G===void 0){Zt("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let j=G.getFrameExtents();n.multiply(j),s.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/j.x),n.x=s.x*j.x,G.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/j.y),n.y=s.y*j.y,G.mapSize.y=s.y));let q=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Er){if(B.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new qe(n.x,n.y,{format:Rs,type:di,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new es(n.x,n.y,bi),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=Un,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ze,G.map.depthTexture.magFilter=ze}else B.isPointLight?(G.map=new Aa(n.x),G.map.depthTexture=new oa(n.x,En)):(G.map=new qe(n.x,n.y),G.map.depthTexture=new es(n.x,n.y,En)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=Un,this.type===Gs?(G.map.depthTexture.compareFunction=q?Ih:Ph,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ze,G.map.depthTexture.magFilter=ze);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let J=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,S);let ot=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let dt=0;dt<J;dt++){let Pt=G.getCamera(dt);if(B.isPointLight){let Z=G.camera,pt=G.matrix,wt=B.distance||Z.far;wt!==Z.far&&(Z.far=wt,Z.updateProjectionMatrix()),Ta.setFromMatrixPosition(B.matrixWorld),Z.position.copy(Ta),qh.copy(Z.position),qh.add(hv[dt]),Z.up.copy(uv[dt]),Z.lookAt(qh),Z.updateMatrixWorld(),pt.makeTranslation(-Ta.x,-Ta.y,-Ta.z),Md.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Md,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,dt),r.clear();else{dt===0&&(r.setRenderTarget(G.map),r.clear());let Z=G.getViewport(dt);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),T.viewport(a)}i=G.getFrustum(dt),b(y,S,Pt,B,ot,this.type)}G.isPointLightShadow!==!0&&this.type===Er&&v(G,S),G.needsUpdate=!1}x=this.type,m.needsUpdate=!1,r.setRenderTarget(E,A,I)};function v(M,y){let S=t.update(p);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new qe(n.x,n.y,{format:Rs,type:di}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(y,null,S,f,p,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(y,null,S,u,p,null)}function _(M,y,S,E){let A=null,I=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?l:o,r.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let T=A.uuid,P=y.uuid,L=c[T];L===void 0&&(L={},c[T]=L);let N=L[P];N===void 0&&(N=A.clone(),L[P]=N,y.addEventListener("dispose",w)),A=N}if(A.visible=y.visible,A.wireframe=y.wireframe,E===Er?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:d[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let T=r.properties.get(A);T.light=S}return A}function b(M,y,S,E,A,I){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Er)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let L=t.update(M),N=M.material;if(Array.isArray(N)){let B=L.groups;for(let G=0,j=B.length;G<j;G++){let q=B[G],J=N[q.materialIndex];if(J&&J.visible){let ot=_(M,J,E,I);M.onBeforeShadow(r,M,y,S,L,ot,q),r.renderBufferDirect(S,null,L,ot,M,q),M.onAfterShadow(r,M,y,S,L,ot,q)}}}else if(N.visible){let B=_(M,N,E,I);M.onBeforeShadow(r,M,y,S,L,B,null),r.renderBufferDirect(S,null,L,B,M,null),M.onAfterShadow(r,M,y,S,L,B,null)}}let P=M.children;for(let L=0,N=P.length;L<N;L++)b(P[L],y,S,E,A,I)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let E=c[S],A=M.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function dv(r,t){function e(){let D=!1,Q=new pe,st=null,ct=new pe(0,0,0,0);return{setMask:function(vt){st!==vt&&!D&&(r.colorMask(vt,vt,vt,vt),st=vt)},setLocked:function(vt){D=vt},setClear:function(vt,bt,Xt,rt,ne){ne===!0&&(vt*=rt,bt*=rt,Xt*=rt),Q.set(vt,bt,Xt,rt),ct.equals(Q)===!1&&(r.clearColor(vt,bt,Xt,rt),ct.copy(Q))},reset:function(){D=!1,st=null,ct.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,st=null,ct=null,vt=null;return{setReversed:function(bt){if(Q!==bt){let Xt=t.get("EXT_clip_control");bt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Q=bt;let rt=vt;vt=null,this.setClear(rt)}},getReversed:function(){return Q},setTest:function(bt){bt?xt(r.DEPTH_TEST):Gt(r.DEPTH_TEST)},setMask:function(bt){st!==bt&&!D&&(r.depthMask(bt),st=bt)},setFunc:function(bt){if(Q&&(bt=Jf[bt]),ct!==bt){switch(bt){case Mo:r.depthFunc(r.NEVER);break;case wo:r.depthFunc(r.ALWAYS);break;case So:r.depthFunc(r.LESS);break;case gr:r.depthFunc(r.LEQUAL);break;case To:r.depthFunc(r.EQUAL);break;case Eo:r.depthFunc(r.GEQUAL);break;case Ao:r.depthFunc(r.GREATER);break;case Ro:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ct=bt}},setLocked:function(bt){D=bt},setClear:function(bt){vt!==bt&&(vt=bt,Q&&(bt=1-bt),r.clearDepth(bt))},reset:function(){D=!1,st=null,ct=null,vt=null,Q=!1}}}function n(){let D=!1,Q=null,st=null,ct=null,vt=null,bt=null,Xt=null,rt=null,ne=null;return{setTest:function(kt){D||(kt?xt(r.STENCIL_TEST):Gt(r.STENCIL_TEST))},setMask:function(kt){Q!==kt&&!D&&(r.stencilMask(kt),Q=kt)},setFunc:function(kt,Mt,se){(st!==kt||ct!==Mt||vt!==se)&&(r.stencilFunc(kt,Mt,se),st=kt,ct=Mt,vt=se)},setOp:function(kt,Mt,se){(bt!==kt||Xt!==Mt||rt!==se)&&(r.stencilOp(kt,Mt,se),bt=kt,Xt=Mt,rt=se)},setLocked:function(kt){D=kt},setClear:function(kt){ne!==kt&&(r.clearStencil(kt),ne=kt)},reset:function(){D=!1,Q=null,st=null,ct=null,vt=null,bt=null,Xt=null,rt=null,ne=null}}}let s=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],p=null,m=!1,x=null,v=null,_=null,b=null,w=null,M=null,y=null,S=new te(0,0,0),E=0,A=!1,I=null,T=null,P=null,L=null,N=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=j>=2);let J=null,ot={},dt=r.getParameter(r.SCISSOR_BOX),Pt=r.getParameter(r.VIEWPORT),Z=new pe().fromArray(dt),pt=new pe().fromArray(Pt);function wt(D,Q,st,ct){let vt=new Uint8Array(4),bt=r.createTexture();r.bindTexture(D,bt),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Xt=0;Xt<st;Xt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(Q,0,r.RGBA,1,1,ct,0,r.RGBA,r.UNSIGNED_BYTE,vt):r.texImage2D(Q+Xt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,vt);return bt}let zt={};zt[r.TEXTURE_2D]=wt(r.TEXTURE_2D,r.TEXTURE_2D,1),zt[r.TEXTURE_CUBE_MAP]=wt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[r.TEXTURE_2D_ARRAY]=wt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),zt[r.TEXTURE_3D]=wt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(r.DEPTH_TEST),a.setFunc(gr),Pe(!1),Ni(ch),xt(r.CULL_FACE),De(Ws);function xt(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function Gt(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function Ge(D,Q){return D===r.FRAMEBUFFER?f[r.DRAW_FRAMEBUFFER]===Q&&f[r.READ_FRAMEBUFFER]===Q?!1:(r.bindFramebuffer(r.FRAMEBUFFER,Q),f[r.DRAW_FRAMEBUFFER]=Q,f[r.READ_FRAMEBUFFER]=Q,!0):f[D]===Q?!1:(r.bindFramebuffer(D,Q),f[D]=Q,!0)}function $t(D){return D===r.FRAMEBUFFER&&(D=r.DRAW_FRAMEBUFFER),f[D]||null}function xe(D,Q){let st=g,ct=!1;if(D){st=u.get(Q),st===void 0&&(st=[],u.set(Q,st));let vt=D.textures;if(st.length!==vt.length||st[0]!==r.COLOR_ATTACHMENT0){for(let bt=0,Xt=vt.length;bt<Xt;bt++)st[bt]=r.COLOR_ATTACHMENT0+bt;st.length=vt.length,ct=!0}}else st[0]!==r.BACK&&(st[0]=r.BACK,ct=!0);ct&&r.drawBuffers(st)}function Ce(D){return p!==D?(r.useProgram(D),p=D,!0):!1}let ae={[qs]:r.FUNC_ADD,[bf]:r.FUNC_SUBTRACT,[Mf]:r.FUNC_REVERSE_SUBTRACT};ae[wf]=r.MIN,ae[Sf]=r.MAX;let Ze={[Tf]:r.ZERO,[Wi]:r.ONE,[Ef]:r.SRC_COLOR,[fh]:r.SRC_ALPHA,[zf]:r.SRC_ALPHA_SATURATE,[Pf]:r.DST_COLOR,[Rf]:r.DST_ALPHA,[Af]:r.ONE_MINUS_SRC_COLOR,[dh]:r.ONE_MINUS_SRC_ALPHA,[If]:r.ONE_MINUS_DST_COLOR,[Cf]:r.ONE_MINUS_DST_ALPHA,[Lf]:r.CONSTANT_COLOR,[kf]:r.ONE_MINUS_CONSTANT_COLOR,[Df]:r.CONSTANT_ALPHA,[Nf]:r.ONE_MINUS_CONSTANT_ALPHA};function De(D,Q,st,ct,vt,bt,Xt,rt,ne,kt){if(D===Ws){m===!0&&(Gt(r.BLEND),m=!1);return}if(m===!1&&(xt(r.BLEND),m=!0),D!==$s){if(D!==x||kt!==A){if((v!==qs||w!==qs)&&(r.blendEquation(r.FUNC_ADD),v=qs,w=qs),kt)switch(D){case Ar:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ga:r.blendFunc(r.ONE,r.ONE);break;case hh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case uh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:jt("WebGLState: Invalid blending: ",D);break}else switch(D){case Ar:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ga:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case hh:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",D);break}_=null,b=null,M=null,y=null,S.set(0,0,0),E=0,x=D,A=kt}return}vt=vt||Q,bt=bt||st,Xt=Xt||ct,(Q!==v||vt!==w)&&(r.blendEquationSeparate(ae[Q],ae[vt]),v=Q,w=vt),(st!==_||ct!==b||bt!==M||Xt!==y)&&(r.blendFuncSeparate(Ze[st],Ze[ct],Ze[bt],Ze[Xt]),_=st,b=ct,M=bt,y=Xt),(rt.equals(S)===!1||ne!==E)&&(r.blendColor(rt.r,rt.g,rt.b,ne),S.copy(rt),E=ne),x=D,A=!1}function Di(D,Q){D.side===Be?Gt(r.CULL_FACE):xt(r.CULL_FACE);let st=D.side===yi;Q&&(st=!st),Pe(st),D.blending===Ar&&D.transparent===!1?De(Ws):De(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let ct=D.stencilWrite;o.setTest(ct),ct&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),qt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(r.SAMPLE_ALPHA_TO_COVERAGE):Gt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(D){I!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),I=D)}function Ni(D){D!==vf?(xt(r.CULL_FACE),D!==T&&(D===ch?r.cullFace(r.BACK):D===yf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Gt(r.CULL_FACE),T=D}function Ke(D){D!==P&&(G&&r.lineWidth(D),P=D)}function qt(D,Q,st){D?(xt(r.POLYGON_OFFSET_FILL),(L!==Q||N!==st)&&(L=Q,N=st,a.getReversed()&&(Q=-Q,st=-st),r.polygonOffset(Q,st))):Gt(r.POLYGON_OFFSET_FILL)}function ie(D){D?xt(r.SCISSOR_TEST):Gt(r.SCISSOR_TEST)}function Tt(D){D===void 0&&(D=r.TEXTURE0+B-1),J!==D&&(r.activeTexture(D),J=D)}function U(D,Q,st){st===void 0&&(J===null?st=r.TEXTURE0+B-1:st=J);let ct=ot[st];ct===void 0&&(ct={type:void 0,texture:void 0},ot[st]=ct),(ct.type!==D||ct.texture!==Q)&&(J!==st&&(r.activeTexture(st),J=st),r.bindTexture(D,Q||zt[D]),ct.type=D,ct.texture=Q)}function be(){let D=ot[J];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Jt(){try{r.compressedTexImage2D(...arguments)}catch(D){jt("WebGLState:",D)}}function oe(){try{r.compressedTexImage3D(...arguments)}catch(D){jt("WebGLState:",D)}}function lt(){try{r.texSubImage2D(...arguments)}catch(D){jt("WebGLState:",D)}}function Ae(){try{r.texSubImage3D(...arguments)}catch(D){jt("WebGLState:",D)}}function It(){try{r.compressedTexSubImage2D(...arguments)}catch(D){jt("WebGLState:",D)}}function Bt(){try{r.compressedTexSubImage3D(...arguments)}catch(D){jt("WebGLState:",D)}}function z(){try{r.texStorage2D(...arguments)}catch(D){jt("WebGLState:",D)}}function R(){try{r.texStorage3D(...arguments)}catch(D){jt("WebGLState:",D)}}function W(){try{r.texImage2D(...arguments)}catch(D){jt("WebGLState:",D)}}function nt(){try{r.texImage3D(...arguments)}catch(D){jt("WebGLState:",D)}}function it(D){return d[D]!==void 0?d[D]:r.getParameter(D)}function ht(D,Q){d[D]!==Q&&(r.pixelStorei(D,Q),d[D]=Q)}function ft(D){Z.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function tt(D){pt.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),pt.copy(D))}function et(D,Q){let st=c.get(Q);st===void 0&&(st=new WeakMap,c.set(Q,st));let ct=st.get(D);ct===void 0&&(ct=r.getUniformBlockIndex(Q,D.name),r.uniformBlockBinding(Q,ct,ct),st.set(D,ct))}function ut(D,Q,st){let vt=c.get(Q).get(D);l[vt]!==st&&(r.bindBufferBase(r.UNIFORM_BUFFER,vt,st),l[vt]=st)}function Et(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,ot={},f={},l={},u=new WeakMap,g=[],p=null,m=!1,x=null,v=null,_=null,b=null,w=null,M=null,y=null,S=new te(0,0,0),E=0,A=!1,I=null,T=null,P=null,L=null,N=null,Z.set(0,0,r.canvas.width,r.canvas.height),pt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:xt,disable:Gt,bindFramebuffer:Ge,getBoundFramebuffer:$t,drawBuffers:xe,useProgram:Ce,setBlending:De,setMaterial:Di,setFlipSided:Pe,setCullFace:Ni,setLineWidth:Ke,setPolygonOffset:qt,setScissorTest:ie,activeTexture:Tt,bindTexture:U,unbindTexture:be,compressedTexImage2D:Jt,compressedTexImage3D:oe,texImage2D:W,texImage3D:nt,pixelStorei:ht,getParameter:it,updateUBOMapping:et,uniformBlockBinding:ut,texStorage2D:z,texStorage3D:R,texSubImage2D:lt,texSubImage3D:Ae,compressedTexSubImage2D:It,compressedTexSubImage3D:Bt,scissor:ft,viewport:tt,reset:Et}}function pv(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,p=new FinalizationRegistry(z=>g.delete(z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(z,R){return m?new OffscreenCanvas(z,R):vr("canvas")}function v(z,R,W){let nt=1,it=Bt(z);if((it.width>W||it.height>W)&&(nt=W/Math.max(it.width,it.height)),nt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ht=Math.floor(nt*it.width),ft=Math.floor(nt*it.height);f===void 0&&(f=x(ht,ft));let tt=R?x(ht,ft):f;return tt.width=ht,tt.height=ft,tt.getContext("2d").drawImage(z,0,0,ht,ft),Zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ht+"x"+ft+")."),tt}else return"data"in z&&Zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),z;return z}function _(z){return z.type===bi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function b(z){r.generateMipmap(z)}function w(z){return z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?r.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(z,R,W,nt,it,ht=!1){if(z!==null){if(r[z]!==void 0)return r[z];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=R;if(R===r.RED&&(W===r.FLOAT&&(tt=r.R32F),W===r.HALF_FLOAT&&(tt=r.R16F),W===r.UNSIGNED_BYTE&&(tt=r.R8),W===r.UNSIGNED_SHORT&&ft&&(tt=ft.R16_EXT),W===r.SHORT&&ft&&(tt=ft.R16_SNORM_EXT)),R===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(tt=r.R8UI),W===r.UNSIGNED_SHORT&&(tt=r.R16UI),W===r.UNSIGNED_INT&&(tt=r.R32UI),W===r.BYTE&&(tt=r.R8I),W===r.SHORT&&(tt=r.R16I),W===r.INT&&(tt=r.R32I)),R===r.RG&&(W===r.FLOAT&&(tt=r.RG32F),W===r.HALF_FLOAT&&(tt=r.RG16F),W===r.UNSIGNED_BYTE&&(tt=r.RG8),W===r.UNSIGNED_SHORT&&ft&&(tt=ft.RG16_EXT),W===r.SHORT&&ft&&(tt=ft.RG16_SNORM_EXT)),R===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(tt=r.RG8UI),W===r.UNSIGNED_SHORT&&(tt=r.RG16UI),W===r.UNSIGNED_INT&&(tt=r.RG32UI),W===r.BYTE&&(tt=r.RG8I),W===r.SHORT&&(tt=r.RG16I),W===r.INT&&(tt=r.RG32I)),R===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(tt=r.RGB8UI),W===r.UNSIGNED_SHORT&&(tt=r.RGB16UI),W===r.UNSIGNED_INT&&(tt=r.RGB32UI),W===r.BYTE&&(tt=r.RGB8I),W===r.SHORT&&(tt=r.RGB16I),W===r.INT&&(tt=r.RGB32I)),R===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(tt=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(tt=r.RGBA16UI),W===r.UNSIGNED_INT&&(tt=r.RGBA32UI),W===r.BYTE&&(tt=r.RGBA8I),W===r.SHORT&&(tt=r.RGBA16I),W===r.INT&&(tt=r.RGBA32I)),R===r.RGB&&(W===r.UNSIGNED_SHORT&&ft&&(tt=ft.RGB16_EXT),W===r.SHORT&&ft&&(tt=ft.RGB16_SNORM_EXT),W===r.UNSIGNED_INT_5_9_9_9_REV&&(tt=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(tt=r.R11F_G11F_B10F)),R===r.RGBA){let et=ht?ta:fe.getTransfer(it);W===r.FLOAT&&(tt=r.RGBA32F),W===r.HALF_FLOAT&&(tt=r.RGBA16F),W===r.UNSIGNED_BYTE&&(tt=et===Me?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT&&ft&&(tt=ft.RGBA16_EXT),W===r.SHORT&&ft&&(tt=ft.RGBA16_SNORM_EXT),W===r.UNSIGNED_SHORT_4_4_4_4&&(tt=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(tt=r.RGB5_A1)}return(tt===r.R16F||tt===r.R32F||tt===r.RG16F||tt===r.RG32F||tt===r.RGBA16F||tt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(z,R){let W;return z?R===null||R===En||R===js?W=r.DEPTH24_STENCIL8:R===bi?W=r.DEPTH32F_STENCIL8:R===Rr&&(W=r.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===En||R===js?W=r.DEPTH_COMPONENT24:R===bi?W=r.DEPTH_COMPONENT32F:R===Rr&&(W=r.DEPTH_COMPONENT16),W}function S(z,R){return _(z)===!0||z.isFramebufferTexture&&z.minFilter!==ze&&z.minFilter!==Fe?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function E(z){let R=new WeakRef(z);i.get(z).__ref=R,g.add(R),p.register(z,R,R)}function A(z){let R=i.get(z).__ref;R!==void 0&&(g.delete(R),p.unregister(R))}function I(z){P(z.target)}function T(z){L(z.target)}function P(z){z.removeEventListener("dispose",I),A(z),B(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&d.delete(z)}function L(z){z.removeEventListener("dispose",T),A(z),j(z)}function N(){for(let z of g){let R=z.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):P(R))}g.clear(),d.clear()}function B(z){let R=i.get(z);if(R.__webglInit===void 0)return;let W=z.source,nt=u.get(W);if(nt){let it=nt[R.__cacheKey];it.usedTimes--,it.usedTimes===0&&G(z),Object.keys(nt).length===0&&u.delete(W)}i.remove(z)}function G(z){let R=i.get(z);r.deleteTexture(R.__webglTexture);let W=z.source,nt=u.get(W);delete nt[R.__cacheKey],a.memory.textures--}function j(z){let R=i.get(z);R.__depthDisposeCallback&&R.__depthDisposeCallback();let W=z.depthTexture;if(W&&W.renderTarget===z&&P(W),z.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(R.__webglFramebuffer[it]))for(let ht=0;ht<R.__webglFramebuffer[it].length;ht++)r.deleteFramebuffer(R.__webglFramebuffer[it][ht]);else r.deleteFramebuffer(R.__webglFramebuffer[it]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[it])}else{if(Array.isArray(R.__webglFramebuffer))for(let it=0;it<R.__webglFramebuffer.length;it++)r.deleteFramebuffer(R.__webglFramebuffer[it]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let it=0;it<R.__webglColorRenderbuffer.length;it++)R.__webglColorRenderbuffer[it]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[it]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let nt=z.textures;for(let it=0,ht=nt.length;it<ht;it++){let ft=i.get(nt[it]);ft.__webglTexture&&(r.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(nt[it])}i.remove(z)}let q=0;function J(){q=0}function ot(){return q}function dt(z){q=z}function Pt(){let z=q;return z>=n.maxTextures&&Zt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,z}function Z(z){let R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.mipmapsAutoUpdate),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function pt(z,R){let W=i.get(z);if(z.isVideoTexture&&Ae(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&W.__version!==z.version){let nt=z.image;if(nt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{De(W,z,R);return}}else z.isExternalTexture&&(W.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+R)}function wt(z,R){let W=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&W.__version!==z.version){De(W,z,R);return}else z.isExternalTexture&&(W.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+R)}function zt(z,R){let W=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&W.__version!==z.version){De(W,z,R);return}e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+R)}function xt(z,R){let W=i.get(z);if(z.version>0&&W.__version!==z.version){Di(W,z,R);return}e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+R)}let Gt={[hn]:r.REPEAT,[Dn]:r.CLAMP_TO_EDGE,[Co]:r.MIRRORED_REPEAT},Ge={[ze]:r.NEAREST,[Jo]:r.NEAREST_MIPMAP_NEAREST,[wh]:r.NEAREST_MIPMAP_LINEAR,[Fe]:r.LINEAR,[Of]:r.LINEAR_MIPMAP_NEAREST,[_i]:r.LINEAR_MIPMAP_LINEAR},$t={[Gf]:r.NEVER,[zh]:r.ALWAYS,[Wf]:r.LESS,[Ph]:r.LEQUAL,[$f]:r.EQUAL,[Ih]:r.GEQUAL,[qf]:r.GREATER,[Xf]:r.NOTEQUAL};function xe(z,R){let W=R.magFilter,nt=R.minFilter;if(R.type===bi&&R.format!==Un&&R.format!==Hn&&t.has("OES_texture_float_linear")===!1&&((W!==ze||nt!==ze&&nt!==Jo)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=ze,nt=nt!==ze&&nt!==Fe&&R.mipmaps.length>0?Jo:ze),r.texParameteri(z,r.TEXTURE_WRAP_S,Gt[R.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,Gt[R.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,Gt[R.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,Ge[W]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,Ge[nt]),R.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,$t[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ze||R.minFilter!==wh&&R.minFilter!==_i||R.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");r.texParameterf(z,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,n.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Ce(z,R){let W=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",I),E(R));let nt=R.source,it=u.get(nt);it===void 0&&(it={},u.set(nt,it));let ht=Z(R);if(ht!==z.__cacheKey){it[ht]===void 0&&(it[ht]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[ht].usedTimes++;let ft=it[z.__cacheKey];ft!==void 0&&(it[z.__cacheKey].usedTimes--,ft.usedTimes===0&&G(R)),z.__cacheKey=ht,z.__webglTexture=it[ht].texture}return W}function ae(z,R,W){return Math.floor(Math.floor(z/W)/R)}function Ze(z,R,W,nt){let ht=z.updateRanges;if(ht.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,R.width,R.height,W,nt,R.data);else{ht.sort((Et,D)=>Et.start-D.start);let ft=0;for(let Et=1;Et<ht.length;Et++){let D=ht[ft],Q=ht[Et],st=D.start+D.count,ct=ae(Q.start,R.width,4),vt=ae(D.start,R.width,4);Q.start<=st+1&&ct===vt&&ae(Q.start+Q.count-1,R.width,4)===ct?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++ft,ht[ft]=Q)}ht.length=ft+1;let tt=e.getParameter(r.UNPACK_ROW_LENGTH),et=e.getParameter(r.UNPACK_SKIP_PIXELS),ut=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,R.width);for(let Et=0,D=ht.length;Et<D;Et++){let Q=ht[Et],st=Math.floor(Q.start/4),ct=Math.ceil(Q.count/4),vt=st%R.width,bt=Math.floor(st/R.width),Xt=ct,rt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(r.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(r.TEXTURE_2D,0,vt,bt,Xt,rt,W,nt,R.data)}z.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,tt),e.pixelStorei(r.UNPACK_SKIP_PIXELS,et),e.pixelStorei(r.UNPACK_SKIP_ROWS,ut)}}function De(z,R,W){let nt=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(nt=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(nt=r.TEXTURE_3D);let it=Ce(z,R),ht=R.source;e.bindTexture(nt,z.__webglTexture,r.TEXTURE0+W);let ft=i.get(ht);if(ht.version!==ft.__version||it===!0){if(e.activeTexture(r.TEXTURE0+W),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let rt=fe.getPrimaries(fe.workingColorSpace),ne=R.colorSpace===ss?null:fe.getPrimaries(R.colorSpace),kt=R.colorSpace===ss||rt===ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment);let et=v(R.image,!1,n.maxTextureSize);et=It(R,et);let ut=s.convert(R.format,R.colorSpace),Et=s.convert(R.type),D=M(R.internalFormat,ut,Et,R.normalized,R.colorSpace,R.isVideoTexture);xe(nt,R);let Q,st=R.mipmaps,ct=R.isVideoTexture!==!0,vt=ft.__version===void 0||it===!0,bt=ht.dataReady,Xt=S(R,et);if(R.isDepthTexture)D=y(R.format===Hn,R.type),vt&&(ct?e.texStorage2D(r.TEXTURE_2D,1,D,et.width,et.height):e.texImage2D(r.TEXTURE_2D,0,D,et.width,et.height,0,ut,Et,null));else if(R.isDataTexture)if(st.length>0){ct&&vt&&e.texStorage2D(r.TEXTURE_2D,Xt,D,st[0].width,st[0].height);for(let rt=0,ne=st.length;rt<ne;rt++)Q=st[rt],ct?bt&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,Q.width,Q.height,ut,Et,Q.data):e.texImage2D(r.TEXTURE_2D,rt,D,Q.width,Q.height,0,ut,Et,Q.data);R.generateMipmaps=!1}else ct?(vt&&e.texStorage2D(r.TEXTURE_2D,Xt,D,et.width,et.height),bt&&Ze(R,et,ut,Et)):e.texImage2D(r.TEXTURE_2D,0,D,et.width,et.height,0,ut,Et,et.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ct&&vt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Xt,D,st[0].width,st[0].height,et.depth);for(let rt=0,ne=st.length;rt<ne;rt++)if(Q=st[rt],R.format!==Mi)if(ut!==null)if(ct){if(bt)if(R.layerUpdates.size>0){let kt=Oh(Q.width,Q.height,R.format,R.type);for(let Mt of R.layerUpdates){let se=Q.data.subarray(Mt*kt/Q.data.BYTES_PER_ELEMENT,(Mt+1)*kt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,Mt,Q.width,Q.height,1,ut,se)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,0,Q.width,Q.height,et.depth,ut,Q.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,rt,D,Q.width,Q.height,et.depth,0,Q.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?bt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,0,Q.width,Q.height,et.depth,ut,Et,Q.data):e.texImage3D(r.TEXTURE_2D_ARRAY,rt,D,Q.width,Q.height,et.depth,0,ut,Et,Q.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{ct&&vt&&e.texStorage2D(r.TEXTURE_2D,Xt,D,st[0].width,st[0].height);for(let rt=0,ne=st.length;rt<ne;rt++)Q=st[rt],R.format!==Mi?ut!==null?ct?bt&&e.compressedTexSubImage2D(r.TEXTURE_2D,rt,0,0,Q.width,Q.height,ut,Q.data):e.compressedTexImage2D(r.TEXTURE_2D,rt,D,Q.width,Q.height,0,Q.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?bt&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,Q.width,Q.height,ut,Et,Q.data):e.texImage2D(r.TEXTURE_2D,rt,D,Q.width,Q.height,0,ut,Et,Q.data)}else if(R.isDataArrayTexture)if(ct){if(vt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Xt,D,et.width,et.height,et.depth),bt)if(R.layerUpdates.size>0){let rt=Oh(et.width,et.height,R.format,R.type);for(let ne of R.layerUpdates){let kt=et.data.subarray(ne*rt/et.data.BYTES_PER_ELEMENT,(ne+1)*rt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ne,et.width,et.height,1,ut,Et,kt)}R.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ut,Et,et.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,D,et.width,et.height,et.depth,0,ut,Et,et.data);else if(R.isData3DTexture)ct?(vt&&e.texStorage3D(r.TEXTURE_3D,Xt,D,et.width,et.height,et.depth),bt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ut,Et,et.data)):e.texImage3D(r.TEXTURE_3D,0,D,et.width,et.height,et.depth,0,ut,Et,et.data);else if(R.isFramebufferTexture){if(vt)if(ct)e.texStorage2D(r.TEXTURE_2D,Xt,D,et.width,et.height);else{let rt=et.width,ne=et.height;for(let kt=0;kt<Xt;kt++)e.texImage2D(r.TEXTURE_2D,kt,D,rt,ne,0,ut,Et,null),rt>>=1,ne>>=1}}else if(R.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let rt=r.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==rt){rt.appendChild(et),d.add(R),rt.onpaint=se=>{let Je=se.changedElements;for(let xn of d)Je.includes(xn.image)&&(xn.needsUpdate=!0)},rt.requestPaint();return}let ne;try{ne=rt.getElementImageDefaultSize(et)}catch(se){if(se.name!=="InvalidStateError")throw se;rt.requestPaint();return}let kt=Math.ceil(ne.width),Mt=Math.ceil(ne.height);if(kt===0||Mt===0)return;(vt||z.__width!==kt||z.__height!==Mt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,kt,Mt,0,r.RGBA,r.UNSIGNED_BYTE,null),z.__width=kt,z.__height=Mt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,et,{width:kt,height:Mt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(st.length>0){if(ct&&vt){let rt=Bt(st[0]);e.texStorage2D(r.TEXTURE_2D,Xt,D,rt.width,rt.height)}for(let rt=0,ne=st.length;rt<ne;rt++)Q=st[rt],ct?bt&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,ut,Et,Q):e.texImage2D(r.TEXTURE_2D,rt,D,ut,Et,Q);R.generateMipmaps=!1}else if(ct){if(vt){let rt=Bt(et);e.texStorage2D(r.TEXTURE_2D,Xt,D,rt.width,rt.height)}bt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ut,Et,et)}else e.texImage2D(r.TEXTURE_2D,0,D,ut,Et,et);_(R)&&R.mipmapsAutoUpdate===!0&&b(nt),ft.__version=ht.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function Di(z,R,W){if(R.image.length!==6)return;let nt=Ce(z,R),it=R.source;e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+W);let ht=i.get(it);if(it.version!==ht.__version||nt===!0){e.activeTexture(r.TEXTURE0+W);let ft=fe.getPrimaries(fe.workingColorSpace),tt=R.colorSpace===ss?null:fe.getPrimaries(R.colorSpace),et=R.colorSpace===ss||ft===tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ut=R.isCompressedTexture||R.image[0].isCompressedTexture,Et=R.image[0]&&R.image[0].isDataTexture,D=[];for(let Mt=0;Mt<6;Mt++)!ut&&!Et?D[Mt]=v(R.image[Mt],!0,n.maxCubemapSize):D[Mt]=Et?R.image[Mt].image:R.image[Mt],D[Mt]=It(R,D[Mt]);let Q=D[0],st=s.convert(R.format,R.colorSpace),ct=s.convert(R.type),vt=M(R.internalFormat,st,ct,R.normalized,R.colorSpace),bt=R.isVideoTexture!==!0,Xt=ht.__version===void 0||nt===!0,rt=it.dataReady,ne=S(R,Q);xe(r.TEXTURE_CUBE_MAP,R);let kt;if(R.isDepthTexture){if(vt=y(R.format===Hn,R.type),Xt)if(bt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,vt,Q.width,Q.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,Q.width,Q.height,0,st,ct,null)}else if(ut){bt&&Xt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ne,vt,Q.width,Q.height);for(let Mt=0;Mt<6;Mt++){kt=D[Mt].mipmaps;for(let se=0;se<kt.length;se++){let Je=kt[se];R.format!==Mi?st!==null?bt?rt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se,0,0,Je.width,Je.height,st,Je.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se,vt,Je.width,Je.height,0,Je.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se,0,0,Je.width,Je.height,st,ct,Je.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se,vt,Je.width,Je.height,0,st,ct,Je.data)}}}else{if(kt=R.mipmaps,bt&&Xt){kt.length>0&&ne++;let Mt=Bt(D[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ne,vt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Et){bt?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,D[Mt].width,D[Mt].height,st,ct,D[Mt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,D[Mt].width,D[Mt].height,0,st,ct,D[Mt].data);for(let se=0;se<kt.length;se++){let xn=kt[se].image[Mt].image;bt?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se+1,0,0,xn.width,xn.height,st,ct,xn.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se+1,vt,xn.width,xn.height,0,st,ct,xn.data)}}else{bt?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,st,ct,D[Mt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,st,ct,D[Mt]);for(let se=0;se<kt.length;se++){let Je=kt[se];bt?rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se+1,0,0,st,ct,Je.image[Mt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,se+1,vt,st,ct,Je.image[Mt])}}}_(R)&&R.mipmapsAutoUpdate===!0&&b(r.TEXTURE_CUBE_MAP),ht.__version=it.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function Pe(z,R,W,nt,it,ht){let ft=s.convert(W.format,W.colorSpace),tt=s.convert(W.type),et=M(W.internalFormat,ft,tt,W.normalized,W.colorSpace),ut=i.get(R),Et=i.get(W);if(Et.__renderTarget=R,!ut.__hasExternalTextures){let D=Math.max(1,R.width>>ht),Q=Math.max(1,R.height>>ht);it===r.TEXTURE_3D||it===r.TEXTURE_2D_ARRAY?e.texImage3D(it,ht,et,D,Q,R.depth,0,ft,tt,null):e.texImage2D(it,ht,et,D,Q,0,ft,tt,null)}e.bindFramebuffer(r.FRAMEBUFFER,z),lt(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,nt,it,Et.__webglTexture,0,oe(R)):(it===r.TEXTURE_2D||it>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,nt,it,Et.__webglTexture,ht),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ni(z,R,W){if(r.bindRenderbuffer(r.RENDERBUFFER,z),R.depthBuffer){let nt=R.depthTexture,it=nt&&nt.isDepthTexture?nt.type:null,ht=y(R.stencilBuffer,it),ft=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;lt(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,oe(R),ht,R.width,R.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,oe(R),ht,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,ht,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ft,r.RENDERBUFFER,z)}else{let nt=R.textures;for(let it=0;it<nt.length;it++){let ht=nt[it],ft=s.convert(ht.format,ht.colorSpace),tt=s.convert(ht.type),et=M(ht.internalFormat,ft,tt,ht.normalized,ht.colorSpace);lt(R)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,oe(R),et,R.width,R.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,oe(R),et,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,et,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ke(z,R,W){let nt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(R.depthTexture);it.__renderTarget=R;let ht=nt?R.depthTexture.image[0]:R.depthTexture.image;(!it.__webglTexture||ht.width!==R.width||ht.height!==R.height)&&(ht.width=R.width,ht.height=R.height,R.depthTexture.needsUpdate=!0),nt?xt(R.depthTexture,0):pt(R.depthTexture,0);let ft=it.__webglTexture,tt=oe(R),et=nt?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,ut=R.depthTexture.format===Hn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(R.depthTexture.format===Un)lt(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ut,et,ft,0,tt):r.framebufferTexture2D(r.FRAMEBUFFER,ut,et,ft,0);else if(R.depthTexture.format===Hn)lt(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ut,et,ft,0,tt):r.framebufferTexture2D(r.FRAMEBUFFER,ut,et,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(z){let R=i.get(z),W=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){let nt=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),nt){let it=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,nt.removeEventListener("dispose",it)};nt.addEventListener("dispose",it),R.__depthDisposeCallback=it}R.__boundDepthTexture=nt}if(z.depthTexture&&!R.__autoAllocateDepthBuffer)if(W)for(let nt=0;nt<6;nt++)Ke(R.__webglFramebuffer[nt],z,nt);else z.texture.mipmaps.length>0?Ke(R.__webglFramebuffer[0],z,0):Ke(R.__webglFramebuffer,z,0);else if(W){R.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[nt]),R.__webglDepthbuffer[nt]===void 0)R.__webglDepthbuffer[nt]=r.createRenderbuffer(),Ni(R.__webglDepthbuffer[nt],z,!1);else{let it=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=R.__webglDepthbuffer[nt];r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,ht)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),Ni(R.__webglDepthbuffer,z,!1);else{let it=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,ht)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(z,R,W){let nt=i.get(z);R!==void 0&&Pe(nt.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&qt(z)}function Tt(z){let R=z.texture,W=i.get(z),nt=i.get(R);z.addEventListener("dispose",T),E(z);let it=z.textures,ht=z.isWebGLCubeRenderTarget===!0,ft=it.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=r.createTexture()),nt.__version=R.version,a.memory.textures++),ht){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(R.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let et=0;et<R.mipmaps.length;et++)W.__webglFramebuffer[tt][et]=r.createFramebuffer()}else W.__webglFramebuffer[tt]=r.createFramebuffer()}else{if(R.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<R.mipmaps.length;tt++)W.__webglFramebuffer[tt]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(ft)for(let tt=0,et=it.length;tt<et;tt++){let ut=i.get(it[tt]);ut.__webglTexture===void 0&&(ut.__webglTexture=r.createTexture(),a.memory.textures++)}if(z.samples>0&&lt(z)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let et=it[tt];W.__webglColorRenderbuffer[tt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);let ut=s.convert(et.format,et.colorSpace),Et=s.convert(et.type),D=M(et.internalFormat,ut,Et,et.normalized,et.colorSpace,z.isXRRenderTarget===!0),Q=oe(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,D,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+tt,r.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),Ni(W.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ht){e.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture),xe(r.TEXTURE_CUBE_MAP,R);for(let tt=0;tt<6;tt++)if(R.mipmaps.length>0)for(let et=0;et<R.mipmaps.length;et++)Pe(W.__webglFramebuffer[tt][et],z,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else Pe(W.__webglFramebuffer[tt],z,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);_(R)?b(r.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let tt=0,et=it.length;tt<et;tt++){let ut=it[tt],Et=i.get(ut),D=r.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(D=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(D,Et.__webglTexture),xe(D,ut),Pe(W.__webglFramebuffer,z,ut,r.COLOR_ATTACHMENT0+tt,D,0),_(ut)&&b(D)}e.unbindTexture()}else{let tt=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(tt=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(tt,nt.__webglTexture),xe(tt,R),R.mipmaps.length>0)for(let et=0;et<R.mipmaps.length;et++)Pe(W.__webglFramebuffer[et],z,R,r.COLOR_ATTACHMENT0,tt,et);else Pe(W.__webglFramebuffer,z,R,r.COLOR_ATTACHMENT0,tt,0);_(R)?b(tt):R.mipmaps.length>0&&r.texParameteri(tt,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&qt(z)}function U(z){let R=z.textures;for(let W=0,nt=R.length;W<nt;W++){let it=R[W];if(_(it)&&it.mipmapsAutoUpdate===!0){let ht=w(z),ft=i.get(it).__webglTexture;e.bindTexture(ht,ft),b(ht),e.unbindTexture()}}}let be=[];function Jt(z){if(z.samples>0){if(lt(z)===!1){let R=z.textures,W=z.width,nt=z.height,it=r.COLOR_BUFFER_BIT,ht=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=i.get(z),tt=R.length>1;if(tt)for(let ut=0;ut<R.length;ut++)e.bindFramebuffer(r.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ft.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ut=0;ut<R.length;ut++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(it|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(it|=r.STENCIL_BUFFER_BIT)),tt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let Et=i.get(R[ut]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Et,0)}r.blitFramebuffer(0,0,W,nt,0,0,W,nt,it,r.NEAREST),l===!0&&(be.length=0,be.push(r.COLOR_ATTACHMENT0+ut),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&be.push(ht),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),tt)for(let ut=0;ut<R.length;ut++){e.bindFramebuffer(r.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let Et=i.get(R[ut]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ft.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,Et,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let R=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function oe(z){return Math.min(n.maxSamples,z.samples)}function lt(z){let R=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ae(z){let R=a.render.frame;h.get(z)!==R&&(h.set(z,R),z.update())}function It(z,R){let W=z.colorSpace,nt=z.format,it=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||W!==Fn&&W!==ss&&(fe.getTransfer(W)===Me?(nt!==Mi||it!==$i)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",W)),R}function Bt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=J,this.getTextureUnits=ot,this.setTextureUnits=dt,this.setTexture2D=pt,this.setTexture2DArray=wt,this.setTexture3D=zt,this.setTextureCube=xt,this.rebindTextures=ie,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=lt,this.dispose=N}function mv(r,t){function e(i,n=ss){let s,a=fe.getTransfer(n);if(i===$i)return r.UNSIGNED_BYTE;if(i===tl)return r.UNSIGNED_SHORT_4_4_4_4;if(i===el)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Eh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Ah)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sh)return r.BYTE;if(i===Th)return r.SHORT;if(i===Rr)return r.UNSIGNED_SHORT;if(i===Qo)return r.INT;if(i===En)return r.UNSIGNED_INT;if(i===bi)return r.FLOAT;if(i===di)return r.HALF_FLOAT;if(i===Rh)return r.ALPHA;if(i===Ch)return r.RGB;if(i===Mi)return r.RGBA;if(i===Un)return r.DEPTH_COMPONENT;if(i===Hn)return r.DEPTH_STENCIL;if(i===il)return r.RED;if(i===nl)return r.RED_INTEGER;if(i===Rs)return r.RG;if(i===sl)return r.RG_INTEGER;if(i===rl)return r.RGBA_INTEGER;if(i===va||i===ya||i===_a||i===ba)if(a===Me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===al||i===ol||i===ll||i===cl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===al)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ol)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ll)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hl||i===ul||i===fl||i===dl||i===pl||i===Ma||i===ml)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===hl||i===ul)return a===Me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===fl)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===dl)return s.COMPRESSED_R11_EAC;if(i===pl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ma)return s.COMPRESSED_RG11_EAC;if(i===ml)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gl||i===xl||i===vl||i===yl||i===_l||i===bl||i===Ml||i===wl||i===Sl||i===Tl||i===El||i===Al||i===Rl||i===Cl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gl)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yl)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bl)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ml)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wl)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sl)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tl)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===El)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rl)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cl)return a===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===Il||i===zl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Pl)return a===Me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ll||i===kl||i===wa||i===Dl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ll)return s.COMPRESSED_RED_RGTC1_EXT;if(i===kl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new la(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new we({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends On{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,p=typeof XRWebGLBinding<"u",m=new tu,x={},v=e.getContextAttributes(),_=null,b=null,w=[],M=[],y=new Ft,S=null,E=null,A=new Pi;A.viewport=new pe;let I=new Pi;I.viewport=new pe;let T=[A,I],P=new Zo,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pt=w[Z];return pt===void 0&&(pt=new br,w[Z]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Z){let pt=w[Z];return pt===void 0&&(pt=new br,w[Z]=pt),pt.getGripSpace()},this.getHand=function(Z){let pt=w[Z];return pt===void 0&&(pt=new br,w[Z]=pt),pt.getHandSpace()};function B(Z){let pt=M.indexOf(Z.inputSource);if(pt===-1)return;let wt=w[pt];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||a),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",j);for(let Z=0;Z<w.length;Z++){let pt=M[Z];pt!==null&&(M[Z]=null,w[Z].disconnect(pt))}L=null,N=null,m.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(_),u=null,f=null,d=null,n=null,b=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),E!==null){let Z=E.camera;Z.fov=E.fov,Z.zoom=E.zoom,Z.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&p&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",G),n.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,zt=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?Hn:Un,zt=v.stencil?js:En);let Gt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Gt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new qe(f.textureWidth,f.textureHeight,{format:Mi,type:$i,depthTexture:new es(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(n,e,wt),n.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new qe(u.framebufferWidth,u.framebufferHeight,{format:Mi,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Pt.setContext(n),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let pt=0;pt<Z.removed.length;pt++){let wt=Z.removed[pt],zt=M.indexOf(wt);zt>=0&&(M[zt]=null,w[zt].disconnect(wt))}for(let pt=0;pt<Z.added.length;pt++){let wt=Z.added[pt],zt=M.indexOf(wt);if(zt===-1){for(let Gt=0;Gt<w.length;Gt++)if(Gt>=M.length){M.push(wt),zt=Gt;break}else if(M[Gt]===null){M[Gt]=wt,zt=Gt;break}if(zt===-1)break}let xt=w[zt];xt&&xt.connect(wt)}}function q(Z,pt){pt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let pt=Z.near,wt=Z.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),P.near=I.near=A.near=pt,P.far=I.far=A.far=wt,(L!==P.near||N!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,N=P.far),P.layers.mask=Z.layers.mask|6,A.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let zt=Z.parent,xt=P.cameras;q(P,zt);for(let Gt=0;Gt<xt.length;Gt++)q(xt[Gt],zt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&Z.isPerspectiveCamera&&(E={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,P,zt)};function J(Z,pt,wt){wt===null?Z.matrix.copy(pt.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pt.projectionMatrix),Z.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Io*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Z){return x[Z]};let ot=null;function dt(Z,pt){if(h=pt.getViewerPose(c||a),g=pt,h!==null){let wt=h.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let zt=!1;wt.length!==P.cameras.length&&(P.cameras.length=0,zt=!0);for(let $t=0;$t<wt.length;$t++){let xe=wt[$t],Ce=null;if(u!==null)Ce=u.getViewport(xe);else{let Ze=d.getViewSubImage(f,xe);Ce=Ze.viewport,$t===0&&(t.setRenderTargetTextures(b,Ze.colorTexture,Ze.depthStencilTexture),t.setRenderTarget(b))}let ae=T[$t];ae===void 0&&(ae=new Pi,ae.layers.enable($t),ae.viewport=new pe,T[$t]=ae),ae.matrix.fromArray(xe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(xe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),$t===0&&(P.matrix.copy(ae.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),zt===!0&&P.cameras.push(ae)}let xt=n.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&p){d=i.getBinding();let $t=d.getDepthInformation(wt[0]);$t&&$t.isValid&&$t.texture&&m.init($t,n.renderState)}if(xt&&xt.includes("camera-access")&&p){t.state.unbindTexture(),d=i.getBinding();for(let $t=0;$t<wt.length;$t++){let xe=wt[$t].camera;if(xe){let Ce=x[xe];Ce||(Ce=new la,x[xe]=Ce);let ae=d.getCameraImage(xe);Ce.sourceTexture=ae}}}}for(let wt=0;wt<w.length;wt++){let zt=M[wt],xt=w[wt];zt!==null&&xt!==void 0&&xt.update(zt,pt,c||a)}ot&&ot(Z,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),g=null}let Pt=new wd;Pt.setAnimationLoop(dt),this.setAnimationLoop=function(Z){ot=Z},this.dispose=function(){}}},vv=new Qt,Ld=new Kt;Ld.set(-1,0,0,0,1,0,0,0,1);function yv(r,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Nh(r)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function n(m,x,v,_,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),d(m,x)):x.isMeshPhongMaterial?(s(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),f(m,x),x.isMeshPhysicalMaterial&&u(m,x,b)):x.isMeshMatcapMaterial?(s(m,x),g(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),p(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,v,_):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===yi&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===yi&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=t.get(x),_=v.envMap,b=v.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ld),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,_){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=_*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function u(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===yi&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function p(m,x){let v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function _v(r,t,e,i){let n={},s={};function a(v,_){let b=_.program;i.uniformBlockBinding(v,b,n[v.id])}function o(v,_){let b=n[v.id];b===void 0&&(g(v),b=l(v),n[v.id]=b,v.addEventListener("dispose",m));let w=_.program;i.updateUBOMapping(v,w);let M=t.render.frame;s[v.id]!==M&&(c(v),s[v.id]=M)}function l(v){let _=r.createBuffer(),b=v.__size,w=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,b,w),r.bindBuffer(r.UNIFORM_BUFFER,null),_}function c(v){let _=n[v.id],b=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let M=0,y=b.length;M<y;M++){let S=b[M];if(Array.isArray(S))for(let E=0,A=S.length;E<A;E++)h(S[E],M,E,w);else h(S,M,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,_,b,w){if(f(v,_,b,w)===!0){let M=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let E=0;E<y.length;E++){let A=y[E],I=p(A,!0);d(A,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,v.__data)}}function d(v,_,b){typeof v=="number"||typeof v=="boolean"?_[b]=v:v.isMatrix3?(_[b]=v.elements[0],_[b+1]=v.elements[1],_[b+2]=v.elements[2],_[b+3]=0,_[b+4]=v.elements[3],_[b+5]=v.elements[4],_[b+6]=v.elements[5],_[b+7]=0,_[b+8]=v.elements[6],_[b+9]=v.elements[7],_[b+10]=v.elements[8],_[b+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-b),b):v.toArray(_,b)}function f(v,_,b,w){let M=v.value,y=_+"_"+b;if(Array.isArray(M)){w[y]===void 0&&(w[y]=[]);let S=w[y],E=!1;for(let A=0;A<M.length;A++)u(M[A],S,A)===!0&&(E=!0);return E}return u(M,w,y)}function u(v,_,b){if(_[b]===void 0)return typeof v=="number"||typeof v=="boolean"?_[b]=v:ArrayBuffer.isView(v)?_[b]=v.slice():_[b]=v.clone(),!0;{let w=_[b];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return _[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){let _=v.uniforms,b=0,w=16;for(let y=0,S=_.length;y<S;y++){let E=Array.isArray(_[y])?_[y]:[_[y]];for(let A=0,I=E.length;A<I;A++){let T=E[A],P=Array.isArray(T.value)?T.value:[T.value],L=Array.isArray(_[y])||Array.isArray(T.value),N=b;for(let G=0,j=P.length;G<j;G++){let q=P[G],J=p(q,L),ot=b%w,dt=ot%J.boundary,Pt=ot+dt;b+=dt,Pt!==0&&w-Pt<J.storage&&(b+=w-Pt),G===0&&(N=b),b+=J.storage}let B=T.type==="int"?Int32Array:T.type==="uint"?Uint32Array:Float32Array;T.__data=new B((b-N)/Float32Array.BYTES_PER_ELEMENT),T.__offset=N}}let M=b%w;return M>0&&(b+=w-M),v.__size=b,v.__cache={},this}function p(v,_){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let _=v.target;_.removeEventListener("dispose",m),r.deleteBuffer(n[_.id]),delete n[_.id],delete s[_.id]}function x(){for(let v in n)r.deleteBuffer(n[v]);n={},s={}}return{bind:a,update:o,dispose:x}}var bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function Mv(){return Vn===null&&(Vn=new Sn(bv,16,16,Rs,di),Vn.name="DFG_LUT",Vn.minFilter=Fe,Vn.magFilter=Fe,Vn.wrapS=Dn,Vn.wrapT=Dn,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var Gl=class{constructor(t={}){let{canvas:e=Yf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=$i}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let p=u,m=new Set([rl,sl,nl]),x=new Set([$i,En,Rr,js,tl,el]),v=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,y=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,T=null,P=null,L=null,N=null;this._outputColorSpace=je;let B=0,G=0,j=null,q=-1,J=null,ot=new pe,dt=new pe,Pt=null,Z=new te(0),pt=0,wt=e.width,zt=e.height,xt=1,Gt=null,Ge=null,$t=new pe(0,0,wt,zt),xe=new pe(0,0,wt,zt),Ce=!1,ae=new Ms,Ze=new No,De=!1,Di=!1,Pe=new Qt,Ni=new O,Ke=new pe,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Tt(){return j===null?xt:1}let U=i;function be(C,F){return e.getContext(C,F)}let Jt,oe,lt,Ae,It,Bt,z,R,W,nt,it,ht,ft,tt,et,ut,Et,D,Q,st,ct,vt,bt;try{let C={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),U===null){let F="webgl2";if(U=be(F,C),U===null)throw be(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(C){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),jt("WebGLRenderer: "+C.message),C}function Xt(){Jt=new L1(U),Jt.init(),ct=new mv(U,Jt),oe=new M1(U,Jt,t,ct),lt=new dv(U,Jt),oe.reversedDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),P=U.createFramebuffer(),L=U.createFramebuffer(),N=U.createFramebuffer(),Ae=new N1(U),It=new Qx,Bt=new pv(U,Jt,lt,It,oe,ct,Ae),z=new z1(A),R=new Dm(U),vt=new _1(U,R),W=new k1(U,R,Ae,vt),nt=new F1(U,W,R,vt,Ae),D=new U1(U,oe,Bt),et=new w1(It),it=new Jx(A,z,Jt,oe,vt,et),ht=new yv(A,It),ft=new ev,tt=new ov(Jt),Et=new y1(A,z,lt,nt,g,l),ut=new fv(A,nt,oe),bt=new _v(U,Ae,oe,lt),Q=new b1(U,Jt,Ae),st=new D1(U,Jt,Ae),Ae.programs=it.programs,A.capabilities=oe,A.extensions=Jt,A.properties=It,A.renderLists=ft,A.shadowMap=ut,A.state=lt,A.info=Ae}p!==$i&&(E=new B1(p,e.width,e.height,o,n,s));let rt=new eu(A,U);this.xr=rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=Jt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Jt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(C){C===void 0||C===xt||(xt=C,this.setSize(wt,zt,!1))},this.getSize=function(C){return C.set(wt,zt)},this.setSize=function(C,F,Y=!0){if(rt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=C,zt=F,e.width=Math.floor(C*xt),e.height=Math.floor(F*xt),Y===!0&&(e.style.width=C+"px",e.style.height=F+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(wt*xt,zt*xt).floor()},this.setDrawingBufferSize=function(C,F,Y){wt=C,zt=F,xt=Y,e.width=Math.floor(C*Y),e.height=Math.floor(F*Y),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,F)},this.setEffects=function(C){if(p===$i){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let F=0;F<C.length;F++)if(C[F].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ot)},this.getViewport=function(C){return C.copy($t)},this.setViewport=function(C,F,Y,$){C.isVector4?$t.set(C.x,C.y,C.z,C.w):$t.set(C,F,Y,$),lt.viewport(ot.copy($t).multiplyScalar(Tt()).round())},this.getScissor=function(C){return C.copy(xe)},this.setScissor=function(C,F,Y,$){C.isVector4?xe.set(C.x,C.y,C.z,C.w):xe.set(C,F,Y,$),lt.scissor(dt.copy(xe).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(C){lt.setScissorTest(Ce=C)},this.setOpaqueSort=function(C){Gt=C},this.setTransparentSort=function(C){Ge=C},this.getClearColor=function(C){return C.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(C=!0,F=!0,Y=!0){let $=0;if(C){let X=!1;if(j!==null){let mt=j.texture.format;X=m.has(mt)}if(X){let mt=j.texture.type,Rt=x.has(mt),gt=Et.getClearColor(),St=Et.getClearAlpha(),Ht=gt.r,Yt=gt.g,ue=gt.b;Rt?(v[0]=Ht,v[1]=Yt,v[2]=ue,v[3]=St,U.clearBufferuiv(U.COLOR,0,v)):(_[0]=Ht,_[1]=Yt,_[2]=ue,_[3]=St,U.clearBufferiv(U.COLOR,0,_))}else $|=U.COLOR_BUFFER_BIT}F&&($|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),T=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),E!==null&&E.dispose(),Et.dispose(),ft.dispose(),tt.dispose(),Bt.dispose(),It.dispose(),z.dispose(),nt.dispose(),W.dispose(),vt.dispose(),bt.dispose(),it.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",zu),rt.removeEventListener("sessionend",Lu),zs.stop()};function ne(C){C.preventDefault(),kh("WebGLRenderer: Context Lost."),I=!0}function kt(){kh("WebGLRenderer: Context Restored."),I=!1;let C=Ae.autoReset,F=ut.enabled,Y=ut.autoUpdate,$=ut.needsUpdate,X=ut.type;Xt(),Ae.autoReset=C,ut.enabled=F,ut.autoUpdate=Y,ut.needsUpdate=$,ut.type=X}function Mt(C){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function se(C){let F=C.target;F.removeEventListener("dispose",se),Je(F)}function Je(C){xn(C),It.remove(C)}function xn(C){let F=It.get(C).programs;F!==void 0&&(F.forEach(function(Y){it.releaseProgram(Y)}),(C.isShaderMaterial||C.isNodeMaterial)&&it.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,Y,$,X,mt){F===null&&(F=qt);let Rt=X.isMesh&&X.matrixWorld.determinantAffine()<0,gt=$p(C,F,Y,$,X);lt.setMaterial($,Rt);let St=Y.index,Ht=1;if($.wireframe===!0){if(St=W.getWireframeAttribute(Y),St===void 0)return;Ht=2}let Yt=Y.drawRange,ue=Y.attributes.position,Lt=Yt.start*Ht,le=(Yt.start+Yt.count)*Ht;mt!==null&&(Lt=Math.max(Lt,mt.start*Ht),le=Math.min(le,(mt.start+mt.count)*Ht)),St!==null?(Lt=Math.max(Lt,0),le=Math.min(le,St.count)):ue!=null&&(Lt=Math.max(Lt,0),le=Math.min(le,ue.count));let $e=le-Lt;if($e<0||$e===1/0)return;vt.setup(X,$,gt,Y,St);let ke,Ie=Q;if(St!==null&&(ke=R.get(St),Ie=st,Ie.setIndex(ke)),X.isMesh)$.wireframe===!0?(lt.setLineWidth($.wireframeLinewidth*Tt()),Ie.setMode(U.LINES)):Ie.setMode(U.TRIANGLES);else if(X.isLine){let Ei=$.linewidth;Ei===void 0&&(Ei=1),lt.setLineWidth(Ei*Tt()),X.isLineSegments?Ie.setMode(U.LINES):X.isLineLoop?Ie.setMode(U.LINE_LOOP):Ie.setMode(U.LINE_STRIP)}else X.isPoints?Ie.setMode(U.POINTS):X.isSprite&&Ie.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ei=X._multiDrawStarts,Ct=X._multiDrawCounts,Ui=X._multiDrawCount,ve=St?R.get(St).bytesPerElement:1,Ls=It.get($).currentProgram.getUniforms();for(let Ai=0;Ai<Ui;Ai++)Ls.setValue(U,"_gl_DrawID",Ai),Ie.render(Ei[Ai]/ve,Ct[Ai])}else if(X.isInstancedMesh)Ie.renderInstances(Lt,$e,X.count);else if(Y.isInstancedBufferGeometry){let Ei=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ct=Math.min(Y.instanceCount,Ei);Ie.renderInstances(Lt,$e,Ct)}else Ie.render(Lt,$e)};function Iu(C,F,Y,$){T!==null&&C.isNodeMaterial&&T.setObject($,C),De===!0&&et.setState(C,Y,!1),C.transparent===!0&&C.side===Be&&C.forceSinglePass===!1?(C.side=yi,C.needsUpdate=!0,qr(C,F,$),C.side=Es,C.needsUpdate=!0,qr(C,F,$),C.side=Be):qr(C,F,$)}this.compile=function(C,F,Y=null){Y===null&&(Y=C),T!==null&&T.renderStart(C,F,Y),M=tt.get(Y),M.init(F),S.push(M),Y.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),C!==Y&&C.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),T!==null&&T.updateLights(M.state.lightsArray),Di=this.localClippingEnabled,De=et.init(this.clippingPlanes,Di),De===!0&&et.setGlobalState(this.clippingPlanes,F),T!==null&&ut.render(M.state.shadowsArray,Y,F);let $=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let mt=X.material;if(mt)if(Array.isArray(mt))for(let Rt=0;Rt<mt.length;Rt++){let gt=mt[Rt];Iu(gt,Y,F,X),$.add(gt)}else Iu(mt,Y,F,X),$.add(mt)}),M=S.pop(),T!==null&&T.renderEnd(),$},this.compileAsync=function(C,F,Y=null){let $=this.compile(C,F,Y);return new Promise(X=>{function mt(){if($.forEach(function(Rt){let St=It.get(Rt).currentProgram;(St===void 0||St.isReady())&&$.delete(Rt)}),$.size===0){X(C);return}setTimeout(mt,10)}Jt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Pc=null;function Gp(C){Pc&&Pc(C)}function zu(){zs.stop()}function Lu(){zs.start()}let zs=new wd;zs.setAnimationLoop(Gp),typeof self<"u"&&zs.setContext(self),this.setAnimationLoop=function(C){Pc=C,rt.setAnimationLoop(C),C===null?zs.stop():zs.start()},rt.addEventListener("sessionstart",zu),rt.addEventListener("sessionend",Lu),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;T!==null&&T.renderStart(C,F);let Y=rt.enabled===!0&&rt.isPresenting===!0,$=E!==null&&(j===null||Y)&&E.begin(A,j);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(F),F=rt.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,F,j),M=tt.get(C,S.length),M.init(F),M.state.textureUnits=Bt.getTextureUnits(),S.push(M),Pe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ze.setFromArrayCamera(F):ae.setFromProjectionMatrix(Pe,cn,F.reversedDepth),Di=this.localClippingEnabled,De=et.init(this.clippingPlanes,Di),w=ft.get(C,y.length),w.init(),y.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Rt=A.xr.getDepthSensingMesh();Rt!==null&&Ic(Rt,F,-1/0,A.sortObjects)}Ic(C,F,0,A.sortObjects),w.finish(),T!==null&&T.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(Gt,Ge),ie=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ie&&Et.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),De===!0&&et.beginShadows();let X=M.state.shadowsArray;if(ut.render(X,C,F),De===!0&&et.endShadows(),($&&E.hasRenderPass())===!1){let Rt=w.opaque,gt=w.transmissive;if(M.setupLights(),F.isArrayCamera){let St=F.cameras;if(gt.length>0)for(let Ht=0,Yt=St.length;Ht<Yt;Ht++){let ue=St[Ht];Du(Rt,gt,C,ue)}ie&&Et.render(C);for(let Ht=0,Yt=St.length;Ht<Yt;Ht++){let ue=St[Ht];ku(w,C,ue,ue.viewport)}}else gt.length>0&&Du(Rt,gt,C,F),ie&&Et.render(C),ku(w,C,F)}j!==null&&G===0&&(Bt.updateMultisampleRenderTarget(j),Bt.updateRenderTargetMipmap(j)),$&&E.end(A),C.isScene===!0&&C.onAfterRender(A,C,F),vt.resetDefaultState(),q=-1,J=null,S.pop(),S.length>0?(M=S[S.length-1],Bt.setTextureUnits(M.state.textureUnits),De===!0&&et.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,T!==null&&T.renderEnd()};function Ic(C,F,Y,$){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let Rt=F.isArrayCamera?Ze:ae;if(!C.frustumCulled||C.intersectsFrustum(Rt)){$&&Ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pe);let gt=nt.update(C),St=C.material;St.visible&&w.push(C,gt,St,Y,Ke.z,null,F)}}else if(C.isMesh||C.isLine||C.isPoints){let Rt=F.isArrayCamera?Ze:ae;if(!C.frustumCulled||C.intersectsFrustum(Rt)){let gt=nt.update(C),St=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ke.copy(C.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ke.copy(gt.boundingSphere.center)),Ke.applyMatrix4(C.matrixWorld).applyMatrix4(Pe)),Array.isArray(St)){let Ht=gt.groups;for(let Yt=0,ue=Ht.length;Yt<ue;Yt++){let Lt=Ht[Yt],le=St[Lt.materialIndex];le&&le.visible&&w.push(C,gt,le,Y,Ke.z,Lt,F)}}else St.visible&&w.push(C,gt,St,Y,Ke.z,null,F)}}}let mt=C.children;for(let Rt=0,gt=mt.length;Rt<gt;Rt++)Ic(mt[Rt],F,Y,$)}function ku(C,F,Y,$){let{opaque:X,transmissive:mt,transparent:Rt}=C;M.setupLightsView(Y),De===!0&&et.setGlobalState(A.clippingPlanes,Y),$&&lt.viewport(ot.copy($)),X.length>0&&Wa(X,F,Y),mt.length>0&&Wa(mt,F,Y),Rt.length>0&&Wa(Rt,F,Y),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Du(C,F,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){let Lt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new qe(1,1,{generateMipmaps:!0,type:Lt?di:$i,minFilter:_i,samples:Math.max(4,oe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let mt=M.state.transmissionRenderTarget[$.id],Rt=$.viewport||ot;mt.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),St=A.getActiveCubeFace(),Ht=A.getActiveMipmapLevel();A.setRenderTarget(mt),A.getClearColor(Z),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),ie&&Et.render(Y);let Yt=A.toneMapping;A.toneMapping=un;let ue=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),De===!0&&et.setGlobalState(A.clippingPlanes,$),Wa(C,Y,$),Bt.updateMultisampleRenderTarget(mt),Bt.updateRenderTargetMipmap(mt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let le=0,$e=F.length;le<$e;le++){let ke=F[le],{object:Ie,geometry:Ei,material:Ct,group:Ui}=ke;if(Ct.side===Be&&Ie.layers.test($.layers)){let ve=Ct.side;Ct.side=yi,Ct.needsUpdate=!0,Nu(Ie,Y,$,Ei,Ct,Ui),Ct.side=ve,Ct.needsUpdate=!0,Lt=!0}}Lt===!0&&(Bt.updateMultisampleRenderTarget(mt),Bt.updateRenderTargetMipmap(mt))}A.setRenderTarget(gt,St,Ht),A.setClearColor(Z,pt),ue!==void 0&&($.viewport=ue),A.toneMapping=Yt}function Wa(C,F,Y){let $=F.isScene===!0?F.overrideMaterial:null;for(let X=0,mt=C.length;X<mt;X++){let Rt=C[X],{object:gt,geometry:St,group:Ht}=Rt,Yt=Rt.material;Yt.allowOverride===!0&&$!==null&&(Yt=$),gt.layers.test(Y.layers)&&Nu(gt,F,Y,St,Yt,Ht)}}function Nu(C,F,Y,$,X,mt){T!==null&&X.isNodeMaterial&&T.setObject(C,X),C.onBeforeRender(A,F,Y,$,X,mt),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(A,F,Y,$,C,mt),X.transparent===!0&&X.side===Be&&X.forceSinglePass===!1?(X.side=yi,X.needsUpdate=!0,A.renderBufferDirect(Y,F,$,X,C,mt),X.side=Es,X.needsUpdate=!0,A.renderBufferDirect(Y,F,$,X,C,mt),X.side=Be):A.renderBufferDirect(Y,F,$,X,C,mt),C.onAfterRender(A,F,Y,$,X,mt)}function Uu(C){let F=0;for(let Y of C)Y.texture!==null&&F++;return F}function qr(C,F,Y){F.isScene!==!0&&(F=qt);let $=It.get(C),X=M.state.lights,mt=M.state.shadowsArray,Rt=X.state.version,gt=it.getParameters(C,X.state,mt,F,Y,M.state.lightProbeGridArray),St=it.getProgramCacheKey(gt),Ht=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?F.environment:null,$.fog=F.fog;let Yt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=z.get(C.envMap||$.environment,Yt),$.envMapRotation=$.environment!==null&&C.envMap===null?F.environmentRotation:C.envMapRotation,Ht===void 0&&(C.addEventListener("dispose",se),Ht=new Map,$.programs=Ht,$.programVariants=new Map);let ue=Ht.get(St);if(ue!==void 0){if($.currentProgram===ue&&$.lightsStateVersion===Rt)return Ou(C,gt),ue}else gt.uniforms=it.getUniforms(C),T!==null&&C.isNodeMaterial&&T.build(C,Y,gt),C.onBeforeCompile(gt,A),ue=it.acquireProgram(gt,St),Ht.set(St,ue),$.uniforms=gt.uniforms;let Lt=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Lt.clippingPlanes=et.uniform),Ou(C,gt),$.needsLights=Xp(C),$.lightsStateVersion=Rt,$.needsLights&&(Lt.ambientLightColor.value=X.state.ambient,Lt.sunLights.value=X.state.sun,Lt.sunLightShadows.value=X.state.sunShadow,Lt.directionalLights.value=X.state.directional,Lt.directionalLightShadows.value=X.state.directionalShadow,Lt.spotLights.value=X.state.spot,Lt.spotLightShadows.value=X.state.spotShadow,Lt.rectAreaLights.value=X.state.rectArea,Lt.ltc_1.value=X.state.rectAreaLTC1,Lt.ltc_2.value=X.state.rectAreaLTC2,Lt.pointLights.value=X.state.point,Lt.pointLightShadows.value=X.state.pointShadow,Lt.hemisphereLights.value=X.state.hemi,Lt.sunShadowMatrix.value=X.state.sunShadowMatrix,Lt.sunShadowCascade.value=X.state.sunShadowCascade,Lt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Lt.spotLightMatrix.value=X.state.spotLightMatrix,Lt.spotLightMap.value=X.state.spotLightMap,Lt.pointShadowMatrix.value=X.state.pointShadowMatrix),$.numLightProbeGrids=Uu(M.state.lightProbeGridArray),$.currentProgram=ue,$.uniformsList=null,ue}function Wp(C,F,Y,$,X){let mt=It.get(C),Rt=mt.currentProgram.id+","+$+","+X,gt=mt.programVariants.get(Rt);return gt===void 0?(gt=qr(C,F,Y),mt.programVariants.set(Rt,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=$,mt.toneMapping=X),gt}function Fu(C){if(C.uniformsList===null){let F=C.currentProgram.getUniforms();C.uniformsList=Cr.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function Ou(C,F){let Y=It.get(C);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function $p(C,F,Y,$,X){F.isScene!==!0&&(F=qt),Bt.resetTextureUnits();let mt=F.fog,Rt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?F.environment:null,gt=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fe.workingColorSpace,St=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ht=z.get($.envMap||Rt,St),Yt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ue=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Lt=!!Y.morphAttributes.position,le=!!Y.morphAttributes.normal,$e=!!Y.morphAttributes.color,ke=un;$.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ke=A.toneMapping);let Ie=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ei=Ie!==void 0?Ie.length:0,Ct=It.get($),Ui=M.state.lights;if(De===!0&&(Di===!0||C!==J)){let Ne=C===J&&$.id===q;et.setState($,C,Ne)}let ve=!1,Ls=!1;$.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==Ui.state.version||X.isBatchedMesh&&Ct.batching===!1||!X.isBatchedMesh&&Ct.batching===!0||X.isBatchedMesh&&Ct.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ct.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ct.instancing===!1||!X.isInstancedMesh&&Ct.instancing===!0||X.isSkinnedMesh&&Ct.skinning===!1||!X.isSkinnedMesh&&Ct.skinning===!0||X.isInstancedMesh&&Ct.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ct.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ct.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ct.instancingMorph===!1&&X.morphTexture!==null||Ct.envMap!==Ht||$.fog===!0&&Ct.fog!==mt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==et.numPlanes||Ct.numIntersection!==et.numIntersection)||Ct.vertexAlphas!==Yt||Ct.vertexTangents!==ue||Ct.morphTargets!==Lt||Ct.morphNormals!==le||Ct.morphColors!==$e||Ct.morphTargetsCount!==Ei||Ct.numLightProbeGrids!==Uu(M.state.lightProbeGridArray)?ve=!0:(Ct.outputColorSpace!==gt||Ct.toneMapping!==ke)&&(Ls=!0):(ve=!0,Ct.__version=$.version);let Ai=Ct.currentProgram;(ve===!0||Ls===!0)&&(Ai=Ls===!0?Wp($,F,X,gt,ke):qr($,F,X),T&&$.isNodeMaterial&&T.onUpdateProgram($,Ai,Ct));let $a=!1,ps=!1,ks=!1,ge=Ai.getUniforms(),ui=Ct.uniforms;if(lt.useProgram(Ai.program)&&($a=!0,ps=!0,ks=!0),$.id!==q&&(q=$.id,ps=!0),$a||J!==C){lt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ge.setValue(U,"projectionMatrix",C.projectionMatrix),ge.setValue(U,"viewMatrix",C.matrixWorldInverse);let ri=ge.map.cameraPosition;ri!==void 0&&ri.setValue(U,Ni.setFromMatrixPosition(C.matrixWorld)),oe.logarithmicDepthBuffer&&ge.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ge.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),J!==C&&(J=C,ps=!0,ks=!0)}if(Ct.needsLights&&(Ui.state.sunShadowMap.length>0&&ge.setValue(U,"sunShadowMap",Ui.state.sunShadowMap,Bt),Ui.state.directionalShadowMap.length>0&&ge.setValue(U,"directionalShadowMap",Ui.state.directionalShadowMap,Bt),Ui.state.spotShadowMap.length>0&&ge.setValue(U,"spotShadowMap",Ui.state.spotShadowMap,Bt),Ui.state.pointShadowMap.length>0&&ge.setValue(U,"pointShadowMap",Ui.state.pointShadowMap,Bt)),X.isSkinnedMesh){ge.setOptional(U,X,"bindMatrix"),ge.setOptional(U,X,"bindMatrixInverse");let Ne=X.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ge.setValue(U,"boneTexture",Ne.boneTexture,Bt))}X.isBatchedMesh&&(ge.setOptional(U,X,"batchingTexture"),ge.setValue(U,"batchingTexture",X._matricesTexture,Bt),ge.setOptional(U,X,"batchingIdTexture"),ge.setValue(U,"batchingIdTexture",X._indirectTexture,Bt),ge.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&ge.setValue(U,"batchingColorTexture",X._colorsTexture,Bt));let vn=Y.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&D.update(X,Y,Ai),(ps||Ct.receiveShadow!==X.receiveShadow)&&(Ct.receiveShadow=X.receiveShadow,ge.setValue(U,"receiveShadow",X.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&F.environment!==null&&(ui.envMapIntensity.value=F.environmentIntensity),ui.dfgLUT!==void 0&&(ui.dfgLUT.value=Mv()),ps){if(ge.setValue(U,"toneMappingExposure",A.toneMappingExposure),Ct.needsLights&&qp(ui,ks),mt&&$.fog===!0&&ht.refreshFogUniforms(ui,mt),ht.refreshMaterialUniforms(ui,$,xt,zt,M.state.transmissionRenderTarget[C.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Ne=b,ri=0;for(let zn of M.state.lightProbeGridArray)zn.texture!==null&&(Ne.textures[ri]=zn.texture,Ne.min[ri]=zn.boundingBox.min,Ne.max[ri]=zn.boundingBox.max,Ne.resolution[ri]=zn.resolution,Ne.intensity[ri]=zn.intensity,ri++);for(let zn in Ne)Ne[zn].length=ri;ui.probesSH.value=Ne.textures,ui.probesMin.value=Ne.min,ui.probesMax.value=Ne.max,ui.probesResolution.value=Ne.resolution,ui.probesIntensity.value=Ne.intensity}Cr.upload(U,Fu(Ct),ui,Bt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Cr.upload(U,Fu(Ct),ui,Bt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ge.setValue(U,"center",X.center),ge.setValue(U,"modelViewMatrix",X.modelViewMatrix),ge.setValue(U,"normalMatrix",X.normalMatrix),ge.setValue(U,"modelMatrix",X.matrixWorld),$.uniformsGroups!==void 0){let Ne=$.uniformsGroups;for(let ri=0,zn=Ne.length;ri<zn;ri++){let Hu=Ne[ri];bt.update(Hu,Ai),bt.bind(Hu,Ai)}}return Ai}function qp(C,F){C.ambientLightColor.needsUpdate=F,C.sunLights.needsUpdate=F,C.sunLightShadows.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function Xp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(C,F,Y){let $=It.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),It.get(C.texture).__webglTexture=F,It.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,F){let Y=It.get(C);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(C,F=0,Y=0){j=C,B=F,G=Y;let $=null,X=!1,mt=!1;if(C){let gt=It.get(C);if(gt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(U.FRAMEBUFFER,gt.__webglFramebuffer),ot.copy(C.viewport),dt.copy(C.scissor),Pt=C.scissorTest,lt.viewport(ot),lt.scissor(dt),lt.setScissorTest(Pt),q=-1;return}else if(gt.__webglFramebuffer===void 0)Bt.setupRenderTarget(C);else if(gt.__hasExternalTextures)Bt.rebindTextures(C,It.get(C.texture).__webglTexture,It.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Yt=C.depthTexture;if(gt.__boundDepthTexture!==Yt){if(Yt!==null&&It.has(Yt)&&(C.width!==Yt.image.width||C.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(C)}}let St=C.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(mt=!0);let Ht=It.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ht[F])?$=Ht[F][Y]:$=Ht[F],X=!0):C.samples>0&&Bt.useMultisampledRTT(C)===!1?$=It.get(C).__webglMultisampledFramebuffer:Array.isArray(Ht)?$=Ht[Y]:$=Ht,ot.copy(C.viewport),dt.copy(C.scissor),Pt=C.scissorTest}else ot.copy($t).multiplyScalar(xt).round(),dt.copy(xe).multiplyScalar(xt).round(),Pt=Ce;if(Y!==0&&($=P),lt.bindFramebuffer(U.FRAMEBUFFER,$)&&lt.drawBuffers(C,$),lt.viewport(ot),lt.scissor(dt),lt.setScissorTest(Pt),X){let gt=It.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,gt.__webglTexture,Y)}else if(mt){let gt=F;for(let St=0;St<C.textures.length;St++){let Ht=It.get(C.textures[St]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+St,Ht.__webglTexture,Y,gt)}}else if(C!==null&&Y!==0){let gt=It.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,Y)}q=-1};function Bu(C){let F=It.get(C);return(F.__readFormat!==C.format||F.__readType!==C.type)&&(F.__readFormat=C.format,F.__readType=C.type,F.__formatReadable=oe.textureFormatReadable(C.format),F.__typeReadable=oe.textureTypeReadable(C.type)),F}this.readRenderTargetPixels=function(C,F,Y,$,X,mt,Rt,gt=0){if(!(C&&C.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=It.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt]),Array.isArray(St)&&(St=St[0]),St){let Ht=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,St);try{let Yt=C.textures[gt],ue=Yt.format,Lt=Yt.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let le=Bu(Yt);if(le.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-$&&Y>=0&&Y<=C.height-X&&U.readPixels(F,Y,$,X,ct.convert(ue),ct.convert(Lt),mt)}finally{lt.bindFramebuffer(U.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(C,F,Y,$,X,mt,Rt,gt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=It.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt]),Array.isArray(St)&&(St=St[0]),St)if(F>=0&&F<=C.width-$&&Y>=0&&Y<=C.height-X){let Ht=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,St);let Yt=C.textures[gt],ue=Yt.format,Lt=Yt.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let le=Bu(Yt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,$e),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),U.readPixels(F,Y,$,X,ct.convert(ue),ct.convert(Lt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(U.READ_FRAMEBUFFER,Ht);let ke=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Kf(U,ke,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,$e),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer($e),U.deleteSync(ke),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,F=null,Y=0){let $=Math.pow(2,-Y),X=Math.floor(C.image.width*$),mt=Math.floor(C.image.height*$),Rt=F!==null?F.x:0,gt=F!==null?F.y:0;Bt.setTexture2D(C,0),lt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Rt,gt,X,mt),lt.unbindTexture()},this.copyTextureToTexture=function(C,F,Y=null,$=null,X=0,mt=0){let Rt,gt,St,Ht,Yt,ue,Lt,le,$e,ke=C.isCompressedTexture?C.mipmaps[mt]:C.image;if(Y!==null)Rt=Y.max.x-Y.min.x,gt=Y.max.y-Y.min.y,St=Y.isBox3?Y.max.z-Y.min.z:1,Ht=Y.min.x,Yt=Y.min.y,ue=Y.isBox3?Y.min.z:0;else{let ge=Math.pow(2,-X);Rt=Math.floor(C.width*ge),gt=Math.floor(C.height*ge),C.isDataArrayTexture?St=ke.depth:C.isData3DTexture?St=Math.floor(ke.depth*ge):St=1,Ht=0,Yt=0,ue=0}$!==null?(Lt=$.x,le=$.y,$e=$.z):(Lt=0,le=0,$e=0);let Ie=ct.convert(F.format),Ei=ct.convert(F.type),Ct;F.isData3DTexture?(Bt.setTexture3D(F,0),Ct=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Bt.setTexture2DArray(F,0),Ct=U.TEXTURE_2D_ARRAY):(Bt.setTexture2D(F,0),Ct=U.TEXTURE_2D),lt.activeTexture(U.TEXTURE0),lt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),lt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),lt.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let Ui=lt.getParameter(U.UNPACK_ROW_LENGTH),ve=lt.getParameter(U.UNPACK_IMAGE_HEIGHT),Ls=lt.getParameter(U.UNPACK_SKIP_PIXELS),Ai=lt.getParameter(U.UNPACK_SKIP_ROWS),$a=lt.getParameter(U.UNPACK_SKIP_IMAGES);lt.pixelStorei(U.UNPACK_ROW_LENGTH,ke.width),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ke.height),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),lt.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,ue);let ps=C.isDataArrayTexture||C.isData3DTexture,ks=F.isDataArrayTexture||F.isData3DTexture;if(C.isDepthTexture){let ge=It.get(C),ui=It.get(F),vn=It.get(ge.__renderTarget),Ne=It.get(ui.__renderTarget);lt.bindFramebuffer(U.READ_FRAMEBUFFER,vn.__webglFramebuffer),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let ri=0;ri<St;ri++)ps&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(C).__webglTexture,X,ue+ri),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(F).__webglTexture,mt,$e+ri)),U.blitFramebuffer(Ht,Yt,Ht+Rt,Yt+gt,Lt,le,Lt+Rt,le+gt,U.DEPTH_BUFFER_BIT,U.NEAREST);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||It.has(C)){let ge=It.get(C),ui=It.get(F);lt.bindFramebuffer(U.READ_FRAMEBUFFER,L),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,N);for(let vn=0;vn<St;vn++)ps?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ge.__webglTexture,X,ue+vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge.__webglTexture,X),ks?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ui.__webglTexture,mt,$e+vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ui.__webglTexture,mt),X!==0?U.blitFramebuffer(Ht,Yt,Ht+Rt,Yt+gt,Lt,le,Lt+Rt,le+gt,U.COLOR_BUFFER_BIT,U.NEAREST):ks?U.copyTexSubImage3D(Ct,mt,Lt,le,$e+vn,Ht,Yt,Rt,gt):U.copyTexSubImage2D(Ct,mt,Lt,le,Ht,Yt,Rt,gt);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ks?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Ct,mt,Lt,le,$e,Rt,gt,St,Ie,Ei,ke.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,mt,Lt,le,$e,ke.width,ke.height,St,Ie,ke.data):U.texSubImage3D(Ct,mt,Lt,le,$e,Rt,gt,St,Ie,Ei,ke):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,Lt,le,Rt,gt,Ie,Ei,ke.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,Lt,le,ke.width,ke.height,Ie,ke.data):U.texSubImage2D(U.TEXTURE_2D,mt,Lt,le,Rt,gt,Ie,Ei,ke);lt.pixelStorei(U.UNPACK_ROW_LENGTH,Ui),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ve),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ls),lt.pixelStorei(U.UNPACK_SKIP_ROWS,Ai),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,$a),mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Ct),lt.unbindTexture()},this.initRenderTarget=function(C){It.get(C).__webglFramebuffer===void 0&&Bt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Bt.setTextureCube(C,0):C.isData3DTexture?Bt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Bt.setTexture2DArray(C,0):Bt.setTexture2D(C,0),lt.unbindTexture()},this.resetState=function(){B=0,G=0,j=null,lt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var _e=Math.PI*2,K=Math.PI/180,V=(r,t,e)=>r<t?t:r>e?e:r,H=(r,t,e)=>r+(t-r)*e,At=(r,t,e)=>(e=V((e-r)/(t-r),0,1),e*e*(3-2*e)),Dt=r=>(r=(r+Math.PI)%_e,r<0&&(r+=_e),r-Math.PI),me=(r,t,e,i)=>r+(t-r)*(1-Math.exp(-e*i)),Ra=(r,t,e,i)=>r+Dt(t-r)*(1-Math.exp(-e*i)),pi=(r,t,e)=>r<t?Math.min(t,r+e):Math.max(t,r-e),Vt=Math.hypot,Nt=r=>Math.sin(r),Ot=r=>-Math.cos(r),Re=(r,t)=>Math.atan2(r,-t),wi=(r,t)=>{if(t<=r[0][0])return r[0][1];for(let e=1;e<r.length;e++)if(t<=r[e][0]){let i=r[e-1],n=r[e];return H(i[1],n[1],(t-i[0])/(n[0]-i[0]))}return r[r.length-1][1]};function ql(r){let t=r>>>0||1,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.r=(i,n)=>i+(n-i)*e(),e.i=i=>Math.floor(e()*i),e.pick=i=>i[Math.floor(e()*i.length)],e.n=()=>(e()+e()+e()-1.5)/1.5,e}function Xl(r,t,e,i,n,s,a,o){let l=e-r,c=i-t,h=a-n,d=o-s,f=r-n,u=t-s,g=l*l+c*c,p=l*h+c*d,m=h*h+d*d,x=l*f+c*u,v=h*f+d*u,_=g*m-p*p,b,w,M=l*d-c*h;if(Math.abs(M)>1e-9){let L=(h*u-d*f)/M,N=(l*u-c*f)/M;if(L>=0&&L<=1&&N>=0&&N<=1){let B=(r+e)/2,G=(t+i)/2,j=(n+a)/2,q=(s+o)/2,J=j-B,ot=q-G,dt=Math.hypot(J,ot)||1;return[0,J/dt,ot/dt,L,N]}}b=_>1e-9?V((p*v-m*x)/_,0,1):0,w=m>1e-9?(p*b+v)/m:0,w<0?(w=0,b=V(-x/g,0,1)):w>1&&(w=1,b=V((p-x)/g,0,1));let y=r+l*b,S=t+c*b,E=n+h*w,A=s+d*w,I=E-y,T=A-S,P=Math.hypot(I,T);return P<1e-6?[0,1,0,b,w]:[P,I/P,T/P,b,w]}var Zs=r=>{r=Math.max(0,r);let t=Math.floor(r/60),e=Math.floor(r%60);return t+":"+String(e).padStart(2,"0")},rs=r=>{r=Math.max(0,r);let t=Math.floor(r/60),e=r-t*60;return t+":"+e.toFixed(1).padStart(4,"0").replace(".",",")};var ci=62,Zl=r=>r-ci,jl=r=>[[0,r,"1"],[-.5*Zl(r),ci+Zl(r)/2,"2"],[0,ci,"3"]],Ca=r=>[.3*r,ci+.8*Zl(r),0],Yl=r=>[[0,r,"1"],[-50,r-7,"1a"]],iu=[[24,ci+4,"2s"],[-24,ci+4,"2p"]],kd=r=>[.34*r,ci+16,180],nu=r=>[[.2*r,r,"1"],[-.4*r,ci+.8*Zl(r),"2"]],Dd={haromszog:{n:"Háromszögpálya",d:"Cirkálás az 1-es bójáig, két raum szakasz a szárnybóján (2) át, majd cirkálva a befutó.",marks:jl,route:[0,1,2],fin:Ca},olimpiai:{n:"Olimpiai háromszög",d:"Egy háromszög, utána egy fel-le kör – a klasszikus olimpiai pálya.",marks:jl,route:[0,1,2,0,2],fin:Ca},ketharomszog:{n:"Dupla háromszögpálya",d:"Két teljes kör a háromszögön: minden körben cirkálás és két raum szakasz.",marks:jl,route:[0,1,2,0,1,2],fin:Ca},haromfel:{n:"Háromszög – fel-le – háromszög",d:"A leghosszabb klasszikus pálya: háromszög, fel-le kör, újabb háromszög.",marks:jl,route:[0,1,2,0,2,0,1,2],fin:Ca},felle:{n:"Fel-le pálya kapuval",d:"Az 1-es bója után az 1a terelőbóját is meg kell kerülni, alul a kapun kell átmenni. Befutó hátszélben.",marks:r=>[...Yl(r),...iu],route:[0,1,["G",2,3],0,1],fin:kd},felle3:{n:"Fel-le pálya, három kör",d:"Háromszor fel a szélbe, terelőbója, kétszer kapu. Befutó hátszélben.",marks:r=>[...Yl(r),...iu],route:[0,1,["G",2,3],0,1,["G",2,3],0,1],fin:kd},felleb:{n:"Fel-le pálya alsó bójával",d:"Két kör az 1-es bója, az 1a terelőbója és a 2-es alsó bója körül, befutó cirkálva.",marks:r=>[...Yl(r),[0,ci,"2"]],route:[0,1,2,0,1,2],fin:Ca},feller:{n:"Fel-le pálya raum befutóval",d:"Két kör terelőbójával és kapuval, az utolsó alsó bója után gyors raum szakasz a célig.",marks:r=>[...Yl(r),...iu],route:[0,1,["G",2,3],0,1,3],fin:r=>[.36*r,ci+10,90]},trapez:{n:"Trapézpálya",d:"Cirkálás, raum, hátszél, végül raum befutó: minden szakaszon más vitorlaállás kell.",marks:r=>[...nu(r),[-.4*r,ci,"3"]],route:[0,1,2],fin:r=>[.06*r,ci+16,90]},trapezk:{n:"Trapézpálya, külső kör",d:"Az 1-es és a 2-es bója után a külső fel-le kör következik a 3-as kapun át, befutó raumban.",marks:r=>[...nu(r),[-.4*r+24,ci+4,"3s"],[-.4*r-24,ci+4,"3p"]],route:[0,1,["G",2,3],1,3],fin:r=>[.08*r,ci+18,90]},trapezb:{n:"Trapézpálya, belső kör",d:"Először a belső fel-le kör a 4-es kapun át, azután a raum szakasz a 2-esig, hátszél a 3-asig, befutó raumban.",marks:r=>[...nu(r),[-.4*r,ci,"3"],[.2*r+24,ci+4,"4s"],[.2*r-24,ci+4,"4p"]],route:[0,["G",3,4],0,1,2],fin:r=>[-.02*r,ci+16,90]}},nn=[{id:"02",n:"Zamárdi",sub:"hajnal",ty:"haromszog",U:240,kn:9,sh:4,g:1,ax:10,tod:[6,8],sky:"fatyol",tip:"Gyenge, egyenletes szél a Kőhegy alatt – ideális bemelegítés."},{id:"08",n:"Balatonfüred",sub:"délelőtt",ty:"trapez",U:265,kn:11,sh:5,g:1,ax:-14,tod:[9.5,11.5],sky:"gomoly",tip:"A trapéz minden oldalán más vitorlaállás kell. A raum szakaszon húzd fel a spinakkert!"},{id:"01",n:"Tihany",sub:"aranyóra",ty:"olimpiai",U:235,kn:12,sh:6,g:2,ax:0,tod:[17.7,19.4],sky:"fatyol",tip:"A sötétebb vízfoltokban erősebb a szél – érdemes beléjük menni."},{id:"05",n:"Balatonboglár",sub:"este",ty:"felle",U:235,kn:12,sh:6,g:1,ax:18,tod:[19.2,20.7],sky:"este",tip:"A felső bójánál a balcsapáson érkezők nem kapnak elsőbbséget: nézd, ki van jobbcsapáson!"},{id:"03",n:"Badacsony",sub:"délután",ty:"trapezk",U:255,kn:14,sh:7,g:2,ax:-8,tod:[15,17.6],sky:"gomoly",tip:"A 2-es bóját kétszer kell megkerülni, köztük a kapu bármelyik oldala jó."},{id:"04",n:"Siófok",sub:"éjszaka",ty:"haromszog",U:265,kn:11,sh:6,g:1,ax:12,tod:[21.6,23],sky:"csillag",tip:"Éjszakai futam a kikötő előtt: a bóják villognak."},{id:"06",n:"Szigliget",sub:"párás reggel",ty:"felleb",U:225,kn:8,sh:11,g:2,ax:6,tod:[6.4,8.4],sky:"para",tip:"Gyenge, forgolódó szél – figyeld a szélműszert!"},{id:"12",n:"Csopak",sub:"nappal",ty:"trapezb",U:260,kn:14,sh:7,g:2,ax:-20,tod:[11,13],sky:"gomoly",tip:"Először a belső kört kell megtenni, csak utána jön a 2-es bója."},{id:"13",n:"Keszthely",sub:"naplemente",ty:"feller",U:230,kn:12,sh:7,g:2,ax:15,tod:[18.6,20.3],sky:"este",tip:"Az utolsó alsó bója után rövid, gyors raum szakasz visz a célba."},{id:"10",n:"Fonyód",sub:"nappal",ty:"ketharomszog",U:240,kn:14,sh:8,g:2,ax:0,tod:[13,15.2],sky:"fatyol",tip:"Két kör a háromszögön: a szárnybójánál halzolni kell."},{id:"15",n:"Révfülöp",sub:"alkony",ty:"olimpiai",U:245,kn:12,sh:8,g:2,ax:-10,tod:[19,20.6],sky:"este",tip:"A háromszög után egy teljes fel-le kör jön, csak azután a befutó."},{id:"09",n:"Szántódi rév",sub:"zápor után",ty:"trapezk",U:270,kn:16,sh:8,g:3,ax:24,tod:[16.2,18.2],sky:"zapor",tip:"Friss, pöffös szél a zápor után."},{id:"16",n:"Balatonföldvár",sub:"éjszaka",ty:"felle",U:245,kn:13,sh:8,g:2,ax:-12,tod:[21.8,23.2],sky:"csillag",tip:"Éjszakai fel-le pálya a völgyhíd fényei alatt."},{id:"07",n:"Tanúhegyek",sub:"viharos fények",ty:"ketharomszog",U:250,kn:18,sh:10,g:3,ax:8,tod:[14,16.4],sky:"zapor",tip:"Erős, pöffös szél a Szent György-hegy és a Gulács előtt."},{id:"17",n:"Balatonlelle",sub:"este",ty:"feller",U:240,kn:13,sh:8,g:2,ax:5,tod:[20.2,21.8],sky:"este",tip:"Esti fel-le pálya a nyári ünnep fényeinél."},{id:"18",n:"Balatongyörök",sub:"alkony",ty:"haromfel",U:225,kn:14,sh:9,g:2,ax:-16,tod:[18.9,20.6],sky:"este",tip:"Hosszú pálya a Szépkilátó alatt: nyolc kerülés, oszd be a kockázatot!"},{id:"14",n:"Balatonalmádi",sub:"holdfény",ty:"felleb",U:245,kn:15,sh:9,g:3,ax:14,tod:[22,23.5],sky:"csillag",tip:"Holdfényes fel-le pálya az Óvári-kilátó alatt."},{id:"20",n:"Vonyarcvashegy",sub:"naplemente",ty:"trapezb",U:270,kn:16,sh:10,g:3,ax:-6,tod:[18.3,20.2],sky:"gomoly",tip:"Trapézpálya a Szent Mihály-kápolna alatt, erősödő széllel."},{id:"11",n:"Balatonkenese",sub:"vihar előtt",ty:"felle3",U:235,kn:22,sh:12,g:4,ax:10,tod:[16.5,18.4],sky:"vihar",tip:"Viharos szél! A hajó nagyon gyors, de a pöffök erősek."},{id:"19",n:"Balatonvilágos",sub:"döntő – éjszaka",ty:"haromfel",U:245,kn:17,sh:11,g:3,ax:0,tod:[20.6,22.6],sky:"csillag",tip:"A nagydöntő: a leghosszabb pálya, erős szél a magaspart alatt."}];nn.forEach((r,t)=>{r.i=t,r.t=Dd[r.ty],r.nr=Dd[r.ty].route.length});function Kl(r,t){let e=r.t,i=r.U,n=r.ax*K,s=Math.cos(n),a=Math.sin(n),o=(T,P)=>[T*s+P*a,T*a-P*s],l=e.marks(i).map((T,P)=>{let L=o(T[0],T[1]);return{i:P,x:L[0],z:L[1],n:T[2],k:"kerulo"}}),c=Math.max(66,t*5.7+12),h=o(-c/2,0),d=o(c/2,0),f=e.fin(i),u=19,g=f[2]*K,p=o(f[0],f[1]),m=Math.sin(n+g),x=-Math.cos(n+g),v=[p[0]+x*u,p[1]-m*u],_=[p[0]-x*u,p[1]+m*u],b={P:r,T:e,U:i,ax:n,marks:l,L:c,W:o,wdir:n,start:{a:{x:h[0],z:h[1]},b:{x:d[0],z:d[1]},dx:Math.sin(n),dz:-Math.cos(n)},finish:{a:{x:v[0],z:v[1]},b:{x:_[0],z:_[1]},dx:m,dz:x,dir:f[2],up:f[2]===0}},w=e.route.map(T=>T[0]==="G"?{gate:[l[T[1]],l[T[2]]],x:(l[T[1]].x+l[T[2]].x)/2,z:(l[T[1]].z+l[T[2]].z)/2}:{m:l[T],x:l[T].x,z:l[T].z,s:1}),M={x:(b.finish.a.x+b.finish.b.x)/2,z:(b.finish.a.z+b.finish.b.z)/2};w.push({fin:!0,x:M.x,z:M.z});let y={x:0,z:0};w.forEach((T,P)=>{let L=w[P+1];T.i=P,T.px=y.x,T.pz=y.z;let N=T.x-y.x,B=T.z-y.z,G=Math.hypot(N,B);if(N/=G,B/=G,T.len=G,T.d1=[N,B],L){let j=L.x-T.x,q=L.z-T.z,J=Math.hypot(j,q);j/=J,q/=J,T.d2=[j,q],T.turn=Dt(Re(j,q)-Re(N,B))}T.m&&(T.n1=[-B*T.s,N*T.s],T.n2=[-T.d2[1]*T.s,T.d2[0]*T.s],T.turnOk=T.s>0?-T.turn:T.turn,T.turnOk<-15*K&&(T.turnOk+=2*Math.PI),T.pass=!1),T.h=Re(N,B),T.twa=Math.abs(Dt(n-T.h)),y=T}),b.route=w,b.rounds=e.route.length;let S=1e9,E=-1e9,A=1e9,I=-1e9;for(let T of[...l,b.start.a,b.start.b,b.finish.a,b.finish.b])S=Math.min(S,T.x),E=Math.max(E,T.x),A=Math.min(A,T.z),I=Math.max(I,T.z);return b.box=[S-40,A-40,E+40,I+60],b.cx=(S+E)/2,b.cz=(A+I)/2,b.rad=Math.hypot(E-S,I-A)/2+60,b.lenTot=w.reduce((T,P)=>T+P.len,0),b}var Jl=class{constructor(t){this.o=t;let e=this.r=ql(t.seed||7);this.t=e.r(0,60),this.kn=t.kn,this.d0=t.dir,this.sh=t.sh,this.T1=e.r(62,96),this.T2=e.r(24,39),this.p1=e.r(0,_e),this.p2=e.r(0,_e),this.T3=e.r(41,58),this.p3=e.r(0,_e),this.dir=t.dir,this.spd=t.kn,this.cells=[];let i=Math.round(H(7,15,V(t.gust/4,0,1)));this.amp=H(.2,.46,V(t.gust/4,0,1));for(let n=0;n<i;n++){let s={};this.spawn(s,n),s.age=e.r(0,s.life*.8);let a=this.spd*.514*.9*s.age*.8;s.x-=Nt(this.d0)*a*0,this.cells.push(s)}this.step(0)}spawn(t,e){let i=this.r,[n,s,a,o]=this.o.box,l=50;t.x=i.r(n-l,a+l),t.z=i.r(s-l,o+l),t.lull=e!=null?e%3===2:i()<.34,t.s=t.lull?-this.amp*i.r(.55,.95):this.amp*i.r(.6,1.15),t.ra=i.r(30,62)*(t.lull?1.15:1),t.rb=t.ra*i.r(1.15,1.9),t.life=i.r(34,74),t.age=0,t.k=0,t.fan=i.r(5,11)*K,t.v=i.r(.72,.95),t.sd=i.r(0,100)}clock(){let t=this.t;this.dir=this.d0+this.sh*(.72*Math.sin(t*_e/this.T1+this.p1)+.34*Math.sin(t*_e/this.T2+this.p2)),this.spd=this.kn*(1+.07*Math.sin(t*_e/this.T3+this.p3)+.035*Math.sin(t*_e/17+this.p1))}step(t){this.t+=t,this.clock();let e=-Nt(this.dir)*this.spd*.514*1.05,i=-Ot(this.dir)*this.spd*.514*1.05;for(let n of this.cells)n.age+=t,n.x+=e*n.v*t,n.z+=i*n.v*t,n.k=V(n.age/7,0,1)*V((n.life-n.age)/9,0,1),n.age>=n.life&&this.spawn(n),n.fxd=Nt(this.dir),n.fzd=Ot(this.dir);if(t&&this.shadows)for(let n of this.shadows)n.k=1}at(t,e,i){i=i||{};let n=0,s=0;for(let a of this.cells){if(a.k<.01)continue;let o=t-a.x,l=e-a.z,c=o*a.fxd+l*a.fzd,h=-o*a.fzd+l*a.fxd,d=h*h/(a.ra*a.ra)+c*c/(a.rb*a.rb);if(d>6)continue;let f=Math.exp(-d*1.15)*a.k;n+=a.s*f,a.s>0&&(s+=a.fan*V(-h/a.ra,-1.2,1.2)*f)}return i.g=V(n/.5,-1,1),i.s=Math.max(2.5,this.spd*(1+n)),i.d=this.dir+s,i}};function Nd(r,t,e){let i=1,n=Nt(e.dir),s=Ot(e.dir);for(let a of t){if(a===r||a.fin&&a.gone)continue;let o=r.x-a.x,l=r.z-a.z,c=-(o*n+l*s);if(c<2||c>44)continue;let h=Math.abs(-o*s+l*n),d=2.6+c*.16;h>d*1.8||(i=Math.min(i,1-.34*Math.exp(-(h*h)/(d*d)*1.4)*Math.pow(V(1-c/46,0,1),.6)))}return i}var kr=[.45,.95,1.5,2.15,2.9,3.8,4.8,6,7.4],as=kr.length,Lr=[0,-6,6,-12,12,-20,20,-30,30,-42,42,-57,57,-76,76].map(r=>r*K),fn={x:new Float64Array(as),z:new Float64Array(as),h:new Float64Array(as)};function Ud(r,t,e){let i=t.ai,n=r.t;if(t.fin){wv(r,t,e);return}if(r.lv==="v"&&t.pen>0&&n>0){if(!t.spin&&n>(i.penAt||0)){let a=1e9;for(let c of r.boats){if(c===t||c.gone)continue;let h=r.cpa(t,c);a=Math.min(a,Vt(c.x-t.x,c.z-t.z)*.8,h.t<7?h.d+4+h.t*.4:99)}let o=1e9;for(let c of r.obst)o=Math.min(o,Vt(c.x-t.x,c.z-t.z));let l=n-i.penAt;a>15-l*.3&&o>17-l*.3&&(t.spin=t.twa>0?-1:1,Math.abs(t.twa)>95*K&&(t.spin*=-1),t.acc=0,r.say("penStart",{b:t}))}if(t.spin){t.rudT=t.spin,t.easeT=.42,t.spT=0,i.cmd=t.h;return}}i.next-=e,(i.next<=0||i.cmd==null)&&(i.dt=.15,i.next=.13+r.r()*.04,Rv(r,t));let s=Dt(i.cmd-t.h);t.rudT=V(s*2.7-t.w*.85,-1,1),t.easeT=i.ease||0,!t.started||t.ocs?t.spT=0:r.spinSet(t,null)}function wv(r,t,e){let i=t.ai,n=r.C;if(!i.park){let o=(t.x-n.cx)*Math.cos(n.ax)+(t.z-n.cz)*Math.sin(n.ax)>=0?1:-1,l=t.fin,c=n.W(o*(n.U*.62+46+l%3*15),n.U*(.25+.085*l));i.park=c}Vt(i.park[0]-t.x,i.park[1]-t.z)<16&&(t.gone=!0);let a=Re(i.park[0]-t.x,i.park[1]-t.z);if(Math.abs(Dt(a-t.twd))<Se&&(a=t.twd+(Dt(a-t.twd)>=0?Se:-Se)),t.gone&&(a=t.twd-62*K),i.next-=e,i.next<=0){i.next=.2,Fd(r,t);let o=au(r,t,a,0);i.cmd=o}t.rudT=V(Dt(i.cmd-t.h)*2.4-t.w*.8,-1,1),t.easeT=t.gone?.97:.3,t.spT=0}function Fd(r,t){let e=t._near||(t._near=[]);e.length=0;let i=r.t,n=t.ai;for(let s of r.boats){if(s===t||s.gone)continue;let a=s.x-t.x,o=s.z-t.z,l=Vt(a,o);if(l>62)continue;let c=(Nt(t.h)*t.v-Nt(s.h)*s.v)*a+(Ot(t.h)*t.v-Ot(s.h)*s.v)*o;if(l>20&&c<0||n.blind&&n.blind.o===s&&n.blind.t>i&&l>7)continue;let h=s._p;if(!h||h.t!==i){h=s._p=s._p||{x:new Float64Array(as),z:new Float64Array(as),h:new Float64Array(as)},h.t=i;let f=s.me&&!s.auto?s.h+V(s.w,-.8,.8)*.9:s.spin?s.h+s.spin*1.6:s.ai.cmd==null?s.h:s.ai.cmd;Od(s,f,Math.max(0,s.v),h)}let d=r.role(t,s);e.push({o:s,d:l,give:d[0]===t||!!s.spin||s.ocs,r:s.spin?21:d[1],q:h})}return e}function Od(r,t,e,i){let n=Dt(t-r.h),s=r.x,a=r.z,o=0;for(let l=0;l<as;l++){let c=kr[l],h=(c+o)/2,d=r.h+V(n,-.6*h,.6*h);s+=Nt(d)*e*(c-o),a+=Ot(d)*e*(c-o),i.x[l]=s,i.z[l]=a,i.h[l]=r.h+V(n,-.6*c,.6*c),o=c}}var Ql=2.05,Sv=1.62;function Tv(r,t,e,i,n,s){let a=Nt(e)*Ql,o=Ot(e)*Ql,l=Nt(s)*Ql,c=Ot(s)*Ql,h=i-r,d=n-t,f=Vt(h+l-a,d+c-o);return f=Math.min(f,Vt(h+l+a,d+c+o),Vt(h-l-a,d-c-o),Vt(h-l+a,d-c+o)),f-Sv*2}var ru=null;function Pa(r,t,e,i,n){let s=t.tws,a=Math.abs(Dt(t.twd-e)),o=Math.max(1.2,H(Math.max(0,t.v),ou(s,a,t.sp>.5)*t.spd,.5))*(1-.6*i);Od(t,e,o,fn);let l=0,c=0;ru=null;for(let h of t._near){let d=h.give||n,f=d?7.4:3.5,u=h.o.spin?5.5:d?h.r===11||h.r===18?1.9:3:1.35,g=0;for(let p=0;p<as&&kr[p]<=f;p++){let m=Tv(fn.x[p],fn.z[p],fn.h[p],h.q.x[p],h.q.z[p],h.q.h[p]);if(m<u){let x=(u-m)/u;g+=x*x*(1.2-kr[p]/9)*26}}h.o.gone&&(g*=1.2),g>c&&(c=g,ru=h),l+=g}for(let h of r.obst){if(Vt(h.x-t.x,h.z-t.z)>40)continue;let f=h.k==="kerulo"?2.95:2.4;for(let u=0;u<7;u++){let g=fn.x[u],p=fn.z[u],m=Math.min(Vt(h.x-g,h.z-p),Vt(h.x-g-Nt(fn.h[u])*3,h.z-p-Ot(fn.h[u])*3),Vt(h.x-g+Nt(fn.h[u])*2.6,h.z-p+Ot(fn.h[u])*2.6));m<f&&(l+=(f-m)/f*30*(1.1-kr[u]/7))}}for(let h of r.cb)if(Vt(h.x-t.x,h.z-t.z)<55)for(let f=0;f<as;f++)for(let u=-1;u<=1;u++){let g=Vt(h.x+Nt(h.h)*4.6*u-fn.x[f],h.z+Ot(h.h)*4.6*u-fn.z[f]);g<6.8&&(l+=(6.8-g)*14*(1.12-kr[f]/9))}return l}function au(r,t,e,i){let n=t.ai,s=r.t,a=Dt(e-t.twd),o=1e9,l=e,c=0,h=0;n.es=0;let d=Pa(r,t,e,i),f=ru;if(h=d,d<.02)return n.off=0,n.evade=null,n.evT=0,e;for(let u=0;u<Lr.length;u++){let g=e+Lr[u],p=Math.abs(Dt(g-t.twd)),m=u?Pa(r,t,g,i):d;p<37*K&&(m+=14+(37*K-p)*40);let x=Math.abs(Lr[u])/K;m+=x*.075+x*x*.0011,n.off&&Math.sign(Lr[u])===Math.sign(n.off)&&(m-=.5),Math.abs(Lr[u]-n.off)<.02&&(m-=.35),m<o&&(o=m,l=g,c=Lr[u])}if(o>2.4)for(let u of[0,-18*K,18*K,-44*K,44*K]){let g=e+u;if(Math.abs(Dt(g-t.twd))<37*K)continue;let p=Pa(r,t,g,.85)+3+Math.abs(u)*2;p<o&&(o=p,l=g,c=u,n.es=.85)}if(Math.abs(a)<62*K&&s-t.tackT>5&&s-t.gybeT>4&&!t.tacking){let u=t.twd+(t.side>0?Se:-Se),g=Pa(r,t,u,i,!0)*1.6+4.6;g<o&&(o=g,l=u,c=0,n.tackH=t.side,n.hold=s+4.5)}return n.off=c,f&&!f.give&&(Math.abs(c)>11*K||n.es)&&!f.o.fin?(n.evade!==f.o&&(n.evade=f.o,n.evT=0),n.evT+=n.dt):(n.evade=null,n.evT=0),f&&f.give&&(n.blT||0)<s&&(n.blT=s+9,r.r()<(1-t.sk)*.3&&(n.blind={o:f.o,t:s+3.2})),l}function Ev(r,t,e){let i=t*Math.sin(r),n=t*Math.cos(r);return[(n/Math.cos(e)-i/Math.sin(e))/2,(n/Math.cos(e)+i/Math.sin(e))/2]}var Dr={},Nr={};function su(r,t,e,i,n){let s=t.ai,a=r.t,o=Dt(e-t.twd),[l,c]=Ev(o,i,Se),h=t.side>0?l:c,d=t.side>0?c:l,f=t.twd-Se,u=t.twd+Se,g=t.side;if(s.hold>a)return g>0?f:u;let p=a-t.tackT,m=!1,x=1.5+s.err;if(h<x&&d>7)m=p>2.2;else if(p>8&&d>Math.max(18,.16*i)&&h>0){let v=Dt(t.twd-r.C.ax)/K*t.side,_=-1.75;_+=-v*.23,r.W.at(t.x+Nt(f)*48,t.z+Ot(f)*48,Dr),r.W.at(t.x+Nt(u)*48,t.z+Ot(u)*48,Nr),_+=(t.side>0?Nr.s-Dr.s:Dr.s-Nr.s)/r.W.spd*3.2,t.dirty<.87&&(_+=1.5),p<15&&(_-=(15-p)*.16),h<.2*(h+d)&&(_+=.7);let b=((t.x-r.C.cx)*Math.cos(r.C.ax)+(t.z-r.C.cz)*Math.sin(r.C.ax))/r.C.U,w=s.pref*.34*V(i/170,0,1);_+=(t.side>0?w-b:b-w)*2.1,_+=(r.r()-.5)*.8*(1.4-t.sk),m=_>0}if(m&&Math.abs(t.twa)<75*K){let v=g>0?u:f;Pa(r,t,v,0,!0)<.5||h<-18?(g=-g,s.hold=a+3.6,s.err=r.r.r(-.5,1.5)+(1-t.sk)*r.r.r(-3,7)):s.wait=a}return g>0?f:u}function Av(r,t,e,i){let n=t.ai,s=r.t,a=t.twd+Math.PI,o=Dt(e-a),l=Math.PI-Ur;if(i<34)return e;let c=i*Math.sin(o),h=i*Math.cos(o),d=(h/Math.cos(l)-c/Math.sin(l))/2,f=(h/Math.cos(l)+c/Math.sin(l))/2,u=a-l,g=a+l,p=n.run||(Math.abs(Dt(t.h-u))<Math.abs(Dt(t.h-g))?-1:1),m=p<0?d:f,x=p<0?f:d,v=s-(n.runT||-99);return m<1&&x>5&&v>2?(p=-p,n.runT=s):v>13&&x>30&&m>12&&(r.W.at(t.x+Nt(u)*45,t.z+Ot(u)*45,Dr),r.W.at(t.x+Nt(g)*45,t.z+Ot(g)*45,Nr),(p<0?Nr.s-Dr.s:Dr.s-Nr.s)/r.W.spd*3+(t.dirty<.88?1.4:0)-1.5+(r.r()-.5)*.8>0&&(p=-p,n.runT=s)),n.run=p,p<0?u:g}function Rv(r,t){let e=t.ai,i=r.C,n=r.t;Fd(r,t);let s,a=0;if(!t.started){let u=-r.lineV(t,4),g=u/Math.cos(Se),p=ou(t.tws,Se,!1)*t.spd,m=(Math.max(0,g)+(p-Math.max(0,t.v))*2.2)/p,x=t.x*Math.cos(i.ax)+t.z*Math.sin(i.ax);if(n<0){let v=-n+e.late*.55-m;s=t.twd-Se;let _=x-Math.tan(Se)*Math.max(0,u),b=e.slot-_;s+=V(b*.014,-.42,.07),v>.25&&(a=V(v/2.4,0,1)),u<1.2&&(s=t.twd-80*K,a=1),u<8&&n<-2.5&&(a=1),t.v<.9&&a>.6&&(a=.62)}else if(t.ocs){let v=i.start,_=Re(-v.dx,-v.dz);s=_-.35*t.side,a=0,u>-6&&(s=_)}else{let v=i.L*i.L,_=i.start,b=V(((t.x-_.a.x)*(_.b.x-_.a.x)+(t.z-_.a.z)*(_.b.z-_.a.z))/v,.1,.9),w=H(_.a.x,_.b.x,b)+_.dx*6,M=H(_.a.z,_.b.z,b)+_.dz*6,y=Re(w-t.x,M-t.z);s=Math.abs(Dt(y-t.twd))<Se?su(r,t,y,Vt(w-t.x,M-t.z),null):y}e.cmd=au(r,t,s,a),e.ease=Math.max(a,e.es);return}let o=i.route[t.leg];if(!o){e.cmd=t.h;return}o.gate&&e.gate==null&&(e.gate=r.r()<.5?.3:.7),o.gate||(e.gate=null);let l=e.rr;if(o.m){let u=Vt(o.x-t.x,o.z-t.z);if(u<46){let g=0;for(let p of t._near)p.o.leg===t.leg&&p.give&&Vt(o.x-p.o.x,o.z-p.o.z)<u+1.5&&g++;e.rrx=H(e.rrx||0,Math.min(3,g)*3.1,.12)}else e.rrx=0;l+=e.rrx}let c=lu(r,t,o,l),h=c.h!=null?c.h:Re(c.x-t.x,c.z-t.z),d=Math.max(3,Vt(c.x-t.x,c.z-t.z)),f=Math.abs(Dt(h-t.twd));if(c.arc)if(f<Se)if(t.st===1){let u=Dt(h-t.twd)<0?1:-1;s=Math.abs(t.twa)<90*K||n-t.tackT<4?t.twd-t.side*Se:t.twd-u*Se,(t.x-o.x)*o.d2[0]+(t.z-o.z)*o.d2[1]<0&&Vt(t.x-o.x,t.z-o.z)>l*1.9&&n-t.tackT>3&&(s=t.twd+t.side*Se)}else s=su(r,t,Re(o.x+o.n1[0]*l-t.x+o.d1[0]*3,o.z+o.n1[1]*l-t.z+o.d1[1]*3),Math.max(4,Vt(o.x+o.n1[0]*l-t.x,o.z+o.n1[1]*l-t.z)),o);else s=h;else f<Se?s=su(r,t,h,d,o):f>Ur?s=Av(r,t,h,d):(s=h+(f<100*K?2.6*K*-t.side*-1:0),e.run=0);e.cmd=au(r,t,s,0),e.ease=e.es}var Hd=[[0,-.12],[20,0],[28,.16],[34,.42],[39,.68],[43,.81],[48,.87],[58,.93],[75,.98],[92,1],[112,1],[130,.93],[150,.8],[166,.71],[180,.66]],Vd=[[70,.5],[84,.8],[95,1],[106,1.09],[120,1.16],[136,1.15],[150,1.07],[165,.97],[180,.87]],Se=44*K,Ur=157*K,Gd=r=>7*Math.pow(V(r,3,30)/12,.52),Ia=1.03,tc=8.1,Fr=1.18,cu=24,ou=(r,t,e)=>Gd(r)*Math.max(wi(Hd,t/K),e?wi(Vd,t/K):0),hu=class{constructor(t,e){Object.assign(this,{i:t,n:"",me:!1,sk:1,spd:1,x:0,z:0,h:0,v:0,w:0,rud:0,rudT:0,ease:0,easeT:0,heel:0,bx:0,bz:0,tws:10,twd:0,twa:1,awa:1,aws:10,g:0,side:1,boom:.2,sp:0,spT:0,spH:0,leg:0,st:0,started:!1,ocs:!1,fin:0,pl:0,pen:0,pens:[],acc:0,accT:0,spin:0,tacking:0,tackT:-99,gybeT:-99,hist:[],hitT:-99,dirty:1,dist:0,vis:{}},e||{}),this.ai={des:0,off:0,next:0,side:0,lane:0,err:0,mode:""}}},ec=class{constructor(t){this.o=t,this.P=t.place,this.lv=t.level||"sz";let e=t.boats.length;this.C=Kl(t.place,e),this.r=ql((t.seed||1)*7919+t.place.i*131);let i=this.C,n=t.place;this.W=new Jl({kn:n.kn,dir:i.ax,sh:n.sh*K,gust:n.g,box:i.box,seed:(t.seed||1)*31+n.i}),this.t=-(t.prep||30),this.prep=t.prep||30,this.ev=[],this.nf=0,this.zone=new Map,this.cool=new Map,this.over=!1,this.first=0,this.log=[],this.marks=i.marks.map(h=>({...h,ox:h.x,oz:h.z,vx:0,vz:0,hit:0})),this.sm=[{...i.start.a,ox:i.start.a.x,oz:i.start.a.z,vx:0,vz:0,hit:0,k:"rajt"},{...i.finish.a,ox:i.finish.a.x,oz:i.finish.a.z,vx:0,vz:0,hit:0,k:"cel"}],i.route.forEach(h=>{h.m&&(h.mk=this.marks[h.m.i]),h.gate&&(h.gk=h.gate.map(d=>this.marks[d.i]))});let s=Math.cos(i.ax),a=Math.sin(i.ax);this.rc={x:i.start.b.x+s*3.6,z:i.start.b.z+a*3.6,h:i.ax,L:5.6,r:2.2};{let h=i.finish,d=Vt(h.b.x-h.a.x,h.b.z-h.a.z),f=(h.b.x-h.a.x)/d,u=(h.b.z-h.a.z)/d,g=Math.abs(f*Nt(i.ax)+u*Ot(i.ax)),p=H(4.6,8.5,g);this.fc={x:h.b.x+f*p,z:h.b.z+u*p,h:i.ax,L:5.6,r:2.2}}this.cb=[this.rc,this.fc],this.obst=[...this.marks,...this.sm];let o=[];for(let h=0;h<e;h++)o.push(-i.L/2+9+(i.L-18)*(h+.5)/e);let l=t.boats.findIndex(h=>h.me),c=[...Array(e).keys()].filter(h=>h!==l);for(let h=c.length-1;h>0;h--){let d=this.r.i(h+1);[c[h],c[d]]=[c[d],c[h]]}l>=0&&c.splice(Math.round(e*.58),0,l),this.boats=t.boats.map((h,d)=>new hu(d,h)),c.forEach((h,d)=>{let f=this.boats[h],u=f.ai,g=i.ax-Se,p=(d%2?78:96)+this.r.r(-4,4),m=o[d]+Math.sin(Se)*p,x=-Math.cos(Se)*p,v=i.W(m,x);u.slot=o[d],u.late=this.r.r(.15,.5)+(1-f.sk)*this.r.r(.4,2.2),f.x=v[0],f.z=v[1],f.h=g,f.v=2.6,f.twa=Se,f.side=1,u.des=g,u.pref=this.r.pick([-1,-.4,.2,.7,1])*this.r.r(.4,1),u.rr=5.5+this.r.r(0,1.5),u.next=this.r.r(0,.15),u.seed=this.r.r(0,100),u.bold=this.r()}),this.me=l>=0?this.boats[l]:null,this._w={};for(let h of this.boats)this.wind(h,0)}say(t,e){let i=Object.assign({k:t,t:this.t},e);return this.ev.push(i),i}wind(t,e){let i=this.W.at(t.x,t.z,this._w),n=Nd(t,this.boats,this.W);t.dirty=e?me(t.dirty,n,2.2,e):n,t.g=i.g,t.tws=i.s*t.dirty,t.twd=i.d}step(t,e){if(this.over)return;let i=this.C;this.t+=t,this.W.step(t);let n=this.t;if(n>=0&&n-t<0){this.say("start");for(let s of this.boats)this.lineV(s,4)>0&&(s.ocs=!0,this.lv==="v"?this.say("ocs",{b:s}):(s.ocs=!1,s.slow=n+3.5,s.me&&this.say("early",{b:s})))}for(let s of this.boats)this.wind(s,t),!s.me||s.auto?Ud(this,s,t):(s.rudT=V(e&&e.rud||0,-1,1),s.easeT=e&&e.ease||0,this.spinSet(s,e?e.spin:null)),this.move(s,t);this.contacts(t),n>-2&&this.rules(t);for(let s of this.boats)this.progress(s,t);for(let s of this.obst)s.vx+=((s.ox-s.x)*1.1-s.vx*1.4)*t,s.vz+=((s.oz-s.z)*1.1-s.vz*1.4)*t,s.x+=s.vx*t,s.z+=s.vz*t,s.hit=Math.max(0,s.hit-t);this.places()}spinSet(t,e){if(t.fin&&t.finT+5<this.t){t.spT=0;return}let i=Math.abs(t.twa)/K;if(e===!0){t.spT=i>62?1:0;return}if(e===!1){t.spT=0;return}let n=Cv(this,t),s=t.spT;t.started?i>104&&t.spin===0?(t.spOn=(t.spOn||0)+1,t.spOn>26&&(s=1)):t.spOn=0:s=0,i<88&&(s=0),n&&n.twaN<78*K&&Vt(n.x-t.x,n.z-t.z)<30&&(s=0),t.pen&&t.spin&&(s=0),t.spT=s}move(t,e){let i=this.t;t.rud=pi(t.rud,t.rudT,e*4.6),t.ease=pi(t.ease,t.easeT,e*2.4);let n=t.twa;t.twa=Dt(t.twd-t.h);let s=Math.abs(t.twa)/K,a=t.twa>=0?1:-1;a!==t.side&&(s<100?(t.side=a,t.tacking=1,t.tackT=i):s<173&&(t.side=a,t.gybeT=i)),t.tacking&&s>38&&(t.tacking=0),t.sp=pi(t.sp,t.spT,e/(t.spT>t.sp?2.8:2.4));let o=At(.62,1,t.sp)*At(74,92,s),l=wi(Hd,s);o>0&&(l=H(l,Math.max(l*.9,wi(Vd,s)),o)),t.sp>.5&&s<80&&(l*=.72);let c=Gd(t.tws)*l*t.spd*(1-.84*t.ease)*(1-.3*Math.abs(t.w)/.85);t.slow>i&&(c*=.3),t.fin&&(c*=.5),t.out&&(c*=.8),t.me&&this.lv==="sz"&&s<34&&(c=Math.max(c,.6)),t.v+=(c-t.v)*(c>t.v?.36:s<34?.3:.55)*e,t.v<-.7&&(t.v=-.7);let h=.84*V(.34+Math.abs(t.v)/5.2,.34,1)*(t.spin?1.12:1),d=t.rud*h;s<30&&t.v<1.5&&Math.abs(t.rud)<.15&&!t.spin&&(d=-(t.twa>=0?1:-1)*.22),t.w+=(d-t.w)*Math.min(1,e*5.5),t.h=Dt(t.h+t.w*e);let f=(s>25&&s<100?3.4*K*(1-s/110):0)*-t.side,u=t.h+f*1;t.x+=Nt(u)*t.v*e+t.bx*e,t.z+=Ot(u)*t.v*e+t.bz*e,t.bx*=Math.exp(-1.9*e),t.bz*=Math.exp(-1.9*e),t.dist+=Math.abs(t.v)*e;let g=Nt(t.twa)*t.tws,p=Math.cos(t.twa)*t.tws+t.v*Ia;t.aws=Vt(g,p),t.awa=Math.atan2(g,p);let m=Math.abs(t.awa)/K,x=t.side*-1*(1-.8*t.ease)*V((t.aws-3)/17,0,1.25)*(s<100?At(16,42,s)*(1-.55*At(60,105,s))*27:5)*K*(1-Math.min(1,Math.abs(t.w)*.25));t.heel=me(t.heel,x,2.6,e);let v=V((m-21)*.93,5,80)*K*(1-t.ease*0)+t.ease*22*K;t.boom=me(t.boom,t.side*v,i-t.gybeT<1.6?6.5:3.6,e),Math.abs(t.w)>.14?(t.acc*t.w<0&&Math.abs(t.acc)>.5&&(t.acc=0),t.acc+=t.w*e,t.accT=i):i-t.accT>1.3&&(t.acc=0),t.pen>0&&Math.abs(t.acc)>_e*.985&&(t.pen--,t.acc=0,t.spin=0,t.penEnd=i,this.say("penDone",{b:t,left:t.pen})),(t._hT||0)<i&&(t._hT=i+.2,t.hist.push([i,t.h,t.x,t.z]),t.hist.length>12&&t.hist.shift())}hOld(t,e){let i=t.hist;for(let n=i.length-1;n>=0;n--)if(this.t-i[n][0]>=e)return i[n][1];return i.length?i[0][1]:t.h}lineV(t,e){let i=this.C.start;return(t.x+Nt(t.h)*e-(i.a.x+i.b.x)/2)*i.dx+(t.z+Ot(t.h)*e-(i.a.z+i.b.z)/2)*i.dz}crossSeg(t,e,i,n,s){let a=(p,m)=>(p-s.a.x)*s.dx+(m-s.a.z)*s.dz,o=a(t,e),l=a(i,n);if(o*l>0||o===l)return 0;let c=o/(o-l),h=H(t,i,c),d=H(e,n,c),f=s.b.x-s.a.x,u=s.b.z-s.a.z,g=((h-s.a.x)*f+(d-s.a.z)*u)/(f*f+u*u);return g<0||g>1?0:l>o?1:-1}progress(t,e){let i=this.t,n=this.C,s=3.9,a=t.x+Nt(t.h)*s,o=t.z+Ot(t.h)*s,l=t.px==null?a:t.px,c=t.px==null?o:t.pz;t.px=a,t.pz=o;let h=t.qx,d=t.qz;if(t.cx=h,t.cz=d,t.qx=t.x,t.qz=t.z,t.fin||i<0)return;if(t.ocs&&this.lineV(t,4)<-.2&&(t.ocs=!1,this.lv==="v"&&this.say("ocsOk",{b:t})),!t.started){(!t.ocs&&this.crossSeg(l,c,a,o,n.start)>0||this.lv==="sz"&&!t.ocs&&i<1&&this.lineV(t,4)>0)&&(t.started=!0,t.startT=i,t.leg=0,t.st=0,this.say("cross",{b:t}));return}let f=n.route[t.leg];if(f)if(f.m){let u=Re(t.x-f.x,t.z-f.z);t.swl!==t.leg?(t.swl=t.leg,t.sw=Dt(u-Re(-f.d1[0],-f.d1[1])),t.wrong=!1):t.sw+=Dt(u-t.sa),t.sa=u;let g=-t.sw*f.s,p=Math.PI/2+f.turnOk;t.st=g>=Math.PI/2?1:0,g<-Math.PI/2&&!t.wrong?(t.wrong=!0,this.say("wrong",{b:t,m:f.m})):g>0&&(t.wrong=!1),g>=p&&this.nextLeg(t)}else if(f.gate){let u={a:f.gate[0],b:f.gate[1],dx:f.d1[0],dz:f.d1[1]},g=t.cx==null?t.x:t.cx,p=t.cx==null?t.z:t.cz;this.crossSeg(g,p,t.x,t.z,u)>0&&this.nextLeg(t)}else f.fin&&this.crossSeg(l,c,a,o,n.finish)>0&&(t.pen>0&&this.lv==="v"?(t.fpT||-9)<i-4&&(t.fpT=i,this.say("finPen",{b:t})):(t.fin=++this.nf,t.finT=i,t.pl=t.fin,this.first||(this.first=i),this.say("finish",{b:t,pl:t.fin}),this.nf===this.boats.length&&(this.over=!0,this.say("over"))))}nextLeg(t){t.leg++,t.st=0,t.legT=this.t,this.say("round",{b:t,leg:t.leg})}remain(t){let e=this.C;if(t.fin)return-1e5+t.fin;let i=e.route[t.leg],n;t.started?(n=Vt(i.x-t.x,i.z-t.z),i.m&&t.st===1&&(n=Math.min(n,6)*.5)):n=e.route[0].len+Math.max(0,-this.lineV(t,0))+5;for(let s=t.leg+1;s<e.route.length;s++)n+=e.route[s].len;return n+(t.ocs?120:0)}places(){let t=this.boats.slice();for(let e of t)e.rem=this.remain(e);t.sort((e,i)=>e.rem-i.rem),t.forEach((e,i)=>{e.fin||(e.pl=i+1)}),this.ord=t}contacts(t){let e=this.boats,i=this.t,n=tc/2-Fr;for(let s=0;s<e.length;s++){let a=e[s],o=Nt(a.h)*n,l=Ot(a.h)*n;if(!a.gone){for(let c=s+1;c<e.length;c++){let h=e[c];if(h.gone)continue;let d=h.x-a.x,f=h.z-a.z;if(d*d+f*f>90)continue;let u=Nt(h.h)*n,g=Ot(h.h)*n,p=Xl(a.x-o,a.z-l,a.x+o,a.z+l,h.x-u,h.z-g,h.x+u,h.z+g),m=p[0]-Fr*2;if(m>0)continue;let x=p[1],v=p[2],_=-m,b=(a.me,.5);a.x-=x*_*b,a.z-=v*_*b,h.x+=x*_*(1-b),h.z+=v*_*(1-b);let w=[Nt(a.h)*a.v+a.bx,Ot(a.h)*a.v+a.bz],M=[Nt(h.h)*h.v+h.bx,Ot(h.h)*h.v+h.bz],y=(w[0]-M[0])*x+(w[1]-M[1])*v;if(y>0){let E=y*.62;a.bx-=x*E,a.bz-=v*E,h.bx+=x*E,h.bz+=v*E;let A=Math.abs(x*Nt(a.h)+v*Ot(a.h)),I=Math.abs(x*Nt(h.h)+v*Ot(h.h));a.v*=1-V(y*.05,0,.3)*(.35+A),h.v*=1-V(y*.05,0,.3)*(.35+I);let T=(p[3]-.5)*2,P=(p[4]-.5)*2,L=V(y*.05,0,.3);a.w+=L*T*Math.sign(x*Math.cos(a.h)+v*Math.sin(a.h)||1)*-1,h.w+=L*P*Math.sign(x*Math.cos(h.h)+v*Math.sin(h.h)||1)}let S=s*64+c;(this.cool.get(S)||-9)<i-2.2&&(this.cool.set(S,i),this.say("bump",{a,b:h,f:Math.max(0,y),x:(a.x+h.x)/2,z:(a.z+h.z)/2}),this.touch(a,h))}for(let c of this.obst){let h=c.x-a.x,d=c.z-a.z;if(h*h+d*d>40)continue;let f=c.k==="kerulo"?.95:.55,u=V((h*Nt(a.h)+d*Ot(a.h))/n,-1,1),g=a.x+o*u,p=a.z+l*u,m=c.x-g,x=c.z-p,v=Vt(m,x)||.01,_=v-Fr-f;if(_>0)continue;m/=v,x/=v,c.x+=m*-_,c.z+=x*-_;let b=Nt(a.h)*a.v*m+Ot(a.h)*a.v*x;b>0&&(c.vx+=m*b*.7,c.vz+=x*b*.7,a.v*=1-V(b*.035,0,.16)),c.hit<=0&&(this.say("markHit",{b:a,m:c}),this.lv==="v"&&i>0&&!a.fin&&(a.mkT||-9)<i-5&&(a.mkT=i,this.foul(a,null,31,"jel"))),c.hit=2.4}for(let c of this.cb){let h=Nt(c.h)*c.L,d=Ot(c.h)*c.L,f=c.x-a.x,u=c.z-a.z;if(f*f+u*u<200){let g=Xl(a.x-o,a.z-l,a.x+o,a.z+l,c.x-h,c.z-d,c.x+h,c.z+d),p=g[0]-Fr-c.r;if(p<0){a.x+=g[1]*p,a.z+=g[2]*p;let m=Nt(a.h)*a.v*g[1]+Ot(a.h)*a.v*g[2];m>0&&(a.bx-=g[1]*m*.8,a.bz-=g[2]*m*.8,a.v*=1-V(m*.05,0,.3)),(a.rcT||-9)<i-4&&(a.rcT=i,this.say("rcHit",{b:a,f:m}),this.lv==="v"&&i>0&&!a.fin&&this.foul(a,null,31,"zsuri"))}}}}}}overlap(t,e){let i=(e.x-t.x)*Nt(t.h)+(e.z-t.z)*Ot(t.h),n=(t.x-e.x)*Nt(e.h)+(t.z-e.z)*Ot(e.h);return Math.abs(i)<tc&&Math.abs(n)<tc?0:i<0?-1:1}role(t,e){if(!!t.fin!=!!e.fin)return t.fin?[t,23]:[e,23];if(!!t.spin!=!!e.spin)return t.spin?[t,21]:[e,21];if(this.t>0&&!!t.ocs!=!!e.ocs)return t.ocs?[t,21]:[e,21];if(!!t.tacking!=!!e.tacking)return t.tacking?[t,13]:[e,13];let i=this.zone.get(t.i<e.i?t.i*64+e.i:e.i*64+t.i);if(i)return[this.boats[i.g],18];let n=t.side,s=e.side;if(n!==s)return n<0?[t,10]:[e,10];let a=this.overlap(t,e);if(a===0){let o=Nt(this.W.dir),l=Ot(this.W.dir);return(t.x-e.x)*o+(t.z-e.z)*l>0?[t,11]:[e,11]}return a<0?[e,12]:[t,12]}zones(){let t=this.boats,e=this.C;for(let i=0;i<t.length;i++)for(let n=i+1;n<t.length;n++){let s=t[i],a=t[n],o=i*64+n,l=this.zone.get(o);if(l){let g=t[l.i],p=l.q;(g.leg!==l.leg||g.fin||Vt(g.x-p.x,g.z-p.z)>cu+6)&&this.zone.delete(o);continue}if(s.leg!==a.leg||!s.started||!a.started||s.fin||a.fin)continue;let c=e.route[s.leg];if(!c||!c.m)continue;let h=Vt(s.x-c.x,s.z-c.z),d=Vt(a.x-c.x,a.z-c.z);if(Math.min(h,d)>cu||Math.max(h,d)>cu+14||c.twa<48*K&&s.side!==a.side)continue;let f=this.overlap(s,a),u=f===0?h<d?s:a:f<0?s:a;this.zone.set(o,{i:u.i,g:u===s?a.i:s.i,leg:s.leg,q:c})}}touch(t,e){if(this.lv!=="v"||this.t<0&&this.t<-1||t.fin&&e.fin)return;let[i,n]=this.role(t,e),s=i===t?e:t,a=Dt(s.h-this.hOld(s,1.3)),o=Dt(Re(i.x-s.x,i.z-s.z)-this.hOld(s,1.3));if(n!==13&&n!==21&&Math.abs(a)>26*K&&a*o>0){this.t-Math.max(s.tackT,s.gybeT)<2.2?this.foul(s,i,15,"hely"):this.foul(s,i,16,"irany");return}this.foul(i,s,n,"ütközés")}foul(t,e,i,n){let s=this.t;if(this.lv!=="v"||t.fin||(t.foulT||-9)>s-6.5||i===31&&(t.pen>0||t.spin||(t.penEnd||-9)>s-4))return;t.foulT=s,t.pen++;let a={t:s,rule:i,why:n,vic:e,off:t,side:t.side,vside:e?e.side:0};t.pens.push(a),t.ai.penAt=s+1.6+this.r()*2,this.say("foul",a)}rules(t){if(this._rz=(this._rz||0)-t,this._rz>0)return;this._rz=.12,this.zones();let e=this.boats,i=this.t;for(let n=0;n<e.length;n++)for(let s=n+1;s<e.length;s++){let a=e[n],o=e[s];if(a.fin||o.fin)continue;let l=o.x-a.x,c=o.z-a.z,h=Vt(l,c);if(h>52)continue;let[d,f]=this.role(a,o),u=d===a?o:a,g=this.cpa(d,u),p=4096+n*64+s;g.t>.2&&g.t<5.2&&g.d<2.6&&(d.me||u.me)&&(this.cool.get(p)||-9)<i-7&&(this.cool.set(p,i),this.say("hail",{from:u,to:d,rule:f,eta:g.t})),this.lv==="v"&&i>0&&!u.me&&u.ai.evade===d&&u.ai.evT>.45&&g.t<1.9&&g.d<.7&&h<13&&(u.ai.evT=0,(d.me||this.r()<.07)&&this.foul(d,u,f,"kitérés"))}}cpa(t,e){let i=Nt(e.h)*e.v-Nt(t.h)*t.v,n=Ot(e.h)*e.v-Ot(t.h)*t.v,s=e.x-t.x,a=e.z-t.z,o=i*i+n*n,l=o>.02?V(-(s*i+a*n)/o,0,9):0,c=tc/2-Fr,h=s+i*l,d=a+n*l,f=Xl(-Nt(t.h)*c,-Ot(t.h)*c,Nt(t.h)*c,Ot(t.h)*c,h-Nt(e.h)*c,d-Ot(e.h)*c,h+Nt(e.h)*c,d+Ot(e.h)*c);return{t:l,d:f[0]-Fr*2}}nav(t){let e=this.C,i=this.t,n,s,a=null;if(t.started){a=e.route[Math.min(t.leg,e.route.length-1)];let c=lu(this,t,a,5.5);if(n=c.x,s=c.z,c.h!=null)return{q:a,x:n,z:s,h:t.h,brg:c.h,rec:Bd(this,t,c.h),d:Vt(a.x-t.x,a.z-t.z),arc:!0}}else{let c=e.start;if(t.ocs){let h=V(((t.x-c.a.x)*(c.b.x-c.a.x)+(t.z-c.a.z)*(c.b.z-c.a.z))/(e.L*e.L),.1,.9);n=H(c.a.x,c.b.x,h)-c.dx*14,s=H(c.a.z,c.b.z,h)-c.dz*14}else{let h=V(((t.x-c.a.x)*(c.b.x-c.a.x)+(t.z-c.a.z)*(c.b.z-c.a.z))/(e.L*e.L),.12,.88);n=H(c.a.x,c.b.x,h),s=H(c.a.z,c.b.z,h)}}let o=Re(n-t.x,s-t.z),l=Vt(n-t.x,s-t.z);return{q:a,x:n,z:s,brg:o,rec:Bd(this,t,o),d:l}}finishAll(t,e){let i=0,n=this.me;for(n&&!n.fin&&(n.dnf=!0,n.fin=99,n.finT=this.t,n.gone=!0,n.pl=this.boats.length);!this.over&&i<(t||420)*20&&(this.step(1/20,null),i++,e&&e(),!(n&&n.dnf&&this.nf>=this.boats.length-1||this.first&&this.t>this.first+420)););if(!this.over){for(let s of this.ord)s.fin||(s.fin=++this.nf,s.finT=this.t,s.dnf=!0,s.pl=s.fin);this.over=!0}n&&n.dnf&&(n.fin=n.pl=this.boats.length)}};function Cv(r,t){let e=r.C.route[t.leg],i=r.C.route[t.leg+1];return e?(e.twaN==null&&(e.twaN=i?i.twa:0),e):null}function lu(r,t,e,i){if(e.fin){let f=r.C.finish,u=f.b.x-f.a.x,g=f.b.z-f.a.z,p=V(((t.x-f.a.x)*u+(t.z-f.a.z)*g)/(u*u+g*g),.16,.84),m=(t.x-f.a.x)*f.dx+(t.z-f.a.z)*f.dz>0,x=f.a.x+u*p,v=f.a.z+g*p;if(m){let _=p<.5?-1:1,b=_<0?f.a:f.b,w=Vt(u,g);return{x:b.x+u/w*_*9-f.dx*16,z:b.z+g/w*_*9-f.dz*16}}return{x:x+f.dx*10,z:v+f.dz*10}}if(e.gate){let[f,u]=e.gate,g=t.ai.gate==null?.5:t.ai.gate;return(t.x-e.x)*e.d1[0]+(t.z-e.z)*e.d1[1]>1?{x:f.x-e.d1[0]*20-(u.x-f.x)*.5,z:f.z-e.d1[1]*20-(u.z-f.z)*.5}:{x:H(f.x,u.x,g)+e.d1[0]*8,z:H(f.z,u.z,g)+e.d1[1]*8}}let n=e.x-t.x,s=e.z-t.z,a=Vt(n,s),o=Re(n,s),l=e.s,c=-(n*e.d1[0]+s*e.d1[1]),h=-n*e.n1[0]+-s*e.n1[1];if(t.st===0&&c>0&&h<0)return{x:e.x-e.d1[0]*14+e.n1[0]*12,z:e.z-e.d1[1]*14+e.n1[1]*12,back:!0};if(t.st===1&&a>i*1.7){let f=Re(-n,-s)-l*65*K;return{x:e.x+Nt(f)*i,z:e.z+Ot(f)*i}}if(t.st===1||a<i*1.45){let f=l*-s/a,u=l*n/a,g=Re(f,u);if(g+=-l*V((a-i)*.13,-.75,.95),t.st===0&&a>i){let p=o+l*Math.asin(V(i/a,0,1));g=p+Dt(g-p)*.45}return{x:e.x,z:e.z,h:g,arc:!0}}let d=o+l*Math.asin(V(i/a,0,1));return{x:t.x+Nt(d)*a,z:t.z+Ot(d)*a}}function Bd(r,t,e){let i=Dt(e-t.twd);if(Math.abs(i)<Se){let s=t.twa>=0?-1:1,a=Math.abs(i)<14*K?s:i>=0?1:-1;return t.twd+a*Se}return e}var ic=[{n:"Zephyr",k:"Kapitány",hull:"#f6f7f8",s1:"#12295c",s2:"#d3202c",main:"#c8141f",mb:"#ffffff",jib:"#f7f7f4",spin:["#ffffff","#d3202c","#12295c"],num:"HUN 27",c:"#ff4a3d"},{n:"Kék Fecske",k:"Nóra",hull:"#1a4d9c",s1:"#ffffff",s2:"#7fc4ff",main:"#f6f7f9",mb:"#1a4d9c",jib:"#f4f5f7",spin:["#1f63c4","#ffffff","#7fc4ff"],num:"HUN 7",c:"#3f8cff"},{n:"Sárga Szél",k:"Bence",hull:"#f7c326",s1:"#1c1c1c",s2:"#ffffff",main:"#fbfaf4",mb:"#f2b21e",jib:"#f8f7f0",spin:["#f8c21c","#1c1c1c","#ffffff"],num:"HUN 21",c:"#ffd21f"},{n:"Smaragd",k:"Luca",hull:"#0f6b45",s1:"#f3d36b",s2:"#ffffff",main:"#f5f7f4",mb:"#0f7a4e",jib:"#f4f6f3",spin:["#17935c","#fff3a0","#0c5a39"],num:"HUN 3",c:"#35c97e"},{n:"Narancs Villám",k:"Áron",hull:"#f5f5f3",s1:"#f07a1a",s2:"#2a2a2a",main:"#faf8f5",mb:"#f07a1a",jib:"#f6f4f0",spin:["#f58220","#ffffff","#ffb65c"],num:"HUN 44",c:"#ff9130"},{n:"Lila Köd",k:"Zsófi",hull:"#5b2d91",s1:"#ffffff",s2:"#d9b3ff",main:"#f7f5fa",mb:"#6c37ab",jib:"#f5f3f8",spin:["#7a3fb8","#f3d9ff","#4d2180"],num:"HUN 12",c:"#b07aff"},{n:"Türkiz Hullám",k:"Máté",hull:"#e9f6f6",s1:"#0fa3a3",s2:"#0b4f6c",main:"#f6faf9",mb:"#11a7a7",jib:"#f3f8f7",spin:["#12b5b0","#ffffff","#0b4f6c"],num:"HUN 58",c:"#24d4cf"},{n:"Fekete Gyöngy",k:"Réka",hull:"#17191d",s1:"#c9a24a",s2:"#c9a24a",main:"#3a3d43",mb:"#d9b45c",jib:"#4a4d54",spin:["#1b1d22","#d9b45c","#3a3d43"],num:"HUN 13",c:"#d9b45c"},{n:"Rózsaszín Flamingó",k:"Dóri",hull:"#fdf3f6",s1:"#ff5c9a",s2:"#ffc2d9",main:"#fdf6f8",mb:"#ff5c9a",jib:"#faf3f6",spin:["#ff5c9a","#ffffff","#ffb3d0"],num:"HUN 88",c:"#ff7db0"},{n:"Viharmadár",k:"Gergő",hull:"#5d6a78",s1:"#d7263d",s2:"#ffffff",main:"#e9ecef",mb:"#5d6a78",jib:"#e6e9ec",spin:["#6b7a8a","#d7263d","#dfe5ea"],num:"HUN 99",c:"#a9bccf"},{n:"Nádirigó",k:"Panna",hull:"#f4efe2",s1:"#7a5230",s2:"#3f7d3a",main:"#f6f1e4",mb:"#8a5a32",jib:"#f3eee1",spin:["#4c8f45","#f4e3b2","#8a5a32"],num:"HUN 5",c:"#b98a55"},{n:"Ezüst Hal",k:"Ádám",hull:"#c9d1d8",s1:"#0a6fb5",s2:"#0a2f55",main:"#f1f4f6",mb:"#0a6fb5",jib:"#eef1f3",spin:["#b9c6d1","#0a6fb5","#ffffff"],num:"HUN 32",c:"#cfe0ee"},{n:"Aranyhíd",k:"Levente",hull:"#0b2347",s1:"#ffcf5c",s2:"#ff8a3d",main:"#f8f5ec",mb:"#ffb52e",jib:"#f6f3ea",spin:["#ffcf5c","#ff7a3d","#0b2347"],num:"HUN 61",c:"#ffbf47"},{n:"Kormorán",k:"Hanna",hull:"#24424a",s1:"#e8f1f2",s2:"#ff6b35",main:"#eef3f3",mb:"#24424a",jib:"#ebf0f0",spin:["#2d5761","#ff6b35","#e8f1f2"],num:"HUN 17",c:"#5fa8b8"},{n:"Cseresznye",k:"Soma",hull:"#9e1235",s1:"#ffffff",s2:"#ffb3c1",main:"#fbf5f6",mb:"#9e1235",jib:"#f8f2f3",spin:["#b5123c","#ffffff","#ff8fa3"],num:"HUN 70",c:"#e0406a"},{n:"Zöld Sárkány",k:"Vera",hull:"#7cb518",s1:"#1f3d0c",s2:"#ffffff",main:"#f8faf3",mb:"#7cb518",jib:"#f5f7f0",spin:["#8ac926","#1f3d0c","#eaffc2"],num:"HUN 24",c:"#a4e02f"}];var dn=`
#ifndef PI
#define PI 3.14159265
#endif
float sat(float x){return clamp(x,0.,1.);} vec3 sat3(vec3 x){return clamp(x,0.,1.);}
float hash12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 eqUV(vec3 d){return vec2(atan(d.x,-d.z)/(2.*PI)+.5,.5+asin(clamp(d.y,-1.,1.))/PI);}
`,uu=`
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
`;var Pv=r=>[1,3,5].map(t=>{let e=parseInt(r.slice(t,t+2),16)/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}),nc=[[0,"#050d24","#0a1a42","#15305f","#15305f","#a9c0ff",.25,"#1c3060","#132a55",0,1,"#101b38"],[4.4,"#040a1e","#0a1838","#1a2f5c","#23305c","#9db8ff",.13,"#152649","#14274e",.1,1,"#0e1830"],[5.1,"#14264f","#3c4f80","#c98a7c","#ff9a5c","#ffb48a",.1,"#4a5a86","#8a7f98",.75,.55,"#4c4c62"],[5.7,"#2c5290","#7e9cc4","#ffc49a","#ffa055","#ffa868",.95,"#7f95bd","#d9b6a4",1,.1,"#d8a68c"],[6.6,"#2f69ae","#86b3dc","#ffdcb4","#ffc887","#ffce98",2.1,"#93b2da","#e2cfbc",.8,0,"#f4d0ab"],[8.2,"#2a6fc0","#76b0e6","#d8e9f2","#fff0d2","#ffe9cf",2.8,"#9cc0ea","#cfe1ee",.4,0,"#fbeedd"],[11,"#1f66bd","#5ea3e4","#c2e0f4","#fffaf0","#fff5e8",3.25,"#9fc6f0","#c6def0",.22,0,"#ffffff"],[15,"#2167bb","#64a6e4","#c9e2f2","#fff4dc","#fff0dc",3.1,"#9fc4ec","#cbdfec",.3,0,"#fffaf0"],[17,"#2667b2","#78abdc","#f0dcb8","#ffdc9c","#ffdca4",2.7,"#9ab4d8","#dfd2bc",.6,0,"#ffe6bd"],[18.4,"#2c5c9f","#86a2c8","#ffc882","#ffae52","#ffbc6a",2.1,"#8f9fc2","#e6bd92",1,0,"#ffc27c"],[19.3,"#2a4d8e","#7f8bb4","#eda27c","#ff7a34","#ff8e48",1.15,"#7e88ad","#cf9d8a",1.15,.1,"#e88a58"],[19.9,"#1d3a74","#566293","#c07f78","#ff6a3c","#ff8a5e",.32,"#5c6995","#8f7488",1,.46,"#7a6070"],[20.5,"#122a5c","#2f4680","#66608f","#c06a72","#9fb2ee",.16,"#3d4f86","#47507c",.5,.82,"#343d60"],[21.3,"#091a40","#152b61","#2a4380","#33457f","#a9c0ff",.24,"#263c6e","#22396c",.08,1,"#18264a"],[24,"#050d24","#0a1a42","#15305f","#15305f","#a9c0ff",.25,"#1c3060","#132a55",0,1,"#101b38"]].map(r=>r.map(t=>typeof t=="string"?Pv(t):t)),Wd=5.45,Iv=19.75;function qd(r,t,e){r=(r%24+24)%24;let i=1;for(;i<nc.length-1&&nc[i][0]<r;)i++;let n=nc[i-1],s=nc[i],a=V((r-n[0])/(s[0]-n[0]),0,1),o=a*a*(3-2*a),l=y=>n[y].map((S,E)=>H(S,s[y][E],o)),c=y=>H(n[y],s[y],o),h=e||{};h.hr=r,h.zen=l(1),h.mid=l(2),h.hor=l(3),h.glow=l(4),h.sun=l(5),h.sunI=c(6),h.amb=l(7),h.fog=l(8),h.glowI=c(9),h.night=c(10),h.land=l(11);let d=(r-Wd)/(Iv-Wd),f=d>=0&&d<=1?58*Math.sin(Math.PI*d):d<0?d*90:(1-d)*90,u=H(66,299,d);h.sunEl=f,h.sunAz=u,h.day=At(-2,6,f);let g=V(f,-12,90)*K,p=u*K;h.sunDir=[Math.cos(g)*Math.sin(p),Math.sin(g),-Math.cos(g)*Math.cos(p)];let m=r<12?r+24:r,x=(m-19)/11,v=14+34*Math.sin(Math.PI*V(x,.06,.94)),_=H(-38,96,x);h.moonDir=[Math.cos(v*K)*Math.sin(_*K),Math.sin(v*K),-Math.cos(v*K)*Math.cos(_*K)];let b=h.night>.7||f<-1.5;h.key=b?h.moonDir:[h.sunDir[0],Math.max(h.sunDir[1],.045),h.sunDir[2]];{let y=Math.hypot(...h.key);h.key=h.key.map(S=>S/y)}h.isMoon=b;let w=$d[t]||$d.fatyol;h.cover=w.cover,h.dark=w.dark,h.soft=w.soft,h.stretch=w.st,h.cscale=w.sc,h.haze=w.haze,h.sunI*=w.sun;let M=w.dark;if(M){let y=[.33,.38,.45],S=E=>E[0]*.3+E[1]*.55+E[2]*.15;for(let E of["zen","mid","hor","amb","fog"]){let A=S(h[E]);h[E]=h[E].map((I,T)=>H(I,A*y[T]*2.1,M*.62)*(1-M*.36))}h.land=h.land.map(E=>E*(1-M*.33))}return h}var $d={gomoly:{cover:.47,soft:.2,st:1,sc:1,dark:0,haze:.3,sun:1},fatyol:{cover:.4,soft:.5,st:2.6,sc:.8,dark:0,haze:.35,sun:1},este:{cover:.46,soft:.4,st:2.3,sc:1.1,dark:0,haze:.4,sun:1},para:{cover:.33,soft:.55,st:2,sc:.8,dark:0,haze:1,sun:.85},zapor:{cover:.62,soft:.24,st:1.1,sc:.9,dark:.34,haze:.42,sun:.92},vihar:{cover:.84,soft:.32,st:1.3,sc:.85,dark:.85,haze:.5,sun:.55},csillag:{cover:.3,soft:.42,st:1.7,sc:1,dark:0,haze:.25,sun:1}};var fu="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",du=class{constructor(){this.cam=new is(-1,1,1,-1,0,1),this.sc=new ys,this.q=new ye(new Fi(2,2),null),this.q.frustumCulled=!1,this.sc.add(this.q)}run(t,e,i){let n=t.getRenderTarget();this.q.material=e,t.setRenderTarget(i),t.render(this.sc,this.cam),t.setRenderTarget(n)}},os=new du;function Xd(r){let e=new qe(512,512,{wrapS:hn,wrapT:hn,minFilter:_i,magFilter:Fe,generateMipmaps:!0,depthBuffer:!1}),i=new we({vertexShader:fu,fragmentShader:`varying vec2 vUv; ${dn}
    float vn(vec2 p,float per,float s){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 a=mod(i,per),b=mod(i+1.,per);return mix(mix(hash12(a+s),hash12(vec2(b.x,a.y)+s),f.x),mix(hash12(vec2(a.x,b.y)+s),hash12(b+s),f.x),f.y);}
    float fb(vec2 u,float b,float s){float v=0.,a=.5,t=0.;for(int i=0;i<4;i++){v+=a*vn(u*b,b,s+float(i)*13.7);t+=a;a*=.52;b*=2.;}return v/t;}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));d=min(d,length(g+o-f));}return d;}
    void main(){vec2 u=vUv;float bil=1.-abs(fb(u,6.,3.)*2.-1.);float w=1.-wor(u,9.,7.)*.95;gl_FragColor=vec4(mix(fb(u,4.,1.),sat(fb(u,4.,1.)*.62+w*.38),.55),fb(u,8.,21.)*.7+bil*.3,fb(u,12.,33.),fb(u,24.,55.));}`});os.run(r,i,e),i.dispose();let n=512,s=new qe(n,n,{wrapS:hn,wrapT:hn,minFilter:_i,magFilter:Fe,generateMipmaps:!0,depthBuffer:!1,anisotropy:8}),a=[],o=1,l=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<52;h++){let d=2+Math.pow(l(),1.5)*34,f=(l()+l()+l()-1.5)*1.05,u=Math.round(d*Math.cos(f))||1,g=Math.round(d*Math.sin(f)),p=Math.hypot(u,g);a.push(new pe(u,g,l()*6.283,Math.pow(p,-1.32)))}let c=new we({uniforms:{w:{value:a}},vertexShader:fu,fragmentShader:`varying vec2 vUv; uniform vec4 w[52]; ${dn}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.,e=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));float l=length(g+o-f);if(l<d){e=d;d=l;}else e=min(e,l);}return e-d;}
    void main(){vec2 u=vUv;vec2 sl=vec2(0.);float h=0.;for(int i=0;i<52;i++){float p=6.2831853*(w[i].x*u.x+w[i].y*u.y)+w[i].z;float c=cos(p);h+=w[i].w*sin(p);sl+=w[i].w*w[i].xy*c;}
      float foam=smoothstep(.0,.34,wor(u+h*.004,17.,3.))*.0+ (1.-smoothstep(.02,.20,wor(u+vec2(h*.006),15.,3.)))*.62+(1.-smoothstep(.02,.24,wor(u*1.+.31,34.,9.)))*.42;
      gl_FragColor=vec4(sl*.085+.5,h*.12+.5,sat(foam));}`});return os.run(r,c,s),c.dispose(),{noise:e.texture,rip:s.texture,free(){e.dispose(),s.dispose()}}}var sc=class{constructor(t,e){this.gl=t;let i=()=>new O;this.st={},this.u={uZen:{value:i()},uMid:{value:i()},uHor:{value:i()},uGlow:{value:i()},uSunC:{value:i()},uSunD:{value:i()},uMoonD:{value:i()},uFog:{value:i()},uGlowI:{value:0},uSunI:{value:0},uNight:{value:0},uDay:{value:1},uT:{value:0},uCover:{value:.4},uSoft:{value:.3},uStretch:{value:1},uCScale:{value:1},uDark:{value:0},uHaze:{value:0},uCOff:{value:new Ft},uNoise:{value:e.noise}},this.dome=new ye(new ca(1,48,24),new we({uniforms:this.u,side:yi,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD; ${dn}${uu} void main(){vec3 d=normalize(vD);vec3 c=skyFull(d,1.);c+=(hash12(gl_FragCoord.xy)-.5)*.0035;gl_FragColor=vec4(max(c,0.),1.);}`})),this.dome.renderOrder=-100,this.dome.frustumCulled=!1,this.eq=new qe(512,256,{type:di,wrapS:hn,minFilter:_i,magFilter:Fe,generateMipmaps:!0,depthBuffer:!1}),this.eq.texture.mapping=Xs,this.eu={...this.u,uL:{value:null},uLN:{value:null},uLK:{value:new pe},uWat:{value:i()}},this.em=new we({uniforms:this.eu,vertexShader:fu,fragmentShader:`varying vec2 vUv; uniform vec3 uWat; ${dn}${uu} void main(){float a=(vUv.x-.5)*2.*PI,e=(vUv.y-.5)*PI;vec3 d=vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));vec3 c=d.y>0.?skyFull(d,0.):mix(skyBase(vec3(d.x,.01,d.z)),uWat,smoothstep(0.,-.06,d.y)); if(d.y>0.)c+=uSunC*uSunI*pow(max(dot(d,uSunD),0.),220.)*3.*uDay*(1.-uDark);gl_FragColor=vec4(c,1.);}`}),this.pm=new Pr(t),this.envRT=null}set(t,e,i){let n=qd(t,e,this.st),s=this.u,a=(o,l)=>s[o].value.set(l[0],l[1],l[2]);return a("uZen",n.zen),a("uMid",n.mid),a("uHor",n.hor),a("uGlow",n.glow),a("uSunC",n.sun),a("uSunD",n.sunDir),a("uMoonD",n.moonDir),a("uFog",n.fog),s.uGlowI.value=n.glowI,s.uSunI.value=n.sunI,s.uNight.value=n.night,s.uDay.value=n.day,s.uT.value=i,s.uCover.value=n.cover,s.uSoft.value=n.soft,s.uStretch.value=n.stretch,s.uCScale.value=n.cscale,s.uDark.value=n.dark,s.uHaze.value=n.haze,s.uCOff.value.set(i*.0011,i*6e-4),n}bake(t){if(os.run(this.gl,this.em,this.eq),t){let e=this.pm.fromEquirectangular(this.eq.texture,this.envRT||void 0);this.envRT=e}}free(){this.eq.dispose(),this.pm.dispose(),this.envRT&&this.envRT.dispose(),this.dome.geometry.dispose(),this.dome.material.dispose(),this.em.dispose()}};var jd=1650,Yd=1900,zv="varying vec2 vUv; varying vec3 vW; void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",Lv=`varying vec2 vUv; varying vec3 vW; uniform sampler2D tD,tN; uniform vec3 uLand,uFog,uAmb,uNightC,uSunC,uTintP; uniform float uNight,uHazeK,uLamp,uFar,uT,uSat,uV0; ${dn}
void main(){ vec2 q=vUv; float ea=1.; if(uFar<.5){ /* a kép két széle felé a dombok lankásan lefutnak */ float m=min(q.x,1.-q.x); float sc=mix(.20,1.,smoothstep(0.,.15,m)); q.y=uV0+(q.y-uV0)/sc; if(q.y>1.) discard; ea=smoothstep(0.,.018,m); } vec4 d=textureGrad(tD,q,dFdx(vUv),dFdy(vUv)); d.a*=ea; if(d.a<.02) discard; vec4 n=textureGrad(tN,q,dFdx(vUv),dFdy(vUv)); vec3 a=d.rgb; float l=dot(a,vec3(.3,.55,.15)); a=mix(vec3(l),a,uSat);
  vec3 day=a*uLand; float nl=dot(n.rgb,vec3(.3,.55,.15)); float lit=smoothstep(.045,.30,nl)*smoothstep(-.02,.10,n.r-n.b*.55); vec3 ng=n.rgb*mix(vec3(.30,.38,.62),vec3(1.28,1.02,.80),lit)*uLamp;
  vec3 c=day*(1.-.93*uNight)*mix(1.,.55,uNight)+ng*smoothstep(.12,.9,uNight);
  float h=uHazeK*(uFar>.5?1.:.55); c=mix(c,uFog,h*mix(1.,.45,lit*uNight)); gl_FragColor=vec4(c,d.a); }`;function Zd(r,t,e,i,n,s){let a=[],o=[],l=[];for(let h=0;h<=n;h++){let d=h/n,f=t+(e-t)*d,u=Math.sin(f)*r,g=-Math.cos(f)*r;if(a.push(u,s,g,u,s+i,g),o.push(d,0,d,1),h<n){let p=h*2;l.push(p,p+2,p+1,p+1,p+2,p+3)}}let c=new Oe;return c.setAttribute("position",new ce(a,3)),c.setAttribute("uv",new ce(o,2)),c.setIndex(l),c}var rc=class{constructor(){this.g=new ti;let t=()=>({value:new O(1,1,1)});this.u={uLand:t(),uFog:t(),uAmb:t(),uNightC:t(),uSunC:t(),uTintP:t(),uNight:{value:0},uHazeK:{value:.2},uLamp:{value:1},uT:{value:0},uSat:{value:1}};let e=i=>new we({uniforms:{...this.u,tD:{value:null},tN:{value:null},uFar:{value:i},uV0:{value:0}},vertexShader:zv,fragmentShader:Lv,transparent:!0,depthWrite:!1,side:Be});this.mh=e(0),this.mf=e(1),this.hero=null,this.far=[]}setHero(t,e,i){this.hero&&(this.g.remove(this.hero),this.hero.geometry.dispose());let n=(i||76)*K,s=jd*n/t.w;this.hero=new ye(Zd(jd,e-n/2,e+n/2,t.h*s,48,-(t.h-t.b)*s-.5),this.mh),this.mh.uniforms.tD.value=t.day,this.mh.uniforms.tN.value=t.night||t.day,this.mh.uniforms.uV0.value=1-t.b/t.h,this.hero.renderOrder=-40,this.hero.frustumCulled=!1,this.g.add(this.hero),this.top=t.h*s}setFar(t,e){this.far.forEach(a=>{this.g.remove(a),a.geometry.dispose()}),this.far=[],this.mf.uniforms.tD.value=t.day,this.mf.uniforms.tN.value=t.night||t.day;let i=e.length*2,n=2*Math.PI/i,s=Yd*n/t.w;for(let a=0;a<i;a++){let o=e[a%e.length],l=Zd(Yd,a*n,(a+1)*n,o.h*s,14,-.5),c=l.attributes.uv,h=a>=e.length;for(let f=0;f<c.count;f++){let u=c.getX(f);c.setXY(f,h?1-u:u,1-(o.y+o.h*(1-c.getY(f)))/t.h)}let d=new ye(l,this.mf);d.renderOrder=-50,d.frustumCulled=!1,this.g.add(d),this.far.push(d)}}set(t){let e=this.u,i=(n,s)=>e[n].value.set(s[0],s[1],s[2]);i("uLand",t.land),i("uFog",t.fog),i("uAmb",t.amb),e.uNight.value=t.night,e.uHazeK.value=.1+t.haze*.34,e.uLamp.value=1}free(){this.g.traverse(t=>t.geometry&&t.geometry.dispose()),this.mh.dispose(),this.mf.dispose()}};var ls=7,ac=class{constructor(t,e,i){this.w=[];let n=this.u={uWA:{value:Array.from({length:ls},()=>new pe)},uWB:{value:Array.from({length:ls},()=>new pe)},uO:{value:new Ft},uTm:{value:0},uRip:{value:t.rip},uNoise:{value:t.noise},uEnv:{value:e.eq.texture},uRefl:{value:null},uReflM:{value:new Qt},uReflK:{value:1},uWake:{value:null},uWakeR:{value:new pe(0,0,1,1)},uGust:{value:null},uGustR:{value:new pe(0,0,1,1)},uWind:{value:new Ft(1,0)},uKn:{value:10},uLite:{value:i.lite?1:0},uDeep:{value:new O(.006,.07,.088)},uScat:{value:new O(.03,.215,.205)},uAmb:e.u.uMid,uZen:e.u.uZen,uHor:e.u.uHor,uFog:e.u.uFog,uKey:{value:new O(0,1,0)},uKeyC:{value:new O(1,1,1)},uNight:e.u.uNight,uHaze:e.u.uHaze,uDark:e.u.uDark,uLum:{value:1},uGustV:{value:1},uHzK:{value:1}},s=i.lite?96:170,a=i.lite?128:224,o=[],l=[],c=f=>{let u=f/s;return f===0?0:.35*f+2600*Math.pow(u,5.2)};for(let f=0;f<=s;f++)for(let u=0;u<a;u++){let g=(u+f%2*.5)/a*_e,p=c(f);o.push(Math.sin(g)*p,0,Math.cos(g)*p)}for(let f=0;f<s;f++)for(let u=0;u<a;u++){let g=f*a+u,p=f*a+(u+1)%a,m=g+a,x=p+a;f%2?l.push(g,m,x,g,x,p):l.push(g,m,p,p,m,x)}let h=new Oe;h.setAttribute("position",new ce(o,3)),h.setIndex(l);let d=!!i.shadow;this.m=new we({uniforms:d?Object.assign(Fl.clone(yt.lights),n):n,lights:d,defines:d?{VIZARNYEK:1}:{},vertexShader:`
#ifdef VIZARNYEK
#include <common>
#include <shadowmap_pars_vertex>
#endif

      uniform vec4 uWA[${ls}],uWB[${ls}]; uniform vec2 uO; uniform float uTm; uniform mat4 uReflM; varying vec2 vP; varying vec3 vW; varying vec4 vR; varying float vH;
      void main(){ vec2 p=position.xz+uO; vP=p; float d=length(position.xz); float k0=1.-smoothstep(110.,300.,d); vec3 o=vec3(0.); for(int i=0;i<${ls};i++){ float ph=uWA[i].z*dot(uWA[i].xy,p)-uWB[i].x*uTm+uWB[i].z; float a=uWA[i].w*k0; o.y+=a*sin(ph); o.xz+=uWA[i].xy*(uWB[i].y*a*cos(ph)); } vH=o.y; vec3 w=vec3(p.x,0.,p.y)+o; vW=w; vR=uReflM*vec4(w.x,0.,w.z,1.); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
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
      uniform vec4 uWA[${ls}],uWB[${ls}]; uniform float uTm,uReflK,uKn,uNight,uHaze,uDark,uLum,uLite,uGustV,uHzK; uniform sampler2D uRip,uNoise,uEnv,uRefl,uWake,uGust; uniform vec4 uWakeR,uGustR; uniform vec2 uWind; uniform vec3 uDeep,uScat,uAmb,uZen,uHor,uFog,uKey,uKeyC; varying vec2 vP; varying vec3 vW; varying vec4 vR; varying float vH; ${dn}
      vec2 rs(vec2 p,float s,vec2 o){ return (texture2D(uRip,p*s+o).xy-.5)*2.; }
      void main(){
        vec3 toC=cameraPosition-vW; float dist=length(toC); vec3 V=toC/dist; vec2 p=vP;
        vec2 sl=vec2(0.); float fw=1.-smoothstep(120.,900.,dist)*.75; for(int i=0;i<${ls};i++){ float ph=uWA[i].z*dot(uWA[i].xy,p)-uWB[i].x*uTm+uWB[i].z; float pw=6.283/uWA[i].z; float a=1.-smoothstep(pw*28.,pw*110.,dist); sl+=uWA[i].xy*(uWA[i].w*uWA[i].z*cos(ph)*a); }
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
        float hz=1.-exp(-pow(dist*(.00042+uHaze*.0005),1.35)); c=mix(c,mix(uHor,uFog,.5),hz*.82*uHzK);
        gl_FragColor=vec4(max(c,0.)*uLum,1.); }`}),this.mesh=new ye(h,this.m),this.mesh.receiveShadow=!!i.shadow,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.setWind(10,0)}setWind(t,e){this.kn=t;let i=V((t-3)/20,0,1),n=H(.1,.62,Math.pow(i,1.15)),s=H(5,17,i),a=[1,.74,.55,.42,.31,.22,.16],o=[0,.32,-.38,.72,-.68,1.08,-1],l=0;for(let h of a)l+=h*h;let c=n/4*Math.SQRT2/Math.sqrt(l);a.forEach((h,d)=>{let f=s*Math.pow(.735,d),u=_e/f,g=e+Math.PI+o[d]*.62,p=Nt(g),m=Ot(g),x=h*c*1;this.u.uWA.value[d].set(p,m,u,x),this.u.uWB.value[d].set(Math.sqrt(9.81*u)*.92,V(.72/(u*Math.max(x,.001)*7),0,.9),d*2.13+1.1,0)}),this.u.uKn.value=t,this.u.uWind.value.set(-Nt(e),-Ot(e))}h(t,e,i,n){let s=0,a=0,o=0,l=this.u.uWA.value,c=this.u.uWB.value;for(let h=0;h<ls;h++){let d=l[h],f=d.z*(d.x*t+d.y*e)-c[h].x*i+c[h].z,u=Math.cos(f)*d.w*d.z;s+=d.w*Math.sin(f),a+=d.x*u,o+=d.y*u}return n&&(n.y=s,n.sx=a,n.sz=o),s}update(t,e,i,n){let s=this.u,a=1;if(s.uTm.value=t,s.uO.value.set(Math.round(e/a)*a,Math.round(i/a)*a),n){let o=n.st;s.uKey.value.set(o.key[0],o.key[1],o.key[2]);let l=o.sunI*(o.isMoon?.62:1);s.uKeyC.value.set(o.sun[0]*l,o.sun[1]*l,o.sun[2]*l)}}free(){this.mesh.geometry.dispose(),this.m.dispose()}};var kv="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Dv=[{sims:1,px:95e4,dpr:1,lite:1,msaa:0,refl:0,bloom:0,shadow:0,wake:512,near:3},{sims:3,px:15e5,dpr:1.5,lite:1,msaa:4,refl:.33,bloom:1,shadow:1024,wake:1024,near:5},{sims:8,px:22e5,dpr:1.75,lite:0,msaa:4,refl:.5,bloom:1,shadow:2048,wake:1024,near:9},{sims:16,px:27e5,dpr:2,lite:0,msaa:4,refl:.75,bloom:1,shadow:4096,wake:2048,near:16}],za=class{constructor(t,e){this.cv=t,this.qi=e;let i=this.Q=Dv[e],n=this.gl=new Gl({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!0});if(n.autoClear=!1,n.outputColorSpace=Fn,n.toneMapping=un,n.info.autoReset=!1,n.shadowMap.enabled=!!i.shadow,n.shadowMap.type=Gs,this.sc=new ys,this.cam=new Pi(50,1,.25,5200),this.tex=Xd(n),this.sky=new sc(n,this.tex),this.shore=new rc,this.water=new ac(this.tex,this.sky,i),this.sc.add(this.sky.dome,this.shore.g,this.water.mesh),this.sun=new ma(16777215,1),this.hemi=new da(16777215,2245700,1),this.sc.add(this.sun,this.sun.target,this.hemi),i.shadow){let a=this.sun.shadow;this.sun.castShadow=!0,a.mapSize.set(i.shadow,i.shadow),a.bias=-6e-4,a.normalBias=.035;let o=a.camera;o.left=o.bottom=-22,o.right=o.top=22,o.near=1,o.far=140,a.radius=2.2}this.gN=96,this.gd=new Uint8Array(this.gN*this.gN*4).fill(128),this.gt=new Sn(this.gd,this.gN,this.gN,Mi),this.gt.minFilter=this.gt.magFilter=Fe,this.gt.needsUpdate=!0,this.water.u.uGust.value=this.gt,this.gn=0,this.wk=new qe(i.wake,i.wake,{type:di,depthBuffer:!1,minFilter:_i,generateMipmaps:!0}),this.wsc=new ys,this.wcam=new is(-1,1,1,-1,-50,50),this.water.u.uWake.value=this.wk.texture,this.wsize=240,this.rcam=new Pi,this.rt=null,this.w=this.h=0,this.t=0,this.exp=1,this.up=new O(0,1,0),this.hideRefl=[],this.sat=1.04;let s={vertexShader:kv,depthTest:!1,depthWrite:!1};this.mDown=new we({...s,uniforms:{t:{value:null},px:{value:new Ft},th:{value:0}},fragmentShader:"varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float th;vec3 s(vec2 o){vec3 c=texture2D(t,vUv+o*px).rgb;return min(c,vec3(24.));}void main(){vec3 a=s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;if(th>0.){float l=max(a.r,max(a.g,a.b));a*=smoothstep(th,th*2.4,l);}gl_FragColor=vec4(a,1.);}"}),this.mUp=new we({...s,uniforms:{t:{value:null},px:{value:new Ft},k:{value:1}},blending:$s,blendSrc:Wi,blendDst:Wi,transparent:!0,fragmentShader:"varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float w=(x==0?2.:1.)*(y==0?2.:1.)/16.;c+=texture2D(t,vUv+vec2(x,y)*px).rgb*w;}gl_FragColor=vec4(c*k,1.);}"}),this.mOut=new we({...s,uniforms:{t:{value:null},b:{value:null},kb:{value:.07},ex:{value:1},satu:{value:1.04},vig:{value:.22},fl:{value:0},tint:{value:new O(1,1,1)}},fragmentShader:`varying vec2 vUv;uniform sampler2D t,b;uniform float kb,ex,satu,vig,fl;uniform vec3 tint;${dn}
      vec3 film(vec3 c){ c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c; c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
      void main(){vec3 c=texture2D(t,vUv).rgb;c=mix(c,texture2D(b,vUv).rgb,kb);c*=ex*tint;vec2 q=vUv-.5;c*=1.-dot(q,q)*vig*1.6;c=mix(film(c),film(c*.86)*vec3(1.),0.);c+=fl;float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,satu),0.);c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));c+=(hash12(gl_FragCoord.xy+.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`})}size(t,e,i){let n=this.Q,s=i||Math.min(n.dpr,window.devicePixelRatio||1);if(t===this.w&&e===this.h&&s===this.d)return;this.w=t,this.h=e,this.d=s;let a=Math.max(2,Math.round(t*s)),o=Math.max(2,Math.round(e*s));if(this.gl.setPixelRatio(1),this.gl.setSize(a,o,!1),this.W=a,this.H=o,this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.freeRT(),this.rt=new qe(a,o,{type:di,samples:n.msaa,minFilter:Fe,magFilter:Fe}),n.refl&&(this.rr=new qe(Math.max(2,Math.round(a*n.refl)),Math.max(2,Math.round(o*n.refl)),{type:di,minFilter:Fe})),this.water.u.uRefl.value=this.rr?this.rr.texture:null,this.water.u.uReflK.value=this.rr?1:0,this.bl=[],n.bloom){let l=a>>1,c=o>>1;for(let h=0;h<6&&l>6&&c>6;h++)this.bl.push(new qe(l,c,{type:di,depthBuffer:!1})),l>>=1,c>>=1}}freeRT(){this.rt&&this.rt.dispose(),this.rr&&this.rr.dispose(),(this.bl||[]).forEach(t=>t.dispose()),this.rr=null}gust(t,e,i,n){let s=this.gN,a=e[0]-60,o=e[1]-60,l=e[2]+60,c=e[3]+60,h=this._go||(this._go={});(!this._gb||this._gb[0]!==a||this._gb[1]!==o)&&(n=!0,this._gb=[a,o,l,c],this.water.u.uGustR.value.set((a+l)/2,(o+c)/2,1/(l-a),1/(c-o)),this.gj=0);let d=n?s:8,f=this.gd;for(let u=0;u<d;u++){let g=this.gj,p=o+(c-o)*(g+.5)/s;for(let m=0;m<s;m++){t.at(a+(l-a)*(m+.5)/s,p,h);let x=Math.min(m,g,s-1-m,s-1-g)/6,v=h.g*(x<0?0:x>1?1:x);f[(g*s+m)*4]=128+(v<-1?-1:v>1?1:v)*127}this.gj=(g+1)%s,this.gj===0&&(this.gt.needsUpdate=!0)}}light(t,e,i,n){let s=this.sky.set(t,e,i);this.shore.set(s);let a=s.key,o=s.sunI*(s.isMoon?1.15:1);this.sun.color.setRGB(s.sun[0],s.sun[1],s.sun[2],Fn),this.sun.intensity=o*1.15,this._k=a,this.hemi.color.setRGB(s.amb[0],s.amb[1],s.amb[2],Fn),this.hemi.groundColor.setRGB(.05+s.amb[0]*.15,.1+s.amb[1]*.22,.1+s.amb[2]*.2,Fn),this.hemi.intensity=.62,this.sky.eu.uWat.value.set(.03+s.amb[0]*.1,.08+s.amb[1]*.22,.09+s.amb[2]*.22),this.exp=H(1,2.5,s.night)*(s.dark?1.12:1)*H(1,1.25,V((3.2-s.sunI)/3.2,0,1)*(1-s.night)),this._bk=(this._bk||0)-1,(n||this._bk<=0)&&(this._bk=75,this.sky.bake(!!n||!this.sky.envRT),this.sc.environment=this.sky.envRT.texture);let c=s.amb[0]*.3+s.amb[1]*.55+s.amb[2]*.15;return(n||!this._am)&&(this._am=c),this.sc.environmentIntensity=H(.85,1.1,s.night)*V(c/this._am,.25,1.6),s}setShadow(t,e,i){let n=this._k||[0,1,0];if(this.sun.target.position.set(t,2,e),this.sun.position.set(t+n[0]*70,2+n[1]*70,e+n[2]*70),this.Q.shadow){let s=this.sun.shadow.camera,a=i||22;Math.abs(s.right-a)>.5&&(s.left=s.bottom=-a,s.right=s.top=a,s.updateProjectionMatrix())}}render(){let t=this.gl,e=this.cam,i=this.water.u;t.info.reset(),e.updateMatrixWorld();{let s=this.wsize,a=this.wx||0,o=this.wz||0;this.wcam.left=-s/2,this.wcam.right=s/2,this.wcam.top=s/2,this.wcam.bottom=-s/2,this.wcam.position.set(a,10,o),this.wcam.up.set(0,0,1),this.wcam.lookAt(a,0,o),this.wcam.updateProjectionMatrix();let l=t.getRenderTarget();t.setRenderTarget(this.wk),t.setClearColor(0,0),t.clear(),t.render(this.wsc,this.wcam),t.setRenderTarget(l),i.uWakeR.value.set(a,o,-1/s,1/s)}if(this.rr){let s=this.rcam,a=e.position;s.position.set(a.x,-a.y,a.z),s.projectionMatrix.copy(e.projectionMatrix),s.near=e.near,s.far=e.far;let o=new Qt().makeScale(1,-1,1);s.matrixAutoUpdate=!1,s.matrixWorldAutoUpdate=!1,s.matrixWorld.copy(o).multiply(e.matrixWorld).multiply(new Qt().makeScale(1,-1,1)),s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.projectionMatrixInverse.copy(s.projectionMatrix).invert();let l=[this.water.mesh,this.sky.dome,...this.hideRefl].map(d=>[d,d.visible]);l.forEach(d=>{d[0].visible=!1});let c=t.shadowMap.autoUpdate,h=t.getRenderTarget();t.setRenderTarget(this.rr),t.setClearColor(0,0),t.clear(),this.onRefl&&this.onRefl(!0),t.render(this.sc,s),this.onRefl&&this.onRefl(!1),t.shadowMap.autoUpdate=!1,t.setRenderTarget(h),l.forEach(d=>{d[0].visible=d[1]}),i.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),this._sh=c}t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(this.sc,e),this.rr&&(t.shadowMap.autoUpdate=this._sh),t.setRenderTarget(null);let n=this.rt.texture;if(this.bl.length){let s=this.bl,a=this.rt;s.forEach((o,l)=>{this.mDown.uniforms.t.value=a.texture,this.mDown.uniforms.px.value.set(1/a.width,1/a.height),this.mDown.uniforms.th.value=0,os.run(t,this.mDown,o),a=o});for(let o=s.length-1;o>0;o--){this.mUp.uniforms.t.value=s[o].texture,this.mUp.uniforms.px.value.set(1/s[o].width,1/s[o].height),this.mUp.uniforms.k.value=1;let l=t.getRenderTarget();t.setRenderTarget(s[o-1]),os.q.material=this.mUp,t.render(os.sc,os.cam),t.setRenderTarget(l)}n=s[0].texture,this.mOut.uniforms.kb.value=this.kb==null?.012:this.kb}else this.mOut.uniforms.kb.value=0;this.mOut.uniforms.t.value=this.rt.texture,this.mOut.uniforms.b.value=n,this.mOut.uniforms.ex.value=this.exp*(this.exK||1),this.mOut.uniforms.satu.value=this.sat,os.run(t,this.mOut,null)}free(){this.freeRT(),this.wk.dispose(),this.gt.dispose(),this.tex.free(),this.sky.free(),this.shore.free(),this.water.free(),[this.mDown,this.mUp,this.mOut].forEach(t=>t.dispose()),this.gl.dispose();try{this.gl.forceContextLoss()}catch{}}};var Li=r=>new O(r[0],r[1],r[2]),Xi=class r{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.i=[],this.s={c:[1,1,1],r:.5,me:0,z:0,part:0},this.mx=null}mat(t){return this.s=Object.assign({},this.s,t),this}static col(t){let e=i=>{let n=parseInt(t.slice(i,i+2),16)/255;return n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)};return[e(1),e(3),e(5)]}color(t,e,i){return this.mat({c:r.col(t),r:e??this.s.r,me:i||0,z:0})}zone(t,e,i){return this.mat({c:[1,1,1],z:t,r:e??.3,me:i||0})}part(t){return this.mat({part:t})}tf(t){return this.mx=t,this}_v(t,e,i,n,s){this.mx&&(t=t.clone().applyMatrix4(this.mx),e=e.clone().transformDirection(this.mx));let a=this.s;this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(a.c[0],a.c[1],a.c[2]),this.m.push(a.r,a.me,a.z,a.part),this.u.push(i||0,n||0,s||0)}grid(t,e,i,n){n=n||{};let s=this.p.length/3,a=[],o=[];for(let g=0;g<=i;g++)for(let p=0;p<=e;p++)a.push(Li(t(p/e,g/i))),o.push(new O);let l=e+1,c=[],h=new O,d=new O,f=new O;for(let g=0;g<i;g++)for(let p=0;p<e;p++){let m=g*l+p,x=n.flip?[[m,m+l,m+1],[m+1,m+l,m+l+1]]:[[m,m+1,m+l],[m+1,m+l+1,m+l]];for(let v of x)if(h.subVectors(a[v[1]],a[v[0]]),d.subVectors(a[v[2]],a[v[0]]),f.crossVectors(h,d),!(f.lengthSq()<1e-14)){c.push(v);for(let _ of v)o[_].add(f)}}if(n.wrapU)for(let g=0;g<=i;g++){let p=g*l,m=p+e;o[p].add(o[m]),o[m].copy(o[p])}if(n.wrapV)for(let g=0;g<=e;g++){let p=i*l+g;o[g].add(o[p]),o[p].copy(o[g])}n.sym&&n.sym(a,o,e,i),a.forEach((g,p)=>{let m=o[p];m.lengthSq()<1e-12&&m.set(0,1,0),m.normalize();let x=p%l,v=p/l|0,_=n.uv?n.uv(x/e,v/i):[x/e,v/i,0];this._v(g,m,_[0],_[1],_[2])});let u=this.mx&&this.mx.determinant()<0;return c.forEach(g=>u?this.i.push(s+g[0],s+g[2],s+g[1]):this.i.push(s+g[0],s+g[1],s+g[2])),this}tube(t,e,i,n){n=n||{},i=i||8;let s=t.map(d=>d.isVector3?d:Li(d)),a=s.length,o=[],l=Math.abs(s[1].clone().sub(s[0]).normalize().y)>.9?new O(1,0,0):new O(0,1,0);for(let d=0;d<a;d++){let f=s[Math.min(a-1,d+1)].clone().sub(s[Math.max(0,d-1)]).normalize(),u=new O().crossVectors(l,f).normalize(),g=new O().crossVectors(f,u).normalize();l=g,o.push([f,u,g])}let c=typeof e=="function"?e:()=>e,h=n.sy||1;if(this.grid((d,f)=>{let u=Math.round(f*(a-1)),g=d*Math.PI*2,p=c(u/(a-1)),m=o[u],x=Math.cos(g)*p,v=Math.sin(g)*p*h;return[s[u].x+m[1].x*x+m[2].x*v,s[u].y+m[1].y*x+m[2].y*v,s[u].z+m[1].z*x+m[2].z*v]},i,a-1,{wrapU:!0,uv:n.uv}),n.caps!==!1)for(let d of[0,a-1]){let f=this.p.length/3,u=o[d],g=u[0].clone().multiplyScalar(d?1:-1),p=c(d?1:0);this._v(s[d],g,0,0,0);for(let m=0;m<=i;m++){let x=m/i*Math.PI*2,v=Math.cos(x)*p,_=Math.sin(x)*p*h;this._v(new O(s[d].x+u[1].x*v+u[2].x*_,s[d].y+u[1].y*v+u[2].y*_,s[d].z+u[1].z*v+u[2].z*_),g)}for(let m=0;m<i;m++)d?this.i.push(f,f+1+m,f+2+m):this.i.push(f,f+2+m,f+1+m)}return this}cyl(t,e,i,n,s,a){return this.tube([t,e],o=>i+((n??i)-i)*o,s||10,a)}lathe(t,e,i,n){let s=t.length-1;return this.grid((a,o)=>{let l=t[Math.round(o*s)],c=a*Math.PI*2,h=Math.cos(c)*l[0],d=Math.sin(c)*l[0];return n==="z"?[e[0]+h,e[1]+d,e[2]-l[1]]:[e[0]+h,e[1]+l[1],e[2]+d]},i||14,s,{wrapU:!0,flip:!0})}box(t,e,i,n,s,a,o,l){o=o??.01;let c=n/2,h=s/2,d=a/2,f=new Qt;l&&f.makeRotationFromEuler(new Qi(l[0],l[1],l[2])),f.setPosition(t,e,i);let u=this.mx;this.mx=u?u.clone().multiply(f):f;let g=Math.min(o,c*.9,h*.9,d*.9),p=[[0,1,2,1],[0,1,2,-1],[1,2,0,1],[1,2,0,-1],[2,0,1,1],[2,0,1,-1]],m=[c,h,d],x=(v,_)=>[-_,-_+g,_-g,_][v];for(let[v,_,b,w]of p){let M=this.p.length/3;for(let y=0;y<4;y++)for(let S=0;S<4;S++){let E=[0,0,0];E[v]=x(S,m[v]),E[_]=x(y,m[_]),E[b]=w*m[b];let A=[0,0,0];A[b]=w,(S===0||S===3)&&(E[b]-=w*g*.5,A[v]=(S?1:-1)*.75),(y===0||y===3)&&(E[b]-=w*g*.5,A[_]=(y?1:-1)*.75),this._v(Li(E),Li(A).normalize())}for(let y=0;y<3;y++)for(let S=0;S<3;S++){let E=M+y*4+S;w>0?this.i.push(E,E+1,E+4,E+1,E+5,E+4):this.i.push(E,E+4,E+1,E+1,E+4,E+5)}}return this.mx=u,this}fan(t,e,i){let n=this.p.length/3,s=Li(e).normalize();t.forEach((a,o)=>this._v(Li(a),s,0,0,0));for(let a=1;a<t.length-1;a++){let o=Li(t[a]).sub(Li(t[0])),l=Li(t[a+1]).sub(Li(t[0]));o.cross(l).dot(s)>0?this.i.push(n,n+a,n+a+1):this.i.push(n,n+a+1,n+a)}return this}quad(t,e,i,n,s,a){let o=a?Li(a):new O().crossVectors(Li(e).sub(Li(t)),Li(n).sub(Li(t))).normalize(),l=this.p.length/3;return[t,e,i,n].forEach((c,h)=>this._v(Li(c),o,s?s[h][0]:0,s?s[h][1]:0,s&&s[h][2]||0)),this.i.push(l,l+1,l+2,l,l+2,l+3),this}build(){let t=new Oe;return t.setAttribute("position",new ce(this.p,3)),t.setAttribute("normal",new ce(this.n,3)),t.setAttribute("aC",new ce(this.c,3)),t.setAttribute("aM",new ce(this.m,4)),t.setAttribute("aU",new ce(this.u,3)),t.setIndex(this.i),t}get tris(){return this.i.length/3}};var at={stern:3.95,bow:-4.15,mastZ:-.92,mastY:1.02,mastTop:11.1,boomY:1.74,boomL:3.55,gooZ:-.84,E:3.42,P0:1.84,P1:10.92,jibTack:[0,1.05,-3.98],jibHead:[0,9.35,-1.02],J:2.96,chain:[1.13,.84,-.5],spY:6.15,rudZ:3.78,travZ:1.72,travY:.5,spHead:[0,10.3,-1.08],poleY:1.95,poleZ:-1.02,poleL:3.05},Kd=[[0,1.05],[.08,1.13],[.2,1.24],[.35,1.3],[.48,1.27],[.6,1.15],[.72,.92],[.82,.66],[.9,.41],[.96,.19],[1,.03]],Nv=[[0,.75],[.3,.755],[.6,.82],[1,.985]],Uv=[[0,-.03],[.15,-.15],[.4,-.27],[.65,-.25],[.85,-.13],[1,.02]],Jd=r=>H(at.stern,at.bow,r),We=r=>V((at.stern-r)/(at.stern-at.bow),0,1),Rn=r=>{let t=0;for(let e of[-.03,0,.03])t+=wi(Kd,V(r+e,0,1));return r>.97||r<.03?wi(Kd,r):t/3},Ye=r=>wi(Nv,r)+0;function oc(r,t,e){let i=Rn(r),n=Ye(r),s=wi(Uv,r),a=At(.55,1,r),o=t*Math.PI/2,l=i*H(Math.pow(Math.sin(o),.74),Math.pow(Math.sin(o),1.12),a)*(1-.035*(1-t)*(1-a)),c=s+(n-s)*H(1-Math.pow(Math.cos(o),.92),1-Math.pow(Math.cos(o),1.02),a),h=Math.pow(r,9)*.3*(1-V((c-s)/(n-s),0,1));return[e*l,c,Jd(r)+h]}var mi=.76,An=.3,He=.56,cs=r=>r>He?mi:r>-2.12?H(.8,.4,Math.pow((He-r)/(He+2.12),1.35)):0,Ks=r=>r>He?0:.37*Math.pow(V((r+2.16)/(He+2.16),0,1),.62),Oi=(r,t)=>{let e=Math.max(.05,Rn(t));return Ye(t)+.045*(1-r*r/(e*e))},gi=(r,t)=>Oi(r,We(t)),pn=(r,t)=>{let e=Math.abs(r);if(t>He&&e<mi-.02)return An;if(t<=He&&t>-2.12){let i=cs(t);if(e<i)return Oi(r,We(t))+Ks(t)*Math.pow(Math.max(0,1-Math.pow(e/i,3.2)),.42)}return Oi(r,We(t))},pu=r=>cs(r),Qd=r=>Rn(We(r))-.085;function mu(r){let t=new Xi,e=r?.5:1,i=s=>Math.max(3,Math.round(s*e));for(let s of[1,-1])t.zone(1,.16,0),t.grid((a,o)=>oc(Math.pow(a,.9),o,s),i(46),i(16),{flip:s<0});{t.zone(1,.22);let s=0,a=[];for(let o=0;o<=14;o++)a.push(oc(s,o/14,1));for(let o of[1,-1]){let l=c=>c<An?0:mi-.05+.07*Math.pow(V((c-An)/(Ye(0)-An),0,1),2);t.grid((c,h)=>{let d=Math.min(13,Math.floor(h*14)),f=h*14-d,u=a[d],g=a[d+1],p=H(u[0],g[0],f),m=H(u[1],g[1],f),x=Math.min(p,l(m));return[o*H(x,p,c),m,at.stern+.001+(m>An?.1*(m-An)*(1-c)*0:0)]},4,14,{flip:o<0})}}{for(let s of[1,-1])t.zone(5,.82),t.grid((a,o)=>{let l=H(at.stern,at.bow+.02,o),c=We(l),h=Rn(c)-.035,d=Math.min(cs(l),h),f=H(d,h,a);return[s*f,Oi(f,c)-.004,l]},5,i(54),{flip:s<0});t.zone(5,.82),t.grid((s,a)=>{let o=H(-.5,.5,s),l=H(-1.84,-2.4,a);return[o,Oi(o,We(l))-.0055,l]},6,5,{flip:!1});for(let s of[1,-1]){t.zone(1,.3);let a=[];for(let o=0;o<=i(34);o++){let l=o/i(34),c=Jd(l),h=Rn(l);a.push([s*(h-.02),Ye(l)+.012,c])}if(t.tube(a,.026,r?5:8),!r){t.color("#b9bdc2",.35,.9);let o=a.slice(6,33).map(l=>[l[0]-s*.028,l[1]+.034,l[2]]);t.tube(o,.011,6)}}}{t.zone(5,.85),t.grid((a,o)=>[H(-mi+.04,mi-.04,a),An+.012*Math.cos((a-.5)*3),H(at.stern-.01,He,o)],4,8,{flip:!1}),t.zone(1,.34);for(let a of[1,-1])t.grid((o,l)=>{let c=H(at.stern,He,o),h=Oi(mi,We(c)),d=H(An-.01,h+.008,l),f=mi-.05+.05*Math.pow(l,2.2);return[a*f,d,c]},10,5,{flip:a>0}),r||t.tube([[a*mi,Oi(mi,0)+.006,at.stern],[a*mi,Oi(mi,We(2))+.012,2.1],[a*mi,Oi(mi,We(He))+.012,He+.02]],.02,7);if(!r){t.color("#e9ebee",.5),t.box(0,An+.035,2.55,.06,.05,1.5,.015),t.color("#8e9399",.8);for(let a=0;a<4;a++)t.box(0,An+.016,.95+a*.78,1.38,.004,.012,.001)}t.zone(1,.3);let s=a=>{let o=cs(He),l=V(Math.abs(a)/o,0,1);return Oi(a,We(He))+Ks(He)*Math.pow(1-Math.pow(l,3.2),.42)};t.grid((a,o)=>{let l=H(-mi,mi,a);return[l,H(An-.02,Math.max(Oi(mi,We(He)),s(V(l,-cs(He),cs(He)))),o),He]},18,5,{flip:!1}),t.color("#0d1117",.12),t.box(0,.8,He+.012,.56,.46,.02,.05),t.color("#d9dde1",.4);for(let a of[1,-1])t.box(a*.295,.8,He+.02,.03,.5,.03,.01);if(t.box(0,.555,He+.02,.62,.03,.035,.01),!r)for(let a of[1,-1])t.color("#14181d",.3),t.box(a*.485,.9,He+.02,.16,.13,.035,.015),t.zone(7,.3),t.box(a*.485,.902,He+.039,.13,.095,.004,.002)}{t.zone(1,.26),t.grid((l,c)=>{let h=H(He,-2.13,c),d=cs(h),f=We(h),u=H(-1,1,l),g=Math.sign(u)*Math.pow(Math.abs(u),.8),p=d*g;return[p,Oi(p,f)+Ks(h)*Math.pow(Math.max(0,1-Math.pow(Math.abs(g),3.2)),.42),h]},i(26),i(24),{flip:!1});let s=(l,c)=>{let h=cs(l)*c;return[h,Oi(h,We(l))+Ks(l)*Math.pow(Math.max(0,1-Math.pow(c,3.2)),.42)]};for(let l of[1,-1])t.color("#0b1016",.06,.1),t.grid((c,h)=>{let d=H(.34,-1.5,c),f=Math.pow(Math.sin(Math.PI*V(c*.94+.06,0,1)),.45),u=H(.9965,H(.992,.945,f),h),g=s(d,u);return[l*(g[0]+.006),g[1]+.003,d]},i(18),4,{flip:l<0});let a=l=>Oi(0,We(l))+Ks(l);t.color("#10151b",.08,.1);let o=-1.52;if(t.box(0,a(o)+.022,o,.46,.035,.46,.015,[-.155,0,0]),!r){t.color("#c9cdd2",.35,.7);for(let l of[1,-1])t.box(l*.24,a(o)+.02,o,.018,.03,.5,.006,[-.155,0,0]),t.box(l*.33,a(0)+.012,.05,.022,.025,.95,.008,[-.05,0,0])}t.color("#151b22",.1,.1),t.box(0,a(.22)+.02,.24,.6,.03,.58,.015,[-.055,0,0])}if(t.part(2),t.zone(1,.3),t.grid((s,a)=>{let o=s*Math.PI*2,l=H(.62,-1.15,a),c=H(.3,.2,a),h=.036*(1-.4*a),d=Math.cos(o);return[Math.sin(o)*h*(1+d*.35),l,at.stern+.12+c*.5-d*c*.5]},12,5,{wrapU:!0,flip:!0}),t.color("#c4c8cc",.3,.9),t.box(0,.5,at.stern+.06,.09,.26,.13,.02),t.color("#16191d",.35,.2),t.tube([[0,.66,at.stern+.14],[0,.7,at.stern-.15],[0,.74,at.stern-.7],[0,.78,at.stern-1.22]],s=>.024-.006*s,9),r||(t.color("#2a2f35",.7),t.cyl([0,.775,at.stern-1],[0,.785,at.stern-1.24],.021,.021,9)),t.part(0),!r){t.color("#14171b",.4,.3),t.box(0,at.travY-.02,at.travZ,mi*2-.1,.05,.06,.012),t.color("#4b5057",.3,.8),t.box(0,at.travY+.012,at.travZ,mi*2-.16,.018,.028,.004),t.color("#111418",.35,.3),t.box(0,at.travY+.045,at.travZ,.11,.05,.08,.012),t.cyl([-.02,at.travY+.11,at.travZ],[.02,at.travY+.11,at.travZ],.042,.042,12);for(let s of[1,-1])t.box(s*.66,at.travY+.02,at.travZ,.05,.06,.1,.01)}{let s=(a,o,l,c)=>{t.color("#15181c",.38,.35),t.lathe([[0,0],[.078,0],[.08,.012],[.066,.03],[.056,.075],[.06,.112],[.072,.125]].map(h=>[h[0]*c,h[1]*c]),[a,o,l],r?8:16),t.color("#d7dadd",.16,1),t.lathe([[.072,.125],[.07,.136],[.045,.142],[0,.142]].map(h=>[h[0]*c,h[1]*c]),[a,o,l],r?8:16)};for(let a of[1,-1])s(a*.93,gi(.93,1.3)-.004,1.3,1.05),r||(s(a*.92,gi(.92,2.35)-.004,2.35,.85),s(a*.48,gi(.48,.1)+Ks(.1)*.86,.1,.72))}if(!r){let s=(o,l)=>{let c=Math.max(.05,cs(l)),h=Math.min(.999,Math.abs(o)/c);return Oi(o,We(l))+Ks(l)*Math.pow(1-Math.pow(h,3.2),.42)},a=["#c62828","#1c4fa0","#1d7a4a","#d8dadd"];for(let o of[1,-1]){for(let l=0;l<4;l++){let c=o*(.1+l*.022),h=o*(.3+l*.045),d=[[c,s(c,-.8)+.02,-.8],[o*(.2+l*.035),s(o*(.2+l*.035),-.62)+.016,-.62],[h,s(h,-.35)+.014,-.35],[h,s(h,.28)+.014,.28],[h,s(h,.46)+.016,.46]];t.color(a[(l+(o>0?0:2))%4],.85),t.tube(d,.0075,5,{caps:!1})}t.color("#0f1215",.45),t.box(o*.368,s(.368,.3)+.028,.3,.2,.045,.12,.012),t.color("#24292f",.4);for(let l=0;l<4;l++)t.box(o*(.3+l*.045),s(.36,.3)+.058,.33,.03,.02,.09,.005);t.color("#0f1215",.45),t.box(o*.29,s(.29,-.36)+.022,-.36,.16,.035,.06,.01)}for(let o of[1,-1])t.color("#3b4047",.35,.7),t.box(o*.86,gi(.86,-.05)+.012,-.05,.035,.018,.8,.004),t.color("#111418",.4),t.box(o*.86,gi(.86,-.05)+.045,-.1,.05,.06,.09,.01),t.color("#d8dadd",.85),t.tube([[o*.86,gi(.86,0)+.06,-.05],[o*.9,gi(.9,.6)+.04,.6],[o*.93,gi(.93,1.25)+.06,1.25]],.0075,5,{caps:!1})}{t.color("#d3d7da",.2,1);let s=[2.75,1.25,-.35,-1.85],a=[],o=[];for(let c of[1,-1]){let h=[],d=[];for(let x of s){let v=We(x),_=c*(Rn(v)-.05),b=Ye(v);r||t.cyl([_,b,x],[_+c*.02,b+.58,x],.011,.009,6),h.push([_+c*.02,b+.575,x]),d.push([_+c*.012,b+.31,x])}let f=-3.05,u=We(f),g=c*(Rn(u)-.04),p=Ye(u);h.push([g,p+.56,f]),d.push([g,p+.3,f]);let m=c*(Rn(0)-.06);if(h.unshift([m,Ye(0)+.56,at.stern-.08]),d.unshift([m,Ye(0)+.3,at.stern-.08]),t.tube(h,r?.012:.0055,r?3:5,{caps:!1}),r||t.tube(d,.0055,5,{caps:!1}),!r){t.cyl([m,Ye(0),at.stern-.08],[m,Ye(0)+.57,at.stern-.08],.012,.012,7);let x=c*(Rn(We(3.1))-.06);t.cyl([x,Ye(We(3.1)),3.1],[x,Ye(We(3.1))+.57,3.1],.012,.012,7),t.tube([[x,Ye(0)+.57,3.1],[m,Ye(0)+.57,at.stern-.16],[m,Ye(0)+.56,at.stern-.06],[c*.62,Ye(0)+.56,at.stern-.02]],.0125,7),t.cyl([c*.62,Ye(0)+.02,at.stern-.04],[c*.62,Ye(0)+.565,at.stern-.02],.0115,.0115,7)}}let l=[];for(let c=0;c<=16;c++){let h=H(-1,1,c/16),d=H(-4.28,-3.05,Math.pow(Math.abs(h),1.7)),f=We(Math.max(d,-4.1)),u=Math.sign(h)*Math.max((Rn(f)-.02)*Math.pow(Math.abs(h),.35),Math.abs(h)*.2);l.push([u,Ye(f)+.57+.03*(1-h*h),d])}if(t.tube(l,r?.02:.014,r?4:8),!r)for(let c of[1,-1])for(let h of[-3.05,-3.8]){let d=We(h),f=c*(Rn(d)-.035);t.cyl([f,Ye(d),h],[f*1.02,Ye(d)+.575,h-.1*(h<-3.5?1:0)],.013,.013,7)}}{let s=at.mastZ;t.color("#17191c",.28,.25),t.tube([[0,at.mastY,s],[0,4,s-.02],[0,7.5,s-.05],[0,at.mastTop,s-.02]].flatMap((c,h,d)=>h?[c]:[c]),c=>H(.068,.04,Math.pow(c,1.5)),r?6:12,{sy:1.4}),r||(t.color("#aeb3b8",.35,.8),t.box(0,at.mastY+.03,s,.24,.05,.3,.02),t.color("#3a3f45",.4,.5),t.box(0,6.2,s+.075,.02,8.7,.02,.003)),t.color("#17191c",.3,.25);for(let c of[1,-1])t.tube([[c*.04,at.spY,s],[c*.5,at.spY+.06,s+.17],[c*.95,at.spY+.1,s+.34]],h=>H(.026,.014,h),r?4:8,{sy:.5});t.color("#c9ced3",.3,.9);let a=r?.014:.0065,o=at.chain,l=r?3:5;for(let c of[1,-1])t.tube([[c*o[0],o[1],o[2]],[c*.95,at.spY+.1,s+.34],[c*.05,10.2,s]],a,l,{caps:!1}),r||(t.tube([[c*(o[0]-.06),o[1],o[2]+.06],[c*.05,at.spY-.05,s]],a*.9,l,{caps:!1}),t.color("#8d9298",.3,.9),t.cyl([c*o[0],o[1]-.06,o[2]],[c*(o[0]-.01),o[1]+.22,o[2]],.012,.012,6),t.color("#c9ced3",.3,.9));if(t.tube([[0,1,-4.05],[0,9.42,at.mastZ-.06]],a*1.1,l,{caps:!1}),t.tube([[0,at.mastTop-.06,s+.05],[0,.8,at.stern-.02]],a*.9,l,{caps:!1}),!r){t.color("#15181b",.4),t.box(0,at.mastTop+0,s+.02,.06,.05,.3,.01),t.cyl([0,at.mastTop,s-.1],[0,at.mastTop+.26,s-.1],.005,.005,5),t.part(5),t.color("#e02020",.5);let c=at.mastTop+.26,h=s-.1;t.cyl([0,c,h+.16],[0,c,h-.2],.005,.005,5),t.quad([-.001,c-.035,h+.1],[-.001,c+.035,h+.1],[-.001,c+.055,h+.24],[-.001,c-.055,h+.24]),t.quad([.001,c-.035,h+.1],[.001,c-.055,h+.24],[.001,c+.055,h+.24],[.001,c+.035,h+.1]),t.part(0)}}{t.part(1),t.color("#17191c",.3,.2);let s=at.boomY,a=at.gooZ+.06;t.tube([[0,s,a],[0,s+.015,a+at.boomL*.5],[0,s+.03,a+at.boomL]],.056,r?6:12,{sy:1.35}),t.color("#e6e8ea",.4),t.box(0,s+.03,a+at.boomL+.012,.1,.15,.03,.015),r||(t.color("#3a3f45",.4,.5),t.box(0,s+.095,a+at.boomL*.5,.02,.02,at.boomL*.96,.004),t.color("#101317",.4,.3),t.box(0,s-.1,a+2.56,.04,.07,.06,.01),t.cyl([-.018,s-.14,a+2.56],[.018,s-.14,a+2.56],.036,.036,12),t.color("#a9aeb3",.35,.8),t.box(0,s-.06,a+1,.05,.05,.12,.01)),t.color("#8f959b",.35,.7),t.tube([[0,at.mastY+.16,at.mastZ+.1],[0,s-.07,a+1]],r?.018:.02,r?4:8),t.part(0)}if(!r){t.part(7);let s=1.62,a=.62,o=.36;[["#cd2a3e",2],["#ffffff",1],["#436f4d",0]].forEach(([l,c])=>{t.color(l,.8),t.grid((h,d)=>[0,s+o*(c+d)/3,3.72+a*h],8,1,{uv:(h,d)=>[h,d,0]}),t.grid((h,d)=>[0,s+o*(c+d)/3,3.72+a*h],8,1,{uv:(h,d)=>[h,d,0],flip:!0})}),t.part(0)}for(let s of[1,-1]){t.zone(6,.22);let a=1.35,o=-.95;t.grid((l,c)=>{let h=s>0?H(a,o,l):H(o,a,l),d=We(h),f=H(.3,.67,c),u=.8;for(let p=0;p<14;p++){let m=oc(d,u,1);u=V(u+(f-m[1])*.9,.3,1)}let g=oc(d,u,1);return[s*(g[0]+.006),g[1],h]},14,4,{uv:(l,c)=>[l,c,1],flip:!1})}let n=t.build();return n.userData.tris=t.tris,n}var Wt=17,Te=21,Xe=Wt*Te,Cn=Wt+2,us=Te+2,sp=8.55,tp=[[0,2.6],[.12,2.72],[.3,2.74],[.5,2.56],[.68,2.12],[.82,1.5],[.92,.86],[1,.035]],ep=[[0,1.12],[.2,1.8],[.45,2.1],[.65,1.92],[.82,1.34],[.93,.66],[1,.02]],gu=72*K,ip=(r,t)=>(wi(r,V(t-.05,0,1))+wi(r,t)*2+wi(r,V(t+.05,0,1)))/4;function Fv(r,t,e){let i=2*r-1,n=t>.97||t<.03?wi(tp,t):ip(tp,t),s=t>.97||t<.03?wi(ep,t):ip(ep,t),a=i*gu,o=Math.cos(gu);return e[0]=n*Math.sin(a)/Math.sin(gu),e[1]=sp*t-.46*(1-i*i)*Math.pow(1-t,5)+.16*(1-i*i)*Math.sin(Math.PI*t),e[2]=s*(Math.cos(a)-o)/(1-o)+.34*Math.sin(Math.PI*Math.min(1,t*1.04)),e}var Da=new Float64Array(Xe),xu=new Float64Array(Xe),rp=new Float64Array(Xe),ap=new Float64Array(Xe),op=new Float64Array(Xe),lp=new Float64Array(Xe),cp=new Float64Array(Xe),Ov=new Float64Array(Te),sn=new Float64Array(Xe*3),Br=new Float64Array(Xe*2);{let r=[0,0,0];for(let i=0;i<Te;i++)for(let n=0;n<Wt;n++){let s=i*Wt+n;Br[s*2]=n/(Wt-1),Br[s*2+1]=i/(Te-1),Fv(n/(Wt-1),i/(Te-1),r),sn[s*3]=r[0],sn[s*3+1]=r[1],sn[s*3+2]=r[2]}let t=(i,n)=>Math.hypot(sn[i*3]-sn[n*3],sn[i*3+1]-sn[n*3+1],sn[i*3+2]-sn[n*3+2]);for(let i=0;i<Te;i++)for(let n=0;n<Wt;n++){let s=i*Wt+n;n<Wt-1&&(Da[s]=t(s,s+1),Ov[i]+=Da[s]),i<Te-1&&(xu[s]=t(s,s+Wt)),n<Wt-1&&i<Te-1&&(rp[s]=t(s,s+Wt+1),ap[s]=t(s+1,s+Wt)),n<Wt-2&&(op[s]=t(s,s+2)),i<Te-2&&(lp[s]=t(s,s+2*Wt))}let e=[0,0,0];for(let i=0;i<Xe;i++)cp[i]=Math.max(.02,hp(sn,i,e))}function hp(r,t,e){let i=t%Wt,n=(t-i)/Wt,s=(i?t-1:t)*3,a=(i<Wt-1?t+1:t)*3,o=(n?t-Wt:t)*3,l=(n<Te-1?t+Wt:t)*3,c=r[a]-r[s],h=r[a+1]-r[s+1],d=r[a+2]-r[s+2],f=r[l]-r[o],u=r[l+1]-r[o+1],g=r[l+2]-r[o+2];return e[0]=u*d-g*h,e[1]=g*c-f*d,e[2]=f*h-u*c,Math.hypot(e[0],e[1],e[2])}var Bv=(()=>{let r=0;for(let t=0;t<Te-1;t++)r+=xu[t*Wt];return r})();var fs=[0,gi(0,-2.72)+.3,-2.72],ka=[0,at.spHead[1]+.12,at.spHead[2]-.02],hs=[0,at.poleY,at.poleZ-.01];var Hv=[0,0,0];function np(r,t,e,i){let n=V((r-90)*.7,4,61)*K,s=Math.cos(n),a=Math.sin(n),o=at.poleL;e.tx=hs[0]+t*o*a,e.ty=hs[1]+.1,e.tz=hs[2]-o*s;let l=wi([[80,34],[100,39],[135,60],[160,80],[180,91]],r),c=(180-r+l)*K,h=5.14;return e.cx=e.tx-t*Math.sin(c)*h,e.cy=e.ty+.08+.25*At(150,95,r)+(i||0)*.4,e.cz=e.tz-Math.cos(c)*h-(i||0)*.5,e}var Or=(r,t,e,i)=>(1-i)*(1-i)*r+2*i*(1-i)*t+i*i*e,lc=class{constructor(t){this.X=new Float64Array(Xe*3),this.Q=new Float64Array(Xe*3),this.V=new Float64Array(Xe*3),this.W=new Float64Array(Xe),this.F=new Float64Array(Xe*3),this.G=new Float64Array(Xe*3),this.seed=t||0,this.on=!1,this.reset(),this.P=[0,0,0],this.S=[0,0,0],this.Hd=[0,0,0],this.e1=[0,0,0],this.e2=[0,0,0],this.t1={},this.t2={},this.acc=0,this.pop=0}reset(){this.h=0,this.g=1,this.pl=0,this.pg=1,this.fl=0,this.A=150,this.U=4,this.fr=!0,this.vis=!1,this.ez=0,this.wv=0}full(t){this.h=1,this.g=0,this.pl=1,this.pg=t.side,this.fl=1,this.A=Math.abs(t.awa)/K,this.U=t.aws*.5144,this.vis=!0,this.fr=!0}phase(t,e){let i=t.spT>.5,n=Math.abs(t.awa)/K;this.up=i,i?(this.pl=this.g<.72?pi(this.pl,1,e/.8):this.pl,this.h=pi(this.h,1,e/1.75),this.h>.84&&(this.g=pi(this.g,0,e/1.05))):(this.pl=pi(this.pl,0,e/.7),this.h>.02&&(this.g=pi(this.g,1,e/1)),this.g>.8&&(this.h=pi(this.h,0,e/1.75))),this.vis&&this.h>.5?this.pg=pi(this.pg,t.side,e*1.15):this.pg=pi(this.pg,t.side,e*6);let s=i?H(.1,1,At(.7,.98,this.h)):H(.06,1,At(.55,.05,this.g));this.fl=me(this.fl,s,i?3.4:5,e),this.A=me(this.A,V(n,60,180),2.4,e),this.U=me(this.U,V(t.aws*.5144,1.4,9),2,e),this.vis=this.h>.015||i}rig(t,e,i){let n=np(this.A,1,this.t1,this.ez),s=np(this.A,-1,this.t2,this.ez),a=At(-1,1,this.pg),o=At(0,1,1-this.g),l=this.P,c=this.S,h=this.B||(this.B=[0,0,0]);h[0]=fs[0],h[1]=fs[1],h[2]=fs[2];let d=Math.sin(i*1.55+this.seed+.7*Math.sin(i*.53+this.seed*2));this.ez=me(this.ez,.45*d*d*d+V(t.g||0,-.6,.8)*.5,1.8,e);let f=Math.sin(Math.PI*a)*.25,u=H(s.cx,n.tx,a),g=H(s.cy,n.ty,a)+f,p=H(s.cz,n.tz,a),m=H(s.tx,n.cx,a),x=H(s.ty,n.cy,a)+f,v=H(s.tz,n.cz,a),_=.9*Math.sin(Math.PI*o);l[0]=Or(h[0],-1.2,m,o),l[1]=Or(h[1],2.1,x,o),l[2]=Or(h[2],-4.4,v,o),c[0]=Or(h[0],1.2,u,o),c[1]=Or(h[1],2.1,g,o),c[2]=Or(h[2],-4.4,p,o);let b=this.h,w=b*b*(3-2*b)*.55+b*.45,M=this.Hd;M[0]=H(h[0],ka[0],w),M[1]=H(h[1]+.1,ka[1]-.26,w),M[2]=H(h[2],ka[2]-.16,w),this.eh=w;let y=this.e1,S=this.e2,E=At(0,1,this.pl),A=this.pg>=0?1:-1;{let I=H(l[0],hs[0],a),T=H(l[1],hs[1],a),P=H(l[2],hs[2],a),L=H(hs[0],c[0],a),N=H(hs[1],c[1],a),B=H(hs[2],c[2],a),G=Math.sin(Math.PI*a)*.34;P-=G,B-=G;let j=A*.6,q=gi(.6,-2)+.07;I=H(A>0?j:j*.62,I,E),T=H(q,T,E),P=H(A>0?-.55:-3.55,P,E),L=H(A>0?j*.62:j,L,E),N=H(q,N,E),B=H(A>0?-3.55:-.55,B,E);let J=L-I,ot=N-T,dt=B-P,Pt=Math.hypot(J,ot,dt)||1,Z=at.poleL,pt=a>.5?0:1;if(a>.98||a<.02)pt?(I=L-J/Pt*Z,T=N-ot/Pt*Z,P=B-dt/Pt*Z):(L=I+J/Pt*Z,N=T+ot/Pt*Z,B=P+dt/Pt*Z);else{let wt=(I+L)/2,zt=(T+N)/2,xt=(P+B)/2,Gt=Z/2/Pt;I=wt-J*Gt,T=zt-ot*Gt,P=xt-dt*Gt,L=wt+J*Gt,N=zt+ot*Gt,B=xt+dt*Gt}y[0]=I,y[1]=T,y[2]=P,S[0]=L,S[1]=N,S[2]=B}this.k=a,this.op=o}shape(t,e){let i=this.P,n=this.S,s=this.Hd,a=this.B,o=this.op,l=this.fl,c=n[0]-i[0],h=n[1]-i[1],d=n[2]-i[2],f=Math.hypot(c,h,d)||1,u=(i[0]+n[0])/2,g=(i[1]+n[1])/2,p=(i[2]+n[2])/2,m=s[0]-u,x=s[1]-g,v=s[2]-p,_=Math.hypot(m,x,v)||1;f<.3?(c=1,h=0,d=0):(c/=f,h/=f,d/=f),m/=_,x/=_,v/=_;let b=x*d-v*h,w=v*c-m*d,M=m*h-x*c,y=Math.hypot(b,w,M)||1;b/=y,w/=y,M/=y;let S=f/5.2,E=_/sp,A=1+.03*Math.sin(t*1.2+this.seed)+.02*Math.sin(t*3.1+this.seed);for(let I=0;I<Xe;I++){let T=Br[I*2],P=Br[I*2+1],L=2*T-1,N=V(l*1.35-(1-P)*.35,0,1),B=Math.max(o,N*At(0,.5,P)),G=H(H(.1,S,1-P),1,At(0,.55,P))*H(.1,1,B),j=sn[I*3]*G,q=sn[I*3+1]*E,J=sn[I*3+2]*H(.1,1,B)*A+(1-B)*(.1*Math.sin(P*9-t*6+L*2)+.06*Math.sin(P*17-t*9.5))*P;e[I*3]=u+c*j+m*q+b*J,e[I*3+1]=g+h*j+x*q+w*J,e[I*3+2]=p+d*j+v*q+M*J}}sim(t,e,i,n){let s=this.X,a=this.V,o=this.Q,l=this.W,c=this.F;this.fr&&(this.shape(i,s),a.fill(0),this.fr=!1,this.acc=0,this.E=this.fl),this.acc+=Math.min(e,.05);let h=1/360,d=Math.floor(this.acc/h+.001);if(d<1)return;this.acc-=d*h,d>16&&(d=16);let f=V(Math.abs(t.awa),.9,Math.PI)*(t.awa<0?-1:1),u=this.U,g=Math.sin(n),p=Math.cos(n),m=-Math.sin(f),x=Math.cos(f),v=m*p,_=-m*g,b=x,w=-2.3*g,M=-2.3*p,y=V(3.4+u*1.35,5,13),S=this.fl,E=V(-(t.w||0),-1,1)*.55,A=0,I=0,T=Hv,P=this.seed,L=y*1.95*S*this.E,N=y*.95*H(.55,1,S),B=this.eh*9.25+.75,G=At(112,76,this.A),j=this.P,q=this.S,J=this.Hd,ot=v,dt=_,Pt=b;{let qt=q[0]-j[0],ie=q[1]-j[1],Tt=q[2]-j[2],U=J[0]-(q[0]+j[0])/2,be=J[1]-(q[1]+j[1])/2,Jt=J[2]-(q[2]+j[2])/2,oe=be*Tt-Jt*ie,lt=Jt*qt-U*Tt,Ae=U*ie-be*qt,It=Math.hypot(oe,lt,Ae);if(It>3){ot+=oe/It*1.2,dt+=lt/It*1.2,Pt+=Ae/It*1.2;let Bt=Math.hypot(ot,dt,Pt)||1;ot/=Bt,dt/=Bt,Pt/=Bt}}for(let qt=0;qt<Xe;qt++){let ie=qt*3,Tt=hp(s,qt,T),U=cp[qt],be=T[0]/U,Jt=T[1]/U,oe=T[2]/U,lt=Br[qt*2],Ae=Br[qt*2+1];A+=be*v+Jt*_+oe*b>0?(be*v+Jt*_+oe*b)*U:0,I+=U;let It=1+.2*Math.sin(i*5.1-Ae*6+lt*3+P)+.16*Math.sin(i*8.7+Ae*9-lt*7+P*2)+.1*Math.sin(i*13.9-Ae*15+lt*11),Bt=1/(Tt/U+1e-6),z=v*u*It-a[ie]*.9,R=_*u*It-a[ie+1]*.9,W=b*u*It-a[ie+2]*.9,nt=(z*be+R*Jt+W*oe)*Bt/Math.max(1.2,u),it=nt>0?1:V(1+nt*1.5*G,.1,1),ht=(be*ot+Jt*dt+oe*Pt)*Bt,ft=ht<-.12?0:ht>.3?1:(ht+.12)/.42,tt=L*(.93+.07*It),et=tt*it*ft+N*(nt>0?nt:nt*G),ut=tt*(1-ft)*.85,Et=.32*(1-S*.55),D=et*be+ut*ot+z*Et,Q=et*Jt+ut*dt+R*Et,st=et*oe+ut*Pt+W*Et;c[ie]=D+w+E*-s[ie+2]*2.2,c[ie+1]=Q+M,c[ie+2]=st+E*s[ie]*2.2}this.E=me(this.E,V(A/I*2.1,.12,1),5.5,e);let Z=this.B,pt=B,wt=this.g;for(let qt=0;qt<Te;qt++){let ie=(1-qt/(Te-1))*Bv,Tt=ie>pt;for(let U=0;U<Wt;U++){let be=qt*Wt+U,Jt=be*3;if(Tt){l[be]&&(a[Jt]=a[Jt+1]=a[Jt+2]=0),l[be]=0;let oe=U*.82+qt*.5+P,lt=.1+.05*Math.sin(U*2.1),Ae=Z[0]+Math.cos(oe)*lt,It=Z[1]-.1,Bt=Z[2]+Math.sin(oe)*lt,z=this.up?1:Math.min(1,e*14);s[Jt]+=(Ae-s[Jt])*z,s[Jt+1]+=(It-s[Jt+1])*z,s[Jt+2]+=(Bt-s[Jt+2])*z}else l[be]=1}}let zt=At(.55,.95,S)*At(.55,.05,wt)*At(74,96,this.A)*1.5;if(zt>.02){let qt=this.G,ie=1-Math.exp(-zt*e);this.shape(i,qt);for(let Tt=0;Tt<Xe;Tt++)if(l[Tt]){let U=Tt*3;s[U]+=(qt[U]-s[U])*ie,s[U+1]+=(qt[U+1]-s[U+1])*ie,s[U+2]+=(qt[U+2]-s[U+2])*ie}}let xt=this.P,Gt=this.S,Ge=this.Hd,$t=this.pg>0?1:0,xe=At(.05,0,wt)*At(.9,1,Math.abs(this.pg))*(this.pl>.95?1:0),Ce=H(.3,0,xe),ae=H(.32,.16,At(.25,0,wt)),Ze=$t?Ce:ae,De=$t?ae:Ce,Di=0,Pe=Wt-1,Ni=Math.exp(-H(1.9,.9,S)*h),Ke=.03+.1*S;for(let qt=0;qt<d;qt++){for(let Tt=0,U=0;U<Xe;U++,Tt+=3){if(!l[U]){o[Tt]=s[Tt],o[Tt+1]=s[Tt+1],o[Tt+2]=s[Tt+2];continue}a[Tt]=a[Tt]*Ni+c[Tt]*h,a[Tt+1]=a[Tt+1]*Ni+c[Tt+1]*h,a[Tt+2]=a[Tt+2]*Ni+c[Tt+2]*h,o[Tt]=s[Tt],o[Tt+1]=s[Tt+1],o[Tt+2]=s[Tt+2],s[Tt]+=a[Tt]*h,s[Tt+1]+=a[Tt+1]*h,s[Tt+2]+=a[Tt+2]*h}this.pin(Di,xt,De),this.pin(Pe,Gt,Ze),this.pinHead(Ge);let ie=this.od=!this.od;La(s,l,Wt,Te,xu,Wt,ie,1,Ke),La(s,l,Wt-1,Te,Da,1,ie,1,Ke),ie?La(s,l,Wt-1,Te-1,rp,Wt+1,ie,.55,.02):Vv(s,l,ap,.55,.02),qt&1&&(La(s,l,Wt,Te-2,lp,2*Wt,ie,.16,.05*S+.008),La(s,l,Wt-2,Te,op,2,ie,.16,.04*S+.006)),this.pin(Di,xt,De),this.pin(Pe,Gt,Ze),this.pinHead(Ge);for(let Tt=0,U=0;U<Xe;U++,Tt+=3)l[U]&&(a[Tt]=(s[Tt]-o[Tt])/h,a[Tt+1]=(s[Tt+1]-o[Tt+1])/h,a[Tt+2]=(s[Tt+2]-o[Tt+2])/h)}for(let qt=0,ie=0;ie<Xe;ie++,qt+=3){if(!l[ie])continue;let Tt=s[qt],U=s[qt+1],be=s[qt+2],Jt=Math.abs(Tt)<1.25&&be>-4.2&&be<3.9,oe=Jt?gi(V(Tt,-1.2,1.2),be)+.05:-Tt*g/p+.12;U<oe&&(s[qt+1]=oe,a[qt+1]<0&&(a[qt+1]=0),a[qt]*=.8,a[qt+2]*=.8)}}pin(t,e,i){if(!this.W[t])return;let n=this.X,s=t*3,a=n[s]-e[0],o=n[s+1]-e[1],l=n[s+2]-e[2],c=Math.sqrt(a*a+o*o+l*l);if(c>i){let h=i/(c||1);n[s]=e[0]+a*h,n[s+1]=e[1]+o*h,n[s+2]=e[2]+l*h}}pinHead(t){let e=this.X,i=(Te-1)*Wt;for(let n=0;n<Wt;n++,i++){if(!this.W[i])continue;let s=i*3,a=(n/(Wt-1)-.5)*.06;e[s]=t[0]+a,e[s+1]=t[1],e[s+2]=t[2]}}};function La(r,t,e,i,n,s,a,o,l){let c=s*3;for(let h=0;h<i;h++){let d=a?h:i-1-h;if(s===Wt&&d>=Te-1)continue;let f=d*Wt,u=f*3;for(let g=0;g<e;g++,f++,u+=3){let p=u+c,m=t[f],x=t[f+s],v=m+x;if(v===0)continue;let _=r[p]-r[u],b=r[p+1]-r[u+1],w=r[p+2]-r[u+2],M=_*_+b*b+w*w,y=n[f],S=Math.sqrt(M)+1e-9,E=S-y,A=E*(E>0?o:l)/(S*v);r[u]+=_*A*m,r[u+1]+=b*A*m,r[u+2]+=w*A*m,r[p]-=_*A*x,r[p+1]-=b*A*x,r[p+2]-=w*A*x}}}function Vv(r,t,e,i,n){for(let s=Te-2;s>=0;s--)for(let a=0;a<Wt-1;a++){let o=s*Wt+a,l=(o+1)*3,c=(o+Wt)*3,h=t[o+1],d=t[o+Wt],f=h+d;if(f===0)continue;let u=r[c]-r[l],g=r[c+1]-r[l+1],p=r[c+2]-r[l+2],m=Math.sqrt(u*u+g*g+p*p)+1e-9,x=m-e[o],v=x*(x>0?i:n)/(m*f);r[l]+=u*v*h,r[l+1]+=g*v*h,r[l+2]+=p*v*h,r[c]-=u*v*d,r[c+1]-=g*v*d,r[c+2]-=p*v*d}}function vu(r,t,e,i){let n=1-.46*(i||0);for(let a=0;a<Te;a++)for(let o=0;o<Wt;o++){let l=a*Wt+o,c=e+((a+1)*Cn+o+1)*4,h=l*3;t[c]=r[h],t[c+1]=r[h+1],t[c+2]=r[h+2];let d=o?l-1:l,f=o<Wt-1?l+1:l,u=(o?Da[l-1]:0)+(o<Wt-1?Da[l]:0),g=d*3,p=f*3,m=0;o&&(m+=Math.hypot(r[h]-r[g],r[h+1]-r[g+1],r[h+2]-r[g+2])),o<Wt-1&&(m+=Math.hypot(r[p]-r[h],r[p+1]-r[h+1],r[p+2]-r[h+2])),t[c+3]=m/u*n}let s=(a,o)=>e+(o*Cn+a)*4;for(let a=1;a<=Te;a++)for(let o=0;o<4;o++)t[s(0,a)+o]=2*t[s(1,a)+o]-t[s(2,a)+o],t[s(Cn-1,a)+o]=2*t[s(Cn-2,a)+o]-t[s(Cn-3,a)+o];for(let a=0;a<Cn;a++)for(let o=0;o<4;o++)t[s(a,0)+o]=2*t[s(a,1)+o]-t[s(a,2)+o],t[s(a,us-1)+o]=2*t[s(a,us-2)+o]-t[s(a,us-3)+o]}var cc=O,Gv=58,hc=class{constructor(t,e,i){this.b=e,this.n=i;let n=this.N=i*Gv,s=new Bs(1,1,1,6,1,!0);s.translate(0,.5,0),this.mat=new fi({roughness:.85,metalness:0}),this.m=new vi(s,this.mat,n),this.m.frustumCulled=!1,this.m.castShadow=!1,this.m.receiveShadow=!!t.Q.shadow,this.m.count=0,this.m.renderOrder=-19;let a=new te(1,1,1);for(let l=0;l<n;l++)this.m.setColorAt(l,a);let o=l=>new te(...Xi.col(l));this.c={sz:o("#e9e4d6"),j:o("#2f6fd0"),l:o("#c9483a"),s:o("#1f9a57"),g:o("#d6322b"),h:o("#e8d9b0"),t:o("#3a3f47")},this.M=new Qt,this.a=new cc,this.d=new cc,this.q=new ii,this.up=new cc(0,1,0),this.s=new cc,this.p0=[0,0,0],this.p1=[0,0,0]}seg(t,e,i,n,s){if(this.k>=this.N)return;let a=this.a.set(e[0],e[1],e[2]).applyMatrix4(t.vis.m),o=this.d.set(i[0],i[1],i[2]).applyMatrix4(t.vis.m).sub(a),l=o.length();l<.01||(o.divideScalar(l),this.q.setFromUnitVectors(this.up,o),this.M.compose(a,this.q,this.s.set(n,l,n)),this.m.setMatrixAt(this.k,this.M),this.m.setColorAt(this.k,s),this.k++)}rope(t,e,i,n,s,a,o,l){let c=this.p0,h=this.p1;c[0]=e[0],c[1]=e[1],c[2]=e[2];for(let d=1;d<=s;d++){let f=d/s,u=4*f*(1-f);h[0]=H(e[0],i[0],f)+(l||0)*u,h[1]=H(e[1],i[1],f)-n*u,h[2]=H(e[2],i[2],f),this.seg(t,c,h,a,o),c[0]=h[0],c[1]=h[1],c[2]=h[2]}}update(t,e){this.k=0;let i=0;for(let n of t){let s=this.b[n],a=s.vis;if(i>=this.n||s.cd>42)break;if((a.fade||0)>.05)continue;i++;let o=this.c;{let x=Math.sin(s.boom),v=Math.cos(s.boom),_=-x*2.62,b=at.gooZ+v*2.62,w=at.boomY-.14;for(let M of[-1,1])this.seg(s,[M*.022,at.travY+.11,at.travZ],[_+v*M*.02,w,b+x*M*.02],.0062,o.sz)}let l=a.jh,c=at.J+.05,h=a.ja,d=at.jibTack,f=-Math.sign(a.cs||1),u=gi(.86,-.05)+.09;if(l>.985){let m=[d[0]-Math.sin(h)*c,d[1]+.16,d[2]+Math.cos(h)*c];this.seg(s,m,[f*.86,u,-.1],.0068,o.j),this.seg(s,m,[-f*.1,1.32,at.mastZ-.24],.0064,o.l),this.seg(s,[-f*.1,1.32,at.mastZ-.24],[-f*.52,1.14,-.62],.0064,o.l),this.seg(s,[-f*.52,1.14,-.62],[-f*.86,u,-.1],.0064,o.l)}else if(l<.4){let m=[f*.1,1.02,-1.7];for(let x of[-1,1])this.rope(s,m,[x*.86,u,-.1],.02,3,.0064,x===f?o.j:o.l)}let g=s.spi;g&&g.vis&&this.spin(s,g,o,e);let p=s.crew;if(p&&p[3].h){let m=p[3].h[p[3].hh||0];this.seg(s,[s.tipx,.8,s.tipz],m,.0125,o.t);let x=p[2],v=x.h,_=x.gs>0?1:0;if(v&&!x.path.length){if(g&&g.vis){let b=-x.gs;this.rope(s,[b*.93,gi(.93,1.3)+.1,1.36],v[_],.1,4,.0062,o.s)}else this.rope(s,[0,.6,at.travZ],v[_],.05,3,.0062,o.sz);this.seg(s,v[_],v[1-_],.0062,g&&g.vis?o.s:o.sz)}}}this.m.count=this.k,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}spin(t,e,i,n){let s=e.X,a=(Wt-1)*3,o=((Te-1)*Wt+(Wt>>1))*3,l=[s[0],s[1],s[2]],c=[s[a],s[a+1],s[a+2]],h=[s[o],s[o+1],s[o+2]],d=H(.1,.75,e.g)*(1+.12*Math.sin((n||0)*2.1+e.seed));for(let u of[-1,1]){let g=u<0?l:c,p=[u*.97,.9,3.05],m=u===(e.pg>=0?1:-1),x=m?i.g:i.s,v=Math.min(d*(m?.5:1),Math.max(.03,(Math.min(g[1],p[1])-gi(.9,0))*.8+.1));this.rope(t,g,p,v,8,.0072,x,u*.16*e.g),this.seg(t,p,[u*.93,gi(.93,1.3)+.06,1.36],.0068,x)}this.rope(t,h,ka,0,e.h<.97?3:1,.0066,i.h);let f=At(.25,1,e.pl);if(f>.02){let u=[(e.e1[0]+e.e2[0])/2,(e.e1[1]+e.e2[1])/2,(e.e1[2]+e.e2[2])/2];this.rope(t,[0,5.3,at.mastZ-.08],[u[0],u[1]+.04,u[2]],.04*(1-f),2,.0058,i.t),this.rope(t,[0,gi(0,-2.5)+.05,-2.5],[u[0],u[1]-.04,u[2]],.05,2,.0058,i.t)}}free(){this.m.geometry.dispose(),this.mat.dispose(),this.m.dispose()}};var Wv=`precision highp sampler2D; uniform sampler2D uSp; attribute vec4 iD; attribute vec3 iR; attribute vec3 iC1,iC2,iC3; varying vec2 vQ; varying vec4 vDD; varying vec3 vC1,vC2,vC3; varying vec3 vTu; varying vec2 vSq; varying float vPat; uniform float uT;
vec4 bsp(float t){ float a=1.-t,t2=t*t,t3=t2*t; return vec4(a*a*a,4.-6.*t2+3.*t3,1.+3.*t+3.*t2-3.*t3,t3)*.16666667; } vec4 bsd(float t){ float a=1.-t; return vec4(-a*a,3.*t*t-4.*t,1.+2.*t-3.*t*t,t*t)*.5; }
void spE(vec2 q,out vec4 P,out vec3 Du,out vec3 Dv){ vec2 g=clamp(q,0.,1.)*vec2(${Wt-1}.,${Te-1}.),c=min(floor(g),vec2(${Wt-2}.,${Te-2}.)),f=g-c; vec4 bu=bsp(f.x),bv=bsp(f.y),du=bsd(f.x),dv=bsd(f.y); ivec2 o=ivec2(int(c.x),int(iR.x+.5)*${us}+int(c.y)); P=vec4(0.); Du=vec3(0.); Dv=vec3(0.);
 for(int j=0;j<4;j++){ vec4 a=texelFetch(uSp,o+ivec2(0,j),0),b=texelFetch(uSp,o+ivec2(1,j),0),d=texelFetch(uSp,o+ivec2(2,j),0),e=texelFetch(uSp,o+ivec2(3,j),0); vec4 s=a*bu.x+b*bu.y+d*bu.z+e*bu.w; vec3 w=a.xyz*du.x+b.xyz*du.y+d.xyz*du.z+e.xyz*du.w; P+=s*bv[j]; Du+=w*bv[j]; Dv+=s.xyz*dv[j]; } }`,up="vec4 P4; vec3 Du,Dv; spE(uv,P4,Du,Dv); vec3 nO=normalize(cross(Du,Dv)+vec3(0.,1e-5,0.)); { float e=smoothstep(.80,1.,iR.y>0.?1.-uv.x:uv.x)*sin(3.1416*min(1.,uv.y*1.03)); P4.xyz+=nO*e*.045*(sin(uT*21.-uv.y*31.+iR.z)*.6+sin(uT*33.+uv.y*47.)*.4); }",$v=`varying vec2 vQ; varying vec4 vDD; varying vec3 vC1,vC2,vC3; varying vec3 vTu; varying vec2 vSq; varying float vPat; uniform sampler2D uAtl,uLogo; uniform float uTr,uNightK,uT;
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
vec4 dcs(vec2 q,vec4 r,vec2 o,vec2 s){ vec2 t=(q-r.xy)/(r.zw-r.xy); if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return vec4(0.); if(!gl_FrontFacing) t.x=1.-t.x; return texture2D(uAtl,vDD.xy+(o+vec2(t.x,1.-t.y)*s)*vDD.z); }`,qv=`#include <normal_fragment_maps>
 { float sq=clamp(vSq.x,.06,1.); float fo=clamp(sqrt(max(0.,1./(sq*sq)-1.))*.62,0.,1.35)*smoothstep(1.02,.90,sq); float ph=6.2832*(vQ.x*9.+.42*sin(vQ.y*8.+vPat*2.+uT*.6)+.20*sin(vQ.y*19.-uT*1.1)); vec3 tu=normalize(vTu)*(gl_FrontFacing?1.:1.); float w1=smoothstep(3.6,1.4,fwidth(ph)); normal=normalize(normal+tu*(fo*(cos(ph)+.35*cos(ph*2.3+1.))*w1+gB*.34)); }`,Xv=`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 Ld=directionalLights[0].direction; float tl=max(dot(-normal,Ld),0.); float sT=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 { DirectionalLightShadow ds=directionalLightShadows[0]; vec4 sc=vDirectionalShadowCoord[0]; sc.z-=.0036*sc.w; sT=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,sc):1.; }
#endif
 vec3 tc=diffuseColor.rgb; tc=tc*mix(vec3(1.),tc,.4); float ly=mix(.35,1.,clamp(vSq.x,0.,1.)); reflectedLight.directDiffuse+=tc*directionalLights[0].color*(1.02*tl+.14)*uTr*sT*ly*.3183*(1.-gS*.35); }
#endif
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.90,.74)*uNightK*mix(.075,.022,vQ.y);`,fp=(r,t,e,i,n)=>{if(Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+Wv),i&&(r.vertexShader=r.vertexShader.replace("#include <beginnormal_vertex>",i)),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",e),i&&(r.vertexShader=r.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 { mat3 im=mat3(instanceMatrix); vTu=normalMatrix*(im*Du); }`)),n){r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+$v);for(let[s,a]of n)r.fragmentShader.includes(s)||console.warn("hiányzó árnyaló-részlet",s),r.fragmentShader=r.fragmentShader.replace(s,a)}},uc=class{constructor(t,e,i,n,s){this.E=t,this.b=e,this.n=n;let a=this.N=e.length,o=t.Q,l=o.lite;this.g=new ti,this.T=new Float32Array(Cn*us*a*4);let c=this.tex=new Sn(this.T,Cn,us*a,Mi,bi);c.minFilter=c.magFilter=ze,c.generateMipmaps=!1,c.needsUpdate=!0,this.U={...i,uSp:{value:c},uLogo:{value:jv(s)}};let h=new Fi(1,1,l?26:44,l?34:56);[["iD",4],["iR",3],["iC1",3],["iC2",3],["iC3",3]].forEach(([x,v])=>h.setAttribute(x,new ai(new Float32Array(a*v),v).setUsage(qi)));let f=new fi({roughness:.46,metalness:0,side:Be,envMapIntensity:.9});o.msaa>1&&(f.alphaToCoverage=!0,f.defines={...f.defines,SIMA:1});let u="vec3 transformed=P4.xyz; vQ=uv; vDD=iD; vC1=iC1; vC2=iC2; vC3=iC3; vSq=vec2(clamp(P4.w,0.,1.2),0.); vPat=floor(iR.z*.01);";f.onBeforeCompile=x=>fp(x,this.U,u,up+" vec3 objectNormal=nO;",[["#include <color_fragment>",`#include <color_fragment>
 FADEOUT(vDD.w) vec3 cc; float shd; spin(vQ,cc,shd); if(vPat<.5){ vec2 t=(vQ-vec2(.225,.425))/vec2(.55,.142); t.x+=(t.y-.5)*0.; if(t.x>0.&&t.y>0.&&t.x<1.&&t.y<1.){ if(!gl_FrontFacing) t.x=1.-t.x; vec4 lg=texture2D(uLogo,t); cc=mix(cc,lg.rgb,lg.a*.98); shd=mix(shd,1.,lg.a*.5); } } else { vec4 bd=dcs(vQ,vec4(.36,.395,.64,.585),vec2(0.,.5),vec2(.5,.5)); vec3 bc=dot(vC1,vec3(.3,.6,.1))>.35?vec3(.03,.05,.12):vec3(.95); cc=mix(cc,bc,bd.a*.9); } diffuseColor.rgb=cc*shd;`],["#include <normal_fragment_maps>",qv],["#include <lights_fragment_end>",Xv]]),f.customProgramCacheKey=()=>"spinakker";let g=new Tn({side:Be});g.onBeforeCompile=x=>fp(x,this.U,up+u+"vTu=vec3(0.);",null,null),g.customProgramCacheKey=()=>"spinakker-d";let p=this.m=new vi(h,f,a);p.customDepthMaterial=g,p.frustumCulled=!1,p.castShadow=p.receiveShadow=!!o.shadow,p.renderOrder=-20,p.count=0,this.g.add(p);let m=Yv(l);this.pm=new fi({vertexColors:!0,roughness:.34,metalness:.25}),this.p=new vi(m,this.pm,a),this.p.frustumCulled=!1,this.p.castShadow=!!o.shadow,this.p.renderOrder=-19,this.g.add(this.p),this.V=[0,0,0].map(()=>new O),this.q=new ii,this.X=new Qt,this.one=new O(1,1,1),this.up=new O(0,1,0),e.forEach((x,v)=>{x.spi=new lc(v*1.71+.4),x.spi.row=v,x.spi.pat=x.me?0:1+(v*3+1)%7}),this.fc=0}update(t,e,i){let n=this.b,s=this.m.geometry.attributes,a=0,o=0,l=!1;if(this.fc++,t.forEach((u,g)=>{let p=n[u],m=p.spi,x=p.vis;if(m.phase(p,e),(m.vis||this.fc<3)&&m.rig(p,e,i),!m.vis){m.shown&&(m.shown=!1,m.fr=!0);return}m.shown=!0,o<this.n&&!p.far?(o++,m.sim(p,e,i,x.roll||0),m.an=!1,vu(m.X,this.T,m.row*Cn*us*4,m.g),l=!0):(m.fr=!0,(!m.an||(this.fc+u)%3===0)&&(m.shape(i,m.X),vu(m.X,this.T,m.row*Cn*us*4,m.g),l=!0),m.an=!0),this.m.setMatrixAt(a,x.m);let _=p.col.sp;s.iD.setXYZW(a,x.cell[0],x.cell[1],x.cell[2],x.fade||0),s.iR.setXYZ(a,m.row,m.pg,m.pat*100+u%7),s.iC1.setXYZ(a,_[0][0],_[0][1],_[0][2]),s.iC2.setXYZ(a,_[1][0],_[1][1],_[1][2]),s.iC3.setXYZ(a,_[2][0],_[2][1],_[2][2]),a++}),this.m.count=a,this.sims=o,a){this.m.instanceMatrix.needsUpdate=!0;for(let u in s)s[u].isInstancedBufferAttribute&&(s[u].needsUpdate=!0)}l&&(this.tex.needsUpdate=!0);let c=0,[h,d,f]=this.V;for(let u of t){let g=n[u],p=g.spi;if(g.cd>170||(g.vis.fade||0)>.4)continue;h.fromArray(p.e1),d.fromArray(p.e2).sub(h);let m=d.length()||1;d.divideScalar(m),this.q.setFromUnitVectors(this.up,d),this.X.compose(h,this.q,this.one.set(1,m/at.poleL,1)),this.X.premultiply(g.vis.m),this.p.setMatrixAt(c++,this.X)}this.p.count=c,this.p.instanceMatrix.needsUpdate=!0}free(){this.tex.dispose(),this.U.uLogo.value.dispose()}};function jv(r){let t=document.createElement("canvas");if(t.width=1024,t.height=352,r){let i=t.getContext("2d");i.imageSmoothingQuality="high",i.drawImage(r,0,0,1024,352)}let e=new ts(t);return e.colorSpace=je,e.anisotropy=8,e.generateMipmaps=!0,e.minFilter=_i,e}function Yv(r){let t=at.poleL,e=[[0,0],[.018,0],[.022,.03],[.022,.11],[.036,.12],[.037,.5],[.037,t-.5],[.036,t-.12],[.022,t-.11],[.022,t-.03],[.018,t],[0,t]].map(a=>new Ft(a[0],a[1])),i=new Hs(e,r?6:12),n=i.attributes.position.count,s=new Float32Array(n*3);for(let a=0;a<n;a++){let o=i.attributes.position.getY(a),l=o<.115||o>t-.115,c=Math.abs(o-.3)<.19||Math.abs(o-t+.3)<.19,h=l?[.55,.57,.6]:c?[.62,.02,.03]:[.018,.02,.024];s.set(h,a*3)}return i.setAttribute("color",new ei(s,3)),i}var Ve=1.78,Ut={ua:.186*Ve,fa:.146*Ve,hand:.108*Ve,th:.245*Ve,sh:.246*Ve,an:.039*Ve},Js=19,ee={pel:0,sp:1,ch:2,nk:3,hd:4,cl:[5,9],ua:[6,10],fa:[7,11],ha:[8,12],th:[13,16],sh:[14,17],ft:[15,18]},ds=40*Math.PI/180,Wn=(()=>{let r=[];return r[0]=[0,.53*Ve,0],r[1]=[0,.585*Ve,.012],r[2]=[0,.685*Ve,.012],r[3]=[0,.832*Ve,.022],r[4]=[0,.884*Ve,.004],[-1,1].forEach((t,e)=>{let i=[t*.115*Ve,.792*Ve,.004],n=[t*Math.sin(ds),-Math.cos(ds),0];r[ee.cl[e]]=[t*.03,.8*Ve,-.02],r[ee.ua[e]]=i;let s=r[ee.fa[e]]=[i[0]+n[0]*Ut.ua,i[1]+n[1]*Ut.ua,i[2]];r[ee.ha[e]]=[s[0]+n[0]*Ut.fa,s[1]+n[1]*Ut.fa,s[2]],r[ee.th[e]]=[t*.048*Ve,.53*Ve,0],r[ee.sh[e]]=[t*.048*Ve,.285*Ve,0],r[ee.ft[e]]=[t*.048*Ve,.039*Ve,0]}),r})(),yu=class{constructor(t){this.q=t,this.p=[],this.n=[],this.uv=[],this.z=[],this.si=[],this.sw=[],this.ix=[]}loft(t,e,i,n){this.q<.4&&t.length>5&&(typeof i=="function"&&i||(t=t.filter((g,p)=>p===0||p===t.length-1||!(p&1)||g.zn!=null&&t[p-1].zn!==g.zn||g.zn!=null&&t[p+1]&&t[p+1].zn!==g.zn)));{let u=t[0],g=t[Math.min(t.length-1,1)],p=u.x[1]*u.z[2]-u.x[2]*u.z[1],m=u.x[2]*u.z[0]-u.x[0]*u.z[2],x=u.x[0]*u.z[1]-u.x[1]*u.z[0],v=0;for(let _=1;_<t.length;_++){let b=p*(t[_].c[0]-u.c[0])+m*(t[_].c[1]-u.c[1])+x*(t[_].c[2]-u.c[2]);Math.abs(b)>Math.abs(v)&&(v=b)}n=Object.assign({},n,{flip:v<0})}let s=n.a0==null?0:n.a0,a=n.a1==null?Math.PI*2:n.a1,o=a-s>6.28,l=Math.max(4,Math.round(e*this.q)),c=this.p.length/3,h=t.length,d=(u,g)=>{let p=t[u],m=s+(a-s)*g/l,x=p.e||1,v=Math.cos(m),_=Math.sin(m),b=Math.sign(v)*Math.pow(Math.abs(v),x)*p.rx*(_>0&&p.fx?p.fx:1),w=Math.sign(_)*Math.pow(Math.abs(_),x)*p.rz*(_>0?p.bk||1:p.fr||1);return[p.c[0]+p.x[0]*b+p.z[0]*w,p.c[1]+p.x[1]*b+p.z[1]*w,p.c[2]+p.x[2]*b+p.z[2]*w]};for(let u=0;u<h;u++)for(let g=0;g<=l;g++){let p=d(u,g);n.min&&p[1]<n.min&&(p[1]=n.min);let m=d(u,g-.5),x=d(u,g+.5),v=d(Math.max(0,u-1),g),_=d(Math.min(h-1,u+1),g),b=x[0]-m[0],w=x[1]-m[1],M=x[2]-m[2],y=_[0]-v[0],S=_[1]-v[1],E=_[2]-v[2],A=w*E-M*S,I=M*y-b*E,T=b*S-w*y,P=(Math.hypot(A,I,T)||1)*(n.flip?-1:1);this.p.push(...p),this.n.push(A/P,I/P,T/P),this.uv.push(g/l,u/(h-1)),this.z.push(typeof i=="function"?i(u,g/l,p):t[u].zn!=null?t[u].zn:i),this.wt(t[u].w,p)}for(let u=0;u<h-1;u++)for(let g=0;g<l;g++){let p=c+u*(l+1)+g,m=p+1,x=p+l+1,v=x+1;n.flip?this.ix.push(p,x,m,m,x,v):this.ix.push(p,m,x,m,v,x)}let f=(u,g)=>{let p=t[u],m=this.p.length/3,x=t[u?u-1:1].c,v=[p.c[0]-x[0],p.c[1]-x[1],p.c[2]-x[2]],_=Math.hypot(...v)||1;this.p.push(p.c[0]+v[0]/_*(p.dome||0),p.c[1]+v[1]/_*(p.dome||0),p.c[2]+v[2]/_*(p.dome||0)),this.n.push(v[0]/_,v[1]/_,v[2]/_),this.uv.push(.5,u?1:0),this.z.push(typeof i=="function"?i(u,.5,p.c):p.zn!=null?p.zn:i),this.wt(p.w,p.c);let b=c+u*(l+1);for(let w=0;w<l;w++)g?this.ix.push(b+w,b+w+1,m):this.ix.push(b+w+1,b+w,m)};return o&&!n.open&&(f(0,!1),f(h-1,!0)),this}wt(t,e){let i=typeof t=="function"?t(e):t,n=[0,0,0,0],s=[0,0,0,0];i.slice(0,4).forEach((o,l)=>{n[l]=o[0],s[l]=o[1]});let a=s[0]+s[1]+s[2]+s[3];this.si.push(...n),this.sw.push(...s.map(o=>o/a))}build(){let t=new Oe,e=(i,n)=>new ce(i,n);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.uv,2)),t.setAttribute("aZ",e(this.z,1)),t.setAttribute("aSi",e(this.si,4)),t.setAttribute("aSw",e(this.sw,4)),t.setIndex(this.ix),t.userData.tris=this.ix.length/3,t}},mn=[1,0,0],ji=[0,0,1],Zv=r=>{let t=r[1]/Ve,e=At(.545,.615,t),i=At(.635,.715,t),n=At(.822,.852,t),s=At(.872,.902,t);return[[0,1-e],[1,e*(1-i)],[2,i*(1-n)],[3,n*(1-s)],[4,s]].filter(o=>o[1]>.002).sort((o,l)=>l[1]-o[1])};function dp(r,t){let e=new yu(r),i=r>.7,n=g=>g*Ve,s=(g,p,m,x)=>({c:[0,n(g),x&&x.z||0],x:mn,z:ji,rx:p,rz:m,e:x&&x.e||.92,w:Zv,bk:x&&x.bk,fr:x&&x.fr,dome:x&&x.dome,zn:x&&x.zn}),a=t?1.05:1,o=t?.88:1,l=t?.9:1,c=t?.93:1;e.loft([s(.478,.075,.07,{zn:2}),s(.492,.132*a,.104,{zn:2}),s(.52,.166*a,.121,{zn:2,bk:1.1}),s(.555,.17*a,.121,{zn:2,bk:1.08}),s(.588,.156*a,.112,{zn:2}),s(.592,.154,.112,{zn:1}),s(.64,.146*o,.108,{zn:1}),s(.69,.152*l,.113,{zn:1}),s(.735,.163*l,.121,{zn:1,fr:t?1.1:1.02}),s(.775,.166*l,.116,{zn:1}),s(.808,.148*l,.096,{zn:1}),s(.829,.098,.074,{zn:1,z:.01}),s(.838,.066,.064,{zn:1,z:.014}),s(.845,.057,.06,{zn:0,z:.013}),s(.872,.053,.058,{zn:0,z:.008}),s(.905,.05,.056,{zn:0,z:.01})],18,1);let h=(g,p,m,x,v)=>({c:[0,g,x],x:mn,z:ji,rx:p,rz:m,e:v&&v.e||.94,w:[[4,1]],dome:v&&v.dome||0,fr:v&&v.fr,bk:v&&v.bk}),d=t?.955:1,f=.87*Ve,u=g=>f+g*.13*Ve;e.loft([h(u(0),.026*d,.022,-.066,{dome:.006}),h(u(.05),.043*d,.042,-.052),h(u(.14),.056*d,.066,-.03),h(u(.26),.064*d,.083,-.013),h(u(.42),.07*d,.092,-.004),h(u(.58),.0745*d,.096,.002),h(u(.72),.076*d,.097,.005),h(u(.85),.07*d,.088,.006),h(u(.945),.05*d,.062,.006),h(u(.99),.022,.027,.006,{dome:.004})],18,0),i&&(e.loft([{c:[0,u(.56),-.093],x:mn,z:ji,rx:.007,rz:.007,w:[[4,1]]},{c:[0,u(.44),-.101],x:mn,z:ji,rx:.01,rz:.013,w:[[4,1]]},{c:[0,u(.345),-.103],x:mn,z:ji,rx:.0145,rz:.017,w:[[4,1]]},{c:[0,u(.315),-.096],x:mn,z:ji,rx:.011,rz:.01,w:[[4,1]]}],8,0),[-1,1].forEach(g=>e.loft([-.032,-.02,0,.018,.028].map((p,m)=>({c:[g*(.072*d+.008),u(.47)+p,.008+p*.25],x:mn,z:ji,rx:[.003,.009,.011,.01,.003][m],rz:[.006,.014,.018,.017,.007][m],w:[[4,1]]})),8,0)));{let g=(p,m,x)=>({c:[0,u(p),x],x:mn,z:ji,rx:.0765*d+m,rz:.0965+m,w:[[4,1]],e:.94});e.loft([g(.475,.001,-.004),g(.49,.0065,-.004),g(.6,.0065,-.002),g(.615,.001,-.002)],16,7,{a0:-Math.PI*.97,a1:-Math.PI*.03})}e.loft([h(u(.665),.0795*d,.101,.004),h(u(.7),.0815*d,.1035,.005),h(u(.82),.079*d,.099,.006),h(u(.925),.064*d,.08,.006),h(u(1),.038,.048,.006),h(u(1.03),.01,.012,.006,{dome:.002})],18,5,{open:!0});{let g=(p,m,x,v)=>({c:[0,x,p],x:mn,z:[0,1,0],rx:m,rz:v,w:[[4,1]],e:.8});e.loft([g(-.075,.066,u(.715),.005),g(-.108,.064,u(.69),.005),g(-.145,.054,u(.66),.0045),g(-.172,.034,u(.64),.004),g(-.18,.012,u(.634),.003)],12,5)}{let g=(p,m,x)=>({c:[0,u(p),x],x:mn,z:ji,rx:.076*d+m,rz:.0965+m,w:[[4,1]]});if(e.loft([g(t?.16:.26,t?-.01:-.004,.01),g(t?.24:.32,.005,.01),g(.5,.008,.008),g(.7,.007,.007)],14,6,{a0:-.05,a1:Math.PI+.05}),t){let p=[[.098,.62,.013],[.128,.56,.021],[.15,.36,.025],[.158,.08,.022],[.15,-.22,.017],[.138,-.46,.006]];e.loft(p.map(([m,x,v],_)=>({c:[0,u(x),m],x:mn,z:_<1?[0,1,0]:[0,.3,1],rx:v,rz:v*.9,w:[[4,1-_*.14],[3,_*.14]]})),8,6)}}[-1,1].forEach((g,p)=>{let m=Wn[ee.ua[p]],x=[g*Math.sin(ds),-Math.cos(ds),0],v=[-g*x[1],g*x[0],0],_=T=>[m[0]+x[0]*T,m[1]+x[1]*T,m[2]],b=T=>{let P=At(-.06,.03,T),L=At(Ut.ua-.045,Ut.ua+.045,T);return[[ee.ua[p],P*(1-L)],[ee.cl[p],(1-P)*.6],[2,(1-P)*.4],[ee.fa[p],L]].filter(N=>N[1]>.002).sort((N,B)=>B[1]-N[1])},w=t?.9:1,M=[[-.062,.026,.03],[-.052,.043,.046],[-.028,.058,.06],[.002,.065,.0655],[.045,.0625,.063],[.1,.0545,.056],[.17,.05,.053],[.24,.046,.048],[.295,.043,.044],[Ut.ua,.043,.0445],[Ut.ua+.035,.044,.044],[Ut.ua+.085,.0425,.043],[Ut.ua+.15,.0365,.037],[Ut.ua+.205,.032,.0315],[Ut.ua+.236,.0305,.0295],[Ut.ua+.24,.0265,.025]];e.loft(M.map(([T,P,L])=>({c:_(T),x:v,z:ji,rx:P*w*c,rz:L*w*c,w:b(T),e:.96})),12,1);let y=[m[0]+x[0]*(Ut.ua+Ut.fa),m[1]+x[1]*(Ut.ua+Ut.fa),m[2]],S=[[ee.ha[p],1]],E=[-g*Math.cos(ds),-Math.sin(ds),0],A=t?.9:1,I=[[-.03,0,.0235,.0205,0],[0,.001,.026,.019,0],[.03,.002,.0355,.0165,0],[.065,.003,.0425,.0155,0],[.093,.005,.042,.014,0],[.114,.013,.0405,.0125,.7],[.126,.03,.0385,.0115,1.25],[.124,.05,.0365,.0105,1.75],[.112,.066,.032,.009,2.2],[.103,.074,.022,.006,2.4]];if(e.loft(I.map(([T,P,L,N,B])=>{let G=[Math.cos(B)*E[0]-Math.sin(B)*x[0],Math.cos(B)*E[1]-Math.sin(B)*x[1],0];return{c:[y[0]+(x[0]*T+E[0]*P)*A,y[1]+(x[1]*T+E[1]*P)*A,y[2]],x:ji,z:G,rx:L*A,rz:N*A,w:T<0?[[ee.fa[p],.7],[ee.ha[p],.3]]:S,e:.78}}),10,0),i){let T=[[.012,.006,-.02,.0135],[.034,.012,-.036,.013],[.058,.022,-.045,.0115],[.08,.036,-.044,.01],[.094,.046,-.038,.006]];e.loft(T.map(([P,L,N,B])=>({c:[y[0]+(x[0]*P+E[0]*L)*A,y[1]+(x[1]*P+E[1]*L)*A,y[2]+N*A],x:ji,z:E,rx:B*A,rz:B*A,w:S})),7,0)}}),[-1,1].forEach((g,p)=>{let m=Wn[ee.th[p]],x=S=>{let E=At(-.07,.06,S),A=At(Ut.th-.055,Ut.th+.055,S),I=At(Ut.th+Ut.sh-.03,Ut.th+Ut.sh+.03,S);return[[0,1-E],[ee.th[p],E*(1-A)],[ee.sh[p],A*(1-I)],[ee.ft[p],I]].filter(T=>T[1]>.002).sort((T,P)=>P[1]-T[1])},v=t?.97:1,_=(S,E)=>[m[0]+g*.004*Math.sin(V(S,0,.8)*3),m[1]-S,E||0],b=[[.24,.064,.069,.001],[.32,.056,.06,0],[.385,.0515,.0555,-.003],[Ut.th,.05,.056,-.006],[Ut.th+.045,.048,.051,-.001],[Ut.th+.1,.05,.053,.01],[Ut.th+.16,.051,.0555,.013],[Ut.th+.24,.0435,.047,.009],[Ut.th+.33,.0335,.038,.004],[Ut.th+.4,.031,.037,.002],[Ut.th+Ut.sh+.01,.033,.04,.004]];e.loft(b.map(([S,E,A,I])=>({c:_(S,I),x:[-1,0,0],z:ji,rx:E*v,rz:A*v,w:x(S),e:.97})),12,0);let w=[[-.045,.078,.098,.01],[.005,.09,.104,.008],[.07,.0915,.1005,.003],[.15,.0885,.0945,0],[.23,.085,.089,-.002],[.29,.0825,.086,-.003],[.3,.079,.0825,-.003],[.292,.06,.064,-.002]];e.loft(w.map(([S,E,A,I])=>({c:[_(S,I)[0]-g*.004*(S<.05?1:0),_(S,I)[1],I],x:[-1,0,0],z:ji,rx:E,rz:A,w:x(S),e:.92})),14,2,{open:!0});let M=m[0],y=[[.076,.016,.022,.03],[.07,.031,.046,.046],[.045,.0385,.062,.058],[.005,.0405,.075,.066],[-.03,.0425,.07,.058],[-.075,.047,.052,.044],[-.125,.05,.04,.034],[-.165,.048,.036,.03],[-.193,.04,.031,.026],[-.207,.027,.024,.022]];e.loft(y.map(([S,E,A,I])=>({c:[M-g*.003*V(-S*8,0,1),I*.62,S],x:mn,z:[0,1,0],rx:E,rz:A*.62,w:[[ee.ft[p],1]],e:.8,dome:S<-.2?.007:0})),12,(S,E,A)=>A[1]<.012&&E!==.5?8:3,{min:.001})});{let g=(m,x,v,_)=>s(m,x,v,_),p=[g(.606,.148*a,.114),g(.604,.17*a,.136),g(.625,.176*o*1.02,.144),g(.665,.177*l,.147,{fr:1.04}),g(.71,.181*l,.152,{fr:t?1.12:1.05}),g(.748,.178*l,.153,{fr:t?1.08:1.04}),g(.776,.16*l,.146),g(.797,.146*l,.13,{z:.003}),g(.813,.126*l,.11,{z:.006}),g(.824,.104*l,.091,{z:.009}),g(.828,.088,.08,{z:.01}),g(.822,.074,.07,{z:.01}),g(.806,.07,.066,{z:.01})];e.loft(p,20,4,{open:!0})}return e.build()}var _t={px:0,py:1,pz:2,yaw:3,pit:4,rol:5,fx:6,sd:7,tw:8,ly:9,lp:10,hL:11,hR:14,eL:17,eR:20,gL:23,gR:24,N:25},Hi=(r,t,e)=>{for(let i=0;i<3;i++){let n=r[i*3],s=r[i*3+1],a=r[i*3+2];e[i*3]=n*t[0]+s*t[3]+a*t[6],e[i*3+1]=n*t[1]+s*t[4]+a*t[7],e[i*3+2]=n*t[2]+s*t[5]+a*t[8]}return e},Hr=(r,t)=>{let e=Math.cos(r),i=Math.sin(r);return t[0]=1,t[1]=t[2]=t[3]=t[6]=0,t[4]=e,t[5]=-i,t[7]=i,t[8]=e,t},Vr=(r,t)=>{let e=Math.cos(r),i=Math.sin(r);return t[4]=1,t[1]=t[3]=t[5]=t[7]=0,t[0]=e,t[2]=i,t[6]=-i,t[8]=e,t},_u=(r,t)=>{let e=Math.cos(r),i=Math.sin(r);return t[8]=1,t[2]=t[5]=t[6]=t[7]=0,t[0]=e,t[1]=-i,t[3]=i,t[4]=e,t},$n=()=>new Float64Array(9),pp=(r,t,e)=>{let i=t[0],n=t[1],s=t[2];return e[0]=r[0]*i+r[1]*n+r[2]*s,e[1]=r[3]*i+r[4]*n+r[5]*s,e[2]=r[6]*i+r[7]*n+r[8]*s,e},mc=(r,t,e)=>{let i=r[1]*t[2]-r[2]*t[1],n=r[2]*t[0]-r[0]*t[2],s=r[0]*t[1]-r[1]*t[0];return e[0]=i,e[1]=n,e[2]=s,e},pc=r=>{let t=Math.hypot(r[0],r[1],r[2])||1;return r[0]/=t,r[1]/=t,r[2]/=t,r},bu=(r,t)=>r[0]*t[0]+r[1]*t[1]+r[2]*t[2],vp=(r,t)=>{let e=[0,0,0];return mc(r,t,e),new Float64Array([r[0],r[1],r[2],t[0],t[1],t[2],e[0],e[1],e[2]])},yp=[-1,1].map(r=>[r*Math.sin(ds),-Math.cos(ds),0]),Kv=yp.map(r=>vp(r,pc(mc(r,[0,0,-1],[0,0,0])))),Jv=vp([0,-1,0],[-1,0,0]),rn=$n(),an=$n(),ki=$n(),ni=$n(),Gr=$n(),Si=$n(),fc=$n(),mp=$n(),Na=$n(),Ua=$n(),Cs=[0,0,0],on=[0,0,0],dc=[0,0,0],Qv=[0,0,0],xi=[0,0,0],gn=[0,0,0],Fa=[0,0,0],Ee=[0,0,0],hi=[0,0,0],de=Array.from({length:Js},()=>[0,0,0]),Pn={on:!1,a:{}},Bi=(r,t)=>{let e=Pn.a[r]||(Pn.a[r]=[1e9,-1e9,"",""]);t<e[0]&&(e[0]=t,e[2]=Pn.w||""),t>e[1]&&(e[1]=t,e[3]=Pn.w||"")};function gp(r,t,e,i,n,s,a,o){xi[0]=t[0]-r[0],xi[1]=t[1]-r[1],xi[2]=t[2]-r[2];let l=Math.hypot(xi[0],xi[1],xi[2])||1e-4;xi[0]/=l,xi[1]/=l,xi[2]/=l;let c=(e+i)*.997,h=Math.sqrt(e*e+i*i-2*e*i*Math.cos(38*K));l=V(l,h,c);let d=bu(n,xi);gn[0]=n[0]-xi[0]*d,gn[1]=n[1]-xi[1]*d,gn[2]=n[2]-xi[2]*d,Math.hypot(gn[0],gn[1],gn[2])<.001&&(gn[0]=xi[1],gn[1]=-xi[0],gn[2]=.01),pc(gn);let f=V((e*e+l*l-i*i)/(2*e*l),-1,1),u=Math.sqrt(1-f*f);for(let p=0;p<3;p++)Ee[p]=xi[p]*f+gn[p]*u;let g=Qv;for(let p=0;p<3;p++)g[p]=r[p]+Ee[p]*e;for(let p=0;p<3;p++)hi[p]=r[p]+xi[p]*l-g[p];return pc(hi),pc(mc(gn,xi,Fa)),xp(Ee,s,a),xp(hi,s,o),g}var xp=(r,t,e)=>(mc(r,Fa,dc),ki[0]=r[0],ki[1]=Fa[0],ki[2]=dc[0],ki[3]=r[1],ki[4]=Fa[1],ki[5]=dc[1],ki[6]=r[2],ki[7]=Fa[2],ki[8]=dc[2],Hi(ki,t,e)),ty=(r,t,e)=>{let i=Math.cos(t),n=Math.sin(t),s=1-i,a=r[0],o=r[1],l=r[2];return e[0]=i+a*a*s,e[1]=a*o*s-l*n,e[2]=a*l*s+o*n,e[3]=o*a*s+l*n,e[4]=i+o*o*s,e[5]=o*l*s-a*n,e[6]=l*a*s-o*n,e[7]=l*o*s+a*n,e[8]=i+l*l*s,e};function _p(r,t,e,i,n,s){let a=0,o=(u,g,p)=>{let m=Wn[u],x=n+u*12;for(let v=0;v<3;v++){let _=g[v*3]*e,b=g[v*3+1]*e,w=g[v*3+2]*e;i[x+v*4]=_,i[x+v*4+1]=b,i[x+v*4+2]=w,i[x+v*4+3]=p[v]-_*m[0]-b*m[1]-w*m[2]}},l=(u,g,p,m,x)=>(Cs[0]=(Wn[p][0]-Wn[g][0])*e,Cs[1]=(Wn[p][1]-Wn[g][1])*e,Cs[2]=(Wn[p][2]-Wn[g][2])*e,pp(u,Cs,on),x[0]=m[0]+on[0],x[1]=m[1]+on[1],x[2]=m[2]+on[2],x);de[0][0]=r[_t.px],de[0][1]=r[_t.py],de[0][2]=r[_t.pz],Hi(Vr(-r[_t.yaw],rn),Hr(-r[_t.pit],an),Gr),Hi(Gr,_u(-r[_t.rol],an),ni),o(0,ni,de[0]),Hi(ni,Hr(-r[_t.fx]*.5,rn),an),Hi(an,_u(-r[_t.sd]*.5,rn),ki),Hi(ki,Vr(-r[_t.tw]*.35,rn),Gr),l(ni,0,1,de[0],de[1]),o(1,Gr,de[1]),Hi(Gr,Hr(-r[_t.fx]*.5,rn),an),Hi(an,_u(-r[_t.sd]*.5,rn),ki),Hi(ki,Vr(-r[_t.tw]*.65,rn),Si),l(Gr,1,2,de[1],de[2]),o(2,Si,de[2]);let c=V(r[_t.ly],-72*K,72*K),h=V(r[_t.lp],-42*K,52*K);l(Si,2,3,de[2],de[3]),Hi(Si,Vr(-c*.42,rn),an),Hi(an,Hr(h*.42,rn),fc),o(3,fc,de[3]),l(fc,3,4,de[3],de[4]),Hi(fc,Vr(-c*.58,rn),an),Hi(an,Hr(h*.58,rn),mp),o(4,mp,de[4]);let d=Math.sin(r[_t.yaw]),f=Math.cos(r[_t.yaw]);for(let u=0;u<2;u++){let g=u?1:-1,p=u?_t.hR:_t.hL,m=u?_t.eR:_t.eL,x=l(Si,2,ee.ua[u],de[2],de[ee.ua[u]]),v=r[p],_=r[p+1],b=r[p+2];on[0]=de[0][0]+f*v-d*b,on[1]=de[0][1]+_,on[2]=de[0][2]+d*v+f*b;let w=on[0]-x[0],M=on[1]-x[1],y=on[2]-x[2],S=Math.hypot(w,M,y)||1,E=V((S/e-.5)/.16,0,1)*.04*e,A=[on[0],on[1],on[2]];x[0]+=w/S*E,x[1]+=M/S*E,x[2]+=y/S*E;{let L=l(Si,2,ee.cl[u],de[2],de[ee.cl[u]]);L[0]+=w/S*E,L[1]+=M/S*E,L[2]+=y/S*E,o(ee.cl[u],Si,L)}Cs[0]=r[m],Cs[1]=r[m+1],Cs[2]=r[m+2];let I=pp(Si,Cs,[0,0,0]),T=gp(x,A,Ut.ua*e,(Ut.fa+.078)*e,I,Kv[u],Na,Ua);o(ee.ua[u],Na,x),de[ee.fa[u]][0]=T[0],de[ee.fa[u]][1]=T[1],de[ee.fa[u]][2]=T[2],o(ee.fa[u],Ua,T);let P=de[ee.ha[u]];if(P[0]=T[0]+hi[0]*Ut.fa*e,P[1]=T[1]+hi[1]*Ut.fa*e,P[2]=T[2]+hi[2]*Ut.fa*e,Hi(Ua,ty(yp[u],r[u?_t.gR:_t.gL]*-g,rn),an),o(ee.ha[u],an,P),Pn.on){Bi("könyök hajlítás",Math.acos(V(bu(Ee,hi),-1,1))/K);let L=[Si[0]*Ee[0]+Si[3]*Ee[1]+Si[6]*Ee[2],Si[1]*Ee[0]+Si[4]*Ee[1]+Si[7]*Ee[2],Si[2]*Ee[0]+Si[5]*Ee[1]+Si[8]*Ee[2]];Bi("felkar hátra (extenzió)",Math.asin(V(L[2],-1,1))/K),Bi("felkar emelés",Math.acos(V(-L[1],-1,1))/K),Math.abs(L[1])<.55&&Bi("felkar a test elé (0 = előre, 45 a határ)",L[2]<0?Math.atan2(-L[0]*g,-L[2])/K:0),Bi("kar kinyúlás hiánya (cm)",Math.max(0,Math.hypot(A[0]-x[0],A[1]-x[1],A[2]-x[2])-(Ut.ua+Ut.fa+.078)*e)*100)}}for(let u=0;u<2;u++){let g=u?1:-1,p=t[u],m=l(ni,0,ee.th[u],de[0],de[ee.th[u]]),x=(p.yaw-r[_t.yaw])%(2*Math.PI);x>Math.PI&&(x-=2*Math.PI),x<-Math.PI&&(x+=2*Math.PI);let v=r[_t.yaw]+g*(V(x*.55*g,-.12,.55)+.1),_=[0,0,0],b=[p.x,p.y,p.z];{let T=p.x-m[0],P=p.y-m[1],L=p.z-m[2],N=Math.sin(v),B=Math.cos(v),G=T*N-L*B;_[0]=-P*N,_[1]=G,_[2]=P*B}let w=0,M,y=0;for(let T=0;T<3;T++){b[1]=p.y+.155*e*Math.sin(w),M=gp(m,b,Ut.th*e,Ut.sh*e,_,Jv,Na,Ua);let P=p.yaw,L=Math.asin(V(-(hi[0]*Math.sin(P)-hi[2]*Math.cos(P)),-1,1));y=L;let N=V(L+(p.pit||0)-24*K,0,66*K),B=Math.abs(N-w)<.02;if(w=N,B)break}let S=(p.pit||0)-w;{let T=-(hi[0]*Math.sin(p.yaw)-hi[2]*Math.cos(p.yaw)),P=-hi[1],L=Math.hypot(T,P),N=Math.atan2(P,T),B=L*Math.cos(S-N),G=.469,j=-.719;B>G&&L>G?S=N-Math.acos(G/L):B<j&&L>-j&&(S=N-Math.acos(j/L)),S>Math.PI&&(S-=2*Math.PI),S<-Math.PI&&(S+=2*Math.PI),S=V(S,-1.75,.9)}{let T=ni[1]*Ee[0]+ni[4]*Ee[1]+ni[7]*Ee[2],P=ni[2]*Ee[0]+ni[5]*Ee[1]+ni[8]*Ee[2],L=Math.atan2(-P,-T);L<-1.6&&(L+=2*Math.PI),L>a&&(a=L)}o(ee.th[u],Na,m);let E=de[ee.sh[u]];E[0]=M[0],E[1]=M[1],E[2]=M[2],o(ee.sh[u],Ua,M);let A=de[ee.ft[u]];if(A[0]=M[0]+hi[0]*Ut.sh*e,A[1]=M[1]+hi[1]*Ut.sh*e,A[2]=M[2]+hi[2]*Ut.sh*e,Pn.on){Bi("térd hajlítás",Math.acos(V(bu(Ee,hi),-1,1))/K);let T=[ni[0]*Ee[0]+ni[3]*Ee[1]+ni[6]*Ee[2],ni[1]*Ee[0]+ni[4]*Ee[1]+ni[7]*Ee[2],ni[2]*Ee[0]+ni[5]*Ee[1]+ni[8]*Ee[2]],P=Math.atan2(-T[2],-T[1])/K;Bi("csípő hajlítás",P<-90?P+360:P),Bi("csípő távolítás",Math.asin(V(T[0]*g,-1,1))/K)}Hi(Vr(-p.yaw,rn),Hr(S,an),ki);let I=Na;for(let T=0;T<9;T++)I[T]=ki[T];if(o(ee.ft[u],I,A),Pn.on){let T=[-I[2],-I[5],-I[8]];Bi("boka (+ lábfej fel)",Math.asin(V(-(hi[0]*T[0]+hi[1]*T[1]+hi[2]*T[2]),-1,1))/K),Bi("láb kinyúlás hiánya (cm)",Math.max(0,Math.hypot(b[0]-m[0],b[1]-m[1],b[2]-m[2])-(Ut.th+Ut.sh)*e)*100)}}if(Pn.on&&(Bi("gerinc hajlítás",r[_t.fx]/K),Bi("gerinc oldalhajlás",r[_t.sd]/K),Bi("gerinc csavarás",r[_t.tw]/K),Bi("nyak elfordulás",c/K),Bi("nyak fel/le",h/K)),wu.hip=a,s)for(let u=0;u<Js;u++)s[u][0]=de[u][0],s[u][1]=de[u][1],s[u][2]=de[u][2]}var Mu=de,wu={hip:0};var gc=Js*3+8,Su=4,Oa=.069,xc=.004,ey=[{k:"orr",w:1,sc:.945,z:.84},{k:"arboc",w:0,sc:1,z:1.4},{k:"nagy",w:0,sc:.985,z:2.1},{k:"korm",w:0,sc:1.02,z:2.66}],iy=["#d9a57e","#c98f68","#e2b48f","#b87f5a"],ny=["#5a3b22","#2b1d14","#8a6a3c","#3a2a1e","#a8743a"],sy=(r,t,e,i,n,s)=>{let a=r[e]-i,o=Math.exp(-n*s),l=t[e]+n*a;r[e]=i+(a+l*s)*o,t[e]=(t[e]-n*l*s)*o},Tu=class{constructor(t,e,i){this.b=t,this.r=ey[e],this.ri=e,this.C=new Float64Array(_t.N),this.V=new Float64Array(_t.N),this.T=new Float64Array(_t.N),this.sd=i*1.37+e*2.1,this.F=[0,1].map(()=>({x:0,y:0,z:0,yaw:0,pit:0,t:1,a:[0,0,0,0],g:[0,0,0,0],h:0})),this.W=[[0,0,0,0,0],[0,0,0,0,0]],this.path=[],this.trail=[],this.key="ul",this.s=t.side||1,this.goal="ul",this.gs=this.s,this.sp=1,this.tp=[0,0],this.ready=!1,this.wait=0,this.act=0}want(t,e){let i=Math.abs(t.twa)/K,n=t.spi,s=this.r.k,a=t.cs1,o="ul",l=t.started&&!t.fin&&(i>96||n&&n.vis)&&!t.spin;return s==="orr"&&l&&(o="orr"),s==="arboc"&&l&&(o="arboc"),[o,a]}plan(t,e){let i=this.path=[],n=this.r.z,s=this.C,a=this.key,o=this.s,l=(h,d,f,u,g)=>i.push([h,d,f,u,g]);if(this.goal=t,this.gs=e,this.pk=a==="ul"&&t==="ul",this.pk){let h=this.r.k==="korm"?.7:.62,d=this.r.k==="korm"?2.38:n,f=this.r.k==="korm"?24:40,u=this.r.k==="korm"?0:8;l(o*.58,H(n,d,.7),h,-o*f*K,1.05),l(0,d,h-.03,-o*u*K,1.15),l(e*.52,H(n,d,.7),h,-e*f*K,1.15);return}let c=(h,d)=>l(h*.97,d,.66,-9,1.35);a==="ul"&&(l(o*.52,Math.max(1.02,n-.25),.78,-9,1.1),l(o*.82,.8,.8,-9,1),c(o,.1),c(o,-.45)),a!=="ul"&&t!=="ul"&&o!==e&&(t==="arboc"?(l(o*.46,-1.36,.72,-8,1.55),l(e*.46,-1.36,.72,-8,1.25),l(e*.56,-.9,.76,-8,1.1)):(l(o*.42,-1.92,.7,-9,1.1),l(e*.42,-1.92,.7,-9,1.1))),t==="orr"&&a==="ul"&&(l(e*.8,-1.35,.6,-9,1.35),l(e*.46,-2.3,.52,-9,1.1)),t==="ul"&&(a==="orr"&&l(e*.8,-1.35,.6,-9,1.35),c(e,-.45),c(e,.1),l(e*.84,.76,.74,-9,1.1),l(e*.52,1.04,.72,-9,1),n>1.2&&l(e*.42,n,.6,-9,1.2))}body(t){let e=this.T;for(let i in t)e[_t[i]]=t[i]}boat(t,e,i,n){let s=this.C,a=this.T,o=t?_t.hR:_t.hL,l=e-s[0],c=n-s[2],h=Math.sin(s[_t.yaw]),d=Math.cos(s[_t.yaw]),f=l*d+c*h,u=i-s[1],g=-l*h+c*d;if(this.r.k!=="korm"&&(g>.06||Math.hypot(f,u-.42,g)>.98)){a[o]=t?.24:-.24,a[o+1]=.2,a[o+2]=-.36;return}a[o]=f,a[o+1]=u,a[o+2]=g}own(t,e,i,n){let s=this.T,a=t?_t.hR:_t.hL;s[a]=e,s[a+1]=i,s[a+2]=n}elb(t,e,i,n){let s=this.T,a=t?_t.eR:_t.eL;s[a]=e,s[a+1]=i,s[a+2]=n}look(t,e,i){let n=this.C,s=t-n[0],a=e-n[1]-.62,o=i-n[2],l=Math.atan2(s,-o),c=n[_t.yaw]+n[_t.tw];this.T[_t.ly]=Dt(l-c),this.T[_t.lp]=Math.atan2(a,Math.hypot(s,o))+(n[_t.pit]+n[_t.fx])*.8}foot(t,e,i,n,s,a){let o=this.W[t],l=Qd(i)-.02;e>l?e=l:e<-l&&(e=-l),o[0]=e,o[1]=(s??pn(e,i))+Oa*this.r.sc+xc,o[2]=i,o[3]=n,o[4]=a||0}sit(t,e,i,n){let s=this.T,a=this.r.z,o=this.r.k,l=this.r.sc,c=this.sd,h=Math.sin(e*1.15+c),d=V(n*i,-.12,.5),f=At(.1,.34,d),u=i*-(o==="korm"?50:60)*K,g=i*(1+.055*f),p=pn(1,a)+.1*l,m=[Math.sin(u),-Math.cos(u)],x=[Math.cos(u),Math.sin(u)];this.body({px:g,py:p+h*.003,pz:a,yaw:u,pit:-d*.72-f*.1+.02,rol:0,fx:(13+3*h)*K-f*.06,sd:0,tw:-i*-(o==="korm"?8:14)*K,gL:.2,gR:.2}),this.foot(0,g+m[0]*.44-x[0]*.11,a+m[1]*.44-x[1]*.11,u-.08,.3),this.foot(1,g+m[0]*.43+x[0]*.11,a+m[1]*.43+x[1]*.11,u+.08,.3),this.elb(0,-.45,-.75,.45),this.elb(1,.45,-.75,.45);let v=i>0?1:0,_=1-v,b=y=>this.W[y][0]-m[0]*.02,w=y=>this.W[y][2]-m[1]*.02,M=.905;if(o==="korm"){this.hh=_,this.boat(_,i*.7+t.tipx*.3,1.03,2.7),this.boat(v,b(v)+i*.13,M+.03,w(v)),s[v?_t.gR:_t.gL]=1.2;let y=this.q2(t);this.look(y[0],1.4+Math.max(0,Math.sin(e*.37+c))*1.6,y[1])}else if(o==="nagy"){let y=.05*Math.sin(e*.9+c);this.boat(v,i*.6,1.02+y*.3,1.86),this.boat(_,i*(.72+y),.98,2.02),t.spi&&t.spi.vis?this.look(0,6.2,-2.5):this.look(t.boom?-Math.sin(t.boom)*1.6:0,2.7,-.2+1.2*Math.cos(t.boom))}else o==="arboc"?(this.boat(0,b(0)+i*.15,M+.03,w(0)),this.boat(1,b(1)+i*.15,M+.03,w(1)),s[_t.gL]=s[_t.gR]=1.25,this.look(i*-(2+3*Math.sin(e*.23+c)),1.3,-9)):(this.boat(v,i*.8,1.16,a-.44),this.boat(_,b(_)+i*.15,M+.03,w(_)),s[_?_t.gR:_t.gL]=1.25,s[v?_t.gR:_t.gL]=1,this.look(-i*1.5,1.6+1.6*Math.max(0,Math.sin(e*.31+c)),-9))}q2(t){return[Math.sin(t.w||0)*6,-12]}walk(t,e,i,n,s,a){let o=this.T,l=this.r.sc,c=V((.74-n)/.2,0,1);this.body({px:i[0],py:this.fb+n*l,pz:i[1],yaw:s,pit:H(24,37,c)*K,rol:0,fx:H(18,38,c)*K,sd:0,tw:0,gL:.8,gR:.8});let h=Math.sin(this.wk*Math.PI*2)*.09*a;if(this.own(0,-.25,.06-.05*c,-.52-h),this.own(1,.25,.06-.05*c,-.52+h),this.r.k==="korm"){let u=this.hh=i[0]*this.gs>-.05?this.gs>0?0:1:this.gs>0?1:0;this.boat(u,V(i[0]*.45+t.tipx*.35,-.62,.62),1,Math.min(2.8,i[1]+.36))}this.elb(0,-.7,-.5,.5),this.elb(1,.7,-.5,.5),o[_t.ly]=0,o[_t.lp]=H(20,34,c)*K;let d=[Math.sin(s),-Math.cos(s)],f=[Math.cos(s),Math.sin(s)];for(let u=0;u<2;u++){let g=u?.115:-.115,p=.06+.05*a,m=i[0]+f[0]*g+d[0]*p,x=i[1]+f[1]*g+d[1]*p,v=m<0?-1:1;this.pk&&i[1]>.9||i[1]>.55&&Math.abs(i[0])<.66?(m=V(m,-.6,.6),x=Math.max(x,.72)):Math.abs(i[0])>.7&&(m=v*V(Math.abs(m),x>.56?.85:pu(x)+.1,1.18)),this.foot(u,m,x,s+(u?.12:-.12))}}mast(t,e,i){let n=this.T,s=t.spi,a=this.r.sc,o=i*.4,l=-.42,c=pn(o,l),h=s&&s.up&&s.h<.985,d=s&&!s.up&&s.vis,f=s&&s.vis&&s.h>.9&&(Math.abs(s.pg)<.96||s.pl>.55&&s.pl<.98),u=Math.atan2(-o,-(at.mastZ-l)),g=this.sd,p=[Math.sin(u),-Math.cos(u)],m=[Math.cos(u),Math.sin(u)];this.act+=this.dt*(h?1.75:d?1.2:0);let x=this.act%1,v=h?Math.sin(x*Math.PI*2):0;this.body({px:o-p[0]*.04,py:c+(h?.855+.03*v:d?.74:.885)*a,pz:l-p[1]*.04,yaw:u,pit:(h?10+7*v:d?34:3)*K,rol:0,fx:(h?7+6*v:d?24:5)*K,sd:0,tw:h?9*Math.cos(x*Math.PI*2)*K:0,gL:0,gR:0}),this.foot(0,o-m[0]*.13-p[0]*.02,l-m[1]*.13-p[1]*.02,u-.15),this.foot(1,o+m[0]*.13+p[0]*.1,l+m[1]*.13+p[1]*.1,u+.1),this.elb(0,-.75,-.6,.25),this.elb(1,.75,-.6,.25);let _=i*.075,b=at.mastZ+.06;if(h){for(let w=0;w<2;w++){let M=(x+w*.5)%1,y=M<.58,S=y?At(0,.58,M):1-At(.58,1,M),E=H(c+1.98*a,c+1.06*a,S);this.boat(w,_+(y?0:p[0]*-.1),E,b+(y?0:p[1]*-.1))}this.look(0,8.5,-1.5)}else if(d){let w=this.act%1;for(let M=0;M<2;M++){let y=(w+M*.5)%1,S=Math.sin(y*Math.PI);this.boat(M,H(i*.1,i*.28,S),H(c+.95,c+.62,S),H(-1.02,-.86,S))}this.look(0,2.2,-2.4)}else if(f){let w=s.e1,M=s.e2,y=Math.hypot(w[0]-o,w[2]-l)<Math.hypot(M[0]-o,M[2]-l)?w:M,S=y===w?M:w,E=.16,A=.3;this.boat(0,H(y[0],S[0],i>0?E:A),Math.min(c+1.55,H(y[1],S[1],.2)),H(y[2],S[2],i>0?E:A)),this.boat(1,H(y[0],S[0],i>0?A:E),Math.min(c+1.55,H(y[1],S[1],.2)),H(y[2],S[2],i>0?A:E)),this.look(S[0],S[1],S[2])}else{let w=i>0?0:1;this.boat(w,_*.8,c+1.38,b),this.own(1-w,(w?-1:1)*.24,-.02,-.1),this.look(i*-.3,5.6+Math.sin(e*.4+g),-4.2)}}bow(t,e,i){let n=this.T,s=t.spi,a=this.r.sc,o=!s||!s.vis||s.h<.995||s.g>.06,l=s&&s.vis&&!o&&Math.abs(s.pg)<.96;if(this.act+=this.dt,l){let p=i*.4,m=-1.72,x=pn(p,m),v=[(s.e1[0]+s.e2[0])/2,(s.e1[1]+s.e2[1])/2,(s.e1[2]+s.e2[2])/2],_=Math.atan2(v[0]-p,-(v[2]-m)),b=[Math.cos(_),Math.sin(_)];this.body({px:p,py:x+.84*a,pz:m,yaw:_,pit:6*K,rol:0,fx:6*K,sd:0,tw:0,gL:.3,gR:.3}),this.foot(0,p-b[0]*.14,m-b[1]*.14,_-.1),this.foot(1,p+b[0]*.14,m+b[1]*.14,_+.1),this.elb(0,-.8,-.5,.2),this.elb(1,.8,-.5,.2);let w=Math.min(v[1],x+1.62*a);this.boat(0,v[0]-b[0]*.16,w,v[2]-b[1]*.16),this.boat(1,v[0]+b[0]*.16,w,v[2]+b[1]*.16),this.look(v[0],v[1]+.3,v[2]);return}if(o){let p=i*.36,m=-2.3,x=pn(p,m),v=Math.atan2(fs[0]-p,-(fs[2]-m)),_=[Math.sin(v),-Math.cos(v)],b=[Math.cos(v),Math.sin(v)],w=Math.sin(this.act*7.5),M=s&&s.vis?1:.15;this.body({px:p,py:x+.475*a,pz:m,yaw:v,pit:(13+4*w*M)*K,rol:0,fx:36*K,sd:0,tw:7*w*M*K,gL:.5,gR:.5}),this.foot(0,p+_[0]*.4-b[0]*.1,m+_[1]*.4-b[1]*.1,v-.05),this.foot(1,p-_[0]*.38+b[0]*.1,m-_[1]*.38+b[1]*.1,v,pn(p-_[0]*.38+b[0]*.1,m-_[1]*.38+b[1]*.1)+.095,-70*K),this.elb(0,-.8,-.5,.3),this.elb(1,.8,-.5,.3);for(let y=0;y<2;y++){let S=y?1:-1,E=Math.sin(this.act*7.5+y*Math.PI)*M;this.boat(y,fs[0]+b[0]*S*.17-_[0]*.1,fs[1]+.06+.16*Math.max(0,E),fs[2]+b[1]*S*.17-_[1]*.1)}s&&s.vis?this.look(0,3.2,-2.4):this.look(0,1,-2.9);return}let c=i*.52,h=-2.05,d=pn(c,h),f=-i*14*K,u=[Math.sin(f),-Math.cos(f)],g=[Math.cos(f),Math.sin(f)];this.body({px:c,py:d+.098*a,pz:h,yaw:f,pit:-33*K,rol:0,fx:42*K,sd:0,tw:0,gL:1.1,gR:1.1}),this.foot(0,c+u[0]*.5-g[0]*.1,h+u[1]*.5-g[1]*.1,f),this.foot(1,c+u[0]*.46+g[0]*.11,h+u[1]*.46+g[1]*.11,f+.08),this.elb(0,-.6,-.7,.3),this.elb(1,.6,-.7,.3),this.own(i>0?1:0,(i>0?1:-1)*.24,.02,.2),this.own(i>0?0:1,(i>0?-1:1)*.16,.36,-.36),this.look(-i*.5,6.4,-4.4)}hips(t){let e=this.C,i=this.r.sc;for(let n=0;n<2;n++){let s=n?1:-1,a=this.F[n],o=Math.sin(e[_t.yaw]),l=Math.cos(e[_t.yaw]),c=a.x-e[0],h=a.z-e[2],d=c*l+h*o-s*.092*i,f=c*o-h*l,u=e[1]-a.y-.06*i,g=Math.max(.12,Math.hypot(d,f,u)),p=V((Ut.th*Ut.th*i*i+g*g-Ut.sh*Ut.sh*i*i)/(2*Ut.th*i*g),.2,1),m=d*s/g*p,x=m<-.454?-.454-m:m>.719?.719-m:0;if(!x)continue;let v=s*x*g/p;if(Math.abs(f)>.12){let b=V(-v/f,-5.5*t,5.5*t);e[_t.yaw]+=b}let _=V(-v*(Math.abs(f)>.25?.25:.8),-.9*t,.9*t);e[0]+=_*l,e[2]+=_*o}}step(t,e,i,n){this.dt=e;let s=this.C,a=this.V,o=this.T,[l,c]=this.want(t,i);if(!this.ready)this.key=this.goal=l,this.s=this.gs=c,this.path.length=0;else if(l!==this.goal||c!==this.gs){if(this.wait<=0&&!this.pend&&(this.pend=1,this.wait=l==="ul"&&this.key==="ul"?[0,.1,.22,.42][this.ri]:this.key==="ul"?[.05,.45,0,0][this.ri]:[.3,0,0,0][this.ri]),this.wait-=e,this.wait<=0){this.pend=0;let v=this.path.length>0;if(v&&l===this.key&&c===this.s)this.path=this.trail.reverse().map(_=>[_[0],_[1],_[2],-9,_[4]]),this.trail=[],this.goal=l,this.gs=c,this.path.length||(this.path=[[this.tp[0],this.tp[1],.66,-9,1.2]]);else if(v&&l==="ul"&&this.key==="ul"&&this.C[2]<.7&&this.r.z>.8){let _=this.trail.reverse().map(b=>[b[0],b[1],b[2],-9,b[4]]);this.plan(l,c),this.path=_.concat(this.path.slice(1)),this.trail=[]}else if(this.plan(l,c),this.trail=[],v){let _=0,b=1e9;this.path.forEach((w,M)=>{let y=Math.hypot(w[0]-this.C[0],w[1]-this.C[2]);y<b&&(b=y,_=M)}),this.path=this.path.slice(_)}}}else this.pend=0;let h=this.path,d=0,f=this.tp;if(h.length){let v=h[0],_=v[0]-f[0],b=v[1]-f[1],w=Math.hypot(_,b),M=this.F,y=Math.max(...M.map((A,I)=>A.t<1?0:Math.hypot(A.x-this.W[I][0],A.z-this.W[I][2]))),S=v[4]*e*V(1.9-y/.34,.15,1)*V(1.7-Math.hypot(f[0]-s[0],f[1]-s[2])/.5,.1,1);w<=S?(f[0]=v[0],f[1]=v[1],this.trail.push(v),h.shift(),h.length||(this.key=this.goal,this.s=this.gs)):(f[0]+=_/w*S,f[1]+=b/w*S),this.wk=(this.wk||0)+S/.62,d=1;let E=v[3]===-8?Math.atan2(-s[0],-(at.mastZ-s[2])):v[3]===-9?Math.atan2(v[0]-s[0],-(v[1]-s[2])):v[3];(w>.1||v[3]!==-9)&&(this.wy=E),this.wh=v[2]}{let v=this.F,_=v[0].g[1]||v[0].y,b=v[1].g[1]||v[1].y,w=(_+b)/2-(Oa*this.r.sc+xc)+Math.abs(_-b)*.3;this.fb=me(this.fb==null?w:this.fb,w,9,e)}if(this.gy=me(this.gy==null?pn(s[0],s[2]):this.gy,pn(f[0],f[1]),9,e),h.length?this.walk(t,i,f,this.wh,this.wy,d):(this.key==="ul"?this.sit(t,i,this.s,n):this.key==="arboc"?this.mast(t,i,this.s):this.bow(t,i,this.s),f[0]=o[0],f[1]=o[2]),this.hc>.002&&(o[_t.pit]-=this.hc,o[_t.fx]=Math.min(62*K,o[_t.fx]+this.hc*.75)),!this.ready){this.ready=!0,s.set(o),a.fill(0),this.key==="ul"&&this.sit(t,i,this.s,n),s.set(o),this.F.forEach((v,_)=>{let b=this.W[_];v.x=b[0],v.y=b[1],v.z=b[2],v.yaw=b[3],v.pit=b[4],v.t=1,v.g=[...b]});return}if(!h.length&&this.key==="orr"){let v=Math.sin(s[_t.yaw]),_=Math.cos(s[_t.yaw]),b=9,w=-9;this.F.forEach((M,y)=>{this.W[y][4]<-.9||M.pit<-.6||(b=Math.min(b,(M.x-s[0])*v-(M.z-s[2])*_),w=Math.max(w,M.g[1]||M.y))}),b<9&&(o[1]=Math.max(o[1],w-Oa+.46*this.r.sc*(1-V(b/.36,0,1))))}let u=this.r.k==="korm"?.34:.2,g=v=>{for(let _=0;_<2;_++){let b=_?1:-1,w=_?_t.hR:_t.hL;v[w]*b<-.12&&(v[w]=-.12*b),v[w]*b<.12&&v[w+2]>-.16&&(v[w+2]=-.16),v[w+2]>u&&(v[w+2]=u),v[w+2]>0&&v[w]*b<.22&&(v[w]=.22*b)}};g(o),o[_t.yaw]=s[_t.yaw]+Dt(o[_t.yaw]-s[_t.yaw]);{let v=this.F,_=Math.atan2(Math.sin(v[0].yaw)+Math.sin(v[1].yaw),Math.cos(v[0].yaw)+Math.cos(v[1].yaw)),b=Dt(o[_t.yaw]-_),w=48*K;Math.abs(b)>w?(o[_t.yaw]=s[_t.yaw]+Dt(_+(b>0?w:-w)-s[_t.yaw]),this.tw=b>0?1:-1):this.tw=0}if(!h.length){let v=this.F,_=(v[0].x+v[1].x)/2,b=(v[0].z+v[1].z)/2,w=o[0]-_,M=o[2]-b,y=Math.hypot(w,M);y>.56&&(o[0]=_+w/y*.56,o[2]=b+M/y*.56)}let p=h.length?9:7.5;for(let v=0;v<_t.N;v++)sy(s,a,v,o[v],v<3?p:v===_t.yaw?6.5:v===_t.pit&&this.hc>.05?14:v<9?8:v<11?5.5:v<17?13:9,e);g(s);let m=this.F,x=Math.hypot(a[0],a[2]);for(let v=0;v<2;v++){let _=m[v],b=m[1-v],w=this.W[v];if(_.t>=1){let M=Math.hypot(w[0]-_.x,w[2]-_.z,(w[1]-_.y)*.8),y=Math.abs(Dt(w[3]-_.yaw)),S=h.length?.2:.035,E=M>.44;if(!(w[1]-_.y>.22&&s[1]<w[1]+.2&&M<.74||w[4]<-.9&&s[1]<w[1]+.26&&M<.9)&&(M>S||y>(h.length?.6:.25)||Math.abs(w[4]-_.pit)>.3)&&(b.t>=1||E&&b.t>.45||M>.72)&&(M>=Math.hypot(this.W[1-v][0]-b.x,this.W[1-v][2]-b.z)-.02||b.t<1)){_.t=0,_.a=[_.x,_.y,_.z,_.yaw,_.pit];{let N=Dt(w[3]-_.yaw);Math.abs(N)>1.1&&(w[3]=_.yaw+(N>0?1.1:-1.1)),_.wy=w[3]}let I=h.length?Math.min(.26,x*.2):0,T=Math.hypot(a[0],a[2])||1,P=w[2]+a[2]/T*I,L=Math.abs(w[0])<.72&&P>.56?V(w[0]+a[0]/T*I,-.62,.62):Math.abs(w[0])>.72?Math.sign(w[0])*V(Math.abs(w[0]+a[0]/T*I),P>.56?.85:pu(P)+.08,1.2):w[0]+a[0]/T*I;_.g=h.length?[L,pn(L,P)+Oa*this.r.sc+xc,P,w[3],w[4]]:[...w],_.d=h.length?M>.5?.2:.25:V(.2+M*.3,.22,.36),_.l=V(.05+M*.16+Math.abs(_.g[1]-_.y)*.1,.05,.13)*V((s[1]-Math.max(_.y,_.g[1])-.02)/.45,.22,1)}else!h.length&&M<.036&&(_.x=me(_.x,w[0],10,e),_.y=me(_.y,w[1],10,e),_.z=me(_.z,w[2],10,e))}if(_.t<1){if(_.t=Math.min(1,_.t+e/_.d),!h.length){_.g=[...w];let I=Math.hypot(w[0]-_.a[0],w[2]-_.a[2]);if(I>.54){let P=.52/I,L=w[1]<.55,N=H(_.a[0],w[0],P),B=H(_.a[2],w[2],P);L&&Math.abs(N)<.95&&B>.3&&(N=V(N,-.6,.6),B=Math.max(B,.6)),_.g[0]=N,_.g[2]=B,_.g[1]=pn(N,B)+Oa*this.r.sc+xc,_.g[4]=0}let T=Dt(w[3]-_.a[3]);Math.abs(T)>1.1&&(_.g[3]=_.a[3]+(T>0?1.1:-1.1))}let M=_.t,y=M*M*(3-2*M),S=_.a,E=_.g,A=Math.max(S[1],E[1])-H(S[1],E[1],y);_.x=H(S[0],E[0],y),_.z=H(S[2],E[2],y),_.y=H(S[1],E[1],y)+Math.sin(Math.PI*M)*(_.l+A*.25),_.yaw=S[3]+Dt(E[3]-S[3])*y,_.pit=H(S[4],E[4],y)-Math.sin(Math.PI*Math.min(1,M*1.6))*.3*(M<.62?1:0)}}this.hips(e);{let v=this.r.sc,_=(Ut.th+Ut.sh)*v*.985,b=s[1];for(let w of m){let M=w.x-s[0],y=w.z-s[2],S=_*_-M*M-y*y;S>0&&(b=Math.min(b,w.y+Math.sqrt(S)))}b<s[1]&&(s[1]=Math.max(b,s[1]-e*4),a[1]>0&&(a[1]=0))}}};function ry(r,t){let e=Math.abs(r.twa)/K,i=Math.max(.004,t);r.rA=me(r.rA||0,(e-(r.pA==null?e:r.pA))/i,7,i),r.pA=e,r.cs1==null&&(r.cs1=r.side),r.cs1===r.side&&!(r.csL>0)&&(e<31&&r.rA<-9||e>150&&r.twa*r.side<0)&&(r.cs1=-r.side,r.csL=1.6),r.cs1===r.side&&!(r.csL>0)&&e>140&&r.rA>8&&e+r.rA*.75>180&&(r.cs1=-r.side,r.csL=1.5),r.cs1!==r.side&&e>150&&r.twa*r.side<0&&(r.csL=Math.max(r.csL,.9)),r.pS!==r.side&&(r.pS=r.side,r.cs1=r.side,r.csL=1.2),r.csL>0&&(r.csL-=t,r.csL<=0&&(r.cs1=r.side));let n=r.rud*.52;r.tipx=-1.32*Math.sin(n),r.tipz=4.05-1.32*Math.cos(n)}var vc=class{constructor(t,e,i){this.E=t,this.b=e;let n=t.Q,s=this.N=e.length,a=s*Su;this.g=new ti,this.T=new Float32Array(gc*a*4);let o=this.tex=new Sn(this.T,gc,a,Mi,bi);o.minFilter=o.magFilter=ze,o.generateMipmaps=!1,this.U={...i,uBn:{value:o}};let l=d=>Xi.col(d);e.forEach((d,f)=>{d.crew=[];for(let u=0;u<Su;u++){let g=new Tu(d,u,f);g.row=f*Su+u,d.crew.push(g);let p=d.look,m=d.me;[m?"#c4202b":p.vest||p.spin[0],p.shirt||"#f1f2f3",m?"#1b2747":p.shorts||"#20283c",m?"#f6f6f4":f%3===1?p.spin[1]:"#f3f3f1",iy[(f+u)%4],ny[(f*2+u)%5],"#5d646c","#1b1e24"].forEach((v,_)=>{let b=l(v),w=(g.row*gc+Js*3+_)*4;this.T[w]=b[0],this.T[w+1]=b[1],this.T[w+2]=b[2],this.T[w+3]=1})}});let[c,h]=ay(this.U,n.msaa>1);this.m=[],this.lv=n.lite?[.5,.28]:[1,.5,.28];for(let d of[0,1])for(let f of this.lv){let u=dp(f,!!d);u.setAttribute("iP",new ai(new Float32Array(a*2),2).setUsage(qi));let g=new vi(u,c,a);g.customDepthMaterial=h,g.frustumCulled=!1,g.castShadow=!!n.shadow&&f>.3,g.receiveShadow=!!n.shadow&&f>.3,g.renderOrder=-19,g.count=0,g.userData={w:d,q:f},this.g.add(g),this.m.push(g)}this.fc=0}update(t,e,i){let n=this.b,s=this.E.Q.lite,a=s?75:240;this.fc++;for(let l of this.m)l.count=0;let o=!1;t.forEach((l,c)=>{let h=n[l],d=h.vis;if(h.cd>a&&!h.me)return;let f=c<(s?0:5)&&h.cd<48,u=f||c<6||(this.fc+l)%2===0;if(ry(h,e),u){let p=f||c<6?e:e*2;for(let m of h.crew)if(m.step(h,Math.min(p,.05),i,d.roll||0),Pn.on&&(Pn.w=m.r.k+" "+m.key+(m.path.length?"→"+m.goal:"")+" "+i.toFixed(1)),_p(m.C,m.F,m.r.sc,this.T,m.row*gc*4),m.hc=V((m.hc||0)+V(wu.hip-118*K,-.6,.6)*Math.min(1,p*14),0,.7),c<6){let x=m.h||(m.h=[[0,0,0],[0,0,0]]);for(let v=0;v<2;v++){let _=Mu[ee.fa[v]],b=Mu[ee.ha[v]],w=.072/Ut.fa;for(let M=0;M<3;M++)x[v][M]=b[M]+(b[M]-_[M])*w}}o=!0}let g=s?c===0||h.cd<26?.5:.28:f?1:h.cd<60?.5:.28;for(let p of h.crew){let m=this.m.find(v=>v.userData.w===p.r.w&&v.userData.q===g),x=m.count++;m.setMatrixAt(x,d.m),m.geometry.attributes.iP.setXY(x,p.row,d.fade||0)}}),(o||this.fc<3)&&(this.tex.needsUpdate=!0);for(let l of this.m)l.count&&(l.instanceMatrix.needsUpdate=!0,l.geometry.attributes.iP.needsUpdate=!0)}free(){this.tex.dispose()}};function ay(r,t){let e=`precision highp sampler2D; uniform sampler2D uBn; attribute vec4 aSi,aSw; attribute float aZ; attribute vec2 iP; varying vec3 vBp; varying vec3 vCo; varying float vZn,vFd;
mat4 bM(float i){ int x=int(i+.5)*3,y=int(iP.x+.5); vec4 a=texelFetch(uBn,ivec2(x,y),0),b=texelFetch(uBn,ivec2(x+1,y),0),c=texelFetch(uBn,ivec2(x+2,y),0); return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.); }
vec3 cZ(){ int z=int(aZ+.5),k=z==0?4:z==1?1:z==2?2:z==3?6:z==4?0:z==5?3:z==6?5:7; if(z==8) return vec3(.78,.78,.75); return texelFetch(uBn,ivec2(${Js*3}+k,int(iP.x+.5)),0).rgb; }`,i="mat4 sk=bM(aSi.x)*aSw.x; if(aSw.y>0.) sk+=bM(aSi.y)*aSw.y; if(aSw.z>0.) sk+=bM(aSi.z)*aSw.z; vBp=position; vZn=aZ; vCo=cZ(); vFd=iP.y;",n=`varying vec3 vBp; varying vec3 vCo; varying float vZn,vFd; uniform float uNightK;
#ifdef SIMA
#define FADEOUT(k) diffuseColor.a=1.-k;
#else
float by4(vec2 p){vec2 q=mod(floor(p),4.);float a=mod(q.x+q.y*2.,4.);return (mod(q.x*2.+q.y*3.+floor(a*.5),4.)*4.+mod(q.x+q.y*2.,4.)+.5)/16.;}
#define FADEOUT(k) if(k>by4(gl_FragCoord.xy)) discard;
#endif
float bn(float x,float a,float b){float f=fwidth(x)+1e-5;return smoothstep(a-f*.6,a+f*.6,x)*(1.-smoothstep(b-f*.6,b+f*.6,x));}`,s=(l,c,h,d)=>{if(Object.assign(l.uniforms,r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
`+e),c&&(l.vertexShader=l.vertexShader.replace("#include <beginnormal_vertex>",c)),l.vertexShader=l.vertexShader.replace("#include <begin_vertex>",h),d){l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+n);for(let[f,u]of d)l.fragmentShader.includes(f)||console.warn("hiányzó árnyaló-részlet",f),l.fragmentShader=l.fragmentShader.replace(f,u)}},a=new fi({roughness:.82,metalness:0,envMapIntensity:.9});t&&(a.alphaToCoverage=!0,a.defines={...a.defines,SIMA:1}),a.onBeforeCompile=l=>s(l,i+" vec3 objectNormal=normalize(mat3(sk)*normal);","vec3 transformed=(sk*vec4(position,1.)).xyz;",[["#include <color_fragment>",`#include <color_fragment>
 FADEOUT(vFd) vec3 cc=vCo; float z=floor(vZn+.5),y=vBp.y,ax=abs(vBp.x);
 if(z==4.){ float st=max(bn(y,1.124,1.150),bn(y,1.232,1.258)); float sd=smoothstep(.146,.150,ax)*(1.-smoothstep(1.30,1.34,y)); float zp=bn(ax,-1.,.0055)*step(vBp.z,0.); float sh=bn(ax,.074,.100)*smoothstep(1.27,1.29,y); cc=mix(cc,cc*.62,max(bn(y,1.186,1.190),bn(y,1.312,1.316))); cc=mix(cc,vec3(.022,.024,.030),max(max(st,sd*.92),max(zp,sh))); cc=mix(cc,vec3(.75),bn(y,1.133,1.141)*bn(ax,.0,.016)*step(vBp.z,0.)); }
 else if(z==2.){ cc=mix(cc,cc*1.9+.02,bn(ax,.150,.160)*.6); cc*=1.-.25*bn(y,1.030,1.036); } else if(z==1.){ cc*=1.-.10*bn(ax,.0,.004)*step(vBp.z,0.); } else if(z==5.){ cc*=1.-.12*bn(fract(atan(vBp.x,vBp.z)*.955),.0,.035)*step(1.70,y); } else if(z==0.){ /* száj és szemöldök halványan */ cc=mix(cc,vec3(.42,.16,.13),bn(y,1.5885,1.5935)*bn(ax,.0,.021)*step(vBp.z,-.06)*.75); }
 diffuseColor.rgb=cc;`],["#include <roughnessmap_fragment>","float roughnessFactor=floor(vZn+.5)==7.?.16:roughness;"]]),a.customProgramCacheKey=()=>"legeny";let o=new Tn;return o.onBeforeCompile=l=>s(l,null,i+" vec3 transformed=(sk*vec4(position,1.)).xyz;",null),o.customProgramCacheKey=()=>"legeny-d",[a,o]}var qn=r=>{let t=String(r);return/[.e]/.test(t)?t:t+"."},oy="vec3 rY(vec3 p,vec3 o,float a){p-=o;float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+o;} vec3 rN(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}",bp=`attribute vec3 aC; attribute vec4 aM; attribute vec3 aU; attribute vec4 iA; attribute vec4 iD; attribute vec3 iC1,iC2,iC3; varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform float uT; ${oy}
vec3 hP(vec3 p,out float a){ a=0.; float k=aM.w; if(k>.5&&k<1.5){a=-iA.x; return rY(p,vec3(0.,0.,${qn(at.gooZ)}),a);} if(k>1.5&&k<2.5){a=iA.y; return rY(p,vec3(0.,0.,${qn(at.stern+.1)}),a);} if(k>4.5&&k<5.5){a=-iA.z; return rY(p,vec3(0.,0.,${qn(at.mastZ-.1)}),a);} if(k>6.5&&k<7.5){a=-iA.z; float u=aU.x; p.x+=(sin(u*7.-uT*9.+iA.w)*.07+sin(u*12.-uT*15.)*.03)*u; p.y-=u*u*.10; return rY(p,vec3(0.,0.,3.72),a);} return p; }`,yc=(r,t,e,i,n,s,a)=>{if(Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+e),i&&(r.vertexShader=r.vertexShader.replace("#include <beginnormal_vertex>",i)),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",n),s&&(r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+s)),a)for(let[o,l]of a)r.fragmentShader.includes(o)||console.warn("hiányzó árnyaló-részlet",o),r.fragmentShader=r.fragmentShader.replace(o,l)},Mp=`attribute vec4 iS,iJ,iD; attribute vec3 iC1,iC2; varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; uniform float uT; varying float vFl;
vec3 dA(float a){return vec3(-sin(a),0.,cos(a));} vec3 nA(float a){return vec3(-cos(a),0.,-sin(a));}
float flut(float u,float v,float s,float w){ float t=uT*(5.5+w*.42); return sin(u*6.2-t+v*4.+s)*.62+sin(u*11.5-t*1.63+v*8.3+s*1.7)*.30+sin(u*19.-t*2.3-v*13.+s*2.9)*.13; }`,ly=`vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,fl=iS.z,w=iS.w; float y=mix(${qn(at.P0)},${qn(at.P1)},v); float c=${qn(at.E)}*((1.-pow(v,1.05))*.905+.095)+.44*sin(3.1416*pow(v,.9))*(1.-.1*v); float dn=smoothstep(.9,1.35,abs(iS.x));
  float a=iS.x+cs*(.10+.20*dn+.05*clamp(w*.08,0.,1.))*pow(v,1.35)*2.1; vec3 o=vec3(0.,y,${qn(at.gooZ-0)}-.05*sin(3.1416*v)); float ft=mix(.22,1.,smoothstep(0.,.09,v)); float d=(.088+.052*sin(3.1416*v)+.02*dn)*clamp(w*.16,.25,1.)*(1.-.55*fl)*c*ft; float f=4.*u*(1.-u)*(1.+.46*(1.-2.*u));
  float bt=.012*w*.12*sin(uT*7.+v*11.)*pow(u,3.); float A=fl*pow(u,1.25)*(.34-.10*v)*ft+.006*u; vec3 p=o+dA(a)*(u*c*(1.-.05*fl))+nA(a)*(cs*d*f+A*flut(u,v,iJ.w,w)+bt*cs); p.y+=u*.05*(1.-v); return p; }`,cy=`vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,h=iJ.y,dr=1.-h,pile=smoothstep(-.02,.14,dr-v)*step(.004,dr),fl=max(iJ.z,min(1.,dr*3.)),w=iS.w; vec3 T=vec3(${at.jibTack.map(qn)}),H=vec3(${at.jibHead.map(qn)}); float vv=max(0.,v-dr); vec3 o=mix(T,H,vv); float c=${qn(at.J)}*(1.-v)*(1.-.035*sin(3.1416*v))+.05; float a=iJ.x*(1.-.7*min(1.,dr*2.))+cs*.30*pow(v,1.25)*(1.+fl*.4); vec3 n=nA(a); float d=(.105+.03*sin(3.1416*v))*clamp(w*.16,.25,1.)*(1.-.6*fl)*c; float f=4.*u*(1.-u)*(1.+.42*(1.-2.*u));
  float A=(fl*.42)*pow(u,1.1)*(1.-.35*v)+.006*u; o+=n*cs*.09*sin(3.1416*v)*(1.-min(1.,dr*2.)); vec3 p=o+dA(a)*(u*c)+n*(cs*d*f+A*flut(u,v,iJ.w+3.,w)); p.y+=u*.16*(1.-v); if(pile>0.){ float ph=v*31.+u*1.6,r=.085+.045*sin(u*9.+v*5.)+.05*(1.-u); vec3 b=vec3(-cs*.10+cos(ph)*r*1.35+.05*sin(u*13.+v*7.),1.035-u*.085+(sin(ph)*.5+.5)*r*1.5,-3.92+u*(2.30+.12*sin(v*17.))); p=mix(p,b,pile); } return p; }`,hy="vec3 transformed=pP;",wp="vec2 q0=uv; vec3 pP=sP(q0); float e=.012; vec3 du=sP(q0+vec2(e,0.))-sP(q0-vec2(e,0.)),dv=sP(q0+vec2(0.,e))-sP(q0-vec2(0.,e)); vec3 objectNormal=normalize(cross(du,dv)); vQ=q0; vC1=iC1; vC2=iC2; vDD=iD; vFl=iS.z;",Tp=`
#ifdef SIMA
#define FADEOUT(k) diffuseColor.a=1.-k;
#else
#define FADEOUT(k) if(k>by4(gl_FragCoord.xy)) discard;
#endif
float by4(vec2 p){vec2 q=mod(floor(p),4.);float a=mod(q.x+q.y*2.,4.);return (mod(q.x*2.+q.y*3.+floor(a*.5),4.)*4.+mod(q.x+q.y*2.,4.)+.5)/16.;}`,uy=Tp+`varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; varying float vFl; uniform sampler2D uAtl; uniform float uTr,uNightK,uT; 
float ln(float x,float c,float w){float f=fwidth(x)+1e-5;return 1.-smoothstep(w,w+f*1.2,abs(x-c));}
vec4 dc(vec2 q,vec4 r,vec2 o,vec2 s){ vec2 t=(q-r.xy)/(r.zw-r.xy); if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return vec4(0.); if(!gl_FrontFacing) t.x=1.-t.x; return texture2D(uAtl,vDD.xy+(o+vec2(t.x,1.-t.y)*s)*vDD.z); }`,fy=`FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y-q.x*.035,y,.0011)*.17; } for(int k=0;k<4;k++){ float y=.17+float(k)*.205; float len=.42+.10*float(k); float yy=q.y+q.x*.03; float in1=smoothstep(1.-len-.01,1.-len,q.x); shd-=ln(yy,y,.0042)*in1*.10; shd-=(ln(yy,y+.0055,.0008)+ln(yy,y-.0055,.0008))*in1*.20; } for(int k=0;k<3;k++){ float y=.34+float(k)*.22; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0011)*step(.04,q.x)*step(q.x,.93)*.55); }
 vec2 cr=q*vec2(1.,2.6); float pc=min(min(length(cr),length(cr-vec2(1.,0.))),length((q-vec2(.4,1.))*vec2(.6,3.2))); float rg=1.-smoothstep(.17,.172,pc); shd-=rg*.05+ln(pc,.172,.0016)*.16+ln(pc,.115,.0012)*rg*.12; shd-=(ln(q.x,.012,.004)+ln(q.x,.986,.003))*.14; cc=mix(cc,vC2,smoothstep(.862,.8635,q.y));
 vec4 nd=dc(q,vec4(.14,.545,.80,.645),vec2(0.,.28),vec2(.5,.22)); cc=mix(cc,nd.rgb,nd.a*.96); vec4 bd=dc(q,vec4(.20,.240,.70,.392),vec2(0.,.5),vec2(.5,.5)); cc=mix(cc,bd.rgb,bd.a*.97); vec4 hd=dc(q,vec4(.10,.100,.84,.152),vec2(0.,.0),vec2(1.,.20)); cc=mix(cc,mix(hd.rgb,vC2,1.),hd.a*.95); diffuseColor.rgb=cc*shd;`,dy="FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y+q.x*.05,y,.0013)*.15; } for(int k=0;k<2;k++){ float y=.33+float(k)*.27; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0012)*step(.06,q.x)*step(q.x,.9)*.5); } vec2 cr=q*vec2(1.,2.6); float pc=min(length(cr),length(cr-vec2(1.,0.))); float rg=1.-smoothstep(.2,.202,pc); shd-=rg*.05+ln(pc,.202,.0016)*.15; shd-=(ln(q.x,.012,.005)+ln(q.x,.985,.004))*.12; /* áramlásjelző szálak: simán hátrafelé, élesedéskor felkapja őket a szél */ for(int k=0;k<3;k++){ float fk=float(k),x=(q.x-.15)/.14; if(x>0.&&x<1.){ float up=vFl*(1.5+.7*sin(uT*8.5+fk*2.1))+.10*sin(uT*7.+fk*1.9+x*4.)*x; float yy=.27+fk*.19+x*.034*up-x*.004; cc=mix(cc,gl_FrontFacing?vec3(.72,.03,.03):vec3(.02,.42,.10),ln(q.y,yy,.0013)); } } diffuseColor.rgb=cc*shd;",py=`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 Ld=directionalLights[0].direction; float tl=max(dot(-normal,Ld),0.); float sT=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 { DirectionalLightShadow ds=directionalLightShadows[0]; vec4 sc=vDirectionalShadowCoord[0]; sc.z-=.0024*sc.w; sT=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,sc):1.; }
#endif
 vec3 tc=diffuseColor.rgb; tc=tc*mix(vec3(1.),tc,.45); reflectedLight.directDiffuse+=tc*directionalLights[0].color*(.75*tl+.10)*uTr*sT*.3183; }
#endif
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.86,.66)*uNightK*mix(.085,.018,vQ.y);`;function Sp(r,t,e){let i=r==="main"?ly:cy,n=r==="main"?fy:dy,s=new fi({roughness:.72,metalness:0,side:Be,envMapIntensity:.8});e&&(s.alphaToCoverage=!0,s.defines={...s.defines,SIMA:1}),s.onBeforeCompile=o=>yc(o,t,Mp+i,r==="main"?wp:wp.replace("vFl=iS.z","vFl=iJ.z"),hy,uy,[["#include <color_fragment>",`#include <color_fragment>
`+n],["#include <lights_fragment_end>",py]]),s.customProgramCacheKey=()=>"sail-"+r;let a=new Tn({side:Be});return a.onBeforeCompile=o=>yc(o,t,Mp+i,null,"vQ=uv;vC1=iC1;vC2=iC2;vDD=iD;vFl=iS.z; vec3 transformed=sP(uv);"),a.customProgramCacheKey=()=>"sail-d-"+r,[s,a]}function my(r,t){let e=new fi({roughness:.4,metalness:0,envMapIntensity:1});t&&(e.alphaToCoverage=!0,e.defines={...e.defines,SIMA:1}),e.onBeforeCompile=n=>yc(n,r,bp,"float hA; vec3 hp=hP(position,hA); vec3 objectNormal=rN(normal,hA); vL=position; vM=aM; vU=aU; vC=aM.z>.5&&aM.z<1.5||aM.z>5.5&&aM.z<6.5?iC1:aC; vC2=iC2; vC3=iC3; vD=iD;","vec3 transformed=hp;",`varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform sampler2D uAtl; uniform float uNightK; ${Tp} float bnd(float x,float a,float b){float f=fwidth(x)+1e-5;return smoothstep(a-f,a+f,x)*(1.-smoothstep(b-f,b+f,x));}`,[["#include <color_fragment>",`#include <color_fragment>
      FADEOUT(vD.w) vec3 cc=vC; float z=floor(vM.z+.5); float em=0.; if(z==1.&&vL.y<.34){ cc=mix(cc,vC2,bnd(vL.y,.105,.172)); cc=mix(cc,vC3,bnd(vL.y,.192,.216)); cc=mix(vec3(.03,.045,.08),cc,smoothstep(.018,.030,vL.y)); }
      if(z==5.){ float dd=length(vViewPosition); float gr=sin(vL.x*260.)*sin(vL.z*260.); cc=vec3(.50,.52,.545)*(1.+gr*.10*(1.-smoothstep(3.,14.,dd))); }
      if(z==6.){ vec4 t=texture2D(uAtl,vD.xy+vec2(vU.x,(1.-vU.y)*.20)*vD.z); cc=mix(cc,t.rgb,t.a); if(vL.y<.34) cc=mix(cc,vC,0.); }
      if(z==7.){ cc=vec3(.01,.02,.03); em=.55*step(.5,fract(vL.y*31.+.1))*step(.25,fract(vL.x*24.)); }
      diffuseColor.rgb=cc;`],["#include <roughnessmap_fragment>","float roughnessFactor=vM.x;"],["#include <metalnessmap_fragment>","float metalnessFactor=vM.y;"],["#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.25,.9,1.)*em*(.25+uNightK);`]]),e.customProgramCacheKey=()=>"hajotest";let i=new Tn;return i.onBeforeCompile=n=>yc(n,r,bp,null,"float hA; vec3 transformed=hP(position,hA); vL=position;vM=aM;vU=aU;vC=aC;vC2=iC2;vC3=iC3;vD=iD;"),i.customProgramCacheKey=()=>"hajotest-d",[e,i]}function Ep(r,t,e){let i=e?2048:1024,n=i/4,s=document.createElement("canvas");s.width=s.height=i;let a=s.getContext("2d"),o="Manrope, 'Arial Black', Arial, sans-serif",l=(h,d,f,u)=>{do a.font=`${u} ${f}px ${o}`,f-=1;while(a.measureText(h).width>d&&f>8)};r.forEach((h,d)=>{let f=d%4*n,u=(d>>2)*n,g=n/512,p=b=>{let w=parseInt(b.slice(1),16);return(w>>16)*.3+(w>>8&255)*.59+(w&255)*.11},m=p(h.hull)>140?h.s1&&p(h.s1)<150?h.s1:"#12295c":"#ffffff";if(a.textAlign="center",a.textBaseline="middle",h.logo){let b=h.logo,w=92*g,M=w*b.width/b.height;a.drawImage(b,f+n/2-Math.min(M,490*g)/2,u+5*g,Math.min(M,490*g),Math.min(w,490*g*b.height/b.width))}else a.fillStyle=m,l(h.n,480*g,78*g,"italic 900"),a.fillText(h.n,f+n/2,u+53*g);a.fillStyle=h.numc||(p(h.main)>140?"#14233f":"#ffffff"),l(h.num,244*g,104*g,"900"),a.fillText(h.num,f+n/4,u+202*g);let x=f+128*g,v=u+384*g,_=116*g;h.face?(a.save(),a.beginPath(),a.arc(x,v,_,0,7),a.clip(),a.drawImage(h.face,x-_,v-_,_*2,_*2),a.restore(),a.lineWidth=11*g,a.strokeStyle="#ffffff",a.beginPath(),a.arc(x,v,_-5*g,0,7),a.stroke()):h.me||gy(a,x,v,_*.92,h,d)});let c=new ts(s);return c.colorSpace=je,c.anisotropy=8,c.generateMipmaps=!0,c.minFilter=_i,c.flipY=!1,c}function gy(r,t,e,i,n,s){r.save(),r.translate(t,e),r.fillStyle=n.mb,r.strokeStyle=n.mb,r.lineWidth=i*.13,r.lineCap="round",r.lineJoin="round";let a=o=>{r.beginPath(),o.forEach((l,c)=>c?r.lineTo(l[0]*i,l[1]*i):r.moveTo(l[0]*i,l[1]*i))};switch(s%8){case 0:a([[0,-1],[.24,-.3],[.95,-.3],[.38,.14],[.59,.85],[0,.42],[-.59,.85],[-.38,.14],[-.95,-.3],[-.24,-.3]]),r.closePath(),r.fill();break;case 1:r.beginPath(),r.moveTo(-i,-i*.1),r.quadraticCurveTo(-i*.4,-i*.8,0,0),r.quadraticCurveTo(i*.4,-i*.8,i,-i*.1),r.quadraticCurveTo(i*.4,-i*.3,0,i*.45),r.quadraticCurveTo(-i*.4,-i*.3,-i,-i*.1),r.fill();break;case 2:for(let o=0;o<3;o++){r.beginPath();for(let l=0;l<=20;l++){let c=(-1+l/10)*i,h=(o*.5-.5)*i+Math.sin(l/20*_e*1.5)*i*.16;l?r.lineTo(c,h):r.moveTo(c,h)}r.stroke()}break;case 3:a([[0,-1],[.8,0],[0,1],[-.8,0]]),r.closePath(),r.fill();break;case 4:a([[.15,-1],[-.55,.12],[-.05,.12],[-.2,1],[.6,-.25],[.08,-.25]]),r.closePath(),r.fill();break;case 5:r.beginPath(),r.arc(0,0,i*.8,0,7),r.stroke(),r.beginPath(),r.arc(0,0,i*.36,0,7),r.fill();break;case 6:a([[-.1,-1],[-.1,.7],[-.9,.7]]),r.closePath(),r.fill(),a([[.08,-.8],[.85,.7],[.08,.7]]),r.closePath(),r.fill();break;default:r.beginPath();for(let o=0;o<8;o++){let l=o/8*_e;r.moveTo(Math.cos(l)*i*.5,Math.sin(l)*i*.5),r.lineTo(Math.cos(l)*i,Math.sin(l)*i)}r.stroke(),r.beginPath(),r.arc(0,0,i*.42,0,7),r.fill()}r.restore()}var Qs=r=>Xi.col(r),_c=class{constructor(t,e,i){this.E=t,this.b=e;let n=this.N=e.length,s=t.Q;this.g=new ti,this.U={uT:{value:0},uAtl:{value:null},uTr:{value:.85},uNightK:{value:0}},this.setAtlas(i&&i.atlas),this.nNear=s.near;let a=mu(!1),o=mu(!0);this.triHi=a.userData.tris,this.triLo=o.userData.tris;let[l,c]=my(this.U,s.msaa>1),h=(_,b,w,M,y)=>{let S=_;y.forEach(([A,I])=>S.setAttribute(A,new ai(new Float32Array(M*I),I).setUsage(qi)));let E=new vi(S,b,M);return E.customDepthMaterial=w,E.frustumCulled=!1,E.castShadow=E.receiveShadow=!!s.shadow,E.instanceMatrix.setUsage(qi),this.g.add(E),E},d=[["iA",4],["iD",4],["iC1",3],["iC2",3],["iC3",3]],f=[["iS",4],["iJ",4],["iD",4],["iC1",3],["iC2",3]];this.hi=h(a,l,c,n,d),this.lo=h(o,l,c,n,d),this.lo.castShadow=!1;let u=(_,b)=>{let w=new Fi(1,1,_,b);return w.translate(.5,.5,0),w},g=s.lite,[p,m]=Sp("main",this.U,s.msaa>1),[x,v]=Sp("jib",this.U,s.msaa>1);this.main=h(u(g?12:20,g?18:30),p,m,n,f),this.jib=h(u(g?9:14,g?14:24),x,v,n,f);{let _=new Xi,b=.79,w=.8;_.quad([-w,b,3.96],[w,b,3.96],[w,b+.02,.5],[-w,b+.02,.5]),_.quad([-.42,.04,3.948],[.42,.04,3.948],[.74,.22,3.948],[-.74,.22,3.948]),_.quad([-.74,.22,3.948],[.74,.22,3.948],[w,b,3.948],[-w,b,3.948]),this.lid=new vi(_.build(),new Mr({colorWrite:!1}),n),this.lid.frustumCulled=!1,this.lid.renderOrder=-15,this.g.add(this.lid),t.hideRefl.push(this.lid)}this.rp=new hc(t,e,g?2:6),this.g.add(this.rp.m),this.spn=null;for(let _ of[this.hi,this.lo,this.main,this.jib])_.renderOrder=-20;this.M=new Qt,this.q=new ii,this.e=new Qi(0,0,0,"YXZ"),this.v=new O,this.s1=new O(1,1,1),this.wv={},e.forEach((_,b)=>{let w=_.look;_.col={h:Qs(w.hull),s1:Qs(w.s1),s2:Qs(w.s2),main:Qs(w.main),mb:Qs(w.mb),jib:Qs(w.jib),sp:w.spin.map(Qs)},_.vis=Object.assign({cs:_.side,fl:0,jf:0,ja:.2,jh:1,y:0,pitch:0,roll:0,seed:b*2.37,k:0,m:new Qt,cell:[b%4/4,(b>>2)/4,.25,0]},{})}),this.spn=new uc(t,e,this.U,s.sims,i&&i.logo),this.g.add(this.spn.g),this.crw=new vc(t,e,this.U),t.hideRefl.push(this.crw.g),this.g.add(this.crw.g)}setAtlas(t){t&&(this.U.uAtl.value&&this.U.uAtl.value.dispose(),this.U.uAtl.value=t)}anim(t,e,i){let n=t.vis,s=Math.abs(t.awa)/K,a=this.E.water,o=t.side;n.cs=pi(n.cs,o,e*(Math.abs(n.cs)<.55?2:3.4));let l=1-Math.abs(n.cs),c=V((29-s)/13,0,1)+t.ease*.85+l*.9;n.fl=me(n.fl,V(c,0,1),6,e),n.jf=me(n.jf,V((28-s)/11,0,1)+t.ease*.8+l*.9+(s>120?.35:0),6,e);let h=V((s-19)*.78,8,58)*K+t.ease*20*K;n.ja=me(n.ja,t.side*h,4.2,e),n.jh=pi(n.jh,t.spT>.5||t.spi&&t.spi.h>.5?0:1,e*.8);let d=this.wv,f=Math.sin(t.h),u=-Math.cos(t.h),g=a.h(t.x+f*2.6,t.z+u*2.6,i),p=a.h(t.x-f*2.6,t.z-u*2.6,i),m=a.h(t.x+u*-1.1,t.z+f*1.1,i),x=a.h(t.x-u*-1.1,t.z-f*1.1,i),v=(g+p+m+x)/4,_=At(6.5,11,t.v),b=Math.sin(n.roll||0)**2;n.y=me(n.y,v*.88-.035+b*.7+_*.055,7,e),n.pitch=me(n.pitch,Math.atan2(g-p,5.2)*.82-b*.105-.004+_*.016-.008*V(t.sp,0,1),6,e),n.roll=me(n.roll,-t.heel+Math.atan2(x-m,2.2)*.35+(t.sp>.7?Math.sin(i*1.35+n.seed)*.05:0),5,e)}update(t,e,i){let n=this.b,s=this.U;s.uT.value=e,s.uNightK.value=this.E.sky.st.night||0;let a=i.position,o=n.map((f,u)=>(this.anim(f,t,e),f.cd=Math.hypot(f.x-a.x,f.z-a.z,a.y-2),u)).sort((f,u)=>n[f].cd-n[u].cd),l=0,c=0,h=(f,u,g)=>{f.array[u*3]=g[0],f.array[u*3+1]=g[1],f.array[u*3+2]=g[2]},d=(f,u,g,p,m,x)=>{f.array[u*4]=g,f.array[u*4+1]=p,f.array[u*4+2]=m,f.array[u*4+3]=x};o.forEach((f,u)=>{let g=n[f],p=g.vis,m=g.col;this.e.set(p.pitch,-g.h,p.roll),this.q.setFromEuler(this.e),this.v.set(g.x,p.y,g.z),this.M.compose(this.v,this.q,this.s1),p.m.copy(this.M),this.lid.setMatrixAt(u,this.M);let x=u<this.nNear&&g.cd<95,v=x?this.hi:this.lo,_=x?l++:c++,b=v.geometry.attributes;v.setMatrixAt(_,this.M),d(b.iA,_,g.boom,g.rud*.52,g.awa,p.seed),d(b.iD,_,p.cell[0],p.cell[1],p.cell[2],p.fade||0),h(b.iC1,_,m.h),h(b.iC2,_,m.s1),h(b.iC3,_,m.s2);for(let w of[this.main,this.jib]){let M=w.geometry.attributes;w.setMatrixAt(u,this.M),d(M.iS,u,g.boom,p.cs,p.fl,g.aws),d(M.iJ,u,p.ja,p.jh,V(p.jf,0,1),p.seed),d(M.iD,u,p.cell[0],p.cell[1],p.cell[2],p.fade||0),h(M.iC1,u,w===this.main?m.main:m.jib),h(M.iC2,u,m.mb)}}),this.spn.update(o,t,e),this.crw.update(o,t,e),this.rp.update(o,e),this.hi.count=l,this.lo.count=c,this.main.count=this.jib.count=n.length,this.ndraw=[l,c],this.lid.instanceMatrix.needsUpdate=!0;for(let f of[this.hi,this.lo,this.main,this.jib]){f.instanceMatrix.needsUpdate=!0;let u=f.geometry.attributes;for(let g in u)u[g].isInstancedBufferAttribute&&(u[g].needsUpdate=!0)}}free(){this.spn.free(),this.crw.free(),this.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose(),t.customDepthMaterial&&t.customDepthMaterial.dispose(),t.dispose&&t.dispose()}),this.U.uAtl.value&&this.U.uAtl.value.dispose()}};var Wr=34,Ap=.32,bc=class{constructor(t,e){this.E=t,this.b=e;let i=e.length,n=Wr+1;this.H=e.map(d=>({p:[],t:0,x:d.x,z:d.z}));let s=i*3*n*2;this.pos=new Float32Array(s*3),this.at=new Float32Array(s*4),this.dir=new Float32Array(s*2);let a=[];for(let d=0;d<i*3;d++)for(let f=0;f<Wr;f++){let u=(d*n+f)*2;a.push(u,u+1,u+2,u+1,u+3,u+2)}let o=this.g=new Oe;o.setAttribute("position",new ei(this.pos,3).setUsage(qi)),o.setAttribute("aK",new ei(this.at,4).setUsage(qi)),o.setAttribute("aN",new ei(this.dir,2).setUsage(qi)),o.setIndex(a),this.m=new we({transparent:!0,depthTest:!1,depthWrite:!1,side:Be,blending:$s,blendSrc:Wi,blendDst:Wi,blendSrcAlpha:Wi,blendDstAlpha:Wi,vertexShader:"attribute vec4 aK; attribute vec2 aN; varying vec4 vK; varying vec2 vN; void main(){vK=aK;vN=aN;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec4 vK; varying vec2 vN; void main(){ float s=vK.x,a=vK.y,k=vK.z,ty=vK.w; float e=1.-s*s; vec4 o=vec4(0.);
        if(ty<.5){ float f=exp(-a*5.2)*k; float cr=exp(-pow((s-.15)*2.6,2.)); o.r=cr*f*1.05*(1.-smoothstep(0.,.16,abs(s-.15)-.30)); float sl=-(s-.15)*exp(-pow((s-.15)*2.1,2.))*k*(1.-a)*exp(-a*1.7)*.62; o.ba=vN*sl; }
        else { float f=k*exp(-a*3.1); o.r=e*f*(.95-.35*abs(s))*smoothstep(0.,.02,a+.02); o.g=pow(e,.7)*k*pow(1.-a,1.4)*.95; float rp=sin(s*7.)*e*k*(1.-a)*.05; o.ba=vN*rp; }
        gl_FragColor=o; }`}),this.mesh=new ye(o,this.m),this.mesh.frustumCulled=!1,t.wsc.add(this.mesh);let l=new Fi(1,1);l.rotateX(-Math.PI/2),this.nk=i+14,l.setAttribute("aE",new ai(new Float32Array(this.nk*4),4)),this.hm=new we({transparent:!0,depthTest:!1,depthWrite:!1,side:Be,blending:$s,blendSrc:Wi,blendDst:Wi,blendSrcAlpha:Wi,blendDstAlpha:Wi,vertexShader:"attribute vec4 aE; varying vec2 vU; varying vec4 vE; void main(){vU=uv*2.-1.;vE=aE;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; varying vec4 vE; void main(){ vec2 u=vU; float k=vE.x; float r; if(vE.z<.5){ float bw=mix(1.,.28,smoothstep(-.1,1.,u.y)); r=length(vec2(u.x/(bw*.52+.0),u.y/.86)); } else r=length(u)/.62; float ring=smoothstep(1.32,1.02,r)*smoothstep(.55,.98,r); float f=ring*k*(vE.z<.5?mix(.45,1.35,smoothstep(-.2,.95,u.y)):1.); gl_FragColor=vec4(f,ring*.15,0.,0.); }"}),this.hull=new vi(l,this.hm,this.nk),this.hull.frustumCulled=!1,t.wsc.add(this.hull),this.M=new Qt,this.Q=new ii,this.up=new O(0,1,0),this.v1=new O,this.v2=new O;let c=this.np=t.Q.lite?160:420,h=new Vs;h.setAttribute("position",new ce([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]),this.pa=new ai(new Float32Array(c*4),4),this.pb=new ai(new Float32Array(c*4),4),h.setAttribute("aA",this.pa),h.setAttribute("aB",this.pb),h.instanceCount=c,this.sm=new we({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uC:{value:new O(1,1,1)}},vertexShader:"attribute vec4 aA,aB; uniform float uT; varying vec2 vU; varying float vA; void main(){ float t=uT-aA.w,l=aB.w; float k=t/l; if(t<0.||k>1.){gl_Position=vec4(2.,2.,2.,1.);vU=vec2(0.);vA=0.;return;} vec3 p=aA.xyz+aB.xyz*t+vec3(0.,-4.9*t*t,0.); vec4 v=viewMatrix*vec4(p,1.); float s=(.028+.11*k)*(.7+.6*fract(aA.w*7.31)); v.xy+=position.xy*s; vU=position.xy; vA=(1.-k)*.62*smoothstep(0.,.08,k); gl_Position=projectionMatrix*v; }",fragmentShader:"varying vec2 vU; varying float vA; uniform vec3 uC; void main(){ float r=dot(vU,vU); if(r>1.) discard; gl_FragColor=vec4(uC,(1.-r)*vA); }"}),this.sp=new ye(h,this.sm),this.sp.frustumCulled=!1,this.sp.renderOrder=30,t.sc.add(this.sp),t.hideRefl.push(this.sp),this.pi=0}spray(t,e,i,n,s,a,o,l){let c=this.pi=(this.pi+1)%this.np;this.pa.array.set([t,e,i,o],c*4),this.pb.array.set([n,s,a,l],c*4),this.pd=!0}reset(){this.H.forEach((t,e)=>{t.p.length=0,t.t=0})}put(t,e,i,n,s,a,o,l,c){let h=this.pos,d=this.at;h[t*3]=e,h[t*3+1]=0,h[t*3+2]=i,d[t*4]=n,d[t*4+1]=s,d[t*4+2]=a,d[t*4+3]=o,this.dir[t*2]=l,this.dir[t*2+1]=c}update(t,e,i,n){let s=Wr+1,a=this.E.sky.st;this.b.forEach((c,h)=>{let d=this.H[h];d.t+=t,(!d.p.length||Math.hypot(c.x-d.p[0].x,c.z-d.p[0].z)>30)&&(d.p=[{x:c.x,z:c.z,h:c.h,v:c.v,t:e}]),d.t>Ap&&(d.t=0,d.p.unshift({x:c.x,z:c.z,h:c.h,v:Math.max(0,c.v),t:e}),d.p.length>Wr&&(d.p.length=Wr));let f=d.p,u=f.length,g=Math.cos(.62);for(let x=0;x<s;x++){let v,_,b,w,M;if(x===0)v=c.x,_=c.z,b=c.h,w=Math.max(0,c.v),M=e;else{let Pt=f[x-1<u?x-1:u-1];v=Pt.x,_=Pt.z,b=Pt.h,w=Pt.v,M=Pt.t}let y=e-M,S=V(y/(Wr*Ap),0,1),E=Math.sin(b),A=-Math.cos(b),I=-A,T=E,P=V((w-.8)/7,0,1.15),L=.35+y*(.62+w*.13),N=.55+y*.3,B=v+E*3.7,G=_+A*3.7;for(let Pt=0;Pt<2;Pt++){let Z=Pt?1:-1,pt=I*Z*g,wt=T*Z*g,zt=((h*3+Pt)*s+x)*2;this.put(zt,B+I*Z*(L-N),G+T*Z*(L-N),-1,S,P,0,pt,wt),this.put(zt+1,B+I*Z*(L+N),G+T*Z*(L+N),1,S,P,0,pt,wt)}let j=.95+y*.14,q=P*.95,J=v-E*3.2,ot=_-A*3.2,dt=((h*3+2)*s+x)*2;this.put(dt,J-I*j,ot-T*j,-1,S,q,1,I,T),this.put(dt+1,J+I*j,ot+T*j,1,S,q,1,I,T)}let p=x=>V((x-.8)/7,0,1.15);this.Q.setFromAxisAngle(this.up,-c.h),this.M.compose(this.v1.set(c.x,0,c.z),this.Q,this.v2.set(5.6,1,10.4)),this.hull.setMatrixAt(h,this.M);let m=this.hull.geometry.attributes.aE.array;if(m[h*4]=.16+p(c.v)*.62,m[h*4+2]=0,c.cd<70&&c.v>3.6&&c.vis){let x=(c.v-3.4)*.5+Math.max(0,c.vis.pitch*-14);for(c._sp=(c._sp||0)+t*x*(this.E.Q.lite?5:14);c._sp>1;){c._sp--;let v=Math.random()<.5+c.side*.12?-1:1,_=Math.sin(c.h),b=-Math.cos(c.h),w=Math.cos(c.h),M=Math.sin(c.h),y=3.6-Math.random()*1.2,S=.3+Math.random()*.25,E=1.1+Math.random()*1.5;this.spray(c.x+_*y+w*v*S,.1+Math.random()*.15,c.z+b*y+M*v*S,w*v*E+_*c.v*.55,1.1+Math.random()*(1.1+c.v*.12),M*v*E+b*c.v*.55,e,.45+Math.random()*.5)}}});let o=this.b.length;(i||[]).forEach(c=>{if(o>=this.nk)return;let h=c.k==="kerulo"?4.2:2.4;this.M.makeScale(h,1,h),this.M.setPosition(c.x,0,c.z),this.hull.setMatrixAt(o,this.M);let d=this.hull.geometry.attributes.aE.array;d[o*4]=.34+V(c.hit||0,0,1)*.6,d[o*4+2]=1,o++}),this.hull.count=o,this.hull.instanceMatrix.needsUpdate=!0,this.hull.geometry.attributes.aE.needsUpdate=!0;for(let c of["position","aK","aN"])this.g.attributes[c].needsUpdate=!0;this.sm.uniforms.uT.value=e;let l=.42+.5*Math.min(1,a.sunI/3);this.sm.uniforms.uC.value.set(a.amb[0]*.8+a.sun[0]*a.sunI*.22,a.amb[1]*.8+a.sun[1]*a.sunI*.22,a.amb[2]*.8+a.sun[2]*a.sunI*.22),this.pd&&(this.pa.needsUpdate=this.pb.needsUpdate=!0,this.pd=!1)}free(){[this.g,this.hull.geometry,this.sp.geometry].forEach(t=>t.dispose()),[this.m,this.hm,this.sm].forEach(t=>t.dispose())}};var Cp=(r,t,e)=>{let i=document.createElement("canvas");i.width=r,i.height=t,e(i.getContext("2d"),r,t);let n=new ts(i);return n.colorSpace=je,n.anisotropy=8,n.wrapS=hn,n},xy={kerulo:["#ff5a12","#ffffff","#0f2350"],rajt:["#ffd21a","#ffffff","#0f2350"],cel:["#1552c8","#ffffff","#ffffff"],kapu:["#ff5a12","#ffffff","#0f2350"]};function vy(r,t){let e=xy[r];return Cp(1024,512,(i,n,s)=>{i.fillStyle=e[0],i.fillRect(0,0,n,s);let a=s*.3,o=s*.72;if(i.fillStyle=e[1],i.fillRect(0,a,n,o-a),i.fillStyle="rgba(20,30,60,.9)",i.fillRect(0,a-4,n,4),i.fillRect(0,o,n,4),r==="cel"){let l=(o-a)/4;for(let c=0;c<n/l;c++)for(let h=0;h<4;h++)i.fillStyle=(c+h)%2?"#ffffff":"#1552c8",i.fillRect(c*l,a+h*l,l+.5,l+.5)}else for(let l=0;l<4;l++){let c=(l+.5)*n/4;i.textAlign="center",i.textBaseline="middle",t&&(i.fillStyle=e[2],i.font="900 215px Manrope, 'Arial Black', Arial, sans-serif",i.fillText(t,c,(a+o)/2+10))}i.fillStyle="rgba(255,255,255,.55)";for(let l=0;l<4;l++)i.fillRect(l*n/4-7,0,14,a-4);i.fillStyle="rgba(0,0,0,.16)";for(let l=0;l<8;l++)i.fillRect(l*n/8-1.5,0,3,a-4),i.fillRect(l*n/8-1.5,o+4,3,s);i.fillStyle="rgba(255,255,255,.85)";for(let l=0;l<n;l+=13)i.fillRect(l,a-13,7,2.5),i.fillRect(l,o+11,7,2.5)})}function Rp(r,t){let e=[];for(let s=0;s<=26;s++){let a=s/26,o=a*t,l=Math.min(a,1-a)/.2,c=r*(l<1?Math.sqrt(1-(1-l)*(1-l)):1)*(1+.028*Math.cos((a-.5)*_e*3));e.push(new Ft(Math.max(.001,c),o))}return new Hs(e,40)}var Mc=class{constructor(t,e){this.E=t,this.race=e,this.g=new ti,this.list=[];let i=t.Q,n=this.bg=Rp(.92,2.35),s=this.sg=Rp(.55,1.5),a=new Xi;a.color("#c9cdd1",.2,1);for(let l=0;l<4;l++){let c=l/4*_e+.39;a.color("#1c2b52",.8),a.box(Math.cos(c)*.93,.62,Math.sin(c)*.93,.05,.5,.12,.01,[0,-c,0]),a.color("#c9cdd1",.2,1);let h=[];for(let d=0;d<=12;d++){let f=d/12*_e;h.push([Math.cos(c)*(.98+.055*Math.cos(f)),.5+.055*Math.sin(f),Math.sin(c)*(.98+.055*Math.cos(f))])}a.tube(h,.011,6,{caps:!1})}a.color("#e9ecef",.5),a.cyl([.3,2.3,.1],[.3,2.37,.1],.055,.05,10),a.color("#2b3138",.5),a.cyl([0,2.3,0],[0,2.46,0],.07,.06,12),this.rg=a.build(),this.rm=new fi({vertexColors:!1}),this.rm.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aC;attribute vec4 aM;varying vec3 vC;varying vec2 vRM;`).replace("#include <begin_vertex>","vec3 transformed=position;vC=aC;vRM=aM.xy;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;varying vec2 vRM;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vRM.y;")};let o=(l,c,h)=>{let d=new ti,f=c==="kerulo",u=vy(c,h),g=new fi({map:u,roughness:.34,envMapIntensity:.9,emissiveMap:u,emissive:new te(0,0,0)}),p=new ye(f?n:s,g);if(p.castShadow=p.receiveShadow=!!i.shadow,d.add(p),f){let m=new ye(this.rg,this.rm);m.castShadow=!!i.shadow,d.add(m)}this.g.add(d),this.list.push({m:l,G:d,kind:c,n:h,mat:g,s:Math.random()*9,big:f})};e.marks.forEach(l=>o(l,"kerulo",l.n)),e.sm.forEach(l=>o(l,l.k==="rajt"?"rajt":"cel","")),this.flags(),this.rcBoat(),this.arc(),this.lights()}flags(){let t=Cp(1024,256,a=>{let o=(c,h)=>{a.save(),a.translate(c%8*128,(c>>3)*128),a.beginPath(),a.rect(0,0,128,128),a.clip(),h(),a.restore()},l=(c,h,d,f,u)=>{a.fillStyle=c,a.fillRect(h,d,f,u)};o(0,()=>{l("#cd2a3e",0,0,128,43),l("#ffffff",0,43,128,42),l("#436f4d",0,85,128,43)}),o(1,()=>l("#ff6a13",0,0,128,128)),o(2,()=>{l("#12378f",0,0,128,128),l("#ffffff",40,40,48,48)}),o(3,()=>{l("#ffffff",0,0,128,128),a.strokeStyle="#12378f",a.lineWidth=30,a.beginPath(),a.moveTo(64,0),a.lineTo(64,128),a.moveTo(0,64),a.lineTo(128,64),a.stroke()}),o(4,()=>{for(let c=0;c<6;c++)for(let h=0;h<6;h++)l((c+h)%2?"#ffffff":"#1552c8",c*21.4,h*21.4,22,22)}),o(5,()=>{l("#ffffff",0,0,128,128),l("#c8141f",0,0,128,26),l("#12295c",0,102,128,26),a.fillStyle="#12295c",a.font="italic 900 44px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("Z",64,66)}),o(6,()=>{l("#12378f",0,0,128,128),a.fillStyle="#ffffff",a.font="900 60px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("RC",64,68)}),o(7,()=>{l("#ffd21a",0,0,128,128),l("#111111",0,0,64,128)}),o(8,()=>l("#1450c8",0,0,128,128))}),e=this.nf=18,i=new Fi(1,1,14,6);i.translate(.5,-.5,0),i.setAttribute("aF",new ai(new Float32Array(e*4),4));let n=this.fu={uT:{value:0},uFl:{value:t}},s=this.fm=new fi({roughness:.8,side:Be});s.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aF; uniform float uT; varying vec2 vQ; varying float vI; vec3 fp(vec2 q){float u=max(q.x,0.),v=q.y;float w=sin(u*8.-uT*(7.+aF.z)+v*1.7+aF.y)*.10+sin(u*15.-uT*13.+aF.y*2.)*.035;return vec3(u*(1.-.06*u),v-u*u*.10*(1.-aF.w*.8),w*pow(u,.8));}`).replace("#include <beginnormal_vertex>","vec2 q0=position.xy; vec3 a1=fp(q0+vec2(.02,0.))-fp(q0-vec2(.02,0.)); vec3 objectNormal=normalize(vec3(-a1.z,0.,a1.x)); vQ=uv; vI=aF.x;").replace("#include <begin_vertex>","vec3 transformed=fp(q0);"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uFl; varying vec2 vQ; varying float vI;`).replace("#include <color_fragment>","float fi=floor(vI+.5); vec4 ft=texture2D(uFl,vec2((mod(fi,8.)+clamp(vQ.x,.02,.98))/8.,1.-(floor(fi/8.)+1.-clamp(vQ.y,.02,.98))*.5)); diffuseColor.rgb=ft.rgb;")},this.fl=new vi(i,s,e),this.fl.frustumCulled=!1,this.fl.count=0,this.g.add(this.fl),this.FL=[]}addFlag(t){let e=Object.assign({x:0,y:2,z:0,w:.9,h:.6,i:0,on:1,k:1,s:this.FL.length*1.7},t);return this.FL.push(e),e}rcBoat(){let t=new Xi,e=(p,m)=>{for(let x=1;x<p.length;x++)if(m<=p[x][0]){let v=p[x-1],_=p[x],b=(m-v[0])/(_[0]-v[0]),w=b*b*(3-2*b);return H(v[1],_[1],H(b,w,.5))}return p[p.length-1][1]},i=[[0,1.55],[.3,1.78],[.6,1.7],[.8,1.25],[.93,.6],[1,.05]],n=[[0,1.05],[.45,1.12],[1,1.85]],s=[[0,-.35],[.6,-.45],[.9,-.2],[1,.25]],a=p=>H(5.3,-5.7,p),o=(p,m,x)=>{let v=e(i,p),_=e(n,p),b=e(s,p),w=At(.5,1,p),M=m*Math.PI/2;return[x*v*Math.pow(Math.sin(M),H(.55,1.35,w)),H(b,_,1-Math.pow(Math.cos(M),H(.85,1.25,w))),a(p)+Math.pow(p,7)*.9*(1-m)]};for(let p of[1,-1]){t.color("#f7f8f9",.18),t.grid((v,_)=>o(v,_,p),40,14,{flip:p<0}),t.color("#12295c",.25);let m=[],x=[];for(let v=0;v<=30;v++){let _=v/30,b=o(_,.8,p),w=o(_,.985,p);m.push([b[0]+p*.012,b[1],b[2]]),x.push([w[0]+p*.01,w[1]+.03,w[2]])}t.tube(m,.055,6,{sy:.9}),t.color("#e9ebed",.3),t.tube(x,.06,8)}{let p=[];for(let m=0;m<=12;m++)p.push(o(0,m/12,1));t.color("#f7f8f9",.2),t.fan([...p.map(m=>[m[0],m[1],m[2]]),...p.slice().reverse().map(m=>[-m[0],m[1],m[2]])],[0,0,1])}t.color("#b98a55",.62),t.grid((p,m)=>{let x=m,v=e(i,x)-.06,_=H(-v,v,p);return[_,e(n,x)-.01+.03*(1-(_/Math.max(.1,v))**2),a(x)]},8,34,{}),t.color("#8a6239",.7);for(let p=-5;p<=5;p++)t.box(p*.28,1.085,3.4,.012,.012,3.7,.002);let l=(p,m,x,v,_,b,w,M,y)=>{t.color(y||"#fbfbfc",.24);let S=24;t.grid((E,A)=>{let I=E*_e,T=Math.cos(I),P=Math.sin(I),L=.34,N=Math.sign(T)*Math.pow(Math.abs(T),L),B=Math.sign(P)*Math.pow(Math.abs(P),L),G=1-.1*A,j=H(m,p,B*.5+.5)+(B<0?w*A*-B:-M*A*B);return[N*H(v,x,B*.5+.5)*G,H(_,b,A),j]},48,5,{wrapU:!0,flip:!0}),t.grid((E,A)=>{let I=E*_e,T=Math.cos(I),P=Math.sin(I),L=.34,N=Math.sign(T)*Math.pow(Math.abs(T),L)*(1-A),B=Math.sign(P)*Math.pow(Math.abs(P),L)*(1-A),G=.9,j=Math.sign(P)*Math.pow(Math.abs(P),L),q=H(m,p,B*.5+.5)+(j<0?w*-B:-M*B);return[N*H(v,x,B*.5+.5)*G,b+.05*A,q]},48,3,{wrapU:!0,flip:!0})},c=(p,m,x,v,_,b,w,M,y,S)=>{t.color("#0a1018",.05,.15),t.grid((E,A)=>{let I=E*_e,T=Math.cos(I),P=Math.sin(I),L=.34,N=Math.sign(T)*Math.pow(Math.abs(T),L),B=Math.sign(P)*Math.pow(Math.abs(P),L),G=(H(w,M,A)-_)/(b-_),j=(1-.1*G)*1.008,q=H(m,p,B*.5+.5)+(B<0?y*G*-B:-S*G*B),J=(p+m)/2;return[N*H(v,x,B*.5+.5)*j,H(w,M,A),J+(q-J)*1.006]},48,2,{wrapU:!0,flip:!0})};l(1.5,-3.3,1.36,.95,1.1,2.55,1,.1),c(1.5,-3.3,1.36,.95,1.1,2.55,1.72,2.3,1,.1),t.color("#f2f3f5",.3),t.box(0,2.66,.5,2.75,.1,5,.05),t.box(0,3.28,1.35,2.3,.07,2.6,.03),t.color("#d5d9dc",.2,1);for(let p of[1,-1])for(let m of[.2,2.45])t.cyl([p*1.05,2.7,m],[p*1.02,3.26,m],.025,.025,8);t.color("#fbfbfc",.25),t.box(0,2.92,-.55,1.5,.42,.5,.08),t.color("#0a1018",.06,.1),t.box(0,3.2,-.82,1.5,.3,.03,.01,[-.5,0,0]),t.color("#1c2b52",.8);for(let p of[-.55,0,.55])t.box(p,2.86,.8,.42,.32,.45,.08);t.color("#d3d7da",.18,1);for(let p of[1,-1]){let m=[],x=[];for(let v=0;v<=14;v++){let _=H(.42,.985,v/14),b=e(i,_);m.push([p*(b-.04),e(n,_)+.72,a(_)]),x.push([p*(b-.04),e(n,_)+.38,a(_)]),v%2===0&&t.cyl([p*(b-.04),e(n,_),a(_)],[p*(b-.04),e(n,_)+.72,a(_)],.015,.015,6)}t.tube(m,.02,7,{caps:!1}),t.tube(x,.009,5,{caps:!1}),t.tube([[p*1.5,1.8,5.2],[p*1.62,1.8,4],[p*1.68,1.8,2.2]],.02,7);for(let v of[5.2,4,2.4])t.cyl([p*1.6,1.05,v],[p*1.6,1.8,v],.016,.016,6)}t.color("#eceef0",.3),t.tube([[0,3.3,1.9],[0,7.6,1.98]],p=>H(.06,.035,p),10),t.tube([[-1.1,5.9,1.95],[1.1,5.9,1.95]],.025,8),t.color("#c9ced3",.3,.6);for(let p of[-1,-.55,.55,1])t.cyl([p,5.9,1.95],[p,2.7,1.95],.005,.005,4);t.color("#f4f5f6",.4),t.lathe([[0,0],[.32,.02],[.34,.12],[.26,.2],[0,.22]],[0,7.6,1.98],20),t.color("#c62828",.5);for(let p of[1,-1]){let m=[];for(let x=0;x<=20;x++){let v=x/20*_e;m.push([p*1.4,2+.28*Math.sin(v),.2+.28*Math.cos(v)])}t.tube(m,.055,8,{caps:!1})}t.color("#e7e9ea",.9),t.tube([[0,1.75,-5.5],[0,.7,-7],[0,-.4,-8.6]],.016,5);let h=this.rcg=t.build(),d=new ye(h,this.rm);d.castShadow=d.receiveShadow=!!this.E.Q.shadow,this.rc=new ti,this.rc.add(d),this.g.add(this.rc);let f=new ye(h,this.rm);f.castShadow=f.receiveShadow=!!this.E.Q.shadow,this.fc=new ti,this.fc.add(f),this.g.add(this.fc),this.rcTris=t.tris;let u=this.rc;this.F={class:this.addFlag({p:u,x:-1,y:5.8,z:1.95,w:1.15,h:.8,i:5}),P:this.addFlag({p:u,x:-.55,y:5.8,z:1.95,w:1.15,h:.8,i:2,k:0}),X:this.addFlag({p:u,x:.55,y:5.8,z:1.95,w:1.15,h:.8,i:3,k:0}),or:this.addFlag({p:u,x:1,y:5.8,z:1.95,w:1,h:.75,i:1}),hu:this.addFlag({p:u,x:0,y:2.6,z:5.25,w:1,h:.62,i:0}),rc:this.addFlag({p:u,x:0,y:7.5,z:2,w:1,h:.7,i:6})};{let p=this.fc;this.addFlag({p,x:-.8,y:5.8,z:1.95,w:1.5,h:1.05,i:8}),this.addFlag({p,x:.8,y:5.8,z:1.95,w:1.15,h:.8,i:5}),this.addFlag({p,x:0,y:2.6,z:5.25,w:1,h:.62,i:0}),this.addFlag({p,x:0,y:7.5,z:2,w:1,h:.7,i:6})}this.F.class.y0=this.F.P.y0=this.F.X.y0=2.9;for(let p of this.list)p.kind==="rajt"?p.f=this.addFlag({p:p.G,x:0,y:3,z:0,w:.95,h:.65,i:1,pole:1}):p.kind==="cel"&&(p.f=this.addFlag({p:p.G,x:0,y:3,z:0,w:.95,h:.65,i:4,pole:1}));let g=this.pg=new Bs(.02,.025,1.7,8);g.translate(0,2.2,0),this.pm=new fi({color:14672870,metalness:.8,roughness:.3});for(let p of this.list)p.f&&p.G.add(new ye(g,this.pm))}arc(){let t=this.an=56,e=this.ag=new Oe;this.ap=new Float32Array((t+1)*2*3);let i=new Float32Array((t+1)*2*2),n=[];for(let s=0;s<=t;s++)if(i.set([s/t,0,s/t,1],s*4),s<t){let a=s*2;n.push(a,a+1,a+2,a+1,a+3,a+2)}e.setAttribute("position",new ei(this.ap,3).setUsage(qi)),e.setAttribute("uv",new ei(i,2)),e.setIndex(n),this.au={uT:{value:0},uL:{value:1},uA:{value:0},uC:{value:new O(1,.86,.42)}},this.am=new we({transparent:!0,depthWrite:!1,side:Be,uniforms:this.au,vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; uniform float uT,uL,uA; uniform vec3 uC; void main(){ float x=vU.x*uL/2.1-uT*.85, y=vU.y*2.-1.; float f=fract(x+abs(y)*.30); float w=fwidth(x)+.01; float ch=smoothstep(.30-w,.30,f)*(1.-smoothstep(.62,.62+w,f)); float ed=smoothstep(.86,.90,abs(y))*(1.-smoothstep(.97,1.,abs(y))); float in1=(1.-smoothstep(.62,.68,abs(y)))*ch; float fd=smoothstep(0.,.10,vU.x)*(1.-smoothstep(.86,1.,vU.x)); float a=(in1*.92+ed*.42)*fd*uA; if(a<.01) discard; gl_FragColor=vec4(uC*1.25,a); }"}),this.am2=new ye(e,this.am),this.am2.frustumCulled=!1,this.am2.renderOrder=20,this.E.sc.add(this.am2),this.E.hideRefl.push(this.am2)}lights(){let t=this.nl=160,e=new Vs;e.setAttribute("position",new ce([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.lp=new ai(new Float32Array(t*4),4),this.lc=new ai(new Float32Array(t*3),3),e.setAttribute("aP",this.lp),e.setAttribute("aL",this.lc),e.instanceCount=0,this.lg=e,this.lm=new we({transparent:!0,depthWrite:!1,blending:ga,vertexShader:"attribute vec4 aP; attribute vec3 aL; varying vec2 vU; varying vec3 vL; void main(){vec4 v=viewMatrix*vec4(aP.xyz,1.);float d=-v.z;float s=aP.w*(.55+d*.0042);v.xy+=position.xy*s;v.z+=.25;vU=position.xy;vL=aL;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec2 vU; varying vec3 vL; void main(){float r=length(vU);if(r>1.)discard;float c=exp(-r*r*46.)*7.+exp(-r*7.5)*.85*(1.-r);gl_FragColor=vec4(vL*c,1.);}"}),this.lmesh=new ye(e,this.lm),this.lmesh.frustumCulled=!1,this.lmesh.renderOrder=25,this.g.add(this.lmesh)}update(t,e,i){let n=this.E,s=n.water,a=this.race,o=n.sky.st.night||0,l={};this.fu.uT.value=e;let c=a.W.dir;for(let M of this.list){let y=M.m,S=s.h(y.x,y.z,e,l);M.G.position.set(y.x,S-(M.big?.42:.3),y.z);let E=V(y.vx*.1,-.5,.5),A=V(y.vz*.1,-.5,.5);M.G.rotation.set(l.sz*.75+A+Math.sin(e*1.7+M.s)*.035,M.s+Math.sin(e*.21+M.s)*.25,-l.sx*.75-E+Math.cos(e*1.43+M.s)*.035),M.mat.emissive.setScalar(o*.16)}for(let[M,y,S]of[[a.rc,this.rc,0],[a.fc,this.fc,2.6]]){let E=s.h(M.x,M.z,e,l),A=e+S;y.position.set(M.x,E*.45-.05,M.z),y.rotation.set(Math.sin(A*.9)*.018+l.sz*.15,-(M.h+Math.sin(A*.13)*.05),Math.cos(A*.8)*.025-l.sx*.15)}{let M=a.t,y=this.F,S=(E,A)=>{E.k=V(E.k+(A?t:-t)*.9,0,1)};S(y.class,M<0),S(y.P,M<-8&&M>-a.prep+6),S(y.X,a.lv==="v"&&M>0&&M<90&&a.boats.some(E=>E.ocs))}let h=this._z||(this._z={M:new Qt,q:new ii,v:new O,up:new O(0,1,0),sc:new O}),{M:d,q:f,v:u,up:g,sc:p}=h,m=0,x=this.fl.geometry.attributes.aF;for(let M of this.FL){if(M.k<=.02)continue;let y=M.y0!=null?H(M.y0,M.y,M.k):M.y;u.set(M.x,y,M.z),M.p.updateMatrixWorld(),u.applyMatrix4(M.p.matrixWorld),f.setFromAxisAngle(g,-(c+Math.PI)+Math.PI/2+Math.sin(e*.7+M.s)*.12),p.set(M.w,M.h,1),d.compose(u,f,p),this.fl.setMatrixAt(m,d),x.setXYZW(m,M.i,M.s,a.W.spd*.25,V(a.W.spd/16,0,1)),m++}this.fl.count=m,this.fl.instanceMatrix.needsUpdate=!0,x.needsUpdate=!0;let v=i&&i.arc,_=this.au;if(_.uT.value=e,_.uA.value=V(_.uA.value+(v?t:-t)*2.2,0,1),v&&(this._a=v),_.uA.value>.01&&this._a){let M=this._a,y=this.an,S=0;for(let E=0;E<=y;E++){let A=E/y,I=M.f(A),T=M.f(Math.min(1,A+.01)),P=M.f(Math.max(0,A-.01)),L=T[0]-P[0],N=T[1]-P[1],B=Math.hypot(L,N)||1;L/=B,N/=B;let G=M.w||.62;for(let j=0;j<2;j++){let q=I[0]-N*(j?G:-G),J=I[1]+L*(j?G:-G),ot=(E*2+j)*3;this.ap[ot]=q,this.ap[ot+1]=s.h(q,J,e)+.16,this.ap[ot+2]=J}}_.uL.value=M.len,_.uC.value.set(o>.5?1.2:1,o>.5?1:.84,o>.5?.5:.34),this.ag.attributes.position.needsUpdate=!0}this.am2.visible=_.uA.value>.01;let b=0,w=(M,y,S,E,A,I,T,P)=>{b>=this.nl||P<=.003||(this.lp.setXYZW(b,M,y,S,E),this.lc.setXYZ(b,A*P,I*P,T*P),b++)};if(o>.08){let M=At(.08,.6,o);this.list.forEach((y,S)=>{let E=y.G.position,A=(e+y.s)%4,I=y.big?A<.55||A>.9&&A<1.45?1:.1:(e+S*.7)%2.5<1.1?1:.08,T=y.big?[1,.62,.1]:y.kind==="rajt"?[1,.85,.2]:[.35,.6,1];w(E.x,E.y+(y.big?2.62:3.1),E.z,y.big?1.5:1.1,T[0],T[1],T[2],I*M*1.7)});for(let y of a.boats){if(!y.vis)continue;let S=y.vis.m,E=(T,P,L)=>(u.set(T,P,L).applyMatrix4(S),u),A=n.cam.position,I=Dt(Re(A.x-y.x,A.z-y.z)-y.h);I>-.05&&I<112.5*K&&(E(.16,1.55,-4.1),w(u.x,u.y,u.z,.55,.05,1,.25,M*.95)),I<.05&&I>-112.5*K&&(E(-.16,1.55,-4.1),w(u.x,u.y,u.z,.55,1,.06,.04,M*.95)),Math.abs(I)>112.5*K&&(E(0,1.25,3.95),w(u.x,u.y,u.z,.42,1,.95,.8,M*.6))}for(let y of[this.rc,this.fc]){u.set(0,7.95,1.98).applyMatrix4(y.matrixWorld),w(u.x,u.y,u.z,1.1,1,.95,.85,M*1.2);for(let S of[-1,1])u.set(S,2.45,3).applyMatrix4(y.matrixWorld),w(u.x,u.y,u.z,1.4,1,.75,.4,M*.8)}}if(i&&i.pts)for(let M of i.pts)w(M.x,M.y,M.z,M.r,M.c[0],M.c[1],M.c[2],M.i);this.lg.instanceCount=b,this.lp.needsUpdate=this.lc.needsUpdate=!0,this.lmesh.visible=b>0}free(){this.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),this.fu.uFl.value.dispose(),this.ag.dispose(),this.am.dispose(),this.bg.dispose(),this.sg.dispose()}};function Pp(r,t){if(!r||!r.m)return null;let e=r.s,i=Re(r.d1[0],r.d1[1]),n=r.turnOk,s=Re(r.n1[0],r.n1[1]),a=.55,o=n+a*2;return{len:o*t,w:.6,f:c=>{let h=s+a*e-e*o*c;return[r.m.x+Nt(h)*t,r.m.z+Ot(h)*t]},h1:i}}var yy="U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF",_y="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",by="../uj/fonts/",My=[600,700,800].map(r=>[["latin-ext",yy],["latin",_y]].map(([t,e])=>`@font-face{font-family:Manrope;font-display:swap;font-weight:${r};src:url(${by}manrope-${t}-${r}-normal.woff2) format("woff2");unicode-range:${e}}`).join("")).join(""),Ip=My+`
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
.rg3 .wtx{position:absolute;right:12px;top:calc(16px + 204px*var(--u) + env(safe-area-inset-top,0px));width:calc(204px*var(--u));text-align:center;padding:5px 6px 6px;font-weight:800;line-height:1.15} .rg3 .wtx .w1{font-size:17px;white-space:nowrap} .rg3 .wtx .w1 small{font-size:14px;font-weight:700;opacity:.88;margin-left:5px} .rg3 .wtx.bad{background:rgba(150,24,24,.86);border-color:#ff9d8a} .rg3 .wtx.bad .w1 small{display:block;margin:0;line-height:1.2} .rg3 .wtx .w2{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:3px} .rg3 .wtx .w2 div{font-size:14px;font-weight:700;color:#cfe0f5} .rg3 .wtx .w2 b{display:block;font-size:30px;font-weight:800;line-height:1;color:#fff;font-variant-numeric:tabular-nums} .rg3 .wtx .w2 div:last-child b{color:var(--gold2)} .rg3 .wtx .w2 b.up{color:#7fe3ff} .rg3 .wtx .w2 b.dn{color:#aebdd2}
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
.rg3 .mkl{position:absolute;left:0;top:0;pointer-events:none;min-width:30px;height:30px;padding:0 8px;border-radius:15px;background:#ff5a12;box-shadow:0 0 0 2.5px #fff,0 3px 8px rgba(0,0,0,.45);font-size:16px;font-weight:800;display:flex;align-items:center;justify-content:center;white-space:nowrap} .rg3 .mkl.r{background:#e0a800} .rg3 .mkl.c{background:#1552c8} .rg3 .sel{position:absolute;left:0;top:0;pointer-events:none;width:0;height:0} .rg3 .sel::after{content:"";position:absolute;left:-10px;top:-14px;border:10px solid transparent;border-top:14px solid var(--gold2);border-bottom:0;filter:drop-shadow(0 2px 3px rgba(0,0,0,.6))}
/* --- visszanézés: lejátszó sáv --- */
.rg3 .rpb{display:none;position:absolute;left:calc(12px + env(safe-area-inset-left,0px));right:calc(88px + env(safe-area-inset-right,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));padding:8px 14px 11px;max-width:1240px;margin:0 auto} .rg3.vissza .rpb{display:block} .rg3.vissza .bl,.rg3.vissza .br,.rg3.vissza .mid,.rg3.vissza .pz{display:none} .rg3.vissza .sn{top:calc(12px + env(safe-area-inset-top,0px))} .rg3.vissza .cam{right:calc(12px + env(safe-area-inset-right,0px))} .rg3.vissza .camn{right:calc(88px + env(safe-area-inset-right,0px));bottom:calc(150px + env(safe-area-inset-bottom,0px))} .rg3.vissza .lst div{pointer-events:auto;cursor:pointer} .rg3.vissza .lst div:hover{background:rgba(255,255,255,.14)} .rg3.vissza .msg{--mt:12%} .rg3.vtv .wind,.rg3.vtv .wtx{display:none} .rg3.vtv .sn{right:12px} .rg3.vtv .map{top:calc(82px + env(safe-area-inset-top,0px))}
.rg3 .rpb .r1{display:flex;align-items:center;gap:12px} .rg3 .rpb .r1>b{font-size:19px;font-weight:800;font-variant-numeric:tabular-nums;min-width:52px;text-align:center} .rg3 .rpb .ct{color:var(--gold2)} .rg3 .rpb .tl{position:relative;flex:1;height:52px} .rg3 .rpb .tl input{position:absolute;left:0;right:0;bottom:-7px;width:100%;height:38px} .rg3 .rpb input::-webkit-slider-thumb{width:26px;height:26px;margin-top:-7px} .rg3 .rpb input::-moz-range-thumb{width:24px;height:24px}
.rg3 .rpb .mk{position:absolute;left:13px;right:13px;top:0;height:24px} .rg3 .rpb .mk i{position:absolute;top:0;width:24px;height:24px;margin-left:-12px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#ff5a12;box-shadow:0 0 0 2px #fff;cursor:pointer;pointer-events:auto;font-size:0;font-style:normal} .rg3 .rpb .mk i::after{content:attr(data-n);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transform:rotate(45deg);font:800 13px Manrope,Arial,sans-serif;color:#fff} .rg3 .rpb .mk i.r{background:#e0a800} .rg3 .rpb .mk i.c{background:#1552c8} .rg3 .rpb .mk i.f{background:#c4201b;box-shadow:0 0 0 2px #ffd9d2}
.rg3 .rpb .r2{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:3px} .rg3 .rpb .g{display:flex;align-items:center;gap:5px} .rg3 .rpb .r2 button{flex:none;min-width:46px;height:46px;padding:0 11px;border-radius:13px;font-size:16.5px;font-weight:800;background:rgba(255,255,255,.09);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;gap:3px;white-space:nowrap} .rg3 .rpb .r2 button:active{filter:brightness(1.3)} .rg3 .rpb .r2 button.on{background:linear-gradient(#ffeaa9,#e0b04a);color:#0d2450;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6)} .rg3 .rpb .r2 .pp{width:62px;height:52px;border-radius:26px;font-size:25px;color:#0d2450;background:linear-gradient(#ffeaa9,#f1c95f 48%,#d49d2e);box-shadow:0 3px 10px rgba(0,0,0,.4),inset 0 0 0 2px rgba(255,255,255,.55)} .rg3 .rpb .gp svg.ic{width:1.35em;height:1.35em}
.rg3 .rpb .gf button{min-width:42px;padding:0} .rg3 .rpb .gf svg.ic{width:1.4em;height:1.4em} .rg3 .rpb .fo{display:flex;align-items:center;justify-content:center;gap:8px;width:146px;font-size:17px;font-weight:800;white-space:nowrap} .rg3 .rpb .fo i{width:14px;height:14px;border-radius:50%;box-shadow:0 0 0 1.5px rgba(255,255,255,.75);flex:none} .rg3 .rpb .fo span{overflow:hidden;text-overflow:ellipsis} .rg3 .rpb .r2 .s1,.rg3 .rpb .r2 .c1{display:none} .rg3 .rpb .r2 .rc{background:linear-gradient(#24508f,#143364);box-shadow:inset 0 0 0 2px var(--line);padding:0 18px}
.rg3 .rrs{display:grid;gap:10px} .rg3 .rr{display:flex;align-items:center;gap:14px;padding:9px 12px 9px 9px;border-radius:16px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)} .rg3 .rr .ri{position:relative;flex:none;width:132px;height:74px;border-radius:12px;overflow:hidden;box-shadow:0 0 0 1.5px var(--line)} .rg3 .rr .ri .im{display:block;position:relative;height:100%} .rg3 .rr .ri .im i{position:absolute;inset:0;background-repeat:no-repeat;background-position:50% calc(100% - 13px);background-size:112% auto} .rg3 .rr .ri .im::after{content:"";position:absolute;left:0;right:0;bottom:0;height:14px;background:linear-gradient(rgba(20,110,130,.9),rgba(10,70,92,.95))} .rg3 .rr .ri>i{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:rgba(7,22,48,.78);box-shadow:0 0 0 2px var(--gold);display:flex;align-items:center;justify-content:center;font-size:19px}
.rg3 .rr .rt{flex:1;min-width:0;display:grid;gap:2px} .rg3 .rr .rt b{font-size:20px;font-weight:800;line-height:1.15;overflow:hidden;text-overflow:ellipsis} .rg3 .rr .rt span{font-size:17.5px;font-weight:800;color:var(--gold2);display:flex;align-items:center;gap:5px} .rg3 .rr .rt span img{height:27px;margin:-3px 0} .rg3 .rr .rt small{font-size:15px;font-weight:600;opacity:.88;line-height:1.3} .rg3 .rr .rx{flex:none;min-width:48px;height:48px;border-radius:14px;font-size:21px;font-weight:800;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.22)} .rg3 .rr .rx.del{background:#b3201b;box-shadow:inset 0 0 0 2px #ffd9d2;font-size:16px;padding:0 12px}
/* --- lapok --- */
.rg3 .scr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(66px + env(safe-area-inset-top,0px)) 14px calc(14px + env(safe-area-inset-bottom,0px));opacity:0;transition:opacity .3s;pointer-events:none} .rg3 .scr.on{opacity:1;pointer-events:auto} .rg3 .scr.sh{background:radial-gradient(120% 90% at 50% 40%,rgba(4,14,34,.38),rgba(4,14,34,.80))}
.rg3 .pan{width:min(100%,var(--w,760px));max-height:100%;display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(10,30,66,.95),rgba(6,19,43,.96));border:1.5px solid var(--line);border-radius:22px;box-shadow:0 20px 60px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.10);overflow:hidden} .rg3 .pan>h2{margin:0;padding:15px 20px 12px;font-size:clamp(22px,3.3vmin,30px);font-weight:800;line-height:1.15;color:var(--gold2);display:flex;align-items:center;gap:12px;border-bottom:1px solid rgba(232,195,114,.28)} .rg3 .pan>h2 small{margin-left:auto;font-size:16px;font-weight:700;color:#cfe0f5;text-align:right} .rg3 .bd{padding:14px 18px;overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;flex:1;min-height:0} .rg3 .ft{padding:12px 16px 15px;display:flex;flex-wrap:wrap;gap:11px;justify-content:center;border-top:1px solid rgba(232,195,114,.28)}
.rg3 .btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:54px;padding:10px 26px;border-radius:999px;font-size:19px;font-weight:800;line-height:1.1;text-align:center;transition:transform .1s,filter .12s} .rg3 .btn:active{transform:scale(.96)} .rg3 .btn:hover{filter:brightness(1.08)} .rg3 .btn.go{color:#0d2450;background:linear-gradient(#ffeaa9,#f1c95f 48%,#d49d2e);box-shadow:0 5px 16px rgba(0,0,0,.4),inset 0 0 0 2px rgba(255,255,255,.55)} .rg3 .btn.na{color:#fff;background:linear-gradient(#24508f,#143364);box-shadow:0 5px 16px rgba(0,0,0,.35),inset 0 0 0 2px var(--line)} .rg3 .btn.sm{min-height:44px;font-size:16px;padding:7px 18px} .rg3 .btn[disabled]{opacity:.45;pointer-events:none}
.rg3 .ttl{justify-content:flex-end;background-size:cover;background-position:center;padding-bottom:calc(26px + env(safe-area-inset-bottom,0px))} .rg3 .ttl .bx{display:flex;flex-direction:column;align-items:center;gap:12px;width:min(100%,620px)} .rg3 .ttl .bx .btn{width:100%} .rg3 .ttl .bx .row{display:grid;grid-template-columns:repeat(3,1fr);gap:11px;width:100%} .rg3 .ttl .bx .btn.big1{min-height:66px;font-size:24px} .rg3 .ttl .who{display:flex;align-items:center;gap:12px;padding:7px 18px 7px 8px;font-size:18px;font-weight:800} .rg3 .face{width:52px;height:52px;border-radius:50%;background:#173b73 center/cover;box-shadow:0 0 0 2.5px var(--gold);display:flex;align-items:center;justify-content:center;font-size:24px;flex:none;overflow:hidden}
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
@media (max-width:1330px){.rg3 .rpb .gs{display:none} .rg3 .rpb .r2 .s1{display:flex}}
@media (max-width:1090px){.rg3 .rpb .gc{display:none} .rg3 .rpb .r2 .c1{display:flex;min-width:138px}}
@media (max-height:700px){.rg3{--u:.8} .rg3 .wtx .hidem{display:none}}
@media (max-width:760px){.rg3{--u:.66} .rg3 .lst{display:none} .rg3 .pos{min-width:0;padding:7px 11px 8px;left:10px} .rg3 .pos .pl{font-size:31px} .rg3 .pos .pn{font-size:16px} .rg3 .pos .tm{font-size:19px;margin-left:12px} .rg3 .pos .nx{font-size:15px} .rg3 .pos .nx small{display:none} .rg3 .bl,.rg3 .br{--s:98px} .rg3 .mid{gap:11px;bottom:calc(40px + env(safe-area-inset-bottom,0px))} .rg3 .mid .rb{--s:60px} .rg3 .mid .rb span{font-size:13px} .rg3 .wind,.rg3 .wtx,.rg3 .map{right:8px} .rg3 .wtx{padding:4px 3px 5px} .rg3 .wtx .w1{font-size:15.5px} .rg3 .wtx .w1 small{display:block;margin:0;font-size:13.5px} .rg3 .wtx .w2{gap:2px;margin-top:2px} .rg3 .wtx .w2 b{font-size:25px} .rg3 .wtx .w2 div{font-size:13px} .rg3 .map{top:calc(116px + 204px*var(--u) + env(safe-area-inset-top,0px))} .rg3 .pz{--s:46px;right:calc(16px + 204px*var(--u))} .rg3 .sn{--s:46px;right:calc(16px + 204px*var(--u));top:calc(66px + env(safe-area-inset-top,0px))} .rg3 .rb.ts{--s:52px;right:12px;top:calc(10px + env(safe-area-inset-top,0px))} .rg3 .vr{gap:10px} .rg3 .vr b{width:48px;font-size:16.5px} .rg3 .sw{width:104px;gap:8px;font-size:16.5px} .rg3 .sw i{width:54px;height:32px} .rg3 .sw i::after{width:24px;height:24px} .rg3 .sw.on i::after{transform:translateX(22px)} .rg3 .msg div{font-size:17.5px;padding:9px 15px} .rg3 .msg div small{font-size:15px} .rg3 .msg{--mt:0;top:calc(var(--top,64px) + 104px);left:10px;right:152px;transform:none;width:auto;align-items:flex-start} .rg3 .msg div{text-align:left} .rg3 .brf{grid-template-columns:1fr;gap:12px} .rg3 .brf svg.mp{max-height:34vh} .rg3 .grid{grid-template-columns:1fr 1fr;gap:10px} .rg3 .cc .im{height:66px} .rg3 .cc b{font-size:16.5px} .rg3 .cc .tx{padding:6px 9px 8px;grid-template-columns:1fr 36px} .rg3 .cc svg{width:36px;height:40px} .rg3 .cc small{font-size:13.5px} .rg3 table{font-size:16.5px} .rg3 td,.rg3 th{padding:7px 5px} .rg3 .bd{padding:12px 13px} .rg3 .btn{font-size:18px;padding:9px 20px} .rg3 .cam{right:14px;bottom:calc(130px + env(safe-area-inset-bottom,0px));width:56px;height:clamp(130px,21vh,190px)} .rg3 .camn{right:80px;bottom:calc(200px + env(safe-area-inset-bottom,0px))} .rg3 .pf .face{width:104px;height:104px} .rg3 .hidem{display:none} .rg3 .rpb{left:7px;right:7px;padding:5px 9px 9px} .rg3 .rpb .r1{gap:7px} .rg3 .rpb .r1>b{font-size:17px;min-width:44px} .rg3 .rpb .r2{gap:7px;justify-content:space-between;flex-wrap:wrap} .rg3 .rpb .r2 button{padding:0 9px;font-size:16px} .rg3 .rpb .mk i{width:19px;height:19px;margin-left:-9px;top:4px} .rg3 .rpb .mk i::after{font-size:11px} .rg3.vtv .map{top:calc(66px + env(safe-area-inset-top,0px))} .rg3.vtv .sn{right:8px;top:calc(10px + env(safe-area-inset-top,0px))} .rg3 .rpb .gc{display:none} .rg3 .rpb .r2 .c1{display:flex;order:6;flex:1 1 120px;min-width:0} .rg3 .rpb .gf{order:5} .rg3 .rpb .fo{width:104px;font-size:15.5px} .rg3 .rpb .r2 .rc{order:4;padding:0 14px} .rg3 .rpb .r2 .s1{min-width:54px} .rg3.vissza .cam{right:9px;bottom:calc(196px + env(safe-area-inset-bottom,0px))} .rg3.vissza .camn{right:76px;bottom:calc(214px + env(safe-area-inset-bottom,0px))} .rg3 .rr{gap:10px;padding:8px} .rg3 .rr .ri{width:84px;height:66px} .rg3 .rr .btn{display:none} .rg3 .rr .rt b{font-size:18px} .rg3 .rr .rt span{font-size:16.5px} .rg3 .rr .rt small{font-size:14px} .rg3 .rr .rx{min-width:44px;height:44px} .rg3 .ttl .bx{gap:10px} .rg3 .ttl .bx .row{gap:9px;grid-template-columns:1fr 1fr}}
@media (max-height:520px){.rg3{--u:.60} .rg3 .wtx{padding:4px 3px 5px} .rg3 .wtx .w1{font-size:15px} .rg3 .wtx .w1 small{display:block;margin:0;font-size:13.5px} .rg3 .wtx .w2{gap:2px;margin-top:2px} .rg3 .wtx .w2 b{font-size:25px} .rg3 .wtx .w2 div{font-size:13px} .rg3 .wtx .hidem{display:none} .rg3 .ttl{background-position:50% 0!important} .rg3 .lst{display:none} .rg3 .map{right:calc(22px + 204px*var(--u) + 60px);top:calc(10px + env(safe-area-inset-top,0px));width:120px;height:112px} .rg3 .pz{right:calc(16px + 204px*var(--u));--s:46px} .rg3 .sn{--s:46px;right:calc(16px + 204px*var(--u));top:calc(62px + env(safe-area-inset-top,0px))} .rg3 .rb.ts{--s:50px;right:12px;top:10px} .rg3 .bl,.rg3 .br{--s:92px} .rg3 .mid .rb{--s:56px} .rg3 .cam{right:calc(118px + env(safe-area-inset-right,0px));bottom:12px;height:138px} .rg3 .camn{right:calc(186px + env(safe-area-inset-right,0px));bottom:70px} .rg3 .msg{--mt:0;top:calc(var(--top,60px) + 6px)} .rg3 .scr{padding-top:12px} .rg3 .pan>h2{padding:9px 16px 7px;font-size:20px} .rg3 .pan>h2{padding-left:120px} .rg3 .brf{grid-template-columns:1fr 1fr} .rg3 .ft{padding:7px 12px 9px} .rg3 .btn{min-height:44px;font-size:17px} .rg3 .ttl .bx{width:min(100%,640px)} .rg3.vtv .map{right:calc(72px + env(safe-area-inset-right,0px));top:calc(10px + env(safe-area-inset-top,0px))} .rg3.vtv .sn{right:12px;top:10px} .rg3 .rpb{padding:3px 12px 8px} .rg3 .rpb .r1>b{font-size:17px} .rg3 .rpb .tl{height:46px} .rg3 .rpb .r2{flex-wrap:nowrap;gap:7px;justify-content:space-between} .rg3 .rpb .r2 button{height:42px;font-size:15.5px;padding:0 9px} .rg3 .rpb .r2 .pp{height:44px;width:54px} .rg3 .rpb .gc{display:none} .rg3 .rpb .r2 .c1{display:flex;min-width:124px;order:0} .rg3 .rpb .fo{width:112px;font-size:15.5px} .rg3 .rpb .gf,.rg3 .rpb .r2 .rc{order:0} .rg3.vissza .cam{bottom:calc(12px + env(safe-area-inset-bottom,0px));right:calc(12px + env(safe-area-inset-right,0px))} .rg3.vissza .camn{bottom:calc(124px + env(safe-area-inset-bottom,0px));right:calc(84px + env(safe-area-inset-right,0px))} .rg3 .ttl .bx .row{grid-template-columns:repeat(6,1fr)} .rg3 .ttl .bx{width:min(100%,860px)} .rg3 .ttl .bx .row .btn{font-size:15px;padding:6px 6px} .rg3 .ttl .who{display:none} .rg3 .ttl .bx .btn.big1{min-height:52px;font-size:20px}}
`;var k=r=>{try{return window.ZI18N&&ZI18N.lang!=="hu"&&ZI18N.t?ZI18N.t(r):r}catch{return r}},Yi={10:["Ellentétes csapáson","A balcsapáson haladó hajó tér ki a jobbcsapáson haladó elől."],11:["Azonos csapáson, fedésben","A szél felőli hajó tér ki a szél alatti elől."],12:["Azonos csapáson, fedés nélkül","A hátul haladó hajó tér ki az előtte haladó elől."],13:["Fordulás közben","Aki átfordul a szélen, az új csapáson élesre érésig mindenki elől kitér."],15:["Útjog szerzése","Aki most szerezte meg az útjogot, először helyet ad a másiknak a kitérésre."],16:["Irányváltoztatás","Az útjogos hajó sem fordulhat rá a másikra úgy, hogy az ne tudjon kitérni."],18:["Hely a bójánál","A bója 3 hajóhosszas körzetében a külső vagy hátsó hajó helyet ad a belsőnek."],21:["Büntetőforduló, korai rajt","Aki büntetőfordulót tesz vagy korai rajt után visszatér, kitér a többiek elől."],23:["Befutás után","Aki már befutott, nem zavarhatja a még versenyzőket."],28:["A pálya teljesítése","Minden bóját sorrendben, a megadott oldalról teljesen meg kell kerülni. Aki hibázik, visszamehet és kijavíthatja, de a befutója csak így érvényes."],31:["A bója érintése","A bójához és a zsűrihajóhoz nem szabad hozzáérni."]},Eu={10:"Jobbcsapás!",11:"Szél alatt vagyok!",12:"Elöl vagyok!",13:"Még fordulsz, térj ki!",15:"Helyet kérek!",16:"Tartsd az irányt!",18:"Helyet a bójánál!",21:"Térj ki!",23:"Térj ki!"},zp=(r,t,e)=>r<30?["Szélben állsz!","Fordulj ki a szélből!"]:r<56?["Cirkálás",t>0?"jobbcsapás":"balcsapás"]:r<78?["Éles félszél",t>0?"jobbcsapás":"balcsapás"]:r<104?["Félszél",t>0?"jobbcsapás":"balcsapás"]:r<150?["Raum",t>0?"jobbcsapás":"balcsapás"]:["Hátszél",t>0?"jobbcsapás":"balcsapás"];function wy(r,t,e,i){let n=c=>c.toFixed(1),s=[{p:t([0,0]),r:0}],a={};r.route.forEach(c=>{let h=t([c.x,c.z]);if(c.m){let d=a[c.m.i]=(a[c.m.i]||0)+1;s.push({p:h,r:(e+i*(d-1))*c.s,m:1})}else s.push({p:h,r:0})});let o=[];for(let c=0;c<s.length-1;c++){let h=s[c],d=s[c+1],f=d.p[0]-h.p[0],u=d.p[1]-h.p[1],g=Math.hypot(f,u),m=Math.atan2(u,f)+Math.asin(V((h.r-d.r)/g,-1,1)),x=-Math.sin(m),v=Math.cos(m);o.push([h.p[0]+x*h.r,h.p[1]+v*h.r,d.p[0]+x*d.r,d.p[1]+v*d.r])}let l=`M${n(o[0][0])} ${n(o[0][1])}`;return o.forEach((c,h)=>{l+=`L${n(c[2])} ${n(c[3])}`;let d=s[h+1],f=o[h+1];if(f)if(d.r){let u=d.p,g=Math.atan2(c[3]-u[1],c[2]-u[0]),p=Math.atan2(f[1]-u[1],f[0]-u[0]),m=(g-p)%_e;m<0&&(m+=_e),l+=`A${n(Math.abs(d.r))} ${n(Math.abs(d.r))} 0 ${m>Math.PI?1:0} ${d.r>0?0:1} ${n(f[0])} ${n(f[1])}`}else l+=`L${n(f[0])} ${n(f[1])}`}),{d:l,seg:o}}function Au(r,t,e){let i=Kl(r,e||12),n=Math.cos(-i.ax),s=Math.sin(-i.ax),a=A=>[A[0]*n-A[1]*s,A[0]*s+A[1]*n],o=A=>A.toFixed(1),{d:l,seg:c}=wy(i,a,t?15:17,t?5:0),h=a([i.start.a.x,i.start.a.z]),d=a([i.start.b.x,i.start.b.z]),f=a([i.finish.a.x,i.finish.a.z]),u=a([i.finish.b.x,i.finish.b.z]),g=i.marks.map(A=>a([A.x,A.z])),p=1e9,m=-1e9,x=1e9,v=-1e9;for(let A of[h,d,f,u,...g])p=Math.min(p,A[0]),m=Math.max(m,A[0]),x=Math.min(x,A[1]),v=Math.max(v,A[1]);let _=t?34:26;p-=_,m+=_,x-=t?74:26,v+=t?24:10;let b=m-p,w=v-x,M='font-family="Manrope,Arial,sans-serif" font-weight="800" fill="#fff"',y='stroke="#0b3f52" stroke-width="3.6" paint-order="stroke"',S=`<svg class="${t?"mp":"mi"}" viewBox="${o(p)} ${o(x)} ${o(b)} ${o(w)}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path d="${l}" fill="none" stroke="#fff" stroke-opacity="${t?.95:.85}" stroke-width="${t?3:6}" stroke-linejoin="round" stroke-linecap="round"/>`,E=(A,I,T)=>`<line x1="${o(A[0])}" y1="${o(A[1])}" x2="${o(I[0])}" y2="${o(I[1])}" stroke="${T}" stroke-width="${t?3.5:7}" ${t?'stroke-dasharray="6 4"':""}/>`;if(S+=E(h,d,"#ffd21a")+E(f,u,"#8fb8ff"),t){c.forEach(T=>{let P=Math.hypot(T[2]-T[0],T[3]-T[1]);if(P<26)return;let L=Math.atan2(T[3]-T[1],T[2]-T[0])/K;for(let N of P>130?[.34,.72]:[.54])S+=`<path d="M-7 -6.500L8 0L-7 6.500L-3.500 0z" fill="#ffdf96" stroke="#0d2450" stroke-width="1.1" transform="translate(${o(H(T[0],T[2],N))} ${o(H(T[1],T[3],N))}) rotate(${o(L)})"/>`});let A=T=>`<path d="M0 -11C5 -6 5.500 3 4.500 10H-4.500C-5.500 3 -5 -6 0 -11z" fill="#fff" stroke="#12295c" stroke-width="1.3" transform="translate(${o(T[0])} ${o(T[1])})"/>`,I=(T,P,L)=>{let N=Math.hypot(P[0]-T[0],P[1]-T[1]);return[P[0]+(P[0]-T[0])/N*L,P[1]+(P[1]-T[1])/N*L]};S+=`<circle cx="${o(h[0])}" cy="${o(h[1])}" r="5" fill="#ffd21a" stroke="#fff" stroke-width="1.5"/>`+A(I(h,d,6))+`<circle cx="${o(f[0])}" cy="${o(f[1])}" r="5" fill="#1552c8" stroke="#fff" stroke-width="1.5"/>`+A(I(f,u,Math.abs(u[1]-f[1])>20?12:6)),S+=`<text x="${o((h[0]+d[0])/2)}" y="${o(h[1]+18)}" text-anchor="middle" font-size="15" ${M} ${y}>${k("RAJT")}</text>`;{let T=Math.abs(u[1]-f[1])>20,P=T?Math.max(f[0],u[0])+10:(f[0]+u[0])/2,L=T?(f[1]+u[1])/2+5:i.finish.up?f[1]-9:f[1]+19;S+=`<text x="${o(P)}" y="${o(L)}" text-anchor="${T?"start":"middle"}" font-size="15" ${M} ${y}>${k("CÉL")}</text>`}S+=`<g transform="translate(${o(p+26)} ${o(x+30)})"><path d="M0 24L-10 8H-4V-16H4V8H10Z" fill="#9fe3ff" stroke="#0b3f52" stroke-width="1.5"/><text x="17" y="6" font-size="15" ${M} ${y}>${k("szél")}</text></g>`}return i.marks.forEach((A,I)=>{let T=g[I];S+=`<circle cx="${o(T[0])}" cy="${o(T[1])}" r="${t?10.5:12}" fill="#ff5a12" stroke="#fff" stroke-width="${t?2:3.5}"/>`,t&&(S+=`<text x="${o(T[0])}" y="${o(T[1]+4.5)}" text-anchor="middle" font-size="${A.n.length>1?11:13}" ${M}>${A.n}</text>`)}),S+"</svg>"}var Ti=(r,t)=>`<svg class="ic" viewBox="0 0 24 24" fill="${t?"currentColor":"none"}" stroke="${t?"none":"currentColor"}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r}</svg>`,Le={szel:Ti('<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 13.5h15.5a2.8 2.8 0 1 1-2.8 2.8"/><path d="M3 18h7"/>'),hajo:Ti('<path d="M11 2.5v15H3.2C6.5 13 9.4 8 11 2.5zM13 6c3.6 3 6 7 7 11.5h-7zM2.5 19.5h19c-.8 1.6-2 2.4-3.8 2.4H6.6c-1.900 0-3.200-.8-4.100-2.400z"/>',1),cel:Ti('<path d="M5 22V3M5 4h14v10H5M9.700 4v10M14.300 4v10M5 9h14"/>'),kapu:Ti('<path d="M12 3v15M6.500 13L12 18.500 17.500 13M4 3v4M20 3v4"/>'),film:Ti('<rect x="2.800" y="5" width="18.400" height="14" rx="3"/><path d="M10 9v6l5.200-3z"/>'),all:Ti('<rect x="5.500" y="4" width="4.600" height="16" rx="1.400"/><rect x="13.900" y="4" width="4.600" height="16" rx="1.400"/>',1),kuka:Ti('<path d="M4 6.500h16M9.500 6V4h5v2M6.500 6.500l1 13.500h9l1-13.500M10 10.500v6M14 10.500v6"/>'),bal:Ti('<path d="M14.500 5L8 12l6.500 7"/>'),jobb:Ti('<path d="M9.500 5L16 12l-6.500 7"/>'),hatra:Ti('<path d="M12.500 6L6.500 12l6 6M19 6l-6 6 6 6"/>'),elore:Ti('<path d="M11.500 6l6 6-6 6M5 6l6 6-6 6"/>'),play:Ti('<path d="M7 4.200v15.600c0 .8.900 1.300 1.600.900l12-7.800c.6-.4.6-1.300 0-1.700l-12-7.800C7.900 2.900 7 3.400 7 4.200z"/>',1),ujra:Ti('<path d="M20 12a8 8 0 1 1-2.600-5.900M20.500 3v4.500H16"/>'),le:Ti('<path d="M12 3v12M6.500 10L12 15.500 17.500 10M4 20.500h16"/>'),nyomt:Ti('<path d="M7 8V3h10v5M7 17H4.500A1.500 1.500 0 0 1 3 15.500v-6A1.500 1.500 0 0 1 4.500 8h15A1.500 1.500 0 0 1 21 9.500v6a1.500 1.500 0 0 1-1.500 1.500H17M7 14h10v7H7z"/>'),erem:Ti('<circle cx="12" cy="15.500" r="5.500"/><path d="M9 10.500L5.500 3h4L12 8l2.500-5h4L15 10.500"/>'),arc:Ti('<circle cx="12" cy="8" r="4.300"/><path d="M3.500 21c.6-5 4-7.300 8.500-7.300s7.900 2.300 8.500 7.300"/>')};function Lp(r,t,e){let i=t.me,n=r.width,s=r.getContext("2d"),a=n/400,o=200;s.setTransform(a,0,0,a,0,0),s.clearRect(0,0,400,400);let l=(p,m)=>[o+Math.sin(p)*m,o-Math.cos(p)*m],c=(p,m,x,v,_)=>{s.beginPath(),s.arc(o,o,x,Math.min(p,m)-Math.PI/2,Math.max(p,m)-Math.PI/2),s.lineWidth=v,s.strokeStyle=_,s.lineCap="round",s.stroke()},h=e.nav,d=e.twa,f=Dt(h.brg-i.h),u=Dt(h.rec-i.h);if(s.beginPath(),s.moveTo(o,o),s.arc(o,o,128,d-36*K-Math.PI/2,d+36*K-Math.PI/2),s.closePath(),s.fillStyle="rgba(255,86,70,.20)",s.fill(),e.help&&Math.abs(u)>5*K){c(0,u,139,10,"rgba(99,224,138,.95)");let p=l(u,139),m=u+(u>0?1:-1)*Math.PI/2;s.save(),s.translate(p[0],p[1]),s.rotate(m),s.beginPath(),s.moveTo(0,-17),s.lineTo(12,7),s.lineTo(-12,7),s.closePath(),s.fillStyle="#63e08a",s.fill(),s.restore()}else e.help&&c(-6*K,6*K,139,10,"rgba(99,224,138,.95)");for(let p of[Se,-Se,Ur,-Ur]){let m=d+p,x=l(m,118),v=l(m,134);s.beginPath(),s.moveTo(...x),s.lineTo(...v),s.lineWidth=6,s.lineCap="round",s.strokeStyle="#ffdf96",s.stroke()}s.save(),s.translate(o,o+8),s.scale(1.62,1.62),s.rotate(0),s.beginPath(),s.moveTo(0,-52),s.bezierCurveTo(17,-28,20,4,15,40),s.lineTo(-15,40),s.bezierCurveTo(-20,4,-17,-28,0,-52),s.fillStyle="rgba(255,255,255,.94)",s.fill(),s.lineWidth=2.5,s.strokeStyle="#7ea6d8",s.stroke();let g=i.boom;s.save(),s.translate(0,-14),s.rotate(g),s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(-i.side*12,22,0,50),s.lineWidth=6,s.strokeStyle="#d3202c",s.stroke(),s.restore(),i.sp>.5&&(s.beginPath(),s.ellipse(-i.side*-4,-50,20,11,0,Math.PI,0),s.lineWidth=4,s.strokeStyle="#ffffff",s.stroke()),s.restore();{s.save(),s.translate(o,o),s.rotate(d);let p=V(i.tws/14,.7,1.35);s.beginPath(),s.moveTo(0,-78),s.lineTo(-19*p,-112),s.lineTo(-8*p,-112),s.lineTo(-8*p,-152),s.lineTo(8*p,-152),s.lineTo(8*p,-112),s.lineTo(19*p,-112),s.closePath();let m=s.createLinearGradient(0,-152,0,-78);m.addColorStop(0,"#c8f3ff"),m.addColorStop(1,"#33b4f0"),s.lineJoin="round",s.lineWidth=11,s.strokeStyle="rgba(60,190,255,.28)",s.stroke(),s.fillStyle=m,s.fill(),s.lineWidth=2.5,s.strokeStyle="#06264d",s.stroke(),s.restore()}{let p=l(f,163);s.beginPath(),s.arc(p[0],p[1],19,0,_e),s.fillStyle=e.mk.c,s.fill(),s.lineWidth=3.5,s.strokeStyle="#fff",s.stroke(),s.fillStyle="#fff",s.font=`800 ${e.mk.t.length>1?18:22}px Manrope,Arial,sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(e.mk.t,p[0],p[1]+1.5)}}function kp(r,t,e,i,n,s){let a=t.C,o=r.getContext("2d"),l=r.width,c=r.height,h=Math.cos(-a.ax),d=Math.sin(-a.ax);if(!r._b){let y=1e9,S=-1e9,E=1e9,A=-1e9,I=(T,P)=>{let L=T*h-P*d,N=T*d+P*h;y=Math.min(y,L),S=Math.max(S,L),E=Math.min(E,N),A=Math.max(A,N)};[...a.marks,a.start.a,a.start.b,a.finish.a,a.finish.b].forEach(T=>I(T.x,T.z)),y-=34,S+=34,E-=34,A+=40,r._b=[y,S,E,A]}let[f,u,g,p]=r._b,m=Math.min(l/(u-f),c/(p-g)),x=(l-(u-f)*m)/2,v=(c-(p-g)*m)/2,_=(y,S)=>[x+(y*h-S*d-f)*m,v+(y*d+S*h-g)*m],b=l/200;if(o.clearRect(0,0,l,c),e&&n){r._g||(r._g=document.createElement("canvas"),r._g.width=r._g.height=i,r._i=r._g.getContext("2d").createImageData(i,i));let y=r._i.data;for(let I=0;I<i*i;I++){let T=(e[I*4]-128)/127,P=Math.abs(T);y[I*4]=T>0?6:190,y[I*4+1]=T>0?44:232,y[I*4+2]=T>0?110:240,y[I*4+3]=Math.min(255,P*300)}r._g.getContext("2d").putImageData(r._i,0,0),o.save();let S=_(n[0],n[1]),E=_(n[2],n[1]),A=_(n[0],n[3]);o.setTransform((E[0]-S[0])/i,(E[1]-S[1])/i,(A[0]-S[0])/i,(A[1]-S[1])/i,S[0],S[1]),o.imageSmoothingEnabled=!0,o.drawImage(r._g,0,0),o.restore()}let w=(y,S,E,A)=>{let I=_(y.x,y.z),T=_(S.x,S.z);o.beginPath(),o.moveTo(...I),o.lineTo(...T),o.lineWidth=A*b,o.strokeStyle=E,o.stroke()};s.started?w(a.start.a,a.start.b,"rgba(255,210,26,.35)",1.6):w(a.start.a,a.start.b,"#ffd21a",2.6),w(a.finish.a,a.finish.b,"#8fb8ff",2.6);{let y=s.nav;if(y&&y.q){let S=_(t.me.x,t.me.z),E=_(y.q.x,y.q.z);o.setLineDash([4*b,4*b]),o.beginPath(),o.moveTo(...S),o.lineTo(...E),o.lineWidth=1.6*b,o.strokeStyle="rgba(255,255,255,.6)",o.stroke(),o.setLineDash([])}}for(let y of t.cb){let S=_(y.x,y.z);o.save(),o.translate(S[0],S[1]),o.fillStyle="#ffffff",o.beginPath(),o.moveTo(0,-5*b),o.lineTo(2.4*b,0),o.lineTo(2.2*b,4*b),o.lineTo(-2.2*b,4*b),o.lineTo(-2.4*b,0),o.closePath(),o.fill(),o.restore()}t.marks.forEach(y=>{let S=_(y.x,y.z),E=s.nx===y.i;o.beginPath(),o.arc(S[0],S[1],(E?8.5:6.5)*b,0,_e),o.fillStyle="#ff5a12",o.fill(),o.lineWidth=(E?2.4:1.4)*b,o.strokeStyle=E?"#ffdf96":"#fff",o.stroke(),o.fillStyle="#fff",o.font=`800 ${(y.n.length>1?8:10)*b}px Manrope,Arial,sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(y.n,S[0],S[1]+.7*b)});let M=(y,S)=>{let E=_(y.x,y.z),A=y.h-a.ax;o.save(),o.translate(E[0],E[1]),o.rotate(A),o.beginPath(),o.moveTo(0,-S*1.5),o.lineTo(S*.85,S),o.lineTo(-S*.85,S),o.closePath(),o.fillStyle=y.look.c,o.fill(),o.lineWidth=(y===t.me?1.8:1)*b,o.strokeStyle=y===t.me?"#fff":"rgba(0,0,0,.55)",o.stroke(),o.restore()};for(let y of t.boats)y!==t.me&&!y.gone&&M(y,4.2*b);M(t.me,6.6*b),o.save(),o.translate(15*b,17*b),o.rotate(t.W.dir-a.ax),o.beginPath(),o.moveTo(0,10*b),o.lineTo(-6*b,1*b),o.lineTo(-2.2*b,1*b),o.lineTo(-2.2*b,-10*b),o.lineTo(2.2*b,-10*b),o.lineTo(2.2*b,1*b),o.lineTo(6*b,1*b),o.closePath(),o.fillStyle="#9fe3ff",o.fill(),o.lineWidth=b,o.strokeStyle="#06264d",o.stroke(),o.restore()}var Ru="zephyr-regatta3d",Dp={v:1,name:"",set:{lv:"sz",n:12,tod:"palya",snd:1,sv:.7,mus:0,mv:.5,trk:"zephyr",help:1,q:"auto",hgt:.3},best:{},med:{},cup:{},rec:[],last:0,runs:0},wc=class{constructor(){let t=null;try{t=JSON.parse(localStorage.getItem(Ru))}catch{}this.d=Object.assign({},Dp,t||{});let e=this.d.set||{};this.d.set=Object.assign({},Dp.set,e),e.sv==null&&(this.d.set.mus=0,this.d.set.snd=1)}save(){try{localStorage.setItem(Ru,JSON.stringify(this.d))}catch{try{this.d.rec.forEach(e=>delete e.a),localStorage.setItem(Ru,JSON.stringify(this.d))}catch{}}}add(t){let e=this.d,i=t.c,n={},s=e.rec.filter(o=>o.c===i&&o.lv===t.lv).sort((o,l)=>o.t-l.t);n.rank=s.filter(o=>o.t<t.t).length+1,n.record=n.rank===1,e.rec.push(t);let a={};return e.rec=e.rec.sort((o,l)=>o.t-l.t).filter(o=>{let l=o.c+"|"+o.lv;return a[l]=(a[l]||0)+1,a[l]<=10}),t.pl<=3&&(!e.med[i]||t.pl<e.med[i])&&(e.med[i]=t.pl,n.newMed=!0),(!e.best[i]||t.t<e.best[i].t)&&(e.best[i]={t:t.t,pl:t.pl}),e.runs++,this.save(),n}cupAdd(t,e){this.d.cup[t]=e,this.save()}cupTable(t){let e=Sy,i={},n=0;for(let s in this.d.cup)n++,this.d.cup[s].forEach((a,o)=>{i[a]=(i[a]||0)+(e[o]||0)});return{k:n,rows:Object.entries(i).map(([s,a])=>({i:+s,p:a})).sort((s,a)=>a.p-s.p)}}},Sy=[25,20,16,13,11,10,9,8,7,6,5,4,3,2,1,1];var Ha="snd/regatta/",Ba={viz:9,viz_gyors:7,szel:11,hajo:13,csattog:4.15},Np=["koppan","sip_rovid","kurt_rovid","koccan","harang","csorlo","spi_fel","spi_telik","spi_le","sip","kurt","taps","eljenzes"],Sc=[["zephyr","Zephyr-dallam","../virtualis-seta/img/zephyr-zene.mp3"],["vidam","Vidám ukulele",Ha+"z_vidam.mp3"],["kaland","Nagy kaland",Ha+"z_kaland.mp3"],["repules","Szárnyalás",Ha+"z_repules.mp3"],["hajozas","Nyugodt hajózás",Ha+"z_hajozas.mp3"]],Tc=class{constructor(t,e){this.env=t,this.set=e,this.a=null,this.buf={},this.wait={},this.on=!1,this.duck=1,this.dT=0}ctx(){if(this.a)return(this.a.state==="suspended"||this.a.state==="interrupted")&&this.a.resume().catch(()=>{}),this.a;let t=null;try{t=this.env.ac?this.env.ac():new(window.AudioContext||window.webkitAudioContext)}catch{}if(!t)return null;this.a=t;let e=(n,s)=>{let a=t.createGain();return a.gain.value=n,a.connect(s),a},i=this.cmp=t.createDynamicsCompressor();return i.threshold.value=-9,i.knee.value=8,i.ratio.value=5,i.attack.value=.004,i.release.value=.25,i.connect(t.destination),this.out=e(1,i),this.fx=e(this.fv(),this.out),this.am=e(1,this.fx),this.mu=e(0,this.out),this.preload(),t}fv(){return this.set.snd?Math.pow(V(this.set.sv,0,1),1.6)*1.5:0}mv(){return this.set.mus?Math.pow(V(this.set.mv,0,1),1.6)*.85:0}load(t){if(this.buf[t])return Promise.resolve(this.buf[t]);if(this.wait[t])return this.wait[t];let e=this.a,i=this.env.src(Ha+t+".mp3"),n=i.slice(0,5)==="data:"?Promise.resolve().then(()=>{let s=atob(i.slice(i.indexOf(",")+1)),a=new Uint8Array(s.length);for(let o=0;o<s.length;o++)a[o]=s.charCodeAt(o);return a.buffer}):fetch(i).then(s=>{if(!s.ok)throw new Error(i);return s.arrayBuffer()});return this.wait[t]=n.then(s=>new Promise((a,o)=>{let l=e.decodeAudioData(s,a,o);l&&l.catch&&l.catch(o)})).then(s=>this.buf[t]=s).catch(s=>(this.wait[t]=null,null))}async preload(){for(let t of[...Np.slice(0,5),...Object.keys(Ba),...Np.slice(5)]){if(await this.load(t),!this.a)return;this.want&&Ba[t]&&this.loops()}}play(t,e,i,n,s){let a=this.ctx();if(!a||!this.set.snd)return null;let o=this.buf[t],l=performance.now();if(!o)return this.load(t).then(d=>{d&&performance.now()-l<900&&this.play(t,e,i,n,s)}),null;let c=a.createBufferSource(),h=a.createGain();if(c.buffer=o,c.playbackRate.value=i||1,h.gain.value=e??1,c.connect(h),s&&a.createStereoPanner){let d=a.createStereoPanner();d.pan.value=V(s,-1,1),h.connect(d),d.connect(this.fx)}else h.connect(this.fx);return c.start(a.currentTime+(n||0)),{s:c,g:h}}start(){this.want=!0,this.ctx()&&this.loops()}loops(){let t=this.a;if(!t||!this.want)return;let e=this.L||(this.L={});for(let i in Ba){if(e[i]||!this.buf[i])continue;let n=t.createBufferSource(),s=t.createGain(),a=t.createBiquadFilter();n.buffer=this.buf[i],n.loop=!0,n.loopStart=.06,n.loopEnd=.06+Ba[i],a.type="lowpass",a.frequency.value=i==="szel"?900:12e3,a.Q.value=.3,s.gain.value=0,n.connect(a),a.connect(s),s.connect(this.am),n.start(0,.06+Math.random()*(Ba[i]-.1)),e[i]={s:n,g:s,f:a}}}stopLoops(){this.want=!1;let t=this.L;if(this.L=null,!t||!this.a)return;let e=this.a.currentTime;for(let i in t)t[i].g.gain.setTargetAtTime(0,e,.15);setTimeout(()=>{for(let i in t)try{t[i].s.stop(),t[i].g.disconnect()}catch{}},900)}frame(t,e,i){if(!this.a||(this._q=(this._q||0)-t,this.dT>0&&(this.dT-=t,this.dT<=0&&(this.duck=1,this.opt())),this._q>0))return;this._q=.08;let n=this.L,s=this.a,a=s.currentTime;if(!n)return;let o=e.me,l=i||e.mode==="vissza"&&e.rp&&e.rp.on?1:0,c=(x,v,_,b)=>{let w=n[x];w&&(w.g.gain.setTargetAtTime(v*l,a,.22),_&&w.s.playbackRate.setTargetAtTime(_,a,.35),b&&w.f.frequency.setTargetAtTime(b,a,.5))};if(!o)return;let h=Math.max(0,o.v),d=o.aws,f=Math.abs(o.twa)/K,u=1-.62*At(.35,1,e.cam.h);c("viz",u*V(Math.pow(h/5.2,1.35)*.62,0,.95),.84+h*.035),c("viz_gyors",u*At(5.2,8.6,h)*.5,.92+h*.02),c("szel",V((d-5)/20,.04,1)*.62,.9+d*.008,480+d*d*11),c("hajo",u*.3);let g=o.spi,p=g&&g.vis&&g.E!=null?V(1-g.E,0,1)*(g.h>.3?.9:.4):0,m=V((31-f)/16,0,1)+(o.vis&&Math.abs(o.vis.cs)<.9?.55:0)+(o.ease||0)*.5;if(c("csattog",u*V(Math.max(m,p),0,1)*.62,.92+d*.012),g){let x=g.up&&g.fl>.8&&g.g<.55;x&&!this.sF&&g.vis&&this.play("spi_telik",.72,.92),this.sF=x||this.sF&&g.fl>.4}}music(){let t=this.ctx();if(!t)return;let e=this.set.trk||"zephyr",i=Sc.find(s=>s[0]===e)||Sc[0];if(!this.set.mus){this.el&&this.el.pause();return}if(this.el&&this.ek===i[0]){this.el.paused&&this.el.play().catch(()=>{});return}if(this.el){this.el.pause();try{this.es&&this.es.disconnect()}catch{}this.el=this.es=null}let n=new Audio;n.loop=!0,n.preload="auto",n.src=this.env.src(i[2]);try{this.es=t.createMediaElementSource(n),this.es.connect(this.mu)}catch{this.es=null,n.volume=V(this.mv(),0,1)}n.play().catch(()=>{}),this.el=n,this.ek=i[0]}opt(){let t=this.a;if(!t)return;let e=t.currentTime;this.fx.gain.setTargetAtTime(this.fv(),e,.04),this.mu.gain.setTargetAtTime(this.mv()*this.duck,e,.15),this.el&&!this.es&&(this.el.volume=V(this.mv()*this.duck,0,1)),this.music()}wake(){let t=!this.a;this.ctx()&&t&&this.opt()}quiet(){this.el&&this.el.pause(),this.a&&this.L&&(this.stopLoops(),this.back=!0)}again(t){this.a&&(this.ctx(),t&&this.back&&this.start(),this.back=!1,this.music())}stop(){if(this.want=!1,this.el&&(this.el.pause(),this.el.removeAttribute("src"),this.el.load(),this.el=this.es=null),!this.a)return;this.stopLoops();let t=this.out,e=this.cmp;t.gain.setTargetAtTime(0,this.a.currentTime,.12),setTimeout(()=>{try{e.disconnect()}catch{}},1200),this.a=null,this.buf={},this.wait={}}click(){this.wake(),this.play("koppan",.16,1.75)}beep(t){let e=this.ctx();if(!e||!this.set.snd)return;let i=e.currentTime,n=e.createGain(),s=t?1046.5:784;n.gain.setValueAtTime(0,i),n.gain.linearRampToValueAtTime(.12,i+.008),n.gain.exponentialRampToValueAtTime(5e-4,i+.22),n.connect(this.fx),[[s,1],[s*2,.18]].forEach(([a,o])=>{let l=e.createOscillator(),c=e.createGain();l.frequency.value=a,c.gain.value=o,l.connect(c),c.connect(n),l.start(i),l.stop(i+.25)})}ding(){this.play("harang",.42)}horn(t){this.play(t>.9?"kurt":"kurt_rovid",t>.9?.62:.52)}bump(t){this.play("koccan",.35+.6*t,.94+Math.random()*.12),t>.5&&this.play("koppan",.5*t,.7,.05)}whistle(){this.play("sip",.4)}hail(){this.play("sip_rovid",.34,.82),this.play("sip_rovid",.3,.92,.24)}winch(t){this.play("csorlo",t||.3,.94+Math.random()*.1,.35)}boom(){this.play("koppan",.55,.62)}spin(t){t?(this.play("spi_fel",.85),this.play("csorlo",.3,1.05,.1)):this.play("spi_le",.8)}cheer(){this.play("taps",.6,1,.25)}fanfare(){this.ctx()&&(this.duck=.12,this.dT=19,this.opt(),this.load("diszzene").then(()=>this.play("diszzene",.8)),this.load("eljenzes").then(()=>this.play("eljenzes",.55,1,1.2)))}};function Up(r){let i=document.createElement("canvas");i.width=1536*2,i.height=1024*2;let n=i.getContext("2d");n.scale(2,2),n.imageSmoothingQuality="high",n.fillStyle="#fbf1e2",n.fillRect(0,0,1536,1024),r.bg&&n.drawImage(r.bg,0,0,1536,1024);let s=284,a=417,o=206;if(r.face){n.save(),n.beginPath(),n.arc(s,a,o,0,7),n.clip();let m=Math.max(o*2/r.face.width,o*2/r.face.height),x=r.face.width*m,v=r.face.height*m;n.drawImage(r.face,s-x/2,a-v/2,x,v);let _=n.createRadialGradient(s,a,o*.72,s,a,o);_.addColorStop(0,"rgba(20,30,60,0)"),_.addColorStop(1,"rgba(20,30,60,.30)"),n.fillStyle=_,n.fillRect(s-o,a-o,o*2,o*2),n.restore()}else if(r.logo){let x=330*r.logo.height/r.logo.width;n.save(),n.beginPath(),n.arc(s,a,o,0,7),n.clip(),n.fillStyle="rgba(255,255,255,.62)",n.fillRect(s-o,a-o,o*2,o*2),n.drawImage(r.logo,s-330/2,a-x/2,330,x),n.restore()}if(r.pl===2||r.pl===3){let b=n.getImageData(2524,1320,452,444),w=b.data;for(let M=0;M<444;M++)for(let y=0;y<452;y++){let S=(M*226*2+y)*4,E=Math.hypot(y/2+1262-1374,M/2+660-768);if(E>103)continue;let A=Math.min(1,(103-E)/5),I=(w[S]*.35+w[S+1]*.5+w[S+2]*.15)/255,T=r.pl===2?[I*268,I*272,I*284]:[I*268+18,I*186+2,I*128-6];for(let P=0;P<3;P++)w[S+P]=w[S+P]*(1-A)+Math.max(0,Math.min(255,T[P]))*A}n.putImageData(b,1262*2,660*2)}let l=1e3,c=860,h='Georgia,"Times New Roman",serif',d=(m,x,v,_,b,w,M)=>{let y=v;do{n.font=`${_} ${y}px ${h}`;try{n.letterSpacing=(w||0)+"px"}catch{}y--}while(n.measureText(m).width>(M||c)&&y>14);n.fillStyle=b,n.fillText(m,l,x);try{n.letterSpacing="0px"}catch{}};if(n.textAlign="center",n.textBaseline="alphabetic",r.logo){let x=92*r.logo.width/r.logo.height;n.drawImage(r.logo,l-x/2,66,x,92)}let f=n.createLinearGradient(0,170,0,260);f.addColorStop(0,"#c98f2c"),f.addColorStop(.5,"#a06c14"),f.addColorStop(1,"#7d5009"),d(k("OKLEVÉL"),252,94,"700",f,20),n.strokeStyle="#c39a3e",n.lineWidth=2;for(let m of[-1,1])n.beginPath(),n.moveTo(l+m*26,282),n.lineTo(l+m*330,282),n.stroke();n.save(),n.translate(l,282),n.fillStyle="#c39a3e",n.beginPath();for(let m=0;m<16;m++){let x=m&1?4.5:m%4?9:17;n.lineTo(Math.sin(m*Math.PI/8)*x,-Math.cos(m*Math.PI/8)*x)}n.fill(),n.restore(),d(k("a Zephyr Vitorlás-regattán"),328,30,"italic 400","#3a4664"),d(r.name,412,74,"700","#12295c"),d(`${r.nb} ${k("hajós mezőnyben, a")} ${r.place.i+1}. ${k("pályán")}: ${r.place.n}`,464,30,"400","#3a4664");let u=r.pl<=3?[k("I. HELYEZÉST"),k("II. HELYEZÉST"),k("III. HELYEZÉST")][r.pl-1]:`${r.pl}. ${k("HELYEZÉST")}`,g=r.pl===1?"#a8720f":r.pl===2?"#5d6a7d":r.pl===3?"#93511c":"#12295c";if(r.medal){n.save(),n.shadowColor="rgba(40,30,10,.35)",n.shadowBlur=14,n.shadowOffsetY=6;let m=158,x=m*r.medal.width/r.medal.height;n.font=`700 62px ${h}`;try{n.letterSpacing="3px"}catch{}let v=Math.min(620,n.measureText(u).width);try{n.letterSpacing="0px"}catch{}n.drawImage(r.medal,l-v/2-x-18,484,x,m),n.drawImage(r.medal,l+v/2+18,484,x,m),n.restore()}d(u,560,62,"700",g,3,620),d(k("ért el."),606,30,"400","#3a4664"),d(`${k("Idő")}: ${rs(r.t)}   ·   ${k(r.lv==="v"?"Versenyző szint":"Szabadidős szint")}${r.lv==="v"&&!r.pen?"   ·   "+k("szabálytalanság nélkül"):""}`,684,26,"400","#3a4664",0,700),n.save(),n.textAlign="right",n.fillStyle="#12295c",n.font=`italic 400 24px ${h}`;let p=new Date;return n.fillText(`Zamárdi, ${p.toLocaleDateString("hu-HU",{year:"numeric",month:"long",day:"numeric"})}`,1470,86),n.restore(),i}function Fp(r){let t=r.toDataURL("image/jpeg",.93).split(",")[1],e=atob(t),i=new Uint8Array(e.length);for(let b=0;b<e.length;b++)i[b]=e.charCodeAt(b);let n=841.89,s=595.28,a=14,o=Math.min((n-2*a)/r.width,(s-2*a)/r.height),l=r.width*o,c=r.height*o,h=(n-l)/2,d=(s-c)/2,f=new TextEncoder,u=[],g=[],p=0,m=b=>{let w=typeof b=="string"?f.encode(b):b;u.push(w),p+=w.length},x=(b,w)=>{g[b]=p,m(b+` 0 obj
`+w+`
endobj
`)};m(`%PDF-1.4
`),x(1,"<< /Type /Catalog /Pages 2 0 R >>"),x(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>"),x(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${n} ${s}] /Resources << /XObject << /I 4 0 R >> >> /Contents 5 0 R >>`),g[4]=p,m(`4 0 obj
<< /Type /XObject /Subtype /Image /Width ${r.width} /Height ${r.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${i.length} >>
stream
`),m(i),m(`
endstream
endobj
`);let v=`q ${l.toFixed(2)} 0 0 ${c.toFixed(2)} ${h.toFixed(2)} ${d.toFixed(2)} cm /I Do Q`;x(5,`<< /Length ${v.length} >>
stream
${v}
endstream`);let _=p;return m(`xref
0 6
0000000000 65535 f 
`+[1,2,3,4,5].map(b=>String(g[b]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer
<< /Size 6 /Root 1 0 R >>
startxref
${_}
%%EOF`),new Blob(u,{type:"application/pdf"})}var Cu=.2,In=7,Ps=5,Is=7,Vi={side:1,spi:2,start:4,ocs:8,fin:16,gone:32,turn:64},Zi=r=>V(Math.round(r),-32767,32767),Ec=class{constructor(t,e){let i=this.N=t.boats.length,n=this.M=t.W.cells.length;this.h=Object.assign({v:1,N:i,M:n,w0:t.W.t-t.t},e),this.n=this.m=0,this.T=new Float32Array(1024),this.A=new Int16Array(1024*i*In),this.B=new Uint8Array(1024*i*Ps),this.WT=new Float32Array(256),this.C=new Int16Array(256*n*Is),this.E=[],this.nx=this.wx=-1e9,this.add(t)}big(t,e){let i=this[t];if(i.length>=e)return i;let n=new i.constructor(Math.max(e,i.length*2));return n.set(i),this[t]=n}add(t){let e=t.t,i=this.N;if(e<this.nx)return;this.nx=this.nx<-1e8?e+Cu:Math.max(this.nx+Cu,e+Cu*.5);let n=this.n++;this.big("T",n+1)[n]=e;let s=this.big("A",(n+1)*i*In),a=this.big("B",(n+1)*i*Ps);if(t.boats.forEach((o,l)=>{let c=(n*i+l)*In;s[c++]=Zi(o.x*50),s[c++]=Zi(o.z*50),s[c++]=Zi(Dt(o.h)*1e4),s[c++]=Zi(o.v*2e3),s[c++]=Zi(o.heel*2e4),s[c++]=Zi(o.boom*2e4),s[c]=Zi(o.rud*2e4),c=(n*i+l)*Ps,a[c++]=(o.side>0?Vi.side:0)|(o.spT>.5?Vi.spi:0)|(o.started?Vi.start:0)|(o.ocs?Vi.ocs:0)|(o.fin&&!o.dnf?Vi.fin:0)|(o.gone&&!o.dnf?Vi.gone:0)|(o.spin?Vi.turn:0),a[c++]=o.leg,a[c++]=o.pen,a[c++]=o.pl,a[c]=Math.round(V(o.ease,0,1)*200)}),e>=this.wx){this.wx=e+1;let o=this.m++,l=this.M;this.big("WT",o+1)[o]=e;let c=this.big("C",(o+1)*l*Is);t.W.cells.forEach((h,d)=>{let f=(o*l+d)*Is;c[f++]=Zi(h.x*50),c[f++]=Zi(h.z*50),c[f++]=Zi(h.k*3e4),c[f++]=Zi(h.s*3e4),c[f++]=Zi(h.ra*100),c[f++]=Zi(h.rb*100),c[f]=Zi(h.fan*3e4)})}}ev(t){let e={t:+t.t.toFixed(2),k:t.k},i=n=>n?n.i:-1;switch(t.k){case"foul":e.b=i(t.off),e.o=i(t.vic),e.r=t.rule;break;case"bump":e.b=i(t.a),e.o=i(t.b),e.f=+t.f.toFixed(1);break;case"hail":return;case"round":e.b=i(t.b),e.l=t.leg;break;case"finish":e.b=i(t.b),e.pl=t.pl;break;case"penDone":e.b=i(t.b),e.l=t.left;break;case"markHit":case"wrong":e.b=i(t.b),e.m=t.m?t.m.i:-1;break;default:t.b&&(e.b=i(t.b))}this.E.push(e)}tick(t){for(let e of t.ev)this.ev(e);t.ev.length=0,this.add(t)}done(t,e){let i=this.N,n=this.n,s=this.m;return Object.assign(this.h,e,{res:t.boats.map(a=>({p:a.fin||0,t:+(a.finT||0).toFixed(2),x:a.dnf?1:0}))}),{h:this.h,T:this.T.slice(0,n),A:this.A.slice(0,n*i*In),B:this.B.slice(0,n*i*Ps),WT:this.WT.slice(0,s),C:this.C.slice(0,s*this.M*Is),E:this.E}}},$r=(r,t,e)=>{let i=r.length/t,n=new r.constructor(r.length),s=0;for(let a=0;a<t;a++){let o=0;for(let l=0;l<i;l++,s++)if(e)o+=r[s],n[l*t+a]=o,o=n[l*t+a];else{let c=r[l*t+a];n[s]=c-o,o=c}}return n},Op=async(r,t)=>new Uint8Array(await new Response(new Blob([r]).stream().pipeThrough(t)).arrayBuffer());async function Ty(r){let t=r.h.N,e=[r.T,$r(r.A,t*In),$r(r.B,t*Ps),r.WT,$r(r.C,r.h.M*Is)].map(l=>new Uint8Array(l.buffer,l.byteOffset,l.byteLength)),i=e.map(l=>l.length),n=new Uint8Array(i.reduce((l,c)=>l+c,0)),s=0;for(let l of e)n.set(l,s),s+=l.length;let a=0,o=n;try{typeof CompressionStream<"u"&&(o=await Op(n,new CompressionStream("gzip")),a=1)}catch{o=n,a=0}return{h:r.h,E:r.E,sz:i,gz:a,buf:o}}async function Ey(r){let t=r.gz?await Op(r.buf,new DecompressionStream("gzip")):r.buf,e=0,i=r.sz.map(s=>{let a=t.slice(e,e+s);return e+=s,a.buffer}),n=r.h.N;return{h:r.h,E:r.E,T:new Float32Array(i[0]),A:$r(new Int16Array(i[1]),n*In,1),B:$r(new Uint8Array(i[2]),n*Ps,1),WT:new Float32Array(i[3]),C:$r(new Int16Array(i[4]),r.h.M*Is,1)}}var Ay=30,Ac=class{constructor(){this.mem=new Map}open(){return this.db||(this.db=new Promise(t=>{setTimeout(()=>t(null),4e3);try{let e=indexedDB.open("zephyr-regatta3d-futamok",1);e.onupgradeneeded=()=>{e.result.createObjectStore("fej",{keyPath:"id"}),e.result.createObjectStore("adat",{keyPath:"id"})},e.onsuccess=()=>t(e.result),e.onerror=e.onblocked=()=>t(null)}catch{t(null)}}))}async tx(t,e){let i=await this.open();return i?new Promise((n,s)=>{try{let a=i.transaction(["fej","adat"],t),o=e(a.objectStore("fej"),a.objectStore("adat"));a.oncomplete=()=>n(o&&"result"in o?o.result:!0),a.onerror=a.onabort=()=>s(a.error)}catch(a){s(a)}}):null}async put(t,e){this.mem.set(t.id,{m:t,rec:e});try{let n=await Ty(e);if(t.sz=n.buf.length,await this.tx("readwrite",(a,o)=>{a.put(t),o.put(Object.assign({id:t.id},n))})){this.mem.get(t.id).ok=1;let a=await this.list();for(let o of a.slice(Ay))await this.del(o.id)}}catch(n){console.warn("a futam mentése nem sikerült",n)}let i=[...this.mem.keys()];for(let n of i.slice(0,Math.max(0,i.length-3)))this.mem.get(n).ok&&this.mem.delete(n)}async list(){let t=[];try{t=await this.tx("readonly",e=>e.getAll())||[]}catch{}for(let e of this.mem.values())t.some(i=>i.id===e.m.id)||t.push(e.m);return t.sort((e,i)=>i.d-e.d)}async get(t){let e=this.mem.get(t);if(e)return e.rec;try{let i=await this.tx("readonly",(n,s)=>s.get(t));return i?await Ey(i):null}catch(i){return console.warn(i),null}}async del(t){this.mem.delete(t);try{await this.tx("readwrite",(e,i)=>{e.delete(t),i.delete(t)})}catch{}}};var Rc=class{constructor(t,e){this.r=t,this.S=e,this.n=t.T.length,this.t0=t.T[0],this.t1=t.T[this.n-1],this.i=this.w=this.ei=0,this.t=this.t0,this.on=!1,this.sp=1,this.sdt=0,this.end=!1;let i=e.W;i.cells=Array.from({length:t.h.M},()=>({x:0,z:0,k:0,s:0,ra:40,rb:60,fan:0,fxd:0,fzd:-1})),e.boats.forEach((n,s)=>{n.finT=t.h.res[s].t,n.dnf=!!t.h.res[s].x,n.pens=[]})}seg(t,e,i,n){if(n<t[i]||n>t[Math.min(e-1,i+3)]){let s=0,a=e-1;for(;a-s>1;){let o=s+a>>1;t[o]<=n?s=o:a=o}i=s}for(;i<e-2&&t[i+1]<=n;)i++;return i}cr(t,e,i,n){let s=this.r.A,a=this.r.h.N,o=this.n,l=u=>s[(V(u,0,o-1)*a+t)*In+e],c=l(i-1),h=l(i),d=l(i+1),f=l(i+2);return h+.5*n*(d-c+n*(2*c-5*h+4*d-f+n*(3*(h-d)+f-c)))}hd(t,e,i){let n=this.r.A,s=this.r.h.N,a=this.n,o=n[(e*s+t)*In+2]/1e4,l=f=>Dt(n[(V(f,0,a-1)*s+t)*In+2]/1e4-o),c=l(e-1),h=l(e+1),d=l(e+2);return o+.5*i*(h-c+i*(2*c+4*h-d+i*(-3*h+d-c)))}fl(t,e){let i=this.r.T,n=this.seg(i,this.n,this.i,V(e,this.t0,this.t1));return this.r.B[(n*this.r.h.N+t)*Ps]}pos(t,e){let i=this.r.T,n=this.seg(i,this.n,this.i,e),s=V((e-i[n])/(i[n+1]-i[n]),0,1);return{x:this.cr(t,0,n,s)/50,z:this.cr(t,1,n,s)/50,h:this.hd(t,n,s),v:Math.max(0,this.cr(t,3,n,s)/2e3)}}apply(t){let e=this.r,i=this.S,n=e.T,s=this.t,a=e.h.N,o=this.i=this.seg(n,this.n,this.i,s),l=V((s-n[o])/(n[o+1]-n[o]||1),0,1),c=i.W;i.t=s,c.t=s+e.h.w0,c.clock();{let f=e.h.M,u=this.w=this.seg(e.WT,e.WT.length,this.w,s),g=Math.min(u+1,e.WT.length-1),p=V((s-e.WT[u])/(e.WT[g]-e.WT[u]||1),0,1),m=Nt(c.dir),x=Ot(c.dir);c.cells.forEach((v,_)=>{let b=(u*f+_)*Is,w=(g*f+_)*Is,M=e.C,y=Math.abs(M[b]-M[w])+Math.abs(M[b+1]-M[w+1])>2500||Math.abs(M[b+4]-M[w+4])>3,S=y?p<.5?b:w:b,E=y?0:p;v.x=H(M[S],M[w],E)/50,v.z=H(M[S+1],M[w+1],E)/50,v.k=(y?M[S+2]*Math.abs(1-2*p):H(M[b+2],M[w+2],p))/3e4,v.s=M[S+3]/3e4,v.ra=M[S+4]/100,v.rb=M[S+5]/100,v.fan=M[S+6]/3e4,v.fxd=m,v.fzd=x})}let h=l<.5?o:o+1,d=h!==this.j;this.j=h,i.boats.forEach((f,u)=>{if(f.x=this.cr(u,0,o,l)/50,f.z=this.cr(u,1,o,l)/50,f.h=this.hd(u,o,l),f.w=Dt(e.A[((o+1)*a+u)*In+2]/1e4-e.A[(o*a+u)*In+2]/1e4)/(n[o+1]-n[o]||1),f.v=this.cr(u,3,o,l)/2e3,f.heel=this.cr(u,4,o,l)/2e4,f.boom=V(this.cr(u,5,o,l)/2e4,-1.52,1.52),f.rud=V(this.cr(u,6,o,l)/2e4,-1,1),d||!t){let g=(h*a+u)*Ps,p=e.B[g],m=p&Vi.side?1:-1;m!==f.side&&(f.side=m,Math.abs(f.twa)<1.75?f.tackT=s:f.gybeT=s),f.spT=p&Vi.spi?1:0,f.started=!!(p&Vi.start),f.ocs=!!(p&Vi.ocs),f.fin=p&Vi.fin?e.h.res[u].p:0,f.gone=!!(p&Vi.gone),f.spin=p&Vi.turn?1:0,f.leg=e.B[g+1],f.pen=e.B[g+2],f.pl=e.B[g+3],f.ease=e.B[g+4]/200}f.sp=t?pi(f.sp,f.spT,t/2.6):f.spT}),(d||!i.ord)&&(i.ord=i.boats.slice().sort((f,u)=>f.pl-u.pl));for(let f of i.boats){i.wind(f,0),f.twa=Dt(f.twd-f.h);let u=Nt(f.twa)*f.tws,g=Math.cos(f.twa)*f.tws+f.v*Ia;f.aws=Vt(u,g),f.awa=Math.atan2(u,g)}if(t)for(let f of i.obst)f.vx+=((f.ox-f.x)*1.1-f.vx*1.4)*t,f.vz+=((f.oz-f.z)*1.1-f.vz*1.4)*t,f.x+=f.vx*t,f.z+=f.vz*t,f.hit=Math.max(0,f.hit-t)}step(t){if(this.sdt=this.on?t*this.sp:0,!this.on)return[];this.t+=this.sdt,this.t>=this.t1&&(this.t=this.t1,this.on=!1,this.end=!0),this.apply(this.sdt);let e=this.r.E,i=[];for(;this.ei<e.length&&e[this.ei].t<=this.t;){let n=e[this.ei++];if(i.push(n),n.k==="markHit"&&n.m>=0){let s=this.S.obst.find(o=>o.i===n.m),a=this.S.boats[n.b];if(s){let o=s.x-a.x,l=s.z-a.z,c=Vt(o,l)||1;s.vx+=o/c*1.6,s.vz+=l/c*1.6,s.hit=2.4}}}return i}seek(t,e){this.t=V(t,this.t0,this.t1),this.end=!1,this.j=-1,this.apply(0);let i=this.r.E;for(this.ei=0;this.ei<i.length&&i[this.ei].t<=this.t;)this.ei++;for(let n of this.S.obst)n.x=n.ox,n.z=n.oz,n.vx=n.vz=n.hit=0;for(let n of this.S.boats){n.vis.cs=n.side,e.fl.anim(n,5,e.vt);let s=n.spi;n.spT&&this.fl(n.i,this.t-2.4)&Vi.spi?s.full(n):s.reset(),n.cs1=n.pS=n.side,n.csL=0,n.rA=0,n.pA=null,n.tackT=n.gybeT=-99;for(let a of n.crew||[])a.ready=!1,a.path.length=0,a.trail.length=0,a.hc=0,a.pend=0,a.wait=0,a.fb=null,a.gy=null}e.wk.H.forEach((n,s)=>{n.p=[],n.t=0;for(let a=0;a<34;a++){let o=this.t-a*.32;if(o<this.t0)break;n.p.push(Object.assign(this.pos(s,o),{t:e.vt-a*.32}))}})}},Va=class{constructor(t){this.hz={tv:t,kov:t,kor:.3,palya:.5},this.m="tv",this.a=.7,this.p=.2,this.it=9,this.sh=null,this.yh=null,this.last="",this.q=0,this.swy=0}set(t){this.m=t,this.sh=null}cut(){this.sh=null,this.yh=null}view(t){let{b:e,S:i,dt:n,port:s,z:a,asp:o}=t;if(this.yh=this.yh==null||Math.abs(Dt(e.h-this.yh))>2.6?e.h:Ra(this.yh,e.h,1.5,n),this.it+=n,this.m==="kor"){this.it>4&&(this.a+=n*.11);let l=7.5*Math.pow(11,a)*(1+.3*s),c=this.yh+this.a,h=V(this.p,.02,1.35),d=H(2.2,3.6,At(10,26,l));return{p:[e.x+Math.sin(c)*Math.cos(h)*l,Math.max(1.1,d-1+Math.sin(h)*l),e.z-Math.cos(c)*Math.cos(h)*l],q:[e.x,d,e.z],f:46+8*s}}if(this.m==="palya"){this.swy+=n;let l=i.C;if(this.fc!==l){this.fc=l;let x=Math.cos(-l.ax),v=Math.sin(-l.ax),_=1e9,b=-1e9,w=1e9,M=-1e9;for(let E of[...l.marks,l.start.a,l.start.b,l.finish.a,l.finish.b]){let A=E.x*x-E.z*v,I=E.x*v+E.z*x;_=Math.min(_,A),b=Math.max(b,A),w=Math.min(w,I),M=Math.max(M,I)}let y=(_+b)/2,S=(w+M)/2;this.fb=[y*x+S*v,-y*v+S*x,b-_+46,M-w+60]}let c=this.fb,h=44,d=Math.tan(h/2*K),f=Math.max(c[2]/2/(d*Math.min(o,1.75)*(o>1?.8:.94)),c[3]*.4/d)*H(.34,1.66,a),u=l.ax+Math.PI+Math.sin(this.swy*.07)*.22,g=1-At(.1,.5,a),p=H(c[0],e.x,g),m=H(c[1],e.z,g);return{p:[p+Math.sin(u)*f*.62,f*.785,m-Math.cos(u)*f*.62],q:[p,0,m],f:h}}return this.tv(t)}tv({b:t,S:e,dt:i,port:n}){let s=e.C,a=e.t,o=t.started&&!t.fin?s.route[Math.min(t.leg,s.route.length-1)]:null,l=t.leg>0?s.route[t.leg-1]:null,c=[Nt(this.yh),Ot(this.yh)],h=[Math.cos(this.yh),Math.sin(this.yh)],d=-t.side,f=Math.abs(t.twa)/K,u=1+.32*n,g=null,p="",m=s.finish,x=(b,w)=>b&&Vt(b.x-t.x,b.z-t.z)<w;a<-7?g="rajtfent":a<8?g="rajt":t.finT&&!t.dnf&&a>t.finT-8&&a<t.finT+6?g="cel":o&&!o.fin&&x(o,44)?(g="boja",p=t.leg+""):l&&x(l,24)&&(g="boja",p=t.leg-1+"");let v=this.sh,_=g?g+p:"";if(!v||v.bi!==t.i||(g?v.id!==_:v.must||v.t>v.len)){let b=g?[g]:f<95?["oldal","kozel","elol","heli","hatul","viz","arboc","szel"]:["elol","oldal","heli","viz","arboc","hatul","kozel"],w=b[0];if(!g)for(let M=0;M<b.length;M++){if(w=b[(this.q+M)%b.length],w===this.last)continue;let y=this.shot(w,{b:t,S:e,f:c,r:h,lee:d,A:f,D:u,s:{t:0,len:8,i:0},q:o,pq:l});if(!e.boats.some(E=>{if(E===t||E.gone)return!1;let A=E.x-y.p[0],I=E.z-y.p[2];if(Vt(A,I)<7&&y.p[1]<13)return!0;let T=t.x-y.p[0],P=t.z-y.p[2],L=T*T+P*P,N=(A*T+I*P)/L;return N>.05&&N<.9&&y.p[1]<10&&Math.abs(A*P-I*T)/Math.sqrt(L)<3.6})||M===b.length-1){this.q=(this.q+M+1)%b.length;break}}v=this.sh={k:w,id:_,must:!!g,t:0,len:g?99:w==="arboc"||w==="viz"?6.5:8.5,bi:t.i,leg:p?+p:0},this.last=w}return v.t+=i,this.shot(v.k,{b:t,S:e,f:c,r:h,lee:d,A:f,D:u,s:v,q:o,pq:l})}shot(t,{b:e,S:i,f:n,r:s,lee:a,A:o,D:l,s:c,q:h}){let d=i.C,f=(p,m,x)=>[e.x+n[0]*p+s[0]*m,x,e.z+n[1]*p+s[1]*m],u=V(c.t/(c.len>50?12:c.len),0,1),g=e.sp>.4||o>100;switch(t){case"rajtfent":{let p=d.start,m=(p.a.x+p.b.x)/2,x=(p.a.z+p.b.z)/2,v=0,_=0;for(let M of i.boats)v+=M.x/i.boats.length,_+=M.z/i.boats.length;let b=H(-16,16,V(c.t/14,0,1)),w=46*l;return{p:[v-p.dx*w-p.dz*b,13.5+3*u,_-p.dz*w+p.dx*b],q:[H(H(v,m,.45),e.x,(l-1)*1.8),2.5,H(H(_,x,.45),e.z,(l-1)*1.8)],f:46}}case"rajt":{let p=d.start,m=i.rc,x=Vt(p.a.x-p.b.x,p.a.z-p.b.z),v=(p.a.x-p.b.x)/x,_=(p.a.z-p.b.z)/x,b=m.x+v*4.5+p.dx*7,w=m.z+_*4.5+p.dz*7,M=H(p.b.x,p.a.x,.42),y=H(p.b.z,p.a.z,.42),S=V(At(0,7,i.t)*.8+.15+(l-1)*1.9,0,.92);return{p:[b,6.2,w],q:[H(M,e.x,S),2.6,H(y,e.z,S)],f:50}}case"cel":{let p=d.finish,m=(p.a.x+p.b.x)/2,x=(p.a.z+p.b.z)/2,v=Vt(p.a.x-m,p.a.z-x),_=(p.a.x-m)/v,b=(p.a.z-x)/v;return{p:[m+p.dx*19*l+_*12,3.4,x+p.dz*19*l+b*12],q:[H(m,e.x,.7),3.6,H(x,e.z,.7)],f:46}}case"boja":{let p=d.route[c.leg],m=p,x,v;if(p.gate)x=p.d1[0],v=p.d1[1];else{x=p.d1[0]-p.d2[0],v=p.d1[1]-p.d2[1];let w=Vt(x,v);w<.35?(x=-p.d1[1],v=p.d1[0]):(x/=w,v/=w)}let _=26*l,b=4*Math.sin(c.t*.16);return{p:[m.x+x*_-v*b,4.6+Math.min(2.4,c.t*.1),m.z+v*_+x*b],q:[H(m.x,e.x,.66),3.1,H(m.z,e.z,.66)],f:45}}case"oldal":return{p:f(H(-5,6,u),a*(g?21:16)*l,2.6),q:f(g?1.5:.4,0,g?5:4.3),f:45};case"szel":return{p:f(H(6,-3,u),-a*13*l,3.3),q:f(0,0,3.4),f:44};case"elol":return{p:f(H(g?27:18,g?23:15,u)*l,a*H(9,5,u),g?3.6:2.7),q:f(g?2:0,0,g?5:3.7),f:45};case"hatul":return{p:f(-15*l,a*H(6,2.5,u),4.7),q:f(6,0,3),f:50};case"kozel":return{p:f(-8.8*(1+.12*(l-1)),a*H(2.8,1.2,u),3.1),q:f(.2,e.side*.5,1.5),f:36+14*(l-1)};case"arboc":return{p:[e.x-n[0]*4.4+s[0]*Math.sin(e.heel)*9,12.8,e.z-n[1]*4.4+s[1]*Math.sin(e.heel)*9],q:f(-.2,0,.8),f:62};case"viz":return{p:f(H(12,9.5,u)*l,a*8.5*l,1.05),q:f(.4,0,4.7),f:52};default:{let p=h||d.route[d.route.length-1],m=Re(p.x-e.x,p.z-e.z),x=Nt(m),v=Ot(m),_=H(-9,9,u);return{p:[e.x-x*44*l-v*_,25,e.z-v*44*l+x*_],q:[e.x+x*20,0,e.z+v*20],f:46}}}}};var Bp={"01":{w:1672,h:128,b:126},"02":{w:1672,h:194,b:191},"03":{w:1672,h:237,b:226},"04":{w:1672,h:277,b:275},"05":{w:1672,h:275,b:272},"06":{w:1672,h:288,b:285},"07":{w:1672,h:188,b:186},"08":{w:1672,h:256,b:253},"09":{w:1672,h:275,b:272},"10":{w:1672,h:330,b:327},"11":{w:1672,h:270,b:267},"12":{w:1672,h:291,b:284},"13":{w:1672,h:295,b:280},"14":{w:1672,h:275,b:273},"15":{w:1672,h:234,b:231},"16":{w:1672,h:249,b:246},"17":{w:1672,h:229,b:221},"18":{w:1672,h:349,b:344},"19":{w:1672,h:326,b:324},"20":{w:1672,h:304,b:301}};var Hp=[{y:4,h:90},{y:98,h:90},{y:192,h:80}],si=r=>String(r).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Pu={palya:null,hajnal:[5.75,7.6],nappal:[11,14.5],naplemente:[18.2,20.2],ejszaka:[21.4,23.4]},Vp=()=>matchMedia("(pointer:coarse)").matches,Ga=()=>Math.min(innerWidth,innerHeight)<600,Xn=(r,t)=>{r._t!==t&&(r._t=t,r.textContent=t)},Cc=class{constructor(t,e){this.env=t,this.host=e,this.st=new wc,this.set=this.st.d.set,this.shelf=new Ac,this.dir=new Va(.3),this.mode="load",this.t=0,this.inp={rud:0,ease:0,spin:null},this.keys={},this.btn={},this.cam={yaw:0,sd:0,hgt:this.set.hgt,h:this.set.hgt,off:0,offT:-99,pit:0,fly:0},this.fps={n:0,t:0,s:1,lo:0,hi:0},this.img=n=>t.src("img/regatta3d/"+n),this.old=n=>t.src("img/regatta/"+n),this.P=nn[V(this.st.d.last|0,0,nn.length-1)];let i=this.el=document.createElement("div");i.className="rg3",i.setAttribute("data-noi18n",""),i.innerHTML=`<style>${Ip}</style><canvas class="gl"></canvas><div class="tags"></div><div class="hud off"></div><div class="big hide"></div><div class="msg"></div><div class="screens"></div>`,e.insertBefore(i,e.querySelector(".gm-hd")),this.cv=i.querySelector("canvas.gl"),this.hud=i.querySelector(".hud"),this.tags=i.querySelector(".tags"),this.bigEl=i.querySelector(".big"),this.msgEl=i.querySelector(".msg"),this.scr=i.querySelector(".screens"),this.snd=new Tc(t,this.set),this.buildHud(),this.sIco(),this.bind(),this.title(!0),this.load()}$(t){return this.el.querySelector(t)}tex(t){return new Promise(e=>new ua().load(this.img(t),i=>{i.colorSpace=je,i.anisotropy=4,e(i)},null,()=>e(null)))}im(t){return new Promise(e=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>e(null),i.src=t})}async load(){let t=e=>{let i=this.$(".load b");i&&(i.style.width=e+"%")};try{t(8);let e=this.q=this.pickQ();await Promise.race([Promise.all(["600","700","800"].map(a=>document.fonts?document.fonts.load(a+" 24px Manrope","Aőű1"):0)).catch(()=>0),new Promise(a=>setTimeout(a,2500))]),this.E=new za(this.cv,e),this.el.classList.toggle("lite",!!this.E.Q.lite),t(30);let[i,n,s]=await Promise.all([this.tex("tavol.webp"),this.tex("tavol_n.webp"),this.im(this.env.src("img/zephyr-logo-s.png"))]);this.pj=Bp,this.logo=s,this.E.shore.setFar({day:i,night:n,w:1672,h:272},Hp),t(55),await this.setPlace(this.P),t(80),this.newRace(!0),t(92),await new Promise(a=>setTimeout(a,30)),this.E.light(this.hr(),this.P.sky,0,!0),this.ready=!0,t(100),this.mode==="load"&&this.title(!1)}catch(e){console.error(e),this.fail(e)}}fail(t){this.mode="fail",this.show(`<div class="scr sh on"><div class="pan" style="--w:560px"><h2>${k("A 3D megjelenítés nem indul")}</h2><div class="bd"><p style="font-size:18px;line-height:1.45">${k("Ezen a készüléken vagy böngészőben a 3D rajzolás nem érhető el. Frissítsd a böngészőt, vagy próbáld másik készüléken.")}</p></div></div></div>`)}async setPlace(t){this.P=t;let e=this.pj[t.id];if(this.hid===t.id)return;let[i,n]=await Promise.all([this.tex("p"+t.id+".webp"),this.tex("n"+t.id+".webp")]),s=this.htx;this.hid=t.id,this.htx=[i,n],this.E.shore.setHero({day:i,night:n,w:e.w,h:e.h,b:e.b},0),s&&s.forEach(a=>a&&a.dispose())}hr(){let t=Pu[this.rp?this.rp.tod:this.set.tod]||this.P.tod,e=this.race,i=e?V(e.t/(e.C.lenTot/4.3+30),0,1):0;return H(t[0],t[1],i)}sky(){let t=this.rp?this.rp.tod:this.set.tod,e=Pu[t],i=this.P;return e?t==="ejszaka"?"csillag":t==="naplemente"?i.sky==="csillag"?"este":i.sky:i.sky==="csillag"||i.sky==="este"?"gomoly":i.sky:i.sky}newRace(t,e){let i=this.E,n=e?e.N:this.set.n,s=this.env.arc;this.dropRace();let a=this.set.lv==="v"?[.88,1,.955,1]:[.82,.96,.935,.995],l=[...Array(n).keys()].map(u=>{let g=u?(u*7+(this.seedK=this.seedK||0)*3)%(n-1)/Math.max(1,n-2):0;return{n:ic[u].n,look:ic[u],me:u===0,auto:!!t,sk:u?H(a[0],a[1],g):.95,spd:u?H(a[2],a[3],g):1}});this.seed=e?e.seed:(Date.now()/1e3|0)%99991;let c=this.race=new ec({place:this.P,level:e?e.lv:this.set.lv,boats:l,seed:this.seed,prep:e?e.prep:this.set.lv==="v"?34:28});this.rec=t||e?null:new Ec(c,{p:this.P.i,lv:this.set.lv,seed:this.seed,prep:c.prep,tod:this.set.tod,d:Date.now(),nm:this.st.d.name}),this.me&&(this.me=null),this.me=c.me;let h=s&&s.img,d=this.st.d.name,f=Ep(c.boats.map(u=>({...u.look,me:u.me,logo:u.me?this.logo:null,face:u.me?h:null})),0,!i.Q.lite);if(this.fl=new _c(i,c.boats,{atlas:f,logo:this.logo}),i.sc.add(this.fl.g),this.wk=new bc(i,c.boats),this.mk=new Mc(i,c),i.sc.add(this.mk.g),this.vt=100,i.water.setWind(this.P.kn,c.W.dir),this.t0=this.vt,this.cam.yaw=this.me.h,this.mapc&&(this.mapc._b=null),this.anC=null,this.buildList(),this.S0=0,this.fov=0,this.log=[],this.inp.spin=null,this.auto=null,this.nx=-1,this.resT=0,t)for(let u of c.boats)u.v=4}dropRace(){let t=this.E;this.rec=null,this.race&&(t.sc.remove(this.fl.g),this.fl.free(),t.wsc.clear(),t.sc.remove(this.wk.sp,this.mk.am2),this.wk.free(),t.sc.remove(this.mk.g),this.mk.free(),t.hideRefl.length=0,this.race=null)}show(t,e){this.scr.innerHTML=t||"";let i=this.scr.firstElementChild;i&&requestAnimationFrame(()=>i.classList.add("on")),e||(this.scr.scrollTop=0),this.host.focus&&!this.scr.querySelector("input")&&this.host.focus({preventScroll:!0})}bgImg(){let t=innerHeight>innerWidth;return this.old(t?"kezdo_a.webp":"kezdo_f.webp")}face(t){let e=this.env.arc,i=e&&e.thumb?e.thumb(t||128):null;return i?`<span class="face" style="background-image:url(${i})"></span>`:`<span class="face">${Le.arc}</span>`}title(t){this.mode=t?"load":"title",this.hudOn(!1);let e=this.st.d.name,i=this.P;this.show(`<div class="scr ttl on" style="background-image:linear-gradient(rgba(4,14,34,0) 45%,rgba(4,14,34,.62)),url('${this.bgImg()}')">${t?`<div class="load">${k("A pálya előkészítése…")}<div><b></b></div></div>`:`<button class="rb sn ts" data-a="snd" aria-label="${k("Hang és zene")}" style="background-image:url('${this.img("g_hang.webp")}')"></button><div class="bx"><button class="who gls" data-a="prof">${this.face(104)}<span>${e?si(e):k("Add meg a neved és az arcképed!")}</span></button><button class="btn go big1" data-a="go">${Le.play} ${k("Verseny")}: ${i.i+1}. ${si(i.n)}</button><div class="row"><button class="btn na" data-a="sel">${k("Pályák")}</button><button class="btn na" data-a="rank">${k("Ranglista")}</button><button class="btn na" data-a="reps">${k("Visszanézés")}</button><button class="btn na" data-a="set">${k("Beállítások")}</button><button class="btn na" data-a="rules">${k("Szabályok")}</button><button class="btn na" data-a="snd">${k("Hang és zene")}</button></div></div>`}</div>`)}thumb(t){let e=Pu[this.set.tod]||t.tod,i=e[0]>19.4||e[0]<5.2,n=e[0]>17.4&&!i;return`<span class="im" style="background-image:${i?"linear-gradient(#071434,#1c3a74)":n?"linear-gradient(#5a7fb8,#ffb877)":e[0]<7?"linear-gradient(#86a9d6,#ffd3ae)":"linear-gradient(#3b86d2,#c9e6f7)"}"><i style="background-image:url('${this.img((i?"n":"p")+t.id+".webp")}');${i?`-webkit-mask-image:url('${this.img("p"+t.id+".webp")}');mask-image:url('${this.img("p"+t.id+".webp")}');-webkit-mask-size:112% auto;mask-size:112% auto;-webkit-mask-position:50% calc(100% - 13px);mask-position:50% calc(100% - 13px);-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat`:n?"filter:sepia(.35) saturate(1.25) brightness(.92)":""}"></i></span>`}sel(){this.mode="sel";let t=this.st.d.med,e=this.st.d.best;this.show(`<div class="scr sh"><div class="pan" style="--w:1060px"><h2>${k("Pályaválasztó")}<small class="hidem">${k("20 helyszín · mindig legalább 3 kerülőbója")}</small></h2><div class="bd"><div class="grid">${nn.map(n=>`<button class="cc${n===this.P?" sel1":""}" data-a="pl" data-i="${n.i}">${this.thumb(n)}<span class="nr">${n.i+1}</span>${t[n.i]?`<img class="md" src="${this.img("erem_"+["arany","ezust","bronz"][t[n.i]-1]+".webp")}" alt="">`:""}<span class="tx"><b>${si(n.n)}</b>${Au(n,!1)}<small>${k(n.t.n)}</small><small class="w">${n.nr} ${k("kerülés")} · ${n.kn} ${k("csomó")}${e[n.i]?` · ${Zs(e[n.i].t)}`:""}</small></span></button>`).join("")}</div></div><div class="ft"><button class="btn na" data-a="home">‹ ${k("Vissza")}</button></div></div></div>`);let i=this.$(".cc.sel1");i&&i.scrollIntoView({block:"center"})}setts(t){this.mode=this.mode==="pause"?"pause":"set",this.setBack=t||"title";let e=this.set,i=(n,s)=>`<div class="seg">${s.map(([a,o,l])=>`<button data-a="opt" data-k="${n}" data-v="${a}" class="${String(e[n])===String(a)?"on":""}">${k(o)}${l?`<small>${k(l)}</small>`:""}</button>`).join("")}</div>`;this.show(`<div class="scr sh"><div class="pan" style="--w:760px"><h2>${k("Beállítások")}</h2><div class="bd"><div class="fl"><label>${k("Szint")}</label>${i("lv",[["sz","Szabadidős","Ütközni is lehet, nincs büntetés"],["v","Versenyző","Minden szabály él, büntetés: 360°-os forduló"]])}</div><div class="fl"><label>${k("Hajók száma")}</label>${i("n",[[12,"12 hajó"],[14,"14 hajó"],[16,"16 hajó"]])}</div><div class="fl"><label>${k("Napszak")}</label>${i("tod",[["palya","A pályához illő","futam közben is változik"],["hajnal","Hajnal"],["nappal","Nappal"],["naplemente","Naplemente"],["ejszaka","Éjszaka"]])}</div><div class="fl"><label>${k("Segítség a kormányzáshoz")}</label>${i("help",[[1,"Mutasd a jó irányt","zöld ív a szélműszeren"],[0,"Nem kérek"]])}</div>${this.sndBox()}<div class="fl"><label>${k("Képminőség")}</label>${i("q",[["auto","Automatikus"],["1","Takarékos"],["2","Szép"],["3","Legszebb"]])}</div></div><div class="ft"><button class="btn go" data-a="setok">${k("Rendben")}</button></div></div></div>`),this.vols()}sndBox(){let t=this.set,e=(i,n,s,a,o)=>`<div class="fl vol"><label>${k(s)}</label><div class="vr"><button class="sw${t[i]?" on":""}" data-a="opt" data-k="${i}" data-v="${t[i]?0:1}" aria-pressed="${!!t[i]}"><i></i><span>${k(t[i]?a:o)}</span></button><input type="range" min="0" max="100" step="1" value="${Math.round(t[n]*100)}" data-r="${n}" aria-label="${k(s)}" style="--p:${Math.round(t[n]*100)}%"><b>${Math.round(t[n]*100)}%</b></div></div>`;return e("snd","sv","Hangok","Be","Ki")+e("mus","mv","Zene","Szól","Ki")+`<div class="fl"><label>${k("Melyik zene szóljon?")}</label><div class="seg">${Sc.map(([i,n])=>`<button data-a="trk" data-k="${i}" class="${t.mus&&t.trk===i?"on":""}">${k(n)}</button>`).join("")}</div></div>`}sndP(t){this.sndB=t,this.mode=t==="pause"?"pause":"set",this.show(`<div class="scr sh"><div class="pan" style="--w:600px"><h2>${k("Hang és zene")}</h2><div class="bd">${this.sndBox()}</div><div class="ft"><button class="btn go" data-a="sndok">${k("Rendben")}</button></div></div></div>`),this.vols()}vols(){this.el.querySelectorAll('input[type="range"]').forEach(t=>{let e=t.dataset.r,i=e==="sv"?"snd":"mus",n=s=>{let a=+t.value,o=this.set;o[e]=a/100,t.style.setProperty("--p",a+"%"),t.nextElementSibling.textContent=a+"%";let l=a>0?1:0;if(o[i]!==l){o[i]=l;let c=t.previousElementSibling;c.classList.toggle("on",!!l),c.dataset.v=l?0:1,c.lastChild.textContent=k(l?i==="mus"?"Szól":"Be":"Ki"),this.el.querySelectorAll('[data-a="trk"]').forEach(h=>h.classList.toggle("on",!!o.mus&&h.dataset.k===o.trk)),this.sIco()}this.snd.wake(),this.snd.opt(),s&&(this.st.save(),e==="sv"&&l&&this.snd.play("harang",.4))};t.addEventListener("input",()=>n(!1)),t.addEventListener("change",()=>n(!0)),["keydown","keyup"].forEach(s=>t.addEventListener(s,a=>a.stopPropagation()))})}reBox(){let t=this.$(".bd"),e=t.scrollTop;this.$(".seg [data-k=q]")?(this.setts(this.setBack),this.$(".scr").classList.add("on"),this.$(".bd").scrollTop=e):(t.innerHTML=this.sndBox(),this.vols())}sIco(){this.el.classList.toggle("nema",!this.set.snd&&!this.set.mus)}prof(t){this.pnext=t||null,this.mode="prof";let e=this.env.arc&&this.env.arc.has;this.show(`<div class="scr sh"><div class="pan" style="--w:560px"><h2>${k("Név és arckép")}</h2><div class="bd"><div class="pf">${this.face(264)}<div><p style="margin:0 0 12px;font-size:17px;line-height:1.4">${k("Az arcképed a dobogón, az oklevélen, a ranglistán és a hajód vitorláján is megjelenik. A kép ezen a készüléken marad.")}</p><button class="btn na sm" data-a="foto">${k(e?"Arckép cseréje":"Arckép feltöltése")}</button></div></div><div class="fl"><label>${k("A neved")}</label><input class="nmv" maxlength="22" autocomplete="off" value="${si(this.st.d.name)}" placeholder="${k("Írd ide a neved")}"></div></div><div class="ft"><button class="btn go" data-a="profok">${k("Rendben")}</button></div></div></div>`);let i=this.$("input.nmv");["keydown","keyup","keypress"].forEach(n=>i.addEventListener(n,s=>{s.stopPropagation(),n==="keydown"&&s.key==="Enter"&&this.act("profok")}))}brief(){this.mode="brief",this.hudOn(!1),this.cam.fly=0;let t=this.P,e=this.race.C,i=this.set.lv==="v",n=e.route.map(s=>s.gate?`<i class="k">${Le.kapu}</i><em>${k("kapu")}</em>`:s.fin?`<i class="c">${Le.cel}</i>`:`<i>${s.m.n}</i>`).join("<u>›</u>");this.show(`<div class="scr sh"><div class="pan" style="--w:980px"><h2>${t.i+1}. ${si(t.n)}<small>${k(t.t.n)}</small></h2><div class="bd"><div class="brf">${Au(t,!0,this.set.n)}<div><div class="chips"><span>${Le.szel} ${t.kn} ${k("csomó")}</span><span>${Le.hajo} ${this.set.n} ${k("hajó")}</span><span>${k(i?"Versenyző szint":"Szabadidős szint")}</span></div><p>${k(t.t.d)}</p><p>${k(t.tip)}</p><h4>${k("A bóják sorrendje")}</h4><div class="seq">${n}</div><p>${k("Minden bóját teljesen meg kell kerülni, balkézről: a bója a hajó bal oldalán marad, és balra fordulsz körülötte.")} ${e.route.some(s=>s.gate)?k("A kapunál a két bója között kell átmenni."):""} ${k("Aki kihagy egyet, annak vissza kell mennie érte, mert a befutó csak így érvényes.")}</p><p>${i?`<b style="color:#ffdf96">${k("Szabályok:")}</b> ${k("a jobbcsapáson haladónak elsőbbsége van, a bójához nem érhetsz hozzá. Szabálytalanságért 360°-os fordulót kell tenned, még a befutó előtt.")}`:k("Ütközni is lehet: nincs büntetés, csak lassulsz. A vitorlákat a legénység állítja, neked csak kormányozni kell.")}</p></div></div></div><div class="ft"><button class="btn na" data-a="sel">‹ ${k("Pályák")}</button><button class="btn go" data-a="start">${k("Rajthoz")} ›</button></div></div></div>`)}start(){this.show(""),this.mode="race",this.t0=this.vt,this.fps.a=[],this.hudOn(!0),this.big(null),this.cam.yaw=this.me.h,this.cam.fly=0,this.snd.start(),this.say(k("Várj a rajtvonal mögött a rajtig!"),"",4.5),this.lastC=99,this.st.d.tour||this.tour(0)}tour(t){let e=Vp(),i=[[".bl","Kormányzás",e?"A két nagy nyíllal fordítod a hajót balra és jobbra. A vitorlákat a legénység állítja.":"A ← és → billentyűvel vagy a két nagy nyíllal fordítod a hajót. A vitorlákat a legénység állítja."],[".wind","Szélműszer","A kék nyíl mutatja, honnan fúj a szél. A piros mezőbe, a széllel szembe nem lehet vitorlázni. Fordulj arra, amerre a zöld ív mutat!"],[".pos","A következő bója","Itt látod a helyezésed, az időt és a következő bóját. A bóját a megadott oldalról kell megkerülni, a vízen nyilak mutatják az utat."],["[data-h=tack]","Forduló","Egy gombnyomásra átfordul a hajó a másik oldalra."+(e?"":" Billentyűn: szóköz.")],[".cam","Nézet magassága","Ezzel a csúszkával távolíthatod a kamerát: a fedélzettől egészen addig, hogy az egész pálya látszik előtted."+(e?" Két ujjal is megy.":" Az egér görgőjével is megy.")]];if(t>=i.length){this.st.d.tour=1,this.st.save(),this.show(""),this.mode="race",this.t0=this.vt;return}this.mode="tour";let[n,s,a]=i[t],o=this.$(n),l=o.getBoundingClientRect(),c=this.el.getBoundingClientRect(),h=c.width,d=c.height,f=8,u=l.left-c.left-f,g=l.top-c.top-f,p=l.width+f*2,m=l.height+f*2,x=Math.min(400,h-28),v=g+m/2<d/2,_=V(u+p/2-x/2,14,h-x-14);this.show(`<div class="scr on tour"><i class="ring" style="left:${u}px;top:${g}px;width:${p}px;height:${m}px;border-radius:${n===".wind"||n===".bl"||n[0]==="["?999:18}px"></i><div class="pan" style="position:absolute;width:${x}px;left:${_}px;${v?`top:${Math.min(g+m+14,d-250)}px`:`bottom:${d-g+14}px`}"><h2>${k(s)}<small>${t+1}/${i.length}</small></h2><div class="bd"><p style="margin:0;font-size:18px;line-height:1.42">${k(a)}</p></div><div class="ft"><button class="btn na sm" data-a="tour" data-i="99">${k("Kihagyom")}</button><button class="btn go" data-a="tour" data-i="${t+1}">${k(t<i.length-1?"Tovább":"Mehet!")} ›</button></div></div></div>`)}pause(){this.mode==="race"&&(this.mode="pause",this.hudOn(!1),this.show(`<div class="scr sh"><div class="pan" style="--w:430px"><h2>${k("Szünet")}</h2><div class="bd" style="display:grid;gap:12px"><button class="btn go" data-a="res">${Le.play} ${k("Folytatás")}</button><button class="btn na" data-a="again">${Le.ujra} ${k("Újrakezdés")}</button><button class="btn na" data-a="psel">${k("Pályák")}</button><button class="btn na" data-a="snd">${k("Hang és zene")}</button><button class="btn na" data-a="pset">${k("Beállítások")}</button><button class="btn na" data-a="prules">${k("Szabályok")}</button></div></div></div>`))}resume(){this.show(""),this.mode="race",this.hudOn(!0)}rules(t){this.rback=t||"title";let e=[28,10,11,12,13,18,15,16,21,31];this.mode=t==="pause"?"pause":"rules",this.show(`<div class="scr sh"><div class="pan" style="--w:820px"><h2>${k("Szabályok")}<small>${k("a Vitorlázás Versenyszabályai szerint")}</small></h2><div class="bd"><div class="rl"><div><b>${k("Jobbcsapás")}:</b> ${k("a szél a hajó jobb oldala felől jön.")} <b>${k("Balcsapás")}:</b> ${k("a szél a bal oldal felől jön.")}</div>${e.map(i=>`<div><b>${i}. ${k(Yi[i][0])}.</b> ${k(Yi[i][1])}</div>`).join("")}<div><b>${k("Büntetés")}:</b> ${k("a versenykiírásunk szerint minden szabálytalanságért egy teljes, 360°-os fordulót kell tenni, távol a többiektől. Amíg nincs meg, a befutó nem érvényes.")}</div><div><b>${k("Szabadidős szint")}:</b> ${k("nincs büntetés, ütközni is lehet. A gépi ellenfelek itt is igyekeznek kitérni.")}</div></div></div><div class="ft"><button class="btn go" data-a="rback">${k("Rendben")}</button></div></div></div>`)}results(){this.mode="done",this.hudOn(!1);let t=this.race;if(!this.res){let h=this.rec;t.finishAll(0,h?()=>h.tick(t):null);let d=this.me,f=t.ord.slice().sort((v,_)=>v.fin-_.fin),u=f.indexOf(d)+1,g=d.finT-0,p={n:this.st.d.name||k("Játékos"),c:this.P.i,lv:this.set.lv,t:g,pl:u,nb:t.boats.length,d:Date.now(),pen:d.pens.length},m=this.env.arc&&this.env.arc.thumb?this.env.arc.thumb(56):null;m&&(p.a=m);let x=d.dnf?{}:this.st.add(p);if(d.dnf||this.st.cupAdd(this.P.i,f.map(v=>v.i)),this.res={me:d,ord:f,pl:u,t:g,inf:x,r:p},this.st.d.last=this.P.i,this.st.save(),h){this.rec=null;let v=h.done(t,{pl:d.dnf?0:u,t:g});this.last={id:p.d,rec:v},this.shelf.put({id:p.d,d:p.d,p:this.P.i,lv:this.set.lv,nb:p.nb,pl:d.dnf?0:u,t:g,len:v.T[v.T.length-1]},v)}}let{ord:e,pl:i,t:n,inf:s,me:a}=this.res,o=i<=3&&!a.dnf?["arany","ezust","bronz"][i-1]:null,l=(h,d)=>`<tr class="${h.me?"me":""}"><td class="n">${d<3&&!h.dnf?`<img class="mm" src="${this.img("erem_"+["arany","ezust","bronz"][d]+".webp")}" alt="${d+1}.">`:d+1+"."}</td><td><span class="dot" style="background:${h.look.c}"></span>${h.me?si(this.st.d.name||k("Te"))+" – ":""}${si(h.n)}</td><td class="n hidem">${h.dnf?"":d?"+"+rs(h.finT-e[0].finT):""}</td><td class="n">${h.dnf?k("nem ért be"):rs(h.finT)}</td></tr>`,c=a.pens;this.show(`<div class="scr sh"><div class="pan" style="--w:760px"><h2>${o?`<img src="${this.img("erem_"+o+".webp")}" style="height:62px;margin:-8px 0" alt="">`:""}${a.dnf?k("Nem értél be"):`${i}. ${k("hely")}`}<small>${si(this.P.n)}<br>${a.dnf?"":rs(n)}${s.record?" · "+k("pályacsúcs!"):""}</small></h2><div class="bd"><table>${e.map(l).join("")}</table>${c.length?`<h3 style="margin:16px 0 8px;font-size:19px;color:#ffdf96">${k("Szabálytalanságaid")}</h3><div class="rl">${c.map(h=>`<div><b>${Zs(Math.max(0,h.t))} · ${h.rule}. ${k(Yi[h.rule][0])}.</b> ${k(Yi[h.rule][1])} ${this.why(h)}<br><button class="btn na sm" style="margin-top:9px" data-a="rlast" data-t="${(h.t-7).toFixed(1)}">${Le.film} ${k("Megnézem")}</button></div>`).join("")}</div>`:""}</div><div class="ft">${o?`<button class="btn go" data-a="award">${Le.erem} ${k(this.award?"Éremátadás":"Oklevél")}</button>`:a.dnf?"":`<button class="btn na" data-a="cert">${k("Oklevél")}</button>`}${this.last?`<button class="btn na" data-a="rlast">${Le.film} ${k("Visszanézés")}</button>`:""}<button class="btn na" data-a="again">${Le.ujra} ${k("Újra")}</button><button class="btn ${o?"na":"go"}" data-a="next">${this.P.i<nn.length-1?k("Következő pálya"):k("Pályák")} ›</button></div></div></div>`)}why(t){let e=t.vic;if(t.rule===31)return"";let i=n=>k(n>0?"jobbcsapáson":"balcsapáson");return e?`<br><small style="font-size:15px;opacity:.9">${k("Te")} ${i(t.side)}, ${si(e.n)} ${i(t.vside)}.</small>`:""}rank(t){this.mode="rank",t=t||"cup";let e=this.st.d,i=(s,a)=>`<button data-a="rtab" data-v="${s}" class="${t===s?"on":""}">${k(a)}</button>`,n="";if(t==="cup"){let s=this.st.cupTable();n=s.k?`<p style="margin:0 0 10px;font-size:17px">${k("Balatoni Kupa – minden pályán az utolsó futamod számít.")} ${s.k}/20 ${k("pálya")}</p><table><tr><th class="n"></th><th>${k("Hajó")}</th><th class="n">${k("Pont")}</th></tr>${s.rows.map((a,o)=>{let l=ic[a.i];return`<tr class="${a.i===0?"me":""}"><td class="n">${o+1}.</td><td>${a.i===0?`<span class="f2" ${this.env.arc&&this.env.arc.has?`style="background-image:url(${this.env.arc.thumb(68)})"`:""}>${this.env.arc&&this.env.arc.has?"":Le.arc}</span>`:`<span class="dot" style="background:${l.c}"></span>`}${a.i===0?si(e.name||k("Te"))+" – ":si(l.k)+" – "}${si(l.n)}</td><td class="n">${a.p}</td></tr>`}).join("")}</table>`:`<p style="font-size:18px">${k("Még nincs befutott futamod. Indulj el az első pályán!")}</p>`}else if(t==="rec"){let s=nn.map(a=>[a,e.rec.filter(o=>o.c===a.i).sort((o,l)=>o.t-l.t).slice(0,5)]).filter(a=>a[1].length);n=s.length?s.map(([a,o])=>`<h3 style="margin:14px 0 4px;font-size:19px;color:#ffdf96">${a.i+1}. ${si(a.n)}</h3><table>${o.map((l,c)=>`<tr><td class="n">${c+1}.</td><td><span class="f2" ${l.a?`style="background-image:url(${l.a})"`:""}>${l.a?"":Le.arc}</span>${si(l.n)}</td><td class="hidem">${k(l.lv==="v"?"Versenyző":"Szabadidős")}</td><td class="n">${l.pl}. ${k("hely")}</td><td class="n">${rs(l.t)}</td></tr>`).join("")}</table>`).join(""):`<p style="font-size:18px">${k("Még nincs pályacsúcs.")}</p>`}else{let s=nn.filter(o=>e.med[o.i]),a=o=>s.filter(l=>e.med[l.i]===o).length;n=`<div style="display:flex;gap:22px;justify-content:center;margin:4px 0 14px">${["arany","ezust","bronz"].map((o,l)=>`<div style="text-align:center;font-size:26px;font-weight:800"><img src="${this.img("erem_"+o+".webp")}" style="height:118px;display:block;opacity:${a(l+1)?1:.35}" alt="">${a(l+1)}</div>`).join("")}</div>${s.length?`<table>${s.map(o=>`<tr><td><img class="mm" src="${this.img("erem_"+["arany","ezust","bronz"][e.med[o.i]-1]+".webp")}" alt=""></td><td>${o.i+1}. ${si(o.n)}</td><td class="n">${e.best[o.i]?rs(e.best[o.i].t):""}</td></tr>`).join("")}</table>`:`<p style="font-size:18px;text-align:center">${k("Érem az első három helyért jár.")}</p>`}`}this.show(`<div class="scr sh"><div class="pan" style="--w:800px"><h2>${k("Ranglista")}</h2><div class="bd"><div class="seg" style="margin-bottom:14px">${i("cup","Balatoni Kupa")}${i("rec","Pályacsúcsok")}${i("med","Érmeim")}</div>${n}</div><div class="ft"><button class="btn na" data-a="home">‹ ${k("Vissza")}</button></div></div></div>`)}async cert(){this.mode="cert";let t=this.res;if(!t)return;this.show(`<div class="scr cert"><p style="font-size:20px;font-weight:800">${k("Az oklevél készül…")}</p></div>`);let e=await this.im(this.img("oklevel.webp")),i=t.pl<=3?await this.im(this.img("erem_"+["arany","ezust","bronz"][t.pl-1]+".webp")):null,s=(this.cc=Up({bg:e,medal:i,logo:this.logo,face:this.env.arc&&this.env.arc.img,name:this.st.d.name||k("Játékos"),pl:t.pl,nb:t.r.nb,place:this.P,t:t.t,lv:this.set.lv,pen:t.r.pen})).toDataURL("image/jpeg",.92);this.cu=s,this.show(`<div class="scr cert"><img class="ck" src="${s}" alt="${k("Oklevél")}"><div class="ft"><button class="btn go" data-a="cpng">${Le.le} ${k("Letöltés")}</button><button class="btn na" data-a="cpdf">${Le.le} PDF</button><button class="btn na" data-a="cprn">${Le.nyomt} ${k("Nyomtatás")}</button><button class="btn na" data-a="cback">${k("Bezárás")}</button></div></div>`)}elo(){return/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/i.test(location.hostname)?(this.say(k("Ebben az előnézetben nem lehet letölteni és nyomtatni. A weboldalon ez a gomb működik."),"",5),!0):!1}dl(t,e){let i=URL.createObjectURL(t),n=document.createElement("a");n.href=i,n.download=e,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(i),8e3)}cname(t){return"Zephyr-regatta-oklevel-"+(this.st.d.name||"jatekos").normalize("NFD").replace(/[^\w]+/g,"")+"."+t}print(){let t=document.createElement("style");t.id="rg3prn",t.textContent="@media screen{#rg3pi{display:none}}@media print{@page{size:A4 landscape;margin:8mm}html,body{background:#fff!important;margin:0!important;height:auto!important;overflow:visible!important}body>*{display:none!important}#rg3pi{display:block!important;position:static!important;width:100%!important;height:auto!important;max-height:190mm;object-fit:contain}}";let e=new Image;e.id="rg3pi",e.onload=()=>{document.head.appendChild(t),document.body.appendChild(e);let i=()=>{t.remove(),e.remove(),removeEventListener("afterprint",i)};addEventListener("afterprint",i),setTimeout(()=>{try{window.print()}catch{}setTimeout(i,6e4)},60)},e.src=this.cu}act(t,e){switch(e=e||{},this.snd.click(),t){case"go":if(!this.st.d.name&&!this.asked){this.asked=!0,this.prof("go");return}this.go(this.P);break;case"pl":this.go(nn[+e.i]);break;case"sel":this.sel();break;case"psel":this.sel();break;case"home":this.title(!1);break;case"set":this.setts("title");break;case"pset":this.setts("pause");break;case"prof":this.prof();break;case"foto":this.env.arc.editor(()=>{let i=this.$("input.nmv");i&&(this.st.d.name=i.value.trim().slice(0,22)),this.prof(this.pnext)});break;case"profok":{let i=this.$("input.nmv");this.st.d.name=(i?i.value:"").trim().slice(0,22),this.st.save(),document.activeElement&&document.activeElement.blur(),this.host.focus&&this.host.focus(),this.pnext==="go"?this.go(this.P):this.title(!1);break}case"trk":this.set.trk=e.k,this.set.mus=1,this.set.mv>.02||(this.set.mv=.5),this.st.save(),this.snd.opt(),this.sIco(),this.reBox();break;case"snd":this.sndP(this.mode==="pause"?"pause":"title");break;case"sndok":this.sndB==="pause"?this.act("res"):this.title(!1);break;case"opt":{let i=e.v;if(this.set[e.k]=e.k==="n"||e.k==="help"||e.k==="snd"||e.k==="mus"?+i:i,e.k==="snd"&&+i&&!(this.set.sv>.02)&&(this.set.sv=.7),e.k==="mus"&&+i&&!(this.set.mv>.02)&&(this.set.mv=.5),this.st.save(),this.snd.opt(),e.k==="snd"||e.k==="mus"){this.sIco(),this.reBox();break}(e.k==="q"||e.k==="n"||e.k==="lv")&&(this.dirty=e.k==="q"?2:Math.max(this.dirty||0,1));let n=this.$(".bd"),s=n.scrollTop;this.setts(this.setBack),this.$(".scr").classList.add("on"),this.$(".bd").scrollTop=s;break}case"setok":this.setBack==="pause"?(this.dirty=0,this.pauseBack()):this.title(!1);break;case"start":this.start();break;case"res":this.resume();break;case"again":this.go(this.P);break;case"next":this.P.i<nn.length-1?this.go(nn[this.P.i+1]):this.sel();break;case"rules":this.rules("title");break;case"prules":this.rules("pause");break;case"rback":this.rback==="pause"?this.pauseBack():this.title(!1);break;case"reps":this.reps();break;case"play":this.shelf.get(+e.i).then(i=>i?this.watch(i,{back:"reps"}):this.reps());break;case"rdel":{let i=this.$(`[data-a="rdel"][data-i="${e.i}"]`);i&&!i.dataset.ok?(i.dataset.ok=1,i.classList.add("del"),i.innerHTML=k("Törlöd?"),setTimeout(()=>{i.isConnected&&(delete i.dataset.ok,i.classList.remove("del"),i.innerHTML=Le.kuka)},3500)):this.shelf.del(+e.i).then(()=>this.reps(!0));break}case"rlast":this.last&&this.watch(this.last.rec,{back:"res",t:e.t==null?null:+e.t,cam:e.t==null?null:"kov"});break;case"rank":this.rank("cup");break;case"rtab":this.rank(e.v),this.$(".scr").classList.add("on");break;case"cert":this.cert();break;case"award":this.award?this.award():this.cert();break;case"cback":this.results();break;case"cpng":if(this.elo())return;this.cc.toBlob(i=>this.dl(i,this.cname("png")),"image/png");break;case"cpdf":if(this.elo())return;this.dl(Fp(this.cc),this.cname("pdf"));break;case"cprn":if(this.elo())return;this.print();break;case"tour":this.tour(+e.i);break}}pauseBack(){this.mode="race",this.pause()}async go(t){if(this.busy)return;this.busy=!0,this.res=null;let e=this.show(`<div class="scr sh on"><div class="load" style="bottom:46%">${k("A pálya előkészítése…")}<div><b style="width:60%"></b></div></div></div>`);this.hudOn(!1),this.mode="wait",await new Promise(i=>setTimeout(i,40)),this.set.q==="auto"&&this.fps.bad&&this.q>0&&(this.st.d.aq=this.q-1,this.st.save(),this.dirty=2,this.fps.bad=0);try{if(this.dirty===2){this.fps.s=1,this.fps.cap=9,this.fps.lo=this.fps.hi=0,this.dropRace(),this.E.free();let i=this.cv.cloneNode();this.cv.replaceWith(i),this.cv=i,this.hid=null,this.dirty=0,await this.load2(t)}else await this.setPlace(t);this.dirty=0,this.seedK=(this.seedK||0)+1,this.newRace(!1),this.E.light(this.hr(),this.sky(),this.t,!0),this.warm(),this.brief()}catch(i){console.error(i),this.fail(i)}this.busy=!1}warm(){let t=this.mode,e=this.busy;this.mode="brief",this.busy=!1;let i=this.mk.am2,n=i.visible;try{this.E.gl.compile(this.E.sc,this.E.cam),this.draw(),i.visible=!0,this.E.render()}catch(s){console.warn(s)}i.visible=n,this.mode=t,this.busy=e}pickQ(){if(this.set.q!=="auto")return+this.set.q;let e=Vp()&&Ga()?1:(navigator.hardwareConcurrency||4)>=8?3:2;return this.st.d.aq!=null&&(e=Math.min(e,this.st.d.aq)),e}async load2(t){let e=this.q=this.pickQ();this.E=new za(this.cv,e),this.el.classList.toggle("lite",!!this.E.Q.lite),this.bindCv();let[i,n]=await Promise.all([this.tex("tavol.webp"),this.tex("tavol_n.webp")]);this.E.shore.setFar({day:i,night:n,w:1672,h:272},Hp),await this.setPlace(t)}async reps(t){this.mode="rank";let e=t&&this.$(".bd")?this.$(".bd").scrollTop:0;t||this.show(`<div class="scr sh"><div class="load" style="bottom:46%">${k("A felvételek betöltése…")}</div></div>`);let i=await this.shelf.list();if(this.mode!=="rank"||!t&&!this.$(".load"))return;let n=["jan.","febr.","márc.","ápr.","máj.","jún.","júl.","aug.","szept.","okt.","nov.","dec."],s=a=>(a=new Date(a),`${k(n[a.getMonth()])} ${a.getDate()}. ${a.getHours()}:${String(a.getMinutes()).padStart(2,"0")}`);this.show(`<div class="scr sh"><div class="pan" style="--w:820px"><h2>${k("Visszanézés")}<small class="hidem">${k("az utolsó 30 futamod ezen a készüléken")}</small></h2><div class="bd"><div class="rrs">${i.length?i.map(a=>{let o=nn[a.p];return`<div class="rr"><button class="ri" data-a="play" data-i="${a.id}" aria-label="${k("Megnézem")}">${this.thumb(o)}<i>${Le.play}</i></button><div class="rt"><b>${o.i+1}. ${si(o.n)}</b><span>${a.pl?`${a.pl<=3?`<img src="${this.img("erem_"+["arany","ezust","bronz"][a.pl-1]+".webp")}" alt="">`:""}${a.pl}. ${k("hely")} · ${rs(a.t)}`:k("nem ért be")}</span><small>${s(a.d)} · ${a.nb} ${k("hajó")} · ${k(a.lv==="v"?"Versenyző szint":"Szabadidős szint")}</small></div><button class="btn go sm" data-a="play" data-i="${a.id}">${Le.play} ${k("Megnézem")}</button><button class="rx" data-a="rdel" data-i="${a.id}" aria-label="${k("Törlés")}">${Le.kuka}</button></div>`}).join(""):`<p style="font-size:18px;text-align:center;padding:18px 0">${k("Még nincs felvétel. Minden befejezett futamod magától ide kerül, és bármikor visszanézheted.")}</p>`}</div></div><div class="ft"><button class="btn na" data-a="home">‹ ${k("Vissza")}</button></div></div></div>`),t&&(this.$(".scr").classList.add("on"),this.$(".bd").scrollTop=e)}async watch(t,e){if(this.busy||!t)return;this.busy=!0;let i=this.P;this.show(`<div class="scr sh on"><div class="load" style="bottom:46%">${k("A felvétel előkészítése…")}<div><b style="width:60%"></b></div></div></div>`),this.hudOn(!1),this.mode="wait",await new Promise(n=>setTimeout(n,40));try{await this.setPlace(nn[t.h.p]),this.newRace(!1,t.h);let n=this.race,s=this.rp=new Rc(t,n);s.tod=t.h.tod,s.nm=t.h.nm,s.back=e.back,s.P0=i;let a=e.t==null?Math.max(s.t0,-13):e.t;s.t=a,s.apply(0),this.E.light(this.hr(),this.sky(),this.vt,!0),this.hz0=this.cam.hgt,this.dir=new Va(this.cam.hgt),this.dir.set(e.cam||"tv"),this.busy=!1,this.follow(n.boats.findIndex(o=>o.me)),this.mode="vissza",this.warm(),this.show(""),this.el.classList.add("vissza"),this.el.classList.toggle("vtv",this.dir.m!=="kov"),this.hudOn(!0),this.big(null),this.seek(a),s.on=!0,this.t0=this.vt,this.fps.a=[],this.snd.start(),this.rpUi(!0)}catch(n){console.error(n),this.rp=null,this.fail(n)}this.busy=!1}unwatch(){let t=this.rp;if(!t)return;this.rp=null,this.cam.hgt=this.hz0,this.knob(),this.el.classList.remove("vissza","vtv"),this.fl.spn.n=this.E.Q.sims,this.hudOn(!1),this.P=t.P0;let e=this.race;e.me=this.me=e.boats.find(i=>i.me),t.back==="res"?this.results():this.reps()}follow(t){let e=this.race;this.me=e.me=e.boats[t],this.cam.yaw=this.me.h,this.cam.sd=this.me.side,this.cam.mh=null,this.dir.cut(),this._sv=null,this.hail=null,this.nx=-1,this.rp&&this.rpUi(!0)}seek(t){this.rp.seek(t,this),this.cam.yaw=this.me.h,this.cam.mh=null,this.cam.sd=this.me.side,this.dir.cut(),this._sv=null,this.E.gust(this.race.W,this.race.C.box,0,!0),this.bigEl.classList.add("hide"),this.msgEl.innerHTML="",this.rpUi()}rpUi(t){let e=this.rp,i=this.rh;if(!e)return;let n=V((e.t-e.t0)/(e.t1-e.t0),0,1);if(Xn(i.ct,(e.t<0?"−":"")+Zs(Math.abs(e.t))),!e.drag){let c=Math.round(n*1e3);i.r._v!==c&&(i.r._v=c,i.r.value=c,i.r.style.setProperty("--p",c/10+"%"))}let s=e.on?"all":e.end?"ujra":"play";if(i.pp._k!==s&&(i.pp._k=s,i.pp.innerHTML=Le[s]),!t)return;Xn(i.tt,Zs(e.t1)),i.sp.forEach(c=>c.classList.toggle("on",+c.dataset.v===e.sp)),Xn(i.s1,e.sp===.5?"½×":e.sp+"×"),i.cm.forEach(c=>{let h=c.dataset.v===this.dir.m;c.classList.toggle("on",h),h&&Xn(i.c1,c.textContent)});let a=this.me;i.fo.firstChild.style.background=a.look.c,Xn(i.fo.lastChild,a.me&&e.nm||a.n);let o=c=>((c-e.t0)/(e.t1-e.t0)*100).toFixed(2)+"%",l=this.race.C.route;i.mk.innerHTML=`<i class="r" style="left:${o(0)}" data-h="rgo" data-t="-4" data-n="R" title="${k("Rajt")}"></i>`+e.r.E.map(c=>{if(c.b!==a.i&&!(c.k==="foul"&&c.o===a.i))return"";if(c.k==="round"){let h=l[c.l-1];return`<i style="left:${o(c.t)}" data-h="rgo" data-t="${c.t-6}" data-n="${h.gate?"K":h.m.n}"></i>`}return c.k==="foul"&&c.b===a.i?`<i class="f" style="left:${o(c.t)}" data-h="rgo" data-t="${c.t-6}" data-n="!" title="${k(Yi[c.r][0])}"></i>`:c.k==="finish"?`<i class="c" style="left:${o(c.t)}" data-h="rgo" data-t="${c.t-8}" data-n="C"></i>`:""}).join("")}rpBtn(t,e){let i=this.rp;if(i){switch(t){case"rplay":i.end||i.t>=i.t1-.05?(this.seek(Math.max(i.t0,-13)),i.on=!0):i.on=!i.on,this.rpUi();break;case"rback":this.seek(i.t-10);break;case"rfwd":this.seek(i.t+10);break;case"rgo":this.seek(+e.t),i.on=!0,this.rpUi();break;case"rsp":i.sp=+e.v,this.fl.spn.n=i.sp>1?Math.max(1,Math.ceil(this.E.Q.sims/i.sp)):this.E.Q.sims,this.rpUi(!0);break;case"rsp1":this.rpBtn("rsp",{v:{.5:1,1:2,2:4,4:.5}[i.sp]});break;case"rcam":e.v==="kor"&&this.dir.m!=="kor"&&(this.dir.a=2.4,this.dir.p=.22,this.dir.it=9),this.dir.hz[this.dir.m]=this.cam.hgt,this.dir.set(e.v),this.cam.hgt=this.dir.hz[e.v],this.knob(),this.cam.off=this.cam.pit=0,this.cam.yaw=this.me.h,this.el.classList.toggle("vtv",e.v!=="kov"),this.rpUi(!0);break;case"rcam1":this.rpBtn("rcam",{v:{tv:"kov",kov:"kor",kor:"palya",palya:"tv"}[this.dir.m]});break;case"rprev":case"rnext":{let n=this.race.ord,s=n.indexOf(this.me);this.follow(n[(s+(t==="rnext"?1:n.length-1))%n.length].i);break}case"rclose":this.unwatch();break}this.snd.click()}}rpEv(t){let e=this.race,i=this.me,n=t.b==null?null:e.boats[t.b],s=t.o>=0?e.boats[t.o]:null,a=h=>h.me&&this.rp.nm||h.n,o=n===i||s===i,l=this.rp.sp<=2,c=n&&Vt(n.x-i.x,n.z-i.z)<90;switch(t.k){case"start":this.big(k("RAJT!"),"",1),clearTimeout(this.bgT),this.bgT=setTimeout(()=>this.big(null),1500),l&&this.snd.horn(1);break;case"ocs":this.say(a(n)+": "+k("korai rajt, vissza kell mennie."),n===i?"r":"",3);break;case"round":{let h=e.C.route[t.l-1];n===i&&(this.snd.ding(),this.say(h.gate?k("Kapu teljesítve!"):h.m.n+". "+k("bója megkerülve!"),"g",2.2,a(n)+" · "+n.pl+". "+k("hely")));break}case"foul":(o||c)&&(this.say(`${a(n)}: ${t.r}. ${k(Yi[t.r][0])}`,n===i?"r":"",4.2,s?k("vele szemben:")+" "+a(s):k(Yi[t.r][1])),l&&this.snd.whistle());break;case"penDone":n===i&&this.say(k(t.l?"Egy forduló megvan, még hátravan":"Büntetés letudva!")+(t.l?": "+t.l:""),"g",2.4);break;case"wrong":n===i&&this.say(k("Rossz oldalról mentél el a bója mellett!"),"r",3.4);break;case"bump":o&&(this.snd.bump(V(t.f/5,.25,1)),this.shake=V(t.f*.05,.04,.22),this.say(k("Koccanás!"),"",1.6,a(n===i?s:n)));break;case"markHit":n===i&&this.snd.bump(.3);break;case"rcHit":n===i&&this.snd.bump(.6);break;case"finish":this.say(`${a(n)}: ${t.pl}. ${k("hely")}`,n===i?"g":"",2.8,k("Befutó!")),l&&(n===i||t.pl===1)&&this.snd.horn(.8);break}}buildHud(){let t=e=>`background-image:url('${this.img("g_"+e+".webp")}')`;this.hud.innerHTML=`<div class="pos gls"><div class="p1"><span class="pl">–</span><span class="pn"></span><span class="tm">0:00</span></div><div class="nx"><i>1</i><span></span></div><div class="pb"></div></div><div class="lst gls"></div><div class="wind pe" data-h="mapt"><img src="${this.img("muszer.webp")}" alt=""><canvas width="400" height="400"></canvas></div><div class="wtx gls"><div class="w1"><span></span><small></small></div><div class="w2"><div><b>0</b>${k("szél")}<span class="hidem">, ${k("csomó")}</span></div><div><b>0</b>${k("sebesség")}</div></div></div><div class="map gls"><canvas width="408" height="380"></canvas></div><button class="rb pz" data-h="pause" aria-label="${k("Szünet")}" style="${t("szunet")}"></button><button class="rb sn" data-h="snd" aria-label="${k("Hang és zene")}" style="${t("hang")}"></button><button class="rb bl" data-h="L" aria-label="${k("Balra")}" style="${t("bal")}"></button><button class="rb br" data-h="R" aria-label="${k("Jobbra")}" style="${t("jobb")}"></button><div class="mid"><button class="rb" data-h="tack" aria-label="${k("Forduló")}" style="${t("fordulo")}"><span>${k("Forduló")}</span></button><button class="rb hide" data-h="spin" aria-label="${k("Spinakker")}" style="${t("spinakker")}"><span>${k("Spinakker")}</span></button><button class="rb hide pen" data-h="pen" aria-label="360°" style="${t("kor")}"><span>360°</span></button></div><div class="cam gls pe"><img src="${this.img("g_nezet.webp")}" alt=""><div class="tr" role="slider" aria-label="${k("Nézet magassága")}"><div class="kn"></div></div></div><div class="camn gls"></div><div class="rpb gls pe"><div class="r1"><b class="ct">0:00</b><div class="tl"><input type="range" min="0" max="1000" step="1" value="0" aria-label="${k("Idő")}"><div class="mk"></div></div><b class="tt">0:00</b></div><div class="r2"><div class="g gp"><button data-h="rback" aria-label="${k("10 másodperccel vissza")}">${Le.hatra}<span>10</span></button><button class="pp" data-h="rplay" aria-label="${k("Lejátszás, megállítás")}"></button><button data-h="rfwd" aria-label="${k("10 másodperccel előre")}"><span>10</span>${Le.elore}</button></div><div class="g gs">${[.5,1,2,4].map(e=>`<button data-h="rsp" data-v="${e}">${e===.5?"½":e}×</button>`).join("")}</div><button class="g s1" data-h="rsp1" aria-label="${k("Sebesség")}">1×</button><div class="g gf"><button data-h="rprev" aria-label="${k("Előző hajó")}">${Le.bal}</button><div class="fo"><i></i><span></span></div><button data-h="rnext" aria-label="${k("Következő hajó")}">${Le.jobb}</button></div><div class="g gc">${[["tv","Közvetítés"],["kov","Hajó mögött"],["kor","Körbe"],["palya","Egész pálya"]].map(([e,i])=>`<button data-h="rcam" data-v="${e}">${k(i)}</button>`).join("")}</div><button class="g c1" data-h="rcam1" aria-label="${k("Kameraállás")}"></button><button class="g rc" data-h="rclose">${k("Bezárás")}</button></div></div>`;{let e=a=>this.$(".rpb "+a),i=e("input"),n=this.rh={ct:e(".ct"),tt:e(".tt"),r:i,mk:e(".mk"),pp:e(".pp"),sp:[...this.el.querySelectorAll('[data-h="rsp"]')],s1:e(".s1"),c1:e(".c1"),cm:[...this.el.querySelectorAll('[data-h="rcam"]')],fo:e(".fo")};i.addEventListener("input",()=>{let a=this.rp;a&&(a.drag||(a.drag=1,a.was=a.on,a.on=!1),a.want=H(a.t0,a.t1,i.value/1e3),i.style.setProperty("--p",i.value/10+"%"))});let s=()=>{let a=this.rp;!a||!a.drag||(a.drag=0,a.want!=null&&(this.seek(a.want),a.want=null),a.on=a.was&&a.t<a.t1-.1,this.rpUi(),i.blur(),this.host.focus&&this.host.focus({preventScroll:!0}))};i.addEventListener("change",s),["pointerup","touchend"].forEach(a=>i.addEventListener(a,()=>setTimeout(s,0))),["keydown","keyup"].forEach(a=>i.addEventListener(a,o=>o.stopPropagation())),["touchstart","touchmove"].forEach(a=>i.addEventListener(a,o=>o.stopPropagation(),{passive:!0}))}this.h={pl:this.$(".pos .pl"),pn:this.$(".pos .pn"),tm:this.$(".pos .tm"),nx:this.$(".pos .nx i"),nt:this.$(".pos .nx span"),pb:this.$(".pb"),ls:this.$(".lst"),w:this.$(".wind canvas"),wt:this.$(".wtx"),kn:this.$(".cam .kn"),cn:this.$(".camn"),sp:this.$('[data-h="spin"]'),pe:this.$('[data-h="pen"]'),tk:this.$('[data-h="tack"]')},this.mapc=this.$(".map canvas"),this.knob(),this.tag=document.createElement("div"),this.tag.className="tag",this.tag.innerHTML='<b><i>1</i></b><em class="ar"></em><span></span>',this.sel1=document.createElement("div"),this.sel1.className="sel",this.tags.append(this.tag,this.sel1),this.tags.style.display="none",this.nmE=Array.from({length:5},()=>{let e=document.createElement("div");return e.className="nm",e.innerHTML="<i></i><span></span>",this.tags.appendChild(e),e}),this.hailE=document.createElement("div"),this.hailE.className="nm hail",this.hailE.style.display="none",this.tags.appendChild(this.hailE),this.mkE=Array.from({length:8},()=>{let e=document.createElement("div");return e.className="mkl",e.style.display="none",this.tags.appendChild(e),e})}buildList(){this.h.ls.innerHTML=this.race.boats.map(()=>"<div><u></u><i></i><span></span><em></em></div>").join(""),this.h.pb.innerHTML=this.race.C.route.map(()=>"<b></b>").join("")}hudOn(t){this.hud.classList.toggle("off",!t),this.tags.style.display=t?"":"none",t||(this.msgEl.innerHTML="",this.bigEl.classList.add("hide"),this.btn={})}knob(){this.h.kn.style.top=`calc(16px + ${(1-this.cam.hgt)*100}% - ${(1-this.cam.hgt)*32}px)`}setH(t){if(this.cam.hgt=V(t,0,1),this.knob(),this.rp)return;this.set.hgt=+this.cam.hgt.toFixed(3);let e=this.cam.hgt<.12?"Fedélzet":this.cam.hgt<.42?"Hajó mögött":this.cam.hgt<.78?"Távolabbról":"Egész pálya";this.h.cn.textContent=k("Nézet")+": "+k(e),this.h.cn.classList.add("on"),clearTimeout(this.cnT),this.cnT=setTimeout(()=>{this.h.cn.classList.remove("on"),this.st.save()},1100)}say(t,e,i,n){let s=document.createElement("div");for(s.className="gls "+(e||""),s.innerHTML=si(t)+(n?`<small>${si(n)}</small>`:""),this.msgEl.appendChild(s);this.msgEl.children.length>(Ga()?2:3);)this.msgEl.firstChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),380)},(i||3)*1e3)}big(t,e,i){let n=this.bigEl;if(t==null){n.classList.add("hide");return}n.className="big"+(i?" go":""),n.innerHTML=(e?`<small>${si(e)}</small>`:"")+si(t)}bindCv(){let t=this.cv,e=this.ptr=new Map;t.addEventListener("pointerdown",n=>{e.set(n.pointerId,[n.clientX,n.clientY]);try{t.setPointerCapture(n.pointerId)}catch{}this.pin=null,n.preventDefault(),this.host.focus&&this.host.focus({preventScroll:!0})}),t.addEventListener("pointermove",n=>{let s=e.get(n.pointerId);if(s){if(e.size===1&&this.mode==="vissza"){let a=n.clientX-s[0],o=n.clientY-s[1];s[2]=(s[2]||0)+Math.abs(a)+Math.abs(o),s[2]>7&&this.turnCam(a,o)}if(e.size===1&&(this.mode==="race"||this.mode==="vissza"&&this.dir.m==="kov")&&(this.cam.off=V(this.cam.off-(n.clientX-s[0])*.006,-Math.PI,Math.PI),this.cam.pit=V(this.cam.pit+(n.clientY-s[1])*.0022,-.3,.45),this.cam.offT=this.t),s[0]=n.clientX,s[1]=n.clientY,e.size===2){let[a,o]=[...e.values()],l=Math.hypot(a[0]-o[0],a[1]-o[1]);this.pin&&this.setH(this.cam.hgt-(l-this.pin)*.0032),this.pin=l}}});let i=n=>{let s=e.get(n.pointerId);s&&n.type==="pointerup"&&this.mode==="vissza"&&!(s[2]>7)&&e.size===1&&this.pick(n.clientX,n.clientY),e.delete(n.pointerId),this.pin=null};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("wheel",n=>{(this.mode==="race"||this.mode==="vissza")&&this.setH(this.cam.hgt+V(n.deltaY,-60,60)*9e-4),n.preventDefault()},{passive:!1}),["touchstart","touchmove"].forEach(n=>t.addEventListener(n,s=>s.cancelable&&s.preventDefault(),{passive:!1}))}bind(){this.bindCv();let t=this.el;this.scr.addEventListener("click",s=>{let a=s.target.closest("[data-a]");a&&(s.stopPropagation(),this.act(a.dataset.a,a.dataset))}),["touchstart","touchmove","pointerdown","pointermove","wheel"].forEach(s=>this.scr.addEventListener(s,a=>a.stopPropagation(),{passive:!0})),this.hud.addEventListener("pointerdown",s=>{let a=s.target.closest("[data-h]");if(!a)return;s.preventDefault();let o=a.dataset.h;try{a.setPointerCapture(s.pointerId)}catch{}if(this.snd.wake(),this.mode==="vissza"&&o[0]==="r"){this.rpBtn(o,a.dataset);return}o==="L"||o==="R"?(this.btn[o]=1,a.classList.add("on"),this.auto=null):o==="tack"?this.tack():o==="spin"?this.spinT():o==="pen"?this.penT():o==="pause"?this.pause():o==="snd"?this.mode==="race"&&(this.mode="pause",this.hudOn(!1),this.sndP("pause")):o==="mapt"&&this.$(".map").classList.toggle("hide")});let e=s=>{let a=s.target.closest&&s.target.closest("[data-h]");a&&(a.dataset.h==="L"||a.dataset.h==="R")&&(this.btn[a.dataset.h]=0,a.classList.remove("on"))};this.hud.addEventListener("pointerup",e),this.hud.addEventListener("pointercancel",e),this.hud.addEventListener("lostpointercapture",e),this.hud.addEventListener("contextmenu",s=>s.preventDefault());let i=this.$(".cam .tr"),n=s=>{let a=i.getBoundingClientRect();this.setH(1-(s.clientY-a.top-16)/(a.height-32))};i.addEventListener("pointerdown",s=>{this._cd=1;try{i.setPointerCapture(s.pointerId)}catch{}n(s),s.preventDefault(),s.stopPropagation()}),i.addEventListener("pointermove",s=>{this._cd&&n(s)}),["pointerup","pointercancel"].forEach(s=>i.addEventListener(s,()=>{this._cd=0})),this.hud.addEventListener("wheel",s=>{(this.mode==="race"||this.mode==="vissza")&&this.setH(this.cam.hgt+V(s.deltaY,-60,60)*9e-4)},{passive:!0}),this.h.ls.addEventListener("click",s=>{let a=s.target.closest("div");this.mode==="vissza"&&a&&a._b&&this.follow(a._b.i)}),this.vis=()=>{document.hidden&&this.mode==="race"&&this.pause(),document.hidden&&this.rp&&this.rp.on&&(this.rp.on=!1,this.rpUi()),document.hidden?this.snd.quiet():this.snd.again(this.mode==="race"||this.mode==="pause"||this.mode==="vissza")},document.addEventListener("visibilitychange",this.vis)}key(t,e){let i=t.length===1?t.toLowerCase():t;if(this.mode==="vissza"&&e&&i.startsWith("Arrow")){i==="ArrowLeft"||i==="ArrowRight"?this.seek(this.rp.t+(i==="ArrowLeft"?-5:5)):this.setH(this.cam.hgt+(i==="ArrowUp"?.07:-.07));return}if(i==="ArrowLeft"||i==="a")this.keys.L=e,e&&(this.auto=null);else if(i==="ArrowRight"||i==="d")this.keys.R=e,e&&(this.auto=null);else if(i==="ArrowDown")this.keys.E=e;else if(e&&this.mode==="vissza")i===" "||i==="p"?this.rpBtn("rplay"):i==="ArrowUp"||i==="PageUp"||i==="+"?this.setH(this.cam.hgt+.07):i==="PageDown"||i==="-"?this.setH(this.cam.hgt-.07):i>="1"&&i<="4"?this.rpBtn("rsp",{v:[.5,1,2,4][i-1]}):i==="c"?this.rpBtn("rcam",{v:{tv:"kov",kov:"kor",kor:"palya",palya:"tv"}[this.dir.m]}):i==="m"&&this.$(".map").classList.toggle("hide");else if(e)if(this.mode==="race")i===" "?this.tack():i==="s"?this.spinT():i==="x"?this.penT():i==="p"?this.pause():i==="ArrowUp"||i==="PageUp"||i==="+"?this.setH(this.cam.hgt+.07):i==="PageDown"||i==="-"?this.setH(this.cam.hgt-.07):i==="c"?this.setH(this.cam.hgt<.12?.3:this.cam.hgt<.42?.6:this.cam.hgt<.78?1:0):i==="m"?this.$(".map").classList.toggle("hide"):i==="h"&&(this.set.snd=this.set.snd?0:1,this.st.save(),this.snd.opt(),this.sIco(),this.say(k(this.set.snd?"Hangok bekapcsolva":"Hangok kikapcsolva"),"",1.6));else if(this.mode==="pause"&&i==="p")this.act("res");else if(this.mode==="tour"&&(i==="Enter"||i===" ")){let n=this.$(".tour .btn.go");n&&n.click()}else this.mode==="brief"&&(i==="Enter"||i===" ")?this.act("start"):this.mode==="title"&&i==="Enter"&&this.act("go")}tack(){let t=this.me;if(this.mode!=="race"||t.fin)return;let e=Math.abs(t.twa);if(e<95*K)this.auto={h:t.twd+t.side*Se,k:"t"};else{let i=Math.max(e,142*K);this.auto={h:t.twd+t.side*i,k:"g",s:t.side}}this.snd.click()}spinT(){let t=this.me;if(Math.abs(t.twa)<70*K&&t.spT<.5){this.say(k("Spinakkert csak raumban és hátszélben lehet húzni."),"",2.6);return}this.inp.spin=!(t.spT>.5),this.spMan=this.t}penT(){let t=this.me;if(!t.pen||this.mode!=="race")return;let e=Math.abs(t.twa)<95*K?t.twa>0?-1:1:t.twa>0?1:-1;this.auto={spin:e,n:t.pen,w:0},this.snd.click()}freeTurn(t){let e=this.me,i=this.race,n=5.6,s=e.x+Math.cos(e.h)*n*t+Nt(e.h)*2,a=e.z+Math.sin(e.h)*n*t+Ot(e.h)*2,o=99;for(let l of i.obst)o=Math.min(o,Vt(l.x-s,l.z-a)-11.5);for(let l of i.cb)o=Math.min(o,Vt(l.x-s,l.z-a)-16);for(let l of i.boats)if(l!==e&&!l.gone)for(let c=0;c<6;c+=1.5)o=Math.min(o,Vt(l.x+Nt(l.h)*l.v*c-s,l.z+Ot(l.h)*l.v*c-a)-13.5);return o}steer(t){let e=this.me,i=this.keys.L||this.btn.L?1:0,s=(this.keys.R||this.btn.R?1:0)-i;this.hold=s?(this.hold||0)+t:0,s&&(s*=H(.55,1,V(this.hold/.32,0,1)));let a=this.auto;if(a&&!s)if(a.spin){if(!a.go){let o=this.freeTurn(a.spin),l=this.freeTurn(-a.spin);if(o>0||a.w>6)a.go=1;else if(l>0)a.spin=-a.spin,a.go=1;else{a.w+=t,a.m||(a.m=1,this.say(k("Előbb szabad vízre megyünk, aztán fordulunk."),"",2.4));let c=Dt(this.race.nav(e).rec-e.h);s=V(c*2-e.w*.85,-1,1)}a.go&&(e.acc=0)}a.go&&(s=a.spin,e.spin=a.spin),e.pen<a.n&&(this.auto=null,e.spin=0)}else{let o=Dt(a.h-e.h);s=V(o*2.6-e.w*.85,-1,1),Math.abs(o)<3*K&&Math.abs(e.w)<.12&&(this.auto=null)}else a||(e.spin=e.pen&&Math.abs(e.acc)>1.2?Math.sign(e.acc):0);s&&!a&&(e.spin=e.pen&&Math.abs(e.acc)>1.2?Math.sign(e.acc):0),this.inp.rud=s,this.inp.ease=this.keys.E?1:0,this.inp.spin!=null&&this.t-(this.spMan||0)>9&&(this.inp.spin=null)}step(t,e){if(!this.ready||this.busy)return;{let s=this._n0&&e?Math.min(.1,(e-this._n0)/1e3):t;this._n0=e,s>.09&&(this._sd=0,this._er=0),this._sd=this._sd?this._sd+(s-this._sd)*.12:s,this._er=(this._er||0)+s-this._sd;let a=V(this._er*.15,-.004,.004);t=V(this._sd+a,.002,.05),this._er-=a}this._dt=t,this.t+=t;let i=this.race;if(!i)return;let n=this.mode==="race";if(n){this.steer(t);let s=t>.026?2:1;for(let a=0;a<s;a++)i.step(t/s,this.inp);this.vt+=t,this.rec&&this.rec.add(i),this.events(),this.flow(t)}else if(this.mode==="vissza"&&this.rp){let s=this.rp;if(s.want!=null){let o=s.want;s.want=null,this.seek(o)}let a=s.step(t);this.vt+=s.sdt;for(let o of a)this.rpEv(o);this._ru=(this._ru||0)+1,(this._ru%5===0||s.end!==this._re)&&(this._re=s.end,this.rpUi())}else(this.mode==="brief"||this.mode==="title"||this.mode==="done"||this.mode==="award")&&(this.vt+=t);(n||this.rp&&this.rp.on&&this.rp.sp<=2)&&this.sndEv(),this.snd.frame(t,this,n)}sndEv(){let t=this.me,e=this._sv&&this._sv.b===t?this._sv:this._sv={b:t,t:t.tackT,g:t.gybeT,s:t.spT>.5};t.tackT!==e.t&&(e.t=t.tackT,this.snd.winch(.3)),t.gybeT!==e.g&&(e.g=t.gybeT,this.snd.boom(),this.snd.winch(.24));let i=t.spT>.5;i!==e.s&&(e.s=i,this.snd.spin(i))}flow(t){let e=this.race,i=this.me;if(e.t<0){let n=Math.ceil(-e.t);n!==this.lastC&&(this.lastC=n,n<=10?(this.big(n,k("Rajtig")),this.snd.beep(n<=5)):(n===20||n===15)&&this.say(n+" "+k("másodperc a rajtig"),"",1.8))}i.fin&&!this.finT0&&(this.finT0=this.t),i.fin&&this.t-this.finT0>4.2&&(this.finT0=0,this.results()),i.fin||(this.finT0=0),e.first&&!i.fin&&e.t>e.first+240&&(this.say(k("Lejárt az időkorlát."),"r",3),this.results())}events(){let t=this.race,e=this.me;if(this.rec)for(let i of t.ev)this.rec.ev(i);for(let i of t.ev)switch(i.k){case"start":this.big(k("RAJT!"),"",1),setTimeout(()=>this.big(null),1500),this.snd.horn(1);break;case"ocs":i.b.me&&(this.say(k("Korai rajt!"),"r",5,k("Menj vissza teljesen a rajtvonal mögé, és rajtolj újra.")),this.snd.horn(.5));break;case"early":this.say(k("Korán értél a vonalhoz – pár másodpercig lassabb leszel."),"",3.4);break;case"ocsOk":i.b.me&&this.say(k("Rendben, most már rajtolhatsz!"),"g",3);break;case"cross":i.b.me&&t.t>4&&this.say(k("Átlépted a rajtvonalat, mehet!"),"g",2.2);break;case"round":if(i.b.me){let n=t.C.route[i.leg-1],s=t.C.route[i.leg];this.snd.ding(),this.say(n.gate?k("Kapu teljesítve!"):n.m.n+". "+k("bója megkerülve!"),"g",2.2,s.fin?k("Irány a befutó!"):s.gate?k("Következik a kapu"):k("Következik a")+" "+s.m.n+". "+k("bója"))}break;case"wrong":i.b.me&&(this.say(k("Rossz oldalról mentél el a bója mellett!"),"r",5,`${i.m.n}. ${k("bója: fordulj vissza, és balkézről kerüld meg, különben nem érvényes a befutód.")}`),this.snd.whistle());break;case"bump":if((i.a.me||i.b.me)&&(this.snd.bump(V(i.f/5,.25,1)),this.shake=V(i.f*.06,.05,.3),this.set.lv!=="v")){let n=i.a.me?i.b:i.a;this.t-(this.bmT||-9)>5&&(this.bmT=this.t,this.say(k("Koccanás!")+" "+n.n,"",1.8))}break;case"markHit":i.b.me&&(this.snd.bump(.3),this.set.lv!=="v"&&this.say(k("Hozzáértél a bójához."),"",1.8));break;case"rcHit":i.b.me&&(this.snd.bump(.6),this.shake=.2);break;case"foul":i.off.me?(Ga()?this.say(`${i.rule}. ${k(Yi[i.rule][0])}!`,"r",5,k("Büntetés: 360°-os forduló")):this.say(`${k("Szabálytalanság")}: ${i.rule}. ${k(Yi[i.rule][0])}`,"r",6.5,k(Yi[i.rule][1])+" "+k("Tégy egy 360°-os fordulót!")),this.snd.whistle()):i.vic&&i.vic.me&&this.say(`${i.off.n}: ${k("szabálytalan volt veled szemben, büntetőfordulót tesz.")}`,"",3.4);break;case"penDone":i.b.me&&(this.say(k(i.left?"Egy forduló megvan, még hátravan":"Büntetés letudva!")+(i.left?": "+i.left:""),"g",2.8),this.snd.ding());break;case"penStart":Vt(i.b.x-e.x,i.b.z-e.z)<90&&this.say(i.b.n+": "+k("360°-os büntetőforduló"),"",2.4);break;case"finPen":i.b.me&&this.say(k("A befutód még nem érvényes!"),"r",6,k("Előbb tedd meg a 360°-os fordulót, aztán fuss be újra."));break;case"hail":i.to.me&&(this.hail={b:i.from,t:this.t,r:i.rule},this.snd.hail(Eu[i.rule]),this.set.lv==="v"&&this.say(`${k("Térj ki!")} ${i.from.n}`,"r",3.2,Ga()?k(Yi[i.rule][0]):`${i.rule}. ${k(Yi[i.rule][0])}: ${k(Yi[i.rule][1])}`));break;case"finish":i.b.me?(this.big(i.pl+". "+k("hely"),k("Befutó!"),1),this.snd.horn(.8),i.pl<=3&&this.snd.cheer()):i.pl===1&&this.say(i.b.n+" "+k("elsőként befutott."),"",2.6);break}t.ev.length=0}turnCam(t,e){let i=this.dir;if(i.m==="tv"){let n=this.E.cam.position,s=this.me,a=Re(n.x-s.x,n.z-s.z),o=Vt(n.x-s.x,n.z-s.z);i.set("kor"),i.a=Dt(a-(i.yh==null?s.h:i.yh)),i.p=V(Math.atan2(n.y-2.4,o),.03,1.2),this.setH(V(Math.log(V(Math.hypot(o,n.y),8,82)/7.5)/Math.log(11),0,1)),this.cam.h=this.cam.hgt,this.rpUi(!0)}i.m==="kor"&&(i.a=Dt(i.a+t*.0065),i.p=V(i.p+e*.005,.02,1.3),i.it=0)}pick(t,e){let i={},n=this.cv.getBoundingClientRect(),s=null,a=74;for(let o of this.race.boats)if(!o.gone)for(let l of[1.5,5]){if(this.proj(o.x,l,o.z,i),!i.f)continue;let c=Vt(i.x-(t-n.left),i.y-(e-n.top));c<a&&(a=c,s=o)}s&&s!==this.me?this.follow(s.i):s||this.rpBtn("rplay")}camera(t){let e=this.E,i=this.cam,n=this.me,s=this.race,a=e.cam,o=e.w/Math.max(1,e.h),l=V((1.15-o)/.6,0,1);i.h=me(i.h,i.hgt,6,t);let c=i.h;if(this.t-i.offT>3.2&&!this.ptr.size&&(i.off=me(i.off,0,1.6,t),i.pit=me(i.pit,0,1.6,t)),this.mode==="vissza"&&this.dir.m!=="kov"){let T=this.dir.view({b:n,S:s,dt:t,port:l,z:i.h,asp:o});this.shake=me(this.shake||0,0,5,t),a.position.set(T.p[0],Math.max(T.p[1],e.water.h(T.p[0],T.p[2],this.vt)+.55),T.p[2]),a.up.set(0,1,0),a.lookAt(T.q[0],T.q[1],T.q[2]),a.rotateX(-(Ga()?5.5:3.8)*K),this.fov=0,this.fovT=T.f+(this.dir.m==="tv"?9*l:0),this.applyFov(t);return}if(this.mode!=="race"&&this.mode!=="pause"&&this.mode!=="tour"&&this.mode!=="vissza"){i.fly+=t;let T=i.fly*.055+.5,P=s.C,L=P.rad*(.78+.24*l),N=34+20*Math.sin(i.fly*.09),B=P.cx,G=P.cz;if(this.mode==="done"||this.mode==="award"){B=n.x,G=n.z;let j=30;a.position.set(B+Math.sin(T)*j,9,G+Math.cos(T)*j),this.fovT=46,a.lookAt(B,4,G)}else a.position.set(B+Math.sin(T)*L,N,G+Math.cos(T)*L),a.up.set(0,1,0),a.lookAt(B,0,G),this.fovT=46;this.applyFov(t);return}let h=V((c-.3)/.7,0,1),d=At(.42,.85,c);{let T=n.started?s.C.route[Math.min(n.leg,s.C.route.length-1)]:null,P=s.C.ax;if(T&&!n.fin){let L=Vt(T.x-n.x,T.z-n.z),N=Re(T.x-n.x,T.z-n.z);P=T.d2?N+Dt(Re(T.d2[0],T.d2[1])-N)*(1-At(16,60,L))*.7:L>25||i.mh==null?N:i.mh}i.mh=P}let f=n.h+Dt(i.mh-n.h)*d;i.yaw=Ra(i.yaw,f,H(2.6,1.15,d),t);let u=i.yaw+i.off;i.sd=me(i.sd||0,n.side,2.2,t);let g=(c<.3?H(2.75,6.4,At(0,.3,c)):6.4*Math.pow(60/6.4,h))*(1+.15*l),p=(c<.3?H(5.7,19,At(0,.3,c)):19*Math.pow(112/19,h))*(1+.22*l),m=i.sd*H(.55,H(3.2,0,At(.4,.75,c)),At(0,.25,c))*(1-.55*l),x=Math.sin(u),v=-Math.cos(u),_=Math.cos(u),b=Math.sin(u),w=e.water.h(n.x,n.z,this.vt)*.4,M=1-At(0,.22,c);this.shake=me(this.shake||0,0,5,t);let y=this.shake?(Math.random()-.5)*this.shake:0,S=this.shake?(Math.random()-.5)*this.shake:0,E=Math.max(1.5,g+w+M*(n.vis.y||0)*.6+i.pit*Math.min(60,g*1.6));a.position.set(n.x-x*p+_*m+y,E+S,n.z-v*p+b*m);let A=H(H(24,13.2,At(0,.3,c)),14.5,h)*K*(1-.42*l)*(1-.5*V(i.pit*3,0,1))*(this.rp?.5:1),I=Math.atan2(E,p);a.rotation.set(-I+A,-u+Math.atan2(m,p+26)*(1-d),M*-n.heel*.16,"YXZ"),this.fovT=H(H(60,50,At(0,.3,c)),48,h)+12*l,this.applyFov(t)}applyFov(t){let e=this.E.cam;this.fov=this.fov?me(this.fov,this.fovT,5,t):this.fovT,(Math.abs(e.fov-this.fov)>.02||e._a!==this.E.w/this.E.h)&&(e.fov=this.fov,e._a=this.E.w/this.E.h,e.updateProjectionMatrix())}draw(){if(!this.ready||this.busy||this.mode==="fail")return;let t=this.E,e=this.race;if(!e)return;let i=performance.now(),n=this._dt||.016;if(!this._mt||i-this._mt>240||i<this._mt){this._mt=i,this._mw=this.el.clientWidth,this._mh=this.el.clientHeight;let b=this.env.top?this.env.top():64;b!==this._tp&&(this._tp=b,this.el.style.setProperty("--top",b+"px"))}let s=this._mw,a=this._mh;if(s<4||a<4){this._mt=0;return}if(this.mode==="title"||this.mode==="load"||this.mode==="cert"||(this.mode==="sel"||this.mode==="set"||this.mode==="prof"||this.mode==="rank"||this.mode==="rules"||this.mode==="pause")&&(this._sk=(this._sk||0)+1)%6)return;let c=t.Q.px,h=Math.min(t.Q.dpr,devicePixelRatio||1,Math.sqrt(c/(s*a)))*this.fps.s;(s!==t.w||a!==t.h||Math.abs(h-t.d)>.02)&&t.size(s,a,h),t.light(this.hr(),this.sky(),this.vt),this.camera(n);let d=this.mode==="vissza"?this.rp:null,f=d?Math.max(1e-4,d.sdt):n,u=t.cam.position;this.occl(n),this.fl.update(f,this.vt,t.cam),t.gust(e.W,e.C.box,f);let g=this.me,p=At(18,90,u.y),m=H(170,640,p),x=this.mode==="brief";t.wsize=x?e.C.rad*2.2:m,t.wx=x?e.C.cx:H(g.x,g.x,p),t.wz=x?e.C.cz:g.z,this.wk.update(f,this.vt,e.obst,t.cam);let v=g.started?e.C.route[g.leg]:null,_=v&&v.m&&Vt(v.x-g.x,v.z-g.z)<95;_&&this.nx!==g.leg&&(this.nx=g.leg,this.arcO=Pp(v,6.4)),this.mk.update(n,this.vt,{arc:_&&!g.fin&&this.set.help&&(!d||this.dir.m==="kov")?this.arcO:null}),t.water.update(this.vt,u.x,u.z,t.sky);{let b=d&&this.dir.m==="palya"?At(60,170,u.y):0,w=t.water.u;w.uGustV.value=H(1,1.35,p)+b*.9,w.uHzK.value=1-b*.85,w.uLum.value=1+b*.35}t.setShadow(g.x,g.z,H(20,105,p)),t.render(),(this.mode==="race"||this.mode==="tour"||d)&&this.hudUp(n),this.perf(n,i)}occl(t){let e=this.E.cam.position,i=this.me;for(let n of this.race.boats){let s=0;if(n!==i&&(this.mode==="race"||this.mode==="vissza")){let a=Math.hypot(n.x-e.x,n.z-e.z);if(e.y<16){s=V((11-a)/5,0,1);let l=i.x-e.x,c=i.z-e.z,h=Math.hypot(l,c),d=((n.x-e.x)*l+(n.z-e.z)*c)/(h*h);if(d>0&&d<.9){let f=Math.abs((n.x-e.x)*c-(n.z-e.z)*l)/h;s=Math.max(s,V((5.2-f)/2.5,0,1))}}}n.vis.fade=me(n.vis.fade||0,s*.86,6,t),n.vis.fade<.02&&(n.vis.fade=0)}}perf(t,e){let i=this.fps,n=e-(i.p||e);if(i.p=e,this.mode!=="race"&&this.mode!=="vissza"||document.hidden||n>120||n<=1||this.vt-this.t0<2)return;let s=i.a||(i.a=[]);if(s.push(n),s.length<90)return;let a=[...s].sort((h,d)=>h-d),o=i.ms=a[45];i.a=[],i.hz=Math.min(i.hz||20.5,Math.max(7.5,a[9]));let l=i.hz>13||o<13?i.hz:16.7,c=s.filter(h=>h>l*1.55).length/s.length;c>.05||o>l*1.3?(i.lo++,i.hi=0):(c<.012&&i.hi++,i.lo=0),i.lo>=4&&i.s<=.6&&(i.bad=1),i.lo>=(i.s<1?2:1)&&i.s>.58?(i.s=Math.max(.56,i.s*(c>.3?.8:.9)),i.lo=0,i.cap=i.s*1.06,i.ct=this.t):i.hi>=8&&i.s<1&&(i.s*1.08<(i.cap||9)||this.t-(i.ct||0)>60)&&(i.s=Math.min(1,i.s*1.08),i.hi=0,i.cap=9)}under(t,e,i){if(!this._ur||this.t-this._ut>.8){this._ut=this.t;let n=this.el.getBoundingClientRect();this._ur=[".pos",".lst",".wind",".wtx",".map",".rpb",".cam"].map(s=>this.$(s)).filter(s=>s&&s.offsetParent).map(s=>{let a=s.getBoundingClientRect();return[a.left-n.left,a.top-n.top,a.right-n.left,a.bottom-n.top]})}for(let n of this._ur)if(t>n[0]-i&&t<n[2]+i&&e>n[1]-12&&e<n[3]+12)return!0;return!1}proj(t,e,i,n){let s=this._v||(this._v=new O);return s.set(t,e,i).project(this.E.cam),n.x=(s.x*.5+.5)*this.E.w,n.y=(.5-s.y*.5)*this.E.h,n.f=s.z<1,n}hudUp(t){let e=this.race,i=this.me,n=this.h,s=e.C,a=this.N=e.nav(i),o=i.started?s.route[Math.min(i.leg,s.route.length-1)]:null;this._h1=(this._h1||0)-t;let l=i.started?o.fin?{t:"C",c:"#1552c8",k:"c"}:o.gate?{t:"K",c:"#ff5a12",k:""}:{t:o.m.n,c:"#ff5a12",k:""}:{t:"R",c:"#e0a800",k:"r"},c=(d,f)=>{d._t!==f&&(d._t=f,d.textContent=f)},h=this._fr=(this._fr||0)+1;if(this.dw=me(this.dw||i.tws,i.tws,3,t),this.da=Ra(this.da||0,i.twa,7,t),h&1){let d=this.h.w;(!d._w||h%60===1)&&(d._w=Math.round(d.clientWidth*Math.min(2,devicePixelRatio||1))),d._w&&d.width!==d._w&&(d.width=d.height=d._w),Lp(d,e,{nav:a,twa:this.da,g:i.g,mk:l,help:this.set.help&&!i.fin})}if(this._h2=(this._h2==null?.05:this._h2)-t,this._h2<=0&&(this._h2=.125,this.mapc.offsetParent&&kp(this.mapc,e,this.E.gd,this.E.gN,this.E._gb,{nav:a,started:i.started,nx:o&&o.m?o.m.i:-1})),this._h1<=0){this._h1=.1,c(n.pl,i.pl+"."),c(n.pn,"/ "+e.boats.length),c(n.tm,e.t<0?"−"+Zs(-e.t+.99):Zs(i.fin?i.finT:e.t)),c(n.nx,l.t),n.nx.className!==l.k&&(n.nx.className=l.k);{let x=(i.started?o.fin?k("Befutó"):o.gate?k("Kapu"):k("bója"):k(i.ocs?"Vissza a rajtvonal mögé!":"Rajtvonal"))+` <small>${Math.round(a.d)} m</small>`;n.nt._h!==x&&(n.nt._h=x,n.nt.innerHTML=x)}[...n.pb.children].forEach((x,v)=>{let _=i.started&&v<i.leg?"k":i.started&&v===i.leg?"m":"";if(x.className!==_&&(x.className=_),_==="m"){let b=Math.round(V(1-a.d/o.len,0,1)*50)*2+"%";x._f!==b&&(x._f=b,x.style.setProperty("--f",b))}});let d=Math.abs(i.twa)/K,f=zp(d,i.side);n.wt.classList.toggle("bad",d<30&&e.t>1&&!i.fin);let u=n.wt.firstChild;c(u.firstChild,k(f[0])),c(u.lastChild,k(f[1]));let g=n.wt.lastChild,p=g.children[0].firstChild;c(p,this.dw.toFixed(0));{let x=i.g>.25?"up":i.g<-.25?"dn":"";p.className!==x&&(p.className=x)}c(g.children[1].firstChild,(Math.max(0,i.v)*Ia).toFixed(1).replace(".",","));let m=d>76||i.spT>.5;if(n.sp.classList.toggle("hide",!m||!i.started),n.sp.classList.toggle("act",i.spT>.5),n.pe.classList.toggle("hide",!i.pen),i.pen&&c(n.pe.lastChild,i.pen>1?i.pen+" × 360°":"360°"),n.tk.classList.toggle("act",!!(this.auto&&this.auto.k)),n.ls.offsetParent){let x=n.ls.children,v=e.ord,_=V(Math.floor((this.E.h-n.ls.offsetTop-152)/25),0,x.length),b=v.indexOf(i),w=_<x.length?b<_-1?0:Math.min(b-_+2,x.length-_):0;n.ls.style.visibility=_<4?"hidden":"";for(let M=0;M<x.length;M++){let y=M<_?"":"none";if(x[M].style.display!==y&&(x[M].style.display=y),M>=_)continue;let S=v[w&&M?M+w:M],E=x[M].children,A=S===i?"me":"";x[M]._b=S,x[M].className!==A&&(x[M].className=A),c(E[0],String(S.pl)),E[1]._c!==S.look.c&&(E[1]._c=S.look.c,E[1].style.background=S.look.c),c(E[2],S.me&&(this.rp?this.rp.nm:this.st.d.name)||S.n),c(E[3],S.pen?"360°":S.ocs?k("vissza"):S.fin?k("célban"):"")}}}{let d=this._o||(this._o={}),f=this.tag,u=this.E.w,g=this.E.h,p,m,x=3.6;o?(p=o.x,m=o.z,o.m&&(p=e.marks[o.m.i].x,m=e.marks[o.m.i].z)):(p=a.x,m=a.z,x=.8),this.proj(p,x,m,d);let v=u>900&&g>520,_=v?262:44,b=v?u-250:u-44,w=v?86:g>520?178:60,M=g-(v?130:g>520?176:110),y=d.f&&d.x>_-20&&d.x<b+20&&d.y>(v?74:w-60)&&d.y<M&&!(!v&&d.x>b-120&&d.y<w+110),S=d.x,E=d.y;if(f.classList.toggle("edge",!y),!y){let I=(_+b)/2,T=(w+M)/2,P=d.x-I,L=d.y-T;d.f||(P=-P,L=Math.abs(L)+g*.3);let N=Math.min((b-_)/2/Math.max(1,Math.abs(P)),(M-w)/2/Math.max(1,Math.abs(L)));S=I+P*Math.min(1,N),E=T+L*Math.min(1,N),!v&&g>520&&E<420&&(S=Math.min(S,u-186)),!v&&g<=520&&E<190&&(S=V(S,210,u-300)),f.children[1].style.transform=`rotate(${Math.atan2(d.f?d.y-E:L,d.f?d.x-S:P)}rad)`}f.children[1].style.display=y?"none":"";let A=f.firstChild;A.className!==l.k&&(A.className=l.k),Xn(A.firstChild,l.t),Xn(f.lastChild,Math.round(a.d)+" m"),f.style.transform=`translate(${S|0}px,${E|0}px) translate(-50%,${y?"-100%":"-50%"})`,f.style.display=i.fin||this.rp&&this.dir.m!=="kov"?"none":""}{let d=this.rp&&this.dir.m==="palya",f={},u=e.C,g=m=>({x:(m.a.x+m.b.x)/2,z:(m.a.z+m.b.z)/2}),p=d?[...u.marks.map(m=>[m,m.n,""]),[g(u.start),k("RAJT"),"r"],[g(u.finish),k("CÉL"),"c"]]:[];this.mkE.forEach((m,x)=>{let v=p[x],_=!!v;if(_&&(this.proj(v[0].x,2,v[0].z,f),_=f.f&&!this.under(f.x,f.y,4)&&f.x>0&&f.x<this.E.w&&f.y>0),!_){m.style.display!=="none"&&(m.style.display="none");return}m.style.display="",Xn(m,v[1]);let b="mkl "+v[2];m.className!==b&&(m.className=b),m.style.transform=`translate(${f.x|0}px,${f.y|0}px) translate(-50%,-50%)`})}{let d={},f=this.E.cam.position.y,u=e.boats.filter(p=>p!==i&&!p.gone&&p.vis.fade<.3).map(p=>[Math.hypot(p.x-i.x,p.z-i.z),p]).filter(p=>p[0]<75).sort((p,m)=>p[0]-m[0]);this.nmE.forEach((p,m)=>{let x=u[m];if(!x){p.style.display="none";return}if(this.proj(x[1].x,11.8,x[1].z,d),!d.f||this.under(d.x,d.y-10,52)||d.y<40||d.y>this.E.h||d.x<0||d.x>this.E.w||this.hail&&this.hail.b===x[1]){p.style.display="none";return}p.style.display="",p._c!==x[1].look.c&&(p._c=x[1].look.c,p.firstChild.style.background=p._c),Xn(p.lastChild,x[1].n+(x[1].pen?" · 360°":"")),p.style.transform=`translate(${d.x|0}px,${d.y|0}px) translate(-50%,-100%)`}),f>24?(this.proj(i.x,12.5,i.z,d),this.sel1.style.display="",this.sel1.style.transform=`translate(${d.x|0}px,${d.y|0}px)`):this.sel1.style.display="none";let g=this.hail;if(g&&this.t-g.t<2.8){this.proj(g.b.x,8,g.b.z,d);let p=V(d.f?d.x:this.E.w-d.x,90,this.E.w-90),m=V(d.y,120,this.E.h*.6);this.hailE.style.display="",Xn(this.hailE,Eu[g.r]),this.hailE.style.transform=`translate(${p|0}px,${m|0}px) translate(-50%,-100%)`}else this.hailE.style.display="none"}}close(){document.removeEventListener("visibilitychange",this.vis),this.snd.stop(),this.mode="off",this.ready=!1;try{this.dropRace(),this.E&&this.E.free()}catch{}setTimeout(()=>this.el.remove(),300)}};window.ZRegatta3D=(r,t)=>new Cc(r,t);})();
