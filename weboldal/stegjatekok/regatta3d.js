/* Zephyr Vitorlás-regatta 3D – összeépített fájl, kézzel ne módosítsd; forrása: forras/regatta3d/ (three.js r188, MIT) */
(()=>{var uu=0,lc=1,fu=2;var us=1,du=2,$s=3,Zn=0,si=1,De=2,fs=0,Xs=1,Dr=2,cc=3,hc=4,ds=5;var ps=100,pu=101,mu=102,gu=103,xu=104,vu=200,Ri=201,yu=202,_u=203,uc=204,fc=205,Mu=206,bu=207,Su=208,wu=209,Tu=210,Eu=211,Au=212,Ru=213,Cu=214,Pa=0,Ia=1,La=2,Us=3,Da=4,za=5,Na=6,Ua=7,dc=0,Pu=1,Iu=2,ki=0,pc=1,mc=2,gc=3,xc=4,vc=5,yc=6,_c=7;var Mc=300,Pn=301,Kn=302,ms=303,zr=304,Fi=1e3,an=1001,Fa=1002,Pe=1003,ao=1004;var bc=1005;var Le=1006,Lu=1007;var ri=1008;var Ci=1009,Sc=1010,wc=1011,Ys=1012,oo=1013,Ki=1014,Ti=1015,ii=1016,lo=1017,co=1018,gs=1020,Tc=35902,Ec=35899,Ac=1021,Rc=1022,Ei=1023,ln=1026,fn=1027,ho=1028,uo=1029,Jn=1030,fo=1031;var po=1033,Nr=33776,Ur=33777,Fr=33778,kr=33779,mo=35840,go=35841,xo=35842,vo=35843,yo=36196,_o=37492,Mo=37496,bo=37488,So=37489,Or=37490,wo=37491,To=37808,Eo=37809,Ao=37810,Ro=37811,Co=37812,Po=37813,Io=37814,Lo=37815,Do=37816,zo=37817,No=37818,Uo=37819,Fo=37820,ko=37821,Oo=36492,Bo=36494,Ho=36495,Vo=36283,Go=36284,Br=36285,Wo=36286;var gr=2300,ka=2301,Aa=2302,ec=2303,ic=2400,nc=2401,sc=2402;var Du=3200;var qo=0,zu=1,In="",Be="srgb",cn="srgb-linear",xr="linear",xe="srgb";var Ra=7680;var Nu=519,Uu=512,Fu=513,ku=514,Cc=515,Ou=516,Bu=517,Pc=518,Ic=519,Hu=35044,Oi=35048;var Lc="300 es",Ui=2e3,Fs=2001;function Pd(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Id={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Id.Float16Array=Float16Array);function Ld(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ks(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Vu(){let r=ks("canvas");return r.style.display="block",r}var Uh={},Os=null;function Dc(...r){let t="THREE."+r.shift();Os?Os("log",t,...r):console.log(t,...r)}function Gu(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function qt(...r){r=Gu(r);let t="THREE."+r.shift();if(Os)Os("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Gt(...r){r=Gu(r);let t="THREE."+r.shift();if(Os)Os("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function on(...r){let t=r.join(" ");t in Uh||(Uh[t]=!0,qt(...r))}function Wu(r,t,e){return new Promise(function(i,s){function n(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:s();break;case r.TIMEOUT_EXPIRED:setTimeout(n,e);break;default:i()}}setTimeout(n,e)})}var qu={[Pa]:Pa,[La]:Na,[Da]:Da,[Us]:za,[Ia]:Ia,[Na]:La,[Ua]:Ua,[za]:Us},hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let n=s.indexOf(e);n!==-1&&s.splice(n,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let n=0,a=s.length;n<a;n++)s[n].call(this,t);t.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,Oa=180/Math.PI;function Hr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ui[r&255]+ui[r>>8&255]+ui[r>>16&255]+ui[r>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[e&63|128]+ui[e>>8&255]+"-"+ui[e>>16&255]+ui[e>>24&255]+ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function ae(r,t,e){return Math.max(t,Math.min(e,r))}function Dd(r,t){return(r%t+t)%t}function Ll(r,t,e){return(1-e)*r+e*t}function $o(r){return Math.pow(2,Math.floor(Math.log2(r)))}function zc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zd(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Nd(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Oc=class Oc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),n=this.x-t.x,a=this.y-t.y;return this.x=n*i-a*s+t.x,this.y=n*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oc.prototype.isVector2=!0;var Dt=Oc,Xe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,n,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=n[a+0],d=n[a+1],x=n[a+2],m=n[a+3];if(u!==m||l!==f||c!==d||h!==x){let p=l*f+c*d+h*x+u*m;p<0&&(f=-f,d=-d,x=-x,m=-m,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),S=Math.sin(y);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S,l=l*g+f*o,c=c*g+d*o,h=h*g+x*o,u=u*g+m*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+x*o,u=u*g+m*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,n,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=n[a],f=n[a+1],d=n[a+2],x=n[a+3];return t[e]=o*x+h*u+l*d-c*f,t[e+1]=l*x+h*f+c*u-o*d,t[e+2]=c*x+h*d+o*f-l*u,t[e+3]=h*x-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,n=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(n/2),f=l(i/2),d=l(s/2),x=l(n/2);switch(a){case"XYZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"YZX":this._x=f*h*u+c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u-f*d*x;break;case"XZY":this._x=f*h*u-c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u+f*d*x;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],n=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(n-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(n+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(n-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(n+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,n=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-n*l,this._y=s*h+a*l+n*o-i*c,this._z=n*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-n*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,n=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,n=-n,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+n*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+n*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bc=class Bc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6]*s,this.y=n[1]*e+n[4]*i+n[7]*s,this.z=n[2]*e+n[5]*i+n[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,n=t.elements,a=1/(n[3]*e+n[7]*i+n[11]*s+n[15]);return this.x=(n[0]*e+n[4]*i+n[8]*s+n[12])*a,this.y=(n[1]*e+n[5]*i+n[9]*s+n[13])*a,this.z=(n[2]*e+n[6]*i+n[10]*s+n[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,n=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-n*s),u=2*(n*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-n*u,this.z=s+l*u+n*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[4]*i+n[8]*s,this.y=n[1]*e+n[5]*i+n[9]*s,this.z=n[2]*e+n[6]*i+n[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,n=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-n*o,this.y=n*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dl.copy(this).projectOnVector(t),this.sub(Dl)}reflect(t){return this.sub(Dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bc.prototype.isVector3=!0;var F=Bc,Dl=new F,Fh=new Xe,Hc=class Hc{constructor(t,e,i,s,n,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,a,o,l,c)}set(t,e,i,s,n,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=n,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,n=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],x=i[8],m=s[0],p=s[3],g=s[6],y=s[1],S=s[4],_=s[7],w=s[2],M=s[5],v=s[8];return n[0]=a*m+o*y+l*w,n[3]=a*p+o*S+l*M,n[6]=a*g+o*_+l*v,n[1]=c*m+h*y+u*w,n[4]=c*p+h*S+u*M,n[7]=c*g+h*_+u*v,n[2]=f*m+d*y+x*w,n[5]=f*p+d*S+x*M,n[8]=f*g+d*_+x*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*n*h+i*o*l+s*n*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*n,d=c*n-a*l,x=e*u+i*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return t[0]=u*m,t[1]=(s*c-h*i)*m,t[2]=(o*i-s*a)*m,t[3]=f*m,t[4]=(h*e-s*l)*m,t[5]=(s*n-o*e)*m,t[6]=d*m,t[7]=(i*l-c*e)*m,t[8]=(a*e-i*n)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,n,a,o){let l=Math.cos(n),c=Math.sin(n);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return on("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(t,e)),this}rotate(t){return on("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return on("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hc.prototype.isMatrix3=!0;var $t=Hc,zl=new $t,kh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){let r={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(s,n,a){return this.enabled===!1||n===a||!n||!a||(this.spaces[n].transfer===xe&&(s.r=wn(s.r),s.g=wn(s.g),s.b=wn(s.b)),this.spaces[n].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[n].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,n){return this.convert(s,this.workingColorSpace,n)},colorSpaceToWorking:function(s,n){return this.convert(s,n,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,n=this.workingColorSpace){return s.fromArray(this.spaces[n].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,n,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[cn]:{primaries:t,whitePoint:i,transfer:xr,toXYZ:kh,fromXYZ:Oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:kh,fromXYZ:Oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),r}var le=Ud();function wn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ns(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var _s,Ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_s===void 0&&(_s=ks("canvas")),_s.width=t.width,_s.height=t.height;let s=_s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=_s}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),n=s.data;for(let a=0;a<n.length;a++)n[a]=wn(n[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wn(e[i]/255)*255):e[i]=wn(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fd=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let n;if(Array.isArray(s)){n=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?n.push(Nl(s[a].image)):n.push(Nl(s[a]))}else n=Nl(s);i.url=n}return e||(t.images[this.uuid]=i),i}};function Nl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ba.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var kd=0,Ul=new F,pi=class r extends hn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=an,s=an,n=Le,a=ri,o=Ei,l=Ci,c=r.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Hr(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=n,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fi:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fi:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=Mc;pi.DEFAULT_ANISOTROPY=1;var Vc=class Vc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,n=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*n,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*n,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*n,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,n,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],x=l[9],m=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(x+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,_=(d+1)/2,w=(g+1)/2,M=(h+f)/4,v=(u+m)/4,b=(x+p)/4;return S>_&&S>w?S<.01?(i=0,s=.707106781,n=.707106781):(i=Math.sqrt(S),s=M/i,n=v/i):_>w?_<.01?(i=.707106781,s=0,n=.707106781):(s=Math.sqrt(_),i=M/s,n=b/s):w<.01?(i=.707106781,s=.707106781,n=0):(n=Math.sqrt(w),i=v/n,s=b/n),this.set(i,s,n,e),this}let y=Math.sqrt((p-x)*(p-x)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-x)/y,this.y=(u-m)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vc.prototype.isVector4=!0;var he=Vc,Ha=class extends hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=i.count;for(let n=0;n<s;n++)this.textures[n]=new pi({width:t,height:e,depth:i.depth}),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++){let o=this.textures[n],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends Ha{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},vr=class extends pi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends pi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ro=class ro{constructor(t,e,i,s,n,a,o,l,c,h,u,f,d,x,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,a,o,l,c,h,u,f,d,x,m,p)}set(t,e,i,s,n,a,o,l,c,h,u,f,d,x,m,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=n,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=x,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ro().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),n=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*n,e[5]=i[5]*n,e[6]=i[6]*n,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,n=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let f=a*h,d=a*u,x=o*h,m=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+x*c,e[5]=f-m*c,e[9]=-o*l,e[2]=m-f*c,e[6]=x+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,x=c*h,m=c*u;e[0]=f+m*o,e[4]=x*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-x,e[6]=m+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,x=c*h,m=c*u;e[0]=f-m*o,e[4]=-a*u,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*h,e[9]=m-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,x=o*h,m=o*u;e[0]=l*h,e[4]=x*c-d,e[8]=f*c+m,e[1]=l*u,e[5]=m*c+f,e[9]=d*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,x=o*l,m=o*c;e[0]=l*h,e[4]=m-f*u,e[8]=x*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+x,e[10]=f-m*u}else if(t.order==="XZY"){let f=a*l,d=a*c,x=o*l,m=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+m,e[5]=a*h,e[9]=d*u-x,e[2]=x*u-d,e[6]=o*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,Bd)}lookAt(t,e,i){let s=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),On.crossVectors(i,Pi),On.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),On.crossVectors(i,Pi)),On.normalize(),ea.crossVectors(Pi,On),s[0]=On.x,s[4]=ea.x,s[8]=Pi.x,s[1]=On.y,s[5]=ea.y,s[9]=Pi.y,s[2]=On.z,s[6]=ea.z,s[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,n=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],x=i[2],m=i[6],p=i[10],g=i[14],y=i[3],S=i[7],_=i[11],w=i[15],M=s[0],v=s[4],b=s[8],R=s[12],A=s[1],L=s[5],C=s[9],P=s[13],z=s[2],k=s[6],H=s[10],B=s[14],$=s[3],W=s[7],Z=s[11],at=s[15];return n[0]=a*M+o*A+l*z+c*$,n[4]=a*v+o*L+l*k+c*W,n[8]=a*b+o*C+l*H+c*Z,n[12]=a*R+o*P+l*B+c*at,n[1]=h*M+u*A+f*z+d*$,n[5]=h*v+u*L+f*k+d*W,n[9]=h*b+u*C+f*H+d*Z,n[13]=h*R+u*P+f*B+d*at,n[2]=x*M+m*A+p*z+g*$,n[6]=x*v+m*L+p*k+g*W,n[10]=x*b+m*C+p*H+g*Z,n[14]=x*R+m*P+p*B+g*at,n[3]=y*M+S*A+_*z+w*$,n[7]=y*v+S*L+_*k+w*W,n[11]=y*b+S*C+_*H+w*Z,n[15]=y*R+S*P+_*B+w*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],n=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],x=t[3],m=t[7],p=t[11],g=t[15],y=l*d-c*f,S=o*d-c*u,_=o*f-l*u,w=a*d-c*h,M=a*f-l*h,v=a*u-o*h;return e*(m*y-p*S+g*_)-i*(x*y-p*w+g*M)+s*(x*S-m*w+g*v)-n*(x*_-m*M+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],n=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(n*h-o*l)+s*(n*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],x=t[12],m=t[13],p=t[14],g=t[15],y=e*o-i*a,S=e*l-s*a,_=e*c-n*a,w=i*l-s*o,M=i*c-n*o,v=s*c-n*l,b=h*m-u*x,R=h*p-f*x,A=h*g-d*x,L=u*p-f*m,C=u*g-d*m,P=f*g-d*p,z=y*P-S*C+_*L+w*A-M*R+v*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return t[0]=(o*P-l*C+c*L)*k,t[1]=(s*C-i*P-n*L)*k,t[2]=(m*v-p*M+g*w)*k,t[3]=(f*M-u*v-d*w)*k,t[4]=(l*A-a*P-c*R)*k,t[5]=(e*P-s*A+n*R)*k,t[6]=(p*_-x*v-g*S)*k,t[7]=(h*v-f*_+d*S)*k,t[8]=(a*C-o*A+c*b)*k,t[9]=(i*A-e*C-n*b)*k,t[10]=(x*M-m*_+g*y)*k,t[11]=(u*_-h*M-d*y)*k,t[12]=(o*R-a*L-l*b)*k,t[13]=(e*L-i*R+s*b)*k,t[14]=(m*S-x*w-p*y)*k,t[15]=(h*w-u*S+f*y)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,n=t.z;return e[0]*=i,e[4]*=s,e[8]*=n,e[1]*=i,e[5]*=s,e[9]*=n,e[2]*=i,e[6]*=s,e[10]*=n,e[3]*=i,e[7]*=s,e[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),n=1-i,a=t.x,o=t.y,l=t.z,c=n*a,h=n*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,n*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,n,a){return this.set(1,i,n,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,n=e._x,a=e._y,o=e._z,l=e._w,c=n+n,h=a+a,u=o+o,f=n*c,d=n*h,x=n*u,m=a*h,p=a*u,g=o*u,y=l*c,S=l*h,_=l*u,w=i.x,M=i.y,v=i.z;return s[0]=(1-(m+g))*w,s[1]=(d+_)*w,s[2]=(x-S)*w,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(f+g))*M,s[6]=(p+y)*M,s[7]=0,s[8]=(x+S)*v,s[9]=(p-y)*v,s[10]=(1-(f+m))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),e.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();n<0&&(a=-a),$i.copy(this);let c=1/a,h=1/o,u=1/l;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=u,$i.elements[9]*=u,$i.elements[10]*=u,e.setFromRotationMatrix($i),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,n,a,o=Ui,l=!1){let c=this.elements,h=2*n/(e-t),u=2*n/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),x,m;if(l)x=n/(a-n),m=a*n/(a-n);else if(o===Ui)x=-(a+n)/(a-n),m=-2*a*n/(a-n);else if(o===Fs)x=-a/(a-n),m=-a*n/(a-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,n,a,o=Ui,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),x,m;if(l)x=1/(a-n),m=a/(a-n);else if(o===Ui)x=-2/(a-n),m=-(a+n)/(a-n);else if(o===Fs)x=-1/(a-n),m=-n/(a-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ro.prototype.isMatrix4=!0;var Yt=ro,Ms=new F,$i=new Yt,Od=new F(0,0,0),Bd=new F(1,1,1),On=new F,ea=new F,Pi=new F,Bh=new Yt,Hh=new Xe,Li=class r{constructor(t=0,e=0,i=0,s=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,n=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,n)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hd=0,Vh=new F,bs=new Xe,yn=new Yt,ia=new F,hr=new F,Vd=new F,Gd=new Xe,Gh=new F(1,0,0),Wh=new F(0,1,0),qh=new F(0,0,1),$h={type:"added"},Wd={type:"removed"},Ss={type:"childadded",child:null},Fl={type:"childremoved",child:null},kl=!0,Ol=!0,Ai=class r extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new F,e=new Li,i=new Xe,s=new F(1,1,1);function n(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(n),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new $t}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=kl,this.matrixWorldAutoUpdate=Ol,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Gh,t)}rotateY(t){return this.rotateOnAxis(Wh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Vh.copy(t).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gh,t)}translateY(t){return this.translateOnAxis(Wh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ia.copy(t):ia.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(hr,ia,this.up):yn.lookAt(ia,hr,this.up),this.quaternion.setFromRotationMatrix(yn),s&&(yn.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(yn),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let n=0,a=s.length;n<a;n++)s[n].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,Vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,n=this.matrix.elements;n[12]+=e-n[0]*e-n[4]*i-n[8]*s,n[13]+=i-n[1]*e-n[5]*i-n[9]*s,n[14]+=s-n[2]*e-n[6]*i-n[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(t.materials,this.material[l]));s.material=o}else s.material=n(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(n(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol=t}};Ai.DEFAULT_UP=new F(0,1,0);var ei=class extends Ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},qd={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,n=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,i),g=this._getHandJoint(c,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(n=e.getPose(t.gripSpace,i),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&n!==null&&(s=n),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=n!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ei;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Bl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Dd(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+e):i+e-i*e,a=2*i-n;this.r=Bl(a,n,t+1/3),this.g=Bl(a,n,t),this.b=Bl(a,n,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function i(n){n!==void 0&&parseFloat(n)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let n,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseFloat(n[1]))/100,Math.min(100,parseFloat(n[2]))/100,Math.min(100,parseFloat(n[3]))/100,e);break;case"hsl":case"hsla":if(n=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let n=s[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(n,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=$u[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return le.workingToColorSpace(fi.copy(this),t),Math.round(ae(fi.r*255,0,255))*65536+Math.round(ae(fi.g*255,0,255))*256+Math.round(ae(fi.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(fi.copy(this),e);let i=fi.r,s=fi.g,n=fi.b,a=Math.max(i,s,n),o=Math.min(i,s,n),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-n)/u+(s<n?6:0);break;case s:l=(n-i)/u+2;break;case n:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=Be){le.workingToColorSpace(fi.copy(this),t);let e=fi.r,i=fi.g,s=fi.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(ns),Xi.s===0&&(Xi.h=ns.h),ns.s===0&&(ns.h=Xi.h);let i=Ll(Xi.h,ns.h,e),s=Ll(Xi.s,ns.s,e),n=Ll(Xi.l,ns.l,e);return this.setHSL(i,s,n),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,n=t.elements;return this.r=n[0]*e+n[3]*i+n[6]*s,this.g=n[1]*e+n[4]*i+n[7]*s,this.b=n[2]*e+n[5]*i+n[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new Kt;Kt.NAMES=$u;var Gn=class extends Ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new F,_n=new F,Hl=new F,Mn=new F,ws=new F,Ts=new F,Xh=new F,Vl=new F,Gl=new F,Wl=new F,ql=new he,$l=new he,Xl=new he,_r=class r{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Yi.subVectors(t,e),s.cross(Yi);let n=s.lengthSq();return n>0?s.multiplyScalar(1/Math.sqrt(n)):s.set(0,0,0)}static getBarycoord(t,e,i,s,n){Yi.subVectors(s,e),_n.subVectors(i,e),Hl.subVectors(t,e);let a=Yi.dot(Yi),o=Yi.dot(_n),l=Yi.dot(Hl),c=_n.dot(_n),h=_n.dot(Hl),u=a*c-o*o;if(u===0)return n.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,x=(a*h-o*l)*f;return n.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,i,s,n,a,o,l){return this.getBarycoord(t,e,i,s,Mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Mn.x),l.addScaledVector(a,Mn.y),l.addScaledVector(o,Mn.z),l)}static getInterpolatedAttribute(t,e,i,s,n,a){return ql.setScalar(0),$l.setScalar(0),Xl.setScalar(0),ql.fromBufferAttribute(t,e),$l.fromBufferAttribute(t,i),Xl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ql,n.x),a.addScaledVector($l,n.y),a.addScaledVector(Xl,n.z),a}static isFrontFacing(t,e,i,s){return Yi.subVectors(i,e),_n.subVectors(t,e),Yi.cross(_n).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Yi.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,n){return r.getInterpolation(t,this.a,this.b,this.c,e,i,s,n)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,n=this.c,a,o;ws.subVectors(s,i),Ts.subVectors(n,i),Vl.subVectors(t,i);let l=ws.dot(Vl),c=Ts.dot(Vl);if(l<=0&&c<=0)return e.copy(i);Gl.subVectors(t,s);let h=ws.dot(Gl),u=Ts.dot(Gl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ws,a);Wl.subVectors(t,n);let d=ws.dot(Wl),x=Ts.dot(Wl);if(x>=0&&d<=x)return e.copy(n);let m=d*c-l*x;if(m<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Ts,o);let p=h*x-d*u;if(p<=0&&u-h>=0&&d-x>=0)return Xh.subVectors(n,s),o=(u-h)/(u-h+(d-x)),e.copy(s).addScaledVector(Xh,o);let g=1/(p+m+f);return a=m*g,o=f*g,e.copy(i).addScaledVector(ws,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},un=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let n=i.getAttribute("position");if(e===!0&&n!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=n.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ji):ji.fromBufferAttribute(n,a),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),na.copy(i.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let s=t.children;for(let n=0,a=s.length;n<a;n++)this.expandByObject(s[n],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ur),sa.subVectors(this.max,ur),Es.subVectors(t.a,ur),As.subVectors(t.b,ur),Rs.subVectors(t.c,ur),!Yl($d,Es,As,Rs,sa)))return!1;Bn.subVectors(As,Es),Hn.subVectors(Rs,As),ss.subVectors(Es,Rs);let e=[0,-Bn.z,Bn.y,0,-Hn.z,Hn.y,0,-ss.z,ss.y,Bn.z,0,-Bn.x,Hn.z,0,-Hn.x,ss.z,0,-ss.x,-Bn.y,Bn.x,0,-Hn.y,Hn.x,0,-ss.y,ss.x,0];return Yl(e,Es,As,Rs,sa)?(ra.crossVectors(Bn,Hn),e=[ra.x,ra.y,ra.z],Yl(e,Es,As,Rs,sa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bn=[new F,new F,new F,new F,new F,new F,new F,new F],ji=new F,na=new un,Es=new F,As=new F,Rs=new F,Bn=new F,Hn=new F,ss=new F,ur=new F,sa=new F,ra=new F,rs=new F,$d=[1,0,0,0,1,0,0,0,1];function Yl(r,t,e,i,s){for(let n=0,a=r.length-3;n<=a;n+=3){rs.fromArray(r,n);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),h=i.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qe=new F,aa=new Dt,Xd=0,$e=class extends hn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hu,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,n=this.itemSize;s<n;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=n,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nd(t,this.array)}};var Mr=class extends $e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var br=class extends $e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends $e{constructor(t,e,i){super(new Float32Array(t),e,i)}},Yd=new un,fr=new F,jl=new F,Wn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Yd.setFromPoints(t).getCenter(i);let s=0;for(let n=0,a=t.length;n<a;n++)s=Math.max(s,i.distanceToSquared(t[n]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(jl)),this.expandByPoint(fr.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jd=0,Ni=new Yt,Zl=new Ai,Cs=new F,Ii=new un,dr=new un,sn=new F,oa=new F,la=new F,Fe=class r extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pd(t)?br:Mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new $t().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,i){return Ni.makeTranslation(t,e,i),this.applyMatrix4(Ni),this}scale(t,e,i){return Ni.makeScale(t,e,i),this.applyMatrix4(Ni),this}lookAt(t){return Zl.lookAt(t),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,n=t.length;s<n;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let n=t[s];e.setXYZ(s,n.x,n.y,n.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let n=e[i];Ii.setFromBufferAttribute(n),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,Ii.min),la.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(la)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let n=0,a=e.length;n<a;n++){let o=e[n];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(oa.addVectors(Ii.min,dr.min),la.addVectors(Ii.max,dr.max),Ii.expandByPoint(oa),Ii.expandByPoint(la)):(Ii.expandByPoint(dr.min),Ii.expandByPoint(dr.max))}Ii.getCenter(i);let s=0;for(let n=0,a=t.count;n<a;n++)sn.fromBufferAttribute(t,n),s=Math.max(s,i.distanceToSquared(sn));if(e)for(let n=0,a=e.length;n<a;n++){let o=e[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)sn.fromBufferAttribute(o,c),l&&(Cs.fromBufferAttribute(t,c),sn.add(Cs)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,n=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $e(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new F,l[R]=new F;let h=new F,u=new F,f=new F,d=new Dt,x=new Dt,m=new Dt,p=new F,g=new F;function y(R,A,L){c[R]=c[A]=c[L]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,L),d.fromBufferAttribute(n,R),x.fromBufferAttribute(n,A),m.fromBufferAttribute(n,L),u.sub(h),f.sub(h),x.sub(d),m.sub(d);let C=1/(x.x*m.y-m.x*x.y);isFinite(C)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(C),g.copy(f).multiplyScalar(x.x).addScaledVector(u,-m.x).multiplyScalar(C),o[R].add(p),o[A].add(p),o[L].add(p),l[R].add(g),l[A].add(g),l[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,A=S.length;R<A;++R){let L=S[R],C=L.start,P=L.count;for(let z=C,k=Math.min(t.count,C+P);z<k;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new F,w=new F,M=new F,v=new F;function b(R){M.fromBufferAttribute(s,R),v.copy(M);let A=o[R];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),w.crossVectors(v,A);let C=w.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,C)}for(let R=0,A=i.count;R<A;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new F,n=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),m=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,x),n.fromBufferAttribute(e,m),a.fromBufferAttribute(e,p),h.subVectors(a,n),u.subVectors(s,n),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),n.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,n),u.subVectors(s,n),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,x=0;for(let m=0,p=l.length;m<p;m++){o.isInterleavedBufferAttribute?d=l[m]*o.data.stride+o.offset:d=l[m]*h;for(let g=0;g<h;g++)f[x++]=c[d++]}return new $e(f,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,n=!0)}n&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let n=t.morphAttributes;for(let c in n){let h=[],u=n[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kl=new F,Zd=new F,Kd=new $t,Zi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Kl.subVectors(i,e).cross(Zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Kl),n=this.normal.dot(s);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/n;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Kd.getNormalMatrix(t),s=this.coplanarPoint(Kl).applyMatrix4(t),n=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(n),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jd=0,qn=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=Xs,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=fc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(n=>n.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(n){let a=[];for(let o in n){let l=n[o];delete l.metadata,a.push(l)}return a}if(e){let n=s(t.textures),a=s(t.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let n=0;n!==s;++n)i[n]=e[n].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Sn=new F,Jl=new F,ca=new F,ha=new F,Ga=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Jl.copy(t).add(e).multiplyScalar(.5),ca.copy(e).sub(t).normalize(),ha.copy(this.origin).sub(Jl);let n=t.distanceTo(e)*.5,a=-this.direction.dot(ca),o=ha.dot(this.direction),l=-ha.dot(ca),c=ha.lengthSq(),h=Math.abs(1-a*a),u,f,d,x;if(h>0)if(u=a*l-o,f=a*o-l,x=n*h,u>=0)if(f>=-x)if(f<=x){let m=1/h;u*=m,f*=m,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=n,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-n,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-a*n+o)),f=u>0?-n:Math.min(Math.max(-n,-l),n),d=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-n,-l),n),d=f*(f+2*l)+c):(u=Math.max(0,-(a*n+o)),f=u>0?n:Math.min(Math.max(-n,-l),n),d=-u*u+f*(f+2*l)+c);else f=a>0?-n:n,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jl).addScaledVector(ca,f),d}intersectSphere(t,e){if(t.radius<0)return null;Sn.subVectors(t.center,this.origin);let i=Sn.dot(this.direction),s=Sn.dot(Sn)-i*i,n=t.radius*t.radius;if(s>n)return null;let a=Math.sqrt(n-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,n,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(n=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(n=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||n>s||((n>i||isNaN(i))&&(i=n),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,i,s,n){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,x=e.x-a.x,m=e.y-a.y,p=e.z-a.z,g=i.x-a.x,y=i.y-a.y,S=i.z-a.z,_=Math.abs(l),w=Math.abs(c),M=Math.abs(h),v,b,R,A,L,C,P,z,k,H,B,$;if(_>=w&&_>=M?(R=l,C=u,k=x,$=g,l>=0?(v=c,b=h,A=f,L=d,P=m,z=p,H=y,B=S):(v=h,b=c,A=d,L=f,P=p,z=m,H=S,B=y)):w>=M?(R=c,C=f,k=m,$=y,c>=0?(v=h,b=l,A=d,L=u,P=p,z=x,H=S,B=g):(v=l,b=h,A=u,L=d,P=x,z=p,H=g,B=S)):(R=h,C=d,k=p,$=S,h>=0?(v=l,b=c,A=u,L=f,P=x,z=m,H=g,B=y):(v=c,b=l,A=f,L=u,P=m,z=x,H=y,B=g)),R===0)return null;let W=v/R,Z=b/R,at=1/R,dt=A-W*C,Rt=L-Z*C,j=P-W*k,pt=z-Z*k,bt=H-W*$,Pt=B-Z*$,xt=bt*pt-Pt*j,Ut=dt*Pt-Rt*bt,ze=j*Rt-pt*dt;if(s){if(xt<0||Ut<0||ze<0)return null}else if((xt<0||Ut<0||ze<0)&&(xt>0||Ut>0||ze>0))return null;let Ot=xt+Ut+ze;if(Ot===0)return null;let fe=at*(xt*C+Ut*k+ze*$);return(Ot>0?fe<0:fe>0)?null:this.at(fe/Ot,n)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vs=class extends qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yh=new Yt,as=new Ga,ua=new Wn,jh=new F,fa=new F,da=new F,pa=new F,Zh=new F,Kh=new F,Jh=new F,ma=new Dt,ga=new Dt,xa=new Dt,Ql=new he,va=new he,Qh=new F,ya=new F,pe=class extends Ai{constructor(t=new Fe,e=new Vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=s.length;n<a;n++){let o=s[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,n=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(n,e);let l=this.morphTargetInfluences;if(a&&l){va.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ql.fromBufferAttribute(a[c],e),o?va.addScaledVector(Ql,u):va.addScaledVector(Ql.sub(i),u))}i.add(va)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,n=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(n),as.copy(t.ray).recast(t.near),!(ua.containsPoint(as.origin)===!1&&(as.intersectSphere(ua,jh)===null||as.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Yh.copy(n).invert(),as.copy(t.ray).applyMatrix4(Yh),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,i){let s,n=this.geometry,a=this.material,o=n.index,l=n.attributes.position,c=n.attributes.uv,h=n.attributes.uv1,u=n.attributes.normal,f=n.groups,d=n.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,m=f.length;x<m;x++){let p=f[x],g=a[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,w=S;_<w;_+=3){let M=o.getX(_),v=o.getX(_+1),b=o.getX(_+2);s=_a(this,g,t,i,c,h,u,M,v,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let p=x,g=m;p<g;p+=3){let y=o.getX(p),S=o.getX(p+1),_=o.getX(p+2);s=_a(this,a,t,i,c,h,u,y,S,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,m=f.length;x<m;x++){let p=f[x],g=a[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,w=S;_<w;_+=3){let M=_,v=_+1,b=_+2;s=_a(this,g,t,i,c,h,u,M,v,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let p=x,g=m;p<g;p+=3){let y=p,S=p+1,_=p+2;s=_a(this,a,t,i,c,h,u,y,S,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Qd(r,t,e,i,s,n,a,o){let l;if(t.side===si?l=i.intersectTriangle(a,n,s,!0,o):l=i.intersectTriangle(s,n,a,t.side===Zn,o),l===null)return null;ya.copy(o),ya.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ya);return c<e.near||c>e.far?null:{distance:c,point:ya.clone(),object:r}}function _a(r,t,e,i,s,n,a,o,l,c){r.getVertexAttribute("position",o,fa),r.getVertexAttribute("position",l,da),r.getVertexAttribute("position",c,pa);let h=Qd(r,t,e,i,fa,da,pa,Qh);if(h){let u=new F;_r.getBarycoord(Qh,fa,da,pa,u),s&&(r.getVertexAttribute("uv",o,ma),r.getVertexAttribute("uv",l,ga),r.getVertexAttribute("uv",c,xa),h.uv=new Dt().addScaledVector(ma,u.x).addScaledVector(ga,u.y).addScaledVector(xa,u.z)),n&&(r.getVertexAttribute("uv1",o,ma),r.getVertexAttribute("uv1",l,ga),r.getVertexAttribute("uv1",c,xa),h.uv1=new Dt().addScaledVector(ma,u.x).addScaledVector(ga,u.y).addScaledVector(xa,u.z)),a&&(r.getVertexAttribute("normal",o,Zh),r.getVertexAttribute("normal",l,Kh),r.getVertexAttribute("normal",c,Jh),h.normal=new F().addScaledVector(Zh,u.x).addScaledVector(Kh,u.y).addScaledVector(Jh,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};_r.getNormal(fa,da,pa,f.normal),h.face=f,h.barycoord=u}return h}var Tn=class extends pi{constructor(t=null,e=1,i=1,s,n,a,o,l,c=Pe,h=Pe,u,f){super(null,a,o,l,c,h,s,n,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class extends $e{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ps=new Yt,tu=new Yt,Ma=[],eu=new un,tp=new Yt,pr=new pe,mr=new Wn,Si=class extends pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,tp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ps),eu.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ps),mr.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,n=i.length+1,a=t*n+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(i),t.ray.intersectsSphere(mr)!==!1))for(let n=0;n<s;n++){this.getMatrixAt(n,Ps),tu.multiplyMatrices(i,Ps),pr.matrixWorld=tu,pr.raycast(t,Ma);for(let a=0,o=Ma.length;a<o;a++){let l=Ma[a];l.instanceId=n,l.object=this,e.push(l)}Ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tn(new Float32Array(s*this.count),s,this.count,ho,Ti));let n=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return n[l]=o,n.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},os=new Wn,ep=new Dt(.5,.5),ba=new F,$n=class{constructor(t=new Zi,e=new Zi,i=new Zi,s=new Zi,n=new Zi,a=new Zi){this.planes=[t,e,i,s,n,a]}set(t,e,i,s,n,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(n),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui,i=!1){let s=this.planes,n=t.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],u=n[5],f=n[6],d=n[7],x=n[8],m=n[9],p=n[10],g=n[11],y=n[12],S=n[13],_=n[14],w=n[15];if(s[0].setComponents(c-a,d-h,g-x,w-y).normalize(),s[1].setComponents(c+a,d+h,g+x,w+y).normalize(),s[2].setComponents(c+o,d+u,g+m,w+S).normalize(),s[3].setComponents(c-o,d-u,g-m,w-S).normalize(),i)s[4].setComponents(l,f,p,_).normalize(),s[5].setComponents(c-l,d-f,g-p,w-_).normalize();else if(s[4].setComponents(c-l,d-f,g-p,w-_).normalize(),e===Ui)s[5].setComponents(c+l,d+f,g+p,w+_).normalize();else if(e===Fs)s[5].setComponents(l,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=ep.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let n=0;n<6;n++)if(e[n].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},iu=new Yt,Wa=class r{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let n=e[s];iu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i[s]===void 0&&(i[s]=new $n),i[s].setFromProjectionMatrix(iu,n.coordinateSystem,n.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $n),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Sr=class extends pi{constructor(t=[],e=Pn,i,s,n,a,o,l,c,h){super(t,e,i,s,n,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},En=class extends pi{constructor(t,e,i,s,n,a,o,l,c){super(t,e,i,s,n,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var An=class extends pi{constructor(t,e,i=Ki,s,n,a,o=Pe,l=Pe,c,h=ln,u=1){if(h!==ln&&h!==fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,n,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wr=class extends An{constructor(t,e=Ki,i=Pn,s,n,a=Pe,o=Pe,l,c=ln){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,n,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Tr=class extends pi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gs=class r extends Fe{constructor(t=1,e=1,i=1,s=1,n=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:n,depthSegments:a};let o=this;s=Math.floor(s),n=Math.floor(n),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,i,e,t,a,n,0),x("z","y","x",1,-1,i,e,-t,a,n,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,n,4),x("x","y","z",-1,-1,t,e,-i,s,n,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function x(m,p,g,y,S,_,w,M,v,b,R){let A=_/v,L=w/b,C=_/2,P=w/2,z=M/2,k=v+1,H=b+1,B=0,$=0,W=new F;for(let Z=0;Z<H;Z++){let at=Z*L-P;for(let dt=0;dt<k;dt++){let Rt=dt*A-C;W[m]=Rt*y,W[p]=at*S,W[g]=z,c.push(W.x,W.y,W.z),W[m]=0,W[p]=0,W[g]=M>0?1:-1,h.push(W.x,W.y,W.z),u.push(dt/v),u.push(1-Z/b),B+=1}}for(let Z=0;Z<b;Z++)for(let at=0;at<v;at++){let dt=f+at+k*Z,Rt=f+at+k*(Z+1),j=f+(at+1)+k*(Z+1),pt=f+(at+1)+k*Z;l.push(dt,Rt,pt),l.push(Rt,j,pt),$+=6}o.addGroup(d,$,R),d+=$,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ls=class r extends Fe{constructor(t=1,e=1,i=1,s=32,n=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:n,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),n=Math.floor(n);let h=[],u=[],f=[],d=[],x=0,m=[],p=i/2,g=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function y(){let _=new F,w=new F,M=0,v=(e-t)/i;for(let b=0;b<=n;b++){let R=[],A=b/n,L=A*(e-t)+t;for(let C=0;C<=s;C++){let P=C/s,z=P*l+o,k=Math.sin(z),H=Math.cos(z);w.x=L*k,w.y=-A*i+p,w.z=L*H,u.push(w.x,w.y,w.z),_.set(k,v,H).normalize(),f.push(_.x,_.y,_.z),d.push(P,1-A),R.push(x++)}m.push(R)}for(let b=0;b<s;b++)for(let R=0;R<n;R++){let A=m[R][b],L=m[R+1][b],C=m[R+1][b+1],P=m[R][b+1];(t>0||R!==0)&&(h.push(A,L,P),M+=3),(e>0||R!==n-1)&&(h.push(L,C,P),M+=3)}c.addGroup(g,M,0),g+=M}function S(_){let w=x,M=new Dt,v=new F,b=0,R=_===!0?t:e,A=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),x++;let L=x;for(let C=0;C<=s;C++){let z=C/s*l+o,k=Math.cos(z),H=Math.sin(z);v.x=R*H,v.y=p*A,v.z=R*k,u.push(v.x,v.y,v.z),f.push(0,A,0),M.x=k*.5+.5,M.y=H*.5*A+.5,d.push(M.x,M.y),x++}for(let C=0;C<s;C++){let P=w+C,z=L+C;_===!0?h.push(z,z+1,P):h.push(z+1,z,P),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var cs=class r extends Fe{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let n=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,f=new Dt,d=new F,x=new F,m=new F,p=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-p,d.z=g*0,x.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(x)}for(let y=0;y<=e;y++){let S=i+y*h*s,_=Math.sin(S),w=Math.cos(S);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*_,u.y=t[M].y,u.z=t[M].x*w,a.push(u.x,u.y,u.z),f.x=y/e,f.y=M/(t.length-1),o.push(f.x,f.y);let v=l[3*M+0]*_,b=l[3*M+1],R=l[3*M+0]*w;c.push(v,b,R)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let _=S+y*t.length,w=_,M=_+t.length,v=_+t.length+1,b=_+1;n.push(w,M,b),n.push(v,b,M)}this.setIndex(n),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var wi=class r extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let n=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],x=[],m=[],p=[];for(let g=0;g<h;g++){let y=g*f-a;for(let S=0;S<c;S++){let _=S*u-n;x.push(_,-y,0),m.push(0,0,1),p.push(S/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let S=y+c*g,_=y+c*(g+1),w=y+1+c*(g+1),M=y+1+c*g;d.push(S,_,M),d.push(_,w,M)}this.setIndex(d),this.setAttribute("position",new ce(x,3)),this.setAttribute("normal",new ce(m,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Er=class r extends Fe{constructor(t=1,e=32,i=16,s=0,n=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:n,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,d=[],x=[],m=[],p=[];for(let g=0;g<=i;g++){let y=[],S=g/i,_=a+S*o,w=t*Math.cos(_),M=Math.sqrt(t*t-w*w),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let R=b/e,A=s+R*n;u.x=-M*Math.cos(A),u.y=w,u.z=M*Math.sin(A),x.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),p.push(R+v,1-S),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let S=h[g][y+1],_=h[g][y],w=h[g+1][y],M=h[g+1][y+1];(g!==0||a>0)&&d.push(S,_,M),(g!==i-1||l<Math.PI)&&d.push(_,w,M)}this.setIndex(d),this.setAttribute("position",new ce(x,3)),this.setAttribute("normal",new ce(m,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function xs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let s=r[e][i];if(nu(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(nu(s[0])){let n=[];for(let a=0,o=s.length;a<o;a++)n[a]=s[a].clone();t[e][i]=n}else t[e][i]=s.slice();else t[e][i]=s}}return t}function gi(r){let t={};for(let e=0;e<r.length;e++){let i=xs(r[e]);for(let s in i)t[s]=i[s]}return t}function nu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function ip(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Nc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Xo={clone:xs,merge:gi},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ve=class extends qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new he().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qa=class extends ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mi=class extends qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rn=class extends qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$a=class extends qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Sa(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Xn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],n=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<n)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(n=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=n)){let o=e[1];t<o&&(i=2,n=o);for(let l=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=n,n=e[--i-1],t>=n)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],n=e[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,s)}return this.interpolate_(i,n,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,n=t*s;for(let a=0;a!==s;++a)e[a]=i[n+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends Xn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(t,e,i){let s=this.parameterPositions,n=t-2,a=t+1,o=s[n],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nc:n=t,o=2*e-i;break;case sc:n=s.length-2,o=e+s[n]-s[n+1];break;default:n=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nc:a=t,l=2*i-e;break;case sc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=n*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),m=x*x,p=m*x,g=-f*p+2*f*m-f*x,y=(1+f)*p+(-1.5-2*f)*m+(-.5+f)*x+1,S=(-1-d)*p+(1.5+d)*m+.5*x,_=d*p-d*m;for(let w=0;w!==o;++w)n[w]=g*a[h+w]+y*a[c+w]+S*a[l+w]+_*a[u+w];return n}},Ya=class extends Xn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)n[f]=a[c+f]*u+a[l+f]*h;return n}},ja=class extends Xn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Za=class extends Xn{interpolate_(t,e,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(i-e)/(s-e),m=1-x;for(let p=0;p!==o;++p)n[p]=a[c+p]*m+a[l+p]*x;return n}let f=o*2,d=t-1;for(let x=0;x!==o;++x){let m=a[c+x],p=a[l+x],g=d*f+x*2,y=u[g],S=u[g+1],_=t*f+x*2,w=h[_],M=h[_+1],v=ap(i,e,y,w,s);n[x]=Xu(v,m,S,M,p)}return n}};function Xu(r,t,e,i,s){let n=1-r;return n*n*n*t+3*n*n*r*e+3*n*r*r*i+r*r*r*s}function rp(r,t,e,i,s){let n=1-r;return 3*n*n*(e-t)+6*n*r*(i-e)+3*r*r*(s-i)}function ap(r,t,e,i,s){let n=(r-t)/(s-t);for(let a=0;a<8;a++){let o=Xu(n,t,e,i,s)-r;if(Math.abs(o)<1e-10)break;let l=rp(n,t,e,i,s);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var Di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Sa(t.settings)&&(i.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case ka:e=this.InterpolantFactoryMethodLinear;break;case Aa:e=this.InterpolantFactoryMethodSmooth;break;case ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Aa;case this.InterpolantFactoryMethodBezier:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Sa(this.settings)&&(su(this.settings.inTangents,t),su(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Sa(this.settings)&&(ru(this.settings.inTangents,t),ru(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,n=0,a=s-1;for(;n!==s&&i[n]<t;)++n;for(;a!==-1&&i[a]>e;)--a;if(++a,n!==0||a!==s){n>=a&&(a=Math.max(a,1),n=a-1);let o=this.getValueSize();this.times=i.slice(n,a),this.values=this.values.slice(n*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,n=i.length;n===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==n;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ld(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Aa,n=t.length-1,a=1;for(let o=1;o<n;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let x=0;x!==i;++x){let m=e[u+x];if(m!==e[f+x]||m!==e[d+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(n>0){t[a]=t[n];for(let o=n*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function su(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function ru(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=ka;var Yn=class extends Di{constructor(t,e,i){super(t,e,i)}};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=gr;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};Ka.prototype.ValueTypeName="color";var Ja=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};Ja.prototype.ValueTypeName="number";var Qa=class extends Xn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xe.slerpFlat(n,0,a,c-o,a,c,l);return n}},Ar=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends Di{constructor(t,e,i){super(t,e,i)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=gr;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};to.prototype.ValueTypeName="vector";var Ca={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(au(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!au(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function au(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var eo=class{constructor(t,e,i){let s=this,n=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,n===!1&&s.onStart!==void 0&&s.onStart(h,a,o),n=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(n=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],x=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yu=new eo,Ws=class{constructor(t){this.manager=t!==void 0?t:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,n){i.load(t,s,e,n)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ls=new WeakMap,io=class extends Ws{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let n=this,a=Ca.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)n.manager.itemStart(t),setTimeout(function(){e&&e(a),n.manager.itemEnd(t)},0);else{let u=Ls.get(a);u===void 0&&(u=[],Ls.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=ks("img");function l(){h(),e&&e(this);let u=Ls.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ls.delete(this),n.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ca.remove(`image:${t}`);let f=Ls.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onError&&x.onError(u)}Ls.delete(this),n.manager.itemError(t),n.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ca.add(`image:${t}`,o),n.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Rr=class extends Ws{constructor(t){super(t)}load(t,e,i,s){let n=new pi,a=new io(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){n.image=o,n.needsUpdate=!0,e!==void 0&&e(n)},i,s),n}},Cr=class extends Ai{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Pr=class extends Cr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tc=new Yt,ou=new F,lu=new F,no=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $n,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(ou),lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(tc,t.coordinateSystem,t.reversedDepth);let n=this._frameExtents,a=s?s.z/n.x:1,o=s?s.w/n.y:1,l=s?s.x/n.x:0,c=s?s.y/n.y:0;t.coordinateSystem===Fs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wa=new F,Ta=new Xe,rn=new F,Ir=class extends Ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wa,Ta,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ta,rn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(wa,Ta,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ta,rn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vn=new F,cu=new Dt,hu=new Dt,di=class extends Ir{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,cu,hu),e.subVectors(hu,cu)}setViewOffset(t,e,i,s,n,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Il*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,n=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;n+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(n+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cn=class extends Ir{constructor(t=-1,e=1,i=1,s=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,n=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=c*this.view.offsetX,a=n+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(n,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rc=class extends no{constructor(){super(new Cn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lr=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ai.DEFAULT_UP),this.updateMatrix(),this.target=new Ai,this.shadow=new rc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var hs=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ds=-90,zs=1,qs=class extends Ai{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new di(Ds,zs,t,e);s.layers=this.layers,this.add(s);let n=new di(Ds,zs,t,e);n.layers=this.layers,this.add(n);let a=new di(Ds,zs,t,e);a.layers=this.layers,this.add(a);let o=new di(Ds,zs,t,e);o.layers=this.layers,this.add(o);let l=new di(Ds,zs,t,e);l.layers=this.layers,this.add(l);let c=new di(Ds,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,n,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[n,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,n),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=m,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},so=class extends di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uc="\\[\\]\\.:\\/",op=new RegExp("["+Uc+"]","g"),Fc="[^"+Uc+"]",lp="[^"+Uc.replace("\\.","")+"]",cp=/((?:WC+[\/:])*)/.source.replace("WC",Fc),hp=/(WCOD+)?/.source.replace("WCOD",lp),up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),dp=new RegExp("^"+cp+hp+up+fp+"$"),pp=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],ac=class{constructor(t,e,i){let s=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,n=i.length;s!==n;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(op,"")}static parseTrackName(t){let e=dp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let n=i.nodeName.substring(s+1);pp.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(n){for(let a=0;a<n.length;a++){let o=n[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,n=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(i)||Ea.includes(e.objectIndex)||Ea.includes(s)||Ea.includes(n)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(a[n]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=n}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=ac;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kv=new Float32Array(1);var Gc=class Gc{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let n=this.elements;return n[0]=t,n[2]=e,n[1]=i,n[3]=s,this}};Gc.prototype.isMatrix2=!0;var oc=Gc;function kc(r,t,e,i){let s=mp(i);switch(e){case Ac:return r*t;case ho:return r*t/s.components*s.byteLength;case uo:return r*t/s.components*s.byteLength;case Jn:return r*t*2/s.components*s.byteLength;case fo:return r*t*2/s.components*s.byteLength;case Rc:return r*t*3/s.components*s.byteLength;case Ei:return r*t*4/s.components*s.byteLength;case po:return r*t*4/s.components*s.byteLength;case Nr:case Ur:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Fr:case kr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case go:case vo:return Math.max(r,16)*Math.max(t,8)/4;case mo:case xo:return Math.max(r,8)*Math.max(t,8)/2;case yo:case _o:case bo:case So:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Mo:case Or:case wo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Io:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Oo:case Bo:case Ho:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Vo:case Go:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Br:case Wo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mp(r){switch(r){case Ci:case Sc:return{byteLength:1,components:1};case Ys:case wc:case ii:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case Ki:case oo:case Ti:return{byteLength:4,components:1};case Tc:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xf(){let r=null,t=!1,e=null,i=null;function s(n,a){i=r.requestAnimationFrame(s),e(n,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(s),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){e=n},setContext:function(n){r=n}}}function xp(r){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=r.HALF_FLOAT;else if(h instanceof Uint16Array)x=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=r.SHORT;else if(h instanceof Uint32Array)x=r.UNSIGNED_INT;else if(h instanceof Int32Array)x=r.INT;else if(h instanceof Int8Array)x=r.BYTE;else if(h instanceof Uint8Array)x=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(r.bindBuffer(h,l),f.length===0)r.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let x=1;x<f.length;x++){let m=f[d],p=f[x];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++d,f[d]=p)}f.length=d+1;for(let x=0,m=f.length;x<m;x++){let p=f[x];r.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:n,remove:a,update:o}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cm=`#ifdef USE_ANISOTROPY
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`uniform sampler2D dfgLUT;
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
}`,gm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,o0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform float backgroundBlurriness;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,P0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,N0=`#define MATCAP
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
}`,U0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,B0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,W0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,$0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,Y0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:vp,alphahash_pars_fragment:yp,alphamap_fragment:_p,alphamap_pars_fragment:Mp,alphatest_fragment:bp,alphatest_pars_fragment:Sp,aomap_fragment:wp,aomap_pars_fragment:Tp,batching_pars_vertex:Ep,batching_vertex:Ap,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Pp,iridescence_fragment:Ip,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Up,color_fragment:Fp,color_pars_fragment:kp,color_pars_vertex:Op,color_vertex:Bp,common:Hp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Wp,emissivemap_fragment:qp,emissivemap_pars_fragment:$p,colorspace_fragment:Xp,colorspace_pars_fragment:Yp,envmap_fragment:jp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Kp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:cm,envmap_vertex:Qp,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:im,fog_pars_fragment:nm,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:am,lights_lambert_pars_fragment:om,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:fm,lights_phong_pars_fragment:dm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:vm,lightprobes_pars_fragment:ym,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Sm,map_fragment:wm,map_pars_fragment:Tm,map_particle_fragment:Em,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Pm,morphcolor_vertex:Im,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:zm,normal_fragment_begin:Nm,normal_fragment_maps:Um,normal_pars_fragment:Fm,normal_pars_vertex:km,normal_vertex:Om,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:qm,packing:$m,premultiplied_alpha_fragment:Xm,project_vertex:Ym,dithering_fragment:jm,dithering_pars_fragment:Zm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:t0,shadowmap_vertex:e0,shadowmask_pars_fragment:i0,skinbase_vertex:n0,skinning_pars_vertex:s0,skinning_vertex:r0,skinnormal_vertex:a0,specularmap_fragment:o0,specularmap_pars_fragment:l0,tonemapping_fragment:c0,tonemapping_pars_fragment:h0,transmission_fragment:u0,transmission_pars_fragment:f0,uv_pars_fragment:d0,uv_pars_vertex:p0,uv_vertex:m0,worldpos_vertex:g0,background_vert:x0,background_frag:v0,backgroundCube_vert:y0,backgroundCube_frag:_0,cube_vert:M0,cube_frag:b0,depth_vert:S0,depth_frag:w0,distance_vert:T0,distance_frag:E0,equirect_vert:A0,equirect_frag:R0,linedashed_vert:C0,linedashed_frag:P0,meshbasic_vert:I0,meshbasic_frag:L0,meshlambert_vert:D0,meshlambert_frag:z0,meshmatcap_vert:N0,meshmatcap_frag:U0,meshnormal_vert:F0,meshnormal_frag:k0,meshphong_vert:O0,meshphong_frag:B0,meshphysical_vert:H0,meshphysical_frag:V0,meshtoon_vert:G0,meshtoon_frag:W0,points_vert:q0,points_frag:$0,shadow_vert:X0,shadow_frag:Y0,sprite_vert:j0,sprite_frag:Z0},Wr=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gs(5,5,5),n=new ve({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:fs});n.uniforms.tEquirect.value=e;let a=new pe(s,n),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=Le),new qs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let n=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(n)}},Zo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qs(1,10,null),this._boxMesh=new pe(new Gs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Pn||t.mapping===Kn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ju(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,n=this._cubeCamera;s.material=i,n.renderTarget=t,n.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),n.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ko(r,t,e){return new Wr(r,{minFilter:ri,generateMipmaps:t,type:ii,colorSpace:cn,depthBuffer:e})}function Ks(r,t,e){return new ve({name:r,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:si,blending:fs,depthTest:!1,depthWrite:!1})}function ju(r){return Ks(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zu(r){return Ks(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var K0=256,Ku=256,J0=512,$c=class{constructor(t){this._cubeMapGenerator=new Zo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,n=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($o(6/n),16),K0),o=Math.min(2*a,Ku),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(n*n-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ko(a,!1,!1),i.texture.minFilter=Le);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Q0());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Pn||t.mapping===Kn?e[0].width||e[0].image.width:e.width/8,n=Math.min(Math.max($o(s),Ku),J0);return this._sourceTarget!==null&&this._sourceTarget.width!==n&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ko(n,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Q0(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},pn={basic:{uniforms:gi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:gi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:gi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:gi([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:gi([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:gi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:gi([yt.points,yt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:gi([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:gi([yt.common,yt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:gi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:gi([yt.sprite,yt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:gi([yt.common,yt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:gi([yt.lights,yt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};pn.physical={uniforms:gi([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Yo={r:0,b:0,g:0},tg=new Yt,vf=new $t;vf.set(-1,0,0,0,1,0,0,0,1);function eg(r,t,e,i,s,n){let a=new Kt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,x=null;function m(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Pn||v===Kn||v===ms||v===zr)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(w):M=t.get(M)}return M}function p(w){let M=w.background,v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));let b=w.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==b){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new $c(r)),v.renderTarget=x.fromTexture(M,b,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function g(w){let M=!1,v=m(w);v===null?S(a,o):v&&v.isColor&&(S(v,1),M=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,n):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,n),(r.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(w,M){let v=m(M);v&&v.isCubeTexture?(c===void 0&&(c=new pe(new Gs(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:xs(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vf),c.material.toneMapped=le.getTransfer(v.colorSpace)!==xe,(h!==v||u!==v.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new pe(new wi(2,2),new ve({name:"BackgroundMaterial",uniforms:xs(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=le.getTransfer(v.colorSpace)!==xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=r.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,M){w.getRGB(Yo,Nc(r)),e.buffers.color.setClear(Yo.r,Yo.g,Yo.b,M,n)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:g,addToRenderList:y,dispose:_}}function ig(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},s=f(null),n=s,a=!1;function o(L,C,P,z,k){let H=!1,B=u(L,z,P,C);n!==B&&(n=B,c(n.object)),H=d(L,z,P,k),H&&x(L,z,P,k),k!==null&&t.update(k,r.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(L,C,P,z),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function h(L){return r.deleteVertexArray(L)}function u(L,C,P,z){let k=z.wireframe===!0,H=i[C.id];H===void 0&&(H={},i[C.id]=H);let B=L.isInstancedMesh===!0?L.id:0,$=H[B];$===void 0&&($={},H[B]=$);let W=$[P.id];W===void 0&&(W={},$[P.id]=W);let Z=W[k];return Z===void 0&&(Z=f(l()),W[k]=Z),Z}function f(L){let C=[],P=[],z=[];for(let k=0;k<e;k++)C[k]=0,P[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:z,object:L,attributes:{},index:null}}function d(L,C,P,z){let k=n.attributes,H=C.attributes,B=0,$=P.getAttributes();for(let W in $)if($[W].location>=0){let at=k[W],dt=H[W];if(dt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor)),at===void 0||at.attribute!==dt||dt&&at.data!==dt.data)return!0;B++}return n.attributesNum!==B||n.index!==z}function x(L,C,P,z){let k={},H=C.attributes,B=0,$=P.getAttributes();for(let W in $)if($[W].location>=0){let at=H[W];at===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(at=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(at=L.instanceColor));let dt={};dt.attribute=at,at&&at.data&&(dt.data=at.data),k[W]=dt,B++}n.attributes=k,n.attributesNum=B,n.index=z}function m(){let L=n.newAttributes;for(let C=0,P=L.length;C<P;C++)L[C]=0}function p(L){g(L,0)}function g(L,C){let P=n.newAttributes,z=n.enabledAttributes,k=n.attributeDivisors;P[L]=1,z[L]===0&&(r.enableVertexAttribArray(L),z[L]=1),k[L]!==C&&(r.vertexAttribDivisor(L,C),k[L]=C)}function y(){let L=n.newAttributes,C=n.enabledAttributes;for(let P=0,z=C.length;P<z;P++)C[P]!==L[P]&&(r.disableVertexAttribArray(P),C[P]=0)}function S(L,C,P,z,k,H,B){B===!0?r.vertexAttribIPointer(L,C,P,k,H):r.vertexAttribPointer(L,C,P,z,k,H)}function _(L,C,P,z){m();let k=z.attributes,H=P.getAttributes(),B=C.defaultAttributeValues;for(let $ in H){let W=H[$];if(W.location>=0){let Z=k[$];if(Z===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let at=Z.normalized,dt=Z.itemSize,Rt=t.get(Z);if(Rt===void 0)continue;let j=Rt.buffer,pt=Rt.type,bt=Rt.bytesPerElement,Pt=pt===r.INT||pt===r.UNSIGNED_INT||Z.gpuType===oo;if(Z.isInterleavedBufferAttribute){let xt=Z.data,Ut=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ze=Z.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ot=0;Ot<W.locationSize;Ot++)g(W.location+Ot,xt.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ot=0;Ot<W.locationSize;Ot++)p(W.location+Ot);r.bindBuffer(r.ARRAY_BUFFER,j);for(let Ot=0;Ot<W.locationSize;Ot++)S(W.location+Ot,dt/W.locationSize,pt,at,Ut*bt,(ze+dt/W.locationSize*Ot)*bt,Pt)}else{if(Z.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt,Z.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let xt=0;xt<W.locationSize;xt++)p(W.location+xt);r.bindBuffer(r.ARRAY_BUFFER,j);for(let xt=0;xt<W.locationSize;xt++)S(W.location+xt,dt/W.locationSize,pt,at,dt*bt,dt/W.locationSize*xt*bt,Pt)}}else if(B!==void 0){let at=B[$];if(at!==void 0)switch(at.length){case 2:r.vertexAttrib2fv(W.location,at);break;case 3:r.vertexAttrib3fv(W.location,at);break;case 4:r.vertexAttrib4fv(W.location,at);break;default:r.vertexAttrib1fv(W.location,at)}}}}y()}function w(){R();for(let L in i){let C=i[L];for(let P in C){let z=C[P];for(let k in z){let H=z[k];for(let B in H)h(H[B].object),delete H[B];delete z[k]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let C=i[L.id];for(let P in C){let z=C[P];for(let k in z){let H=z[k];for(let B in H)h(H[B].object),delete H[B];delete z[k]}}delete i[L.id]}function v(L){for(let C in i){let P=i[C];for(let z in P){let k=P[z];if(k[L.id]===void 0)continue;let H=k[L.id];for(let B in H)h(H[B].object),delete H[B];delete k[L.id]}}}function b(L){for(let C in i){let P=i[C],z=L.isInstancedMesh===!0?L.id:0,k=P[z];if(k!==void 0){for(let H in k){let B=k[H];for(let $ in B)h(B[$].object),delete B[$];delete k[H]}delete P[z],Object.keys(P).length===0&&delete i[C]}}}function R(){A(),a=!0,n!==s&&(n=s,c(n.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:p,disableUnusedAttributes:y}}function ng(r,t,e){let i;function s(l){i=l}function n(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=n,this.renderInstances=a,this.renderMultiDraw=o}function sg(r,t,e,i){let s;function n(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Ei&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ci&&v!==Ti&&!b&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:m,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,maxSamples:w,samples:M}}function rg(r){let t=this,e=null,i=0,s=!1,n=!1,a=new Zi,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,g=r.get(u);if(!s||x===null||x.length===0||n&&!p)n?h(null):c();else{let y=n?0:i,S=y*4,_=g.clippingState||null;l.value=_,_=h(x,f,S,d);for(let w=0;w!==S;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,x){let m=u!==null?u.length:0,p=null;if(m!==0){if(p=l.value,x!==!0||p===null){let g=d+m*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,_=d;S!==m;++S,_+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}var Ju=256,ag=3,og=20,yf=256,_f=16,lg=3,cg=new F,hg=new Kt,Zs=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,n={}){let{size:a=256,position:o=cg}=n,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(hg));let p=new qs(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=x,t.background=m,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ju,$o(t))}_fromTexture(t,e){t.mapping===Pn||t.mapping===Kn?this._setSize(t.image.length===0?Ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ko(t,!1,!1),i=Math.log2(t)-ag;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ko(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ug(),this._integrationMaterial=fg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(e/_f);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-lg)n.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(yf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dg());let i=this._blurMaterial,s=i.uniforms,n=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,i)}};function ug(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yf}u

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
	`)}function fg(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_f}},`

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
	`)}function dg(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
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
	`)}function pg(r){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):n(f)}function n(f){if(f&&f.isTexture){let d=f.mapping;if(d===ms||d===zr)if(t.has(f)){let x=t.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let m=new Wr(x.height);return m.fromEquirectangularTexture(r,f),t.set(f,m),f.addEventListener("dispose",c),o(m.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,x=d===ms||d===zr,m=d===Pn||d===Kn;if(x||m){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Zs(r)),p=x?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return x&&y&&y.height>0||m&&y&&l(y)?(i===null&&(i=new Zs(r)),p=x?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===ms?f.mapping=Pn:d===zr&&(f.mapping=Kn),f}function l(f){let d=0,x=6;for(let m=0;m<x;m++)f[m]!==void 0&&d++;return d===x}function c(f){let d=f.target;d.removeEventListener("dispose",c);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function mg(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=r.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&on("WebGLRenderer: "+i+" extension not supported."),s}}}function gg(r,t,e,i){let s={},n=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let m=n.get(x);m&&(t.remove(m),n.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),e.memory.geometries++),m}function h(x){let m=x.attributes;for(let p in m)t.update(m[p],r.ARRAY_BUFFER)}function u(x){let m=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let y=m!==null?m.count:p.count-1,S=p.count>=65535?br:Mr,_=new S(Math.ceil(y/3)*6,1),w=_.array;if(m!==null){let v=m.array;g=m.version;for(let b=0,R=0;b<y;b+=3){let A=v[b+0],L=v[b+1],C=v[b+2];w[R++]=A,w[R++]=L,w[R++]=L,w[R++]=C,w[R++]=C,w[R++]=A}}else{g=p.version;for(let v=0,b=0;v<y;v+=3){let R=v+0,A=v+1,L=v+2;w[b++]=R,w[b++]=A,w[b++]=A,w[b++]=L,w[b++]=L,w[b++]=R}}_.version=g;let M=n.get(x);M&&t.remove(M),n.set(x,_)}function f(x){let m=n.get(x);if(m){let p=x.index;p!==null&&m.version<p.version&&u(x)}else u(x);return n.get(x)}function d(){for(let x in s){let m=s[x].deref();m!==void 0&&l(m)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function xg(r,t,e){let i;function s(u){i=u}let n,a;function o(u){n=u.type,a=u.bytesPerElement}function l(u,f){r.drawElements(i,f,n,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(r.drawElementsInstanced(i,f,n,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,n,u,0,d);let m=0;for(let p=0;p<d;p++)m+=f[p];e.update(m,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vg(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(n/3);break;case r.LINES:e.lines+=o*(n/2);break;case r.LINE_STRIP:e.lines+=o*(n-1);break;case r.LINE_LOOP:e.lines+=o*n;break;case r.POINTS:e.points+=o*n;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function yg(r,t,e){let i=new WeakMap,s=new he;function n(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;d===!0&&(S=1),x===!0&&(S=2),m===!0&&(S=3);let _=o.attributes.position.count*S,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*w*4*u),v=new vr(M,_,w,u);v.type=Ti,v.needsUpdate=!0;let b=S*4;for(let A=0;A<u;A++){let L=p[A],C=g[A],P=y[A],z=_*w*4*A;for(let k=0;k<L.count;k++){let H=k*b;d===!0&&(s.fromBufferAttribute(L,k),M[z+H+0]=s.x,M[z+H+1]=s.y,M[z+H+2]=s.z,M[z+H+3]=0),x===!0&&(s.fromBufferAttribute(C,k),M[z+H+4]=s.x,M[z+H+5]=s.y,M[z+H+6]=s.z,M[z+H+7]=0),m===!0&&(s.fromBufferAttribute(P,k),M[z+H+8]=s.x,M[z+H+9]=s.y,M[z+H+10]=s.z,M[z+H+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Dt(_,w)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:n}}function _g(r,t,e,i,s){let n=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(n.get(f)!==h&&(t.update(f),n.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;n.get(d)!==h&&(d.update(),n.set(d,h))}return f}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Mg={[pc]:"LINEAR_TONE_MAPPING",[mc]:"REINHARD_TONE_MAPPING",[gc]:"CINEON_TONE_MAPPING",[xc]:"ACES_FILMIC_TONE_MAPPING",[yc]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[vc]:"CUSTOM_TONE_MAPPING"};function bg(r,t,e,i,s,n){let a=new Ue(t,e,{type:r,depthBuffer:s,stencilBuffer:n,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Fe;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let u=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pe(h,u),d=new Cn(-1,1,1,-1,0,1),x=null,m=null,p=!1,g,y=null,S=[],_=!1,w=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let b=0;b<S.length;b++){let R=S[b];R.setSize&&R.setSize(M,v)}},this.setEffects=function(M){S=M,_=S.length>0&&S[0].isRenderPass===!0;let v=a.width,b=a.height;S.length>0&&o===null&&(o=new Ue(v,b,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Ue(v,b,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new An(v,b),n===!0&&(c.format=fn,c.type=gs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<S.length;A++){let L=S[A];L.setSize&&L.setSize(v,b),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,v){if(p||M.toneMapping===ki&&S.length===0)return!1;if(y=v,v!==null){let b=v.width,R=v.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return _===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=ki,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=g,p=!0;let v=performance.now(),b=(v-w)/1e3;w=v;let R=a,A=o;for(let L=0;L<S.length;L++){let C=S[L];C.enabled!==!1&&(C.render(M,A,R,b),C.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(x!==M.outputColorSpace||m!==M.toneMapping){x=M.outputColorSpace,m=M.toneMapping,u.defines={},le.getTransfer(x)===xe&&(u.defines.SRGB_TRANSFER="");let L=Mg[m];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(y),M.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Mf=new pi,bf=new An(1,1),Sf=new wr(1),wf=new vr,Tf=new Va,Ef=new Sr,Qu=[],tf=[],ef=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function Js(r,t,e){let i=r[0];if(i<=0||i>0)return r;let s=t*e,n=Qu[s];if(n===void 0&&(n=new Float32Array(s),Qu[s]=n),t!==0){i.toArray(n,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(n,o)}return n}function je(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ze(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Qo(r,t){let e=tf[t];e===void 0&&(e=new Int32Array(t),tf[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Sg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function wg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;r.uniform2fv(this.addr,t),Ze(e,t)}}function Tg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;r.uniform3fv(this.addr,t),Ze(e,t)}}function Eg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;r.uniform4fv(this.addr,t),Ze(e,t)}}function Ag(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,i))return;sf.set(i),r.uniformMatrix2fv(this.addr,!1,sf),Ze(e,i)}}function Rg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,i))return;nf.set(i),r.uniformMatrix3fv(this.addr,!1,nf),Ze(e,i)}}function Cg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,i))return;ef.set(i),r.uniformMatrix4fv(this.addr,!1,ef),Ze(e,i)}}function Pg(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Ig(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;r.uniform2iv(this.addr,t),Ze(e,t)}}function Lg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;r.uniform3iv(this.addr,t),Ze(e,t)}}function Dg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;r.uniform4iv(this.addr,t),Ze(e,t)}}function zg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Ng(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;r.uniform2uiv(this.addr,t),Ze(e,t)}}function Ug(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;r.uniform3uiv(this.addr,t),Ze(e,t)}}function Fg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;r.uniform4uiv(this.addr,t),Ze(e,t)}}function tl(r){return r.version===0&&(r.compareFunction=Ic,r.needsUpdate=!0),r}function kg(r,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let n;this.type===r.SAMPLER_2D_SHADOW?n=tl(bf):n=Mf,e.setTexture2D(t||n,s)}function Og(r,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Tf,s)}function Bg(r,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let n;this.type===r.SAMPLER_CUBE_SHADOW?n=tl(Sf):n=Ef,e.setTextureCube(t||n,s)}function Hg(r,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||wf,s)}function Vg(r){switch(r){case 5126:return Sg;case 35664:return wg;case 35665:return Tg;case 35666:return Eg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ig;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return zg;case 36294:return Ng;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Gg(r,t){r.uniform1fv(this.addr,t)}function Wg(r,t){let e=Js(t,this.size,2);r.uniform2fv(this.addr,e)}function qg(r,t){let e=Js(t,this.size,3);r.uniform3fv(this.addr,e)}function $g(r,t){let e=Js(t,this.size,4);r.uniform4fv(this.addr,e)}function Xg(r,t){let e=Js(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Yg(r,t){let e=Js(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function jg(r,t){let e=Js(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Zg(r,t){r.uniform1iv(this.addr,t)}function Kg(r,t){r.uniform2iv(this.addr,t)}function Jg(r,t){r.uniform3iv(this.addr,t)}function Qg(r,t){r.uniform4iv(this.addr,t)}function tx(r,t){r.uniform1uiv(this.addr,t)}function ex(r,t){r.uniform2uiv(this.addr,t)}function ix(r,t){r.uniform3uiv(this.addr,t)}function nx(r,t){r.uniform4uiv(this.addr,t)}function sx(r,t,e){let i=this.cache,s=t.length,n=Qo(e,s);je(i,n)||(r.uniform1iv(this.addr,n),Ze(i,n));let a;this.type===r.SAMPLER_2D_SHADOW?a=tl(bf):a=Mf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,n[o])}function rx(r,t,e){let i=this.cache,s=t.length,n=Qo(e,s);je(i,n)||(r.uniform1iv(this.addr,n),Ze(i,n));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Tf,n[a])}function ax(r,t,e){let i=this.cache,s=t.length,n=Qo(e,s);je(i,n)||(r.uniform1iv(this.addr,n),Ze(i,n));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=tl(Sf):a=Ef;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,n[o])}function ox(r,t,e){let i=this.cache,s=t.length,n=Qo(e,s);je(i,n)||(r.uniform1iv(this.addr,n),Ze(i,n));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wf,n[a])}function lx(r){switch(r){case 5126:return Gg;case 35664:return Wg;case 35665:return qg;case 35666:return $g;case 35674:return Xg;case 35675:return Yg;case 35676:return jg;case 5124:case 35670:return Zg;case 35667:case 35671:return Kg;case 35668:case 35672:return Jg;case 35669:case 35673:return Qg;case 5125:return tx;case 36294:return ex;case 36295:return ix;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}var Xc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Vg(e.type)}},Yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lx(e.type)}},jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let n=0,a=s.length;n!==a;++n){let o=s[n];o.setValue(t,e[o.id],i)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function rf(r,t){r.seq.push(t),r.map[t.id]=t}function cx(r,t,e){let i=r.name,s=i.length;for(Wc.lastIndex=0;;){let n=Wc.exec(i),a=Wc.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){rf(e,c===void 0?new Xc(o,r,t):new Yc(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new jc(o),rf(e,u)),e=u}}}var js=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cx(o,l,this)}let s=[],n=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):n.push(a);s.length>0&&(this.seq=s.concat(n))}setValue(t,e,i,s){let n=this.map[e];n!==void 0&&n.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let n=0,a=e.length;n!==a;++n){let o=e[n],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,n=t.length;s!==n;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function af(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var hx=37297,ux=0;function fx(r,t){let e=r.split(`
`),i=[],s=Math.max(t-6,0),n=Math.min(t+6,e.length);for(let a=s;a<n;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var of=new $t;function dx(r){le._getMatrix(of,le.workingColorSpace,r);let t=`mat3( ${of.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(r)){case xr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function lf(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),n=(r.getShaderInfoLog(t)||"").trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+fx(r.getShaderSource(t),o)}else return n}function px(r,t){let e=dx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mx={[pc]:"Linear",[mc]:"Reinhard",[gc]:"Cineon",[xc]:"ACESFilmic",[yc]:"AgX",[_c]:"Neutral",[vc]:"Custom"};function gx(r,t){let e=mx[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jo=new F;function xx(){le.getLuminanceCoefficients(jo);let r=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function yx(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _x(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let n=r.getActiveAttrib(t,s),a=n.name,o=1;n.type===r.FLOAT_MAT2&&(o=2),n.type===r.FLOAT_MAT3&&(o=3),n.type===r.FLOAT_MAT4&&(o=4),e[a]={type:n.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Gr(r){return r!==""}function cf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(r){return r.replace(Mx,bx)}function bx(r,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zc(e)}var Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(r){return r.replace(Sx,wx)}function wx(r,t,e,i){let s="";for(let n=parseInt(t);n<parseInt(e);n++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return s}function ff(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var Tx={[us]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function Ex(r){return Tx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ax={[Kn]:"ENVMAP_MODE_REFRACTION"};function Rx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Ax[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cx={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Pu]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};function Px(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Cx[r.combine]||"ENVMAP_BLENDING_NONE"}function Ix(r,t,e,i){let s=r.getContext(),n=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ex(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rx(e),u=Px(e),f=vx(e),d=yx(n),x=s.createProgram(),m,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Gr).join(`
`),p.length>0&&(p+=`
`)):(m=[ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),p=[ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?ie.tonemapping_pars_fragment:"",e.toneMapping!==ki?gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,px("linearToOutputTexel",e.outputColorSpace),xx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),a=Zc(a),a=cf(a,e),a=hf(a,e),o=Zc(o),o=cf(o,e),o=hf(o,e),a=uf(a),o=uf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+m+a,S=g+p+o,_=af(s,s.VERTEX_SHADER,y),w=af(s,s.FRAGMENT_SHADER,S);s.attachShader(x,_),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(A){if(r.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(w)||"",z=L.trim(),k=C.trim(),H=P.trim(),B=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(s,x,_,w);else{let W=lf(s,_,"vertex"),Z=lf(s,w,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+W+`
`+Z)}else z!==""?qt("WebGLProgram: Program Info Log:",z):(k===""||H==="")&&($=!1);$&&(A.diagnostics={runnable:B,programLog:z,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(_),s.deleteShader(w),v=new js(s,x),b=_x(s,x)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,hx)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ux++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=w,this}var Lx=0,Kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Jc(t),e.set(t,i)),i}},Jc=class{constructor(t){this.id=Lx++,this.code=t,this.usedTimes=0}};function Dx(r){return r===Jn||r===Or||r===Br}function zx(r,t,e,i,s,n){let a=new yr,o=new Kc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,b,R,A,L,C){let P=A.fog,z=L.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||k,H),$=f[v.type],W=i.precision;v.precision!==null&&(W=i.getMaxPrecision(v.precision),W!==v.precision&&qt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let Z=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,at=Z!==void 0?Z.length:0,dt=0;z.morphAttributes.position!==void 0&&(dt=1),z.morphAttributes.normal!==void 0&&(dt=2),z.morphAttributes.color!==void 0&&(dt=3);let Rt,j,pt,bt;if($){let Mt=pn[$];Rt=Mt.vertexShader,j=Mt.fragmentShader}else{Rt=v.vertexShader,j=v.fragmentShader;let Mt=o.getVertexShaderStage(v),ee=o.getFragmentShaderStage(v);o.update(v,Mt,ee),pt=Mt.id,bt=ee.id}let Pt=r.getRenderTarget(),xt=r.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,ze=L.isBatchedMesh===!0,Ot=!!v.map,fe=!!v.matcap,be=!!B,ne=be&&B.isPMREMTexture===!0,Ve=!!v.aoMap,Ae=!!v.lightMap,_i=!!v.bumpMap&&v.wireframe===!1,Se=!!v.normalMap,Mi=!!v.displacementMap,Ge=!!v.emissiveMap,Ht=!!v.metalnessMap,Jt=!!v.roughnessMap,wt=v.anisotropy>0,N=v.clearcoat>0,ge=v.diffuseRoughness>0,Xt=v.dispersion>0,se=v.retroreflectivity>0,ot=v.iridescence>0,Me=v.sheen>0,Ct=v.transmission>0,zt=wt&&!!v.anisotropyMap,I=N&&!!v.clearcoatMap,T=N&&!!v.clearcoatNormalMap,V=N&&!!v.clearcoatRoughnessMap,it=ge&&!!v.diffuseRoughnessMap,et=ot&&!!v.iridescenceMap,ct=ot&&!!v.iridescenceThicknessMap,ft=Me&&!!v.sheenColorMap,J=Me&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ht=!!v.specularColorMap,Tt=!!v.specularIntensityMap,D=Ct&&!!v.transmissionMap,K=Ct&&!!v.thicknessMap,nt=!!v.gradientMap,lt=!!v.alphaMap,vt=v.alphaTest>0,_t=!!v.alphaHash,Vt=!!v.extensions,st=ki;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(st=r.toneMapping);let Qt=ne?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Lt={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:Rt,fragmentShader:j,defines:v.defines,customVertexShaderID:pt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:ze,batchingColor:ze&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,outputColorSpace:Pt===null?r.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ot,matcap:fe,envMap:be,envMapMode:be&&B.mapping,envMapPMREM:ne,envMapMaxLod:ne?Qt.length-1:null,envMapSize:ne?Qt[0].width:null,aoMap:Ve,lightMap:Ae,bumpMap:_i,normalMap:Se,displacementMap:Mi,emissiveMap:Ge,normalMapObjectSpace:Se&&v.normalMapType===zu,normalMapTangentSpace:Se&&v.normalMapType===qo,packedNormalMap:Se&&v.normalMapType===qo&&Dx(v.normalMap.format),metalnessMap:Ht,roughnessMap:Jt,anisotropy:wt,anisotropyMap:zt,clearcoat:N,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:ge,diffuseRoughnessMap:it,dispersion:Xt,retroreflection:se,iridescence:ot,iridescenceMap:et,iridescenceThicknessMap:ct,sheen:Me,sheenColorMap:ft,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ht,specularIntensityMap:Tt,transmission:Ct,transmissionMap:D,thicknessMap:K,gradientMap:nt,opaque:v.transparent===!1&&v.blending===Xs&&v.alphaToCoverage===!1,alphaMap:lt,alphaTest:vt,alphaHash:_t,combine:v.combine,mapUv:Ot&&d(v.map.channel),aoMapUv:Ve&&d(v.aoMap.channel),lightMapUv:Ae&&d(v.lightMap.channel),bumpMapUv:_i&&d(v.bumpMap.channel),normalMapUv:Se&&d(v.normalMap.channel),displacementMapUv:Mi&&d(v.displacementMap.channel),emissiveMapUv:Ge&&d(v.emissiveMap.channel),metalnessMapUv:Ht&&d(v.metalnessMap.channel),roughnessMapUv:Jt&&d(v.roughnessMap.channel),anisotropyMapUv:zt&&d(v.anisotropyMap.channel),clearcoatMapUv:I&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(v.sheenRoughnessMap.channel),specularMapUv:Q&&d(v.specularMap.channel),specularColorMapUv:ht&&d(v.specularColorMap.channel),specularIntensityMapUv:Tt&&d(v.specularIntensityMap.channel),transmissionMapUv:D&&d(v.transmissionMap.channel),thicknessMapUv:K&&d(v.thicknessMap.channel),alphaMapUv:lt&&d(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Se||wt),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Ot||lt),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&Se===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:dt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:st,decodeVideoTexture:Ot&&v.map.isVideoTexture===!0&&le.getTransfer(v.map.colorSpace)===xe,decodeVideoTextureEmissive:Ge&&v.emissiveMap.isVideoTexture===!0&&le.getTransfer(v.emissiveMap.colorSpace)===xe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===De,flipSided:v.side===si,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function m(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)b.push(R),b.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(b,v),g(b,v)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let b=f[v.type],R;if(b){let A=pn[b];R=Xo.clone(A.uniforms)}else R=v.uniforms;return R}function S(v,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new Ix(r,b,v,s),c.push(R),h.set(b,R)),R}function _(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function M(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:M}}function Nx(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function s(a,o,l){r.get(a)[o]=l}function n(){r=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:n}}function Ux(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function df(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function pf(){let r=[],t=0,e=[],i=[],s=[];function n(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,x,m,p,g){let y=r[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:x,materialVariant:a(f),groupOrder:m,renderOrder:f.renderOrder,z:p,group:g},r[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=x,y.materialVariant=a(f),y.groupOrder=m,y.renderOrder=f.renderOrder,y.z=p,y.group=g),t++,y}function l(f,d,x,m,p,g,y){y.reversedDepth===!0&&(p=-p);let S=o(f,d,x,m,p,g);x.transmission>0?i.push(S):x.transparent===!0?s.push(S):e.push(S)}function c(f,d,x,m,p,g){let y=o(f,d,x,m,p,g);x.transmission>0?i.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||Ux),i.length>1&&i.sort(d||df),s.length>1&&s.sort(d||df)}function u(){for(let f=t,d=r.length;f<d;f++){let x=r[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:n,push:l,unshift:c,finish:u,sort:h}}function Fx(){let r=new WeakMap;function t(i,s){let n=r.get(i),a;return n===void 0?(a=new pf,r.set(i,[a])):s>=n.length?(a=new pf,n.push(a)):a=n[s],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function kx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Kt};break;case"SpotLight":e={position:new F,direction:new F,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new F,halfWidth:new F,halfHeight:new F};break}return r[t.id]=e,e}}}function Ox(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Bx=0;function Hx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Vx(r){let t=new kx,e=Ox(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,n=new Yt,a=new Yt;function o(c){let h=0,u=0,f=0,d=0,x=0,m=0,p=0,g=0,y=0,S=0,_=0,w=0,M=0,v=0,b=0,R=0;c.sort(Hx);for(let L=0,C=c.length;L<C;L++){let P=c[L],z=P.color,k=P.intensity,H=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Jn?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*k,u+=z.g*k,f+=z.b*k;else if(P.isSunLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Z=e.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[x]=Z,i.sunShadowMap[x]=B;let at=W.getViewportCount();for(let dt=0;dt<at;dt++)i.sunShadowMatrix[m+dt]=W.getMatrix(dt),i.sunShadowCascade[m+dt]=W._cascadeData[dt];m+=at,x++}i.sun[d]=$,d++}else if(P.isDirectionalLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Z=e.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=$,p++}else if(P.isSpotLight){let $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(z).multiplyScalar(k),$.distance=H,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[y]=$;let W=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,W.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[y]=W.matrix,P.castShadow){let Z=e.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=B,v++}y++}else if(P.isRectAreaLight){let $=t.get(P);$.color.copy(z).multiplyScalar(k),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=$,S++}else if(P.isPointLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let W=P.shadow,Z=e.get(P);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=$,g++}else if(P.isHemisphereLight){let $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(k),$.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[_]=$,_++}}S>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==S||A.hemiLength!==_||A.numSunShadows!==x||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==b)&&(i.sun.length=d,i.directional.length=p,i.spot.length=y,i.rectArea.length=S,i.point.length=g,i.hemi.length=_,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=p,A.pointLength=g,A.spotLength=y,A.rectAreaLength=S,A.hemiLength=_,A.numSunShadows=x,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=b,i.version=Bx++)}function l(c,h){let u=0,f=0,d=0,x=0,m=0,p=0,g=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let _=c[y];if(_.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(_.isSpotLight){let w=i.spot[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),x++}else if(_.isRectAreaLight){let w=i.rectArea[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),a.identity(),n.copy(_.matrixWorld),n.premultiply(g),a.extractRotation(n),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function mf(r){let t=new Vx(r),e=[],i=[],s=[];function n(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Gx(r){let t=new WeakMap;function e(s,n=0){let a=t.get(s),o;return a===void 0?(o=new mf(r),t.set(s,[o])):n>=a.length?(o=new mf(r),a.push(o)):o=a[n],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`,$x=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Xx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],gf=new Yt,Vr=new F,qc=new F;function Yx(r,t,e){let i=new $n,s=new Dt,n=new Dt,a=new he,o=new Rn,l=new $a,c={},h=e.maxTextureSize,u={[Zn]:si,[si]:Zn,[De]:De},f=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Wx,fragmentShader:qx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new Fe;x.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new pe(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=us;let g=this.type;this.render=function(M,v,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===du&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=us);let R=r.getRenderTarget(),A=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),C=r.state;C.setBlending(fs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=g!==this.type;P&&v.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=M.length;z<k;z++){let H=M[z],B=H.shadow;if(B===void 0){qt("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let $=B.getFrameExtents();s.multiply($),n.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(n.x=Math.floor(h/$.x),s.x=n.x*$.x,B.mapSize.x=n.x),s.y>h&&(n.y=Math.floor(h/$.y),s.y=n.y*$.y,B.mapSize.y=n.y));let W=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===$s){if(H.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ue(s.x,s.y,{format:Jn,type:ii,minFilter:Le,magFilter:Le,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new An(s.x,s.y,Ti),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=ln,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pe,B.map.depthTexture.magFilter=Pe}else H.isPointLight?(B.map=new Wr(s.x),B.map.depthTexture=new wr(s.x,Ki)):(B.map=new Ue(s.x,s.y),B.map.depthTexture=new An(s.x,s.y,Ki)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=ln,this.type===us?(B.map.depthTexture.compareFunction=W?Pc:Cc,B.map.depthTexture.minFilter=Le,B.map.depthTexture.magFilter=Le):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pe,B.map.depthTexture.magFilter=Pe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,b);let at=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let dt=0;dt<Z;dt++){let Rt=B.getCamera(dt);if(H.isPointLight){let j=B.camera,pt=B.matrix,bt=H.distance||j.far;bt!==j.far&&(j.far=bt,j.updateProjectionMatrix()),Vr.setFromMatrixPosition(H.matrixWorld),j.position.copy(Vr),qc.copy(j.position),qc.add($x[dt]),j.up.copy(Xx[dt]),j.lookAt(qc),j.updateMatrixWorld(),pt.makeTranslation(-Vr.x,-Vr.y,-Vr.z),gf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(gf,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,dt),r.clear();else{dt===0&&(r.setRenderTarget(B.map),r.clear());let j=B.getViewport(dt);a.set(n.x*j.x,n.y*j.y,n.x*j.z,n.y*j.w),C.viewport(a)}i=B.getFrustum(dt),_(v,b,Rt,H,at,this.type)}B.isPointLightShadow!==!0&&this.type===$s&&y(B,b),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,r.setRenderTarget(R,A,L)};function y(M,v){let b=t.update(m);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ue(s.x,s.y,{format:Jn,type:ii}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(v,null,b,f,m,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(v,null,b,d,m,null)}function S(M,v,b,R){let A=null,L=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=b.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let C=A.uuid,P=v.uuid,z=c[C];z===void 0&&(z={},c[C]=z);let k=z[P];k===void 0&&(k=A.clone(),z[P]=k,v.addEventListener("dispose",w)),A=k}if(A.visible=v.visible,A.wireframe=v.wireframe,R===$s?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=r.properties.get(A);C.light=b}return A}function _(M,v,b,R,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===$s)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let z=t.update(M),k=M.material;if(Array.isArray(k)){let H=z.groups;for(let B=0,$=H.length;B<$;B++){let W=H[B],Z=k[W.materialIndex];if(Z&&Z.visible){let at=S(M,Z,R,L);M.onBeforeShadow(r,M,v,b,z,at,W),r.renderBufferDirect(b,null,z,at,M,W),M.onAfterShadow(r,M,v,b,z,at,W)}}}else if(k.visible){let H=S(M,k,R,L);M.onBeforeShadow(r,M,v,b,z,H,null),r.renderBufferDirect(b,null,z,H,M,null),M.onAfterShadow(r,M,v,b,z,H,null)}}let P=M.children;for(let z=0,k=P.length;z<k;z++)_(P[z],v,b,R,A,L)}function w(M){M.target.removeEventListener("dispose",w);for(let b in c){let R=c[b],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function jx(r,t){function e(){let D=!1,K=new he,nt=null,lt=new he(0,0,0,0);return{setMask:function(vt){nt!==vt&&!D&&(r.colorMask(vt,vt,vt,vt),nt=vt)},setLocked:function(vt){D=vt},setClear:function(vt,_t,Vt,st,Qt){Qt===!0&&(vt*=st,_t*=st,Vt*=st),K.set(vt,_t,Vt,st),lt.equals(K)===!1&&(r.clearColor(vt,_t,Vt,st),lt.copy(K))},reset:function(){D=!1,nt=null,lt.set(-1,0,0,0)}}}function i(){let D=!1,K=!1,nt=null,lt=null,vt=null;return{setReversed:function(_t){if(K!==_t){let Vt=t.get("EXT_clip_control");_t?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),K=_t;let st=vt;vt=null,this.setClear(st)}},getReversed:function(){return K},setTest:function(_t){_t?xt(r.DEPTH_TEST):Ut(r.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!D&&(r.depthMask(_t),nt=_t)},setFunc:function(_t){if(K&&(_t=qu[_t]),lt!==_t){switch(_t){case Pa:r.depthFunc(r.NEVER);break;case Ia:r.depthFunc(r.ALWAYS);break;case La:r.depthFunc(r.LESS);break;case Us:r.depthFunc(r.LEQUAL);break;case Da:r.depthFunc(r.EQUAL);break;case za:r.depthFunc(r.GEQUAL);break;case Na:r.depthFunc(r.GREATER);break;case Ua:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}lt=_t}},setLocked:function(_t){D=_t},setClear:function(_t){vt!==_t&&(vt=_t,K&&(_t=1-_t),r.clearDepth(_t))},reset:function(){D=!1,nt=null,lt=null,vt=null,K=!1}}}function s(){let D=!1,K=null,nt=null,lt=null,vt=null,_t=null,Vt=null,st=null,Qt=null;return{setTest:function(Lt){D||(Lt?xt(r.STENCIL_TEST):Ut(r.STENCIL_TEST))},setMask:function(Lt){K!==Lt&&!D&&(r.stencilMask(Lt),K=Lt)},setFunc:function(Lt,Mt,ee){(nt!==Lt||lt!==Mt||vt!==ee)&&(r.stencilFunc(Lt,Mt,ee),nt=Lt,lt=Mt,vt=ee)},setOp:function(Lt,Mt,ee){(_t!==Lt||Vt!==Mt||st!==ee)&&(r.stencilOp(Lt,Mt,ee),_t=Lt,Vt=Mt,st=ee)},setLocked:function(Lt){D=Lt},setClear:function(Lt){Qt!==Lt&&(r.clearStencil(Lt),Qt=Lt)},reset:function(){D=!1,K=null,nt=null,lt=null,vt=null,_t=null,Vt=null,st=null,Qt=null}}}let n=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,x=[],m=null,p=!1,g=null,y=null,S=null,_=null,w=null,M=null,v=null,b=new Kt(0,0,0),R=0,A=!1,L=null,C=null,P=null,z=null,k=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=$>=2);let Z=null,at={},dt=r.getParameter(r.SCISSOR_BOX),Rt=r.getParameter(r.VIEWPORT),j=new he().fromArray(dt),pt=new he().fromArray(Rt);function bt(D,K,nt,lt){let vt=new Uint8Array(4),_t=r.createTexture();r.bindTexture(D,_t),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Vt=0;Vt<nt;Vt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(K,0,r.RGBA,1,1,lt,0,r.RGBA,r.UNSIGNED_BYTE,vt):r.texImage2D(K+Vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,vt);return _t}let Pt={};Pt[r.TEXTURE_2D]=bt(r.TEXTURE_2D,r.TEXTURE_2D,1),Pt[r.TEXTURE_CUBE_MAP]=bt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[r.TEXTURE_2D_ARRAY]=bt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Pt[r.TEXTURE_3D]=bt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),n.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(r.DEPTH_TEST),a.setFunc(Us),Se(!1),Mi(lc),xt(r.CULL_FACE),Ae(fs);function xt(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function Ut(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function ze(D,K){return D===r.FRAMEBUFFER?f[r.DRAW_FRAMEBUFFER]===K&&f[r.READ_FRAMEBUFFER]===K?!1:(r.bindFramebuffer(r.FRAMEBUFFER,K),f[r.DRAW_FRAMEBUFFER]=K,f[r.READ_FRAMEBUFFER]=K,!0):f[D]===K?!1:(r.bindFramebuffer(D,K),f[D]=K,!0)}function Ot(D){return D===r.FRAMEBUFFER&&(D=r.DRAW_FRAMEBUFFER),f[D]||null}function fe(D,K){let nt=x,lt=!1;if(D){nt=d.get(K),nt===void 0&&(nt=[],d.set(K,nt));let vt=D.textures;if(nt.length!==vt.length||nt[0]!==r.COLOR_ATTACHMENT0){for(let _t=0,Vt=vt.length;_t<Vt;_t++)nt[_t]=r.COLOR_ATTACHMENT0+_t;nt.length=vt.length,lt=!0}}else nt[0]!==r.BACK&&(nt[0]=r.BACK,lt=!0);lt&&r.drawBuffers(nt)}function be(D){return m!==D?(r.useProgram(D),m=D,!0):!1}let ne={[ps]:r.FUNC_ADD,[pu]:r.FUNC_SUBTRACT,[mu]:r.FUNC_REVERSE_SUBTRACT};ne[gu]=r.MIN,ne[xu]=r.MAX;let Ve={[vu]:r.ZERO,[Ri]:r.ONE,[yu]:r.SRC_COLOR,[uc]:r.SRC_ALPHA,[Tu]:r.SRC_ALPHA_SATURATE,[Su]:r.DST_COLOR,[Mu]:r.DST_ALPHA,[_u]:r.ONE_MINUS_SRC_COLOR,[fc]:r.ONE_MINUS_SRC_ALPHA,[wu]:r.ONE_MINUS_DST_COLOR,[bu]:r.ONE_MINUS_DST_ALPHA,[Eu]:r.CONSTANT_COLOR,[Au]:r.ONE_MINUS_CONSTANT_COLOR,[Ru]:r.CONSTANT_ALPHA,[Cu]:r.ONE_MINUS_CONSTANT_ALPHA};function Ae(D,K,nt,lt,vt,_t,Vt,st,Qt,Lt){if(D===fs){p===!0&&(Ut(r.BLEND),p=!1);return}if(p===!1&&(xt(r.BLEND),p=!0),D!==ds){if(D!==g||Lt!==A){if((y!==ps||w!==ps)&&(r.blendEquation(r.FUNC_ADD),y=ps,w=ps),Lt)switch(D){case Xs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Dr:r.blendFunc(r.ONE,r.ONE);break;case cc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case hc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Gt("WebGLState: Invalid blending: ",D);break}else switch(D){case Xs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Dr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case cc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",D);break}S=null,_=null,M=null,v=null,b.set(0,0,0),R=0,g=D,A=Lt}return}vt=vt||K,_t=_t||nt,Vt=Vt||lt,(K!==y||vt!==w)&&(r.blendEquationSeparate(ne[K],ne[vt]),y=K,w=vt),(nt!==S||lt!==_||_t!==M||Vt!==v)&&(r.blendFuncSeparate(Ve[nt],Ve[lt],Ve[_t],Ve[Vt]),S=nt,_=lt,M=_t,v=Vt),(st.equals(b)===!1||Qt!==R)&&(r.blendColor(st.r,st.g,st.b,Qt),b.copy(st),R=Qt),g=D,A=!1}function _i(D,K){D.side===De?Ut(r.CULL_FACE):xt(r.CULL_FACE);let nt=D.side===si;K&&(nt=!nt),Se(nt),D.blending===Xs&&D.transparent===!1?Ae(fs):Ae(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),n.setMask(D.colorWrite);let lt=D.stencilWrite;o.setTest(lt),lt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ht(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(r.SAMPLE_ALPHA_TO_COVERAGE):Ut(r.SAMPLE_ALPHA_TO_COVERAGE)}function Se(D){L!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),L=D)}function Mi(D){D!==uu?(xt(r.CULL_FACE),D!==C&&(D===lc?r.cullFace(r.BACK):D===fu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ut(r.CULL_FACE),C=D}function Ge(D){D!==P&&(B&&r.lineWidth(D),P=D)}function Ht(D,K,nt){D?(xt(r.POLYGON_OFFSET_FILL),(z!==K||k!==nt)&&(z=K,k=nt,a.getReversed()&&(K=-K,nt=-nt),r.polygonOffset(K,nt))):Ut(r.POLYGON_OFFSET_FILL)}function Jt(D){D?xt(r.SCISSOR_TEST):Ut(r.SCISSOR_TEST)}function wt(D){D===void 0&&(D=r.TEXTURE0+H-1),Z!==D&&(r.activeTexture(D),Z=D)}function N(D,K,nt){nt===void 0&&(Z===null?nt=r.TEXTURE0+H-1:nt=Z);let lt=at[nt];lt===void 0&&(lt={type:void 0,texture:void 0},at[nt]=lt),(lt.type!==D||lt.texture!==K)&&(Z!==nt&&(r.activeTexture(nt),Z=nt),r.bindTexture(D,K||Pt[D]),lt.type=D,lt.texture=K)}function ge(){let D=at[Z];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Xt(){try{r.compressedTexImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function se(){try{r.compressedTexImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function ot(){try{r.texSubImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Me(){try{r.texSubImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function Ct(){try{r.compressedTexSubImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function zt(){try{r.compressedTexSubImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function I(){try{r.texStorage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function T(){try{r.texStorage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function V(){try{r.texImage2D(...arguments)}catch(D){Gt("WebGLState:",D)}}function it(){try{r.texImage3D(...arguments)}catch(D){Gt("WebGLState:",D)}}function et(D){return u[D]!==void 0?u[D]:r.getParameter(D)}function ct(D,K){u[D]!==K&&(r.pixelStorei(D,K),u[D]=K)}function ft(D){j.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function J(D){pt.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),pt.copy(D))}function Q(D,K){let nt=c.get(K);nt===void 0&&(nt=new WeakMap,c.set(K,nt));let lt=nt.get(D);lt===void 0&&(lt=r.getUniformBlockIndex(K,D.name),r.uniformBlockBinding(K,lt,lt),nt.set(D,lt))}function ht(D,K,nt){let vt=c.get(K).get(D);l[vt]!==nt&&(r.bindBufferBase(r.UNIFORM_BUFFER,vt,nt),l[vt]=nt)}function Tt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,at={},f={},l={},d=new WeakMap,x=[],m=null,p=!1,g=null,y=null,S=null,_=null,w=null,M=null,v=null,b=new Kt(0,0,0),R=0,A=!1,L=null,C=null,P=null,z=null,k=null,j.set(0,0,r.canvas.width,r.canvas.height),pt.set(0,0,r.canvas.width,r.canvas.height),n.reset(),a.reset(),o.reset()}return{buffers:{color:n,depth:a,stencil:o},enable:xt,disable:Ut,bindFramebuffer:ze,getBoundFramebuffer:Ot,drawBuffers:fe,useProgram:be,setBlending:Ae,setMaterial:_i,setFlipSided:Se,setCullFace:Mi,setLineWidth:Ge,setPolygonOffset:Ht,setScissorTest:Jt,activeTexture:wt,bindTexture:N,unbindTexture:ge,compressedTexImage2D:Xt,compressedTexImage3D:se,texImage2D:V,texImage3D:it,pixelStorei:ct,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:ht,texStorage2D:I,texStorage3D:T,texSubImage2D:ot,texSubImage3D:Me,compressedTexSubImage2D:Ct,compressedTexSubImage3D:zt,scissor:ft,viewport:J,reset:Tt}}function Zx(r,t,e,i,s,n,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,u=new Set,f,d=new WeakMap,x=new Set,m=new FinalizationRegistry(I=>x.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return p?new OffscreenCanvas(I,T):ks("canvas")}function y(I,T,V){let it=1,et=zt(I);if((et.width>V||et.height>V)&&(it=V/Math.max(et.width,et.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ct=Math.floor(it*et.width),ft=Math.floor(it*et.height);f===void 0&&(f=g(ct,ft));let J=T?g(ct,ft):f;return J.width=ct,J.height=ft,J.getContext("2d").drawImage(I,0,0,ct,ft),qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ct+"x"+ft+")."),J}else return"data"in I&&qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function S(I){return I.type===Ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function _(I){r.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(I,T,V,it,et,ct=!1){if(I!==null){if(r[I]!==void 0)return r[I];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ft;it&&(ft=t.get("EXT_texture_norm16"),ft||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===r.RED&&(V===r.FLOAT&&(J=r.R32F),V===r.HALF_FLOAT&&(J=r.R16F),V===r.UNSIGNED_BYTE&&(J=r.R8),V===r.UNSIGNED_SHORT&&ft&&(J=ft.R16_EXT),V===r.SHORT&&ft&&(J=ft.R16_SNORM_EXT)),T===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.R8UI),V===r.UNSIGNED_SHORT&&(J=r.R16UI),V===r.UNSIGNED_INT&&(J=r.R32UI),V===r.BYTE&&(J=r.R8I),V===r.SHORT&&(J=r.R16I),V===r.INT&&(J=r.R32I)),T===r.RG&&(V===r.FLOAT&&(J=r.RG32F),V===r.HALF_FLOAT&&(J=r.RG16F),V===r.UNSIGNED_BYTE&&(J=r.RG8),V===r.UNSIGNED_SHORT&&ft&&(J=ft.RG16_EXT),V===r.SHORT&&ft&&(J=ft.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RG8UI),V===r.UNSIGNED_SHORT&&(J=r.RG16UI),V===r.UNSIGNED_INT&&(J=r.RG32UI),V===r.BYTE&&(J=r.RG8I),V===r.SHORT&&(J=r.RG16I),V===r.INT&&(J=r.RG32I)),T===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RGB8UI),V===r.UNSIGNED_SHORT&&(J=r.RGB16UI),V===r.UNSIGNED_INT&&(J=r.RGB32UI),V===r.BYTE&&(J=r.RGB8I),V===r.SHORT&&(J=r.RGB16I),V===r.INT&&(J=r.RGB32I)),T===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),V===r.UNSIGNED_INT&&(J=r.RGBA32UI),V===r.BYTE&&(J=r.RGBA8I),V===r.SHORT&&(J=r.RGBA16I),V===r.INT&&(J=r.RGBA32I)),T===r.RGB&&(V===r.UNSIGNED_SHORT&&ft&&(J=ft.RGB16_EXT),V===r.SHORT&&ft&&(J=ft.RGB16_SNORM_EXT),V===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),T===r.RGBA){let Q=ct?xr:le.getTransfer(et);V===r.FLOAT&&(J=r.RGBA32F),V===r.HALF_FLOAT&&(J=r.RGBA16F),V===r.UNSIGNED_BYTE&&(J=Q===xe?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT&&ft&&(J=ft.RGBA16_EXT),V===r.SHORT&&ft&&(J=ft.RGBA16_SNORM_EXT),V===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(I,T){let V;return I?T===null||T===Ki||T===gs?V=r.DEPTH24_STENCIL8:T===Ti?V=r.DEPTH32F_STENCIL8:T===Ys&&(V=r.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ki||T===gs?V=r.DEPTH_COMPONENT24:T===Ti?V=r.DEPTH_COMPONENT32F:T===Ys&&(V=r.DEPTH_COMPONENT16),V}function b(I,T){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pe&&I.minFilter!==Le?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=new WeakRef(I);i.get(I).__ref=T,x.add(T),m.register(I,T,T)}function A(I){let T=i.get(I).__ref;T!==void 0&&(x.delete(T),m.unregister(T))}function L(I){P(I.target)}function C(I){z(I.target)}function P(I){I.removeEventListener("dispose",L),A(I),H(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function z(I){I.removeEventListener("dispose",C),A(I),$(I)}function k(){for(let I of x){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):P(T))}x.clear(),u.clear()}function H(I){let T=i.get(I);if(T.__webglInit===void 0)return;let V=I.source,it=d.get(V);if(it){let et=it[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(I),Object.keys(it).length===0&&d.delete(V)}i.remove(I)}function B(I){let T=i.get(I);r.deleteTexture(T.__webglTexture);let V=I.source,it=d.get(V);delete it[T.__cacheKey],a.memory.textures--}function $(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&P(V),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let ct=0;ct<T.__webglFramebuffer[et].length;ct++)r.deleteFramebuffer(T.__webglFramebuffer[et][ct]);else r.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)r.deleteFramebuffer(T.__webglFramebuffer[et]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let it=I.textures;for(let et=0,ct=it.length;et<ct;et++){let ft=i.get(it[et]);ft.__webglTexture&&(r.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(it[et])}i.remove(I)}let W=0;function Z(){W=0}function at(){return W}function dt(I){W=I}function Rt(){let I=W;return I>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function j(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function pt(I,T){let V=i.get(I);if(I.isVideoTexture&&Me(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let it=I.image;if(it===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(V,I,T);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+T)}function bt(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Ae(V,I,T);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+T)}function Pt(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Ae(V,I,T);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+T)}function xt(I,T){let V=i.get(I);if(I.version>0&&V.__version!==I.version){_i(V,I,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+T)}let Ut={[Fi]:r.REPEAT,[an]:r.CLAMP_TO_EDGE,[Fa]:r.MIRRORED_REPEAT},ze={[Pe]:r.NEAREST,[ao]:r.NEAREST_MIPMAP_NEAREST,[bc]:r.NEAREST_MIPMAP_LINEAR,[Le]:r.LINEAR,[Lu]:r.LINEAR_MIPMAP_NEAREST,[ri]:r.LINEAR_MIPMAP_LINEAR},Ot={[Uu]:r.NEVER,[Ic]:r.ALWAYS,[Fu]:r.LESS,[Cc]:r.LEQUAL,[ku]:r.EQUAL,[Pc]:r.GEQUAL,[Ou]:r.GREATER,[Bu]:r.NOTEQUAL};function fe(I,T){let V=T.magFilter,it=T.minFilter;if(T.type===Ti&&T.format!==ln&&T.format!==fn&&t.has("OES_texture_float_linear")===!1&&((V!==Pe||it!==Pe&&it!==ao)&&on("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Pe,it=it!==Pe&&it!==Le&&T.mipmaps.length>0?ao:Pe),r.texParameteri(I,r.TEXTURE_WRAP_S,Ut[T.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,Ut[T.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,Ut[T.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,ze[V]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,ze[it]),T.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,Ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pe||T.minFilter!==bc&&T.minFilter!==ri||T.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function be(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",L),R(T));let it=T.source,et=d.get(it);et===void 0&&(et={},d.set(it,et));let ct=j(T);if(ct!==I.__cacheKey){et[ct]===void 0&&(et[ct]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[ct].usedTimes++;let ft=et[I.__cacheKey];ft!==void 0&&(et[I.__cacheKey].usedTimes--,ft.usedTimes===0&&B(T)),I.__cacheKey=ct,I.__webglTexture=et[ct].texture}return V}function ne(I,T,V){return Math.floor(Math.floor(I/V)/T)}function Ve(I,T,V,it){let ct=I.updateRanges;if(ct.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,V,it,T.data);else{ct.sort((Tt,D)=>Tt.start-D.start);let ft=0;for(let Tt=1;Tt<ct.length;Tt++){let D=ct[ft],K=ct[Tt],nt=D.start+D.count,lt=ne(K.start,T.width,4),vt=ne(D.start,T.width,4);K.start<=nt+1&&lt===vt&&ne(K.start+K.count-1,T.width,4)===lt?D.count=Math.max(D.count,K.start+K.count-D.start):(++ft,ct[ft]=K)}ct.length=ft+1;let J=e.getParameter(r.UNPACK_ROW_LENGTH),Q=e.getParameter(r.UNPACK_SKIP_PIXELS),ht=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,D=ct.length;Tt<D;Tt++){let K=ct[Tt],nt=Math.floor(K.start/4),lt=Math.ceil(K.count/4),vt=nt%T.width,_t=Math.floor(nt/T.width),Vt=lt,st=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(r.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(r.TEXTURE_2D,0,vt,_t,Vt,st,V,it,T.data)}I.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,J),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(r.UNPACK_SKIP_ROWS,ht)}}function Ae(I,T,V){let it=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=r.TEXTURE_3D);let et=be(I,T),ct=T.source;e.bindTexture(it,I.__webglTexture,r.TEXTURE0+V);let ft=i.get(ct);if(ct.version!==ft.__version||et===!0){if(e.activeTexture(r.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=le.getPrimaries(le.workingColorSpace),Qt=T.colorSpace===In?null:le.getPrimaries(T.colorSpace),Lt=T.colorSpace===In||st===Qt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=y(T.image,!1,s.maxTextureSize);Q=Ct(T,Q);let ht=n.convert(T.format,T.colorSpace),Tt=n.convert(T.type),D=M(T.internalFormat,ht,Tt,T.normalized,T.colorSpace,T.isVideoTexture);fe(it,T);let K,nt=T.mipmaps,lt=T.isVideoTexture!==!0,vt=ft.__version===void 0||et===!0,_t=ct.dataReady,Vt=b(T,Q);if(T.isDepthTexture)D=v(T.format===fn,T.type),vt&&(lt?e.texStorage2D(r.TEXTURE_2D,1,D,Q.width,Q.height):e.texImage2D(r.TEXTURE_2D,0,D,Q.width,Q.height,0,ht,Tt,null));else if(T.isDataTexture)if(nt.length>0){lt&&vt&&e.texStorage2D(r.TEXTURE_2D,Vt,D,nt[0].width,nt[0].height);for(let st=0,Qt=nt.length;st<Qt;st++)K=nt[st],lt?_t&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,K.width,K.height,ht,Tt,K.data):e.texImage2D(r.TEXTURE_2D,st,D,K.width,K.height,0,ht,Tt,K.data);T.generateMipmaps=!1}else lt?(vt&&e.texStorage2D(r.TEXTURE_2D,Vt,D,Q.width,Q.height),_t&&Ve(T,Q,ht,Tt)):e.texImage2D(r.TEXTURE_2D,0,D,Q.width,Q.height,0,ht,Tt,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){lt&&vt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Vt,D,nt[0].width,nt[0].height,Q.depth);for(let st=0,Qt=nt.length;st<Qt;st++)if(K=nt[st],T.format!==Ei)if(ht!==null)if(lt){if(_t)if(T.layerUpdates.size>0){let Lt=kc(K.width,K.height,T.format,T.type);for(let Mt of T.layerUpdates){let ee=K.data.subarray(Mt*Lt/K.data.BYTES_PER_ELEMENT,(Mt+1)*Lt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,Mt,K.width,K.height,1,ht,ee)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,K.width,K.height,Q.depth,ht,K.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,st,D,K.width,K.height,Q.depth,0,K.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?_t&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,K.width,K.height,Q.depth,ht,Tt,K.data):e.texImage3D(r.TEXTURE_2D_ARRAY,st,D,K.width,K.height,Q.depth,0,ht,Tt,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{lt&&vt&&e.texStorage2D(r.TEXTURE_2D,Vt,D,nt[0].width,nt[0].height);for(let st=0,Qt=nt.length;st<Qt;st++)K=nt[st],T.format!==Ei?ht!==null?lt?_t&&e.compressedTexSubImage2D(r.TEXTURE_2D,st,0,0,K.width,K.height,ht,K.data):e.compressedTexImage2D(r.TEXTURE_2D,st,D,K.width,K.height,0,K.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?_t&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,K.width,K.height,ht,Tt,K.data):e.texImage2D(r.TEXTURE_2D,st,D,K.width,K.height,0,ht,Tt,K.data)}else if(T.isDataArrayTexture)if(lt){if(vt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Vt,D,Q.width,Q.height,Q.depth),_t)if(T.layerUpdates.size>0){let st=kc(Q.width,Q.height,T.format,T.type);for(let Qt of T.layerUpdates){let Lt=Q.data.subarray(Qt*st/Q.data.BYTES_PER_ELEMENT,(Qt+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Qt,Q.width,Q.height,1,ht,Tt,Lt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ht,Tt,Q.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,ht,Tt,Q.data);else if(T.isData3DTexture)lt?(vt&&e.texStorage3D(r.TEXTURE_3D,Vt,D,Q.width,Q.height,Q.depth),_t&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ht,Tt,Q.data)):e.texImage3D(r.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,ht,Tt,Q.data);else if(T.isFramebufferTexture){if(vt)if(lt)e.texStorage2D(r.TEXTURE_2D,Vt,D,Q.width,Q.height);else{let st=Q.width,Qt=Q.height;for(let Lt=0;Lt<Vt;Lt++)e.texImage2D(r.TEXTURE_2D,Lt,D,st,Qt,0,ht,Tt,null),st>>=1,Qt>>=1}}else if(T.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let st=r.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==st){st.appendChild(Q),u.add(T),st.onpaint=ee=>{let We=ee.changedElements;for(let Wi of u)We.includes(Wi.image)&&(Wi.needsUpdate=!0)},st.requestPaint();return}let Qt;try{Qt=st.getElementImageDefaultSize(Q)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;st.requestPaint();return}let Lt=Math.ceil(Qt.width),Mt=Math.ceil(Qt.height);if(Lt===0||Mt===0)return;(vt||I.__width!==Lt||I.__height!==Mt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Lt,Mt,0,r.RGBA,r.UNSIGNED_BYTE,null),I.__width=Lt,I.__height=Mt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,Q,{width:Lt,height:Mt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(nt.length>0){if(lt&&vt){let st=zt(nt[0]);e.texStorage2D(r.TEXTURE_2D,Vt,D,st.width,st.height)}for(let st=0,Qt=nt.length;st<Qt;st++)K=nt[st],lt?_t&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,ht,Tt,K):e.texImage2D(r.TEXTURE_2D,st,D,ht,Tt,K);T.generateMipmaps=!1}else if(lt){if(vt){let st=zt(Q);e.texStorage2D(r.TEXTURE_2D,Vt,D,st.width,st.height)}_t&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ht,Tt,Q)}else e.texImage2D(r.TEXTURE_2D,0,D,ht,Tt,Q);S(T)&&T.mipmapsAutoUpdate===!0&&_(it),ft.__version=ct.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function _i(I,T,V){if(T.image.length!==6)return;let it=be(I,T),et=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+V);let ct=i.get(et);if(et.version!==ct.__version||it===!0){e.activeTexture(r.TEXTURE0+V);let ft=le.getPrimaries(le.workingColorSpace),J=T.colorSpace===In?null:le.getPrimaries(T.colorSpace),Q=T.colorSpace===In||ft===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let Mt=0;Mt<6;Mt++)!ht&&!Tt?D[Mt]=y(T.image[Mt],!0,s.maxCubemapSize):D[Mt]=Tt?T.image[Mt].image:T.image[Mt],D[Mt]=Ct(T,D[Mt]);let K=D[0],nt=n.convert(T.format,T.colorSpace),lt=n.convert(T.type),vt=M(T.internalFormat,nt,lt,T.normalized,T.colorSpace),_t=T.isVideoTexture!==!0,Vt=ct.__version===void 0||it===!0,st=et.dataReady,Qt=b(T,K);fe(r.TEXTURE_CUBE_MAP,T);let Lt;if(T.isDepthTexture){if(vt=v(T.format===fn,T.type),Vt)if(_t)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,vt,K.width,K.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,K.width,K.height,0,nt,lt,null)}else if(ht){_t&&Vt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Qt,vt,K.width,K.height);for(let Mt=0;Mt<6;Mt++){Lt=D[Mt].mipmaps;for(let ee=0;ee<Lt.length;ee++){let We=Lt[ee];T.format!==Ei?nt!==null?_t?st&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,We.width,We.height,nt,We.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,vt,We.width,We.height,0,We.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,We.width,We.height,nt,lt,We.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,vt,We.width,We.height,0,nt,lt,We.data)}}}else{if(Lt=T.mipmaps,_t&&Vt){Lt.length>0&&Qt++;let Mt=zt(D[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Qt,vt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Tt){_t?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,D[Mt].width,D[Mt].height,nt,lt,D[Mt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,D[Mt].width,D[Mt].height,0,nt,lt,D[Mt].data);for(let ee=0;ee<Lt.length;ee++){let Wi=Lt[ee].image[Mt].image;_t?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,Wi.width,Wi.height,nt,lt,Wi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,vt,Wi.width,Wi.height,0,nt,lt,Wi.data)}}else{_t?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,nt,lt,D[Mt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,nt,lt,D[Mt]);for(let ee=0;ee<Lt.length;ee++){let We=Lt[ee];_t?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,nt,lt,We.image[Mt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,vt,nt,lt,We.image[Mt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&_(r.TEXTURE_CUBE_MAP),ct.__version=et.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Se(I,T,V,it,et,ct){let ft=n.convert(V.format,V.colorSpace),J=n.convert(V.type),Q=M(V.internalFormat,ft,J,V.normalized,V.colorSpace),ht=i.get(T),Tt=i.get(V);if(Tt.__renderTarget=T,!ht.__hasExternalTextures){let D=Math.max(1,T.width>>ct),K=Math.max(1,T.height>>ct);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,ct,Q,D,K,T.depth,0,ft,J,null):e.texImage2D(et,ct,Q,D,K,0,ft,J,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),ot(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,it,et,Tt.__webglTexture,0,se(T)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,it,et,Tt.__webglTexture,ct),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Mi(I,T,V){if(r.bindRenderbuffer(r.RENDERBUFFER,I),T.depthBuffer){let it=T.depthTexture,et=it&&it.isDepthTexture?it.type:null,ct=v(T.stencilBuffer,et),ft=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ot(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,se(T),ct,T.width,T.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,se(T),ct,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ct,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ft,r.RENDERBUFFER,I)}else{let it=T.textures;for(let et=0;et<it.length;et++){let ct=it[et],ft=n.convert(ct.format,ct.colorSpace),J=n.convert(ct.type),Q=M(ct.internalFormat,ft,J,ct.normalized,ct.colorSpace);ot(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,se(T),Q,T.width,T.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,se(T),Q,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Q,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ge(I,T,V){let it=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(T.depthTexture);et.__renderTarget=T;let ct=it?T.depthTexture.image[0]:T.depthTexture.image;(!et.__webglTexture||ct.width!==T.width||ct.height!==T.height)&&(ct.width=T.width,ct.height=T.height,T.depthTexture.needsUpdate=!0),it?xt(T.depthTexture,0):pt(T.depthTexture,0);let ft=et.__webglTexture,J=se(T),Q=it?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,ht=T.depthTexture.format===fn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===ln)ot(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,Q,ft,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ht,Q,ft,0);else if(T.depthTexture.format===fn)ot(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,Q,ft,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ht,Q,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(I){let T=i.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let it=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=it}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let it=0;it<6;it++)Ge(T.__webglFramebuffer[it],I,it);else I.texture.mipmaps.length>0?Ge(T.__webglFramebuffer[0],I,0):Ge(T.__webglFramebuffer,I,0);else if(V){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=r.createRenderbuffer(),Mi(T.__webglDepthbuffer[it],I,!1);else{let et=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer[it];r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,ct)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Mi(T.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,ct)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Jt(I,T,V){let it=i.get(I);T!==void 0&&Se(it.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Ht(I)}function wt(I){let T=I.texture,V=i.get(I),it=i.get(T);I.addEventListener("dispose",C),R(I);let et=I.textures,ct=I.isWebGLCubeRenderTarget===!0,ft=et.length>1;if(ft||(it.__webglTexture===void 0&&(it.__webglTexture=r.createTexture()),it.__version=T.version,a.memory.textures++),ct){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let Q=0;Q<T.mipmaps.length;Q++)V.__webglFramebuffer[J][Q]=r.createFramebuffer()}else V.__webglFramebuffer[J]=r.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)V.__webglFramebuffer[J]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(ft)for(let J=0,Q=et.length;J<Q;J++){let ht=i.get(et[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture(),a.memory.textures++)}if(I.samples>0&&ot(I)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){let Q=et[J];V.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let ht=n.convert(Q.format,Q.colorSpace),Tt=n.convert(Q.type),D=M(Q.internalFormat,ht,Tt,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),K=se(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,D,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,V.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Mi(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ct){e.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture),fe(r.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Se(V.__webglFramebuffer[J][Q],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else Se(V.__webglFramebuffer[J],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(T)?_(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let J=0,Q=et.length;J<Q;J++){let ht=et[J],Tt=i.get(ht),D=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(D,Tt.__webglTexture),fe(D,ht),Se(V.__webglFramebuffer,I,ht,r.COLOR_ATTACHMENT0+J,D,0),S(ht)&&_(D)}e.unbindTexture()}else{let J=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(J,it.__webglTexture),fe(J,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Se(V.__webglFramebuffer[Q],I,T,r.COLOR_ATTACHMENT0,J,Q);else Se(V.__webglFramebuffer,I,T,r.COLOR_ATTACHMENT0,J,0);S(T)?_(J):T.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Ht(I)}function N(I){let T=I.textures;for(let V=0,it=T.length;V<it;V++){let et=T[V];if(S(et)&&et.mipmapsAutoUpdate===!0){let ct=w(I),ft=i.get(et).__webglTexture;e.bindTexture(ct,ft),_(ct),e.unbindTexture()}}}let ge=[];function Xt(I){if(I.samples>0){if(ot(I)===!1){let T=I.textures,V=I.width,it=I.height,et=r.COLOR_BUFFER_BIT,ct=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=i.get(I),J=T.length>1;if(J)for(let ht=0;ht<T.length;ht++)e.bindFramebuffer(r.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ft.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<T.length;ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let Tt=i.get(T[ht]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Tt,0)}r.blitFramebuffer(0,0,V,it,0,0,V,it,et,r.NEAREST),l===!0&&(ge.length=0,ge.push(r.COLOR_ATTACHMENT0+ht),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ge.push(ct),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<T.length;ht++){e.bindFramebuffer(r.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let Tt=i.get(T[ht]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ft.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,Tt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function se(I){return Math.min(s.maxSamples,I.samples)}function ot(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Me(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ct(I,T){let V=I.colorSpace,it=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==cn&&V!==In&&(le.getTransfer(V)===xe?(it!==Ei||et!==Ci)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",V)),T}function zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=Z,this.getTextureUnits=at,this.setTextureUnits=dt,this.setTexture2D=pt,this.setTexture2DArray=bt,this.setTexture3D=Pt,this.setTextureCube=xt,this.rebindTextures=Jt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ot,this.dispose=k}function Kx(r,t){function e(i,s=In){let n,a=le.getTransfer(s);if(i===Ci)return r.UNSIGNED_BYTE;if(i===lo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===co)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Tc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Ec)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sc)return r.BYTE;if(i===wc)return r.SHORT;if(i===Ys)return r.UNSIGNED_SHORT;if(i===oo)return r.INT;if(i===Ki)return r.UNSIGNED_INT;if(i===Ti)return r.FLOAT;if(i===ii)return r.HALF_FLOAT;if(i===Ac)return r.ALPHA;if(i===Rc)return r.RGB;if(i===Ei)return r.RGBA;if(i===ln)return r.DEPTH_COMPONENT;if(i===fn)return r.DEPTH_STENCIL;if(i===ho)return r.RED;if(i===uo)return r.RED_INTEGER;if(i===Jn)return r.RG;if(i===fo)return r.RG_INTEGER;if(i===po)return r.RGBA_INTEGER;if(i===Nr||i===Ur||i===Fr||i===kr)if(a===xe)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Nr)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Nr)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fr)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mo||i===go||i===xo||i===vo)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===mo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===go)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yo||i===_o||i===Mo||i===bo||i===So||i===Or||i===wo)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(i===yo||i===_o)return a===xe?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===Mo)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===bo)return n.COMPRESSED_R11_EAC;if(i===So)return n.COMPRESSED_SIGNED_R11_EAC;if(i===Or)return n.COMPRESSED_RG11_EAC;if(i===wo)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===To||i===Eo||i===Ao||i===Ro||i===Co||i===Po||i===Io||i===Lo||i===Do||i===zo||i===No||i===Uo||i===Fo||i===ko)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(i===To)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eo)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ao)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ro)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Co)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Po)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Io)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lo)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Do)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zo)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===No)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uo)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fo)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ko)return a===xe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oo||i===Bo||i===Ho)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(i===Oo)return a===xe?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bo)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ho)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vo||i===Go||i===Br||i===Wo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(i===Vo)return n.COMPRESSED_RED_RGTC1_EXT;if(i===Go)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Br)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ve({vertexShader:Jx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends hn{constructor(t,e){super();let i=this,s=null,n=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,x=null,m=typeof XRWebGLBinding<"u",p=new Qc,g={},y=e.getContextAttributes(),S=null,_=null,w=[],M=[],v=new Dt,b=null,R=null,A=new di;A.viewport=new he;let L=new di;L.viewport=new he;let C=[A,L],P=new so,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let pt=w[j];return pt===void 0&&(pt=new Hs,w[j]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(j){let pt=w[j];return pt===void 0&&(pt=new Hs,w[j]=pt),pt.getGripSpace()},this.getHand=function(j){let pt=w[j];return pt===void 0&&(pt=new Hs,w[j]=pt),pt.getHandSpace()};function H(j){let pt=M.indexOf(j.inputSource);if(pt===-1)return;let bt=w[pt];bt!==void 0&&(bt.update(j.inputSource,j.frame,c||a),bt.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let j=0;j<w.length;j++){let pt=M[j];pt!==null&&(M[j]=null,w[j].disconnect(pt))}z=null,k=null,p.reset();for(let j in g)delete g[j];if(t.setRenderTarget(S),d=null,f=null,u=null,s=null,_=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){n=j,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Pt=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?fn:ln,Pt=y.stencil?gs:Ki);let Ut={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:n};u=this.getBinding(),f=u.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ue(f.textureWidth,f.textureHeight,{format:Ei,type:Ci,depthTexture:new An(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:n};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ue(d.framebufferWidth,d.framebufferHeight,{format:Ei,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(j){for(let pt=0;pt<j.removed.length;pt++){let bt=j.removed[pt],Pt=M.indexOf(bt);Pt>=0&&(M[Pt]=null,w[Pt].disconnect(bt))}for(let pt=0;pt<j.added.length;pt++){let bt=j.added[pt],Pt=M.indexOf(bt);if(Pt===-1){for(let Ut=0;Ut<w.length;Ut++)if(Ut>=M.length){M.push(bt),Pt=Ut;break}else if(M[Ut]===null){M[Ut]=bt,Pt=Ut;break}if(Pt===-1)break}let xt=w[Pt];xt&&xt.connect(bt)}}function W(j,pt){pt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(pt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let pt=j.near,bt=j.far;p.texture!==null&&(p.depthNear>0&&(pt=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),P.near=L.near=A.near=pt,P.far=L.far=A.far=bt,(z!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,k=P.far),P.layers.mask=j.layers.mask|6,A.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Pt=j.parent,xt=P.cameras;W(P,Pt);for(let Ut=0;Ut<xt.length;Ut++)W(xt[Ut],Pt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),Z(j,P,Pt)};function Z(j,pt,bt){bt===null?j.matrix.copy(pt.matrixWorld):(j.matrix.copy(bt.matrixWorld),j.matrix.invert(),j.matrix.multiply(pt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(pt.projectionMatrix),j.projectionMatrixInverse.copy(pt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Oa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(j){return g[j]};let at=null;function dt(j,pt){if(h=pt.getViewerPose(c||a),x=pt,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Pt=!1;bt.length!==P.cameras.length&&(P.cameras.length=0,Pt=!0);for(let Ot=0;Ot<bt.length;Ot++){let fe=bt[Ot],be=null;if(d!==null)be=d.getViewport(fe);else{let Ve=u.getViewSubImage(f,fe);be=Ve.viewport,Ot===0&&(t.setRenderTargetTextures(_,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(_))}let ne=C[Ot];ne===void 0&&(ne=new di,ne.layers.enable(Ot),ne.viewport=new he,C[Ot]=ne),ne.matrix.fromArray(fe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(fe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(be.x,be.y,be.width,be.height),Ot===0&&(P.matrix.copy(ne.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Pt===!0&&P.cameras.push(ne)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=i.getBinding();let Ot=u.getDepthInformation(bt[0]);Ot&&Ot.isValid&&Ot.texture&&p.init(Ot,s.renderState)}if(xt&&xt.includes("camera-access")&&m){t.state.unbindTexture(),u=i.getBinding();for(let Ot=0;Ot<bt.length;Ot++){let fe=bt[Ot].camera;if(fe){let be=g[fe];be||(be=new Tr,g[fe]=be);let ne=u.getCameraImage(fe);be.sourceTexture=ne}}}}for(let bt=0;bt<w.length;bt++){let Pt=M[bt],xt=w[bt];Pt!==null&&xt!==void 0&&xt.update(Pt,pt,c||a)}at&&at(j,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),x=null}let Rt=new xf;Rt.setAnimationLoop(dt),this.setAnimationLoop=function(j){at=j},this.dispose=function(){}}},tv=new Yt,Af=new $t;Af.set(-1,0,0,0,1,0,0,0,1);function ev(r,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Nc(r)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?n(p,g):g.isMeshLambertMaterial?(n(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(n(p,g),u(p,g)):g.isMeshPhongMaterial?(n(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(n(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,_)):g.isMeshMatcapMaterial?(n(p,g),x(p,g)):g.isMeshDepthMaterial?n(p,g):g.isMeshDistanceMaterial?(n(p,g),m(p,g)):g.isMeshNormalMaterial?n(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function n(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===si&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===si&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),S=y.envMap,_=y.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Af),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=S*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===si&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iv(r,t,e,i){let s={},n={};function a(y,S){let _=S.program;i.uniformBlockBinding(y,_,s[y.id])}function o(y,S){let _=s[y.id];_===void 0&&(x(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",p));let w=S.program;i.updateUBOMapping(y,w);let M=t.render.frame;n[y.id]!==M&&(c(y),n[y.id]=M)}function l(y){let S=r.createBuffer(),_=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,_,w),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],_=y.uniforms,w=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let M=0,v=_.length;M<v;M++){let b=_[M];if(Array.isArray(b))for(let R=0,A=b.length;R<A;R++)h(b[R],M,R,w);else h(b,M,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(y,S,_,w){if(f(y,S,_,w)===!0){let M=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let R=0;R<v.length;R++){let A=v[R],L=m(A,!0);u(A,y.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,y.__data)}}function u(y,S,_){typeof y=="number"||typeof y=="boolean"?S[_]=y:y.isMatrix3?(S[_]=y.elements[0],S[_+1]=y.elements[1],S[_+2]=y.elements[2],S[_+3]=0,S[_+4]=y.elements[3],S[_+5]=y.elements[4],S[_+6]=y.elements[5],S[_+7]=0,S[_+8]=y.elements[6],S[_+9]=y.elements[7],S[_+10]=y.elements[8],S[_+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-_),_):y.toArray(S,_)}function f(y,S,_,w){let M=y.value,v=S+"_"+_;if(Array.isArray(M)){w[v]===void 0&&(w[v]=[]);let b=w[v],R=!1;for(let A=0;A<M.length;A++)d(M[A],b,A)===!0&&(R=!0);return R}return d(M,w,v)}function d(y,S,_){if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let w=S[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function x(y){let S=y.uniforms,_=0,w=16;for(let v=0,b=S.length;v<b;v++){let R=Array.isArray(S[v])?S[v]:[S[v]];for(let A=0,L=R.length;A<L;A++){let C=R[A],P=Array.isArray(C.value)?C.value:[C.value],z=Array.isArray(S[v])||Array.isArray(C.value),k=_;for(let B=0,$=P.length;B<$;B++){let W=P[B],Z=m(W,z),at=_%w,dt=at%Z.boundary,Rt=at+dt;_+=dt,Rt!==0&&w-Rt<Z.storage&&(_+=w-Rt),B===0&&(k=_),_+=Z.storage}let H=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new H((_-k)/Float32Array.BYTES_PER_ELEMENT),C.__offset=k}}let M=_%w;return M>0&&(_+=w-M),y.__size=_,y.__cache={},this}function m(y,S){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let S=y.target;S.removeEventListener("dispose",p),r.deleteBuffer(s[S.id]),delete s[S.id],delete n[S.id]}function g(){for(let y in s)r.deleteBuffer(s[y]);s={},n={}}return{bind:a,update:o,dispose:g}}var nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dn=null;function sv(){return dn===null&&(dn=new Tn(nv,16,16,Jn,ii),dn.name="DFG_LUT",dn.minFilter=Le,dn.magFilter=Le,dn.wrapS=an,dn.wrapT=an,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}var Jo=class{constructor(t={}){let{canvas:e=Vu(),context:i=null,depth:s=!0,stencil:n=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ci}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let m=d,p=new Set([po,fo,uo]),g=new Set([Ci,Ki,Ys,gs,lo,co]),y=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,v=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,C=null,P=null,z=null,k=null;this._outputColorSpace=Be;let H=0,B=0,$=null,W=-1,Z=null,at=new he,dt=new he,Rt=null,j=new Kt(0),pt=0,bt=e.width,Pt=e.height,xt=1,Ut=null,ze=null,Ot=new he(0,0,bt,Pt),fe=new he(0,0,bt,Pt),be=!1,ne=new $n,Ve=new Wa,Ae=!1,_i=!1,Se=new Yt,Mi=new F,Ge=new he,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function wt(){return $===null?xt:1}let N=i;function ge(E,U){return e.getContext(E,U)}let Xt,se,ot,Me,Ct,zt,I,T,V,it,et,ct,ft,J,Q,ht,Tt,D,K,nt,lt,vt,_t;try{let E={alpha:!0,depth:s,stencil:n,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),N===null){let U="webgl2";if(N=ge(U,E),N===null)throw ge(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(E){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Gt("WebGLRenderer: "+E.message),E}function Vt(){Xt=new mg(N),Xt.init(),lt=new Kx(N,Xt),se=new sg(N,Xt,t,lt),ot=new jx(N,Xt),se.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),P=N.createFramebuffer(),z=N.createFramebuffer(),k=N.createFramebuffer(),Me=new vg(N),Ct=new Nx,zt=new Zx(N,Xt,ot,Ct,se,lt,Me),I=new pg(A),T=new xp(N),vt=new ig(N,T),V=new gg(N,T,Me,vt),it=new _g(N,V,T,vt,Me),D=new yg(N,se,zt),Q=new rg(Ct),et=new zx(A,I,Xt,se,vt,Q),ct=new ev(A,Ct),ft=new Fx,J=new Gx(Xt),Tt=new eg(A,I,ot,it,x,l),ht=new Yx(A,it,se),_t=new iv(N,Me,se,ot),K=new ng(N,Xt,Me),nt=new xg(N,Xt,Me),Me.programs=et.programs,A.capabilities=se,A.extensions=Xt,A.properties=Ct,A.renderLists=ft,A.shadowMap=ht,A.state=ot,A.info=Me}m!==Ci&&(R=new bg(m,e.width,e.height,o,s,n));let st=new th(A,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=Xt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Xt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(E){E===void 0||E===xt||(xt=E,this.setSize(bt,Pt,!1))},this.getSize=function(E){return E.set(bt,Pt)},this.setSize=function(E,U,X=!0){if(st.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=E,Pt=U,e.width=Math.floor(E*xt),e.height=Math.floor(U*xt),X===!0&&(e.style.width=E+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(bt*xt,Pt*xt).floor()},this.setDrawingBufferSize=function(E,U,X){bt=E,Pt=U,xt=X,e.width=Math.floor(E*X),e.height=Math.floor(U*X),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(m===Ci){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(at)},this.getViewport=function(E){return E.copy(Ot)},this.setViewport=function(E,U,X,G){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,U,X,G),ot.viewport(at.copy(Ot).multiplyScalar(wt()).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,U,X,G){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,U,X,G),ot.scissor(dt.copy(fe).multiplyScalar(wt()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(E){ot.setScissorTest(be=E)},this.setOpaqueSort=function(E){Ut=E},this.setTransparentSort=function(E){ze=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,X=!0){let G=0;if(E){let q=!1;if($!==null){let mt=$.texture.format;q=p.has(mt)}if(q){let mt=$.texture.type,Et=g.has(mt),gt=Tt.getClearColor(),St=Tt.getClearAlpha(),Nt=gt.r,Wt=gt.g,oe=gt.b;Et?(y[0]=Nt,y[1]=Wt,y[2]=oe,y[3]=St,N.clearBufferuiv(N.COLOR,0,y)):(S[0]=Nt,S[1]=Wt,S[2]=oe,S[3]=St,N.clearBufferiv(N.COLOR,0,S))}else G|=N.COLOR_BUFFER_BIT}U&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),C=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),R!==null&&R.dispose(),Tt.dispose(),ft.dispose(),J.dispose(),zt.dispose(),Ct.dispose(),I.dispose(),it.dispose(),V.dispose(),vt.dispose(),_t.dispose(),et.dispose(),st.dispose(),st.removeEventListener("sessionstart",Eh),st.removeEventListener("sessionend",Ah),ts.stop()};function Qt(E){E.preventDefault(),Dc("WebGLRenderer: Context Lost."),L=!0}function Lt(){Dc("WebGLRenderer: Context Restored."),L=!1;let E=Me.autoReset,U=ht.enabled,X=ht.autoUpdate,G=ht.needsUpdate,q=ht.type;Vt(),Me.autoReset=E,ht.enabled=U,ht.autoUpdate=X,ht.needsUpdate=G,ht.type=q}function Mt(E){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){let U=E.target;U.removeEventListener("dispose",ee),We(U)}function We(E){Wi(E),Ct.remove(E)}function Wi(E){let U=Ct.get(E).programs;U!==void 0&&(U.forEach(function(X){et.releaseProgram(X)}),(E.isShaderMaterial||E.isNodeMaterial)&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,X,G,q,mt){U===null&&(U=Ht);let Et=q.isMesh&&q.matrixWorld.determinantAffine()<0,gt=Ad(E,U,X,G,q);ot.setMaterial(G,Et);let St=X.index,Nt=1;if(G.wireframe===!0){if(St=V.getWireframeAttribute(X),St===void 0)return;Nt=2}let Wt=X.drawRange,oe=X.attributes.position,It=Wt.start*Nt,re=(Wt.start+Wt.count)*Nt;mt!==null&&(It=Math.max(It,mt.start*Nt),re=Math.min(re,(mt.start+mt.count)*Nt)),St!==null?(It=Math.max(It,0),re=Math.min(re,St.count)):oe!=null&&(It=Math.max(It,0),re=Math.min(re,oe.count));let Ne=re-It;if(Ne<0||Ne===1/0)return;vt.setup(q,G,gt,X,St);let Te,we=K;if(St!==null&&(Te=T.get(St),we=nt,we.setIndex(Te)),q.isMesh)G.wireframe===!0?(ot.setLineWidth(G.wireframeLinewidth*wt()),we.setMode(N.LINES)):we.setMode(N.TRIANGLES);else if(q.isLine){let ci=G.linewidth;ci===void 0&&(ci=1),ot.setLineWidth(ci*wt()),q.isLineSegments?we.setMode(N.LINES):q.isLineLoop?we.setMode(N.LINE_LOOP):we.setMode(N.LINE_STRIP)}else q.isPoints?we.setMode(N.POINTS):q.isSprite&&we.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))we.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ci=q._multiDrawStarts,At=q._multiDrawCounts,bi=q._multiDrawCount,de=St?T.get(St).bytesPerElement:1,es=Ct.get(G).currentProgram.getUniforms();for(let hi=0;hi<bi;hi++)es.setValue(N,"_gl_DrawID",hi),we.render(ci[hi]/de,At[hi])}else if(q.isInstancedMesh)we.renderInstances(It,Ne,q.count);else if(X.isInstancedBufferGeometry){let ci=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,At=Math.min(X.instanceCount,ci);we.renderInstances(It,Ne,At)}else we.render(It,Ne)};function Th(E,U,X,G){C!==null&&E.isNodeMaterial&&C.setObject(G,E),Ae===!0&&Q.setState(E,X,!1),E.transparent===!0&&E.side===De&&E.forceSinglePass===!1?(E.side=si,E.needsUpdate=!0,cr(E,U,G),E.side=Zn,E.needsUpdate=!0,cr(E,U,G),E.side=De):cr(E,U,G)}this.compile=function(E,U,X=null){X===null&&(X=E),C!==null&&C.renderStart(E,U,X),M=J.get(X),M.init(U),b.push(M),X.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),E!==X&&E.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),C!==null&&C.updateLights(M.state.lightsArray),_i=this.localClippingEnabled,Ae=Q.init(this.clippingPlanes,_i),Ae===!0&&Q.setGlobalState(this.clippingPlanes,U),C!==null&&ht.render(M.state.shadowsArray,X,U);let G=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let mt=q.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){let gt=mt[Et];Th(gt,X,U,q),G.add(gt)}else Th(mt,X,U,q),G.add(mt)}),M=b.pop(),C!==null&&C.renderEnd(),G},this.compileAsync=function(E,U,X=null){let G=this.compile(E,U,X);return new Promise(q=>{function mt(){if(G.forEach(function(Et){let St=Ct.get(Et).currentProgram;(St===void 0||St.isReady())&&G.delete(Et)}),G.size===0){q(E);return}setTimeout(mt,10)}Xt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Cl=null;function Td(E){Cl&&Cl(E)}function Eh(){ts.stop()}function Ah(){ts.start()}let ts=new xf;ts.setAnimationLoop(Td),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(E){Cl=E,st.setAnimationLoop(E),E===null?ts.stop():ts.start()},st.addEventListener("sessionstart",Eh),st.addEventListener("sessionend",Ah),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;C!==null&&C.renderStart(E,U);let X=st.enabled===!0&&st.isPresenting===!0,G=R!==null&&($===null||X)&&R.begin(A,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(U),U=st.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,U,$),M=J.get(E,b.length),M.init(U),M.state.textureUnits=zt.getTextureUnits(),b.push(M),Se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ve.setFromArrayCamera(U):ne.setFromProjectionMatrix(Se,Ui,U.reversedDepth),_i=this.localClippingEnabled,Ae=Q.init(this.clippingPlanes,_i),w=ft.get(E,v.length),w.init(),v.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Et=A.xr.getDepthSensingMesh();Et!==null&&Pl(Et,U,-1/0,A.sortObjects)}Pl(E,U,0,A.sortObjects),w.finish(),C!==null&&C.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(Ut,ze),Jt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Jt&&Tt.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&Q.beginShadows();let q=M.state.shadowsArray;if(ht.render(q,E,U),Ae===!0&&Q.endShadows(),(G&&R.hasRenderPass())===!1){let Et=w.opaque,gt=w.transmissive;if(M.setupLights(),U.isArrayCamera){let St=U.cameras;if(gt.length>0)for(let Nt=0,Wt=St.length;Nt<Wt;Nt++){let oe=St[Nt];Ch(Et,gt,E,oe)}Jt&&Tt.render(E);for(let Nt=0,Wt=St.length;Nt<Wt;Nt++){let oe=St[Nt];Rh(w,E,oe,oe.viewport)}}else gt.length>0&&Ch(Et,gt,E,U),Jt&&Tt.render(E),Rh(w,E,U)}$!==null&&B===0&&(zt.updateMultisampleRenderTarget($),zt.updateRenderTargetMipmap($)),G&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,U),vt.resetDefaultState(),W=-1,Z=null,b.pop(),b.length>0?(M=b[b.length-1],zt.setTextureUnits(M.state.textureUnits),Ae===!0&&Q.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,C!==null&&C.renderEnd()};function Pl(E,U,X,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Et=U.isArrayCamera?Ve:ne;if(!E.frustumCulled||E.intersectsFrustum(Et)){G&&Ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Se);let gt=it.update(E),St=E.material;St.visible&&w.push(E,gt,St,X,Ge.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Et=U.isArrayCamera?Ve:ne;if(!E.frustumCulled||E.intersectsFrustum(Et)){let gt=it.update(E),St=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ge.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ge.copy(gt.boundingSphere.center)),Ge.applyMatrix4(E.matrixWorld).applyMatrix4(Se)),Array.isArray(St)){let Nt=gt.groups;for(let Wt=0,oe=Nt.length;Wt<oe;Wt++){let It=Nt[Wt],re=St[It.materialIndex];re&&re.visible&&w.push(E,gt,re,X,Ge.z,It,U)}}else St.visible&&w.push(E,gt,St,X,Ge.z,null,U)}}}let mt=E.children;for(let Et=0,gt=mt.length;Et<gt;Et++)Pl(mt[Et],U,X,G)}function Rh(E,U,X,G){let{opaque:q,transmissive:mt,transparent:Et}=E;M.setupLightsView(X),Ae===!0&&Q.setGlobalState(A.clippingPlanes,X),G&&ot.viewport(at.copy(G)),q.length>0&&Qr(q,U,X),mt.length>0&&Qr(mt,U,X),Et.length>0&&Qr(Et,U,X),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Ch(E,U,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let It=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new Ue(1,1,{generateMipmaps:!0,type:It?ii:Ci,minFilter:ri,samples:Math.max(4,se.samples),stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let mt=M.state.transmissionRenderTarget[G.id],Et=G.viewport||at;mt.setSize(Et.z*A.transmissionResolutionScale,Et.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),St=A.getActiveCubeFace(),Nt=A.getActiveMipmapLevel();A.setRenderTarget(mt),A.getClearColor(j),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),Jt&&Tt.render(X);let Wt=A.toneMapping;A.toneMapping=ki;let oe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),Ae===!0&&Q.setGlobalState(A.clippingPlanes,G),Qr(E,X,G),zt.updateMultisampleRenderTarget(mt),zt.updateRenderTargetMipmap(mt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let re=0,Ne=U.length;re<Ne;re++){let Te=U[re],{object:we,geometry:ci,material:At,group:bi}=Te;if(At.side===De&&we.layers.test(G.layers)){let de=At.side;At.side=si,At.needsUpdate=!0,Ph(we,X,G,ci,At,bi),At.side=de,At.needsUpdate=!0,It=!0}}It===!0&&(zt.updateMultisampleRenderTarget(mt),zt.updateRenderTargetMipmap(mt))}A.setRenderTarget(gt,St,Nt),A.setClearColor(j,pt),oe!==void 0&&(G.viewport=oe),A.toneMapping=Wt}function Qr(E,U,X){let G=U.isScene===!0?U.overrideMaterial:null;for(let q=0,mt=E.length;q<mt;q++){let Et=E[q],{object:gt,geometry:St,group:Nt}=Et,Wt=Et.material;Wt.allowOverride===!0&&G!==null&&(Wt=G),gt.layers.test(X.layers)&&Ph(gt,U,X,St,Wt,Nt)}}function Ph(E,U,X,G,q,mt){C!==null&&q.isNodeMaterial&&C.setObject(E,q),E.onBeforeRender(A,U,X,G,q,mt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(A,U,X,G,E,mt),q.transparent===!0&&q.side===De&&q.forceSinglePass===!1?(q.side=si,q.needsUpdate=!0,A.renderBufferDirect(X,U,G,q,E,mt),q.side=Zn,q.needsUpdate=!0,A.renderBufferDirect(X,U,G,q,E,mt),q.side=De):A.renderBufferDirect(X,U,G,q,E,mt),E.onAfterRender(A,U,X,G,q,mt)}function Ih(E){let U=0;for(let X of E)X.texture!==null&&U++;return U}function cr(E,U,X){U.isScene!==!0&&(U=Ht);let G=Ct.get(E),q=M.state.lights,mt=M.state.shadowsArray,Et=q.state.version,gt=et.getParameters(E,q.state,mt,U,X,M.state.lightProbeGridArray),St=et.getProgramCacheKey(gt),Nt=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Wt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=I.get(E.envMap||G.environment,Wt),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",ee),Nt=new Map,G.programs=Nt,G.programVariants=new Map);let oe=Nt.get(St);if(oe!==void 0){if(G.currentProgram===oe&&G.lightsStateVersion===Et)return Dh(E,gt),oe}else gt.uniforms=et.getUniforms(E),C!==null&&E.isNodeMaterial&&C.build(E,X,gt),E.onBeforeCompile(gt,A),oe=et.acquireProgram(gt,St),Nt.set(St,oe),G.uniforms=gt.uniforms;let It=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=Q.uniform),Dh(E,gt),G.needsLights=Cd(E),G.lightsStateVersion=Et,G.needsLights&&(It.ambientLightColor.value=q.state.ambient,It.sunLights.value=q.state.sun,It.sunLightShadows.value=q.state.sunShadow,It.directionalLights.value=q.state.directional,It.directionalLightShadows.value=q.state.directionalShadow,It.spotLights.value=q.state.spot,It.spotLightShadows.value=q.state.spotShadow,It.rectAreaLights.value=q.state.rectArea,It.ltc_1.value=q.state.rectAreaLTC1,It.ltc_2.value=q.state.rectAreaLTC2,It.pointLights.value=q.state.point,It.pointLightShadows.value=q.state.pointShadow,It.hemisphereLights.value=q.state.hemi,It.sunShadowMatrix.value=q.state.sunShadowMatrix,It.sunShadowCascade.value=q.state.sunShadowCascade,It.directionalShadowMatrix.value=q.state.directionalShadowMatrix,It.spotLightMatrix.value=q.state.spotLightMatrix,It.spotLightMap.value=q.state.spotLightMap,It.pointShadowMatrix.value=q.state.pointShadowMatrix),G.numLightProbeGrids=Ih(M.state.lightProbeGridArray),G.currentProgram=oe,G.uniformsList=null,oe}function Ed(E,U,X,G,q){let mt=Ct.get(E),Et=mt.currentProgram.id+","+G+","+q,gt=mt.programVariants.get(Et);return gt===void 0?(gt=cr(E,U,X),mt.programVariants.set(Et,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=G,mt.toneMapping=q),gt}function Lh(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=js.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Dh(E,U){let X=Ct.get(E);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function Ad(E,U,X,G,q){U.isScene!==!0&&(U=Ht),zt.resetTextureUnits();let mt=U.fog,Et=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,gt=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:le.workingColorSpace,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Nt=I.get(G.envMap||Et,St),Wt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,oe=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),It=!!X.morphAttributes.position,re=!!X.morphAttributes.normal,Ne=!!X.morphAttributes.color,Te=ki;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Te=A.toneMapping);let we=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ci=we!==void 0?we.length:0,At=Ct.get(G),bi=M.state.lights;if(Ae===!0&&(_i===!0||E!==Z)){let Re=E===Z&&G.id===W;Q.setState(G,E,Re)}let de=!1,es=!1;G.version===At.__version?At.needsLights&&At.lightsStateVersion!==bi.state.version||q.isBatchedMesh&&At.batching===!1||!q.isBatchedMesh&&At.batching===!0||q.isBatchedMesh&&At.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&At.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&At.instancing===!1||!q.isInstancedMesh&&At.instancing===!0||q.isSkinnedMesh&&At.skinning===!1||!q.isSkinnedMesh&&At.skinning===!0||q.isInstancedMesh&&At.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&At.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&At.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&At.instancingMorph===!1&&q.morphTexture!==null||At.envMap!==Nt||G.fog===!0&&At.fog!==mt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Q.numPlanes||At.numIntersection!==Q.numIntersection)||At.vertexAlphas!==Wt||At.vertexTangents!==oe||At.morphTargets!==It||At.morphNormals!==re||At.morphColors!==Ne||At.morphTargetsCount!==ci||At.numLightProbeGrids!==Ih(M.state.lightProbeGridArray)?de=!0:(At.outputColorSpace!==gt||At.toneMapping!==Te)&&(es=!0):(de=!0,At.__version=G.version);let hi=At.currentProgram;(de===!0||es===!0)&&(hi=es===!0?Ed(G,U,q,gt,Te):cr(G,U,q),C&&G.isNodeMaterial&&C.onUpdateProgram(G,hi,At));let ta=!1,kn=!1,is=!1,ue=hi.getUniforms(),ti=At.uniforms;if(ot.useProgram(hi.program)&&(ta=!0,kn=!0,is=!0),G.id!==W&&(W=G.id,kn=!0),ta||Z!==E){ot.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ue.setValue(N,"projectionMatrix",E.projectionMatrix),ue.setValue(N,"viewMatrix",E.matrixWorldInverse);let Ye=ue.map.cameraPosition;Ye!==void 0&&Ye.setValue(N,Mi.setFromMatrixPosition(E.matrixWorld)),se.logarithmicDepthBuffer&&ue.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ue.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,kn=!0,is=!0)}if(At.needsLights&&(bi.state.sunShadowMap.length>0&&ue.setValue(N,"sunShadowMap",bi.state.sunShadowMap,zt),bi.state.directionalShadowMap.length>0&&ue.setValue(N,"directionalShadowMap",bi.state.directionalShadowMap,zt),bi.state.spotShadowMap.length>0&&ue.setValue(N,"spotShadowMap",bi.state.spotShadowMap,zt),bi.state.pointShadowMap.length>0&&ue.setValue(N,"pointShadowMap",bi.state.pointShadowMap,zt)),q.isSkinnedMesh){ue.setOptional(N,q,"bindMatrix"),ue.setOptional(N,q,"bindMatrixInverse");let Re=q.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ue.setValue(N,"boneTexture",Re.boneTexture,zt))}q.isBatchedMesh&&(ue.setOptional(N,q,"batchingTexture"),ue.setValue(N,"batchingTexture",q._matricesTexture,zt),ue.setOptional(N,q,"batchingIdTexture"),ue.setValue(N,"batchingIdTexture",q._indirectTexture,zt),ue.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&ue.setValue(N,"batchingColorTexture",q._colorsTexture,zt));let qi=X.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&D.update(q,X,hi),(kn||At.receiveShadow!==q.receiveShadow)&&(At.receiveShadow=q.receiveShadow,ue.setValue(N,"receiveShadow",q.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(ti.envMapIntensity.value=U.environmentIntensity),ti.dfgLUT!==void 0&&(ti.dfgLUT.value=sv()),kn){if(ue.setValue(N,"toneMappingExposure",A.toneMappingExposure),At.needsLights&&Rd(ti,is),mt&&G.fog===!0&&ct.refreshFogUniforms(ti,mt),ct.refreshMaterialUniforms(ti,G,xt,Pt,M.state.transmissionRenderTarget[E.id]),At.needsLights&&At.numLightProbeGrids>0){let Re=_,Ye=0;for(let nn of M.state.lightProbeGridArray)nn.texture!==null&&(Re.textures[Ye]=nn.texture,Re.min[Ye]=nn.boundingBox.min,Re.max[Ye]=nn.boundingBox.max,Re.resolution[Ye]=nn.resolution,Re.intensity[Ye]=nn.intensity,Ye++);for(let nn in Re)Re[nn].length=Ye;ti.probesSH.value=Re.textures,ti.probesMin.value=Re.min,ti.probesMax.value=Re.max,ti.probesResolution.value=Re.resolution,ti.probesIntensity.value=Re.intensity}js.upload(N,Lh(At),ti,zt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(js.upload(N,Lh(At),ti,zt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ue.setValue(N,"center",q.center),ue.setValue(N,"modelViewMatrix",q.modelViewMatrix),ue.setValue(N,"normalMatrix",q.normalMatrix),ue.setValue(N,"modelMatrix",q.matrixWorld),G.uniformsGroups!==void 0){let Re=G.uniformsGroups;for(let Ye=0,nn=Re.length;Ye<nn;Ye++){let Nh=Re[Ye];_t.update(Nh,hi),_t.bind(Nh,hi)}}return hi}function Rd(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Cd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,U,X){let G=Ct.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ct.get(E.texture).__webglTexture=U,Ct.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let X=Ct.get(E);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,X=0){$=E,H=U,B=X;let G=null,q=!1,mt=!1;if(E){let gt=Ct.get(E);if(gt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(N.FRAMEBUFFER,gt.__webglFramebuffer),at.copy(E.viewport),dt.copy(E.scissor),Rt=E.scissorTest,ot.viewport(at),ot.scissor(dt),ot.setScissorTest(Rt),W=-1;return}else if(gt.__webglFramebuffer===void 0)zt.setupRenderTarget(E);else if(gt.__hasExternalTextures)zt.rebindTextures(E,Ct.get(E.texture).__webglTexture,Ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Wt=E.depthTexture;if(gt.__boundDepthTexture!==Wt){if(Wt!==null&&Ct.has(Wt)&&(E.width!==Wt.image.width||E.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(E)}}let St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(mt=!0);let Nt=Ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?G=Nt[U][X]:G=Nt[U],q=!0):E.samples>0&&zt.useMultisampledRTT(E)===!1?G=Ct.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?G=Nt[X]:G=Nt,at.copy(E.viewport),dt.copy(E.scissor),Rt=E.scissorTest}else at.copy(Ot).multiplyScalar(xt).round(),dt.copy(fe).multiplyScalar(xt).round(),Rt=be;if(X!==0&&(G=P),ot.bindFramebuffer(N.FRAMEBUFFER,G)&&ot.drawBuffers(E,G),ot.viewport(at),ot.scissor(dt),ot.setScissorTest(Rt),q){let gt=Ct.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,gt.__webglTexture,X)}else if(mt){let gt=U;for(let St=0;St<E.textures.length;St++){let Nt=Ct.get(E.textures[St]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+St,Nt.__webglTexture,X,gt)}}else if(E!==null&&X!==0){let gt=Ct.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gt.__webglTexture,X)}W=-1};function zh(E){let U=Ct.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=se.textureFormatReadable(E.format),U.__typeReadable=se.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,X,G,q,mt,Et,gt=0){if(!(E&&E.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et]),Array.isArray(St)&&(St=St[0]),St){let Nt=ot.getBoundFramebuffer(N.READ_FRAMEBUFFER);ot.bindFramebuffer(N.READ_FRAMEBUFFER,St);try{let Wt=E.textures[gt],oe=Wt.format,It=Wt.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+gt);let re=zh(Wt);if(re.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&X>=0&&X<=E.height-q&&N.readPixels(U,X,G,q,lt.convert(oe),lt.convert(It),mt)}finally{ot.bindFramebuffer(N.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,U,X,G,q,mt,Et,gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et]),Array.isArray(St)&&(St=St[0]),St)if(U>=0&&U<=E.width-G&&X>=0&&X<=E.height-q){let Nt=ot.getBoundFramebuffer(N.READ_FRAMEBUFFER);ot.bindFramebuffer(N.READ_FRAMEBUFFER,St);let Wt=E.textures[gt],oe=Wt.format,It=Wt.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+gt);let re=zh(Wt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ne),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),N.readPixels(U,X,G,q,lt.convert(oe),lt.convert(It),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(N.READ_FRAMEBUFFER,Nt);let Te=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Wu(N,Te,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ne),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ne),N.deleteSync(Te),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,X=0){let G=Math.pow(2,-X),q=Math.floor(E.image.width*G),mt=Math.floor(E.image.height*G),Et=U!==null?U.x:0,gt=U!==null?U.y:0;zt.setTexture2D(E,0),ot.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Et,gt,q,mt),ot.unbindTexture()},this.copyTextureToTexture=function(E,U,X=null,G=null,q=0,mt=0){let Et,gt,St,Nt,Wt,oe,It,re,Ne,Te=E.isCompressedTexture?E.mipmaps[mt]:E.image;if(X!==null)Et=X.max.x-X.min.x,gt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Nt=X.min.x,Wt=X.min.y,oe=X.isBox3?X.min.z:0;else{let ue=Math.pow(2,-q);Et=Math.floor(E.width*ue),gt=Math.floor(E.height*ue),E.isDataArrayTexture?St=Te.depth:E.isData3DTexture?St=Math.floor(Te.depth*ue):St=1,Nt=0,Wt=0,oe=0}G!==null?(It=G.x,re=G.y,Ne=G.z):(It=0,re=0,Ne=0);let we=lt.convert(U.format),ci=lt.convert(U.type),At;U.isData3DTexture?(zt.setTexture3D(U,0),At=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(zt.setTexture2DArray(U,0),At=N.TEXTURE_2D_ARRAY):(zt.setTexture2D(U,0),At=N.TEXTURE_2D),ot.activeTexture(N.TEXTURE0),ot.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),ot.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ot.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let bi=ot.getParameter(N.UNPACK_ROW_LENGTH),de=ot.getParameter(N.UNPACK_IMAGE_HEIGHT),es=ot.getParameter(N.UNPACK_SKIP_PIXELS),hi=ot.getParameter(N.UNPACK_SKIP_ROWS),ta=ot.getParameter(N.UNPACK_SKIP_IMAGES);ot.pixelStorei(N.UNPACK_ROW_LENGTH,Te.width),ot.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Te.height),ot.pixelStorei(N.UNPACK_SKIP_PIXELS,Nt),ot.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),ot.pixelStorei(N.UNPACK_SKIP_IMAGES,oe);let kn=E.isDataArrayTexture||E.isData3DTexture,is=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let ue=Ct.get(E),ti=Ct.get(U),qi=Ct.get(ue.__renderTarget),Re=Ct.get(ti.__renderTarget);ot.bindFramebuffer(N.READ_FRAMEBUFFER,qi.__webglFramebuffer),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ye=0;Ye<St;Ye++)kn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(E).__webglTexture,q,oe+Ye),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(U).__webglTexture,mt,Ne+Ye)),N.blitFramebuffer(Nt,Wt,Nt+Et,Wt+gt,It,re,It+Et,re+gt,N.DEPTH_BUFFER_BIT,N.NEAREST);ot.bindFramebuffer(N.READ_FRAMEBUFFER,null),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Ct.has(E)){let ue=Ct.get(E),ti=Ct.get(U);ot.bindFramebuffer(N.READ_FRAMEBUFFER,z),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,k);for(let qi=0;qi<St;qi++)kn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ue.__webglTexture,q,oe+qi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ue.__webglTexture,q),is?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ti.__webglTexture,mt,Ne+qi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ti.__webglTexture,mt),q!==0?N.blitFramebuffer(Nt,Wt,Nt+Et,Wt+gt,It,re,It+Et,re+gt,N.COLOR_BUFFER_BIT,N.NEAREST):is?N.copyTexSubImage3D(At,mt,It,re,Ne+qi,Nt,Wt,Et,gt):N.copyTexSubImage2D(At,mt,It,re,Nt,Wt,Et,gt);ot.bindFramebuffer(N.READ_FRAMEBUFFER,null),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else is?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(At,mt,It,re,Ne,Et,gt,St,we,ci,Te.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(At,mt,It,re,Ne,Te.width,Te.height,St,we,Te.data):N.texSubImage3D(At,mt,It,re,Ne,Et,gt,St,we,ci,Te):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,mt,It,re,Et,gt,we,ci,Te.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,mt,It,re,Te.width,Te.height,we,Te.data):N.texSubImage2D(N.TEXTURE_2D,mt,It,re,Et,gt,we,ci,Te);ot.pixelStorei(N.UNPACK_ROW_LENGTH,bi),ot.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de),ot.pixelStorei(N.UNPACK_SKIP_PIXELS,es),ot.pixelStorei(N.UNPACK_SKIP_ROWS,hi),ot.pixelStorei(N.UNPACK_SKIP_IMAGES,ta),mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(At),ot.unbindTexture()},this.initRenderTarget=function(E){Ct.get(E).__webglFramebuffer===void 0&&zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?zt.setTextureCube(E,0):E.isData3DTexture?zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?zt.setTexture2DArray(E,0):zt.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){H=0,B=0,$=null,ot.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var me=Math.PI*2,ut=Math.PI/180,tt=(r,t,e)=>r<t?t:r>e?e:r,Y=(r,t,e)=>r+(t-r)*e,jt=(r,t,e)=>(e=tt((e-r)/(t-r),0,1),e*e*(3-2*e)),te=r=>(r=(r+Math.PI)%me,r<0&&(r+=me),r-Math.PI),Ee=(r,t,e,i)=>r+(t-r)*(1-Math.exp(-e*i)),eh=(r,t,e,i)=>r+te(t-r)*(1-Math.exp(-e*i)),xi=(r,t,e)=>r<t?Math.min(t,r+e):Math.max(t,r-e),Zt=Math.hypot,Ft=r=>Math.sin(r),Bt=r=>-Math.cos(r),Ie=(r,t)=>Math.atan2(r,-t),ai=(r,t)=>{if(t<=r[0][0])return r[0][1];for(let e=1;e<r.length;e++)if(t<=r[e][0]){let i=r[e-1],s=r[e];return Y(i[1],s[1],(t-i[0])/(s[0]-i[0]))}return r[r.length-1][1]};function el(r){let t=r>>>0||1,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.r=(i,s)=>i+(s-i)*e(),e.i=i=>Math.floor(e()*i),e.pick=i=>i[Math.floor(e()*i.length)],e.n=()=>(e()+e()+e()-1.5)/1.5,e}function il(r,t,e,i,s,n,a,o){let l=e-r,c=i-t,h=a-s,u=o-n,f=r-s,d=t-n,x=l*l+c*c,m=l*h+c*u,p=h*h+u*u,g=l*f+c*d,y=h*f+u*d,S=x*p-m*m,_,w,M=l*u-c*h;if(Math.abs(M)>1e-9){let z=(h*d-u*f)/M,k=(l*d-c*f)/M;if(z>=0&&z<=1&&k>=0&&k<=1){let H=(r+e)/2,B=(t+i)/2,$=(s+a)/2,W=(n+o)/2,Z=$-H,at=W-B,dt=Math.hypot(Z,at)||1;return[0,Z/dt,at/dt,z,k]}}_=S>1e-9?tt((m*y-p*g)/S,0,1):0,w=p>1e-9?(m*_+y)/p:0,w<0?(w=0,_=tt(-g/x,0,1)):w>1&&(w=1,_=tt((m-g)/x,0,1));let v=r+l*_,b=t+c*_,R=s+h*w,A=n+u*w,L=R-v,C=A-b,P=Math.hypot(L,C);return P<1e-6?[0,1,0,_,w]:[P,L/P,C/P,_,w]}var qr=r=>{r=Math.max(0,r);let t=Math.floor(r/60),e=Math.floor(r%60);return t+":"+String(e).padStart(2,"0")},Qn=r=>{r=Math.max(0,r);let t=Math.floor(r/60),e=r-t*60;return t+":"+e.toFixed(1).padStart(4,"0").replace(".",",")};var Ke=62,rl=r=>r-Ke,nl=r=>[[0,r,"1"],[-.5*rl(r),Ke+rl(r)/2,"2"],[0,Ke,"3"]],$r=r=>[.3*r,Ke+.8*rl(r),0],sl=r=>[[0,r,"1"],[-50,r-7,"1a"]],ih=[[24,Ke+4,"2s"],[-24,Ke+4,"2p"]],Rf=r=>[.34*r,Ke+16,180],nh=r=>[[.2*r,r,"1"],[-.4*r,Ke+.8*rl(r),"2"]],Cf={haromszog:{n:"Háromszögpálya",d:"Cirkálás az 1-es bójáig, két raum szakasz a szárnybóján (2) át, majd cirkálva a befutó.",marks:nl,route:[0,1,2],fin:$r},olimpiai:{n:"Olimpiai háromszög",d:"Egy háromszög, utána egy fel-le kör – a klasszikus olimpiai pálya.",marks:nl,route:[0,1,2,0,2],fin:$r},ketharomszog:{n:"Dupla háromszögpálya",d:"Két teljes kör a háromszögön: minden körben cirkálás és két raum szakasz.",marks:nl,route:[0,1,2,0,1,2],fin:$r},haromfel:{n:"Háromszög – fel-le – háromszög",d:"A leghosszabb klasszikus pálya: háromszög, fel-le kör, újabb háromszög.",marks:nl,route:[0,1,2,0,2,0,1,2],fin:$r},felle:{n:"Fel-le pálya kapuval",d:"Az 1-es bója után az 1a terelőbóját is meg kell kerülni, alul a kapun kell átmenni. Befutó hátszélben.",marks:r=>[...sl(r),...ih],route:[0,1,["G",2,3],0,1],fin:Rf},felle3:{n:"Fel-le pálya, három kör",d:"Háromszor fel a szélbe, terelőbója, kétszer kapu. Befutó hátszélben.",marks:r=>[...sl(r),...ih],route:[0,1,["G",2,3],0,1,["G",2,3],0,1],fin:Rf},felleb:{n:"Fel-le pálya alsó bójával",d:"Két kör az 1-es bója, az 1a terelőbója és a 2-es alsó bója körül, befutó cirkálva.",marks:r=>[...sl(r),[0,Ke,"2"]],route:[0,1,2,0,1,2],fin:$r},feller:{n:"Fel-le pálya raum befutóval",d:"Két kör terelőbójával és kapuval, az utolsó alsó bója után gyors raum szakasz a célig.",marks:r=>[...sl(r),...ih],route:[0,1,["G",2,3],0,1,3],fin:r=>[.36*r,Ke+10,90]},trapez:{n:"Trapézpálya",d:"Cirkálás, raum, hátszél, végül raum befutó: minden szakaszon más vitorlaállás kell.",marks:r=>[...nh(r),[-.4*r,Ke,"3"]],route:[0,1,2],fin:r=>[.06*r,Ke+16,90]},trapezk:{n:"Trapézpálya, külső kör",d:"Az 1-es és a 2-es bója után a külső fel-le kör következik a 3-as kapun át, befutó raumban.",marks:r=>[...nh(r),[-.4*r+24,Ke+4,"3s"],[-.4*r-24,Ke+4,"3p"]],route:[0,1,["G",2,3],1,3],fin:r=>[.08*r,Ke+18,90]},trapezb:{n:"Trapézpálya, belső kör",d:"Először a belső fel-le kör a 4-es kapun át, azután a raum szakasz a 2-esig, hátszél a 3-asig, befutó raumban.",marks:r=>[...nh(r),[-.4*r,Ke,"3"],[.2*r+24,Ke+4,"4s"],[.2*r-24,Ke+4,"4p"]],route:[0,["G",3,4],0,1,2],fin:r=>[-.02*r,Ke+16,90]}},Qi=[{id:"02",n:"Zamárdi",sub:"hajnal",ty:"haromszog",U:240,kn:9,sh:4,g:1,ax:10,tod:[6,8],sky:"fatyol",tip:"Gyenge, egyenletes szél a Kőhegy alatt – ideális bemelegítés."},{id:"08",n:"Balatonfüred",sub:"délelőtt",ty:"trapez",U:265,kn:11,sh:5,g:1,ax:-14,tod:[9.5,11.5],sky:"gomoly",tip:"A trapéz minden oldalán más vitorlaállás kell. A raum szakaszon húzd fel a spinakkert!"},{id:"01",n:"Tihany",sub:"aranyóra",ty:"olimpiai",U:235,kn:12,sh:6,g:2,ax:0,tod:[17.7,19.4],sky:"fatyol",tip:"A sötétebb vízfoltokban erősebb a szél – érdemes beléjük menni."},{id:"05",n:"Balatonboglár",sub:"este",ty:"felle",U:235,kn:12,sh:6,g:1,ax:18,tod:[19.2,20.7],sky:"este",tip:"A felső bójánál a balcsapáson érkezők nem kapnak elsőbbséget: nézd, ki van jobbcsapáson!"},{id:"03",n:"Badacsony",sub:"délután",ty:"trapezk",U:255,kn:14,sh:7,g:2,ax:-8,tod:[15,17.6],sky:"gomoly",tip:"A 2-es bóját kétszer kell megkerülni, köztük a kapu bármelyik oldala jó."},{id:"04",n:"Siófok",sub:"éjszaka",ty:"haromszog",U:265,kn:11,sh:6,g:1,ax:12,tod:[21.6,23],sky:"csillag",tip:"Éjszakai futam a kikötő előtt: a bóják villognak."},{id:"06",n:"Szigliget",sub:"párás reggel",ty:"felleb",U:225,kn:8,sh:11,g:2,ax:6,tod:[6.4,8.4],sky:"para",tip:"Gyenge, forgolódó szél – figyeld a szélműszert!"},{id:"12",n:"Csopak",sub:"nappal",ty:"trapezb",U:260,kn:14,sh:7,g:2,ax:-20,tod:[11,13],sky:"gomoly",tip:"Először a belső kört kell megtenni, csak utána jön a 2-es bója."},{id:"13",n:"Keszthely",sub:"naplemente",ty:"feller",U:230,kn:12,sh:7,g:2,ax:15,tod:[18.6,20.3],sky:"este",tip:"Az utolsó alsó bója után rövid, gyors raum szakasz visz a célba."},{id:"10",n:"Fonyód",sub:"nappal",ty:"ketharomszog",U:240,kn:14,sh:8,g:2,ax:0,tod:[13,15.2],sky:"fatyol",tip:"Két kör a háromszögön: a szárnybójánál halzolni kell."},{id:"15",n:"Révfülöp",sub:"alkony",ty:"olimpiai",U:245,kn:12,sh:8,g:2,ax:-10,tod:[19,20.6],sky:"este",tip:"A háromszög után egy teljes fel-le kör jön, csak azután a befutó."},{id:"09",n:"Szántódi rév",sub:"zápor után",ty:"trapezk",U:270,kn:16,sh:8,g:3,ax:24,tod:[16.2,18.2],sky:"zapor",tip:"Friss, pöffös szél a zápor után."},{id:"16",n:"Balatonföldvár",sub:"éjszaka",ty:"felle",U:245,kn:13,sh:8,g:2,ax:-12,tod:[21.8,23.2],sky:"csillag",tip:"Éjszakai fel-le pálya a völgyhíd fényei alatt."},{id:"07",n:"Tanúhegyek",sub:"viharos fények",ty:"ketharomszog",U:250,kn:18,sh:10,g:3,ax:8,tod:[14,16.4],sky:"zapor",tip:"Erős, pöffös szél a Szent György-hegy és a Gulács előtt."},{id:"17",n:"Balatonlelle",sub:"este",ty:"feller",U:240,kn:13,sh:8,g:2,ax:5,tod:[20.2,21.8],sky:"este",tip:"Esti fel-le pálya a nyári ünnep fényeinél."},{id:"18",n:"Balatongyörök",sub:"alkony",ty:"haromfel",U:225,kn:14,sh:9,g:2,ax:-16,tod:[18.9,20.6],sky:"este",tip:"Hosszú pálya a Szépkilátó alatt: nyolc kerülés, oszd be a kockázatot!"},{id:"14",n:"Balatonalmádi",sub:"holdfény",ty:"felleb",U:245,kn:15,sh:9,g:3,ax:14,tod:[22,23.5],sky:"csillag",tip:"Holdfényes fel-le pálya az Óvári-kilátó alatt."},{id:"20",n:"Vonyarcvashegy",sub:"naplemente",ty:"trapezb",U:270,kn:16,sh:10,g:3,ax:-6,tod:[18.3,20.2],sky:"gomoly",tip:"Trapézpálya a Szent Mihály-kápolna alatt, erősödő széllel."},{id:"11",n:"Balatonkenese",sub:"vihar előtt",ty:"felle3",U:235,kn:22,sh:12,g:4,ax:10,tod:[16.5,18.4],sky:"vihar",tip:"Viharos szél! A hajó nagyon gyors, de a pöffök erősek."},{id:"19",n:"Balatonvilágos",sub:"döntő – éjszaka",ty:"haromfel",U:245,kn:17,sh:11,g:3,ax:0,tod:[20.6,22.6],sky:"csillag",tip:"A nagydöntő: a leghosszabb pálya, erős szél a magaspart alatt."}];Qi.forEach((r,t)=>{r.i=t,r.t=Cf[r.ty],r.nr=Cf[r.ty].route.length});function al(r,t){let e=r.t,i=r.U,s=r.ax*ut,n=Math.cos(s),a=Math.sin(s),o=(C,P)=>[C*n+P*a,C*a-P*n],l=e.marks(i).map((C,P)=>{let z=o(C[0],C[1]);return{i:P,x:z[0],z:z[1],n:C[2],k:"kerulo"}}),c=Math.max(66,t*5.7+12),h=o(-c/2,0),u=o(c/2,0),f=e.fin(i),d=19,x=f[2]*ut,m=o(f[0],f[1]),p=Math.sin(s+x),g=-Math.cos(s+x),y=[m[0]+g*d,m[1]-p*d],S=[m[0]-g*d,m[1]+p*d],_={P:r,T:e,U:i,ax:s,marks:l,L:c,W:o,wdir:s,start:{a:{x:h[0],z:h[1]},b:{x:u[0],z:u[1]},dx:Math.sin(s),dz:-Math.cos(s)},finish:{a:{x:y[0],z:y[1]},b:{x:S[0],z:S[1]},dx:p,dz:g,dir:f[2],up:f[2]===0}},w=e.route.map(C=>C[0]==="G"?{gate:[l[C[1]],l[C[2]]],x:(l[C[1]].x+l[C[2]].x)/2,z:(l[C[1]].z+l[C[2]].z)/2}:{m:l[C],x:l[C].x,z:l[C].z,s:1}),M={x:(_.finish.a.x+_.finish.b.x)/2,z:(_.finish.a.z+_.finish.b.z)/2};w.push({fin:!0,x:M.x,z:M.z});let v={x:0,z:0};w.forEach((C,P)=>{let z=w[P+1];C.i=P,C.px=v.x,C.pz=v.z;let k=C.x-v.x,H=C.z-v.z,B=Math.hypot(k,H);if(k/=B,H/=B,C.len=B,C.d1=[k,H],z){let $=z.x-C.x,W=z.z-C.z,Z=Math.hypot($,W);$/=Z,W/=Z,C.d2=[$,W],C.turn=te(Ie($,W)-Ie(k,H))}C.m&&(C.n1=[-H*C.s,k*C.s],C.n2=[-C.d2[1]*C.s,C.d2[0]*C.s],C.turnOk=C.s>0?-C.turn:C.turn,C.turnOk<-15*ut&&(C.turnOk+=2*Math.PI),C.pass=!1),C.h=Ie(k,H),C.twa=Math.abs(te(s-C.h)),v=C}),_.route=w,_.rounds=e.route.length;let b=1e9,R=-1e9,A=1e9,L=-1e9;for(let C of[...l,_.start.a,_.start.b,_.finish.a,_.finish.b])b=Math.min(b,C.x),R=Math.max(R,C.x),A=Math.min(A,C.z),L=Math.max(L,C.z);return _.box=[b-40,A-40,R+40,L+60],_.cx=(b+R)/2,_.cz=(A+L)/2,_.rad=Math.hypot(R-b,L-A)/2+60,_.lenTot=w.reduce((C,P)=>C+P.len,0),_}var ol=class{constructor(t){this.o=t;let e=this.r=el(t.seed||7);this.t=e.r(0,60),this.kn=t.kn,this.d0=t.dir,this.sh=t.sh,this.T1=e.r(62,96),this.T2=e.r(24,39),this.p1=e.r(0,me),this.p2=e.r(0,me),this.T3=e.r(41,58),this.p3=e.r(0,me),this.dir=t.dir,this.spd=t.kn,this.cells=[];let i=Math.round(Y(7,15,tt(t.gust/4,0,1)));this.amp=Y(.2,.46,tt(t.gust/4,0,1));for(let s=0;s<i;s++){let n={};this.spawn(n,s),n.age=e.r(0,n.life*.8);let a=this.spd*.514*.9*n.age*.8;n.x-=Ft(this.d0)*a*0,this.cells.push(n)}this.step(0)}spawn(t,e){let i=this.r,[s,n,a,o]=this.o.box,l=50;t.x=i.r(s-l,a+l),t.z=i.r(n-l,o+l),t.lull=e!=null?e%3===2:i()<.34,t.s=t.lull?-this.amp*i.r(.55,.95):this.amp*i.r(.6,1.15),t.ra=i.r(30,62)*(t.lull?1.15:1),t.rb=t.ra*i.r(1.15,1.9),t.life=i.r(34,74),t.age=0,t.k=0,t.fan=i.r(5,11)*ut,t.v=i.r(.72,.95),t.sd=i.r(0,100)}step(t){this.t+=t;let e=this.t;this.dir=this.d0+this.sh*(.72*Math.sin(e*me/this.T1+this.p1)+.34*Math.sin(e*me/this.T2+this.p2)),this.spd=this.kn*(1+.07*Math.sin(e*me/this.T3+this.p3)+.035*Math.sin(e*me/17+this.p1));let i=-Ft(this.dir)*this.spd*.514*1.05,s=-Bt(this.dir)*this.spd*.514*1.05;for(let n of this.cells)n.age+=t,n.x+=i*n.v*t,n.z+=s*n.v*t,n.k=tt(n.age/7,0,1)*tt((n.life-n.age)/9,0,1),n.age>=n.life&&this.spawn(n),n.fxd=Ft(this.dir),n.fzd=Bt(this.dir);if(t&&this.shadows)for(let n of this.shadows)n.k=1}at(t,e,i){i=i||{};let s=0,n=0;for(let a of this.cells){if(a.k<.01)continue;let o=t-a.x,l=e-a.z,c=o*a.fxd+l*a.fzd,h=-o*a.fzd+l*a.fxd,u=h*h/(a.ra*a.ra)+c*c/(a.rb*a.rb);if(u>6)continue;let f=Math.exp(-u*1.15)*a.k;s+=a.s*f,a.s>0&&(n+=a.fan*tt(-h/a.ra,-1.2,1.2)*f)}return i.g=tt(s/.5,-1,1),i.s=Math.max(2.5,this.spd*(1+s)),i.d=this.dir+n,i}};function Pf(r,t,e){let i=1,s=Ft(e.dir),n=Bt(e.dir);for(let a of t){if(a===r||a.fin&&a.gone)continue;let o=r.x-a.x,l=r.z-a.z,c=-(o*s+l*n);if(c<2||c>44)continue;let h=Math.abs(-o*n+l*s),u=2.6+c*.16;h>u*1.8||(i=Math.min(i,1-.34*Math.exp(-(h*h)/(u*u)*1.4)*Math.pow(tt(1-c/46,0,1),.6)))}return i}var tr=[.45,.95,1.5,2.15,2.9,3.8,4.8,6,7.4],Ln=tr.length,Qs=[0,-6,6,-12,12,-20,20,-30,30,-42,42,-57,57,-76,76].map(r=>r*ut),Bi={x:new Float64Array(Ln),z:new Float64Array(Ln),h:new Float64Array(Ln)};function If(r,t,e){let i=t.ai,s=r.t;if(t.fin){rv(r,t,e);return}if(r.lv==="v"&&t.pen>0&&s>0){if(!t.spin&&s>(i.penAt||0)){let a=1e9;for(let c of r.boats){if(c===t||c.gone)continue;let h=r.cpa(t,c);a=Math.min(a,Zt(c.x-t.x,c.z-t.z)*.8,h.t<7?h.d+4+h.t*.4:99)}let o=1e9;for(let c of r.obst)o=Math.min(o,Zt(c.x-t.x,c.z-t.z));let l=s-i.penAt;a>15-l*.3&&o>17-l*.3&&(t.spin=t.twa>0?-1:1,Math.abs(t.twa)>95*ut&&(t.spin*=-1),t.acc=0,r.say("penStart",{b:t}))}if(t.spin){t.rudT=t.spin,t.easeT=.42,t.spT=0,i.cmd=t.h;return}}i.next-=e,(i.next<=0||i.cmd==null)&&(i.dt=.15,i.next=.13+r.r()*.04,hv(r,t));let n=te(i.cmd-t.h);t.rudT=tt(n*2.7-t.w*.85,-1,1),t.easeT=i.ease||0,!t.started||t.ocs?t.spT=0:r.spinSet(t,null)}function rv(r,t,e){let i=t.ai,s=r.C;if(!i.park){let o=(t.x-s.cx)*Math.cos(s.ax)+(t.z-s.cz)*Math.sin(s.ax)>=0?1:-1,l=t.fin,c=s.W(o*(s.U*.62+46+l%3*15),s.U*(.25+.085*l));i.park=c}Zt(i.park[0]-t.x,i.park[1]-t.z)<16&&(t.gone=!0);let a=Ie(i.park[0]-t.x,i.park[1]-t.z);if(Math.abs(te(a-t.twd))<ye&&(a=t.twd+(te(a-t.twd)>=0?ye:-ye)),t.gone&&(a=t.twd-62*ut),i.next-=e,i.next<=0){i.next=.2,Lf(r,t);let o=ah(r,t,a,0);i.cmd=o}t.rudT=tt(te(i.cmd-t.h)*2.4-t.w*.8,-1,1),t.easeT=t.gone?.97:.3,t.spT=0}function Lf(r,t){let e=t._near||(t._near=[]);e.length=0;let i=r.t,s=t.ai;for(let n of r.boats){if(n===t||n.gone)continue;let a=n.x-t.x,o=n.z-t.z,l=Zt(a,o);if(l>62)continue;let c=(Ft(t.h)*t.v-Ft(n.h)*n.v)*a+(Bt(t.h)*t.v-Bt(n.h)*n.v)*o;if(l>20&&c<0||s.blind&&s.blind.o===n&&s.blind.t>i&&l>7)continue;let h=n._p;if(!h||h.t!==i){h=n._p=n._p||{x:new Float64Array(Ln),z:new Float64Array(Ln),h:new Float64Array(Ln)},h.t=i;let f=n.me&&!n.auto?n.h+tt(n.w,-.8,.8)*.9:n.spin?n.h+n.spin*1.6:n.ai.cmd==null?n.h:n.ai.cmd;Df(n,f,Math.max(0,n.v),h)}let u=r.role(t,n);e.push({o:n,d:l,give:u[0]===t||!!n.spin||n.ocs,r:n.spin?21:u[1],q:h})}return e}function Df(r,t,e,i){let s=te(t-r.h),n=r.x,a=r.z,o=0;for(let l=0;l<Ln;l++){let c=tr[l],h=(c+o)/2,u=r.h+tt(s,-.6*h,.6*h);n+=Ft(u)*e*(c-o),a+=Bt(u)*e*(c-o),i.x[l]=n,i.z[l]=a,i.h[l]=r.h+tt(s,-.6*c,.6*c),o=c}}var ll=2.05,av=1.62;function ov(r,t,e,i,s,n){let a=Ft(e)*ll,o=Bt(e)*ll,l=Ft(n)*ll,c=Bt(n)*ll,h=i-r,u=s-t,f=Zt(h+l-a,u+c-o);return f=Math.min(f,Zt(h+l+a,u+c+o),Zt(h-l-a,u-c-o),Zt(h-l+a,u-c+o)),f-av*2}var rh=null;function Xr(r,t,e,i,s){let n=t.tws,a=Math.abs(te(t.twd-e)),o=Math.max(1.2,Y(Math.max(0,t.v),oh(n,a,t.sp>.5)*t.spd,.5))*(1-.6*i);Df(t,e,o,Bi);let l=0,c=0;rh=null;for(let h of t._near){let u=h.give||s,f=u?7.4:3.5,d=h.o.spin?5.5:u?h.r===11||h.r===18?1.9:3:1.35,x=0;for(let m=0;m<Ln&&tr[m]<=f;m++){let p=ov(Bi.x[m],Bi.z[m],Bi.h[m],h.q.x[m],h.q.z[m],h.q.h[m]);if(p<d){let g=(d-p)/d;x+=g*g*(1.2-tr[m]/9)*26}}h.o.gone&&(x*=1.2),x>c&&(c=x,rh=h),l+=x}for(let h of r.obst){if(Zt(h.x-t.x,h.z-t.z)>40)continue;let f=h.k==="kerulo"?2.95:2.4;for(let d=0;d<7;d++){let x=Bi.x[d],m=Bi.z[d],p=Math.min(Zt(h.x-x,h.z-m),Zt(h.x-x-Ft(Bi.h[d])*3,h.z-m-Bt(Bi.h[d])*3),Zt(h.x-x+Ft(Bi.h[d])*2.6,h.z-m+Bt(Bi.h[d])*2.6));p<f&&(l+=(f-p)/f*30*(1.1-tr[d]/7))}}for(let h of r.cb)if(Zt(h.x-t.x,h.z-t.z)<55)for(let f=0;f<Ln;f++)for(let d=-1;d<=1;d++){let x=Zt(h.x+Ft(h.h)*4.6*d-Bi.x[f],h.z+Bt(h.h)*4.6*d-Bi.z[f]);x<6.8&&(l+=(6.8-x)*14*(1.12-tr[f]/9))}return l}function ah(r,t,e,i){let s=t.ai,n=r.t,a=te(e-t.twd),o=1e9,l=e,c=0,h=0;s.es=0;let u=Xr(r,t,e,i),f=rh;if(h=u,u<.02)return s.off=0,s.evade=null,s.evT=0,e;for(let d=0;d<Qs.length;d++){let x=e+Qs[d],m=Math.abs(te(x-t.twd)),p=d?Xr(r,t,x,i):u;m<37*ut&&(p+=14+(37*ut-m)*40);let g=Math.abs(Qs[d])/ut;p+=g*.075+g*g*.0011,s.off&&Math.sign(Qs[d])===Math.sign(s.off)&&(p-=.5),Math.abs(Qs[d]-s.off)<.02&&(p-=.35),p<o&&(o=p,l=x,c=Qs[d])}if(o>2.4)for(let d of[0,-18*ut,18*ut,-44*ut,44*ut]){let x=e+d;if(Math.abs(te(x-t.twd))<37*ut)continue;let m=Xr(r,t,x,.85)+3+Math.abs(d)*2;m<o&&(o=m,l=x,c=d,s.es=.85)}if(Math.abs(a)<62*ut&&n-t.tackT>5&&n-t.gybeT>4&&!t.tacking){let d=t.twd+(t.side>0?ye:-ye),x=Xr(r,t,d,i,!0)*1.6+4.6;x<o&&(o=x,l=d,c=0,s.tackH=t.side,s.hold=n+4.5)}return s.off=c,f&&!f.give&&(Math.abs(c)>11*ut||s.es)&&!f.o.fin?(s.evade!==f.o&&(s.evade=f.o,s.evT=0),s.evT+=s.dt):(s.evade=null,s.evT=0),f&&f.give&&(s.blT||0)<n&&(s.blT=n+9,r.r()<(1-t.sk)*.3&&(s.blind={o:f.o,t:n+3.2})),l}function lv(r,t,e){let i=t*Math.sin(r),s=t*Math.cos(r);return[(s/Math.cos(e)-i/Math.sin(e))/2,(s/Math.cos(e)+i/Math.sin(e))/2]}var er={},ir={};function sh(r,t,e,i,s){let n=t.ai,a=r.t,o=te(e-t.twd),[l,c]=lv(o,i,ye),h=t.side>0?l:c,u=t.side>0?c:l,f=t.twd-ye,d=t.twd+ye,x=t.side;if(n.hold>a)return x>0?f:d;let m=a-t.tackT,p=!1,g=1.5+n.err;if(h<g&&u>7)p=m>2.2;else if(m>8&&u>Math.max(18,.16*i)&&h>0){let y=te(t.twd-r.C.ax)/ut*t.side,S=-1.75;S+=-y*.23,r.W.at(t.x+Ft(f)*48,t.z+Bt(f)*48,er),r.W.at(t.x+Ft(d)*48,t.z+Bt(d)*48,ir),S+=(t.side>0?ir.s-er.s:er.s-ir.s)/r.W.spd*3.2,t.dirty<.87&&(S+=1.5),m<15&&(S-=(15-m)*.16),h<.2*(h+u)&&(S+=.7);let _=((t.x-r.C.cx)*Math.cos(r.C.ax)+(t.z-r.C.cz)*Math.sin(r.C.ax))/r.C.U,w=n.pref*.34*tt(i/170,0,1);S+=(t.side>0?w-_:_-w)*2.1,S+=(r.r()-.5)*.8*(1.4-t.sk),p=S>0}if(p&&Math.abs(t.twa)<75*ut){let y=x>0?d:f;Xr(r,t,y,0,!0)<.5||h<-18?(x=-x,n.hold=a+3.6,n.err=r.r.r(-.5,1.5)+(1-t.sk)*r.r.r(-3,7)):n.wait=a}return x>0?f:d}function cv(r,t,e,i){let s=t.ai,n=r.t,a=t.twd+Math.PI,o=te(e-a),l=Math.PI-nr;if(i<34)return e;let c=i*Math.sin(o),h=i*Math.cos(o),u=(h/Math.cos(l)-c/Math.sin(l))/2,f=(h/Math.cos(l)+c/Math.sin(l))/2,d=a-l,x=a+l,m=s.run||(Math.abs(te(t.h-d))<Math.abs(te(t.h-x))?-1:1),p=m<0?u:f,g=m<0?f:u,y=n-(s.runT||-99);return p<1&&g>5&&y>2?(m=-m,s.runT=n):y>13&&g>30&&p>12&&(r.W.at(t.x+Ft(d)*45,t.z+Bt(d)*45,er),r.W.at(t.x+Ft(x)*45,t.z+Bt(x)*45,ir),(m<0?ir.s-er.s:er.s-ir.s)/r.W.spd*3+(t.dirty<.88?1.4:0)-1.5+(r.r()-.5)*.8>0&&(m=-m,s.runT=n)),s.run=m,m<0?d:x}function hv(r,t){let e=t.ai,i=r.C,s=r.t;Lf(r,t);let n,a=0;if(!t.started){let d=-r.lineV(t,4),x=d/Math.cos(ye),m=oh(t.tws,ye,!1)*t.spd,p=(Math.max(0,x)+(m-Math.max(0,t.v))*2.2)/m,g=t.x*Math.cos(i.ax)+t.z*Math.sin(i.ax);if(s<0){let y=-s+e.late*.55-p;n=t.twd-ye;let S=g-Math.tan(ye)*Math.max(0,d),_=e.slot-S;n+=tt(_*.014,-.42,.07),y>.25&&(a=tt(y/2.4,0,1)),d<1.2&&(n=t.twd-80*ut,a=1),d<8&&s<-2.5&&(a=1),t.v<.9&&a>.6&&(a=.62)}else if(t.ocs){let y=i.start,S=Ie(-y.dx,-y.dz);n=S-.35*t.side,a=0,d>-6&&(n=S)}else{let y=i.L*i.L,S=i.start,_=tt(((t.x-S.a.x)*(S.b.x-S.a.x)+(t.z-S.a.z)*(S.b.z-S.a.z))/y,.1,.9),w=Y(S.a.x,S.b.x,_)+S.dx*6,M=Y(S.a.z,S.b.z,_)+S.dz*6,v=Ie(w-t.x,M-t.z);n=Math.abs(te(v-t.twd))<ye?sh(r,t,v,Zt(w-t.x,M-t.z),null):v}e.cmd=ah(r,t,n,a),e.ease=Math.max(a,e.es);return}let o=i.route[t.leg];if(!o){e.cmd=t.h;return}o.gate&&e.gate==null&&(e.gate=r.r()<.5?.3:.7),o.gate||(e.gate=null);let l=e.rr;if(o.m){let d=Zt(o.x-t.x,o.z-t.z);if(d<46){let x=0;for(let m of t._near)m.o.leg===t.leg&&m.give&&Zt(o.x-m.o.x,o.z-m.o.z)<d+1.5&&x++;e.rrx=Y(e.rrx||0,Math.min(3,x)*3.1,.12)}else e.rrx=0;l+=e.rrx}let c=lh(r,t,o,l),h=c.h!=null?c.h:Ie(c.x-t.x,c.z-t.z),u=Math.max(3,Zt(c.x-t.x,c.z-t.z)),f=Math.abs(te(h-t.twd));if(c.arc)if(f<ye)if(t.st===1){let d=te(h-t.twd)<0?1:-1;n=Math.abs(t.twa)<90*ut||s-t.tackT<4?t.twd-t.side*ye:t.twd-d*ye,(t.x-o.x)*o.d2[0]+(t.z-o.z)*o.d2[1]<0&&Zt(t.x-o.x,t.z-o.z)>l*1.9&&s-t.tackT>3&&(n=t.twd+t.side*ye)}else n=sh(r,t,Ie(o.x+o.n1[0]*l-t.x+o.d1[0]*3,o.z+o.n1[1]*l-t.z+o.d1[1]*3),Math.max(4,Zt(o.x+o.n1[0]*l-t.x,o.z+o.n1[1]*l-t.z)),o);else n=h;else f<ye?n=sh(r,t,h,u,o):f>nr?n=cv(r,t,h,u):(n=h+(f<100*ut?2.6*ut*-t.side*-1:0),e.run=0);e.cmd=ah(r,t,n,0),e.ease=e.es}var Nf=[[0,-.12],[20,0],[28,.16],[34,.42],[39,.68],[43,.81],[48,.87],[58,.93],[75,.98],[92,1],[112,1],[130,.93],[150,.8],[166,.71],[180,.66]],Uf=[[70,.5],[84,.8],[95,1],[106,1.09],[120,1.16],[136,1.15],[150,1.07],[165,.97],[180,.87]],ye=44*ut,nr=157*ut,Ff=r=>7*Math.pow(tt(r,3,30)/12,.52),uh=1.03,cl=8.1,sr=1.18,ch=24,oh=(r,t,e)=>Ff(r)*Math.max(ai(Nf,t/ut),e?ai(Uf,t/ut):0),hh=class{constructor(t,e){Object.assign(this,{i:t,n:"",me:!1,sk:1,spd:1,x:0,z:0,h:0,v:0,w:0,rud:0,rudT:0,ease:0,easeT:0,heel:0,bx:0,bz:0,tws:10,twd:0,twa:1,awa:1,aws:10,g:0,side:1,boom:.2,sp:0,spT:0,spH:0,leg:0,st:0,started:!1,ocs:!1,fin:0,pl:0,pen:0,pens:[],acc:0,accT:0,spin:0,tacking:0,tackT:-99,gybeT:-99,hist:[],hitT:-99,dirty:1,dist:0,vis:{}},e||{}),this.ai={des:0,off:0,next:0,side:0,lane:0,err:0,mode:""}}},hl=class{constructor(t){this.o=t,this.P=t.place,this.lv=t.level||"sz";let e=t.boats.length;this.C=al(t.place,e),this.r=el((t.seed||1)*7919+t.place.i*131);let i=this.C,s=t.place;this.W=new ol({kn:s.kn,dir:i.ax,sh:s.sh*ut,gust:s.g,box:i.box,seed:(t.seed||1)*31+s.i}),this.t=-(t.prep||30),this.prep=t.prep||30,this.ev=[],this.nf=0,this.zone=new Map,this.cool=new Map,this.over=!1,this.first=0,this.log=[],this.marks=i.marks.map(h=>({...h,ox:h.x,oz:h.z,vx:0,vz:0,hit:0})),this.sm=[{...i.start.a,ox:i.start.a.x,oz:i.start.a.z,vx:0,vz:0,hit:0,k:"rajt"},{...i.finish.a,ox:i.finish.a.x,oz:i.finish.a.z,vx:0,vz:0,hit:0,k:"cel"}],i.route.forEach(h=>{h.m&&(h.mk=this.marks[h.m.i]),h.gate&&(h.gk=h.gate.map(u=>this.marks[u.i]))});let n=Math.cos(i.ax),a=Math.sin(i.ax);this.rc={x:i.start.b.x+n*3.6,z:i.start.b.z+a*3.6,h:i.ax,L:5.6,r:2.2};{let h=i.finish,u=Zt(h.b.x-h.a.x,h.b.z-h.a.z),f=(h.b.x-h.a.x)/u,d=(h.b.z-h.a.z)/u,x=Math.abs(f*Ft(i.ax)+d*Bt(i.ax)),m=Y(4.6,8.5,x);this.fc={x:h.b.x+f*m,z:h.b.z+d*m,h:i.ax,L:5.6,r:2.2}}this.cb=[this.rc,this.fc],this.obst=[...this.marks,...this.sm];let o=[];for(let h=0;h<e;h++)o.push(-i.L/2+9+(i.L-18)*(h+.5)/e);let l=t.boats.findIndex(h=>h.me),c=[...Array(e).keys()].filter(h=>h!==l);for(let h=c.length-1;h>0;h--){let u=this.r.i(h+1);[c[h],c[u]]=[c[u],c[h]]}l>=0&&c.splice(Math.round(e*.58),0,l),this.boats=t.boats.map((h,u)=>new hh(u,h)),c.forEach((h,u)=>{let f=this.boats[h],d=f.ai,x=i.ax-ye,m=(u%2?78:96)+this.r.r(-4,4),p=o[u]+Math.sin(ye)*m,g=-Math.cos(ye)*m,y=i.W(p,g);d.slot=o[u],d.late=this.r.r(.15,.5)+(1-f.sk)*this.r.r(.4,2.2),f.x=y[0],f.z=y[1],f.h=x,f.v=2.6,f.twa=ye,f.side=1,d.des=x,d.pref=this.r.pick([-1,-.4,.2,.7,1])*this.r.r(.4,1),d.rr=5.5+this.r.r(0,1.5),d.next=this.r.r(0,.15),d.seed=this.r.r(0,100),d.bold=this.r()}),this.me=l>=0?this.boats[l]:null,this._w={};for(let h of this.boats)this.wind(h,0)}say(t,e){let i=Object.assign({k:t,t:this.t},e);return this.ev.push(i),i}wind(t,e){let i=this.W.at(t.x,t.z,this._w),s=Pf(t,this.boats,this.W);t.dirty=e?Ee(t.dirty,s,2.2,e):s,t.g=i.g,t.tws=i.s*t.dirty,t.twd=i.d}step(t,e){if(this.over)return;let i=this.C;this.t+=t,this.W.step(t);let s=this.t;if(s>=0&&s-t<0){this.say("start");for(let n of this.boats)this.lineV(n,4)>0&&(n.ocs=!0,this.lv==="v"?this.say("ocs",{b:n}):(n.ocs=!1,n.slow=s+3.5,n.me&&this.say("early",{b:n})))}for(let n of this.boats)this.wind(n,t),!n.me||n.auto?If(this,n,t):(n.rudT=tt(e&&e.rud||0,-1,1),n.easeT=e&&e.ease||0,this.spinSet(n,e?e.spin:null)),this.move(n,t);this.contacts(t),s>-2&&this.rules(t);for(let n of this.boats)this.progress(n,t);for(let n of this.obst)n.vx+=((n.ox-n.x)*1.1-n.vx*1.4)*t,n.vz+=((n.oz-n.z)*1.1-n.vz*1.4)*t,n.x+=n.vx*t,n.z+=n.vz*t,n.hit=Math.max(0,n.hit-t);this.places()}spinSet(t,e){if(t.fin&&t.finT+5<this.t){t.spT=0;return}let i=Math.abs(t.twa)/ut;if(e===!0){t.spT=i>62?1:0;return}if(e===!1){t.spT=0;return}let s=uv(this,t),n=t.spT;t.started?i>104&&t.spin===0?(t.spOn=(t.spOn||0)+1,t.spOn>26&&(n=1)):t.spOn=0:n=0,i<88&&(n=0),s&&s.twaN<78*ut&&Zt(s.x-t.x,s.z-t.z)<30&&(n=0),t.pen&&t.spin&&(n=0),t.spT=n}move(t,e){let i=this.t;t.rud=xi(t.rud,t.rudT,e*4.6),t.ease=xi(t.ease,t.easeT,e*2.4);let s=t.twa;t.twa=te(t.twd-t.h);let n=Math.abs(t.twa)/ut,a=t.twa>=0?1:-1;a!==t.side&&(n<100?(t.side=a,t.tacking=1,t.tackT=i):n<173&&(t.side=a,t.gybeT=i)),t.tacking&&n>38&&(t.tacking=0),t.sp=xi(t.sp,t.spT,e/(t.spT>t.sp?2.8:2.4));let o=jt(.62,1,t.sp)*jt(74,92,n),l=ai(Nf,n);o>0&&(l=Y(l,Math.max(l*.9,ai(Uf,n)),o)),t.sp>.5&&n<80&&(l*=.72);let c=Ff(t.tws)*l*t.spd*(1-.84*t.ease)*(1-.3*Math.abs(t.w)/.85);t.slow>i&&(c*=.3),t.fin&&(c*=.5),t.out&&(c*=.8),t.me&&this.lv==="sz"&&n<34&&(c=Math.max(c,.6)),t.v+=(c-t.v)*(c>t.v?.36:n<34?.3:.55)*e,t.v<-.7&&(t.v=-.7);let h=.84*tt(.34+Math.abs(t.v)/5.2,.34,1)*(t.spin?1.12:1),u=t.rud*h;n<30&&t.v<1.5&&Math.abs(t.rud)<.15&&!t.spin&&(u=-(t.twa>=0?1:-1)*.22),t.w+=(u-t.w)*Math.min(1,e*5.5),t.h=te(t.h+t.w*e);let f=(n>25&&n<100?3.4*ut*(1-n/110):0)*-t.side,d=t.h+f*1;t.x+=Ft(d)*t.v*e+t.bx*e,t.z+=Bt(d)*t.v*e+t.bz*e,t.bx*=Math.exp(-1.9*e),t.bz*=Math.exp(-1.9*e),t.dist+=Math.abs(t.v)*e;let x=Ft(t.twa)*t.tws,m=Math.cos(t.twa)*t.tws+t.v*uh;t.aws=Zt(x,m),t.awa=Math.atan2(x,m);let p=Math.abs(t.awa)/ut,g=t.side*-1*(1-.8*t.ease)*tt((t.aws-3)/17,0,1.25)*(n<100?jt(16,42,n)*(1-.55*jt(60,105,n))*27:5)*ut*(1-Math.min(1,Math.abs(t.w)*.25));t.heel=Ee(t.heel,g,2.6,e);let y=tt((p-21)*.93,5,80)*ut*(1-t.ease*0)+t.ease*22*ut;t.boom=Ee(t.boom,t.side*y,i-t.gybeT<1.6?6.5:3.6,e),Math.abs(t.w)>.14?(t.acc*t.w<0&&Math.abs(t.acc)>.5&&(t.acc=0),t.acc+=t.w*e,t.accT=i):i-t.accT>1.3&&(t.acc=0),t.pen>0&&Math.abs(t.acc)>me*.985&&(t.pen--,t.acc=0,t.spin=0,t.penEnd=i,this.say("penDone",{b:t,left:t.pen})),(t._hT||0)<i&&(t._hT=i+.2,t.hist.push([i,t.h,t.x,t.z]),t.hist.length>12&&t.hist.shift())}hOld(t,e){let i=t.hist;for(let s=i.length-1;s>=0;s--)if(this.t-i[s][0]>=e)return i[s][1];return i.length?i[0][1]:t.h}lineV(t,e){let i=this.C.start;return(t.x+Ft(t.h)*e-(i.a.x+i.b.x)/2)*i.dx+(t.z+Bt(t.h)*e-(i.a.z+i.b.z)/2)*i.dz}crossSeg(t,e,i,s,n){let a=(m,p)=>(m-n.a.x)*n.dx+(p-n.a.z)*n.dz,o=a(t,e),l=a(i,s);if(o*l>0||o===l)return 0;let c=o/(o-l),h=Y(t,i,c),u=Y(e,s,c),f=n.b.x-n.a.x,d=n.b.z-n.a.z,x=((h-n.a.x)*f+(u-n.a.z)*d)/(f*f+d*d);return x<0||x>1?0:l>o?1:-1}progress(t,e){let i=this.t,s=this.C,n=3.9,a=t.x+Ft(t.h)*n,o=t.z+Bt(t.h)*n,l=t.px==null?a:t.px,c=t.px==null?o:t.pz;t.px=a,t.pz=o;let h=t.qx,u=t.qz;if(t.cx=h,t.cz=u,t.qx=t.x,t.qz=t.z,t.fin||i<0)return;if(t.ocs&&this.lineV(t,4)<-.2&&(t.ocs=!1,this.lv==="v"&&this.say("ocsOk",{b:t})),!t.started){(!t.ocs&&this.crossSeg(l,c,a,o,s.start)>0||this.lv==="sz"&&!t.ocs&&i<1&&this.lineV(t,4)>0)&&(t.started=!0,t.startT=i,t.leg=0,t.st=0,this.say("cross",{b:t}));return}let f=s.route[t.leg];if(f)if(f.m){let d=Ie(t.x-f.x,t.z-f.z);t.swl!==t.leg?(t.swl=t.leg,t.sw=te(d-Ie(-f.d1[0],-f.d1[1])),t.wrong=!1):t.sw+=te(d-t.sa),t.sa=d;let x=-t.sw*f.s,m=Math.PI/2+f.turnOk;t.st=x>=Math.PI/2?1:0,x<-Math.PI/2&&!t.wrong?(t.wrong=!0,this.say("wrong",{b:t,m:f.m})):x>0&&(t.wrong=!1),x>=m&&this.nextLeg(t)}else if(f.gate){let d={a:f.gate[0],b:f.gate[1],dx:f.d1[0],dz:f.d1[1]},x=t.cx==null?t.x:t.cx,m=t.cx==null?t.z:t.cz;this.crossSeg(x,m,t.x,t.z,d)>0&&this.nextLeg(t)}else f.fin&&this.crossSeg(l,c,a,o,s.finish)>0&&(t.pen>0&&this.lv==="v"?(t.fpT||-9)<i-4&&(t.fpT=i,this.say("finPen",{b:t})):(t.fin=++this.nf,t.finT=i,t.pl=t.fin,this.first||(this.first=i),this.say("finish",{b:t,pl:t.fin}),this.nf===this.boats.length&&(this.over=!0,this.say("over"))))}nextLeg(t){t.leg++,t.st=0,t.legT=this.t,this.say("round",{b:t,leg:t.leg})}remain(t){let e=this.C;if(t.fin)return-1e5+t.fin;let i=e.route[t.leg],s;t.started?(s=Zt(i.x-t.x,i.z-t.z),i.m&&t.st===1&&(s=Math.min(s,6)*.5)):s=e.route[0].len+Math.max(0,-this.lineV(t,0))+5;for(let n=t.leg+1;n<e.route.length;n++)s+=e.route[n].len;return s+(t.ocs?120:0)}places(){let t=this.boats.slice();for(let e of t)e.rem=this.remain(e);t.sort((e,i)=>e.rem-i.rem),t.forEach((e,i)=>{e.fin||(e.pl=i+1)}),this.ord=t}contacts(t){let e=this.boats,i=this.t,s=cl/2-sr;for(let n=0;n<e.length;n++){let a=e[n],o=Ft(a.h)*s,l=Bt(a.h)*s;if(!a.gone){for(let c=n+1;c<e.length;c++){let h=e[c];if(h.gone)continue;let u=h.x-a.x,f=h.z-a.z;if(u*u+f*f>90)continue;let d=Ft(h.h)*s,x=Bt(h.h)*s,m=il(a.x-o,a.z-l,a.x+o,a.z+l,h.x-d,h.z-x,h.x+d,h.z+x),p=m[0]-sr*2;if(p>0)continue;let g=m[1],y=m[2],S=-p,_=(a.me,.5);a.x-=g*S*_,a.z-=y*S*_,h.x+=g*S*(1-_),h.z+=y*S*(1-_);let w=[Ft(a.h)*a.v+a.bx,Bt(a.h)*a.v+a.bz],M=[Ft(h.h)*h.v+h.bx,Bt(h.h)*h.v+h.bz],v=(w[0]-M[0])*g+(w[1]-M[1])*y;if(v>0){let R=v*.62;a.bx-=g*R,a.bz-=y*R,h.bx+=g*R,h.bz+=y*R;let A=Math.abs(g*Ft(a.h)+y*Bt(a.h)),L=Math.abs(g*Ft(h.h)+y*Bt(h.h));a.v*=1-tt(v*.05,0,.3)*(.35+A),h.v*=1-tt(v*.05,0,.3)*(.35+L);let C=(m[3]-.5)*2,P=(m[4]-.5)*2,z=tt(v*.05,0,.3);a.w+=z*C*Math.sign(g*Math.cos(a.h)+y*Math.sin(a.h)||1)*-1,h.w+=z*P*Math.sign(g*Math.cos(h.h)+y*Math.sin(h.h)||1)}let b=n*64+c;(this.cool.get(b)||-9)<i-2.2&&(this.cool.set(b,i),this.say("bump",{a,b:h,f:Math.max(0,v),x:(a.x+h.x)/2,z:(a.z+h.z)/2}),this.touch(a,h))}for(let c of this.obst){let h=c.x-a.x,u=c.z-a.z;if(h*h+u*u>40)continue;let f=c.k==="kerulo"?.95:.55,d=tt((h*Ft(a.h)+u*Bt(a.h))/s,-1,1),x=a.x+o*d,m=a.z+l*d,p=c.x-x,g=c.z-m,y=Zt(p,g)||.01,S=y-sr-f;if(S>0)continue;p/=y,g/=y,c.x+=p*-S,c.z+=g*-S;let _=Ft(a.h)*a.v*p+Bt(a.h)*a.v*g;_>0&&(c.vx+=p*_*.7,c.vz+=g*_*.7,a.v*=1-tt(_*.035,0,.16)),c.hit<=0&&(this.say("markHit",{b:a,m:c}),this.lv==="v"&&i>0&&!a.fin&&(a.mkT||-9)<i-5&&(a.mkT=i,this.foul(a,null,31,"jel"))),c.hit=2.4}for(let c of this.cb){let h=Ft(c.h)*c.L,u=Bt(c.h)*c.L,f=c.x-a.x,d=c.z-a.z;if(f*f+d*d<200){let x=il(a.x-o,a.z-l,a.x+o,a.z+l,c.x-h,c.z-u,c.x+h,c.z+u),m=x[0]-sr-c.r;if(m<0){a.x+=x[1]*m,a.z+=x[2]*m;let p=Ft(a.h)*a.v*x[1]+Bt(a.h)*a.v*x[2];p>0&&(a.bx-=x[1]*p*.8,a.bz-=x[2]*p*.8,a.v*=1-tt(p*.05,0,.3)),(a.rcT||-9)<i-4&&(a.rcT=i,this.say("rcHit",{b:a,f:p}),this.lv==="v"&&i>0&&!a.fin&&this.foul(a,null,31,"zsuri"))}}}}}}overlap(t,e){let i=(e.x-t.x)*Ft(t.h)+(e.z-t.z)*Bt(t.h),s=(t.x-e.x)*Ft(e.h)+(t.z-e.z)*Bt(e.h);return Math.abs(i)<cl&&Math.abs(s)<cl?0:i<0?-1:1}role(t,e){if(!!t.fin!=!!e.fin)return t.fin?[t,23]:[e,23];if(!!t.spin!=!!e.spin)return t.spin?[t,21]:[e,21];if(this.t>0&&!!t.ocs!=!!e.ocs)return t.ocs?[t,21]:[e,21];if(!!t.tacking!=!!e.tacking)return t.tacking?[t,13]:[e,13];let i=this.zone.get(t.i<e.i?t.i*64+e.i:e.i*64+t.i);if(i)return[this.boats[i.g],18];let s=t.side,n=e.side;if(s!==n)return s<0?[t,10]:[e,10];let a=this.overlap(t,e);if(a===0){let o=Ft(this.W.dir),l=Bt(this.W.dir);return(t.x-e.x)*o+(t.z-e.z)*l>0?[t,11]:[e,11]}return a<0?[e,12]:[t,12]}zones(){let t=this.boats,e=this.C;for(let i=0;i<t.length;i++)for(let s=i+1;s<t.length;s++){let n=t[i],a=t[s],o=i*64+s,l=this.zone.get(o);if(l){let x=t[l.i],m=l.q;(x.leg!==l.leg||x.fin||Zt(x.x-m.x,x.z-m.z)>ch+6)&&this.zone.delete(o);continue}if(n.leg!==a.leg||!n.started||!a.started||n.fin||a.fin)continue;let c=e.route[n.leg];if(!c||!c.m)continue;let h=Zt(n.x-c.x,n.z-c.z),u=Zt(a.x-c.x,a.z-c.z);if(Math.min(h,u)>ch||Math.max(h,u)>ch+14||c.twa<48*ut&&n.side!==a.side)continue;let f=this.overlap(n,a),d=f===0?h<u?n:a:f<0?n:a;this.zone.set(o,{i:d.i,g:d===n?a.i:n.i,leg:n.leg,q:c})}}touch(t,e){if(this.lv!=="v"||this.t<0&&this.t<-1||t.fin&&e.fin)return;let[i,s]=this.role(t,e),n=i===t?e:t,a=te(n.h-this.hOld(n,1.3)),o=te(Ie(i.x-n.x,i.z-n.z)-this.hOld(n,1.3));if(s!==13&&s!==21&&Math.abs(a)>26*ut&&a*o>0){this.t-Math.max(n.tackT,n.gybeT)<2.2?this.foul(n,i,15,"hely"):this.foul(n,i,16,"irany");return}this.foul(i,n,s,"ütközés")}foul(t,e,i,s){let n=this.t;if(this.lv!=="v"||t.fin||(t.foulT||-9)>n-6.5||i===31&&(t.pen>0||t.spin||(t.penEnd||-9)>n-4))return;t.foulT=n,t.pen++;let a={t:n,rule:i,why:s,vic:e,off:t,side:t.side,vside:e?e.side:0};t.pens.push(a),t.ai.penAt=n+1.6+this.r()*2,this.say("foul",a)}rules(t){if(this._rz=(this._rz||0)-t,this._rz>0)return;this._rz=.12,this.zones();let e=this.boats,i=this.t;for(let s=0;s<e.length;s++)for(let n=s+1;n<e.length;n++){let a=e[s],o=e[n];if(a.fin||o.fin)continue;let l=o.x-a.x,c=o.z-a.z,h=Zt(l,c);if(h>52)continue;let[u,f]=this.role(a,o),d=u===a?o:a,x=this.cpa(u,d),m=4096+s*64+n;x.t>.2&&x.t<5.2&&x.d<2.6&&(u.me||d.me)&&(this.cool.get(m)||-9)<i-7&&(this.cool.set(m,i),this.say("hail",{from:d,to:u,rule:f,eta:x.t})),this.lv==="v"&&i>0&&!d.me&&d.ai.evade===u&&d.ai.evT>.45&&x.t<1.9&&x.d<.7&&h<13&&(d.ai.evT=0,(u.me||this.r()<.07)&&this.foul(u,d,f,"kitérés"))}}cpa(t,e){let i=Ft(e.h)*e.v-Ft(t.h)*t.v,s=Bt(e.h)*e.v-Bt(t.h)*t.v,n=e.x-t.x,a=e.z-t.z,o=i*i+s*s,l=o>.02?tt(-(n*i+a*s)/o,0,9):0,c=cl/2-sr,h=n+i*l,u=a+s*l,f=il(-Ft(t.h)*c,-Bt(t.h)*c,Ft(t.h)*c,Bt(t.h)*c,h-Ft(e.h)*c,u-Bt(e.h)*c,h+Ft(e.h)*c,u+Bt(e.h)*c);return{t:l,d:f[0]-sr*2}}nav(t){let e=this.C,i=this.t,s,n,a=null;if(t.started){a=e.route[Math.min(t.leg,e.route.length-1)];let c=lh(this,t,a,5.5);if(s=c.x,n=c.z,c.h!=null)return{q:a,x:s,z:n,h:t.h,brg:c.h,rec:zf(this,t,c.h),d:Zt(a.x-t.x,a.z-t.z),arc:!0}}else{let c=e.start;if(t.ocs){let h=tt(((t.x-c.a.x)*(c.b.x-c.a.x)+(t.z-c.a.z)*(c.b.z-c.a.z))/(e.L*e.L),.1,.9);s=Y(c.a.x,c.b.x,h)-c.dx*14,n=Y(c.a.z,c.b.z,h)-c.dz*14}else{let h=tt(((t.x-c.a.x)*(c.b.x-c.a.x)+(t.z-c.a.z)*(c.b.z-c.a.z))/(e.L*e.L),.12,.88);s=Y(c.a.x,c.b.x,h),n=Y(c.a.z,c.b.z,h)}}let o=Ie(s-t.x,n-t.z),l=Zt(s-t.x,n-t.z);return{q:a,x:s,z:n,brg:o,rec:zf(this,t,o),d:l}}finishAll(t){let e=0,i=this.me;for(i&&!i.fin&&(i.dnf=!0,i.fin=99,i.finT=this.t,i.gone=!0,i.pl=this.boats.length);!this.over&&e<(t||420)*20&&(this.step(1/20,null),e++,!(i&&i.dnf&&this.nf>=this.boats.length-1||this.first&&this.t>this.first+420)););if(!this.over){for(let s of this.ord)s.fin||(s.fin=++this.nf,s.finT=this.t,s.dnf=!0,s.pl=s.fin);this.over=!0}i&&i.dnf&&(i.fin=i.pl=this.boats.length)}};function uv(r,t){let e=r.C.route[t.leg],i=r.C.route[t.leg+1];return e?(e.twaN==null&&(e.twaN=i?i.twa:0),e):null}function lh(r,t,e,i){if(e.fin){let f=r.C.finish,d=f.b.x-f.a.x,x=f.b.z-f.a.z,m=tt(((t.x-f.a.x)*d+(t.z-f.a.z)*x)/(d*d+x*x),.16,.84),p=(t.x-f.a.x)*f.dx+(t.z-f.a.z)*f.dz>0,g=f.a.x+d*m,y=f.a.z+x*m;if(p){let S=m<.5?-1:1,_=S<0?f.a:f.b,w=Zt(d,x);return{x:_.x+d/w*S*9-f.dx*16,z:_.z+x/w*S*9-f.dz*16}}return{x:g+f.dx*10,z:y+f.dz*10}}if(e.gate){let[f,d]=e.gate,x=t.ai.gate==null?.5:t.ai.gate;return(t.x-e.x)*e.d1[0]+(t.z-e.z)*e.d1[1]>1?{x:f.x-e.d1[0]*20-(d.x-f.x)*.5,z:f.z-e.d1[1]*20-(d.z-f.z)*.5}:{x:Y(f.x,d.x,x)+e.d1[0]*8,z:Y(f.z,d.z,x)+e.d1[1]*8}}let s=e.x-t.x,n=e.z-t.z,a=Zt(s,n),o=Ie(s,n),l=e.s,c=-(s*e.d1[0]+n*e.d1[1]),h=-s*e.n1[0]+-n*e.n1[1];if(t.st===0&&c>0&&h<0)return{x:e.x-e.d1[0]*14+e.n1[0]*12,z:e.z-e.d1[1]*14+e.n1[1]*12,back:!0};if(t.st===1&&a>i*1.7){let f=Ie(-s,-n)-l*65*ut;return{x:e.x+Ft(f)*i,z:e.z+Bt(f)*i}}if(t.st===1||a<i*1.45){let f=l*-n/a,d=l*s/a,x=Ie(f,d);if(x+=-l*tt((a-i)*.13,-.75,.95),t.st===0&&a>i){let m=o+l*Math.asin(tt(i/a,0,1));x=m+te(x-m)*.45}return{x:e.x,z:e.z,h:x,arc:!0}}let u=o+l*Math.asin(tt(i/a,0,1));return{x:t.x+Ft(u)*a,z:t.z+Bt(u)*a}}function zf(r,t,e){let i=te(e-t.twd);if(Math.abs(i)<ye){let n=t.twa>=0?-1:1,a=Math.abs(i)<14*ut?n:i>=0?1:-1;return t.twd+a*ye}return e}var ul=[{n:"Zephyr",k:"Kapitány",hull:"#f6f7f8",s1:"#12295c",s2:"#d3202c",main:"#c8141f",mb:"#ffffff",jib:"#f7f7f4",spin:["#ffffff","#d3202c","#12295c"],num:"HUN 27",c:"#ff4a3d"},{n:"Kék Fecske",k:"Nóra",hull:"#1a4d9c",s1:"#ffffff",s2:"#7fc4ff",main:"#f6f7f9",mb:"#1a4d9c",jib:"#f4f5f7",spin:["#1f63c4","#ffffff","#7fc4ff"],num:"HUN 7",c:"#3f8cff"},{n:"Sárga Szél",k:"Bence",hull:"#f7c326",s1:"#1c1c1c",s2:"#ffffff",main:"#fbfaf4",mb:"#f2b21e",jib:"#f8f7f0",spin:["#f8c21c","#1c1c1c","#ffffff"],num:"HUN 21",c:"#ffd21f"},{n:"Smaragd",k:"Luca",hull:"#0f6b45",s1:"#f3d36b",s2:"#ffffff",main:"#f5f7f4",mb:"#0f7a4e",jib:"#f4f6f3",spin:["#17935c","#fff3a0","#0c5a39"],num:"HUN 3",c:"#35c97e"},{n:"Narancs Villám",k:"Áron",hull:"#f5f5f3",s1:"#f07a1a",s2:"#2a2a2a",main:"#faf8f5",mb:"#f07a1a",jib:"#f6f4f0",spin:["#f58220","#ffffff","#ffb65c"],num:"HUN 44",c:"#ff9130"},{n:"Lila Köd",k:"Zsófi",hull:"#5b2d91",s1:"#ffffff",s2:"#d9b3ff",main:"#f7f5fa",mb:"#6c37ab",jib:"#f5f3f8",spin:["#7a3fb8","#f3d9ff","#4d2180"],num:"HUN 12",c:"#b07aff"},{n:"Türkiz Hullám",k:"Máté",hull:"#e9f6f6",s1:"#0fa3a3",s2:"#0b4f6c",main:"#f6faf9",mb:"#11a7a7",jib:"#f3f8f7",spin:["#12b5b0","#ffffff","#0b4f6c"],num:"HUN 58",c:"#24d4cf"},{n:"Fekete Gyöngy",k:"Réka",hull:"#17191d",s1:"#c9a24a",s2:"#c9a24a",main:"#3a3d43",mb:"#d9b45c",jib:"#4a4d54",spin:["#1b1d22","#d9b45c","#3a3d43"],num:"HUN 13",c:"#d9b45c"},{n:"Rózsaszín Flamingó",k:"Dóri",hull:"#fdf3f6",s1:"#ff5c9a",s2:"#ffc2d9",main:"#fdf6f8",mb:"#ff5c9a",jib:"#faf3f6",spin:["#ff5c9a","#ffffff","#ffb3d0"],num:"HUN 88",c:"#ff7db0"},{n:"Viharmadár",k:"Gergő",hull:"#5d6a78",s1:"#d7263d",s2:"#ffffff",main:"#e9ecef",mb:"#5d6a78",jib:"#e6e9ec",spin:["#6b7a8a","#d7263d","#dfe5ea"],num:"HUN 99",c:"#a9bccf"},{n:"Nádirigó",k:"Panna",hull:"#f4efe2",s1:"#7a5230",s2:"#3f7d3a",main:"#f6f1e4",mb:"#8a5a32",jib:"#f3eee1",spin:["#4c8f45","#f4e3b2","#8a5a32"],num:"HUN 5",c:"#b98a55"},{n:"Ezüst Hal",k:"Ádám",hull:"#c9d1d8",s1:"#0a6fb5",s2:"#0a2f55",main:"#f1f4f6",mb:"#0a6fb5",jib:"#eef1f3",spin:["#b9c6d1","#0a6fb5","#ffffff"],num:"HUN 32",c:"#cfe0ee"},{n:"Aranyhíd",k:"Levente",hull:"#0b2347",s1:"#ffcf5c",s2:"#ff8a3d",main:"#f8f5ec",mb:"#ffb52e",jib:"#f6f3ea",spin:["#ffcf5c","#ff7a3d","#0b2347"],num:"HUN 61",c:"#ffbf47"},{n:"Kormorán",k:"Hanna",hull:"#24424a",s1:"#e8f1f2",s2:"#ff6b35",main:"#eef3f3",mb:"#24424a",jib:"#ebf0f0",spin:["#2d5761","#ff6b35","#e8f1f2"],num:"HUN 17",c:"#5fa8b8"},{n:"Cseresznye",k:"Soma",hull:"#9e1235",s1:"#ffffff",s2:"#ffb3c1",main:"#fbf5f6",mb:"#9e1235",jib:"#f8f2f3",spin:["#b5123c","#ffffff","#ff8fa3"],num:"HUN 70",c:"#e0406a"},{n:"Zöld Sárkány",k:"Vera",hull:"#7cb518",s1:"#1f3d0c",s2:"#ffffff",main:"#f8faf3",mb:"#7cb518",jib:"#f5f7f0",spin:["#8ac926","#1f3d0c","#eaffc2"],num:"HUN 24",c:"#a4e02f"}];var Hi=`
#ifndef PI
#define PI 3.14159265
#endif
float sat(float x){return clamp(x,0.,1.);} vec3 sat3(vec3 x){return clamp(x,0.,1.);}
float hash12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 eqUV(vec3 d){return vec2(atan(d.x,-d.z)/(2.*PI)+.5,.5+asin(clamp(d.y,-1.,1.))/PI);}
`,fh=`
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
`;var fv=r=>[1,3,5].map(t=>{let e=parseInt(r.slice(t,t+2),16)/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}),fl=[[0,"#050d24","#0a1a42","#15305f","#15305f","#a9c0ff",.25,"#1c3060","#132a55",0,1,"#101b38"],[4.4,"#040a1e","#0a1838","#1a2f5c","#23305c","#9db8ff",.13,"#152649","#14274e",.1,1,"#0e1830"],[5.1,"#14264f","#3c4f80","#c98a7c","#ff9a5c","#ffb48a",.1,"#4a5a86","#8a7f98",.75,.55,"#4c4c62"],[5.7,"#2c5290","#7e9cc4","#ffc49a","#ffa055","#ffa868",.95,"#7f95bd","#d9b6a4",1,.1,"#d8a68c"],[6.6,"#2f69ae","#86b3dc","#ffdcb4","#ffc887","#ffce98",2.1,"#93b2da","#e2cfbc",.8,0,"#f4d0ab"],[8.2,"#2a6fc0","#76b0e6","#d8e9f2","#fff0d2","#ffe9cf",2.8,"#9cc0ea","#cfe1ee",.4,0,"#fbeedd"],[11,"#1f66bd","#5ea3e4","#c2e0f4","#fffaf0","#fff5e8",3.25,"#9fc6f0","#c6def0",.22,0,"#ffffff"],[15,"#2167bb","#64a6e4","#c9e2f2","#fff4dc","#fff0dc",3.1,"#9fc4ec","#cbdfec",.3,0,"#fffaf0"],[17,"#2667b2","#78abdc","#f0dcb8","#ffdc9c","#ffdca4",2.7,"#9ab4d8","#dfd2bc",.6,0,"#ffe6bd"],[18.4,"#2c5c9f","#86a2c8","#ffc882","#ffae52","#ffbc6a",2.1,"#8f9fc2","#e6bd92",1,0,"#ffc27c"],[19.3,"#2a4d8e","#7f8bb4","#eda27c","#ff7a34","#ff8e48",1.15,"#7e88ad","#cf9d8a",1.15,.1,"#e88a58"],[19.9,"#1d3a74","#566293","#c07f78","#ff6a3c","#ff8a5e",.32,"#5c6995","#8f7488",1,.46,"#7a6070"],[20.5,"#122a5c","#2f4680","#66608f","#c06a72","#9fb2ee",.16,"#3d4f86","#47507c",.5,.82,"#343d60"],[21.3,"#091a40","#152b61","#2a4380","#33457f","#a9c0ff",.24,"#263c6e","#22396c",.08,1,"#18264a"],[24,"#050d24","#0a1a42","#15305f","#15305f","#a9c0ff",.25,"#1c3060","#132a55",0,1,"#101b38"]].map(r=>r.map(t=>typeof t=="string"?fv(t):t)),kf=5.45,dv=19.75;function Bf(r,t,e){r=(r%24+24)%24;let i=1;for(;i<fl.length-1&&fl[i][0]<r;)i++;let s=fl[i-1],n=fl[i],a=tt((r-s[0])/(n[0]-s[0]),0,1),o=a*a*(3-2*a),l=v=>s[v].map((b,R)=>Y(b,n[v][R],o)),c=v=>Y(s[v],n[v],o),h=e||{};h.hr=r,h.zen=l(1),h.mid=l(2),h.hor=l(3),h.glow=l(4),h.sun=l(5),h.sunI=c(6),h.amb=l(7),h.fog=l(8),h.glowI=c(9),h.night=c(10),h.land=l(11);let u=(r-kf)/(dv-kf),f=u>=0&&u<=1?58*Math.sin(Math.PI*u):u<0?u*90:(1-u)*90,d=Y(66,299,u);h.sunEl=f,h.sunAz=d,h.day=jt(-2,6,f);let x=tt(f,-12,90)*ut,m=d*ut;h.sunDir=[Math.cos(x)*Math.sin(m),Math.sin(x),-Math.cos(x)*Math.cos(m)];let p=r<12?r+24:r,g=(p-19)/11,y=14+34*Math.sin(Math.PI*tt(g,.06,.94)),S=Y(-38,96,g);h.moonDir=[Math.cos(y*ut)*Math.sin(S*ut),Math.sin(y*ut),-Math.cos(y*ut)*Math.cos(S*ut)];let _=h.night>.7||f<-1.5;h.key=_?h.moonDir:[h.sunDir[0],Math.max(h.sunDir[1],.045),h.sunDir[2]];{let v=Math.hypot(...h.key);h.key=h.key.map(b=>b/v)}h.isMoon=_;let w=Of[t]||Of.fatyol;h.cover=w.cover,h.dark=w.dark,h.soft=w.soft,h.stretch=w.st,h.cscale=w.sc,h.haze=w.haze,h.sunI*=w.sun;let M=w.dark;if(M){let v=[.33,.38,.45],b=R=>R[0]*.3+R[1]*.55+R[2]*.15;for(let R of["zen","mid","hor","amb","fog"]){let A=b(h[R]);h[R]=h[R].map((L,C)=>Y(L,A*v[C]*2.1,M*.62)*(1-M*.36))}h.land=h.land.map(R=>R*(1-M*.33))}return h}var Of={gomoly:{cover:.47,soft:.2,st:1,sc:1,dark:0,haze:.3,sun:1},fatyol:{cover:.4,soft:.5,st:2.6,sc:.8,dark:0,haze:.35,sun:1},este:{cover:.46,soft:.4,st:2.3,sc:1.1,dark:0,haze:.4,sun:1},para:{cover:.33,soft:.55,st:2,sc:.8,dark:0,haze:1,sun:.85},zapor:{cover:.62,soft:.24,st:1.1,sc:.9,dark:.34,haze:.42,sun:.92},vihar:{cover:.84,soft:.32,st:1.3,sc:.85,dark:.85,haze:.5,sun:.55},csillag:{cover:.3,soft:.42,st:1.7,sc:1,dark:0,haze:.25,sun:1}};var dh="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",ph=class{constructor(){this.cam=new Cn(-1,1,1,-1,0,1),this.sc=new Gn,this.q=new pe(new wi(2,2),null),this.q.frustumCulled=!1,this.sc.add(this.q)}run(t,e,i){let s=t.getRenderTarget();this.q.material=e,t.setRenderTarget(i),t.render(this.sc,this.cam),t.setRenderTarget(s)}},Dn=new ph;function Hf(r){let e=new Ue(512,512,{wrapS:Fi,wrapT:Fi,minFilter:ri,magFilter:Le,generateMipmaps:!0,depthBuffer:!1}),i=new ve({vertexShader:dh,fragmentShader:`varying vec2 vUv; ${Hi}
    float vn(vec2 p,float per,float s){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 a=mod(i,per),b=mod(i+1.,per);return mix(mix(hash12(a+s),hash12(vec2(b.x,a.y)+s),f.x),mix(hash12(vec2(a.x,b.y)+s),hash12(b+s),f.x),f.y);}
    float fb(vec2 u,float b,float s){float v=0.,a=.5,t=0.;for(int i=0;i<4;i++){v+=a*vn(u*b,b,s+float(i)*13.7);t+=a;a*=.52;b*=2.;}return v/t;}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));d=min(d,length(g+o-f));}return d;}
    void main(){vec2 u=vUv;float bil=1.-abs(fb(u,6.,3.)*2.-1.);float w=1.-wor(u,9.,7.)*.95;gl_FragColor=vec4(mix(fb(u,4.,1.),sat(fb(u,4.,1.)*.62+w*.38),.55),fb(u,8.,21.)*.7+bil*.3,fb(u,12.,33.),fb(u,24.,55.));}`});Dn.run(r,i,e),i.dispose();let s=512,n=new Ue(s,s,{wrapS:Fi,wrapT:Fi,minFilter:ri,magFilter:Le,generateMipmaps:!0,depthBuffer:!1,anisotropy:8}),a=[],o=1,l=()=>(o=o*16807%2147483647)/2147483647;for(let h=0;h<52;h++){let u=2+Math.pow(l(),1.5)*34,f=(l()+l()+l()-1.5)*1.05,d=Math.round(u*Math.cos(f))||1,x=Math.round(u*Math.sin(f)),m=Math.hypot(d,x);a.push(new he(d,x,l()*6.283,Math.pow(m,-1.32)))}let c=new ve({uniforms:{w:{value:a}},vertexShader:dh,fragmentShader:`varying vec2 vUv; uniform vec4 w[52]; ${Hi}
    float wor(vec2 u,float n,float s){vec2 p=u*n,i=floor(p),f=fract(p);float d=9.,e=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,n);vec2 o=vec2(hash12(c+s),hash12(c+s+41.7));float l=length(g+o-f);if(l<d){e=d;d=l;}else e=min(e,l);}return e-d;}
    void main(){vec2 u=vUv;vec2 sl=vec2(0.);float h=0.;for(int i=0;i<52;i++){float p=6.2831853*(w[i].x*u.x+w[i].y*u.y)+w[i].z;float c=cos(p);h+=w[i].w*sin(p);sl+=w[i].w*w[i].xy*c;}
      float foam=smoothstep(.0,.34,wor(u+h*.004,17.,3.))*.0+ (1.-smoothstep(.02,.20,wor(u+vec2(h*.006),15.,3.)))*.62+(1.-smoothstep(.02,.24,wor(u*1.+.31,34.,9.)))*.42;
      gl_FragColor=vec4(sl*.085+.5,h*.12+.5,sat(foam));}`});return Dn.run(r,c,n),c.dispose(),{noise:e.texture,rip:n.texture,free(){e.dispose(),n.dispose()}}}var dl=class{constructor(t,e){this.gl=t;let i=()=>new F;this.st={},this.u={uZen:{value:i()},uMid:{value:i()},uHor:{value:i()},uGlow:{value:i()},uSunC:{value:i()},uSunD:{value:i()},uMoonD:{value:i()},uFog:{value:i()},uGlowI:{value:0},uSunI:{value:0},uNight:{value:0},uDay:{value:1},uT:{value:0},uCover:{value:.4},uSoft:{value:.3},uStretch:{value:1},uCScale:{value:1},uDark:{value:0},uHaze:{value:0},uCOff:{value:new Dt},uNoise:{value:e.noise}},this.dome=new pe(new Er(1,48,24),new ve({uniforms:this.u,side:si,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD; ${Hi}${fh} void main(){vec3 d=normalize(vD);vec3 c=skyFull(d,1.);c+=(hash12(gl_FragCoord.xy)-.5)*.0035;gl_FragColor=vec4(max(c,0.),1.);}`})),this.dome.renderOrder=-100,this.dome.frustumCulled=!1,this.eq=new Ue(512,256,{type:ii,wrapS:Fi,minFilter:ri,magFilter:Le,generateMipmaps:!0,depthBuffer:!1}),this.eq.texture.mapping=ms,this.eu={...this.u,uL:{value:null},uLN:{value:null},uLK:{value:new he},uWat:{value:i()}},this.em=new ve({uniforms:this.eu,vertexShader:dh,fragmentShader:`varying vec2 vUv; uniform vec3 uWat; ${Hi}${fh} void main(){float a=(vUv.x-.5)*2.*PI,e=(vUv.y-.5)*PI;vec3 d=vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));vec3 c=d.y>0.?skyFull(d,0.):mix(skyBase(vec3(d.x,.01,d.z)),uWat,smoothstep(0.,-.06,d.y)); if(d.y>0.)c+=uSunC*uSunI*pow(max(dot(d,uSunD),0.),220.)*3.*uDay*(1.-uDark);gl_FragColor=vec4(c,1.);}`}),this.pm=new Zs(t),this.envRT=null}set(t,e,i){let s=Bf(t,e,this.st),n=this.u,a=(o,l)=>n[o].value.set(l[0],l[1],l[2]);return a("uZen",s.zen),a("uMid",s.mid),a("uHor",s.hor),a("uGlow",s.glow),a("uSunC",s.sun),a("uSunD",s.sunDir),a("uMoonD",s.moonDir),a("uFog",s.fog),n.uGlowI.value=s.glowI,n.uSunI.value=s.sunI,n.uNight.value=s.night,n.uDay.value=s.day,n.uT.value=i,n.uCover.value=s.cover,n.uSoft.value=s.soft,n.uStretch.value=s.stretch,n.uCScale.value=s.cscale,n.uDark.value=s.dark,n.uHaze.value=s.haze,n.uCOff.value.set(i*.0011,i*6e-4),s}bake(t){if(Dn.run(this.gl,this.em,this.eq),t){let e=this.pm.fromEquirectangular(this.eq.texture,this.envRT||void 0);this.envRT=e}}free(){this.eq.dispose(),this.pm.dispose(),this.envRT&&this.envRT.dispose(),this.dome.geometry.dispose(),this.dome.material.dispose(),this.em.dispose()}};var Vf=1650,Gf=1900,pv="varying vec2 vUv; varying vec3 vW; void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",mv=`varying vec2 vUv; varying vec3 vW; uniform sampler2D tD,tN; uniform vec3 uLand,uFog,uAmb,uNightC,uSunC,uTintP; uniform float uNight,uHazeK,uLamp,uFar,uT,uSat,uV0; ${Hi}
void main(){ vec2 q=vUv; float ea=1.; if(uFar<.5){ /* a kép két széle felé a dombok lankásan lefutnak */ float m=min(q.x,1.-q.x); float sc=mix(.20,1.,smoothstep(0.,.15,m)); q.y=uV0+(q.y-uV0)/sc; if(q.y>1.) discard; ea=smoothstep(0.,.018,m); } vec4 d=textureGrad(tD,q,dFdx(vUv),dFdy(vUv)); d.a*=ea; if(d.a<.02) discard; vec4 n=textureGrad(tN,q,dFdx(vUv),dFdy(vUv)); vec3 a=d.rgb; float l=dot(a,vec3(.3,.55,.15)); a=mix(vec3(l),a,uSat);
  vec3 day=a*uLand; float nl=dot(n.rgb,vec3(.3,.55,.15)); float lit=smoothstep(.045,.30,nl)*smoothstep(-.02,.10,n.r-n.b*.55); vec3 ng=n.rgb*mix(vec3(.30,.38,.62),vec3(1.28,1.02,.80),lit)*uLamp;
  vec3 c=day*(1.-.93*uNight)*mix(1.,.55,uNight)+ng*smoothstep(.12,.9,uNight);
  float h=uHazeK*(uFar>.5?1.:.55); c=mix(c,uFog,h*mix(1.,.45,lit*uNight)); gl_FragColor=vec4(c,d.a); }`;function Wf(r,t,e,i,s,n){let a=[],o=[],l=[];for(let h=0;h<=s;h++){let u=h/s,f=t+(e-t)*u,d=Math.sin(f)*r,x=-Math.cos(f)*r;if(a.push(d,n,x,d,n+i,x),o.push(u,0,u,1),h<s){let m=h*2;l.push(m,m+2,m+1,m+1,m+2,m+3)}}let c=new Fe;return c.setAttribute("position",new ce(a,3)),c.setAttribute("uv",new ce(o,2)),c.setIndex(l),c}var pl=class{constructor(){this.g=new ei;let t=()=>({value:new F(1,1,1)});this.u={uLand:t(),uFog:t(),uAmb:t(),uNightC:t(),uSunC:t(),uTintP:t(),uNight:{value:0},uHazeK:{value:.2},uLamp:{value:1},uT:{value:0},uSat:{value:1}};let e=i=>new ve({uniforms:{...this.u,tD:{value:null},tN:{value:null},uFar:{value:i},uV0:{value:0}},vertexShader:pv,fragmentShader:mv,transparent:!0,depthWrite:!1,side:De});this.mh=e(0),this.mf=e(1),this.hero=null,this.far=[]}setHero(t,e,i){this.hero&&(this.g.remove(this.hero),this.hero.geometry.dispose());let s=(i||76)*ut,n=Vf*s/t.w;this.hero=new pe(Wf(Vf,e-s/2,e+s/2,t.h*n,48,-(t.h-t.b)*n-.5),this.mh),this.mh.uniforms.tD.value=t.day,this.mh.uniforms.tN.value=t.night||t.day,this.mh.uniforms.uV0.value=1-t.b/t.h,this.hero.renderOrder=-40,this.hero.frustumCulled=!1,this.g.add(this.hero),this.top=t.h*n}setFar(t,e){this.far.forEach(a=>{this.g.remove(a),a.geometry.dispose()}),this.far=[],this.mf.uniforms.tD.value=t.day,this.mf.uniforms.tN.value=t.night||t.day;let i=e.length*2,s=2*Math.PI/i,n=Gf*s/t.w;for(let a=0;a<i;a++){let o=e[a%e.length],l=Wf(Gf,a*s,(a+1)*s,o.h*n,14,-.5),c=l.attributes.uv,h=a>=e.length;for(let f=0;f<c.count;f++){let d=c.getX(f);c.setXY(f,h?1-d:d,1-(o.y+o.h*(1-c.getY(f)))/t.h)}let u=new pe(l,this.mf);u.renderOrder=-50,u.frustumCulled=!1,this.g.add(u),this.far.push(u)}}set(t){let e=this.u,i=(s,n)=>e[s].value.set(n[0],n[1],n[2]);i("uLand",t.land),i("uFog",t.fog),i("uAmb",t.amb),e.uNight.value=t.night,e.uHazeK.value=.1+t.haze*.34,e.uLamp.value=1}free(){this.g.traverse(t=>t.geometry&&t.geometry.dispose()),this.mh.dispose(),this.mf.dispose()}};var zn=7,ml=class{constructor(t,e,i){this.w=[];let s=this.u={uWA:{value:Array.from({length:zn},()=>new he)},uWB:{value:Array.from({length:zn},()=>new he)},uO:{value:new Dt},uTm:{value:0},uRip:{value:t.rip},uNoise:{value:t.noise},uEnv:{value:e.eq.texture},uRefl:{value:null},uReflM:{value:new Yt},uReflK:{value:1},uWake:{value:null},uWakeR:{value:new he(0,0,1,1)},uGust:{value:null},uGustR:{value:new he(0,0,1,1)},uWind:{value:new Dt(1,0)},uKn:{value:10},uLite:{value:i.lite?1:0},uDeep:{value:new F(.006,.07,.088)},uScat:{value:new F(.03,.215,.205)},uAmb:e.u.uMid,uZen:e.u.uZen,uHor:e.u.uHor,uFog:e.u.uFog,uKey:{value:new F(0,1,0)},uKeyC:{value:new F(1,1,1)},uNight:e.u.uNight,uHaze:e.u.uHaze,uDark:e.u.uDark,uLum:{value:1},uGustV:{value:1}},n=i.lite?96:170,a=i.lite?128:224,o=[],l=[],c=f=>{let d=f/n;return f===0?0:.35*f+2600*Math.pow(d,5.2)};for(let f=0;f<=n;f++)for(let d=0;d<a;d++){let x=(d+f%2*.5)/a*me,m=c(f);o.push(Math.sin(x)*m,0,Math.cos(x)*m)}for(let f=0;f<n;f++)for(let d=0;d<a;d++){let x=f*a+d,m=f*a+(d+1)%a,p=x+a,g=m+a;f%2?l.push(x,p,g,x,g,m):l.push(x,p,m,m,p,g)}let h=new Fe;h.setAttribute("position",new ce(o,3)),h.setIndex(l);let u=!!i.shadow;this.m=new ve({uniforms:u?Object.assign(Xo.clone(yt.lights),s):s,lights:u,defines:u?{VIZARNYEK:1}:{},vertexShader:`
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
        gl_FragColor=vec4(max(c,0.)*uLum,1.); }`}),this.mesh=new pe(h,this.m),this.mesh.receiveShadow=!!i.shadow,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.setWind(10,0)}setWind(t,e){this.kn=t;let i=tt((t-3)/20,0,1),s=Y(.1,.62,Math.pow(i,1.15)),n=Y(5,17,i),a=[1,.74,.55,.42,.31,.22,.16],o=[0,.32,-.38,.72,-.68,1.08,-1],l=0;for(let h of a)l+=h*h;let c=s/4*Math.SQRT2/Math.sqrt(l);a.forEach((h,u)=>{let f=n*Math.pow(.735,u),d=me/f,x=e+Math.PI+o[u]*.62,m=Ft(x),p=Bt(x),g=h*c*1;this.u.uWA.value[u].set(m,p,d,g),this.u.uWB.value[u].set(Math.sqrt(9.81*d)*.92,tt(.72/(d*Math.max(g,.001)*7),0,.9),u*2.13+1.1,0)}),this.u.uKn.value=t,this.u.uWind.value.set(-Ft(e),-Bt(e))}h(t,e,i,s){let n=0,a=0,o=0,l=this.u.uWA.value,c=this.u.uWB.value;for(let h=0;h<zn;h++){let u=l[h],f=u.z*(u.x*t+u.y*e)-c[h].x*i+c[h].z,d=Math.cos(f)*u.w*u.z;n+=u.w*Math.sin(f),a+=u.x*d,o+=u.y*d}return s&&(s.y=n,s.sx=a,s.sz=o),n}update(t,e,i,s){let n=this.u,a=1;if(n.uTm.value=t,n.uO.value.set(Math.round(e/a)*a,Math.round(i/a)*a),s){let o=s.st;n.uKey.value.set(o.key[0],o.key[1],o.key[2]);let l=o.sunI*(o.isMoon?.62:1);n.uKeyC.value.set(o.sun[0]*l,o.sun[1]*l,o.sun[2]*l)}}free(){this.mesh.geometry.dispose(),this.m.dispose()}};var gv="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",xv=[{sims:1,px:95e4,dpr:1,lite:1,msaa:0,refl:0,bloom:0,shadow:0,wake:512,near:3},{sims:3,px:15e5,dpr:1.5,lite:1,msaa:4,refl:.33,bloom:1,shadow:1024,wake:1024,near:5},{sims:8,px:25e5,dpr:1.75,lite:0,msaa:4,refl:.5,bloom:1,shadow:2048,wake:1024,near:9},{sims:16,px:33e5,dpr:2,lite:0,msaa:4,refl:.75,bloom:1,shadow:4096,wake:2048,near:16}],Yr=class{constructor(t,e){this.cv=t,this.qi=e;let i=this.Q=xv[e],s=this.gl=new Jo({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!0});if(s.autoClear=!1,s.outputColorSpace=cn,s.toneMapping=ki,s.info.autoReset=!1,s.shadowMap.enabled=!!i.shadow,s.shadowMap.type=us,this.sc=new Gn,this.cam=new di(50,1,.25,5200),this.tex=Hf(s),this.sky=new dl(s,this.tex),this.shore=new pl,this.water=new ml(this.tex,this.sky,i),this.sc.add(this.sky.dome,this.shore.g,this.water.mesh),this.sun=new Lr(16777215,1),this.hemi=new Pr(16777215,2245700,1),this.sc.add(this.sun,this.sun.target,this.hemi),i.shadow){let a=this.sun.shadow;this.sun.castShadow=!0,a.mapSize.set(i.shadow,i.shadow),a.bias=-6e-4,a.normalBias=.035;let o=a.camera;o.left=o.bottom=-22,o.right=o.top=22,o.near=1,o.far=140,a.radius=2.2}this.gN=96,this.gd=new Uint8Array(this.gN*this.gN*4).fill(128),this.gt=new Tn(this.gd,this.gN,this.gN,Ei),this.gt.minFilter=this.gt.magFilter=Le,this.gt.needsUpdate=!0,this.water.u.uGust.value=this.gt,this.gn=0,this.wk=new Ue(i.wake,i.wake,{type:ii,depthBuffer:!1,minFilter:ri,generateMipmaps:!0}),this.wsc=new Gn,this.wcam=new Cn(-1,1,1,-1,-50,50),this.water.u.uWake.value=this.wk.texture,this.wsize=240,this.rcam=new di,this.rt=null,this.w=this.h=0,this.t=0,this.exp=1,this.up=new F(0,1,0),this.hideRefl=[],this.sat=1.04;let n={vertexShader:gv,depthTest:!1,depthWrite:!1};this.mDown=new ve({...n,uniforms:{t:{value:null},px:{value:new Dt},th:{value:0}},fragmentShader:"varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float th;vec3 s(vec2 o){vec3 c=texture2D(t,vUv+o*px).rgb;return min(c,vec3(24.));}void main(){vec3 a=s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;if(th>0.){float l=max(a.r,max(a.g,a.b));a*=smoothstep(th,th*2.4,l);}gl_FragColor=vec4(a,1.);}"}),this.mUp=new ve({...n,uniforms:{t:{value:null},px:{value:new Dt},k:{value:1}},blending:ds,blendSrc:Ri,blendDst:Ri,transparent:!0,fragmentShader:"varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float w=(x==0?2.:1.)*(y==0?2.:1.)/16.;c+=texture2D(t,vUv+vec2(x,y)*px).rgb*w;}gl_FragColor=vec4(c*k,1.);}"}),this.mOut=new ve({...n,uniforms:{t:{value:null},b:{value:null},kb:{value:.07},ex:{value:1},satu:{value:1.04},vig:{value:.22},fl:{value:0},tint:{value:new F(1,1,1)}},fragmentShader:`varying vec2 vUv;uniform sampler2D t,b;uniform float kb,ex,satu,vig,fl;uniform vec3 tint;${Hi}
      vec3 film(vec3 c){ c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c; c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
      void main(){vec3 c=texture2D(t,vUv).rgb;c=mix(c,texture2D(b,vUv).rgb,kb);c*=ex*tint;vec2 q=vUv-.5;c*=1.-dot(q,q)*vig*1.6;c=mix(film(c),film(c*.86)*vec3(1.),0.);c+=fl;float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,satu),0.);c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));c+=(hash12(gl_FragCoord.xy+.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`})}size(t,e,i){let s=this.Q,n=i||Math.min(s.dpr,window.devicePixelRatio||1);if(t===this.w&&e===this.h&&n===this.d)return;this.w=t,this.h=e,this.d=n;let a=Math.max(2,Math.round(t*n)),o=Math.max(2,Math.round(e*n));if(this.gl.setPixelRatio(1),this.gl.setSize(a,o,!1),this.W=a,this.H=o,this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.freeRT(),this.rt=new Ue(a,o,{type:ii,samples:s.msaa,minFilter:Le,magFilter:Le}),s.refl&&(this.rr=new Ue(Math.max(2,Math.round(a*s.refl)),Math.max(2,Math.round(o*s.refl)),{type:ii,minFilter:Le})),this.water.u.uRefl.value=this.rr?this.rr.texture:null,this.water.u.uReflK.value=this.rr?1:0,this.bl=[],s.bloom){let l=a>>1,c=o>>1;for(let h=0;h<6&&l>6&&c>6;h++)this.bl.push(new Ue(l,c,{type:ii,depthBuffer:!1})),l>>=1,c>>=1}}freeRT(){this.rt&&this.rt.dispose(),this.rr&&this.rr.dispose(),(this.bl||[]).forEach(t=>t.dispose()),this.rr=null}gust(t,e,i,s){let n=this.gN,a=e[0]-60,o=e[1]-60,l=e[2]+60,c=e[3]+60,h=this._go||(this._go={});(!this._gb||this._gb[0]!==a||this._gb[1]!==o)&&(s=!0,this._gb=[a,o,l,c],this.water.u.uGustR.value.set((a+l)/2,(o+c)/2,1/(l-a),1/(c-o)),this.gj=0);let u=s?n:8,f=this.gd;for(let d=0;d<u;d++){let x=this.gj,m=o+(c-o)*(x+.5)/n;for(let p=0;p<n;p++){t.at(a+(l-a)*(p+.5)/n,m,h);let g=Math.min(p,x,n-1-p,n-1-x)/6,y=h.g*(g<0?0:g>1?1:g);f[(x*n+p)*4]=128+(y<-1?-1:y>1?1:y)*127}this.gj=(x+1)%n,this.gj===0&&(this.gt.needsUpdate=!0)}}light(t,e,i,s){let n=this.sky.set(t,e,i);this.shore.set(n);let a=n.key,o=n.sunI*(n.isMoon?1.15:1);this.sun.color.setRGB(n.sun[0],n.sun[1],n.sun[2],cn),this.sun.intensity=o*1.15,this._k=a,this.hemi.color.setRGB(n.amb[0],n.amb[1],n.amb[2],cn),this.hemi.groundColor.setRGB(.05+n.amb[0]*.15,.1+n.amb[1]*.22,.1+n.amb[2]*.2,cn),this.hemi.intensity=.62,this.sky.eu.uWat.value.set(.03+n.amb[0]*.1,.08+n.amb[1]*.22,.09+n.amb[2]*.22),this.exp=Y(1,2.5,n.night)*(n.dark?1.12:1)*Y(1,1.25,tt((3.2-n.sunI)/3.2,0,1)*(1-n.night)),this._bk=(this._bk||0)-1,(s||this._bk<=0)&&(this._bk=75,this.sky.bake(!!s||!this.sky.envRT),this.sc.environment=this.sky.envRT.texture);let c=n.amb[0]*.3+n.amb[1]*.55+n.amb[2]*.15;return(s||!this._am)&&(this._am=c),this.sc.environmentIntensity=Y(.85,1.1,n.night)*tt(c/this._am,.25,1.6),n}setShadow(t,e,i){let s=this._k||[0,1,0];if(this.sun.target.position.set(t,2,e),this.sun.position.set(t+s[0]*70,2+s[1]*70,e+s[2]*70),this.Q.shadow){let n=this.sun.shadow.camera,a=i||22;Math.abs(n.right-a)>.5&&(n.left=n.bottom=-a,n.right=n.top=a,n.updateProjectionMatrix())}}render(){let t=this.gl,e=this.cam,i=this.water.u;t.info.reset(),e.updateMatrixWorld();{let n=this.wsize,a=this.wx||0,o=this.wz||0;this.wcam.left=-n/2,this.wcam.right=n/2,this.wcam.top=n/2,this.wcam.bottom=-n/2,this.wcam.position.set(a,10,o),this.wcam.up.set(0,0,1),this.wcam.lookAt(a,0,o),this.wcam.updateProjectionMatrix();let l=t.getRenderTarget();t.setRenderTarget(this.wk),t.setClearColor(0,0),t.clear(),t.render(this.wsc,this.wcam),t.setRenderTarget(l),i.uWakeR.value.set(a,o,-1/n,1/n)}if(this.rr){let n=this.rcam,a=e.position;n.position.set(a.x,-a.y,a.z),n.projectionMatrix.copy(e.projectionMatrix),n.near=e.near,n.far=e.far;let o=new Yt().makeScale(1,-1,1);n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorld.copy(o).multiply(e.matrixWorld).multiply(new Yt().makeScale(1,-1,1)),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let l=[this.water.mesh,this.sky.dome,...this.hideRefl].map(u=>[u,u.visible]);l.forEach(u=>{u[0].visible=!1});let c=t.shadowMap.autoUpdate,h=t.getRenderTarget();t.setRenderTarget(this.rr),t.setClearColor(0,0),t.clear(),this.onRefl&&this.onRefl(!0),t.render(this.sc,n),this.onRefl&&this.onRefl(!1),t.shadowMap.autoUpdate=!1,t.setRenderTarget(h),l.forEach(u=>{u[0].visible=u[1]}),i.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse),this._sh=c}t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(this.sc,e),this.rr&&(t.shadowMap.autoUpdate=this._sh),t.setRenderTarget(null);let s=this.rt.texture;if(this.bl.length){let n=this.bl,a=this.rt;n.forEach((o,l)=>{this.mDown.uniforms.t.value=a.texture,this.mDown.uniforms.px.value.set(1/a.width,1/a.height),this.mDown.uniforms.th.value=0,Dn.run(t,this.mDown,o),a=o});for(let o=n.length-1;o>0;o--){this.mUp.uniforms.t.value=n[o].texture,this.mUp.uniforms.px.value.set(1/n[o].width,1/n[o].height),this.mUp.uniforms.k.value=1;let l=t.getRenderTarget();t.setRenderTarget(n[o-1]),Dn.q.material=this.mUp,t.render(Dn.sc,Dn.cam),t.setRenderTarget(l)}s=n[0].texture,this.mOut.uniforms.kb.value=this.kb==null?.012:this.kb}else this.mOut.uniforms.kb.value=0;this.mOut.uniforms.t.value=this.rt.texture,this.mOut.uniforms.b.value=s,this.mOut.uniforms.ex.value=this.exp*(this.exK||1),this.mOut.uniforms.satu.value=this.sat,Dn.run(t,this.mOut,null)}free(){this.freeRT(),this.wk.dispose(),this.gt.dispose(),this.tex.free(),this.sky.free(),this.shore.free(),this.water.free(),[this.mDown,this.mUp,this.mOut].forEach(t=>t.dispose()),this.gl.dispose();try{this.gl.forceContextLoss()}catch{}}};var vi=r=>new F(r[0],r[1],r[2]),Vi=class r{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.i=[],this.s={c:[1,1,1],r:.5,me:0,z:0,part:0},this.mx=null}mat(t){return this.s=Object.assign({},this.s,t),this}static col(t){let e=i=>{let s=parseInt(t.slice(i,i+2),16)/255;return s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)};return[e(1),e(3),e(5)]}color(t,e,i){return this.mat({c:r.col(t),r:e??this.s.r,me:i||0,z:0})}zone(t,e,i){return this.mat({c:[1,1,1],z:t,r:e??.3,me:i||0})}part(t){return this.mat({part:t})}tf(t){return this.mx=t,this}_v(t,e,i,s,n){this.mx&&(t=t.clone().applyMatrix4(this.mx),e=e.clone().transformDirection(this.mx));let a=this.s;this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(a.c[0],a.c[1],a.c[2]),this.m.push(a.r,a.me,a.z,a.part),this.u.push(i||0,s||0,n||0)}grid(t,e,i,s){s=s||{};let n=this.p.length/3,a=[],o=[];for(let x=0;x<=i;x++)for(let m=0;m<=e;m++)a.push(vi(t(m/e,x/i))),o.push(new F);let l=e+1,c=[],h=new F,u=new F,f=new F;for(let x=0;x<i;x++)for(let m=0;m<e;m++){let p=x*l+m,g=s.flip?[[p,p+l,p+1],[p+1,p+l,p+l+1]]:[[p,p+1,p+l],[p+1,p+l+1,p+l]];for(let y of g)if(h.subVectors(a[y[1]],a[y[0]]),u.subVectors(a[y[2]],a[y[0]]),f.crossVectors(h,u),!(f.lengthSq()<1e-14)){c.push(y);for(let S of y)o[S].add(f)}}if(s.wrapU)for(let x=0;x<=i;x++){let m=x*l,p=m+e;o[m].add(o[p]),o[p].copy(o[m])}if(s.wrapV)for(let x=0;x<=e;x++){let m=i*l+x;o[x].add(o[m]),o[m].copy(o[x])}s.sym&&s.sym(a,o,e,i),a.forEach((x,m)=>{let p=o[m];p.lengthSq()<1e-12&&p.set(0,1,0),p.normalize();let g=m%l,y=m/l|0,S=s.uv?s.uv(g/e,y/i):[g/e,y/i,0];this._v(x,p,S[0],S[1],S[2])});let d=this.mx&&this.mx.determinant()<0;return c.forEach(x=>d?this.i.push(n+x[0],n+x[2],n+x[1]):this.i.push(n+x[0],n+x[1],n+x[2])),this}tube(t,e,i,s){s=s||{},i=i||8;let n=t.map(u=>u.isVector3?u:vi(u)),a=n.length,o=[],l=Math.abs(n[1].clone().sub(n[0]).normalize().y)>.9?new F(1,0,0):new F(0,1,0);for(let u=0;u<a;u++){let f=n[Math.min(a-1,u+1)].clone().sub(n[Math.max(0,u-1)]).normalize(),d=new F().crossVectors(l,f).normalize(),x=new F().crossVectors(f,d).normalize();l=x,o.push([f,d,x])}let c=typeof e=="function"?e:()=>e,h=s.sy||1;if(this.grid((u,f)=>{let d=Math.round(f*(a-1)),x=u*Math.PI*2,m=c(d/(a-1)),p=o[d],g=Math.cos(x)*m,y=Math.sin(x)*m*h;return[n[d].x+p[1].x*g+p[2].x*y,n[d].y+p[1].y*g+p[2].y*y,n[d].z+p[1].z*g+p[2].z*y]},i,a-1,{wrapU:!0,uv:s.uv}),s.caps!==!1)for(let u of[0,a-1]){let f=this.p.length/3,d=o[u],x=d[0].clone().multiplyScalar(u?1:-1),m=c(u?1:0);this._v(n[u],x,0,0,0);for(let p=0;p<=i;p++){let g=p/i*Math.PI*2,y=Math.cos(g)*m,S=Math.sin(g)*m*h;this._v(new F(n[u].x+d[1].x*y+d[2].x*S,n[u].y+d[1].y*y+d[2].y*S,n[u].z+d[1].z*y+d[2].z*S),x)}for(let p=0;p<i;p++)u?this.i.push(f,f+1+p,f+2+p):this.i.push(f,f+2+p,f+1+p)}return this}cyl(t,e,i,s,n,a){return this.tube([t,e],o=>i+((s??i)-i)*o,n||10,a)}lathe(t,e,i,s){let n=t.length-1;return this.grid((a,o)=>{let l=t[Math.round(o*n)],c=a*Math.PI*2,h=Math.cos(c)*l[0],u=Math.sin(c)*l[0];return s==="z"?[e[0]+h,e[1]+u,e[2]-l[1]]:[e[0]+h,e[1]+l[1],e[2]+u]},i||14,n,{wrapU:!0,flip:!0})}box(t,e,i,s,n,a,o,l){o=o??.01;let c=s/2,h=n/2,u=a/2,f=new Yt;l&&f.makeRotationFromEuler(new Li(l[0],l[1],l[2])),f.setPosition(t,e,i);let d=this.mx;this.mx=d?d.clone().multiply(f):f;let x=Math.min(o,c*.9,h*.9,u*.9),m=[[0,1,2,1],[0,1,2,-1],[1,2,0,1],[1,2,0,-1],[2,0,1,1],[2,0,1,-1]],p=[c,h,u],g=(y,S)=>[-S,-S+x,S-x,S][y];for(let[y,S,_,w]of m){let M=this.p.length/3;for(let v=0;v<4;v++)for(let b=0;b<4;b++){let R=[0,0,0];R[y]=g(b,p[y]),R[S]=g(v,p[S]),R[_]=w*p[_];let A=[0,0,0];A[_]=w,(b===0||b===3)&&(R[_]-=w*x*.5,A[y]=(b?1:-1)*.75),(v===0||v===3)&&(R[_]-=w*x*.5,A[S]=(v?1:-1)*.75),this._v(vi(R),vi(A).normalize())}for(let v=0;v<3;v++)for(let b=0;b<3;b++){let R=M+v*4+b;w>0?this.i.push(R,R+1,R+4,R+1,R+5,R+4):this.i.push(R,R+4,R+1,R+1,R+4,R+5)}}return this.mx=d,this}fan(t,e,i){let s=this.p.length/3,n=vi(e).normalize();t.forEach((a,o)=>this._v(vi(a),n,0,0,0));for(let a=1;a<t.length-1;a++){let o=vi(t[a]).sub(vi(t[0])),l=vi(t[a+1]).sub(vi(t[0]));o.cross(l).dot(n)>0?this.i.push(s,s+a,s+a+1):this.i.push(s,s+a+1,s+a)}return this}quad(t,e,i,s,n,a){let o=a?vi(a):new F().crossVectors(vi(e).sub(vi(t)),vi(s).sub(vi(t))).normalize(),l=this.p.length/3;return[t,e,i,s].forEach((c,h)=>this._v(vi(c),o,n?n[h][0]:0,n?n[h][1]:0,n&&n[h][2]||0)),this.i.push(l,l+1,l+2,l,l+2,l+3),this}build(){let t=new Fe;return t.setAttribute("position",new ce(this.p,3)),t.setAttribute("normal",new ce(this.n,3)),t.setAttribute("aC",new ce(this.c,3)),t.setAttribute("aM",new ce(this.m,4)),t.setAttribute("aU",new ce(this.u,3)),t.setIndex(this.i),t}get tris(){return this.i.length/3}};var rt={stern:3.95,bow:-4.15,mastZ:-.92,mastY:1.02,mastTop:11.1,boomY:1.74,boomL:3.55,gooZ:-.84,E:3.42,P0:1.84,P1:10.92,jibTack:[0,1.05,-3.98],jibHead:[0,9.35,-1.02],J:2.96,chain:[1.13,.84,-.5],spY:6.15,rudZ:3.78,travZ:1.72,travY:.5,spHead:[0,10.3,-1.08],poleY:1.95,poleZ:-1.02,poleL:3.05},qf=[[0,1.05],[.08,1.13],[.2,1.24],[.35,1.3],[.48,1.27],[.6,1.15],[.72,.92],[.82,.66],[.9,.41],[.96,.19],[1,.03]],vv=[[0,.75],[.3,.755],[.6,.82],[1,.985]],yv=[[0,-.03],[.15,-.15],[.4,-.27],[.65,-.25],[.85,-.13],[1,.02]],$f=r=>Y(rt.stern,rt.bow,r),Je=r=>tt((rt.stern-r)/(rt.stern-rt.bow),0,1),gn=r=>{let t=0;for(let e of[-.03,0,.03])t+=ai(qf,tt(r+e,0,1));return r>.97||r<.03?ai(qf,r):t/3},He=r=>ai(vv,r)+0;function gl(r,t,e){let i=gn(r),s=He(r),n=ai(yv,r),a=jt(.55,1,r),o=t*Math.PI/2,l=i*Y(Math.pow(Math.sin(o),.74),Math.pow(Math.sin(o),1.12),a)*(1-.035*(1-t)*(1-a)),c=n+(s-n)*Y(1-Math.pow(Math.cos(o),.92),1-Math.pow(Math.cos(o),1.02),a),h=Math.pow(r,9)*.3*(1-tt((c-n)/(s-n),0,1));return[e*l,c,$f(r)+h]}var oi=.76,mn=.3,ke=.56,vs=r=>r>ke?oi:r>-2.12?Y(.8,.4,Math.pow((ke-r)/(ke+2.12),1.35)):0,rr=r=>r>ke?0:.37*Math.pow(tt((r+2.16)/(ke+2.16),0,1),.62),Gi=(r,t)=>{let e=Math.max(.05,gn(t));return He(t)+.045*(1-r*r/(e*e))},li=(r,t)=>Gi(r,Je(t));function mh(r){let t=new Vi,e=r?.5:1,i=n=>Math.max(3,Math.round(n*e));for(let n of[1,-1])t.zone(1,.16,0),t.grid((a,o)=>gl(Math.pow(a,.9),o,n),i(46),i(16),{flip:n<0});{t.zone(1,.22);let n=0,a=[];for(let o=0;o<=14;o++)a.push(gl(n,o/14,1));for(let o of[1,-1]){let l=c=>c<mn?0:oi-.05+.07*Math.pow(tt((c-mn)/(He(0)-mn),0,1),2);t.grid((c,h)=>{let u=Math.min(13,Math.floor(h*14)),f=h*14-u,d=a[u],x=a[u+1],m=Y(d[0],x[0],f),p=Y(d[1],x[1],f),g=Math.min(m,l(p));return[o*Y(g,m,c),p,rt.stern+.001+(p>mn?.1*(p-mn)*(1-c)*0:0)]},4,14,{flip:o<0})}}{for(let n of[1,-1])t.zone(5,.82),t.grid((a,o)=>{let l=Y(rt.stern,rt.bow+.02,o),c=Je(l),h=gn(c)-.035,u=Math.min(vs(l),h),f=Y(u,h,a);return[n*f,Gi(f,c)-.004,l]},5,i(54),{flip:n<0});for(let n of[1,-1]){t.zone(1,.3);let a=[];for(let o=0;o<=i(34);o++){let l=o/i(34),c=$f(l),h=gn(l);a.push([n*(h-.02),He(l)+.012,c])}if(t.tube(a,.026,r?5:8),!r){t.color("#b9bdc2",.35,.9);let o=a.slice(6,33).map(l=>[l[0]-n*.028,l[1]+.034,l[2]]);t.tube(o,.011,6)}}}{t.zone(5,.85),t.grid((a,o)=>[Y(-oi+.04,oi-.04,a),mn+.012*Math.cos((a-.5)*3),Y(rt.stern-.01,ke,o)],4,8,{flip:!1}),t.zone(1,.34);for(let a of[1,-1])t.grid((o,l)=>{let c=Y(rt.stern,ke,o),h=Gi(oi,Je(c)),u=Y(mn-.01,h+.008,l),f=oi-.05+.05*Math.pow(l,2.2);return[a*f,u,c]},10,5,{flip:a>0}),r||t.tube([[a*oi,Gi(oi,0)+.006,rt.stern],[a*oi,Gi(oi,Je(2))+.012,2.1],[a*oi,Gi(oi,Je(ke))+.012,ke+.02]],.02,7);if(!r){t.color("#e9ebee",.5),t.box(0,mn+.035,2.55,.06,.05,1.5,.015),t.color("#8e9399",.8);for(let a=0;a<4;a++)t.box(0,mn+.016,.95+a*.78,1.38,.004,.012,.001)}t.zone(1,.3);let n=a=>{let o=vs(ke),l=tt(Math.abs(a)/o,0,1);return Gi(a,Je(ke))+rr(ke)*Math.pow(1-Math.pow(l,3.2),.42)};t.grid((a,o)=>{let l=Y(-oi,oi,a);return[l,Y(mn-.02,Math.max(Gi(oi,Je(ke)),n(tt(l,-vs(ke),vs(ke)))),o),ke]},18,5,{flip:!1}),t.color("#0d1117",.12),t.box(0,.8,ke+.012,.56,.46,.02,.05),t.color("#d9dde1",.4);for(let a of[1,-1])t.box(a*.295,.8,ke+.02,.03,.5,.03,.01);if(t.box(0,.555,ke+.02,.62,.03,.035,.01),!r)for(let a of[1,-1])t.color("#14181d",.3),t.box(a*.485,.9,ke+.02,.16,.13,.035,.015),t.zone(7,.3),t.box(a*.485,.902,ke+.039,.13,.095,.004,.002)}{t.zone(1,.26),t.grid((l,c)=>{let h=Y(ke,-2.13,c),u=vs(h),f=Je(h),d=Y(-1,1,l),x=Math.sign(d)*Math.pow(Math.abs(d),.8),m=u*x;return[m,Gi(m,f)+rr(h)*Math.pow(Math.max(0,1-Math.pow(Math.abs(x),3.2)),.42),h]},i(26),i(24),{flip:!1});let n=(l,c)=>{let h=vs(l)*c;return[h,Gi(h,Je(l))+rr(l)*Math.pow(Math.max(0,1-Math.pow(c,3.2)),.42)]};for(let l of[1,-1])t.color("#0b1016",.06,.1),t.grid((c,h)=>{let u=Y(.34,-1.5,c),f=Math.pow(Math.sin(Math.PI*tt(c*.94+.06,0,1)),.45),d=Y(.9965,Y(.992,.945,f),h),x=n(u,d);return[l*(x[0]+.006),x[1]+.003,u]},i(18),4,{flip:l<0});let a=l=>Gi(0,Je(l))+rr(l);t.color("#10151b",.08,.1);let o=-1.52;if(t.box(0,a(o)+.022,o,.46,.035,.46,.015,[-.155,0,0]),!r){t.color("#c9cdd2",.35,.7);for(let l of[1,-1])t.box(l*.24,a(o)+.02,o,.018,.03,.5,.006,[-.155,0,0]),t.box(l*.33,a(0)+.012,.05,.022,.025,.95,.008,[-.05,0,0])}t.color("#151b22",.1,.1),t.box(0,a(.22)+.02,.24,.6,.03,.58,.015,[-.055,0,0])}if(t.part(2),t.zone(1,.3),t.grid((n,a)=>{let o=n*Math.PI*2,l=Y(.62,-1.15,a),c=Y(.3,.2,a),h=.036*(1-.4*a),u=Math.cos(o);return[Math.sin(o)*h*(1+u*.35),l,rt.stern+.12+c*.5-u*c*.5]},12,5,{wrapU:!0,flip:!0}),t.color("#c4c8cc",.3,.9),t.box(0,.5,rt.stern+.06,.09,.26,.13,.02),t.color("#16191d",.35,.2),t.tube([[0,.66,rt.stern+.14],[0,.7,rt.stern-.15],[0,.74,rt.stern-.7],[0,.78,rt.stern-1.22]],n=>.024-.006*n,9),r||(t.color("#2a2f35",.7),t.cyl([0,.775,rt.stern-1],[0,.785,rt.stern-1.24],.021,.021,9)),t.part(0),!r){t.color("#14171b",.4,.3),t.box(0,rt.travY-.02,rt.travZ,oi*2-.1,.05,.06,.012),t.color("#4b5057",.3,.8),t.box(0,rt.travY+.012,rt.travZ,oi*2-.16,.018,.028,.004),t.color("#111418",.35,.3),t.box(0,rt.travY+.045,rt.travZ,.11,.05,.08,.012),t.cyl([-.02,rt.travY+.11,rt.travZ],[.02,rt.travY+.11,rt.travZ],.042,.042,12);for(let n of[1,-1])t.box(n*.66,rt.travY+.02,rt.travZ,.05,.06,.1,.01)}{let n=(a,o,l,c)=>{t.color("#15181c",.38,.35),t.lathe([[0,0],[.078,0],[.08,.012],[.066,.03],[.056,.075],[.06,.112],[.072,.125]].map(h=>[h[0]*c,h[1]*c]),[a,o,l],r?8:16),t.color("#d7dadd",.16,1),t.lathe([[.072,.125],[.07,.136],[.045,.142],[0,.142]].map(h=>[h[0]*c,h[1]*c]),[a,o,l],r?8:16)};for(let a of[1,-1])n(a*.93,li(.93,1.3)-.004,1.3,1.05),r||(n(a*.92,li(.92,2.35)-.004,2.35,.85),n(a*.48,li(.48,.1)+rr(.1)*.86,.1,.72))}if(!r){let n=(o,l)=>{let c=Math.max(.05,vs(l)),h=Math.min(.999,Math.abs(o)/c);return Gi(o,Je(l))+rr(l)*Math.pow(1-Math.pow(h,3.2),.42)},a=["#c62828","#1c4fa0","#1d7a4a","#d8dadd"];for(let o of[1,-1]){for(let l=0;l<4;l++){let c=o*(.1+l*.022),h=o*(.3+l*.045),u=[[c,n(c,-.8)+.02,-.8],[o*(.2+l*.035),n(o*(.2+l*.035),-.62)+.016,-.62],[h,n(h,-.35)+.014,-.35],[h,n(h,.28)+.014,.28],[h,n(h,.46)+.016,.46]];t.color(a[(l+(o>0?0:2))%4],.85),t.tube(u,.0075,5,{caps:!1})}t.color("#0f1215",.45),t.box(o*.368,n(.368,.3)+.028,.3,.2,.045,.12,.012),t.color("#24292f",.4);for(let l=0;l<4;l++)t.box(o*(.3+l*.045),n(.36,.3)+.058,.33,.03,.02,.09,.005);t.color("#0f1215",.45),t.box(o*.29,n(.29,-.36)+.022,-.36,.16,.035,.06,.01)}for(let o of[1,-1])t.color("#3b4047",.35,.7),t.box(o*.86,li(.86,-.05)+.012,-.05,.035,.018,.8,.004),t.color("#111418",.4),t.box(o*.86,li(.86,-.05)+.045,-.1,.05,.06,.09,.01),t.color("#d8dadd",.85),t.tube([[o*.86,li(.86,0)+.06,-.05],[o*.9,li(.9,.6)+.04,.6],[o*.93,li(.93,1.25)+.06,1.25]],.0075,5,{caps:!1})}{t.color("#d3d7da",.2,1);let n=[2.75,1.25,-.35,-1.85],a=[],o=[];for(let c of[1,-1]){let h=[],u=[];for(let g of n){let y=Je(g),S=c*(gn(y)-.05),_=He(y);r||t.cyl([S,_,g],[S+c*.02,_+.58,g],.011,.009,6),h.push([S+c*.02,_+.575,g]),u.push([S+c*.012,_+.31,g])}let f=-3.05,d=Je(f),x=c*(gn(d)-.04),m=He(d);h.push([x,m+.56,f]),u.push([x,m+.3,f]);let p=c*(gn(0)-.06);if(h.unshift([p,He(0)+.56,rt.stern-.08]),u.unshift([p,He(0)+.3,rt.stern-.08]),t.tube(h,r?.012:.0055,r?3:5,{caps:!1}),r||t.tube(u,.0055,5,{caps:!1}),!r){t.cyl([p,He(0),rt.stern-.08],[p,He(0)+.57,rt.stern-.08],.012,.012,7);let g=c*(gn(Je(3.1))-.06);t.cyl([g,He(Je(3.1)),3.1],[g,He(Je(3.1))+.57,3.1],.012,.012,7),t.tube([[g,He(0)+.57,3.1],[p,He(0)+.57,rt.stern-.16],[p,He(0)+.56,rt.stern-.06],[c*.62,He(0)+.56,rt.stern-.02]],.0125,7),t.cyl([c*.62,He(0)+.02,rt.stern-.04],[c*.62,He(0)+.565,rt.stern-.02],.0115,.0115,7)}}let l=[];for(let c=0;c<=16;c++){let h=Y(-1,1,c/16),u=Y(-4.28,-3.05,Math.pow(Math.abs(h),1.7)),f=Je(Math.max(u,-4.1)),d=Math.sign(h)*Math.max((gn(f)-.02)*Math.pow(Math.abs(h),.35),Math.abs(h)*.2);l.push([d,He(f)+.57+.03*(1-h*h),u])}if(t.tube(l,r?.02:.014,r?4:8),!r)for(let c of[1,-1])for(let h of[-3.05,-3.8]){let u=Je(h),f=c*(gn(u)-.035);t.cyl([f,He(u),h],[f*1.02,He(u)+.575,h-.1*(h<-3.5?1:0)],.013,.013,7)}}{let n=rt.mastZ;t.color("#17191c",.28,.25),t.tube([[0,rt.mastY,n],[0,4,n-.02],[0,7.5,n-.05],[0,rt.mastTop,n-.02]].flatMap((c,h,u)=>h?[c]:[c]),c=>Y(.068,.04,Math.pow(c,1.5)),r?6:12,{sy:1.4}),r||(t.color("#aeb3b8",.35,.8),t.box(0,rt.mastY+.03,n,.24,.05,.3,.02),t.color("#3a3f45",.4,.5),t.box(0,6.2,n+.075,.02,8.7,.02,.003)),t.color("#17191c",.3,.25);for(let c of[1,-1])t.tube([[c*.04,rt.spY,n],[c*.5,rt.spY+.06,n+.17],[c*.95,rt.spY+.1,n+.34]],h=>Y(.026,.014,h),r?4:8,{sy:.5});t.color("#c9ced3",.3,.9);let a=r?.014:.0065,o=rt.chain,l=r?3:5;for(let c of[1,-1])t.tube([[c*o[0],o[1],o[2]],[c*.95,rt.spY+.1,n+.34],[c*.05,10.2,n]],a,l,{caps:!1}),r||(t.tube([[c*(o[0]-.06),o[1],o[2]+.06],[c*.05,rt.spY-.05,n]],a*.9,l,{caps:!1}),t.color("#8d9298",.3,.9),t.cyl([c*o[0],o[1]-.06,o[2]],[c*(o[0]-.01),o[1]+.22,o[2]],.012,.012,6),t.color("#c9ced3",.3,.9));if(t.tube([[0,1,-4.05],[0,9.42,rt.mastZ-.06]],a*1.1,l,{caps:!1}),t.tube([[0,rt.mastTop-.06,n+.05],[0,.8,rt.stern-.02]],a*.9,l,{caps:!1}),!r){t.color("#15181b",.4),t.box(0,rt.mastTop+0,n+.02,.06,.05,.3,.01),t.cyl([0,rt.mastTop,n-.1],[0,rt.mastTop+.26,n-.1],.005,.005,5),t.part(5),t.color("#e02020",.5);let c=rt.mastTop+.26,h=n-.1;t.cyl([0,c,h+.16],[0,c,h-.2],.005,.005,5),t.quad([-.001,c-.035,h+.1],[-.001,c+.035,h+.1],[-.001,c+.055,h+.24],[-.001,c-.055,h+.24]),t.quad([.001,c-.035,h+.1],[.001,c-.055,h+.24],[.001,c+.055,h+.24],[.001,c+.035,h+.1]),t.part(0)}}{t.part(1),t.color("#17191c",.3,.2);let n=rt.boomY,a=rt.gooZ+.06;t.tube([[0,n,a],[0,n+.015,a+rt.boomL*.5],[0,n+.03,a+rt.boomL]],.056,r?6:12,{sy:1.35}),t.color("#e6e8ea",.4),t.box(0,n+.03,a+rt.boomL+.012,.1,.15,.03,.015),r||(t.color("#3a3f45",.4,.5),t.box(0,n+.095,a+rt.boomL*.5,.02,.02,rt.boomL*.96,.004),t.color("#101317",.4,.3),t.box(0,n-.1,a+2.56,.04,.07,.06,.01),t.cyl([-.018,n-.14,a+2.56],[.018,n-.14,a+2.56],.036,.036,12),t.color("#a9aeb3",.35,.8),t.box(0,n-.06,a+1,.05,.05,.12,.01)),t.color("#8f959b",.35,.7),t.tube([[0,rt.mastY+.16,rt.mastZ+.1],[0,n-.07,a+1]],r?.018:.02,r?4:8),t.part(0)}if(!r){t.part(7);let n=1.62,a=.62,o=.36;[["#cd2a3e",2],["#ffffff",1],["#436f4d",0]].forEach(([l,c])=>{t.color(l,.8),t.grid((h,u)=>[0,n+o*(c+u)/3,3.72+a*h],8,1,{uv:(h,u)=>[h,u,0]}),t.grid((h,u)=>[0,n+o*(c+u)/3,3.72+a*h],8,1,{uv:(h,u)=>[h,u,0],flip:!0})}),t.part(0)}for(let n of[1,-1]){t.zone(6,.22);let a=1.35,o=-.95;t.grid((l,c)=>{let h=n>0?Y(a,o,l):Y(o,a,l),u=Je(h),f=Y(.3,.67,c),d=.8;for(let m=0;m<14;m++){let p=gl(u,d,1);d=tt(d+(f-p[1])*.9,.3,1)}let x=gl(u,d,1);return[n*(x[0]+.006),x[1],h]},14,4,{uv:(l,c)=>[l,c,1],flip:!1})}let s=t.build();return s.userData.tris=t.tris,s}var kt=17,_e=21,Oe=kt*_e,tn=kt+2,Un=_e+2,Kf=8.55,Xf=[[0,2.6],[.12,2.72],[.3,2.74],[.5,2.56],[.68,2.12],[.82,1.5],[.92,.86],[1,.035]],Yf=[[0,1.12],[.2,1.8],[.45,2.1],[.65,1.92],[.82,1.34],[.93,.66],[1,.02]],gh=72*ut,jf=(r,t)=>(ai(r,tt(t-.05,0,1))+ai(r,t)*2+ai(r,tt(t+.05,0,1)))/4;function _v(r,t,e){let i=2*r-1,s=t>.97||t<.03?ai(Xf,t):jf(Xf,t),n=t>.97||t<.03?ai(Yf,t):jf(Yf,t),a=i*gh,o=Math.cos(gh);return e[0]=s*Math.sin(a)/Math.sin(gh),e[1]=Kf*t-.46*(1-i*i)*Math.pow(1-t,5)+.16*(1-i*i)*Math.sin(Math.PI*t),e[2]=n*(Math.cos(a)-o)/(1-o)+.34*Math.sin(Math.PI*Math.min(1,t*1.04)),e}var Kr=new Float64Array(Oe),vh=new Float64Array(Oe),Jf=new Float64Array(Oe),Qf=new Float64Array(Oe),td=new Float64Array(Oe),ed=new Float64Array(Oe),id=new Float64Array(Oe),Mv=new Float64Array(_e),zi=new Float64Array(Oe*3),or=new Float64Array(Oe*2);{let r=[0,0,0];for(let i=0;i<_e;i++)for(let s=0;s<kt;s++){let n=i*kt+s;or[n*2]=s/(kt-1),or[n*2+1]=i/(_e-1),_v(s/(kt-1),i/(_e-1),r),zi[n*3]=r[0],zi[n*3+1]=r[1],zi[n*3+2]=r[2]}let t=(i,s)=>Math.hypot(zi[i*3]-zi[s*3],zi[i*3+1]-zi[s*3+1],zi[i*3+2]-zi[s*3+2]);for(let i=0;i<_e;i++)for(let s=0;s<kt;s++){let n=i*kt+s;s<kt-1&&(Kr[n]=t(n,n+1),Mv[i]+=Kr[n]),i<_e-1&&(vh[n]=t(n,n+kt)),s<kt-1&&i<_e-1&&(Jf[n]=t(n,n+kt+1),Qf[n]=t(n+1,n+kt)),s<kt-2&&(td[n]=t(n,n+2)),i<_e-2&&(ed[n]=t(n,n+2*kt))}let e=[0,0,0];for(let i=0;i<Oe;i++)id[i]=Math.max(.02,nd(zi,i,e))}function nd(r,t,e){let i=t%kt,s=(t-i)/kt,n=(i?t-1:t)*3,a=(i<kt-1?t+1:t)*3,o=(s?t-kt:t)*3,l=(s<_e-1?t+kt:t)*3,c=r[a]-r[n],h=r[a+1]-r[n+1],u=r[a+2]-r[n+2],f=r[l]-r[o],d=r[l+1]-r[o+1],x=r[l+2]-r[o+2];return e[0]=d*u-x*h,e[1]=x*c-f*u,e[2]=f*h-d*c,Math.hypot(e[0],e[1],e[2])}var bv=(()=>{let r=0;for(let t=0;t<_e-1;t++)r+=vh[t*kt];return r})();var xh=[0,li(0,-2.72)+.3,-2.72],Zr=[0,rt.spHead[1]+.12,rt.spHead[2]-.02],Nn=[0,rt.poleY,rt.poleZ-.06];var Sv=[0,0,0];function Zf(r,t,e,i){let s=tt((r-90)*.7,4,61)*ut,n=Math.cos(s),a=Math.sin(s),o=rt.poleL;e.tx=Nn[0]+t*o*a,e.ty=Nn[1]+.1,e.tz=Nn[2]-o*n;let l=ai([[80,34],[100,39],[135,60],[160,80],[180,91]],r),c=(180-r+l)*ut,h=5.14;return e.cx=e.tx-t*Math.sin(c)*h,e.cy=e.ty+.08+.25*jt(150,95,r)+(i||0)*.4,e.cz=e.tz-Math.cos(c)*h-(i||0)*.5,e}var ar=(r,t,e,i)=>(1-i)*(1-i)*r+2*i*(1-i)*t+i*i*e,xl=class{constructor(t){this.X=new Float64Array(Oe*3),this.Q=new Float64Array(Oe*3),this.V=new Float64Array(Oe*3),this.W=new Float64Array(Oe),this.F=new Float64Array(Oe*3),this.G=new Float64Array(Oe*3),this.seed=t||0,this.on=!1,this.reset(),this.P=[0,0,0],this.S=[0,0,0],this.Hd=[0,0,0],this.e1=[0,0,0],this.e2=[0,0,0],this.t1={},this.t2={},this.acc=0,this.pop=0}reset(){this.h=0,this.g=1,this.pl=0,this.pg=1,this.fl=0,this.A=150,this.U=4,this.fr=!0,this.vis=!1,this.ez=0,this.wv=0}full(t){this.h=1,this.g=0,this.pl=1,this.pg=t.side,this.fl=1,this.A=Math.abs(t.awa)/ut,this.U=t.aws*.5144,this.vis=!0,this.fr=!0}phase(t,e){let i=t.spT>.5,s=Math.abs(t.awa)/ut;this.up=i,i?(this.pl=this.g<.72?xi(this.pl,1,e/.8):this.pl,this.h=xi(this.h,1,e/1.75),this.h>.84&&(this.g=xi(this.g,0,e/1.05))):(this.pl=xi(this.pl,0,e/.7),this.h>.02&&(this.g=xi(this.g,1,e/1)),this.g>.8&&(this.h=xi(this.h,0,e/1.75))),this.vis&&this.h>.5?this.pg=xi(this.pg,t.side,e*1.15):this.pg=xi(this.pg,t.side,e*6);let n=i?Y(.1,1,jt(.7,.98,this.h)):Y(.06,1,jt(.55,.05,this.g));this.fl=Ee(this.fl,n,i?3.4:5,e),this.A=Ee(this.A,tt(s,60,180),2.4,e),this.U=Ee(this.U,tt(t.aws*.5144,1.4,9),2,e),this.vis=this.h>.015||i}rig(t,e,i){let s=Zf(this.A,1,this.t1,this.ez),n=Zf(this.A,-1,this.t2,this.ez),a=jt(-1,1,this.pg),o=jt(0,1,1-this.g),l=this.P,c=this.S,h=this.B||(this.B=[0,0,0]);h[0]=xh[0],h[1]=xh[1],h[2]=xh[2];let u=Math.sin(i*1.55+this.seed+.7*Math.sin(i*.53+this.seed*2));this.ez=Ee(this.ez,.45*u*u*u+tt(t.g||0,-.6,.8)*.5,1.8,e);let f=Math.sin(Math.PI*a)*.25,d=Y(n.cx,s.tx,a),x=Y(n.cy,s.ty,a)+f,m=Y(n.cz,s.tz,a),p=Y(n.tx,s.cx,a),g=Y(n.ty,s.cy,a)+f,y=Y(n.tz,s.cz,a),S=.9*Math.sin(Math.PI*o);l[0]=ar(h[0],-1.2,p,o),l[1]=ar(h[1],2.1,g,o),l[2]=ar(h[2],-4.4,y,o),c[0]=ar(h[0],1.2,d,o),c[1]=ar(h[1],2.1,x,o),c[2]=ar(h[2],-4.4,m,o);let _=this.h,w=_*_*(3-2*_)*.55+_*.45,M=this.Hd;M[0]=Y(h[0],Zr[0],w),M[1]=Y(h[1]+.1,Zr[1]-.26,w),M[2]=Y(h[2],Zr[2]-.16,w),this.eh=w;let v=this.e1,b=this.e2,R=jt(0,1,this.pl),A=this.pg>=0?1:-1;{let L=Y(l[0],Nn[0],a),C=Y(l[1],Nn[1],a),P=Y(l[2],Nn[2],a),z=Y(Nn[0],c[0],a),k=Y(Nn[1],c[1],a),H=Y(Nn[2],c[2],a),B=Math.sin(Math.PI*a)*.34;P-=B,H-=B;let $=A*.6,W=li(.6,-2)+.07;L=Y(A>0?$:$*.62,L,R),C=Y(W,C,R),P=Y(A>0?-.55:-3.55,P,R),z=Y(A>0?$*.62:$,z,R),k=Y(W,k,R),H=Y(A>0?-3.55:-.55,H,R);let Z=z-L,at=k-C,dt=H-P,Rt=Math.hypot(Z,at,dt)||1,j=rt.poleL,pt=a>.5?0:1;if(a>.98||a<.02)pt?(L=z-Z/Rt*j,C=k-at/Rt*j,P=H-dt/Rt*j):(z=L+Z/Rt*j,k=C+at/Rt*j,H=P+dt/Rt*j);else{let bt=(L+z)/2,Pt=(C+k)/2,xt=(P+H)/2,Ut=j/2/Rt;L=bt-Z*Ut,C=Pt-at*Ut,P=xt-dt*Ut,z=bt+Z*Ut,k=Pt+at*Ut,H=xt+dt*Ut}v[0]=L,v[1]=C,v[2]=P,b[0]=z,b[1]=k,b[2]=H}this.k=a,this.op=o}shape(t,e){let i=this.P,s=this.S,n=this.Hd,a=this.B,o=this.op,l=this.fl,c=s[0]-i[0],h=s[1]-i[1],u=s[2]-i[2],f=Math.hypot(c,h,u)||1,d=(i[0]+s[0])/2,x=(i[1]+s[1])/2,m=(i[2]+s[2])/2,p=n[0]-d,g=n[1]-x,y=n[2]-m,S=Math.hypot(p,g,y)||1;f<.3?(c=1,h=0,u=0):(c/=f,h/=f,u/=f),p/=S,g/=S,y/=S;let _=g*u-y*h,w=y*c-p*u,M=p*h-g*c,v=Math.hypot(_,w,M)||1;_/=v,w/=v,M/=v;let b=f/5.2,R=S/Kf,A=1+.03*Math.sin(t*1.2+this.seed)+.02*Math.sin(t*3.1+this.seed);for(let L=0;L<Oe;L++){let C=or[L*2],P=or[L*2+1],z=2*C-1,k=tt(l*1.35-(1-P)*.35,0,1),H=Math.max(o,k*jt(0,.5,P)),B=Y(Y(.1,b,1-P),1,jt(0,.55,P))*Y(.1,1,H),$=zi[L*3]*B,W=zi[L*3+1]*R,Z=zi[L*3+2]*Y(.1,1,H)*A+(1-H)*(.1*Math.sin(P*9-t*6+z*2)+.06*Math.sin(P*17-t*9.5))*P;e[L*3]=d+c*$+p*W+_*Z,e[L*3+1]=x+h*$+g*W+w*Z,e[L*3+2]=m+u*$+y*W+M*Z}}sim(t,e,i,s){let n=this.X,a=this.V,o=this.Q,l=this.W,c=this.F;this.fr&&(this.shape(i,n),a.fill(0),this.fr=!1,this.acc=0,this.E=this.fl),this.acc+=Math.min(e,.05);let h=1/360,u=Math.floor(this.acc/h+.001);if(u<1)return;this.acc-=u*h,u>16&&(u=16);let f=tt(Math.abs(t.awa),.9,Math.PI)*(t.awa<0?-1:1),d=this.U,x=Math.sin(s),m=Math.cos(s),p=-Math.sin(f),g=Math.cos(f),y=p*m,S=-p*x,_=g,w=-2.3*x,M=-2.3*m,v=tt(3.4+d*1.35,5,13),b=this.fl,R=tt(-(t.w||0),-1,1)*.55,A=0,L=0,C=Sv,P=this.seed,z=v*1.95*b*this.E,k=v*.95*Y(.55,1,b),H=this.eh*9.25+.75,B=jt(112,76,this.A),$=this.P,W=this.S,Z=this.Hd,at=y,dt=S,Rt=_;{let Ht=W[0]-$[0],Jt=W[1]-$[1],wt=W[2]-$[2],N=Z[0]-(W[0]+$[0])/2,ge=Z[1]-(W[1]+$[1])/2,Xt=Z[2]-(W[2]+$[2])/2,se=ge*wt-Xt*Jt,ot=Xt*Ht-N*wt,Me=N*Jt-ge*Ht,Ct=Math.hypot(se,ot,Me);if(Ct>3){at+=se/Ct*1.2,dt+=ot/Ct*1.2,Rt+=Me/Ct*1.2;let zt=Math.hypot(at,dt,Rt)||1;at/=zt,dt/=zt,Rt/=zt}}for(let Ht=0;Ht<Oe;Ht++){let Jt=Ht*3,wt=nd(n,Ht,C),N=id[Ht],ge=C[0]/N,Xt=C[1]/N,se=C[2]/N,ot=or[Ht*2],Me=or[Ht*2+1];A+=ge*y+Xt*S+se*_>0?(ge*y+Xt*S+se*_)*N:0,L+=N;let Ct=1+.2*Math.sin(i*5.1-Me*6+ot*3+P)+.16*Math.sin(i*8.7+Me*9-ot*7+P*2)+.1*Math.sin(i*13.9-Me*15+ot*11),zt=1/(wt/N+1e-6),I=y*d*Ct-a[Jt]*.9,T=S*d*Ct-a[Jt+1]*.9,V=_*d*Ct-a[Jt+2]*.9,it=(I*ge+T*Xt+V*se)*zt/Math.max(1.2,d),et=it>0?1:tt(1+it*1.5*B,.1,1),ct=(ge*at+Xt*dt+se*Rt)*zt,ft=ct<-.12?0:ct>.3?1:(ct+.12)/.42,J=z*(.93+.07*Ct),Q=J*et*ft+k*(it>0?it:it*B),ht=J*(1-ft)*.85,Tt=.32*(1-b*.55),D=Q*ge+ht*at+I*Tt,K=Q*Xt+ht*dt+T*Tt,nt=Q*se+ht*Rt+V*Tt;c[Jt]=D+w+R*-n[Jt+2]*2.2,c[Jt+1]=K+M,c[Jt+2]=nt+R*n[Jt]*2.2}this.E=Ee(this.E,tt(A/L*2.1,.12,1),5.5,e);let j=this.B,pt=H,bt=this.g;for(let Ht=0;Ht<_e;Ht++){let Jt=(1-Ht/(_e-1))*bv,wt=Jt>pt;for(let N=0;N<kt;N++){let ge=Ht*kt+N,Xt=ge*3;if(wt){l[ge]&&(a[Xt]=a[Xt+1]=a[Xt+2]=0),l[ge]=0;let se=N*.82+Ht*.5+P,ot=.1+.05*Math.sin(N*2.1),Me=j[0]+Math.cos(se)*ot,Ct=j[1]-.1,zt=j[2]+Math.sin(se)*ot,I=this.up?1:Math.min(1,e*14);n[Xt]+=(Me-n[Xt])*I,n[Xt+1]+=(Ct-n[Xt+1])*I,n[Xt+2]+=(zt-n[Xt+2])*I}else l[ge]=1}}let Pt=jt(.55,.95,b)*jt(.55,.05,bt)*jt(74,96,this.A)*1.5;if(Pt>.02){let Ht=this.G,Jt=1-Math.exp(-Pt*e);this.shape(i,Ht);for(let wt=0;wt<Oe;wt++)if(l[wt]){let N=wt*3;n[N]+=(Ht[N]-n[N])*Jt,n[N+1]+=(Ht[N+1]-n[N+1])*Jt,n[N+2]+=(Ht[N+2]-n[N+2])*Jt}}let xt=this.P,Ut=this.S,ze=this.Hd,Ot=this.pg>0?1:0,fe=jt(.05,0,bt)*jt(.9,1,Math.abs(this.pg))*(this.pl>.95?1:0),be=Y(.3,0,fe),ne=Y(.32,.16,jt(.25,0,bt)),Ve=Ot?be:ne,Ae=Ot?ne:be,_i=0,Se=kt-1,Mi=Math.exp(-Y(1.9,.9,b)*h),Ge=.03+.1*b;for(let Ht=0;Ht<u;Ht++){for(let wt=0,N=0;N<Oe;N++,wt+=3){if(!l[N]){o[wt]=n[wt],o[wt+1]=n[wt+1],o[wt+2]=n[wt+2];continue}a[wt]=a[wt]*Mi+c[wt]*h,a[wt+1]=a[wt+1]*Mi+c[wt+1]*h,a[wt+2]=a[wt+2]*Mi+c[wt+2]*h,o[wt]=n[wt],o[wt+1]=n[wt+1],o[wt+2]=n[wt+2],n[wt]+=a[wt]*h,n[wt+1]+=a[wt+1]*h,n[wt+2]+=a[wt+2]*h}this.pin(_i,xt,Ae),this.pin(Se,Ut,Ve),this.pinHead(ze);let Jt=this.od=!this.od;jr(n,l,kt,_e,vh,kt,Jt,1,Ge),jr(n,l,kt-1,_e,Kr,1,Jt,1,Ge),Jt?jr(n,l,kt-1,_e-1,Jf,kt+1,Jt,.55,.02):wv(n,l,Qf,.55,.02),Ht&1&&(jr(n,l,kt,_e-2,ed,2*kt,Jt,.16,.05*b+.008),jr(n,l,kt-2,_e,td,2,Jt,.16,.04*b+.006)),this.pin(_i,xt,Ae),this.pin(Se,Ut,Ve),this.pinHead(ze);for(let wt=0,N=0;N<Oe;N++,wt+=3)l[N]&&(a[wt]=(n[wt]-o[wt])/h,a[wt+1]=(n[wt+1]-o[wt+1])/h,a[wt+2]=(n[wt+2]-o[wt+2])/h)}for(let Ht=0,Jt=0;Jt<Oe;Jt++,Ht+=3){if(!l[Jt])continue;let wt=n[Ht],N=n[Ht+1],ge=n[Ht+2],Xt=Math.abs(wt)<1.25&&ge>-4.2&&ge<3.9,se=Xt?li(tt(wt,-1.2,1.2),ge)+.05:-wt*x/m+.12;N<se&&(n[Ht+1]=se,a[Ht+1]<0&&(a[Ht+1]=0),a[Ht]*=.8,a[Ht+2]*=.8)}}pin(t,e,i){if(!this.W[t])return;let s=this.X,n=t*3,a=s[n]-e[0],o=s[n+1]-e[1],l=s[n+2]-e[2],c=Math.sqrt(a*a+o*o+l*l);if(c>i){let h=i/(c||1);s[n]=e[0]+a*h,s[n+1]=e[1]+o*h,s[n+2]=e[2]+l*h}}pinHead(t){let e=this.X,i=(_e-1)*kt;for(let s=0;s<kt;s++,i++){if(!this.W[i])continue;let n=i*3,a=(s/(kt-1)-.5)*.06;e[n]=t[0]+a,e[n+1]=t[1],e[n+2]=t[2]}}};function jr(r,t,e,i,s,n,a,o,l){let c=n*3;for(let h=0;h<i;h++){let u=a?h:i-1-h;if(n===kt&&u>=_e-1)continue;let f=u*kt,d=f*3;for(let x=0;x<e;x++,f++,d+=3){let m=d+c,p=t[f],g=t[f+n],y=p+g;if(y===0)continue;let S=r[m]-r[d],_=r[m+1]-r[d+1],w=r[m+2]-r[d+2],M=S*S+_*_+w*w,v=s[f],b=Math.sqrt(M)+1e-9,R=b-v,A=R*(R>0?o:l)/(b*y);r[d]+=S*A*p,r[d+1]+=_*A*p,r[d+2]+=w*A*p,r[m]-=S*A*g,r[m+1]-=_*A*g,r[m+2]-=w*A*g}}}function wv(r,t,e,i,s){for(let n=_e-2;n>=0;n--)for(let a=0;a<kt-1;a++){let o=n*kt+a,l=(o+1)*3,c=(o+kt)*3,h=t[o+1],u=t[o+kt],f=h+u;if(f===0)continue;let d=r[c]-r[l],x=r[c+1]-r[l+1],m=r[c+2]-r[l+2],p=Math.sqrt(d*d+x*x+m*m)+1e-9,g=p-e[o],y=g*(g>0?i:s)/(p*f);r[l]+=d*y*h,r[l+1]+=x*y*h,r[l+2]+=m*y*h,r[c]-=d*y*u,r[c+1]-=x*y*u,r[c+2]-=m*y*u}}function yh(r,t,e,i){let s=1-.46*(i||0);for(let a=0;a<_e;a++)for(let o=0;o<kt;o++){let l=a*kt+o,c=e+((a+1)*tn+o+1)*4,h=l*3;t[c]=r[h],t[c+1]=r[h+1],t[c+2]=r[h+2];let u=o?l-1:l,f=o<kt-1?l+1:l,d=(o?Kr[l-1]:0)+(o<kt-1?Kr[l]:0),x=u*3,m=f*3,p=0;o&&(p+=Math.hypot(r[h]-r[x],r[h+1]-r[x+1],r[h+2]-r[x+2])),o<kt-1&&(p+=Math.hypot(r[m]-r[h],r[m+1]-r[h+1],r[m+2]-r[h+2])),t[c+3]=p/d*s}let n=(a,o)=>e+(o*tn+a)*4;for(let a=1;a<=_e;a++)for(let o=0;o<4;o++)t[n(0,a)+o]=2*t[n(1,a)+o]-t[n(2,a)+o],t[n(tn-1,a)+o]=2*t[n(tn-2,a)+o]-t[n(tn-3,a)+o];for(let a=0;a<tn;a++)for(let o=0;o<4;o++)t[n(a,0)+o]=2*t[n(a,1)+o]-t[n(a,2)+o],t[n(a,Un-1)+o]=2*t[n(a,Un-2)+o]-t[n(a,Un-3)+o]}var vl=F,Tv=46,yl=class{constructor(t,e,i){this.b=e,this.n=i;let s=this.N=i*Tv,n=new ls(1,1,1,6,1,!0);n.translate(0,.5,0),this.mat=new mi({roughness:.85,metalness:0}),this.m=new Si(n,this.mat,s),this.m.frustumCulled=!1,this.m.castShadow=!1,this.m.receiveShadow=!!t.Q.shadow,this.m.count=0,this.m.renderOrder=-19;let a=new Kt(1,1,1);for(let l=0;l<s;l++)this.m.setColorAt(l,a);let o=l=>new Kt(...Vi.col(l));this.c={sz:o("#e9e4d6"),j:o("#2f6fd0"),l:o("#c9483a"),s:o("#1f9a57"),g:o("#d6322b"),h:o("#e8d9b0"),t:o("#3a3f47")},this.M=new Yt,this.a=new vl,this.d=new vl,this.q=new Xe,this.up=new vl(0,1,0),this.s=new vl,this.p0=[0,0,0],this.p1=[0,0,0]}seg(t,e,i,s,n){if(this.k>=this.N)return;let a=this.a.set(e[0],e[1],e[2]).applyMatrix4(t.vis.m),o=this.d.set(i[0],i[1],i[2]).applyMatrix4(t.vis.m).sub(a),l=o.length();l<.01||(o.divideScalar(l),this.q.setFromUnitVectors(this.up,o),this.M.compose(a,this.q,this.s.set(s,l,s)),this.m.setMatrixAt(this.k,this.M),this.m.setColorAt(this.k,n),this.k++)}rope(t,e,i,s,n,a,o,l){let c=this.p0,h=this.p1;c[0]=e[0],c[1]=e[1],c[2]=e[2];for(let u=1;u<=n;u++){let f=u/n,d=4*f*(1-f);h[0]=Y(e[0],i[0],f)+(l||0)*d,h[1]=Y(e[1],i[1],f)-s*d,h[2]=Y(e[2],i[2],f),this.seg(t,c,h,a,o),c[0]=h[0],c[1]=h[1],c[2]=h[2]}}update(t,e){this.k=0;let i=0;for(let s of t){let n=this.b[s],a=n.vis;if(i>=this.n||n.cd>42)break;if((a.fade||0)>.05)continue;i++;let o=this.c;{let p=Math.sin(n.boom),g=Math.cos(n.boom),y=-p*2.62,S=rt.gooZ+g*2.62,_=rt.boomY-.14;for(let w of[-1,1])this.seg(n,[w*.022,rt.travY+.11,rt.travZ],[y+g*w*.02,_,S+p*w*.02],.0062,o.sz)}let l=a.jh,c=rt.J+.05,h=a.ja,u=rt.jibTack,f=-Math.sign(a.cs||1),d=li(.86,-.05)+.09;if(l>.985){let m=[u[0]-Math.sin(h)*c,u[1]+.16,u[2]+Math.cos(h)*c];this.seg(n,m,[f*.86,d,-.1],.0068,o.j),this.seg(n,m,[-f*.1,1.32,rt.mastZ-.24],.0064,o.l),this.seg(n,[-f*.1,1.32,rt.mastZ-.24],[-f*.52,1.14,-.62],.0064,o.l),this.seg(n,[-f*.52,1.14,-.62],[-f*.86,d,-.1],.0064,o.l)}else if(l<.4){let m=[f*.1,1.02,-1.7];for(let p of[-1,1])this.rope(n,m,[p*.86,d,-.1],.02,3,.0064,p===f?o.j:o.l)}let x=n.spi;x&&x.vis&&this.spin(n,x,o,e)}this.m.count=this.k,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}spin(t,e,i,s){let n=e.X,a=(kt-1)*3,o=((_e-1)*kt+(kt>>1))*3,l=[n[0],n[1],n[2]],c=[n[a],n[a+1],n[a+2]],h=[n[o],n[o+1],n[o+2]],u=Y(.1,.75,e.g)*(1+.12*Math.sin((s||0)*2.1+e.seed));for(let d of[-1,1]){let x=d<0?l:c,m=[d*.97,.9,3.05],p=d===(e.pg>=0?1:-1),g=p?i.g:i.s,y=Math.min(u*(p?.5:1),Math.max(.03,(Math.min(x[1],m[1])-li(.9,0))*.8+.1));this.rope(t,x,m,y,8,.0072,g,d*.16*e.g),this.seg(t,m,[d*.93,li(.93,1.3)+.06,1.36],.0068,g)}this.rope(t,h,Zr,0,e.h<.97?3:1,.0066,i.h);let f=jt(.25,1,e.pl);if(f>.02){let d=[(e.e1[0]+e.e2[0])/2,(e.e1[1]+e.e2[1])/2,(e.e1[2]+e.e2[2])/2];this.rope(t,[0,5.3,rt.mastZ-.08],[d[0],d[1]+.04,d[2]],.04*(1-f),2,.0058,i.t),this.rope(t,[0,li(0,-2.5)+.05,-2.5],[d[0],d[1]-.04,d[2]],.05,2,.0058,i.t)}}free(){this.m.geometry.dispose(),this.mat.dispose(),this.m.dispose()}};var Ev=`precision highp sampler2D; uniform sampler2D uSp; attribute vec4 iD; attribute vec3 iR; attribute vec3 iC1,iC2,iC3; varying vec2 vQ; varying vec4 vDD; varying vec3 vC1,vC2,vC3; varying vec3 vTu; varying vec2 vSq; varying float vPat; uniform float uT;
vec4 bsp(float t){ float a=1.-t,t2=t*t,t3=t2*t; return vec4(a*a*a,4.-6.*t2+3.*t3,1.+3.*t+3.*t2-3.*t3,t3)*.16666667; } vec4 bsd(float t){ float a=1.-t; return vec4(-a*a,3.*t*t-4.*t,1.+2.*t-3.*t*t,t*t)*.5; }
void spE(vec2 q,out vec4 P,out vec3 Du,out vec3 Dv){ vec2 g=clamp(q,0.,1.)*vec2(${kt-1}.,${_e-1}.),c=min(floor(g),vec2(${kt-2}.,${_e-2}.)),f=g-c; vec4 bu=bsp(f.x),bv=bsp(f.y),du=bsd(f.x),dv=bsd(f.y); ivec2 o=ivec2(int(c.x),int(iR.x+.5)*${Un}+int(c.y)); P=vec4(0.); Du=vec3(0.); Dv=vec3(0.);
 for(int j=0;j<4;j++){ vec4 a=texelFetch(uSp,o+ivec2(0,j),0),b=texelFetch(uSp,o+ivec2(1,j),0),d=texelFetch(uSp,o+ivec2(2,j),0),e=texelFetch(uSp,o+ivec2(3,j),0); vec4 s=a*bu.x+b*bu.y+d*bu.z+e*bu.w; vec3 w=a.xyz*du.x+b.xyz*du.y+d.xyz*du.z+e.xyz*du.w; P+=s*bv[j]; Du+=w*bv[j]; Dv+=s.xyz*dv[j]; } }`,sd="vec4 P4; vec3 Du,Dv; spE(uv,P4,Du,Dv); vec3 nO=normalize(cross(Du,Dv)+vec3(0.,1e-5,0.)); { float e=smoothstep(.80,1.,iR.y>0.?1.-uv.x:uv.x)*sin(3.1416*min(1.,uv.y*1.03)); P4.xyz+=nO*e*.045*(sin(uT*21.-uv.y*31.+iR.z)*.6+sin(uT*33.+uv.y*47.)*.4); }",Av=`varying vec2 vQ; varying vec4 vDD; varying vec3 vC1,vC2,vC3; varying vec3 vTu; varying vec2 vSq; varying float vPat; uniform sampler2D uAtl,uLogo; uniform float uTr,uNightK,uT;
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
vec4 dcs(vec2 q,vec4 r,vec2 o,vec2 s){ vec2 t=(q-r.xy)/(r.zw-r.xy); if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return vec4(0.); if(!gl_FrontFacing) t.x=1.-t.x; return texture2D(uAtl,vDD.xy+(o+vec2(t.x,1.-t.y)*s)*vDD.z); }`,Rv=`#include <normal_fragment_maps>
 { float sq=clamp(vSq.x,.06,1.); float fo=clamp(sqrt(max(0.,1./(sq*sq)-1.))*.62,0.,1.35)*smoothstep(1.02,.90,sq); float ph=6.2832*(vQ.x*9.+.42*sin(vQ.y*8.+vPat*2.+uT*.6)+.20*sin(vQ.y*19.-uT*1.1)); vec3 tu=normalize(vTu)*(gl_FrontFacing?1.:1.); float w1=smoothstep(3.6,1.4,fwidth(ph)); normal=normalize(normal+tu*(fo*(cos(ph)+.35*cos(ph*2.3+1.))*w1+gB*.34)); }`,Cv=`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 Ld=directionalLights[0].direction; float tl=max(dot(-normal,Ld),0.); float sT=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 { DirectionalLightShadow ds=directionalLightShadows[0]; vec4 sc=vDirectionalShadowCoord[0]; sc.z-=.0036*sc.w; sT=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,sc):1.; }
#endif
 vec3 tc=diffuseColor.rgb; tc=tc*mix(vec3(1.),tc,.4); float ly=mix(.35,1.,clamp(vSq.x,0.,1.)); reflectedLight.directDiffuse+=tc*directionalLights[0].color*(1.02*tl+.14)*uTr*sT*ly*.3183*(1.-gS*.35); }
#endif
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.90,.74)*uNightK*mix(.075,.022,vQ.y);`,rd=(r,t,e,i,s)=>{if(Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+Ev),i&&(r.vertexShader=r.vertexShader.replace("#include <beginnormal_vertex>",i)),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",e),i&&(r.vertexShader=r.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 { mat3 im=mat3(instanceMatrix); vTu=normalMatrix*(im*Du); }`)),s){r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+Av);for(let[n,a]of s)r.fragmentShader.includes(n)||console.warn("hiányzó árnyaló-részlet",n),r.fragmentShader=r.fragmentShader.replace(n,a)}},_l=class{constructor(t,e,i,s,n){this.E=t,this.b=e,this.n=s;let a=this.N=e.length,o=t.Q,l=o.lite;this.g=new ei,this.T=new Float32Array(tn*Un*a*4);let c=this.tex=new Tn(this.T,tn,Un*a,Ei,Ti);c.minFilter=c.magFilter=Pe,c.generateMipmaps=!1,c.needsUpdate=!0,this.U={...i,uSp:{value:c},uLogo:{value:Pv(n)}};let h=new wi(1,1,l?26:44,l?34:56);[["iD",4],["iR",3],["iC1",3],["iC2",3],["iC3",3]].forEach(([g,y])=>h.setAttribute(g,new ni(new Float32Array(a*y),y).setUsage(Oi)));let f=new mi({roughness:.46,metalness:0,side:De,envMapIntensity:.9});o.msaa>1&&(f.alphaToCoverage=!0,f.defines={...f.defines,SIMA:1});let d="vec3 transformed=P4.xyz; vQ=uv; vDD=iD; vC1=iC1; vC2=iC2; vC3=iC3; vSq=vec2(clamp(P4.w,0.,1.2),0.); vPat=floor(iR.z*.01);";f.onBeforeCompile=g=>rd(g,this.U,d,sd+" vec3 objectNormal=nO;",[["#include <color_fragment>",`#include <color_fragment>
 FADEOUT(vDD.w) vec3 cc; float shd; spin(vQ,cc,shd); if(vPat<.5){ vec2 t=(vQ-vec2(.225,.425))/vec2(.55,.142); t.x+=(t.y-.5)*0.; if(t.x>0.&&t.y>0.&&t.x<1.&&t.y<1.){ if(!gl_FrontFacing) t.x=1.-t.x; vec4 lg=texture2D(uLogo,t); cc=mix(cc,lg.rgb,lg.a*.98); shd=mix(shd,1.,lg.a*.5); } } else { vec4 bd=dcs(vQ,vec4(.36,.395,.64,.585),vec2(0.,.5),vec2(.5,.5)); vec3 bc=dot(vC1,vec3(.3,.6,.1))>.35?vec3(.03,.05,.12):vec3(.95); cc=mix(cc,bc,bd.a*.9); } diffuseColor.rgb=cc*shd;`],["#include <normal_fragment_maps>",Rv],["#include <lights_fragment_end>",Cv]]),f.customProgramCacheKey=()=>"spinakker";let x=new Rn({side:De});x.onBeforeCompile=g=>rd(g,this.U,sd+d+"vTu=vec3(0.);",null,null),x.customProgramCacheKey=()=>"spinakker-d";let m=this.m=new Si(h,f,a);m.customDepthMaterial=x,m.frustumCulled=!1,m.castShadow=m.receiveShadow=!!o.shadow,m.renderOrder=-20,m.count=0,this.g.add(m);let p=Iv(l);this.pm=new mi({vertexColors:!0,roughness:.34,metalness:.25}),this.p=new Si(p,this.pm,a),this.p.frustumCulled=!1,this.p.castShadow=!!o.shadow,this.p.renderOrder=-19,this.g.add(this.p),this.V=[0,0,0].map(()=>new F),this.q=new Xe,this.X=new Yt,this.one=new F(1,1,1),this.up=new F(0,1,0),e.forEach((g,y)=>{g.spi=new xl(y*1.71+.4),g.spi.row=y,g.spi.pat=g.me?0:1+(y*3+1)%7}),this.fc=0}update(t,e,i){let s=this.b,n=this.m.geometry.attributes,a=0,o=0,l=!1;if(this.fc++,t.forEach((d,x)=>{let m=s[d],p=m.spi,g=m.vis;if(p.phase(m,e),(p.vis||this.fc<3)&&p.rig(m,e,i),!p.vis){p.shown&&(p.shown=!1,p.fr=!0);return}p.shown=!0,o<this.n&&!m.far?(o++,p.sim(m,e,i,g.roll||0),p.an=!1,yh(p.X,this.T,p.row*tn*Un*4,p.g),l=!0):(p.fr=!0,(!p.an||(this.fc+d)%3===0)&&(p.shape(i,p.X),yh(p.X,this.T,p.row*tn*Un*4,p.g),l=!0),p.an=!0),this.m.setMatrixAt(a,g.m);let S=m.col.sp;n.iD.setXYZW(a,g.cell[0],g.cell[1],g.cell[2],g.fade||0),n.iR.setXYZ(a,p.row,p.pg,p.pat*100+d%7),n.iC1.setXYZ(a,S[0][0],S[0][1],S[0][2]),n.iC2.setXYZ(a,S[1][0],S[1][1],S[1][2]),n.iC3.setXYZ(a,S[2][0],S[2][1],S[2][2]),a++}),this.m.count=a,this.sims=o,a){this.m.instanceMatrix.needsUpdate=!0;for(let d in n)n[d].isInstancedBufferAttribute&&(n[d].needsUpdate=!0)}l&&(this.tex.needsUpdate=!0);let c=0,[h,u,f]=this.V;for(let d of t){let x=s[d],m=x.spi;if(x.cd>170||(x.vis.fade||0)>.4)continue;h.fromArray(m.e1),u.fromArray(m.e2).sub(h);let p=u.length()||1;u.divideScalar(p),this.q.setFromUnitVectors(this.up,u),this.X.compose(h,this.q,this.one.set(1,p/rt.poleL,1)),this.X.premultiply(x.vis.m),this.p.setMatrixAt(c++,this.X)}this.p.count=c,this.p.instanceMatrix.needsUpdate=!0}free(){this.tex.dispose(),this.U.uLogo.value.dispose()}};function Pv(r){let t=document.createElement("canvas");if(t.width=1024,t.height=352,r){let i=t.getContext("2d");i.imageSmoothingQuality="high",i.drawImage(r,0,0,1024,352)}let e=new En(t);return e.colorSpace=Be,e.anisotropy=8,e.generateMipmaps=!0,e.minFilter=ri,e}function Iv(r){let t=rt.poleL,e=[[0,0],[.018,0],[.022,.03],[.022,.11],[.036,.12],[.037,.5],[.037,t-.5],[.036,t-.12],[.022,t-.11],[.022,t-.03],[.018,t],[0,t]].map(a=>new Dt(a[0],a[1])),i=new cs(e,r?6:12),s=i.attributes.position.count,n=new Float32Array(s*3);for(let a=0;a<s;a++){let o=i.attributes.position.getY(a),l=o<.115||o>t-.115,c=Math.abs(o-.3)<.19||Math.abs(o-t+.3)<.19,h=l?[.55,.57,.6]:c?[.62,.02,.03]:[.018,.02,.024];n.set(h,a*3)}return i.setAttribute("color",new $e(n,3)),i}var xn=r=>{let t=String(r);return/[.e]/.test(t)?t:t+"."},Lv="vec3 rY(vec3 p,vec3 o,float a){p-=o;float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+o;} vec3 rN(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}",ad=`attribute vec3 aC; attribute vec4 aM; attribute vec3 aU; attribute vec4 iA; attribute vec4 iD; attribute vec3 iC1,iC2,iC3; varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform float uT; ${Lv}
vec3 hP(vec3 p,out float a){ a=0.; float k=aM.w; if(k>.5&&k<1.5){a=-iA.x; return rY(p,vec3(0.,0.,${xn(rt.gooZ)}),a);} if(k>1.5&&k<2.5){a=iA.y; return rY(p,vec3(0.,0.,${xn(rt.stern+.1)}),a);} if(k>4.5&&k<5.5){a=-iA.z; return rY(p,vec3(0.,0.,${xn(rt.mastZ-.1)}),a);} if(k>6.5&&k<7.5){a=-iA.z; float u=aU.x; p.x+=(sin(u*7.-uT*9.+iA.w)*.07+sin(u*12.-uT*15.)*.03)*u; p.y-=u*u*.10; return rY(p,vec3(0.,0.,3.72),a);} return p; }`,Ml=(r,t,e,i,s,n,a)=>{if(Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+e),i&&(r.vertexShader=r.vertexShader.replace("#include <beginnormal_vertex>",i)),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",s),n&&(r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+n)),a)for(let[o,l]of a)r.fragmentShader.includes(o)||console.warn("hiányzó árnyaló-részlet",o),r.fragmentShader=r.fragmentShader.replace(o,l)},od=`attribute vec4 iS,iJ,iD; attribute vec3 iC1,iC2; varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; uniform float uT; varying float vFl;
vec3 dA(float a){return vec3(-sin(a),0.,cos(a));} vec3 nA(float a){return vec3(-cos(a),0.,-sin(a));}
float flut(float u,float v,float s,float w){ float t=uT*(5.5+w*.42); return sin(u*6.2-t+v*4.+s)*.62+sin(u*11.5-t*1.63+v*8.3+s*1.7)*.30+sin(u*19.-t*2.3-v*13.+s*2.9)*.13; }`,Dv=`vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,fl=iS.z,w=iS.w; float y=mix(${xn(rt.P0)},${xn(rt.P1)},v); float c=${xn(rt.E)}*((1.-pow(v,1.05))*.905+.095)+.44*sin(3.1416*pow(v,.9))*(1.-.1*v); float dn=smoothstep(.9,1.35,abs(iS.x));
  float a=iS.x+cs*(.10+.20*dn+.05*clamp(w*.08,0.,1.))*pow(v,1.35)*2.1; vec3 o=vec3(0.,y,${xn(rt.gooZ-0)}-.05*sin(3.1416*v)); float ft=mix(.22,1.,smoothstep(0.,.09,v)); float d=(.088+.052*sin(3.1416*v)+.02*dn)*clamp(w*.16,.25,1.)*(1.-.55*fl)*c*ft; float f=4.*u*(1.-u)*(1.+.46*(1.-2.*u));
  float bt=.012*w*.12*sin(uT*7.+v*11.)*pow(u,3.); float A=fl*pow(u,1.25)*(.34-.10*v)*ft+.006*u; vec3 p=o+dA(a)*(u*c*(1.-.05*fl))+nA(a)*(cs*d*f+A*flut(u,v,iJ.w,w)+bt*cs); p.y+=u*.05*(1.-v); return p; }`,zv=`vec3 sP(vec2 q){ float u=max(q.x,0.),v=clamp(q.y,0.,1.),cs=iS.y,h=iJ.y,dr=1.-h,pile=smoothstep(-.02,.14,dr-v)*step(.004,dr),fl=max(iJ.z,min(1.,dr*3.)),w=iS.w; vec3 T=vec3(${rt.jibTack.map(xn)}),H=vec3(${rt.jibHead.map(xn)}); float vv=max(0.,v-dr); vec3 o=mix(T,H,vv); float c=${xn(rt.J)}*(1.-v)*(1.-.035*sin(3.1416*v))+.05; float a=iJ.x*(1.-.7*min(1.,dr*2.))+cs*.30*pow(v,1.25)*(1.+fl*.4); vec3 n=nA(a); float d=(.105+.03*sin(3.1416*v))*clamp(w*.16,.25,1.)*(1.-.6*fl)*c; float f=4.*u*(1.-u)*(1.+.42*(1.-2.*u));
  float A=(fl*.42)*pow(u,1.1)*(1.-.35*v)+.006*u; o+=n*cs*.09*sin(3.1416*v)*(1.-min(1.,dr*2.)); vec3 p=o+dA(a)*(u*c)+n*(cs*d*f+A*flut(u,v,iJ.w+3.,w)); p.y+=u*.16*(1.-v); if(pile>0.){ float ph=v*31.+u*1.6,r=.085+.045*sin(u*9.+v*5.)+.05*(1.-u); vec3 b=vec3(-cs*.10+cos(ph)*r*1.35+.05*sin(u*13.+v*7.),1.035-u*.085+(sin(ph)*.5+.5)*r*1.5,-3.92+u*(2.30+.12*sin(v*17.))); p=mix(p,b,pile); } return p; }`,Nv="vec3 transformed=pP;",ld="vec2 q0=uv; vec3 pP=sP(q0); float e=.012; vec3 du=sP(q0+vec2(e,0.))-sP(q0-vec2(e,0.)),dv=sP(q0+vec2(0.,e))-sP(q0-vec2(0.,e)); vec3 objectNormal=normalize(cross(du,dv)); vQ=q0; vC1=iC1; vC2=iC2; vDD=iD; vFl=iS.z;",hd=`
#ifdef SIMA
#define FADEOUT(k) diffuseColor.a=1.-k;
#else
#define FADEOUT(k) if(k>by4(gl_FragCoord.xy)) discard;
#endif
float by4(vec2 p){vec2 q=mod(floor(p),4.);float a=mod(q.x+q.y*2.,4.);return (mod(q.x*2.+q.y*3.+floor(a*.5),4.)*4.+mod(q.x+q.y*2.,4.)+.5)/16.;}`,Uv=hd+`varying vec2 vQ; varying vec3 vC1,vC2; varying vec4 vDD; varying float vFl; uniform sampler2D uAtl; uniform float uTr,uNightK,uT; 
float ln(float x,float c,float w){float f=fwidth(x)+1e-5;return 1.-smoothstep(w,w+f*1.2,abs(x-c));}
vec4 dc(vec2 q,vec4 r,vec2 o,vec2 s){ vec2 t=(q-r.xy)/(r.zw-r.xy); if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) return vec4(0.); if(!gl_FrontFacing) t.x=1.-t.x; return texture2D(uAtl,vDD.xy+(o+vec2(t.x,1.-t.y)*s)*vDD.z); }`,Fv=`FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y-q.x*.035,y,.0011)*.17; } for(int k=0;k<4;k++){ float y=.17+float(k)*.205; float len=.42+.10*float(k); float yy=q.y+q.x*.03; float in1=smoothstep(1.-len-.01,1.-len,q.x); shd-=ln(yy,y,.0042)*in1*.10; shd-=(ln(yy,y+.0055,.0008)+ln(yy,y-.0055,.0008))*in1*.20; } for(int k=0;k<3;k++){ float y=.34+float(k)*.22; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0011)*step(.04,q.x)*step(q.x,.93)*.55); }
 vec2 cr=q*vec2(1.,2.6); float pc=min(min(length(cr),length(cr-vec2(1.,0.))),length((q-vec2(.4,1.))*vec2(.6,3.2))); float rg=1.-smoothstep(.17,.172,pc); shd-=rg*.05+ln(pc,.172,.0016)*.16+ln(pc,.115,.0012)*rg*.12; shd-=(ln(q.x,.012,.004)+ln(q.x,.986,.003))*.14; cc=mix(cc,vC2,smoothstep(.862,.8635,q.y));
 vec4 nd=dc(q,vec4(.14,.545,.80,.645),vec2(0.,.28),vec2(.5,.22)); cc=mix(cc,nd.rgb,nd.a*.96); vec4 bd=dc(q,vec4(.20,.240,.70,.392),vec2(0.,.5),vec2(.5,.5)); cc=mix(cc,bd.rgb,bd.a*.97); vec4 hd=dc(q,vec4(.10,.100,.84,.152),vec2(0.,.0),vec2(1.,.20)); cc=mix(cc,mix(hd.rgb,vC2,1.),hd.a*.95); diffuseColor.rgb=cc*shd;`,kv="FADEOUT(vDD.w) vec2 q=vQ; vec3 cc=vC1; float shd=1.; for(int k=1;k<8;k++){ float y=float(k)/8.; shd-=ln(q.y+q.x*.05,y,.0013)*.15; } for(int k=0;k<2;k++){ float y=.33+float(k)*.27; cc=mix(cc,vec3(.05,.06,.09),ln(q.y,y,.0012)*step(.06,q.x)*step(q.x,.9)*.5); } vec2 cr=q*vec2(1.,2.6); float pc=min(length(cr),length(cr-vec2(1.,0.))); float rg=1.-smoothstep(.2,.202,pc); shd-=rg*.05+ln(pc,.202,.0016)*.15; shd-=(ln(q.x,.012,.005)+ln(q.x,.985,.004))*.12; /* áramlásjelző szálak: simán hátrafelé, élesedéskor felkapja őket a szél */ for(int k=0;k<3;k++){ float fk=float(k),x=(q.x-.15)/.14; if(x>0.&&x<1.){ float up=vFl*(1.5+.7*sin(uT*8.5+fk*2.1))+.10*sin(uT*7.+fk*1.9+x*4.)*x; float yy=.27+fk*.19+x*.034*up-x*.004; cc=mix(cc,gl_FrontFacing?vec3(.72,.03,.03):vec3(.02,.42,.10),ln(q.y,yy,.0013)); } } diffuseColor.rgb=cc*shd;",Ov=`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ vec3 Ld=directionalLights[0].direction; float tl=max(dot(-normal,Ld),0.); float sT=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 { DirectionalLightShadow ds=directionalLightShadows[0]; vec4 sc=vDirectionalShadowCoord[0]; sc.z-=.0024*sc.w; sT=receiveShadow?getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,sc):1.; }
#endif
 vec3 tc=diffuseColor.rgb; tc=tc*mix(vec3(1.),tc,.45); reflectedLight.directDiffuse+=tc*directionalLights[0].color*(.75*tl+.10)*uTr*sT*.3183; }
#endif
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.86,.66)*uNightK*mix(.085,.018,vQ.y);`;function cd(r,t,e){let i=r==="main"?Dv:zv,s=r==="main"?Fv:kv,n=new mi({roughness:.72,metalness:0,side:De,envMapIntensity:.8});e&&(n.alphaToCoverage=!0,n.defines={...n.defines,SIMA:1}),n.onBeforeCompile=o=>Ml(o,t,od+i,r==="main"?ld:ld.replace("vFl=iS.z","vFl=iJ.z"),Nv,Uv,[["#include <color_fragment>",`#include <color_fragment>
`+s],["#include <lights_fragment_end>",Ov]]),n.customProgramCacheKey=()=>"sail-"+r;let a=new Rn({side:De});return a.onBeforeCompile=o=>Ml(o,t,od+i,null,"vQ=uv;vC1=iC1;vC2=iC2;vDD=iD;vFl=iS.z; vec3 transformed=sP(uv);"),a.customProgramCacheKey=()=>"sail-d-"+r,[n,a]}function Bv(r,t){let e=new mi({roughness:.4,metalness:0,envMapIntensity:1});t&&(e.alphaToCoverage=!0,e.defines={...e.defines,SIMA:1}),e.onBeforeCompile=s=>Ml(s,r,ad,"float hA; vec3 hp=hP(position,hA); vec3 objectNormal=rN(normal,hA); vL=position; vM=aM; vU=aU; vC=aM.z>.5&&aM.z<1.5||aM.z>5.5&&aM.z<6.5?iC1:aC; vC2=iC2; vC3=iC3; vD=iD;","vec3 transformed=hp;",`varying vec3 vC; varying vec4 vM; varying vec3 vU; varying vec3 vL; varying vec3 vC2; varying vec3 vC3; varying vec4 vD; uniform sampler2D uAtl; uniform float uNightK; ${hd} float bnd(float x,float a,float b){float f=fwidth(x)+1e-5;return smoothstep(a-f,a+f,x)*(1.-smoothstep(b-f,b+f,x));}`,[["#include <color_fragment>",`#include <color_fragment>
      FADEOUT(vD.w) vec3 cc=vC; float z=floor(vM.z+.5); float em=0.; if(z==1.&&vL.y<.34){ cc=mix(cc,vC2,bnd(vL.y,.105,.172)); cc=mix(cc,vC3,bnd(vL.y,.192,.216)); cc=mix(vec3(.03,.045,.08),cc,smoothstep(.018,.030,vL.y)); }
      if(z==5.){ float dd=length(vViewPosition); float gr=sin(vL.x*260.)*sin(vL.z*260.); cc=vec3(.50,.52,.545)*(1.+gr*.10*(1.-smoothstep(3.,14.,dd))); }
      if(z==6.){ vec4 t=texture2D(uAtl,vD.xy+vec2(vU.x,(1.-vU.y)*.20)*vD.z); cc=mix(cc,t.rgb,t.a); if(vL.y<.34) cc=mix(cc,vC,0.); }
      if(z==7.){ cc=vec3(.01,.02,.03); em=.55*step(.5,fract(vL.y*31.+.1))*step(.25,fract(vL.x*24.)); }
      diffuseColor.rgb=cc;`],["#include <roughnessmap_fragment>","float roughnessFactor=vM.x;"],["#include <metalnessmap_fragment>","float metalnessFactor=vM.y;"],["#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.25,.9,1.)*em*(.25+uNightK);`]]),e.customProgramCacheKey=()=>"hajotest";let i=new Rn;return i.onBeforeCompile=s=>Ml(s,r,ad,null,"float hA; vec3 transformed=hP(position,hA); vL=position;vM=aM;vU=aU;vC=aC;vC2=iC2;vC3=iC3;vD=iD;"),i.customProgramCacheKey=()=>"hajotest-d",[e,i]}function ud(r,t,e){let i=e?2048:1024,s=i/4,n=document.createElement("canvas");n.width=n.height=i;let a=n.getContext("2d"),o="Manrope, 'Arial Black', Arial, sans-serif",l=(h,u,f,d)=>{do a.font=`${d} ${f}px ${o}`,f-=1;while(a.measureText(h).width>u&&f>8)};r.forEach((h,u)=>{let f=u%4*s,d=(u>>2)*s,x=s/512,m=_=>{let w=parseInt(_.slice(1),16);return(w>>16)*.3+(w>>8&255)*.59+(w&255)*.11},p=m(h.hull)>140?h.s1&&m(h.s1)<150?h.s1:"#12295c":"#ffffff";if(a.textAlign="center",a.textBaseline="middle",h.logo){let _=h.logo,w=92*x,M=w*_.width/_.height;a.drawImage(_,f+s/2-Math.min(M,490*x)/2,d+5*x,Math.min(M,490*x),Math.min(w,490*x*_.height/_.width))}else a.fillStyle=p,l(h.n,480*x,78*x,"italic 900"),a.fillText(h.n,f+s/2,d+53*x);a.fillStyle=h.numc||(m(h.main)>140?"#14233f":"#ffffff"),l(h.num,244*x,104*x,"900"),a.fillText(h.num,f+s/4,d+202*x);let g=f+128*x,y=d+384*x,S=116*x;h.face?(a.save(),a.beginPath(),a.arc(g,y,S,0,7),a.clip(),a.drawImage(h.face,g-S,y-S,S*2,S*2),a.restore(),a.lineWidth=11*x,a.strokeStyle="#ffffff",a.beginPath(),a.arc(g,y,S-5*x,0,7),a.stroke()):h.me||Hv(a,g,y,S*.92,h,u)});let c=new En(n);return c.colorSpace=Be,c.anisotropy=8,c.generateMipmaps=!0,c.minFilter=ri,c.flipY=!1,c}function Hv(r,t,e,i,s,n){r.save(),r.translate(t,e),r.fillStyle=s.mb,r.strokeStyle=s.mb,r.lineWidth=i*.13,r.lineCap="round",r.lineJoin="round";let a=o=>{r.beginPath(),o.forEach((l,c)=>c?r.lineTo(l[0]*i,l[1]*i):r.moveTo(l[0]*i,l[1]*i))};switch(n%8){case 0:a([[0,-1],[.24,-.3],[.95,-.3],[.38,.14],[.59,.85],[0,.42],[-.59,.85],[-.38,.14],[-.95,-.3],[-.24,-.3]]),r.closePath(),r.fill();break;case 1:r.beginPath(),r.moveTo(-i,-i*.1),r.quadraticCurveTo(-i*.4,-i*.8,0,0),r.quadraticCurveTo(i*.4,-i*.8,i,-i*.1),r.quadraticCurveTo(i*.4,-i*.3,0,i*.45),r.quadraticCurveTo(-i*.4,-i*.3,-i,-i*.1),r.fill();break;case 2:for(let o=0;o<3;o++){r.beginPath();for(let l=0;l<=20;l++){let c=(-1+l/10)*i,h=(o*.5-.5)*i+Math.sin(l/20*me*1.5)*i*.16;l?r.lineTo(c,h):r.moveTo(c,h)}r.stroke()}break;case 3:a([[0,-1],[.8,0],[0,1],[-.8,0]]),r.closePath(),r.fill();break;case 4:a([[.15,-1],[-.55,.12],[-.05,.12],[-.2,1],[.6,-.25],[.08,-.25]]),r.closePath(),r.fill();break;case 5:r.beginPath(),r.arc(0,0,i*.8,0,7),r.stroke(),r.beginPath(),r.arc(0,0,i*.36,0,7),r.fill();break;case 6:a([[-.1,-1],[-.1,.7],[-.9,.7]]),r.closePath(),r.fill(),a([[.08,-.8],[.85,.7],[.08,.7]]),r.closePath(),r.fill();break;default:r.beginPath();for(let o=0;o<8;o++){let l=o/8*me;r.moveTo(Math.cos(l)*i*.5,Math.sin(l)*i*.5),r.lineTo(Math.cos(l)*i,Math.sin(l)*i)}r.stroke(),r.beginPath(),r.arc(0,0,i*.42,0,7),r.fill()}r.restore()}var ys=r=>Vi.col(r),bl=class{constructor(t,e,i){this.E=t,this.b=e;let s=this.N=e.length,n=t.Q;this.g=new ei,this.U={uT:{value:0},uAtl:{value:null},uTr:{value:.85},uNightK:{value:0}},this.setAtlas(i&&i.atlas),this.nNear=n.near;let a=mh(!1),o=mh(!0);this.triHi=a.userData.tris,this.triLo=o.userData.tris;let[l,c]=Bv(this.U,n.msaa>1),h=(S,_,w,M,v)=>{let b=S;v.forEach(([A,L])=>b.setAttribute(A,new ni(new Float32Array(M*L),L).setUsage(Oi)));let R=new Si(b,_,M);return R.customDepthMaterial=w,R.frustumCulled=!1,R.castShadow=R.receiveShadow=!!n.shadow,R.instanceMatrix.setUsage(Oi),this.g.add(R),R},u=[["iA",4],["iD",4],["iC1",3],["iC2",3],["iC3",3]],f=[["iS",4],["iJ",4],["iD",4],["iC1",3],["iC2",3]];this.hi=h(a,l,c,s,u),this.lo=h(o,l,c,s,u),this.lo.castShadow=!1;let d=(S,_)=>{let w=new wi(1,1,S,_);return w.translate(.5,.5,0),w},x=n.lite,[m,p]=cd("main",this.U,n.msaa>1),[g,y]=cd("jib",this.U,n.msaa>1);this.main=h(d(x?12:20,x?18:30),m,p,s,f),this.jib=h(d(x?9:14,x?14:24),g,y,s,f);{let S=new Vi,_=.79,w=.8;S.quad([-w,_,3.96],[w,_,3.96],[w,_+.02,.5],[-w,_+.02,.5]),S.quad([-.42,.04,3.948],[.42,.04,3.948],[.74,.22,3.948],[-.74,.22,3.948]),S.quad([-.74,.22,3.948],[.74,.22,3.948],[w,_,3.948],[-w,_,3.948]),this.lid=new Si(S.build(),new Vs({colorWrite:!1}),s),this.lid.frustumCulled=!1,this.lid.renderOrder=-15,this.g.add(this.lid),t.hideRefl.push(this.lid)}this.rp=new yl(t,e,x?2:6),this.g.add(this.rp.m),this.spn=null;for(let S of[this.hi,this.lo,this.main,this.jib])S.renderOrder=-20;this.M=new Yt,this.q=new Xe,this.e=new Li(0,0,0,"YXZ"),this.v=new F,this.s1=new F(1,1,1),this.wv={},e.forEach((S,_)=>{let w=S.look;S.col={h:ys(w.hull),s1:ys(w.s1),s2:ys(w.s2),main:ys(w.main),mb:ys(w.mb),jib:ys(w.jib),sp:w.spin.map(ys)},S.vis=Object.assign({cs:S.side,fl:0,jf:0,ja:.2,jh:1,y:0,pitch:0,roll:0,seed:_*2.37,k:0,m:new Yt,cell:[_%4/4,(_>>2)/4,.25,0]},{})}),this.spn=new _l(t,e,this.U,n.sims,i&&i.logo),this.g.add(this.spn.g)}setAtlas(t){t&&(this.U.uAtl.value&&this.U.uAtl.value.dispose(),this.U.uAtl.value=t)}anim(t,e,i){let s=t.vis,n=Math.abs(t.awa)/ut,a=this.E.water,o=t.side;s.cs=xi(s.cs,o,e*(Math.abs(s.cs)<.55?2:3.4));let l=1-Math.abs(s.cs),c=tt((29-n)/13,0,1)+t.ease*.85+l*.9;s.fl=Ee(s.fl,tt(c,0,1),6,e),s.jf=Ee(s.jf,tt((28-n)/11,0,1)+t.ease*.8+l*.9+(n>120?.35:0),6,e);let h=tt((n-19)*.78,8,58)*ut+t.ease*20*ut;s.ja=Ee(s.ja,t.side*h,4.2,e),s.jh=xi(s.jh,t.spT>.5||t.spi&&t.spi.h>.5?0:1,e*.8);let u=this.wv,f=Math.sin(t.h),d=-Math.cos(t.h),x=a.h(t.x+f*2.6,t.z+d*2.6,i),m=a.h(t.x-f*2.6,t.z-d*2.6,i),p=a.h(t.x+d*-1.1,t.z+f*1.1,i),g=a.h(t.x-d*-1.1,t.z-f*1.1,i),y=(x+m+p+g)/4,S=jt(6.5,11,t.v),_=Math.sin(s.roll||0)**2;s.y=Ee(s.y,y*.88-.035+_*.7+S*.055,7,e),s.pitch=Ee(s.pitch,Math.atan2(x-m,5.2)*.82-_*.105-.004+S*.016-.008*tt(t.sp,0,1),6,e),s.roll=Ee(s.roll,-t.heel+Math.atan2(g-p,2.2)*.35+(t.sp>.7?Math.sin(i*1.35+s.seed)*.05:0),5,e)}update(t,e,i){let s=this.b,n=this.U;n.uT.value=e,n.uNightK.value=this.E.sky.st.night||0;let a=i.position,o=s.map((f,d)=>(this.anim(f,t,e),f.cd=Math.hypot(f.x-a.x,f.z-a.z,a.y-2),d)).sort((f,d)=>s[f].cd-s[d].cd),l=0,c=0,h=(f,d,x)=>{f.array[d*3]=x[0],f.array[d*3+1]=x[1],f.array[d*3+2]=x[2]},u=(f,d,x,m,p,g)=>{f.array[d*4]=x,f.array[d*4+1]=m,f.array[d*4+2]=p,f.array[d*4+3]=g};o.forEach((f,d)=>{let x=s[f],m=x.vis,p=x.col;this.e.set(m.pitch,-x.h,m.roll),this.q.setFromEuler(this.e),this.v.set(x.x,m.y,x.z),this.M.compose(this.v,this.q,this.s1),m.m.copy(this.M),this.lid.setMatrixAt(d,this.M);let g=d<this.nNear&&x.cd<95,y=g?this.hi:this.lo,S=g?l++:c++,_=y.geometry.attributes;y.setMatrixAt(S,this.M),u(_.iA,S,x.boom,x.rud*.52,x.awa,m.seed),u(_.iD,S,m.cell[0],m.cell[1],m.cell[2],m.fade||0),h(_.iC1,S,p.h),h(_.iC2,S,p.s1),h(_.iC3,S,p.s2);for(let w of[this.main,this.jib]){let M=w.geometry.attributes;w.setMatrixAt(d,this.M),u(M.iS,d,x.boom,m.cs,m.fl,x.aws),u(M.iJ,d,m.ja,m.jh,tt(m.jf,0,1),m.seed),u(M.iD,d,m.cell[0],m.cell[1],m.cell[2],m.fade||0),h(M.iC1,d,w===this.main?p.main:p.jib),h(M.iC2,d,p.mb)}}),this.spn.update(o,t,e),this.rp.update(o,e),this.hi.count=l,this.lo.count=c,this.main.count=this.jib.count=s.length,this.ndraw=[l,c],this.lid.instanceMatrix.needsUpdate=!0;for(let f of[this.hi,this.lo,this.main,this.jib]){f.instanceMatrix.needsUpdate=!0;let d=f.geometry.attributes;for(let x in d)d[x].isInstancedBufferAttribute&&(d[x].needsUpdate=!0)}}free(){this.spn.free(),this.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose(),t.customDepthMaterial&&t.customDepthMaterial.dispose(),t.dispose&&t.dispose()}),this.U.uAtl.value&&this.U.uAtl.value.dispose()}};var lr=34,fd=.32,Sl=class{constructor(t,e){this.E=t,this.b=e;let i=e.length,s=lr+1;this.H=e.map(u=>({p:[],t:0,x:u.x,z:u.z}));let n=i*3*s*2;this.pos=new Float32Array(n*3),this.at=new Float32Array(n*4),this.dir=new Float32Array(n*2);let a=[];for(let u=0;u<i*3;u++)for(let f=0;f<lr;f++){let d=(u*s+f)*2;a.push(d,d+1,d+2,d+1,d+3,d+2)}let o=this.g=new Fe;o.setAttribute("position",new $e(this.pos,3).setUsage(Oi)),o.setAttribute("aK",new $e(this.at,4).setUsage(Oi)),o.setAttribute("aN",new $e(this.dir,2).setUsage(Oi)),o.setIndex(a),this.m=new ve({transparent:!0,depthTest:!1,depthWrite:!1,side:De,blending:ds,blendSrc:Ri,blendDst:Ri,blendSrcAlpha:Ri,blendDstAlpha:Ri,vertexShader:"attribute vec4 aK; attribute vec2 aN; varying vec4 vK; varying vec2 vN; void main(){vK=aK;vN=aN;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec4 vK; varying vec2 vN; void main(){ float s=vK.x,a=vK.y,k=vK.z,ty=vK.w; float e=1.-s*s; vec4 o=vec4(0.);
        if(ty<.5){ float f=exp(-a*5.2)*k; float cr=exp(-pow((s-.15)*2.6,2.)); o.r=cr*f*1.05*(1.-smoothstep(0.,.16,abs(s-.15)-.30)); float sl=-(s-.15)*exp(-pow((s-.15)*2.1,2.))*k*(1.-a)*exp(-a*1.7)*.62; o.ba=vN*sl; }
        else { float f=k*exp(-a*3.1); o.r=e*f*(.95-.35*abs(s))*smoothstep(0.,.02,a+.02); o.g=pow(e,.7)*k*pow(1.-a,1.4)*.95; float rp=sin(s*7.)*e*k*(1.-a)*.05; o.ba=vN*rp; }
        gl_FragColor=o; }`}),this.mesh=new pe(o,this.m),this.mesh.frustumCulled=!1,t.wsc.add(this.mesh);let l=new wi(1,1);l.rotateX(-Math.PI/2),this.nk=i+14,l.setAttribute("aE",new ni(new Float32Array(this.nk*4),4)),this.hm=new ve({transparent:!0,depthTest:!1,depthWrite:!1,side:De,blending:ds,blendSrc:Ri,blendDst:Ri,blendSrcAlpha:Ri,blendDstAlpha:Ri,vertexShader:"attribute vec4 aE; varying vec2 vU; varying vec4 vE; void main(){vU=uv*2.-1.;vE=aE;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; varying vec4 vE; void main(){ vec2 u=vU; float k=vE.x; float r; if(vE.z<.5){ float bw=mix(1.,.28,smoothstep(-.1,1.,u.y)); r=length(vec2(u.x/(bw*.52+.0),u.y/.86)); } else r=length(u)/.62; float ring=smoothstep(1.32,1.02,r)*smoothstep(.55,.98,r); float f=ring*k*(vE.z<.5?mix(.45,1.35,smoothstep(-.2,.95,u.y)):1.); gl_FragColor=vec4(f,ring*.15,0.,0.); }"}),this.hull=new Si(l,this.hm,this.nk),this.hull.frustumCulled=!1,t.wsc.add(this.hull),this.M=new Yt,this.Q=new Xe,this.up=new F(0,1,0),this.v1=new F,this.v2=new F;let c=this.np=t.Q.lite?160:420,h=new hs;h.setAttribute("position",new ce([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]),this.pa=new ni(new Float32Array(c*4),4),this.pb=new ni(new Float32Array(c*4),4),h.setAttribute("aA",this.pa),h.setAttribute("aB",this.pb),h.instanceCount=c,this.sm=new ve({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uC:{value:new F(1,1,1)}},vertexShader:"attribute vec4 aA,aB; uniform float uT; varying vec2 vU; varying float vA; void main(){ float t=uT-aA.w,l=aB.w; float k=t/l; if(t<0.||k>1.){gl_Position=vec4(2.,2.,2.,1.);vU=vec2(0.);vA=0.;return;} vec3 p=aA.xyz+aB.xyz*t+vec3(0.,-4.9*t*t,0.); vec4 v=viewMatrix*vec4(p,1.); float s=(.028+.11*k)*(.7+.6*fract(aA.w*7.31)); v.xy+=position.xy*s; vU=position.xy; vA=(1.-k)*.62*smoothstep(0.,.08,k); gl_Position=projectionMatrix*v; }",fragmentShader:"varying vec2 vU; varying float vA; uniform vec3 uC; void main(){ float r=dot(vU,vU); if(r>1.) discard; gl_FragColor=vec4(uC,(1.-r)*vA); }"}),this.sp=new pe(h,this.sm),this.sp.frustumCulled=!1,this.sp.renderOrder=30,t.sc.add(this.sp),t.hideRefl.push(this.sp),this.pi=0}spray(t,e,i,s,n,a,o,l){let c=this.pi=(this.pi+1)%this.np;this.pa.array.set([t,e,i,o],c*4),this.pb.array.set([s,n,a,l],c*4),this.pd=!0}reset(){this.H.forEach((t,e)=>{t.p.length=0,t.t=0})}put(t,e,i,s,n,a,o,l,c){let h=this.pos,u=this.at;h[t*3]=e,h[t*3+1]=0,h[t*3+2]=i,u[t*4]=s,u[t*4+1]=n,u[t*4+2]=a,u[t*4+3]=o,this.dir[t*2]=l,this.dir[t*2+1]=c}update(t,e,i,s){let n=lr+1,a=this.E.sky.st;this.b.forEach((c,h)=>{let u=this.H[h];u.t+=t,(!u.p.length||Math.hypot(c.x-u.p[0].x,c.z-u.p[0].z)>30)&&(u.p=[{x:c.x,z:c.z,h:c.h,v:c.v,t:e}]),u.t>fd&&(u.t=0,u.p.unshift({x:c.x,z:c.z,h:c.h,v:Math.max(0,c.v),t:e}),u.p.length>lr&&(u.p.length=lr));let f=u.p,d=f.length,x=Math.cos(.62);for(let g=0;g<n;g++){let y,S,_,w,M;if(g===0)y=c.x,S=c.z,_=c.h,w=Math.max(0,c.v),M=e;else{let Rt=f[g-1<d?g-1:d-1];y=Rt.x,S=Rt.z,_=Rt.h,w=Rt.v,M=Rt.t}let v=e-M,b=tt(v/(lr*fd),0,1),R=Math.sin(_),A=-Math.cos(_),L=-A,C=R,P=tt((w-.8)/7,0,1.15),z=.35+v*(.62+w*.13),k=.55+v*.3,H=y+R*3.7,B=S+A*3.7;for(let Rt=0;Rt<2;Rt++){let j=Rt?1:-1,pt=L*j*x,bt=C*j*x,Pt=((h*3+Rt)*n+g)*2;this.put(Pt,H+L*j*(z-k),B+C*j*(z-k),-1,b,P,0,pt,bt),this.put(Pt+1,H+L*j*(z+k),B+C*j*(z+k),1,b,P,0,pt,bt)}let $=.95+v*.14,W=P*.95,Z=y-R*3.2,at=S-A*3.2,dt=((h*3+2)*n+g)*2;this.put(dt,Z-L*$,at-C*$,-1,b,W,1,L,C),this.put(dt+1,Z+L*$,at+C*$,1,b,W,1,L,C)}let m=g=>tt((g-.8)/7,0,1.15);this.Q.setFromAxisAngle(this.up,-c.h),this.M.compose(this.v1.set(c.x,0,c.z),this.Q,this.v2.set(5.6,1,10.4)),this.hull.setMatrixAt(h,this.M);let p=this.hull.geometry.attributes.aE.array;if(p[h*4]=.16+m(c.v)*.62,p[h*4+2]=0,c.cd<70&&c.v>3.6&&c.vis){let g=(c.v-3.4)*.5+Math.max(0,c.vis.pitch*-14);for(c._sp=(c._sp||0)+t*g*(this.E.Q.lite?5:14);c._sp>1;){c._sp--;let y=Math.random()<.5+c.side*.12?-1:1,S=Math.sin(c.h),_=-Math.cos(c.h),w=Math.cos(c.h),M=Math.sin(c.h),v=3.6-Math.random()*1.2,b=.3+Math.random()*.25,R=1.1+Math.random()*1.5;this.spray(c.x+S*v+w*y*b,.1+Math.random()*.15,c.z+_*v+M*y*b,w*y*R+S*c.v*.55,1.1+Math.random()*(1.1+c.v*.12),M*y*R+_*c.v*.55,e,.45+Math.random()*.5)}}});let o=this.b.length;(i||[]).forEach(c=>{if(o>=this.nk)return;let h=c.k==="kerulo"?4.2:2.4;this.M.makeScale(h,1,h),this.M.setPosition(c.x,0,c.z),this.hull.setMatrixAt(o,this.M);let u=this.hull.geometry.attributes.aE.array;u[o*4]=.34+tt(c.hit||0,0,1)*.6,u[o*4+2]=1,o++}),this.hull.count=o,this.hull.instanceMatrix.needsUpdate=!0,this.hull.geometry.attributes.aE.needsUpdate=!0;for(let c of["position","aK","aN"])this.g.attributes[c].needsUpdate=!0;this.sm.uniforms.uT.value=e;let l=.42+.5*Math.min(1,a.sunI/3);this.sm.uniforms.uC.value.set(a.amb[0]*.8+a.sun[0]*a.sunI*.22,a.amb[1]*.8+a.sun[1]*a.sunI*.22,a.amb[2]*.8+a.sun[2]*a.sunI*.22),this.pd&&(this.pa.needsUpdate=this.pb.needsUpdate=!0,this.pd=!1)}free(){[this.g,this.hull.geometry,this.sp.geometry].forEach(t=>t.dispose()),[this.m,this.hm,this.sm].forEach(t=>t.dispose())}};var pd=(r,t,e)=>{let i=document.createElement("canvas");i.width=r,i.height=t,e(i.getContext("2d"),r,t);let s=new En(i);return s.colorSpace=Be,s.anisotropy=8,s.wrapS=Fi,s},Vv={kerulo:["#ff5a12","#ffffff","#0f2350"],rajt:["#ffd21a","#ffffff","#0f2350"],cel:["#1552c8","#ffffff","#ffffff"],kapu:["#ff5a12","#ffffff","#0f2350"]};function Gv(r,t){let e=Vv[r];return pd(1024,512,(i,s,n)=>{i.fillStyle=e[0],i.fillRect(0,0,s,n);let a=n*.3,o=n*.72;if(i.fillStyle=e[1],i.fillRect(0,a,s,o-a),i.fillStyle="rgba(20,30,60,.9)",i.fillRect(0,a-4,s,4),i.fillRect(0,o,s,4),r==="cel"){let l=(o-a)/4;for(let c=0;c<s/l;c++)for(let h=0;h<4;h++)i.fillStyle=(c+h)%2?"#ffffff":"#1552c8",i.fillRect(c*l,a+h*l,l+.5,l+.5)}else for(let l=0;l<4;l++){let c=(l+.5)*s/4;i.textAlign="center",i.textBaseline="middle",t&&(i.fillStyle=e[2],i.font="900 215px Manrope, 'Arial Black', Arial, sans-serif",i.fillText(t,c,(a+o)/2+10))}i.fillStyle="rgba(255,255,255,.55)";for(let l=0;l<4;l++)i.fillRect(l*s/4-7,0,14,a-4);i.fillStyle="rgba(0,0,0,.16)";for(let l=0;l<8;l++)i.fillRect(l*s/8-1.5,0,3,a-4),i.fillRect(l*s/8-1.5,o+4,3,n);i.fillStyle="rgba(255,255,255,.85)";for(let l=0;l<s;l+=13)i.fillRect(l,a-13,7,2.5),i.fillRect(l,o+11,7,2.5)})}function dd(r,t){let e=[];for(let n=0;n<=26;n++){let a=n/26,o=a*t,l=Math.min(a,1-a)/.2,c=r*(l<1?Math.sqrt(1-(1-l)*(1-l)):1)*(1+.028*Math.cos((a-.5)*me*3));e.push(new Dt(Math.max(.001,c),o))}return new cs(e,40)}var wl=class{constructor(t,e){this.E=t,this.race=e,this.g=new ei,this.list=[];let i=t.Q,s=this.bg=dd(.92,2.35),n=this.sg=dd(.55,1.5),a=new Vi;a.color("#c9cdd1",.2,1);for(let l=0;l<4;l++){let c=l/4*me+.39;a.color("#1c2b52",.8),a.box(Math.cos(c)*.93,.62,Math.sin(c)*.93,.05,.5,.12,.01,[0,-c,0]),a.color("#c9cdd1",.2,1);let h=[];for(let u=0;u<=12;u++){let f=u/12*me;h.push([Math.cos(c)*(.98+.055*Math.cos(f)),.5+.055*Math.sin(f),Math.sin(c)*(.98+.055*Math.cos(f))])}a.tube(h,.011,6,{caps:!1})}a.color("#e9ecef",.5),a.cyl([.3,2.3,.1],[.3,2.37,.1],.055,.05,10),a.color("#2b3138",.5),a.cyl([0,2.3,0],[0,2.46,0],.07,.06,12),this.rg=a.build(),this.rm=new mi({vertexColors:!1}),this.rm.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aC;attribute vec4 aM;varying vec3 vC;varying vec2 vRM;`).replace("#include <begin_vertex>","vec3 transformed=position;vC=aC;vRM=aM.xy;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;varying vec2 vRM;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vRM.y;")};let o=(l,c,h)=>{let u=new ei,f=c==="kerulo",d=Gv(c,h),x=new mi({map:d,roughness:.34,envMapIntensity:.9,emissiveMap:d,emissive:new Kt(0,0,0)}),m=new pe(f?s:n,x);if(m.castShadow=m.receiveShadow=!!i.shadow,u.add(m),f){let p=new pe(this.rg,this.rm);p.castShadow=!!i.shadow,u.add(p)}this.g.add(u),this.list.push({m:l,G:u,kind:c,n:h,mat:x,s:Math.random()*9,big:f})};e.marks.forEach(l=>o(l,"kerulo",l.n)),e.sm.forEach(l=>o(l,l.k==="rajt"?"rajt":"cel","")),this.flags(),this.rcBoat(),this.arc(),this.lights()}flags(){let t=pd(1024,256,a=>{let o=(c,h)=>{a.save(),a.translate(c%8*128,(c>>3)*128),a.beginPath(),a.rect(0,0,128,128),a.clip(),h(),a.restore()},l=(c,h,u,f,d)=>{a.fillStyle=c,a.fillRect(h,u,f,d)};o(0,()=>{l("#cd2a3e",0,0,128,43),l("#ffffff",0,43,128,42),l("#436f4d",0,85,128,43)}),o(1,()=>l("#ff6a13",0,0,128,128)),o(2,()=>{l("#12378f",0,0,128,128),l("#ffffff",40,40,48,48)}),o(3,()=>{l("#ffffff",0,0,128,128),a.strokeStyle="#12378f",a.lineWidth=30,a.beginPath(),a.moveTo(64,0),a.lineTo(64,128),a.moveTo(0,64),a.lineTo(128,64),a.stroke()}),o(4,()=>{for(let c=0;c<6;c++)for(let h=0;h<6;h++)l((c+h)%2?"#ffffff":"#1552c8",c*21.4,h*21.4,22,22)}),o(5,()=>{l("#ffffff",0,0,128,128),l("#c8141f",0,0,128,26),l("#12295c",0,102,128,26),a.fillStyle="#12295c",a.font="italic 900 44px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("Z",64,66)}),o(6,()=>{l("#12378f",0,0,128,128),a.fillStyle="#ffffff",a.font="900 60px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("RC",64,68)}),o(7,()=>{l("#ffd21a",0,0,128,128),l("#111111",0,0,64,128)}),o(8,()=>l("#1450c8",0,0,128,128))}),e=this.nf=18,i=new wi(1,1,14,6);i.translate(.5,-.5,0),i.setAttribute("aF",new ni(new Float32Array(e*4),4));let s=this.fu={uT:{value:0},uFl:{value:t}},n=this.fm=new mi({roughness:.8,side:De});n.onBeforeCompile=a=>{Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aF; uniform float uT; varying vec2 vQ; varying float vI; vec3 fp(vec2 q){float u=max(q.x,0.),v=q.y;float w=sin(u*8.-uT*(7.+aF.z)+v*1.7+aF.y)*.10+sin(u*15.-uT*13.+aF.y*2.)*.035;return vec3(u*(1.-.06*u),v-u*u*.10*(1.-aF.w*.8),w*pow(u,.8));}`).replace("#include <beginnormal_vertex>","vec2 q0=position.xy; vec3 a1=fp(q0+vec2(.02,0.))-fp(q0-vec2(.02,0.)); vec3 objectNormal=normalize(vec3(-a1.z,0.,a1.x)); vQ=uv; vI=aF.x;").replace("#include <begin_vertex>","vec3 transformed=fp(q0);"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uFl; varying vec2 vQ; varying float vI;`).replace("#include <color_fragment>","float fi=floor(vI+.5); vec4 ft=texture2D(uFl,vec2((mod(fi,8.)+clamp(vQ.x,.02,.98))/8.,1.-(floor(fi/8.)+1.-clamp(vQ.y,.02,.98))*.5)); diffuseColor.rgb=ft.rgb;")},this.fl=new Si(i,n,e),this.fl.frustumCulled=!1,this.fl.count=0,this.g.add(this.fl),this.FL=[]}addFlag(t){let e=Object.assign({x:0,y:2,z:0,w:.9,h:.6,i:0,on:1,k:1,s:this.FL.length*1.7},t);return this.FL.push(e),e}rcBoat(){let t=new Vi,e=(m,p)=>{for(let g=1;g<m.length;g++)if(p<=m[g][0]){let y=m[g-1],S=m[g],_=(p-y[0])/(S[0]-y[0]),w=_*_*(3-2*_);return Y(y[1],S[1],Y(_,w,.5))}return m[m.length-1][1]},i=[[0,1.55],[.3,1.78],[.6,1.7],[.8,1.25],[.93,.6],[1,.05]],s=[[0,1.05],[.45,1.12],[1,1.85]],n=[[0,-.35],[.6,-.45],[.9,-.2],[1,.25]],a=m=>Y(5.3,-5.7,m),o=(m,p,g)=>{let y=e(i,m),S=e(s,m),_=e(n,m),w=jt(.5,1,m),M=p*Math.PI/2;return[g*y*Math.pow(Math.sin(M),Y(.55,1.35,w)),Y(_,S,1-Math.pow(Math.cos(M),Y(.85,1.25,w))),a(m)+Math.pow(m,7)*.9*(1-p)]};for(let m of[1,-1]){t.color("#f7f8f9",.18),t.grid((y,S)=>o(y,S,m),40,14,{flip:m<0}),t.color("#12295c",.25);let p=[],g=[];for(let y=0;y<=30;y++){let S=y/30,_=o(S,.8,m),w=o(S,.985,m);p.push([_[0]+m*.012,_[1],_[2]]),g.push([w[0]+m*.01,w[1]+.03,w[2]])}t.tube(p,.055,6,{sy:.9}),t.color("#e9ebed",.3),t.tube(g,.06,8)}{let m=[];for(let p=0;p<=12;p++)m.push(o(0,p/12,1));t.color("#f7f8f9",.2),t.fan([...m.map(p=>[p[0],p[1],p[2]]),...m.slice().reverse().map(p=>[-p[0],p[1],p[2]])],[0,0,1])}t.color("#b98a55",.62),t.grid((m,p)=>{let g=p,y=e(i,g)-.06,S=Y(-y,y,m);return[S,e(s,g)-.01+.03*(1-(S/Math.max(.1,y))**2),a(g)]},8,34,{}),t.color("#8a6239",.7);for(let m=-5;m<=5;m++)t.box(m*.28,1.085,3.4,.012,.012,3.7,.002);let l=(m,p,g,y,S,_,w,M,v)=>{t.color(v||"#fbfbfc",.24);let b=24;t.grid((R,A)=>{let L=R*me,C=Math.cos(L),P=Math.sin(L),z=.34,k=Math.sign(C)*Math.pow(Math.abs(C),z),H=Math.sign(P)*Math.pow(Math.abs(P),z),B=1-.1*A,$=Y(p,m,H*.5+.5)+(H<0?w*A*-H:-M*A*H);return[k*Y(y,g,H*.5+.5)*B,Y(S,_,A),$]},48,5,{wrapU:!0,flip:!0}),t.grid((R,A)=>{let L=R*me,C=Math.cos(L),P=Math.sin(L),z=.34,k=Math.sign(C)*Math.pow(Math.abs(C),z)*(1-A),H=Math.sign(P)*Math.pow(Math.abs(P),z)*(1-A),B=.9,$=Math.sign(P)*Math.pow(Math.abs(P),z),W=Y(p,m,H*.5+.5)+($<0?w*-H:-M*H);return[k*Y(y,g,H*.5+.5)*B,_+.05*A,W]},48,3,{wrapU:!0,flip:!0})},c=(m,p,g,y,S,_,w,M,v,b)=>{t.color("#0a1018",.05,.15),t.grid((R,A)=>{let L=R*me,C=Math.cos(L),P=Math.sin(L),z=.34,k=Math.sign(C)*Math.pow(Math.abs(C),z),H=Math.sign(P)*Math.pow(Math.abs(P),z),B=(Y(w,M,A)-S)/(_-S),$=(1-.1*B)*1.008,W=Y(p,m,H*.5+.5)+(H<0?v*B*-H:-b*B*H),Z=(m+p)/2;return[k*Y(y,g,H*.5+.5)*$,Y(w,M,A),Z+(W-Z)*1.006]},48,2,{wrapU:!0,flip:!0})};l(1.5,-3.3,1.36,.95,1.1,2.55,1,.1),c(1.5,-3.3,1.36,.95,1.1,2.55,1.72,2.3,1,.1),t.color("#f2f3f5",.3),t.box(0,2.66,.5,2.75,.1,5,.05),t.box(0,3.28,1.35,2.3,.07,2.6,.03),t.color("#d5d9dc",.2,1);for(let m of[1,-1])for(let p of[.2,2.45])t.cyl([m*1.05,2.7,p],[m*1.02,3.26,p],.025,.025,8);t.color("#fbfbfc",.25),t.box(0,2.92,-.55,1.5,.42,.5,.08),t.color("#0a1018",.06,.1),t.box(0,3.2,-.82,1.5,.3,.03,.01,[-.5,0,0]),t.color("#1c2b52",.8);for(let m of[-.55,0,.55])t.box(m,2.86,.8,.42,.32,.45,.08);t.color("#d3d7da",.18,1);for(let m of[1,-1]){let p=[],g=[];for(let y=0;y<=14;y++){let S=Y(.42,.985,y/14),_=e(i,S);p.push([m*(_-.04),e(s,S)+.72,a(S)]),g.push([m*(_-.04),e(s,S)+.38,a(S)]),y%2===0&&t.cyl([m*(_-.04),e(s,S),a(S)],[m*(_-.04),e(s,S)+.72,a(S)],.015,.015,6)}t.tube(p,.02,7,{caps:!1}),t.tube(g,.009,5,{caps:!1}),t.tube([[m*1.5,1.8,5.2],[m*1.62,1.8,4],[m*1.68,1.8,2.2]],.02,7);for(let y of[5.2,4,2.4])t.cyl([m*1.6,1.05,y],[m*1.6,1.8,y],.016,.016,6)}t.color("#eceef0",.3),t.tube([[0,3.3,1.9],[0,7.6,1.98]],m=>Y(.06,.035,m),10),t.tube([[-1.1,5.9,1.95],[1.1,5.9,1.95]],.025,8),t.color("#c9ced3",.3,.6);for(let m of[-1,-.55,.55,1])t.cyl([m,5.9,1.95],[m,2.7,1.95],.005,.005,4);t.color("#f4f5f6",.4),t.lathe([[0,0],[.32,.02],[.34,.12],[.26,.2],[0,.22]],[0,7.6,1.98],20),t.color("#c62828",.5);for(let m of[1,-1]){let p=[];for(let g=0;g<=20;g++){let y=g/20*me;p.push([m*1.4,2+.28*Math.sin(y),.2+.28*Math.cos(y)])}t.tube(p,.055,8,{caps:!1})}t.color("#e7e9ea",.9),t.tube([[0,1.75,-5.5],[0,.7,-7],[0,-.4,-8.6]],.016,5);let h=this.rcg=t.build(),u=new pe(h,this.rm);u.castShadow=u.receiveShadow=!!this.E.Q.shadow,this.rc=new ei,this.rc.add(u),this.g.add(this.rc);let f=new pe(h,this.rm);f.castShadow=f.receiveShadow=!!this.E.Q.shadow,this.fc=new ei,this.fc.add(f),this.g.add(this.fc),this.rcTris=t.tris;let d=this.rc;this.F={class:this.addFlag({p:d,x:-1,y:5.8,z:1.95,w:1.15,h:.8,i:5}),P:this.addFlag({p:d,x:-.55,y:5.8,z:1.95,w:1.15,h:.8,i:2,k:0}),X:this.addFlag({p:d,x:.55,y:5.8,z:1.95,w:1.15,h:.8,i:3,k:0}),or:this.addFlag({p:d,x:1,y:5.8,z:1.95,w:1,h:.75,i:1}),hu:this.addFlag({p:d,x:0,y:2.6,z:5.25,w:1,h:.62,i:0}),rc:this.addFlag({p:d,x:0,y:7.5,z:2,w:1,h:.7,i:6})};{let m=this.fc;this.addFlag({p:m,x:-.8,y:5.8,z:1.95,w:1.5,h:1.05,i:8}),this.addFlag({p:m,x:.8,y:5.8,z:1.95,w:1.15,h:.8,i:5}),this.addFlag({p:m,x:0,y:2.6,z:5.25,w:1,h:.62,i:0}),this.addFlag({p:m,x:0,y:7.5,z:2,w:1,h:.7,i:6})}this.F.class.y0=this.F.P.y0=this.F.X.y0=2.9;for(let m of this.list)m.kind==="rajt"?m.f=this.addFlag({p:m.G,x:0,y:3,z:0,w:.95,h:.65,i:1,pole:1}):m.kind==="cel"&&(m.f=this.addFlag({p:m.G,x:0,y:3,z:0,w:.95,h:.65,i:4,pole:1}));let x=this.pg=new ls(.02,.025,1.7,8);x.translate(0,2.2,0),this.pm=new mi({color:14672870,metalness:.8,roughness:.3});for(let m of this.list)m.f&&m.G.add(new pe(x,this.pm))}arc(){let t=this.an=56,e=this.ag=new Fe;this.ap=new Float32Array((t+1)*2*3);let i=new Float32Array((t+1)*2*2),s=[];for(let n=0;n<=t;n++)if(i.set([n/t,0,n/t,1],n*4),n<t){let a=n*2;s.push(a,a+1,a+2,a+1,a+3,a+2)}e.setAttribute("position",new $e(this.ap,3).setUsage(Oi)),e.setAttribute("uv",new $e(i,2)),e.setIndex(s),this.au={uT:{value:0},uL:{value:1},uA:{value:0},uC:{value:new F(1,.86,.42)}},this.am=new ve({transparent:!0,depthWrite:!1,side:De,uniforms:this.au,vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU; uniform float uT,uL,uA; uniform vec3 uC; void main(){ float x=vU.x*uL/2.1-uT*.85, y=vU.y*2.-1.; float f=fract(x+abs(y)*.30); float w=fwidth(x)+.01; float ch=smoothstep(.30-w,.30,f)*(1.-smoothstep(.62,.62+w,f)); float ed=smoothstep(.86,.90,abs(y))*(1.-smoothstep(.97,1.,abs(y))); float in1=(1.-smoothstep(.62,.68,abs(y)))*ch; float fd=smoothstep(0.,.10,vU.x)*(1.-smoothstep(.86,1.,vU.x)); float a=(in1*.92+ed*.42)*fd*uA; if(a<.01) discard; gl_FragColor=vec4(uC*1.25,a); }"}),this.am2=new pe(e,this.am),this.am2.frustumCulled=!1,this.am2.renderOrder=20,this.E.sc.add(this.am2),this.E.hideRefl.push(this.am2)}lights(){let t=this.nl=160,e=new hs;e.setAttribute("position",new ce([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.lp=new ni(new Float32Array(t*4),4),this.lc=new ni(new Float32Array(t*3),3),e.setAttribute("aP",this.lp),e.setAttribute("aL",this.lc),e.instanceCount=0,this.lg=e,this.lm=new ve({transparent:!0,depthWrite:!1,blending:Dr,vertexShader:"attribute vec4 aP; attribute vec3 aL; varying vec2 vU; varying vec3 vL; void main(){vec4 v=viewMatrix*vec4(aP.xyz,1.);float d=-v.z;float s=aP.w*(.55+d*.0042);v.xy+=position.xy*s;v.z+=.25;vU=position.xy;vL=aL;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec2 vU; varying vec3 vL; void main(){float r=length(vU);if(r>1.)discard;float c=exp(-r*r*46.)*7.+exp(-r*7.5)*.85*(1.-r);gl_FragColor=vec4(vL*c,1.);}"}),this.lmesh=new pe(e,this.lm),this.lmesh.frustumCulled=!1,this.lmesh.renderOrder=25,this.g.add(this.lmesh)}update(t,e,i){let s=this.E,n=s.water,a=this.race,o=s.sky.st.night||0,l={};this.fu.uT.value=e;let c=a.W.dir;for(let M of this.list){let v=M.m,b=n.h(v.x,v.z,e,l);M.G.position.set(v.x,b-(M.big?.42:.3),v.z);let R=tt(v.vx*.1,-.5,.5),A=tt(v.vz*.1,-.5,.5);M.G.rotation.set(l.sz*.75+A+Math.sin(e*1.7+M.s)*.035,M.s+Math.sin(e*.21+M.s)*.25,-l.sx*.75-R+Math.cos(e*1.43+M.s)*.035),M.mat.emissive.setScalar(o*.16)}for(let[M,v,b]of[[a.rc,this.rc,0],[a.fc,this.fc,2.6]]){let R=n.h(M.x,M.z,e,l),A=e+b;v.position.set(M.x,R*.45-.05,M.z),v.rotation.set(Math.sin(A*.9)*.018+l.sz*.15,-(M.h+Math.sin(A*.13)*.05),Math.cos(A*.8)*.025-l.sx*.15)}{let M=a.t,v=this.F,b=(R,A)=>{R.k=tt(R.k+(A?t:-t)*.9,0,1)};b(v.class,M<0),b(v.P,M<-8&&M>-a.prep+6),b(v.X,a.lv==="v"&&M>0&&M<90&&a.boats.some(R=>R.ocs))}let h=this._z||(this._z={M:new Yt,q:new Xe,v:new F,up:new F(0,1,0),sc:new F}),{M:u,q:f,v:d,up:x,sc:m}=h,p=0,g=this.fl.geometry.attributes.aF;for(let M of this.FL){if(M.k<=.02)continue;let v=M.y0!=null?Y(M.y0,M.y,M.k):M.y;d.set(M.x,v,M.z),M.p.updateMatrixWorld(),d.applyMatrix4(M.p.matrixWorld),f.setFromAxisAngle(x,-(c+Math.PI)+Math.PI/2+Math.sin(e*.7+M.s)*.12),m.set(M.w,M.h,1),u.compose(d,f,m),this.fl.setMatrixAt(p,u),g.setXYZW(p,M.i,M.s,a.W.spd*.25,tt(a.W.spd/16,0,1)),p++}this.fl.count=p,this.fl.instanceMatrix.needsUpdate=!0,g.needsUpdate=!0;let y=i&&i.arc,S=this.au;if(S.uT.value=e,S.uA.value=tt(S.uA.value+(y?t:-t)*2.2,0,1),y&&(this._a=y),S.uA.value>.01&&this._a){let M=this._a,v=this.an,b=0;for(let R=0;R<=v;R++){let A=R/v,L=M.f(A),C=M.f(Math.min(1,A+.01)),P=M.f(Math.max(0,A-.01)),z=C[0]-P[0],k=C[1]-P[1],H=Math.hypot(z,k)||1;z/=H,k/=H;let B=M.w||.62;for(let $=0;$<2;$++){let W=L[0]-k*($?B:-B),Z=L[1]+z*($?B:-B),at=(R*2+$)*3;this.ap[at]=W,this.ap[at+1]=n.h(W,Z,e)+.16,this.ap[at+2]=Z}}S.uL.value=M.len,S.uC.value.set(o>.5?1.2:1,o>.5?1:.84,o>.5?.5:.34),this.ag.attributes.position.needsUpdate=!0}this.am2.visible=S.uA.value>.01;let _=0,w=(M,v,b,R,A,L,C,P)=>{_>=this.nl||P<=.003||(this.lp.setXYZW(_,M,v,b,R),this.lc.setXYZ(_,A*P,L*P,C*P),_++)};if(o>.08){let M=jt(.08,.6,o);this.list.forEach((v,b)=>{let R=v.G.position,A=(e+v.s)%4,L=v.big?A<.55||A>.9&&A<1.45?1:.1:(e+b*.7)%2.5<1.1?1:.08,C=v.big?[1,.62,.1]:v.kind==="rajt"?[1,.85,.2]:[.35,.6,1];w(R.x,R.y+(v.big?2.62:3.1),R.z,v.big?1.5:1.1,C[0],C[1],C[2],L*M*1.7)});for(let v of a.boats){if(!v.vis)continue;let b=v.vis.m,R=(C,P,z)=>(d.set(C,P,z).applyMatrix4(b),d),A=s.cam.position,L=te(Ie(A.x-v.x,A.z-v.z)-v.h);L>-.05&&L<112.5*ut&&(R(.16,1.55,-4.1),w(d.x,d.y,d.z,.55,.05,1,.25,M*.95)),L<.05&&L>-112.5*ut&&(R(-.16,1.55,-4.1),w(d.x,d.y,d.z,.55,1,.06,.04,M*.95)),Math.abs(L)>112.5*ut&&(R(0,1.25,3.95),w(d.x,d.y,d.z,.42,1,.95,.8,M*.6))}for(let v of[this.rc,this.fc]){d.set(0,7.95,1.98).applyMatrix4(v.matrixWorld),w(d.x,d.y,d.z,1.1,1,.95,.85,M*1.2);for(let b of[-1,1])d.set(b,2.45,3).applyMatrix4(v.matrixWorld),w(d.x,d.y,d.z,1.4,1,.75,.4,M*.8)}}if(i&&i.pts)for(let M of i.pts)w(M.x,M.y,M.z,M.r,M.c[0],M.c[1],M.c[2],M.i);this.lg.instanceCount=_,this.lp.needsUpdate=this.lc.needsUpdate=!0,this.lmesh.visible=_>0}free(){this.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),this.fu.uFl.value.dispose(),this.ag.dispose(),this.am.dispose(),this.bg.dispose(),this.sg.dispose()}};function md(r,t){if(!r||!r.m)return null;let e=r.s,i=Ie(r.d1[0],r.d1[1]),s=r.turnOk,n=Ie(r.n1[0],r.n1[1]),a=.55,o=s+a*2;return{len:o*t,w:.6,f:c=>{let h=n+a*e-e*o*c;return[r.m.x+Ft(h)*t,r.m.z+Bt(h)*t]},h1:i}}var Wv="U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF",qv="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",$v="../uj/fonts/",Xv=[600,700,800].map(r=>[["latin-ext",Wv],["latin",qv]].map(([t,e])=>`@font-face{font-family:Manrope;font-display:swap;font-weight:${r};src:url(${$v}manrope-${t}-${r}-normal.woff2) format("woff2");unicode-range:${e}}`).join("")).join(""),gd=Xv+`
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
`;var O=r=>{try{return window.ZI18N&&ZI18N.lang!=="hu"&&ZI18N.t?ZI18N.t(r):r}catch{return r}},en={10:["Ellentétes csapáson","A balcsapáson haladó hajó tér ki a jobbcsapáson haladó elől."],11:["Azonos csapáson, fedésben","A szél felőli hajó tér ki a szél alatti elől."],12:["Azonos csapáson, fedés nélkül","A hátul haladó hajó tér ki az előtte haladó elől."],13:["Fordulás közben","Aki átfordul a szélen, az új csapáson élesre érésig mindenki elől kitér."],15:["Útjog szerzése","Aki most szerezte meg az útjogot, először helyet ad a másiknak a kitérésre."],16:["Irányváltoztatás","Az útjogos hajó sem fordulhat rá a másikra úgy, hogy az ne tudjon kitérni."],18:["Hely a bójánál","A bója 3 hajóhosszas körzetében a külső vagy hátsó hajó helyet ad a belsőnek."],21:["Büntetőforduló, korai rajt","Aki büntetőfordulót tesz vagy korai rajt után visszatér, kitér a többiek elől."],23:["Befutás után","Aki már befutott, nem zavarhatja a még versenyzőket."],28:["A pálya teljesítése","Minden bóját sorrendben, a megadott oldalról teljesen meg kell kerülni. Aki hibázik, visszamehet és kijavíthatja, de a befutója csak így érvényes."],31:["A bója érintése","A bójához és a zsűrihajóhoz nem szabad hozzáérni."]},_h={10:"Jobbcsapás!",11:"Szél alatt vagyok!",12:"Elöl vagyok!",13:"Még fordulsz, térj ki!",15:"Helyet kérek!",16:"Tartsd az irányt!",18:"Helyet a bójánál!",21:"Térj ki!",23:"Térj ki!"},xd=(r,t,e)=>r<30?["Szélben állsz!","Fordulj ki a szélből!"]:r<56?["Cirkálás",t>0?"jobbcsapás":"balcsapás"]:r<78?["Éles félszél",t>0?"jobbcsapás":"balcsapás"]:r<104?["Félszél",t>0?"jobbcsapás":"balcsapás"]:r<150?["Raum",t>0?"jobbcsapás":"balcsapás"]:["Hátszél",t>0?"jobbcsapás":"balcsapás"];function Yv(r,t,e,i){let s=c=>c.toFixed(1),n=[{p:t([0,0]),r:0}],a={};r.route.forEach(c=>{let h=t([c.x,c.z]);if(c.m){let u=a[c.m.i]=(a[c.m.i]||0)+1;n.push({p:h,r:(e+i*(u-1))*c.s,m:1})}else n.push({p:h,r:0})});let o=[];for(let c=0;c<n.length-1;c++){let h=n[c],u=n[c+1],f=u.p[0]-h.p[0],d=u.p[1]-h.p[1],x=Math.hypot(f,d),p=Math.atan2(d,f)+Math.asin(tt((h.r-u.r)/x,-1,1)),g=-Math.sin(p),y=Math.cos(p);o.push([h.p[0]+g*h.r,h.p[1]+y*h.r,u.p[0]+g*u.r,u.p[1]+y*u.r])}let l=`M${s(o[0][0])} ${s(o[0][1])}`;return o.forEach((c,h)=>{l+=`L${s(c[2])} ${s(c[3])}`;let u=n[h+1],f=o[h+1];if(f)if(u.r){let d=u.p,x=Math.atan2(c[3]-d[1],c[2]-d[0]),m=Math.atan2(f[1]-d[1],f[0]-d[0]),p=(x-m)%me;p<0&&(p+=me),l+=`A${s(Math.abs(u.r))} ${s(Math.abs(u.r))} 0 ${p>Math.PI?1:0} ${u.r>0?0:1} ${s(f[0])} ${s(f[1])}`}else l+=`L${s(f[0])} ${s(f[1])}`}),{d:l,seg:o}}function Mh(r,t,e){let i=al(r,e||12),s=Math.cos(-i.ax),n=Math.sin(-i.ax),a=A=>[A[0]*s-A[1]*n,A[0]*n+A[1]*s],o=A=>A.toFixed(1),{d:l,seg:c}=Yv(i,a,t?15:17,t?5:0),h=a([i.start.a.x,i.start.a.z]),u=a([i.start.b.x,i.start.b.z]),f=a([i.finish.a.x,i.finish.a.z]),d=a([i.finish.b.x,i.finish.b.z]),x=i.marks.map(A=>a([A.x,A.z])),m=1e9,p=-1e9,g=1e9,y=-1e9;for(let A of[h,u,f,d,...x])m=Math.min(m,A[0]),p=Math.max(p,A[0]),g=Math.min(g,A[1]),y=Math.max(y,A[1]);let S=t?34:26;m-=S,p+=S,g-=t?74:26,y+=t?24:10;let _=p-m,w=y-g,M='font-family="Manrope,Arial,sans-serif" font-weight="800" fill="#fff"',v='stroke="#0b3f52" stroke-width="3.6" paint-order="stroke"',b=`<svg class="${t?"mp":"mi"}" viewBox="${o(m)} ${o(g)} ${o(_)} ${o(w)}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path d="${l}" fill="none" stroke="#fff" stroke-opacity="${t?.95:.85}" stroke-width="${t?3:6}" stroke-linejoin="round" stroke-linecap="round"/>`,R=(A,L,C)=>`<line x1="${o(A[0])}" y1="${o(A[1])}" x2="${o(L[0])}" y2="${o(L[1])}" stroke="${C}" stroke-width="${t?3.5:7}" ${t?'stroke-dasharray="6 4"':""}/>`;if(b+=R(h,u,"#ffd21a")+R(f,d,"#8fb8ff"),t){c.forEach(C=>{let P=Math.hypot(C[2]-C[0],C[3]-C[1]);if(P<26)return;let z=Math.atan2(C[3]-C[1],C[2]-C[0])/ut;for(let k of P>130?[.34,.72]:[.54])b+=`<path d="M-7 -6.500L8 0L-7 6.500L-3.500 0z" fill="#ffdf96" stroke="#0d2450" stroke-width="1.1" transform="translate(${o(Y(C[0],C[2],k))} ${o(Y(C[1],C[3],k))}) rotate(${o(z)})"/>`});let A=C=>`<path d="M0 -11C5 -6 5.500 3 4.500 10H-4.500C-5.500 3 -5 -6 0 -11z" fill="#fff" stroke="#12295c" stroke-width="1.3" transform="translate(${o(C[0])} ${o(C[1])})"/>`,L=(C,P,z)=>{let k=Math.hypot(P[0]-C[0],P[1]-C[1]);return[P[0]+(P[0]-C[0])/k*z,P[1]+(P[1]-C[1])/k*z]};b+=`<circle cx="${o(h[0])}" cy="${o(h[1])}" r="5" fill="#ffd21a" stroke="#fff" stroke-width="1.5"/>`+A(L(h,u,6))+`<circle cx="${o(f[0])}" cy="${o(f[1])}" r="5" fill="#1552c8" stroke="#fff" stroke-width="1.5"/>`+A(L(f,d,Math.abs(d[1]-f[1])>20?12:6)),b+=`<text x="${o((h[0]+u[0])/2)}" y="${o(h[1]+18)}" text-anchor="middle" font-size="15" ${M} ${v}>${O("RAJT")}</text>`;{let C=Math.abs(d[1]-f[1])>20,P=C?Math.max(f[0],d[0])+10:(f[0]+d[0])/2,z=C?(f[1]+d[1])/2+5:i.finish.up?f[1]-9:f[1]+19;b+=`<text x="${o(P)}" y="${o(z)}" text-anchor="${C?"start":"middle"}" font-size="15" ${M} ${v}>${O("CÉL")}</text>`}b+=`<g transform="translate(${o(m+26)} ${o(g+30)})"><path d="M0 24L-10 8H-4V-16H4V8H10Z" fill="#9fe3ff" stroke="#0b3f52" stroke-width="1.5"/><text x="17" y="6" font-size="15" ${M} ${v}>${O("szél")}</text></g>`}return i.marks.forEach((A,L)=>{let C=x[L];b+=`<circle cx="${o(C[0])}" cy="${o(C[1])}" r="${t?10.5:12}" fill="#ff5a12" stroke="#fff" stroke-width="${t?2:3.5}"/>`,t&&(b+=`<text x="${o(C[0])}" y="${o(C[1]+4.5)}" text-anchor="middle" font-size="${A.n.length>1?11:13}" ${M}>${A.n}</text>`)}),b+"</svg>"}var vn=(r,t)=>`<svg class="ic" viewBox="0 0 24 24" fill="${t?"currentColor":"none"}" stroke="${t?"none":"currentColor"}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r}</svg>`,yi={szel:vn('<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 13.5h15.5a2.8 2.8 0 1 1-2.8 2.8"/><path d="M3 18h7"/>'),hajo:vn('<path d="M11 2.5v15H3.2C6.5 13 9.4 8 11 2.5zM13 6c3.6 3 6 7 7 11.5h-7zM2.5 19.5h19c-.8 1.6-2 2.4-3.8 2.4H6.6c-1.900 0-3.200-.8-4.100-2.400z"/>',1),cel:vn('<path d="M5 22V3M5 4h14v10H5M9.700 4v10M14.300 4v10M5 9h14"/>'),kapu:vn('<path d="M12 3v15M6.500 13L12 18.500 17.500 13M4 3v4M20 3v4"/>'),play:vn('<path d="M7 4.200v15.600c0 .8.900 1.300 1.600.900l12-7.800c.6-.4.6-1.300 0-1.700l-12-7.800C7.900 2.900 7 3.400 7 4.200z"/>',1),ujra:vn('<path d="M20 12a8 8 0 1 1-2.600-5.900M20.500 3v4.500H16"/>'),le:vn('<path d="M12 3v12M6.500 10L12 15.500 17.500 10M4 20.500h16"/>'),nyomt:vn('<path d="M7 8V3h10v5M7 17H4.500A1.500 1.500 0 0 1 3 15.500v-6A1.500 1.500 0 0 1 4.500 8h15A1.500 1.500 0 0 1 21 9.500v6a1.500 1.500 0 0 1-1.500 1.500H17M7 14h10v7H7z"/>'),erem:vn('<circle cx="12" cy="15.500" r="5.500"/><path d="M9 10.500L5.500 3h4L12 8l2.500-5h4L15 10.500"/>'),arc:vn('<circle cx="12" cy="8" r="4.300"/><path d="M3.500 21c.6-5 4-7.300 8.500-7.300s7.900 2.300 8.500 7.300"/>')};function vd(r,t,e){let i=t.me,s=r.width,n=r.getContext("2d"),a=s/400,o=200;n.setTransform(a,0,0,a,0,0),n.clearRect(0,0,400,400);let l=(m,p)=>[o+Math.sin(m)*p,o-Math.cos(m)*p],c=(m,p,g,y,S)=>{n.beginPath(),n.arc(o,o,g,Math.min(m,p)-Math.PI/2,Math.max(m,p)-Math.PI/2),n.lineWidth=y,n.strokeStyle=S,n.lineCap="round",n.stroke()},h=e.nav,u=e.twa,f=te(h.brg-i.h),d=te(h.rec-i.h);if(n.beginPath(),n.moveTo(o,o),n.arc(o,o,128,u-36*ut-Math.PI/2,u+36*ut-Math.PI/2),n.closePath(),n.fillStyle="rgba(255,86,70,.20)",n.fill(),e.help&&Math.abs(d)>5*ut){c(0,d,139,10,"rgba(99,224,138,.95)");let m=l(d,139),p=d+(d>0?1:-1)*Math.PI/2;n.save(),n.translate(m[0],m[1]),n.rotate(p),n.beginPath(),n.moveTo(0,-17),n.lineTo(12,7),n.lineTo(-12,7),n.closePath(),n.fillStyle="#63e08a",n.fill(),n.restore()}else e.help&&c(-6*ut,6*ut,139,10,"rgba(99,224,138,.95)");for(let m of[ye,-ye,nr,-nr]){let p=u+m,g=l(p,118),y=l(p,134);n.beginPath(),n.moveTo(...g),n.lineTo(...y),n.lineWidth=6,n.lineCap="round",n.strokeStyle="#ffdf96",n.stroke()}n.save(),n.translate(o,o+8),n.scale(1.62,1.62),n.rotate(0),n.beginPath(),n.moveTo(0,-52),n.bezierCurveTo(17,-28,20,4,15,40),n.lineTo(-15,40),n.bezierCurveTo(-20,4,-17,-28,0,-52),n.fillStyle="rgba(255,255,255,.94)",n.fill(),n.lineWidth=2.5,n.strokeStyle="#7ea6d8",n.stroke();let x=i.boom;n.save(),n.translate(0,-14),n.rotate(x),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(-i.side*12,22,0,50),n.lineWidth=6,n.strokeStyle="#d3202c",n.stroke(),n.restore(),i.sp>.5&&(n.beginPath(),n.ellipse(-i.side*-4,-50,20,11,0,Math.PI,0),n.lineWidth=4,n.strokeStyle="#ffffff",n.stroke()),n.restore();{n.save(),n.translate(o,o),n.rotate(u);let m=tt(i.tws/14,.7,1.35);n.beginPath(),n.moveTo(0,-78),n.lineTo(-19*m,-112),n.lineTo(-8*m,-112),n.lineTo(-8*m,-152),n.lineTo(8*m,-152),n.lineTo(8*m,-112),n.lineTo(19*m,-112),n.closePath();let p=n.createLinearGradient(0,-152,0,-78);p.addColorStop(0,"#c8f3ff"),p.addColorStop(1,"#33b4f0"),n.lineJoin="round",n.lineWidth=11,n.strokeStyle="rgba(60,190,255,.28)",n.stroke(),n.fillStyle=p,n.fill(),n.lineWidth=2.5,n.strokeStyle="#06264d",n.stroke(),n.restore()}{let m=l(f,163);n.beginPath(),n.arc(m[0],m[1],19,0,me),n.fillStyle=e.mk.c,n.fill(),n.lineWidth=3.5,n.strokeStyle="#fff",n.stroke(),n.fillStyle="#fff",n.font=`800 ${e.mk.t.length>1?18:22}px Manrope,Arial,sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(e.mk.t,m[0],m[1]+1.5)}}function yd(r,t,e,i,s,n){let a=t.C,o=r.getContext("2d"),l=r.width,c=r.height,h=Math.cos(-a.ax),u=Math.sin(-a.ax);if(!r._b){let v=1e9,b=-1e9,R=1e9,A=-1e9,L=(C,P)=>{let z=C*h-P*u,k=C*u+P*h;v=Math.min(v,z),b=Math.max(b,z),R=Math.min(R,k),A=Math.max(A,k)};[...a.marks,a.start.a,a.start.b,a.finish.a,a.finish.b].forEach(C=>L(C.x,C.z)),v-=34,b+=34,R-=34,A+=40,r._b=[v,b,R,A]}let[f,d,x,m]=r._b,p=Math.min(l/(d-f),c/(m-x)),g=(l-(d-f)*p)/2,y=(c-(m-x)*p)/2,S=(v,b)=>[g+(v*h-b*u-f)*p,y+(v*u+b*h-x)*p],_=l/200;if(o.clearRect(0,0,l,c),e&&s){r._g||(r._g=document.createElement("canvas"),r._g.width=r._g.height=i,r._i=r._g.getContext("2d").createImageData(i,i));let v=r._i.data;for(let L=0;L<i*i;L++){let C=(e[L*4]-128)/127,P=Math.abs(C);v[L*4]=C>0?6:190,v[L*4+1]=C>0?44:232,v[L*4+2]=C>0?110:240,v[L*4+3]=Math.min(255,P*300)}r._g.getContext("2d").putImageData(r._i,0,0),o.save();let b=S(s[0],s[1]),R=S(s[2],s[1]),A=S(s[0],s[3]);o.setTransform((R[0]-b[0])/i,(R[1]-b[1])/i,(A[0]-b[0])/i,(A[1]-b[1])/i,b[0],b[1]),o.imageSmoothingEnabled=!0,o.drawImage(r._g,0,0),o.restore()}let w=(v,b,R,A)=>{let L=S(v.x,v.z),C=S(b.x,b.z);o.beginPath(),o.moveTo(...L),o.lineTo(...C),o.lineWidth=A*_,o.strokeStyle=R,o.stroke()};n.started?w(a.start.a,a.start.b,"rgba(255,210,26,.35)",1.6):w(a.start.a,a.start.b,"#ffd21a",2.6),w(a.finish.a,a.finish.b,"#8fb8ff",2.6);{let v=n.nav;if(v&&v.q){let b=S(t.me.x,t.me.z),R=S(v.q.x,v.q.z);o.setLineDash([4*_,4*_]),o.beginPath(),o.moveTo(...b),o.lineTo(...R),o.lineWidth=1.6*_,o.strokeStyle="rgba(255,255,255,.6)",o.stroke(),o.setLineDash([])}}for(let v of t.cb){let b=S(v.x,v.z);o.save(),o.translate(b[0],b[1]),o.fillStyle="#ffffff",o.beginPath(),o.moveTo(0,-5*_),o.lineTo(2.4*_,0),o.lineTo(2.2*_,4*_),o.lineTo(-2.2*_,4*_),o.lineTo(-2.4*_,0),o.closePath(),o.fill(),o.restore()}t.marks.forEach(v=>{let b=S(v.x,v.z),R=n.nx===v.i;o.beginPath(),o.arc(b[0],b[1],(R?8.5:6.5)*_,0,me),o.fillStyle="#ff5a12",o.fill(),o.lineWidth=(R?2.4:1.4)*_,o.strokeStyle=R?"#ffdf96":"#fff",o.stroke(),o.fillStyle="#fff",o.font=`800 ${(v.n.length>1?8:10)*_}px Manrope,Arial,sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(v.n,b[0],b[1]+.7*_)});let M=(v,b)=>{let R=S(v.x,v.z),A=v.h-a.ax;o.save(),o.translate(R[0],R[1]),o.rotate(A),o.beginPath(),o.moveTo(0,-b*1.5),o.lineTo(b*.85,b),o.lineTo(-b*.85,b),o.closePath(),o.fillStyle=v.look.c,o.fill(),o.lineWidth=(v.me?1.8:1)*_,o.strokeStyle=v.me?"#fff":"rgba(0,0,0,.55)",o.stroke(),o.restore()};for(let v of t.boats)!v.me&&!v.gone&&M(v,4.2*_);M(t.me,6.6*_),o.save(),o.translate(15*_,17*_),o.rotate(t.W.dir-a.ax),o.beginPath(),o.moveTo(0,10*_),o.lineTo(-6*_,1*_),o.lineTo(-2.2*_,1*_),o.lineTo(-2.2*_,-10*_),o.lineTo(2.2*_,-10*_),o.lineTo(2.2*_,1*_),o.lineTo(6*_,1*_),o.closePath(),o.fillStyle="#9fe3ff",o.fill(),o.lineWidth=_,o.strokeStyle="#06264d",o.stroke(),o.restore()}var bh="zephyr-regatta3d",_d={v:1,name:"",set:{lv:"sz",n:12,tod:"palya",snd:1,mus:1,help:1,q:"auto",hgt:.3},best:{},med:{},cup:{},rec:[],last:0,runs:0},Tl=class{constructor(){let t=null;try{t=JSON.parse(localStorage.getItem(bh))}catch{}this.d=Object.assign({},_d,t||{}),this.d.set=Object.assign({},_d.set,this.d.set||{})}save(){try{localStorage.setItem(bh,JSON.stringify(this.d))}catch{try{this.d.rec.forEach(e=>delete e.a),localStorage.setItem(bh,JSON.stringify(this.d))}catch{}}}add(t){let e=this.d,i=t.c,s={},n=e.rec.filter(o=>o.c===i&&o.lv===t.lv).sort((o,l)=>o.t-l.t);s.rank=n.filter(o=>o.t<t.t).length+1,s.record=s.rank===1,e.rec.push(t);let a={};return e.rec=e.rec.sort((o,l)=>o.t-l.t).filter(o=>{let l=o.c+"|"+o.lv;return a[l]=(a[l]||0)+1,a[l]<=10}),t.pl<=3&&(!e.med[i]||t.pl<e.med[i])&&(e.med[i]=t.pl,s.newMed=!0),(!e.best[i]||t.t<e.best[i].t)&&(e.best[i]={t:t.t,pl:t.pl}),e.runs++,this.save(),s}cupAdd(t,e){this.d.cup[t]=e,this.save()}cupTable(t){let e=jv,i={},s=0;for(let n in this.d.cup)s++,this.d.cup[n].forEach((a,o)=>{i[a]=(i[a]||0)+(e[o]||0)});return{k:s,rows:Object.entries(i).map(([n,a])=>({i:+n,p:a})).sort((n,a)=>a.p-n.p)}}},jv=[25,20,16,13,11,10,9,8,7,6,5,4,3,2,1,1];var Fn=r=>440*Math.pow(2,(r-69)/12),El=class{constructor(t,e){this.env=t,this.set=e,this.a=null,this.on=!1,this.nb={},this.pk={},this.lv={w:0,s:0,f:0},this.step=0,this.nextT=0}ctx(){if(this.a)return this.a.state==="suspended"&&this.a.resume(),this.a;let t=null;try{t=this.env.ac?this.env.ac():new(window.AudioContext||window.webkitAudioContext)}catch{}if(!t)return null;this.a=t;let e=this.out=t.createGain();e.gain.value=.8;let i=t.createDynamicsCompressor();return i.threshold.value=-10,i.ratio.value=6,i.attack.value=.004,i.release.value=.22,e.connect(i),i.connect(t.destination),this.cmp=i,this.fx=t.createGain(),this.fx.gain.value=this.set.snd?1:0,this.fx.connect(e),this.mu=t.createGain(),this.mu.gain.value=this.set.mus?.5:0,this.mu.connect(e),this.rv=this.reverb(),t}reverb(){let t=this.a,e=t.sampleRate*1.7|0,i=t.createBuffer(2,e,t.sampleRate);for(let a=0;a<2;a++){let o=i.getChannelData(a),l=0;for(let c=0;c<e;c++)l+=(Math.random()*2-1-l)*.55,o[c]=l*Math.pow(1-c/e,2.8)}let s=t.createConvolver();s.buffer=i;let n=t.createGain();return n.gain.value=.55,s.connect(n),n.connect(this.out),s}noise(t){if(this.nb[t])return this.nb[t];let e=this.a,i=e.sampleRate*t|0,s=e.createBuffer(1,i,e.sampleRate),n=s.getChannelData(0),a=0,o=0,l=0;for(let h=0;h<i;h++){let u=Math.random()*2-1;a=.99765*a+u*.099,o=.963*o+u*.2965,l=.57*l+u*1.0527,n[h]=(a+o+l+u*.1848)*.22}let c=Math.min(i>>3,e.sampleRate*.25|0);for(let h=0;h<c;h++){let u=h/c;n[h]=n[h]*u+n[i-c+h]*(1-u)}return this.nb[t]=s,s._n=i-c,s}start(){let t=this.ctx();if(!t||this.on)return;this.on=!0;let e=(M,v)=>{let b=t.createBufferSource();return b.buffer=this.noise(M),b.loop=!0,b.loopEnd=b.buffer._n/t.sampleRate,b.playbackRate.value=v,b},i=(M,v,b)=>{let R=t.createBiquadFilter();return R.type=M,R.frequency.value=v,R.Q.value=b,R},s=M=>{let v=t.createGain();return v.gain.value=M,v},n=e(5,.9),a=i("bandpass",420,.55),o=s(0);n.connect(a).connect(o).connect(this.fx);let l=e(4,1),c=i("bandpass",760,.5),h=i("lowpass",2600,.4),u=s(0),f=s(1);l.connect(c).connect(h).connect(f).connect(u).connect(this.fx);let d=t.createOscillator(),x=s(.34);d.frequency.value=.72,d.connect(x).connect(f.gain),d.start();let m=e(3,1.15),p=i("highpass",700,.6),g=s(0),y=s(0);m.connect(p).connect(g).connect(y).connect(this.fx);let S=t.createOscillator(),_=t.createWaveShaper(),w=new Float32Array(65);for(let M=0;M<65;M++){let v=M/32-1;w[M]=v>0?Math.pow(v,3)*1.4:0}_.curve=w,S.type="triangle",S.frequency.value=8.5,S.connect(_).connect(g.gain),S.start(),[n,l,m].forEach(M=>M.start(0,Math.random()*2)),this.L={w:n,wf:a,wg:o,s:l,s1:c,sg:u,lf:d,f:m,fg:y,fo:S}}stopLoops(){let t=this.L;if(!t)return;let e=this.a.currentTime;[t.wg,t.sg,t.fg].forEach(i=>i.gain.setTargetAtTime(0,e,.12)),setTimeout(()=>{[t.w,t.s,t.f,t.lf,t.fo].forEach(i=>{try{i.stop(),i.disconnect()}catch{}})},700),this.L=null,this.on=!1}frame(t,e,i){if(!this.a)return;this._q=(this._q||0)-t;let s=this.a,n=s.currentTime;if(this.L&&this._q<=0){this._q=.09;let a=e.me,o=this.L,l=a?Math.max(0,a.v):0,c=a?a.tws:0,h=a?tt(1-Math.abs(a.twa)/ut/30,0,1)+(Math.abs(a.w)>.5&&Math.abs(a.twa)<55*ut?.5:0):0,u=i?1:0,f=1-.6*tt((e.cam.h-.4)/.6,0,1);o.wg.gain.setTargetAtTime(u*tt(.03+c*.0085,0,.2),n,.4),o.wf.frequency.setTargetAtTime(300+c*24,n,.6),o.sg.gain.setTargetAtTime(u*f*tt(Math.pow(l/4.2,1.6)*.34,0,.55),n,.22),o.s1.frequency.setTargetAtTime(480+l*95,n,.3),o.lf.frequency.setTargetAtTime(.5+l*.13,n,.4),o.fg.gain.setTargetAtTime(u*f*tt(h,0,1)*.5,n,.1),o.fo.frequency.setTargetAtTime(6.5+c*.28,n,.3)}this.set.mus&&this.mus&&this.sched(e,i)}music(t){if(this.mus===t)return;let e=this.ctx();e&&(this.mus=t,this.nextT=e.currentTime+.12,this.step=0)}opt(){if(!this.a)return;let t=this.a.currentTime;this.fx.gain.setTargetAtTime(this.set.snd?1:0,t,.05),this.mu.gain.setTargetAtTime(this.set.mus?.5:0,t,.12)}wake(){this.a&&this.a.state==="suspended"&&this.a.resume()}quiet(){this.a&&this.stopLoops()}stop(){if(!this.a)return;this.stopLoops(),this.mus=null;let t=this.a.currentTime;this.out.gain.setTargetAtTime(0,t,.15),setTimeout(()=>{try{this.cmp.disconnect()}catch{}},1500),this.a=null}osc(t,e,i,s,n,a,o,l){let c=this.a,h=c.createOscillator(),u=c.createGain();return h.type=t,h.frequency.setValueAtTime(e,i),l&&h.frequency.exponentialRampToValueAtTime(l,i+s),u.gain.setValueAtTime(0,i),u.gain.linearRampToValueAtTime(n,i+(o||.004)),u.gain.exponentialRampToValueAtTime(4e-4,i+s),h.connect(u).connect(a||this.fx),h.start(i),h.stop(i+s+.05),u}nz(t,e,i,s,n,a,o,l){let c=this.a,h=c.createBufferSource(),u=c.createBiquadFilter(),f=c.createGain();h.buffer=this.noise(2),u.type=s,u.Q.value=a,u.frequency.setValueAtTime(n,t),l&&u.frequency.exponentialRampToValueAtTime(l,t+e),f.gain.setValueAtTime(0,t),f.gain.linearRampToValueAtTime(i,t+.006),f.gain.exponentialRampToValueAtTime(4e-4,t+e),h.connect(u).connect(f).connect(o||this.fx),h.start(t,Math.random()),h.stop(t+e+.05)}click(){let t=this.ctx();if(!t)return;let e=t.currentTime;this.osc("sine",520,e,.07,.1,0,.002,880),this.nz(e,.03,.06,"bandpass",2600,1.2)}beep(t){let e=this.ctx();if(!e)return;let i=e.currentTime;this.osc("square",t?1040:780,i,.13,.05),this.osc("sine",t?1040:780,i,.16,.16)}ding(){let t=this.ctx();if(!t)return;let e=t.currentTime;[[Fn(81),0],[Fn(88),.09]].forEach(([i,s])=>{this.osc("sine",i,e+s,1.1,.15).connect(this.rv),this.osc("sine",i*2.76,e+s,.4,.04)})}horn(t){let e=this.ctx();if(!e)return;let i=e.currentTime,s=.55+t*.9,n=e.createGain(),a=e.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(700,i),a.frequency.linearRampToValueAtTime(2300,i+.09),a.Q.value=1.4,n.gain.setValueAtTime(0,i),n.gain.linearRampToValueAtTime(.3,i+.05),n.gain.setValueAtTime(.3,i+s-.12),n.gain.linearRampToValueAtTime(0,i+s),a.connect(n),n.connect(this.fx),n.connect(this.rv),[[311,"sawtooth",.5],[312.6,"sawtooth",.4],[392,"sawtooth",.34],[622,"square",.12]].forEach(([o,l,c])=>{let h=e.createOscillator(),u=e.createGain();h.type=l,h.frequency.setValueAtTime(o*.93,i),h.frequency.linearRampToValueAtTime(o,i+.07),u.gain.value=c,h.connect(u).connect(a),h.start(i),h.stop(i+s+.05)})}bump(t){let e=this.ctx();if(!e)return;let i=e.currentTime;this.osc("sine",118,i,.3,.5*t,0,.002,52),this.osc("triangle",236,i,.12,.22*t,0,.002,120),this.nz(i,.12,.5*t,"bandpass",620,.8,0,240),this.nz(i+.02,.35,.16*t,"highpass",1400,.5)}whistle(){let t=this.ctx();if(!t)return;let e=t.currentTime;[[0,.16],[.22,.55]].forEach(([i,s])=>{let n=e+i,a=t.createGain(),o=t.createOscillator(),l=t.createGain(),c=t.createGain();o.type="square",o.frequency.value=38,l.gain.value=.28,c.gain.value=.72,o.connect(l).connect(c.gain),a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(.085,n+.015),a.gain.setValueAtTime(.085,n+s-.04),a.gain.linearRampToValueAtTime(0,n+s),[2350,2790].forEach(h=>{let u=t.createOscillator();u.frequency.value=h,u.connect(c),u.start(n),u.stop(n+s)}),o.start(n),o.stop(n+s),c.connect(a).connect(this.fx),a.connect(this.rv)})}hail(){let t=this.ctx();if(!t)return;let e=t.currentTime;[[Fn(74),0,.14],[Fn(79),.13,.26]].forEach(([i,s,n])=>{this.osc("triangle",i,e+s,n,.2),this.osc("square",i,e+s,n,.035)})}spinUp(){let t=this.ctx();if(!t)return;let e=t.currentTime;this.nz(e,.7,.3,"bandpass",500,.7,0,2100),this.nz(e+.62,.2,.55,"lowpass",900,.8),this.osc("sine",96,e+.62,.22,.4,0,.002,58)}cheer(){let t=this.ctx();if(!t)return;let e=t.currentTime;if(!this.ch){let l=t.sampleRate,c=l*5|0,h=t.createBuffer(2,c,l);for(let u=0;u<2;u++){let f=h.getChannelData(u);for(let d=0;d<520;d++){let x=Math.random(),m=Math.pow(x,.8)*4.6*l|0,p=l*(.006+Math.random()*.01)|0,g=(.12+Math.random()*.3)*Math.min(1,m/l*3)*Math.pow(1-m/c,.6),y=0,S=0,_=.18+Math.random()*.3;for(let w=0;w<p*3&&m+w<c;w++){let M=Math.random()*2-1;y+=(M-y)*_,S+=(y-S)*.06,f[m+w]+=(y-S)*g*Math.exp(-w/p)}}}this.ch=h}let i=t.createBufferSource(),s=t.createGain();i.buffer=this.ch,s.gain.value=.85,i.connect(s).connect(this.fx),i.start(e);let n=t.createBiquadFilter(),a=t.createBiquadFilter(),o=t.createGain();n.type=a.type="bandpass",n.frequency.value=760,n.Q.value=2.2,a.frequency.value=1180,a.Q.value=3,o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(.16,e+.35),o.gain.linearRampToValueAtTime(.12,e+1.3),o.gain.exponentialRampToValueAtTime(.001,e+3),n.connect(o),a.connect(o),o.connect(this.fx),o.connect(this.rv);for(let l=0;l<16;l++){let c=t.createOscillator(),h=t.createGain(),u=l%3?210+Math.random()*190:130+Math.random()*60,f=e+Math.random()*.3;c.type="sawtooth",c.frequency.setValueAtTime(u,f),c.frequency.linearRampToValueAtTime(u*1.42,f+.55),c.frequency.linearRampToValueAtTime(u*1.05,f+2.6),h.gain.value=.11,c.connect(h),h.connect(n),h.connect(a),c.start(f),c.stop(e+3.1)}}pluck(t){if(this.pk[t])return this.pk[t];let e=this.a,i=e.sampleRate,s=Fn(t),n=i*1.5|0,a=e.createBuffer(1,n,i),o=a.getChannelData(0),l=i/s,c=Math.floor(l),h=l-c,u=new Float32Array(c+1),f=0;for(let p=0;p<=c;p++)f+=(Math.random()*2-1-f)*.62,u[p]=f;let d=0,x=0,m=.9965-(t-60)*7e-5;for(let p=0;p<n;p++){let g=u[d],y=u[(d+1)%(c+1)],S=g+(y-g)*h,_=(S+x)*.5*m;x=S,o[p]=S*.9*Math.min(1,(n-p)/(i*.25)),u[d]=_,d=(d+1)%(c+1)}return this.pk[t]=a,a}pl(t,e,i,s){let n=this.a,a=n.createBufferSource(),o=n.createGain();if(a.buffer=this.pluck(t),o.gain.value=i,a.connect(o),n.createStereoPanner){let l=n.createStereoPanner();l.pan.value=s||0,o.connect(l),l.connect(this.mu)}else o.connect(this.mu);a.start(e)}pad(t,e,i,s){let n=this.a,a=n.createBiquadFilter(),o=n.createGain();a.type="lowpass",a.frequency.value=900,a.Q.value=.4,o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(s,e+i*.3),o.gain.setValueAtTime(s,e+i*.72),o.gain.linearRampToValueAtTime(0,e+i*1.12),a.connect(o),o.connect(this.mu),o.connect(this.rv),t.forEach(l=>[-5,6].forEach(c=>{let h=n.createOscillator();h.type="sawtooth",h.frequency.value=Fn(l),h.detune.value=c;let u=n.createGain();u.gain.value=.16,h.connect(u).connect(a),h.start(e),h.stop(e+i*1.15)}))}sched(t,e){let i=this.a,s=this.mus==="verseny"?112:96,n=60/s/2;this.nextT<i.currentTime-.5&&(this.nextT=i.currentTime+.1);let a=[[50,[62,66,69]],[45,[61,64,69]],[47,[62,66,71]],[43,[59,62,67]],[50,[62,66,69]],[43,[59,62,67]],[45,[61,64,69]],[45,[61,64,67]]],o=[[78,0,81,0,86,85,81,0],[81,0,0,76,78,0,76,73],[74,0,78,0,83,81,78,0],[79,0,78,76,74,0,0,0],[78,0,81,0,86,88,90,0],[91,90,88,86,83,0,86,0],[85,0,88,0,81,0,85,88],[86,0,0,0,81,0,78,0]];for(;this.nextT<i.currentTime+.22;){let l=this.step,c=(l>>3)%8,h=l&7,u=(l>>6)%4,f=this.nextT+(h&1?n*.08:0),[d,x]=a[c],m=this.mus==="verseny",p=e&&t.me&&t.me.leg>=t.race.C.route.length-2&&!t.me.fin;h===0&&this.pad(x,f,n*8,.2);let g=[0,1,2,1,0,2,1,2][h];if(this.pl(x[g]+(h===5?12:0),f,.26,h&1?.35:-.35),(h===0||h===4||m&&h===3)&&this.osc("triangle",Fn(d-(h===3?0:12)+(h===4?7:0)),f,n*2.6,.3,this.mu,.01),u!==0||!m){let y=o[c][h];y&&!(u===2&&c<4)&&this.pl(y,f,.4,.1)}(m||u>0)&&this.nz(f,.05,h&1?.05:.085,"highpass",6500,.7,this.mu),(m&&u>0||p)&&((h===0||h===4)&&this.osc("sine",120,f,.17,.5,this.mu,.002,46),(h===2||h===6)&&this.nz(f,.11,.14,"bandpass",1900,.8,this.mu)),this.step++,this.nextT+=n}}fanfare(){let t=this.ctx();if(!t)return;let e=t.currentTime+.05,i=.19,s=[[0,[62,66,69],1],[1,[62,66,69],.7],[2,[62,66,69],.7],[3,[67,71,74],2.6],[6,[66,69,74],1],[7,[69,73,76],1],[8,[69,74,78],5]],n=t.createBiquadFilter(),a=t.createGain();n.type="lowpass",n.Q.value=.9,n.frequency.value=2400,a.gain.value=.5,n.connect(a),a.connect(this.fx),a.connect(this.rv),s.forEach(([o,l,c])=>{let h=e+o*i,u=c*i;l.forEach(f=>[0,7,-6].forEach((d,x)=>{let m=t.createOscillator(),p=t.createGain();m.type="sawtooth",m.frequency.value=Fn(f),m.detune.value=d,p.gain.setValueAtTime(0,h),p.gain.linearRampToValueAtTime(.1,h+.03),p.gain.setValueAtTime(.085,h+u*.8),p.gain.linearRampToValueAtTime(0,h+u+.06),m.connect(p).connect(n),m.start(h),m.stop(h+u+.1)})),this.osc("sine",Fn(l[0]-24),h,u+.1,.28),c!==.7&&(this.osc("sine",92,h,.3,.5,0,.002,44),this.nz(h,.5,.1,"highpass",5200,.6))})}};function Md(r){let i=document.createElement("canvas");i.width=1536*2,i.height=1024*2;let s=i.getContext("2d");s.scale(2,2),s.imageSmoothingQuality="high",s.fillStyle="#fbf1e2",s.fillRect(0,0,1536,1024),r.bg&&s.drawImage(r.bg,0,0,1536,1024);let n=284,a=417,o=206;if(r.face){s.save(),s.beginPath(),s.arc(n,a,o,0,7),s.clip();let p=Math.max(o*2/r.face.width,o*2/r.face.height),g=r.face.width*p,y=r.face.height*p;s.drawImage(r.face,n-g/2,a-y/2,g,y);let S=s.createRadialGradient(n,a,o*.72,n,a,o);S.addColorStop(0,"rgba(20,30,60,0)"),S.addColorStop(1,"rgba(20,30,60,.30)"),s.fillStyle=S,s.fillRect(n-o,a-o,o*2,o*2),s.restore()}else if(r.logo){let g=330*r.logo.height/r.logo.width;s.save(),s.beginPath(),s.arc(n,a,o,0,7),s.clip(),s.fillStyle="rgba(255,255,255,.62)",s.fillRect(n-o,a-o,o*2,o*2),s.drawImage(r.logo,n-330/2,a-g/2,330,g),s.restore()}if(r.pl===2||r.pl===3){let _=s.getImageData(2524,1320,452,444),w=_.data;for(let M=0;M<444;M++)for(let v=0;v<452;v++){let b=(M*226*2+v)*4,R=Math.hypot(v/2+1262-1374,M/2+660-768);if(R>103)continue;let A=Math.min(1,(103-R)/5),L=(w[b]*.35+w[b+1]*.5+w[b+2]*.15)/255,C=r.pl===2?[L*268,L*272,L*284]:[L*268+18,L*186+2,L*128-6];for(let P=0;P<3;P++)w[b+P]=w[b+P]*(1-A)+Math.max(0,Math.min(255,C[P]))*A}s.putImageData(_,1262*2,660*2)}let l=1e3,c=860,h='Georgia,"Times New Roman",serif',u=(p,g,y,S,_,w,M)=>{let v=y;do{s.font=`${S} ${v}px ${h}`;try{s.letterSpacing=(w||0)+"px"}catch{}v--}while(s.measureText(p).width>(M||c)&&v>14);s.fillStyle=_,s.fillText(p,l,g);try{s.letterSpacing="0px"}catch{}};if(s.textAlign="center",s.textBaseline="alphabetic",r.logo){let g=92*r.logo.width/r.logo.height;s.drawImage(r.logo,l-g/2,66,g,92)}let f=s.createLinearGradient(0,170,0,260);f.addColorStop(0,"#c98f2c"),f.addColorStop(.5,"#a06c14"),f.addColorStop(1,"#7d5009"),u(O("OKLEVÉL"),252,94,"700",f,20),s.strokeStyle="#c39a3e",s.lineWidth=2;for(let p of[-1,1])s.beginPath(),s.moveTo(l+p*26,282),s.lineTo(l+p*330,282),s.stroke();s.save(),s.translate(l,282),s.fillStyle="#c39a3e",s.beginPath();for(let p=0;p<16;p++){let g=p&1?4.5:p%4?9:17;s.lineTo(Math.sin(p*Math.PI/8)*g,-Math.cos(p*Math.PI/8)*g)}s.fill(),s.restore(),u(O("a Zephyr Vitorlás-regattán"),328,30,"italic 400","#3a4664"),u(r.name,412,74,"700","#12295c"),u(`${r.nb} ${O("hajós mezőnyben, a")} ${r.place.i+1}. ${O("pályán")}: ${r.place.n}`,464,30,"400","#3a4664");let d=r.pl<=3?[O("I. HELYEZÉST"),O("II. HELYEZÉST"),O("III. HELYEZÉST")][r.pl-1]:`${r.pl}. ${O("HELYEZÉST")}`,x=r.pl===1?"#a8720f":r.pl===2?"#5d6a7d":r.pl===3?"#93511c":"#12295c";if(r.medal){s.save(),s.shadowColor="rgba(40,30,10,.35)",s.shadowBlur=14,s.shadowOffsetY=6;let p=158,g=p*r.medal.width/r.medal.height;s.font=`700 62px ${h}`;try{s.letterSpacing="3px"}catch{}let y=Math.min(620,s.measureText(d).width);try{s.letterSpacing="0px"}catch{}s.drawImage(r.medal,l-y/2-g-18,484,g,p),s.drawImage(r.medal,l+y/2+18,484,g,p),s.restore()}u(d,560,62,"700",x,3,620),u(O("ért el."),606,30,"400","#3a4664"),u(`${O("Idő")}: ${Qn(r.t)}   ·   ${O(r.lv==="v"?"Versenyző szint":"Szabadidős szint")}${r.lv==="v"&&!r.pen?"   ·   "+O("szabálytalanság nélkül"):""}`,684,26,"400","#3a4664",0,700),s.save(),s.textAlign="right",s.fillStyle="#12295c",s.font=`italic 400 24px ${h}`;let m=new Date;return s.fillText(`Zamárdi, ${m.toLocaleDateString("hu-HU",{year:"numeric",month:"long",day:"numeric"})}`,1470,86),s.restore(),i}function bd(r){let t=r.toDataURL("image/jpeg",.93).split(",")[1],e=atob(t),i=new Uint8Array(e.length);for(let _=0;_<e.length;_++)i[_]=e.charCodeAt(_);let s=841.89,n=595.28,a=14,o=Math.min((s-2*a)/r.width,(n-2*a)/r.height),l=r.width*o,c=r.height*o,h=(s-l)/2,u=(n-c)/2,f=new TextEncoder,d=[],x=[],m=0,p=_=>{let w=typeof _=="string"?f.encode(_):_;d.push(w),m+=w.length},g=(_,w)=>{x[_]=m,p(_+` 0 obj
`+w+`
endobj
`)};p(`%PDF-1.4
`),g(1,"<< /Type /Catalog /Pages 2 0 R >>"),g(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>"),g(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${s} ${n}] /Resources << /XObject << /I 4 0 R >> >> /Contents 5 0 R >>`),x[4]=m,p(`4 0 obj
<< /Type /XObject /Subtype /Image /Width ${r.width} /Height ${r.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${i.length} >>
stream
`),p(i),p(`
endstream
endobj
`);let y=`q ${l.toFixed(2)} 0 0 ${c.toFixed(2)} ${h.toFixed(2)} ${u.toFixed(2)} cm /I Do Q`;g(5,`<< /Length ${y.length} >>
stream
${y}
endstream`);let S=m;return p(`xref
0 6
0000000000 65535 f 
`+[1,2,3,4,5].map(_=>String(x[_]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer
<< /Size 6 /Root 1 0 R >>
startxref
${S}
%%EOF`),new Blob(d,{type:"application/pdf"})}var Sd={"01":{w:1672,h:128,b:126},"02":{w:1672,h:194,b:191},"03":{w:1672,h:237,b:226},"04":{w:1672,h:277,b:275},"05":{w:1672,h:275,b:272},"06":{w:1672,h:288,b:285},"07":{w:1672,h:188,b:186},"08":{w:1672,h:256,b:253},"09":{w:1672,h:275,b:272},"10":{w:1672,h:330,b:327},"11":{w:1672,h:270,b:267},"12":{w:1672,h:291,b:284},"13":{w:1672,h:295,b:280},"14":{w:1672,h:275,b:273},"15":{w:1672,h:234,b:231},"16":{w:1672,h:249,b:246},"17":{w:1672,h:229,b:221},"18":{w:1672,h:349,b:344},"19":{w:1672,h:326,b:324},"20":{w:1672,h:304,b:301}};var wd=[{y:4,h:90},{y:98,h:90},{y:192,h:80}],Qe=r=>String(r).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Sh={palya:null,hajnal:[5.75,7.6],nappal:[11,14.5],naplemente:[18.2,20.2],ejszaka:[21.4,23.4]},wh=()=>matchMedia("(pointer:coarse)").matches,Jr=()=>Math.min(innerWidth,innerHeight)<600,Al=(r,t)=>{r._t!==t&&(r._t=t,r.textContent=t)},Rl=class{constructor(t,e){this.env=t,this.host=e,this.st=new Tl,this.set=this.st.d.set,this.mode="load",this.t=0,this.inp={rud:0,ease:0,spin:null},this.keys={},this.btn={},this.cam={yaw:0,sd:0,hgt:this.set.hgt,h:this.set.hgt,off:0,offT:-99,pit:0,fly:0},this.fps={n:0,t:0,s:1,lo:0,hi:0},this.img=s=>t.src("img/regatta3d/"+s),this.old=s=>t.src("img/regatta/"+s),this.P=Qi[tt(this.st.d.last|0,0,Qi.length-1)];let i=this.el=document.createElement("div");i.className="rg3",i.setAttribute("data-noi18n",""),i.innerHTML=`<style>${gd}</style><canvas class="gl"></canvas><div class="tags"></div><div class="hud off"></div><div class="big hide"></div><div class="msg"></div><div class="screens"></div>`,e.insertBefore(i,e.querySelector(".gm-hd")),this.cv=i.querySelector("canvas.gl"),this.hud=i.querySelector(".hud"),this.tags=i.querySelector(".tags"),this.bigEl=i.querySelector(".big"),this.msgEl=i.querySelector(".msg"),this.scr=i.querySelector(".screens"),this.snd=new El(t,this.set),this.buildHud(),this.bind(),this.title(!0),this.load()}$(t){return this.el.querySelector(t)}tex(t){return new Promise(e=>new Rr().load(this.img(t),i=>{i.colorSpace=Be,i.anisotropy=4,e(i)},null,()=>e(null)))}im(t){return new Promise(e=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>e(null),i.src=t})}async load(){let t=e=>{let i=this.$(".load b");i&&(i.style.width=e+"%")};try{t(8);let e=wh()&&Jr(),i=this.set.q==="auto"?e?1:2:+this.set.q;this.set.q==="auto"&&!e&&(navigator.hardwareConcurrency||4)>=8&&(i=3),this.q=i,await Promise.race([Promise.all(["600","700","800"].map(o=>document.fonts?document.fonts.load(o+" 24px Manrope","Aőű1"):0)).catch(()=>0),new Promise(o=>setTimeout(o,2500))]),this.E=new Yr(this.cv,i),this.el.classList.toggle("lite",!!this.E.Q.lite),t(30);let[s,n,a]=await Promise.all([this.tex("tavol.webp"),this.tex("tavol_n.webp"),this.im(this.env.src("img/zephyr-logo-s.png"))]);this.pj=Sd,this.logo=a,this.E.shore.setFar({day:s,night:n,w:1672,h:272},wd),t(55),await this.setPlace(this.P),t(80),this.newRace(!0),t(92),await new Promise(o=>setTimeout(o,30)),this.E.light(this.hr(),this.P.sky,0,!0),this.ready=!0,t(100),this.mode==="load"&&this.title(!1)}catch(e){console.error(e),this.fail(e)}}fail(t){this.mode="fail",this.show(`<div class="scr sh on"><div class="pan" style="--w:560px"><h2>${O("A 3D megjelenítés nem indul")}</h2><div class="bd"><p style="font-size:18px;line-height:1.45">${O("Ezen a készüléken vagy böngészőben a 3D rajzolás nem érhető el. Frissítsd a böngészőt, vagy próbáld másik készüléken.")}</p></div></div></div>`)}async setPlace(t){this.P=t;let e=this.pj[t.id];if(this.hid===t.id)return;let[i,s]=await Promise.all([this.tex("p"+t.id+".webp"),this.tex("n"+t.id+".webp")]),n=this.htx;this.hid=t.id,this.htx=[i,s],this.E.shore.setHero({day:i,night:s,w:e.w,h:e.h,b:e.b},0),n&&n.forEach(a=>a&&a.dispose())}hr(){let t=Sh[this.set.tod]||this.P.tod,e=this.race,i=e?tt(e.t/(e.C.lenTot/4.3+30),0,1):0;return Y(t[0],t[1],i)}sky(){let t=Sh[this.set.tod],e=this.P;if(!t)return e.sky;let i=this.set.tod;return i==="ejszaka"?"csillag":i==="naplemente"?e.sky==="csillag"?"este":e.sky:e.sky==="csillag"||e.sky==="este"?"gomoly":e.sky}newRace(t){let e=this.E,i=this.set.n,s=this.env.arc;this.dropRace();let n=this.set.lv==="v"?[.88,1,.955,1]:[.82,.96,.935,.995],o=[...Array(i).keys()].map(f=>{let d=f?(f*7+(this.seedK=this.seedK||0)*3)%(i-1)/Math.max(1,i-2):0;return{n:ul[f].n,look:ul[f],me:f===0,auto:!!t,sk:f?Y(n[0],n[1],d):.95,spd:f?Y(n[2],n[3],d):1}});this.seed=(Date.now()/1e3|0)%99991;let l=this.race=new hl({place:this.P,level:this.set.lv,boats:o,seed:this.seed,prep:this.set.lv==="v"?34:28});this.me&&(this.me=null),this.me=l.me;let c=s&&s.img,h=this.st.d.name,u=ud(l.boats.map(f=>({...f.look,me:f.me,logo:f.me?this.logo:null,face:f.me?c:null})),0,!e.Q.lite);if(this.fl=new bl(e,l.boats,{atlas:u,logo:this.logo}),e.sc.add(this.fl.g),this.wk=new Sl(e,l.boats),this.mk=new wl(e,l),e.sc.add(this.mk.g),this.vt=100,e.water.setWind(this.P.kn,l.W.dir),this.t0=this.vt,this.cam.yaw=this.me.h,this.mapc&&(this.mapc._b=null),this.anC=null,this.buildList(),this.S0=0,this.fov=0,this.log=[],this.inp.spin=null,this.auto=null,this.nx=-1,this.resT=0,t)for(let f of l.boats)f.v=4}dropRace(){let t=this.E;this.race&&(t.sc.remove(this.fl.g),this.fl.free(),t.wsc.clear(),t.sc.remove(this.wk.sp,this.mk.am2),this.wk.free(),t.sc.remove(this.mk.g),this.mk.free(),t.hideRefl.length=0,this.race=null)}show(t,e){this.scr.innerHTML=t||"";let i=this.scr.firstElementChild;i&&requestAnimationFrame(()=>i.classList.add("on")),e||(this.scr.scrollTop=0),this.host.focus&&!this.scr.querySelector("input")&&this.host.focus({preventScroll:!0})}bgImg(){let t=innerHeight>innerWidth;return this.old(t?"kezdo_a.webp":"kezdo_f.webp")}face(t){let e=this.env.arc,i=e&&e.thumb?e.thumb(t||128):null;return i?`<span class="face" style="background-image:url(${i})"></span>`:`<span class="face">${yi.arc}</span>`}title(t){this.mode=t?"load":"title",this.hudOn(!1);let e=this.st.d.name,i=this.P;this.show(`<div class="scr ttl on" style="background-image:linear-gradient(rgba(4,14,34,0) 45%,rgba(4,14,34,.62)),url('${this.bgImg()}')">${t?`<div class="load">${O("A pálya előkészítése…")}<div><b></b></div></div>`:`<div class="bx"><button class="who gls" data-a="prof">${this.face(104)}<span>${e?Qe(e):O("Add meg a neved és az arcképed!")}</span></button><button class="btn go big1" data-a="go">${yi.play} ${O("Verseny")}: ${i.i+1}. ${Qe(i.n)}</button><div class="row"><button class="btn na" data-a="sel">${O("Pályák")}</button><button class="btn na" data-a="set">${O("Beállítások")}</button><button class="btn na" data-a="rank">${O("Ranglista")}</button><button class="btn na" data-a="rules">${O("Szabályok")}</button></div></div>`}</div>`)}thumb(t){let e=Sh[this.set.tod]||t.tod,i=e[0]>19.4||e[0]<5.2,s=e[0]>17.4&&!i;return`<span class="im" style="background-image:${i?"linear-gradient(#071434,#1c3a74)":s?"linear-gradient(#5a7fb8,#ffb877)":e[0]<7?"linear-gradient(#86a9d6,#ffd3ae)":"linear-gradient(#3b86d2,#c9e6f7)"}"><i style="background-image:url('${this.img((i?"n":"p")+t.id+".webp")}');${i?`-webkit-mask-image:url('${this.img("p"+t.id+".webp")}');mask-image:url('${this.img("p"+t.id+".webp")}');-webkit-mask-size:112% auto;mask-size:112% auto;-webkit-mask-position:50% calc(100% - 13px);mask-position:50% calc(100% - 13px);-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat`:s?"filter:sepia(.35) saturate(1.25) brightness(.92)":""}"></i></span>`}sel(){this.mode="sel";let t=this.st.d.med,e=this.st.d.best;this.show(`<div class="scr sh"><div class="pan" style="--w:1060px"><h2>${O("Pályaválasztó")}<small class="hidem">${O("20 helyszín · mindig legalább 3 kerülőbója")}</small></h2><div class="bd"><div class="grid">${Qi.map(s=>`<button class="cc${s===this.P?" sel1":""}" data-a="pl" data-i="${s.i}">${this.thumb(s)}<span class="nr">${s.i+1}</span>${t[s.i]?`<img class="md" src="${this.img("erem_"+["arany","ezust","bronz"][t[s.i]-1]+".webp")}" alt="">`:""}<span class="tx"><b>${Qe(s.n)}</b>${Mh(s,!1)}<small>${O(s.t.n)}</small><small class="w">${s.nr} ${O("kerülés")} · ${s.kn} ${O("csomó")}${e[s.i]?` · ${qr(e[s.i].t)}`:""}</small></span></button>`).join("")}</div></div><div class="ft"><button class="btn na" data-a="home">‹ ${O("Vissza")}</button></div></div></div>`);let i=this.$(".cc.sel1");i&&i.scrollIntoView({block:"center"})}setts(t){this.mode=this.mode==="pause"?"pause":"set",this.setBack=t||"title";let e=this.set,i=(s,n)=>`<div class="seg">${n.map(([a,o,l])=>`<button data-a="opt" data-k="${s}" data-v="${a}" class="${String(e[s])===String(a)?"on":""}">${O(o)}${l?`<small>${O(l)}</small>`:""}</button>`).join("")}</div>`;this.show(`<div class="scr sh"><div class="pan" style="--w:760px"><h2>${O("Beállítások")}</h2><div class="bd"><div class="fl"><label>${O("Szint")}</label>${i("lv",[["sz","Szabadidős","Ütközni is lehet, nincs büntetés"],["v","Versenyző","Minden szabály él, büntetés: 360°-os forduló"]])}</div><div class="fl"><label>${O("Hajók száma")}</label>${i("n",[[12,"12 hajó"],[14,"14 hajó"],[16,"16 hajó"]])}</div><div class="fl"><label>${O("Napszak")}</label>${i("tod",[["palya","A pályához illő","futam közben is változik"],["hajnal","Hajnal"],["nappal","Nappal"],["naplemente","Naplemente"],["ejszaka","Éjszaka"]])}</div><div class="fl"><label>${O("Segítség a kormányzáshoz")}</label>${i("help",[[1,"Mutasd a jó irányt","zöld ív a szélműszeren"],[0,"Nem kérek"]])}</div><div class="fl"><label>${O("Hang")}</label>${i("snd",[[1,"Hangok be"],[0,"Hangok ki"]])}<div style="height:8px"></div>${i("mus",[[1,"Zene be"],[0,"Zene ki"]])}</div><div class="fl"><label>${O("Képminőség")}</label>${i("q",[["auto","Automatikus"],["1","Takarékos"],["2","Szép"],["3","Legszebb"]])}</div></div><div class="ft"><button class="btn go" data-a="setok">${O("Rendben")}</button></div></div></div>`)}prof(t){this.pnext=t||null,this.mode="prof";let e=this.env.arc&&this.env.arc.has;this.show(`<div class="scr sh"><div class="pan" style="--w:560px"><h2>${O("Név és arckép")}</h2><div class="bd"><div class="pf">${this.face(264)}<div><p style="margin:0 0 12px;font-size:17px;line-height:1.4">${O("Az arcképed a dobogón, az oklevélen, a ranglistán és a hajód vitorláján is megjelenik. A kép ezen a készüléken marad.")}</p><button class="btn na sm" data-a="foto">${O(e?"Arckép cseréje":"Arckép feltöltése")}</button></div></div><div class="fl"><label>${O("A neved")}</label><input class="nmv" maxlength="22" autocomplete="off" value="${Qe(this.st.d.name)}" placeholder="${O("Írd ide a neved")}"></div></div><div class="ft"><button class="btn go" data-a="profok">${O("Rendben")}</button></div></div></div>`);let i=this.$("input.nmv");["keydown","keyup","keypress"].forEach(s=>i.addEventListener(s,n=>{n.stopPropagation(),s==="keydown"&&n.key==="Enter"&&this.act("profok")}))}brief(){this.mode="brief",this.hudOn(!1),this.cam.fly=0;let t=this.P,e=this.race.C,i=this.set.lv==="v",s=e.route.map(n=>n.gate?`<i class="k">${yi.kapu}</i><em>${O("kapu")}</em>`:n.fin?`<i class="c">${yi.cel}</i>`:`<i>${n.m.n}</i>`).join("<u>›</u>");this.show(`<div class="scr sh"><div class="pan" style="--w:980px"><h2>${t.i+1}. ${Qe(t.n)}<small>${O(t.t.n)}</small></h2><div class="bd"><div class="brf">${Mh(t,!0,this.set.n)}<div><div class="chips"><span>${yi.szel} ${t.kn} ${O("csomó")}</span><span>${yi.hajo} ${this.set.n} ${O("hajó")}</span><span>${O(i?"Versenyző szint":"Szabadidős szint")}</span></div><p>${O(t.t.d)}</p><p>${O(t.tip)}</p><h4>${O("A bóják sorrendje")}</h4><div class="seq">${s}</div><p>${O("Minden bóját teljesen meg kell kerülni, balkézről: a bója a hajó bal oldalán marad, és balra fordulsz körülötte.")} ${e.route.some(n=>n.gate)?O("A kapunál a két bója között kell átmenni."):""} ${O("Aki kihagy egyet, annak vissza kell mennie érte, mert a befutó csak így érvényes.")}</p><p>${i?`<b style="color:#ffdf96">${O("Szabályok:")}</b> ${O("a jobbcsapáson haladónak elsőbbsége van, a bójához nem érhetsz hozzá. Szabálytalanságért 360°-os fordulót kell tenned, még a befutó előtt.")}`:O("Ütközni is lehet: nincs büntetés, csak lassulsz. A vitorlákat a legénység állítja, neked csak kormányozni kell.")}</p></div></div></div><div class="ft"><button class="btn na" data-a="sel">‹ ${O("Pályák")}</button><button class="btn go" data-a="start">${O("Rajthoz")} ›</button></div></div></div>`)}start(){this.show(""),this.mode="race",this.t0=this.vt,this.fps.a=[],this.hudOn(!0),this.big(null),this.cam.yaw=this.me.h,this.cam.fly=0,this.snd.start(),this.say(O("Várj a rajtvonal mögött a rajtig!"),"",4.5),this.lastC=99,this.st.d.tour||this.tour(0)}tour(t){let e=wh(),i=[[".bl","Kormányzás",e?"A két nagy nyíllal fordítod a hajót balra és jobbra. A vitorlákat a legénység állítja.":"A ← és → billentyűvel vagy a két nagy nyíllal fordítod a hajót. A vitorlákat a legénység állítja."],[".wind","Szélműszer","A kék nyíl mutatja, honnan fúj a szél. A piros mezőbe, a széllel szembe nem lehet vitorlázni. Fordulj arra, amerre a zöld ív mutat!"],[".pos","A következő bója","Itt látod a helyezésed, az időt és a következő bóját. A bóját a megadott oldalról kell megkerülni, a vízen nyilak mutatják az utat."],["[data-h=tack]","Forduló","Egy gombnyomásra átfordul a hajó a másik oldalra."+(e?"":" Billentyűn: szóköz.")],[".cam","Nézet magassága","Ezzel a csúszkával távolíthatod a kamerát: a fedélzettől egészen addig, hogy az egész pálya látszik előtted."+(e?" Két ujjal is megy.":" Az egér görgőjével is megy.")]];if(t>=i.length){this.st.d.tour=1,this.st.save(),this.show(""),this.mode="race",this.t0=this.vt;return}this.mode="tour";let[s,n,a]=i[t],o=this.$(s),l=o.getBoundingClientRect(),c=this.el.getBoundingClientRect(),h=c.width,u=c.height,f=8,d=l.left-c.left-f,x=l.top-c.top-f,m=l.width+f*2,p=l.height+f*2,g=Math.min(400,h-28),y=x+p/2<u/2,S=tt(d+m/2-g/2,14,h-g-14);this.show(`<div class="scr on tour"><i class="ring" style="left:${d}px;top:${x}px;width:${m}px;height:${p}px;border-radius:${s===".wind"||s===".bl"||s[0]==="["?999:18}px"></i><div class="pan" style="position:absolute;width:${g}px;left:${S}px;${y?`top:${Math.min(x+p+14,u-250)}px`:`bottom:${u-x+14}px`}"><h2>${O(n)}<small>${t+1}/${i.length}</small></h2><div class="bd"><p style="margin:0;font-size:18px;line-height:1.42">${O(a)}</p></div><div class="ft"><button class="btn na sm" data-a="tour" data-i="99">${O("Kihagyom")}</button><button class="btn go" data-a="tour" data-i="${t+1}">${O(t<i.length-1?"Tovább":"Mehet!")} ›</button></div></div></div>`)}pause(){this.mode==="race"&&(this.mode="pause",this.hudOn(!1),this.show(`<div class="scr sh"><div class="pan" style="--w:430px"><h2>${O("Szünet")}</h2><div class="bd" style="display:grid;gap:12px"><button class="btn go" data-a="res">${yi.play} ${O("Folytatás")}</button><button class="btn na" data-a="again">${yi.ujra} ${O("Újrakezdés")}</button><button class="btn na" data-a="psel">${O("Pályák")}</button><button class="btn na" data-a="pset">${O("Beállítások")}</button><button class="btn na" data-a="prules">${O("Szabályok")}</button></div></div></div>`))}resume(){this.show(""),this.mode="race",this.hudOn(!0)}rules(t){this.rback=t||"title";let e=[28,10,11,12,13,18,15,16,21,31];this.mode=t==="pause"?"pause":"rules",this.show(`<div class="scr sh"><div class="pan" style="--w:820px"><h2>${O("Szabályok")}<small>${O("a Vitorlázás Versenyszabályai szerint")}</small></h2><div class="bd"><div class="rl"><div><b>${O("Jobbcsapás")}:</b> ${O("a szél a hajó jobb oldala felől jön.")} <b>${O("Balcsapás")}:</b> ${O("a szél a bal oldal felől jön.")}</div>${e.map(i=>`<div><b>${i}. ${O(en[i][0])}.</b> ${O(en[i][1])}</div>`).join("")}<div><b>${O("Büntetés")}:</b> ${O("a versenykiírásunk szerint minden szabálytalanságért egy teljes, 360°-os fordulót kell tenni, távol a többiektől. Amíg nincs meg, a befutó nem érvényes.")}</div><div><b>${O("Szabadidős szint")}:</b> ${O("nincs büntetés, ütközni is lehet. A gépi ellenfelek itt is igyekeznek kitérni.")}</div></div></div><div class="ft"><button class="btn go" data-a="rback">${O("Rendben")}</button></div></div></div>`)}results(){this.mode="done",this.hudOn(!1);let t=this.race;if(!this.res){t.finishAll();let h=this.me,u=t.ord.slice().sort((g,y)=>g.fin-y.fin),f=u.indexOf(h)+1,d=h.finT-0,x={n:this.st.d.name||O("Játékos"),c:this.P.i,lv:this.set.lv,t:d,pl:f,nb:t.boats.length,d:Date.now(),pen:h.pens.length},m=this.env.arc&&this.env.arc.thumb?this.env.arc.thumb(56):null;m&&(x.a=m);let p=h.dnf?{}:this.st.add(x);h.dnf||this.st.cupAdd(this.P.i,u.map(g=>g.i)),this.res={ord:u,pl:f,t:d,inf:p,r:x},this.st.d.last=this.P.i,this.st.save()}let{ord:e,pl:i,t:s,inf:n}=this.res,a=this.me,o=i<=3&&!a.dnf?["arany","ezust","bronz"][i-1]:null,l=(h,u)=>`<tr class="${h.me?"me":""}"><td class="n">${u<3&&!h.dnf?`<img class="mm" src="${this.img("erem_"+["arany","ezust","bronz"][u]+".webp")}" alt="${u+1}.">`:u+1+"."}</td><td><span class="dot" style="background:${h.look.c}"></span>${h.me?Qe(this.st.d.name||O("Te"))+" – ":""}${Qe(h.n)}</td><td class="n hidem">${h.dnf?"":u?"+"+Qn(h.finT-e[0].finT):""}</td><td class="n">${h.dnf?O("nem ért be"):Qn(h.finT)}</td></tr>`,c=a.pens;this.show(`<div class="scr sh"><div class="pan" style="--w:760px"><h2>${o?`<img src="${this.img("erem_"+o+".webp")}" style="height:62px;margin:-8px 0" alt="">`:""}${a.dnf?O("Nem értél be"):`${i}. ${O("hely")}`}<small>${Qe(this.P.n)}<br>${a.dnf?"":Qn(s)}${n.record?" · "+O("pályacsúcs!"):""}</small></h2><div class="bd"><table>${e.map(l).join("")}</table>${c.length?`<h3 style="margin:16px 0 8px;font-size:19px;color:#ffdf96">${O("Szabálytalanságaid")}</h3><div class="rl">${c.map(h=>`<div><b>${qr(Math.max(0,h.t))} · ${h.rule}. ${O(en[h.rule][0])}.</b> ${O(en[h.rule][1])} ${this.why(h)}</div>`).join("")}</div>`:""}</div><div class="ft">${o?`<button class="btn go" data-a="award">${yi.erem} ${O(this.award?"Éremátadás":"Oklevél")}</button>`:a.dnf?"":`<button class="btn na" data-a="cert">${O("Oklevél")}</button>`}<button class="btn na" data-a="again">${yi.ujra} ${O("Újra")}</button><button class="btn ${o?"na":"go"}" data-a="next">${this.P.i<Qi.length-1?O("Következő pálya"):O("Pályák")} ›</button></div></div></div>`)}why(t){let e=t.vic;if(t.rule===31)return"";let i=s=>O(s>0?"jobbcsapáson":"balcsapáson");return e?`<br><small style="font-size:15px;opacity:.9">${O("Te")} ${i(t.side)}, ${Qe(e.n)} ${i(t.vside)}.</small>`:""}rank(t){this.mode="rank",t=t||"cup";let e=this.st.d,i=(n,a)=>`<button data-a="rtab" data-v="${n}" class="${t===n?"on":""}">${O(a)}</button>`,s="";if(t==="cup"){let n=this.st.cupTable();s=n.k?`<p style="margin:0 0 10px;font-size:17px">${O("Balatoni Kupa – minden pályán az utolsó futamod számít.")} ${n.k}/20 ${O("pálya")}</p><table><tr><th class="n"></th><th>${O("Hajó")}</th><th class="n">${O("Pont")}</th></tr>${n.rows.map((a,o)=>{let l=ul[a.i];return`<tr class="${a.i===0?"me":""}"><td class="n">${o+1}.</td><td>${a.i===0?`<span class="f2" ${this.env.arc&&this.env.arc.has?`style="background-image:url(${this.env.arc.thumb(68)})"`:""}>${this.env.arc&&this.env.arc.has?"":yi.arc}</span>`:`<span class="dot" style="background:${l.c}"></span>`}${a.i===0?Qe(e.name||O("Te"))+" – ":Qe(l.k)+" – "}${Qe(l.n)}</td><td class="n">${a.p}</td></tr>`}).join("")}</table>`:`<p style="font-size:18px">${O("Még nincs befutott futamod. Indulj el az első pályán!")}</p>`}else if(t==="rec"){let n=Qi.map(a=>[a,e.rec.filter(o=>o.c===a.i).sort((o,l)=>o.t-l.t).slice(0,5)]).filter(a=>a[1].length);s=n.length?n.map(([a,o])=>`<h3 style="margin:14px 0 4px;font-size:19px;color:#ffdf96">${a.i+1}. ${Qe(a.n)}</h3><table>${o.map((l,c)=>`<tr><td class="n">${c+1}.</td><td><span class="f2" ${l.a?`style="background-image:url(${l.a})"`:""}>${l.a?"":yi.arc}</span>${Qe(l.n)}</td><td class="hidem">${O(l.lv==="v"?"Versenyző":"Szabadidős")}</td><td class="n">${l.pl}. ${O("hely")}</td><td class="n">${Qn(l.t)}</td></tr>`).join("")}</table>`).join(""):`<p style="font-size:18px">${O("Még nincs pályacsúcs.")}</p>`}else{let n=Qi.filter(o=>e.med[o.i]),a=o=>n.filter(l=>e.med[l.i]===o).length;s=`<div style="display:flex;gap:22px;justify-content:center;margin:4px 0 14px">${["arany","ezust","bronz"].map((o,l)=>`<div style="text-align:center;font-size:26px;font-weight:800"><img src="${this.img("erem_"+o+".webp")}" style="height:118px;display:block;opacity:${a(l+1)?1:.35}" alt="">${a(l+1)}</div>`).join("")}</div>${n.length?`<table>${n.map(o=>`<tr><td><img class="mm" src="${this.img("erem_"+["arany","ezust","bronz"][e.med[o.i]-1]+".webp")}" alt=""></td><td>${o.i+1}. ${Qe(o.n)}</td><td class="n">${e.best[o.i]?Qn(e.best[o.i].t):""}</td></tr>`).join("")}</table>`:`<p style="font-size:18px;text-align:center">${O("Érem az első három helyért jár.")}</p>`}`}this.show(`<div class="scr sh"><div class="pan" style="--w:800px"><h2>${O("Ranglista")}</h2><div class="bd"><div class="seg" style="margin-bottom:14px">${i("cup","Balatoni Kupa")}${i("rec","Pályacsúcsok")}${i("med","Érmeim")}</div>${s}</div><div class="ft"><button class="btn na" data-a="home">‹ ${O("Vissza")}</button></div></div></div>`)}async cert(){this.mode="cert";let t=this.res;if(!t)return;this.show(`<div class="scr cert"><p style="font-size:20px;font-weight:800">${O("Az oklevél készül…")}</p></div>`);let e=await this.im(this.img("oklevel.webp")),i=t.pl<=3?await this.im(this.img("erem_"+["arany","ezust","bronz"][t.pl-1]+".webp")):null,n=(this.cc=Md({bg:e,medal:i,logo:this.logo,face:this.env.arc&&this.env.arc.img,name:this.st.d.name||O("Játékos"),pl:t.pl,nb:t.r.nb,place:this.P,t:t.t,lv:this.set.lv,pen:t.r.pen})).toDataURL("image/jpeg",.92);this.cu=n,this.show(`<div class="scr cert"><img class="ck" src="${n}" alt="${O("Oklevél")}"><div class="ft"><button class="btn go" data-a="cpng">${yi.le} ${O("Letöltés")}</button><button class="btn na" data-a="cpdf">${yi.le} PDF</button><button class="btn na" data-a="cprn">${yi.nyomt} ${O("Nyomtatás")}</button><button class="btn na" data-a="cback">${O("Bezárás")}</button></div></div>`)}elo(){return/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/i.test(location.hostname)?(this.say(O("Ebben az előnézetben nem lehet letölteni és nyomtatni. A weboldalon ez a gomb működik."),"",5),!0):!1}dl(t,e){let i=URL.createObjectURL(t),s=document.createElement("a");s.href=i,s.download=e,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),8e3)}cname(t){return"Zephyr-regatta-oklevel-"+(this.st.d.name||"jatekos").normalize("NFD").replace(/[^\w]+/g,"")+"."+t}print(){let t=document.createElement("style");t.id="rg3prn",t.textContent="@media screen{#rg3pi{display:none}}@media print{@page{size:A4 landscape;margin:8mm}html,body{background:#fff!important;margin:0!important;height:auto!important;overflow:visible!important}body>*{display:none!important}#rg3pi{display:block!important;position:static!important;width:100%!important;height:auto!important;max-height:190mm;object-fit:contain}}";let e=new Image;e.id="rg3pi",e.onload=()=>{document.head.appendChild(t),document.body.appendChild(e);let i=()=>{t.remove(),e.remove(),removeEventListener("afterprint",i)};addEventListener("afterprint",i),setTimeout(()=>{try{window.print()}catch{}setTimeout(i,6e4)},60)},e.src=this.cu}act(t,e){switch(e=e||{},this.snd.click(),t){case"go":if(!this.st.d.name&&!this.asked){this.asked=!0,this.prof("go");return}this.go(this.P);break;case"pl":this.go(Qi[+e.i]);break;case"sel":this.sel();break;case"psel":this.sel();break;case"home":this.title(!1);break;case"set":this.setts("title");break;case"pset":this.setts("pause");break;case"prof":this.prof();break;case"foto":this.env.arc.editor(()=>{let i=this.$("input.nmv");i&&(this.st.d.name=i.value.trim().slice(0,22)),this.prof(this.pnext)});break;case"profok":{let i=this.$("input.nmv");this.st.d.name=(i?i.value:"").trim().slice(0,22),this.st.save(),document.activeElement&&document.activeElement.blur(),this.host.focus&&this.host.focus(),this.pnext==="go"?this.go(this.P):this.title(!1);break}case"opt":{let i=e.v;this.set[e.k]=e.k==="n"||e.k==="help"||e.k==="snd"||e.k==="mus"?+i:i,this.st.save(),this.snd.opt(),(e.k==="q"||e.k==="n"||e.k==="lv")&&(this.dirty=e.k==="q"?2:Math.max(this.dirty||0,1));let s=this.$(".bd"),n=s.scrollTop;this.setts(this.setBack),this.$(".scr").classList.add("on"),this.$(".bd").scrollTop=n;break}case"setok":this.setBack==="pause"?(this.dirty=0,this.pauseBack()):this.title(!1);break;case"start":this.start();break;case"res":this.resume();break;case"again":this.go(this.P);break;case"next":this.P.i<Qi.length-1?this.go(Qi[this.P.i+1]):this.sel();break;case"rules":this.rules("title");break;case"prules":this.rules("pause");break;case"rback":this.rback==="pause"?this.pauseBack():this.title(!1);break;case"rank":this.rank("cup");break;case"rtab":this.rank(e.v),this.$(".scr").classList.add("on");break;case"cert":this.cert();break;case"award":this.award?this.award():this.cert();break;case"cback":this.results();break;case"cpng":if(this.elo())return;this.cc.toBlob(i=>this.dl(i,this.cname("png")),"image/png");break;case"cpdf":if(this.elo())return;this.dl(bd(this.cc),this.cname("pdf"));break;case"cprn":if(this.elo())return;this.print();break;case"tour":this.tour(+e.i);break}}pauseBack(){this.mode="race",this.pause()}async go(t){if(this.busy)return;this.busy=!0,this.res=null;let e=this.show(`<div class="scr sh on"><div class="load" style="bottom:46%">${O("A pálya előkészítése…")}<div><b style="width:60%"></b></div></div></div>`);this.hudOn(!1),this.mode="wait",await new Promise(i=>setTimeout(i,40));try{if(this.dirty===2){this.dropRace(),this.E.free();let i=this.cv.cloneNode();this.cv.replaceWith(i),this.cv=i,this.hid=null,this.dirty=0,await this.load2(t)}else await this.setPlace(t);this.dirty=0,this.seedK=(this.seedK||0)+1,this.newRace(!1),this.E.light(this.hr(),this.sky(),this.t,!0),this.warm(),this.brief()}catch(i){console.error(i),this.fail(i)}this.busy=!1}warm(){let t=this.mode,e=this.busy;this.mode="brief",this.busy=!1;let i=this.mk.am2,s=i.visible;try{this.E.gl.compile(this.E.sc,this.E.cam),this.draw(),i.visible=!0,this.E.render()}catch(n){console.warn(n)}i.visible=s,this.mode=t,this.busy=e}async load2(t){let e=wh()&&Jr(),i=this.set.q==="auto"?e?1:2:+this.set.q;this.q=i,this.E=new Yr(this.cv,i),this.el.classList.toggle("lite",!!this.E.Q.lite),this.bindCv();let[s,n]=await Promise.all([this.tex("tavol.webp"),this.tex("tavol_n.webp")]);this.E.shore.setFar({day:s,night:n,w:1672,h:272},wd),await this.setPlace(t)}buildHud(){let t=e=>`background-image:url('${this.img("g_"+e+".webp")}')`;this.hud.innerHTML=`<div class="pos gls"><div class="p1"><span class="pl">–</span><span class="pn"></span><span class="tm">0:00</span></div><div class="nx"><i>1</i><span></span></div><div class="pb"></div></div><div class="lst gls"></div><div class="wind pe" data-h="mapt"><img src="${this.img("muszer.webp")}" alt=""><canvas width="400" height="400"></canvas></div><div class="wtx gls"><div class="w1"><span></span><small></small></div><div class="w2"><div><b>0</b>${O("szél")}<span class="hidem">, ${O("csomó")}</span></div><div><b>0</b>${O("sebesség")}</div></div></div><div class="map gls"><canvas width="408" height="380"></canvas></div><button class="rb pz" data-h="pause" aria-label="${O("Szünet")}" style="${t("szunet")}"></button><button class="rb bl" data-h="L" aria-label="${O("Balra")}" style="${t("bal")}"></button><button class="rb br" data-h="R" aria-label="${O("Jobbra")}" style="${t("jobb")}"></button><div class="mid"><button class="rb" data-h="tack" aria-label="${O("Forduló")}" style="${t("fordulo")}"><span>${O("Forduló")}</span></button><button class="rb hide" data-h="spin" aria-label="${O("Spinakker")}" style="${t("spinakker")}"><span>${O("Spinakker")}</span></button><button class="rb hide pen" data-h="pen" aria-label="360°" style="${t("kor")}"><span>360°</span></button></div><div class="cam gls pe"><img src="${this.img("g_nezet.webp")}" alt=""><div class="tr" role="slider" aria-label="${O("Nézet magassága")}"><div class="kn"></div></div></div><div class="camn gls"></div>`,this.h={pl:this.$(".pos .pl"),pn:this.$(".pos .pn"),tm:this.$(".pos .tm"),nx:this.$(".pos .nx i"),nt:this.$(".pos .nx span"),pb:this.$(".pb"),ls:this.$(".lst"),w:this.$(".wind canvas"),wt:this.$(".wtx"),kn:this.$(".cam .kn"),cn:this.$(".camn"),sp:this.$('[data-h="spin"]'),pe:this.$('[data-h="pen"]'),tk:this.$('[data-h="tack"]')},this.mapc=this.$(".map canvas"),this.knob(),this.tag=document.createElement("div"),this.tag.className="tag",this.tag.innerHTML='<b><i>1</i></b><em class="ar"></em><span></span>',this.sel1=document.createElement("div"),this.sel1.className="sel",this.tags.append(this.tag,this.sel1),this.tags.style.display="none",this.nmE=Array.from({length:5},()=>{let e=document.createElement("div");return e.className="nm",e.innerHTML="<i></i><span></span>",this.tags.appendChild(e),e}),this.hailE=document.createElement("div"),this.hailE.className="nm hail",this.hailE.style.display="none",this.tags.appendChild(this.hailE)}buildList(){this.h.ls.innerHTML=this.race.boats.map(()=>"<div><u></u><i></i><span></span><em></em></div>").join(""),this.h.pb.innerHTML=this.race.C.route.map(()=>"<b></b>").join("")}hudOn(t){this.hud.classList.toggle("off",!t),this.tags.style.display=t?"":"none",t||(this.msgEl.innerHTML="",this.bigEl.classList.add("hide"),this.btn={})}knob(){this.h.kn.style.top=`calc(16px + ${(1-this.cam.hgt)*100}% - ${(1-this.cam.hgt)*32}px)`}setH(t){this.cam.hgt=tt(t,0,1),this.knob(),this.set.hgt=+this.cam.hgt.toFixed(3);let e=this.cam.hgt<.12?"Fedélzet":this.cam.hgt<.42?"Hajó mögött":this.cam.hgt<.78?"Távolabbról":"Egész pálya";this.h.cn.textContent=O("Nézet")+": "+O(e),this.h.cn.classList.add("on"),clearTimeout(this.cnT),this.cnT=setTimeout(()=>{this.h.cn.classList.remove("on"),this.st.save()},1100)}say(t,e,i,s){let n=document.createElement("div");for(n.className="gls "+(e||""),n.innerHTML=Qe(t)+(s?`<small>${Qe(s)}</small>`:""),this.msgEl.appendChild(n);this.msgEl.children.length>(Jr()?2:3);)this.msgEl.firstChild.remove();setTimeout(()=>{n.classList.add("out"),setTimeout(()=>n.remove(),380)},(i||3)*1e3)}big(t,e,i){let s=this.bigEl;if(t==null){s.classList.add("hide");return}s.className="big"+(i?" go":""),s.innerHTML=(e?`<small>${Qe(e)}</small>`:"")+Qe(t)}bindCv(){let t=this.cv,e=this.ptr=new Map;t.addEventListener("pointerdown",s=>{e.set(s.pointerId,[s.clientX,s.clientY]);try{t.setPointerCapture(s.pointerId)}catch{}this.pin=null,s.preventDefault(),this.host.focus&&this.host.focus({preventScroll:!0})}),t.addEventListener("pointermove",s=>{let n=e.get(s.pointerId);if(n&&(e.size===1&&this.mode==="race"&&(this.cam.off=tt(this.cam.off-(s.clientX-n[0])*.006,-Math.PI,Math.PI),this.cam.pit=tt(this.cam.pit+(s.clientY-n[1])*.0022,-.3,.45),this.cam.offT=this.t),n[0]=s.clientX,n[1]=s.clientY,e.size===2)){let[a,o]=[...e.values()],l=Math.hypot(a[0]-o[0],a[1]-o[1]);this.pin&&this.setH(this.cam.hgt-(l-this.pin)*.0032),this.pin=l}});let i=s=>{e.delete(s.pointerId),this.pin=null};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("wheel",s=>{this.mode==="race"&&this.setH(this.cam.hgt+tt(s.deltaY,-60,60)*9e-4),s.preventDefault()},{passive:!1}),["touchstart","touchmove"].forEach(s=>t.addEventListener(s,n=>n.cancelable&&n.preventDefault(),{passive:!1}))}bind(){this.bindCv();let t=this.el;this.scr.addEventListener("click",n=>{let a=n.target.closest("[data-a]");a&&(n.stopPropagation(),this.act(a.dataset.a,a.dataset))}),["touchstart","touchmove","pointerdown","pointermove","wheel"].forEach(n=>this.scr.addEventListener(n,a=>a.stopPropagation(),{passive:!0})),this.hud.addEventListener("pointerdown",n=>{let a=n.target.closest("[data-h]");if(!a)return;n.preventDefault();let o=a.dataset.h;try{a.setPointerCapture(n.pointerId)}catch{}this.snd.wake(),o==="L"||o==="R"?(this.btn[o]=1,a.classList.add("on"),this.auto=null):o==="tack"?this.tack():o==="spin"?this.spinT():o==="pen"?this.penT():o==="pause"?this.pause():o==="mapt"&&this.$(".map").classList.toggle("hide")});let e=n=>{let a=n.target.closest&&n.target.closest("[data-h]");a&&(a.dataset.h==="L"||a.dataset.h==="R")&&(this.btn[a.dataset.h]=0,a.classList.remove("on"))};this.hud.addEventListener("pointerup",e),this.hud.addEventListener("pointercancel",e),this.hud.addEventListener("lostpointercapture",e),this.hud.addEventListener("contextmenu",n=>n.preventDefault());let i=this.$(".cam .tr"),s=n=>{let a=i.getBoundingClientRect();this.setH(1-(n.clientY-a.top-16)/(a.height-32))};i.addEventListener("pointerdown",n=>{this._cd=1;try{i.setPointerCapture(n.pointerId)}catch{}s(n),n.preventDefault(),n.stopPropagation()}),i.addEventListener("pointermove",n=>{this._cd&&s(n)}),["pointerup","pointercancel"].forEach(n=>i.addEventListener(n,()=>{this._cd=0})),this.hud.addEventListener("wheel",n=>{this.mode==="race"&&this.setH(this.cam.hgt+tt(n.deltaY,-60,60)*9e-4)},{passive:!0}),this.vis=()=>{document.hidden&&this.mode==="race"&&this.pause(),document.hidden&&this.snd.quiet()},document.addEventListener("visibilitychange",this.vis)}key(t,e){let i=t.length===1?t.toLowerCase():t;if(i==="ArrowLeft"||i==="a")this.keys.L=e,e&&(this.auto=null);else if(i==="ArrowRight"||i==="d")this.keys.R=e,e&&(this.auto=null);else if(i==="ArrowDown")this.keys.E=e;else if(e)if(this.mode==="race")i===" "?this.tack():i==="s"?this.spinT():i==="x"?this.penT():i==="p"?this.pause():i==="ArrowUp"||i==="PageUp"||i==="+"?this.setH(this.cam.hgt+.07):i==="PageDown"||i==="-"?this.setH(this.cam.hgt-.07):i==="c"?this.setH(this.cam.hgt<.12?.3:this.cam.hgt<.42?.6:this.cam.hgt<.78?1:0):i==="m"&&this.$(".map").classList.toggle("hide");else if(this.mode==="pause"&&i==="p")this.act("res");else if(this.mode==="tour"&&(i==="Enter"||i===" ")){let s=this.$(".tour .btn.go");s&&s.click()}else this.mode==="brief"&&(i==="Enter"||i===" ")?this.act("start"):this.mode==="title"&&i==="Enter"&&this.act("go")}tack(){let t=this.me;if(this.mode!=="race"||t.fin)return;let e=Math.abs(t.twa);if(e<95*ut)this.auto={h:t.twd+t.side*ye,k:"t"};else{let i=Math.max(e,142*ut);this.auto={h:t.twd+t.side*i,k:"g",s:t.side}}this.snd.click()}spinT(){let t=this.me;if(Math.abs(t.twa)<70*ut&&t.spT<.5){this.say(O("Spinakkert csak raumban és hátszélben lehet húzni."),"",2.6);return}this.inp.spin=!(t.spT>.5),this.spMan=this.t}penT(){let t=this.me;if(!t.pen||this.mode!=="race")return;let e=Math.abs(t.twa)<95*ut?t.twa>0?-1:1:t.twa>0?1:-1;this.auto={spin:e,n:t.pen,w:0},this.snd.click()}freeTurn(t){let e=this.me,i=this.race,s=5.6,n=e.x+Math.cos(e.h)*s*t+Ft(e.h)*2,a=e.z+Math.sin(e.h)*s*t+Bt(e.h)*2,o=99;for(let l of i.obst)o=Math.min(o,Zt(l.x-n,l.z-a)-11.5);for(let l of i.cb)o=Math.min(o,Zt(l.x-n,l.z-a)-16);for(let l of i.boats)if(l!==e&&!l.gone)for(let c=0;c<6;c+=1.5)o=Math.min(o,Zt(l.x+Ft(l.h)*l.v*c-n,l.z+Bt(l.h)*l.v*c-a)-13.5);return o}steer(t){let e=this.me,i=this.keys.L||this.btn.L?1:0,n=(this.keys.R||this.btn.R?1:0)-i;this.hold=n?(this.hold||0)+t:0,n&&(n*=Y(.55,1,tt(this.hold/.32,0,1)));let a=this.auto;if(a&&!n)if(a.spin){if(!a.go){let o=this.freeTurn(a.spin),l=this.freeTurn(-a.spin);if(o>0||a.w>6)a.go=1;else if(l>0)a.spin=-a.spin,a.go=1;else{a.w+=t,a.m||(a.m=1,this.say(O("Előbb szabad vízre megyünk, aztán fordulunk."),"",2.4));let c=te(this.race.nav(e).rec-e.h);n=tt(c*2-e.w*.85,-1,1)}a.go&&(e.acc=0)}a.go&&(n=a.spin,e.spin=a.spin),e.pen<a.n&&(this.auto=null,e.spin=0)}else{let o=te(a.h-e.h);n=tt(o*2.6-e.w*.85,-1,1),Math.abs(o)<3*ut&&Math.abs(e.w)<.12&&(this.auto=null)}else a||(e.spin=e.pen&&Math.abs(e.acc)>1.2?Math.sign(e.acc):0);n&&!a&&(e.spin=e.pen&&Math.abs(e.acc)>1.2?Math.sign(e.acc):0),this.inp.rud=n,this.inp.ease=this.keys.E?1:0,this.inp.spin!=null&&this.t-(this.spMan||0)>9&&(this.inp.spin=null)}step(t,e){if(!this.ready||this.busy)return;{let n=this._n0&&e?Math.min(.1,(e-this._n0)/1e3):t;this._n0=e,n>.09&&(this._sd=0,this._er=0),this._sd=this._sd?this._sd+(n-this._sd)*.12:n,this._er=(this._er||0)+n-this._sd;let a=tt(this._er*.15,-.004,.004);t=tt(this._sd+a,.002,.05),this._er-=a}this._dt=t,this.t+=t;let i=this.race;if(!i)return;let s=this.mode==="race";if(s){this.steer(t);let n=t>.026?2:1;for(let a=0;a<n;a++)i.step(t/n,this.inp);this.vt+=t,this.events(),this.flow(t)}else(this.mode==="brief"||this.mode==="title"||this.mode==="done"||this.mode==="award")&&(this.vt+=t);this.snd.frame(t,this,s)}flow(t){let e=this.race,i=this.me;if(e.t<0){let s=Math.ceil(-e.t);s!==this.lastC&&(this.lastC=s,s<=10?(this.big(s,O("Rajtig")),this.snd.beep(s<=5)):(s===20||s===15)&&this.say(s+" "+O("másodperc a rajtig"),"",1.8))}i.fin&&!this.finT0&&(this.finT0=this.t),i.fin&&this.t-this.finT0>4.2&&(this.finT0=0,this.results()),i.fin||(this.finT0=0),e.first&&!i.fin&&e.t>e.first+240&&(this.say(O("Lejárt az időkorlát."),"r",3),this.results())}events(){let t=this.race,e=this.me;for(let i of t.ev)switch(i.k){case"start":this.big(O("RAJT!"),"",1),setTimeout(()=>this.big(null),1500),this.snd.horn(1);break;case"ocs":i.b.me&&(this.say(O("Korai rajt!"),"r",5,O("Menj vissza teljesen a rajtvonal mögé, és rajtolj újra.")),this.snd.horn(.5));break;case"early":this.say(O("Korán értél a vonalhoz – pár másodpercig lassabb leszel."),"",3.4);break;case"ocsOk":i.b.me&&this.say(O("Rendben, most már rajtolhatsz!"),"g",3);break;case"cross":i.b.me&&t.t>4&&this.say(O("Átlépted a rajtvonalat, mehet!"),"g",2.2);break;case"round":if(i.b.me){let s=t.C.route[i.leg-1],n=t.C.route[i.leg];this.snd.ding(),this.say(s.gate?O("Kapu teljesítve!"):s.m.n+". "+O("bója megkerülve!"),"g",2.2,n.fin?O("Irány a befutó!"):n.gate?O("Következik a kapu"):O("Következik a")+" "+n.m.n+". "+O("bója"))}break;case"wrong":i.b.me&&(this.say(O("Rossz oldalról mentél el a bója mellett!"),"r",5,`${i.m.n}. ${O("bója: fordulj vissza, és balkézről kerüld meg, különben nem érvényes a befutód.")}`),this.snd.whistle());break;case"bump":if((i.a.me||i.b.me)&&(this.snd.bump(tt(i.f/5,.25,1)),this.shake=tt(i.f*.06,.05,.3),this.set.lv!=="v")){let s=i.a.me?i.b:i.a;this.t-(this.bmT||-9)>5&&(this.bmT=this.t,this.say(O("Koccanás!")+" "+s.n,"",1.8))}break;case"markHit":i.b.me&&(this.snd.bump(.3),this.set.lv!=="v"&&this.say(O("Hozzáértél a bójához."),"",1.8));break;case"rcHit":i.b.me&&(this.snd.bump(.6),this.shake=.2);break;case"foul":i.off.me?(Jr()?this.say(`${i.rule}. ${O(en[i.rule][0])}!`,"r",5,O("Büntetés: 360°-os forduló")):this.say(`${O("Szabálytalanság")}: ${i.rule}. ${O(en[i.rule][0])}`,"r",6.5,O(en[i.rule][1])+" "+O("Tégy egy 360°-os fordulót!")),this.snd.whistle()):i.vic&&i.vic.me&&this.say(`${i.off.n}: ${O("szabálytalan volt veled szemben, büntetőfordulót tesz.")}`,"",3.4);break;case"penDone":i.b.me&&(this.say(O(i.left?"Egy forduló megvan, még hátravan":"Büntetés letudva!")+(i.left?": "+i.left:""),"g",2.8),this.snd.ding());break;case"penStart":Zt(i.b.x-e.x,i.b.z-e.z)<90&&this.say(i.b.n+": "+O("360°-os büntetőforduló"),"",2.4);break;case"finPen":i.b.me&&this.say(O("A befutód még nem érvényes!"),"r",6,O("Előbb tedd meg a 360°-os fordulót, aztán fuss be újra."));break;case"hail":i.to.me&&(this.hail={b:i.from,t:this.t,r:i.rule},this.snd.hail(_h[i.rule]),this.set.lv==="v"&&this.say(`${O("Térj ki!")} ${i.from.n}`,"r",3.2,Jr()?O(en[i.rule][0]):`${i.rule}. ${O(en[i.rule][0])}: ${O(en[i.rule][1])}`));break;case"finish":i.b.me?(this.big(i.pl+". "+O("hely"),O("Befutó!"),1),this.snd.horn(.8),i.pl<=3&&this.snd.cheer()):i.pl===1&&this.say(i.b.n+" "+O("elsőként befutott."),"",2.6);break}t.ev.length=0}camera(t){let e=this.E,i=this.cam,s=this.me,n=this.race,a=e.cam,o=e.w/Math.max(1,e.h),l=tt((1.15-o)/.6,0,1);i.h=Ee(i.h,i.hgt,6,t);let c=i.h;if(this.t-i.offT>3.2&&!this.ptr.size&&(i.off=Ee(i.off,0,1.6,t),i.pit=Ee(i.pit,0,1.6,t)),this.mode!=="race"&&this.mode!=="pause"&&this.mode!=="tour"){i.fly+=t;let C=i.fly*.055+.5,P=n.C,z=P.rad*(.78+.24*l),k=34+20*Math.sin(i.fly*.09),H=P.cx,B=P.cz;if(this.mode==="done"||this.mode==="award"){H=s.x,B=s.z;let $=30;a.position.set(H+Math.sin(C)*$,9,B+Math.cos(C)*$),this.fovT=46,a.lookAt(H,4,B)}else a.position.set(H+Math.sin(C)*z,k,B+Math.cos(C)*z),a.up.set(0,1,0),a.lookAt(H,0,B),this.fovT=46;this.applyFov(t);return}let h=tt((c-.3)/.7,0,1),u=jt(.42,.85,c);{let C=s.started?n.C.route[Math.min(s.leg,n.C.route.length-1)]:null,P=n.C.ax;if(C&&!s.fin){let z=Zt(C.x-s.x,C.z-s.z),k=Ie(C.x-s.x,C.z-s.z);P=C.d2?k+te(Ie(C.d2[0],C.d2[1])-k)*(1-jt(16,60,z))*.7:z>25||i.mh==null?k:i.mh}i.mh=P}let f=s.h+te(i.mh-s.h)*u;i.yaw=eh(i.yaw,f,Y(2.6,1.15,u),t);let d=i.yaw+i.off;i.sd=Ee(i.sd||0,s.side,2.2,t);let x=(c<.3?Y(2.75,6.4,jt(0,.3,c)):6.4*Math.pow(60/6.4,h))*(1+.15*l),m=(c<.3?Y(5.7,19,jt(0,.3,c)):19*Math.pow(112/19,h))*(1+.22*l),p=i.sd*Y(.55,Y(3.2,0,jt(.4,.75,c)),jt(0,.25,c))*(1-.55*l),g=Math.sin(d),y=-Math.cos(d),S=Math.cos(d),_=Math.sin(d),w=e.water.h(s.x,s.z,this.vt)*.4,M=1-jt(0,.22,c);this.shake=Ee(this.shake||0,0,5,t);let v=this.shake?(Math.random()-.5)*this.shake:0,b=this.shake?(Math.random()-.5)*this.shake:0,R=Math.max(1.5,x+w+M*(s.vis.y||0)*.6+i.pit*Math.min(60,x*1.6));a.position.set(s.x-g*m+S*p+v,R+b,s.z-y*m+_*p);let A=Y(Y(24,13.2,jt(0,.3,c)),14.5,h)*ut*(1-.42*l)*(1-.5*tt(i.pit*3,0,1)),L=Math.atan2(R,m);a.rotation.set(-L+A,-d+Math.atan2(p,m+26)*(1-u),M*-s.heel*.16,"YXZ"),this.fovT=Y(Y(60,50,jt(0,.3,c)),48,h)+12*l,this.applyFov(t)}applyFov(t){let e=this.E.cam;this.fov=this.fov?Ee(this.fov,this.fovT,5,t):this.fovT,(Math.abs(e.fov-this.fov)>.02||e._a!==this.E.w/this.E.h)&&(e.fov=this.fov,e._a=this.E.w/this.E.h,e.updateProjectionMatrix())}draw(){if(!this.ready||this.busy||this.mode==="fail")return;let t=this.E,e=this.race;if(!e)return;let i=performance.now(),s=this._dt||.016;if(!this._mt||i-this._mt>240||i<this._mt){this._mt=i,this._mw=this.el.clientWidth,this._mh=this.el.clientHeight;let y=this.env.top?this.env.top():64;y!==this._tp&&(this._tp=y,this.el.style.setProperty("--top",y+"px"))}let n=this._mw,a=this._mh;if(n<4||a<4){this._mt=0;return}if(this.mode==="title"||this.mode==="load"||this.mode==="cert"||(this.mode==="sel"||this.mode==="set"||this.mode==="prof"||this.mode==="rank"||this.mode==="rules"||this.mode==="pause")&&(this._sk=(this._sk||0)+1)%6)return;let c=t.Q.px,h=Math.min(t.Q.dpr,devicePixelRatio||1,Math.sqrt(c/(n*a)))*this.fps.s;(n!==t.w||a!==t.h||Math.abs(h-t.d)>.02)&&t.size(n,a,h),t.light(this.hr(),this.sky(),this.vt),this.camera(s);let u=t.cam.position;this.occl(s),this.fl.update(s,this.vt,t.cam),t.gust(e.W,e.C.box,s);let f=this.me,d=jt(18,90,u.y),x=Y(170,640,d),m=this.mode==="brief";t.wsize=m?e.C.rad*2.2:x,t.wx=m?e.C.cx:Y(f.x,f.x,d),t.wz=m?e.C.cz:f.z,this.wk.update(s,this.vt,e.obst,t.cam);let p=f.started?e.C.route[f.leg]:null,g=p&&p.m&&Zt(p.x-f.x,p.z-f.z)<95;g&&this.nx!==f.leg&&(this.nx=f.leg,this.arcO=md(p,6.4)),this.mk.update(s,this.vt,{arc:g&&!f.fin&&this.set.help?this.arcO:null}),t.water.update(this.vt,u.x,u.z,t.sky),t.water.u.uGustV.value=Y(1,1.35,d),t.setShadow(f.x,f.z,Y(20,105,d)),t.render(),(this.mode==="race"||this.mode==="tour")&&this.hudUp(s),this.perf(s,i)}occl(t){let e=this.E.cam.position,i=this.me;for(let s of this.race.boats){let n=0;if(!s.me&&this.mode==="race"){let a=Math.hypot(s.x-e.x,s.z-e.z);if(e.y<16){n=tt((11-a)/5,0,1);let l=i.x-e.x,c=i.z-e.z,h=Math.hypot(l,c),u=((s.x-e.x)*l+(s.z-e.z)*c)/(h*h);if(u>0&&u<.9){let f=Math.abs((s.x-e.x)*c-(s.z-e.z)*l)/h;n=Math.max(n,tt((5.2-f)/2.5,0,1))}}}s.vis.fade=Ee(s.vis.fade||0,n*.86,6,t),s.vis.fade<.02&&(s.vis.fade=0)}}perf(t,e){let i=this.fps,s=e-(i.p||e);if(i.p=e,this.mode!=="race"||document.hidden||s>90||s<=0||this.vt-this.t0<2.5)return;let n=i.a||(i.a=[]);if(n.push(s),n.length<70)return;n.sort((o,l)=>o-l);let a=i.ms=n[n.length>>1];i.a=[],a>21.5?(i.lo++,i.hi=0):a<17.4?(i.hi++,i.lo=0):i.lo=i.hi=0,i.lo>=2&&i.s>.56?(i.s=Math.max(.55,i.s*.85),i.lo=0,i.cap=i.s*1.05):i.hi>=6&&i.s<1&&i.s*1.1<(i.cap||9)&&(i.s=Math.min(1,i.s*1.1),i.hi=0)}proj(t,e,i,s){let n=this._v||(this._v=new F);return n.set(t,e,i).project(this.E.cam),s.x=(n.x*.5+.5)*this.E.w,s.y=(.5-n.y*.5)*this.E.h,s.f=n.z<1,s}hudUp(t){let e=this.race,i=this.me,s=this.h,n=e.C,a=this.N=e.nav(i),o=i.started?n.route[Math.min(i.leg,n.route.length-1)]:null;this._h1=(this._h1||0)-t;let l=i.started?o.fin?{t:"C",c:"#1552c8",k:"c"}:o.gate?{t:"K",c:"#ff5a12",k:""}:{t:o.m.n,c:"#ff5a12",k:""}:{t:"R",c:"#e0a800",k:"r"},c=(u,f)=>{u._t!==f&&(u._t=f,u.textContent=f)},h=this._fr=(this._fr||0)+1;if(this.dw=Ee(this.dw||i.tws,i.tws,3,t),this.da=eh(this.da||0,i.twa,7,t),h&1){let u=this.h.w;(!u._w||h%60===1)&&(u._w=Math.round(u.clientWidth*Math.min(2,devicePixelRatio||1))),u._w&&u.width!==u._w&&(u.width=u.height=u._w),vd(u,e,{nav:a,twa:this.da,g:i.g,mk:l,help:this.set.help&&!i.fin})}if(this._h2=(this._h2==null?.05:this._h2)-t,this._h2<=0&&(this._h2=.125,this.mapc.offsetParent&&yd(this.mapc,e,this.E.gd,this.E.gN,this.E._gb,{nav:a,started:i.started,nx:o&&o.m?o.m.i:-1})),this._h1<=0){this._h1=.1,c(s.pl,i.pl+"."),c(s.pn,"/ "+e.boats.length),c(s.tm,e.t<0?"−"+qr(-e.t+.99):qr(i.fin?i.finT:e.t)),c(s.nx,l.t),s.nx.className!==l.k&&(s.nx.className=l.k);{let g=(i.started?o.fin?O("Befutó"):o.gate?O("Kapu"):O("bója"):O(i.ocs?"Vissza a rajtvonal mögé!":"Rajtvonal"))+` <small>${Math.round(a.d)} m</small>`;s.nt._h!==g&&(s.nt._h=g,s.nt.innerHTML=g)}[...s.pb.children].forEach((g,y)=>{let S=i.started&&y<i.leg?"k":i.started&&y===i.leg?"m":"";if(g.className!==S&&(g.className=S),S==="m"){let _=Math.round(tt(1-a.d/o.len,0,1)*50)*2+"%";g._f!==_&&(g._f=_,g.style.setProperty("--f",_))}});let u=Math.abs(i.twa)/ut,f=xd(u,i.side);s.wt.classList.toggle("bad",u<30&&e.t>1&&!i.fin);let d=s.wt.firstChild;c(d.firstChild,O(f[0])),c(d.lastChild,O(f[1]));let x=s.wt.lastChild,m=x.children[0].firstChild;c(m,this.dw.toFixed(0));{let g=i.g>.25?"up":i.g<-.25?"dn":"";m.className!==g&&(m.className=g)}c(x.children[1].firstChild,(Math.max(0,i.v)*uh).toFixed(1).replace(".",","));let p=u>76||i.spT>.5;if(s.sp.classList.toggle("hide",!p||!i.started),s.sp.classList.toggle("act",i.spT>.5),s.pe.classList.toggle("hide",!i.pen),i.pen&&c(s.pe.lastChild,i.pen>1?i.pen+" × 360°":"360°"),s.tk.classList.toggle("act",!!(this.auto&&this.auto.k)),s.ls.offsetParent){let g=s.ls.children,y=e.ord,S=tt(Math.floor((this.E.h-s.ls.offsetTop-152)/25),0,g.length),_=y.indexOf(i),w=S<g.length?_<S-1?0:Math.min(_-S+2,g.length-S):0;s.ls.style.visibility=S<4?"hidden":"";for(let M=0;M<g.length;M++){let v=M<S?"":"none";if(g[M].style.display!==v&&(g[M].style.display=v),M>=S)continue;let b=y[w&&M?M+w:M],R=g[M].children,A=b.me?"me":"";g[M].className!==A&&(g[M].className=A),c(R[0],String(b.pl)),R[1]._c!==b.look.c&&(R[1]._c=b.look.c,R[1].style.background=b.look.c),c(R[2],b.me&&this.st.d.name||b.n),c(R[3],b.pen?"360°":b.ocs?O("vissza"):b.fin?O("célban"):"")}}}{let u=this._o||(this._o={}),f=this.tag,d=this.E.w,x=this.E.h,m,p,g=3.6;o?(m=o.x,p=o.z,o.m&&(m=e.marks[o.m.i].x,p=e.marks[o.m.i].z)):(m=a.x,p=a.z,g=.8),this.proj(m,g,p,u);let y=d>900&&x>520,S=y?262:44,_=y?d-250:d-44,w=y?86:x>520?178:60,M=x-(y?130:x>520?176:110),v=u.f&&u.x>S-20&&u.x<_+20&&u.y>(y?74:w-60)&&u.y<M&&!(!y&&u.x>_-120&&u.y<w+110),b=u.x,R=u.y;if(f.classList.toggle("edge",!v),!v){let L=(S+_)/2,C=(w+M)/2,P=u.x-L,z=u.y-C;u.f||(P=-P,z=Math.abs(z)+x*.3);let k=Math.min((_-S)/2/Math.max(1,Math.abs(P)),(M-w)/2/Math.max(1,Math.abs(z)));b=L+P*Math.min(1,k),R=C+z*Math.min(1,k),!y&&x>520&&R<420&&(b=Math.min(b,d-186)),!y&&x<=520&&R<190&&(b=tt(b,210,d-300)),f.children[1].style.transform=`rotate(${Math.atan2(u.f?u.y-R:z,u.f?u.x-b:P)}rad)`}f.children[1].style.display=v?"none":"";let A=f.firstChild;A.className!==l.k&&(A.className=l.k),Al(A.firstChild,l.t),Al(f.lastChild,Math.round(a.d)+" m"),f.style.transform=`translate(${b|0}px,${R|0}px) translate(-50%,${v?"-100%":"-50%"})`,f.style.display=i.fin?"none":""}{let u={},f=this.E.cam.position.y,d=e.boats.filter(m=>!m.me&&!m.gone&&m.vis.fade<.3).map(m=>[Math.hypot(m.x-i.x,m.z-i.z),m]).filter(m=>m[0]<75).sort((m,p)=>m[0]-p[0]);this.nmE.forEach((m,p)=>{let g=d[p];if(!g){m.style.display="none";return}if(this.proj(g[1].x,11.8,g[1].z,u),!u.f||u.y<40||u.y>this.E.h||u.x<0||u.x>this.E.w||this.hail&&this.hail.b===g[1]){m.style.display="none";return}m.style.display="",m._c!==g[1].look.c&&(m._c=g[1].look.c,m.firstChild.style.background=m._c),Al(m.lastChild,g[1].n+(g[1].pen?" · 360°":"")),m.style.transform=`translate(${u.x|0}px,${u.y|0}px) translate(-50%,-100%)`}),f>24?(this.proj(i.x,12.5,i.z,u),this.sel1.style.display="",this.sel1.style.transform=`translate(${u.x|0}px,${u.y|0}px)`):this.sel1.style.display="none";let x=this.hail;if(x&&this.t-x.t<2.8){this.proj(x.b.x,8,x.b.z,u);let m=tt(u.f?u.x:this.E.w-u.x,90,this.E.w-90),p=tt(u.y,120,this.E.h*.6);this.hailE.style.display="",Al(this.hailE,_h[x.r]),this.hailE.style.transform=`translate(${m|0}px,${p|0}px) translate(-50%,-100%)`}else this.hailE.style.display="none"}}close(){document.removeEventListener("visibilitychange",this.vis),this.snd.stop(),this.mode="off",this.ready=!1;try{this.dropRace(),this.E&&this.E.free()}catch{}setTimeout(()=>this.el.remove(),300)}};window.ZRegatta3D=(r,t)=>new Rl(r,t);})();
