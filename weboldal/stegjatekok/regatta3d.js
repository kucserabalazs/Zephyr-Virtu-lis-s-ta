/* Zephyr Vitorlás-regatta 3D – összeépített fájl, kézzel ne módosítsd; forrása: forras/regatta3d/ (three.js r188, MIT) */
(()=>{var du=0,hc=1,fu=2;var hs=1,pu=2,$s=3,jn=0,si=1,De=2,us=0,qs=1,Lr=2,uc=3,dc=4,ds=5;var fs=100,mu=101,gu=102,xu=103,vu=104,yu=200,Ri=201,_u=202,bu=203,fc=204,pc=205,Mu=206,Su=207,wu=208,Tu=209,Eu=210,Au=211,Ru=212,Cu=213,Pu=214,Pa=0,Ia=1,La=2,Ns=3,Da=4,za=5,Na=6,Ua=7,mc=0,Iu=1,Lu=2,ki=0,gc=1,xc=2,vc=3,yc=4,_c=5,bc=6,Mc=7;var Sc=300,Pn=301,Zn=302,ps=303,Dr=304,Fi=1e3,an=1001,Fa=1002,Pe=1003,ao=1004;var wc=1005;var Le=1006,Du=1007;var ri=1008;var Ci=1009,Tc=1010,Ec=1011,Xs=1012,oo=1013,Ki=1014,Ti=1015,ii=1016,lo=1017,co=1018,ms=1020,Ac=35902,Rc=35899,Cc=1021,Pc=1022,Ei=1023,ln=1026,dn=1027,ho=1028,uo=1029,Kn=1030,fo=1031;var po=1033,zr=33776,Nr=33777,Ur=33778,Fr=33779,mo=35840,go=35841,xo=35842,vo=35843,yo=36196,_o=37492,bo=37496,Mo=37488,So=37489,kr=37490,wo=37491,To=37808,Eo=37809,Ao=37810,Ro=37811,Co=37812,Po=37813,Io=37814,Lo=37815,Do=37816,zo=37817,No=37818,Uo=37819,Fo=37820,ko=37821,Oo=36492,Bo=36494,Ho=36495,Vo=36283,Go=36284,Or=36285,Wo=36286;var mr=2300,ka=2301,Aa=2302,nc=2303,sc=2400,rc=2401,ac=2402;var zu=3200;var $o=0,Nu=1,In="",Be="srgb",cn="srgb-linear",gr="linear",xe="srgb";var Ra=7680;var Uu=519,Fu=512,ku=513,Ou=514,Ic=515,Bu=516,Hu=517,Lc=518,Dc=519,Vu=35044,Oi=35048;var zc="300 es",Ui=2e3,Us=2001;function Df(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var zf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zf.Float16Array=Float16Array);function Nf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Fs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Gu(){let r=Fs("canvas");return r.style.display="block",r}var Fh={},ks=null;function Nc(...r){let t="THREE."+r.shift();ks?ks("log",t,...r):console.log(t,...r)}function Wu(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function $t(...r){r=Wu(r);let t="THREE."+r.shift();if(ks)ks("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Gt(...r){r=Wu(r);let t="THREE."+r.shift();if(ks)ks("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function on(...r){let t=r.join(" ");t in Fh||(Fh[t]=!0,$t(...r))}function $u(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var qu={[Pa]:Pa,[La]:Na,[Da]:Da,[Ns]:za,[Ia]:Ia,[Na]:La,[Ua]:Ua,[za]:Ns},hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,Oa=180/Math.PI;function Br(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ui[r&255]+ui[r>>8&255]+ui[r>>16&255]+ui[r>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[e&63|128]+ui[e>>8&255]+"-"+ui[e>>16&255]+ui[e>>24&255]+ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function ae(r,t,e){return Math.max(t,Math.min(e,r))}function Uf(r,t){return(r%t+t)%t}function zl(r,t,e){return(1-e)*r+e*t}function qo(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Uc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ff(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function kf(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Hc=class Hc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hc.prototype.isVector2=!0;var Dt=Hc,Xe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[a+0],f=s[a+1],m=s[a+2],x=s[a+3];if(d!==x||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*x;p<0&&(u=-u,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),S=Math.sin(y);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S,l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[a],u=s[a+1],f=s[a+2],m=s[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),u=l(i/2),f=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vc=class Vc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Nl.copy(this).projectOnVector(t),this.sub(Nl)}reflect(t){return this.sub(Nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vc.prototype.isVector3=!0;var F=Vc,Nl=new F,kh=new Xe,Gc=class Gc{constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=n[0],p=n[3],g=n[6],y=n[1],S=n[4],_=n[7],w=n[2],b=n[5],v=n[8];return s[0]=a*x+o*y+l*w,s[3]=a*p+o*S+l*b,s[6]=a*g+o*_+l*v,s[1]=c*x+h*y+d*w,s[4]=c*p+h*S+d*b,s[7]=c*g+h*_+d*v,s[2]=u*x+f*y+m*w,s[5]=u*p+f*S+m*b,s[8]=u*g+f*_+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,m=e*d+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return on("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(t,e)),this}rotate(t){return on("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-t)),this}translate(t,e){return on("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gc.prototype.isMatrix3=!0;var Xt=Gc,Ul=new Xt,Oh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Of(){let r={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xe&&(n.r=wn(n.r),n.g=wn(n.g),n.b=wn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(n.r=zs(n.r),n.g=zs(n.g),n.b=zs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===In?gr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[cn]:{primaries:t,whitePoint:i,transfer:gr,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),r}var le=Of();function wn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function zs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ys,Ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ys===void 0&&(ys=Fs("canvas")),ys.width=t.width,ys.height=t.height;let n=ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ys}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=wn(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wn(e[i]/255)*255):e[i]=wn(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bf=0,Os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Fl(n[a].image)):s.push(Fl(n[a]))}else s=Fl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Fl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ba.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Hf=0,kl=new F,pi=class r extends hn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=an,n=an,s=Le,a=ri,o=Ei,l=Ci,c=r.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Br(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fi:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fi:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=Sc;pi.DEFAULT_ANISOTROPY=1;var Wc=class Wc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,_=(f+1)/2,w=(g+1)/2,b=(h+u)/4,v=(d+x)/4,M=(m+p)/4;return S>_&&S>w?S<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(S),n=b/i,s=v/i):_>w?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=b/n,s=M/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=v/s,n=M/s),this.set(i,n,s,e),this}let y=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wc.prototype.isVector4=!0;var he=Wc,Ha=class extends hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new pi({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Os(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends Ha{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xr=class extends pi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends pi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ro=class ro{constructor(t,e,i,n,s,a,o,l,c,h,d,u,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,d,u,f,m,x,p)}set(t,e,i,n,s,a,o,l,c,h,d,u,f,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ro().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/_s.setFromMatrixColumn(t,0).length(),s=1/_s.setFromMatrixColumn(t,1).length(),a=1/_s.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vf,t,Gf)}lookAt(t,e,i){let n=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),kn.crossVectors(i,Pi),kn.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),kn.crossVectors(i,Pi)),kn.normalize(),ea.crossVectors(Pi,kn),n[0]=kn.x,n[4]=ea.x,n[8]=Pi.x,n[1]=kn.y,n[5]=ea.y,n[9]=Pi.y,n[2]=kn.z,n[6]=ea.z,n[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],p=i[10],g=i[14],y=i[3],S=i[7],_=i[11],w=i[15],b=n[0],v=n[4],M=n[8],R=n[12],A=n[1],L=n[5],C=n[9],P=n[13],z=n[2],k=n[6],H=n[10],B=n[14],q=n[3],W=n[7],Z=n[11],at=n[15];return s[0]=a*b+o*A+l*z+c*q,s[4]=a*v+o*L+l*k+c*W,s[8]=a*M+o*C+l*H+c*Z,s[12]=a*R+o*P+l*B+c*at,s[1]=h*b+d*A+u*z+f*q,s[5]=h*v+d*L+u*k+f*W,s[9]=h*M+d*C+u*H+f*Z,s[13]=h*R+d*P+u*B+f*at,s[2]=m*b+x*A+p*z+g*q,s[6]=m*v+x*L+p*k+g*W,s[10]=m*M+x*C+p*H+g*Z,s[14]=m*R+x*P+p*B+g*at,s[3]=y*b+S*A+_*z+w*q,s[7]=y*v+S*L+_*k+w*W,s[11]=y*M+S*C+_*H+w*Z,s[15]=y*R+S*P+_*B+w*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15],y=l*f-c*u,S=o*f-c*d,_=o*u-l*d,w=a*f-c*h,b=a*u-l*h,v=a*d-o*h;return e*(x*y-p*S+g*_)-i*(m*y-p*w+g*b)+n*(m*S-x*w+g*v)-s*(m*_-x*b+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],y=e*o-i*a,S=e*l-n*a,_=e*c-s*a,w=i*l-n*o,b=i*c-s*o,v=n*c-s*l,M=h*x-d*m,R=h*p-u*m,A=h*g-f*m,L=d*p-u*x,C=d*g-f*x,P=u*g-f*p,z=y*P-S*C+_*L+w*A-b*R+v*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return t[0]=(o*P-l*C+c*L)*k,t[1]=(n*C-i*P-s*L)*k,t[2]=(x*v-p*b+g*w)*k,t[3]=(u*b-d*v-f*w)*k,t[4]=(l*A-a*P-c*R)*k,t[5]=(e*P-n*A+s*R)*k,t[6]=(p*_-m*v-g*S)*k,t[7]=(h*v-u*_+f*S)*k,t[8]=(a*C-o*A+c*M)*k,t[9]=(i*A-e*C-s*M)*k,t[10]=(m*b-x*_+g*y)*k,t[11]=(d*_-h*b-f*y)*k,t[12]=(o*R-a*L-l*M)*k,t[13]=(e*L-i*R+n*M)*k,t[14]=(x*S-m*w-p*y)*k,t[15]=(h*w-d*S+u*y)*k,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,m=s*d,x=a*h,p=a*d,g=o*d,y=l*c,S=l*h,_=l*d,w=i.x,b=i.y,v=i.z;return n[0]=(1-(x+g))*w,n[1]=(f+_)*w,n[2]=(m-S)*w,n[3]=0,n[4]=(f-_)*b,n[5]=(1-(u+g))*b,n[6]=(p+y)*b,n[7]=0,n[8]=(m+S)*v,n[9]=(p-y)*v,n[10]=(1-(u+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=_s.set(n[0],n[1],n[2]).length(),o=_s.set(n[4],n[5],n[6]).length(),l=_s.set(n[8],n[9],n[10]).length();s<0&&(a=-a),qi.copy(this);let c=1/a,h=1/o,d=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=d,qi.elements[9]*=d,qi.elements[10]*=d,e.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=Ui,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),m,x;if(l)m=s/(a-s),x=a*s/(a-s);else if(o===Ui)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Us)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Ui,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),m,x;if(l)m=1/(a-s),x=a/(a-s);else if(o===Ui)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===Us)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ro.prototype.isMatrix4=!0;var jt=ro,_s=new F,qi=new jt,Vf=new F(0,0,0),Gf=new F(1,1,1),kn=new F,ea=new F,Pi=new F,Hh=new jt,Vh=new Xe,Li=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wf=0,Gh=new F,bs=new Xe,yn=new jt,ia=new F,cr=new F,$f=new F,qf=new Xe,Wh=new F(1,0,0),$h=new F(0,1,0),qh=new F(0,0,1),Xh={type:"added"},Xf={type:"removed"},Ms={type:"childadded",child:null},Ol={type:"childremoved",child:null},Bl=!0,Hl=!0,Ai=class r extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new F,e=new Li,i=new Xe,n=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new Xt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Bl,this.matrixWorldAutoUpdate=Hl,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis($h,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Gh.copy(t).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis($h,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ia.copy(t):ia.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(cr,ia,this.up):yn.lookAt(ia,cr,this.up),this.quaternion.setFromRotationMatrix(yn),n&&(yn.extractRotation(n.matrixWorld),bs.setFromRotationMatrix(yn),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xf),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,$f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hl=t}};Ai.DEFAULT_UP=new F(0,1,0);var ei=class extends Ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yf={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ei;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},is={h:0,s:0,l:0};function Vl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=le.workingColorSpace){if(t=Uf(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Vl(a,s,t+1/3),this.g=Vl(a,s,t),this.b=Vl(a,s,t-1/3)}return le.colorSpaceToWorking(this,n),this}setStyle(t,e=Be){function i(s){s!==void 0&&parseFloat(s)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=Xu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return le.workingToColorSpace(di.copy(this),t),Math.round(ae(di.r*255,0,255))*65536+Math.round(ae(di.g*255,0,255))*256+Math.round(ae(di.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(di.copy(this),e);let i=di.r,n=di.g,s=di.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(di.copy(this),e),t.r=di.r,t.g=di.g,t.b=di.b,t}getStyle(t=Be){le.workingToColorSpace(di.copy(this),t);let e=di.r,i=di.g,n=di.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(is),Xi.s===0&&(Xi.h=is.h),is.s===0&&(is.h=Xi.h);let i=zl(Xi.h,is.h,e),n=zl(Xi.s,is.s,e),s=zl(Xi.l,is.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new Kt;Kt.NAMES=Xu;var Vn=class extends Ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new F,_n=new F,Gl=new F,bn=new F,Ss=new F,ws=new F,Yh=new F,Wl=new F,$l=new F,ql=new F,Xl=new he,Yl=new he,jl=new he,yr=class r{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Yi.subVectors(t,e),n.cross(Yi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Yi.subVectors(n,e),_n.subVectors(i,e),Gl.subVectors(t,e);let a=Yi.dot(Yi),o=Yi.dot(_n),l=Yi.dot(Gl),c=_n.dot(_n),h=_n.dot(Gl),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return s.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,bn.x),l.addScaledVector(a,bn.y),l.addScaledVector(o,bn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return Xl.setScalar(0),Yl.setScalar(0),jl.setScalar(0),Xl.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,i),jl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Xl,s.x),a.addScaledVector(Yl,s.y),a.addScaledVector(jl,s.z),a}static isFrontFacing(t,e,i,n){return Yi.subVectors(i,e),_n.subVectors(t,e),Yi.cross(_n).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Yi.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;Ss.subVectors(n,i),ws.subVectors(s,i),Wl.subVectors(t,i);let l=Ss.dot(Wl),c=ws.dot(Wl);if(l<=0&&c<=0)return e.copy(i);$l.subVectors(t,n);let h=Ss.dot($l),d=ws.dot($l);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ss,a);ql.subVectors(t,s);let f=Ss.dot(ql),m=ws.dot(ql);if(m>=0&&f<=m)return e.copy(s);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(ws,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return Yh.subVectors(s,n),o=(d-h)/(d-h+(f-m)),e.copy(n).addScaledVector(Yh,o);let g=1/(p+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(Ss,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},un=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ji):ji.fromBufferAttribute(s,a),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),na.copy(i.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),sa.subVectors(this.max,hr),Ts.subVectors(t.a,hr),Es.subVectors(t.b,hr),As.subVectors(t.c,hr),!Zl(jf,Ts,Es,As,sa)))return!1;On.subVectors(Es,Ts),Bn.subVectors(As,Es),ns.subVectors(Ts,As);let e=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-ns.z,ns.y,On.z,0,-On.x,Bn.z,0,-Bn.x,ns.z,0,-ns.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-ns.y,ns.x,0];return Zl(e,Ts,Es,As,sa)?(ra.crossVectors(On,Bn),e=[ra.x,ra.y,ra.z],Zl(e,Ts,Es,As,sa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mn=[new F,new F,new F,new F,new F,new F,new F,new F],ji=new F,na=new un,Ts=new F,Es=new F,As=new F,On=new F,Bn=new F,ns=new F,hr=new F,sa=new F,ra=new F,ss=new F,jf=[1,0,0,0,1,0,0,0,1];function Zl(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){ss.fromArray(r,s);let o=n.x*Math.abs(ss.x)+n.y*Math.abs(ss.y)+n.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $e=new F,aa=new Dt,Zf=0,qe=class extends hn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vu,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?Uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ff(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kf(t,this.array)}};var _r=class extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var br=class extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kf=new un,ur=new F,Kl=new F,Gn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Kf.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ur,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Kl)),this.expandByPoint(ur.copy(t.center).sub(Kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jf=0,Ni=new jt,Jl=new Ai,Rs=new F,Ii=new un,dr=new un,sn=new F,oa=new F,la=new F,Fe=class r extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Df(t)?br:_r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Xt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,i){return Ni.makeTranslation(t,e,i),this.applyMatrix4(Ni),this}scale(t,e,i){return Ni.makeScale(t,e,i),this.applyMatrix4(Ni),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ii.setFromBufferAttribute(s),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,Ii.min),la.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(la)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(oa.addVectors(Ii.min,dr.min),la.addVectors(Ii.max,dr.max),Ii.expandByPoint(oa),Ii.expandByPoint(la)):(Ii.expandByPoint(dr.min),Ii.expandByPoint(dr.max))}Ii.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)sn.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(sn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)sn.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),sn.add(Rs)),n=Math.max(n,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new F,l[R]=new F;let h=new F,d=new F,u=new F,f=new Dt,m=new Dt,x=new Dt,p=new F,g=new F;function y(R,A,L){c[R]=c[A]=c[L]=1,h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,L),f.fromBufferAttribute(s,R),m.fromBufferAttribute(s,A),x.fromBufferAttribute(s,L),d.sub(h),u.sub(h),m.sub(f),x.sub(f);let C=1/(m.x*x.y-x.x*m.y);isFinite(C)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(C),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(C),o[R].add(p),o[A].add(p),o[L].add(p),l[R].add(g),l[A].add(g),l[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,A=S.length;R<A;++R){let L=S[R],C=L.start,P=L.count;for(let z=C,k=Math.min(t.count,C+P);z<k;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new F,w=new F,b=new F,v=new F;function M(R){b.fromBufferAttribute(n,R),v.copy(b);let A=o[R];_.copy(A),_.sub(b.multiplyScalar(b.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),w.crossVectors(v,A);let C=w.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,C)}for(let R=0,A=i.count;R<A;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);n.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new qe(u,h,d)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ql=new F,Qf=new F,tp=new Xt,Zi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ql.subVectors(i,e).cross(Qf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ql),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tp.getNormalMatrix(t),n=this.coplanarPoint(Ql).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ep=0,Wn=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=qs,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=pc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Sn=new F,tc=new F,ca=new F,ha=new F,Ga=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){tc.copy(t).add(e).multiplyScalar(.5),ca.copy(e).sub(t).normalize(),ha.copy(this.origin).sub(tc);let s=t.distanceTo(e)*.5,a=-this.direction.dot(ca),o=ha.dot(this.direction),l=-ha.dot(ca),c=ha.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=s*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(tc).addScaledVector(ca,u),f}intersectSphere(t,e){if(t.radius<0)return null;Sn.subVectors(t.center,this.origin);let i=Sn.dot(this.direction),n=Sn.dot(Sn)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=i.x-a.x,y=i.y-a.y,S=i.z-a.z,_=Math.abs(l),w=Math.abs(c),b=Math.abs(h),v,M,R,A,L,C,P,z,k,H,B,q;if(_>=w&&_>=b?(R=l,C=d,k=m,q=g,l>=0?(v=c,M=h,A=u,L=f,P=x,z=p,H=y,B=S):(v=h,M=c,A=f,L=u,P=p,z=x,H=S,B=y)):w>=b?(R=c,C=u,k=x,q=y,c>=0?(v=h,M=l,A=f,L=d,P=p,z=m,H=S,B=g):(v=l,M=h,A=d,L=f,P=m,z=p,H=g,B=S)):(R=h,C=f,k=p,q=S,h>=0?(v=l,M=c,A=d,L=u,P=m,z=x,H=g,B=y):(v=c,M=l,A=u,L=d,P=x,z=m,H=y,B=g)),R===0)return null;let W=v/R,Z=M/R,at=1/R,ft=A-W*C,Rt=L-Z*C,j=P-W*k,pt=z-Z*k,Mt=H-W*q,Pt=B-Z*q,xt=Mt*pt-Pt*j,Ut=ft*Pt-Rt*Mt,ze=j*Rt-pt*ft;if(n){if(xt<0||Ut<0||ze<0)return null}else if((xt<0||Ut<0||ze<0)&&(xt>0||Ut>0||ze>0))return null;let Ot=xt+Ut+ze;if(Ot===0)return null;let de=at*(xt*C+Ut*k+ze*q);return(Ot>0?de<0:de>0)?null:this.at(de/Ot,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hs=class extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jh=new jt,rs=new Ga,ua=new Gn,Zh=new F,da=new F,fa=new F,pa=new F,Kh=new F,Jh=new F,Qh=new F,ma=new Dt,ga=new Dt,xa=new Dt,ec=new he,va=new he,tu=new F,ya=new F,pe=class extends Ai{constructor(t=new Fe,e=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){va.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(ec.fromBufferAttribute(a[c],e),o?va.addScaledVector(ec,d):va.addScaledVector(ec.sub(i),d))}i.add(va)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(s),rs.copy(t.ray).recast(t.near),!(ua.containsPoint(rs.origin)===!1&&(rs.intersectSphere(ua,Zh)===null||rs.origin.distanceToSquared(Zh)>(t.far-t.near)**2))&&(jh.copy(s).invert(),rs.copy(t.ray).applyMatrix4(jh),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,w=S;_<w;_+=3){let b=o.getX(_),v=o.getX(_+1),M=o.getX(_+2);n=_a(this,g,t,i,c,h,d,b,v,M),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=o.getX(p),S=o.getX(p+1),_=o.getX(p+2);n=_a(this,a,t,i,c,h,d,y,S,_),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,w=S;_<w;_+=3){let b=_,v=_+1,M=_+2;n=_a(this,g,t,i,c,h,d,b,v,M),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=p,S=p+1,_=p+2;n=_a(this,a,t,i,c,h,d,y,S,_),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function ip(r,t,e,i,n,s,a,o){let l;if(t.side===si?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===jn,o),l===null)return null;ya.copy(o),ya.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ya);return c<e.near||c>e.far?null:{distance:c,point:ya.clone(),object:r}}function _a(r,t,e,i,n,s,a,o,l,c){r.getVertexAttribute("position",o,da),r.getVertexAttribute("position",l,fa),r.getVertexAttribute("position",c,pa);let h=ip(r,t,e,i,da,fa,pa,tu);if(h){let d=new F;yr.getBarycoord(tu,da,fa,pa,d),n&&(r.getVertexAttribute("uv",o,ma),r.getVertexAttribute("uv",l,ga),r.getVertexAttribute("uv",c,xa),h.uv=new Dt().addScaledVector(ma,d.x).addScaledVector(ga,d.y).addScaledVector(xa,d.z)),s&&(r.getVertexAttribute("uv1",o,ma),r.getVertexAttribute("uv1",l,ga),r.getVertexAttribute("uv1",c,xa),h.uv1=new Dt().addScaledVector(ma,d.x).addScaledVector(ga,d.y).addScaledVector(xa,d.z)),a&&(r.getVertexAttribute("normal",o,Kh),r.getVertexAttribute("normal",l,Jh),r.getVertexAttribute("normal",c,Qh),h.normal=new F().addScaledVector(Kh,d.x).addScaledVector(Jh,d.y).addScaledVector(Qh,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};yr.getNormal(da,fa,pa,u.normal),h.face=u,h.barycoord=d}return h}var Tn=class extends pi{constructor(t=null,e=1,i=1,n,s,a,o,l,c=Pe,h=Pe,d,u){super(null,a,o,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class extends qe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new jt,eu=new jt,ba=[],iu=new un,np=new jt,fr=new pe,pr=new Gn,Si=class extends pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,np)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),iu.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),pr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(i),t.ray.intersectsSphere(pr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Cs),eu.multiplyMatrices(i,Cs),fr.matrixWorld=eu,fr.raycast(t,ba);for(let a=0,o=ba.length;a<o;a++){let l=ba[a];l.instanceId=s,l.object=this,e.push(l)}ba.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tn(new Float32Array(n*this.count),n,this.count,ho,Ti));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},as=new Gn,sp=new Dt(.5,.5),Ma=new F,$n=class{constructor(t=new Zi,e=new Zi,i=new Zi,n=new Zi,s=new Zi,a=new Zi){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],m=s[8],x=s[9],p=s[10],g=s[11],y=s[12],S=s[13],_=s[14],w=s[15];if(n[0].setComponents(c-a,f-h,g-m,w-y).normalize(),n[1].setComponents(c+a,f+h,g+m,w+y).normalize(),n[2].setComponents(c+o,f+d,g+x,w+S).normalize(),n[3].setComponents(c-o,f-d,g-x,w-S).normalize(),i)n[4].setComponents(l,u,p,_).normalize(),n[5].setComponents(c-l,f-u,g-p,w-_).normalize();else if(n[4].setComponents(c-l,f-u,g-p,w-_).normalize(),e===Ui)n[5].setComponents(c+l,f+u,g+p,w+_).normalize();else if(e===Us)n[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=sp.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ma.x=n.normal.x>0?t.max.x:t.min.x,Ma.y=n.normal.y>0?t.max.y:t.min.y,Ma.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nu=new jt,Wa=class r{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];nu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new $n),i[n].setFromProjectionMatrix(nu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new $n),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Mr=class extends pi{constructor(t=[],e=Pn,i,n,s,a,o,l,c,h){super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},En=class extends pi{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var An=class extends pi{constructor(t,e,i=Ki,n,s,a,o=Pe,l=Pe,c,h=ln,d=1){if(h!==ln&&h!==dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Sr=class extends An{constructor(t,e=Ki,i=Pn,n,s,a=Pe,o=Pe,l,c=ln){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wr=class extends pi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vs=class r extends Fe{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,s,0),m("z","y","x",1,-1,i,e,-t,a,s,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,s,4),m("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function m(x,p,g,y,S,_,w,b,v,M,R){let A=_/v,L=w/M,C=_/2,P=w/2,z=b/2,k=v+1,H=M+1,B=0,q=0,W=new F;for(let Z=0;Z<H;Z++){let at=Z*L-P;for(let ft=0;ft<k;ft++){let Rt=ft*A-C;W[x]=Rt*y,W[p]=at*S,W[g]=z,c.push(W.x,W.y,W.z),W[x]=0,W[p]=0,W[g]=b>0?1:-1,h.push(W.x,W.y,W.z),d.push(ft/v),d.push(1-Z/M),B+=1}}for(let Z=0;Z<M;Z++)for(let at=0;at<v;at++){let ft=u+at+k*Z,Rt=u+at+k*(Z+1),j=u+(at+1)+k*(Z+1),pt=u+(at+1)+k*Z;l.push(ft,Rt,pt),l.push(Rt,j,pt),q+=6}o.addGroup(f,q,R),f+=q,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var os=class r extends Fe{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],u=[],f=[],m=0,x=[],p=i/2,g=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(f,2));function y(){let _=new F,w=new F,b=0,v=(e-t)/i;for(let M=0;M<=s;M++){let R=[],A=M/s,L=A*(e-t)+t;for(let C=0;C<=n;C++){let P=C/n,z=P*l+o,k=Math.sin(z),H=Math.cos(z);w.x=L*k,w.y=-A*i+p,w.z=L*H,d.push(w.x,w.y,w.z),_.set(k,v,H).normalize(),u.push(_.x,_.y,_.z),f.push(P,1-A),R.push(m++)}x.push(R)}for(let M=0;M<n;M++)for(let R=0;R<s;R++){let A=x[R][M],L=x[R+1][M],C=x[R+1][M+1],P=x[R][M+1];(t>0||R!==0)&&(h.push(A,L,P),b+=3),(e>0||R!==s-1)&&(h.push(L,C,P),b+=3)}c.addGroup(g,b,0),g+=b}function S(_){let w=m,b=new Dt,v=new F,M=0,R=_===!0?t:e,A=_===!0?1:-1;for(let C=1;C<=n;C++)d.push(0,p*A,0),u.push(0,A,0),f.push(.5,.5),m++;let L=m;for(let C=0;C<=n;C++){let z=C/n*l+o,k=Math.cos(z),H=Math.sin(z);v.x=R*H,v.y=p*A,v.z=R*k,d.push(v.x,v.y,v.z),u.push(0,A,0),b.x=k*.5+.5,b.y=H*.5*A+.5,f.push(b.x,b.y),m++}for(let C=0;C<n;C++){let P=w+C,z=L+C;_===!0?h.push(z,z+1,P):h.push(z+1,z,P),M+=3}c.addGroup(g,M,_===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ls=class r extends Fe{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ae(n,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,d=new F,u=new Dt,f=new F,m=new F,x=new F,p=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){let S=i+y*h*n,_=Math.sin(S),w=Math.cos(S);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*_,d.y=t[b].y,d.z=t[b].x*w,a.push(d.x,d.y,d.z),u.x=y/e,u.y=b/(t.length-1),o.push(u.x,u.y);let v=l[3*b+0]*_,M=l[3*b+1],R=l[3*b+0]*w;c.push(v,M,R)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let _=S+y*t.length,w=_,b=_+t.length,v=_+t.length+1,M=_+1;s.push(w,b,M),s.push(v,M,b)}this.setIndex(s),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var wi=class r extends Fe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*u-a;for(let S=0;S<c;S++){let _=S*d-s;m.push(_,-y,0),x.push(0,0,1),p.push(S/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let S=y+c*g,_=y+c*(g+1),w=y+1+c*(g+1),b=y+1+c*g;f.push(S,_,b),f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Tr=class r extends Fe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,f=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){let y=[],S=g/i,_=a+S*o,w=t*Math.cos(_),b=Math.sqrt(t*t-w*w),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let R=M/e,A=n+R*s;d.x=-b*Math.cos(A),d.y=w,d.z=b*Math.sin(A),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(R+v,1-S),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let S=h[g][y+1],_=h[g][y],w=h[g+1][y],b=h[g+1][y+1];(g!==0||a>0)&&f.push(S,_,b),(g!==i-1||l<Math.PI)&&f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function gs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(su(n))n.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(su(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function gi(r){let t={};for(let e=0;e<r.length;e++){let i=gs(r[e]);for(let n in i)t[n]=i[n]}return t}function su(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function rp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Fc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Xo={clone:gs,merge:gi},ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ve=class extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=rp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Kt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new F().fromArray(n.value);break;case"v4":this.uniforms[i].value=new he().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$a=class extends ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mi=class extends Wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rn=class extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ps(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Sa(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var qn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends qn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case rc:s=t,o=2*e-i;break;case ac:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case rc:a=t,l=2*i-e;break;case ac:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,y=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,S=(-1-f)*p+(1.5+f)*x+.5*m,_=f*p-f*x;for(let w=0;w!==o;++w)s[w]=g*a[h+w]+y*a[c+w]+S*a[l+w]+_*a[d+w];return s}},Ya=class extends qn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},ja=class extends qn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Za=class extends qn{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(n-e),x=1-m;for(let p=0;p!==o;++p)s[p]=a[c+p]*x+a[l+p]*m;return s}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=f*u+m*2,y=d[g],S=d[g+1],_=t*u+m*2,w=h[_],b=h[_+1],v=cp(i,e,y,w,n);s[m]=Yu(v,x,S,b,p)}return s}};function Yu(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function lp(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function cp(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=Yu(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=lp(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Di=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Sa(t.settings)&&(i.settings={inTangents:Ps(t.settings.inTangents,Array),outTangents:Ps(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case ka:e=this.InterpolantFactoryMethodLinear;break;case Aa:e=this.InterpolantFactoryMethodSmooth;break;case nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Aa;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Sa(this.settings)&&(ru(this.settings.inTangents,t),ru(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Sa(this.settings)&&(au(this.settings.inTangents,t),au(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Nf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Aa,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Sa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ru(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function au(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=ka;var Xn=class extends Di{constructor(t,e,i){super(t,e,i)}};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=mr;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};Ka.prototype.ValueTypeName="color";var Ja=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};Ja.prototype.ValueTypeName="number";var Qa=class extends qn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xe.slerpFlat(s,0,a,c-o,a,c,l);return s}},Er=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;var Yn=class extends Di{constructor(t,e,i){super(t,e,i)}};Yn.prototype.ValueTypeName="string";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=mr;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};to.prototype.ValueTypeName="vector";var Ca={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(ou(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!ou(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function ou(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var eo=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ju=new eo,Gs=class{constructor(t){this.manager=t!==void 0?t:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=new WeakMap,io=class extends Gs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=Ca.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let d=Is.get(a);d===void 0&&(d=[],Is.set(a,d)),d.push({onLoad:e,onError:n})}return a}let o=Fs("img");function l(){h(),e&&e(this);let d=Is.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Is.delete(this),s.manager.itemEnd(t)}function c(d){h(),n&&n(d),Ca.remove(`image:${t}`);let u=Is.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}Is.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ca.add(`image:${t}`,o),s.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ar=class extends Gs{constructor(t){super(t)}load(t,e,i,n){let s=new pi,a=new io(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},Rr=class extends Ai{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Cr=class extends Rr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ic=new jt,lu=new F,cu=new F,no=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $n,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(lu),cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ic,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===Us||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wa=new F,Ta=new Xe,rn=new F,Pr=class extends Ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wa,Ta,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ta,rn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(wa,Ta,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ta,rn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Hn=new F,hu=new Dt,uu=new Dt,fi=class extends Pr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,hu,uu),e.subVectors(uu,hu)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cn=class extends Pr{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oc=class extends no{constructor(){super(new Cn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends Rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ai.DEFAULT_UP),this.updateMatrix(),this.target=new Ai,this.shadow=new oc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var cs=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ls=-90,Ds=1,Ws=class extends Ai{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new fi(Ls,Ds,t,e);n.layers=this.layers,this.add(n);let s=new fi(Ls,Ds,t,e);s.layers=this.layers,this.add(s);let a=new fi(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let o=new fi(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let l=new fi(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new fi(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},so=class extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kc="\\[\\]\\.:\\/",hp=new RegExp("["+kc+"]","g"),Oc="[^"+kc+"]",up="[^"+kc.replace("\\.","")+"]",dp=/((?:WC+[\/:])*)/.source.replace("WC",Oc),fp=/(WCOD+)?/.source.replace("WCOD",up),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),gp=new RegExp("^"+dp+fp+pp+mp+"$"),xp=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],lc=class{constructor(t,e,i){let n=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hp,"")}static parseTrackName(t){let e=gp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);xp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(i)||Ea.includes(e.objectIndex)||Ea.includes(n)||Ea.includes(s)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=lc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t1=new Float32Array(1);var $c=class $c{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};$c.prototype.isMatrix2=!0;var cc=$c;function Bc(r,t,e,i){let n=vp(i);switch(e){case Cc:return r*t;case ho:return r*t/n.components*n.byteLength;case uo:return r*t/n.components*n.byteLength;case Kn:return r*t*2/n.components*n.byteLength;case fo:return r*t*2/n.components*n.byteLength;case Pc:return r*t*3/n.components*n.byteLength;case Ei:return r*t*4/n.components*n.byteLength;case po:return r*t*4/n.components*n.byteLength;case zr:case Nr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Fr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case go:case vo:return Math.max(r,16)*Math.max(t,8)/4;case mo:case xo:return Math.max(r,8)*Math.max(t,8)/2;case yo:case _o:case Mo:case So:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case bo:case kr:case wo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Io:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Oo:case Bo:case Ho:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Vo:case Go:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Or:case Wo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vp(r){switch(r){case Ci:case Tc:return{byteLength:1,components:1};case Xs:case Ec:case ii:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case Ki:case oo:case Ti:return{byteLength:4,components:1};case Ac:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xd(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function _p(r){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=r.HALF_FLOAT;else if(h instanceof Uint16Array)m=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=r.SHORT;else if(h instanceof Uint32Array)m=r.UNSIGNED_INT;else if(h instanceof Int32Array)m=r.INT;else if(h instanceof Int8Array)m=r.BYTE;else if(h instanceof Uint8Array)m=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,d);else{u.sort(n);let f=0;for(let m=1;m<u.length;m++){let x=u[f],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,u[f]=p)}u.length=f+1;for(let m=0,x=u.length;m<x;m++){let p=u[m];r.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,Sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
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
#endif`,Pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wp=`#define PI 3.141592653589793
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
} // validated`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,um=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dm=`#ifdef USE_ANISOTROPY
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#endif`,vm=`uniform sampler2D dfgLUT;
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
}`,ym=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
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
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r0=`float getShadowMask() {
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform float backgroundBlurriness;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,C0=`#define DISTANCE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`uniform float scale;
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
}`,D0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,F0=`#define LAMBERT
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
}`,k0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,B0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,V0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,W0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,q0=`#define TOON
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
}`,X0=`#define TOON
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
}`,Y0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,K0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:bp,alphahash_pars_fragment:Mp,alphamap_fragment:Sp,alphamap_pars_fragment:wp,alphatest_fragment:Tp,alphatest_pars_fragment:Ep,aomap_fragment:Ap,aomap_pars_fragment:Rp,batching_pars_vertex:Cp,batching_vertex:Pp,begin_vertex:Ip,beginnormal_vertex:Lp,bsdfs:Dp,iridescence_fragment:zp,bumpmap_pars_fragment:Np,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Op,color_fragment:Bp,color_pars_fragment:Hp,color_pars_vertex:Vp,color_vertex:Gp,common:Wp,defaultnormal_vertex:$p,displacementmap_pars_vertex:qp,displacementmap_vertex:Xp,emissivemap_fragment:Yp,emissivemap_pars_fragment:jp,colorspace_fragment:Zp,colorspace_pars_fragment:Kp,envmap_fragment:Jp,envmap_common_pars_fragment:Qp,envmap_pars_fragment:tm,envmap_pars_vertex:em,envmap_physical_pars_fragment:dm,envmap_vertex:im,fog_vertex:nm,fog_pars_vertex:sm,fog_fragment:rm,fog_pars_fragment:am,gradientmap_pars_fragment:om,lightmap_pars_fragment:lm,lights_lambert_fragment:cm,lights_lambert_pars_fragment:hm,lights_pars_begin:um,lights_toon_fragment:fm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:xm,lights_physical_pars_fragment:vm,lights_fragment_begin:ym,lights_fragment_maps:_m,lights_fragment_end:bm,lightprobes_pars_fragment:Mm,logdepthbuf_fragment:Sm,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Em,map_fragment:Am,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Pm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Lm,morphinstance_vertex:Dm,morphcolor_vertex:zm,morphnormal_vertex:Nm,morphtarget_pars_vertex:Um,morphtarget_vertex:Fm,normal_fragment_begin:km,normal_fragment_maps:Om,normal_pars_fragment:Bm,normal_pars_vertex:Hm,normal_vertex:Vm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:qm,iridescence_pars_fragment:Xm,opaque_fragment:Ym,packing:jm,premultiplied_alpha_fragment:Zm,project_vertex:Km,dithering_fragment:Jm,dithering_pars_fragment:Qm,roughnessmap_fragment:t0,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:n0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:a0,skinning_pars_vertex:o0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:h0,specularmap_pars_fragment:u0,tonemapping_fragment:d0,tonemapping_pars_fragment:f0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:x0,uv_vertex:v0,worldpos_vertex:y0,background_vert:_0,background_frag:b0,backgroundCube_vert:M0,backgroundCube_frag:S0,cube_vert:w0,cube_frag:T0,depth_vert:E0,depth_frag:A0,distance_vert:R0,distance_frag:C0,equirect_vert:P0,equirect_frag:I0,linedashed_vert:L0,linedashed_frag:D0,meshbasic_vert:z0,meshbasic_frag:N0,meshlambert_vert:U0,meshlambert_frag:F0,meshmatcap_vert:k0,meshmatcap_frag:O0,meshnormal_vert:B0,meshnormal_frag:H0,meshphong_vert:V0,meshphong_frag:G0,meshphysical_vert:W0,meshphysical_frag:$0,meshtoon_vert:q0,meshtoon_frag:X0,points_vert:Y0,points_frag:j0,shadow_vert:Z0,shadow_frag:K0,sprite_vert:J0,sprite_frag:Q0},Gr=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Mr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Vs(5,5,5),s=new ve({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:us});s.uniforms.tEquirect.value=e;let a=new pe(n,s),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=Le),new Ws(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},Zo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new pe(new Vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Pn||t.mapping===Zn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ko(r,t,e){return new Gr(r,{minFilter:ri,generateMipmaps:t,type:ii,colorSpace:cn,depthBuffer:e})}function Zs(r,t,e){return new ve({name:r,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:si,blending:us,depthTest:!1,depthWrite:!1})}function Zu(r){return Zs(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ku(r){return Zs(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tg=256,Ju=256,eg=512,Yc=class{constructor(t){this._cubeMapGenerator=new Zo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(qo(6/s),16),tg),o=Math.min(2*a,Ju),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ko(a,!1,!1),i.texture.minFilter=Le);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ig());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Pn||t.mapping===Zn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(qo(n),Ju),eg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ko(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ig(){return Zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},pn={basic:{uniforms:gi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:gi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:gi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:gi([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:gi([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:gi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:gi([yt.points,yt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:gi([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:gi([yt.common,yt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:gi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:gi([yt.sprite,yt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:gi([yt.common,yt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:gi([yt.lights,yt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};pn.physical={uniforms:gi([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Yo={r:0,b:0,g:0},ng=new jt,vd=new Xt;vd.set(-1,0,0,0,1,0,0,0,1);function sg(r,t,e,i,n,s){let a=new Kt(0),o=n===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Pn||v===Zn||v===ps||v===Dr)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,v=f.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(w,v));let M=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==M){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Yc(r)),v.renderTarget=m.fromTexture(b,M,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function g(w){let b=!1,v=x(w);v===null?S(a,o):v&&v.isColor&&(S(v,1),b=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(w,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new pe(new Vs(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:gs(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vd),c.material.toneMapped=le.getTransfer(v.colorSpace)!==xe,(h!==v||d!==v.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new pe(new wi(2,2),new ve({name:"BackgroundMaterial",uniforms:gs(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=le.getTransfer(v.colorSpace)!==xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=r.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,b){w.getRGB(Yo,Fc(r)),e.buffers.color.setClear(Yo.r,Yo.g,Yo.b,b,s)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:g,addToRenderList:y,dispose:_}}function rg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,a=!1;function o(L,C,P,z,k){let H=!1,B=d(L,z,P,C);s!==B&&(s=B,c(s.object)),H=f(L,z,P,k),H&&m(L,z,P,k),k!==null&&t.update(k,r.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(L,C,P,z),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function h(L){return r.deleteVertexArray(L)}function d(L,C,P,z){let k=z.wireframe===!0,H=i[C.id];H===void 0&&(H={},i[C.id]=H);let B=L.isInstancedMesh===!0?L.id:0,q=H[B];q===void 0&&(q={},H[B]=q);let W=q[P.id];W===void 0&&(W={},q[P.id]=W);let Z=W[k];return Z===void 0&&(Z=u(l()),W[k]=Z),Z}function u(L){let C=[],P=[],z=[];for(let k=0;k<e;k++)C[k]=0,P[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:z,object:L,attributes:{},index:null}}function f(L,C,P,z){let k=s.attributes,H=C.attributes,B=0,q=P.getAttributes();for(let W in q)if(q[W].location>=0){let at=k[W],ft=H[W];if(ft===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ft=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ft=L.instanceColor)),at===void 0||at.attribute!==ft||ft&&at.data!==ft.data)return!0;B++}return s.attributesNum!==B||s.index!==z}function m(L,C,P,z){let k={},H=C.attributes,B=0,q=P.getAttributes();for(let W in q)if(q[W].location>=0){let at=H[W];at===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(at=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(at=L.instanceColor));let ft={};ft.attribute=at,at&&at.data&&(ft.data=at.data),k[W]=ft,B++}s.attributes=k,s.attributesNum=B,s.index=z}function x(){let L=s.newAttributes;for(let C=0,P=L.length;C<P;C++)L[C]=0}function p(L){g(L,0)}function g(L,C){let P=s.newAttributes,z=s.enabledAttributes,k=s.attributeDivisors;P[L]=1,z[L]===0&&(r.enableVertexAttribArray(L),z[L]=1),k[L]!==C&&(r.vertexAttribDivisor(L,C),k[L]=C)}function y(){let L=s.newAttributes,C=s.enabledAttributes;for(let P=0,z=C.length;P<z;P++)C[P]!==L[P]&&(r.disableVertexAttribArray(P),C[P]=0)}function S(L,C,P,z,k,H,B){B===!0?r.vertexAttribIPointer(L,C,P,k,H):r.vertexAttribPointer(L,C,P,z,k,H)}function _(L,C,P,z){x();let k=z.attributes,H=P.getAttributes(),B=C.defaultAttributeValues;for(let q in H){let W=H[q];if(W.location>=0){let Z=k[q];if(Z===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let at=Z.normalized,ft=Z.itemSize,Rt=t.get(Z);if(Rt===void 0)continue;let j=Rt.buffer,pt=Rt.type,Mt=Rt.bytesPerElement,Pt=pt===r.INT||pt===r.UNSIGNED_INT||Z.gpuType===oo;if(Z.isInterleavedBufferAttribute){let xt=Z.data,Ut=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ze=Z.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ot=0;Ot<W.locationSize;Ot++)g(W.location+Ot,xt.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ot=0;Ot<W.locationSize;Ot++)p(W.location+Ot);r.bindBuffer(r.ARRAY_BUFFER,j);for(let Ot=0;Ot<W.locationSize;Ot++)S(W.location+Ot,ft/W.locationSize,pt,at,Ut*Mt,(ze+ft/W.locationSize*Ot)*Mt,Pt)}else{if(Z.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt,Z.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let xt=0;xt<W.locationSize;xt++)p(W.location+xt);r.bindBuffer(r.ARRAY_BUFFER,j);for(let xt=0;xt<W.locationSize;xt++)S(W.location+xt,ft/W.locationSize,pt,at,ft*Mt,ft/W.locationSize*xt*Mt,Pt)}}else if(B!==void 0){let at=B[q];if(at!==void 0)switch(at.length){case 2:r.vertexAttrib2fv(W.location,at);break;case 3:r.vertexAttrib3fv(W.location,at);break;case 4:r.vertexAttrib4fv(W.location,at);break;default:r.vertexAttrib1fv(W.location,at)}}}}y()}function w(){R();for(let L in i){let C=i[L];for(let P in C){let z=C[P];for(let k in z){let H=z[k];for(let B in H)h(H[B].object),delete H[B];delete z[k]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;let C=i[L.id];for(let P in C){let z=C[P];for(let k in z){let H=z[k];for(let B in H)h(H[B].object),delete H[B];delete z[k]}}delete i[L.id]}function v(L){for(let C in i){let P=i[C];for(let z in P){let k=P[z];if(k[L.id]===void 0)continue;let H=k[L.id];for(let B in H)h(H[B].object),delete H[B];delete k[L.id]}}}function M(L){for(let C in i){let P=i[C],z=L.isInstancedMesh===!0?L.id:0,k=P[z];if(k!==void 0){for(let H in k){let B=k[H];for(let q in B)h(B[q].object),delete B[q];delete k[H]}delete P[z],Object.keys(P).length===0&&delete i[C]}}}function R(){A(),a=!0,s!==n&&(s=n,c(s.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function ag(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function og(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==Ei&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ci&&v!==Ti&&!M&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,maxSamples:w,samples:b}}function lg(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Zi,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=r.get(d);if(!n||m===null||m.length===0||s&&!p)s?h(null):c();else{let y=s?0:i,S=y*4,_=g.clippingState||null;l.value=_,_=h(m,u,S,f);for(let w=0;w!==S;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,_=f;S!==x;++S,_+=4)a.copy(d[S]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Qu=256,cg=3,hg=20,yd=256,_d=16,ug=3,dg=new F,fg=new Kt,js=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=dg}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(fg));let p=new Ws(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qu,qo(t))}_fromTexture(t,e){t.mapping===Pn||t.mapping===Zn?this._setSize(t.image.length===0?Qu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ko(t,!1,!1),i=Math.log2(t)-cg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ko(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pg(),this._integrationMaterial=mg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/_d);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-ug)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(yd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gg());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function pg(){return Zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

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
	`)}function mg(){return Zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_d}},`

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
	`)}function gg(){return Zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hg}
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
	`)}function xg(r){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===ps||f===Dr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Gr(m.height);return x.fromEquirectangularTexture(r,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===ps||f===Dr,x=f===Pn||f===Zn;if(m||x){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new js(r)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return m&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new js(r)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===ps?u.mapping=Pn:f===Dr&&(u.mapping=Zn),u}function l(u){let f=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function vg(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&on("WebGLRenderer: "+i+" extension not supported."),n}}}function yg(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);let x=s.get(m);x&&(t.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],r.ARRAY_BUFFER)}function d(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.count:p.count-1,S=p.count>=65535?br:_r,_=new S(Math.ceil(y/3)*6,1),w=_.array;if(x!==null){let v=x.array;g=x.version;for(let M=0,R=0;M<y;M+=3){let A=v[M+0],L=v[M+1],C=v[M+2];w[R++]=A,w[R++]=L,w[R++]=L,w[R++]=C,w[R++]=C,w[R++]=A}}else{g=p.version;for(let v=0,M=0;v<y;v+=3){let R=v+0,A=v+1,L=v+2;w[M++]=R,w[M++]=A,w[M++]=A,w[M++]=L,w[M++]=L,w[M++]=R}}_.version=g;let b=s.get(m);b&&t.remove(b),s.set(m,_)}function u(m){let x=s.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&d(m)}else d(m);return s.get(m)}function f(){for(let m in n){let x=n[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function _g(r,t,e){let i;function n(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){r.drawElements(i,u,s,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(r.drawElementsInstanced(i,u,s,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bg(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Mg(r,t,e){let i=new WeakMap,n=new he;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let _=o.attributes.position.count*S,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*w*4*d),v=new xr(b,_,w,d);v.type=Ti,v.needsUpdate=!0;let M=S*4;for(let A=0;A<d;A++){let L=p[A],C=g[A],P=y[A],z=_*w*4*A;for(let k=0;k<L.count;k++){let H=k*M;f===!0&&(n.fromBufferAttribute(L,k),b[z+H+0]=n.x,b[z+H+1]=n.y,b[z+H+2]=n.z,b[z+H+3]=0),m===!0&&(n.fromBufferAttribute(C,k),b[z+H+4]=n.x,b[z+H+5]=n.y,b[z+H+6]=n.z,b[z+H+7]=0),x===!0&&(n.fromBufferAttribute(P,k),b[z+H+8]=n.x,b[z+H+9]=n.y,b[z+H+10]=n.z,b[z+H+11]=P.itemSize===4?n.w:1)}}u={count:d,texture:v,size:new Dt(_,w)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Sg(r,t,e,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var wg={[gc]:"LINEAR_TONE_MAPPING",[xc]:"REINHARD_TONE_MAPPING",[vc]:"CINEON_TONE_MAPPING",[yc]:"ACES_FILMIC_TONE_MAPPING",[bc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[_c]:"CUSTOM_TONE_MAPPING"};function Tg(r,t,e,i,n,s){let a=new Ue(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Fe;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let d=new $a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pe(h,d),f=new Cn(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,S=[],_=!1,w=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let M=0;M<S.length;M++){let R=S[M];R.setSize&&R.setSize(b,v)}},this.setEffects=function(b){S=b,_=S.length>0&&S[0].isRenderPass===!0;let v=a.width,M=a.height;S.length>0&&o===null&&(o=new Ue(v,M,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Ue(v,M,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let R=n===!0&&S.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new An(v,M),s===!0&&(c.format=dn,c.type=ms)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<S.length;A++){let L=S[A];L.setSize&&L.setSize(v,M),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,v){if(p||b.toneMapping===ki&&S.length===0)return!1;if(y=v,v!==null){let M=v.width,R=v.height;(a.width!==M||a.height!==R)&&this.setSize(M,R)}return _===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=ki,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=g,p=!0;let v=performance.now(),M=(v-w)/1e3;w=v;let R=a,A=o;for(let L=0;L<S.length;L++){let C=S[L];C.enabled!==!1&&(C.render(b,A,R,M),C.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,d.defines={},le.getTransfer(m)===xe&&(d.defines.SRGB_TRANSFER="");let L=wg[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(y),b.render(u,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var bd=new pi,Md=new An(1,1),Sd=new Sr(1),wd=new xr,Td=new Va,Ed=new Mr,td=[],ed=[],id=new Float32Array(16),nd=new Float32Array(9),sd=new Float32Array(4);function Ks(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=td[n];if(s===void 0&&(s=new Float32Array(n),td[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function je(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ze(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Qo(r,t){let e=ed[t];e===void 0&&(e=new Int32Array(t),ed[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Eg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Ag(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;r.uniform2fv(this.addr,t),Ze(e,t)}}function Rg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;r.uniform3fv(this.addr,t),Ze(e,t)}}function Cg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;r.uniform4fv(this.addr,t),Ze(e,t)}}function Pg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,i))return;sd.set(i),r.uniformMatrix2fv(this.addr,!1,sd),Ze(e,i)}}function Ig(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,i))return;nd.set(i),r.uniformMatrix3fv(this.addr,!1,nd),Ze(e,i)}}function Lg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,i))return;id.set(i),r.uniformMatrix4fv(this.addr,!1,id),Ze(e,i)}}function Dg(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function zg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;r.uniform2iv(this.addr,t),Ze(e,t)}}function Ng(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;r.uniform3iv(this.addr,t),Ze(e,t)}}function Ug(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;r.uniform4iv(this.addr,t),Ze(e,t)}}function Fg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function kg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;r.uniform2uiv(this.addr,t),Ze(e,t)}}function Og(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;r.uniform3uiv(this.addr,t),Ze(e,t)}}function Bg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;r.uniform4uiv(this.addr,t),Ze(e,t)}}function tl(r){return r.version===0&&(r.compareFunction=Dc,r.needsUpdate=!0),r}function Hg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=tl(Md):s=bd,e.setTexture2D(t||s,n)}function Vg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Td,n)}function Gg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=tl(Sd):s=Ed,e.setTextureCube(t||s,n)}function Wg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||wd,n)}function $g(r){switch(r){case 5126:return Eg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Pg;case 35675:return Ig;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return zg;case 35668:case 35672:return Ng;case 35669:case 35673:return Ug;case 5125:return Fg;case 36294:return kg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}function qg(r,t){r.uniform1fv(this.addr,t)}function Xg(r,t){let e=Ks(t,this.size,2);r.uniform2fv(this.addr,e)}function Yg(r,t){let e=Ks(t,this.size,3);r.uniform3fv(this.addr,e)}function jg(r,t){let e=Ks(t,this.size,4);r.uniform4fv(this.addr,e)}function Zg(r,t){let e=Ks(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Kg(r,t){let e=Ks(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Jg(r,t){let e=Ks(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Qg(r,t){r.uniform1iv(this.addr,t)}function tx(r,t){r.uniform2iv(this.addr,t)}function ex(r,t){r.uniform3iv(this.addr,t)}function ix(r,t){r.uniform4iv(this.addr,t)}function nx(r,t){r.uniform1uiv(this.addr,t)}function sx(r,t){r.uniform2uiv(this.addr,t)}function rx(r,t){r.uniform3uiv(this.addr,t)}function ax(r,t){r.uniform4uiv(this.addr,t)}function ox(r,t,e){let i=this.cache,n=t.length,s=Qo(e,n);je(i,s)||(r.uniform1iv(this.addr,s),Ze(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=tl(Md):a=bd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function lx(r,t,e){let i=this.cache,n=t.length,s=Qo(e,n);je(i,s)||(r.uniform1iv(this.addr,s),Ze(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Td,s[a])}function cx(r,t,e){let i=this.cache,n=t.length,s=Qo(e,n);je(i,s)||(r.uniform1iv(this.addr,s),Ze(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=tl(Sd):a=Ed;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function hx(r,t,e){let i=this.cache,n=t.length,s=Qo(e,n);je(i,s)||(r.uniform1iv(this.addr,s),Ze(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||wd,s[a])}function ux(r){switch(r){case 5126:return qg;case 35664:return Xg;case 35665:return Yg;case 35666:return jg;case 35674:return Zg;case 35675:return Kg;case 35676:return Jg;case 5124:case 35670:return Qg;case 35667:case 35671:return tx;case 35668:case 35672:return ex;case 35669:case 35673:return ix;case 5125:return nx;case 36294:return sx;case 36295:return rx;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}var jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$g(e.type)}},Zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ux(e.type)}},Kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},qc=/(\w+)(\])?(\[|\.)?/g;function rd(r,t){r.seq.push(t),r.map[t.id]=t}function dx(r,t,e){let i=r.name,n=i.length;for(qc.lastIndex=0;;){let s=qc.exec(i),a=qc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){rd(e,c===void 0?new jc(o,r,t):new Zc(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new Kc(o),rd(e,d)),e=d}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);dx(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ad(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var fx=37297,px=0;function mx(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var od=new Xt;function gx(r){le._getMatrix(od,le.workingColorSpace,r);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(r)){case gr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ld(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+mx(r.getShaderSource(t),o)}else return s}function xx(r,t){let e=gx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vx={[gc]:"Linear",[xc]:"Reinhard",[vc]:"Cineon",[yc]:"ACESFilmic",[bc]:"AgX",[Mc]:"Neutral",[_c]:"Custom"};function yx(r,t){let e=vx[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jo=new F;function _x(){le.getLuminanceCoefficients(jo);let r=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function Mx(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Sx(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Vr(r){return r!==""}function cd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(r){return r.replace(wx,Tx)}function Tx(r,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jc(e)}var Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(r){return r.replace(Ex,Ax)}function Ax(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function dd(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var Rx={[hs]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function Cx(r){return Rx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Px={[Zn]:"ENVMAP_MODE_REFRACTION"};function Ix(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Px[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lx={[mc]:"ENVMAP_BLENDING_MULTIPLY",[Iu]:"ENVMAP_BLENDING_MIX",[Lu]:"ENVMAP_BLENDING_ADD"};function Dx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Lx[r.combine]||"ENVMAP_BLENDING_NONE"}function zx(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Cx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ix(e),d=Dx(e),u=bx(e),f=Mx(s),m=n.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Vr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Vr).join(`
`),p.length>0&&(p+=`
`)):(x=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),p=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?ie.tonemapping_pars_fragment:"",e.toneMapping!==ki?yx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,xx("linearToOutputTexel",e.outputColorSpace),_x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),a=Jc(a),a=cd(a,e),a=hd(a,e),o=Jc(o),o=cd(o,e),o=hd(o,e),a=ud(a),o=ud(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+a,S=g+p+o,_=ad(n,n.VERTEX_SHADER,y),w=ad(n,n.FRAGMENT_SHADER,S);n.attachShader(m,_),n.attachShader(m,w),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function b(A){if(r.debug.checkShaderErrors){let L=n.getProgramInfoLog(m)||"",C=n.getShaderInfoLog(_)||"",P=n.getShaderInfoLog(w)||"",z=L.trim(),k=C.trim(),H=P.trim(),B=!0,q=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,m,_,w);else{let W=ld(n,_,"vertex"),Z=ld(n,w,"fragment");Gt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+W+`
`+Z)}else z!==""?$t("WebGLProgram: Program Info Log:",z):(k===""||H==="")&&(q=!1);q&&(A.diagnostics={runnable:B,programLog:z,vertexShader:{log:k,prefix:x},fragmentShader:{log:H,prefix:p}})}n.deleteShader(_),n.deleteShader(w),v=new Ys(n,m),M=Sx(n,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(m,fx)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=px++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=w,this}var Nx=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new th(t),e.set(t,i)),i}},th=class{constructor(t){this.id=Nx++,this.code=t,this.usedTimes=0}};function Ux(r){return r===Kn||r===kr||r===Or}function Fx(r,t,e,i,n,s){let a=new vr,o=new Qc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,M,R,A,L,C){let P=A.fog,z=L.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||k,H),q=u[v.type],W=i.precision;v.precision!==null&&(W=i.getMaxPrecision(v.precision),W!==v.precision&&$t("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let Z=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,at=Z!==void 0?Z.length:0,ft=0;z.morphAttributes.position!==void 0&&(ft=1),z.morphAttributes.normal!==void 0&&(ft=2),z.morphAttributes.color!==void 0&&(ft=3);let Rt,j,pt,Mt;if(q){let bt=pn[q];Rt=bt.vertexShader,j=bt.fragmentShader}else{Rt=v.vertexShader,j=v.fragmentShader;let bt=o.getVertexShaderStage(v),ee=o.getFragmentShaderStage(v);o.update(v,bt,ee),pt=bt.id,Mt=ee.id}let Pt=r.getRenderTarget(),xt=r.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,ze=L.isBatchedMesh===!0,Ot=!!v.map,de=!!v.matcap,Me=!!B,ne=Me&&B.isPMREMTexture===!0,Ve=!!v.aoMap,Ae=!!v.lightMap,_i=!!v.bumpMap&&v.wireframe===!1,Se=!!v.normalMap,bi=!!v.displacementMap,Ge=!!v.emissiveMap,Ht=!!v.metalnessMap,Jt=!!v.roughnessMap,wt=v.anisotropy>0,N=v.clearcoat>0,ge=v.diffuseRoughness>0,Yt=v.dispersion>0,se=v.retroreflectivity>0,ot=v.iridescence>0,be=v.sheen>0,Ct=v.transmission>0,zt=wt&&!!v.anisotropyMap,I=N&&!!v.clearcoatMap,T=N&&!!v.clearcoatNormalMap,V=N&&!!v.clearcoatRoughnessMap,it=ge&&!!v.diffuseRoughnessMap,et=ot&&!!v.iridescenceMap,ct=ot&&!!v.iridescenceThicknessMap,dt=be&&!!v.sheenColorMap,Q=be&&!!v.sheenRoughnessMap,tt=!!v.specularMap,ht=!!v.specularColorMap,Tt=!!v.specularIntensityMap,D=Ct&&!!v.transmissionMap,J=Ct&&!!v.thicknessMap,nt=!!v.gradientMap,lt=!!v.alphaMap,vt=v.alphaTest>0,_t=!!v.alphaHash,Vt=!!v.extensions,st=ki;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(st=r.toneMapping);let Qt=ne?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Lt={shaderID:q,shaderType:v.type,shaderName:v.name,vertexShader:Rt,fragmentShader:j,defines:v.defines,customVertexShaderID:pt,customFragmentShaderID:Mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:ze,batchingColor:ze&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,outputColorSpace:Pt===null?r.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ot,matcap:de,envMap:Me,envMapMode:Me&&B.mapping,envMapPMREM:ne,envMapMaxLod:ne?Qt.length-1:null,envMapSize:ne?Qt[0].width:null,aoMap:Ve,lightMap:Ae,bumpMap:_i,normalMap:Se,displacementMap:bi,emissiveMap:Ge,normalMapObjectSpace:Se&&v.normalMapType===Nu,normalMapTangentSpace:Se&&v.normalMapType===$o,packedNormalMap:Se&&v.normalMapType===$o&&Ux(v.normalMap.format),metalnessMap:Ht,roughnessMap:Jt,anisotropy:wt,anisotropyMap:zt,clearcoat:N,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:ge,diffuseRoughnessMap:it,dispersion:Yt,retroreflection:se,iridescence:ot,iridescenceMap:et,iridescenceThicknessMap:ct,sheen:be,sheenColorMap:dt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:ht,specularIntensityMap:Tt,transmission:Ct,transmissionMap:D,thicknessMap:J,gradientMap:nt,opaque:v.transparent===!1&&v.blending===qs&&v.alphaToCoverage===!1,alphaMap:lt,alphaTest:vt,alphaHash:_t,combine:v.combine,mapUv:Ot&&f(v.map.channel),aoMapUv:Ve&&f(v.aoMap.channel),lightMapUv:Ae&&f(v.lightMap.channel),bumpMapUv:_i&&f(v.bumpMap.channel),normalMapUv:Se&&f(v.normalMap.channel),displacementMapUv:bi&&f(v.displacementMap.channel),emissiveMapUv:Ge&&f(v.emissiveMap.channel),metalnessMapUv:Ht&&f(v.metalnessMap.channel),roughnessMapUv:Jt&&f(v.roughnessMap.channel),anisotropyMapUv:zt&&f(v.anisotropyMap.channel),clearcoatMapUv:I&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(v.sheenRoughnessMap.channel),specularMapUv:tt&&f(v.specularMap.channel),specularColorMapUv:ht&&f(v.specularColorMap.channel),specularIntensityMapUv:Tt&&f(v.specularIntensityMap.channel),transmissionMapUv:D&&f(v.transmissionMap.channel),thicknessMapUv:J&&f(v.thicknessMap.channel),alphaMapUv:lt&&f(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Se||wt),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Ot||lt),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&Se===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:ft,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(bt=>bt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:st,decodeVideoTexture:Ot&&v.map.isVideoTexture===!0&&le.getTransfer(v.map.colorSpace)===xe,decodeVideoTextureEmissive:Ge&&v.emissiveMap.isVideoTexture===!0&&le.getTransfer(v.emissiveMap.colorSpace)===xe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===De,flipSided:v.side===si,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)M.push(R),M.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(M,v),g(M,v)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function g(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let M=u[v.type],R;if(M){let A=pn[M];R=Xo.clone(A.uniforms)}else R=v.uniforms;return R}function S(v,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new zx(r,M,v,n),c.push(R),h.set(M,R)),R}function _(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:b}}function kx(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Ox(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function fd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function pd(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,x,p,g){let y=r[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},r[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=p,y.group=g),t++,y}function l(u,f,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let S=o(u,f,m,x,p,g);m.transmission>0?i.push(S):m.transparent===!0?n.push(S):e.push(S)}function c(u,f,m,x,p,g){let y=o(u,f,m,x,p,g);m.transmission>0?i.unshift(y):m.transparent===!0?n.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||Ox),i.length>1&&i.sort(f||fd),n.length>1&&n.sort(f||fd)}function d(){for(let u=t,f=r.length;u<f;u++){let m=r[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:d,sort:h}}function Bx(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new pd,r.set(i,[a])):n>=s.length?(a=new pd,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Hx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Kt};break;case"SpotLight":e={position:new F,direction:new F,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new F,halfWidth:new F,halfHeight:new F};break}return r[t.id]=e,e}}}function Vx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Gx=0;function Wx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function $x(r){let t=new Hx,e=Vx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new F,s=new jt,a=new jt;function o(c){let h=0,d=0,u=0,f=0,m=0,x=0,p=0,g=0,y=0,S=0,_=0,w=0,b=0,v=0,M=0,R=0;c.sort(Wx);for(let L=0,C=c.length;L<C;L++){let P=c[L],z=P.color,k=P.intensity,H=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Kn?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*k,d+=z.g*k,u+=z.b*k;else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Z=e.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=Z,i.sunShadowMap[m]=B;let at=W.getViewportCount();for(let ft=0;ft<at;ft++)i.sunShadowMatrix[x+ft]=W.getMatrix(ft),i.sunShadowCascade[x+ft]=W._cascadeData[ft];x+=at,m++}i.sun[f]=q,f++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Z=e.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=q,p++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(z).multiplyScalar(k),q.distance=H,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[y]=q;let W=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,W.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[y]=W.matrix,P.castShadow){let Z=e.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=B,v++}y++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(z).multiplyScalar(k),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=q,S++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let W=P.shadow,Z=e.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=q,g++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(k),q.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[_]=q,_++}}S>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let A=i.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==S||A.hemiLength!==_||A.numSunShadows!==m||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==M)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=S,i.point.length=g,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=p,A.pointLength=g,A.spotLength=y,A.rectAreaLength=S,A.hemiLength=_,A.numSunShadows=m,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=M,i.version=Gx++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let _=c[y];if(_.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),d++}else if(_.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),u++}else if(_.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function md(r){let t=new $x(r),e=[],i=[],n=[];function s(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qx(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new md(r),t.set(n,[o])):s>=a.length?(o=new md(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`,jx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Zx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],gd=new jt,Hr=new F,Xc=new F;function Kx(r,t,e){let i=new $n,n=new Dt,s=new Dt,a=new he,o=new Rn,l=new qa,c={},h=e.maxTextureSize,d={[jn]:si,[si]:jn,[De]:De},u=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Xx,fragmentShader:Yx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Fe;m.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pe(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let g=this.type;this.render=function(b,v,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===pu&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);let R=r.getRenderTarget(),A=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),C=r.state;C.setBlending(us),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=g!==this.type;P&&v.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=b.length;z<k;z++){let H=b[z],B=H.shadow;if(B===void 0){$t("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let q=B.getFrameExtents();n.multiply(q),s.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/q.x),n.x=s.x*q.x,B.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/q.y),n.y=s.y*q.y,B.mapSize.y=s.y));let W=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===$s){if(H.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ue(n.x,n.y,{format:Kn,type:ii,minFilter:Le,magFilter:Le,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new An(n.x,n.y,Ti),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=ln,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pe,B.map.depthTexture.magFilter=Pe}else H.isPointLight?(B.map=new Gr(n.x),B.map.depthTexture=new Sr(n.x,Ki)):(B.map=new Ue(n.x,n.y),B.map.depthTexture=new An(n.x,n.y,Ki)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=ln,this.type===hs?(B.map.depthTexture.compareFunction=W?Lc:Ic,B.map.depthTexture.minFilter=Le,B.map.depthTexture.magFilter=Le):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pe,B.map.depthTexture.magFilter=Pe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,M);let at=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let ft=0;ft<Z;ft++){let Rt=B.getCamera(ft);if(H.isPointLight){let j=B.camera,pt=B.matrix,Mt=H.distance||j.far;Mt!==j.far&&(j.far=Mt,j.updateProjectionMatrix()),Hr.setFromMatrixPosition(H.matrixWorld),j.position.copy(Hr),Xc.copy(j.position),Xc.add(jx[ft]),j.up.copy(Zx[ft]),j.lookAt(Xc),j.updateMatrixWorld(),pt.makeTranslation(-Hr.x,-Hr.y,-Hr.z),gd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(gd,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,ft),r.clear();else{ft===0&&(r.setRenderTarget(B.map),r.clear());let j=B.getViewport(ft);a.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),C.viewport(a)}i=B.getFrustum(ft),_(v,M,Rt,H,at,this.type)}B.isPointLightShadow!==!0&&this.type===$s&&y(B,M),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,r.setRenderTarget(R,A,L)};function y(b,v){let M=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ue(n.x,n.y,{format:Kn,type:ii}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(v,null,M,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(v,null,M,f,x,null)}function S(b,v,M,R){let A=null,L=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let C=A.uuid,P=v.uuid,z=c[C];z===void 0&&(z={},c[C]=z);let k=z[P];k===void 0&&(k=A.clone(),z[P]=k,v.addEventListener("dispose",w)),A=k}if(A.visible=v.visible,A.wireframe=v.wireframe,R===$s?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:d[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=r.properties.get(A);C.light=M}return A}function _(b,v,M,R,A,L){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===$s)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let z=t.update(b),k=b.material;if(Array.isArray(k)){let H=z.groups;for(let B=0,q=H.length;B<q;B++){let W=H[B],Z=k[W.materialIndex];if(Z&&Z.visible){let at=S(b,Z,R,L);b.onBeforeShadow(r,b,v,M,z,at,W),r.renderBufferDirect(M,null,z,at,b,W),b.onAfterShadow(r,b,v,M,z,at,W)}}}else if(k.visible){let H=S(b,k,R,L);b.onBeforeShadow(r,b,v,M,z,H,null),r.renderBufferDirect(M,null,z,H,b,null),b.onAfterShadow(r,b,v,M,z,H,null)}}let P=b.children;for(let z=0,k=P.length;z<k;z++)_(P[z],v,M,R,A,L)}function w(b){b.target.removeEventListener("dispose",w);for(let M in c){let R=c[M],A=b.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Jx(r,t){function e(){let D=!1,J=new he,nt=null,lt=new he(0,0,0,0);return{setMask:function(vt){nt!==vt&&!D&&(r.colorMask(vt,vt,vt,vt),nt=vt)},setLocked:function(vt){D=vt},setClear:function(vt,_t,Vt,st,Qt){Qt===!0&&(vt*=st,_t*=st,Vt*=st),J.set(vt,_t,Vt,st),lt.equals(J)===!1&&(r.clearColor(vt,_t,Vt,st),lt.copy(J))},reset:function(){D=!1,nt=null,lt.set(-1,0,0,0)}}}function i(){let D=!1,J=!1,nt=null,lt=null,vt=null;return{setReversed:function(_t){if(J!==_t){let Vt=t.get("EXT_clip_control");_t?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),J=_t;let st=vt;vt=null,this.setClear(st)}},getReversed:function(){return J},setTest:function(_t){_t?xt(r.DEPTH_TEST):Ut(r.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!D&&(r.depthMask(_t),nt=_t)},setFunc:function(_t){if(J&&(_t=qu[_t]),lt!==_t){switch(_t){case Pa:r.depthFunc(r.NEVER);break;case Ia:r.depthFunc(r.ALWAYS);break;case La:r.depthFunc(r.LESS);break;case Ns:r.depthFunc(r.LEQUAL);break;case Da:r.depthFunc(r.EQUAL);break;case za:r.depthFunc(r.GEQUAL);break;case Na:r.depthFunc(r.GREATER);break;case Ua:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}lt=_t}},setLocked:function(_t){D=_t},setClear:function(_t){vt!==_t&&(vt=_t,J&&(_t=1-_t),r.clearDepth(_t))},reset:function(){D=!1,nt=null,lt=null,vt=null,J=!1}}}function n(){let D=!1,J=null,nt=null,lt=null,vt=null,_t=null,Vt=null,st=null,Qt=null;return{setTest:function(Lt){D||(Lt?xt(r.STENCIL_TEST):Ut(r.STENCIL_TEST))},setMask:function(Lt){J!==Lt&&!D&&(r.stencilMask(Lt),J=Lt)},setFunc:function(Lt,bt,ee){(nt!==Lt||lt!==bt||vt!==ee)&&(r.stencilFunc(Lt,bt,ee),nt=Lt,lt=bt,vt=ee)},setOp:function(Lt,bt,ee){(_t!==Lt||Vt!==bt||st!==ee)&&(r.stencilOp(Lt,bt,ee),_t=Lt,Vt=bt,st=ee)},setLocked:function(Lt){D=Lt},setClear:function(Lt){Qt!==Lt&&(r.clearStencil(Lt),Qt=Lt)},reset:function(){D=!1,J=null,nt=null,lt=null,vt=null,_t=null,Vt=null,st=null,Qt=null}}}let s=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,S=null,_=null,w=null,b=null,v=null,M=new Kt(0,0,0),R=0,A=!1,L=null,C=null,P=null,z=null,k=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=q>=2);let Z=null,at={},ft=r.getParameter(r.SCISSOR_BOX),Rt=r.getParameter(r.VIEWPORT),j=new he().fromArray(ft),pt=new he().fromArray(Rt);function Mt(D,J,nt,lt){let vt=new Uint8Array(4),_t=r.createTexture();r.bindTexture(D,_t),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Vt=0;Vt<nt;Vt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(J,0,r.RGBA,1,1,lt,0,r.RGBA,r.UNSIGNED_BYTE,vt):r.texImage2D(J+Vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,vt);return _t}let Pt={};Pt[r.TEXTURE_2D]=Mt(r.TEXTURE_2D,r.TEXTURE_2D,1),Pt[r.TEXTURE_CUBE_MAP]=Mt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[r.TEXTURE_2D_ARRAY]=Mt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Pt[r.TEXTURE_3D]=Mt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(r.DEPTH_TEST),a.setFunc(Ns),Se(!1),bi(hc),xt(r.CULL_FACE),Ae(us);function xt(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function Ut(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function ze(D,J){return D===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===J&&u[r.READ_FRAMEBUFFER]===J?!1:(r.bindFramebuffer(r.FRAMEBUFFER,J),u[r.DRAW_FRAMEBUFFER]=J,u[r.READ_FRAMEBUFFER]=J,!0):u[D]===J?!1:(r.bindFramebuffer(D,J),u[D]=J,!0)}function Ot(D){return D===r.FRAMEBUFFER&&(D=r.DRAW_FRAMEBUFFER),u[D]||null}function de(D,J){let nt=m,lt=!1;if(D){nt=f.get(J),nt===void 0&&(nt=[],f.set(J,nt));let vt=D.textures;if(nt.length!==vt.length||nt[0]!==r.COLOR_ATTACHMENT0){for(let _t=0,Vt=vt.length;_t<Vt;_t++)nt[_t]=r.COLOR_ATTACHMENT0+_t;nt.length=vt.length,lt=!0}}else nt[0]!==r.BACK&&(nt[0]=r.BACK,lt=!0);lt&&r.drawBuffers(nt)}function Me(D){return x!==D?(r.useProgram(D),x=D,!0):!1}let ne={[fs]:r.FUNC_ADD,[mu]:r.FUNC_SUBTRACT,[gu]:r.FUNC_REVERSE_SUBTRACT};ne[xu]=r.MIN,ne[vu]=r.MAX;let Ve={[yu]:r.ZERO,[Ri]:r.ONE,[_u]:r.SRC_COLOR,[fc]:r.SRC_ALPHA,[Eu]:r.SRC_ALPHA_SATURATE,[wu]:r.DST_COLOR,[Mu]:r.DST_ALPHA,[bu]:r.ONE_MINUS_SRC_COLOR,[pc]:r.ONE_MINUS_SRC_ALPHA,[Tu]:r.ONE_MINUS_DST_COLOR,[Su]:r.ONE_MINUS_DST_ALPHA,[Au]:r.CONSTANT_COLOR,[Ru]:r.ONE_MINUS_CONSTANT_COLOR,[Cu]:r.CONSTANT_ALPHA,[Pu]:r.ONE_MINUS_CONSTANT_ALPHA};function Ae(D,J,nt,lt,vt,_t,Vt,st,Qt,Lt){if(D===us){p===!0&&(Ut(r.BLEND),p=!1);return}if(p===!1&&(xt(r.BLEND),p=!0),D!==ds){if(D!==g||Lt!==A){if((y!==fs||w!==fs)&&(r.blendEquation(r.FUNC_ADD),y=fs,w=fs),Lt)switch(D){case qs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Lr:r.blendFunc(r.ONE,r.ONE);break;case uc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case dc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Gt("WebGLState: Invalid blending: ",D);break}else switch(D){case qs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Lr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case uc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",D);break}S=null,_=null,b=null,v=null,M.set(0,0,0),R=0,g=D,A=Lt}return}vt=vt||J,_t=_t||nt,Vt=Vt||lt,(J!==y||vt!==w)&&(r.blendEquationSeparate(ne[J],ne[vt]),y=J,w=vt),(nt!==S||lt!==_||_t!==b||Vt!==v)&&(r.blendFuncSeparate(Ve[nt],Ve[lt],Ve[_t],Ve[Vt]),S=nt,_=lt,b=_t,v=Vt),(st.equals(M)===!1||Qt!==R)&&(r.blendColor(st.r,st.g,st.b,Qt),M.copy(st),R=Qt),g=D,A=!1}function _i(D,J){D.side===De?Ut(r.CULL_FACE):xt(r.CULL_FACE);let nt=D.side===si;J&&(nt=!nt),Se(nt),D.blending===qs&&D.transparent===!1?Ae(us):Ae(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let lt=D.stencilWrite;o.setTest(lt),lt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ht(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(r.SAMPLE_ALPHA_TO_COVERAGE):Ut(r.SAMPLE_ALPHA_TO_COVERAGE)}function Se(D){L!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),L=D)}function bi(D){D!==du?(xt(r.CULL_FACE),D!==C&&(D===hc?r.cullFace(r.BACK):D===fu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ut(r.CULL_FACE),C=D}function Ge(D){D!==P&&(B&&r.lineWidth(D),P=D)}function Ht(D,J,nt){D?(xt(r.POLYGON_OFFSET_FILL),(z!==J||k!==nt)&&(z=J,k=nt,a.getReversed()&&(J=-J,nt=-nt),r.polygonOffset(J,nt))):Ut(r.POLYGON_OFFSET_FILL)}function Jt(D){D?xt(r.SCISSOR_TEST):Ut(r.SCISSOR_TEST)}function wt(D){D===void 0&&(D=r.TEXTURE0+H-1),Z!==D&&(r.activeTexture(D),Z=D)}function N(D,J,nt){nt===void 0&&(Z===null?nt=r.TEXTURE0+H-1:nt=Z);let lt=at[nt];lt===void 0&&(lt={type:void 0,texture:void 0},at[nt]=lt),(lt.type!==D||lt.texture!==J)&&(Z!==nt&&(r.activeTexture(nt),Z=nt),r.bindTexture(D,J||Pt[D]),lt.type=D,lt.texture=J)}function ge(){let D=at[Z];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Yt(){try{r.compressedTexImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function se(){try{r.compressedTexImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function ot(){try{r.texSubImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function be(){try{r.texSubImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Ct(){try{r.compressedTexSubImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function zt(){try{r.compressedTexSubImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function I(){try{r.texStorage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function T(){try{r.texStorage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function V(){try{r.texImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function it(){try{r.texImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function et(D){return d[D]!==void 0?d[D]:r.getParameter(D)}function ct(D,J){d[D]!==J&&(r.pixelStorei(D,J),d[D]=J)}function dt(D){j.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function Q(D){pt.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),pt.copy(D))}function tt(D,J){let nt=c.get(J);nt===void 0&&(nt=new WeakMap,c.set(J,nt));let lt=nt.get(D);lt===void 0&&(lt=r.getUniformBlockIndex(J,D.name),r.uniformBlockBinding(J,lt,lt),nt.set(D,lt))}function ht(D,J,nt){let vt=c.get(J).get(D);l[vt]!==nt&&(r.bindBufferBase(r.UNIFORM_BUFFER,vt,nt),l[vt]=nt)}function Tt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,at={},u={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,S=null,_=null,w=null,b=null,v=null,M=new Kt(0,0,0),R=0,A=!1,L=null,C=null,P=null,z=null,k=null,j.set(0,0,r.canvas.width,r.canvas.height),pt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:xt,disable:Ut,bindFramebuffer:ze,getBoundFramebuffer:Ot,drawBuffers:de,useProgram:Me,setBlending:Ae,setMaterial:_i,setFlipSided:Se,setCullFace:bi,setLineWidth:Ge,setPolygonOffset:Ht,setScissorTest:Jt,activeTexture:wt,bindTexture:N,unbindTexture:ge,compressedTexImage2D:Yt,compressedTexImage3D:se,texImage2D:V,texImage3D:it,pixelStorei:ct,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:ht,texStorage2D:I,texStorage3D:T,texSubImage2D:ot,texSubImage3D:be,compressedTexSubImage2D:Ct,compressedTexSubImage3D:zt,scissor:dt,viewport:Q,reset:Tt}}function Qx(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return p?new OffscreenCanvas(I,T):Fs("canvas")}function y(I,T,V){let it=1,et=zt(I);if((et.width>V||et.height>V)&&(it=V/Math.max(et.width,et.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ct=Math.floor(it*et.width),dt=Math.floor(it*et.height);u===void 0&&(u=g(ct,dt));let Q=T?g(ct,dt):u;return Q.width=ct,Q.height=dt,Q.getContext("2d").drawImage(I,0,0,ct,dt),$t("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ct+"x"+dt+")."),Q}else return"data"in I&&$t("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function S(I){return I.type===Ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function _(I){r.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(I,T,V,it,et,ct=!1){if(I!==null){if(r[I]!==void 0)return r[I];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===r.RED&&(V===r.FLOAT&&(Q=r.R32F),V===r.HALF_FLOAT&&(Q=r.R16F),V===r.UNSIGNED_BYTE&&(Q=r.R8),V===r.UNSIGNED_SHORT&&dt&&(Q=dt.R16_EXT),V===r.SHORT&&dt&&(Q=dt.R16_SNORM_EXT)),T===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(Q=r.R8UI),V===r.UNSIGNED_SHORT&&(Q=r.R16UI),V===r.UNSIGNED_INT&&(Q=r.R32UI),V===r.BYTE&&(Q=r.R8I),V===r.SHORT&&(Q=r.R16I),V===r.INT&&(Q=r.R32I)),T===r.RG&&(V===r.FLOAT&&(Q=r.RG32F),V===r.HALF_FLOAT&&(Q=r.RG16F),V===r.UNSIGNED_BYTE&&(Q=r.RG8),V===r.UNSIGNED_SHORT&&dt&&(Q=dt.RG16_EXT),V===r.SHORT&&dt&&(Q=dt.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(Q=r.RG8UI),V===r.UNSIGNED_SHORT&&(Q=r.RG16UI),V===r.UNSIGNED_INT&&(Q=r.RG32UI),V===r.BYTE&&(Q=r.RG8I),V===r.SHORT&&(Q=r.RG16I),V===r.INT&&(Q=r.RG32I)),T===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(Q=r.RGB8UI),V===r.UNSIGNED_SHORT&&(Q=r.RGB16UI),V===r.UNSIGNED_INT&&(Q=r.RGB32UI),V===r.BYTE&&(Q=r.RGB8I),V===r.SHORT&&(Q=r.RGB16I),V===r.INT&&(Q=r.RGB32I)),T===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(Q=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(Q=r.RGBA16UI),V===r.UNSIGNED_INT&&(Q=r.RGBA32UI),V===r.BYTE&&(Q=r.RGBA8I),V===r.SHORT&&(Q=r.RGBA16I),V===r.INT&&(Q=r.RGBA32I)),T===r.RGB&&(V===r.UNSIGNED_SHORT&&dt&&(Q=dt.RGB16_EXT),V===r.SHORT&&dt&&(Q=dt.RGB16_SNORM_EXT),V===r.UNSIGNED_INT_5_9_9_9_REV&&(Q=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(Q=r.R11F_G11F_B10F)),T===r.RGBA){let tt=ct?gr:le.getTransfer(et);V===r.FLOAT&&(Q=r.RGBA32F),V===r.HALF_FLOAT&&(Q=r.RGBA16F),V===r.UNSIGNED_BYTE&&(Q=tt===xe?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT&&dt&&(Q=dt.RGBA16_EXT),V===r.SHORT&&dt&&(Q=dt.RGBA16_SNORM_EXT),V===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(I,T){let V;return I?T===null||T===Ki||T===ms?V=r.DEPTH24_STENCIL8:T===Ti?V=r.DEPTH32F_STENCIL8:T===Xs&&(V=r.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ki||T===ms?V=r.DEPTH_COMPONENT24:T===Ti?V=r.DEPTH_COMPONENT32F:T===Xs&&(V=r.DEPTH_COMPONENT16),V}function M(I,T){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pe&&I.minFilter!==Le?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=new WeakRef(I);i.get(I).__ref=T,m.add(T),x.register(I,T,T)}function A(I){let T=i.get(I).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function L(I){P(I.target)}function C(I){z(I.target)}function P(I){I.removeEventListener("dispose",L),A(I),H(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function z(I){I.removeEventListener("dispose",C),A(I),q(I)}function k(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):P(T))}m.clear(),d.clear()}function H(I){let T=i.get(I);if(T.__webglInit===void 0)return;let V=I.source,it=f.get(V);if(it){let et=it[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(I),Object.keys(it).length===0&&f.delete(V)}i.remove(I)}function B(I){let T=i.get(I);r.deleteTexture(T.__webglTexture);let V=I.source,it=f.get(V);delete it[T.__cacheKey],a.memory.textures--}function q(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&P(V),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let ct=0;ct<T.__webglFramebuffer[et].length;ct++)r.deleteFramebuffer(T.__webglFramebuffer[et][ct]);else r.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)r.deleteFramebuffer(T.__webglFramebuffer[et]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let it=I.textures;for(let et=0,ct=it.length;et<ct;et++){let dt=i.get(it[et]);dt.__webglTexture&&(r.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(it[et])}i.remove(I)}let W=0;function Z(){W=0}function at(){return W}function ft(I){W=I}function Rt(){let I=W;return I>=n.maxTextures&&$t("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,I}function j(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function pt(I,T){let V=i.get(I);if(I.isVideoTexture&&be(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let it=I.image;if(it===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(V,I,T);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+T)}function Mt(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Ae(V,I,T);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+T)}function Pt(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Ae(V,I,T);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+T)}function xt(I,T){let V=i.get(I);if(I.version>0&&V.__version!==I.version){_i(V,I,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+T)}let Ut={[Fi]:r.REPEAT,[an]:r.CLAMP_TO_EDGE,[Fa]:r.MIRRORED_REPEAT},ze={[Pe]:r.NEAREST,[ao]:r.NEAREST_MIPMAP_NEAREST,[wc]:r.NEAREST_MIPMAP_LINEAR,[Le]:r.LINEAR,[Du]:r.LINEAR_MIPMAP_NEAREST,[ri]:r.LINEAR_MIPMAP_LINEAR},Ot={[Fu]:r.NEVER,[Dc]:r.ALWAYS,[ku]:r.LESS,[Ic]:r.LEQUAL,[Ou]:r.EQUAL,[Lc]:r.GEQUAL,[Bu]:r.GREATER,[Hu]:r.NOTEQUAL};function de(I,T){let V=T.magFilter,it=T.minFilter;if(T.type===Ti&&T.format!==ln&&T.format!==dn&&t.has("OES_texture_float_linear")===!1&&((V!==Pe||it!==Pe&&it!==ao)&&on("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Pe,it=it!==Pe&&it!==Le&&T.mipmaps.length>0?ao:Pe),r.texParameteri(I,r.TEXTURE_WRAP_S,Ut[T.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,Ut[T.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,Ut[T.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,ze[V]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,ze[it]),T.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,Ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pe||T.minFilter!==wc&&T.minFilter!==ri||T.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Me(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",L),R(T));let it=T.source,et=f.get(it);et===void 0&&(et={},f.set(it,et));let ct=j(T);if(ct!==I.__cacheKey){et[ct]===void 0&&(et[ct]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[ct].usedTimes++;let dt=et[I.__cacheKey];dt!==void 0&&(et[I.__cacheKey].usedTimes--,dt.usedTimes===0&&B(T)),I.__cacheKey=ct,I.__webglTexture=et[ct].texture}return V}function ne(I,T,V){return Math.floor(Math.floor(I/V)/T)}function Ve(I,T,V,it){let ct=I.updateRanges;if(ct.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,V,it,T.data);else{ct.sort((Tt,D)=>Tt.start-D.start);let dt=0;for(let Tt=1;Tt<ct.length;Tt++){let D=ct[dt],J=ct[Tt],nt=D.start+D.count,lt=ne(J.start,T.width,4),vt=ne(D.start,T.width,4);J.start<=nt+1&&lt===vt&&ne(J.start+J.count-1,T.width,4)===lt?D.count=Math.max(D.count,J.start+J.count-D.start):(++dt,ct[dt]=J)}ct.length=dt+1;let Q=e.getParameter(r.UNPACK_ROW_LENGTH),tt=e.getParameter(r.UNPACK_SKIP_PIXELS),ht=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,D=ct.length;Tt<D;Tt++){let J=ct[Tt],nt=Math.floor(J.start/4),lt=Math.ceil(J.count/4),vt=nt%T.width,_t=Math.floor(nt/T.width),Vt=lt,st=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(r.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(r.TEXTURE_2D,0,vt,_t,Vt,st,V,it,T.data)}I.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,Q),e.pixelStorei(r.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(r.UNPACK_SKIP_ROWS,ht)}}function Ae(I,T,V){let it=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=r.TEXTURE_3D);let et=Me(I,T),ct=T.source;e.bindTexture(it,I.__webglTexture,r.TEXTURE0+V);let dt=i.get(ct);if(ct.version!==dt.__version||et===!0){if(e.activeTexture(r.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=le.getPrimaries(le.workingColorSpace),Qt=T.colorSpace===In?null:le.getPrimaries(T.colorSpace),Lt=T.colorSpace===In||st===Qt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let tt=y(T.image,!1,n.maxTextureSize);tt=Ct(T,tt);let ht=s.convert(T.format,T.colorSpace),Tt=s.convert(T.type),D=b(T.internalFormat,ht,Tt,T.normalized,T.colorSpace,T.isVideoTexture);de(it,T);let J,nt=T.mipmaps,lt=T.isVideoTexture!==!0,vt=dt.__version===void 0||et===!0,_t=ct.dataReady,Vt=M(T,tt);if(T.isDepthTexture)D=v(T.format===dn,T.type),vt&&(lt?e.texStorage2D(r.TEXTURE_2D,1,D,tt.width,tt.height):e.texImage2D(r.TEXTURE_2D,0,D,tt.width,tt.height,0,ht,Tt,null));else if(T.isDataTexture)if(nt.length>0){lt&&vt&&e.texStorage2D(r.TEXTURE_2D,Vt,D,nt[0].width,nt[0].height);for(let st=0,Qt=nt.length;st<Qt;st++)J=nt[st],lt?_t&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,J.width,J.height,ht,Tt,J.data):e.texImage2D(r.TEXTURE_2D,st,D,J.width,J.height,0,ht,Tt,J.data);T.generateMipmaps=!1}else lt?(vt&&e.texStorage2D(r.TEXTURE_2D,Vt,D,tt.width,tt.height),_t&&Ve(T,tt,ht,Tt)):e.texImage2D(r.TEXTURE_2D,0,D,tt.width,tt.height,0,ht,Tt,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){lt&&vt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Vt,D,nt[0].width,nt[0].height,tt.depth);for(let st=0,Qt=nt.length;st<Qt;st++)if(J=nt[st],T.format!==Ei)if(ht!==null)if(lt){if(_t)if(T.layerUpdates.size>0){let Lt=Bc(J.width,J.height,T.format,T.type);for(let bt of T.layerUpdates){let ee=J.data.subarray(bt*Lt/J.data.BYTES_PER_ELEMENT,(bt+1)*Lt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,bt,J.width,J.height,1,ht,ee)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,tt.depth,ht,J.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,st,D,J.width,J.height,tt.depth,0,J.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?_t&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,tt.depth,ht,Tt,J.data):e.texImage3D(r.TEXTURE_2D_ARRAY,st,D,J.width,J.height,tt.depth,0,ht,Tt,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{lt&&vt&&e.texStorage2D(r.TEXTURE_2D,Vt,D,nt[0].width,nt[0].height);for(let st=0,Qt=nt.length;st<Qt;st++)J=nt[st],T.format!==Ei?ht!==null?lt?_t&&e.compressedTexSubImage2D(r.TEXTURE_2D,st,0,0,J.width,J.height,ht,J.data):e.compressedTexImage2D(r.TEXTURE_2D,st,D,J.width,J.height,0,J.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?_t&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,J.width,J.height,ht,Tt,J.data):e.texImage2D(r.TEXTURE_2D,st,D,J.width,J.height,0,ht,Tt,J.data)}else if(T.isDataArrayTexture)if(lt){if(vt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Vt,D,tt.width,tt.height,tt.depth),_t)if(T.layerUpdates.size>0){let st=Bc(tt.width,tt.height,T.format,T.type);for(let Qt of T.layerUpdates){let Lt=tt.data.subarray(Qt*st/tt.data.BYTES_PER_ELEMENT,(Qt+1)*st/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Qt,tt.width,tt.height,1,ht,Tt,Lt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ht,Tt,tt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,D,tt.width,tt.height,tt.depth,0,ht,Tt,tt.data);else if(T.isData3DTexture)lt?(vt&&e.texStorage3D(r.TEXTURE_3D,Vt,D,tt.width,tt.height,tt.depth),_t&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ht,Tt,tt.data)):e.texImage3D(r.TEXTURE_3D,0,D,tt.width,tt.height,tt.depth,0,ht,Tt,tt.data);else if(T.isFramebufferTexture){if(vt)if(lt)e.texStorage2D(r.TEXTURE_2D,Vt,D,tt.width,tt.height);else{let st=tt.width,Qt=tt.height;for(let Lt=0;Lt<Vt;Lt++)e.texImage2D(r.TEXTURE_2D,Lt,D,st,Qt,0,ht,Tt,null),st>>=1,Qt>>=1}}else if(T.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let st=r.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==st){st.appendChild(tt),d.add(T),st.onpaint=ee=>{let We=ee.changedElements;for(let Wi of d)We.includes(Wi.image)&&(Wi.needsUpdate=!0)},st.requestPaint();return}let Qt;try{Qt=st.getElementImageDefaultSize(tt)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;st.requestPaint();return}let Lt=Math.ceil(Qt.width),bt=Math.ceil(Qt.height);if(Lt===0||bt===0)return;(vt||I.__width!==Lt||I.__height!==bt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Lt,bt,0,r.RGBA,r.UNSIGNED_BYTE,null),I.__width=Lt,I.__height=bt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,tt,{width:Lt,height:bt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(nt.length>0){if(lt&&vt){let st=zt(nt[0]);e.texStorage2D(r.TEXTURE_2D,Vt,D,st.width,st.height)}for(let st=0,Qt=nt.length;st<Qt;st++)J=nt[st],lt?_t&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,ht,Tt,J):e.texImage2D(r.TEXTURE_2D,st,D,ht,Tt,J);T.generateMipmaps=!1}else if(lt){if(vt){let st=zt(tt);e.texStorage2D(r.TEXTURE_2D,Vt,D,st.width,st.height)}_t&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ht,Tt,tt)}else e.texImage2D(r.TEXTURE_2D,0,D,ht,Tt,tt);S(T)&&T.mipmapsAutoUpdate===!0&&_(it),dt.__version=ct.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function _i(I,T,V){if(T.image.length!==6)return;let it=Me(I,T),et=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+V);let ct=i.get(et);if(et.version!==ct.__version||it===!0){e.activeTexture(r.TEXTURE0+V);let dt=le.getPrimaries(le.workingColorSpace),Q=T.colorSpace===In?null:le.getPrimaries(T.colorSpace),tt=T.colorSpace===In||dt===Q?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let bt=0;bt<6;bt++)!ht&&!Tt?D[bt]=y(T.image[bt],!0,n.maxCubemapSize):D[bt]=Tt?T.image[bt].image:T.image[bt],D[bt]=Ct(T,D[bt]);let J=D[0],nt=s.convert(T.format,T.colorSpace),lt=s.convert(T.type),vt=b(T.internalFormat,nt,lt,T.normalized,T.colorSpace),_t=T.isVideoTexture!==!0,Vt=ct.__version===void 0||it===!0,st=et.dataReady,Qt=M(T,J);de(r.TEXTURE_CUBE_MAP,T);let Lt;if(T.isDepthTexture){if(vt=v(T.format===dn,T.type),Vt)if(_t)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,vt,J.width,J.height);else for(let bt=0;bt<6;bt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,J.width,J.height,0,nt,lt,null)}else if(ht){_t&&Vt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Qt,vt,J.width,J.height);for(let bt=0;bt<6;bt++){Lt=D[bt].mipmaps;for(let ee=0;ee<Lt.length;ee++){let We=Lt[ee];T.format!==Ei?nt!==null?_t?st&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee,0,0,We.width,We.height,nt,We.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee,vt,We.width,We.height,0,We.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee,0,0,We.width,We.height,nt,lt,We.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee,vt,We.width,We.height,0,nt,lt,We.data)}}}else{if(Lt=T.mipmaps,_t&&Vt){Lt.length>0&&Qt++;let bt=zt(D[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Qt,vt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Tt){_t?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,D[bt].width,D[bt].height,nt,lt,D[bt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,D[bt].width,D[bt].height,0,nt,lt,D[bt].data);for(let ee=0;ee<Lt.length;ee++){let Wi=Lt[ee].image[bt].image;_t?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee+1,0,0,Wi.width,Wi.height,nt,lt,Wi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee+1,vt,Wi.width,Wi.height,0,nt,lt,Wi.data)}}else{_t?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,nt,lt,D[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,nt,lt,D[bt]);for(let ee=0;ee<Lt.length;ee++){let We=Lt[ee];_t?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee+1,0,0,nt,lt,We.image[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ee+1,vt,nt,lt,We.image[bt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&_(r.TEXTURE_CUBE_MAP),ct.__version=et.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Se(I,T,V,it,et,ct){let dt=s.convert(V.format,V.colorSpace),Q=s.convert(V.type),tt=b(V.internalFormat,dt,Q,V.normalized,V.colorSpace),ht=i.get(T),Tt=i.get(V);if(Tt.__renderTarget=T,!ht.__hasExternalTextures){let D=Math.max(1,T.width>>ct),J=Math.max(1,T.height>>ct);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,ct,tt,D,J,T.depth,0,dt,Q,null):e.texImage2D(et,ct,tt,D,J,0,dt,Q,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),ot(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,it,et,Tt.__webglTexture,0,se(T)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,it,et,Tt.__webglTexture,ct),e.bindFramebuffer(r.FRAMEBUFFER,null)}function bi(I,T,V){if(r.bindRenderbuffer(r.RENDERBUFFER,I),T.depthBuffer){let it=T.depthTexture,et=it&&it.isDepthTexture?it.type:null,ct=v(T.stencilBuffer,et),dt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ot(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,se(T),ct,T.width,T.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,se(T),ct,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ct,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,dt,r.RENDERBUFFER,I)}else{let it=T.textures;for(let et=0;et<it.length;et++){let ct=it[et],dt=s.convert(ct.format,ct.colorSpace),Q=s.convert(ct.type),tt=b(ct.internalFormat,dt,Q,ct.normalized,ct.colorSpace);ot(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,se(T),tt,T.width,T.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,se(T),tt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,tt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ge(I,T,V){let it=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(T.depthTexture);et.__renderTarget=T;let ct=it?T.depthTexture.image[0]:T.depthTexture.image;(!et.__webglTexture||ct.width!==T.width||ct.height!==T.height)&&(ct.width=T.width,ct.height=T.height,T.depthTexture.needsUpdate=!0),it?xt(T.depthTexture,0):pt(T.depthTexture,0);let dt=et.__webglTexture,Q=se(T),tt=it?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,ht=T.depthTexture.format===dn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===ln)ot(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,tt,dt,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,ht,tt,dt,0);else if(T.depthTexture.format===dn)ot(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,tt,dt,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,ht,tt,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(I){let T=i.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let it=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=it}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let it=0;it<6;it++)Ge(T.__webglFramebuffer[it],I,it);else I.texture.mipmaps.length>0?Ge(T.__webglFramebuffer[0],I,0):Ge(T.__webglFramebuffer,I,0);else if(V){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=r.createRenderbuffer(),bi(T.__webglDepthbuffer[it],I,!1);else{let et=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer[it];r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,ct)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),bi(T.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,ct)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Jt(I,T,V){let it=i.get(I);T!==void 0&&Se(it.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Ht(I)}function wt(I){let T=I.texture,V=i.get(I),it=i.get(T);I.addEventListener("dispose",C),R(I);let et=I.textures,ct=I.isWebGLCubeRenderTarget===!0,dt=et.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=r.createTexture()),it.__version=T.version,a.memory.textures++),ct){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let tt=0;tt<T.mipmaps.length;tt++)V.__webglFramebuffer[Q][tt]=r.createFramebuffer()}else V.__webglFramebuffer[Q]=r.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)V.__webglFramebuffer[Q]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(dt)for(let Q=0,tt=et.length;Q<tt;Q++){let ht=i.get(et[Q]);ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture(),a.memory.textures++)}if(I.samples>0&&ot(I)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let tt=et[Q];V.__webglColorRenderbuffer[Q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let ht=s.convert(tt.format,tt.colorSpace),Tt=s.convert(tt.type),D=b(tt.internalFormat,ht,Tt,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),J=se(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,J,D,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),bi(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ct){e.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture),de(r.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)Se(V.__webglFramebuffer[Q][tt],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else Se(V.__webglFramebuffer[Q],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(T)?_(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Q=0,tt=et.length;Q<tt;Q++){let ht=et[Q],Tt=i.get(ht),D=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(D,Tt.__webglTexture),de(D,ht),Se(V.__webglFramebuffer,I,ht,r.COLOR_ATTACHMENT0+Q,D,0),S(ht)&&_(D)}e.unbindTexture()}else{let Q=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Q,it.__webglTexture),de(Q,T),T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)Se(V.__webglFramebuffer[tt],I,T,r.COLOR_ATTACHMENT0,Q,tt);else Se(V.__webglFramebuffer,I,T,r.COLOR_ATTACHMENT0,Q,0);S(T)?_(Q):T.mipmaps.length>0&&r.texParameteri(Q,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Ht(I)}function N(I){let T=I.textures;for(let V=0,it=T.length;V<it;V++){let et=T[V];if(S(et)&&et.mipmapsAutoUpdate===!0){let ct=w(I),dt=i.get(et).__webglTexture;e.bindTexture(ct,dt),_(ct),e.unbindTexture()}}}let ge=[];function Yt(I){if(I.samples>0){if(ot(I)===!1){let T=I.textures,V=I.width,it=I.height,et=r.COLOR_BUFFER_BIT,ct=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=i.get(I),Q=T.length>1;if(Q)for(let ht=0;ht<T.length;ht++)e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<T.length;ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),Q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Tt=i.get(T[ht]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Tt,0)}r.blitFramebuffer(0,0,V,it,0,0,V,it,et,r.NEAREST),l===!0&&(ge.length=0,ge.push(r.COLOR_ATTACHMENT0+ht),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ge.push(ct),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Q)for(let ht=0;ht<T.length;ht++){e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Tt=i.get(T[ht]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,Tt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function se(I){return Math.min(n.maxSamples,I.samples)}function ot(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function be(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ct(I,T){let V=I.colorSpace,it=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==cn&&V!==In&&(le.getTransfer(V)===xe?(it!==Ei||et!==Ci)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",V)),T}function zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=Z,this.getTextureUnits=at,this.setTextureUnits=ft,this.setTexture2D=pt,this.setTexture2DArray=Mt,this.setTexture3D=Pt,this.setTextureCube=xt,this.rebindTextures=Jt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ot,this.dispose=k}function tv(r,t){function e(i,n=In){let s,a=le.getTransfer(n);if(i===Ci)return r.UNSIGNED_BYTE;if(i===lo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===co)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Ac)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Rc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tc)return r.BYTE;if(i===Ec)return r.SHORT;if(i===Xs)return r.UNSIGNED_SHORT;if(i===oo)return r.INT;if(i===Ki)return r.UNSIGNED_INT;if(i===Ti)return r.FLOAT;if(i===ii)return r.HALF_FLOAT;if(i===Cc)return r.ALPHA;if(i===Pc)return r.RGB;if(i===Ei)return r.RGBA;if(i===ln)return r.DEPTH_COMPONENT;if(i===dn)return r.DEPTH_STENCIL;if(i===ho)return r.RED;if(i===uo)return r.RED_INTEGER;if(i===Kn)return r.RG;if(i===fo)return r.RG_INTEGER;if(i===po)return r.RGBA_INTEGER;if(i===zr||i===Nr||i===Ur||i===Fr)if(a===xe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ur)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mo||i===go||i===xo||i===vo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===mo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===go)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yo||i===_o||i===bo||i===Mo||i===So||i===kr||i===wo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===yo||i===_o)return a===xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===bo)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mo)return s.COMPRESSED_R11_EAC;if(i===So)return s.COMPRESSED_SIGNED_R11_EAC;if(i===kr)return s.COMPRESSED_RG11_EAC;if(i===wo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===To||i===Eo||i===Ao||i===Ro||i===Co||i===Po||i===Io||i===Lo||i===Do||i===zo||i===No||i===Uo||i===Fo||i===ko)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===To)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eo)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ao)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ro)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Co)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Po)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Io)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lo)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Do)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zo)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===No)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uo)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fo)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ko)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oo||i===Bo||i===Ho)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Oo)return a===xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ho)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vo||i===Go||i===Or||i===Wo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Vo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Go)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Or)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ms?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ve({vertexShader:ev,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends hn{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new eh,g={},y=e.getContextAttributes(),S=null,_=null,w=[],b=[],v=new Dt,M=null,R=null,A=new fi;A.viewport=new he;let L=new fi;L.viewport=new he;let C=[A,L],P=new so,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let pt=w[j];return pt===void 0&&(pt=new Bs,w[j]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(j){let pt=w[j];return pt===void 0&&(pt=new Bs,w[j]=pt),pt.getGripSpace()},this.getHand=function(j){let pt=w[j];return pt===void 0&&(pt=new Bs,w[j]=pt),pt.getHandSpace()};function H(j){let pt=b.indexOf(j.inputSource);if(pt===-1)return;let Mt=w[pt];Mt!==void 0&&(Mt.update(j.inputSource,j.frame,c||a),Mt.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",q);for(let j=0;j<w.length;j++){let pt=b[j];pt!==null&&(b[j]=null,w[j].disconnect(pt))}z=null,k=null,p.reset();for(let j in g)delete g[j];if(t.setRenderTarget(S),f=null,u=null,d=null,n=null,_=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",B),n.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Pt=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=y.stencil?dn:ln,Pt=y.stencil?ms:Ki);let Ut={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ut),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Ue(u.textureWidth,u.textureHeight,{format:Ei,type:Ci,depthTexture:new An(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ue(f.framebufferWidth,f.framebufferHeight,{format:Ei,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Rt.setContext(n),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(j){for(let pt=0;pt<j.removed.length;pt++){let Mt=j.removed[pt],Pt=b.indexOf(Mt);Pt>=0&&(b[Pt]=null,w[Pt].disconnect(Mt))}for(let pt=0;pt<j.added.length;pt++){let Mt=j.added[pt],Pt=b.indexOf(Mt);if(Pt===-1){for(let Ut=0;Ut<w.length;Ut++)if(Ut>=b.length){b.push(Mt),Pt=Ut;break}else if(b[Ut]===null){b[Ut]=Mt,Pt=Ut;break}if(Pt===-1)break}let xt=w[Pt];xt&&xt.connect(Mt)}}function W(j,pt){pt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(pt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let pt=j.near,Mt=j.far;p.texture!==null&&(p.depthNear>0&&(pt=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),P.near=L.near=A.near=pt,P.far=L.far=A.far=Mt,(z!==P.near||k!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,k=P.far),P.layers.mask=j.layers.mask|6,A.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Pt=j.parent,xt=P.cameras;W(P,Pt);for(let Ut=0;Ut<xt.length;Ut++)W(xt[Ut],Pt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),Z(j,P,Pt)};function Z(j,pt,Mt){Mt===null?j.matrix.copy(pt.matrixWorld):(j.matrix.copy(Mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(pt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(pt.projectionMatrix),j.projectionMatrixInverse.copy(pt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Oa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(j){return g[j]};let at=null;function ft(j,pt){if(h=pt.getViewerPose(c||a),m=pt,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Pt=!1;Mt.length!==P.cameras.length&&(P.cameras.length=0,Pt=!0);for(let Ot=0;Ot<Mt.length;Ot++){let de=Mt[Ot],Me=null;if(f!==null)Me=f.getViewport(de);else{let Ve=d.getViewSubImage(u,de);Me=Ve.viewport,Ot===0&&(t.setRenderTargetTextures(_,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(_))}let ne=C[Ot];ne===void 0&&(ne=new fi,ne.layers.enable(Ot),ne.viewport=new he,C[Ot]=ne),ne.matrix.fromArray(de.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(de.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Me.x,Me.y,Me.width,Me.height),Ot===0&&(P.matrix.copy(ne.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Pt===!0&&P.cameras.push(ne)}let xt=n.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Ot=d.getDepthInformation(Mt[0]);Ot&&Ot.isValid&&Ot.texture&&p.init(Ot,n.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Ot=0;Ot<Mt.length;Ot++){let de=Mt[Ot].camera;if(de){let Me=g[de];Me||(Me=new wr,g[de]=Me);let ne=d.getCameraImage(de);Me.sourceTexture=ne}}}}for(let Mt=0;Mt<w.length;Mt++){let Pt=b[Mt],xt=w[Mt];Pt!==null&&xt!==void 0&&xt.update(Pt,pt,c||a)}at&&at(j,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),m=null}let Rt=new xd;Rt.setAnimationLoop(ft),this.setAnimationLoop=function(j){at=j},this.dispose=function(){}}},nv=new jt,Ad=new Xt;Ad.set(-1,0,0,0,1,0,0,0,1);function sv(r,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Fc(r)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,y,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),d(p,g)):g.isMeshPhongMaterial?(s(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,_)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),x(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===si&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===si&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),S=y.envMap,_=y.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ad),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=S*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===si&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function rv(r,t,e,i){let n={},s={};function a(y,S){let _=S.program;i.uniformBlockBinding(y,_,n[y.id])}function o(y,S){let _=n[y.id];_===void 0&&(m(y),_=l(y),n[y.id]=_,y.addEventListener("dispose",p));let w=S.program;i.updateUBOMapping(y,w);let b=t.render.frame;s[y.id]!==b&&(c(y),s[y.id]=b)}function l(y){let S=r.createBuffer(),_=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,_,w),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(y){let S=n[y.id],_=y.uniforms,w=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let b=0,v=_.length;b<v;b++){let M=_[b];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)h(M[R],b,R,w);else h(M,b,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(y,S,_,w){if(u(y,S,_,w)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let M=0;for(let R=0;R<v.length;R++){let A=v[R],L=x(A,!0);d(A,y.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,y.__data)}}function d(y,S,_){typeof y=="number"||typeof y=="boolean"?S[_]=y:y.isMatrix3?(S[_]=y.elements[0],S[_+1]=y.elements[1],S[_+2]=y.elements[2],S[_+3]=0,S[_+4]=y.elements[3],S[_+5]=y.elements[4],S[_+6]=y.elements[5],S[_+7]=0,S[_+8]=y.elements[6],S[_+9]=y.elements[7],S[_+10]=y.elements[8],S[_+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-_),_):y.toArray(S,_)}function u(y,S,_,w){let b=y.value,v=S+"_"+_;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let M=w[v],R=!1;for(let A=0;A<b.length;A++)f(b[A],M,A)===!0&&(R=!0);return R}return f(b,w,v)}function f(y,S,_){if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let w=S[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function m(y){let S=y.uniforms,_=0,w=16;for(let v=0,M=S.length;v<M;v++){let R=Array.isArray(S[v])?S[v]:[S[v]];for(let A=0,L=R.length;A<L;A++){let C=R[A],P=Array.isArray(C.value)?C.value:[C.value],z=Array.isArray(S[v])||Array.isArray(C.value),k=_;for(let B=0,q=P.length;B<q;B++){let W=P[B],Z=x(W,z),at=_%w,ft=at%Z.boundary,Rt=at+ft;_+=ft,Rt!==0&&w-Rt<Z.storage&&(_+=w-Rt),B===0&&(k=_),_+=Z.storage}let H=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new H((_-k)/Float32Array.BYTES_PER_ELEMENT),C.__offset=k}}let b=_%w;return b>0&&(_+=w-b),y.__size=_,y.__cache={},this}function x(y,S){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let S=y.target;S.removeEventListener("dispose",p),r.deleteBuffer(n[S.id]),delete n[S.id],delete s[S.id]}function g(){for(let y in n)r.deleteBuffer(n[y]);n={},s={}}return{bind:a,update:o,dispose:g}}var av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fn=null;function ov(){return fn===null&&(fn=new Tn(av,16,16,Kn,ii),fn.name="DFG_LUT",fn.minFilter=Le,fn.magFilter=Le,fn.wrapS=an,fn.wrapT=an,fn.generateMipmaps=!1,fn.needsUpdate=!0),fn}var Jo=class{constructor(t={}){let{canvas:e=Gu(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ci}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=f,p=new Set([po,fo,uo]),g=new Set([Ci,Ki,Xs,ms,lo,co]),y=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,v=[],M=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,C=null,P=null,z=null,k=null;this._outputColorSpace=Be;let H=0,B=0,q=null,W=-1,Z=null,at=new he,ft=new he,Rt=null,j=new Kt(0),pt=0,Mt=e.width,Pt=e.height,xt=1,Ut=null,ze=null,Ot=new he(0,0,Mt,Pt),de=new he(0,0,Mt,Pt),Me=!1,ne=new $n,Ve=new Wa,Ae=!1,_i=!1,Se=new jt,bi=new F,Ge=new he,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function wt(){return q===null?xt:1}let N=i;function ge(E,U){return e.getContext(E,U)}let Yt,se,ot,be,Ct,zt,I,T,V,it,et,ct,dt,Q,tt,ht,Tt,D,J,nt,lt,vt,_t;try{let E={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),N===null){let U="webgl2";if(N=ge(U,E),N===null)throw ge(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(E){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Gt("WebGLRenderer: "+E.message),E}function Vt(){Yt=new vg(N),Yt.init(),lt=new tv(N,Yt),se=new og(N,Yt,t,lt),ot=new Jx(N,Yt),se.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),P=N.createFramebuffer(),z=N.createFramebuffer(),k=N.createFramebuffer(),be=new bg(N),Ct=new kx,zt=new Qx(N,Yt,ot,Ct,se,lt,be),I=new xg(A),T=new _p(N),vt=new rg(N,T),V=new yg(N,T,be,vt),it=new Sg(N,V,T,vt,be),D=new Mg(N,se,zt),tt=new lg(Ct),et=new Fx(A,I,Yt,se,vt,tt),ct=new sv(A,Ct),dt=new Bx,Q=new qx(Yt),Tt=new sg(A,I,ot,it,m,l),ht=new Kx(A,it,se),_t=new rv(N,be,se,ot),J=new ag(N,Yt,be),nt=new _g(N,Yt,be),be.programs=et.programs,A.capabilities=se,A.extensions=Yt,A.properties=Ct,A.renderLists=dt,A.shadowMap=ht,A.state=ot,A.info=be}x!==Ci&&(R=new Tg(x,e.width,e.height,o,n,s));let st=new ih(A,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=Yt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Yt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(E){E===void 0||E===xt||(xt=E,this.setSize(Mt,Pt,!1))},this.getSize=function(E){return E.set(Mt,Pt)},this.setSize=function(E,U,X=!0){if(st.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=E,Pt=U,e.width=Math.floor(E*xt),e.height=Math.floor(U*xt),X===!0&&(e.style.width=E+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(Mt*xt,Pt*xt).floor()},this.setDrawingBufferSize=function(E,U,X){Mt=E,Pt=U,xt=X,e.width=Math.floor(E*X),e.height=Math.floor(U*X),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===Ci){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(at)},this.getViewport=function(E){return E.copy(Ot)},this.setViewport=function(E,U,X,G){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,U,X,G),ot.viewport(at.copy(Ot).multiplyScalar(wt()).round())},this.getScissor=function(E){return E.copy(de)},this.setScissor=function(E,U,X,G){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,U,X,G),ot.scissor(ft.copy(de).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(E){ot.setScissorTest(Me=E)},this.setOpaqueSort=function(E){Ut=E},this.setTransparentSort=function(E){ze=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,X=!0){let G=0;if(E){let $=!1;if(q!==null){let mt=q.texture.format;$=p.has(mt)}if($){let mt=q.texture.type,Et=g.has(mt),gt=Tt.getClearColor(),St=Tt.getClearAlpha(),Nt=gt.r,Wt=gt.g,oe=gt.b;Et?(y[0]=Nt,y[1]=Wt,y[2]=oe,y[3]=St,N.clearBufferuiv(N.COLOR,0,y)):(S[0]=Nt,S[1]=Wt,S[2]=oe,S[3]=St,N.clearBufferiv(N.COLOR,0,S))}else G|=N.COLOR_BUFFER_BIT}U&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),C=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),R!==null&&R.dispose(),Tt.dispose(),dt.dispose(),Q.dispose(),zt.dispose(),Ct.dispose(),I.dispose(),it.dispose(),V.dispose(),vt.dispose(),_t.dispose(),et.dispose(),st.dispose(),st.removeEventListener("sessionstart",Ah),st.removeEventListener("sessionend",Rh),Qn.stop()};function Qt(E){E.preventDefault(),Nc("WebGLRenderer: Context Lost."),L=!0}function Lt(){Nc("WebGLRenderer: Context Restored."),L=!1;let E=be.autoReset,U=ht.enabled,X=ht.autoUpdate,G=ht.needsUpdate,$=ht.type;Vt(),be.autoReset=E,ht.enabled=U,ht.autoUpdate=X,ht.needsUpdate=G,ht.type=$}function bt(E){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){let U=E.target;U.removeEventListener("dispose",ee),We(U)}function We(E){Wi(E),Ct.remove(E)}function Wi(E){let U=Ct.get(E).programs;U!==void 0&&(U.forEach(function(X){et.releaseProgram(X)}),(E.isShaderMaterial||E.isNodeMaterial)&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,X,G,$,mt){U===null&&(U=Ht);let Et=$.isMesh&&$.matrixWorld.determinantAffine()<0,gt=Pf(E,U,X,G,$);ot.setMaterial(G,Et);let St=X.index,Nt=1;if(G.wireframe===!0){if(St=V.getWireframeAttribute(X),St===void 0)return;Nt=2}let Wt=X.drawRange,oe=X.attributes.position,It=Wt.start*Nt,re=(Wt.start+Wt.count)*Nt;mt!==null&&(It=Math.max(It,mt.start*Nt),re=Math.min(re,(mt.start+mt.count)*Nt)),St!==null?(It=Math.max(It,0),re=Math.min(re,St.count)):oe!=null&&(It=Math.max(It,0),re=Math.min(re,oe.count));let Ne=re-It;if(Ne<0||Ne===1/0)return;vt.setup($,G,gt,X,St);let Te,we=J;if(St!==null&&(Te=T.get(St),we=nt,we.setIndex(Te)),$.isMesh)G.wireframe===!0?(ot.setLineWidth(G.wireframeLinewidth*wt()),we.setMode(N.LINES)):we.setMode(N.TRIANGLES);else if($.isLine){let ci=G.linewidth;ci===void 0&&(ci=1),ot.setLineWidth(ci*wt()),$.isLineSegments?we.setMode(N.LINES):$.isLineLoop?we.setMode(N.LINE_LOOP):we.setMode(N.LINE_STRIP)}else $.isPoints?we.setMode(N.POINTS):$.isSprite&&we.setMode(N.TRIANGLES);if($.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))we.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ci=$._multiDrawStarts,At=$._multiDrawCounts,Mi=$._multiDrawCount,fe=St?T.get(St).bytesPerElement:1,ts=Ct.get(G).currentProgram.getUniforms();for(let hi=0;hi<Mi;hi++)ts.setValue(N,"_gl_DrawID",hi),we.render(ci[hi]/fe,At[hi])}else if($.isInstancedMesh)we.renderInstances(It,Ne,$.count);else if(X.isInstancedBufferGeometry){let ci=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,At=Math.min(X.instanceCount,ci);we.renderInstances(It,Ne,At)}else we.render(It,Ne)};function Eh(E,U,X,G){C!==null&&E.isNodeMaterial&&C.setObject(G,E),Ae===!0&&tt.setState(E,X,!1),E.transparent===!0&&E.side===De&&E.forceSinglePass===!1?(E.side=si,E.needsUpdate=!0,lr(E,U,G),E.side=jn,E.needsUpdate=!0,lr(E,U,G),E.side=De):lr(E,U,G)}this.compile=function(E,U,X=null){X===null&&(X=E),C!==null&&C.renderStart(E,U,X),b=Q.get(X),b.init(U),M.push(b),X.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),E!==X&&E.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),C!==null&&C.updateLights(b.state.lightsArray),_i=this.localClippingEnabled,Ae=tt.init(this.clippingPlanes,_i),Ae===!0&&tt.setGlobalState(this.clippingPlanes,U),C!==null&&ht.render(b.state.shadowsArray,X,U);let G=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let mt=$.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){let gt=mt[Et];Eh(gt,X,U,$),G.add(gt)}else Eh(mt,X,U,$),G.add(mt)}),b=M.pop(),C!==null&&C.renderEnd(),G},this.compileAsync=function(E,U,X=null){let G=this.compile(E,U,X);return new Promise($=>{function mt(){if(G.forEach(function(Et){let St=Ct.get(Et).currentProgram;(St===void 0||St.isReady())&&G.delete(Et)}),G.size===0){$(E);return}setTimeout(mt,10)}Yt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Il=null;function Rf(E){Il&&Il(E)}function Ah(){Qn.stop()}function Rh(){Qn.start()}let Qn=new xd;Qn.setAnimationLoop(Rf),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(E){Il=E,st.setAnimationLoop(E),E===null?Qn.stop():Qn.start()},st.addEventListener("sessionstart",Ah),st.addEventListener("sessionend",Rh),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;C!==null&&C.renderStart(E,U);let X=st.enabled===!0&&st.isPresenting===!0,G=R!==null&&(q===null||X)&&R.begin(A,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(U),U=st.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,U,q),b=Q.get(E,M.length),b.init(U),b.state.textureUnits=zt.getTextureUnits(),M.push(b),Se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ve.setFromArrayCamera(U):ne.setFromProjectionMatrix(Se,Ui,U.reversedDepth),_i=this.localClippingEnabled,Ae=tt.init(this.clippingPlanes,_i),w=dt.get(E,v.length),w.init(),v.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Et=A.xr.getDepthSensingMesh();Et!==null&&Ll(Et,U,-1/0,A.sortObjects)}Ll(E,U,0,A.sortObjects),w.finish(),C!==null&&C.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(Ut,ze),Jt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Jt&&Tt.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&tt.beginShadows();let $=b.state.shadowsArray;if(ht.render($,E,U),Ae===!0&&tt.endShadows(),(G&&R.hasRenderPass())===!1){let Et=w.opaque,gt=w.transmissive;if(b.setupLights(),U.isArrayCamera){let St=U.cameras;if(gt.length>0)for(let Nt=0,Wt=St.length;Nt<Wt;Nt++){let oe=St[Nt];Ph(Et,gt,E,oe)}Jt&&Tt.render(E);for(let Nt=0,Wt=St.length;Nt<Wt;Nt++){let oe=St[Nt];Ch(w,E,oe,oe.viewport)}}else gt.length>0&&Ph(Et,gt,E,U),Jt&&Tt.render(E),Ch(w,E,U)}q!==null&&B===0&&(zt.updateMultisampleRenderTarget(q),zt.updateRenderTargetMipmap(q)),G&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,U),vt.resetDefaultState(),W=-1,Z=null,M.pop(),M.length>0?(b=M[M.length-1],zt.setTextureUnits(b.state.textureUnits),Ae===!0&&tt.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,C!==null&&C.renderEnd()};function Ll(E,U,X,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Et=U.isArrayCamera?Ve:ne;if(!E.frustumCulled||E.intersectsFrustum(Et)){G&&Ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Se);let gt=it.update(E),St=E.material;St.visible&&w.push(E,gt,St,X,Ge.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Et=U.isArrayCamera?Ve:ne;if(!E.frustumCulled||E.intersectsFrustum(Et)){let gt=it.update(E),St=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ge.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ge.copy(gt.boundingSphere.center)),Ge.applyMatrix4(E.matrixWorld).applyMatrix4(Se)),Array.isArray(St)){let Nt=gt.groups;for(let Wt=0,oe=Nt.length;Wt<oe;Wt++){let It=Nt[Wt],re=St[It.materialIndex];re&&re.visible&&w.push(E,gt,re,X,Ge.z,It,U)}}else St.visible&&w.push(E,gt,St,X,Ge.z,null,U)}}}let mt=E.children;for(let Et=0,gt=mt.length;Et<gt;Et++)Ll(mt[Et],U,X,G)}function Ch(E,U,X,G){let{opaque:$,transmissive:mt,transparent:Et}=E;b.setupLightsView(X),Ae===!0&&tt.setGlobalState(A.clippingPlanes,X),G&&ot.viewport(at.copy(G)),$.length>0&&Qr($,U,X),mt.length>0&&Qr(mt,U,X),Et.length>0&&Qr(Et,U,X),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Ph(E,U,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let It=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new Ue(1,1,{generateMipmaps:!0,type:It?ii:Ci,minFilter:ri,samples:Math.max(4,se.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let mt=b.state.transmissionRenderTarget[G.id],Et=G.viewport||at;mt.setSize(Et.z*A.transmissionResolutionScale,Et.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),St=A.getActiveCubeFace(),Nt=A.getActiveMipmapLevel();A.setRenderTarget(mt),A.getClearColor(j),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),Jt&&Tt.render(X);let Wt=A.toneMapping;A.toneMapping=ki;let oe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),Ae===!0&&tt.setGlobalState(A.clippingPlanes,G),Qr(E,X,G),zt.updateMultisampleRenderTarget(mt),zt.updateRenderTargetMipmap(mt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let re=0,Ne=U.length;re<Ne;re++){let Te=U[re],{object:we,geometry:ci,material:At,group:Mi}=Te;if(At.side===De&&we.layers.test(G.layers)){let fe=At.side;At.side=si,At.needsUpdate=!0,Ih(we,X,G,ci,At,Mi),At.side=fe,At.needsUpdate=!0,It=!0}}It===!0&&(zt.updateMultisampleRenderTarget(mt),zt.updateRenderTargetMipmap(mt))}A.setRenderTarget(gt,St,Nt),A.setClearColor(j,pt),oe!==void 0&&(G.viewport=oe),A.toneMapping=Wt}function Qr(E,U,X){let G=U.isScene===!0?U.overrideMaterial:null;for(let $=0,mt=E.length;$<mt;$++){let Et=E[$],{object:gt,geometry:St,group:Nt}=Et,Wt=Et.material;Wt.allowOverride===!0&&G!==null&&(Wt=G),gt.layers.test(X.layers)&&Ih(gt,U,X,St,Wt,Nt)}}function Ih(E,U,X,G,$,mt){C!==null&&$.isNodeMaterial&&C.setObject(E,$),E.onBeforeRender(A,U,X,G,$,mt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(A,U,X,G,E,mt),$.transparent===!0&&$.side===De&&$.forceSinglePass===!1?($.side=si,$.needsUpdate=!0,A.renderBufferDirect(X,U,G,$,E,mt),$.side=jn,$.needsUpdate=!0,A.renderBufferDirect(X,U,G,$,E,mt),$.side=De):A.renderBufferDirect(X,U,G,$,E,mt),E.onAfterRender(A,U,X,G,$,mt)}function Lh(E){let U=0;for(let X of E)X.texture!==null&&U++;return U}function lr(E,U,X){U.isScene!==!0&&(U=Ht);let G=Ct.get(E),$=b.state.lights,mt=b.state.shadowsArray,Et=$.state.version,gt=et.getParameters(E,$.state,mt,U,X,b.state.lightProbeGridArray),St=et.getProgramCacheKey(gt),Nt=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Wt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=I.get(E.envMap||G.environment,Wt),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",ee),Nt=new Map,G.programs=Nt,G.programVariants=new Map);let oe=Nt.get(St);if(oe!==void 0){if(G.currentProgram===oe&&G.lightsStateVersion===Et)return zh(E,gt),oe}else gt.uniforms=et.getUniforms(E),C!==null&&E.isNodeMaterial&&C.build(E,X,gt),E.onBeforeCompile(gt,A),oe=et.acquireProgram(gt,St),Nt.set(St,oe),G.uniforms=gt.uniforms;let It=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=tt.uniform),zh(E,gt),G.needsLights=Lf(E),G.lightsStateVersion=Et,G.needsLights&&(It.ambientLightColor.value=$.state.ambient,It.sunLights.value=$.state.sun,It.sunLightShadows.value=$.state.sunShadow,It.directionalLights.value=$.state.directional,It.directionalLightShadows.value=$.state.directionalShadow,It.spotLights.value=$.state.spot,It.spotLightShadows.value=$.state.spotShadow,It.rectAreaLights.value=$.state.rectArea,It.ltc_1.value=$.state.rectAreaLTC1,It.ltc_2.value=$.state.rectAreaLTC2,It.pointLights.value=$.state.point,It.pointLightShadows.value=$.state.pointShadow,It.hemisphereLights.value=$.state.hemi,It.sunShadowMatrix.value=$.state.sunShadowMatrix,It.sunShadowCascade.value=$.state.sunShadowCascade,It.directionalShadowMatrix.value=$.state.directionalShadowMatrix,It.spotLightMatrix.value=$.state.spotLightMatrix,It.spotLightMap.value=$.state.spotLightMap,It.pointShadowMatrix.value=$.state.pointShadowMatrix),G.numLightProbeGrids=Lh(b.state.lightProbeGridArray),G.currentProgram=oe,G.uniformsList=null,oe}function Cf(E,U,X,G,$){let mt=Ct.get(E),Et=mt.currentProgram.id+","+G+","+$,gt=mt.programVariants.get(Et);return gt===void 0?(gt=lr(E,U,X),mt.programVariants.set(Et,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=G,mt.toneMapping=$),gt}function Dh(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Ys.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function zh(E,U){let X=Ct.get(E);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function Pf(E,U,X,G,$){U.isScene!==!0&&(U=Ht),zt.resetTextureUnits();let mt=U.fog,Et=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,gt=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:le.workingColorSpace,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Nt=I.get(G.envMap||Et,St),Wt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,oe=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),It=!!X.morphAttributes.position,re=!!X.morphAttributes.normal,Ne=!!X.morphAttributes.color,Te=ki;G.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Te=A.toneMapping);let we=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ci=we!==void 0?we.length:0,At=Ct.get(G),Mi=b.state.lights;if(Ae===!0&&(_i===!0||E!==Z)){let Re=E===Z&&G.id===W;tt.setState(G,E,Re)}let fe=!1,ts=!1;G.version===At.__version?At.needsLights&&At.lightsStateVersion!==Mi.state.version||$.isBatchedMesh&&At.batching===!1||!$.isBatchedMesh&&At.batching===!0||$.isBatchedMesh&&At.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&At.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&At.instancing===!1||!$.isInstancedMesh&&At.instancing===!0||$.isSkinnedMesh&&At.skinning===!1||!$.isSkinnedMesh&&At.skinning===!0||$.isInstancedMesh&&At.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&At.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&At.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&At.instancingMorph===!1&&$.morphTexture!==null||At.envMap!==Nt||G.fog===!0&&At.fog!==mt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==tt.numPlanes||At.numIntersection!==tt.numIntersection)||At.vertexAlphas!==Wt||At.vertexTangents!==oe||At.morphTargets!==It||At.morphNormals!==re||At.morphColors!==Ne||At.morphTargetsCount!==ci||At.numLightProbeGrids!==Lh(b.state.lightProbeGridArray)?fe=!0:(At.outputColorSpace!==gt||At.toneMapping!==Te)&&(ts=!0):(fe=!0,At.__version=G.version);let hi=At.currentProgram;(fe===!0||ts===!0)&&(hi=ts===!0?Cf(G,U,$,gt,Te):lr(G,U,$),C&&G.isNodeMaterial&&C.onUpdateProgram(G,hi,At));let ta=!1,Fn=!1,es=!1,ue=hi.getUniforms(),ti=At.uniforms;if(ot.useProgram(hi.program)&&(ta=!0,Fn=!0,es=!0),G.id!==W&&(W=G.id,Fn=!0),ta||Z!==E){ot.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ue.setValue(N,"projectionMatrix",E.projectionMatrix),ue.setValue(N,"viewMatrix",E.matrixWorldInverse);let Ye=ue.map.cameraPosition;Ye!==void 0&&Ye.setValue(N,bi.setFromMatrixPosition(E.matrixWorld)),se.logarithmicDepthBuffer&&ue.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ue.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,Fn=!0,es=!0)}if(At.needsLights&&(Mi.state.sunShadowMap.length>0&&ue.setValue(N,"sunShadowMap",Mi.state.sunShadowMap,zt),Mi.state.directionalShadowMap.length>0&&ue.setValue(N,"directionalShadowMap",Mi.state.directionalShadowMap,zt),Mi.state.spotShadowMap.length>0&&ue.setValue(N,"spotShadowMap",Mi.state.spotShadowMap,zt),Mi.state.pointShadowMap.length>0&&ue.setValue(N,"pointShadowMap",Mi.state.pointShadowMap,zt)),$.isSkinnedMesh){ue.setOptional(N,$,"bindMatrix"),ue.setOptional(N,$,"bindMatrixInverse");let Re=$.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ue.setValue(N,"boneTexture",Re.boneTexture,zt))}$.isBatchedMesh&&(ue.setOptional(N,$,"batchingTexture"),ue.setValue(N,"batchingTexture",$._matricesTexture,zt),ue.setOptional(N,$,"batchingIdTexture"),ue.setValue(N,"batchingIdTexture",$._indirectTexture,zt),ue.setOptional(N,$,"batchingColorTexture"),$._colorsTexture!==null&&ue.setValue(N,"batchingColorTexture",$._colorsTexture,zt));let $i=X.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&D.update($,X,hi),(Fn||At.receiveShadow!==$.receiveShadow)&&(At.receiveShadow=$.receiveShadow,ue.setValue(N,"receiveShadow",$.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(ti.envMapIntensity.value=U.environmentIntensity),ti.dfgLUT!==void 0&&(ti.dfgLUT.value=ov()),Fn){if(ue.setValue(N,"toneMappingExposure",A.toneMappingExposure),At.needsLights&&If(ti,es),mt&&G.fog===!0&&ct.refreshFogUniforms(ti,mt),ct.refreshMaterialUniforms(ti,G,xt,Pt,b.state.transmissionRenderTarget[E.id]),At.needsLights&&At.numLightProbeGrids>0){let Re=_,Ye=0;for(let nn of b.state.lightProbeGridArray)nn.texture!==null&&(Re.textures[Ye]=nn.texture,Re.min[Ye]=nn.boundingBox.min,Re.max[Ye]=nn.boundingBox.max,Re.resolution[Ye]=nn.resolution,Re.intensity[Ye]=nn.intensity,Ye++);for(let nn in Re)Re[nn].length=Ye;ti.probesSH.value=Re.textures,ti.probesMin.value=Re.min,ti.probesMax.value=Re.max,ti.probesResolution.value=Re.resolution,ti.probesIntensity.value=Re.intensity}Ys.upload(N,Dh(At),ti,zt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ys.upload(N,Dh(At),ti,zt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ue.setValue(N,"center",$.center),ue.setValue(N,"modelViewMatrix",$.modelViewMatrix),ue.setValue(N,"normalMatrix",$.normalMatrix),ue.setValue(N,"modelMatrix",$.matrixWorld),G.uniformsGroups!==void 0){let Re=G.uniformsGroups;for(let Ye=0,nn=Re.length;Ye<nn;Ye++){let Uh=Re[Ye];_t.update(Uh,hi),_t.bind(Uh,hi)}}return hi}function If(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Lf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,U,X){let G=Ct.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ct.get(E.texture).__webglTexture=U,Ct.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let X=Ct.get(E);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,X=0){q=E,H=U,B=X;let G=null,$=!1,mt=!1;if(E){let gt=Ct.get(E);if(gt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(N.FRAMEBUFFER,gt.__webglFramebuffer),at.copy(E.viewport),ft.copy(E.scissor),Rt=E.scissorTest,ot.viewport(at),ot.scissor(ft),ot.setScissorTest(Rt),W=-1;return}else if(gt.__webglFramebuffer===void 0)zt.setupRenderTarget(E);else if(gt.__hasExternalTextures)zt.rebindTextures(E,Ct.get(E.texture).__webglTexture,Ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Wt=E.depthTexture;if(gt.__boundDepthTexture!==Wt){if(Wt!==null&&Ct.has(Wt)&&(E.width!==Wt.image.width||E.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(E)}}let St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(mt=!0);let Nt=Ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?G=Nt[U][X]:G=Nt[U],$=!0):E.samples>0&&zt.useMultisampledRTT(E)===!1?G=Ct.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?G=Nt[X]:G=Nt,at.copy(E.viewport),ft.copy(E.scissor),Rt=E.scissorTest}else at.copy(Ot).multiplyScalar(xt).round(),ft.copy(de).multiplyScalar(xt).round(),Rt=Me;if(X!==0&&(G=P),ot.bindFramebuffer(N.FRAMEBUFFER,G)&&ot.drawBuffers(E,G),ot.viewport(at),ot.scissor(ft),ot.setScissorTest(Rt),$){let gt=Ct.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,gt.__webglTexture,X)}else if(mt){let gt=U;for(let St=0;St<E.textures.length;St++){let Nt=Ct.get(E.textures[St]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+St,Nt.__webglTexture,X,gt)}}else if(E!==null&&X!==0){let gt=Ct.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gt.__webglTexture,X)}W=-1};function Nh(E){let U=Ct.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=se.textureFormatReadable(E.format),U.__typeReadable=se.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,X,G,$,mt,Et,gt=0){if(!(E&&E.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et]),Array.isArray(St)&&(St=St[0]),St){let Nt=ot.getBoundFramebuffer(N.READ_FRAMEBUFFER);ot.bindFramebuffer(N.READ_FRAMEBUFFER,St);try{let Wt=E.textures[gt],oe=Wt.format,It=Wt.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+gt);let re=Nh(Wt);if(re.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&X>=0&&X<=E.height-$&&N.readPixels(U,X,G,$,lt.convert(oe),lt.convert(It),mt)}finally{ot.bindFramebuffer(N.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,U,X,G,$,mt,Et,gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et]),Array.isArray(St)&&(St=St[0]),St)if(U>=0&&U<=E.width-G&&X>=0&&X<=E.height-$){let Nt=ot.getBoundFramebuffer(N.READ_FRAMEBUFFER);ot.bindFramebuffer(N.READ_FRAMEBUFFER,St);let Wt=E.textures[gt],oe=Wt.format,It=Wt.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+gt);let re=Nh(Wt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ne),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),N.readPixels(U,X,G,$,lt.convert(oe),lt.convert(It),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(N.READ_FRAMEBUFFER,Nt);let Te=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $u(N,Te,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ne),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ne),N.deleteSync(Te),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,X=0){let G=Math.pow(2,-X),$=Math.floor(E.image.width*G),mt=Math.floor(E.image.height*G),Et=U!==null?U.x:0,gt=U!==null?U.y:0;zt.setTexture2D(E,0),ot.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Et,gt,$,mt),ot.unbindTexture()},this.copyTextureToTexture=function(E,U,X=null,G=null,$=0,mt=0){let Et,gt,St,Nt,Wt,oe,It,re,Ne,Te=E.isCompressedTexture?E.mipmaps[mt]:E.image;if(X!==null)Et=X.max.x-X.min.x,gt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Nt=X.min.x,Wt=X.min.y,oe=X.isBox3?X.min.z:0;else{let ue=Math.pow(2,-$);Et=Math.floor(E.width*ue),gt=Math.floor(E.height*ue),E.isDataArrayTexture?St=Te.depth:E.isData3DTexture?St=Math.floor(Te.depth*ue):St=1,Nt=0,Wt=0,oe=0}G!==null?(It=G.x,re=G.y,Ne=G.z):(It=0,re=0,Ne=0);let we=lt.convert(U.format),ci=lt.convert(U.type),At;U.isData3DTexture?(zt.setTexture3D(U,0),At=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(zt.setTexture2DArray(U,0),At=N.TEXTURE_2D_ARRAY):(zt.setTexture2D(U,0),At=N.TEXTURE_2D),ot.activeTexture(N.TEXTURE0),ot.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),ot.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ot.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let Mi=ot.getParameter(N.UNPACK_ROW_LENGTH),fe=ot.getParameter(N.UNPACK_IMAGE_HEIGHT),ts=ot.getParameter(N.UNPACK_SKIP_PIXELS),hi=ot.getParameter(N.UNPACK_SKIP_ROWS),ta=ot.getParameter(N.UNPACK_SKIP_IMAGES);ot.pixelStorei(N.UNPACK_ROW_LENGTH,Te.width),ot.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Te.height),ot.pixelStorei(N.UNPACK_SKIP_PIXELS,Nt),ot.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),ot.pixelStorei(N.UNPACK_SKIP_IMAGES,oe);let Fn=E.isDataArrayTexture||E.isData3DTexture,es=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let ue=Ct.get(E),ti=Ct.get(U),$i=Ct.get(ue.__renderTarget),Re=Ct.get(ti.__renderTarget);ot.bindFramebuffer(N.READ_FRAMEBUFFER,$i.__webglFramebuffer),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ye=0;Ye<St;Ye++)Fn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(E).__webglTexture,$,oe+Ye),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(U).__webglTexture,mt,Ne+Ye)),N.blitFramebuffer(Nt,Wt,Nt+Et,Wt+gt,It,re,It+Et,re+gt,N.DEPTH_BUFFER_BIT,N.NEAREST);ot.bindFramebuffer(N.READ_FRAMEBUFFER,null),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||Ct.has(E)){let ue=Ct.get(E),ti=Ct.get(U);ot.bindFramebuffer(N.READ_FRAMEBUFFER,z),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,k);for(let $i=0;$i<St;$i++)Fn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ue.__webglTexture,$,oe+$i):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ue.__webglTexture,$),es?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ti.__webglTexture,mt,Ne+$i):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ti.__webglTexture,mt),$!==0?N.blitFramebuffer(Nt,Wt,Nt+Et,Wt+gt,It,re,It+Et,re+gt,N.COLOR_BUFFER_BIT,N.NEAREST):es?N.copyTexSubImage3D(At,mt,It,re,Ne+$i,Nt,Wt,Et,gt):N.copyTexSubImage2D(At,mt,It,re,Nt,Wt,Et,gt);ot.bindFramebuffer(N.READ_FRAMEBUFFER,null),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else es?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(At,mt,It,re,Ne,Et,gt,St,we,ci,Te.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(At,mt,It,re,Ne,Te.width,Te.height,St,we,Te.data):N.texSubImage3D(At,mt,It,re,Ne,Et,gt,St,we,ci,Te):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,mt,It,re,Et,gt,we,ci,Te.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,mt,It,re,Te.width,Te.height,we,Te.data):N.texSubImage2D(N.TEXTURE_2D,mt,It,re,Et,gt,we,ci,Te);ot.pixelStorei(N.UNPACK_ROW_LENGTH,Mi),ot.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe),ot.pixelStorei(N.UNPACK_SKIP_PIXELS,ts),ot.pixelStorei(N.UNPACK_SKIP_ROWS,hi),ot.pixelStorei(N.UNPACK_SKIP_IMAGES,ta),mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(At),ot.unbindTexture()},this.initRenderTarget=function(E){Ct.get(E).__webglFramebuffer===void 0&&zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?zt.setTextureCube(E,0):E.isData3DTexture?zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?zt.setTexture2DArray(E,0):zt.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){H=0,B=0,q=null,ot.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var me=Math.PI*2,ut=Math.PI/180,K=(r,t,e)=>r<t?t:r>e?e:r,Y=(r,t,e)=>r+(t-r)*e,qt=(r,t,e)=>(e=K((e-r)/(t-r),0,1),e*e*(3-2*e)),te=r=>(r=(r+Math.PI)%me,r<0&&(r+=me),r-Math.PI),Ee=(r,t,e,i)=>r+(t-r)*(1-Math.exp(-e*i)),nh=(r,t,e,i)=>r+te(t-r)*(1-Math.exp(-e*i)),xi=(r,t,e)=>r<t?Math.min(t,r+e):Math.max(t,r-e),Zt=Math.hypot,Ft=r=>Math.sin(r),Bt=r=>-Math.cos(r),Ie=(r,t)=>Math.atan2(r,-t),ai=(r,t)=>{if(t<=r[0][0])return r[0][1];for(let e=1;e<r.length;e++)if(t<=r[e][0]){let i=r[e-1],n=r[e];return Y(i[1],n[1],(t-i[0])/(n[0]-i[0]))}return r[r.length-1][1]};function el(r){let t=r>>>0||1,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.r=(i,n)=>i+(n-i)*e(),e.i=i=>Math.floor(e()*i),e.pick=i=>i[Math.floor(e()*i.length)],e.n=()=>(e()+e()+e()-1.5)/1.5,e}function il(r,t,e,i,n,s,a,o){let l=e-r,c=i-t,h=a-n,d=o-s,u=r-n,f=t-s,m=l*l+c*c,x=l*h+c*d,p=h*h+d*d,g=l*u+c*f,y=h*u+d*f,S=m*p-x*x,_,w,b=l*d-c*h;if(Math.abs(b)>1e-9){let z=(h*f-d*u)/b,k=(l*f-c*u)/b;if(z>=0&&z<=1&&k>=0&&k<=1){let H=(r+e)/2,B=(t+i)/2,q=(n+a)/2,W=(s+o)/2,Z=q-H,at=W-B,ft=Math.hypot(Z,at)||1;return[0,Z/ft,at/ft,z,k]}}_=S>1e-9?K((x*y-p*g)/S,0,1):0,w=p>1e-9?(x*_+y)/p:0,w<0?(w=0,_=K(-g/m,0,1)):w>1&&(w=1,_=K((x-g)/m,0,1));let v=r+l*_,M=t+c*_,R=n+h*w,A=s+d*w,L=R-v,C=A-M,P=Math.hypot(L,C);return P<1e-6?[0,1,0,_,w]:[P,L/P,C/P,_,w]}var Wr=r=>{r=Math.max(0,r);let t=Math.floor(r/60),e=Math.floor(r%60);return t+":"+String(e).padStart(2,"0")},Jn=r=>{r=Math.max(0,r);let t=Math.floor(r/60),e=r-t*60;return t+":"+e.toFixed(1).padStart(4,"0").replace(".",",")};var Ke=62,rl=r=>r-Ke,nl=r=>[[0,r,"1"],[-.5*rl(r),Ke+rl(r)/2,"2"],[0,Ke,"3"]],$r=r=>[.3*r,Ke+.8*rl(r),0],sl=r=>[[0,r,"1"],[-50,r-7,"1a"]],sh=[[24,Ke+4,"2s"],[-24,Ke+4,"2p"]],Rd=r=>[.34*r,Ke+16,180],rh=r=>[[.2*r,r,"1"],[-.4*r,Ke+.8*rl(r),"2"]],Cd={haromszog:{n:"Háromszögpálya",d:"Cirkálás az 1-es bójáig, két raum szakasz a szárnybóján (2) át, majd cirkálva a befutó.",marks:nl,route:[0,1,2],fin:$r},olimpiai:{n:"Olimpiai háromszög",d:"Egy háromszög, utána egy fel-le kör – a klasszikus olimpiai pálya.",marks:nl,route:[0,1,2,0,2],fin:$r},ketharomszog:{n:"Dupla háromszögpálya",d:"Két teljes kör a háromszögön: minden körben cirkálás és két raum szakasz.",marks:nl,route:[0,1,2,0,1,2],fin:$r},haromfel:{n:"Háromszög – fel-le – háromszög",d:"A leghosszabb klasszikus pálya: háromszög, fel-le kör, újabb háromszög.",marks:nl,route:[0,1,2,0,2,0,1,2],fin:$r},felle:{n:"Fel-le pálya kapuval",d:"Az 1-es bója után az 1a terelőbóját is meg kell kerülni, alul a kapun kell átmenni. Befutó hátszélben.",marks:r=>[...sl(r),...sh],route:[0,1,["G",2,3],0,1],fin:Rd},felle3:{n:"Fel-le pálya, három kör",d:"Háromszor fel a szélbe, terelőbója, kétszer kapu. Befutó hátszélben.",marks:r=>[...sl(r),...sh],route:[0,1,["G",2,3],0,1,["G",2,3],0,1],fin:Rd},felleb:{n:"Fel-le pálya alsó bójával",d:"Két kör az 1-es bója, az 1a terelőbója és a 2-es alsó bója körül, befutó cirkálva.",marks:r=>[...sl(r),[0,Ke,"2"]],route:[0,1,2,0,1,2],fin:$r},feller:{n:"Fel-le pálya raum befutóval",d:"Két kör terelőbójával és kapuval, az utolsó alsó bója után gyors raum szakasz a célig.",marks:r=>[...sl(r),...sh],route:[0,1,["G",2,3],0,1,3],fin:r=>[.36*r,Ke+10,90]},trapez:{n:"Trapézpálya",d:"Cirkálás, raum, hátszél, végül raum befutó: minden szakaszon más vitorlaállás kell.",marks:r=>[...rh(r),[-.4*r,Ke,"3"]],route:[0,1,2],fin:r=>[.06*r,Ke+16,90]},trapezk:{n:"Trapézpálya, külső kör",d:"Az 1-es és a 2-es bója után a külső fel-le kör következik a 3-as kapun át, befutó raumban.",marks:r=>[...rh(r),[-.4*r+24,Ke+4,"3s"],[-.4*r-24,Ke+4,"3p"]],route:[0,1,["G",2,3],1,3],fin:r=>[.08*r,Ke+18,90]},trapezb:{n:"Trapézpálya, belső kör",d:"Először a belső fel-le kör a 4-es kapun át, azután a raum szakasz a 2-esig, hátszél a 3-asig, befutó raumban.",marks:r=>[...rh(r),[-.4*r,Ke,"3"],[.2*r+24,Ke+4,"4s"],[.2*r-24,Ke+4,"4p"]],route:[0,["G",3,4],0,1,2],fin:r=>[-.02*r,Ke+16,90]}},Qi=[{id:"02",n:"Zamárdi",sub:"hajnal",ty:"haromszog",U:240,kn:9,sh:4,g:1,ax:10,tod:[6,8],sky:"fatyol",tip:"Gyenge, egyenletes szél a Kőhegy alatt – ideális bemelegítés."},{id:"08",n:"Balatonfüred",sub:"délelőtt",ty:"trapez",U:265,kn:11,sh:5,g:1,ax:-14,tod:[9.5,11.5],sky:"gomoly",tip:"A trapéz minden oldalán más vitorlaállás kell. A raum szakaszon húzd fel a spinakkert!"},{id:"01",n:"Tihany",sub:"aranyóra",ty:"olimpiai",U:235,kn:12,sh:6,g:2,ax:0,tod:[17.7,19.4],sky:"fatyol",tip:"A sötétebb vízfoltokban erősebb a szél – érdemes beléjük menni."},{id:"05",n:"Balatonboglár",sub:"este",ty:"felle",U:235,kn:12,sh:6,g:1,ax:18,tod:[19.2,20.7],sky:"este",tip:"A felső bójánál a balcsapáson érkezők nem kapnak elsőbbséget: nézd, ki van jobbcsapáson!"},{id:"03",n:"Badacsony",sub:"délután",ty:"trapezk",U:255,kn:14,sh:7,g:2,ax:-8,tod:[15,17.6],sky:"gomoly",tip:"A 2-es bóját kétszer kell megkerülni, köztük a kapu bármelyik oldala jó."},{id:"04",n:"Siófok",sub:"éjszaka",ty:"haromszog",U:265,kn:11,sh:6,g:1,ax:12,tod:[21.6,23],sky:"csillag",tip:"Éjszakai futam a kikötő előtt: a bóják villognak."},{id:"06",n:"Szigliget",sub:"párás reggel",ty:"felleb",U:225,kn:8,sh:11,g:2,ax:6,tod:[6.4,8.4],sky:"para",tip:"Gyenge, forgolódó szél – figyeld a szélműszert!"},{id:"12",n:"Csopak",sub:"nappal",ty:"trapezb",U:260,kn:14,sh:7,g:2,ax:-20,tod:[11,13],sky:"gomoly",tip:"Először a belső kört kell megtenni, csak utána jön a 2-es bója."},{id:"13",n:"Keszthely",sub:"naplemente",ty:"feller",U:230,kn:12,sh:7,g:2,ax:15,tod:[18.6,20.3],sky:"este",tip:"Az utolsó alsó bója után rövid, gyors raum szakasz visz a célba."},{id:"10",n:"Fonyód",sub:"nappal",ty:"ketharomszog",U:240,kn:14,sh:8,g:2,ax:0,tod:[13,15.2],sky:"fatyol",tip:"Két kör a háromszögön: a szárnybójánál halzolni kell."},{id:"15",n:"Révfülöp",sub:"alkony",ty:"olimpiai",U:245,kn:12,sh:8,g:2,ax:-10,tod:[19,20.6],sky:"este",tip:"A háromszög után egy teljes fel-le kör jön, csak azután a befutó."},{id:"09",n:"Szántódi rév",sub:"zápor után",ty:"trapezk",U:270,kn:16,sh:8,g:3,ax:24,tod:[16.2,18.2],sky:"zapor",tip:"Friss, pöffös szél a zápor után."},{id:"16",n:"Balatonföldvár",sub:"éjszaka",ty:"felle",U:245,kn:13,sh:8,g:2,ax:-12,tod:[21.8,23.2],sky:"csillag",tip:"Éjszakai fel-le pálya a völgyhíd fényei alatt."},{id:"07",n:"Tanúhegyek",sub:"viharos fények",ty:"ketharomszog",U:250,kn:18,sh:10,g:3,ax:8,tod:[14,16.4],sky:"zapor",tip:"Erős, pöffös szél a Szent György-hegy és a Gulács előtt."},{id:"17",n:"Balatonlelle",sub:"este",ty:"feller",U:240,kn:13,sh:8,g:2,ax:5,tod:[20.2,21.8],sky:"este",tip:"Esti fel-le pálya a nyári ünnep fényeinél."},{id:"18",n:"Balatongyörök",sub:"alkony",ty:"haromfel",U:225,kn:14,sh:9,g:2,ax:-16,tod:[18.9,20.6],sky:"este",tip:"Hosszú pálya a Szépkilátó alatt: nyolc kerülés, oszd be a kockázatot!"},{id:"14",n:"Balatonalmádi",sub:"holdfény",ty:"felleb",U:245,kn:15,sh:9,g:3,ax:14,tod:[22,23.5],sky:"csillag",tip:"Holdfényes fel-le pálya az Óvári-kilátó alatt."},{id:"20",n:"Vonyarcvashegy",sub:"naplemente",ty:"trapezb",U:270,kn:16,sh:10,g:3,ax:-6,tod:[18.3,20.2],sky:"gomoly",tip:"Trapézpálya a Szent Mihály-kápolna alatt, erősödő széllel."},{id:"11",n:"Balatonkenese",sub:"vihar előtt",ty:"felle3",U:235,kn:22,sh:12,g:4,ax:10,tod:[16.5,18.4],sky:"vihar",tip:"Viharos szél! A hajó nagyon gyors, de a pöffök erősek."},{id:"19",n:"Balatonvilágos",sub:"döntő – éjszaka",ty:"haromfel",U:245,kn:17,sh:11,g:3,ax:0,tod:[20.6,22.6],sky:"csillag",tip:"A nagydöntő: a leghosszabb pálya, erős szél a magaspart alatt."}];Qi.forEach((r,t)=>{r.i=t,r.t=Cd[r.ty],r.nr=Cd[r.ty].route.length});function al(r,t){let e=r.t,i=r.U,n=r.ax*ut,s=Math.cos(n),a=Math.sin(n),o=(C,P)=>[C*s+P*a,C*a-P*s],l=e.marks(i).map((C,P)=>{let z=o(C[0],C[1]);return{i:P,x:z[0],z:z[1],n:C[2],k:"kerulo"}}),c=Math.max(66,t*5.7+12),h=o(-c/2,0),d=o(c/2,0),u=e.fin(i),f=19,m=u[2]*ut,x=o(u[0],u[1]),p=Math.sin(n+m),g=-Math.cos(n+m),y=[x[0]+g*f,x[1]-p*f],S=[x[0]-g*f,x[1]+p*f],_={P:r,T:e,U:i,ax:n,marks:l,L:c,W:o,wdir:n,start:{a:{x:h[0],z:h[1]},b:{x:d[0],z:d[1]},dx:Math.sin(n),dz:-Math.cos(n)},finish:{a:{x:y[0],z:y[1]},b:{x:S[0],z:S[1]},dx:p,dz:g,dir:u[2],up:u[2]===0}},w=e.route.map(C=>C[0]==="G"?{gate:[l[C[1]],l[C[2]]],x:(l[C[1]].x+l[C[2]].x)/2,z:(l[C[1]].z+l[C[2]].z)/2}:{m:l[C],x:l[C].x,z:l[C].z,s:1}),b={x:(_.finish.a.x+_.finish.b.x)/2,z:(_.finish.a.z+_.finish.b.z)/2};w.push({fin:!0,x:b.x,z:b.z});let v={x:0,z:0};w.forEach((C,P)=>{let z=w[P+1];C.i=P,C.px=v.x,C.pz=v.z;let k=C.x-v.x,H=C.z-v.z,B=Math.hypot(k,H);if(k/=B,H/=B,C.len=B,C.d1=[k,H],z){let q=z.x-C.x,W=z.z-C.z,Z=Math.hypot(q,W);q/=Z,W/=Z,C.d2=[q,W],C.turn=te(Ie(q,W)-Ie(k,H))}C.m&&(C.n1=[-H*C.s,k*C.s],C.n2=[-C.d2[1]*C.s,C.d2[0]*C.s],C.turnOk=C.s>0?-C.turn:C.turn,C.turnOk<-15*ut&&(C.turnOk+=2*Math.PI),C.pass=!1),C.h=Ie(k,H),C.twa=Math.abs(te(n-C.h)),v=C}),_.route=w,_.rounds=e.route.length;let M=1e9,R=-1e9,A=1e9,L=-1e9;for(let C of[...l,_.start.a,_.start.b,_.finish.a,_.finish.b])M=Math.min(M,C.x),R=Math.max(R,C.x),A=Math.min(A,C.z),L=Math.max(L,C.z);return _.box=[M-40,A-40,R+40,L+60],_.cx=(M+R)/2,_.cz=(A+L)/2,_.rad=Math.hypot(R-M,L-A)/2+60,_.lenTot=w.reduce((C,P)=>C+P.len,0),_}var ol=class{constructor(t){this.o=t;let e=this.r=el(t.seed||7);this.t=e.r(0,60),this.kn=t.kn,this.d0=t.dir,this.sh=t.sh,this.T1=e.r(62,96),this.T2=e.r(24,39),this.p1=e.r(0,me),this.p2=e.r(0,me),this.T3=e.r(41,58),this.p3=e.r(0,me),this.dir=t.dir,this.spd=t.kn,this.cells=[];let i=Math.round(Y(7,15,K(t.gust/4,0,1)));this.amp=Y(.2,.46,K(t.gust/4,0,1));for(let n=0;n<i;n++){let s={};this.spawn(s,n),s.age=e.r(0,s.life*.8);let a=this.spd*.514*.9*s.age*.8;s.x-=Ft(this.d0)*a*0,this.cells.push(s)}this.step(0)}spawn(t,e){let i=this.r,[n,s,a,o]=this.o.box,l=50;t.x=i.r(n-l,a+l),t.z=i.r(s-l,o+l),t.lull=e!=null?e%3===2:i()<.34,t.s=t.lull?-this.amp*i.r(.55,.95):this.amp*i.r(.6,1.15),t.ra=i.r(30,62)*(t.lull?1.15:1),t.rb=t.ra*i.r(1.15,1.9),t.life=i.r(34,74),t.age=0,t.k=0,t.fan=i.r(5,11)*ut,t.v=i.r(.72,.95),t.sd=i.r(0,100)}step(t){this.t+=t;let e=this.t;this.dir=this.d0+this.sh*(.72*Math.sin(e*me/this.T1+this.p1)+.34*Math.sin(e*me/this.T2+this.p2)),this.spd=this.kn*(1+.07*Math.sin(e*me/this.T3+this.p3)+.035*Math.sin(e*me/17+this.p1));let i=-Ft(this.dir)*this.spd*.514*1.05,n=-Bt(this.dir)*this.spd*.514*1.05;for(let s of this.cells)s.age+=t,s.x+=i*s.v*t,s.z+=n*s.v*t,s.k=K(s.age/7,0,1)*K((s.life-s.age)/9,0,1),s.age>=s.life&&this.spawn(s),s.fxd=Ft(this.dir),s.fzd=Bt(this.dir);if(t&&this.shadows)for(let s of this.shadows)s.k=1}at(t,e,i){i=i||{};let n=0,s=0;for(let a of this.cells){if(a.k<.01)continue;let o=t-a.x,l=e-a.z,c=o*a.fxd+l*a.fzd,h=-o*a.fzd+l*a.fxd,d=h*h/(a.ra*a.ra)+c*c/(a.rb*a.rb);if(d>6)continue;let u=Math.exp(-d*1.15)*a.k;n+=a.s*u,a.s>0&&(s+=a.fan*K(-h/a.ra,-1.2,1.2)*u)}return i.g=K(n/.5,-1,1),i.s=Math.max(2.5,this.spd*(1+n)),i.d=this.dir+s,i}};function Pd(r,t,e){let i=1,n=Ft(e.dir),s=Bt(e.dir);for(let a of t){if(a===r||a.fin&&a.gone)continue;let o=r.x-a.x,l=r.z-a.z,c=-(o*n+l*s);if(c<2||c>44)continue;let h=Math.abs(-o*s+l*n),d=2.6+c*.16;h>d*1.8||(i=Math.min(i,1-.34*Math.exp(-(h*h)/(d*d)*1.4)*Math.pow(K(1-c/46,0,1),.6)))}return i}var Qs=[.45,.95,1.5,2.15,2.9,3.8,4.8,6,7.4],Ln=Qs.length,Js=[0,-6,6,-12,12,-20,20,-30,30,-42,42,-57,57,-76,76].map(r=>r*ut),Bi={x:new Float64Array(Ln),z:new Float64Array(Ln),h:new Float64Array(Ln)};function Id(r,t,e){let i=t.ai,n=r.t;if(t.fin){lv(r,t,e);return}if(r.lv==="v"&&t.pen>0&&n>0){if(!t.spin&&n>(i.penAt||0)){let a=1e9;for(let c of r.boats){if(c===t||c.gone)continue;let h=r.cpa(t,c);a=Math.min(a,Zt(c.x-t.x,c.z-t.z)*.8,h.t<7?h.d+4+h.t*.4:99)}let o=1e9;for(let c of r.obst)o=Math.min(o,Zt(c.x-t.x,c.z-t.z));let l=n-i.penAt;a>15-l*.3&&o>17-l*.3&&(t.spin=t.twa>0?-1:1,Math.abs(t.twa)>95*ut&&(t.spin*=-1),t.acc=0,r.say("penStart",{b:t}))}if(t.spin){t.rudT=t.spin,t.easeT=.42,t.spT=0,i.cmd=t.h;return}}i.next-=e,(i.next<=0||i.cmd==null)&&(i.dt=.15,i.next=.13+r.r()*.04,fv(r,t));let s=te(i.cmd-t.h);t.rudT=K(s*2.7-t.w*.85,-1,1),t.easeT=i.ease||0,!t.started||t.ocs?t.spT=0:r.spinSet(t,null)}function lv(r,t,e){let i=t.ai,n=r.C;if(!i.park){let o=(t.x-n.cx)*Math.cos(n.ax)+(t.z-n.cz)*Math.sin(n.ax)>=0?1:-1,l=t.fin,c=n.W(o*(n.U*.62+46+l%3*15),n.U*(.25+.085*l));i.park=c}Zt(i.park[0]-t.x,i.park[1]-t.z)<16&&(t.gone=!0);let a=Ie(i.park[0]-t.x,i.park[1]-t.z);if(Math.abs(te(a-t.twd))<ye&&(a=t.twd+(te(a-t.twd)>=0?ye:-ye)),t.gone&&(a=t.twd-62*ut),i.next-=e,i.next<=0){i.next=.2,Ld(r,t);let o=lh(r,t,a,0);i.cmd=o}t.rudT=K(te(i.cmd-t.h)*2.4-t.w*.8,-1,1),t.easeT=t.gone?.97:.3,t.spT=0}function Ld(r,t){let e=t._near||(t._near=[]);e.length=0;let i=r.t,n=t.ai;for(let s of r.boats){if(s===t||s.gone)continue;let a=s.x-t.x,o=s.z-t.z,l=Zt(a,o);if(l>62)continue;let c=(Ft(t.h)*t.v-Ft(s.h)*s.v)*a+(Bt(t.h)*t.v-Bt(s.h)*s.v)*o;if(l>20&&c<0||n.blind&&n.blind.o===s&&n.blind.t>i&&l>7)continue;let h=s._p;if(!h||h.t!==i){h=s._p=s._p||{x:new Float64Array(Ln),z:new Float64Array(Ln),h:new Float64Array(Ln)},h.t=i;let u=s.me&&!s.auto?s.h+K(s.w,-.8,.8)*.9:s.spin?s.h+s.spin*1.6:s.ai.cmd==null?s.h:s.ai.cmd;Dd(s,u,Math.max(0,s.v),h)}let d=r.role(t,s);e.push({o:s,d:l,give:d[0]===t||!!s.spin||s.ocs,r:s.spin?21:d[1],q:h})}return e}function Dd(r,t,e,i){let n=te(t-r.h),s=r.x,a=r.z,o=0;for(let l=0;l<Ln;l++){let c=Qs[l],h=(c+o)/2,d=r.h+K(n,-.6*h,.6*h);s+=Ft(d)*e*(c-o),a+=Bt(d)*e*(c-o),i.x[l]=s,i.z[l]=a,i.h[l]=r.h+K(n,-.6*c,.6*c),o=c}}var ll=2.05,cv=1.62;function hv(r,t,e,i,n,s){let a=Ft(e)*ll,o=Bt(e)*ll,l=Ft(s)*ll,c=Bt(s)*ll,h=i-r,d=n-t,u=Zt(h+l-a,d+c-o);return u=Math.min(u,Zt(h+l+a,d+c+o),Zt(h-l-a,d-c-o),Zt(h-l+a,d-c+o)),u-cv*2}var oh=null;function qr(r,t,e,i,n){let s=t.tws,a=Math.abs(te(t.twd-e)),o=Math.max(1.2,Y(Math.max(0,t.v),ch(s,a,t.sp>.5)*t.spd,.5))*(1-.6*i);Dd(t,e,o,Bi);let l=0,c=0;oh=null;for(let h of t._near){let d=h.give||n,u=d?7.4:3.5,f=h.o.spin?5.5:d?h.r===11||h.r===18?1.9:3:1.35,m=0;for(let x=0;x<Ln&&Qs[x]<=u;x++){let p=hv(Bi.x[x],Bi.z[x],Bi.h[x],h.q.x[x],h.q.z[x],h.q.h[x]);if(p<f){let g=(f-p)/f;m+=g*g*(1.2-Qs[x]/9)*26}}h.o.gone&&(m*=1.2),m>c&&(c=m,oh=h),l+=m}for(let h of r.obst){if(Zt(h.x-t.x,h.z-t.z)>40)continue;let u=h.k==="kerulo"?2.95:2.4;for(let f=0;f<7;f++){let m=Bi.x[f],x=Bi.z[f],p=Math.min(Zt(h.x-m,h.z-x),Zt(h.x-m-Ft(Bi.h[f])*3,h.z-x-Bt(Bi.h[f])*3),Zt(h.x-m+Ft(Bi.h[f])*2.6,h.z-x+Bt(Bi.h[f])*2.6));p<u&&(l+=(u-p)/u*30*(1.1-Qs[f]/7))}}for(let h of r.cb)if(Zt(h.x-t.x,h.z-t.z)<55)for(let u=0;u<Ln;u++)for(let f=-1;f<=1;f++){let m=Zt(h.x+Ft(h.h)*4.6*f-Bi.x[u],h.z+Bt(h.h)*4.6*f-Bi.z[u]);m<6.8&&(l+=(6.8-m)*14*(1.12-Qs[u]/9))}return l}function lh(r,t,e,i){let n=t.ai,s=r.t,a=te(e-t.twd),o=1e9,l=e,c=0,h=0;n.es=0;let d=qr(r,t,e,i),u=oh;if(h=d,d<.02)return n.off=0,n.evade=null,n.evT=0,e;for(let f=0;f<Js.length;f++){let m=e+Js[f],x=Math.abs(te(m-t.twd)),p=f?qr(r,t,m,i):d;x<37*ut&&(p+=14+(37*ut-x)*40);let g=Math.abs(Js[f])/ut;p+=g*.075+g*g*.0011,n.off&&Math.sign(Js[f])===Math.sign(n.off)&&(p-=.5),Math.abs(Js[f]-n.off)<.02&&(p-=.35),p<o&&(o=p,l=m,c=Js[f])}if(o>2.4)for(let f of[0,-18*ut,18*ut,-44*ut,44*ut]){let m=e+f;if(Math.abs(te(m-t.twd))<37*ut)continue;let x=qr(r,t,m,.85)+3+Math.abs(f)*2;x<o&&(o=x,l=m,c=f,n.es=.85)}if(Math.abs(a)<62*ut&&s-t.tackT>5&&s-t.gybeT>4&&!t.tacking){let f=t.twd+(t.side>0?ye:-ye),m=qr(r,t,f,i,!0)*1.6+4.6;m<o&&(o=m,l=f,c=0,n.tackH=t.side,n.hold=s+4.5)}return n.off=c,u&&!u.give&&(Math.abs(c)>11*ut||n.es)&&!u.o.fin?(n.evade!==u.o&&(n.evade=u.o,n.evT=0),n.evT+=n.dt):(n.evade=null,n.evT=0),u&&u.give&&(n.blT||0)<s&&(n.blT=s+9,r.r()<(1-t.sk)*.3&&(n.blind={o:u.o,t:s+3.2})),l}function uv(r,t,e){let i=t*Math.sin(r),n=t*Math.cos(r);return[(n/Math.cos(e)-i/Math.sin(e))/2,(n/Math.cos(e)+i/Math.sin(e))/2]}var tr={},er={};function ah(r,t,e,i,n){let s=t.ai,a=r.t,o=te(e-t.twd),[l,c]=uv(o,i,ye),h=t.side>0?l:c,d=t.side>0?c:l,u=t.twd-ye,f=t.twd+ye,m=t.side;if(s.hold>a)return m>0?u:f;let x=a-t.tackT,p=!1,g=1.5+s.err;if(h<g&&d>7)p=x>2.2;else if(x>8&&d>Math.max(18,.16*i)&&h>0){let y=te(t.twd-r.C.ax)/ut*t.side,S=-1.75;S+=-y*.23,r.W.at(t.x+Ft(u)*48,t.z+Bt(u)*48,tr),r.W.at(t.x+Ft(f)*48,t.z+Bt(f)*48,er),S+=(t.side>0?er.s-tr.s:tr.s-er.s)/r.W.spd*3.2,t.dirty<.87&&(S+=1.5),x<15&&(S-=(15-x)*.16),h<.2*(h+d)&&(S+=.7);let _=((t.x-r.C.cx)*Math.cos(r.C.ax)+(t.z-r.C.cz)*Math.sin(r.C.ax))/r.C.U,w=s.pref*.34*K(i/170,0,1);S+=(t.side>0?w-_:_-w)*2.1,S+=(r.r()-.5)*.8*(1.4-t.sk),p=S>0}if(p&&Math.abs(t.twa)<75*ut){let y=m>0?f:u;qr(r,t,y,0,!0)<.5||h<-18?(m=-m,s.hold=a+3.6,s.err=r.r.r(-.5,1.5)+(1-t.sk)*r.r.r(-3,7)):s.wait=a}return m>0?u:f}function dv(r,t,e,i){let n=t.ai,s=r.t,a=t.twd+Math.PI,o=te(e-a),l=Math.PI-ir;if(i<34)return e;let c=i*Math.sin(o),h=i*Math.cos(o),d=(h/Math.cos(l)-c/Math.sin(l))/2,u=(h/Math.cos(l)+c/Math.sin(l))/2,f=a-l,m=a+l,x=n.run||(Math.abs(te(t.h-f))<Math.abs(te(t.h-m))?-1:1),p=x<0?d:u,g=x<0?u:d,y=s-(n.runT||-99);return p<1&&g>5&&y>2?(x=-x,n.runT=s):y>13&&g>30&&p>12&&(r.W.at(t.x+Ft(f)*45,t.z+Bt(f)*45,tr),r.W.at(t.x+Ft(m)*45,t.z+Bt(m)*45,er),(x<0?er.s-tr.s:tr.s-er.s)/r.W.spd*3+(t.dirty<.88?1.4:0)-1.5+(r.r()-.5)*.8>0&&(x=-x,n.runT=s)),n.run=x,x<0?f:m}function fv(r,t){let e=t.ai,i=r.C,n=r.t;Ld(r,t);let s,a=0;if(!t.started){let f=-r.lineV(t,4),m=f/Math.cos(ye),x=ch(t.tws,ye,!1)*t.spd,p=(Math.max(0,m)+(x-Math.max(0,t.v))*2.2)/x,g=t.x*Math.cos(i.ax)+t.z*Math.sin(i.ax);if(n<0){let y=-n+e.late*.55-p;s=t.twd-ye;let S=g-Math.tan(ye)*Math.max(0,f),_=e.slot-S;s+=K(_*.014,-.42,.07),y>.25&&(a=K(y/2.4,0,1)),f<1.2&&(s=t.twd-80*ut,a=1),f<8&&n<-2.5&&(a=1),t.v<.9&&a>.6&&(a=.62)}else if(t.ocs){let y=i.start,S=Ie(-y.dx,-y.dz);s=S-.35*t.side,a=0,f>-6&&(s=S)}else{let y=i.L*i.L,S=i.start,_=K(((t.x-S.a.x)*(S.b.x-S.a.x)+(t.z-S.a.z)*(S.b.z-S.a.z))/y,.1,.9),w=Y(S.a.x,S.b.x,_)+S.dx*6,b=Y(S.a.z,S.b.z,_)+S.dz*6,v=Ie(w-t.x,b-t.z);s=Math.abs(te(v-t.twd))<ye?ah(r,t,v,Zt(w-t.x,b-t.z),null):v}e.cmd=lh(r,t,s,a),e.ease=Math.max(a,e.es);return}let o=i.route[t.leg];if(!o){e.cmd=t.h;return}o.gate&&e.gate==null&&(e.gate=r.r()<.5?.3:.7),o.gate||(e.gate=null);let l=e.rr;if(o.m){let f=Zt(o.x-t.x,o.z-t.z);if(f<46){let m=0;for(let x of t._near)x.o.leg===t.leg&&x.give&&Zt(o.x-x.o.x,o.z-x.o.z)<f+1.5&&m++;e.rrx=Y(e.rrx||0,Math.min(3,m)*3.1,.12)}else e.rrx=0;l+=e.rrx}let c=hh(r,t,o,l),h=c.h!=null?c.h:Ie(c.x-t.x,c.z-t.z),d=Math.max(3,Zt(c.x-t.x,c.z-t.z)),u=Math.abs(te(h-t.twd));if(c.arc)if(u<ye)if(t.st===1){let f=te(h-t.twd)<0?1:-1;s=Math.abs(t.twa)<90*ut||n-t.tackT<4?t.twd-t.side*ye:t.twd-f*ye,(t.x-o.x)*o.d2[0]+(t.z-o.z)*o.d2[1]<0&&Zt(t.x-o.x,t.z-o.z)>l*1.9&&n-t.tackT>3&&(s=t.twd+t.side*ye)}else s=ah(r,t,Ie(o.x+o.n1[0]*l-t.x+o.d1[0]*3,o.z+o.n1[1]*l-t.z+o.d1[1]*3),Math.max(4,Zt(o.x+o.n1[0]*l-t.x,o.z+o.n1[1]*l-t.z)),o);else s=h;else u<ye?s=ah(r,t,h,d,o):u>ir?s=dv(r,t,h,d):(s=h+(u<100*ut?2.6*ut*-t.side*-1:0),e.run=0);e.cmd=lh(r,t,s,0),e.ease=e.es}var Nd=[[0,-.12],[20,0],[28,.16],[34,.42],[39,.68],[43,.81],[48,.87],[58,.93],[75,.98],[92,1],[112,1],[130,.93],[150,.8],[166,.71],[180,.66]],Ud=[[70,.5],[84,.8],[95,1],[106,1.09],[120,1.16],[136,1.15],[150,1.07],[165,.97],[180,.87]],ye=44*ut,ir=157*ut,Fd=r=>7*Math.pow(K(r,3,30)/12,.52),fh=1.03,cl=8.1,nr=1.18,uh=24,ch=(r,t,e)=>Fd(r)*Math.max(ai(Nd,t/ut),e?ai(Ud,t/ut):0),dh=class{constructor(t,e){Object.assign(this,{i:t,n:"",me:!1,sk:1,spd:1,x:0,z:0,h:0,v:0,w:0,rud:0,rudT:0,ease:0,easeT:0,heel:0,bx:0,bz:0,tws:10,twd:0,twa:1,awa:1,aws:10,g:0,side:1,boom:.2,sp:0,spT:0,spH:0,leg:0,st:0,started:!1,ocs:!1,fin:0,pl:0,pen:0,pens:[],acc:0,accT:0,spin:0,tacking:0,tackT:-99,gybeT:-99,hist:[],hitT:-99,dirty:1,dist:0,vis:{}},e||{}),this.ai={des:0,off:0,next:0,side:0,lane:0,err:0,mode:""}}},hl=class{constructor(t){this.o=t,this.P=t.place,this.lv=t.level||"sz";let e=t.boats.length;this.C=al(t.place,e),this.r=el((t.seed||1)*7919+t.place.i*131);let i=this.C,n=t.place;this.W=new ol({kn:n.kn,dir:i.ax,sh:n.sh*ut,gust:n.g,box:i.box,seed:(t.seed||1)*31+n.i}),this.t=-(t.prep||30),this.prep=t.prep||30,this.ev=[],this.nf=0,this.zone=new Map,this.cool=new Map,this.over=!1,this.first=0,this.log=[],this.marks=i.marks.map(h=>({...h,ox:h.x,oz:h.z,vx:0,vz:0,hit:0})),this.sm=[{...i.start.a,ox:i.start.a.x,oz:i.start.a.z,vx:0,vz:0,hit:0,k:"rajt"},{...i.finish.a,ox:i.finish.a.x,oz:i.finish.a.z,vx:0,vz:0,hit:0,k:"cel"}],i.route.forEach(h=>{h.m&&(h.mk=this.marks[h.m.i]),h.gate&&(h.gk=h.gate.map(d=>this.marks[d.i]))});let s=Math.cos(i.ax),a=Math.sin(i.ax);this.rc={x:i.start.b.x+s*3.6,z:i.start.b.z+a*3.6,h:i.ax,L:5.6,r:2.2};{let h=i.finish,d=Zt(h.b.x-h.a.x,h.b.z-h.a.z),u=(h.b.x-h.a.x)/d,f=(h.b.z-h.a.z)/d,m=Math.abs(u*Ft(i.ax)+f*Bt(i.ax)),x=Y(4.6,8.5,m);this.fc={x:h.b.x+u*x,z:h.b.z+f*x,h:i.ax,L:5.6,r:2.2}}this.cb=[this.rc,this.fc],this.obst=[...this.marks,...this.sm];let o=[];for(let h=0;h<e;h++)o.push(-i.L/2+9+(i.L-18)*(h+.5)/e);let l=t.boats.findIndex(h=>h.me),c=[...Array(e).keys()].filter(h=>h!==l);for(let h=c.length-1;h>0;h--){let d=this.r.i(h+1);[c[h],c[d]]=[c[d],c[h]]}l>=0&&c.splice(Math.round(e*.58),0,l),this.boats=t.boats.map((h,d)=>new dh(d,h)),c.forEach((h,d)=>{let u=this.boats[h],f=u.ai,m=i.ax-ye,x=(d%2?78:96)+this.r.r(-4,4),p=o[d]+Math.sin(ye)*x,g=-Math.cos(ye)*x,y=i.W(p,g);f.slot=o[d],f.late=this.r.r(.15,.5)+(1-u.sk)*this.r.r(.4,2.2),u.x=y[0],u.z=y[1],u.h=m,u.v=2.6,u.twa=ye,u.side=1,f.des=m,f.pref=this.r.pick([-1,-.4,.2,.7,1])*this.r.r(.4,1),f.rr=5.5+this.r.r(0,1.5),f.next=this.r.r(0,.15),f.seed=this.r.r(0,100),f.bold=this.r()}),this.me=l>=0?this.boats[l]:null,this._w={};for(let h of this.boats)this.wind(h,0)}say(t,e){let i=Object.assign({k:t,t:this.t},e);return this.ev.push(i),i}wind(t,e){let i=this.W.at(t.x,t.z,this._w),n=Pd(t,this.boats,this.W);t.dirty=e?Ee(t.dirty,n,2.2,e):n,t.g=i.g,t.tws=i.s*t.dirty,t.twd=i.d}step(t,e){if(this.over)return;let i=this.C;this.t+=t,this.W.step(t);let n=this.t;if(n>=0&&n-t<0){this.say("start");for(let s of this.boats)this.lineV(s,4)>0&&(s.ocs=!0,this.lv==="v"?this.say("ocs",{b:s}):(s.ocs=!1,s.slow=n+3.5,s.me&&this.say("early",{b:s})))}for(let s of this.boats)this.wind(s,t),!s.me||s.auto?Id(this,s,t):(s.rudT=K(e&&e.rud||0,-1,1),s.easeT=e&&e.ease||0,this.spinSet(s,e?e.spin:null)),this.move(s,t);this.contacts(t),n>-2&&this.rules(t);for(let s of this.boats)this.progress(s,t);for(let s of this.obst)s.vx+=((s.ox-s.x)*1.1-s.vx*1.4)*t,s.vz+=((s.oz-s.z)*1.1-s.vz*1.4)*t,s.x+=s.vx*t,s.z+=s.vz*t,s.hit=Math.max(0,s.hit-t);this.places()}spinSet(t,e){if(t.fin&&t.finT+5<this.t){t.spT=0;return}let i=Math.abs(t.twa)/ut;if(e===!0){t.spT=i>62?1:0;return}if(e===!1){t.spT=0;return}let n=pv(this,t),s=t.spT;t.started?i>104&&t.spin===0?(t.spOn=(t.spOn||0)+1,t.spOn>26&&(s=1)):t.spOn=0:s=0,i<88&&(s=0),n&&n.twaN<78*ut&&Zt(n.x-t.x,n.z-t.z)<30&&(s=0),t.pen&&t.spin&&(s=0),t.spT=s}move(t,e){let i=this.t;t.rud=xi(t.rud,t.rudT,e*4.6),t.ease=xi(t.ease,t.easeT,e*2.4);let n=t.twa;t.twa=te(t.twd-t.h);let s=Math.abs(t.twa)/ut,a=t.twa>=0?1:-1;a!==t.side&&(s<100?(t.side=a,t.tacking=1,t.tackT=i):s<173&&(t.side=a,t.gybeT=i)),t.tacking&&s>38&&(t.tacking=0),t.sp=xi(t.sp,t.spT,e/(t.spT>t.sp?2.8:2.4));let o=qt(.62,1,t.sp)*qt(74,92,s),l=ai(Nd,s);o>0&&(l=Y(l,Math.max(l*.9,ai(Ud,s)),o)),t.sp>.5&&s<80&&(l*=.72);let c=Fd(t.tws)*l*t.spd*(1-.84*t.ease)*(1-.3*Math.abs(t.w)/.85);t.slow>i&&(c*=.3),t.fin&&(c*=.5),t.out&&(c*=.8),t.me&&this.lv==="sz"&&s<34&&(c=Math.max(c,.6)),t.v+=(c-t.v)*(c>t.v?.36:s<34?.3:.55)*e,t.v<-.7&&(t.v=-.7);let h=.84*K(.34+Math.abs(t.v)/5.2,.34,1)*(t.spin?1.12:1),d=t.rud*h;s<30&&t.v<1.5&&Math.abs(t.rud)<.15&&!t.spin&&(d=-(t.twa>=0?1:-1)*.22),t.w+=(d-t.w)*Math.min(1,e*5.5),t.h=te(t.h+t.w*e);let u=(s>25&&s<100?3.4*ut*(1-s/110):0)*-t.side,f=t.h+u*1;t.x+=Ft(f)*t.v*e+t.bx*e,t.z+=Bt(f)*t.v*e+t.bz*e,t.bx*=Math.exp(-1.9*e),t.bz*=Math.exp(-1.9*e),t.dist+=Math.abs(t.v)*e;let m=Ft(t.twa)*t.tws,x=Math.cos(t.twa)*t.tws+t.v*fh;t.aws=Zt(m,x),t.awa=Math.atan2(m,x);let p=Math.abs(t.awa)/ut,g=t.side*-1*(1-.8*t.ease)*K((t.aws-3)/17,0,1.25)*(s<100?qt(16,42,s)*(1-.55*qt(60,105,s))*27:5)*ut*(1-Math.min(1,Math.abs(t.w)*.25));t.heel=Ee(t.heel,g,2.6,e);let y=K((p-21)*.93,5,80)*ut*(1-t.ease*0)+t.ease*22*ut;t.boom=Ee(t.boom,t.side*y,i-t.gybeT<1.6?6.5:3.6,e),Math.abs(t.w)>.14?(t.acc*t.w<0&&Math.abs(t.acc)>.5&&(t.acc=0),t.acc+=t.w*e,t.accT=i):i-t.accT>1.3&&(t.acc=0),t.pen>0&&Math.abs(t.acc)>me*.985&&(t.pen--,t.acc=0,t.spin=0,t.penEnd=i,this.say("penDone",{b:t,left:t.pen})),(t._hT||0)<i&&(t._hT=i+.2,t.hist.push([i,t.h,t.x,t.z]),t.hist.length>12&&t.hist.shift())}hOld(t,e){let i=t.hist;for(let n=i.length-1;n>=0;n--)if(this.t-i[n][0]>=e)return i[n][1];return i.length?i[0][1]:t.h}lineV(t,e){let i=this.C.start;return(t.x+Ft(t.h)*e-(i.a.x+i.b.x)/2)*i.dx+(t.z+Bt(t.h)*e-(i.a.z+i.b.z)/2)*i.dz}crossSeg(t,e,i,n,s){let a=(x,p)=>(x-s.a.x)*s.dx+(p-s.a.z)*s.dz,o=a(t,e),l=a(i,n);if(o*l>0||o===l)return 0;let c=o/(o-l),h=Y(t,i,c),d=Y(e,n,c),u=s.b.x-s.a.x,f=s.b.z-s.a.z,m=((h-s.a.x)*u+(d-s.a.z)*f)/(u*u+f*f);return m<0||m>1?0:l>o?1:-1}progress(t,e){let i=this.t,n=this.C,s=3.9,a=t.x+Ft(t.h)*s,o=t.z+Bt(t.h)*s,l=t.px==null?a:t.px,c=t.px==null?o:t.pz;t.px=a,t.pz=o;let h=t.qx,d=t.qz;if(t.cx=h,t.cz=d,t.qx=t.x,t.qz=t.z,t.fin||i<0)return;if(t.ocs&&this.lineV(t,4)<-.2&&(t.ocs=!1,this.lv==="v"&&this.say("ocsOk",{b:t})),!t.started){(!t.ocs&&this.crossSeg(l,c,a,o,n.start)>0||this.lv==="sz"&&!t.ocs&&i<1&&this.lineV(t,4)>0)&&(t.started=!0,t.startT=i,t.leg=0,t.st=0,this.say("cross",{b:t}));return}let u=n.route[t.leg];if(u)if(u.m){let f=Ie(t.x-u.x,t.z-u.z);t.swl!==t.leg?(t.swl=t.leg,t.sw=te(f-Ie(-u.d1[0],-u.d1[1])),t.wrong=!1):t.sw+=te(f-t.sa),t.sa=f;let m=-t.sw*u.s,x=Math.PI/2+u.turnOk;t.st=m>=Math.PI/2?1:0,m<-Math.PI/2&&!t.wrong?(t.wrong=!0,this.say("wrong",{b:t,m:u.m})):m>0&&(t.wrong=!1),m>=x&&this.nextLeg(t)}else if(u.gate){let f={a:u.gate[0],b:u.gate[1],dx:u.d1[0],dz:u.d1[1]},m=t.cx==null?t.x:t.cx,x=t.cx==null?t.z:t.cz;this.crossSeg(m,x,t.x,t.z,f)>0&&this.nextLeg(t)}else u.fin&&this.crossSeg(l,c,a,o,n.finish)>0&&(t.pen>0&&this.lv==="v"?(t.fpT||-9)<i-4&&(t.fpT=i,this.say("finPen",{b:t})):(t.fin=++this.nf,t.finT=i,t.pl=t.fin,this.first||(this.first=i),this.say("finish",{b:t,pl:t.fin}),this.nf===this.boats.length&&(this.over=!0,this.say("over"))))}nextLeg(t){t.leg++,t.st=0,t.legT=this.t,this.say("round",{b:t,leg:t.leg})}remain(t){let e=this.C;if(t.fin)return-1e5+t.fin;let i=e.route[t.leg],n;t.started?(n=Zt(i.x-t.x,i.z-t.z),i.m&&t.st===1&&(n=Math.min(n,6)*.5)):n=e.route[0].len+Math.max(0,-this.lineV(t,0))+5;for(let s=t.leg+1;s<e.route.length;s++)n+=e.route[s].len;return n+(t.ocs?120:0)}places(){let t=this.boats.slice();for(let e of t)e.rem=this.remain(e);t.sort((e,i)=>e.rem-i.rem),t.forEach((e,i)=>{e.fin||(e.pl=i+1)}),this.ord=t}contacts(t){let e=this.boats,i=this.t,n=cl/2-nr;for(let s=0;s<e.length;s++){let a=e[s],o=Ft(a.h)*n,l=Bt(a.h)*n;if(!a.gone){for(let c=s+1;c<e.length;c++){let h=e[c];if(h.gone)continue;let d=h.x-a.x,u=h.z-a.z;if(d*d+u*u>90)continue;let f=Ft(h.h)*n,m=Bt(h.h)*n,x=il(a.x-o,a.z-l,a.x+o,a.z+l,h.x-f,h.z-m,h.x+f,h.z+m),p=x[0]-nr*2;if(p>0)continue;let g=x[1],y=x[2],S=-p,_=(a.me,.5);a.x-=g*S*_,a.z-=y*S*_,h.x+=g*S*(1-_),h.z+=y*S*(1-_);let w=[Ft(a.h)*a.v+a.bx,Bt(a.h)*a.v+a.bz],b=[Ft(h.h)*h.v+h.bx,Bt(h.h)*h.v+h.bz],v=(w[0]-b[0])*g+(w[1]-b[1])*y;if(v>0){let R=v*.62;a.bx-=g*R,a.bz-=y*R,h.bx+=g*R,h.bz+=y*R;let A=Math.abs(g*Ft(a.h)+y*Bt(a.h)),L=Math.abs(g*Ft(h.h)+y*Bt(h.h));a.v*=1-K(v*.05,0,.3)*(.35+A),h.v*=1-K(v*.05,0,.3)*(.35+L);let C=(x[3]-.5)*2,P=(x[4]-.5)*2,z=K(v*.05,0,.3);a.w+=z*C*Math.sign(g*Math.cos(a.h)+y*Math.sin(a.h)||1)*-1,h.w+=z*P*Math.sign(g*Math.cos(h.h)+y*Math.sin(h.h)||1)}let M=s*64+c;(this.cool.get(M)||-9)<i-2.2&&(this.cool.set(M,i),this.say("bump",{a,b:h,f:Math.max(0,v),x:(a.x+h.x)/2,z:(a.z+h.z)/2}),this.touch(a,h))}for(let c of this.obst){let h=c.x-a.x,d=c.z-a.z;if(h*h+d*d>40)continue;let u=c.k==="kerulo"?.95:.55,f=K((h*Ft(a.h)+d*Bt(a.h))/n,-1,1),m=a.x+o*f,x=a.z+l*f,p=c.x-m,g=c.z-x,y=Zt(p,g)||.01,S=y-nr-u;if(S>0)continue;p/=y,g/=y,c.x+=p*-S,c.z+=g*-S;let _=Ft(a.h)*a.v*p+Bt(a.h)*a.v*g;_>0&&(c.vx+=p*_*.7,c.vz+=g*_*.7,a.v*=1-K(_*.035,0,.16)),c.hit<=0&&(this.say("markHit",{b:a,m:c}),this.lv==="v"&&i>0&&!a.fin&&(a.mkT||-9)<i-5&&(a.mkT=i,this.foul(a,null,31,"jel"))),c.hit=2.4}for(let c of this.cb){let h=Ft(c.h)*c.L,d=Bt(c.h)*c.L,u=c.x-a.x,f=c.z-a.z;if(u*u+f*f<200){let m=il(a.x-o,a.z-l,a.x+o,a.z+l,c.x-h,c.z-d,c.x+h,c.z+d),x=m[0]-nr-c.r;if(x<0){a.x+=m[1]*x,a.z+=m[2]*x;let p=Ft(a.h)*a.v*m[1]+Bt(a.h)*a.v*m[2];p>0&&(a.bx-=m[1]*p*.8,a.bz-=m[2]*p*.8,a.v*=1-K(p*.05,0,.3)),(a.rcT||-9)<i-4&&(a.rcT=i,this.say("rcHit",{b:a,f:p}),this.lv==="v"&&i>0&&!a.fin&&this.foul(a,null,31,"zsuri"))}}}}}}overlap(t,e){let i=(e.x-t.x)*Ft(t.h)+(e.z-t.z)*Bt(t.h),n=(t.x-e.x)*Ft(e.h)+(t.z-e.z)*Bt(e.h);return Math.abs(i)<cl&&Math.abs(n)<cl?0:i<0?-1:1}role(t,e){if(!!t.fin!=!!e.fin)return t.fin?[t,23]:[e,23];if(!!t.spin!=!!e.spin)return t.spin?[t,21]:[e,21];if(this.t>0&&!!t.ocs!=!!e.ocs)return t.ocs?[t,21]:[e,21];if(!!t.tacking!=!!e.tacking)return t.tacking?[t,13]:[e,13];let i=this.zone.get(t.i<e.i?t.i*64+e.i:e.i*64+t.i);if(i)return[this.boats[i.g],18];let n=t.side,s=e.side;if(n!==s)return n<0?[t,10]:[e,10];let a=this.overlap(t,e);if(a===0){let o=Ft(this.W.dir),l=Bt(this.W.dir);return(t.x-e.x)*o+(t.z-e.z)*l>0?[t,11]:[e,11]}return a<0?[e,12]:[t,12]}zones(){let t=this.boats,e=this.C;for(let i=0;i<t.length;i++)for(let n=i+1;n<t.length;n++){let s=t[i],a=t[n],o=i*64+n,l=this.zone.get(o);if(l){let m=t[l.i],x=l.q;(m.leg!==l.leg||m.fin||Zt(m.x-x.x,m.z-x.z)>uh+6)&&this.zone.delete(o);continue}if(s.leg!==a.leg||!s.started||!a.started||s.fin||a.fin)continue;let c=e.route[s.leg];if(!c||!c.m)continue;let h=Zt(s.x-c.x,s.z-c.z),d=Zt(a.x-c.x,a.z-c.z);if(Math.min(h,d)>uh||Math.max(h,d)>uh+14||c.twa<48*ut&&s.side!==a.side)continue;let u=this.overlap(s,a),f=u===0?h<d?s:a:u<0?s:a;this.zone.set(o,{i:f.i,g:f===s?a.i:s.i,leg:s.leg,q:c})}}touch(t,e){if(this.lv!=="v"||this.t<0&&this.t<-1||t.fin&&e.fin)return;let[i,n]=this.role(t,e),s=i===t?e:t,a=te(s.h-this.hOld(s,1.3)),o=te(Ie(i.x-s.x,i.z-s.z)-this.hOld(s,1.3));if(n!==13&&n!==21&&Math.abs(a)>26*ut&&a*o>0){this.t-Math.max(s.tackT,s.gybeT)<2.2?this.foul(s,i,15,"hely"):this.foul(s,i,16,"irany");return}this.foul(i,s,n,"ütközés")}foul(t,e,i,n){let s=this.t;if(this.lv!=="v"||t.fin||(t.foulT||-9)>s-6.5||i===31&&(t.pen>0||t.spin||(t.penEnd||-9)>s-4))return;t.foulT=s,t.pen++;let a={t:s,rule:i,why:n,vic:e,off:t,side:t.side,vside:e?e.side:0};t.pens.push(a),t.ai.penAt=s+1.6+this.r()*2,this.say("foul",a)}rules(t){if(this._rz=(this._rz||0)-t,this._rz>0)return;this._rz=.12,this.zones();let e=this.boats,i=this.t;for(let n=0;n<e.length;n++)for(let s=n+1;s<e.length;s++){let a=e[n],o=e[s];if(a.fin||o.fin)continue;let l=o.x-a.x,c=o.z-a.z,h=Zt(l,c);if(h>52)continue;let[d,u]=this.role(a,o),f=d===a?o:a,m=this.cpa(d,f),x=4096+n*64+s;m.t>.2&&m.t<5.2&&m.d<2.6&&(d.me||f.me)&&(this.cool.get(x)||-9)<i-7&&(this.cool.set(x,i),this.say("hail",{from:f,to:d,rule:u,eta:m.t})),this.lv==="v"&&i>0&&!f.me&&f.ai.evade===d&&f.ai.evT>.45&&m.t<1.9&&m.d<.7&&h<13&&(f.ai.evT=0,(d.me||this.r()<.07)&&this.foul(d,f,u,"kitérés"))}}cpa(t,e){let i=Ft(e.h)*e.v-Ft(t.h)*t.v,n=Bt(e.h)*e.v-Bt(t.h)*t.v,s=e.x-t.x,a=e.z-t.z,o=i*i+n*n,l=o>.02?K(-(s*i+a*n)/o,0,9):0,c=cl/2-nr,h=s+i*l,d=a+n*l,u=il(-Ft(t.h)*c,-Bt(t.h)*c,Ft(t.h)*c,Bt(t.h)*c,h-Ft(e.h)*c,d-Bt(e.h)*c,h+Ft(e.h)*c,d+Bt(e.h)*c);return{t:l,d:u[0]-nr*2}}nav(t){let e=this.C,i=this.t,n,s,a=null;if(t.started){a=e.route[Math.min(t.leg,e.route.length-1)];let c=hh(this,t,a,5.5);if(n=c.x,s=c.z,c.h!=null)return{q:a,x:n,z:s,h:t.h,brg:c.h,rec:zd(this,t,c.h),d:Zt(a.x-t.x,a.z-t.z),arc:!0}}else{let c=e.start;if(t.ocs){let h=K(((t.x-c.a.x)*(c.b.x-c.a.x)+(t.z-c.a.z)*(c.b.z-c.a.z))/(e.L*e.L),.1,.9);n=Y(c.a.x,c.b.x,h)-c.dx*14,s=Y(c.a.z,c.b.z,h)-c.dz*14}else{let h=K(((t.x-c.a.x)*(c.b.x-c.a.x)+(t.z-c.a.z)*(c.b.z-c.a.z))/(e.L*e.L),.12,.88);n=Y(c.a.x,c.b.x,h),s=Y(c.a.z,c.b.z,h)}}let o=Ie(n-t.x,s-t.z),l=Zt(n-t.x,s-t.z);return{q:a,x:n,z:s,brg:o,rec:zd(this,t,o),d:l}}finishAll(t){let e=0,i=this.me;for(i&&!i.fin&&(i.dnf=!0,i.fin=99,i.finT=this.t,i.gone=!0,i.pl=this.boats.length);!this.over&&e<(t||420)*20&&(this.step(1/20,null),e++,!(i&&i.dnf&&this.nf>=this.boats.length-1||this.first&&this.t>this.first+420)););if(!this.over){for(let n of this.ord)n.fin||(n.fin=++this.nf,n.finT=this.t,n.dnf=!0,n.pl=n.fin);this.over=!0}i&&i.dnf&&(i.fin=i.pl=this.boats.length)}};function pv(r,t){let e=r.C.route[t.leg],i=r.C.route[t.leg+1];return e?(e.twaN==null&&(e.twaN=i?i.twa:0),e):null}function hh(r,t,e,i){if(e.fin){let u=r.C.finish,f=u.b.x-u.a.x,m=u.b.z-u.a.z,x=K(((t.x-u.a.x)*f+(t.z-u.a.z)*m)/(f*f+m*m),.16,.84),p=(t.x-u.a.x)*u.dx+(t.z-u.a.z)*u.dz>0,g=u.a.x+f*x,y=u.a.z+m*x;if(p){let S=x<.5?-1:1,_=S<0?u.a:u.b,w=Zt(f,m);return{x:_.x+f/w*S*9-u.dx*16,z:_.z+m/w*S*9-u.dz*16}}return{x:g+u.dx*10,z:y+u.dz*10}}if(e.gate){let[u,f]=e.gate,m=t.ai.gate==null?.5:t.ai.gate;return(t.x-e.x)*e.d1[0]+(t.z-e.z)*e.d1[1]>1?{x:u.x-e.d1[0]*20-(f.x-u.x)*.5,z:u.z-e.d1[1]*20-(f.z-u.z)*.5}:{x:Y(u.x,f.x,m)+e.d1[0]*8,z:Y(u.z,f.z,m)+e.d1[1]*8}}let n=e.x-t.x,s=e.z-t.z,a=Zt(n,s),o=Ie(n,s),l=e.s,c=-(n*e.d1[0]+s*e.d1[1]),h=-n*e.n1[0]+-s*e.n1[1];if(t.st===0&&c>0&&h<0)return{x:e.x-e.d1[0]*14+e.n1[0]*12,z:e.z-e.d1[1]*14+e.n1[1]*12,back:!0};if(t.st===1&&a>i*1.7){let u=Ie(-n,-s)-l*65*ut;return{x:e.x+Ft(u)*i,z:e.z+Bt(u)*i}}if(t.st===1||a<i*1.45){let u=l*-s/a,f=l*n/a,m=Ie(u,f);if(m+=-l*K((a-i)*.13,-.75,.95),t.st===0&&a>i){let x=o+l*Math.asin(K(i/a,0,1));m=x+te(m-x)*.45}return{x:e.x,z:e.z,h:m,arc:!0}}let d=o+l*Math.asin(K(i/a,0,1));return{x:t.x+Ft(d)*a,z:t.z+Bt(d)*a}}function zd(r,t,e){let i=te(e-t.twd);if(Math.abs(i)<ye){let s=t.twa>=0?-1:1,a=Math.abs(i)<14*ut?s:i>=0?1:-1;return t.twd+a*ye}return e}var ul=[{n:"Zephyr",k:"Kapitány",hull:"#f6f7f8",s1:"#12295c",s2:"#d3202c",main:"#c8141f",mb:"#ffffff",jib:"#f7f7f4",spin:["#ffffff","#d3202c","#12295c"],num:"HUN 27",c:"#ff4a3d"},{n:"Kék Fecske",k:"Nóra",hull:"#1a4d9c",s1:"#ffffff",s2:"#7fc4ff",main:"#f6f7f9",mb:"#1a4d9c",jib:"#f4f5f7",spin:["#1f63c4","#ffffff","#7fc4ff"],num:"HUN 7",c:"#3f8cff"},{n:"Sárga Szél",k:"Bence",hull:"#f7c326",s1:"#1c1c1c",s2:"#ffffff",main:"#fbfaf4",mb:"#f2b21e",jib:"#f8f7f0",spin:["#f8c21c","#1c1c1c","#ffffff"],num:"HUN 21",c:"#ffd21f"},{n:"Smaragd",k:"Luca",hull:"#0f6b45",s1:"#f3d36b",s2:"#ffffff",main:"#f5f7f4",mb:"#0f7a4e",jib:"#f4f6f3",spin:["#17935c","#fff3a0","#0c5a39"],num:"HUN 3",c:"#35c97e"},{n:"Narancs Villám",k:"Áron",hull:"#f5f5f3",s1:"#f07a1a",s2:"#2a2a2a",main:"#faf8f5",mb:"#f07a1a",jib:"#f6f4f0",spin:["#f58220","#ffffff","#ffb65c"],num:"HUN 44",c:"#ff9130"},{n:"Lila Köd",k:"Zsófi",hull:"#5b2d91",s1:"#ffffff",s2:"#d9b3ff",main:"#f7f5fa",mb:"#6c37ab",jib:"#f5f3f8",spin:["#7a3fb8","#f3d9ff","#4d2180"],num:"HUN 12",c:"#b07aff"},{n:"Türkiz Hullám",k:"Máté",hull:"#e9f6f6",s1:"#0fa3a3",s2:"#0b4f6c",main:"#f6faf9",mb:"#11a7a7",jib:"#f3f8f7",spin:["#12b5b0","#ffffff","#0b4f6c"],num:"HUN 58",c:"#24d4cf"},{n:"Fekete Gyöngy",k:"Réka",hull:"#17191d",s1:"#c9a24a",s2:"#c9a24a",main:"#3a3d43",mb:"#d9b45c",jib:"#4a4d54",spin:["#1b1d22","#d9b45c","#3a3d43"],num:"HUN 13",c:"#d9b45c"},{n:"Rózsaszín Flamingó",k:"Dóri",hull:"#fdf3f6",s1:"#ff5c9a",s2:"#ffc2d9",main:"#fdf6f8",mb:"#ff5c9a",jib:"#faf3f6",spin:["#ff5c9a","#ffffff","#ffb3d0"],num:"HUN 88",c:"#ff7db0"},{n:"Viharmadár",k:"Gergő",hull:"#5d6a78",s1:"#d7263d",s2:"#ffffff",main:"#e9ecef",mb:"#5d6a78",jib:"#e6e9ec",spin:["#6b7a8a","#d7263d","#dfe5ea"],num:"HUN 99",c:"#a9bccf"},{n:"Nádirigó",k:"Panna",hull:"#f4efe2",s1:"#7a5230",s2:"#3f7d3a",main:"#f6f1e4",mb:"#8a5a32",jib:"#f3eee1",spin:["#4c8f45","#f4e3b2","#8a5a32"],num:"HUN 5",c:"#b98a55"},{n:"Ezüst Hal",k:"Ádám",hull:"#c9d1d8",s1:"#0a6fb5",s2:"#0a2f55",main:"#f1f4f6",mb:"#0a6fb5",jib:"#eef1f3",spin:["#b9c6d1","#0a6fb5","#ffffff"],num:"HUN 32",c:"#cfe0ee"},{n:"Aranyhíd",k:"Levente",hull:"#0b2347",s1:"#ffcf5c",s2:"#ff8a3d",main:"#f8f5ec",mb:"#ffb52e",jib:"#f6f3ea",spin:["#ffcf5c","#ff7a3d","#0b2347"],num:"HUN 61",c:"#ffbf47"},{n:"Kormorán",k:"Hanna",hull:"#24424a",s1:"#e8f1f2",s2:"#ff6b35",main:"#eef3f3",mb:"#24424a",jib:"#ebf0f0",spin:["#2d5761","#ff6b35","#e8f1f2"],num:"HUN 17",c:"#5fa8b8"},{n:"Cseresznye",k:"Soma",hull:"#9e1235",s1:"#ffffff",s2:"#ffb3c1",main:"#fbf5f6",mb:"#9e1235",jib:"#f8f2f3",spin:["#b5123c","#ffffff","#ff8fa3"],num:"HUN 70",c:"#e0406a"},{n:"Zöld Sárkány",k:"Vera",hull:"#7cb518",s1:"#1f3d0c",s2:"#ffffff",main:"#f8faf3",mb:"#7cb518",jib:"#f5f7f0",spin:["#8ac926","#1f3d0c","#eaffc2"],num:"HUN 24",c:"#a4e02f"}];var Hi=`
#ifndef PI
#define PI 3.14159265
#endif
float sat(float x){return clamp(x,0.,1.);} vec3 sat3(vec3 x){return clamp(x,0.,1.);}
float hash12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 eqUV(vec3 d){return vec2(atan(d.x,-d.z)/(2.*PI)+.5,.5+asin(clamp(d.y,-1.,1.))/PI);}
`,ph=`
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
`;var mv=r=>[1,3,5].map(t=>{let e=parseInt(r.slice(t,t+2),16)/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}),dl=[[0,"#050d24","#0a1a42","#15305f","#15305f","#a9c0ff",.25,"#1c3060","#132a55",0,1,"#101b38"],[4.4,"#040a1e","#0a1838","#1a2f5c","#23305c","#9db8ff",.13,"#152649","#14274e",.1,1,"#0e1830"],[5.1,"#14264f","#3c4f80","#c98a7c","#ff9a5c","#ffb48a",.1,"#4a5a86","#8a7f98",.75,.55,"#4c4c62"],[5.7,"#2c5290","#7e9cc4","#ffc49a","#ffa055","#ffa868",.95,"#7f95bd","#d9b6a4",1,.1,"#d8a68c"],[6.6,"#2f69ae","#86b3dc","#ffdcb4","#ffc887","#ffce98",2.1,"#93b2da","#e2cfbc",.8,0,"#f4d0ab"],[8.2,"#2a6fc0","#76b0e6","#d8e9f2","#fff0d2","#ffe9cf",2.8,"#9cc0ea","#cfe1ee",.4,0,"#fbeedd"],[11,"#1f66bd","#5ea3e4","#c2e0f4","#fffaf0","#fff5e8",3.25,"#9fc6f0","#c6def0",.22,0,"#ffffff"],[15,"#2167bb","#64a6e4","#c9e2f2","#fff4dc","#fff0dc",3.1,"#9fc4ec","#cbdfec",.3,0,"#fffaf0"],[17,"#2667b2","#78abdc","#f0dcb8","#ffdc9c","#ffdca4",2.7,"#9ab4d8","#dfd2bc",.6,0,"#ffe6bd"],[18.4,"#2c5c9f","#86a2c8","#ffc882","#ffae52","#ffbc6a",2.1,"#8f9fc2","#e6bd92",1,0,"#ffc27c"],[19.3,"#2a4d8e","#7f8bb4","#eda27c","#ff7a34","#ff8e48",1.15,"#7e88ad","#cf9d8a",1.15,.1,"#e88a58"],[19.9,"#1d3a74","#566293","#c07f78","#ff6a3c","#ff8a5e",.32,"#5c6995","#8f7488",1,.46,"#7a6070"],[20.5,"#122a5c","#2f4680","#66608f","#c06a72","#9fb2ee",.16,"#3d4f86","#47507c",.5,.82,"#343d60"],[21.3,"#091a40","#152b61","#2a4380","#33457f","#a9c0ff",.24,"#263c6e","#22396c",.08,1,"#18264a"],[24,"#050d24","#0a1a42","#15305f","#15305f","#a9c0ff",.25,"#1c3060","#132a55",0,1,"#101b38"]].map(r=>r.map(t=>typeof t=="string"?mv(t):t)),kd=5.45,gv=19.75;function Bd(r,t,e){r=(r%24+24)%24;let i=1;for(;i<dl.length-1&&dl[i][0]<r;)i++;let n=dl[i-1],s=dl[i],a=K((r-n[0])/(s[0]-n[0]),0,1),o=a*a*(3-2*a),l=v=>n[v].map((M,R)=>Y(M,s[v][R],o)),c=v=>Y(n[v],s[v],o),h=e||{};h.hr=r,h.zen=l(1),h.mid=l(2),h.hor=l(3),h.glow=l(4),h.sun=l(5),h.sunI=c(6),h.amb=l(7),h.fog=l(8),h.glowI=c(9),h.night=c(10),h.land=l(11);let d=(r-kd)/(gv-kd),u=d>=0&&d<=1?58*Math.sin(Math.PI*d):d<0?d*90:(1-d)*90,f=Y(66,299,d);h.sunEl=u,h.sunAz=f,h.day=qt(-2,6,u);let m=K(u,-12,90)*ut,x=f*ut;h.sunDir=[Math.cos(m)*Math.sin(x),Math.sin(m),-Math.cos(m)*Math.cos(x)];let p=r<12?r+24:r,g=(p-19)/11,y=14+34*Math.sin(Math.PI*K(g,.06,.94)),S=Y(-38,96,g);h.moonDir=[Math.cos(y*ut)*Math.sin(S*ut),Math.sin(y*ut),-Math.cos(y*ut)*Math.cos(S*ut)];let _=h.night>.7||u<-1.5;h.key=_?h.moonDir:[h.sunDir[0],Math.max(h.sunDir[1],.045),h.sunDir[2]];{let v=Math.hypot(...h.key);h.key=h.key.map(M=>M/v)}h.isMoon=_;let w=Od[t]||Od.fatyol;h.cover=w.cover,h.dark=w.dark,h.soft=w.soft,h.stretch=w.st,h.cscale=w.sc,h.haze=w.haze,h.sunI*=w.sun;let b=w.dark;if(b){let v=[.33,.38,.45],M=R=>R[0]*.3+R[1]*.55+R[2]*.15;for(let R of["zen","mid","hor","amb","fog"]){let A=M(h[R]);h[R]=h[R].map((L,C)=>Y(L,A*v[C]*2.1,b*.62)*(1-b*.36))}h.land=h.land.map(R=>R*(1-b*.33))}return h}var Od={gomoly:{cover:.47,soft:.2,st:1,sc:1,dark:0,haze:.3,sun:1},fatyol:{cover:.4,soft:.5,st:2.6,sc:.8,dark:0,haze:.35,sun:1},este:{cover:.46,soft:.4,st:2.3,sc:1.1,dark:0,haze:.4,sun:1},para:{cover:.33,soft:.55,st:2,sc:.8,dark:0,haze:1,sun:.85},zapor:{cover:.62,soft:.24,st:1.1,sc:.9,dark:.34,haze:.42,sun:.92},vihar:{cover:.84,soft:.32,st:1.3,sc:.85,dark:.85,haze:.5,sun:.55},csillag:{cover:.3,soft:.42,st:1.7,sc:1,dark:0,haze:.25,sun:1}};var mh="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",gh=class{constructor(){this.cam=new Cn(-1,1,1,-1,0,1),this.sc=new Vn,this.q=new pe(new wi(2,2),null),this.q.frustumCulled=!1,this.sc.add(this.q)}run(t,e,i){let n=t.getRenderTarget();this.q.material=e,t.setRenderTarget(i),t.render(this.sc,this.cam),t.setRenderTarget(n)}},Dn=new gh;function Hd(r){let e=new Ue(512,512,{wrapS:Fi,wrapT:Fi,minFilter:ri,magFilter:Le,generateMipmaps:!0,depthBuffer:!1}),i=new ve({vertexShader:mh,fragmentShader:`varying vec2 vUv; ${Hi}
    float vn(vec2 p,float per,float s){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 a=mod(i,per),b=mod(i+1.,per);return mix(mix(hash12(a+s),hash12(vec2(b.x,a.y)+s),f.x),mix(hash12(vec2(a.x,b.y)+s),hash12(b+s),f.x),f.y);}
    float fb(vec2 u,float b,float s){float v=0.,a=.5,t=0.;for(int i=0;i<4;i++){v+=a*vn(u*b,b,s+float(i)*13.7);t+=a;a*=.52;b*=2.;}return v/t;}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));d=min(d,length(g+o-f));}return d;}
    void main(){vec2 u=vUv;float bil=1.-abs(fb(u,6.,3.)*2.-1.);float w=1.-wor(u,9.,7.)*.95;gl_FragColor=vec4(mix(fb(u,4.,1.),sat(fb(u,4.,1.)*.62+w*.38),.55),fb(u,8.,21.)*.7+bil*.3,fb(u,12.,33.),fb(u,24.,55.));}`});Dn.run(r,i,e),i.dispose();let n=512,s=new Ue(n,n,{wrapS:Fi,wrapT:Fi,minFilter:ri,magFilter:Le,generateMipmaps:!0,depthBuffer:!1,anisotropy:8}),a=[],o=1,l=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<52;h++){let d=2+Math.pow(l(),1.5)*34,u=(l()+l()+l()-1.5)*1.05,f=Math.round(d*Math.cos(u))||1,m=Math.round(d*Math.sin(u)),x=Math.hypot(f,m);a.push(new he(f,m,l()*6.283,Math.pow(x,-1.32)))}let c=new ve({uniforms:{w:{value:a}},vertexShader:mh,fragmentShader:`varying vec2 vUv; uniform vec4 w[52]; ${Hi}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.,e=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));float l=length(g+o-f);if(l<d){e=d;d=l;}else e=min(e,l);}return e-d;}
    void main(){vec2 u=vUv;vec2 sl=vec2(0.);float h=0.;for(int i=0;i<52;i++){float p=6.2831853*(w[i].x*u.x+w[i].y*u.y)+w[i].z;float c=cos(p);h+=w[i].w*sin(p);sl+=w[i].w*w[i].xy*c;}
      float foam=smoothstep(.0,.34,wor(u+h*.004,17.,3.))*.0+ (1.-smoothstep(.02,.20,wor(u+vec2(h*.006),15.,3.)))*.62+(1.-smoothstep(.02,.24,wor(u*1.+.31,34.,9.)))*.42;
      gl_FragColor=vec4(sl*.085+.5,h*.12+.5,sat(foam));}`});return Dn.run(r,c,s),c.dispose(),{noise:e.texture,rip:s.texture,free(){e.dispose(),s.dispose()}}}var fl=class{constructor(t,e){this.gl=t;let i=()=>new F;this.st={},this.u={uZen:{value:i()},uMid:{value:i()},uHor:{value:i()},uGlow:{value:i()},uSunC:{value:i()},uSunD:{value:i()},uMoonD:{value:i()},uFog:{value:i()},uGlowI:{value:0},uSunI:{value:0},uNight:{value:0},uDay:{value:1},uT:{value:0},uCover:{value:.4},uSoft:{value:.3},uStretch:{value:1},uCScale:{value:1},uDark:{value:0},uHaze:{value:0},uCOff:{value:new Dt},uNoise:{value:e.noise}},this.dome=new pe(new Tr(1,48,24),new ve({uniforms:this.u,side:si,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD; ${Hi}${ph} void main(){vec3 d=normalize(vD);vec3 c=skyFull(d,1.);c+=(hash12(gl_FragCoord.xy)-.5)*.0035;gl_FragColor=vec4(max(c,0.),1.);}`})),this.dome.renderOrder=-100,this.dome.frustumCulled=!1,this.eq=new Ue(512,256,{type:ii,wrapS:Fi,minFilter:ri,magFilter:Le,generateMipmaps:!0,depthBuffer:!1}),this.eq.texture.mapping=ps,this.eu={...this.u,uL:{value:null},uLN:{value:null},uLK:{value:new he},uWat:{value:i()}},this.em=new ve({uniforms:this.eu,vertexShader:mh,fragmentShader:`varying vec2 vUv; uniform vec3 uWat; ${Hi}${ph} void main(){float a=(vUv.x-.5)*2.*PI,e=(vUv.y-.5)*PI;vec3 d=vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));vec3 c=d.y>0.?skyFull(d,0.):mix(skyBase(vec3(d.x,.01,d.z)),uWat,smoothstep(0.,-.06,d.y)); if(d.y>0.)c+=uSunC*uSunI*pow(max(dot(d,uSunD),0.),220.)*3.*uDay*(1.-uDark);gl_FragColor=vec4(c,1.);}`}),this.pm=new js(t),this.envRT=null}set(t,e,i){let n=Bd(t,e,this.st),s=this.u,a=(o,l)=>s[o].value.set(l[0],l[1],l[2]);return a("uZen",n.zen),a("uMid",n.mid),a("uHor",n.hor),a("uGlow",n.glow),a("uSunC",n.sun),a("uSunD",n.sunDir),a("uMoonD",n.moonDir),a("uFog",n.fog),s.uGlowI.value=n.glowI,s.uSunI.value=n.sunI,s.uNight.value=n.night,s.uDay.value=n.day,s.uT.value=i,s.uCover.value=n.cover,s.uSoft.value=n.soft,s.uStretch.value=n.stretch,s.uCScale.value=n.cscale,s.uDark.value=n.dark,s.uHaze.value=n.haze,s.uCOff.value.set(i*.0011,i*6e-4),n}bake(t){if(Dn.run(this.gl,this.em,this.eq),t){let e=this.pm.fromEquirectangular(this.eq.texture,this.envRT||void 0);this.envRT=e}}free(){this.eq.dispose(),this.pm.dispose(),this.envRT&&this.envRT.dispose(),this.dome.geometry.dispose(),this.dome.material.dispose(),this.em.dispose()}};var Vd=1650,Gd=1900,xv="varying vec2 vUv; varying vec3 vW; void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",vv=`varying vec2 vUv; varying vec3 vW; uniform sampler2D tD,tN; uniform vec3 uLand,uFog,uAmb,uNightC,uSunC,uTintP; uniform float uNight,uHazeK,uLamp,uFar,uT,uSat,uV0; ${Hi}
void main(){ vec2 q=vUv; float ea=1.; if(uFar<.5){ /* a kép két széle felé a dombok lankásan lefutnak */ float m=min(q.x,1.-q.x); float sc=mix(.20,1.,smoothstep(0.,.15,m)); q.y=uV0+(q.y-uV0)/sc; if(q.y>1.) discard; ea=smoothstep(0.,.018,m); } vec4 d=textureGrad(tD,q,dFdx(vUv),dFdy(vUv)); d.a*=ea; if(d.a<.02) discard; vec4 n=textureGrad(tN,q,dFdx(vUv),dFdy(vUv)); vec3 a=d.rgb; float l=dot(a,vec3(.3,.55,.15)); a=mix(vec3(l),a,uSat);
  vec3 day=a*uLand; float nl=dot(n.rgb,vec3(.3,.55,.15)); float lit=smoothstep(.045,.30,nl)*smoothstep(-.02,.10,n.r-n.b*.55); vec3 ng=n.rgb*mix(vec3(.30,.38,.62),vec3(1.28,1.02,.80),lit)*uLamp;
  vec3 c=day*(1.-.93*uNight)*mix(1.,.55,uNight)+ng*smoothstep(.12,.9,uNight);
  float h=uHazeK*(uFar>.5?1.:.55); c=mix(c,uFog,h*mix(1.,.45,lit*uNight)); gl_FragColor=vec4(c,d.a); }`;function Wd(r,t,e,i,n,s){let a=[],o=[],l=[];for(let h=0;h<=n;h++){let d=h/n,u=t+(e-t)*d,f=Math.sin(u)*r,m=-Math.cos(u)*r;if(a.push(f,s,m,f,s+i,m),o.push(d,0,d,1),h<n){let x=h*2;l.push(x,x+2,x+1,x+1,x+2,x+3)}}let c=new Fe;return c.setAttribute("position",new ce(a,3)),c.setAttribute("uv",new ce(o,2)),c.setIndex(l),c}var pl=class{constructor(){this.g=new ei;let t=()=>({value:new F(1,1,1)});this.u={uLand:t(),uFog:t(),uAmb:t(),uNightC:t(),uSunC:t(),uTintP:t(),uNight:{value:0},uHazeK:{value:.2},uLamp:{value:1},uT:{value:0},uSat:{value:1}};let e=i=>new ve({uniforms:{...this.u,tD:{value:null},tN:{value:null},uFar:{value:i},uV0:{value:0}},vertexShader:xv,fragmentShader:vv,transparent:!0,depthWrite:!1,side:De});this.mh=e(0),this.mf=e(1),this.hero=null,this.far=[]}setHero(t,e,i){this.hero&&(this.g.remove(this.hero),this.hero.geometry.dispose());let n=(i||76)*ut,s=Vd*n/t.w;this.hero=new pe(Wd(Vd,e-n/2,e+n/2,t.h*s,48,-(t.h-t.b)*s-.5),this.mh),this.mh.uniforms.tD.value=t.day,this.mh.uniforms.tN.value=t.night||t.day,this.mh.uniforms.uV0.value=1-t.b/t.h,this.hero.renderOrder=-40,this.hero.frustumCulled=!1,this.g.add(this.hero),this.top=t.h*s}setFar(t,e){this.far.forEach(a=>{this.g.remove(a),a.geometry.dispose()}),this.far=[],this.mf.uniforms.tD.value=t.day,this.mf.uniforms.tN.value=t.night||t.day;let i=e.length*2,n=2*Math.PI/i,s=Gd*n/t.w;for(let a=0;a<i;a++){let o=e[a%e.length],l=Wd(Gd,a*n,(a+1)*n,o.h*s,14,-.5),c=l.attributes.uv,h=a>=e.length;for(let u=0;u<c.count;u++){let f=c.getX(u);c.setXY(u,h?1-f:f,1-(o.y+o.h*(1-c.getY(u)))/t.h)}let d=new pe(l,this.mf);d.renderOrder=-50,d.frustumCulled=!1,this.g.add(d),this.far.push(d)}}set(t){let e=this.u,i=(n,s)=>e[n].value.set(s[0],s[1],s[2]);i("uLand",t.land),i("uFog",t.fog),i("uAmb",t.amb),e.uNight.value=t.night,e.uHazeK.value=.1+t.haze*.34,e.uLamp.value=1}free(){this.g.traverse(t=>t.geometry&&t.geometry.dispose()),this.mh.dispose(),this.mf.dispose()}};var zn=7,ml=class{constructor(t,e,i){this.w=[];let n=this.u={uWA:{value:Array.from({length:zn},()=>new he)},uWB:{value:Array.from({length:zn},()=>new he)},uO:{value:new Dt},uTm:{value:0},uRip:{value:t.rip},uNoise:{value:t.noise},uEnv:{value:e.eq.texture},uRefl:{value:null},uReflM:{value:new jt},uReflK:{value:1},uWake:{value:null},uWakeR:{value:new he(0,0,1,1)},uGust:{value:null},uGustR:{value:new he(0,0,1,1)},uWind:{value:new Dt(1,0)},uKn:{value:10},uLite:{value:i.lite?1:0},uDeep:{value:new F(.006,.07,.088)},uScat:{value:new F(.03,.215,.205)},uAmb:e.u.uMid,uZen:e.u.uZen,uHor:e.u.uHor,uFog:e.u.uFog,uKey:{value:new F(0,1,0)},uKeyC:{value:new F(1,1,1)},uNight:e.u.uNight,uHaze:e.u.uHaze,uDark:e.u.uDark,uLum:{value:1},uGustV:{value:1}},s=i.lite?96:170,a=i.lite?128:224,o=[],l=[],c=u=>{let f=u/s;return u===0?0:.35*u+2600*Math.pow(f,5.2)};for(let u=0;u<=s;u++)for(let f=0;f<a;f++){let m=(f+u%2*.5)/a*me,x=c(u);o.push(Math.sin(m)*x,0,Math.cos(m)*x)}for(let u=0;u<s;u++)for(let f=0;f<a;f++){let m=u*a+f,x=u*a+(f+1)%a,p=m+a,g=x+a;u%2?l.push(m,p,g,m,g,x):l.push(m,p,x,x,p,g)}let h=new Fe;h.setAttribute("position",new ce(o,3)),h.setIndex(l);let d=!!i.shadow;this.m=new ve({uniforms:d?Object.assign(Xo.clone(yt.lights),n):n,lights:d,defines:d?{VIZARNYEK:1}:{},vertexShader:`
#ifdef VIZARNYEK
#include <common>
#include <shadowmap_pars_vertex>
#endif

      uniform vec4 uWA[${zn}],uWB[${zn}]; uniform vec2 uO; uniform float uTm; uniform mat4 uReflM; varying vec2 vP; varying vec3 vW; varying vec4 vR; varying float vH;
      void main(){ vec2 p=position.xz+uO; vP=p; float d=length(position.xz); float k0=1.-smoothstep(110.,300.,d); vec3 o=vec3(0.); for(int i=0;i<${zn};i++){ float ph=uWA[i].z*dot(uWA[i].xy,p)-uWB[i].x*uTm+uWB[i].z; float a=uWA[i].w*k0; o.y+=a*sin(ph); o.xz+=uWA[i].xy*(uWB[i].y*a*cos(ph)); } vH=o.y; vec3 w=vec3(p.x,0.,p.y)+o; vW=w; vR=uReflM*vec4(w.x,0.,w.z,1.); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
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
      uniform vec4 uWA[${zn}],uWB[${zn}]; uniform float uTm,uReflK,uKn,uNight,uHaze,uDark,uLum,uLite,uGustV; uniform sampler2D uRip,uNoise,uEnv,uRefl,uWake,uGust; uniform vec4 uWakeR,uGustR; uniform vec2 uWind; uniform vec3 uDeep,uScat,uAmb,uZen,uHor,uFog,uKey,uKeyC; varying vec2 vP; varying vec3 vW; varying vec4 vR; varying float vH; ${Hi}
      vec2 rs(vec2 p,float s,vec2 o){ return (texture2D(uRip,p*s+o).xy-.5)*2.; }
      void main(){
        vec3 toC=cameraPosition-vW; float dist=length(toC); vec3 V=toC/dist; vec2 p=vP;
        vec2 sl=vec2(0.); float fw=1.-smoothstep(120.,900.,dist)*.75; for(int i=0;i<${zn};i++){ float ph=uWA[i].z*dot(uWA[i].xy,p)-uWB[i].x*uTm+uWB[i].z; float pw=6.283/uWA[i].z; float a=1.-smoothstep(pw*28.,pw*110.,dist); sl+=uWA[i].xy*(uWA[i].w*uWA[i].z*cos(ph)*a); }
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
        gl_FragColor=vec4(max(c,0.)*uLum,1.); }`}),this.mesh=new pe(h,this.m),this.mesh.receiveShadow=!!i.shadow,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.setWind(10,0)}setWind(t,e){this.kn=t;let i=K((t-3)/20,0,1),n=Y(.1,.62,Math.pow(i,1.15)),s=Y(5,17,i),a=[1,.74,.55,.42,.31,.22,.16],o=[0,.32,-.38,.72,-.68,1.08,-1],l=0;for(let h of a)l+=h*h;let c=n/4*Math.SQRT2/Math.sqrt(l);a.forEach((h,d)=>{let u=s*Math.pow(.735,d),f=me/u,m=e+Math.PI+o[d]*.62,x=Ft(m),p=Bt(m),g=h*c*1;this.u.uWA.value[d].set(x,p,f,g),this.u.uWB.value[d].set(Math.sqrt(9.81*f)*.92,K(.72/(f*Math.max(g,.001)*7),0,.9),d*2.13+1.1,0)}),this.u.uKn.value=t,this.u.uWind.value.set(-Ft(e),-Bt(e))}h(t,e,i,n){let s=0,a=0,o=0,l=this.u.uWA.value,c=this.u.uWB.value;for(let h=0;h<zn;h++){let d=l[h],u=d.z*(d.x*t+d.y*e)-c[h].x*i+c[h].z,f=Math.cos(u)*d.w*d.z;s+=d.w*Math.sin(u),a+=d.x*f,o+=d.y*f}return n&&(n.y=s,n.sx=a,n.sz=o),s}update(t,e,i,n){let s=this.u,a=1;if(s.uTm.value=t,s.uO.value.set(Math.round(e/a)*a,Math.round(i/a)*a),n){let o=n.st;s.uKey.value.set(o.key[0],o.key[1],o.key[2]);let l=o.sunI*(o.isMoon?.62:1);s.uKeyC.value.set(o.sun[0]*l,o.sun[1]*l,o.sun[2]*l)}}free(){this.mesh.geometry.dispose(),this.m.dispose()}};var yv="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",_v=[{sims:1,px:95e4,dpr:1,lite:1,msaa:0,refl:0,bloom:0,shadow:0,wake:512,near:3},{sims:3,px:15e5,dpr:1.5,lite:1,msaa:4,refl:.33,bloom:1,shadow:1024,wake:1024,near:5},{sims:8,px:22e5,dpr:1.75,lite:0,msaa:4,refl:.5,bloom:1,shadow:2048,wake:1024,near:9},{sims:16,px:27e5,dpr:2,lite:0,msaa:4,refl:.75,bloom:1,shadow:4096,wake:2048,near:16}],Xr=class{constructor(t,e){this.cv=t,this.qi=e;let i=this.Q=_v[e],n=this.gl=new Jo({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!0});if(n.autoClear=!1,n.outputColorSpace=cn,n.toneMapping=ki,n.info.autoReset=!1,n.shadowMap.enabled=!!i.shadow,n.shadowMap.type=hs,this.sc=new Vn,this.cam=new fi(50,1,.25,5200),this.tex=Hd(n),this.sky=new fl(n,this.tex),this.shore=new pl,this.water=new ml(this.tex,this.sky,i),this.sc.add(this.sky.dome,this.shore.g,this.water.mesh),this.sun=new Ir(16777215,1),this.hemi=new Cr(16777215,2245700,1),this.sc.add(this.sun,this.sun.target,this.hemi),i.shadow){let a=this.sun.shadow;this.sun.castShadow=!0,a.mapSize.set(i.shadow,i.shadow),a.bias=-6e-4,a.normalBias=.035;let o=a.camera;o.left=o.bottom=-22,o.right=o.top=22,o.near=1,o.far=140,a.radius=2.2}this.gN=96,this.gd=new Uint8Array(this.gN*this.gN*4).fill(128),this.gt=new Tn(this.gd,this.gN,this.gN,Ei),this.gt.minFilter=this.gt.magFilter=Le,this.gt.needsUpdate=!0,this.water.u.uGust.value=this.gt,this.gn=0,this.wk=new Ue(i.wake,i.wake,{type:ii,depthBuffer:!1,minFilter:ri,generateMipmaps:!0}),this.wsc=new Vn,this.wcam=new Cn(-1,1,1,-1,-50,50),this.water.u.uWake.value=this.wk.texture,this.wsize=240,this.rcam=new fi,this.rt=null,this.w=this.h=0,this.t=0,this.exp=1,this.up=new F(0,1,0),this.hideRefl=[],this.sat=1.04;let s={vertexShader:yv,depthTest:!1,depthWrite:!1};this.mDown=new ve({...s,uniforms:{t:{value:null},px:{value:new Dt},th:{value:0}},fragmentShader:"varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float th;vec3 s(vec2 o){vec3 c=texture2D(t,vUv+o*px).rgb;return min(c,vec3(24.));}void main(){vec3 a=s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;if(th>0.){float l=max(a.r,max(a.g,a.b));a*=smoothstep(th,th*2.4,l);}gl_FragColor=vec4(a,1.);}"}),this.mUp=new ve({...s,uniforms:{t:{value:null},px:{value:new Dt},k:{value:1}},blending:ds,blendSrc:Ri,blendDst:Ri,transparent:!0,fragmentShader:"varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float w=(x==0?2.:1.)*(y==0?2.:1.)/16.;c+=texture2D(t,vUv+vec2(x,y)*px).rgb*w;}gl_FragColor=vec4(c*k,1.);}"}),this.mOut=new ve({...s,uniforms:{t:{value:null},b:{value:null},kb:{value:.07},ex:{value:1},satu:{value:1.04},vig:{value:.22},fl:{value:0},tint:{value:new F(1,1,1)}},fragmentShader:`varying vec2 vUv;uniform sampler2D t,b;uniform float kb,ex,satu,vig,fl;uniform vec3 tint;${Hi}
      vec3 film(vec3 c){ c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c; c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
      void main(){vec3 c=texture2D(t,vUv).rgb;c=mix(c,texture2D(b,vUv).rgb,kb);c*=ex*tint;vec2 q=vUv-.5;c*=1.-dot(q,q)*vig*1.6;c=mix(film(c),film(c*.86)*vec3(1.),0.);c+=fl;float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,satu),0.);c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));c+=(hash12(gl_FragCoord.xy+.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`})}size(t,e,i){let n=this.Q,s=i||Math.min(n.dpr,window.devicePixelRatio||1);if(t===this.w&&e===this.h&&s===this.d)return;this.w=t,this.h=e,this.d=s;let a=Math.max(2,Math.round(t*s)),o=Math.max(2,Math.round(e*s));if(this.gl.setPixelRatio(1),this.gl.setSize(a,o,!1),this.W=a,this.H=o,this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.freeRT(),this.rt=new Ue(a,o,{type:ii,samples:n.msaa,minFilter:Le,magFilter:Le}),n.refl&&(this.rr=new Ue(Math.max(2,Math.round(a*n.refl)),Math.max(2,Math.round(o*n.refl)),{type:ii,minFilter:Le})),this.water.u.uRefl.value=this.rr?this.rr.texture:null,this.water.u.uReflK.value=this.rr?1:0,this.bl=[],n.bloom){let l=a>>1,c=o>>1;for(let h=0;h<6&&l>6&&c>6;h++)this.bl.push(new Ue(l,c,{type:ii,depthBuffer:!1})),l>>=1,c>>=1}}freeRT(){this.rt&&this.rt.dispose(),this.rr&&this.rr.dispose(),(this.bl||[]).forEach(t=>t.dispose()),this.rr=null}gust(t,e,i,n){let s=this.gN,a=e[0]-60,o=e[1]-60,l=e[2]+60,c=e[3]+60,h=this._go||(this._go={});(!this._gb||this._gb[0]!==a||this._gb[1]!==o)&&(n=!0,this._gb=[a,o,l,c],this.water.u.uGustR.value.set((a+l)/2,(o+c)/2,1/(l-a),1/(c-o)),this.gj=0);let d=n?s:8,u=this.gd;for(let f=0;f<d;f++){let m=this.gj,x=o+(c-o)*(m+.5)/s;for(let p=0;p<s;p++){t.at(a+(l-a)*(p+.5)/s,x,h);let g=Math.min(p,m,s-1-p,s-1-m)/6,y=h.g*(g<0?0:g>1?1:g);u[(m*s+p)*4]=128+(y<-1?-1:y>1?1:y)*127}this.gj=(m+1)%s,this.gj===0&&(this.gt.needsUpdate=!0)}}light(t,e,i,n){let s=this.sky.set(t,e,i);this.shore.set(s);let a=s.key,o=s.sunI*(s.isMoon?1.15:1);this.sun.color.setRGB(s.sun[0],s.sun[1],s.sun[2],cn),this.sun.intensity=o*1.15,this._k=a,this.hemi.color.setRGB(s.amb[0],s.amb[1],s.amb[2],cn),this.hemi.groundColor.setRGB(.05+s.amb[0]*.15,.1+s.amb[1]*.22,.1+s.amb[2]*.2,cn),this.hemi.intensity=.62,this.sky.eu.uWat.value.set(.03+s.amb[0]*.1,.08+s.amb[1]*.22,.09+s.amb[2]*.22),this.exp=Y(1,2.5,s.night)*(s.dark?1.12:1)*Y(1,1.25,K((3.2-s.sunI)/3.2,0,1)*(1-s.night)),this._bk=(this._bk||0)-1,(n||this._bk<=0)&&(this._bk=75,this.sky.bake(!!n||!this.sky.envRT),this.sc.environment=this.sky.envRT.texture);let c=s.amb[0]*.3+s.amb[1]*.55+s.amb[2]*.15;return(n||!this._am)&&(this._am=c),this.sc.environmentIntensity=Y(.85,1.1,s.night)*K(c/this._am,.25,1.6),s}setShadow(t,e,i){let n=this._k||[0,1,0];if(this.sun.target.position.set(t,2,e),this.sun.position.set(t+n[0]*70,2+n[1]*70,e+n[2]*70),this.Q.shadow){let s=this.sun.shadow.camera,a=i||22;Math.abs(s.right-a)>.5&&(s.left=s.bottom=-a,s.right=s.top=a,s.updateProjectionMatrix())}}render(){let t=this.gl,e=this.cam,i=this.water.u;t.info.reset(),e.updateMatrixWorld();{let s=this.wsize,a=this.wx||0,o=this.wz||0;this.wcam.left=-s/2,this.wcam.right=s/2,this.wcam.top=s/2,this.wcam.bottom=-s/2,this.wcam.position.set(a,10,o),this.wcam.up.set(0,0,1),this.wcam.lookAt(a,0,o),this.wcam.updateProjectionMatrix();let l=t.getRenderTarget();t.setRenderTarget(this.wk),t.setClearColor(0,0),t.clear(),t.render(this.wsc,this.wcam),t.setRenderTarget(l),i.uWakeR.value.set(a,o,-1/s,1/s)}if(this.rr){let s=this.rcam,a=e.position;s.position.set(a.x,-a.y,a.z),s.projectionMatrix.copy(e.projectionMatrix),s.near=e.near,s.far=e.far;let o=new jt().makeScale(1,-1,1);s.matrixAutoUpdate=!1,s.matrixWorldAutoUpdate=!1,s.matrixWorld.copy(o).multiply(e.matrixWorld).multiply(new jt().makeScale(1,-1,1)),s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.projectionMatrixInverse.copy(s.projectionMatrix).invert();let l=[this.water.mesh,this.sky.dome,...this.hideRefl].map(d=>[d,d.visible]);l.forEach(d=>{d[0].visible=!1});let c=t.shadowMap.autoUpdate,h=t.getRenderTarget();t.setRenderTarget(this.rr),t.setClearColor(0,0),t.clear(),this.onRefl&&this.onRefl(!0),t.render(this.sc,s),this.onRefl&&this.onRefl(!1),t.shadowMap.autoUpdate=!1,t.setRenderTarget(h),l.forEach(d=>{d[0].visible=d[1]}),i.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),this._sh=c}t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(this.sc,e),this.rr&&(t.shadowMap.autoUpdate=this._sh),t.setRenderTarget(null);let n=this.rt.texture;if(this.bl.length){let s=this.bl,a=this.rt;s.forEach((o,l)=>{this.mDown.uniforms.t.value=a.texture,this.mDown.uniforms.px.value.set(1/a.width,1/a.height),this.mDown.uniforms.th.value=0,Dn.run(t,this.mDown,o),a=o});for(let o=s.length-1;o>0;o--){this.mUp.uniforms.t.value=s[o].texture,this.mUp.uniforms.px.value.set(1/s[o].width,1/s[o].height),this.mUp.uniforms.k.value=1;let l=t.getRenderTarget();t.setRenderTarget(s[o-1]),Dn.q.material=this.mUp,t.render(Dn.sc,Dn.cam),t.setRenderTarget(l)}n=s[0].texture,this.mOut.uniforms.kb.value=this.kb==null?.012:this.kb}else this.mOut.uniforms.kb.value=0;this.mOut.uniforms.t.value=this.rt.texture,this.mOut.uniforms.b.value=n,this.mOut.uniforms.ex.value=this.exp*(this.exK||1),this.mOut.uniforms.satu.value=this.sat,Dn.run(t,this.mOut,null)}free(){this.freeRT(),this.wk.dispose(),this.gt.dispose(),this.tex.free(),this.sky.free(),this.shore.free(),this.water.free(),[this.mDown,this.mUp,this.mOut].forEach(t=>t.dispose()),this.gl.dispose();try{this.gl.forceContextLoss()}catch{}}};var vi=r=>new F(r[0],r[1],r[2]),Vi=class r{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.i=[],this.s={c:[1,1,1],r:.5,me:0,z:0,part:0},this.mx=null}mat(t){return this.s=Object.assign({},this.s,t),this}static col(t){let e=i=>{let n=parseInt(t.slice(i,i+2),16)/255;return n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)};return[e(1),e(3),e(5)]}color(t,e,i){return this.mat({c:r.col(t),r:e??this.s.r,me:i||0,z:0})}zone(t,e,i){return this.mat({c:[1,1,1],z:t,r:e??.3,me:i||0})}part(t){return this.mat({part:t})}tf(t){return this.mx=t,this}_v(t,e,i,n,s){this.mx&&(t=t.clone().applyMatrix4(this.mx),e=e.clone().transformDirection(this.mx));let a=this.s;this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(a.c[0],a.c[1],a.c[2]),this.m.push(a.r,a.me,a.z,a.part),this.u.push(i||0,n||0,s||0)}grid(t,e,i,n){n=n||{};let s=this.p.length/3,a=[],o=[];for(let m=0;m<=i;m++)for(let x=0;x<=e;x++)a.push(vi(t(x/e,m/i))),o.push(new F);let l=e+1,c=[],h=new F,d=new F,u=new F;for(let m=0;m<i;m++)for(let x=0;x<e;x++){let p=m*l+x,g=n.flip?[[p,p+l,p+1],[p+1,p+l,p+l+1]]:[[p,p+1,p+l],[p+1,p+l+1,p+l]];for(let y of g)if(h.subVectors(a[y[1]],a[y[0]]),d.subVectors(a[y[2]],a[y[0]]),u.crossVectors(h,d),!(u.lengthSq()<1e-14)){c.push(y);for(let S of y)o[S].add(u)}}if(n.wrapU)for(let m=0;m<=i;m++){let x=m*l,p=x+e;o[x].add(o[p]),o[p].copy(o[x])}if(n.wrapV)for(let m=0;m<=e;m++){let x=i*l+m;o[m].add(o[x]),o[x].copy(o[m])}n.sym&&n.sym(a,o,e,i),a.forEach((m,x)=>{let p=o[x];p.lengthSq()<1e-12&&p.set(0,1,0),p.normalize();let g=x%l,y=x/l|0,S=n.uv?n.uv(g/e,y/i):[g/e,y/i,0];this._v(m,p,S[0],S[1],S[2])});let f=this.mx&&this.mx.determinant()<0;return c.forEach(m=>f?this.i.push(s+m[0],s+m[2],s+m[1]):this.i.push(s+m[0],s+m[1],s+m[2])),this}tube(t,e,i,n){n=n||{},i=i||8;let s=t.map(d=>d.isVector3?d:vi(d)),a=s.length,o=[],l=Math.abs(s[1].clone().sub(s[0]).normalize().y)>.9?new F(1,0,0):new F(0,1,0);for(let d=0;d<a;d++){let u=s[Math.min(a-1,d+1)].clone().sub(s[Math.max(0,d-1)]).normalize(),f=new F().crossVectors(l,u).normalize(),m=new F().crossVectors(u,f).normalize();l=m,o.push([u,f,m])}let c=typeof e=="function"?e:()=>e,h=n.sy||1;if(this.grid((d,u)=>{let f=Math.round(u*(a-1)),m=d*Math.PI*2,x=c(f/(a-1)),p=o[f],g=Math.cos(m)*x,y=Math.sin(m)*x*h;return[s[f].x+p[1].x*g+p[2].x*y,s[f].y+p[1].y*g+p[2].y*y,s[f].z+p[1].z*g+p[2].z*y]},i,a-1,{wrapU:!0,uv:n.uv}),n.caps!==!1)for(let d of[0,a-1]){let u=this.p.length/3,f=o[d],m=f[0].clone().multiplyScalar(d?1:-1),x=c(d?1:0);this._v(s[d],m,0,0,0);for(let p=0;p<=i;p++){let g=p/i*Math.PI*2,y=Math.cos(g)*x,S=Math.sin(g)*x*h;this._v(new F(s[d].x+f[1].x*y+f[2].x*S,s[d].y+f[1].y*y+f[2].y*S,s[d].z+f[1].z*y+f[2].z*S),m)}for(let p=0;p<i;p++)d?this.i.push(u,u+1+p,u+2+p):this.i.push(u,u+2+p,u+1+p)}return this}cyl(t,e,i,n,s,a){return this.tube([t,e],o=>i+((n??i)-i)*o,s||10,a)}lathe(t,e,i,n){let s=t.length-1;return this.grid((a,o)=>{let l=t[Math.round(o*s)],c=a*Math.PI*2,h=Math.cos(c)*l[0],d=Math.sin(c)*l[0];return n==="z"?[e[0]+h,e[1]+d,e[2]-l[1]]:[e[0]+h,e[1]+l[1],e[2]+d]},i||14,s,{wrapU:!0,flip:!0})}box(t,e,i,n,s,a,o,l){o=o??.01;let c=n/2,h=s/2,d=a/2,u=new jt;l&&u.makeRotationFromEuler(new Li(l[0],l[1],l[2])),u.setPosition(t,e,i);let f=this.mx;this.mx=f?f.clone().multiply(u):u;let m=Math.min(o,c*.9,h*.9,d*.9),x=[[0,1,2,1],[0,1,2,-1],[1,2,0,1],[1,2,0,-1],[2,0,1,1],[2,0,1,-1]],p=[c,h,d],g=(y,S)=>[-S,-S+m,S-m,S][y];for(let[y,S,_,w]of x){let b=this.p.length/3;for(let v=0;v<4;v++)for(let M=0;M<4;M++){let R=[0,0,0];R[y]=g(M,p[y]),R[S]=g(v,p[S]),R[_]=w*p[_];let A=[0,0,0];A[_]=w,(M===0||M===3)&&(R[_]-=w*m*.5,A[y]=(M?1:-1)*.75),(v===0||v===3)&&(R[_]-=w*m*.5,A[S]=(v?1:-1)*.75),this._v(vi(R),vi(A).normalize())}for(let v=0;v<3;v++)for(let M=0;M<3;M++){let R=b+v*4+M;w>0?this.i.push(R,R+1,R+4,R+1,R+5,R+4):this.i.push(R,R+4,R+1,R+1,R+4,R+5)}}return this.mx=f,this}fan(t,e,i){let n=this.p.length/3,s=vi(e).normalize();t.forEach((a,o)=>this._v(vi(a),s,0,0,0));for(let a=1;a<t.length-1;a++){let o=vi(t[a]).sub(vi(t[0])),l=vi(t[a+1]).sub(vi(t[0]));o.cross(l).dot(s)>0?this.i.push(n,n+a,n+a+1):this.i.push(n,n+a+1,n+a)}return this}quad(t,e,i,n,s,a){let o=a?vi(a):new F().crossVectors(vi(e).sub(vi(t)),vi(n).sub(vi(t))).normalize(),l=this.p.length/3;return[t,e,i,n].forEach((c,h)=>this._v(vi(c),o,s?s[h][0]:0,s?s[h][1]:0,s&&s[h][2]||0)),this.i.push(l,l+1,l+2,l,l+2,l+3),this}build(){let t=new Fe;return t.setAttribute("position",new ce(this.p,3)),t.setAttribute("normal",new ce(this.n,3)),t.setAttribute("aC",new ce(this.c,3)),t.setAttribute("aM",new ce(this.m,4)),t.setAttribute("aU",new ce(this.u,3)),t.setIndex(this.i),t}get tris(){return this.i.length/3}};var rt={stern:3.95,bow:-4.15,mastZ:-.92,mastY:1.02,mastTop:11.1,boomY:1.74,boomL:3.55,gooZ:-.84,E:3.42,P0:1.84,P1:10.92,jibTack:[0,1.05,-3.98],jibHead:[0,9.35,-1.02],J:2.96,chain:[1.13,.84,-.5],spY:6.15,rudZ:3.78,travZ:1.72,travY:.5,spHead:[0,10.3,-1.08],poleY:1.95,poleZ:-1.02,poleL:3.05},$d=[[0,1.05],[.08,1.13],[.2,1.24],[.35,1.3],[.48,1.27],[.6,1.15],[.72,.92],[.82,.66],[.9,.41],[.96,.19],[1,.03]],bv=[[0,.75],[.3,.755],[.6,.82],[1,.985]],Mv=[[0,-.03],[.15,-.15],[.4,-.27],[.65,-.25],[.85,-.13],[1,.02]],qd=r=>Y(rt.stern,rt.bow,r),Je=r=>K((rt.stern-r)/(rt.stern-rt.bow),0,1),gn=r=>{let t=0;for(let e of[-.03,0,.03])t+=ai($d,K(r+e,0,1));return r>.97||r<.03?ai($d,r):t/3},He=r=>ai(bv,r)+0;function gl(r,t,e){let i=gn(r),n=He(r),s=ai(Mv,r),a=qt(.55,1,r),o=t*Math.PI/2,l=i*Y(Math.pow(Math.sin(o),.74),Math.pow(Math.sin(o),1.12),a)*(1-.035*(1-t)*(1-a)),c=s+(n-s)*Y(1-Math.pow(Math.cos(o),.92),1-Math.pow(Math.cos(o),1.02),a),h=Math.pow(r,9)*.3*(1-K((c-s)/(n-s),0,1));return[e*l,c,qd(r)+h]}var oi=.76,mn=.3,ke=.56,xs=r=>r>ke?oi:r>-2.12?Y(.8,.4,Math.pow((ke-r)/(ke+2.12),1.35)):0,sr=r=>r>ke?0:.37*Math.pow(K((r+2.16)/(ke+2.16),0,1),.62),Gi=(r,t)=>{let e=Math.max(.05,gn(t));return He(t)+.045*(1-r*r/(e*e))},li=(r,t)=>Gi(r,Je(t));function xh(r){let t=new Vi,e=r?.5:1,i=s=>Math.max(3,Math.round(s*e));for(let s of[1,-1])t.zone(1,.16,0),t.grid((a,o)=>gl(Math.pow(a,.9),o,s),i(46),i(16),{flip:s<0});{t.zone(1,.22);let s=0,a=[];for(let o=0;o<=14;o++)a.push(gl(s,o/14,1));for(let o of[1,-1]){let l=c=>c<mn?0:oi-.05+.07*Math.pow(K((c-mn)/(He(0)-mn),0,1),2);t.grid((c,h)=>{let d=Math.min(13,Math.floor(h*14)),u=h*14-d,f=a[d],m=a[d+1],x=Y(f[0],m[0],u),p=Y(f[1],m[1],u),g=Math.min(x,l(p));return[o*Y(g,x,c),p,rt.stern+.001+(p>mn?.1*(p-mn)*(1-c)*0:0)]},4,14,{flip:o<0})}}{for(let s of[1,-1])t.zone(5,.82),t.grid((a,o)=>{let l=Y(rt.stern,rt.bow+.02,o),c=Je(l),h=gn(c)-.035,d=Math.min(xs(l),h),u=Y(d,h,a);return[s*u,Gi(u,c)-.004,l]},5,i(54),{flip:s<0});for(let s of[1,-1]){t.zone(1,.3);let a=[];for(let o=0;o<=i(34);o++){let l=o/i(34),c=qd(l),h=gn(l);a.push([s*(h-.02),He(l)+.012,c])}if(t.tube(a,.026,r?5:8),!r){t.color("#b9bdc2",.35,.9);let o=a.slice(6,33).map(l=>[l[0]-s*.028,l[1]+.034,l[2]]);t.tube(o,.011,6)}}}{t.zone(5,.85),t.grid((a,o)=>[Y(-oi+.04,oi-.04,a),mn+.012*Math.cos((a-.5)*3),Y(rt.stern-.01,ke,o)],4,8,{flip:!1}),t.zone(1,.34);for(let a of[1,-1])t.grid((o,l)=>{let c=Y(rt.stern,ke,o),h=Gi(oi,Je(c)),d=Y(mn-.01,h+.008,l),u=oi-.05+.05*Math.pow(l,2.2);return[a*u,d,c]},10,5,{flip:a>0}),r||t.tube([[a*oi,Gi(oi,0)+.006,rt.stern],[a*oi,Gi(oi,Je(2))+.012,2.1],[a*oi,Gi(oi,Je(ke))+.012,ke+.02]],.02,7);if(!r){t.color("#e9ebee",.5),t.box(0,mn+.035,2.55,.06,.05,1.5,.015),t.color("#8e9399",.8);for(let a=0;a<4;a++)t.box(0,mn+.016,.95+a*.78,1.38,.004,.012,.001)}t.zone(1,.3);let s=a=>{let o=xs(ke),l=K(Math.abs(a)/o,0,1);return Gi(a,Je(ke))+sr(ke)*Math.pow(1-Math.pow(l,3.2),.42)};t.grid((a,o)=>{let l=Y(-oi,oi,a);return[l,Y(mn-.02,Math.max(Gi(oi,Je(ke)),s(K(l,-xs(ke),xs(ke)))),o),ke]},18,5,{flip:!1}),t.color("#0d1117",.12),t.box(0,.8,ke+.012,.56,.46,.02,.05),t.color("#d9dde1",.4);for(let a of[1,-1])t.box(a*.295,.8,ke+.02,.03,.5,.03,.01);if(t.box(0,.555,ke+.02,.62,.03,.035,.01),!r)for(let a of[1,-1])t.color("#14181d",.3),t.box(a*.485,.9,ke+.02,.16,.13,.035,.015),t.zone(7,.3),t.box(a*.485,.902,ke+.039,.13,.095,.004,.002)}{t.zone(1,.26),t.grid((l,c)=>{let h=Y(ke,-2.13,c),d=xs(h),u=Je(h),f=Y(-1,1,l),m=Math.sign(f)*Math.pow(Math.abs(f),.8),x=d*m;return[x,Gi(x,u)+sr(h)*Math.pow(Math.max(0,1-Math.pow(Math.abs(m),3.2)),.42),h]},i(26),i(24),{flip:!1});let s=(l,c)=>{let h=xs(l)*c;return[h,Gi(h,Je(l))+sr(l)*Math.pow(Math.max(0,1-Math.pow(c,3.2)),.42)]};for(let l of[1,-1])t.color("#0b1016",.06,.1),t.grid((c,h)=>{let d=Y(.34,-1.5,c),u=Math.pow(Math.sin(Math.PI*K(c*.94+.06,0,1)),.45),f=Y(.9965,Y(.992,.945,u),h),m=s(d,f);return[l*(m[0]+.006),m[1]+.003,d]},i(18),4,{flip:l<0});let a=l=>Gi(0,Je(l))+sr(l);t.color("#10151b",.08,.1);let o=-1.52;if(t.box(0,a(o)+.022,o,.46,.035,.46,.015,[-.155,0,0]),!r){t.color("#c9cdd2",.35,.7);for(let l of[1,-1])t.box(l*.24,a(o)+.02,o,.018,.03,.5,.006,[-.155,0,0]),t.box(l*.33,a(0)+.012,.05,.022,.025,.95,.008,[-.05,0,0])}t.color("#151b22",.1,.1),t.box(0,a(.22)+.02,.24,.6,.03,.58,.015,[-.055,0,0])}if(t.part(2),t.zone(1,.3),t.grid((s,a)=>{let o=s*Math.PI*2,l=Y(.62,-1.15,a),c=Y(.3,.2,a),h=.036*(1-.4*a),d=Math.cos(o);return[Math.sin(o)*h*(1+d*.35),l,rt.stern+.12+c*.5-d*c*.5]},12,5,{wrapU:!0,flip:!0}),t.color("#c4c8cc",.3,.9),t.box(0,.5,rt.stern+.06,.09,.26,.13,.02),t.color("#16191d",.35,.2),t.tube([[0,.66,rt.stern+.14],[0,.7,rt.stern-.15],[0,.74,rt.stern-.7],[0,.78,rt.stern-1.22]],s=>.024-.006*s,9),r||(t.color("#2a2f35",.7),t.cyl([0,.775,rt.stern-1],[0,.785,rt.stern-1.24],.021,.021,9)),t.part(0),!r){t.color("#14171b",.4,.3),t.box(0,rt.travY-.02,rt.travZ,oi*2-.1,.05,.06,.012),t.color("#4b5057",.3,.8),t.box(0,rt.travY+.012,rt.travZ,oi*2-.16,.018,.028,.004),t.color("#111418",.35,.3),t.box(0,rt.travY+.045,rt.travZ,.11,.05,.08,.012),t.cyl([-.02,rt.travY+.11,rt.travZ],[.02,rt.travY+.11,rt.travZ],.042,.042,12);for(let s of[1,-1])t.box(s*.66,rt.travY+.02,rt.travZ,.05,.06,.1,.01)}{let s=(a,o,l,c)=>{t.color("#15181c",.38,.35),t.lathe([[0,0],[.078,0],[.08,.012],[.066,.03],[.056,.075],[.06,.112],[.072,.125]].map(h=>[h[0]*c,h[1]*c]),[a,o,l],r?8:16),t.color("#d7dadd",.16,1),t.lathe([[.072,.125],[.07,.136],[.045,.142],[0,.142]].map(h=>[h[0]*c,h[1]*c]),[a,o,l],r?8:16)};for(let a of[1,-1])s(a*.93,li(.93,1.3)-.004,1.3,1.05),r||(s(a*.92,li(.92,2.35)-.004,2.35,.85),s(a*.48,li(.48,.1)+sr(.1)*.86,.1,.72))}if(!r){let s=(o,l)=>{let c=Math.max(.05,xs(l)),h=Math.min(.999,Math.abs(o)/c);return Gi(o,Je(l))+sr(l)*Math.pow(1-Math.pow(h,3.2),.42)},a=["#c62828","#1c4fa0","#1d7a4a","#d8dadd"];for(let o of[1,-1]){for(let l=0;l<4;l++){let c=o*(.1+l*.022),h=o*(.3+l*.045),d=[[c,s(c,-.8)+.02,-.8],[o*(.2+l*.035),s(o*(.2+l*.035),-.62)+.016,-.62],[h,s(h,-.35)+.014,-.35],[h,s(h,.28)+.014,.28],[h,s(h,.46)+.016,.46]];t.color(a[(l+(o>0?0:2))%4],.85),t.tube(d,.0075,5,{caps:!1})}t.color("#0f1215",.45),t.box(o*.368,s(.368,.3)+.028,.3,.2,.045,.12,.012),t.color("#24292f",.4);for(let l=0;l<4;l++)t.box(o*(.3+l*.045),s(.36,.3)+.058,.33,.03,.02,.09,.005);t.color("#0f1215",.45),t.box(o*.29,s(.29,-.36)+.022,-.36,.16,.035,.06,.01)}for(let o of[1,-1])t.color("#3b4047",.35,.7),t.box(o*.86,li(.86,-.05)+.012,-.05,.035,.018,.8,.004),t.color("#111418",.4),t.box(o*.86,li(.86,-.05)+.045,-.1,.05,.06,.09,.01),t.color("#d8dadd",.85),t.tube([[o*.86,li(.86,0)+.06,-.05],[o*.9,li(.9,.6)+.04,.6],[o*.93,li(.93,1.25)+.06,1.25]],.0075,5,{caps:!1})}{t.color("#d3d7da",.2,1);let s=[2.75,1.25,-.35,-1.85],a=[],o=[];for(let c of[1,-1]){let h=[],d=[];for(let g of s){let y=Je(g),S=c*(gn(y)-.05),_=He(y);r||t.cyl([S,_,g],[S+c*.02,_+.58,g],.011,.009,6),h.push([S+c*.02,_+.575,g]),d.push([S+c*.012,_+.31,g])}let u=-3.05,f=Je(u),m=c*(gn(f)-.04),x=He(f);h.push([m,x+.56,u]),d.push([m,x+.3,u]);let p=c*(gn(0)-.06);if(h.unshift([p,He(0)+.56,rt.stern-.08]),d.unshift([p,He(0)+.3,rt.stern-.08]),t.tube(h,r?.012:.0055,r?3:5,{caps:!1}),r||t.tube(d,.0055,5,{caps:!1}),!r){t.cyl([p,He(0),rt.stern-.08],[p,He(0)+.57,rt.stern-.08],.012,.012,7);let g=c*(gn(Je(3.1))-.06);t.cyl([g,He(Je(3.1)),3.1],[g,He(Je(3.1))+.57,3.1],.012,.012,7),t.tube([[g,He(0)+.57,3.1],[p,He(0)+.57,rt.stern-.16],[p,He(0)+.56,rt.stern-.06],[c*.62,He(0)+.56,rt.stern-.02]],.0125,7),t.cyl([c*.62,He(0)+.02,rt.stern-.04],[c*.62,He(0)+.565,rt.stern-.02],.0115,.0115,7)}}let l=[];for(let c=0;c<=16;c++){let h=Y(-1,1,c/16),d=Y(-4.28,-3.05,Math.pow(Math.abs(h),1.7)),u=Je(Math.max(d,-4.1)),f=Math.sign(h)*Math.max((gn(u)-.02)*Math.pow(Math.abs(h),.35),Math.abs(h)*.2);l.push([f,He(u)+.57+.03*(1-h*h),d])}if(t.tube(l,r?.02:.014,r?4:8),!r)for(let c of[1,-1])for(let h of[-3.05,-3.8]){let d=Je(h),u=c*(gn(d)-.035);t.cyl([u,He(d),h],[u*1.02,He(d)+.575,h-.1*(h<-3.5?1:0)],.013,.013,7)}}{let s=rt.mastZ;t.color("#17191c",.28,.25),t.tube([[0,rt.mastY,s],[0,4,s-.02],[0,7.5,s-.05],[0,rt.mastTop,s-.02]].flatMap((c,h,d)=>h?[c]:[c]),c=>Y(.068,.04,Math.pow(c,1.5)),r?6:12,{sy:1.4}),r||(t.color("#aeb3b8",.35,.8),t.box(0,rt.mastY+.03,s,.24,.05,.3,.02),t.color("#3a3f45",.4,.5),t.box(0,6.2,s+.075,.02,8.7,.02,.003)),t.color("#17191c",.3,.25);for(let c of[1,-1])t.tube([[c*.04,rt.spY,s],[c*.5,rt.spY+.06,s+.17],[c*.95,rt.spY+.1,s+.34]],h=>Y(.026,.014,h),r?4:8,{sy:.5});t.color("#c9ced3",.3,.9);let a=r?.014:.0065,o=rt.chain,l=r?3:5;for(let c of[1,-1])t.tube([[c*o[0],o[1],o[2]],[c*.95,rt.spY+.1,s+.34],[c*.05,10.2,s]],a,l,{caps:!1}),r||(t.tube([[c*(o[0]-.06),o[1],o[2]+.06],[c*.05,rt.spY-.05,s]],a*.9,l,{caps:!1}),t.color("#8d9298",.3,.9),t.cyl([c*o[0],o[1]-.06,o[2]],[c*(o[0]-.01),o[1]+.22,o[2]],.012,.012,6),t.color("#c9ced3",.3,.9));if(t.tube([[0,1,-4.05],[0,9.42,rt.mastZ-.06]],a*1.1,l,{caps:!1}),t.tube([[0,rt.mastTop-.06,s+.05],[0,.8,rt.stern-.02]],a*.9,l,{caps:!1}),!r){t.color("#15181b",.4),t.box(0,rt.mastTop+0,s+.02,.06,.05,.3,.01),t.cyl([0,rt.mastTop,s-.1],[0,rt.mastTop+.26,s-.1],.005,.005,5),t.part(5),t.color("#e02020",.5);let c=rt.mastTop+.26,h=s-.1;t.cyl([0,c,h+.16],[0,c,h-.2],.005,.005,5),t.quad([-.001,c-.035,h+.1],[-.001,c+.035,h+.1],[-.001,c+.055,h+.24],[-.001,c-.055,h+.24]),t.quad([.001,c-.035,h+.1],[.001,c-.055,h+.24],[.001,c+.055,h+.24],[.001,c+.035,h+.1]),t.part(0)}}{t.part(1),t.color("#17191c",.3,.2);let s=rt.boomY,a=rt.gooZ+.06;t.tube([[0,s,a],[0,s+.015,a+rt.boomL*.5],[0,s+.03,a+rt.boomL]],.056,r?6:12,{sy:1.35}),t.color("#e6e8ea",.4),t.box(0,s+.03,a+rt.boomL+.012,.1,.15,.03,.015),r||(t.color("#3a3f45",.4,.5),t.box(0,s+.095,a+rt.boomL*.5,.02,.02,rt.boomL*.96,.004),t.color("#101317",.4,.3),t.box(0,s-.1,a+2.56,.04,.07,.06,.01),t.cyl([-.018,s-.14,a+2.56],[.018,s-.14,a+2.56],.036,.036,12),t.color("#a9aeb3",.35,.8),t.box(0,s-.06,a+1,.05,.05,.12,.01)),t.color("#8f959b",.35,.7),t.tube([[0,rt.mastY+.16,rt.mastZ+.1],[0,s-.07,a+1]],r?.018:.02,r?4:8),t.part(0)}if(!r){t.part(7);let s=1.62,a=.62,o=.36;[["#cd2a3e",2],["#ffffff",1],["#436f4d",0]].forEach(([l,c])=>{t.color(l,.8),t.grid((h,d)=>[0,s+o*(c+d)/3,3.72+a*h],8,1,{uv:(h,d)=>[h,d,0]}),t.grid((h,d)=>[0,s+o*(c+d)/3,3.72+a*h],8,1,{uv:(h,d)=>[h,d,0],flip:!0})}),t.part(0)}for(let s of[1,-1]){t.zone(6,.22);let a=1.35,o=-.95;t.grid((l,c)=>{let h=s>0?Y(a,o,l):Y(o,a,l),d=Je(h),u=Y(.3,.67,c),f=.8;for(let x=0;x<14;x++){let p=gl(d,f,1);f=K(f+(u-p[1])*.9,.3,1)}let m=gl(d,f,1);return[s*(m[0]+.006),m[1],h]},14,4,{uv:(l,c)=>[l,c,1],flip:!1})}let n=t.build();return n.userData.tris=t.tris,n}var kt=17,_e=21,Oe=kt*_e,tn=kt+2,Un=_e+2,Kd=8.55,Xd=[[0,2.6],[.12,2.72],[.3,2.74],[.5,2.56],[.68,2.12],[.82,1.5],[.92,.86],[1,.035]],Yd=[[0,1.12],[.2,1.8],[.45,2.1],[.65,1.92],[.82,1.34],[.93,.66],[1,.02]],vh=72*ut,jd=(r,t)=>(ai(r,K(t-.05,0,1))+ai(r,t)*2+ai(r,K(t+.05,0,1)))/4;function Sv(r,t,e){let i=2*r-1,n=t>.97||t<.03?ai(Xd,t):jd(Xd,t),s=t>.97||t<.03?ai(Yd,t):jd(Yd,t),a=i*vh,o=Math.cos(vh);return e[0]=n*Math.sin(a)/Math.sin(vh),e[1]=Kd*t-.46*(1-i*i)*Math.pow(1-t,5)+.16*(1-i*i)*Math.sin(Math.PI*t),e[2]=s*(Math.cos(a)-o)/(1-o)+.34*Math.sin(Math.PI*Math.min(1,t*1.04)),e}var Zr=new Float64Array(Oe),_h=new Float64Array(Oe),Jd=new Float64Array(Oe),Qd=new Float64Array(Oe),tf=new Float64Array(Oe),ef=new Float64Array(Oe),nf=new Float64Array(Oe),wv=new Float64Array(_e),zi=new Float64Array(Oe*3),ar=new Float64Array(Oe*2);{let r=[0,0,0];for(let i=0;i<_e;i++)for(let n=0;n<kt;n++){let s=i*kt+n;ar[s*2]=n/(kt-1),ar[s*2+1]=i/(_e-1),Sv(n/(kt-1),i/(_e-1),r),zi[s*3]=r[0],zi[s*3+1]=r[1],zi[s*3+2]=r[2]}let t=(i,n)=>Math.hypot(zi[i*3]-zi[n*3],zi[i*3+1]-zi[n*3+1],zi[i*3+2]-zi[n*3+2]);for(let i=0;i<_e;i++)for(let n=0;n<kt;n++){let s=i*kt+n;n<kt-1&&(Zr[s]=t(s,s+1),wv[i]+=Zr[s]),i<_e-1&&(_h[s]=t(s,s+kt)),n<kt-1&&i<_e-1&&(Jd[s]=t(s,s+kt+1),Qd[s]=t(s+1,s+kt)),n<kt-2&&(tf[s]=t(s,s+2)),i<_e-2&&(ef[s]=t(s,s+2*kt))}let e=[0,0,0];for(let i=0;i<Oe;i++)nf[i]=Math.max(.02,sf(zi,i,e))}function sf(r,t,e){let i=t%kt,n=(t-i)/kt,s=(i?t-1:t)*3,a=(i<kt-1?t+1:t)*3,o=(n?t-kt:t)*3,l=(n<_e-1?t+kt:t)*3,c=r[a]-r[s],h=r[a+1]-r[s+1],d=r[a+2]-r[s+2],u=r[l]-r[o],f=r[l+1]-r[o+1],m=r[l+2]-r[o+2];return e[0]=f*d-m*h,e[1]=m*c-u*d,e[2]=u*h-f*c,Math.hypot(e[0],e[1],e[2])}var Tv=(()=>{let r=0;for(let t=0;t<_e-1;t++)r+=_h[t*kt];return r})();var yh=[0,li(0,-2.72)+.3,-2.72],jr=[0,rt.spHead[1]+.12,rt.spHead[2]-.02],Nn=[0,rt.poleY,rt.poleZ-.06];var Ev=[0,0,0];function Zd(r,t,e,i){let n=K((r-90)*.7,4,61)*ut,s=Math.cos(n),a=Math.sin(n),o=rt.poleL;e.tx=Nn[0]+t*o*a,e.ty=Nn[1]+.1,e.tz=Nn[2]-o*s;let l=ai([[80,34],[100,39],[135,60],[160,80],[180,91]],r),c=(180-r+l)*ut,h=5.14;return e.cx=e.tx-t*Math.sin(c)*h,e.cy=e.ty+.08+.25*qt(150,95,r)+(i||0)*.4,e.cz=e.tz-Math.cos(c)*h-(i||0)*.5,e}var rr=(r,t,e,i)=>(1-i)*(1-i)*r+2*i*(1-i)*t+i*i*e,xl=class{constructor(t){this.X=new Float64Array(Oe*3),this.Q=new Float64Array(Oe*3),this.V=new Float64Array(Oe*3),this.W=new Float64Array(Oe),this.F=new Float64Array(Oe*3),this.G=new Float64Array(Oe*3),this.seed=t||0,this.on=!1,this.reset(),this.P=[0,0,0],this.S=[0,0,0],this.Hd=[0,0,0],this.e1=[0,0,0],this.e2=[0,0,0],this.t1={},this.t2={},this.acc=0,this.pop=0}reset(){this.h=0,this.g=1,this.pl=0,this.pg=1,this.fl=0,this.A=150,this.U=4,this.fr=!0,this.vis=!1,this.ez=0,this.wv=0}full(t){this.h=1,this.g=0,this.pl=1,this.pg=t.side,this.fl=1,this.A=Math.abs(t.awa)/ut,this.U=t.aws*.5144,this.vis=!0,this.fr=!0}phase(t,e){let i=t.spT>.5,n=Math.abs(t.awa)/ut;this.up=i,i?(this.pl=this.g<.72?xi(this.pl,1,e/.8):this.pl,this.h=xi(this.h,1,e/1.75),this.h>.84&&(this.g=xi(this.g,0,e/1.05))):(this.pl=xi(this.pl,0,e/.7),this.h>.02&&(this.g=xi(this.g,1,e/1)),this.g>.8&&(this.h=xi(this.h,0,e/1.75))),this.vis&&this.h>.5?this.pg=xi(this.pg,t.side,e*1.15):this.pg=xi(this.pg,t.side,e*6);let s=i?Y(.1,1,qt(.7,.98,this.h)):Y(.06,1,qt(.55,.05,this.g));this.fl=Ee(this.fl,s,i?3.4:5,e),this.A=Ee(this.A,K(n,60,180),2.4,e),this.U=Ee(this.U,K(t.aws*.5144,1.4,9),2,e),this.vis=this.h>.015||i}rig(t,e,i){let n=Zd(this.A,1,this.t1,this.ez),s=Zd(this.A,-1,this.t2,this.ez),a=qt(-1,1,this.pg),o=qt(0,1,1-this.g),l=this.P,c=this.S,h=this.B||(this.B=[0,0,0]);h[0]=yh[0],h[1]=yh[1],h[2]=yh[2];let d=Math.sin(i*1.55+this.seed+.7*Math.sin(i*.53+this.seed*2));this.ez=Ee(this.ez,.45*d*d*d+K(t.g||0,-.6,.8)*.5,1.8,e);let u=Math.sin(Math.PI*a)*.25,f=Y(s.cx,n.tx,a),m=Y(s.cy,n.ty,a)+u,x=Y(s.cz,n.tz,a),p=Y(s.tx,n.cx,a),g=Y(s.ty,n.cy,a)+u,y=Y(s.tz,n.cz,a),S=.9*Math.sin(Math.PI*o);l[0]=rr(h[0],-1.2,p,o),l[1]=rr(h[1],2.1,g,o),l[2]=rr(h[2],-4.4,y,o),c[0]=rr(h[0],1.2,f,o),c[1]=rr(h[1],2.1,m,o),c[2]=rr(h[2],-4.4,x,o);let _=this.h,w=_*_*(3-2*_)*.55+_*.45,b=this.Hd;b[0]=Y(h[0],jr[0],w),b[1]=Y(h[1]+.1,jr[1]-.26,w),b[2]=Y(h[2],jr[2]-.16,w),this.eh=w;let v=this.e1,M=this.e2,R=qt(0,1,this.pl),A=this.pg>=0?1:-1;{let L=Y(l[0],Nn[0],a),C=Y(l[1],Nn[1],a),P=Y(l[2],Nn[2],a),z=Y(Nn[0],c[0],a),k=Y(Nn[1],c[1],a),H=Y(Nn[2],c[2],a),B=Math.sin(Math.PI*a)*.34;P-=B,H-=B;let q=A*.6,W=li(.6,-2)+.07;L=Y(A>0?q:q*.62,L,R),C=Y(W,C,R),P=Y(A>0?-.55:-3.55,P,R),z=Y(A>0?q*.62:q,z,R),k=Y(W,k,R),H=Y(A>0?-3.55:-.55,H,R);let Z=z-L,at=k-C,ft=H-P,Rt=Math.hypot(Z,at,ft)||1,j=rt.poleL,pt=a>.5?0:1;if(a>.98||a<.02)pt?(L=z-Z/Rt*j,C=k-at/Rt*j,P=H-ft/Rt*j):(z=L+Z/Rt*j,k=C+at/Rt*j,H=P+ft/Rt*j);else{let Mt=(L+z)/2,Pt=(C+k)/2,xt=(P+H)/2,Ut=j/2/Rt;L=Mt-Z*Ut,C=Pt-at*Ut,P=xt-ft*Ut,z=Mt+Z*Ut,k=Pt+at*Ut,H=xt+ft*Ut}v[0]=L,v[1]=C,v[2]=P,M[0]=z,M[1]=k,M[2]=H}this.k=a,this.op=o}shape(t,e){let i=this.P,n=this.S,s=this.Hd,a=this.B,o=this.op,l=this.fl,c=n[0]-i[0],h=n[1]-i[1],d=n[2]-i[2],u=Math.hypot(c,h,d)||1,f=(i[0]+n[0])/2,m=(i[1]+n[1])/2,x=(i[2]+n[2])/2,p=s[0]-f,g=s[1]-m,y=s[2]-x,S=Math.hypot(p,g,y)||1;u<.3?(c=1,h=0,d=0):(c/=u,h/=u,d/=u),p/=S,g/=S,y/=S;let _=g*d-y*h,w=y*c-p*d,b=p*h-g*c,v=Math.hypot(_,w,b)||1;_/=v,w/=v,b/=v;let M=u/5.2,R=S/Kd,A=1+.03*Math.sin(t*1.2+this.seed)+.02*Math.sin(t*3.1+this.seed);for(let L=0;L<Oe;L++){let C=ar[L*2],P=ar[L*2+1],z=2*C-1,k=K(l*1.35-(1-P)*.35,0,1),H=Math.max(o,k*qt(0,.5,P)),B=Y(Y(.1,M,1-P),1,qt(0,.55,P))*Y(.1,1,H),q=zi[L*3]*B,W=zi[L*3+1]*R,Z=zi[L*3+2]*Y(.1,1,H)*A+(1-H)*(.1*Math.sin(P*9-t*6+z*2)+.06*Math.sin(P*17-t*9.5))*P;e[L*3]=f+c*q+p*W+_*Z,e[L*3+1]=m+h*q+g*W+w*Z,e[L*3+2]=x+d*q+y*W+b*Z}}sim(t,e,i,n){let s=this.X,a=this.V,o=this.Q,l=this.W,c=this.F;this.fr&&(this.shape(i,s),a.fill(0),this.fr=!1,this.acc=0,this.E=this.fl),this.acc+=Math.min(e,.05);let h=1/360,d=Math.floor(this.acc/h+.001);if(d<1)return;this.acc-=d*h,d>16&&(d=16);let u=K(Math.abs(t.awa),.9,Math.PI)*(t.awa<0?-1:1),f=this.U,m=Math.sin(n),x=Math.cos(n),p=-Math.sin(u),g=Math.cos(u),y=p*x,S=-p*m,_=g,w=-2.3*m,b=-2.3*x,v=K(3.4+f*1.35,5,13),M=this.fl,R=K(-(t.w||0),-1,1)*.55,A=0,L=0,C=Ev,P=this.seed,z=v*1.95*M*this.E,k=v*.95*Y(.55,1,M),H=this.eh*9.25+.75,B=qt(112,76,this.A),q=this.P,W=this.S,Z=this.Hd,at=y,ft=S,Rt=_;{let Ht=W[0]-q[0],Jt=W[1]-q[1],wt=W[2]-q[2],N=Z[0]-(W[0]+q[0])/2,ge=Z[1]-(W[1]+q[1])/2,Yt=Z[2]-(W[2]+q[2])/2,se=ge*wt-Yt*Jt,ot=Yt*Ht-N*wt,be=N*Jt-ge*Ht,Ct=Math.hypot(se,ot,be);if(Ct>3){at+=se/Ct*1.2,ft+=ot/Ct*1.2,Rt+=be/Ct*1.2;let zt=Math.hypot(at,ft,Rt)||1;at/=zt,ft/=zt,Rt/=zt}}for(let Ht=0;Ht<Oe;Ht++){let Jt=Ht*3,wt=sf(s,Ht,C),N=nf[Ht],ge=C[0]/N,Yt=C[1]/N,se=C[2]/N,ot=ar[Ht*2],be=ar[Ht*2+1];A+=ge*y+Yt*S+se*_>0?(ge*y+Yt*S+se*_)*N:0,L+=N;let Ct=1+.2*Math.sin(i*5.1-be*6+ot*3+P)+.16*Math.sin(i*8.7+be*9-ot*7+P*2)+.1*Math.sin(i*13.9-be*15+ot*11),zt=1/(wt/N+1e-6),I=y*f*Ct-a[Jt]*.9,T=S*f*Ct-a[Jt+1]*.9,V=_*f*Ct-a[Jt+2]*.9,it=(I*ge+T*Yt+V*se)*zt/Math.max(1.2,f),et=it>0?1:K(1+it*1.5*B,.1,1),ct=(ge*at+Yt*ft+se*Rt)*zt,dt=ct<-.12?0:ct>.3?1:(ct+.12)/.42,Q=z*(.93+.07*Ct),tt=Q*et*dt+k*(it>0?it:it*B),ht=Q*(1-dt)*.85,Tt=.32*(1-M*.55),D=tt*ge+ht*at+I*Tt,J=tt*Yt+ht*ft+T*Tt,nt=tt*se+ht*Rt+V*Tt;c[Jt]=D+w+R*-s[Jt+2]*2.2,c[Jt+1]=J+b,c[Jt+2]=nt+R*s[Jt]*2.2}this.E=Ee(this.E,K(A/L*2.1,.12,1),5.5,e);let j=this.B,pt=H,Mt=this.g;for(let Ht=0;Ht<_e;Ht++){let Jt=(1-Ht/(_e-1))*Tv,wt=Jt>pt;for(let N=0;N<kt;N++){let ge=Ht*kt+N,Yt=ge*3;if(wt){l[ge]&&(a[Yt]=a[Yt+1]=a[Yt+2]=0),l[ge]=0;let se=N*.82+Ht*.5+P,ot=.1+.05*Math.sin(N*2.1),be=j[0]+Math.cos(se)*ot,Ct=j[1]-.1,zt=j[2]+Math.sin(se)*ot,I=this.up?1:Math.min(1,e*14);s[Yt]+=(be-s[Yt])*I,s[Yt+1]+=(Ct-s[Yt+1])*I,s[Yt+2]+=(zt-s[Yt+2])*I}else l[ge]=1}}let Pt=qt(.55,.95,M)*qt(.55,.05,Mt)*qt(74,96,this.A)*1.5;if(Pt>.02){let Ht=this.G,Jt=1-Math.exp(-Pt*e);this.shape(i,Ht);for(let wt=0;wt<Oe;wt++)if(l[wt]){let N=wt*3;s[N]+=(Ht[N]-s[N])*Jt,s[N+1]+=(Ht[N+1]-s[N+1])*Jt,s[N+2]+=(Ht[N+2]-s[N+2])*Jt}}let xt=this.P,Ut=this.S,ze=this.Hd,Ot=this.pg>0?1:0,de=qt(.05,0,Mt)*qt(.9,1,Math.abs(this.pg))*(this.pl>.95?1:0),Me=Y(.3,0,de),ne=Y(.32,.16,qt(.25,0,Mt)),Ve=Ot?Me:ne,Ae=Ot?ne:Me,_i=0,Se=kt-1,bi=Math.exp(-Y(1.9,.9,M)*h),Ge=.03+.1*M;for(let Ht=0;Ht<d;Ht++){for(let wt=0,N=0;N<Oe;N++,wt+=3){if(!l[N]){o[wt]=s[wt],o[wt+1]=s[wt+1],o[wt+2]=s[wt+2];continue}a[wt]=a[wt]*bi+c[wt]*h,a[wt+1]=a[wt+1]*bi+c[wt+1]*h,a[wt+2]=a[wt+2]*bi+c[wt+2]*h,o[wt]=s[wt],o[wt+1]=s[wt+1],o[wt+2]=s[wt+2],s[wt]+=a[wt]*h,s[wt+1]+=a[wt+1]*h,s[wt+2]+=a[wt+2]*h}this.pin(_i,xt,Ae),this.pin(Se,Ut,Ve),this.pinHead(ze);let Jt=this.od=!this.od;Yr(s,l,kt,_e,_h,kt,Jt,1,Ge),Yr(s,l,kt-1,_e,Zr,1,Jt,1,Ge),Jt?Yr(s,l,kt-1,_e-1,Jd,kt+1,Jt,.55,.02):Av(s,l,Qd,.55,.02),Ht&1&&(Yr(s,l,kt,_e-2,ef,2*kt,Jt,.16,.05*M+.008),Yr(s,l,kt-2,_e,tf,2,Jt,.16,.04*M+.006)),this.pin(_i,xt,Ae),this.pin(Se,Ut,Ve),this.pinHead(ze);for(let wt=0,N=0;N<Oe;N++,wt+=3)l[N]&&(a[wt]=(s[wt]-o[wt])/h,a[wt+1]=(s[wt+1]-o[wt+1])/h,a[wt+2]=(s[wt+2]-o[wt+2])/h)}for(let Ht=0,Jt=0;Jt<Oe;Jt++,Ht+=3){if(!l[Jt])continue;let wt=s[Ht],N=s[Ht+1],ge=s[Ht+2],Yt=Math.abs(wt)<1.25&&ge>-4.2&&ge<3.9,se=Yt?li(K(wt,-1.2,1.2),ge)+.05:-wt*m/x+.12;N<se&&(s[Ht+1]=se,a[Ht+1]<0&&(a[Ht+1]=0),a[Ht]*=.8,a[Ht+2]*=.8)}}pin(t,e,i){if(!this.W[t])return;let n=this.X,s=t*3,a=n[s]-e[0],o=n[s+1]-e[1],l=n[s+2]-e[2],c=Math.sqrt(a*a+o*o+l*l);if(c>i){let h=i/(c||1);n[s]=e[0]+a*h,n[s+1]=e[1]+o*h,n[s+2]=e[2]+l*h}}pinHead(t){let e=this.X,i=(_e-1)*kt;for(let n=0;n<kt;n++,i++){if(!this.W[i])continue;let s=i*3,a=(n/(kt-1)-.5)*.06;e[s]=t[0]+a,e[s+1]=t[1],e[s+2]=t[2]}}};function Yr(r,t,e,i,n,s,a,o,l){let c=s*3;for(let h=0;h<i;h++){let d=a?h:i-1-h;if(s===kt&&d>=_e-1)continue;let u=d*kt,f=u*3;for(let m=0;m<e;m++,u++,f+=3){let x=f+c,p=t[u],g=t[u+s],y=p+g;if(y===0)continue;let S=r[x]-r[f],_=r[x+1]-r[f+1],w=r[x+2]-r[f+2],b=S*S+_*_+w*w,v=n[u],M=Math.sqrt(b)+1e-9,R=M-v,A=R*(R>0?o:l)/(M*y);r[f]+=S*A*p,r[f+1]+=_*A*p,r[f+2]+=w*A*p,r[x]-=S*A*g,r[x+1]-=_*A*g,r[x+2]-=w*A*g}}}function Av(r,t,e,i,n){for(let s=_e-2;s>=0;s--)for(let a=0;a<kt-1;a++){let o=s*kt+a,l=(o+1)*3,c=(o+kt)*3,h=t[o+1],d=t[o+kt],u=h+d;if(u===0)continue;let f=r[c]-r[l],m=r[c+1]-r[l+1],x=r[c+2]-r[l+2],p=Math.sqrt(f*f+m*m+x*x)+1e-9,g=p-e[o],y=g*(g>0?i:n)/(p*u);r[l]+=f*y*h,r[l+1]+=m*y*h,r[l+2]+=x*y*h,r[c]-=f*y*d,r[c+1]-=m*y*d,r[c+2]-=x*y*d}}function bh(r,t,e,i){let n=1-.46*(i||0);for(let a=0;a<_e;a++)for(let o=0;o<kt;o++){let l=a*kt+o,c=e+((a+1)*tn+o+1)*4,h=l*3;t[c]=r[h],t[c+1]=r[h+1],t[c+2]=r[h+2];let d=o?l-1:l,u=o<kt-1?l+1:l,f=(o?Zr[l-1]:0)+(o<kt-1?Zr[l]:0),m=d*3,x=u*3,p=0;o&&(p+=Math.hypot(r[h]-r[m],r[h+1]-r[m+1],r[h+2]-r[m+2])),o<kt-1&&(p+=Math.hypot(r[x]-r[h],r[x+1]-r[h+1],r[x+2]-r[h+2])),t[c+3]=p/f*n}let s=(a,o)=>e+(o*tn+a)*4;for(let a=1;a<=_e;a++)for(let o=0;o<4;o++)t[s(0,a)+o]=2*t[s(1,a)+o]-t[s(2,a)+o],t[s(tn-1,a)+o]=2*t[s(tn-2,a)+o]-t[s(tn-3,a)+o];for(let a=0;a<tn;a++)for(let o=0;o<4;o++)t[s(a,0)+o]=2*t[s(a,1)+o]-t[s(a,2)+o],t[s(a,Un-1)+o]=2*t[s(a,Un-2)+o]-t[s(a,Un-3)+o]}var vl=F,Rv=46,yl=class{constructor(t,e,i){this.b=e,this.n=i;let n=this.N=i*Rv,s=new os(1,1,1,6,1,!0);s.translate(0,.5,0),this.mat=new mi({roughness:.85,metalness:0}),this.m=new Si(s,this.mat,n),this.m.frustumCulled=!1,this.m.castShadow=!1,this.m.receiveShadow=!!t.Q.shadow,this.m.count=0,this.m.renderOrder=-19;let a=new Kt(1,1,1);for(let l=0;l<n;l++)this.m.setColorAt(l,a);let o=l=>new Kt(...Vi.col(l));this.c={sz:o("#e9e4d6"),j:o("#2f6fd0"),l:o("#c9483a"),s:o("#1f9a57"),g:o("#d6322b"),h:o("#e8d9b0"),t:o("#3a3f47")},this.M=new jt,this.a=new vl,this.d=new vl,this.q=new Xe,this.up=new vl(0,1,0),this.s=new vl,this.p0=[0,0,0],this.p1=[0,0,0]}seg(t,e,i,n,s){if(this.k>=this.N)return;let a=this.a.set(e[0],e[1],e[2]).applyMatrix4(t.vis.m),o=this.d.set(i[0],i[1],i[2]).applyMatrix4(t.vis.m).sub(a),l=o.length();l<.01||(o.divideScalar(l),this.q.setFromUnitVectors(this.up,o),this.M.compose(a,this.q,this.s.set(n,l,n)),this.m.setMatrixAt(this.k,this.M),this.m.setColorAt(this.k,s),this.k++)}rope(t,e,i,n,s,a,o,l){let c=this.p0,h=this.p1;c[0]=e[0],c[1]=e[1],c[2]=e[2];for(let d=1;d<=s;d++){let u=d/s,f=4*u*(1-u);h[0]=Y(e[0],i[0],u)+(l||0)*f,h[1]=Y(e[1],i[1],u)-n*f,h[2]=Y(e[2],i[2],u),this.seg(t,c,h,a,o),c[0]=h[0],c[1]=h[1],c[2]=h[2]}}update(t,e){this.k=0;let i=0;for(let n of t){let s=this.b[n],a=s.vis;if(i>=this.n||s.cd>42)break;if((a.fade||0)>.05)continue;i++;let o=this.c;{let p=Math.sin(s.boom),g=Math.cos(s.boom),y=-p*2.62,S=rt.gooZ+g*2.62,_=rt.boomY-.14;for(let w of[-1,1])this.seg(s,[w*.022,rt.travY+.11,rt.travZ],[y+g*w*.02,_,S+p*w*.02],.0062,o.sz)}let l=a.jh,c=rt.J+.05,h=a.ja,d=rt.jibTack,u=-Math.sign(a.cs||1),f=li(.86,-.05)+.09;if(l>.985){let x=[d[0]-Math.sin(h)*c,d[1]+.16,d[2]+Math.cos(h)*c];this.seg(s,x,[u*.86,f,-.1],.0068,o.j),this.seg(s,x,[-u*.1,1.32,rt.mastZ-.24],.0064,o.l),this.seg(s,[-u*.1,1.32,rt.mastZ-.24],[-u*.52,1.14,-.62],.0064,o.l),this.seg(s,[-u*.52,1.14,-.62],[-u*.86,f,-.1],.0064,o.l)}else if(l<.4){let x=[u*.1,1.02,-1.7];for(let p of[-1,1])this.rope(s,x,[p*.86,f,-.1],.02,3,.0064,p===u?o.j:o.l)}let m=s.spi;m&&m.vis&&this.spin(s,m,o,e)}this.m.count=this.k,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}spin(t,e,i,n){let s=e.X,a=(kt-1)*3,o=((_e-1)*kt+(kt>>1))*3,l=[s[0],s[1],s[2]],c=[s[a],s[a+1],s[a+2]],h=[s[o],s[o+1],s[o+2]],d=Y(.1,.75,e.g)*(1+.12*Math.sin((n||0)*2.1+e.seed));for(let f of[-1,1]){let m=f<0?l:c,x=[f*.97,.9,3.05],p=f===(e.pg>=0?1:-1),g=p?i.g:i.s,y=Math.min(d*(p?.5:1),Math.max(.03,(Math.min(m[1],x[1])-li(.9,0))*.8+.1));this.rope(t,m,x,y,8,.0072,g,f*.16*e.g),this.seg(t,x,[f*.93,li(.93,1.3)+.06,1.36],.0068,g)}this.rope(t,h,jr,0,e.h<.97?3:1,.0066,i.h);let u=qt(.25,1,e.pl);if(u>.02){let f=[(e.e1[0]+e.e2[0])/2,(e.e1[1]+e.e2[1])/2,(e.e1[2]+e.e2[2])/2];this.rope(t,[0,5.3,rt.mastZ-.08],[f[0],f[1]+.04,f[2]],.04*(1-u),2,.0058,i.t),this.rope(t,[0,li(0,-2.5)+.05,-2.5],[f[0],f[1]-.04,f[2]],.05,2,.0058,i.t)}}free(){this.m.geometry.dispose(),this.mat.dispose(),this.m.dispose()}};var Cv=`precision highp sampler2D; uniform sampler2D uSp; attribute vec4 iD; attribute vec3 iR; attribute vec3 iC1,iC2,iC3; varying vec2 vQ; varying vec4 vDD; varying vec3 vC1,vC2,vC3; varying vec3 vTu; varying vec2 vSq; varying float vPat; uniform float uT;
vec4 bsp(float t){ float a=1.-t,t2=t*t,t3=t2*t; return vec4(a*a*a,4.-6.*t2+3.*t3,1.+3.*t+3.*t2-3.*t3,t3)*.16666667; } vec4 bsd(float t){ float a=1.-t; return vec4(-a*a,3.*t*t-4.*t,1.+2.*t-3.*t*t,t*t)*.5; }
void spE(vec2 q,out vec4 P,out vec3 Du,out vec3 Dv){ vec2 g=clamp(q,0.,1.)*vec2(${kt-1}.,${_e-1}.),c=min(floor(g),vec2(${kt-2}.,${_e-2}.)),f=g-c; vec4 bu=bsp(f.x),bv=bsp(f.y),du=bsd(f.x),dv=bsd(f.y); ivec2 o=ivec2(int(c.x),int(iR.x+.5)*${Un}+int(c.y)); P=vec4(0.); Du=vec3(0.); Dv=vec3(0.);
 for(int j=0;j<4;j++){ vec4 a=texelFetch(uSp,o+ivec2(0,j),0),b=texelFetch(uSp,o+ivec2(1,j),0),d=texelFetch(uSp,o+ivec2(2,j),0),e=texelFetch(uSp,o+ivec2(3,j),0); vec4 s=a*bu.x+b*bu.y+d*bu.z+e*bu.w; vec3 w=a.xyz*du.x+b.xyz*du.y+d.xyz*du.z+e.xyz*du.w; P+=s*bv[j]; Du+=w*bv[j]; Dv+=s.xyz*dv[j]; } }`,rf="vec4 P4; vec3 Du,Dv; spE(uv,P4,Du,Dv); vec3 nO=normalize(cross(Du,Dv)+vec3(0.,1e-5,0.)); { float e=smoothstep(.80,1.,iR.y>0.?1.-uv.x:uv.x)*sin(3.1416*min(1.,uv.y*1.03)); P4.xyz+=nO*e*.045*(sin(uT*21.-uv.y*31.+iR.z)*.6+sin(uT*33.+uv.y*47.)*.4); }",Pv=`varying vec2 vQ; varying vec4 vDD; varying vec3 vC1,vC2,vC3; varying vec3 vTu; varying vec2 vSq; varying float vPat; uniform sampler2D uAtl,uLogo; uniform float uTr,uNightK,uT;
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
vec4 dcs(vec2 q,vec4 r,vec2 o,vec2 s){ vec2 t=(q-r.xy)/(r.zw-r.xy); if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return vec4(0.); if(!gl_FrontFacing) t.x=1.-t.x; return texture2D(uAtl,vDD.xy+(o+vec2(t.x,1.-t.y)*s)*vDD.z); }`,Iv=`#include <normal_fragment_maps>
 { float sq=clamp(vSq.x,.06,1.); float fo=clamp(sqrt(max(0.,1./(sq*sq)-1.))*.62,0.,1.35)*smoothstep(1.02,.90,sq); float ph=6.2832*(vQ.x*9.+.42*sin(vQ.y*8.+vPat*2.+uT*.6)+.20*sin(vQ.y*19.-uT*1.1)); vec3 tu=normalize(vTu)*(gl_FrontFacing?1.:1.); float w1=smoothstep(3.6,1.4,fwidth(ph)); normal=normalize(normal+tu*(fo*(cos(ph)+.35*cos(ph*2.3+1.))*w1+gB*.34)); }`,Lv=`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 Ld=directionalLights[0].direction; float tl=max(dot(-normal,Ld),0.); float sT=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 { DirectionalLightShadow ds=directionalLightShadows[0]; vec4 sc=vDirectionalShadowCoord[0]; sc.z-=.0036*sc.w; sT=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,sc):1.; }
#endif
 vec3 tc=diffuseColor.rgb; tc=tc*mix(vec3(1.),tc,.4); float ly=mix(.35,1.,clamp(vSq.x,0.,1.)); reflectedLight.directDiffuse+=tc*directionalLights[0].color*(1.02*tl+.14)*uTr*sT*ly*.3183*(1.-gS*.35); }
#endif
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.90,.74)*uNightK*mix(.075,.022,vQ.y);`,af=(r,t,e,i,n)=>{if(Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+Cv),i&&(r.vertexShader=r.vertexShader.replace("#include <beginnormal_vertex>",i)),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",e),i&&(r.vertexShader=r.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 { mat3 im=mat3(instanceMatrix); vTu=normalMatrix*(im*Du); }`)),n){r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+Pv);for(let[s,a]of n)r.fragmentShader.includes(s)||console.warn("hiányzó árnyaló-részlet",s),r.fragmentShader=r.fragmentShader.replace(s,a)}},_l=class{constructor(t,e,i,n,s){this.E=t,this.b=e,this.n=n;let a=this.N=e.length,o=t.Q,l=o.lite;this.g=new ei,this.T=new Float32Array(tn*Un*a*4);let c=this.tex=new Tn(this.T,tn,Un*a,Ei,Ti);c.minFilter=c.magFilter=Pe,c.generateMipmaps=!1,c.needsUpdate=!0,this.U={...i,uSp:{value:c},uLogo:{value:Dv(s)}};let h=new wi(1,1,l?26:44,l?34:56);[["iD",4],["iR",3],["iC1",3],["iC2",3],["iC3",3]].forEach(([g,y])=>h.setAttribute(g,new ni(new Float32Array(a*y),y).setUsage(Oi)));let u=new mi({roughness:.46,metalness:0,side:De,envMapIntensity:.9});o.msaa>1&&(u.alphaToCoverage=!0,u.defines={...u.defines,SIMA:1});let f="vec3 transformed=P4.xyz; vQ=uv; vDD=iD; vC1=iC1; vC2=iC2; vC3=iC3; vSq=vec2(clamp(P4.w,0.,1.2),0.); vPat=floor(iR.z*.01);";u.onBeforeCompile=g=>af(g,this.U,f,rf+" vec3 objectNormal=nO;",[["#include <color_fragment>",`#include <color_fragment>
 FADEOUT(vDD.w) vec3 cc; float shd; spin(vQ,cc,shd); if(vPat<.5){ vec2 t=(vQ-vec2(.225,.425))/vec2(.55,.142); t.x+=(t.y-.5)*0.; if(t.x>0.&&t.y>0.&&t.x<1.&&t.y<1.){ if(!gl_FrontFacing) t.x=1.-t.x; vec4 lg=texture2D(uLogo,t); cc=mix(cc,lg.rgb,lg.a*.98); shd=mix(shd,1.,lg.a*.5); } } else { vec4 bd=dcs(vQ,vec4(.36,.395,.64,.585),vec2(0.,.5),vec2(.5,.5)); vec3 bc=dot(vC1,vec3(.3,.6,.1))>.35?vec3(.03,.05,.12):vec3(.95); cc=mix(cc,bc,bd.a*.9); } diffuseColor.rgb=cc*shd;`],["#include <normal_fragment_maps>",Iv],["#include <lights_fragment_end>",Lv]]),u.customProgramCacheKey=()=>"spinakker";let m=new Rn({side:De});m.onBeforeCompile=g=>af(g,this.U,rf+f+"vTu=vec3(0.);",null,null),m.customProgramCacheKey=()=>"spinakker-d";let x=this.m=new Si(h,u,a);x.customDepthMaterial=m,x.frustumCulled=!1,x.castShadow=x.receiveShadow=!!o.shadow,x.renderOrder=-20,x.count=0,this.g.add(x);let p=zv(l);this.pm=new mi({vertexColors:!0,roughness:.34,metalness:.25}),this.p=new Si(p,this.pm,a),this.p.frustumCulled=!1,this.p.castShadow=!!o.shadow,this.p.renderOrder=-19,this.g.add(this.p),this.V=[0,0,0].map(()=>new F),this.q=new Xe,this.X=new jt,this.one=new F(1,1,1),this.up=new F(0,1,0),e.forEach((g,y)=>{g.spi=new xl(y*1.71+.4),g.spi.row=y,g.spi.pat=g.me?0:1+(y*3+1)%7}),this.fc=0}update(t,e,i){let n=this.b,s=this.m.geometry.attributes,a=0,o=0,l=!1;if(this.fc++,t.forEach((f,m)=>{let x=n[f],p=x.spi,g=x.vis;if(p.phase(x,e),(p.vis||this.fc<3)&&p.rig(x,e,i),!p.vis){p.shown&&(p.shown=!1,p.fr=!0);return}p.shown=!0,o<this.n&&!x.far?(o++,p.sim(x,e,i,g.roll||0),p.an=!1,bh(p.X,this.T,p.row*tn*Un*4,p.g),l=!0):(p.fr=!0,(!p.an||(this.fc+f)%3===0)&&(p.shape(i,p.X),bh(p.X,this.T,p.row*tn*Un*4,p.g),l=!0),p.an=!0),this.m.setMatrixAt(a,g.m);let S=x.col.sp;s.iD.setXYZW(a,g.cell[0],g.cell[1],g.cell[2],g.fade||0),s.iR.setXYZ(a,p.row,p.pg,p.pat*100+f%7),s.iC1.setXYZ(a,S[0][0],S[0][1],S[0][2]),s.iC2.setXYZ(a,S[1][0],S[1][1],S[1][2]),s.iC3.setXYZ(a,S[2][0],S[2][1],S[2][2]),a++}),this.m.count=a,this.sims=o,a){this.m.instanceMatrix.needsUpdate=!0;for(let f in s)s[f].isInstancedBufferAttribute&&(s[f].needsUpdate=!0)}l&&(this.tex.needsUpdate=!0);let c=0,[h,d,u]=this.V;for(let f of t){let m=n[f],x=m.spi;if(m.cd>170||(m.vis.fade||0)>.4)continue;h.fromArray(x.e1),d.fromArray(x.e2).sub(h);let p=d.length()||1;d.divideScalar(p),this.q.setFromUnitVectors(this.up,d),this.X.compose(h,this.q,this.one.set(1,p/rt.poleL,1)),this.X.premultiply(m.vis.m),this.p.setMatrixAt(c++,this.X)}this.p.count=c,this.p.instanceMatrix.needsUpdate=!0}free(){this.tex.dispose(),this.U.uLogo.value.dispose()}};function Dv(r){let t=document.createElement("canvas");if(t.width=1024,t.height=352,r){let i=t.getContext("2d");i.imageSmoothingQuality="high",i.drawImage(r,0,0,1024,352)}let e=new En(t);return e.colorSpace=Be,e.anisotropy=8,e.generateMipmaps=!0,e.minFilter=ri,e}function zv(r){let t=rt.poleL,e=[[0,0],[.018,0],[.022,.03],[.022,.11],[.036,.12],[.037,.5],[.037,t-.5],[.036,t-.12],[.022,t-.11],[.022,t-.03],[.018,t],[0,t]].map(a=>new Dt(a[0],a[1])),i=new ls(e,r?6:12),n=i.attributes.position.count,s=new Float32Array(n*3);for(let a=0;a<n;a++){let o=i.attributes.position.getY(a),l=o<.115||o>t-.115,c=Math.abs(o-.3)<.19||Math.abs(o-t+.3)<.19,h=l?[.55,.57,.6]:c?[.62,.02,.03]:[.018,.02,.024];s.set(h,a*3)}return i.setAttribute("color",new qe(s,3)),i}var xn=r=>{let t=String(r);return/[.e]/.test(t)?t:t+"."},Nv="vec3 rY(vec3 p,vec3 o,float a){p-=o;float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+o;} vec3 rN(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}",of=`attribute vec3 aC; attribute vec4 aM; attribute vec3 aU; attribute vec4 iA; attribute vec4 iD; attribute vec3 iC1,iC2,iC3; varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform float uT; ${Nv}
vec3 hP(vec3 p,out float a){ a=0.; float k=aM.w; if(k>.5&&k<1.5){a=-iA.x; return rY(p,vec3(0.,0.,${xn(rt.gooZ)}),a);} if(k>1.5&&k<2.5){a=iA.y; return rY(p,vec3(0.,0.,${xn(rt.stern+.1)}),a);} if(k>4.5&&k<5.5){a=-iA.z; return rY(p,vec3(0.,0.,${xn(rt.mastZ-.1)}),a);} if(k>6.5&&k<7.5){a=-iA.z; float u=aU.x; p.x+=(sin(u*7.-uT*9.+iA.w)*.07+sin(u*12.-uT*15.)*.03)*u; p.y-=u*u*.10; return rY(p,vec3(0.,0.,3.72),a);} return p; }`,bl=(r,t,e,i,n,s,a)=>{if(Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+e),i&&(r.vertexShader=r.vertexShader.replace("#include <beginnormal_vertex>",i)),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",n),s&&(r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+s)),a)for(let[o,l]of a)r.fragmentShader.includes(o)||console.warn("hiányzó árnyaló-részlet",o),r.fragmentShader=r.fragmentShader.replace(o,l)},lf=`attribute vec4 iS,iJ,iD; attribute vec3 iC1,iC2; varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; uniform float uT; varying float vFl;
vec3 dA(float a){return vec3(-sin(a),0.,cos(a));} vec3 nA(float a){return vec3(-cos(a),0.,-sin(a));}
float flut(float u,float v,float s,float w){ float t=uT*(5.5+w*.42); return sin(u*6.2-t+v*4.+s)*.62+sin(u*11.5-t*1.63+v*8.3+s*1.7)*.30+sin(u*19.-t*2.3-v*13.+s*2.9)*.13; }`,Uv=`vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,fl=iS.z,w=iS.w; float y=mix(${xn(rt.P0)},${xn(rt.P1)},v); float c=${xn(rt.E)}*((1.-pow(v,1.05))*.905+.095)+.44*sin(3.1416*pow(v,.9))*(1.-.1*v); float dn=smoothstep(.9,1.35,abs(iS.x));
  float a=iS.x+cs*(.10+.20*dn+.05*clamp(w*.08,0.,1.))*pow(v,1.35)*2.1; vec3 o=vec3(0.,y,${xn(rt.gooZ-0)}-.05*sin(3.1416*v)); float ft=mix(.22,1.,smoothstep(0.,.09,v)); float d=(.088+.052*sin(3.1416*v)+.02*dn)*clamp(w*.16,.25,1.)*(1.-.55*fl)*c*ft; float f=4.*u*(1.-u)*(1.+.46*(1.-2.*u));
  float bt=.012*w*.12*sin(uT*7.+v*11.)*pow(u,3.); float A=fl*pow(u,1.25)*(.34-.10*v)*ft+.006*u; vec3 p=o+dA(a)*(u*c*(1.-.05*fl))+nA(a)*(cs*d*f+A*flut(u,v,iJ.w,w)+bt*cs); p.y+=u*.05*(1.-v); return p; }`,Fv=`vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,h=iJ.y,dr=1.-h,pile=smoothstep(-.02,.14,dr-v)*step(.004,dr),fl=max(iJ.z,min(1.,dr*3.)),w=iS.w; vec3 T=vec3(${rt.jibTack.map(xn)}),H=vec3(${rt.jibHead.map(xn)}); float vv=max(0.,v-dr); vec3 o=mix(T,H,vv); float c=${xn(rt.J)}*(1.-v)*(1.-.035*sin(3.1416*v))+.05; float a=iJ.x*(1.-.7*min(1.,dr*2.))+cs*.30*pow(v,1.25)*(1.+fl*.4); vec3 n=nA(a); float d=(.105+.03*sin(3.1416*v))*clamp(w*.16,.25,1.)*(1.-.6*fl)*c; float f=4.*u*(1.-u)*(1.+.42*(1.-2.*u));
  float A=(fl*.42)*pow(u,1.1)*(1.-.35*v)+.006*u; o+=n*cs*.09*sin(3.1416*v)*(1.-min(1.,dr*2.)); vec3 p=o+dA(a)*(u*c)+n*(cs*d*f+A*flut(u,v,iJ.w+3.,w)); p.y+=u*.16*(1.-v); if(pile>0.){ float ph=v*31.+u*1.6,r=.085+.045*sin(u*9.+v*5.)+.05*(1.-u); vec3 b=vec3(-cs*.10+cos(ph)*r*1.35+.05*sin(u*13.+v*7.),1.035-u*.085+(sin(ph)*.5+.5)*r*1.5,-3.92+u*(2.30+.12*sin(v*17.))); p=mix(p,b,pile); } return p; }`,kv="vec3 transformed=pP;",cf="vec2 q0=uv; vec3 pP=sP(q0); float e=.012; vec3 du=sP(q0+vec2(e,0.))-sP(q0-vec2(e,0.)),dv=sP(q0+vec2(0.,e))-sP(q0-vec2(0.,e)); vec3 objectNormal=normalize(cross(du,dv)); vQ=q0; vC1=iC1; vC2=iC2; vDD=iD; vFl=iS.z;",uf=`
#ifdef SIMA
#define FADEOUT(k) diffuseColor.a=1.-k;
#else
#define FADEOUT(k) if(k>by4(gl_FragCoord.xy)) discard;
#endif
float by4(vec2 p){vec2 q=mod(floor(p),4.);float a=mod(q.x+q.y*2.,4.);return (mod(q.x*2.+q.y*3.+floor(a*.5),4.)*4.+mod(q.x+q.y*2.,4.)+.5)/16.;}`,Ov=uf+`varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; varying float vFl; uniform sampler2D uAtl; uniform float uTr,uNightK,uT; 
float ln(float x,float c,float w){float f=fwidth(x)+1e-5;return 1.-smoothstep(w,w+f*1.2,abs(x-c));}
vec4 dc(vec2 q,vec4 r,vec2 o,vec2 s){ vec2 t=(q-r.xy)/(r.zw-r.xy); if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return vec4(0.); if(!gl_FrontFacing) t.x=1.-t.x; return texture2D(uAtl,vDD.xy+(o+vec2(t.x,1.-t.y)*s)*vDD.z); }`,Bv=`FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y-q.x*.035,y,.0011)*.17; } for(int k=0;k<4;k++){ float y=.17+float(k)*.205; float len=.42+.10*float(k); float yy=q.y+q.x*.03; float in1=smoothstep(1.-len-.01,1.-len,q.x); shd-=ln(yy,y,.0042)*in1*.10; shd-=(ln(yy,y+.0055,.0008)+ln(yy,y-.0055,.0008))*in1*.20; } for(int k=0;k<3;k++){ float y=.34+float(k)*.22; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0011)*step(.04,q.x)*step(q.x,.93)*.55); }
 vec2 cr=q*vec2(1.,2.6); float pc=min(min(length(cr),length(cr-vec2(1.,0.))),length((q-vec2(.4,1.))*vec2(.6,3.2))); float rg=1.-smoothstep(.17,.172,pc); shd-=rg*.05+ln(pc,.172,.0016)*.16+ln(pc,.115,.0012)*rg*.12; shd-=(ln(q.x,.012,.004)+ln(q.x,.986,.003))*.14; cc=mix(cc,vC2,smoothstep(.862,.8635,q.y));
 vec4 nd=dc(q,vec4(.14,.545,.80,.645),vec2(0.,.28),vec2(.5,.22)); cc=mix(cc,nd.rgb,nd.a*.96); vec4 bd=dc(q,vec4(.20,.240,.70,.392),vec2(0.,.5),vec2(.5,.5)); cc=mix(cc,bd.rgb,bd.a*.97); vec4 hd=dc(q,vec4(.10,.100,.84,.152),vec2(0.,.0),vec2(1.,.20)); cc=mix(cc,mix(hd.rgb,vC2,1.),hd.a*.95); diffuseColor.rgb=cc*shd;`,Hv="FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y+q.x*.05,y,.0013)*.15; } for(int k=0;k<2;k++){ float y=.33+float(k)*.27; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0012)*step(.06,q.x)*step(q.x,.9)*.5); } vec2 cr=q*vec2(1.,2.6); float pc=min(length(cr),length(cr-vec2(1.,0.))); float rg=1.-smoothstep(.2,.202,pc); shd-=rg*.05+ln(pc,.202,.0016)*.15; shd-=(ln(q.x,.012,.005)+ln(q.x,.985,.004))*.12; /* áramlásjelző szálak: simán hátrafelé, élesedéskor felkapja őket a szél */ for(int k=0;k<3;k++){ float fk=float(k),x=(q.x-.15)/.14; if(x>0.&&x<1.){ float up=vFl*(1.5+.7*sin(uT*8.5+fk*2.1))+.10*sin(uT*7.+fk*1.9+x*4.)*x; float yy=.27+fk*.19+x*.034*up-x*.004; cc=mix(cc,gl_FrontFacing?vec3(.72,.03,.03):vec3(.02,.42,.10),ln(q.y,yy,.0013)); } } diffuseColor.rgb=cc*shd;",Vv=`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 Ld=directionalLights[0].direction; float tl=max(dot(-normal,Ld),0.); float sT=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 { DirectionalLightShadow ds=directionalLightShadows[0]; vec4 sc=vDirectionalShadowCoord[0]; sc.z-=.0024*sc.w; sT=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,sc):1.; }
#endif
 vec3 tc=diffuseColor.rgb; tc=tc*mix(vec3(1.),tc,.45); reflectedLight.directDiffuse+=tc*directionalLights[0].color*(.75*tl+.10)*uTr*sT*.3183; }
#endif
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.86,.66)*uNightK*mix(.085,.018,vQ.y);`;function hf(r,t,e){let i=r==="main"?Uv:Fv,n=r==="main"?Bv:Hv,s=new mi({roughness:.72,metalness:0,side:De,envMapIntensity:.8});e&&(s.alphaToCoverage=!0,s.defines={...s.defines,SIMA:1}),s.onBeforeCompile=o=>bl(o,t,lf+i,r==="main"?cf:cf.replace("vFl=iS.z","vFl=iJ.z"),kv,Ov,[["#include <color_fragment>",`#include <color_fragment>
`+n],["#include <lights_fragment_end>",Vv]]),s.customProgramCacheKey=()=>"sail-"+r;let a=new Rn({side:De});return a.onBeforeCompile=o=>bl(o,t,lf+i,null,"vQ=uv;vC1=iC1;vC2=iC2;vDD=iD;vFl=iS.z; vec3 transformed=sP(uv);"),a.customProgramCacheKey=()=>"sail-d-"+r,[s,a]}function Gv(r,t){let e=new mi({roughness:.4,metalness:0,envMapIntensity:1});t&&(e.alphaToCoverage=!0,e.defines={...e.defines,SIMA:1}),e.onBeforeCompile=n=>bl(n,r,of,"float hA; vec3 hp=hP(position,hA); vec3 objectNormal=rN(normal,hA); vL=position; vM=aM; vU=aU; vC=aM.z>.5&&aM.z<1.5||aM.z>5.5&&aM.z<6.5?iC1:aC; vC2=iC2; vC3=iC3; vD=iD;","vec3 transformed=hp;",`varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform sampler2D uAtl; uniform float uNightK; ${uf} float bnd(float x,float a,float b){float f=fwidth(x)+1e-5;return smoothstep(a-f,a+f,x)*(1.-smoothstep(b-f,b+f,x));}`,[["#include <color_fragment>",`#include <color_fragment>
      FADEOUT(vD.w) vec3 cc=vC; float z=floor(vM.z+.5); float em=0.; if(z==1.&&vL.y<.34){ cc=mix(cc,vC2,bnd(vL.y,.105,.172)); cc=mix(cc,vC3,bnd(vL.y,.192,.216)); cc=mix(vec3(.03,.045,.08),cc,smoothstep(.018,.030,vL.y)); }
      if(z==5.){ float dd=length(vViewPosition); float gr=sin(vL.x*260.)*sin(vL.z*260.); cc=vec3(.50,.52,.545)*(1.+gr*.10*(1.-smoothstep(3.,14.,dd))); }
      if(z==6.){ vec4 t=texture2D(uAtl,vD.xy+vec2(vU.x,(1.-vU.y)*.20)*vD.z); cc=mix(cc,t.rgb,t.a); if(vL.y<.34) cc=mix(cc,vC,0.); }
      if(z==7.){ cc=vec3(.01,.02,.03); em=.55*step(.5,fract(vL.y*31.+.1))*step(.25,fract(vL.x*24.)); }
      diffuseColor.rgb=cc;`],["#include <roughnessmap_fragment>","float roughnessFactor=vM.x;"],["#include <metalnessmap_fragment>","float metalnessFactor=vM.y;"],["#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.25,.9,1.)*em*(.25+uNightK);`]]),e.customProgramCacheKey=()=>"hajotest";let i=new Rn;return i.onBeforeCompile=n=>bl(n,r,of,null,"float hA; vec3 transformed=hP(position,hA); vL=position;vM=aM;vU=aU;vC=aC;vC2=iC2;vC3=iC3;vD=iD;"),i.customProgramCacheKey=()=>"hajotest-d",[e,i]}function df(r,t,e){let i=e?2048:1024,n=i/4,s=document.createElement("canvas");s.width=s.height=i;let a=s.getContext("2d"),o="Manrope, 'Arial Black', Arial, sans-serif",l=(h,d,u,f)=>{do a.font=`${f} ${u}px ${o}`,u-=1;while(a.measureText(h).width>d&&u>8)};r.forEach((h,d)=>{let u=d%4*n,f=(d>>2)*n,m=n/512,x=_=>{let w=parseInt(_.slice(1),16);return(w>>16)*.3+(w>>8&255)*.59+(w&255)*.11},p=x(h.hull)>140?h.s1&&x(h.s1)<150?h.s1:"#12295c":"#ffffff";if(a.textAlign="center",a.textBaseline="middle",h.logo){let _=h.logo,w=92*m,b=w*_.width/_.height;a.drawImage(_,u+n/2-Math.min(b,490*m)/2,f+5*m,Math.min(b,490*m),Math.min(w,490*m*_.height/_.width))}else a.fillStyle=p,l(h.n,480*m,78*m,"italic 900"),a.fillText(h.n,u+n/2,f+53*m);a.fillStyle=h.numc||(x(h.main)>140?"#14233f":"#ffffff"),l(h.num,244*m,104*m,"900"),a.fillText(h.num,u+n/4,f+202*m);let g=u+128*m,y=f+384*m,S=116*m;h.face?(a.save(),a.beginPath(),a.arc(g,y,S,0,7),a.clip(),a.drawImage(h.face,g-S,y-S,S*2,S*2),a.restore(),a.lineWidth=11*m,a.strokeStyle="#ffffff",a.beginPath(),a.arc(g,y,S-5*m,0,7),a.stroke()):h.me||Wv(a,g,y,S*.92,h,d)});let c=new En(s);return c.colorSpace=Be,c.anisotropy=8,c.generateMipmaps=!0,c.minFilter=ri,c.flipY=!1,c}function Wv(r,t,e,i,n,s){r.save(),r.translate(t,e),r.fillStyle=n.mb,r.strokeStyle=n.mb,r.lineWidth=i*.13,r.lineCap="round",r.lineJoin="round";let a=o=>{r.beginPath(),o.forEach((l,c)=>c?r.lineTo(l[0]*i,l[1]*i):r.moveTo(l[0]*i,l[1]*i))};switch(s%8){case 0:a([[0,-1],[.24,-.3],[.95,-.3],[.38,.14],[.59,.85],[0,.42],[-.59,.85],[-.38,.14],[-.95,-.3],[-.24,-.3]]),r.closePath(),r.fill();break;case 1:r.beginPath(),r.moveTo(-i,-i*.1),r.quadraticCurveTo(-i*.4,-i*.8,0,0),r.quadraticCurveTo(i*.4,-i*.8,i,-i*.1),r.quadraticCurveTo(i*.4,-i*.3,0,i*.45),r.quadraticCurveTo(-i*.4,-i*.3,-i,-i*.1),r.fill();break;case 2:for(let o=0;o<3;o++){r.beginPath();for(let l=0;l<=20;l++){let c=(-1+l/10)*i,h=(o*.5-.5)*i+Math.sin(l/20*me*1.5)*i*.16;l?r.lineTo(c,h):r.moveTo(c,h)}r.stroke()}break;case 3:a([[0,-1],[.8,0],[0,1],[-.8,0]]),r.closePath(),r.fill();break;case 4:a([[.15,-1],[-.55,.12],[-.05,.12],[-.2,1],[.6,-.25],[.08,-.25]]),r.closePath(),r.fill();break;case 5:r.beginPath(),r.arc(0,0,i*.8,0,7),r.stroke(),r.beginPath(),r.arc(0,0,i*.36,0,7),r.fill();break;case 6:a([[-.1,-1],[-.1,.7],[-.9,.7]]),r.closePath(),r.fill(),a([[.08,-.8],[.85,.7],[.08,.7]]),r.closePath(),r.fill();break;default:r.beginPath();for(let o=0;o<8;o++){let l=o/8*me;r.moveTo(Math.cos(l)*i*.5,Math.sin(l)*i*.5),r.lineTo(Math.cos(l)*i,Math.sin(l)*i)}r.stroke(),r.beginPath(),r.arc(0,0,i*.42,0,7),r.fill()}r.restore()}var vs=r=>Vi.col(r),Ml=class{constructor(t,e,i){this.E=t,this.b=e;let n=this.N=e.length,s=t.Q;this.g=new ei,this.U={uT:{value:0},uAtl:{value:null},uTr:{value:.85},uNightK:{value:0}},this.setAtlas(i&&i.atlas),this.nNear=s.near;let a=xh(!1),o=xh(!0);this.triHi=a.userData.tris,this.triLo=o.userData.tris;let[l,c]=Gv(this.U,s.msaa>1),h=(S,_,w,b,v)=>{let M=S;v.forEach(([A,L])=>M.setAttribute(A,new ni(new Float32Array(b*L),L).setUsage(Oi)));let R=new Si(M,_,b);return R.customDepthMaterial=w,R.frustumCulled=!1,R.castShadow=R.receiveShadow=!!s.shadow,R.instanceMatrix.setUsage(Oi),this.g.add(R),R},d=[["iA",4],["iD",4],["iC1",3],["iC2",3],["iC3",3]],u=[["iS",4],["iJ",4],["iD",4],["iC1",3],["iC2",3]];this.hi=h(a,l,c,n,d),this.lo=h(o,l,c,n,d),this.lo.castShadow=!1;let f=(S,_)=>{let w=new wi(1,1,S,_);return w.translate(.5,.5,0),w},m=s.lite,[x,p]=hf("main",this.U,s.msaa>1),[g,y]=hf("jib",this.U,s.msaa>1);this.main=h(f(m?12:20,m?18:30),x,p,n,u),this.jib=h(f(m?9:14,m?14:24),g,y,n,u);{let S=new Vi,_=.79,w=.8;S.quad([-w,_,3.96],[w,_,3.96],[w,_+.02,.5],[-w,_+.02,.5]),S.quad([-.42,.04,3.948],[.42,.04,3.948],[.74,.22,3.948],[-.74,.22,3.948]),S.quad([-.74,.22,3.948],[.74,.22,3.948],[w,_,3.948],[-w,_,3.948]),this.lid=new Si(S.build(),new Hs({colorWrite:!1}),n),this.lid.frustumCulled=!1,this.lid.renderOrder=-15,this.g.add(this.lid),t.hideRefl.push(this.lid)}this.rp=new yl(t,e,m?2:6),this.g.add(this.rp.m),this.spn=null;for(let S of[this.hi,this.lo,this.main,this.jib])S.renderOrder=-20;this.M=new jt,this.q=new Xe,this.e=new Li(0,0,0,"YXZ"),this.v=new F,this.s1=new F(1,1,1),this.wv={},e.forEach((S,_)=>{let w=S.look;S.col={h:vs(w.hull),s1:vs(w.s1),s2:vs(w.s2),main:vs(w.main),mb:vs(w.mb),jib:vs(w.jib),sp:w.spin.map(vs)},S.vis=Object.assign({cs:S.side,fl:0,jf:0,ja:.2,jh:1,y:0,pitch:0,roll:0,seed:_*2.37,k:0,m:new jt,cell:[_%4/4,(_>>2)/4,.25,0]},{})}),this.spn=new _l(t,e,this.U,s.sims,i&&i.logo),this.g.add(this.spn.g)}setAtlas(t){t&&(this.U.uAtl.value&&this.U.uAtl.value.dispose(),this.U.uAtl.value=t)}anim(t,e,i){let n=t.vis,s=Math.abs(t.awa)/ut,a=this.E.water,o=t.side;n.cs=xi(n.cs,o,e*(Math.abs(n.cs)<.55?2:3.4));let l=1-Math.abs(n.cs),c=K((29-s)/13,0,1)+t.ease*.85+l*.9;n.fl=Ee(n.fl,K(c,0,1),6,e),n.jf=Ee(n.jf,K((28-s)/11,0,1)+t.ease*.8+l*.9+(s>120?.35:0),6,e);let h=K((s-19)*.78,8,58)*ut+t.ease*20*ut;n.ja=Ee(n.ja,t.side*h,4.2,e),n.jh=xi(n.jh,t.spT>.5||t.spi&&t.spi.h>.5?0:1,e*.8);let d=this.wv,u=Math.sin(t.h),f=-Math.cos(t.h),m=a.h(t.x+u*2.6,t.z+f*2.6,i),x=a.h(t.x-u*2.6,t.z-f*2.6,i),p=a.h(t.x+f*-1.1,t.z+u*1.1,i),g=a.h(t.x-f*-1.1,t.z-u*1.1,i),y=(m+x+p+g)/4,S=qt(6.5,11,t.v),_=Math.sin(n.roll||0)**2;n.y=Ee(n.y,y*.88-.035+_*.7+S*.055,7,e),n.pitch=Ee(n.pitch,Math.atan2(m-x,5.2)*.82-_*.105-.004+S*.016-.008*K(t.sp,0,1),6,e),n.roll=Ee(n.roll,-t.heel+Math.atan2(g-p,2.2)*.35+(t.sp>.7?Math.sin(i*1.35+n.seed)*.05:0),5,e)}update(t,e,i){let n=this.b,s=this.U;s.uT.value=e,s.uNightK.value=this.E.sky.st.night||0;let a=i.position,o=n.map((u,f)=>(this.anim(u,t,e),u.cd=Math.hypot(u.x-a.x,u.z-a.z,a.y-2),f)).sort((u,f)=>n[u].cd-n[f].cd),l=0,c=0,h=(u,f,m)=>{u.array[f*3]=m[0],u.array[f*3+1]=m[1],u.array[f*3+2]=m[2]},d=(u,f,m,x,p,g)=>{u.array[f*4]=m,u.array[f*4+1]=x,u.array[f*4+2]=p,u.array[f*4+3]=g};o.forEach((u,f)=>{let m=n[u],x=m.vis,p=m.col;this.e.set(x.pitch,-m.h,x.roll),this.q.setFromEuler(this.e),this.v.set(m.x,x.y,m.z),this.M.compose(this.v,this.q,this.s1),x.m.copy(this.M),this.lid.setMatrixAt(f,this.M);let g=f<this.nNear&&m.cd<95,y=g?this.hi:this.lo,S=g?l++:c++,_=y.geometry.attributes;y.setMatrixAt(S,this.M),d(_.iA,S,m.boom,m.rud*.52,m.awa,x.seed),d(_.iD,S,x.cell[0],x.cell[1],x.cell[2],x.fade||0),h(_.iC1,S,p.h),h(_.iC2,S,p.s1),h(_.iC3,S,p.s2);for(let w of[this.main,this.jib]){let b=w.geometry.attributes;w.setMatrixAt(f,this.M),d(b.iS,f,m.boom,x.cs,x.fl,m.aws),d(b.iJ,f,x.ja,x.jh,K(x.jf,0,1),x.seed),d(b.iD,f,x.cell[0],x.cell[1],x.cell[2],x.fade||0),h(b.iC1,f,w===this.main?p.main:p.jib),h(b.iC2,f,p.mb)}}),this.spn.update(o,t,e),this.rp.update(o,e),this.hi.count=l,this.lo.count=c,this.main.count=this.jib.count=n.length,this.ndraw=[l,c],this.lid.instanceMatrix.needsUpdate=!0;for(let u of[this.hi,this.lo,this.main,this.jib]){u.instanceMatrix.needsUpdate=!0;let f=u.geometry.attributes;for(let m in f)f[m].isInstancedBufferAttribute&&(f[m].needsUpdate=!0)}}free(){this.spn.free(),this.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose(),t.customDepthMaterial&&t.customDepthMaterial.dispose(),t.dispose&&t.dispose()}),this.U.uAtl.value&&this.U.uAtl.value.dispose()}};var or=34,ff=.32,Sl=class{constructor(t,e){this.E=t,this.b=e;let i=e.length,n=or+1;this.H=e.map(d=>({p:[],t:0,x:d.x,z:d.z}));let s=i*3*n*2;this.pos=new Float32Array(s*3),this.at=new Float32Array(s*4),this.dir=new Float32Array(s*2);let a=[];for(let d=0;d<i*3;d++)for(let u=0;u<or;u++){let f=(d*n+u)*2;a.push(f,f+1,f+2,f+1,f+3,f+2)}let o=this.g=new Fe;o.setAttribute("position",new qe(this.pos,3).setUsage(Oi)),o.setAttribute("aK",new qe(this.at,4).setUsage(Oi)),o.setAttribute("aN",new qe(this.dir,2).setUsage(Oi)),o.setIndex(a),this.m=new ve({transparent:!0,depthTest:!1,depthWrite:!1,side:De,blending:ds,blendSrc:Ri,blendDst:Ri,blendSrcAlpha:Ri,blendDstAlpha:Ri,vertexShader:"attribute vec4 aK; attribute vec2 aN; varying vec4 vK; varying vec2 vN; void main(){vK=aK;vN=aN;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec4 vK; varying vec2 vN; void main(){ float s=vK.x,a=vK.y,k=vK.z,ty=vK.w; float e=1.-s*s; vec4 o=vec4(0.);
        if(ty<.5){ float f=exp(-a*5.2)*k; float cr=exp(-pow((s-.15)*2.6,2.)); o.r=cr*f*1.05*(1.-smoothstep(0.,.16,abs(s-.15)-.30)); float sl=-(s-.15)*exp(-pow((s-.15)*2.1,2.))*k*(1.-a)*exp(-a*1.7)*.62; o.ba=vN*sl; }
        else { float f=k*exp(-a*3.1); o.r=e*f*(.95-.35*abs(s))*smoothstep(0.,.02,a+.02); o.g=pow(e,.7)*k*pow(1.-a,1.4)*.95; float rp=sin(s*7.)*e*k*(1.-a)*.05; o.ba=vN*rp; }
        gl_FragColor=o; }`}),this.mesh=new pe(o,this.m),this.mesh.frustumCulled=!1,t.wsc.add(this.mesh);let l=new wi(1,1);l.rotateX(-Math.PI/2),this.nk=i+14,l.setAttribute("aE",new ni(new Float32Array(this.nk*4),4)),this.hm=new ve({transparent:!0,depthTest:!1,depthWrite:!1,side:De,blending:ds,blendSrc:Ri,blendDst:Ri,blendSrcAlpha:Ri,blendDstAlpha:Ri,vertexShader:"attribute vec4 aE; varying vec2 vU; varying vec4 vE; void main(){vU=uv*2.-1.;vE=aE;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; varying vec4 vE; void main(){ vec2 u=vU; float k=vE.x; float r; if(vE.z<.5){ float bw=mix(1.,.28,smoothstep(-.1,1.,u.y)); r=length(vec2(u.x/(bw*.52+.0),u.y/.86)); } else r=length(u)/.62; float ring=smoothstep(1.32,1.02,r)*smoothstep(.55,.98,r); float f=ring*k*(vE.z<.5?mix(.45,1.35,smoothstep(-.2,.95,u.y)):1.); gl_FragColor=vec4(f,ring*.15,0.,0.); }"}),this.hull=new Si(l,this.hm,this.nk),this.hull.frustumCulled=!1,t.wsc.add(this.hull),this.M=new jt,this.Q=new Xe,this.up=new F(0,1,0),this.v1=new F,this.v2=new F;let c=this.np=t.Q.lite?160:420,h=new cs;h.setAttribute("position",new ce([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]),this.pa=new ni(new Float32Array(c*4),4),this.pb=new ni(new Float32Array(c*4),4),h.setAttribute("aA",this.pa),h.setAttribute("aB",this.pb),h.instanceCount=c,this.sm=new ve({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uC:{value:new F(1,1,1)}},vertexShader:"attribute vec4 aA,aB; uniform float uT; varying vec2 vU; varying float vA; void main(){ float t=uT-aA.w,l=aB.w; float k=t/l; if(t<0.||k>1.){gl_Position=vec4(2.,2.,2.,1.);vU=vec2(0.);vA=0.;return;} vec3 p=aA.xyz+aB.xyz*t+vec3(0.,-4.9*t*t,0.); vec4 v=viewMatrix*vec4(p,1.); float s=(.028+.11*k)*(.7+.6*fract(aA.w*7.31)); v.xy+=position.xy*s; vU=position.xy; vA=(1.-k)*.62*smoothstep(0.,.08,k); gl_Position=projectionMatrix*v; }",fragmentShader:"varying vec2 vU; varying float vA; uniform vec3 uC; void main(){ float r=dot(vU,vU); if(r>1.) discard; gl_FragColor=vec4(uC,(1.-r)*vA); }"}),this.sp=new pe(h,this.sm),this.sp.frustumCulled=!1,this.sp.renderOrder=30,t.sc.add(this.sp),t.hideRefl.push(this.sp),this.pi=0}spray(t,e,i,n,s,a,o,l){let c=this.pi=(this.pi+1)%this.np;this.pa.array.set([t,e,i,o],c*4),this.pb.array.set([n,s,a,l],c*4),this.pd=!0}reset(){this.H.forEach((t,e)=>{t.p.length=0,t.t=0})}put(t,e,i,n,s,a,o,l,c){let h=this.pos,d=this.at;h[t*3]=e,h[t*3+1]=0,h[t*3+2]=i,d[t*4]=n,d[t*4+1]=s,d[t*4+2]=a,d[t*4+3]=o,this.dir[t*2]=l,this.dir[t*2+1]=c}update(t,e,i,n){let s=or+1,a=this.E.sky.st;this.b.forEach((c,h)=>{let d=this.H[h];d.t+=t,(!d.p.length||Math.hypot(c.x-d.p[0].x,c.z-d.p[0].z)>30)&&(d.p=[{x:c.x,z:c.z,h:c.h,v:c.v,t:e}]),d.t>ff&&(d.t=0,d.p.unshift({x:c.x,z:c.z,h:c.h,v:Math.max(0,c.v),t:e}),d.p.length>or&&(d.p.length=or));let u=d.p,f=u.length,m=Math.cos(.62);for(let g=0;g<s;g++){let y,S,_,w,b;if(g===0)y=c.x,S=c.z,_=c.h,w=Math.max(0,c.v),b=e;else{let Rt=u[g-1<f?g-1:f-1];y=Rt.x,S=Rt.z,_=Rt.h,w=Rt.v,b=Rt.t}let v=e-b,M=K(v/(or*ff),0,1),R=Math.sin(_),A=-Math.cos(_),L=-A,C=R,P=K((w-.8)/7,0,1.15),z=.35+v*(.62+w*.13),k=.55+v*.3,H=y+R*3.7,B=S+A*3.7;for(let Rt=0;Rt<2;Rt++){let j=Rt?1:-1,pt=L*j*m,Mt=C*j*m,Pt=((h*3+Rt)*s+g)*2;this.put(Pt,H+L*j*(z-k),B+C*j*(z-k),-1,M,P,0,pt,Mt),this.put(Pt+1,H+L*j*(z+k),B+C*j*(z+k),1,M,P,0,pt,Mt)}let q=.95+v*.14,W=P*.95,Z=y-R*3.2,at=S-A*3.2,ft=((h*3+2)*s+g)*2;this.put(ft,Z-L*q,at-C*q,-1,M,W,1,L,C),this.put(ft+1,Z+L*q,at+C*q,1,M,W,1,L,C)}let x=g=>K((g-.8)/7,0,1.15);this.Q.setFromAxisAngle(this.up,-c.h),this.M.compose(this.v1.set(c.x,0,c.z),this.Q,this.v2.set(5.6,1,10.4)),this.hull.setMatrixAt(h,this.M);let p=this.hull.geometry.attributes.aE.array;if(p[h*4]=.16+x(c.v)*.62,p[h*4+2]=0,c.cd<70&&c.v>3.6&&c.vis){let g=(c.v-3.4)*.5+Math.max(0,c.vis.pitch*-14);for(c._sp=(c._sp||0)+t*g*(this.E.Q.lite?5:14);c._sp>1;){c._sp--;let y=Math.random()<.5+c.side*.12?-1:1,S=Math.sin(c.h),_=-Math.cos(c.h),w=Math.cos(c.h),b=Math.sin(c.h),v=3.6-Math.random()*1.2,M=.3+Math.random()*.25,R=1.1+Math.random()*1.5;this.spray(c.x+S*v+w*y*M,.1+Math.random()*.15,c.z+_*v+b*y*M,w*y*R+S*c.v*.55,1.1+Math.random()*(1.1+c.v*.12),b*y*R+_*c.v*.55,e,.45+Math.random()*.5)}}});let o=this.b.length;(i||[]).forEach(c=>{if(o>=this.nk)return;let h=c.k==="kerulo"?4.2:2.4;this.M.makeScale(h,1,h),this.M.setPosition(c.x,0,c.z),this.hull.setMatrixAt(o,this.M);let d=this.hull.geometry.attributes.aE.array;d[o*4]=.34+K(c.hit||0,0,1)*.6,d[o*4+2]=1,o++}),this.hull.count=o,this.hull.instanceMatrix.needsUpdate=!0,this.hull.geometry.attributes.aE.needsUpdate=!0;for(let c of["position","aK","aN"])this.g.attributes[c].needsUpdate=!0;this.sm.uniforms.uT.value=e;let l=.42+.5*Math.min(1,a.sunI/3);this.sm.uniforms.uC.value.set(a.amb[0]*.8+a.sun[0]*a.sunI*.22,a.amb[1]*.8+a.sun[1]*a.sunI*.22,a.amb[2]*.8+a.sun[2]*a.sunI*.22),this.pd&&(this.pa.needsUpdate=this.pb.needsUpdate=!0,this.pd=!1)}free(){[this.g,this.hull.geometry,this.sp.geometry].forEach(t=>t.dispose()),[this.m,this.hm,this.sm].forEach(t=>t.dispose())}};var mf=(r,t,e)=>{let i=document.createElement("canvas");i.width=r,i.height=t,e(i.getContext("2d"),r,t);let n=new En(i);return n.colorSpace=Be,n.anisotropy=8,n.wrapS=Fi,n},$v={kerulo:["#ff5a12","#ffffff","#0f2350"],rajt:["#ffd21a","#ffffff","#0f2350"],cel:["#1552c8","#ffffff","#ffffff"],kapu:["#ff5a12","#ffffff","#0f2350"]};function qv(r,t){let e=$v[r];return mf(1024,512,(i,n,s)=>{i.fillStyle=e[0],i.fillRect(0,0,n,s);let a=s*.3,o=s*.72;if(i.fillStyle=e[1],i.fillRect(0,a,n,o-a),i.fillStyle="rgba(20,30,60,.9)",i.fillRect(0,a-4,n,4),i.fillRect(0,o,n,4),r==="cel"){let l=(o-a)/4;for(let c=0;c<n/l;c++)for(let h=0;h<4;h++)i.fillStyle=(c+h)%2?"#ffffff":"#1552c8",i.fillRect(c*l,a+h*l,l+.5,l+.5)}else for(let l=0;l<4;l++){let c=(l+.5)*n/4;i.textAlign="center",i.textBaseline="middle",t&&(i.fillStyle=e[2],i.font="900 215px Manrope, 'Arial Black', Arial, sans-serif",i.fillText(t,c,(a+o)/2+10))}i.fillStyle="rgba(255,255,255,.55)";for(let l=0;l<4;l++)i.fillRect(l*n/4-7,0,14,a-4);i.fillStyle="rgba(0,0,0,.16)";for(let l=0;l<8;l++)i.fillRect(l*n/8-1.5,0,3,a-4),i.fillRect(l*n/8-1.5,o+4,3,s);i.fillStyle="rgba(255,255,255,.85)";for(let l=0;l<n;l+=13)i.fillRect(l,a-13,7,2.5),i.fillRect(l,o+11,7,2.5)})}function pf(r,t){let e=[];for(let s=0;s<=26;s++){let a=s/26,o=a*t,l=Math.min(a,1-a)/.2,c=r*(l<1?Math.sqrt(1-(1-l)*(1-l)):1)*(1+.028*Math.cos((a-.5)*me*3));e.push(new Dt(Math.max(.001,c),o))}return new ls(e,40)}var wl=class{constructor(t,e){this.E=t,this.race=e,this.g=new ei,this.list=[];let i=t.Q,n=this.bg=pf(.92,2.35),s=this.sg=pf(.55,1.5),a=new Vi;a.color("#c9cdd1",.2,1);for(let l=0;l<4;l++){let c=l/4*me+.39;a.color("#1c2b52",.8),a.box(Math.cos(c)*.93,.62,Math.sin(c)*.93,.05,.5,.12,.01,[0,-c,0]),a.color("#c9cdd1",.2,1);let h=[];for(let d=0;d<=12;d++){let u=d/12*me;h.push([Math.cos(c)*(.98+.055*Math.cos(u)),.5+.055*Math.sin(u),Math.sin(c)*(.98+.055*Math.cos(u))])}a.tube(h,.011,6,{caps:!1})}a.color("#e9ecef",.5),a.cyl([.3,2.3,.1],[.3,2.37,.1],.055,.05,10),a.color("#2b3138",.5),a.cyl([0,2.3,0],[0,2.46,0],.07,.06,12),this.rg=a.build(),this.rm=new mi({vertexColors:!1}),this.rm.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aC;attribute vec4 aM;varying vec3 vC;varying vec2 vRM;`).replace("#include <begin_vertex>","vec3 transformed=position;vC=aC;vRM=aM.xy;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;varying vec2 vRM;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vRM.y;")};let o=(l,c,h)=>{let d=new ei,u=c==="kerulo",f=qv(c,h),m=new mi({map:f,roughness:.34,envMapIntensity:.9,emissiveMap:f,emissive:new Kt(0,0,0)}),x=new pe(u?n:s,m);if(x.castShadow=x.receiveShadow=!!i.shadow,d.add(x),u){let p=new pe(this.rg,this.rm);p.castShadow=!!i.shadow,d.add(p)}this.g.add(d),this.list.push({m:l,G:d,kind:c,n:h,mat:m,s:Math.random()*9,big:u})};e.marks.forEach(l=>o(l,"kerulo",l.n)),e.sm.forEach(l=>o(l,l.k==="rajt"?"rajt":"cel","")),this.flags(),this.rcBoat(),this.arc(),this.lights()}flags(){let t=mf(1024,256,a=>{let o=(c,h)=>{a.save(),a.translate(c%8*128,(c>>3)*128),a.beginPath(),a.rect(0,0,128,128),a.clip(),h(),a.restore()},l=(c,h,d,u,f)=>{a.fillStyle=c,a.fillRect(h,d,u,f)};o(0,()=>{l("#cd2a3e",0,0,128,43),l("#ffffff",0,43,128,42),l("#436f4d",0,85,128,43)}),o(1,()=>l("#ff6a13",0,0,128,128)),o(2,()=>{l("#12378f",0,0,128,128),l("#ffffff",40,40,48,48)}),o(3,()=>{l("#ffffff",0,0,128,128),a.strokeStyle="#12378f",a.lineWidth=30,a.beginPath(),a.moveTo(64,0),a.lineTo(64,128),a.moveTo(0,64),a.lineTo(128,64),a.stroke()}),o(4,()=>{for(let c=0;c<6;c++)for(let h=0;h<6;h++)l((c+h)%2?"#ffffff":"#1552c8",c*21.4,h*21.4,22,22)}),o(5,()=>{l("#ffffff",0,0,128,128),l("#c8141f",0,0,128,26),l("#12295c",0,102,128,26),a.fillStyle="#12295c",a.font="italic 900 44px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("Z",64,66)}),o(6,()=>{l("#12378f",0,0,128,128),a.fillStyle="#ffffff",a.font="900 60px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("RC",64,68)}),o(7,()=>{l("#ffd21a",0,0,128,128),l("#111111",0,0,64,128)}),o(8,()=>l("#1450c8",0,0,128,128))}),e=this.nf=18,i=new wi(1,1,14,6);i.translate(.5,-.5,0),i.setAttribute("aF",new ni(new Float32Array(e*4),4));let n=this.fu={uT:{value:0},uFl:{value:t}},s=this.fm=new mi({roughness:.8,side:De});s.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aF; uniform float uT; varying vec2 vQ; varying float vI; vec3 fp(vec2 q){float u=max(q.x,0.),v=q.y;float w=sin(u*8.-uT*(7.+aF.z)+v*1.7+aF.y)*.10+sin(u*15.-uT*13.+aF.y*2.)*.035;return vec3(u*(1.-.06*u),v-u*u*.10*(1.-aF.w*.8),w*pow(u,.8));}`).replace("#include <beginnormal_vertex>","vec2 q0=position.xy; vec3 a1=fp(q0+vec2(.02,0.))-fp(q0-vec2(.02,0.)); vec3 objectNormal=normalize(vec3(-a1.z,0.,a1.x)); vQ=uv; vI=aF.x;").replace("#include <begin_vertex>","vec3 transformed=fp(q0);"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uFl; varying vec2 vQ; varying float vI;`).replace("#include <color_fragment>","float fi=floor(vI+.5); vec4 ft=texture2D(uFl,vec2((mod(fi,8.)+clamp(vQ.x,.02,.98))/8.,1.-(floor(fi/8.)+1.-clamp(vQ.y,.02,.98))*.5)); diffuseColor.rgb=ft.rgb;")},this.fl=new Si(i,s,e),this.fl.frustumCulled=!1,this.fl.count=0,this.g.add(this.fl),this.FL=[]}addFlag(t){let e=Object.assign({x:0,y:2,z:0,w:.9,h:.6,i:0,on:1,k:1,s:this.FL.length*1.7},t);return this.FL.push(e),e}rcBoat(){let t=new Vi,e=(x,p)=>{for(let g=1;g<x.length;g++)if(p<=x[g][0]){let y=x[g-1],S=x[g],_=(p-y[0])/(S[0]-y[0]),w=_*_*(3-2*_);return Y(y[1],S[1],Y(_,w,.5))}return x[x.length-1][1]},i=[[0,1.55],[.3,1.78],[.6,1.7],[.8,1.25],[.93,.6],[1,.05]],n=[[0,1.05],[.45,1.12],[1,1.85]],s=[[0,-.35],[.6,-.45],[.9,-.2],[1,.25]],a=x=>Y(5.3,-5.7,x),o=(x,p,g)=>{let y=e(i,x),S=e(n,x),_=e(s,x),w=qt(.5,1,x),b=p*Math.PI/2;return[g*y*Math.pow(Math.sin(b),Y(.55,1.35,w)),Y(_,S,1-Math.pow(Math.cos(b),Y(.85,1.25,w))),a(x)+Math.pow(x,7)*.9*(1-p)]};for(let x of[1,-1]){t.color("#f7f8f9",.18),t.grid((y,S)=>o(y,S,x),40,14,{flip:x<0}),t.color("#12295c",.25);let p=[],g=[];for(let y=0;y<=30;y++){let S=y/30,_=o(S,.8,x),w=o(S,.985,x);p.push([_[0]+x*.012,_[1],_[2]]),g.push([w[0]+x*.01,w[1]+.03,w[2]])}t.tube(p,.055,6,{sy:.9}),t.color("#e9ebed",.3),t.tube(g,.06,8)}{let x=[];for(let p=0;p<=12;p++)x.push(o(0,p/12,1));t.color("#f7f8f9",.2),t.fan([...x.map(p=>[p[0],p[1],p[2]]),...x.slice().reverse().map(p=>[-p[0],p[1],p[2]])],[0,0,1])}t.color("#b98a55",.62),t.grid((x,p)=>{let g=p,y=e(i,g)-.06,S=Y(-y,y,x);return[S,e(n,g)-.01+.03*(1-(S/Math.max(.1,y))**2),a(g)]},8,34,{}),t.color("#8a6239",.7);for(let x=-5;x<=5;x++)t.box(x*.28,1.085,3.4,.012,.012,3.7,.002);let l=(x,p,g,y,S,_,w,b,v)=>{t.color(v||"#fbfbfc",.24);let M=24;t.grid((R,A)=>{let L=R*me,C=Math.cos(L),P=Math.sin(L),z=.34,k=Math.sign(C)*Math.pow(Math.abs(C),z),H=Math.sign(P)*Math.pow(Math.abs(P),z),B=1-.1*A,q=Y(p,x,H*.5+.5)+(H<0?w*A*-H:-b*A*H);return[k*Y(y,g,H*.5+.5)*B,Y(S,_,A),q]},48,5,{wrapU:!0,flip:!0}),t.grid((R,A)=>{let L=R*me,C=Math.cos(L),P=Math.sin(L),z=.34,k=Math.sign(C)*Math.pow(Math.abs(C),z)*(1-A),H=Math.sign(P)*Math.pow(Math.abs(P),z)*(1-A),B=.9,q=Math.sign(P)*Math.pow(Math.abs(P),z),W=Y(p,x,H*.5+.5)+(q<0?w*-H:-b*H);return[k*Y(y,g,H*.5+.5)*B,_+.05*A,W]},48,3,{wrapU:!0,flip:!0})},c=(x,p,g,y,S,_,w,b,v,M)=>{t.color("#0a1018",.05,.15),t.grid((R,A)=>{let L=R*me,C=Math.cos(L),P=Math.sin(L),z=.34,k=Math.sign(C)*Math.pow(Math.abs(C),z),H=Math.sign(P)*Math.pow(Math.abs(P),z),B=(Y(w,b,A)-S)/(_-S),q=(1-.1*B)*1.008,W=Y(p,x,H*.5+.5)+(H<0?v*B*-H:-M*B*H),Z=(x+p)/2;return[k*Y(y,g,H*.5+.5)*q,Y(w,b,A),Z+(W-Z)*1.006]},48,2,{wrapU:!0,flip:!0})};l(1.5,-3.3,1.36,.95,1.1,2.55,1,.1),c(1.5,-3.3,1.36,.95,1.1,2.55,1.72,2.3,1,.1),t.color("#f2f3f5",.3),t.box(0,2.66,.5,2.75,.1,5,.05),t.box(0,3.28,1.35,2.3,.07,2.6,.03),t.color("#d5d9dc",.2,1);for(let x of[1,-1])for(let p of[.2,2.45])t.cyl([x*1.05,2.7,p],[x*1.02,3.26,p],.025,.025,8);t.color("#fbfbfc",.25),t.box(0,2.92,-.55,1.5,.42,.5,.08),t.color("#0a1018",.06,.1),t.box(0,3.2,-.82,1.5,.3,.03,.01,[-.5,0,0]),t.color("#1c2b52",.8);for(let x of[-.55,0,.55])t.box(x,2.86,.8,.42,.32,.45,.08);t.color("#d3d7da",.18,1);for(let x of[1,-1]){let p=[],g=[];for(let y=0;y<=14;y++){let S=Y(.42,.985,y/14),_=e(i,S);p.push([x*(_-.04),e(n,S)+.72,a(S)]),g.push([x*(_-.04),e(n,S)+.38,a(S)]),y%2===0&&t.cyl([x*(_-.04),e(n,S),a(S)],[x*(_-.04),e(n,S)+.72,a(S)],.015,.015,6)}t.tube(p,.02,7,{caps:!1}),t.tube(g,.009,5,{caps:!1}),t.tube([[x*1.5,1.8,5.2],[x*1.62,1.8,4],[x*1.68,1.8,2.2]],.02,7);for(let y of[5.2,4,2.4])t.cyl([x*1.6,1.05,y],[x*1.6,1.8,y],.016,.016,6)}t.color("#eceef0",.3),t.tube([[0,3.3,1.9],[0,7.6,1.98]],x=>Y(.06,.035,x),10),t.tube([[-1.1,5.9,1.95],[1.1,5.9,1.95]],.025,8),t.color("#c9ced3",.3,.6);for(let x of[-1,-.55,.55,1])t.cyl([x,5.9,1.95],[x,2.7,1.95],.005,.005,4);t.color("#f4f5f6",.4),t.lathe([[0,0],[.32,.02],[.34,.12],[.26,.2],[0,.22]],[0,7.6,1.98],20),t.color("#c62828",.5);for(let x of[1,-1]){let p=[];for(let g=0;g<=20;g++){let y=g/20*me;p.push([x*1.4,2+.28*Math.sin(y),.2+.28*Math.cos(y)])}t.tube(p,.055,8,{caps:!1})}t.color("#e7e9ea",.9),t.tube([[0,1.75,-5.5],[0,.7,-7],[0,-.4,-8.6]],.016,5);let h=this.rcg=t.build(),d=new pe(h,this.rm);d.castShadow=d.receiveShadow=!!this.E.Q.shadow,this.rc=new ei,this.rc.add(d),this.g.add(this.rc);let u=new pe(h,this.rm);u.castShadow=u.receiveShadow=!!this.E.Q.shadow,this.fc=new ei,this.fc.add(u),this.g.add(this.fc),this.rcTris=t.tris;let f=this.rc;this.F={class:this.addFlag({p:f,x:-1,y:5.8,z:1.95,w:1.15,h:.8,i:5}),P:this.addFlag({p:f,x:-.55,y:5.8,z:1.95,w:1.15,h:.8,i:2,k:0}),X:this.addFlag({p:f,x:.55,y:5.8,z:1.95,w:1.15,h:.8,i:3,k:0}),or:this.addFlag({p:f,x:1,y:5.8,z:1.95,w:1,h:.75,i:1}),hu:this.addFlag({p:f,x:0,y:2.6,z:5.25,w:1,h:.62,i:0}),rc:this.addFlag({p:f,x:0,y:7.5,z:2,w:1,h:.7,i:6})};{let x=this.fc;this.addFlag({p:x,x:-.8,y:5.8,z:1.95,w:1.5,h:1.05,i:8}),this.addFlag({p:x,x:.8,y:5.8,z:1.95,w:1.15,h:.8,i:5}),this.addFlag({p:x,x:0,y:2.6,z:5.25,w:1,h:.62,i:0}),this.addFlag({p:x,x:0,y:7.5,z:2,w:1,h:.7,i:6})}this.F.class.y0=this.F.P.y0=this.F.X.y0=2.9;for(let x of this.list)x.kind==="rajt"?x.f=this.addFlag({p:x.G,x:0,y:3,z:0,w:.95,h:.65,i:1,pole:1}):x.kind==="cel"&&(x.f=this.addFlag({p:x.G,x:0,y:3,z:0,w:.95,h:.65,i:4,pole:1}));let m=this.pg=new os(.02,.025,1.7,8);m.translate(0,2.2,0),this.pm=new mi({color:14672870,metalness:.8,roughness:.3});for(let x of this.list)x.f&&x.G.add(new pe(m,this.pm))}arc(){let t=this.an=56,e=this.ag=new Fe;this.ap=new Float32Array((t+1)*2*3);let i=new Float32Array((t+1)*2*2),n=[];for(let s=0;s<=t;s++)if(i.set([s/t,0,s/t,1],s*4),s<t){let a=s*2;n.push(a,a+1,a+2,a+1,a+3,a+2)}e.setAttribute("position",new qe(this.ap,3).setUsage(Oi)),e.setAttribute("uv",new qe(i,2)),e.setIndex(n),this.au={uT:{value:0},uL:{value:1},uA:{value:0},uC:{value:new F(1,.86,.42)}},this.am=new ve({transparent:!0,depthWrite:!1,side:De,uniforms:this.au,vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; uniform float uT,uL,uA; uniform vec3 uC; void main(){ float x=vU.x*uL/2.1-uT*.85, y=vU.y*2.-1.; float f=fract(x+abs(y)*.30); float w=fwidth(x)+.01; float ch=smoothstep(.30-w,.30,f)*(1.-smoothstep(.62,.62+w,f)); float ed=smoothstep(.86,.90,abs(y))*(1.-smoothstep(.97,1.,abs(y))); float in1=(1.-smoothstep(.62,.68,abs(y)))*ch; float fd=smoothstep(0.,.10,vU.x)*(1.-smoothstep(.86,1.,vU.x)); float a=(in1*.92+ed*.42)*fd*uA; if(a<.01) discard; gl_FragColor=vec4(uC*1.25,a); }"}),this.am2=new pe(e,this.am),this.am2.frustumCulled=!1,this.am2.renderOrder=20,this.E.sc.add(this.am2),this.E.hideRefl.push(this.am2)}lights(){let t=this.nl=160,e=new cs;e.setAttribute("position",new ce([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.lp=new ni(new Float32Array(t*4),4),this.lc=new ni(new Float32Array(t*3),3),e.setAttribute("aP",this.lp),e.setAttribute("aL",this.lc),e.instanceCount=0,this.lg=e,this.lm=new ve({transparent:!0,depthWrite:!1,blending:Lr,vertexShader:"attribute vec4 aP; attribute vec3 aL; varying vec2 vU; varying vec3 vL; void main(){vec4 v=viewMatrix*vec4(aP.xyz,1.);float d=-v.z;float s=aP.w*(.55+d*.0042);v.xy+=position.xy*s;v.z+=.25;vU=position.xy;vL=aL;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec2 vU; varying vec3 vL; void main(){float r=length(vU);if(r>1.)discard;float c=exp(-r*r*46.)*7.+exp(-r*7.5)*.85*(1.-r);gl_FragColor=vec4(vL*c,1.);}"}),this.lmesh=new pe(e,this.lm),this.lmesh.frustumCulled=!1,this.lmesh.renderOrder=25,this.g.add(this.lmesh)}update(t,e,i){let n=this.E,s=n.water,a=this.race,o=n.sky.st.night||0,l={};this.fu.uT.value=e;let c=a.W.dir;for(let b of this.list){let v=b.m,M=s.h(v.x,v.z,e,l);b.G.position.set(v.x,M-(b.big?.42:.3),v.z);let R=K(v.vx*.1,-.5,.5),A=K(v.vz*.1,-.5,.5);b.G.rotation.set(l.sz*.75+A+Math.sin(e*1.7+b.s)*.035,b.s+Math.sin(e*.21+b.s)*.25,-l.sx*.75-R+Math.cos(e*1.43+b.s)*.035),b.mat.emissive.setScalar(o*.16)}for(let[b,v,M]of[[a.rc,this.rc,0],[a.fc,this.fc,2.6]]){let R=s.h(b.x,b.z,e,l),A=e+M;v.position.set(b.x,R*.45-.05,b.z),v.rotation.set(Math.sin(A*.9)*.018+l.sz*.15,-(b.h+Math.sin(A*.13)*.05),Math.cos(A*.8)*.025-l.sx*.15)}{let b=a.t,v=this.F,M=(R,A)=>{R.k=K(R.k+(A?t:-t)*.9,0,1)};M(v.class,b<0),M(v.P,b<-8&&b>-a.prep+6),M(v.X,a.lv==="v"&&b>0&&b<90&&a.boats.some(R=>R.ocs))}let h=this._z||(this._z={M:new jt,q:new Xe,v:new F,up:new F(0,1,0),sc:new F}),{M:d,q:u,v:f,up:m,sc:x}=h,p=0,g=this.fl.geometry.attributes.aF;for(let b of this.FL){if(b.k<=.02)continue;let v=b.y0!=null?Y(b.y0,b.y,b.k):b.y;f.set(b.x,v,b.z),b.p.updateMatrixWorld(),f.applyMatrix4(b.p.matrixWorld),u.setFromAxisAngle(m,-(c+Math.PI)+Math.PI/2+Math.sin(e*.7+b.s)*.12),x.set(b.w,b.h,1),d.compose(f,u,x),this.fl.setMatrixAt(p,d),g.setXYZW(p,b.i,b.s,a.W.spd*.25,K(a.W.spd/16,0,1)),p++}this.fl.count=p,this.fl.instanceMatrix.needsUpdate=!0,g.needsUpdate=!0;let y=i&&i.arc,S=this.au;if(S.uT.value=e,S.uA.value=K(S.uA.value+(y?t:-t)*2.2,0,1),y&&(this._a=y),S.uA.value>.01&&this._a){let b=this._a,v=this.an,M=0;for(let R=0;R<=v;R++){let A=R/v,L=b.f(A),C=b.f(Math.min(1,A+.01)),P=b.f(Math.max(0,A-.01)),z=C[0]-P[0],k=C[1]-P[1],H=Math.hypot(z,k)||1;z/=H,k/=H;let B=b.w||.62;for(let q=0;q<2;q++){let W=L[0]-k*(q?B:-B),Z=L[1]+z*(q?B:-B),at=(R*2+q)*3;this.ap[at]=W,this.ap[at+1]=s.h(W,Z,e)+.16,this.ap[at+2]=Z}}S.uL.value=b.len,S.uC.value.set(o>.5?1.2:1,o>.5?1:.84,o>.5?.5:.34),this.ag.attributes.position.needsUpdate=!0}this.am2.visible=S.uA.value>.01;let _=0,w=(b,v,M,R,A,L,C,P)=>{_>=this.nl||P<=.003||(this.lp.setXYZW(_,b,v,M,R),this.lc.setXYZ(_,A*P,L*P,C*P),_++)};if(o>.08){let b=qt(.08,.6,o);this.list.forEach((v,M)=>{let R=v.G.position,A=(e+v.s)%4,L=v.big?A<.55||A>.9&&A<1.45?1:.1:(e+M*.7)%2.5<1.1?1:.08,C=v.big?[1,.62,.1]:v.kind==="rajt"?[1,.85,.2]:[.35,.6,1];w(R.x,R.y+(v.big?2.62:3.1),R.z,v.big?1.5:1.1,C[0],C[1],C[2],L*b*1.7)});for(let v of a.boats){if(!v.vis)continue;let M=v.vis.m,R=(C,P,z)=>(f.set(C,P,z).applyMatrix4(M),f),A=n.cam.position,L=te(Ie(A.x-v.x,A.z-v.z)-v.h);L>-.05&&L<112.5*ut&&(R(.16,1.55,-4.1),w(f.x,f.y,f.z,.55,.05,1,.25,b*.95)),L<.05&&L>-112.5*ut&&(R(-.16,1.55,-4.1),w(f.x,f.y,f.z,.55,1,.06,.04,b*.95)),Math.abs(L)>112.5*ut&&(R(0,1.25,3.95),w(f.x,f.y,f.z,.42,1,.95,.8,b*.6))}for(let v of[this.rc,this.fc]){f.set(0,7.95,1.98).applyMatrix4(v.matrixWorld),w(f.x,f.y,f.z,1.1,1,.95,.85,b*1.2);for(let M of[-1,1])f.set(M,2.45,3).applyMatrix4(v.matrixWorld),w(f.x,f.y,f.z,1.4,1,.75,.4,b*.8)}}if(i&&i.pts)for(let b of i.pts)w(b.x,b.y,b.z,b.r,b.c[0],b.c[1],b.c[2],b.i);this.lg.instanceCount=_,this.lp.needsUpdate=this.lc.needsUpdate=!0,this.lmesh.visible=_>0}free(){this.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),this.fu.uFl.value.dispose(),this.ag.dispose(),this.am.dispose(),this.bg.dispose(),this.sg.dispose()}};function gf(r,t){if(!r||!r.m)return null;let e=r.s,i=Ie(r.d1[0],r.d1[1]),n=r.turnOk,s=Ie(r.n1[0],r.n1[1]),a=.55,o=n+a*2;return{len:o*t,w:.6,f:c=>{let h=s+a*e-e*o*c;return[r.m.x+Ft(h)*t,r.m.z+Bt(h)*t]},h1:i}}var Xv="U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF",Yv="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",jv="../uj/fonts/",Zv=[600,700,800].map(r=>[["latin-ext",Xv],["latin",Yv]].map(([t,e])=>`@font-face{font-family:Manrope;font-display:swap;font-weight:${r};src:url(${jv}manrope-${t}-${r}-normal.woff2) format("woff2");unicode-range:${e}}`).join("")).join(""),xf=Zv+`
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
`;var O=r=>{try{return window.ZI18N&&ZI18N.lang!=="hu"&&ZI18N.t?ZI18N.t(r):r}catch{return r}},en={10:["Ellentétes csapáson","A balcsapáson haladó hajó tér ki a jobbcsapáson haladó elől."],11:["Azonos csapáson, fedésben","A szél felőli hajó tér ki a szél alatti elől."],12:["Azonos csapáson, fedés nélkül","A hátul haladó hajó tér ki az előtte haladó elől."],13:["Fordulás közben","Aki átfordul a szélen, az új csapáson élesre érésig mindenki elől kitér."],15:["Útjog szerzése","Aki most szerezte meg az útjogot, először helyet ad a másiknak a kitérésre."],16:["Irányváltoztatás","Az útjogos hajó sem fordulhat rá a másikra úgy, hogy az ne tudjon kitérni."],18:["Hely a bójánál","A bója 3 hajóhosszas körzetében a külső vagy hátsó hajó helyet ad a belsőnek."],21:["Büntetőforduló, korai rajt","Aki büntetőfordulót tesz vagy korai rajt után visszatér, kitér a többiek elől."],23:["Befutás után","Aki már befutott, nem zavarhatja a még versenyzőket."],28:["A pálya teljesítése","Minden bóját sorrendben, a megadott oldalról teljesen meg kell kerülni. Aki hibázik, visszamehet és kijavíthatja, de a befutója csak így érvényes."],31:["A bója érintése","A bójához és a zsűrihajóhoz nem szabad hozzáérni."]},Mh={10:"Jobbcsapás!",11:"Szél alatt vagyok!",12:"Elöl vagyok!",13:"Még fordulsz, térj ki!",15:"Helyet kérek!",16:"Tartsd az irányt!",18:"Helyet a bójánál!",21:"Térj ki!",23:"Térj ki!"},vf=(r,t,e)=>r<30?["Szélben állsz!","Fordulj ki a szélből!"]:r<56?["Cirkálás",t>0?"jobbcsapás":"balcsapás"]:r<78?["Éles félszél",t>0?"jobbcsapás":"balcsapás"]:r<104?["Félszél",t>0?"jobbcsapás":"balcsapás"]:r<150?["Raum",t>0?"jobbcsapás":"balcsapás"]:["Hátszél",t>0?"jobbcsapás":"balcsapás"];function Kv(r,t,e,i){let n=c=>c.toFixed(1),s=[{p:t([0,0]),r:0}],a={};r.route.forEach(c=>{let h=t([c.x,c.z]);if(c.m){let d=a[c.m.i]=(a[c.m.i]||0)+1;s.push({p:h,r:(e+i*(d-1))*c.s,m:1})}else s.push({p:h,r:0})});let o=[];for(let c=0;c<s.length-1;c++){let h=s[c],d=s[c+1],u=d.p[0]-h.p[0],f=d.p[1]-h.p[1],m=Math.hypot(u,f),p=Math.atan2(f,u)+Math.asin(K((h.r-d.r)/m,-1,1)),g=-Math.sin(p),y=Math.cos(p);o.push([h.p[0]+g*h.r,h.p[1]+y*h.r,d.p[0]+g*d.r,d.p[1]+y*d.r])}let l=`M${n(o[0][0])} ${n(o[0][1])}`;return o.forEach((c,h)=>{l+=`L${n(c[2])} ${n(c[3])}`;let d=s[h+1],u=o[h+1];if(u)if(d.r){let f=d.p,m=Math.atan2(c[3]-f[1],c[2]-f[0]),x=Math.atan2(u[1]-f[1],u[0]-f[0]),p=(m-x)%me;p<0&&(p+=me),l+=`A${n(Math.abs(d.r))} ${n(Math.abs(d.r))} 0 ${p>Math.PI?1:0} ${d.r>0?0:1} ${n(u[0])} ${n(u[1])}`}else l+=`L${n(u[0])} ${n(u[1])}`}),{d:l,seg:o}}function Sh(r,t,e){let i=al(r,e||12),n=Math.cos(-i.ax),s=Math.sin(-i.ax),a=A=>[A[0]*n-A[1]*s,A[0]*s+A[1]*n],o=A=>A.toFixed(1),{d:l,seg:c}=Kv(i,a,t?15:17,t?5:0),h=a([i.start.a.x,i.start.a.z]),d=a([i.start.b.x,i.start.b.z]),u=a([i.finish.a.x,i.finish.a.z]),f=a([i.finish.b.x,i.finish.b.z]),m=i.marks.map(A=>a([A.x,A.z])),x=1e9,p=-1e9,g=1e9,y=-1e9;for(let A of[h,d,u,f,...m])x=Math.min(x,A[0]),p=Math.max(p,A[0]),g=Math.min(g,A[1]),y=Math.max(y,A[1]);let S=t?34:26;x-=S,p+=S,g-=t?74:26,y+=t?24:10;let _=p-x,w=y-g,b='font-family="Manrope,Arial,sans-serif" font-weight="800" fill="#fff"',v='stroke="#0b3f52" stroke-width="3.6" paint-order="stroke"',M=`<svg class="${t?"mp":"mi"}" viewBox="${o(x)} ${o(g)} ${o(_)} ${o(w)}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path d="${l}" fill="none" stroke="#fff" stroke-opacity="${t?.95:.85}" stroke-width="${t?3:6}" stroke-linejoin="round" stroke-linecap="round"/>`,R=(A,L,C)=>`<line x1="${o(A[0])}" y1="${o(A[1])}" x2="${o(L[0])}" y2="${o(L[1])}" stroke="${C}" stroke-width="${t?3.5:7}" ${t?'stroke-dasharray="6 4"':""}/>`;if(M+=R(h,d,"#ffd21a")+R(u,f,"#8fb8ff"),t){c.forEach(C=>{let P=Math.hypot(C[2]-C[0],C[3]-C[1]);if(P<26)return;let z=Math.atan2(C[3]-C[1],C[2]-C[0])/ut;for(let k of P>130?[.34,.72]:[.54])M+=`<path d="M-7 -6.500L8 0L-7 6.500L-3.500 0z" fill="#ffdf96" stroke="#0d2450" stroke-width="1.1" transform="translate(${o(Y(C[0],C[2],k))} ${o(Y(C[1],C[3],k))}) rotate(${o(z)})"/>`});let A=C=>`<path d="M0 -11C5 -6 5.500 3 4.500 10H-4.500C-5.500 3 -5 -6 0 -11z" fill="#fff" stroke="#12295c" stroke-width="1.3" transform="translate(${o(C[0])} ${o(C[1])})"/>`,L=(C,P,z)=>{let k=Math.hypot(P[0]-C[0],P[1]-C[1]);return[P[0]+(P[0]-C[0])/k*z,P[1]+(P[1]-C[1])/k*z]};M+=`<circle cx="${o(h[0])}" cy="${o(h[1])}" r="5" fill="#ffd21a" stroke="#fff" stroke-width="1.5"/>`+A(L(h,d,6))+`<circle cx="${o(u[0])}" cy="${o(u[1])}" r="5" fill="#1552c8" stroke="#fff" stroke-width="1.5"/>`+A(L(u,f,Math.abs(f[1]-u[1])>20?12:6)),M+=`<text x="${o((h[0]+d[0])/2)}" y="${o(h[1]+18)}" text-anchor="middle" font-size="15" ${b} ${v}>${O("RAJT")}</text>`;{let C=Math.abs(f[1]-u[1])>20,P=C?Math.max(u[0],f[0])+10:(u[0]+f[0])/2,z=C?(u[1]+f[1])/2+5:i.finish.up?u[1]-9:u[1]+19;M+=`<text x="${o(P)}" y="${o(z)}" text-anchor="${C?"start":"middle"}" font-size="15" ${b} ${v}>${O("CÉL")}</text>`}M+=`<g transform="translate(${o(x+26)} ${o(g+30)})"><path d="M0 24L-10 8H-4V-16H4V8H10Z" fill="#9fe3ff" stroke="#0b3f52" stroke-width="1.5"/><text x="17" y="6" font-size="15" ${b} ${v}>${O("szél")}</text></g>`}return i.marks.forEach((A,L)=>{let C=m[L];M+=`<circle cx="${o(C[0])}" cy="${o(C[1])}" r="${t?10.5:12}" fill="#ff5a12" stroke="#fff" stroke-width="${t?2:3.5}"/>`,t&&(M+=`<text x="${o(C[0])}" y="${o(C[1]+4.5)}" text-anchor="middle" font-size="${A.n.length>1?11:13}" ${b}>${A.n}</text>`)}),M+"</svg>"}var vn=(r,t)=>`<svg class="ic" viewBox="0 0 24 24" fill="${t?"currentColor":"none"}" stroke="${t?"none":"currentColor"}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r}</svg>`,yi={szel:vn('<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 13.5h15.5a2.8 2.8 0 1 1-2.8 2.8"/><path d="M3 18h7"/>'),hajo:vn('<path d="M11 2.5v15H3.2C6.5 13 9.4 8 11 2.5zM13 6c3.6 3 6 7 7 11.5h-7zM2.5 19.5h19c-.8 1.6-2 2.4-3.8 2.4H6.6c-1.900 0-3.200-.8-4.100-2.400z"/>',1),cel:vn('<path d="M5 22V3M5 4h14v10H5M9.700 4v10M14.300 4v10M5 9h14"/>'),kapu:vn('<path d="M12 3v15M6.500 13L12 18.500 17.500 13M4 3v4M20 3v4"/>'),play:vn('<path d="M7 4.200v15.600c0 .8.900 1.300 1.600.900l12-7.800c.6-.4.6-1.300 0-1.700l-12-7.800C7.900 2.900 7 3.400 7 4.200z"/>',1),ujra:vn('<path d="M20 12a8 8 0 1 1-2.600-5.900M20.500 3v4.500H16"/>'),le:vn('<path d="M12 3v12M6.500 10L12 15.500 17.500 10M4 20.500h16"/>'),nyomt:vn('<path d="M7 8V3h10v5M7 17H4.500A1.500 1.500 0 0 1 3 15.500v-6A1.500 1.500 0 0 1 4.500 8h15A1.500 1.500 0 0 1 21 9.500v6a1.500 1.500 0 0 1-1.500 1.500H17M7 14h10v7H7z"/>'),erem:vn('<circle cx="12" cy="15.500" r="5.500"/><path d="M9 10.500L5.500 3h4L12 8l2.500-5h4L15 10.500"/>'),arc:vn('<circle cx="12" cy="8" r="4.300"/><path d="M3.500 21c.6-5 4-7.300 8.500-7.300s7.900 2.300 8.500 7.300"/>')};function yf(r,t,e){let i=t.me,n=r.width,s=r.getContext("2d"),a=n/400,o=200;s.setTransform(a,0,0,a,0,0),s.clearRect(0,0,400,400);let l=(x,p)=>[o+Math.sin(x)*p,o-Math.cos(x)*p],c=(x,p,g,y,S)=>{s.beginPath(),s.arc(o,o,g,Math.min(x,p)-Math.PI/2,Math.max(x,p)-Math.PI/2),s.lineWidth=y,s.strokeStyle=S,s.lineCap="round",s.stroke()},h=e.nav,d=e.twa,u=te(h.brg-i.h),f=te(h.rec-i.h);if(s.beginPath(),s.moveTo(o,o),s.arc(o,o,128,d-36*ut-Math.PI/2,d+36*ut-Math.PI/2),s.closePath(),s.fillStyle="rgba(255,86,70,.20)",s.fill(),e.help&&Math.abs(f)>5*ut){c(0,f,139,10,"rgba(99,224,138,.95)");let x=l(f,139),p=f+(f>0?1:-1)*Math.PI/2;s.save(),s.translate(x[0],x[1]),s.rotate(p),s.beginPath(),s.moveTo(0,-17),s.lineTo(12,7),s.lineTo(-12,7),s.closePath(),s.fillStyle="#63e08a",s.fill(),s.restore()}else e.help&&c(-6*ut,6*ut,139,10,"rgba(99,224,138,.95)");for(let x of[ye,-ye,ir,-ir]){let p=d+x,g=l(p,118),y=l(p,134);s.beginPath(),s.moveTo(...g),s.lineTo(...y),s.lineWidth=6,s.lineCap="round",s.strokeStyle="#ffdf96",s.stroke()}s.save(),s.translate(o,o+8),s.scale(1.62,1.62),s.rotate(0),s.beginPath(),s.moveTo(0,-52),s.bezierCurveTo(17,-28,20,4,15,40),s.lineTo(-15,40),s.bezierCurveTo(-20,4,-17,-28,0,-52),s.fillStyle="rgba(255,255,255,.94)",s.fill(),s.lineWidth=2.5,s.strokeStyle="#7ea6d8",s.stroke();let m=i.boom;s.save(),s.translate(0,-14),s.rotate(m),s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(-i.side*12,22,0,50),s.lineWidth=6,s.strokeStyle="#d3202c",s.stroke(),s.restore(),i.sp>.5&&(s.beginPath(),s.ellipse(-i.side*-4,-50,20,11,0,Math.PI,0),s.lineWidth=4,s.strokeStyle="#ffffff",s.stroke()),s.restore();{s.save(),s.translate(o,o),s.rotate(d);let x=K(i.tws/14,.7,1.35);s.beginPath(),s.moveTo(0,-78),s.lineTo(-19*x,-112),s.lineTo(-8*x,-112),s.lineTo(-8*x,-152),s.lineTo(8*x,-152),s.lineTo(8*x,-112),s.lineTo(19*x,-112),s.closePath();let p=s.createLinearGradient(0,-152,0,-78);p.addColorStop(0,"#c8f3ff"),p.addColorStop(1,"#33b4f0"),s.lineJoin="round",s.lineWidth=11,s.strokeStyle="rgba(60,190,255,.28)",s.stroke(),s.fillStyle=p,s.fill(),s.lineWidth=2.5,s.strokeStyle="#06264d",s.stroke(),s.restore()}{let x=l(u,163);s.beginPath(),s.arc(x[0],x[1],19,0,me),s.fillStyle=e.mk.c,s.fill(),s.lineWidth=3.5,s.strokeStyle="#fff",s.stroke(),s.fillStyle="#fff",s.font=`800 ${e.mk.t.length>1?18:22}px Manrope,Arial,sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(e.mk.t,x[0],x[1]+1.5)}}function _f(r,t,e,i,n,s){let a=t.C,o=r.getContext("2d"),l=r.width,c=r.height,h=Math.cos(-a.ax),d=Math.sin(-a.ax);if(!r._b){let v=1e9,M=-1e9,R=1e9,A=-1e9,L=(C,P)=>{let z=C*h-P*d,k=C*d+P*h;v=Math.min(v,z),M=Math.max(M,z),R=Math.min(R,k),A=Math.max(A,k)};[...a.marks,a.start.a,a.start.b,a.finish.a,a.finish.b].forEach(C=>L(C.x,C.z)),v-=34,M+=34,R-=34,A+=40,r._b=[v,M,R,A]}let[u,f,m,x]=r._b,p=Math.min(l/(f-u),c/(x-m)),g=(l-(f-u)*p)/2,y=(c-(x-m)*p)/2,S=(v,M)=>[g+(v*h-M*d-u)*p,y+(v*d+M*h-m)*p],_=l/200;if(o.clearRect(0,0,l,c),e&&n){r._g||(r._g=document.createElement("canvas"),r._g.width=r._g.height=i,r._i=r._g.getContext("2d").createImageData(i,i));let v=r._i.data;for(let L=0;L<i*i;L++){let C=(e[L*4]-128)/127,P=Math.abs(C);v[L*4]=C>0?6:190,v[L*4+1]=C>0?44:232,v[L*4+2]=C>0?110:240,v[L*4+3]=Math.min(255,P*300)}r._g.getContext("2d").putImageData(r._i,0,0),o.save();let M=S(n[0],n[1]),R=S(n[2],n[1]),A=S(n[0],n[3]);o.setTransform((R[0]-M[0])/i,(R[1]-M[1])/i,(A[0]-M[0])/i,(A[1]-M[1])/i,M[0],M[1]),o.imageSmoothingEnabled=!0,o.drawImage(r._g,0,0),o.restore()}let w=(v,M,R,A)=>{let L=S(v.x,v.z),C=S(M.x,M.z);o.beginPath(),o.moveTo(...L),o.lineTo(...C),o.lineWidth=A*_,o.strokeStyle=R,o.stroke()};s.started?w(a.start.a,a.start.b,"rgba(255,210,26,.35)",1.6):w(a.start.a,a.start.b,"#ffd21a",2.6),w(a.finish.a,a.finish.b,"#8fb8ff",2.6);{let v=s.nav;if(v&&v.q){let M=S(t.me.x,t.me.z),R=S(v.q.x,v.q.z);o.setLineDash([4*_,4*_]),o.beginPath(),o.moveTo(...M),o.lineTo(...R),o.lineWidth=1.6*_,o.strokeStyle="rgba(255,255,255,.6)",o.stroke(),o.setLineDash([])}}for(let v of t.cb){let M=S(v.x,v.z);o.save(),o.translate(M[0],M[1]),o.fillStyle="#ffffff",o.beginPath(),o.moveTo(0,-5*_),o.lineTo(2.4*_,0),o.lineTo(2.2*_,4*_),o.lineTo(-2.2*_,4*_),o.lineTo(-2.4*_,0),o.closePath(),o.fill(),o.restore()}t.marks.forEach(v=>{let M=S(v.x,v.z),R=s.nx===v.i;o.beginPath(),o.arc(M[0],M[1],(R?8.5:6.5)*_,0,me),o.fillStyle="#ff5a12",o.fill(),o.lineWidth=(R?2.4:1.4)*_,o.strokeStyle=R?"#ffdf96":"#fff",o.stroke(),o.fillStyle="#fff",o.font=`800 ${(v.n.length>1?8:10)*_}px Manrope,Arial,sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(v.n,M[0],M[1]+.7*_)});let b=(v,M)=>{let R=S(v.x,v.z),A=v.h-a.ax;o.save(),o.translate(R[0],R[1]),o.rotate(A),o.beginPath(),o.moveTo(0,-M*1.5),o.lineTo(M*.85,M),o.lineTo(-M*.85,M),o.closePath(),o.fillStyle=v.look.c,o.fill(),o.lineWidth=(v.me?1.8:1)*_,o.strokeStyle=v.me?"#fff":"rgba(0,0,0,.55)",o.stroke(),o.restore()};for(let v of t.boats)!v.me&&!v.gone&&b(v,4.2*_);b(t.me,6.6*_),o.save(),o.translate(15*_,17*_),o.rotate(t.W.dir-a.ax),o.beginPath(),o.moveTo(0,10*_),o.lineTo(-6*_,1*_),o.lineTo(-2.2*_,1*_),o.lineTo(-2.2*_,-10*_),o.lineTo(2.2*_,-10*_),o.lineTo(2.2*_,1*_),o.lineTo(6*_,1*_),o.closePath(),o.fillStyle="#9fe3ff",o.fill(),o.lineWidth=_,o.strokeStyle="#06264d",o.stroke(),o.restore()}var wh="zephyr-regatta3d",bf={v:1,name:"",set:{lv:"sz",n:12,tod:"palya",snd:1,sv:.7,mus:0,mv:.5,trk:"zephyr",help:1,q:"auto",hgt:.3},best:{},med:{},cup:{},rec:[],last:0,runs:0},Tl=class{constructor(){let t=null;try{t=JSON.parse(localStorage.getItem(wh))}catch{}this.d=Object.assign({},bf,t||{});let e=this.d.set||{};this.d.set=Object.assign({},bf.set,e),e.sv==null&&(this.d.set.mus=0,this.d.set.snd=1)}save(){try{localStorage.setItem(wh,JSON.stringify(this.d))}catch{try{this.d.rec.forEach(e=>delete e.a),localStorage.setItem(wh,JSON.stringify(this.d))}catch{}}}add(t){let e=this.d,i=t.c,n={},s=e.rec.filter(o=>o.c===i&&o.lv===t.lv).sort((o,l)=>o.t-l.t);n.rank=s.filter(o=>o.t<t.t).length+1,n.record=n.rank===1,e.rec.push(t);let a={};return e.rec=e.rec.sort((o,l)=>o.t-l.t).filter(o=>{let l=o.c+"|"+o.lv;return a[l]=(a[l]||0)+1,a[l]<=10}),t.pl<=3&&(!e.med[i]||t.pl<e.med[i])&&(e.med[i]=t.pl,n.newMed=!0),(!e.best[i]||t.t<e.best[i].t)&&(e.best[i]={t:t.t,pl:t.pl}),e.runs++,this.save(),n}cupAdd(t,e){this.d.cup[t]=e,this.save()}cupTable(t){let e=Jv,i={},n=0;for(let s in this.d.cup)n++,this.d.cup[s].forEach((a,o)=>{i[a]=(i[a]||0)+(e[o]||0)});return{k:n,rows:Object.entries(i).map(([s,a])=>({i:+s,p:a})).sort((s,a)=>a.p-s.p)}}},Jv=[25,20,16,13,11,10,9,8,7,6,5,4,3,2,1,1];var Jr="snd/regatta/",Kr={viz:9,viz_gyors:7,szel:11,hajo:13,csattog:4.15},Mf=["koppan","sip_rovid","kurt_rovid","koccan","harang","csorlo","spi_fel","spi_telik","spi_le","sip","kurt","taps","eljenzes"],El=[["zephyr","Zephyr-dallam","../virtualis-seta/img/zephyr-zene.mp3"],["vidam","Vidám ukulele",Jr+"z_vidam.mp3"],["kaland","Nagy kaland",Jr+"z_kaland.mp3"],["repules","Szárnyalás",Jr+"z_repules.mp3"],["hajozas","Nyugodt hajózás",Jr+"z_hajozas.mp3"]],Al=class{constructor(t,e){this.env=t,this.set=e,this.a=null,this.buf={},this.wait={},this.on=!1,this.duck=1,this.dT=0}ctx(){if(this.a)return(this.a.state==="suspended"||this.a.state==="interrupted")&&this.a.resume().catch(()=>{}),this.a;let t=null;try{t=this.env.ac?this.env.ac():new(window.AudioContext||window.webkitAudioContext)}catch{}if(!t)return null;this.a=t;let e=(n,s)=>{let a=t.createGain();return a.gain.value=n,a.connect(s),a},i=this.cmp=t.createDynamicsCompressor();return i.threshold.value=-9,i.knee.value=8,i.ratio.value=5,i.attack.value=.004,i.release.value=.25,i.connect(t.destination),this.out=e(1,i),this.fx=e(this.fv(),this.out),this.am=e(1,this.fx),this.mu=e(0,this.out),this.preload(),t}fv(){return this.set.snd?Math.pow(K(this.set.sv,0,1),1.6)*1.5:0}mv(){return this.set.mus?Math.pow(K(this.set.mv,0,1),1.6)*.85:0}load(t){if(this.buf[t])return Promise.resolve(this.buf[t]);if(this.wait[t])return this.wait[t];let e=this.a,i=this.env.src(Jr+t+".mp3"),n=i.slice(0,5)==="data:"?Promise.resolve().then(()=>{let s=atob(i.slice(i.indexOf(",")+1)),a=new Uint8Array(s.length);for(let o=0;o<s.length;o++)a[o]=s.charCodeAt(o);return a.buffer}):fetch(i).then(s=>{if(!s.ok)throw new Error(i);return s.arrayBuffer()});return this.wait[t]=n.then(s=>new Promise((a,o)=>{let l=e.decodeAudioData(s,a,o);l&&l.catch&&l.catch(o)})).then(s=>this.buf[t]=s).catch(s=>(this.wait[t]=null,null))}async preload(){for(let t of[...Mf.slice(0,5),...Object.keys(Kr),...Mf.slice(5)]){if(await this.load(t),!this.a)return;this.want&&Kr[t]&&this.loops()}}play(t,e,i,n,s){let a=this.ctx();if(!a||!this.set.snd)return null;let o=this.buf[t],l=performance.now();if(!o)return this.load(t).then(d=>{d&&performance.now()-l<900&&this.play(t,e,i,n,s)}),null;let c=a.createBufferSource(),h=a.createGain();if(c.buffer=o,c.playbackRate.value=i||1,h.gain.value=e??1,c.connect(h),s&&a.createStereoPanner){let d=a.createStereoPanner();d.pan.value=K(s,-1,1),h.connect(d),d.connect(this.fx)}else h.connect(this.fx);return c.start(a.currentTime+(n||0)),{s:c,g:h}}start(){this.want=!0,this.ctx()&&this.loops()}loops(){let t=this.a;if(!t||!this.want)return;let e=this.L||(this.L={});for(let i in Kr){if(e[i]||!this.buf[i])continue;let n=t.createBufferSource(),s=t.createGain(),a=t.createBiquadFilter();n.buffer=this.buf[i],n.loop=!0,n.loopStart=.06,n.loopEnd=.06+Kr[i],a.type="lowpass",a.frequency.value=i==="szel"?900:12e3,a.Q.value=.3,s.gain.value=0,n.connect(a),a.connect(s),s.connect(this.am),n.start(0,.06+Math.random()*(Kr[i]-.1)),e[i]={s:n,g:s,f:a}}}stopLoops(){this.want=!1;let t=this.L;if(this.L=null,!t||!this.a)return;let e=this.a.currentTime;for(let i in t)t[i].g.gain.setTargetAtTime(0,e,.15);setTimeout(()=>{for(let i in t)try{t[i].s.stop(),t[i].g.disconnect()}catch{}},900)}frame(t,e,i){if(!this.a||(this._q=(this._q||0)-t,this.dT>0&&(this.dT-=t,this.dT<=0&&(this.duck=1,this.opt())),this._q>0))return;this._q=.08;let n=this.L,s=this.a,a=s.currentTime;if(!n)return;let o=e.me,l=i||e.mode==="vissza"?1:0,c=(g,y,S,_)=>{let w=n[g];w&&(w.g.gain.setTargetAtTime(y*l,a,.22),S&&w.s.playbackRate.setTargetAtTime(S,a,.35),_&&w.f.frequency.setTargetAtTime(_,a,.5))};if(!o)return;let h=Math.max(0,o.v),d=o.aws,u=Math.abs(o.twa)/ut,f=1-.62*qt(.35,1,e.cam.h);c("viz",f*K(Math.pow(h/5.2,1.35)*.62,0,.95),.84+h*.035),c("viz_gyors",f*qt(5.2,8.6,h)*.5,.92+h*.02),c("szel",K((d-5)/20,.04,1)*.62,.9+d*.008,480+d*d*11),c("hajo",f*.3);let m=o.spi,x=m&&m.vis&&m.E!=null?K(1-m.E,0,1)*(m.h>.3?.9:.4):0,p=K((31-u)/16,0,1)+(o.vis&&Math.abs(o.vis.cs)<.9?.55:0)+(o.ease||0)*.5;if(c("csattog",f*K(Math.max(p,x),0,1)*.62,.92+d*.012),m){let g=m.up&&m.fl>.8&&m.g<.55;g&&!this.sF&&m.vis&&this.play("spi_telik",.72,.92),this.sF=g||this.sF&&m.fl>.4}}music(){let t=this.ctx();if(!t)return;let e=this.set.trk||"zephyr",i=El.find(s=>s[0]===e)||El[0];if(!this.set.mus){this.el&&this.el.pause();return}if(this.el&&this.ek===i[0]){this.el.paused&&this.el.play().catch(()=>{});return}if(this.el){this.el.pause();try{this.es&&this.es.disconnect()}catch{}this.el=this.es=null}let n=new Audio;n.loop=!0,n.preload="auto",n.src=this.env.src(i[2]);try{this.es=t.createMediaElementSource(n),this.es.connect(this.mu)}catch{this.es=null,n.volume=K(this.mv(),0,1)}n.play().catch(()=>{}),this.el=n,this.ek=i[0]}opt(){let t=this.a;if(!t)return;let e=t.currentTime;this.fx.gain.setTargetAtTime(this.fv(),e,.04),this.mu.gain.setTargetAtTime(this.mv()*this.duck,e,.15),this.el&&!this.es&&(this.el.volume=K(this.mv()*this.duck,0,1)),this.music()}wake(){let t=!this.a;this.ctx()&&t&&this.opt()}quiet(){this.el&&this.el.pause(),this.a&&this.L&&(this.stopLoops(),this.back=!0)}again(t){this.a&&(this.ctx(),t&&this.back&&this.start(),this.back=!1,this.music())}stop(){if(this.want=!1,this.el&&(this.el.pause(),this.el.removeAttribute("src"),this.el.load(),this.el=this.es=null),!this.a)return;this.stopLoops();let t=this.out,e=this.cmp;t.gain.setTargetAtTime(0,this.a.currentTime,.12),setTimeout(()=>{try{e.disconnect()}catch{}},1200),this.a=null,this.buf={},this.wait={}}click(){this.wake(),this.play("koppan",.16,1.75)}beep(t){let e=this.ctx();if(!e||!this.set.snd)return;let i=e.currentTime,n=e.createGain(),s=t?1046.5:784;n.gain.setValueAtTime(0,i),n.gain.linearRampToValueAtTime(.12,i+.008),n.gain.exponentialRampToValueAtTime(5e-4,i+.22),n.connect(this.fx),[[s,1],[s*2,.18]].forEach(([a,o])=>{let l=e.createOscillator(),c=e.createGain();l.frequency.value=a,c.gain.value=o,l.connect(c),c.connect(n),l.start(i),l.stop(i+.25)})}ding(){this.play("harang",.42)}horn(t){this.play(t>.9?"kurt":"kurt_rovid",t>.9?.62:.52)}bump(t){this.play("koccan",.35+.6*t,.94+Math.random()*.12),t>.5&&this.play("koppan",.5*t,.7,.05)}whistle(){this.play("sip",.4)}hail(){this.play("sip_rovid",.34,.82),this.play("sip_rovid",.3,.92,.24)}winch(t){this.play("csorlo",t||.3,.94+Math.random()*.1,.35)}boom(){this.play("koppan",.55,.62)}spin(t){t?(this.play("spi_fel",.85),this.play("csorlo",.3,1.05,.1)):this.play("spi_le",.8)}cheer(){this.play("taps",.6,1,.25)}fanfare(){this.ctx()&&(this.duck=.12,this.dT=19,this.opt(),this.load("diszzene").then(()=>this.play("diszzene",.8)),this.load("eljenzes").then(()=>this.play("eljenzes",.55,1,1.2)))}};function Sf(r){let i=document.createElement("canvas");i.width=1536*2,i.height=1024*2;let n=i.getContext("2d");n.scale(2,2),n.imageSmoothingQuality="high",n.fillStyle="#fbf1e2",n.fillRect(0,0,1536,1024),r.bg&&n.drawImage(r.bg,0,0,1536,1024);let s=284,a=417,o=206;if(r.face){n.save(),n.beginPath(),n.arc(s,a,o,0,7),n.clip();let p=Math.max(o*2/r.face.width,o*2/r.face.height),g=r.face.width*p,y=r.face.height*p;n.drawImage(r.face,s-g/2,a-y/2,g,y);let S=n.createRadialGradient(s,a,o*.72,s,a,o);S.addColorStop(0,"rgba(20,30,60,0)"),S.addColorStop(1,"rgba(20,30,60,.30)"),n.fillStyle=S,n.fillRect(s-o,a-o,o*2,o*2),n.restore()}else if(r.logo){let g=330*r.logo.height/r.logo.width;n.save(),n.beginPath(),n.arc(s,a,o,0,7),n.clip(),n.fillStyle="rgba(255,255,255,.62)",n.fillRect(s-o,a-o,o*2,o*2),n.drawImage(r.logo,s-330/2,a-g/2,330,g),n.restore()}if(r.pl===2||r.pl===3){let _=n.getImageData(2524,1320,452,444),w=_.data;for(let b=0;b<444;b++)for(let v=0;v<452;v++){let M=(b*226*2+v)*4,R=Math.hypot(v/2+1262-1374,b/2+660-768);if(R>103)continue;let A=Math.min(1,(103-R)/5),L=(w[M]*.35+w[M+1]*.5+w[M+2]*.15)/255,C=r.pl===2?[L*268,L*272,L*284]:[L*268+18,L*186+2,L*128-6];for(let P=0;P<3;P++)w[M+P]=w[M+P]*(1-A)+Math.max(0,Math.min(255,C[P]))*A}n.putImageData(_,1262*2,660*2)}let l=1e3,c=860,h='Georgia,"Times New Roman",serif',d=(p,g,y,S,_,w,b)=>{let v=y;do{n.font=`${S} ${v}px ${h}`;try{n.letterSpacing=(w||0)+"px"}catch{}v--}while(n.measureText(p).width>(b||c)&&v>14);n.fillStyle=_,n.fillText(p,l,g);try{n.letterSpacing="0px"}catch{}};if(n.textAlign="center",n.textBaseline="alphabetic",r.logo){let g=92*r.logo.width/r.logo.height;n.drawImage(r.logo,l-g/2,66,g,92)}let u=n.createLinearGradient(0,170,0,260);u.addColorStop(0,"#c98f2c"),u.addColorStop(.5,"#a06c14"),u.addColorStop(1,"#7d5009"),d(O("OKLEVÉL"),252,94,"700",u,20),n.strokeStyle="#c39a3e",n.lineWidth=2;for(let p of[-1,1])n.beginPath(),n.moveTo(l+p*26,282),n.lineTo(l+p*330,282),n.stroke();n.save(),n.translate(l,282),n.fillStyle="#c39a3e",n.beginPath();for(let p=0;p<16;p++){let g=p&1?4.5:p%4?9:17;n.lineTo(Math.sin(p*Math.PI/8)*g,-Math.cos(p*Math.PI/8)*g)}n.fill(),n.restore(),d(O("a Zephyr Vitorlás-regattán"),328,30,"italic 400","#3a4664"),d(r.name,412,74,"700","#12295c"),d(`${r.nb} ${O("hajós mezőnyben, a")} ${r.place.i+1}. ${O("pályán")}: ${r.place.n}`,464,30,"400","#3a4664");let f=r.pl<=3?[O("I. HELYEZÉST"),O("II. HELYEZÉST"),O("III. HELYEZÉST")][r.pl-1]:`${r.pl}. ${O("HELYEZÉST")}`,m=r.pl===1?"#a8720f":r.pl===2?"#5d6a7d":r.pl===3?"#93511c":"#12295c";if(r.medal){n.save(),n.shadowColor="rgba(40,30,10,.35)",n.shadowBlur=14,n.shadowOffsetY=6;let p=158,g=p*r.medal.width/r.medal.height;n.font=`700 62px ${h}`;try{n.letterSpacing="3px"}catch{}let y=Math.min(620,n.measureText(f).width);try{n.letterSpacing="0px"}catch{}n.drawImage(r.medal,l-y/2-g-18,484,g,p),n.drawImage(r.medal,l+y/2+18,484,g,p),n.restore()}d(f,560,62,"700",m,3,620),d(O("ért el."),606,30,"400","#3a4664"),d(`${O("Idő")}: ${Jn(r.t)}   ·   ${O(r.lv==="v"?"Versenyző szint":"Szabadidős szint")}${r.lv==="v"&&!r.pen?"   ·   "+O("szabálytalanság nélkül"):""}`,684,26,"400","#3a4664",0,700),n.save(),n.textAlign="right",n.fillStyle="#12295c",n.font=`italic 400 24px ${h}`;let x=new Date;return n.fillText(`Zamárdi, ${x.toLocaleDateString("hu-HU",{year:"numeric",month:"long",day:"numeric"})}`,1470,86),n.restore(),i}function wf(r){let t=r.toDataURL("image/jpeg",.93).split(",")[1],e=atob(t),i=new Uint8Array(e.length);for(let _=0;_<e.length;_++)i[_]=e.charCodeAt(_);let n=841.89,s=595.28,a=14,o=Math.min((n-2*a)/r.width,(s-2*a)/r.height),l=r.width*o,c=r.height*o,h=(n-l)/2,d=(s-c)/2,u=new TextEncoder,f=[],m=[],x=0,p=_=>{let w=typeof _=="string"?u.encode(_):_;f.push(w),x+=w.length},g=(_,w)=>{m[_]=x,p(_+` 0 obj
`+w+`
endobj
`)};p(`%PDF-1.4
`),g(1,"<< /Type /Catalog /Pages 2 0 R >>"),g(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>"),g(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${n} ${s}] /Resources << /XObject << /I 4 0 R >> >> /Contents 5 0 R >>`),m[4]=x,p(`4 0 obj
<< /Type /XObject /Subtype /Image /Width ${r.width} /Height ${r.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${i.length} >>
stream
`),p(i),p(`
endstream
endobj
`);let y=`q ${l.toFixed(2)} 0 0 ${c.toFixed(2)} ${h.toFixed(2)} ${d.toFixed(2)} cm /I Do Q`;g(5,`<< /Length ${y.length} >>
stream
${y}
endstream`);let S=x;return p(`xref
0 6
0000000000 65535 f 
`+[1,2,3,4,5].map(_=>String(m[_]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer
<< /Size 6 /Root 1 0 R >>
startxref
${S}
%%EOF`),new Blob(f,{type:"application/pdf"})}var Tf={"01":{w:1672,h:128,b:126},"02":{w:1672,h:194,b:191},"03":{w:1672,h:237,b:226},"04":{w:1672,h:277,b:275},"05":{w:1672,h:275,b:272},"06":{w:1672,h:288,b:285},"07":{w:1672,h:188,b:186},"08":{w:1672,h:256,b:253},"09":{w:1672,h:275,b:272},"10":{w:1672,h:330,b:327},"11":{w:1672,h:270,b:267},"12":{w:1672,h:291,b:284},"13":{w:1672,h:295,b:280},"14":{w:1672,h:275,b:273},"15":{w:1672,h:234,b:231},"16":{w:1672,h:249,b:246},"17":{w:1672,h:229,b:221},"18":{w:1672,h:349,b:344},"19":{w:1672,h:326,b:324},"20":{w:1672,h:304,b:301}};var Ef=[{y:4,h:90},{y:98,h:90},{y:192,h:80}],Qe=r=>String(r).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Th={palya:null,hajnal:[5.75,7.6],nappal:[11,14.5],naplemente:[18.2,20.2],ejszaka:[21.4,23.4]},Af=()=>matchMedia("(pointer:coarse)").matches,Rl=()=>Math.min(innerWidth,innerHeight)<600,Cl=(r,t)=>{r._t!==t&&(r._t=t,r.textContent=t)},Pl=class{constructor(t,e){this.env=t,this.host=e,this.st=new Tl,this.set=this.st.d.set,this.mode="load",this.t=0,this.inp={rud:0,ease:0,spin:null},this.keys={},this.btn={},this.cam={yaw:0,sd:0,hgt:this.set.hgt,h:this.set.hgt,off:0,offT:-99,pit:0,fly:0},this.fps={n:0,t:0,s:1,lo:0,hi:0},this.img=n=>t.src("img/regatta3d/"+n),this.old=n=>t.src("img/regatta/"+n),this.P=Qi[K(this.st.d.last|0,0,Qi.length-1)];let i=this.el=document.createElement("div");i.className="rg3",i.setAttribute("data-noi18n",""),i.innerHTML=`<style>${xf}</style><canvas class="gl"></canvas><div class="tags"></div><div class="hud off"></div><div class="big hide"></div><div class="msg"></div><div class="screens"></div>`,e.insertBefore(i,e.querySelector(".gm-hd")),this.cv=i.querySelector("canvas.gl"),this.hud=i.querySelector(".hud"),this.tags=i.querySelector(".tags"),this.bigEl=i.querySelector(".big"),this.msgEl=i.querySelector(".msg"),this.scr=i.querySelector(".screens"),this.snd=new Al(t,this.set),this.buildHud(),this.sIco(),this.bind(),this.title(!0),this.load()}$(t){return this.el.querySelector(t)}tex(t){return new Promise(e=>new Ar().load(this.img(t),i=>{i.colorSpace=Be,i.anisotropy=4,e(i)},null,()=>e(null)))}im(t){return new Promise(e=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>e(null),i.src=t})}async load(){let t=e=>{let i=this.$(".load b");i&&(i.style.width=e+"%")};try{t(8);let e=this.q=this.pickQ();await Promise.race([Promise.all(["600","700","800"].map(a=>document.fonts?document.fonts.load(a+" 24px Manrope","Aőű1"):0)).catch(()=>0),new Promise(a=>setTimeout(a,2500))]),this.E=new Xr(this.cv,e),this.el.classList.toggle("lite",!!this.E.Q.lite),t(30);let[i,n,s]=await Promise.all([this.tex("tavol.webp"),this.tex("tavol_n.webp"),this.im(this.env.src("img/zephyr-logo-s.png"))]);this.pj=Tf,this.logo=s,this.E.shore.setFar({day:i,night:n,w:1672,h:272},Ef),t(55),await this.setPlace(this.P),t(80),this.newRace(!0),t(92),await new Promise(a=>setTimeout(a,30)),this.E.light(this.hr(),this.P.sky,0,!0),this.ready=!0,t(100),this.mode==="load"&&this.title(!1)}catch(e){console.error(e),this.fail(e)}}fail(t){this.mode="fail",this.show(`<div class="scr sh on"><div class="pan" style="--w:560px"><h2>${O("A 3D megjelenítés nem indul")}</h2><div class="bd"><p style="font-size:18px;line-height:1.45">${O("Ezen a készüléken vagy böngészőben a 3D rajzolás nem érhető el. Frissítsd a böngészőt, vagy próbáld másik készüléken.")}</p></div></div></div>`)}async setPlace(t){this.P=t;let e=this.pj[t.id];if(this.hid===t.id)return;let[i,n]=await Promise.all([this.tex("p"+t.id+".webp"),this.tex("n"+t.id+".webp")]),s=this.htx;this.hid=t.id,this.htx=[i,n],this.E.shore.setHero({day:i,night:n,w:e.w,h:e.h,b:e.b},0),s&&s.forEach(a=>a&&a.dispose())}hr(){let t=Th[this.set.tod]||this.P.tod,e=this.race,i=e?K(e.t/(e.C.lenTot/4.3+30),0,1):0;return Y(t[0],t[1],i)}sky(){let t=Th[this.set.tod],e=this.P;if(!t)return e.sky;let i=this.set.tod;return i==="ejszaka"?"csillag":i==="naplemente"?e.sky==="csillag"?"este":e.sky:e.sky==="csillag"||e.sky==="este"?"gomoly":e.sky}newRace(t){let e=this.E,i=this.set.n,n=this.env.arc;this.dropRace();let s=this.set.lv==="v"?[.88,1,.955,1]:[.82,.96,.935,.995],o=[...Array(i).keys()].map(u=>{let f=u?(u*7+(this.seedK=this.seedK||0)*3)%(i-1)/Math.max(1,i-2):0;return{n:ul[u].n,look:ul[u],me:u===0,auto:!!t,sk:u?Y(s[0],s[1],f):.95,spd:u?Y(s[2],s[3],f):1}});this.seed=(Date.now()/1e3|0)%99991;let l=this.race=new hl({place:this.P,level:this.set.lv,boats:o,seed:this.seed,prep:this.set.lv==="v"?34:28});this.me&&(this.me=null),this.me=l.me;let c=n&&n.img,h=this.st.d.name,d=df(l.boats.map(u=>({...u.look,me:u.me,logo:u.me?this.logo:null,face:u.me?c:null})),0,!e.Q.lite);if(this.fl=new Ml(e,l.boats,{atlas:d,logo:this.logo}),e.sc.add(this.fl.g),this.wk=new Sl(e,l.boats),this.mk=new wl(e,l),e.sc.add(this.mk.g),this.vt=100,e.water.setWind(this.P.kn,l.W.dir),this.t0=this.vt,this.cam.yaw=this.me.h,this.mapc&&(this.mapc._b=null),this.anC=null,this.buildList(),this.S0=0,this.fov=0,this.log=[],this.inp.spin=null,this.auto=null,this.nx=-1,this.resT=0,t)for(let u of l.boats)u.v=4}dropRace(){let t=this.E;this.race&&(t.sc.remove(this.fl.g),this.fl.free(),t.wsc.clear(),t.sc.remove(this.wk.sp,this.mk.am2),this.wk.free(),t.sc.remove(this.mk.g),this.mk.free(),t.hideRefl.length=0,this.race=null)}show(t,e){this.scr.innerHTML=t||"";let i=this.scr.firstElementChild;i&&requestAnimationFrame(()=>i.classList.add("on")),e||(this.scr.scrollTop=0),this.host.focus&&!this.scr.querySelector("input")&&this.host.focus({preventScroll:!0})}bgImg(){let t=innerHeight>innerWidth;return this.old(t?"kezdo_a.webp":"kezdo_f.webp")}face(t){let e=this.env.arc,i=e&&e.thumb?e.thumb(t||128):null;return i?`<span class="face" style="background-image:url(${i})"></span>`:`<span class="face">${yi.arc}</span>`}title(t){this.mode=t?"load":"title",this.hudOn(!1);let e=this.st.d.name,i=this.P;this.show(`<div class="scr ttl on" style="background-image:linear-gradient(rgba(4,14,34,0) 45%,rgba(4,14,34,.62)),url('${this.bgImg()}')">${t?`<div class="load">${O("A pálya előkészítése…")}<div><b></b></div></div>`:`<button class="rb sn ts" data-a="snd" aria-label="${O("Hang és zene")}" style="background-image:url('${this.img("g_hang.webp")}')"></button><div class="bx"><button class="who gls" data-a="prof">${this.face(104)}<span>${e?Qe(e):O("Add meg a neved és az arcképed!")}</span></button><button class="btn go big1" data-a="go">${yi.play} ${O("Verseny")}: ${i.i+1}. ${Qe(i.n)}</button><div class="row"><button class="btn na" data-a="sel">${O("Pályák")}</button><button class="btn na" data-a="set">${O("Beállítások")}</button><button class="btn na" data-a="rank">${O("Ranglista")}</button><button class="btn na" data-a="rules">${O("Szabályok")}</button></div></div>`}</div>`)}thumb(t){let e=Th[this.set.tod]||t.tod,i=e[0]>19.4||e[0]<5.2,n=e[0]>17.4&&!i;return`<span class="im" style="background-image:${i?"linear-gradient(#071434,#1c3a74)":n?"linear-gradient(#5a7fb8,#ffb877)":e[0]<7?"linear-gradient(#86a9d6,#ffd3ae)":"linear-gradient(#3b86d2,#c9e6f7)"}"><i style="background-image:url('${this.img((i?"n":"p")+t.id+".webp")}');${i?`-webkit-mask-image:url('${this.img("p"+t.id+".webp")}');mask-image:url('${this.img("p"+t.id+".webp")}');-webkit-mask-size:112% auto;mask-size:112% auto;-webkit-mask-position:50% calc(100% - 13px);mask-position:50% calc(100% - 13px);-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat`:n?"filter:sepia(.35) saturate(1.25) brightness(.92)":""}"></i></span>`}sel(){this.mode="sel";let t=this.st.d.med,e=this.st.d.best;this.show(`<div class="scr sh"><div class="pan" style="--w:1060px"><h2>${O("Pályaválasztó")}<small class="hidem">${O("20 helyszín · mindig legalább 3 kerülőbója")}</small></h2><div class="bd"><div class="grid">${Qi.map(n=>`<button class="cc${n===this.P?" sel1":""}" data-a="pl" data-i="${n.i}">${this.thumb(n)}<span class="nr">${n.i+1}</span>${t[n.i]?`<img class="md" src="${this.img("erem_"+["arany","ezust","bronz"][t[n.i]-1]+".webp")}" alt="">`:""}<span class="tx"><b>${Qe(n.n)}</b>${Sh(n,!1)}<small>${O(n.t.n)}</small><small class="w">${n.nr} ${O("kerülés")} · ${n.kn} ${O("csomó")}${e[n.i]?` · ${Wr(e[n.i].t)}`:""}</small></span></button>`).join("")}</div></div><div class="ft"><button class="btn na" data-a="home">‹ ${O("Vissza")}</button></div></div></div>`);let i=this.$(".cc.sel1");i&&i.scrollIntoView({block:"center"})}setts(t){this.mode=this.mode==="pause"?"pause":"set",this.setBack=t||"title";let e=this.set,i=(n,s)=>`<div class="seg">${s.map(([a,o,l])=>`<button data-a="opt" data-k="${n}" data-v="${a}" class="${String(e[n])===String(a)?"on":""}">${O(o)}${l?`<small>${O(l)}</small>`:""}</button>`).join("")}</div>`;this.show(`<div class="scr sh"><div class="pan" style="--w:760px"><h2>${O("Beállítások")}</h2><div class="bd"><div class="fl"><label>${O("Szint")}</label>${i("lv",[["sz","Szabadidős","Ütközni is lehet, nincs büntetés"],["v","Versenyző","Minden szabály él, büntetés: 360°-os forduló"]])}</div><div class="fl"><label>${O("Hajók száma")}</label>${i("n",[[12,"12 hajó"],[14,"14 hajó"],[16,"16 hajó"]])}</div><div class="fl"><label>${O("Napszak")}</label>${i("tod",[["palya","A pályához illő","futam közben is változik"],["hajnal","Hajnal"],["nappal","Nappal"],["naplemente","Naplemente"],["ejszaka","Éjszaka"]])}</div><div class="fl"><label>${O("Segítség a kormányzáshoz")}</label>${i("help",[[1,"Mutasd a jó irányt","zöld ív a szélműszeren"],[0,"Nem kérek"]])}</div>${this.sndBox()}<div class="fl"><label>${O("Képminőség")}</label>${i("q",[["auto","Automatikus"],["1","Takarékos"],["2","Szép"],["3","Legszebb"]])}</div></div><div class="ft"><button class="btn go" data-a="setok">${O("Rendben")}</button></div></div></div>`),this.vols()}sndBox(){let t=this.set,e=(i,n,s,a,o)=>`<div class="fl vol"><label>${O(s)}</label><div class="vr"><button class="sw${t[i]?" on":""}" data-a="opt" data-k="${i}" data-v="${t[i]?0:1}" aria-pressed="${!!t[i]}"><i></i><span>${O(t[i]?a:o)}</span></button><input type="range" min="0" max="100" step="1" value="${Math.round(t[n]*100)}" data-r="${n}" aria-label="${O(s)}" style="--p:${Math.round(t[n]*100)}%"><b>${Math.round(t[n]*100)}%</b></div></div>`;return e("snd","sv","Hangok","Be","Ki")+e("mus","mv","Zene","Szól","Ki")+`<div class="fl"><label>${O("Melyik zene szóljon?")}</label><div class="seg">${El.map(([i,n])=>`<button data-a="trk" data-k="${i}" class="${t.mus&&t.trk===i?"on":""}">${O(n)}</button>`).join("")}</div></div>`}sndP(t){this.sndB=t,this.mode=t==="pause"?"pause":"set",this.show(`<div class="scr sh"><div class="pan" style="--w:600px"><h2>${O("Hang és zene")}</h2><div class="bd">${this.sndBox()}</div><div class="ft"><button class="btn go" data-a="sndok">${O("Rendben")}</button></div></div></div>`),this.vols()}vols(){this.el.querySelectorAll('input[type="range"]').forEach(t=>{let e=t.dataset.r,i=e==="sv"?"snd":"mus",n=s=>{let a=+t.value,o=this.set;o[e]=a/100,t.style.setProperty("--p",a+"%"),t.nextElementSibling.textContent=a+"%";let l=a>0?1:0;if(o[i]!==l){o[i]=l;let c=t.previousElementSibling;c.classList.toggle("on",!!l),c.dataset.v=l?0:1,c.lastChild.textContent=O(l?i==="mus"?"Szól":"Be":"Ki"),this.el.querySelectorAll('[data-a="trk"]').forEach(h=>h.classList.toggle("on",!!o.mus&&h.dataset.k===o.trk)),this.sIco()}this.snd.wake(),this.snd.opt(),s&&(this.st.save(),e==="sv"&&l&&this.snd.play("harang",.4))};t.addEventListener("input",()=>n(!1)),t.addEventListener("change",()=>n(!0)),["keydown","keyup"].forEach(s=>t.addEventListener(s,a=>a.stopPropagation()))})}reBox(){let t=this.$(".bd"),e=t.scrollTop;this.$(".seg [data-k=q]")?(this.setts(this.setBack),this.$(".scr").classList.add("on"),this.$(".bd").scrollTop=e):(t.innerHTML=this.sndBox(),this.vols())}sIco(){this.el.classList.toggle("nema",!this.set.snd&&!this.set.mus)}prof(t){this.pnext=t||null,this.mode="prof";let e=this.env.arc&&this.env.arc.has;this.show(`<div class="scr sh"><div class="pan" style="--w:560px"><h2>${O("Név és arckép")}</h2><div class="bd"><div class="pf">${this.face(264)}<div><p style="margin:0 0 12px;font-size:17px;line-height:1.4">${O("Az arcképed a dobogón, az oklevélen, a ranglistán és a hajód vitorláján is megjelenik. A kép ezen a készüléken marad.")}</p><button class="btn na sm" data-a="foto">${O(e?"Arckép cseréje":"Arckép feltöltése")}</button></div></div><div class="fl"><label>${O("A neved")}</label><input class="nmv" maxlength="22" autocomplete="off" value="${Qe(this.st.d.name)}" placeholder="${O("Írd ide a neved")}"></div></div><div class="ft"><button class="btn go" data-a="profok">${O("Rendben")}</button></div></div></div>`);let i=this.$("input.nmv");["keydown","keyup","keypress"].forEach(n=>i.addEventListener(n,s=>{s.stopPropagation(),n==="keydown"&&s.key==="Enter"&&this.act("profok")}))}brief(){this.mode="brief",this.hudOn(!1),this.cam.fly=0;let t=this.P,e=this.race.C,i=this.set.lv==="v",n=e.route.map(s=>s.gate?`<i class="k">${yi.kapu}</i><em>${O("kapu")}</em>`:s.fin?`<i class="c">${yi.cel}</i>`:`<i>${s.m.n}</i>`).join("<u>›</u>");this.show(`<div class="scr sh"><div class="pan" style="--w:980px"><h2>${t.i+1}. ${Qe(t.n)}<small>${O(t.t.n)}</small></h2><div class="bd"><div class="brf">${Sh(t,!0,this.set.n)}<div><div class="chips"><span>${yi.szel} ${t.kn} ${O("csomó")}</span><span>${yi.hajo} ${this.set.n} ${O("hajó")}</span><span>${O(i?"Versenyző szint":"Szabadidős szint")}</span></div><p>${O(t.t.d)}</p><p>${O(t.tip)}</p><h4>${O("A bóják sorrendje")}</h4><div class="seq">${n}</div><p>${O("Minden bóját teljesen meg kell kerülni, balkézről: a bója a hajó bal oldalán marad, és balra fordulsz körülötte.")} ${e.route.some(s=>s.gate)?O("A kapunál a két bója között kell átmenni."):""} ${O("Aki kihagy egyet, annak vissza kell mennie érte, mert a befutó csak így érvényes.")}</p><p>${i?`<b style="color:#ffdf96">${O("Szabályok:")}</b> ${O("a jobbcsapáson haladónak elsőbbsége van, a bójához nem érhetsz hozzá. Szabálytalanságért 360°-os fordulót kell tenned, még a befutó előtt.")}`:O("Ütközni is lehet: nincs büntetés, csak lassulsz. A vitorlákat a legénység állítja, neked csak kormányozni kell.")}</p></div></div></div><div class="ft"><button class="btn na" data-a="sel">‹ ${O("Pályák")}</button><button class="btn go" data-a="start">${O("Rajthoz")} ›</button></div></div></div>`)}start(){this.show(""),this.mode="race",this.t0=this.vt,this.fps.a=[],this.hudOn(!0),this.big(null),this.cam.yaw=this.me.h,this.cam.fly=0,this.snd.start(),this.say(O("Várj a rajtvonal mögött a rajtig!"),"",4.5),this.lastC=99,this.st.d.tour||this.tour(0)}tour(t){let e=Af(),i=[[".bl","Kormányzás",e?"A két nagy nyíllal fordítod a hajót balra és jobbra. A vitorlákat a legénység állítja.":"A ← és → billentyűvel vagy a két nagy nyíllal fordítod a hajót. A vitorlákat a legénység állítja."],[".wind","Szélműszer","A kék nyíl mutatja, honnan fúj a szél. A piros mezőbe, a széllel szembe nem lehet vitorlázni. Fordulj arra, amerre a zöld ív mutat!"],[".pos","A következő bója","Itt látod a helyezésed, az időt és a következő bóját. A bóját a megadott oldalról kell megkerülni, a vízen nyilak mutatják az utat."],["[data-h=tack]","Forduló","Egy gombnyomásra átfordul a hajó a másik oldalra."+(e?"":" Billentyűn: szóköz.")],[".cam","Nézet magassága","Ezzel a csúszkával távolíthatod a kamerát: a fedélzettől egészen addig, hogy az egész pálya látszik előtted."+(e?" Két ujjal is megy.":" Az egér görgőjével is megy.")]];if(t>=i.length){this.st.d.tour=1,this.st.save(),this.show(""),this.mode="race",this.t0=this.vt;return}this.mode="tour";let[n,s,a]=i[t],o=this.$(n),l=o.getBoundingClientRect(),c=this.el.getBoundingClientRect(),h=c.width,d=c.height,u=8,f=l.left-c.left-u,m=l.top-c.top-u,x=l.width+u*2,p=l.height+u*2,g=Math.min(400,h-28),y=m+p/2<d/2,S=K(f+x/2-g/2,14,h-g-14);this.show(`<div class="scr on tour"><i class="ring" style="left:${f}px;top:${m}px;width:${x}px;height:${p}px;border-radius:${n===".wind"||n===".bl"||n[0]==="["?999:18}px"></i><div class="pan" style="position:absolute;width:${g}px;left:${S}px;${y?`top:${Math.min(m+p+14,d-250)}px`:`bottom:${d-m+14}px`}"><h2>${O(s)}<small>${t+1}/${i.length}</small></h2><div class="bd"><p style="margin:0;font-size:18px;line-height:1.42">${O(a)}</p></div><div class="ft"><button class="btn na sm" data-a="tour" data-i="99">${O("Kihagyom")}</button><button class="btn go" data-a="tour" data-i="${t+1}">${O(t<i.length-1?"Tovább":"Mehet!")} ›</button></div></div></div>`)}pause(){this.mode==="race"&&(this.mode="pause",this.hudOn(!1),this.show(`<div class="scr sh"><div class="pan" style="--w:430px"><h2>${O("Szünet")}</h2><div class="bd" style="display:grid;gap:12px"><button class="btn go" data-a="res">${yi.play} ${O("Folytatás")}</button><button class="btn na" data-a="again">${yi.ujra} ${O("Újrakezdés")}</button><button class="btn na" data-a="psel">${O("Pályák")}</button><button class="btn na" data-a="snd">${O("Hang és zene")}</button><button class="btn na" data-a="pset">${O("Beállítások")}</button><button class="btn na" data-a="prules">${O("Szabályok")}</button></div></div></div>`))}resume(){this.show(""),this.mode="race",this.hudOn(!0)}rules(t){this.rback=t||"title";let e=[28,10,11,12,13,18,15,16,21,31];this.mode=t==="pause"?"pause":"rules",this.show(`<div class="scr sh"><div class="pan" style="--w:820px"><h2>${O("Szabályok")}<small>${O("a Vitorlázás Versenyszabályai szerint")}</small></h2><div class="bd"><div class="rl"><div><b>${O("Jobbcsapás")}:</b> ${O("a szél a hajó jobb oldala felől jön.")} <b>${O("Balcsapás")}:</b> ${O("a szél a bal oldal felől jön.")}</div>${e.map(i=>`<div><b>${i}. ${O(en[i][0])}.</b> ${O(en[i][1])}</div>`).join("")}<div><b>${O("Büntetés")}:</b> ${O("a versenykiírásunk szerint minden szabálytalanságért egy teljes, 360°-os fordulót kell tenni, távol a többiektől. Amíg nincs meg, a befutó nem érvényes.")}</div><div><b>${O("Szabadidős szint")}:</b> ${O("nincs büntetés, ütközni is lehet. A gépi ellenfelek itt is igyekeznek kitérni.")}</div></div></div><div class="ft"><button class="btn go" data-a="rback">${O("Rendben")}</button></div></div></div>`)}results(){this.mode="done",this.hudOn(!1);let t=this.race;if(!this.res){t.finishAll();let h=this.me,d=t.ord.slice().sort((g,y)=>g.fin-y.fin),u=d.indexOf(h)+1,f=h.finT-0,m={n:this.st.d.name||O("Játékos"),c:this.P.i,lv:this.set.lv,t:f,pl:u,nb:t.boats.length,d:Date.now(),pen:h.pens.length},x=this.env.arc&&this.env.arc.thumb?this.env.arc.thumb(56):null;x&&(m.a=x);let p=h.dnf?{}:this.st.add(m);h.dnf||this.st.cupAdd(this.P.i,d.map(g=>g.i)),this.res={ord:d,pl:u,t:f,inf:p,r:m},this.st.d.last=this.P.i,this.st.save()}let{ord:e,pl:i,t:n,inf:s}=this.res,a=this.me,o=i<=3&&!a.dnf?["arany","ezust","bronz"][i-1]:null,l=(h,d)=>`<tr class="${h.me?"me":""}"><td class="n">${d<3&&!h.dnf?`<img class="mm" src="${this.img("erem_"+["arany","ezust","bronz"][d]+".webp")}" alt="${d+1}.">`:d+1+"."}</td><td><span class="dot" style="background:${h.look.c}"></span>${h.me?Qe(this.st.d.name||O("Te"))+" – ":""}${Qe(h.n)}</td><td class="n hidem">${h.dnf?"":d?"+"+Jn(h.finT-e[0].finT):""}</td><td class="n">${h.dnf?O("nem ért be"):Jn(h.finT)}</td></tr>`,c=a.pens;this.show(`<div class="scr sh"><div class="pan" style="--w:760px"><h2>${o?`<img src="${this.img("erem_"+o+".webp")}" style="height:62px;margin:-8px 0" alt="">`:""}${a.dnf?O("Nem értél be"):`${i}. ${O("hely")}`}<small>${Qe(this.P.n)}<br>${a.dnf?"":Jn(n)}${s.record?" · "+O("pályacsúcs!"):""}</small></h2><div class="bd"><table>${e.map(l).join("")}</table>${c.length?`<h3 style="margin:16px 0 8px;font-size:19px;color:#ffdf96">${O("Szabálytalanságaid")}</h3><div class="rl">${c.map(h=>`<div><b>${Wr(Math.max(0,h.t))} · ${h.rule}. ${O(en[h.rule][0])}.</b> ${O(en[h.rule][1])} ${this.why(h)}</div>`).join("")}</div>`:""}</div><div class="ft">${o?`<button class="btn go" data-a="award">${yi.erem} ${O(this.award?"Éremátadás":"Oklevél")}</button>`:a.dnf?"":`<button class="btn na" data-a="cert">${O("Oklevél")}</button>`}<button class="btn na" data-a="again">${yi.ujra} ${O("Újra")}</button><button class="btn ${o?"na":"go"}" data-a="next">${this.P.i<Qi.length-1?O("Következő pálya"):O("Pályák")} ›</button></div></div></div>`)}why(t){let e=t.vic;if(t.rule===31)return"";let i=n=>O(n>0?"jobbcsapáson":"balcsapáson");return e?`<br><small style="font-size:15px;opacity:.9">${O("Te")} ${i(t.side)}, ${Qe(e.n)} ${i(t.vside)}.</small>`:""}rank(t){this.mode="rank",t=t||"cup";let e=this.st.d,i=(s,a)=>`<button data-a="rtab" data-v="${s}" class="${t===s?"on":""}">${O(a)}</button>`,n="";if(t==="cup"){let s=this.st.cupTable();n=s.k?`<p style="margin:0 0 10px;font-size:17px">${O("Balatoni Kupa – minden pályán az utolsó futamod számít.")} ${s.k}/20 ${O("pálya")}</p><table><tr><th class="n"></th><th>${O("Hajó")}</th><th class="n">${O("Pont")}</th></tr>${s.rows.map((a,o)=>{let l=ul[a.i];return`<tr class="${a.i===0?"me":""}"><td class="n">${o+1}.</td><td>${a.i===0?`<span class="f2" ${this.env.arc&&this.env.arc.has?`style="background-image:url(${this.env.arc.thumb(68)})"`:""}>${this.env.arc&&this.env.arc.has?"":yi.arc}</span>`:`<span class="dot" style="background:${l.c}"></span>`}${a.i===0?Qe(e.name||O("Te"))+" – ":Qe(l.k)+" – "}${Qe(l.n)}</td><td class="n">${a.p}</td></tr>`}).join("")}</table>`:`<p style="font-size:18px">${O("Még nincs befutott futamod. Indulj el az első pályán!")}</p>`}else if(t==="rec"){let s=Qi.map(a=>[a,e.rec.filter(o=>o.c===a.i).sort((o,l)=>o.t-l.t).slice(0,5)]).filter(a=>a[1].length);n=s.length?s.map(([a,o])=>`<h3 style="margin:14px 0 4px;font-size:19px;color:#ffdf96">${a.i+1}. ${Qe(a.n)}</h3><table>${o.map((l,c)=>`<tr><td class="n">${c+1}.</td><td><span class="f2" ${l.a?`style="background-image:url(${l.a})"`:""}>${l.a?"":yi.arc}</span>${Qe(l.n)}</td><td class="hidem">${O(l.lv==="v"?"Versenyző":"Szabadidős")}</td><td class="n">${l.pl}. ${O("hely")}</td><td class="n">${Jn(l.t)}</td></tr>`).join("")}</table>`).join(""):`<p style="font-size:18px">${O("Még nincs pályacsúcs.")}</p>`}else{let s=Qi.filter(o=>e.med[o.i]),a=o=>s.filter(l=>e.med[l.i]===o).length;n=`<div style="display:flex;gap:22px;justify-content:center;margin:4px 0 14px">${["arany","ezust","bronz"].map((o,l)=>`<div style="text-align:center;font-size:26px;font-weight:800"><img src="${this.img("erem_"+o+".webp")}" style="height:118px;display:block;opacity:${a(l+1)?1:.35}" alt="">${a(l+1)}</div>`).join("")}</div>${s.length?`<table>${s.map(o=>`<tr><td><img class="mm" src="${this.img("erem_"+["arany","ezust","bronz"][e.med[o.i]-1]+".webp")}" alt=""></td><td>${o.i+1}. ${Qe(o.n)}</td><td class="n">${e.best[o.i]?Jn(e.best[o.i].t):""}</td></tr>`).join("")}</table>`:`<p style="font-size:18px;text-align:center">${O("Érem az első három helyért jár.")}</p>`}`}this.show(`<div class="scr sh"><div class="pan" style="--w:800px"><h2>${O("Ranglista")}</h2><div class="bd"><div class="seg" style="margin-bottom:14px">${i("cup","Balatoni Kupa")}${i("rec","Pályacsúcsok")}${i("med","Érmeim")}</div>${n}</div><div class="ft"><button class="btn na" data-a="home">‹ ${O("Vissza")}</button></div></div></div>`)}async cert(){this.mode="cert";let t=this.res;if(!t)return;this.show(`<div class="scr cert"><p style="font-size:20px;font-weight:800">${O("Az oklevél készül…")}</p></div>`);let e=await this.im(this.img("oklevel.webp")),i=t.pl<=3?await this.im(this.img("erem_"+["arany","ezust","bronz"][t.pl-1]+".webp")):null,s=(this.cc=Sf({bg:e,medal:i,logo:this.logo,face:this.env.arc&&this.env.arc.img,name:this.st.d.name||O("Játékos"),pl:t.pl,nb:t.r.nb,place:this.P,t:t.t,lv:this.set.lv,pen:t.r.pen})).toDataURL("image/jpeg",.92);this.cu=s,this.show(`<div class="scr cert"><img class="ck" src="${s}" alt="${O("Oklevél")}"><div class="ft"><button class="btn go" data-a="cpng">${yi.le} ${O("Letöltés")}</button><button class="btn na" data-a="cpdf">${yi.le} PDF</button><button class="btn na" data-a="cprn">${yi.nyomt} ${O("Nyomtatás")}</button><button class="btn na" data-a="cback">${O("Bezárás")}</button></div></div>`)}elo(){return/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/i.test(location.hostname)?(this.say(O("Ebben az előnézetben nem lehet letölteni és nyomtatni. A weboldalon ez a gomb működik."),"",5),!0):!1}dl(t,e){let i=URL.createObjectURL(t),n=document.createElement("a");n.href=i,n.download=e,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(i),8e3)}cname(t){return"Zephyr-regatta-oklevel-"+(this.st.d.name||"jatekos").normalize("NFD").replace(/[^\w]+/g,"")+"."+t}print(){let t=document.createElement("style");t.id="rg3prn",t.textContent="@media screen{#rg3pi{display:none}}@media print{@page{size:A4 landscape;margin:8mm}html,body{background:#fff!important;margin:0!important;height:auto!important;overflow:visible!important}body>*{display:none!important}#rg3pi{display:block!important;position:static!important;width:100%!important;height:auto!important;max-height:190mm;object-fit:contain}}";let e=new Image;e.id="rg3pi",e.onload=()=>{document.head.appendChild(t),document.body.appendChild(e);let i=()=>{t.remove(),e.remove(),removeEventListener("afterprint",i)};addEventListener("afterprint",i),setTimeout(()=>{try{window.print()}catch{}setTimeout(i,6e4)},60)},e.src=this.cu}act(t,e){switch(e=e||{},this.snd.click(),t){case"go":if(!this.st.d.name&&!this.asked){this.asked=!0,this.prof("go");return}this.go(this.P);break;case"pl":this.go(Qi[+e.i]);break;case"sel":this.sel();break;case"psel":this.sel();break;case"home":this.title(!1);break;case"set":this.setts("title");break;case"pset":this.setts("pause");break;case"prof":this.prof();break;case"foto":this.env.arc.editor(()=>{let i=this.$("input.nmv");i&&(this.st.d.name=i.value.trim().slice(0,22)),this.prof(this.pnext)});break;case"profok":{let i=this.$("input.nmv");this.st.d.name=(i?i.value:"").trim().slice(0,22),this.st.save(),document.activeElement&&document.activeElement.blur(),this.host.focus&&this.host.focus(),this.pnext==="go"?this.go(this.P):this.title(!1);break}case"trk":this.set.trk=e.k,this.set.mus=1,this.set.mv>.02||(this.set.mv=.5),this.st.save(),this.snd.opt(),this.sIco(),this.reBox();break;case"snd":this.sndP(this.mode==="pause"?"pause":"title");break;case"sndok":this.sndB==="pause"?this.act("res"):this.title(!1);break;case"opt":{let i=e.v;if(this.set[e.k]=e.k==="n"||e.k==="help"||e.k==="snd"||e.k==="mus"?+i:i,e.k==="snd"&&+i&&!(this.set.sv>.02)&&(this.set.sv=.7),e.k==="mus"&&+i&&!(this.set.mv>.02)&&(this.set.mv=.5),this.st.save(),this.snd.opt(),e.k==="snd"||e.k==="mus"){this.sIco(),this.reBox();break}(e.k==="q"||e.k==="n"||e.k==="lv")&&(this.dirty=e.k==="q"?2:Math.max(this.dirty||0,1));let n=this.$(".bd"),s=n.scrollTop;this.setts(this.setBack),this.$(".scr").classList.add("on"),this.$(".bd").scrollTop=s;break}case"setok":this.setBack==="pause"?(this.dirty=0,this.pauseBack()):this.title(!1);break;case"start":this.start();break;case"res":this.resume();break;case"again":this.go(this.P);break;case"next":this.P.i<Qi.length-1?this.go(Qi[this.P.i+1]):this.sel();break;case"rules":this.rules("title");break;case"prules":this.rules("pause");break;case"rback":this.rback==="pause"?this.pauseBack():this.title(!1);break;case"rank":this.rank("cup");break;case"rtab":this.rank(e.v),this.$(".scr").classList.add("on");break;case"cert":this.cert();break;case"award":this.award?this.award():this.cert();break;case"cback":this.results();break;case"cpng":if(this.elo())return;this.cc.toBlob(i=>this.dl(i,this.cname("png")),"image/png");break;case"cpdf":if(this.elo())return;this.dl(wf(this.cc),this.cname("pdf"));break;case"cprn":if(this.elo())return;this.print();break;case"tour":this.tour(+e.i);break}}pauseBack(){this.mode="race",this.pause()}async go(t){if(this.busy)return;this.busy=!0,this.res=null;let e=this.show(`<div class="scr sh on"><div class="load" style="bottom:46%">${O("A pálya előkészítése…")}<div><b style="width:60%"></b></div></div></div>`);this.hudOn(!1),this.mode="wait",await new Promise(i=>setTimeout(i,40)),this.set.q==="auto"&&this.fps.bad&&this.q>0&&(this.st.d.aq=this.q-1,this.st.save(),this.dirty=2,this.fps.bad=0);try{if(this.dirty===2){this.fps.s=1,this.fps.cap=9,this.fps.lo=this.fps.hi=0,this.dropRace(),this.E.free();let i=this.cv.cloneNode();this.cv.replaceWith(i),this.cv=i,this.hid=null,this.dirty=0,await this.load2(t)}else await this.setPlace(t);this.dirty=0,this.seedK=(this.seedK||0)+1,this.newRace(!1),this.E.light(this.hr(),this.sky(),this.t,!0),this.warm(),this.brief()}catch(i){console.error(i),this.fail(i)}this.busy=!1}warm(){let t=this.mode,e=this.busy;this.mode="brief",this.busy=!1;let i=this.mk.am2,n=i.visible;try{this.E.gl.compile(this.E.sc,this.E.cam),this.draw(),i.visible=!0,this.E.render()}catch(s){console.warn(s)}i.visible=n,this.mode=t,this.busy=e}pickQ(){if(this.set.q!=="auto")return+this.set.q;let e=Af()&&Rl()?1:(navigator.hardwareConcurrency||4)>=8?3:2;return this.st.d.aq!=null&&(e=Math.min(e,this.st.d.aq)),e}async load2(t){let e=this.q=this.pickQ();this.E=new Xr(this.cv,e),this.el.classList.toggle("lite",!!this.E.Q.lite),this.bindCv();let[i,n]=await Promise.all([this.tex("tavol.webp"),this.tex("tavol_n.webp")]);this.E.shore.setFar({day:i,night:n,w:1672,h:272},Ef),await this.setPlace(t)}buildHud(){let t=e=>`background-image:url('${this.img("g_"+e+".webp")}')`;this.hud.innerHTML=`<div class="pos gls"><div class="p1"><span class="pl">–</span><span class="pn"></span><span class="tm">0:00</span></div><div class="nx"><i>1</i><span></span></div><div class="pb"></div></div><div class="lst gls"></div><div class="wind pe" data-h="mapt"><img src="${this.img("muszer.webp")}" alt=""><canvas width="400" height="400"></canvas></div><div class="wtx gls"><div class="w1"><span></span><small></small></div><div class="w2"><div><b>0</b>${O("szél")}<span class="hidem">, ${O("csomó")}</span></div><div><b>0</b>${O("sebesség")}</div></div></div><div class="map gls"><canvas width="408" height="380"></canvas></div><button class="rb pz" data-h="pause" aria-label="${O("Szünet")}" style="${t("szunet")}"></button><button class="rb sn" data-h="snd" aria-label="${O("Hang és zene")}" style="${t("hang")}"></button><button class="rb bl" data-h="L" aria-label="${O("Balra")}" style="${t("bal")}"></button><button class="rb br" data-h="R" aria-label="${O("Jobbra")}" style="${t("jobb")}"></button><div class="mid"><button class="rb" data-h="tack" aria-label="${O("Forduló")}" style="${t("fordulo")}"><span>${O("Forduló")}</span></button><button class="rb hide" data-h="spin" aria-label="${O("Spinakker")}" style="${t("spinakker")}"><span>${O("Spinakker")}</span></button><button class="rb hide pen" data-h="pen" aria-label="360°" style="${t("kor")}"><span>360°</span></button></div><div class="cam gls pe"><img src="${this.img("g_nezet.webp")}" alt=""><div class="tr" role="slider" aria-label="${O("Nézet magassága")}"><div class="kn"></div></div></div><div class="camn gls"></div>`,this.h={pl:this.$(".pos .pl"),pn:this.$(".pos .pn"),tm:this.$(".pos .tm"),nx:this.$(".pos .nx i"),nt:this.$(".pos .nx span"),pb:this.$(".pb"),ls:this.$(".lst"),w:this.$(".wind canvas"),wt:this.$(".wtx"),kn:this.$(".cam .kn"),cn:this.$(".camn"),sp:this.$('[data-h="spin"]'),pe:this.$('[data-h="pen"]'),tk:this.$('[data-h="tack"]')},this.mapc=this.$(".map canvas"),this.knob(),this.tag=document.createElement("div"),this.tag.className="tag",this.tag.innerHTML='<b><i>1</i></b><em class="ar"></em><span></span>',this.sel1=document.createElement("div"),this.sel1.className="sel",this.tags.append(this.tag,this.sel1),this.tags.style.display="none",this.nmE=Array.from({length:5},()=>{let e=document.createElement("div");return e.className="nm",e.innerHTML="<i></i><span></span>",this.tags.appendChild(e),e}),this.hailE=document.createElement("div"),this.hailE.className="nm hail",this.hailE.style.display="none",this.tags.appendChild(this.hailE)}buildList(){this.h.ls.innerHTML=this.race.boats.map(()=>"<div><u></u><i></i><span></span><em></em></div>").join(""),this.h.pb.innerHTML=this.race.C.route.map(()=>"<b></b>").join("")}hudOn(t){this.hud.classList.toggle("off",!t),this.tags.style.display=t?"":"none",t||(this.msgEl.innerHTML="",this.bigEl.classList.add("hide"),this.btn={})}knob(){this.h.kn.style.top=`calc(16px + ${(1-this.cam.hgt)*100}% - ${(1-this.cam.hgt)*32}px)`}setH(t){this.cam.hgt=K(t,0,1),this.knob(),this.set.hgt=+this.cam.hgt.toFixed(3);let e=this.cam.hgt<.12?"Fedélzet":this.cam.hgt<.42?"Hajó mögött":this.cam.hgt<.78?"Távolabbról":"Egész pálya";this.h.cn.textContent=O("Nézet")+": "+O(e),this.h.cn.classList.add("on"),clearTimeout(this.cnT),this.cnT=setTimeout(()=>{this.h.cn.classList.remove("on"),this.st.save()},1100)}say(t,e,i,n){let s=document.createElement("div");for(s.className="gls "+(e||""),s.innerHTML=Qe(t)+(n?`<small>${Qe(n)}</small>`:""),this.msgEl.appendChild(s);this.msgEl.children.length>(Rl()?2:3);)this.msgEl.firstChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),380)},(i||3)*1e3)}big(t,e,i){let n=this.bigEl;if(t==null){n.classList.add("hide");return}n.className="big"+(i?" go":""),n.innerHTML=(e?`<small>${Qe(e)}</small>`:"")+Qe(t)}bindCv(){let t=this.cv,e=this.ptr=new Map;t.addEventListener("pointerdown",n=>{e.set(n.pointerId,[n.clientX,n.clientY]);try{t.setPointerCapture(n.pointerId)}catch{}this.pin=null,n.preventDefault(),this.host.focus&&this.host.focus({preventScroll:!0})}),t.addEventListener("pointermove",n=>{let s=e.get(n.pointerId);if(s&&(e.size===1&&this.mode==="race"&&(this.cam.off=K(this.cam.off-(n.clientX-s[0])*.006,-Math.PI,Math.PI),this.cam.pit=K(this.cam.pit+(n.clientY-s[1])*.0022,-.3,.45),this.cam.offT=this.t),s[0]=n.clientX,s[1]=n.clientY,e.size===2)){let[a,o]=[...e.values()],l=Math.hypot(a[0]-o[0],a[1]-o[1]);this.pin&&this.setH(this.cam.hgt-(l-this.pin)*.0032),this.pin=l}});let i=n=>{e.delete(n.pointerId),this.pin=null};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("wheel",n=>{this.mode==="race"&&this.setH(this.cam.hgt+K(n.deltaY,-60,60)*9e-4),n.preventDefault()},{passive:!1}),["touchstart","touchmove"].forEach(n=>t.addEventListener(n,s=>s.cancelable&&s.preventDefault(),{passive:!1}))}bind(){this.bindCv();let t=this.el;this.scr.addEventListener("click",s=>{let a=s.target.closest("[data-a]");a&&(s.stopPropagation(),this.act(a.dataset.a,a.dataset))}),["touchstart","touchmove","pointerdown","pointermove","wheel"].forEach(s=>this.scr.addEventListener(s,a=>a.stopPropagation(),{passive:!0})),this.hud.addEventListener("pointerdown",s=>{let a=s.target.closest("[data-h]");if(!a)return;s.preventDefault();let o=a.dataset.h;try{a.setPointerCapture(s.pointerId)}catch{}this.snd.wake(),o==="L"||o==="R"?(this.btn[o]=1,a.classList.add("on"),this.auto=null):o==="tack"?this.tack():o==="spin"?this.spinT():o==="pen"?this.penT():o==="pause"?this.pause():o==="snd"?this.mode==="race"&&(this.mode="pause",this.hudOn(!1),this.sndP("pause")):o==="mapt"&&this.$(".map").classList.toggle("hide")});let e=s=>{let a=s.target.closest&&s.target.closest("[data-h]");a&&(a.dataset.h==="L"||a.dataset.h==="R")&&(this.btn[a.dataset.h]=0,a.classList.remove("on"))};this.hud.addEventListener("pointerup",e),this.hud.addEventListener("pointercancel",e),this.hud.addEventListener("lostpointercapture",e),this.hud.addEventListener("contextmenu",s=>s.preventDefault());let i=this.$(".cam .tr"),n=s=>{let a=i.getBoundingClientRect();this.setH(1-(s.clientY-a.top-16)/(a.height-32))};i.addEventListener("pointerdown",s=>{this._cd=1;try{i.setPointerCapture(s.pointerId)}catch{}n(s),s.preventDefault(),s.stopPropagation()}),i.addEventListener("pointermove",s=>{this._cd&&n(s)}),["pointerup","pointercancel"].forEach(s=>i.addEventListener(s,()=>{this._cd=0})),this.hud.addEventListener("wheel",s=>{this.mode==="race"&&this.setH(this.cam.hgt+K(s.deltaY,-60,60)*9e-4)},{passive:!0}),this.vis=()=>{document.hidden&&this.mode==="race"&&this.pause(),document.hidden?this.snd.quiet():this.snd.again(this.mode==="race"||this.mode==="pause")},document.addEventListener("visibilitychange",this.vis)}key(t,e){let i=t.length===1?t.toLowerCase():t;if(i==="ArrowLeft"||i==="a")this.keys.L=e,e&&(this.auto=null);else if(i==="ArrowRight"||i==="d")this.keys.R=e,e&&(this.auto=null);else if(i==="ArrowDown")this.keys.E=e;else if(e)if(this.mode==="race")i===" "?this.tack():i==="s"?this.spinT():i==="x"?this.penT():i==="p"?this.pause():i==="ArrowUp"||i==="PageUp"||i==="+"?this.setH(this.cam.hgt+.07):i==="PageDown"||i==="-"?this.setH(this.cam.hgt-.07):i==="c"?this.setH(this.cam.hgt<.12?.3:this.cam.hgt<.42?.6:this.cam.hgt<.78?1:0):i==="m"?this.$(".map").classList.toggle("hide"):i==="h"&&(this.set.snd=this.set.snd?0:1,this.st.save(),this.snd.opt(),this.sIco(),this.say(O(this.set.snd?"Hangok bekapcsolva":"Hangok kikapcsolva"),"",1.6));else if(this.mode==="pause"&&i==="p")this.act("res");else if(this.mode==="tour"&&(i==="Enter"||i===" ")){let n=this.$(".tour .btn.go");n&&n.click()}else this.mode==="brief"&&(i==="Enter"||i===" ")?this.act("start"):this.mode==="title"&&i==="Enter"&&this.act("go")}tack(){let t=this.me;if(this.mode!=="race"||t.fin)return;let e=Math.abs(t.twa);if(e<95*ut)this.auto={h:t.twd+t.side*ye,k:"t"};else{let i=Math.max(e,142*ut);this.auto={h:t.twd+t.side*i,k:"g",s:t.side}}this.snd.click()}spinT(){let t=this.me;if(Math.abs(t.twa)<70*ut&&t.spT<.5){this.say(O("Spinakkert csak raumban és hátszélben lehet húzni."),"",2.6);return}this.inp.spin=!(t.spT>.5),this.spMan=this.t}penT(){let t=this.me;if(!t.pen||this.mode!=="race")return;let e=Math.abs(t.twa)<95*ut?t.twa>0?-1:1:t.twa>0?1:-1;this.auto={spin:e,n:t.pen,w:0},this.snd.click()}freeTurn(t){let e=this.me,i=this.race,n=5.6,s=e.x+Math.cos(e.h)*n*t+Ft(e.h)*2,a=e.z+Math.sin(e.h)*n*t+Bt(e.h)*2,o=99;for(let l of i.obst)o=Math.min(o,Zt(l.x-s,l.z-a)-11.5);for(let l of i.cb)o=Math.min(o,Zt(l.x-s,l.z-a)-16);for(let l of i.boats)if(l!==e&&!l.gone)for(let c=0;c<6;c+=1.5)o=Math.min(o,Zt(l.x+Ft(l.h)*l.v*c-s,l.z+Bt(l.h)*l.v*c-a)-13.5);return o}steer(t){let e=this.me,i=this.keys.L||this.btn.L?1:0,s=(this.keys.R||this.btn.R?1:0)-i;this.hold=s?(this.hold||0)+t:0,s&&(s*=Y(.55,1,K(this.hold/.32,0,1)));let a=this.auto;if(a&&!s)if(a.spin){if(!a.go){let o=this.freeTurn(a.spin),l=this.freeTurn(-a.spin);if(o>0||a.w>6)a.go=1;else if(l>0)a.spin=-a.spin,a.go=1;else{a.w+=t,a.m||(a.m=1,this.say(O("Előbb szabad vízre megyünk, aztán fordulunk."),"",2.4));let c=te(this.race.nav(e).rec-e.h);s=K(c*2-e.w*.85,-1,1)}a.go&&(e.acc=0)}a.go&&(s=a.spin,e.spin=a.spin),e.pen<a.n&&(this.auto=null,e.spin=0)}else{let o=te(a.h-e.h);s=K(o*2.6-e.w*.85,-1,1),Math.abs(o)<3*ut&&Math.abs(e.w)<.12&&(this.auto=null)}else a||(e.spin=e.pen&&Math.abs(e.acc)>1.2?Math.sign(e.acc):0);s&&!a&&(e.spin=e.pen&&Math.abs(e.acc)>1.2?Math.sign(e.acc):0),this.inp.rud=s,this.inp.ease=this.keys.E?1:0,this.inp.spin!=null&&this.t-(this.spMan||0)>9&&(this.inp.spin=null)}step(t,e){if(!this.ready||this.busy)return;{let s=this._n0&&e?Math.min(.1,(e-this._n0)/1e3):t;this._n0=e,s>.09&&(this._sd=0,this._er=0),this._sd=this._sd?this._sd+(s-this._sd)*.12:s,this._er=(this._er||0)+s-this._sd;let a=K(this._er*.15,-.004,.004);t=K(this._sd+a,.002,.05),this._er-=a}this._dt=t,this.t+=t;let i=this.race;if(!i)return;let n=this.mode==="race";if(n){this.steer(t);let s=t>.026?2:1;for(let a=0;a<s;a++)i.step(t/s,this.inp);this.vt+=t,this.events(),this.flow(t)}else(this.mode==="brief"||this.mode==="title"||this.mode==="done"||this.mode==="award")&&(this.vt+=t);n&&this.sndEv(),this.snd.frame(t,this,n)}sndEv(){let t=this.me,e=this._sv&&this._sv.b===t?this._sv:this._sv={b:t,t:t.tackT,g:t.gybeT,s:t.spT>.5};t.tackT!==e.t&&(e.t=t.tackT,this.snd.winch(.3)),t.gybeT!==e.g&&(e.g=t.gybeT,this.snd.boom(),this.snd.winch(.24));let i=t.spT>.5;i!==e.s&&(e.s=i,this.snd.spin(i))}flow(t){let e=this.race,i=this.me;if(e.t<0){let n=Math.ceil(-e.t);n!==this.lastC&&(this.lastC=n,n<=10?(this.big(n,O("Rajtig")),this.snd.beep(n<=5)):(n===20||n===15)&&this.say(n+" "+O("másodperc a rajtig"),"",1.8))}i.fin&&!this.finT0&&(this.finT0=this.t),i.fin&&this.t-this.finT0>4.2&&(this.finT0=0,this.results()),i.fin||(this.finT0=0),e.first&&!i.fin&&e.t>e.first+240&&(this.say(O("Lejárt az időkorlát."),"r",3),this.results())}events(){let t=this.race,e=this.me;for(let i of t.ev)switch(i.k){case"start":this.big(O("RAJT!"),"",1),setTimeout(()=>this.big(null),1500),this.snd.horn(1);break;case"ocs":i.b.me&&(this.say(O("Korai rajt!"),"r",5,O("Menj vissza teljesen a rajtvonal mögé, és rajtolj újra.")),this.snd.horn(.5));break;case"early":this.say(O("Korán értél a vonalhoz – pár másodpercig lassabb leszel."),"",3.4);break;case"ocsOk":i.b.me&&this.say(O("Rendben, most már rajtolhatsz!"),"g",3);break;case"cross":i.b.me&&t.t>4&&this.say(O("Átlépted a rajtvonalat, mehet!"),"g",2.2);break;case"round":if(i.b.me){let n=t.C.route[i.leg-1],s=t.C.route[i.leg];this.snd.ding(),this.say(n.gate?O("Kapu teljesítve!"):n.m.n+". "+O("bója megkerülve!"),"g",2.2,s.fin?O("Irány a befutó!"):s.gate?O("Következik a kapu"):O("Következik a")+" "+s.m.n+". "+O("bója"))}break;case"wrong":i.b.me&&(this.say(O("Rossz oldalról mentél el a bója mellett!"),"r",5,`${i.m.n}. ${O("bója: fordulj vissza, és balkézről kerüld meg, különben nem érvényes a befutód.")}`),this.snd.whistle());break;case"bump":if((i.a.me||i.b.me)&&(this.snd.bump(K(i.f/5,.25,1)),this.shake=K(i.f*.06,.05,.3),this.set.lv!=="v")){let n=i.a.me?i.b:i.a;this.t-(this.bmT||-9)>5&&(this.bmT=this.t,this.say(O("Koccanás!")+" "+n.n,"",1.8))}break;case"markHit":i.b.me&&(this.snd.bump(.3),this.set.lv!=="v"&&this.say(O("Hozzáértél a bójához."),"",1.8));break;case"rcHit":i.b.me&&(this.snd.bump(.6),this.shake=.2);break;case"foul":i.off.me?(Rl()?this.say(`${i.rule}. ${O(en[i.rule][0])}!`,"r",5,O("Büntetés: 360°-os forduló")):this.say(`${O("Szabálytalanság")}: ${i.rule}. ${O(en[i.rule][0])}`,"r",6.5,O(en[i.rule][1])+" "+O("Tégy egy 360°-os fordulót!")),this.snd.whistle()):i.vic&&i.vic.me&&this.say(`${i.off.n}: ${O("szabálytalan volt veled szemben, büntetőfordulót tesz.")}`,"",3.4);break;case"penDone":i.b.me&&(this.say(O(i.left?"Egy forduló megvan, még hátravan":"Büntetés letudva!")+(i.left?": "+i.left:""),"g",2.8),this.snd.ding());break;case"penStart":Zt(i.b.x-e.x,i.b.z-e.z)<90&&this.say(i.b.n+": "+O("360°-os büntetőforduló"),"",2.4);break;case"finPen":i.b.me&&this.say(O("A befutód még nem érvényes!"),"r",6,O("Előbb tedd meg a 360°-os fordulót, aztán fuss be újra."));break;case"hail":i.to.me&&(this.hail={b:i.from,t:this.t,r:i.rule},this.snd.hail(Mh[i.rule]),this.set.lv==="v"&&this.say(`${O("Térj ki!")} ${i.from.n}`,"r",3.2,Rl()?O(en[i.rule][0]):`${i.rule}. ${O(en[i.rule][0])}: ${O(en[i.rule][1])}`));break;case"finish":i.b.me?(this.big(i.pl+". "+O("hely"),O("Befutó!"),1),this.snd.horn(.8),i.pl<=3&&this.snd.cheer()):i.pl===1&&this.say(i.b.n+" "+O("elsőként befutott."),"",2.6);break}t.ev.length=0}camera(t){let e=this.E,i=this.cam,n=this.me,s=this.race,a=e.cam,o=e.w/Math.max(1,e.h),l=K((1.15-o)/.6,0,1);i.h=Ee(i.h,i.hgt,6,t);let c=i.h;if(this.t-i.offT>3.2&&!this.ptr.size&&(i.off=Ee(i.off,0,1.6,t),i.pit=Ee(i.pit,0,1.6,t)),this.mode!=="race"&&this.mode!=="pause"&&this.mode!=="tour"){i.fly+=t;let C=i.fly*.055+.5,P=s.C,z=P.rad*(.78+.24*l),k=34+20*Math.sin(i.fly*.09),H=P.cx,B=P.cz;if(this.mode==="done"||this.mode==="award"){H=n.x,B=n.z;let q=30;a.position.set(H+Math.sin(C)*q,9,B+Math.cos(C)*q),this.fovT=46,a.lookAt(H,4,B)}else a.position.set(H+Math.sin(C)*z,k,B+Math.cos(C)*z),a.up.set(0,1,0),a.lookAt(H,0,B),this.fovT=46;this.applyFov(t);return}let h=K((c-.3)/.7,0,1),d=qt(.42,.85,c);{let C=n.started?s.C.route[Math.min(n.leg,s.C.route.length-1)]:null,P=s.C.ax;if(C&&!n.fin){let z=Zt(C.x-n.x,C.z-n.z),k=Ie(C.x-n.x,C.z-n.z);P=C.d2?k+te(Ie(C.d2[0],C.d2[1])-k)*(1-qt(16,60,z))*.7:z>25||i.mh==null?k:i.mh}i.mh=P}let u=n.h+te(i.mh-n.h)*d;i.yaw=nh(i.yaw,u,Y(2.6,1.15,d),t);let f=i.yaw+i.off;i.sd=Ee(i.sd||0,n.side,2.2,t);let m=(c<.3?Y(2.75,6.4,qt(0,.3,c)):6.4*Math.pow(60/6.4,h))*(1+.15*l),x=(c<.3?Y(5.7,19,qt(0,.3,c)):19*Math.pow(112/19,h))*(1+.22*l),p=i.sd*Y(.55,Y(3.2,0,qt(.4,.75,c)),qt(0,.25,c))*(1-.55*l),g=Math.sin(f),y=-Math.cos(f),S=Math.cos(f),_=Math.sin(f),w=e.water.h(n.x,n.z,this.vt)*.4,b=1-qt(0,.22,c);this.shake=Ee(this.shake||0,0,5,t);let v=this.shake?(Math.random()-.5)*this.shake:0,M=this.shake?(Math.random()-.5)*this.shake:0,R=Math.max(1.5,m+w+b*(n.vis.y||0)*.6+i.pit*Math.min(60,m*1.6));a.position.set(n.x-g*x+S*p+v,R+M,n.z-y*x+_*p);let A=Y(Y(24,13.2,qt(0,.3,c)),14.5,h)*ut*(1-.42*l)*(1-.5*K(i.pit*3,0,1)),L=Math.atan2(R,x);a.rotation.set(-L+A,-f+Math.atan2(p,x+26)*(1-d),b*-n.heel*.16,"YXZ"),this.fovT=Y(Y(60,50,qt(0,.3,c)),48,h)+12*l,this.applyFov(t)}applyFov(t){let e=this.E.cam;this.fov=this.fov?Ee(this.fov,this.fovT,5,t):this.fovT,(Math.abs(e.fov-this.fov)>.02||e._a!==this.E.w/this.E.h)&&(e.fov=this.fov,e._a=this.E.w/this.E.h,e.updateProjectionMatrix())}draw(){if(!this.ready||this.busy||this.mode==="fail")return;let t=this.E,e=this.race;if(!e)return;let i=performance.now(),n=this._dt||.016;if(!this._mt||i-this._mt>240||i<this._mt){this._mt=i,this._mw=this.el.clientWidth,this._mh=this.el.clientHeight;let y=this.env.top?this.env.top():64;y!==this._tp&&(this._tp=y,this.el.style.setProperty("--top",y+"px"))}let s=this._mw,a=this._mh;if(s<4||a<4){this._mt=0;return}if(this.mode==="title"||this.mode==="load"||this.mode==="cert"||(this.mode==="sel"||this.mode==="set"||this.mode==="prof"||this.mode==="rank"||this.mode==="rules"||this.mode==="pause")&&(this._sk=(this._sk||0)+1)%6)return;let c=t.Q.px,h=Math.min(t.Q.dpr,devicePixelRatio||1,Math.sqrt(c/(s*a)))*this.fps.s;(s!==t.w||a!==t.h||Math.abs(h-t.d)>.02)&&t.size(s,a,h),t.light(this.hr(),this.sky(),this.vt),this.camera(n);let d=t.cam.position;this.occl(n),this.fl.update(n,this.vt,t.cam),t.gust(e.W,e.C.box,n);let u=this.me,f=qt(18,90,d.y),m=Y(170,640,f),x=this.mode==="brief";t.wsize=x?e.C.rad*2.2:m,t.wx=x?e.C.cx:Y(u.x,u.x,f),t.wz=x?e.C.cz:u.z,this.wk.update(n,this.vt,e.obst,t.cam);let p=u.started?e.C.route[u.leg]:null,g=p&&p.m&&Zt(p.x-u.x,p.z-u.z)<95;g&&this.nx!==u.leg&&(this.nx=u.leg,this.arcO=gf(p,6.4)),this.mk.update(n,this.vt,{arc:g&&!u.fin&&this.set.help?this.arcO:null}),t.water.update(this.vt,d.x,d.z,t.sky),t.water.u.uGustV.value=Y(1,1.35,f),t.setShadow(u.x,u.z,Y(20,105,f)),t.render(),(this.mode==="race"||this.mode==="tour")&&this.hudUp(n),this.perf(n,i)}occl(t){let e=this.E.cam.position,i=this.me;for(let n of this.race.boats){let s=0;if(!n.me&&this.mode==="race"){let a=Math.hypot(n.x-e.x,n.z-e.z);if(e.y<16){s=K((11-a)/5,0,1);let l=i.x-e.x,c=i.z-e.z,h=Math.hypot(l,c),d=((n.x-e.x)*l+(n.z-e.z)*c)/(h*h);if(d>0&&d<.9){let u=Math.abs((n.x-e.x)*c-(n.z-e.z)*l)/h;s=Math.max(s,K((5.2-u)/2.5,0,1))}}}n.vis.fade=Ee(n.vis.fade||0,s*.86,6,t),n.vis.fade<.02&&(n.vis.fade=0)}}perf(t,e){let i=this.fps,n=e-(i.p||e);if(i.p=e,this.mode!=="race"||document.hidden||n>120||n<=1||this.vt-this.t0<2)return;let s=i.a||(i.a=[]);if(s.push(n),s.length<90)return;let a=[...s].sort((h,d)=>h-d),o=i.ms=a[45];i.a=[],i.hz=Math.min(i.hz||20.5,Math.max(7.5,a[9]));let l=i.hz>13||o<13?i.hz:16.7,c=s.filter(h=>h>l*1.55).length/s.length;c>.05||o>l*1.3?(i.lo++,i.hi=0):(c<.012&&i.hi++,i.lo=0),i.lo>=4&&i.s<=.6&&(i.bad=1),i.lo>=(i.s<1?2:1)&&i.s>.58?(i.s=Math.max(.56,i.s*(c>.3?.8:.9)),i.lo=0,i.cap=i.s*1.06,i.ct=this.t):i.hi>=8&&i.s<1&&(i.s*1.08<(i.cap||9)||this.t-(i.ct||0)>60)&&(i.s=Math.min(1,i.s*1.08),i.hi=0,i.cap=9)}proj(t,e,i,n){let s=this._v||(this._v=new F);return s.set(t,e,i).project(this.E.cam),n.x=(s.x*.5+.5)*this.E.w,n.y=(.5-s.y*.5)*this.E.h,n.f=s.z<1,n}hudUp(t){let e=this.race,i=this.me,n=this.h,s=e.C,a=this.N=e.nav(i),o=i.started?s.route[Math.min(i.leg,s.route.length-1)]:null;this._h1=(this._h1||0)-t;let l=i.started?o.fin?{t:"C",c:"#1552c8",k:"c"}:o.gate?{t:"K",c:"#ff5a12",k:""}:{t:o.m.n,c:"#ff5a12",k:""}:{t:"R",c:"#e0a800",k:"r"},c=(d,u)=>{d._t!==u&&(d._t=u,d.textContent=u)},h=this._fr=(this._fr||0)+1;if(this.dw=Ee(this.dw||i.tws,i.tws,3,t),this.da=nh(this.da||0,i.twa,7,t),h&1){let d=this.h.w;(!d._w||h%60===1)&&(d._w=Math.round(d.clientWidth*Math.min(2,devicePixelRatio||1))),d._w&&d.width!==d._w&&(d.width=d.height=d._w),yf(d,e,{nav:a,twa:this.da,g:i.g,mk:l,help:this.set.help&&!i.fin})}if(this._h2=(this._h2==null?.05:this._h2)-t,this._h2<=0&&(this._h2=.125,this.mapc.offsetParent&&_f(this.mapc,e,this.E.gd,this.E.gN,this.E._gb,{nav:a,started:i.started,nx:o&&o.m?o.m.i:-1})),this._h1<=0){this._h1=.1,c(n.pl,i.pl+"."),c(n.pn,"/ "+e.boats.length),c(n.tm,e.t<0?"−"+Wr(-e.t+.99):Wr(i.fin?i.finT:e.t)),c(n.nx,l.t),n.nx.className!==l.k&&(n.nx.className=l.k);{let g=(i.started?o.fin?O("Befutó"):o.gate?O("Kapu"):O("bója"):O(i.ocs?"Vissza a rajtvonal mögé!":"Rajtvonal"))+` <small>${Math.round(a.d)} m</small>`;n.nt._h!==g&&(n.nt._h=g,n.nt.innerHTML=g)}[...n.pb.children].forEach((g,y)=>{let S=i.started&&y<i.leg?"k":i.started&&y===i.leg?"m":"";if(g.className!==S&&(g.className=S),S==="m"){let _=Math.round(K(1-a.d/o.len,0,1)*50)*2+"%";g._f!==_&&(g._f=_,g.style.setProperty("--f",_))}});let d=Math.abs(i.twa)/ut,u=vf(d,i.side);n.wt.classList.toggle("bad",d<30&&e.t>1&&!i.fin);let f=n.wt.firstChild;c(f.firstChild,O(u[0])),c(f.lastChild,O(u[1]));let m=n.wt.lastChild,x=m.children[0].firstChild;c(x,this.dw.toFixed(0));{let g=i.g>.25?"up":i.g<-.25?"dn":"";x.className!==g&&(x.className=g)}c(m.children[1].firstChild,(Math.max(0,i.v)*fh).toFixed(1).replace(".",","));let p=d>76||i.spT>.5;if(n.sp.classList.toggle("hide",!p||!i.started),n.sp.classList.toggle("act",i.spT>.5),n.pe.classList.toggle("hide",!i.pen),i.pen&&c(n.pe.lastChild,i.pen>1?i.pen+" × 360°":"360°"),n.tk.classList.toggle("act",!!(this.auto&&this.auto.k)),n.ls.offsetParent){let g=n.ls.children,y=e.ord,S=K(Math.floor((this.E.h-n.ls.offsetTop-152)/25),0,g.length),_=y.indexOf(i),w=S<g.length?_<S-1?0:Math.min(_-S+2,g.length-S):0;n.ls.style.visibility=S<4?"hidden":"";for(let b=0;b<g.length;b++){let v=b<S?"":"none";if(g[b].style.display!==v&&(g[b].style.display=v),b>=S)continue;let M=y[w&&b?b+w:b],R=g[b].children,A=M.me?"me":"";g[b].className!==A&&(g[b].className=A),c(R[0],String(M.pl)),R[1]._c!==M.look.c&&(R[1]._c=M.look.c,R[1].style.background=M.look.c),c(R[2],M.me&&this.st.d.name||M.n),c(R[3],M.pen?"360°":M.ocs?O("vissza"):M.fin?O("célban"):"")}}}{let d=this._o||(this._o={}),u=this.tag,f=this.E.w,m=this.E.h,x,p,g=3.6;o?(x=o.x,p=o.z,o.m&&(x=e.marks[o.m.i].x,p=e.marks[o.m.i].z)):(x=a.x,p=a.z,g=.8),this.proj(x,g,p,d);let y=f>900&&m>520,S=y?262:44,_=y?f-250:f-44,w=y?86:m>520?178:60,b=m-(y?130:m>520?176:110),v=d.f&&d.x>S-20&&d.x<_+20&&d.y>(y?74:w-60)&&d.y<b&&!(!y&&d.x>_-120&&d.y<w+110),M=d.x,R=d.y;if(u.classList.toggle("edge",!v),!v){let L=(S+_)/2,C=(w+b)/2,P=d.x-L,z=d.y-C;d.f||(P=-P,z=Math.abs(z)+m*.3);let k=Math.min((_-S)/2/Math.max(1,Math.abs(P)),(b-w)/2/Math.max(1,Math.abs(z)));M=L+P*Math.min(1,k),R=C+z*Math.min(1,k),!y&&m>520&&R<420&&(M=Math.min(M,f-186)),!y&&m<=520&&R<190&&(M=K(M,210,f-300)),u.children[1].style.transform=`rotate(${Math.atan2(d.f?d.y-R:z,d.f?d.x-M:P)}rad)`}u.children[1].style.display=v?"none":"";let A=u.firstChild;A.className!==l.k&&(A.className=l.k),Cl(A.firstChild,l.t),Cl(u.lastChild,Math.round(a.d)+" m"),u.style.transform=`translate(${M|0}px,${R|0}px) translate(-50%,${v?"-100%":"-50%"})`,u.style.display=i.fin?"none":""}{let d={},u=this.E.cam.position.y,f=e.boats.filter(x=>!x.me&&!x.gone&&x.vis.fade<.3).map(x=>[Math.hypot(x.x-i.x,x.z-i.z),x]).filter(x=>x[0]<75).sort((x,p)=>x[0]-p[0]);this.nmE.forEach((x,p)=>{let g=f[p];if(!g){x.style.display="none";return}if(this.proj(g[1].x,11.8,g[1].z,d),!d.f||d.y<40||d.y>this.E.h||d.x<0||d.x>this.E.w||this.hail&&this.hail.b===g[1]){x.style.display="none";return}x.style.display="",x._c!==g[1].look.c&&(x._c=g[1].look.c,x.firstChild.style.background=x._c),Cl(x.lastChild,g[1].n+(g[1].pen?" · 360°":"")),x.style.transform=`translate(${d.x|0}px,${d.y|0}px) translate(-50%,-100%)`}),u>24?(this.proj(i.x,12.5,i.z,d),this.sel1.style.display="",this.sel1.style.transform=`translate(${d.x|0}px,${d.y|0}px)`):this.sel1.style.display="none";let m=this.hail;if(m&&this.t-m.t<2.8){this.proj(m.b.x,8,m.b.z,d);let x=K(d.f?d.x:this.E.w-d.x,90,this.E.w-90),p=K(d.y,120,this.E.h*.6);this.hailE.style.display="",Cl(this.hailE,Mh[m.r]),this.hailE.style.transform=`translate(${x|0}px,${p|0}px) translate(-50%,-100%)`}else this.hailE.style.display="none"}}close(){document.removeEventListener("visibilitychange",this.vis),this.snd.stop(),this.mode="off",this.ready=!1;try{this.dropRace(),this.E&&this.E.free()}catch{}setTimeout(()=>this.el.remove(),300)}};window.ZRegatta3D=(r,t)=>new Pl(r,t);})();
